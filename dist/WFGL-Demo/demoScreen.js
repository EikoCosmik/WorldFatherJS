import { Scene } from "../WorldFatherX/wf_Scenes/wf_Scene.js";
import { WFColor } from "../WorldFatherX/wf_Colors.js";
import { Grid } from "../WorldFatherX/wf_Entities/wf_Entity/wf_Grid.js";
import { Button } from "../WorldFatherX/wf_Entities/wf_UITemplates/wf_Button.js";
import { TextBox } from "../WorldFatherX/wf_Entities/wf_UITemplates/wf_TextBox.js";
import { BackButton } from "../WorldFatherX/wf_Entities/wf_InternalEntities/wf_BackButton.js";
import { solarSystem } from "./Tests/solarSystem.js";
import { UITest } from "./Tests/uiTest.js";
import { cosmikHysteriaLogo } from "./Tests/CosmikHysteriaLogo.js";
import { statusBars } from "./Tests/statusBars.js";
import { gridScene } from "./Tests/gridScene.js";
import { svgImport } from "./Tests/svgImport.js";
import { AsteroidsMenuScene } from "./Demos/Asteroids.js";
import { saveLoad } from "./Tests/saveLoad.js";
export class demoScreen extends Scene {
    onSetup() {
        this.addEntity(Grid, { name: "mainMenuGrid", height: this.WorldFather.screenHeight, width: this.WorldFather.screenWidth, gridColumns: ["100", "1fr", "100"], gridRows: ["100", "200", "1fr", "100"] });
        this.addEntity(Grid, { name: "menuOptions", gridColumns: ["100", "1fr", "100"], gridRows: ["1fr", "1fr", "1fr"], drawGrid: false, drawCells: false, padding: 50, gridGap: 50 });
        this.importantObjects["menuOptions"].setParent(this.importantObjects["mainMenuGrid"].getCellReference(2, 1), true);
        this.addEntity(TextBox, { name: "title", useText: true, text: ["WorldFather2D Demo"] });
        this.importantObjects["title"].setParent(this.importantObjects["mainMenuGrid"].getCellReference(1, 1), true);
        this.addEntity(Button, { name: "testScenes", borderColor: new WFColor({ r: 0, g: 119, b: 119 }), text: ["Tests"], onClick: (worldCoords, coords, data = {}) => { if (data["type"] == "up")
                this.WorldFather.createAndOrSwap(TestScenes, "TestScenes"); } });
        this.importantObjects["testScenes"].setParent(this.importantObjects["menuOptions"].getCellReference(0, 1), true);
        this.addEntity(Button, { name: "Demos", borderColor: new WFColor({ r: 119, g: 0, b: 119 }), text: ["Demos"], onClick: (worldCoords, coords, data = {}) => { if (data["type"] == "up")
                this.WorldFather.createAndOrSwap(Demos, "Demos"); } });
        this.importantObjects["Demos"].setParent(this.importantObjects["menuOptions"].getCellReference(1, 1), true);
        this.addEntity(TextBox, { name: "controls", text: ["WASD & Mouse Compatible! Some scenes use them, have fun!\n\nClick on the above buttons to see demo Scenes"] });
        this.importantObjects["controls"].setParent(this.importantObjects["menuOptions"].getCellReference(2, 1), true);
    }
}
export class TestScenes extends Scene {
    onSetup() {
        this.addEntity(BackButton, { layer: "_topUI", targetScene: "demoScreen" });
        const defaultBorderColor = new WFColor({ r: 0, g: 119, b: 119 });
        this.addEntity(Grid, { name: "menu", height: this.WorldFather.screenHeight, width: this.WorldFather.screenWidth, gridColumns: ["1fr", "1fr", "1fr"], gridRows: ["1fr", "1fr", "1fr", "1fr", "1fr"], padding: 50, gridGap: 50 });
        this.addEntity(Button, { name: "XXXXX01", borderColor: defaultBorderColor, text: ["Grids Test"], onClick: (worldCoords, coords, data = {}) => { if (data["type"] == "up")
                this.WorldFather.createAndOrSwap(gridScene, "Tests_gridScene"); } });
        this.importantObjects["XXXXX01"].setParent(this.importantObjects["menu"].getCellReference(0, 1), true);
        this.addEntity(Button, { name: "XXXXX02", borderColor: defaultBorderColor, text: ["UI Test"], onClick: (worldCoords, coords, data = {}) => { if (data["type"] == "up")
                this.WorldFather.createAndOrSwap(UITest, "Tests_UITest"); } });
        this.importantObjects["XXXXX02"].setParent(this.importantObjects["menu"].getCellReference(0, 2), true);
        this.addEntity(Button, { name: "XXXXX10", borderColor: defaultBorderColor, text: ["Stat Bars"], onClick: (worldCoords, coords, data = {}) => { if (data["type"] == "up")
                this.WorldFather.createAndOrSwap(statusBars, "Tests_statusBars"); } });
        this.importantObjects["XXXXX10"].setParent(this.importantObjects["menu"].getCellReference(1, 0), true);
        this.addEntity(Button, { name: "XXXXX11", borderColor: defaultBorderColor, text: ["SVG To Shape"], onClick: (worldCoords, coords, data = {}) => { if (data["type"] == "up")
                this.WorldFather.createAndOrSwap(svgImport, "Tests_svgImport"); } });
        this.importantObjects["XXXXX11"].setParent(this.importantObjects["menu"].getCellReference(1, 1), true);
        this.addEntity(Button, { name: "XXXXX12", borderColor: defaultBorderColor, text: ["Solar System"], onClick: (worldCoords, coords, data = {}) => { if (data["type"] == "up")
                this.WorldFather.createAndOrSwap(solarSystem, "Examples_solarSystem"); } });
        this.importantObjects["XXXXX12"].setParent(this.importantObjects["menu"].getCellReference(1, 2), true);
        this.addEntity(Button, { name: "XXXXX20", borderColor: defaultBorderColor, text: ["Cosmik Hysteria Logo"], onClick: (worldCoords, coords, data = {}) => { if (data["type"] == "up")
                this.WorldFather.createAndOrSwap(cosmikHysteriaLogo, "Examples_cosmikHysteriaLogo"); } });
        this.importantObjects["XXXXX20"].setParent(this.importantObjects["menu"].getCellReference(2, 0), true);
        this.addEntity(Button, { name: "XXXXX21", borderColor: defaultBorderColor, text: ["saveLoad"], onClick: (worldCoords, coords, data = {}) => { if (data["type"] == "up")
                this.WorldFather.createAndOrSwap(saveLoad, "saveLoad"); } });
        this.importantObjects["XXXXX21"].setParent(this.importantObjects["menu"].getCellReference(2, 1), true);
    }
}
export class Demos extends Scene {
    onSetup() {
        this.addEntity(BackButton, { layer: "_topUI", targetScene: "demoScreen" });
        const defaultBorderColor = new WFColor({ r: 119, g: 0, b: 119 });
        this.addEntity(Grid, { name: "menu", height: this.WorldFather.screenHeight, width: this.WorldFather.screenWidth, gridColumns: ["1fr", "1fr", "1fr"], gridRows: ["1fr", "1fr", "1fr", "1fr", "1fr"], padding: 50, gridGap: 50 });
        this.addEntity(Button, { name: "XXXXX00", borderColor: defaultBorderColor, text: ["Asteroids"], onClick: (worldCoords, coords, data = {}) => { if (data["type"] == "up")
                this.WorldFather.createAndOrSwap(AsteroidsMenuScene, "AsteroidsMenuScene"); } });
        this.importantObjects["XXXXX00"].setParent(this.importantObjects["menu"].getCellReference(0, 0), true);
    }
}
//# sourceMappingURL=demoScreen.js.map