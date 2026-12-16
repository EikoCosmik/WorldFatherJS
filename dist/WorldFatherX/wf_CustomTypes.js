export class performaceData {
    value;
    units;
    name;
    fixed;
    constructor(inherited = {}) {
        this.value = inherited["value"] ?? 0;
        this.units = inherited["units"] ?? "";
        this.name = inherited["name"] ?? "MISSING NAME";
        this.fixed = inherited["fixed"] ?? 3;
    }
    toString(padAmount) { return `${this.name}: ${(`${this.value.toFixed(this.fixed)}` + this.units).padEnd(padAmount)}`; }
}
//# sourceMappingURL=wf_CustomTypes.js.map