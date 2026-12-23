import { WFColor } from "./wf_Colors";
import { Entity } from "./wf_Entities/wf_Entity/wf_Entity";
export declare class DrawTools {
    static roundedBox(ctx: CanvasRenderingContext2D, obj: Entity): void;
    static getLinearGradient(ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number, stops: {
        color: WFColor;
        percent: number;
    }[]): CanvasGradient;
    static getRadialGradient(ctx: CanvasRenderingContext2D, x1: number, y1: number, r1: number, x2: number, y2: number, r2: number, stops: {
        color: WFColor;
        percent: number;
    }[]): CanvasGradient;
}
//# sourceMappingURL=wf_DrawTools.d.ts.map