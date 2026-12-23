import { Scene } from "../../WorldFatherX/wf_Scenes/wf_Scene.js";
import { Point2D } from "../../WorldFatherX/wf_CustomTypes.js";
export declare class TestIdle extends Scene {
    protected _spinnerLength: number;
    protected _spinnerPadding: number;
    protected _spinnerCenter: Point2D;
    protected _dateTime: Date;
    onSetup(): void;
    draw(ctx: CanvasRenderingContext2D): void;
    debugDisplayTime(ctx: CanvasRenderingContext2D): void;
    debugSpinnerPadding(ctx: CanvasRenderingContext2D): void;
    update(dt: number): void;
    timeToAngle(curTime: number, maxTime: number): number;
}
//# sourceMappingURL=TestIdle%20copy.d.ts.map