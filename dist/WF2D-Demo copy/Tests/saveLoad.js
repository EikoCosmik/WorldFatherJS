import { BackButton } from "../../WorldFatherX/wf_Entities/wf_InternalEntities/wf_BackButton.js";
import { DevEntity } from "../../WorldFatherX/wf_Entities/wf_InternalEntities/wf_DevEntity.js";
import { Scene } from "../../WorldFatherX/wf_Scenes/wf_Scene.js";
export class saveLoad extends Scene {
    onSetup() {
        this.addEntity(BackButton, { layer: "_topUI", targetScene: "TestScenes" });
        this.addEntity(DevEntity, { name: "DevEntity", layer: "_topUI", useDraw: false });
    }
    onKeyEvent(code, action) {
        if (code == "KeyB" && action == "down")
            this.save();
    }
    save() {
        const saveObj = {};
        Object.keys(this).forEach((key) => {
            const value = this[key];
            switch (key) {
                case "_WorldFather":
                case "_collisionGrid":
                    break;
                case "_layers":
                    break;
                case "_importantObjects":
                    break;
                case "_clickableObjects":
                    break;
                default:
                    saveObj[key] = value;
                    break;
            }
        });
        console.log(saveObj);
    }
}
//# sourceMappingURL=saveLoad.js.map