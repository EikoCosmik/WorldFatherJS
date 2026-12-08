import { Scene } from "../WorldFatherX/wf_Scenes/wf_Scene.js";
import { Entity } from "../WorldFatherX/wf_Entities/wf_Entity/wf_Entity.js";
import { WFColors, WFColorUtils } from "../WorldFatherX/wf_Colors.js";
export class UITextTest extends Scene {
    onSetup() {
        this.addEntity(testObj, { name: "testObj", positionX: -200 });
        this.addEntity(UIText, { name: "uiObj1", positionY: -200, width: 100, height: 50, text: ["Right"] });
        this.addEntity(UIText, { name: "uiObj2", positionX: 200, width: 100, height: 50, text: ["Forward"] });
        this.addEntity(UIText, { name: "uiObj3", positionY: 200, width: 100, height: 50, text: ["Left"] });
        this.addEntity(UIText, { name: "uiObj4", positionX: -200, width: 100, height: 50, text: ["Back"] });
        this.importantObjects["uiObj1"].setParent(this.importantObjects["testObj"]);
        this.importantObjects["uiObj2"].setParent(this.importantObjects["testObj"]);
        this.importantObjects["uiObj3"].setParent(this.importantObjects["testObj"]);
        this.importantObjects["uiObj4"].setParent(this.importantObjects["testObj"]);
    }
}
class testObj extends Entity {
    originalColor = WFColors.magenta;
    invertedColor = WFColors.magenta;
    isColliding = false;
    onSetup() {
        this.originalColor = this.color;
        this.invertedColor = WFColorUtils.hueRotate(this.color, 180);
        this.usingCollision = true;
    }
    update(dt) {
        this.isColliding = false;
        this.color = this.originalColor;
        this._debugExtras["debugPrimaryColor"] = null;
        this._debugExtras["debugSecondaryColor"] = null;
        this._debugExtras["debugTertiaryColor"] = null;
        if (this.WorldFather.isKeyDown("KeyW")) {
            this.positionX += 250 * this.forwardX * dt;
            this.positionY += 250 * this.forwardY * dt;
        }
        if (this.WorldFather.isKeyDown("KeyS")) {
            this.positionX += 250 * this.backX * dt;
            this.positionY += 250 * this.backY * dt;
        }
        if (this.WorldFather.isKeyDown("KeyA"))
            this.rotation -= 100 * dt;
        if (this.WorldFather.isKeyDown("KeyD"))
            this.rotation += 100 * dt;
    }
    onCollision(collidedObject) {
        this.isColliding = true;
        this.color = this.invertedColor;
    }
    onDeath() {
        console.log("AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA");
    }
    onClicked(worldCoords, coords, data = {}) {
        console.log("Entity Clicked");
    }
}
class UIText extends Entity {
    onSetup() {
        this.useText = true;
    }
    draw(ctx) {
        this.drawText(ctx);
    }
}
//# sourceMappingURL=UITextTest%20copy.js.map