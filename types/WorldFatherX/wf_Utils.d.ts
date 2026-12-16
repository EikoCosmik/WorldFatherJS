import { Point2D } from "./wf_CustomTypes.js";
import { Entity } from "./wf_Entities/wf_Entity/wf_Entity.js";
export declare class Utils {
    static readonly maxRadians: number;
    static readonly Tau: number;
    static readonly random: () => number;
    static delay: (ms: number) => Promise<unknown>;
    static absolute(x: number): number;
    static getRadians(degrees: number): number;
    static combineFunctions<T>(...funcs: Array<(arg: T) => T>): (initialValue: T) => T;
    static clamp(x: number, min: number, max: number): number;
    static timeSince(lastTime: number, thisTime?: number): number;
    static trigWiggle(startTime: number, frequency: number, amplitude: number, func?: Function): number;
    static getDistance(pointOne: Point2D, pointTwo: Point2D): number;
    static toDecimal(inputNum: number, inputBase: number): number;
    static getAngleBetween(x1: number, y1: number, x2: number, y2: number): number;
    static percentBetween(current: number, lower: number, upper: number, clamp?: boolean): number;
    static getShape(points: number, fitToFace?: boolean): Point2D[];
    static getShapeFromSVG(filePath: string): Promise<Record<number, Point2D[]>>;
    static forceMod(number: number, mod: number): number;
    static rotatePoint(x: number, y: number, angle: number, centerX?: number, centerY?: number): [number, number];
    static mulberry32(seed?: number): () => number;
    static getRandomInteger(min: number, max: number): number;
    static getRandomIntegerInclusive(min: number, max: number): number;
    static getRandomFloat(min: number, max: number): number;
    static getRandomChance(decimalChance: number, randomIn?: number): boolean;
    static getRandomAngleBetween(a1: number, a2: number): number;
    static isOnEdge(x: number, y: number, x1: number, y1: number, x2: number, y2: number): boolean;
    static isInsidePolygon(polygon: Entity, coords: Point2D): boolean;
    static isWithinBounds(minX: number, maxX: number, minY: number, maxY: number, shapeRadius: number, shapePosX: number, shapePosY: number): boolean;
}
//# sourceMappingURL=wf_Utils.d.ts.map