import { Entity } from "../wf_Entity/wf_Entity.js";
import { WFColors } from "../../wf_Colors.js";
import { DrawTools } from "../../wf_DrawTools.js";
import { Point2D } from "../../wf_CustomTypes.js";

export class BackButton extends Entity
{
	private targetScene: string;

	constructor(inherited: Record<string, any> = {})
	{
		super(inherited);
		this.useText = true;
		this.useClick = true;
		this.width = 60;
		this.height = 60;
		this.positionX = -this.WorldFather.halfScreenWidth + this.halfWidth;
		this.positionY = -this.WorldFather.halfScreenHeight + this.halfHeight;
		this.textFont = "iconFont";
		this.text = [""]
		this.color = WFColors.WorldFatherGrey;
		this.borderColor = WFColors.WorldFatherRed;
		this.textColor = WFColors.white;
		this.borderRadius = [0, 0, 15, 0];
		this.borderWidth = 15;
		this.Scene.clickableObjects[this.name] = this;
		this.targetScene = inherited["targetScene"] ?? "";
	}

	override draw(ctx: CanvasRenderingContext2D): void
	{
		DrawTools.roundedBox(ctx, this);
		if (this.useImage) this.drawImage(ctx);
		if (this.useText) this.drawText(ctx);
	}

	override onClicked(worldCoords: Point2D, coords: MouseEvent, data: Record<string, any>): void
	{
		if(data["type"] == "up")
		{
			if(this.targetScene != "") this.WorldFather.swapScene(this.targetScene);
			else this.WorldFather.swapToLastScene();
		}
	}
}