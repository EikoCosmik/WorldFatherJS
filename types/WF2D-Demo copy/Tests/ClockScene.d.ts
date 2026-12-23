import { Scene } from "../../WorldFatherX/wf_Scenes/wf_Scene.js";
import { Point2D } from "../../WorldFatherX/wf_CustomTypes.js";
export declare class ClockScene extends Scene {
    protected _spinnerLength: number;
    protected _spinnerPadding: number;
    protected _spinnerCenter: Point2D;
    onSetup(): void;
    draw(ctx: CanvasRenderingContext2D): void;
}
//# sourceMappingURL=ClockScene.d.ts.map