import { Scene } from "../../WorldFatherX/wf_Scenes/wf_Scene.js";
import { BackButton } from "../../WorldFatherX/wf_Entities/wf_InternalEntities/wf_BackButton.js";
import { Entity } from "../../WorldFatherX/wf_Entities/wf_Entity/wf_Entity.js";
//import { DevEntity } from "../../WorldFatherX/wf_Entities/wf_InternalEntities/wf_DevEntity.js";
import { WFColors } from "../../WorldFatherX/wf_Colors.js";
import { Utils } from "../../WorldFatherX/wf_Utils.js";
import { Point2D } from "../../WorldFatherX/wf_CustomTypes.js";

export class TestIdle extends Scene
{
	protected _spinnerLength: number = 500;

	protected _spinnerPadding: number = (this.WorldFather.screenHeight - this._spinnerLength * 2) * 0.5;

	protected _spinnerCenter: Point2D = { x: -this.WorldFather.halfScreenWidth + this._spinnerPadding + this._spinnerLength, y: 0};

	protected _dateTime: Date = new Date();

	override onSetup(): void
	{
		this.addEntity(BackButton, { layer: "_topUI", targetScene: "Demos" });
		this.addEntity(spinner, { name: "millisecond", color: WFColors.red, positionX: this._spinnerCenter.x, positionY: this._spinnerCenter.y });
		this.addEntity(spinner, { name: "second", color: WFColors.orange, positionX: this._spinnerCenter.x, positionY: this._spinnerCenter.y });
		this.addEntity(spinner, { name: "minute", color: WFColors.yellow, positionX: this._spinnerCenter.x, positionY: this._spinnerCenter.y });
		this.addEntity(spinner, { name: "hour", color: WFColors.lime, positionX: this._spinnerCenter.x, positionY: this._spinnerCenter.y });
		//this.addEntity(spinner, { name: "day", positionX: this._spinnerCenter.x, positionY: this._spinnerCenter.y });
		//this.addEntity(spinner, { name: "month", positionX: this._spinnerCenter.x, positionY: this._spinnerCenter.y });
		//this.addEntity(spinner, { name: "date", positionX: this._spinnerCenter.x, positionY: this._spinnerCenter.y });
		//this.addEntity(spinner, { name: "year", positionX: this._spinnerCenter.x, positionY: this._spinnerCenter.y });
	}

	override draw(ctx: CanvasRenderingContext2D): void
	{
		ctx.lineWidth = 2;
		ctx.setLineDash([10, 10]);
		ctx.strokeStyle = WFColors.WorldFatherGrey.toString();
		ctx.beginPath();
		ctx.arc(this._spinnerCenter.x, this._spinnerCenter.y, this._spinnerLength, 0, Utils.Tau);
		ctx.stroke();
		ctx.setLineDash([]);

		ctx.fillStyle = WFColors.white.toString();
		ctx.strokeStyle = WFColors.white.toString();
		this.debugSpinnerPadding(ctx);
		this.debugDisplayTime(ctx);
	}

	debugDisplayTime(ctx: CanvasRenderingContext2D): void
	{
		let fontSize = 50;
		let linePadding = 0;
		let padStart = 19;
		ctx.font = `${fontSize}px monospace`;
		const ms = this._dateTime.getMilliseconds();
		const sec = this._dateTime.getSeconds() + (ms * 0.001);
		const min = this._dateTime.getMinutes() + (sec * 0.0166667);
		const hr = this._dateTime.getHours() + (min * 0.0166667);
		ctx.fillText(`${`getMilliseconds:`.padStart(padStart)} ${ms}`, 100, -this.WorldFather.halfScreenHeight + (linePadding += fontSize));
		ctx.fillText(`${`getSeconds:`.padStart(padStart)} ${sec}`, 100, -this.WorldFather.halfScreenHeight + (linePadding += fontSize));
		ctx.fillText(`${`getMinutes:`.padStart(padStart)} ${min}`, 100, -this.WorldFather.halfScreenHeight + (linePadding += fontSize));
		ctx.fillText(`${`getHours:`.padStart(padStart)} ${hr}`, 100, -this.WorldFather.halfScreenHeight + (linePadding += fontSize));

		//ctx.fillText(`${`getFullYear:`.padStart(padStart)} ${this._dateTime.getFullYear()}`, 100, -this.WorldFather.halfScreenHeight + (linePadding += fontSize));
		//ctx.fillText(`${`getMonth:`.padStart(padStart)} ${this._dateTime.getMonth()}`, 100, -this.WorldFather.halfScreenHeight + (linePadding += fontSize));
		//ctx.fillText(`${`getDate:`.padStart(padStart)} ${this._dateTime.getDate()}`, 100, -this.WorldFather.halfScreenHeight + (linePadding += fontSize));
		//ctx.fillText(`${`getDay:`.padStart(padStart)} ${this._dateTime.getDay()}`, 100, -this.WorldFather.halfScreenHeight + (linePadding += fontSize));
	}

	debugSpinnerPadding(ctx: CanvasRenderingContext2D): void
	{
		ctx.beginPath();
		ctx.moveTo(this._spinnerCenter.x, -this.WorldFather.halfScreenHeight);
		ctx.lineTo(this._spinnerCenter.x, -this.WorldFather.halfScreenHeight + this._spinnerPadding);

		ctx.moveTo(this._spinnerCenter.x, this.WorldFather.halfScreenHeight);
		ctx.lineTo(this._spinnerCenter.x, this.WorldFather.halfScreenHeight - this._spinnerPadding);

		ctx.moveTo(-this.WorldFather.halfScreenWidth, 0);
		ctx.lineTo(-this.WorldFather.halfScreenWidth + this._spinnerPadding, 0);
		ctx.stroke();
	}

	override update(dt: number): void
	{
		this._dateTime = new Date();

		const ms = this._dateTime.getMilliseconds();
		const sec = this._dateTime.getSeconds() + (ms * 0.001);
		const min = this._dateTime.getMinutes() + (sec * 0.0166667);
		const hr = this._dateTime.getHours() + (min * 0.0166667);

		this.importantObjects["millisecond"].rotation = this.timeToAngle(ms, 1000) - 90;
		this.importantObjects["second"].rotation = this.timeToAngle(sec, 60) - 90;
		this.importantObjects["minute"].rotation = this.timeToAngle(min, 60) - 90;
		this.importantObjects["hour"].rotation = this.timeToAngle(hr, 12) - 90;
	}

	timeToAngle(curTime: number, maxTime: number): number
	{
		return 360 * Utils.percentBetween(curTime, 0, maxTime);
	}
}

class spinner extends Entity
{
	override onSetup(): void
	{
		this.width = 500;
		this.height = 5;
		this.shape = 
		[
			{ x: 0, y: -0.5},
			{ x: 1, y: -0.5},
			{ x: 1, y: 0.5 },
			{ x: 0, y: 0.5 },
		];
	}
}