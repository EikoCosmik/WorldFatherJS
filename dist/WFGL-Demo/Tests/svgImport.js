import { Entity } from "../../WorldFatherX/wf_Entities/wf_Entity/wf_Entity.js";
import { BackButton } from "../../WorldFatherX/wf_Entities/wf_InternalEntities/wf_BackButton.js";
import { DevEntity } from "../../WorldFatherX/wf_Entities/wf_InternalEntities/wf_DevEntity.js";
import { Scene } from "../../WorldFatherX/wf_Scenes/wf_Scene.js";
export class svgImport extends Scene {
    onSetup() {
        this.addEntity(BackButton, { layer: "_topUI", targetScene: "TestScenes" });
        this.addEntity(DevEntity, { name: "DevEntity", layer: "_topUI", useDraw: false });
        this.addEntity(Entity, { name: "Utah", SVGShapePath: "../WorldFatherAssets/Utah.svg", width: 500, height: 500 });
        this.importantObjects["Utah"].setParent(this.importantObjects["DevEntity"]);
    }
    update(dt) {
    }
}
//# sourceMappingURL=svgImport.js.map