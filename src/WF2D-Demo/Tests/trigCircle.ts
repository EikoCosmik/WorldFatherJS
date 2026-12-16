import { Scene } from "../../WorldFatherX/wf_Scenes/wf_Scene.js";
import { BackButton } from "../../WorldFatherX/wf_Entities/wf_InternalEntities/wf_BackButton.js";
import { Utils } from "../../WorldFatherX/wf_Utils.js";
import { WFColor, WFColors } from "../../WorldFatherX/wf_Colors.js";

export class trigCircle extends Scene
{
	private radius: number = 250;
	private angle: number = 0;
	private lineWidth: number = 10;
	private padEnd: number = 6;
	private textFixed: number = 10;
	private textDrawX: number = 25;
	private fontSize: number = 38;
	private textDrawY: number = 60 - this.fontSize;

	override onSetup(): void
	{
		this.addEntity(BackButton, { layer: "_topUI", targetScene: "TestScenes" });
	}

	override onDraw(ctx: CanvasRenderingContext2D): void
	{
		this.angle += 1;
		this.textDrawY = 60 - this.fontSize;
		const radians = Utils.getRadians(this.angle);
		const sin = Math.sin(radians);
		const cos = Math.cos(radians);
		const tan = Math.tan(radians);
		const cot = 1 / tan;
		const versin = (1 - cos);
		const cvs = (1 - sin);
		const sec = 1 / cos;
		const csc = 1 / sin;
		const exsec = sec - 1;
		const excsc = csc - 1;
		const sinR = sin * this.radius;
		const cosR = cos * this.radius;
		const versinR = versin * this.radius;
		const cvsR = cvs * this.radius;
		const secR = sec * this.radius;
		const cscR = csc * this.radius;
		const exsecR = exsec * this.radius;
		const excscR = excsc * this.radius;

		const xNeg = -Math.sign(cos);
		const yNeg = -Math.sign(sin);

		const exDistance = 75;
		const seccscDistance = 50;
		const vercvsDist = 25;

		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
		
		ctx.font = `${this.fontSize}px monospace`;
		ctx.lineWidth = this.lineWidth * 0.5;
		ctx.lineCap = "round";

		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

		const gridColor = new WFColor({ r: 150, g: 150, b: 150, a: 55 });
		ctx.setLineDash([10, 10]);
		this.drawLine(ctx, -100000, 0, 100000, 0, gridColor);
		this.drawLine(ctx, 0, -100000, 0, 100000, gridColor);
		this.drawLine(ctx, this.radius, this.radius, -this.radius, this.radius, gridColor);
		this.drawLine(ctx, -this.radius, this.radius, -this.radius, -this.radius, gridColor);
		this.drawLine(ctx, -this.radius, -this.radius, this.radius, -this.radius, gridColor);
		this.drawLine(ctx, this.radius, -this.radius, this.radius, this.radius, gridColor);
		ctx.setLineDash([]);
		this.drawCompas(ctx, gridColor.toString());

		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

		const markerColor = new WFColor({ r: 150, g: 150, b: 150 });
		this.drawLine(ctx, secR, exDistance * yNeg, secR, exDistance * -yNeg, markerColor);
		this.drawLine(ctx, exDistance * xNeg, cscR, exDistance * -xNeg, cscR, markerColor);

		this.drawLine(ctx, cosR, vercvsDist * yNeg, cosR, vercvsDist * -yNeg, markerColor);
		this.drawLine(ctx, vercvsDist * xNeg, sinR, vercvsDist * -xNeg, sinR, markerColor);


		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

		ctx.lineWidth = this.lineWidth;

		ctx.fillStyle = WFColors.white.toString(); 
		this.drawText(ctx, `θ`, this.angle);
		this.drawShape(ctx, cosR, sinR);
		
		this.drawTrig(ctx, `exsec`, exsec, this.radius, exDistance * yNeg, this.radius + exsecR, exDistance * yNeg, WFColors.ruby);
		this.drawTrig(ctx, `excsc`, excsc, exDistance * xNeg, this.radius, exDistance * xNeg, this.radius + excscR, WFColors.green);

		this.drawTrig(ctx, `sec`, sec, 0, seccscDistance * yNeg, secR, seccscDistance * yNeg, WFColors.aqua);
		this.drawTrig(ctx, `csc`, csc, seccscDistance * xNeg, 0, seccscDistance * xNeg, cscR, WFColors.magenta);

		this.drawTrig(ctx, `sin`, sin, 0, 0, 0, sinR, WFColors.red);
		this.drawLine(ctx, cosR, 0, cosR, sinR, WFColors.red, true);
		this.drawTrig(ctx, `cos`, cos, 0, 0, cosR, 0, WFColors.blue);
		this.drawLine(ctx, 0, sinR, cosR, sinR, WFColors.blue, true);

		this.drawTrig(ctx, `tan`, tan, cosR, sinR, (cos + sin * tan) * this.radius, (sin - cos * tan) * this.radius, WFColors.yellow);
		this.drawTrig(ctx, `cot`, cot, cosR, sinR, (cos - sin * cot) * this.radius, (sin + cos * cot) * this.radius, WFColors.orange);

		this.drawTrig(ctx, `versin`, versin, cosR, vercvsDist * yNeg, cosR + versinR, vercvsDist * yNeg, WFColors.lime);
		this.drawTrig(ctx, `cvs`, cvs, vercvsDist * xNeg, sinR, vercvsDist * xNeg, cvsR + sinR, WFColors.cyan);
		
		//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

		ctx.lineCap = "butt";
	}

