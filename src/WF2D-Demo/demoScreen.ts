import { Scene } from "../WorldFatherX/wf_Scenes/wf_Scene.js";

import { Point2D } from "../WorldFatherX/wf_CustomTypes.js"; 
import { WFColor } from "../WorldFatherX/wf_Colors.js";

import { Grid } from "../WorldFatherX/wf_Entities/wf_Entity/wf_Grid.js";
import { Button } from "../WorldFatherX/wf_Entities/wf_UITemplates/wf_Button.js";
import { TextBox } from "../WorldFatherX/wf_Entities/wf_UITemplates/wf_TextBox.js";
import { BackButton } from "../WorldFatherX/wf_Entities/wf_InternalEntities/wf_BackButton.js";
import { solarSystem } from "./Examples/solarSystem.js";
import { UITest } from "./Tests/uiTest.js";
import { cosmikHysteriaLogo } from "./Examples/CosmikHysteriaLogo.js";
import { statusBars } from "./Tests/statusBars.js";
import { gridScene } from "./Tests/gridScene.js";

export class demoScreen extends Scene
{
	override onSetup(): void
	{
		this.addEntity(Grid, { name: "mainMenuGrid", height: this.WorldFather.screenHeight, width: this.WorldFather.screenWidth, gridColumns: ["100", "1fr", "100"], gridRows: ["100", "200", "1fr", "100"] });
		this.addEntity(Grid, { name: "menuOptions", gridColumns: ["100", "1fr", "100"], gridRows: ["1fr", "1fr", "1fr"], drawGrid: false, drawCells: false, padding: 50, gridGap: 50 });
		
		this.importantObjects["menuOptions"].setParent(this.importantObjects["mainMenuGrid"].getCellReference(2, 1), true);

		this.addEntity(TextBox, { name: "title", useText: true, text: ["WorldFather2D Demo"]});
		this.importantObjects["title"].setParent(this.importantObjects["mainMenuGrid"].getCellReference(1, 1), true);

		this.addEntity(Button, { name: "testScenes", borderColor: new WFColor({ r: 0, g: 119, b: 119 }), text: ["Tests"], onClick: (worldCoords: Point2D, coords: MouseEvent, data: Record<string, any> = {}) => { if (data["type"] == "up") this.WorldFather.createAndOrSwap(TestScenes, "TestScenes"); } });
		this.importantObjects["testScenes"].setParent(this.importantObjects["menuOptions"].getCellReference(0, 1), true);

		this.addEntity(Button, { name: "Experiments", borderColor: new WFColor({ r: 119, g: 0, b: 119 }), text: ["Experiments"], onClick: (worldCoords: Point2D, coords: MouseEvent, data: Record<string, any> = {}) => { if (data["type"] == "up") this.WorldFather.createAndOrSwap(Experiments, "Experiments"); } });
		this.importantObjects["Experiments"].setParent(this.importantObjects["menuOptions"].getCellReference(1, 1), true);

		//this.addEntity(Button, { name: "Demos", borderColor: new WFColor({ r: 119, g: 119, b: 0 }), text: ["Demos"], onClick: (worldCoords: Point2D, coords: MouseEvent, data: Record<string, any> = {}) => { if (data["type"] == "up") this.WorldFather.createAndOrSwap(Demos, "Demos"); } });
		//this.importantObjects["Demos"].setParent(this.importantObjects["menuOptions"].getCellReference(2, 1), true);
	}
}

