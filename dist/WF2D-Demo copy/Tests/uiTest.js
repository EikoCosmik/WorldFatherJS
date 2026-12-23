import { WFColors } from "../../WorldFatherX/wf_Colors.js";
import { Grid } from "../../WorldFatherX/wf_Entities/wf_Entity/wf_Grid.js";
import { BackButton } from "../../WorldFatherX/wf_Entities/wf_InternalEntities/wf_BackButton.js";
import { DevEntity } from "../../WorldFatherX/wf_Entities/wf_InternalEntities/wf_DevEntity.js";
import { ImageBox } from "../../WorldFatherX/wf_Entities/wf_UITemplates/wf_ImageBox.js";
import { TextBox } from "../../WorldFatherX/wf_Entities/wf_UITemplates/wf_TextBox.js";
import { Scene } from "../../WorldFatherX/wf_Scenes/wf_Scene.js";
export class UITest extends Scene {
    onSetup() {
        this.addEntity(BackButton, { layer: "_topUI", targetScene: "TestScenes" });
        this.addEntity(DevEntity, { name: "DevEntity", height: 25, width: 25, layer: "_topUI" });
        this.addEntity(Grid, { name: "uiGrid", height: this.WorldFather.screenHeight, width: this.WorldFather.screenWidth, gridColumns: ["1fr", "1fr", "1fr"], gridRows: ["1fr", "1fr", "1fr", "1fr", "1fr"], padding: 15, gridGap: 15, drawCells: false });
        this.importantObjects["uiGrid"].setParent(this.importantObjects["DevEntity"]);
        this.addEntity(TextBox, { name: "test0" });
        this.importantObjects["test0"].setParent(this.importantObjects["uiGrid"].getCellReference(0, 0), true);
        this.addEntity(TextBox, { name: "test1", fontSize: 40 });
        this.importantObjects["test1"].setParent(this.importantObjects["uiGrid"].getCellReference(1, 0), true);
        this.addEntity(TextBox, { name: "test2", fontSize: 10 });
        this.importantObjects["test2"].setParent(this.importantObjects["uiGrid"].getCellReference(2, 0), true);
        this.addEntity(TextBox, { name: "test4", textAlign: "left" });
        this.importantObjects["test4"].setParent(this.importantObjects["uiGrid"].getCellReference(0, 1), true);
        this.addEntity(TextBox, { name: "test5", textAlign: "right" });
        this.importantObjects["test5"].setParent(this.importantObjects["uiGrid"].getCellReference(1, 1), true);
        this.addEntity(TextBox, { name: "test6", textSquish: false, fontSize: 40 });
        this.importantObjects["test6"].setParent(this.importantObjects["uiGrid"].getCellReference(3, 0), true);
        this.addEntity(TextBox, { name: "test3", textWrap: false });
        this.importantObjects["test3"].setParent(this.importantObjects["uiGrid"].getCellReference(4, 0), true);
        this.addEntity(ImageBox, { name: "img0" });
        this.importantObjects["img0"].setParent(this.importantObjects["uiGrid"].getCellReference(0, 2), true);
        this.addEntity(ImageBox, { name: "img1", imagePaddingX: 100, imagePaddingY: 100 });
        this.importantObjects["img1"].setParent(this.importantObjects["uiGrid"].getCellReference(1, 2), true);
        this.addEntity(ImageBox, { name: "img2", fillImage: true });
        this.importantObjects["img2"].setParent(this.importantObjects["uiGrid"].getCellReference(2, 2), true);
        this.addEntity(ImageBox, { name: "img3", fillImage: true, imagePaddingX: 100, imagePaddingY: 100 });
        this.importantObjects["img3"].setParent(this.importantObjects["uiGrid"].getCellReference(3, 2), true);
        this.addEntity(ImageBox, { name: "img4", imageSrc: "../../src/WorldFatherX/wf_Internals/LogoWhite_Large.png" });
        this.importantObjects["img4"].setParent(this.importantObjects["uiGrid"].getCellReference(4, 2), true);
        this.addEntity(ImageBox, { name: "img4", imageSrc: "../../src/WorldFatherX/wf_Internals/LogoWhite_Large.png", useText: true, text: ["WorldFather2D UI Test: Grids / Text / Images"], textOutlineColor: WFColors.black, textOutlineWidth: 5 });
        this.importantObjects["img4"].setParent(this.importantObjects["uiGrid"].getCellReference(3, 1), true);
    }
}
//# sourceMappingURL=uiTest.js.map