import { Scene } from "../../WorldFatherX/wf_Scenes/wf_Scene.js";
import { BackButton } from "../../WorldFatherX/wf_Entities/wf_InternalEntities/wf_BackButton.js";
import { Entity } from "../../WorldFatherX/wf_Entities/wf_Entity/wf_Entity.js";
import { WFColors } from "../../WorldFatherX/wf_Colors.js";
import { Utils } from "../../WorldFatherX/wf_Utils.js";
export class TestIdle extends Scene {
    _spinnerLength = 500;
    _spinnerPadding = (this.WorldFather.screenHeight - this._spinnerLength * 2) * 0.5;
    _spinnerCenter = { x: -this.WorldFather.halfScreenWidth + this._spinnerPadding + this._spinnerLength, y: 0 };
    _dateTime = new Date();
    onSetup() {
        this.addEntity(BackButton, { layer: "_topUI", targetScene: "Demos" });
        this.addEntity(spinner, { name: "millisecond", color: WFColors.red, positionX: this._spinnerCenter.x, positionY: this._spinnerCenter.y });
        this.addEntity(spinner, { name: "second", color: WFColors.orange, positionX: this._spinnerCenter.x, positionY: this._spinnerCenter.y });
        this.addEntity(spinner, { name: "minute", color: WFColors.yellow, positionX: this._spinnerCenter.x, positionY: this._spinnerCenter.y });
        this.addEntity(spinner, { name: "hour", color: WFColors.lime, positionX: this._spinnerCenter.x, positionY: this._spinnerCenter.y });
    }
    draw(ctx) {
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
    debugDisplayTime(ctx) {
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
    }
    debugSpinnerPadding(ctx) {
        ctx.beginPath();
        ctx.moveTo(this._spinnerCenter.x, -this.WorldFather.halfScreenHeight);
        ctx.lineTo(this._spinnerCenter.x, -this.WorldFather.halfScreenHeight + this._spinnerPadding);
        ctx.moveTo(this._spinnerCenter.x, this.WorldFather.halfScreenHeight);
        ctx.lineTo(this._spinnerCenter.x, this.WorldFather.halfScreenHeight - this._spinnerPadding);
        ctx.moveTo(-this.WorldFather.halfScreenWidth, 0);
        ctx.lineTo(-this.WorldFather.halfScreenWidth + this._spinnerPadding, 0);
        ctx.stroke();
    }
    update(dt) {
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
    timeToAngle(curTime, maxTime) {
        return 360 * Utils.percentBetween(curTime, 0, maxTime);
    }
}
class sector extends Entity {
}
class spinner extends Entity {
    onSetup() {
        this.width = 500;
        this.height = 5;
        this.shape =
            [
                { x: 0, y: -0.5 },
                { x: 1, y: -0.5 },
                { x: 1, y: 0.5 },
                { x: 0, y: 0.5 },
            ];
    }
}
//# sourceMappingURL=TestIdle%20copy.js.map