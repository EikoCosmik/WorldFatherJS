import { Entity } from "../wf_Entity/wf_Entity.js";
import { WFColors } from "../../wf_Colors.js";
import { DrawTools } from "../../wf_DrawTools.js";
export class TextBox extends Entity {
    constructor(inherited = {}) {
        super(inherited);
        this.useText = inherited["useText"] ?? true;
        this.color = inherited["color"] ?? WFColors.WorldFatherGrey;
        this.borderColor = inherited["borderColor"] ?? WFColors.WorldFatherRed;
        this.textColor = inherited["textColor"] ?? WFColors.white;
        this.borderRadius = inherited["borderRadius"] ?? 25;
        this.borderWidth = inherited["borderWidth"] ?? 15;
        this.textPadding = inherited["textPadding"] ?? 15;
    }
    draw(ctx) {
        DrawTools.roundedBox(ctx, this);
        if (this.useImage)
            this.drawImage(ctx);
        if (this.useText)
            this.drawText(ctx);
    }
}
//# sourceMappingURL=wf_TextBox.js.map