export class TestScenes extends Scene
{
	override onSetup(): void
	{
		this.addEntity(BackButton, { layer: "_topUI", targetScene: "demoScreen" });

		const defaultBorderColor = new WFColor({ r: 0, g: 119, b: 119 });
		this.addEntity(Grid, { name: "menu", height: this.WorldFather.screenHeight, width: this.WorldFather.screenWidth, gridColumns: ["1fr", "1fr", "1fr"], gridRows: ["1fr", "1fr", "1fr", "1fr", "1fr"], padding: 50, gridGap: 50 });

		// this.addEntity(Button, { name: "XXXXX00", borderColor: defaultBorderColor, text: ["XXXXX00"] });
		// this.importantObjects["XXXXX00"].setParent(this.importantObjects["menu"].getCellReference(0, 0), true);

		this.addEntity(Button, { name: "XXXXX01", borderColor: defaultBorderColor, text: ["Grids Test"], onClick: (worldCoords: Point2D, coords: MouseEvent, data: Record<string, any> = {}) => { if (data["type"] == "up") this.WorldFather.createAndOrSwap(gridScene, "Tests_gridScene"); } });
		this.importantObjects["XXXXX01"].setParent(this.importantObjects["menu"].getCellReference(0, 1), true);

		this.addEntity(Button, { name: "XXXXX02", borderColor: defaultBorderColor, text: ["UI Test"], onClick: (worldCoords: Point2D, coords: MouseEvent, data: Record<string, any> = {}) => { if (data["type"] == "up") this.WorldFather.createAndOrSwap(UITest, "Tests_UITest"); } } );
		this.importantObjects["XXXXX02"].setParent(this.importantObjects["menu"].getCellReference(0, 2), true);

		this.addEntity(Button, { name: "XXXXX10", borderColor: defaultBorderColor, text: ["Stat Bars"], onClick: (worldCoords: Point2D, coords: MouseEvent, data: Record<string, any> = {}) => { if (data["type"] == "up") this.WorldFather.createAndOrSwap(statusBars, "Tests_statusBars"); } });
		this.importantObjects["XXXXX10"].setParent(this.importantObjects["menu"].getCellReference(1, 0), true);

		// this.addEntity(Button, { name: "XXXXX11", borderColor: defaultBorderColor, text: ["XXXXX11"] });
		// this.importantObjects["XXXXX11"].setParent(this.importantObjects["menu"].getCellReference(1, 1), true);

		// this.addEntity(Button, { name: "XXXXX12", borderColor: defaultBorderColor, text: ["XXXXX12"] });
		// this.importantObjects["XXXXX12"].setParent(this.importantObjects["menu"].getCellReference(1, 2), true);

		// this.addEntity(Button, { name: "XXXXX20", borderColor: defaultBorderColor, text: ["XXXXX20"] });
		// this.importantObjects["XXXXX20"].setParent(this.importantObjects["menu"].getCellReference(2, 0), true);

		// this.addEntity(Button, { name: "XXXXX21", borderColor: defaultBorderColor, text: ["XXXXX21"] });
		// this.importantObjects["XXXXX21"].setParent(this.importantObjects["menu"].getCellReference(2, 1), true);

		// this.addEntity(Button, { name: "XXXXX22", borderColor: defaultBorderColor, text: ["XXXXX22"] });
		// this.importantObjects["XXXXX22"].setParent(this.importantObjects["menu"].getCellReference(2, 2), true);

		// this.addEntity(Button, { name: "XXXXX30", borderColor: defaultBorderColor, text: ["XXXXX30"] });
		// this.importantObjects["XXXXX30"].setParent(this.importantObjects["menu"].getCellReference(3, 0), true);

		// this.addEntity(Button, { name: "XXXXX31", borderColor: defaultBorderColor, text: ["XXXXX31"] });
		// this.importantObjects["XXXXX31"].setParent(this.importantObjects["menu"].getCellReference(3, 1), true);

		// this.addEntity(Button, { name: "XXXXX32", borderColor: defaultBorderColor, text: ["XXXXX32"] });
		// this.importantObjects["XXXXX32"].setParent(this.importantObjects["menu"].getCellReference(3, 2), true);

		// this.addEntity(Button, { name: "XXXXX40", borderColor: defaultBorderColor, text: ["XXXXX40"] });
		// this.importantObjects["XXXXX40"].setParent(this.importantObjects["menu"].getCellReference(4, 0), true);

		// this.addEntity(Button, { name: "XXXXX41", borderColor: defaultBorderColor, text: ["XXXXX41"] });
		// this.importantObjects["XXXXX41"].setParent(this.importantObjects["menu"].getCellReference(4, 1), true);

		// this.addEntity(Button, { name: "XXXXX42", borderColor: defaultBorderColor, text: ["XXXXX42"] });
		// this.importantObjects["XXXXX42"].setParent(this.importantObjects["menu"].getCellReference(4, 2), true);
	}
}

