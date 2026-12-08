import { WFColor, WFColors } from "../../wf_Colors.js";
import { Point2D } from "../../wf_CustomTypes.js";
import { ErrorManager } from "../../wf_ErrorManager.js";
import { Utils } from "../../wf_Utils.js";
import { Entity } from "./wf_Entity.js"; 

export class StatusBar extends Entity
{
	//protected isInverted: boolean;
	//protected isVerticle: boolean;
	protected drawBackground: boolean;
	protected backgroundColor: WFColor;
	protected inversePercent: number;
	protected value: number;
	protected percent: number;
	protected max: number;
	protected min: number;
	protected fillVertexArray: Point2D[];
	
	constructor(inherited: Record<string, any> = {})
	{
		super(inherited);

		//this.isInverted = inherited["isInverted"] ?? false;
		//this.isVerticle = inherited["isVerticle"] ?? false;
		this.drawBackground = inherited["drawBackground"] ?? true;
		this.backgroundColor = inherited["backgroundColor"] ?? WFColors.lime;
		this.inversePercent = inherited["inversePercent"] ?? 0;
		this.value = inherited["value"] ?? 100;
		this.percent = inherited["percent"] ?? 1;
		this.max = inherited["max"] ?? 100;
		this.min = inherited["min"] ?? 0;
		this.fillVertexArray = [];
		this.setFillShapeArray();
	}

	override draw(ctx: CanvasRenderingContext2D): void
	{
		if (this.verticies.length != 4 || this.shape.length != 4 || this.fillVertexArray.length != 4) ErrorManager.throwError("Status Bar Error, Current setup only works for rectangles, override at your own risk.");

		if(this.drawBackground)
		{
			ctx.fillStyle = this.backgroundColor.toString();
			ctx.beginPath();
			this._tracePath(ctx, this.verticies);
			ctx.closePath();
			ctx.fill("evenodd");
		}

		ctx.beginPath();
		this._tracePath(ctx, this.fillVertexArray);
		ctx.fillStyle = this.color.toString();
		ctx.closePath();
		ctx.fill();
	}

	override onUpdateWorldData(): void
	{
		this.setFillShapeArray();
	}

	updateStat(inStat: any)
	{
		this.value = Utils.clamp(parseInt(inStat), this.min, this.max);
		this.percent = this.value / this.max;
		this.inversePercent = 1 - this.percent;
		this.setFillShapeArray();
	}

	setFillShapeArray()
	{
		let minX: number = Infinity;
		let maxX: number = -Infinity;
		let minY: number = Infinity;
		let maxY: number = -Infinity;

		this.shape.forEach(point =>
		{
			if (point.x < minX) minX = point.x;
			if (point.x > maxX) maxX = point.x;
			if (point.y < minY) minY = point.y;
			if (point.y > maxY) maxY = point.y;
		});

		const fillShapeArray = 
		[
			{ x: minX, y: minY },
			{ x: minX + ((maxX - minX) * this.percent), y: minY },
			{ x: minX + ((maxX - minX) * this.percent), y: maxY },
			{ x: minX, y: maxY }
		]

		this.fillVertexArray = this.shapeArrayToWorldVetexArray(fillShapeArray);
	}
}