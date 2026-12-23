import { Scene } from "../../WorldFatherX/wf_Scenes/wf_Scene.js";
import { Entity } from "../../WorldFatherX/wf_Entities/wf_Entity/wf_Entity.js";
import { Grid } from "../../WorldFatherX/wf_Entities/wf_Entity/wf_Grid.js";
import { WFColors } from "../../WorldFatherX/wf_Colors.js";
import { BackButton } from "../../WorldFatherX/wf_Entities/wf_InternalEntities/wf_BackButton.js";
import { DevEntity } from "../../WorldFatherX/wf_Entities/wf_InternalEntities/wf_DevEntity.js";
export class gridScene extends Scene {
    onSetup() {
        this.addEntity(BackButton, { layer: "_topUI", targetScene: "TestScenes" });
        this.addEntity(DevEntity, { name: "DevEntity" });
        this.addEntity(Grid, { name: "gridObj", width: 500, height: 500, drawGrid: true, drawCells: true, padding: 10, gridGap: 10, layer: "_hindGrid" });
        this.importantObjects["gridObj"].setParent(this.importantObjects["DevEntity"]);
        this.addEntity(Entity, { name: "limeEntity", color: WFColors.lime });
        this.importantObjects["limeEntity"].setParent(this.importantObjects["gridObj"].getCellReference(0, 0));
    }
}
//# sourceMappingURL=gridScene.js.map