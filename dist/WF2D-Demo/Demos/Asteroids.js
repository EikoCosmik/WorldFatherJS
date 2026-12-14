import { Scene } from "../../WorldFatherX/wf_Scenes/wf_Scene.js";
import { Grid } from "../../WorldFatherX/wf_Entities/wf_Entity/wf_Grid.js";
import { WFColor, WFColors } from "../../WorldFatherX/wf_Colors.js";
import { BackButton } from "../../WorldFatherX/wf_Entities/wf_InternalEntities/wf_BackButton.js";
import { Button } from "../../WorldFatherX/wf_Entities/wf_UITemplates/wf_Button.js";
import { TextBox } from "../../WorldFatherX/wf_Entities/wf_UITemplates/wf_TextBox.js";
import { Entity } from "../../WorldFatherX/wf_Entities/wf_Entity/wf_Entity.js";
import { Utils } from "../../WorldFatherX/wf_Utils.js";
export class AsteroidsMenuScene extends Scene {
    onSetup() {
        this.addEntity(BackButton, { layer: "_topUI", targetScene: "Demos" });
        this.addEntity(Grid, { name: "mainMenuGrid", height: this.WorldFather.screenHeight, width: this.WorldFather.screenWidth, gridColumns: ["100", "1fr", "100"], gridRows: ["100", "200", "150", "1fr", "200"] });
        this.addEntity(Grid, { name: "menuOptions", gridColumns: ["100", "1fr", "100"], gridRows: ["1fr", "1fr"], padding: 50, gridGap: 50 });
        this.importantObjects["menuOptions"].setParent(this.importantObjects["mainMenuGrid"].getCellReference(3, 1), true);
        this.addEntity(TextBox, { name: "title", useText: true, text: ["WorldFather2D Asteroids!"] });
        this.importantObjects["title"].setParent(this.importantObjects["mainMenuGrid"].getCellReference(1, 1), true);
        this.addEntity(Button, { name: "startButton", borderColor: new WFColor({ r: 0, g: 119, b: 119 }), text: ["StartGame"], onClick: (worldCoords, coords, data = {}) => {
                if (data["type"] == "up")
                    this.WorldFather.createAndSwap(AsteroidsGameScene, "gameScene");
            } });
        this.importantObjects["startButton"].setParent(this.importantObjects["menuOptions"].getCellReference(0, 1), true);
        this.addEntity(TextBox, { name: "recordScore", useText: true, text: ["Current Record: ---"], textWrap: false });
        this.importantObjects["recordScore"].setParent(this.importantObjects["menuOptions"].getCellReference(1, 1), true);
    }
}
class AsteroidsGameScene extends Scene {
    lastSpawn = Date.now();
    _asteroidMinSize = 0;
    get asteroidMinSize() { return this._asteroidMinSize; }
    ;
    set asteroidMinSize(value) { this._asteroidMinSize = value; this._avgAsteroidSize = (this.asteroidMaxSize + this.asteroidMinSize) / 2; }
    ;
    _asteroidMaxSize = 0;
    get asteroidMaxSize() { return this._asteroidMaxSize; }
    ;
    set asteroidMaxSize(value) { this._asteroidMaxSize = value; this._avgAsteroidSize = (this.asteroidMaxSize + this.asteroidMinSize) / 2; }
    ;
    _avgAsteroidSize = 0;
    get avgAsteroidSize() { return this._avgAsteroidSize; }
    ;
    set avgAsteroidSize(value) { this._asteroidMaxSize = value; this._avgAsteroidSize = (this.asteroidMaxSize + this.asteroidMinSize) / 2; }
    ;
    _debugData = {
        'EntityCount': 0
    };
    onSetup() {
        this.asteroidMinSize = 50;
        this.asteroidMaxSize = 250;
        const textboxW = 300;
        const textboxH = 200;
        this.addEntity(TextBox, {
            name: "debugData",
            text: ["DebugData"],
            layer: "_topUI",
            width: textboxW,
            height: textboxH,
            positionX: -this.WorldFather.halfScreenWidth + (textboxW * 0.5) + 25,
            positionY: -this.WorldFather.halfScreenHeight + (textboxH * 0.5) + 25,
            textSize: 20,
            textFitWidth: false,
            textAlign: "left"
        });
    }
    updateDebugDataDisplay() {
        let outString = "";
        const padEndSpace = 15;
        Object.entries(this._debugData).forEach(([key, value]) => {
            outString += `${key.padEnd(padEndSpace)} : ${`${value}`.padEnd(padEndSpace)}`;
            outString += "\n";
        });
        this.importantObjects["debugData"].text = outString;
    }
    update(dt) {
        this.test_spawnFromCenter();
        this.updateDebugDataDisplay();
        this._debugData["liveTime"] = Date.now() - this.startTime;
    }
    test_spawnFromCenter() {
        const padEndSpace = 7;
        if (Date.now() - this.lastSpawn > 2000 && Date.now() - this.startTime < 5000) {
            const sideCount = Utils.getRandomInteger(6, 12);
            const newSize = Utils.getRandomFloat(this.asteroidMinSize, this.asteroidMaxSize);
            const sizePercent = (1 / (newSize / this.avgAsteroidSize));
            const standardSpeed = Utils.getRandomFloat(55, 90);
            const actualSpeed = sizePercent * standardSpeed;
            const moveRotation = Utils.getRandomFloat(0, 360);
            const dataStringArr = [
                `${"Sides".padEnd(padEndSpace)} : ${sideCount.toFixed(2).padEnd(padEndSpace)}`,
                `${"size".padEnd(padEndSpace)} : ${newSize.toFixed(2).padEnd(padEndSpace)}`,
                `${"size%".padEnd(padEndSpace)} : ${sizePercent.toFixed(2).padEnd(padEndSpace)}`,
                `${"sSpeed".padEnd(padEndSpace)} : ${standardSpeed.toFixed(2).padEnd(padEndSpace)}`,
                `${"aSpeed".padEnd(padEndSpace)} : ${actualSpeed.toFixed(2).padEnd(padEndSpace)}`,
                `${"moveRot".padEnd(padEndSpace)} : ${moveRotation.toFixed(2).padEnd(padEndSpace)}`,
            ];
            this.addEntity(Entity_Asteroid, {
                shape: Utils.getShape(sideCount),
                width: newSize,
                height: newSize,
                speed: actualSpeed,
                moveRotation: moveRotation,
                text: [dataStringArr.join("\n")]
            });
            this._debugData['EntityCount'] += 1;
            this.lastSpawn = Date.now();
        }
    }
    test_spawnFromBottom() {
        const padEndSpace = 7;
        if (Date.now() - this.lastSpawn > 2000) {
            const sideCount = Utils.getRandomInteger(6, 12);
            const newPosX = Utils.getRandomFloat(-this.WorldFather.halfScreenWidth, this.WorldFather.halfScreenWidth);
            const newSize = Utils.getRandomFloat(this.asteroidMinSize, this.asteroidMaxSize);
            const sizePercent = (1 / (newSize / this.avgAsteroidSize));
            const standardSpeed = Utils.getRandomFloat(55, 90);
            const actualSpeed = sizePercent * standardSpeed;
            const dataStringArr = [
                `${"Sides".padEnd(padEndSpace)} : ${sideCount.toFixed(2).padEnd(padEndSpace)}`,
                `${"PosX".padEnd(padEndSpace)} : ${newPosX.toFixed(2).padEnd(padEndSpace)}`,
                `${"size".padEnd(padEndSpace)} : ${newSize.toFixed(2).padEnd(padEndSpace)}`,
                `${"size%".padEnd(padEndSpace)} : ${sizePercent.toFixed(2).padEnd(padEndSpace)}`,
                `${"sSpeed".padEnd(padEndSpace)} : ${standardSpeed.toFixed(2).padEnd(padEndSpace)}`,
                `${"aSpeed".padEnd(padEndSpace)} : ${actualSpeed.toFixed(2).padEnd(padEndSpace)}`,
            ];
            this.addEntity(Entity_Asteroid, {
                shape: Utils.getShape(sideCount),
                positionX: newPosX,
                width: newSize,
                height: newSize,
                speed: actualSpeed,
                positionY: this.WorldFather.halfScreenHeight,
                moveRotation: -90,
                text: [dataStringArr.join("\n")]
            });
            this.lastSpawn = Date.now();
        }
    }
}
class Entity_Asteroid extends Entity {
    speed;
    moveRotation;
    moveSin;
    moveCos;
    constructor(inherited = {}) {
        super(inherited);
        this.speed = inherited["speed"] ?? Utils.getRandomFloat(0, 100);
        this.moveRotation = inherited["moveRotation"] ?? 0;
        this.moveSin = Math.sin(Utils.getRadians(this.moveRotation));
        this.moveCos = Math.cos(Utils.getRadians(this.moveRotation));
        this.useText = true;
        this.textSquish = false;
        this.textColor = WFColors.white;
        this.textOutlineColor = WFColors.black;
        this.textOutlineWidth = 5;
        this.textFitWidth = false;
        this.textSize = 15;
    }
    update(dt) {
        this.positionX += this.speed * this.moveCos * dt;
        this.positionY += this.speed * this.moveSin * dt;
        if (!Utils.isWithinBounds(-this.WorldFather.halfScreenWidth, this.WorldFather.halfScreenWidth, -this.WorldFather.halfScreenHeight, this.WorldFather.halfScreenHeight, this.maxRadius, this.positionX, this.positionY))
            this.isLive = false;
    }
    _onDeath() {
        this.Scene._debugData["EntityCount"] -= 1;
    }
}
//# sourceMappingURL=Asteroids.js.map