export class Experiments extends Scene
{
	override onSetup(): void
	{
		this.addEntity(BackButton, { layer: "_topUI", targetScene: "demoScreen" });

		const defaultBorderColor = new WFColor({ r: 119, g: 0, b: 119 });
		this.addEntity(Grid, { name: "menu", height: this.WorldFather.screenHeight, width: this.WorldFather.screenWidth, gridColumns: ["1fr", "1fr", "1fr"], gridRows: ["1fr", "1fr", "1fr", "1fr", "1fr"], padding: 50, gridGap: 50 });

		this.addEntity(Button, { name: "XXXXX00", borderColor: defaultBorderColor, text: ["Solar System"], onClick: (worldCoords: Point2D, coords: MouseEvent, data: Record<string, any> = {}) => { if (data["type"] == "up") this.WorldFather.createAndOrSwap(solarSystem, "Examples_solarSystem"); } });
		this.importantObjects["XXXXX00"].setParent(this.importantObjects["menu"].getCellReference(0, 0), true);

		this.addEntity(Button, { name: "XXXXX01", borderColor: defaultBorderColor, text: ["Cosmik Hysteria Logo"], onClick: (worldCoords: Point2D, coords: MouseEvent, data: Record<string, any> = {}) => { if (data["type"] == "up") this.WorldFather.createAndOrSwap(cosmikHysteriaLogo, "Examples_cosmikHysteriaLogo"); } });
		this.importantObjects["XXXXX01"].setParent(this.importantObjects["menu"].getCellReference(0, 1), true);

		// this.addEntity(Button, { name: "XXXXX02", borderColor: defaultBorderColor, text: ["XXXXX02"] });
		// this.importantObjects["XXXXX02"].setParent(this.importantObjects["menu"].getCellReference(0, 2), true);

		// this.addEntity(Button, { name: "XXXXX10", borderColor: defaultBorderColor, text: ["XXXXX10"] });
		// this.importantObjects["XXXXX10"].setParent(this.importantObjects["menu"].getCellReference(1, 0), true);

		// this.addEntity(Button, { name: "XXXXX11", borderColor: defaultBorderColor, text: ["XXXXX11"] });
		// this.importantObjects["XXXXX11"].setParent(this.importantObjects["menu"].getCellReference(1, 1), true);

		// this.addEntity(Button, { name: "XXXXX12", borderColor: defaultBorderColor, text: ["XXXXX12"] });
		// this.importantObjects["XXXXX12"].setParent(this.importantObjects["menu"].getCellReference(1, 2), true);

		// this.addEntity(Button, { name: "XXXXX20", borderColor: defaultBorderColor, text: ["XXXXX20"] });
		// this.importantObjects["XXXXX20"].setParent(this.importantObjects["menu"].getCellReference(2, 0), true);

		// this.addEntity(Button, { name: "XXXXX21", borderColor: defaultBorderColor, text: ["XXXXX21"] });
		// this.importantObjects["XXXXX21"].setParent(this.importantObjects["menu"].getCellReference(2, 1), true);

		// this.addEntity(Button, { name: "XXXXX22", borderColor: defaultBorderColor, text: ["XXXXX22"] });
		// this.importantObjects["XXXXX22"].setParent(this.importantObjects["menu"].getCellReference(2, 2), true);

		// this.addEntity(Button, { name: "XXXXX30", borderColor: defaultBorderColor, text: ["XXXXX30"] });
		// this.importantObjects["XXXXX30"].setParent(this.importantObjects["menu"].getCellReference(3, 0), true);

		// this.addEntity(Button, { name: "XXXXX31", borderColor: defaultBorderColor, text: ["XXXXX31"] });
		// this.importantObjects["XXXXX31"].setParent(this.importantObjects["menu"].getCellReference(3, 1), true);

		// this.addEntity(Button, { name: "XXXXX32", borderColor: defaultBorderColor, text: ["XXXXX32"] });
		// this.importantObjects["XXXXX32"].setParent(this.importantObjects["menu"].getCellReference(3, 2), true);

		// this.addEntity(Button, { name: "XXXXX40", borderColor: defaultBorderColor, text: ["XXXXX40"] });
		// this.importantObjects["XXXXX40"].setParent(this.importantObjects["menu"].getCellReference(4, 0), true);

		// this.addEntity(Button, { name: "XXXXX41", borderColor: defaultBorderColor, text: ["XXXXX41"] });
		// this.importantObjects["XXXXX41"].setParent(this.importantObjects["menu"].getCellReference(4, 1), true);

		// this.addEntity(Button, { name: "XXXXX42", borderColor: defaultBorderColor, text: ["XXXXX42"] });
		// this.importantObjects["XXXXX42"].setParent(this.importantObjects["menu"].getCellReference(4, 2), true);
	}
}

