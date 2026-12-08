import { WFColor } from "./wf_Colors";
import { Entity } from "./wf_Entities/wf_Entity/wf_Entity";
import { Utils } from "./wf_Utils.js";

export class DrawTools
{
	static roundedBox(ctx: CanvasRenderingContext2D, obj: Entity)
	{
		ctx.lineWidth = obj.borderWidth;
		ctx.strokeStyle = obj.borderColor.toString();
		ctx.fillStyle = obj.color.toString();

		const startX = -obj.halfWidth + obj.paddingX + obj.borderWidth * 0.5;
		const startY = -obj.halfHeight + obj.paddingY + obj.borderWidth * 0.5;
		const width = obj.width - obj.paddingX * 2 - obj.borderWidth;
		const height = obj.height - obj.paddingY * 2 - obj.borderWidth;

		ctx.save();
		obj._resetCamera(ctx);
		ctx.translate(obj.worldPositionX, obj.worldPositionY);
		ctx.rotate(Utils.getRadians(obj.worldRotation));

		ctx.beginPath();
		ctx.roundRect(startX, startY, width, height, obj.borderRadius);
		ctx.closePath();

		if (obj.borderWidth > 0) ctx.stroke();
		ctx.fill();
		ctx.restore();		
	}

	static getLinearGradient(ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number, stops: { color: WFColor, percent: number }[])
	{
		const newGrad = ctx.createLinearGradient(x1, y1, x2, y2);
		stops.forEach(stop =>
		{
			newGrad.addColorStop(stop.percent, stop.color.toString());
		});
		return newGrad;
	}

	static getRadialGradient(ctx: CanvasRenderingContext2D, x1: number, y1: number, r1: number, x2: number, y2: number, r2: number, stops: { color: WFColor, percent: number }[])
	{
		const newGrad = ctx.createRadialGradient(x1, y1, r1, x2, y2, r2);
		stops.forEach(stop =>
		{
			newGrad.addColorStop(stop.percent, stop.color.toString());
		});
		return newGrad;
	}
}