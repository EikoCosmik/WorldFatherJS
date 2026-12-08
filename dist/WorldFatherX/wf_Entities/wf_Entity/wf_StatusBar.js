import { WFColors } from "../../wf_Colors.js";
import { ErrorManager } from "../../wf_ErrorManager.js";
import { Utils } from "../../wf_Utils.js";
import { Entity } from "./wf_Entity.js";
export class StatusBar extends Entity {
    drawBackground;
    backgroundColor;
    inversePercent;
    value;
    percent;
    max;
    min;
    fillVertexArray;
    constructor(inherited = {}) {
        super(inherited);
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
    draw(ctx) {
        if (this.verticies.length != 4 || this.shape.length != 4 || this.fillVertexArray.length != 4)
            ErrorManager.throwError("Status Bar Error, Current setup only works for rectangles, override at your own risk.");
        if (this.drawBackground) {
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
    onUpdateWorldData() {
        this.setFillShapeArray();
    }
    updateStat(inStat) {
        this.value = Utils.clamp(parseInt(inStat), this.min, this.max);
        this.percent = this.value / this.max;
        this.inversePercent = 1 - this.percent;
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
            { x: minX + ((maxX - minX) * this.percent), y: minY },
            { x: minX + ((maxX - minX) * this.percent), y: maxY },
            { x: minX, y: maxY }
        ];
        this.fillVertexArray = this.shapeArrayToWorldVetexArray(fillShapeArray);
    }
}
//# sourceMappingURL=wf_StatusBar.js.map