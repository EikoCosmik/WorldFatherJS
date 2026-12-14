import { WFColors } from "../../wf_Colors.js";
import { ErrorManager } from "../../wf_ErrorManager.js";
import { Utils } from "../../wf_Utils.js";
import { Entity } from "./wf_Entity.js";
export class StatusBar extends Entity {
    _sbDrawBackground;
    _sbBackgroundColor;
    _sbInversePercent;
    _sbValue;
    _sbPercent;
    _sbMax;
    _sbMin;
    _sbFillVertexArray;
    constructor(inherited = {}) {
        super(inherited);
        this._sbDrawBackground = inherited["drawBackground"] ?? true;
        this._sbBackgroundColor = inherited["backgroundColor"] ?? WFColors.lime;
        this._sbInversePercent = inherited["inversePercent"] ?? 0;
        this._sbValue = inherited["value"] ?? 100;
        this._sbPercent = inherited["percent"] ?? 1;
        this._sbMax = inherited["max"] ?? 100;
        this._sbMin = inherited["min"] ?? 0;
        this._sbFillVertexArray = [];
        this.setFillShapeArray();
    }
    draw(ctx) {
        if (this.verticies.length != 4 || this.shape.length != 4 || this._sbFillVertexArray.length != 4)
            ErrorManager.throwError("Status Bar Error, Current setup only works for rectangles, override at your own risk.");
        if (this._sbDrawBackground) {
            ctx.fillStyle = this._sbBackgroundColor.toString();
            ctx.beginPath();
            this._tracePath(ctx, this.verticies);
            ctx.closePath();
            ctx.fill("evenodd");
        }
        ctx.beginPath();
        this._tracePath(ctx, this._sbFillVertexArray);
        ctx.fillStyle = this.color.toString();
        ctx.closePath();
        ctx.fill();
    }
    onUpdateWorldData() {
        this.setFillShapeArray();
    }
    updateStat(inStat) {
        this._sbValue = Utils.clamp(parseInt(inStat), this._sbMin, this._sbMax);
        this._sbPercent = this._sbValue / this._sbMax;
        this._sbInversePercent = 1 - this._sbPercent;
        this.setFillShapeArray();
    }
    setFillShapeArray() {
        let minX = Infinity;
        let maxX = -Infinity;
        let minY = Infinity;
        let maxY = -Infinity;
        this.shape.forEach(point => {
            if (point.x < minX)
                minX = point.x;
            if (point.x > maxX)
                maxX = point.x;
            if (point.y < minY)
                minY = point.y;
            if (point.y > maxY)
                maxY = point.y;
        });
        const fillShapeArray = [
            { x: minX, y: minY },
            { x: minX + ((maxX - minX) * this._sbPercent), y: minY },
            { x: minX + ((maxX - minX) * this._sbPercent), y: maxY },
            { x: minX, y: maxY }
        ];
        this._sbFillVertexArray = this.shapeArrayToWorldVetexArray(fillShapeArray);
    }
}
//# sourceMappingURL=wf_StatusBar.js.map