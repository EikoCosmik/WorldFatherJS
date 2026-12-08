import { Entity } from "../wf_Entity/wf_Entity.js";
import { WFColors } from "../../wf_Colors.js";
import { DrawTools } from "../../wf_DrawTools.js";
export class Button extends Entity {
    constructor(inherited = {}) {
        super(inherited);
        this.useText = inherited["useText"] ?? true;
        this.clickable = inherited["clickable"] ?? true;
        this.color = inherited["color"] ?? WFColors.WorldFatherGrey;
        this.borderColor = inherited["borderColor"] ?? WFColors.WorldFatherRed;
        this.textColor = inherited["textColor"] ?? WFColors.white;
        this.borderRadius = inherited["borderRadius"] ?? 15;
        this.borderWidth = inherited["borderWidth"] ?? 15;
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