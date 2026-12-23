import { Entity } from "../wf_Entity/wf_Entity.js";
export class CameraEntity extends Entity {
    _update(dt, parentalOverride = false) { }
    cameraUpdate(dt) {
        super._update(dt, true);
    }
}
//# sourceMappingURL=wf_Camera.js.map