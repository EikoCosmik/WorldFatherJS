import { Scene } from "../../WorldFatherX/wf_Scenes/wf_Scene.js";
import { Grid } from "../../WorldFatherX/wf_Entities/wf_Entity/wf_Grid.js";
import { WFColor, WFColors } from "../../WorldFatherX/wf_Colors.js";
import { BackButton } from "../../WorldFatherX/wf_Entities/wf_InternalEntities/wf_BackButton.js";
import { Point2D } from "../../WorldFatherX/wf_CustomTypes.js";
import { Button } from "../../WorldFatherX/wf_Entities/wf_UITemplates/wf_Button.js";
import { TextBox } from "../../WorldFatherX/wf_Entities/wf_UITemplates/wf_TextBox.js";
import { Entity } from "../../WorldFatherX/wf_Entities/wf_Entity/wf_Entity.js";
import { Utils } from "../../WorldFatherX/wf_Utils.js";
import { ErrorManager } from "../../WorldFatherX/wf_ErrorManager.js";

export class AsteroidsMenuScene extends Scene
{
	public highScore: number = 0;

	override onSetup(): void
	{
		this.addEntity(BackButton, { layer: "_topUI", targetScene: "Demos" });

		this.addEntity(Grid, { name: "mainMenuGrid", height: this.WorldFather.screenHeight, width: this.WorldFather.screenWidth, gridColumns: ["100", "1fr", "100"], gridRows: ["100", "200", "150", "1fr", "200"] });
		this.addEntity(Grid, { name: "menuOptions", gridColumns: ["100", "1fr", "100"], gridRows: ["1fr", "1fr"], padding: 50, gridGap: 50 });
		this.importantObjects["menuOptions"].setParent(this.importantObjects["mainMenuGrid"].getCellReference(3, 1), true);

		this.addEntity(TextBox, { name: "title", useText: true, text: ["WorldFather2D Asteroids!"] });
		this.importantObjects["title"].setParent(this.importantObjects["mainMenuGrid"].getCellReference(1, 1), true);

		this.addEntity(Button, { name: "startButton", borderColor: new WFColor({ r: 0, g: 119, b: 119 }), text: ["StartGame"], onClick: (worldCoords: Point2D, coords: MouseEvent, data: Record<string, any> = {}) =>
		{ 
			if (data["type"] == "up") this.WorldFather.createAndSwap(AsteroidsGameScene, "gameScene");
		} });
		this.importantObjects["startButton"].setParent(this.importantObjects["menuOptions"].getCellReference(0, 1), true);

		this.addEntity(TextBox, { name: "recordScore", useText: true, text: ["Current Record: ---"], textWrap: false });
		this.importantObjects["recordScore"].setParent(this.importantObjects["menuOptions"].getCellReference(1, 1), true);
	}

	override onSwapTo(): void
	{
		this.importantObjects["recordScore"].text = [`Current Record: ${Math.trunc(this.highScore)}`];
	}
}

class AsteroidsGameScene extends Scene
{
	private lastSpawn: number = Date.now();

	private _asteroidMinSize: number = 100;
	get asteroidMinSize(): number { return this._asteroidMinSize };
	set asteroidMinSize(value: number) { this._asteroidMinSize = value; this._avgAsteroidSize = (this.asteroidMaxSize + this.asteroidMinSize) / 2; };

	private _asteroidMaxSize: number = 400;
	get asteroidMaxSize(): number { return this._asteroidMaxSize };
	set asteroidMaxSize(value: number) { this._asteroidMaxSize = value; this._avgAsteroidSize = (this.asteroidMaxSize + this.asteroidMinSize) / 2; };

	private _avgAsteroidSize: number = 0;
	get avgAsteroidSize(): number { return this._avgAsteroidSize };

	private _score: number = 100;
	get score(): number { return this._score };
	set score(value: number) { this._score = value; };

	private playerIsLive: boolean = true;

	private outputData: Record<string, any> =
	{
		'Score': 0,
		'Asteroids': 0,
		'Time': 0
	};

