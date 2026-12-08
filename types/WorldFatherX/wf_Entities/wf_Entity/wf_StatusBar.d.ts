import { WFColor } from "../../wf_Colors.js";
import { Point2D } from "../../wf_CustomTypes.js";
import { Entity } from "./wf_Entity.js";
export declare class StatusBar extends Entity {
    protected drawBackground: boolean;
    protected backgroundColor: WFColor;
    protected inversePercent: number;
    protected value: number;
    protected percent: number;
    protected max: number;
    protected min: number;
    protected fillVertexArray: Point2D[];
    constructor(inherited?: Record<string, any>);
    draw(ctx: CanvasRenderingContext2D): void;
    onUpdateWorldData(): void;
    updateStat(inStat: any): void;
    setFillShapeArray(): void;
}
//# sourceMappingURL=wf_StatusBar.d.ts.map