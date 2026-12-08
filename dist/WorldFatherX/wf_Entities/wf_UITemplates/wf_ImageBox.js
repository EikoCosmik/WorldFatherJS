import { Entity } from "../wf_Entity/wf_Entity.js";
import { WFColors } from "../../wf_Colors.js";
import { DrawTools } from "../../wf_DrawTools.js";
export class ImageBox extends Entity {
    constructor(inherited = {}) {
        super(inherited);
        this.useImage = inherited["useImage"] ?? true;
        this.color = inherited["color"] ?? WFColors.WorldFatherGrey;
        this.borderColor = inherited["borderColor"] ?? WFColors.WorldFatherRed;
        this.textColor = inherited["textColor"] ?? WFColors.white;
        this.borderRadius = inherited["borderRadius"] ?? 25;
        this.borderWidth = inherited["borderWidth"] ?? 15;
        this.textPadding = inherited["textPadding"] ?? 15;
        this.imageSrc = inherited["imageSrc"] ?? "../../src/WorldFatherX/wf_Internals/LogoWhite_LargeBlackBG.png";
    }
    draw(ctx) {
        DrawTools.roundedBox(ctx, this);
        if (this.useImage)
            this.drawImage(ctx);
        if (this.useText)
            this.drawText(ctx);
    }
}
//# sourceMappingURL=wf_ImageBox.js.map