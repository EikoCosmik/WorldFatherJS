import { WFColors } from "../../WorldFatherX/wf_Colors.js";
import { Entity } from "../../WorldFatherX/wf_Entities/wf_Entity/wf_Entity.js";
import { BackButton } from "../../WorldFatherX/wf_Entities/wf_InternalEntities/wf_BackButton.js";
import { DevEntity } from "../../WorldFatherX/wf_Entities/wf_InternalEntities/wf_DevEntity.js";
import { Scene } from "../../WorldFatherX/wf_Scenes/wf_Scene.js";
import { Utils } from "../../WorldFatherX/wf_Utils.js";
export class sortOf3D extends Scene {
    onSetup() {
        this.addEntity(BackButton, { layer: "_topUI", targetScene: "TestScenes" });
        this.addEntity(DevEntity, { name: "DevEntity", layer: "_topUI", useDraw: false });
        this.addEntity(fake3dTetrahedron, { name: "fake3d" });
    }
    update(dt) {
    }
}
class fake3dTetrahedron extends Entity {
    shape3d = [];
    faces = [];
    onSetup() {
        this.shape3d =
            [
                { x: 0, y: 0, z: 0 },
                { x: 0, y: 1, z: 1 },
                { x: 1, y: 1, z: 0 },
                { x: 1, y: 0, z: 1 }
            ];
        this.faces =
            [
                new Entity({ shape: Utils.getShape(3), engine: this.WorldFather, color: WFColors.red }),
                new Entity({ shape: Utils.getShape(3), engine: this.WorldFather, color: WFColors.green }),
                new Entity({ shape: Utils.getShape(3), engine: this.WorldFather, color: WFColors.blue }),
                new Entity({ shape: Utils.getShape(3), engine: this.WorldFather, color: WFColors.yellow })
            ];
    }
    draw(ctx) {
    }
    onDraw(ctx) {
        this.faces[0].shape[0].x = this.shape3d[0].x;
        this.faces[0].shape[0].y = this.shape3d[0].y;
        this.faces[0].shape[1].x = this.shape3d[1].x;
        this.faces[0].shape[1].y = this.shape3d[1].y;
        this.faces[0].shape[2].x = this.shape3d[2].x;
        this.faces[0].shape[2].y = this.shape3d[2].y;
        this.faces[1].shape[0].x = this.shape3d[1].x;
        this.faces[1].shape[0].y = this.shape3d[1].y;
        this.faces[1].shape[1].x = this.shape3d[2].x;
        this.faces[1].shape[1].y = this.shape3d[2].y;
        this.faces[1].shape[2].x = this.shape3d[3].x;
        this.faces[1].shape[2].y = this.shape3d[3].y;
        this.faces[2].shape[0].x = this.shape3d[2].x;
        this.faces[2].shape[0].y = this.shape3d[2].y;
        this.faces[2].shape[1].x = this.shape3d[3].x;
        this.faces[2].shape[1].y = this.shape3d[3].y;
        this.faces[2].shape[2].x = this.shape3d[0].x;
        this.faces[2].shape[2].y = this.shape3d[0].y;
        this.faces[3].shape[0].x = this.shape3d[3].x;
        this.faces[3].shape[0].y = this.shape3d[3].y;
        this.faces[3].shape[1].x = this.shape3d[0].x;
        this.faces[3].shape[1].y = this.shape3d[0].y;
        this.faces[3].shape[2].x = this.shape3d[1].x;
        this.faces[3].shape[2].y = this.shape3d[1].y;
        this.faces[0].dirtyData = true;
        this.faces[0]._updateWorldData();
        this.faces[1].dirtyData = true;
        this.faces[1]._updateWorldData();
        this.faces[2].dirtyData = true;
        this.faces[2]._updateWorldData();
        this.faces[3].dirtyData = true;
        this.faces[3]._updateWorldData();
        this.faces[0]._draw(ctx);
        this.faces[1]._draw(ctx);
        this.faces[2]._draw(ctx);
        this.faces[3]._draw(ctx);
    }
}
//# sourceMappingURL=sortOf3D.js.map