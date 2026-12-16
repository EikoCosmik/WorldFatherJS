import { Scene } from "../../WorldFatherX/wf_Scenes/wf_Scene.js";
import { WFColor } from "../../WorldFatherX/wf_Colors.js";
export declare class trigCircle extends Scene {
    private radius;
    private angle;
    private lineWidth;
    private padEnd;
    private textFixed;
    private textDrawX;
    private fontSize;
    private textDrawY;
    onSetup(): void;
    onDraw(ctx: CanvasRenderingContext2D): void;
    drawShape(ctx: CanvasRenderingContext2D, cos: number, sin: number): void;
    drawTrig(ctx: CanvasRenderingContext2D, name: string, value: number, x1: number, y1: number, x2: number, y2: number, color: WFColor): void;
    drawLine(ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number, color: WFColor, drawSE?: boolean): void;
    drawText(ctx: CanvasRenderingContext2D, name: string, value: number): void;
    drawCompas(ctx: CanvasRenderingContext2D, color: string): void;
}
//# sourceMappingURL=trigCircle.d.ts.map