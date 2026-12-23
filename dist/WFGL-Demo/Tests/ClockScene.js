import { Scene } from "../../WorldFatherX/wf_Scenes/wf_Scene.js";
import { BackButton } from "../../WorldFatherX/wf_Entities/wf_InternalEntities/wf_BackButton.js";
import { Entity } from "../../WorldFatherX/wf_Entities/wf_Entity/wf_Entity.js";
import { WFColor } from "../../WorldFatherX/wf_Colors.js";
import { Utils } from "../../WorldFatherX/wf_Utils.js";
export class ClockScene extends Scene {
    _spinnerLength = 500;
    _spinnerPadding = (this.WorldFather.screenHeight - this._spinnerLength * 2) * 0.5;
    _spinnerCenter = { x: -this.WorldFather.halfScreenWidth + this._spinnerPadding + this._spinnerLength, y: 0 };
    onSetup() {
        this.addEntity(BackButton, { layer: "_topUI", targetScene: "Demos" });
        this.addEntity(Clock, { width: 500, height: 500, positionX: this._spinnerCenter.x, positionY: this._spinnerCenter.y });
    }
    draw(ctx) {
    }
}
class Clock extends Entity {
    misRadians = 0;
    secRadians = 0;
    minRadians = 0;
    horRadians = 0;
    marksRadians = Utils.getRadians(6);
    outlineColor = new WFColor({ r: 150, g: 150, b: 150 });
    backgroundColor = new WFColor({ r: 0, g: 0, b: 0 });
    minorMarkColor = new WFColor({ r: 100, g: 100, b: 100 });
    majorMarkColor = new WFColor({ r: 250, g: 250, b: 250 });
    misColor = new WFColor({ r: 225, g: 225, b: 225 });
    secColor = new WFColor({ r: 225, g: 225, b: 225 });
    minColor = new WFColor({ r: 225, g: 225, b: 225 });
    horColor = new WFColor({ r: 225, g: 225, b: 225 });
    marksPath = new Path2D;
    _dateTime = new Date();
    onSetup() {
        let ninety = Utils.getRadians(90);
        for (let i = 0; i < 15; i++) {
            let rads = this.marksRadians * i;
            let rads1 = rads + ninety;
            let rads2 = rads + ninety * 2;
            let rads3 = rads + ninety * 3;
            let sinA = Math.sin(rads) * this.width;
            let cosA = Math.cos(rads) * this.width;
            let sinB = Math.sin(rads1) * this.width;
            let cosB = Math.cos(rads1) * this.width;
            let sinC = Math.sin(rads2) * this.width;
            let cosC = Math.cos(rads2) * this.width;
            let sinD = Math.sin(rads3) * this.width;
            let cosD = Math.cos(rads3) * this.width;
            let sizeMod = (i % 5 == 0) ? 0.85 : 0.95;
            this.marksPath.moveTo(this.positionX + cosA, this.positionY + sinA);
            this.marksPath.lineTo(this.positionX + cosA * sizeMod, this.positionY + sinA * sizeMod);
            this.marksPath.moveTo(this.positionX + cosB, this.positionY + sinB);
            this.marksPath.lineTo(this.positionX + cosB * sizeMod, this.positionY + sinB * sizeMod);
            this.marksPath.moveTo(this.positionX + cosC, this.positionY + sinC);
            this.marksPath.lineTo(this.positionX + cosC * sizeMod, this.positionY + sinC * sizeMod);
            this.marksPath.moveTo(this.positionX + cosD, this.positionY + sinD);
            this.marksPath.lineTo(this.positionX + cosD * sizeMod, this.positionY + sinD * sizeMod);
        }
    }
    update(dt) {
        this._dateTime = new Date();
        const mis = this._dateTime.getMilliseconds();
        const sec = this._dateTime.getSeconds() + (mis * 0.001);
        const min = this._dateTime.getMinutes() + (sec * 0.0166667);
        const hor = this._dateTime.getHours() + (min * 0.0166667);
        this.misRadians = Utils.getRadians(this.timeToAngle(mis, 1000));
        this.secRadians = Utils.getRadians(this.timeToAngle(sec, 60));
        this.minRadians = Utils.getRadians(this.timeToAngle(min, 60));
        this.horRadians = Utils.getRadians(this.timeToAngle(hor, 12));
    }
    timeToAngle(curTime, maxTime) {
        return (360 * Utils.percentBetween(curTime, 0, maxTime)) - 90;
    }
    draw(ctx) {
        const circle = new Path2D();
        circle.arc(this.positionX, this.positionY, this.width, 0, Utils.Tau);
        ctx.fillStyle = this.backgroundColor.toString();
        ctx.fill(circle);
        this.drawMarks(ctx);
        this.drawHands(ctx);
        ctx.lineWidth = 5;
        ctx.strokeStyle = this.outlineColor.toString();
        ctx.stroke(circle);
    }
    drawMarks(ctx) {
        ctx.lineWidth = 5;
        ctx.strokeStyle = this.majorMarkColor.toString();
        ctx.stroke(this.marksPath);
    }
    drawHands(ctx) {
        ctx.lineWidth = 2;
        ctx.strokeStyle = this.misColor.toString();
        ctx.beginPath();
        ctx.moveTo(this.positionX, this.positionY);
        ctx.lineTo(this.positionX + this.width * Math.cos(this.misRadians) * 0.9, this._positionY + this.width * Math.sin(this.misRadians) * 0.9);
        ctx.stroke();
        ctx.lineWidth = 5;
        ctx.strokeStyle = this.secColor.toString();
        ctx.beginPath();
        ctx.moveTo(this.positionX, this.positionY);
        ctx.lineTo(this.positionX + this.width * Math.cos(this.secRadians) * 0.8, this._positionY + this.width * Math.sin(this.secRadians) * 0.8);
        ctx.stroke();
        ctx.lineWidth = 7.5;
        ctx.strokeStyle = this.minColor.toString();
        ctx.beginPath();
        ctx.moveTo(this.positionX, this.positionY);
        ctx.lineTo(this.positionX + this.width * Math.cos(this.minRadians) * 0.7, this._positionY + this.width * Math.sin(this.minRadians) * 0.7);
        ctx.stroke();
        ctx.lineWidth = 10;
        ctx.strokeStyle = this.horColor.toString();
        ctx.beginPath();
        ctx.moveTo(this.positionX, this.positionY);
        ctx.lineTo(this.positionX + this.width * Math.cos(this.horRadians) * 0.6, this._positionY + this.width * Math.sin(this.horRadians) * 0.6);
        ctx.stroke();
    }
}
//# sourceMappingURL=ClockScene.js.map