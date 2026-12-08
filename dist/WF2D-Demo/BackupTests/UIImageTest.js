import { Scene } from "../../WorldFatherX/wf_Scenes/wf_Scene.js";
import { Entity } from "../../WorldFatherX/wf_Entities/wf_Entity/wf_Entity.js";
import { WFColors, WFColorUtils } from "../../WorldFatherX/wf_Colors.js";
export class UIImageTest extends Scene {
    onSetup() {
        this.addEntity(testObj, { name: "testObj", positionX: -200 });
        this.addEntity(UIImage, { name: "uiObj1", positionX: 250, width: 200, height: 200 });
        this.importantObjects["uiObj1"].setParent(this.importantObjects["testObj"]);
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
class UIImage extends Entity {
    onSetup() {
        this.useImage = true;
        this.imageSrc = "./src/WorldFatherX/wf_Internals/LogoWhite_Large.png";
    }
}
//# sourceMappingURL=UIImageTest.js.map