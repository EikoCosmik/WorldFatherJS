import { Entity } from "../../../WorldFatherX/wf_Entities/wf_Entity/wf_Entity.js";
import { Point2D } from "../../../WorldFatherX/wf_CustomTypes.js";
export declare class DevEntity extends Entity {
    private originalColor;
    private invertedColor;
    isColliding: boolean;
    onSetup(): void;
    update(dt: number): void;
    onCollision(collidedObject: Entity): void;
    onDeath(): void;
    onClicked(worldCoords: Point2D, coords: MouseEvent, data?: Record<string, any>): void;
}
//# sourceMappingURL=wf_DevEntity.d.ts.map