	override onSetup(): void
	{
		this.addEntity(Entity_Player);
		const textboxW = 300;
		const textboxH = 100;
		this.addEntity(TextBox,
		{
			name: "debugData",
			text: ["DebugData"],
			layer: "_topUI",
			width: textboxW,
			height: textboxH,
			positionX: -this.WorldFather.halfScreenWidth + (textboxW * 0.5) + 25,
			positionY: -this.WorldFather.halfScreenHeight + (textboxH * 0.5) + 25,
			textSize: 20,
			textFitWidth: false,
			textAlign: "left"
		});
		this._avgAsteroidSize = (this.asteroidMaxSize + this.asteroidMinSize) / 2;
	}

	updateDebugDataDisplay()
	{
		let outString = "";
		const padEndSpace = 9;

		Object.entries(this.outputData).forEach(([key, value]) =>
		{
			outString += ` ${key.padEnd(padEndSpace)} : ${Math.trunc(value)}\n`;
		});
		this.importantObjects["debugData"].text = outString.slice(0, -2);
	}

	override update(dt: number): void
	{
		if (Date.now() - this.lastSpawn > 2000)
		{
			this.spawnAsteroid({ size: Utils.getRandomFloat(this._asteroidMinSize, this._asteroidMaxSize) });
			this.lastSpawn = Date.now();
		}
		this.updateDebugDataDisplay();
		if (this.playerIsLive) this.outputData["Time"] = Date.now() - this.startTime;
	}

	async onPlayerDeath()
	{
		this.playerIsLive = false;
		await Utils.delay(2000);
		this.WorldFather.scenes["AsteroidsMenuScene"]!.transferDataTo("highScore", this.outputData["Score"]);
		this.WorldFather.swapScene("AsteroidsMenuScene");
	}

	spawnAsteroid(overrides: Record<string, any> = {}): void
	{
		overrides["avgSize"] = this._avgAsteroidSize;
		this.addEntity(Entity_Asteroid, overrides);
		this.outputData['Asteroids'] += 1;
	}
}

class Entity_Player extends Entity
{
	private velocityX: number = 0;
	private velocityY: number = 0;
	private drag: number = 0.95;
	private acceleration: number = 25;
	private maxVelocity: number = 2000;

	private velocityR: number = 0;
	private accelerationR: number = 25;
	private dragR: number = 0.97;
	private maxRotationSpeed: number = 135;

	private shapePartIndexes: number[][] = [];

	private lastShot: number = 0;
	private shotCooldown: number = 500;

	private fireColorSwapper: number = 0;

	private fire: Point2D[] = 
	[
		{ x: -0.388, y: -0.190 },
		{ x: -0.388, y: 0.179 },
		{ x: -0.737, y: 0.136 },
		{ x: -0.639, y: 0.068 },
		{ x: -0.836, y: 0.000 },
		{ x: -0.639, y: -0.068 },
		{ x: -0.737, y: -0.136 }
	];

	override onSetup(): void
	{
		this.useCollision = true;

		this.shape = 
		[
			{ x: -0.369, y: -0.500 }, // 0
			{ x: 0, y: -0.500 }, // 1
			{ x: 0, y: -0.342 }, // 2
			{ x: -0.132, y: -0.342 }, // 3
			{ x: -0.132, y: -0.217 }, // 4
			{ x: 0.395, y: -0.217 }, // 5
			{ x: 0.500, y: -0.111 }, // 6
			{ x: 0.500, y: 0.099 }, // 7
			{ x: 0.395, y: 0.205 }, // 8
			{ x: -0.132, y: 0.205 }, // 9
			{ x: -0.132, y: 0.342 }, // 10
			{ x: 0.000, y: 0.342 }, // 11
			{ x: 0.000, y: 0.500 }, // 12
			{ x: -0.369, y: 0.500 }, // 13
			{ x: -0.369, y: 0.342 }, // 14
			{ x: -0.290, y: 0.342 }, // 15
			{ x: -0.290, y: 0.205 }, // 16
			{ x: -0.497, y: 0.205 }, // 17
			{ x: -0.442, y: 0.000 }, // 18
			{ x: -0.500, y: -0.216 }, // 19
			{ x: -0.290, y: -0.216 }, // 20
			{ x: -0.290, y: -0.342 }, // 21
			{ x: -0.369, y: -0.342 } // 22
		]
		this.shapePartIndexes = 
		[
			[21,3,4,20],
			[16,9,10,15],
			[0,1,2,22],
			[14,11,12,13],
			[19,5,6,7,8,17,18]
		]

		this.dirtyData = true;
	}

