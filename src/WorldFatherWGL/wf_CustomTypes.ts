export type Point2D = {	x: number;	y: number; };

export type combineClasses<T = {}> = new (...args: any[]) => T; //export function getXXXXX<TBase extends combineClasses>(Base: TBase) { return class XXXXX extends Base { } }

export type SceneOrExtended<T> = T extends object ? T extends (...args: any[]) => any ? T : T | { [K in keyof T]: SceneOrExtended<T[K]> }[keyof T] : T;

export class performaceData 
{
	public value: number;
	public units: string;
	public name: string;
	public fixed: number;

	constructor(inherited: Record<string, any> = {})
	{
		this.value = inherited["value"] ?? 0;
		this.units = inherited["units"] ?? "";
		this.name = inherited["name"] ?? "MISSING NAME";
		this.fixed = inherited["fixed"] ?? 3;
	}

	toString(padAmount: number): string { return `${this.name}: ${(`${this.value.toFixed(this.fixed)}` + this.units).padEnd(padAmount) }` }
}