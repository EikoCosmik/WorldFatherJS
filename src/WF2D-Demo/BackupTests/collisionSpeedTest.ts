import { Scene } from "../../WorldFatherX/wf_Scenes/wf_Scene.js";
import { Entity } from "../../WorldFatherX/wf_Entities/wf_Entity/wf_Entity.js";
import { WFColor, WFColors, WFColorUtils } from "../../WorldFatherX/wf_Colors.js";
import { Utils } from "../../WorldFatherX/wf_Utils.js";
//import { Point2D } from "../WorldFatherX/wf_CustomTypes.js";

export class collisionSpeedTest extends Scene
{
	override onSetup(): void
	{
		const shapeTest = Utils.getShape(100);
		const distanceTest = 50.03;
		this.addEntity(testObj, { shape: shapeTest, name: "testObj", positionX: -distanceTest });
		this.addEntity(collidedObject, { shape: shapeTest, positionX: distanceTest, color: WFColors.red });
	}
}

class collidedObject extends Entity
{
	private originalColor: WFColor = WFColors.magenta;
	private invertedColor: WFColor = WFColors.magenta;
	public isColliding: boolean = false;
	
	override onSetup(): void
	{
		this.originalColor = this.color;
		this.invertedColor = WFColorUtils.hueRotate(this.color, 180);
		this.usingCollision = true;
	}

	override update(dt: number): void
	{
		this.isColliding = false;
		this.color = this.originalColor;
		this._debugExtras["debugPrimaryColor"] = null;
		this._debugExtras["debugSecondaryColor"] = null;
		this._debugExtras["debugTertiaryColor"] = null;
	}

	override onCollision(collidedObject: Entity): void
	{
		this.isColliding = true;
		this.color = this.invertedColor;
	}

}

class testObj extends collidedObject
{
	override update(dt: number): void
	{
		super.update(dt);

		if (this.WorldFather.isKeyDown("KeyW"))
		{
			this.positionX += 250 * this.forwardX * dt;
			this.positionY += 250 * this.forwardY * dt;
		}
		if (this.WorldFather.isKeyDown("KeyS"))
		{
			this.positionX += 250 * this.backX * dt;
			this.positionY += 250 * this.backY * dt;
		}
		if (this.WorldFather.isKeyDown("KeyA")) this.rotation -= 100 * dt;
		if (this.WorldFather.isKeyDown("KeyD")) this.rotation += 100 * dt;
	}
}