import { Entity } from "./wf_Entity.js";
import { WFColors } from "../../wf_Colors.js";
import { DrawTools } from "../../wf_DrawTools.js";
export class Button extends Entity {
    constructor(inherited = {}) {
        super(inherited);
        this.useText = true;
        this.clickable = true;
        this.color = WFColors.WorldFatherGrey;
        this.borderColor = WFColors.WorldFatherRed;
        this.textColor = WFColors.white;
        this.borderRadius = 25;
        this.borderWidth = 15;
        this.Scene.clickableObjects[this.name] = this;
    }
    draw(ctx) {
        DrawTools.roundedBox(ctx, this);
        if (this.useImage)
            this.drawImage(ctx);
        if (this.useText)
            this.drawText(ctx);
    }
}
//# sourceMappingURL=wf_Button.js.map