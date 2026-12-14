import { Scene } from "../../WorldFatherX/wf_Scenes/wf_Scene.js";
import { Entity } from "../../WorldFatherX/wf_Entities/wf_Entity/wf_Entity.js";
import { BackButton } from "../../WorldFatherX/wf_Entities/wf_InternalEntities/wf_BackButton.js";
import { WFColorUtils } from "../../WorldFatherX/wf_Colors.js";
import { DrawTools } from "../../WorldFatherX/wf_DrawTools.js";
import { DevEntity } from "../../WorldFatherX/wf_Entities/wf_InternalEntities/wf_DevEntity.js";
export class cosmikHysteriaLogo extends Scene {
    onSetup() {
        this.addEntity(BackButton, { layer: "_topUI", targetScene: "testScenes" });
        this.addEntity(DevEntity, { name: "DevEntity", useDraw: false });
        this.addEntity(cosmikHysteria, { name: "cosmikHysteria", width: 250, height: 250 });
        this.importantObjects["cosmikHysteria"].setParent(this.importantObjects["DevEntity"]);
    }
}
class cosmikHysteria extends Entity {
    hole1Shape = [];
    hole2Shape = [];
    hole1Verticies = [];
    hole2Verticies = [];
    gradient;
    onSetup() {
        this.color = WFColorUtils.getFromHex("0B03DF");
        this.shape =
            [
                { x: -0.077, y: -1.000 },
                { x: 0.578, y: -0.328 },
                { x: 0.077, y: -0.328 },
                { x: 0.077, y: -0.077 },
                { x: 0.395, y: -0.077 },
                { x: 0.395, y: 0.077 },
                { x: 0.077, y: 0.077 },
                { x: 0.077, y: 0.328 },
                { x: 0.472, y: 0.328 },
                { x: 0.472, y: 0.811 },
                { x: 0.318, y: 0.811 },
                { x: 0.318, y: 0.482 },
                { x: 0.077, y: 0.482 },
                { x: 0.077, y: 1.000 },
                { x: -0.578, y: 0.328 },
                { x: -0.077, y: 0.328 },
                { x: -0.077, y: 0.077 },
                { x: -0.395, y: 0.077 },
                { x: -0.395, y: -0.077 },
                { x: -0.077, y: -0.077 },
                { x: -0.077, y: -0.328 },
                { x: -0.472, y: -0.328 },
                { x: -0.472, y: -0.811 },
                { x: -0.318, y: -0.811 },
                { x: -0.318, y: -0.482 },
                { x: -0.077, y: -0.482 }
            ];
        this.hole1Shape =
            [
                { x: 0.077, y: -0.621 },
                { x: 0.077, y: -0.482 },
                { x: 0.212, y: -0.482 },
            ];
        this.hole2Shape =
            [
                { x: -0.212, y: 0.482 },
                { x: -0.077, y: 0.621 },
                { x: -0.077, y: 0.482 },
            ];
    }
    onUpdateWorldData() {
        this.hole1Verticies = this.shapeArrayToWorldVetexArray(this.hole1Shape);
        this.hole2Verticies = this.shapeArrayToWorldVetexArray(this.hole2Shape);
        this.gradient = DrawTools.getRadialGradient(this.WorldFather.context, this.worldPositionX, this.worldPositionY, 0, this.worldPositionX, this.worldPositionY, this.maxRadius, [{ color: this.color, percent: 0 }, { color: WFColorUtils.getFromHex("4DDFFE"), percent: 1 }]);
    }
    draw(ctx) {
        ctx.beginPath();
        this._tracePath(ctx, this.verticies);
        ctx.closePath();
        this._tracePath(ctx, this.hole1Verticies);
        ctx.closePath();
        this._tracePath(ctx, this.hole2Verticies);
        ctx.closePath();
        ctx.fillStyle = (this.gradient != undefined) ? this.gradient : this.color.toString();
        ctx.fill();
        if (this.useImage)
            this.drawImage(ctx);
        if (this.useText)
            this.drawText(ctx);
    }
}
//# sourceMappingURL=CosmikHysteriaLogo.js.map