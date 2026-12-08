
import { Entity } from "../../../WorldFatherX/wf_Entities/wf_Entity/wf_Entity.js";
import { WFColor, WFColors, WFColorUtils } from "../../../WorldFatherX/wf_Colors.js";
import { Point2D } from "../../../WorldFatherX/wf_CustomTypes.js";

export class DevEntity extends Entity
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
		if (this.WorldFather.isKeyDown("KeyQ"))
		{
			this.positionX += 250 * this.leftX * dt;
			this.positionY += 250 * this.leftY * dt;
		}
		if (this.WorldFather.isKeyDown("KeyE"))
		{
			this.positionX += 250 * this.rightX * dt;
			this.positionY += 250 * this.rightY * dt;
		}
		if (this.WorldFather.isKeyDown("KeyA")) this.rotation -= 100 * dt;
		if (this.WorldFather.isKeyDown("KeyD")) this.rotation += 100 * dt;
	}

	override onCollision(collidedObject: Entity): void
	{
		this.isColliding = true;
		this.color = this.invertedColor;
	}

	override onDeath(): void
	{
		console.log("AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA");
	}

	override onClicked(worldCoords: Point2D, coords: MouseEvent, data: Record<string, any> = {})
	{
		console.log("Dev Entity Clicked");
	}
}