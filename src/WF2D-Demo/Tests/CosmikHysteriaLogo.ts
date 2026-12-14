import { Scene } from "../../WorldFatherX/wf_Scenes/wf_Scene.js";
import { Entity } from "../../WorldFatherX/wf_Entities/wf_Entity/wf_Entity.js";
import { BackButton } from "../../WorldFatherX/wf_Entities/wf_InternalEntities/wf_BackButton.js";
import { Point2D } from "../../WorldFatherX/wf_CustomTypes.js";
import { WFColorUtils } from "../../WorldFatherX/wf_Colors.js";
import { DrawTools } from "../../WorldFatherX/wf_DrawTools.js";
import { DevEntity } from "../../WorldFatherX/wf_Entities/wf_InternalEntities/wf_DevEntity.js";

export class cosmikHysteriaLogo extends Scene
{
	override onSetup(): void
	{		
		this.addEntity(BackButton, { layer: "_topUI", targetScene: "TestScenes" });	
		this.addEntity(DevEntity, { name: "DevEntity", useDraw: false });
		this.addEntity(cosmikHysteria, { name: "cosmikHysteria", width: 250, height: 250});
		this.importantObjects["cosmikHysteria"].setParent(this.importantObjects["DevEntity"]);
	}
}

class cosmikHysteria extends Entity
{
	private hole1Shape: Point2D[] = [];
	private hole2Shape: Point2D[] = [];
	private hole1Verticies: Point2D[] = [];
	private hole2Verticies: Point2D[] = [];
	private gradient: CanvasGradient | undefined;

	override onSetup(): void
	{
		this.color = WFColorUtils.getFromHex("0B03DF");

		this.shape = 
		[
			{ x: -0.077, y: -1.000 },
			{ x: 0.578, y: -0.328 },
			{ x: 0.077, y: -0.328 },
			{ x: 0.077, y: -0.077 },
			{ x: 0.395, y: -0.077 },
			{ x: 0.395, y: 0.077 },
			{ x: 0.077, y: 0.077 },
			{ x: 0.077, y: 0.328 },
			{ x: 0.472, y: 0.328 },
			{ x: 0.472, y: 0.811 },
			{ x: 0.318, y: 0.811 },
			{ x: 0.318, y: 0.482 },
			{ x: 0.077, y: 0.482 },
			{ x: 0.077, y: 1.000 },
			{ x: -0.578, y: 0.328 },
			{ x: -0.077, y: 0.328 },
			{ x: -0.077, y: 0.077 },
			{ x: -0.395, y: 0.077 },
			{ x: -0.395, y: -0.077 },
			{ x: -0.077, y: -0.077 },
			{ x: -0.077, y: -0.328 },
			{ x: -0.472, y: -0.328 },
			{ x: -0.472, y: -0.811 },
			{ x: -0.318, y: -0.811 },
			{ x: -0.318, y: -0.482 },
			{ x: -0.077, y: -0.482 }
		];

		this.hole1Shape = 
		[
			{ x: 0.077, y: -0.621 },
			{ x: 0.077, y: -0.482 },
			{ x: 0.212, y: -0.482 },
		];

		this.hole2Shape = 
		[
			{ x: -0.212, y: 0.482 },
			{ x: -0.077, y: 0.621 },
			{ x: -0.077, y: 0.482 },
		];
	}

	override onUpdateWorldData(): void
	{
		this.hole1Verticies = this.shapeArrayToWorldVetexArray(this.hole1Shape);
		this.hole2Verticies = this.shapeArrayToWorldVetexArray(this.hole2Shape);

		this.gradient = DrawTools.getRadialGradient(this.WorldFather.context, this.worldPositionX, this.worldPositionY, 0, this.worldPositionX, this.worldPositionY, this.maxRadius, [{ color: this.color, percent: 0 }, { color: WFColorUtils.getFromHex("4DDFFE"), percent: 1 }]);
	}

	override draw(ctx: CanvasRenderingContext2D): void
	{
		ctx.beginPath();

		this._tracePath(ctx, this.verticies);
		ctx.closePath();

		this._tracePath(ctx, this.hole1Verticies);
		ctx.closePath();

		this._tracePath(ctx, this.hole2Verticies);
		ctx.closePath();

		ctx.fillStyle = (this.gradient != undefined) ? this.gradient : this.color.toString();
		ctx.fill();

		if (this.useImage) this.drawImage(ctx);
		if (this.useText) this.drawText(ctx);
	}
}