export class Demos extends Scene
{
	override onSetup(): void
	{
		this.addEntity(BackButton, { layer: "_topUI", targetScene: "demoScreen" });

		const defaultBorderColor = new WFColor({ r: 119, g: 119, b: 0 });
		this.addEntity(Grid, { name: "menu", height: this.WorldFather.screenHeight, width: this.WorldFather.screenWidth, gridColumns: ["1fr", "1fr", "1fr"], gridRows: ["1fr", "1fr", "1fr", "1fr", "1fr"], padding: 50, gridGap: 50 });

		this.addEntity(Button, { name: "XXXXX00", borderColor: defaultBorderColor, text: ["XXXXX00"] });
		this.importantObjects["XXXXX00"].setParent(this.importantObjects["menu"].getCellReference(0, 0), true);

		this.addEntity(Button, { name: "XXXXX01", borderColor: defaultBorderColor, text: ["XXXXX01"] });
		this.importantObjects["XXXXX01"].setParent(this.importantObjects["menu"].getCellReference(0, 1), true);

		this.addEntity(Button, { name: "XXXXX02", borderColor: defaultBorderColor, text: ["XXXXX02"] });
		this.importantObjects["XXXXX02"].setParent(this.importantObjects["menu"].getCellReference(0, 2), true);

		this.addEntity(Button, { name: "XXXXX10", borderColor: defaultBorderColor, text: ["XXXXX10"] });
		this.importantObjects["XXXXX10"].setParent(this.importantObjects["menu"].getCellReference(1, 0), true);

		this.addEntity(Button, { name: "XXXXX11", borderColor: defaultBorderColor, text: ["XXXXX11"] });
		this.importantObjects["XXXXX11"].setParent(this.importantObjects["menu"].getCellReference(1, 1), true);

		this.addEntity(Button, { name: "XXXXX12", borderColor: defaultBorderColor, text: ["XXXXX12"] });
		this.importantObjects["XXXXX12"].setParent(this.importantObjects["menu"].getCellReference(1, 2), true);

		this.addEntity(Button, { name: "XXXXX20", borderColor: defaultBorderColor, text: ["XXXXX20"] });
		this.importantObjects["XXXXX20"].setParent(this.importantObjects["menu"].getCellReference(2, 0), true);

		this.addEntity(Button, { name: "XXXXX21", borderColor: defaultBorderColor, text: ["XXXXX21"] });
		this.importantObjects["XXXXX21"].setParent(this.importantObjects["menu"].getCellReference(2, 1), true);

		this.addEntity(Button, { name: "XXXXX22", borderColor: defaultBorderColor, text: ["XXXXX22"] });
		this.importantObjects["XXXXX22"].setParent(this.importantObjects["menu"].getCellReference(2, 2), true);

		this.addEntity(Button, { name: "XXXXX30", borderColor: defaultBorderColor, text: ["XXXXX30"] });
		this.importantObjects["XXXXX30"].setParent(this.importantObjects["menu"].getCellReference(3, 0), true);

		this.addEntity(Button, { name: "XXXXX31", borderColor: defaultBorderColor, text: ["XXXXX31"] });
		this.importantObjects["XXXXX31"].setParent(this.importantObjects["menu"].getCellReference(3, 1), true);

		this.addEntity(Button, { name: "XXXXX32", borderColor: defaultBorderColor, text: ["XXXXX32"] });
		this.importantObjects["XXXXX32"].setParent(this.importantObjects["menu"].getCellReference(3, 2), true);

		this.addEntity(Button, { name: "XXXXX40", borderColor: defaultBorderColor, text: ["XXXXX40"] });
		this.importantObjects["XXXXX40"].setParent(this.importantObjects["menu"].getCellReference(4, 0), true);

		this.addEntity(Button, { name: "XXXXX41", borderColor: defaultBorderColor, text: ["XXXXX41"] });
		this.importantObjects["XXXXX41"].setParent(this.importantObjects["menu"].getCellReference(4, 1), true);

		this.addEntity(Button, { name: "XXXXX42", borderColor: defaultBorderColor, text: ["XXXXX42"] });
		this.importantObjects["XXXXX42"].setParent(this.importantObjects["menu"].getCellReference(4, 2), true);
	}
}