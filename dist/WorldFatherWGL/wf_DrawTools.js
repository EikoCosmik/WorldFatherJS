export class DrawTools {
    static getLinearGradient(ctx, x1, y1, x2, y2, stops) {
        const newGrad = ctx.createLinearGradient(x1, y1, x2, y2);
        stops.forEach(stop => {
            newGrad.addColorStop(stop.percent, stop.color.toString());
        });
        return newGrad;
    }
    static getRadialGradient(ctx, x1, y1, r1, x2, y2, r2, stops) {
        const newGrad = ctx.createRadialGradient(x1, y1, r1, x2, y2, r2);
        stops.forEach(stop => {
            newGrad.addColorStop(stop.percent, stop.color.toString());
        });
        return newGrad;
    }
}
//# sourceMappingURL=wf_DrawTools.js.map