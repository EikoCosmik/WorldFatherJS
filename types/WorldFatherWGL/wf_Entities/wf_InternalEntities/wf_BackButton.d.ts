import { Entity } from "../wf_Entity/wf_Entity.js";
import { Point2D } from "../../wf_CustomTypes.js";
export declare class BackButton extends Entity {
    private targetScene;
    constructor(inherited?: Record<string, any>);
    draw(ctx: CanvasRenderingContext2D): void;
    onClicked(worldCoords: Point2D, coords: MouseEvent, data: Record<string, any>): void;
}
//# sourceMappingURL=wf_BackButton.d.ts.map