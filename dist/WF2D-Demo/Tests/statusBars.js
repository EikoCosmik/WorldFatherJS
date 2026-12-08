import { Grid } from "../../WorldFatherX/wf_Entities/wf_Entity/wf_Grid.js";
import { StatusBar } from "../../WorldFatherX/wf_Entities/wf_Entity/wf_StatusBar.js";
import { BackButton } from "../../WorldFatherX/wf_Entities/wf_InternalEntities/wf_BackButton.js";
import { DevEntity } from "../../WorldFatherX/wf_Entities/wf_InternalEntities/wf_DevEntity.js";
import { Slider } from "../../WorldFatherX/wf_Entities/wf_UITemplates/wf_Slider.js";
import { Scene } from "../../WorldFatherX/wf_Scenes/wf_Scene.js";
export class statusBars extends Scene {
    testNumber = 0;
    onSetup() {
        this.addEntity(BackButton, { layer: "_topUI", targetScene: "TestScenes" });
        this.addEntity(DevEntity, { name: "DevEntity", height: 100, width: 100, layer: "_topUI" });
        this.addEntity(Grid, { name: "uiGrid", height: this.WorldFather.screenHeight, width: this.WorldFather.screenWidth, gridColumns: ["1fr", "1fr", "1fr"], gridRows: ["1fr", "1fr", "1fr", "1fr"], padding: 15, gridGap: 15, drawCells: false });
        this.importantObjects["uiGrid"].setParent(this.importantObjects["DevEntity"]);
        this.addEntity(StatusBar, { name: "sb1" });
        this.importantObjects["sb1"].setParent(this.importantObjects["uiGrid"].getCellReference(0, 0));
        this.addEntity(StatusBar, { name: "sb2", rotation: 90 });
        this.importantObjects["sb2"].setParent(this.importantObjects["uiGrid"].getCellReference(1, 0));
        this.addEntity(StatusBar, { name: "sb3", rotation: 180 });
        this.importantObjects["sb3"].setParent(this.importantObjects["uiGrid"].getCellReference(2, 0));
        this.addEntity(StatusBar, { name: "sb4", rotation: 270 });
        this.importantObjects["sb4"].setParent(this.importantObjects["uiGrid"].getCellReference(3, 0));
        this.addEntity(StatusBar, { name: "sb5", height: 25 });
        this.importantObjects["sb5"].setParent(this.importantObjects["uiGrid"].getCellReference(0, 1));
        this.addEntity(StatusBar, { name: "sb6", rotation: 90, height: 25 });
        this.importantObjects["sb6"].setParent(this.importantObjects["uiGrid"].getCellReference(1, 1));
        this.addEntity(StatusBar, { name: "sb7", rotation: 180, height: 25 });
        this.importantObjects["sb7"].setParent(this.importantObjects["uiGrid"].getCellReference(2, 1));
        this.addEntity(StatusBar, { name: "sb8", rotation: 270, height: 25 });
        this.importantObjects["sb8"].setParent(this.importantObjects["uiGrid"].getCellReference(3, 1));
        this.addEntity(Slider, { name: "sb9", height: 25 });
        this.importantObjects["sb9"].setParent(this.importantObjects["uiGrid"].getCellReference(0, 2));
        this.addEntity(Slider, { name: "sb10", rotation: 90, height: 25 });
        this.importantObjects["sb10"].setParent(this.importantObjects["uiGrid"].getCellReference(1, 2));
        this.addEntity(Slider, { name: "sb11", rotation: 180, height: 25 });
        this.importantObjects["sb11"].setParent(this.importantObjects["uiGrid"].getCellReference(2, 2));
        this.addEntity(Slider, { name: "sb12", rotation: 270, height: 25 });
        this.importantObjects["sb12"].setParent(this.importantObjects["uiGrid"].getCellReference(3, 2));
    }
    update(dt) {
        this.testNumber = (this.testNumber + 1) % 101;
        this.importantObjects["sb1"].updateStat(this.testNumber);
        this.importantObjects["sb2"].updateStat(this.testNumber);
        this.importantObjects["sb3"].updateStat(this.testNumber);
        this.importantObjects["sb4"].updateStat(this.testNumber);
        this.importantObjects["sb5"].updateStat(this.testNumber);
        this.importantObjects["sb6"].updateStat(this.testNumber);
        this.importantObjects["sb7"].updateStat(this.testNumber);
        this.importantObjects["sb8"].updateStat(this.testNumber);
    }
}
//# sourceMappingURL=statusBars.js.map