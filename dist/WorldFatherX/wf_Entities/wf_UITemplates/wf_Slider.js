import { ErrorManager } from "../../wf_ErrorManager.js";
import { StatusBar } from "../wf_Entity/wf_StatusBar.js";
export class Slider extends StatusBar {
    onSetup() {
        super.onSetup();
        this.clickable = true;
        this.Scene.clickableObjects[this.name] = this;
    }
    update(dt) {
        if (this.WorldFather.mouseIsDown) {
            const move = ErrorManager.setIfExists(this.WorldFather.rawMove, `Slider.update(): this.WorldFather.rawMove did not exist, setting move`);
            const worldCoords = this.WorldFather.getWorldCoords(move);
            this._testHover(worldCoords);
            if (this.isHover) {
                const localX = ((worldCoords.x - this.worldPositionX) * this.worldCos + (worldCoords.y - this.worldPositionY) * this.worldSin);
                let percent = (localX + this.halfWidth) / this.width * 100;
                if (percent > 98.5)
                    percent = 100;
                else if (percent < 1.5)
                    percent = 0;
                this.updateStat(percent);
            }
        }
    }
}
//# sourceMappingURL=wf_Slider.js.map