	drawShape(ctx: CanvasRenderingContext2D, cos: number, sin: number)
	{
		ctx.strokeStyle = WFColors.white.toString();

		ctx.beginPath();
		ctx.arc(0, 0, this.radius, 0, Utils.Tau);
		ctx.stroke();

		ctx.beginPath();
		ctx.moveTo(0, 0);
		ctx.lineTo(cos, sin);
		ctx.stroke();
	}

	drawTrig(ctx: CanvasRenderingContext2D, name: string, value: number, x1: number, y1: number, x2: number, y2: number, color: WFColor)
	{
		this.drawLine(ctx, x1, y1, x2, y2, color, true);
		this.drawText(ctx, name, value);
	}

	drawLine(ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number, color: WFColor, drawSE: boolean = false)
	{
		ctx.fillStyle = color.toString();
		ctx.strokeStyle = color.toString();
		ctx.beginPath();
		ctx.moveTo(x1, y1);
		ctx.lineTo(x2, y2);
		ctx.stroke();

		if (drawSE)
		{
			ctx.lineWidth = this.lineWidth * 0.25;
			ctx.beginPath();
			ctx.arc(x1, y1, 25, 0, Utils.Tau);
			ctx.rect(x2 - 12.5, y2 - 12.5, 25, 25);
			ctx.stroke();
			ctx.lineWidth = this.lineWidth;
		}
	}

	drawText(ctx: CanvasRenderingContext2D, name: string, value: number)
	{
		const isNeg = value < 0;
		const strName = name.padStart(this.padEnd);
		const strDivide = isNeg ? ":" : ": ";
		const strNum = value.toFixed(this.textFixed).slice(0, isNeg ? 1 + this.textFixed : this.textFixed);

		ctx.fillText(`${strName}${strDivide}${strNum}`, -this.WorldFather.halfScreenWidth + this.textDrawX, -this.WorldFather.halfScreenHeight + (this.textDrawY += this.fontSize));
	}

	drawCompas(ctx: CanvasRenderingContext2D, color: string)
	{
		ctx.strokeStyle = color;
		ctx.fillStyle = color;

		const quarterHeight = -this.WorldFather.halfScreenHeight + (this.WorldFather.halfScreenHeight / 2);
		const quarterWidth = this.WorldFather.halfScreenWidth - (this.WorldFather.halfScreenWidth / 2);

		ctx.beginPath();
		
		ctx.lineTo(quarterWidth, quarterHeight + 100);
		ctx.lineTo(quarterWidth, quarterHeight - 100);

		ctx.moveTo(quarterWidth + 100, quarterHeight);
		ctx.lineTo(quarterWidth - 100, quarterHeight);

		ctx.moveTo(quarterWidth + 25, quarterHeight + 75);
		ctx.lineTo(quarterWidth, quarterHeight + 100);
		ctx.lineTo(quarterWidth - 25, quarterHeight + 75);

		ctx.moveTo(quarterWidth + 25, quarterHeight - 75);
		ctx.lineTo(quarterWidth, quarterHeight - 100);
		ctx.lineTo(quarterWidth - 25, quarterHeight - 75);

		ctx.moveTo(quarterWidth + 75, quarterHeight + 25);
		ctx.lineTo(quarterWidth + 100, quarterHeight);
		ctx.lineTo(quarterWidth + 75, quarterHeight - 25);

		ctx.moveTo(quarterWidth - 75, quarterHeight + 25);
		ctx.lineTo(quarterWidth - 100, quarterHeight);
		ctx.lineTo(quarterWidth - 75, quarterHeight - 25);

		ctx.stroke();

		ctx.fillText("-X", quarterWidth - 150, quarterHeight + this.fontSize * 0.25);
		ctx.fillText("+X", quarterWidth + 110, quarterHeight + this.fontSize * 0.25);
		ctx.fillText("-Y", quarterWidth - this.fontSize * 0.55, quarterHeight - 110);
		ctx.fillText("+Y", quarterWidth - this.fontSize * 0.55, quarterHeight + 140);
	}
}