	override update(dt: number): void
	{
		this.fireColorSwapper = (this.fireColorSwapper + 1) % 21;

		if(this.WorldFather.isKeyDown("KeyW"))
		{
			this.velocityX = Utils.clamp(this.velocityX + this.acceleration * this.forwardX, -this.maxVelocity, this.maxVelocity);
			this.velocityY = Utils.clamp(this.velocityY + this.acceleration * this.forwardY, -this.maxVelocity, this.maxVelocity);
		}
		if (this.WorldFather.isKeyDown("KeyS"))
		{
			this.velocityX +=  Utils.clamp(this.acceleration * this.backX, -this.maxVelocity, this.maxVelocity);
			this.velocityY +=  Utils.clamp(this.acceleration * this.backY, -this.maxVelocity, this.maxVelocity);
		}
		if (this.WorldFather.isKeyDown("KeyA"))
		{
			this.velocityR = Utils.clamp(this.velocityR - this.accelerationR, -this.maxRotationSpeed, this.maxRotationSpeed);
		}
		if (this.WorldFather.isKeyDown("KeyD"))
		{
			this.velocityR = Utils.clamp(this.velocityR + this.accelerationR, -this.maxRotationSpeed, this.maxRotationSpeed);
		}
		if (this.WorldFather.isKeyDown("KeyQ"))
		{
			this.velocityX =  Utils.clamp(this.velocityX + this.acceleration * this.leftX, -this.maxVelocity, this.maxVelocity);
			this.velocityY =  Utils.clamp(this.velocityY + this.acceleration * this.leftY, -this.maxVelocity, this.maxVelocity);
		}
		if (this.WorldFather.isKeyDown("KeyE"))
		{
			this.velocityX = Utils.clamp( this.velocityX + this.acceleration * this.rightX, -this.maxVelocity, this.maxVelocity);
			this.velocityY = Utils.clamp( this.velocityY + this.acceleration * this.rightY, -this.maxVelocity, this.maxVelocity);
		}

		this.positionX += this.velocityX * dt;
		this.positionY += this.velocityY * dt;
		this.rotation += this.velocityR * dt;

		if (this.velocityX < 0.1 && this.velocityX > -0.1) this.velocityX = 0;
		else this.velocityX *= this.drag;
		if (this.velocityY < 0.1 && this.velocityY > -0.1) this.velocityY = 0;
		else this.velocityY *= this.drag;
		if (this.velocityR < 0.1 && this.velocityR > -0.1) this.velocityR = 0;
		else this.velocityR *= this.dragR;

		if (this.WorldFather.isKeyDown("Space") && Date.now() - this.lastShot > this.shotCooldown)
		{
			this.lastShot = Date.now();
			this.Scene.addEntity(Entity_Bullet, { rotation: this.rotation, positionX: this.positionX, positionY: this.positionY, layer: "_hindGround" });
		}
		if (this.positionX > this.WorldFather.halfScreenWidth + this.maxRadius || this.positionX < -this.WorldFather.halfScreenWidth - this.maxRadius) this.positionX *= -1;
		if (this.positionY > this.WorldFather.halfScreenHeight + this.maxRadius || this.positionY < -this.WorldFather.halfScreenHeight - this.maxRadius) this.positionY *= -1;
	}

