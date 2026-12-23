import { Entity } from "./wf_Entities/wf_Entity.js";
import { ErrorManager } from "./wf_ErrorManager.js";
export class Scene {
    entities = [];
    worldfather;
    constructor(inherited = {}) {
        this.worldfather = inherited["_engine"];
        this.addEntity(Entity);
    }
    _update(dt) {
        for (let i = this.entities.length - 1; i > -1; i--) {
            const entity = ErrorManager.setIfExists(this.entities[i], `wf_Scene._draw(): this.entities[i] did not exist, setting const entity`);
            entity._update(dt);
        }
        ;
    }
    _draw(gl) {
        gl.viewport(0, 0, this.worldfather.screenWidth, this.worldfather.screenHeight);
        gl.clearColor(0.08, 0.09, 0.12, 1);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.useProgram(this.worldfather.program);
        for (let i = this.entities.length - 1; i > -1; i--) {
            const entity = ErrorManager.setIfExists(this.entities[i], `wf_Scene._draw(): this.entities[i] did not exist, setting const entity`);
            entity._draw(gl);
        }
        ;
    }
    addEntity(entity, entityOverrides = {}) {
        entityOverrides["_engine"] = this.worldfather;
        entityOverrides["scene"] = this;
        const newEntity = new entity(entityOverrides);
        this.entities.push(newEntity);
    }
}
//# sourceMappingURL=wf_Scene.js.map