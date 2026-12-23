export type Point2D = {
    x: number;
    y: number;
};
export type combineClasses<T = {}> = new (...args: any[]) => T;
export type SceneOrExtended<T> = T extends object ? T extends (...args: any[]) => any ? T : T | {
    [K in keyof T]: SceneOrExtended<T[K]>;
}[keyof T] : T;
export declare class performaceData {
    value: number;
    units: string;
    name: string;
    fixed: number;
    constructor(inherited?: Record<string, any>);
    toString(padAmount: number): string;
}
//# sourceMappingURL=wf_CustomTypes.d.ts.map