	override draw(ctx: CanvasRenderingContext2D): void
	{
		ctx.fillStyle = WFColors.black.toString();
		ctx.lineWidth = 5;

		if (this.WorldFather.isKeyDown("KeyW"))
		{
			ctx.strokeStyle = (this.fireColorSwapper < 10) ? WFColors.red.toString() : WFColors.orange.toString();
			ctx.beginPath();
			this._tracePath(ctx, this.shapeArrayToWorldVetexArray(this.fire));
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
		}

		ctx.strokeStyle = WFColors.green.toString();

		for (let i = 0; i < this.shapePartIndexes.length; i++)
		{
			const shapeIndexes = ErrorManager.setIfExists(this.shapePartIndexes[i], `<Asteroids> Entity_Player.draw(): this.shapePartIndexes[i] did not exist, setting const shapeIndexes`);
			ctx.beginPath();
			for (let j = 0; j < shapeIndexes.length; j++)
			{
				const vert = ErrorManager.setIfExists(this.verticies[shapeIndexes[j]], `<Asteroids> Entity_Player.draw(): this.verticies[pointIndex] did not exist, setting const point`);
				if (j == 0) ctx.moveTo(vert.x, vert.y);
				else ctx.lineTo(vert.x, vert.y);
			}
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
		}
	}

	override onCollision(collidedObject: Entity): void
	{
		if (collidedObject.constructor.name == "Entity_Asteroid") this.isLive = false;
	}

	override onDeath(): void
	{
		this.Scene.onPlayerDeath();
	}
}

class Entity_Bullet extends Entity
{
	private speed: number = 1500;

	override onSetup(): void
	{
		this.useCollision = true;
		this.width = 35;
		this.height = 15;
	}

	override update(dt: number): void
	{
		this.positionX += this.forwardX * dt * this.speed;
		this.positionY += this.forwardY * dt * this.speed;
		if (!Utils.isWithinBounds(-this.WorldFather.halfScreenWidth, this.WorldFather.halfScreenWidth, -this.WorldFather.halfScreenHeight, this.WorldFather.halfScreenHeight, this.maxRadius, this.positionX, this.positionY)) this.isLive = false;
	}

	override onCollision(collidedObject: Entity): void
	{
		if (collidedObject.constructor.name == "Entity_Asteroid") this.isLive = false;
	}

	override draw(ctx: CanvasRenderingContext2D): void
	{
		ctx.fillStyle = WFColors.black.toString();
		ctx.strokeStyle = WFColors.cyan.toString();
		ctx.lineWidth = 5;
		ctx.beginPath();
		this._tracePath(ctx, this._verticies);
		ctx.closePath();
		ctx.fill("evenodd");
		ctx.stroke();
	}
}

class Entity_Asteroid extends Entity
{
	private speed: number;
	private moveRotation: number;
	private moveSin: number;
	private moveCos: number;
	private drawRotationSpeed: number;

	declare _Scene: AsteroidsGameScene;

