import { Scene } from "../../WorldFatherX/wf_Scenes/wf_Scene.js";
import { Entity } from "../../WorldFatherX/wf_Entities/wf_Entity/wf_Entity.js";
import { Grid } from "../../WorldFatherX/wf_Entities/wf_Entity/wf_Grid.js";
import { WFColors, WFColorUtils } from "../../WorldFatherX/wf_Colors.js";
export class gridScene extends Scene {
    onSetup() {
        this.addEntity(testObj, { name: "testObj" });
        this.addEntity(Grid, { name: "gridObj", width: 500, height: 500, drawCells: true, layer: "_hindGrid" });
        this.importantObjects["gridObj"].setParent(this.importantObjects["testObj"]);
        this.addEntity(Entity, { name: "limeEntity", color: WFColors.lime });
        this.importantObjects["limeEntity"].setParent(this.importantObjects["gridObj"].getCellReference(0, 0));
    }
}
class collisionObj extends Entity {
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
    }
    onCollision(collidedObject) {
        this.isColliding = true;
        this.color = this.invertedColor;
        this._debugExtras["debugPrimaryColor"] = null;
        this._debugExtras["debugSecondaryColor"] = null;
        this._debugExtras["debugTertiaryColor"] = null;
        if (this.name == "deathTest") {
            this.isLive = false;
        }
    }
    onDeath() {
        console.log("AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA");
    }
}
class testObj extends collisionObj {
    update(dt) {
        super.update(dt);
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
        super.onCollision(collidedObject);
        if (collidedObject.name == "parentDeath")
            this.isLive = false;
        console.log(this.Scene.importantObjects);
    }
}
//# sourceMappingURL=gridScene.js.map