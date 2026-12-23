import { Entity } from "./wf_Entities/wf_Entity.js";
import { WorldFatherGL } from "./WorldFatherGL.js";
export declare class Scene {
    entities: Entity[];
    worldfather: WorldFatherGL;
    constructor(inherited?: Record<string, any>);
    _update(dt: number): void;
    _draw(gl: WebGL2RenderingContext): void;
    addEntity(entity: typeof Entity, entityOverrides?: Record<string, any>): void;
}
//# sourceMappingURL=wf_Scene.d.ts.map