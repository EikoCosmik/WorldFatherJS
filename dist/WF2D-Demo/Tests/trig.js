import { Scene } from "../../WorldFatherX/wf_Scenes/wf_Scene.js";
import { BackButton } from "../../WorldFatherX/wf_Entities/wf_InternalEntities/wf_BackButton.js";
import { Utils } from "../../WorldFatherX/wf_Utils.js";
export class gridScene extends Scene {
    onSetup() {
        this.addEntity(BackButton, { layer: "_topUI", targetScene: "TestScenes" });
    }
    onDraw(ctx) {
        ctx.beginPath();
        ctx.arc(0, 0, 100, 0, Utils.Tau);
    }
}
//# sourceMappingURL=trig.js.map