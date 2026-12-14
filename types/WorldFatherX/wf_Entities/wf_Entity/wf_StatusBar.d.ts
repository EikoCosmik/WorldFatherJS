import { WFColor } from "../../wf_Colors.js";
import { Point2D } from "../../wf_CustomTypes.js";
import { Entity } from "./wf_Entity.js";
export declare class StatusBar extends Entity {
    protected _sbDrawBackground: boolean;
    protected _sbBackgroundColor: WFColor;
    protected _sbInversePercent: number;
    protected _sbValue: number;
    protected _sbPercent: number;
    protected _sbMax: number;
    protected _sbMin: number;
    protected _sbFillVertexArray: Point2D[];
    constructor(inherited?: Record<string, any>);
    draw(ctx: CanvasRenderingContext2D): void;
    onUpdateWorldData(): void;
    updateStat(inStat: any): void;
    setFillShapeArray(): void;
}
//# sourceMappingURL=wf_StatusBar.d.ts.map