	constructor(inherited: Record<string, any> = {})
	{
		super(inherited);

		this.width = inherited["size"];
		this.height = inherited["size"];		
		this.speed = (1 / (inherited["size"] / inherited["avgSize"])) * Utils.getRandomFloat(55, 90);		
		this.drawRotationSpeed = Utils.getRandomFloat(-20, 20);
		this.color = WFColors.black;
		this.shape = Utils.getShape(Utils.getRandomInteger(6, 12));
		this.useCollision = true;

		this._updateWorldShape();

		let spawnX: number = 0;
		let spawnY: number = 0;
		let minAngle: number = 0;
		let maxAngle: number = 0;

		if(inherited["positionX"] == null)
		{
			switch (Utils.getRandomInteger(0, 4))
			{
				case 0:
					spawnX = Utils.getRandomFloat(-this.WorldFather.halfScreenWidth, this.WorldFather.halfScreenWidth);
					spawnY = -this.WorldFather.halfScreenHeight - this.maxRadius;
					minAngle = Utils.getAngleBetween(spawnX, spawnY, this.WorldFather.halfScreenWidth, this.WorldFather.halfScreenHeight);
					maxAngle = Utils.getAngleBetween(spawnX, spawnY, -this.WorldFather.halfScreenWidth, this.WorldFather.halfScreenHeight);
					break;
				case 1:
					spawnX = Utils.getRandomFloat(-this.WorldFather.halfScreenWidth, this.WorldFather.halfScreenWidth);
					spawnY = this.WorldFather.halfScreenHeight + this.maxRadius;
					minAngle = Utils.getAngleBetween(spawnX, spawnY, -this.WorldFather.halfScreenWidth, -this.WorldFather.halfScreenHeight);
					maxAngle = Utils.getAngleBetween(spawnX, spawnY, this.WorldFather.halfScreenWidth, -this.WorldFather.halfScreenHeight);
					break;
				case 2:
					spawnX = -this.WorldFather.halfScreenWidth - this.maxRadius;
					spawnY = Utils.getRandomFloat(-this.WorldFather.halfScreenHeight, this.WorldFather.halfScreenHeight);
					minAngle = Utils.getAngleBetween(spawnX, spawnY, this.WorldFather.halfScreenWidth, -this.WorldFather.halfScreenHeight);
					maxAngle = Utils.getAngleBetween(spawnX, spawnY, this.WorldFather.halfScreenWidth, this.WorldFather.halfScreenHeight);
					break;
				case 3:
					spawnX = this.WorldFather.halfScreenWidth + this.maxRadius;
					spawnY = Utils.getRandomFloat(-this.WorldFather.halfScreenHeight, this.WorldFather.halfScreenHeight);
					minAngle = Utils.getAngleBetween(spawnX, spawnY, -this.WorldFather.halfScreenWidth, this.WorldFather.halfScreenHeight);
					maxAngle = Utils.getAngleBetween(spawnX, spawnY, -this.WorldFather.halfScreenWidth, -this.WorldFather.halfScreenHeight);
					break;
			}
			this.positionX = spawnX;
			this.positionY = spawnY;
			this.moveRotation = Utils.getRandomAngleBetween(minAngle, maxAngle);
		}
		else
		{
			this.positionX = inherited["positionX"];
			this.positionY = inherited["positionY"];
			this.moveRotation = Utils.getRandomAngleBetween(0, 360);
		}
		this.moveSin = Math.sin(Utils.getRadians(this.moveRotation));
		this.moveCos = Math.cos(Utils.getRadians(this.moveRotation));
	}

	override update(dt: number): void
	{
		this.positionX += this.speed * this.moveCos * dt;
		this.positionY += this.speed * this.moveSin * dt;
		this.rotation += this.drawRotationSpeed * dt;

		if (!Utils.isWithinBounds(-this.WorldFather.halfScreenWidth, this.WorldFather.halfScreenWidth, -this.WorldFather.halfScreenHeight, this.WorldFather.halfScreenHeight, this.maxRadius, this.positionX, this.positionY)) this.isLive = false;
	}

	override onCollision(collidedObject: Entity): void
	{
		if (collidedObject.constructor.name == "Entity_Bullet")
		{
			this.isLive = false;
			if(this.width >= 100)
			{
				const firstChildPercent = Utils.getRandomFloat(0.25, 0.75);
				this.Scene.spawnAsteroid({ size: this.width * firstChildPercent, positionX: this.positionX, positionY: this.positionY });
				this.Scene.spawnAsteroid({ size: this.width * (1 - firstChildPercent), positionX: this.positionX, positionY: this.positionY });
				this.Scene.outputData["Score"] += this.Scene.asteroidMaxSize / this.width;
			}
		}
	}

	override _onDeath(): void
	{
		this.Scene.outputData["Asteroids"] -= 1;
	}

	override draw(ctx: CanvasRenderingContext2D): void
	{
		ctx.fillStyle = this._color.toString();
		ctx.strokeStyle = WFColors.white.toString();
		ctx.lineWidth = 5;
		ctx.beginPath();
		this._tracePath(ctx, this._verticies);
		ctx.closePath();
		ctx.fill("evenodd");
		ctx.stroke();
	}
}