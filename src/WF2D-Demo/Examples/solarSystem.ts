import { Scene } from "../../WorldFatherX/wf_Scenes/wf_Scene.js";
import { WFColor } from "../../WorldFatherX/wf_Colors.js";
import { Entity } from "../../WorldFatherX/wf_Entities/wf_Entity/wf_Entity.js";
import { Utils } from "../../WorldFatherX/wf_Utils.js";
import { BackButton } from "../../WorldFatherX/wf_Entities/wf_InternalEntities/wf_BackButton.js";

export class solarSystem extends Scene
{
	override onSetup(): void
	{		
		this.addEntity(BackButton, { layer: "_topUI", targetScene: "Experiments" });	

		this.addEntity(sun, { width: 50, height: 50, color: new WFColor({ r: 255, g: Utils.getRandomIntegerInclusive(75, 175), b: 0 }) } );

		const planetCount = 10;

		for (let i = 0; i < planetCount; i++)
		{
			const size = Utils.getRandomFloat(10, 20);
			this.addEntity(planet, { width: size, height: size, radius: 100 + i * 50, color: new WFColor({ r: Utils.getRandomIntegerInclusive(0, 255), g: Utils.getRandomIntegerInclusive(0, 255), b: Utils.getRandomIntegerInclusive(0, 255) }) });
		}
	}
}

class sun extends Entity
{
	override draw(ctx: CanvasRenderingContext2D): void
	{
		ctx.fillStyle = this.color.toString();
		ctx.beginPath();
		ctx.arc(this.worldPositionX, this.worldPositionY, this.halfWidth, 0, 2 * Math.PI);
		ctx.fill();
	}
}

class planet extends sun
{
	private radius: number;
	private speed: number;

	constructor(inherited: any = {})
	{
		super(inherited);

		this.radius = inherited.radius ?? 50;
		this.speed = 250;

		this.positionY = -this.radius;
	}

	override update(dt: number): void
	{
		this.rotation = ((this.rotation + this.speed / this.radius) ) % 360;
		this.positionX = this.forwardX * this.radius;
		this.positionY = this.forwardY * this.radius;
	}
}