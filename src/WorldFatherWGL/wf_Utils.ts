import { Point2D } from "./wf_CustomTypes.js";
//import { Entity } from "./wf_Entities/wf_Entity.js";
import { ErrorManager } from "./wf_ErrorManager.js";

export class Utils
{
	static readonly maxRadians = 2 * Math.PI;
	static readonly Tau = 2 * Math.PI;
	static readonly random = this.mulberry32();

	static delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

	// Math-Likes

	static absolute(x: number)
	{
		let mask = x >> 31;
		return (x + mask) ^ mask;
	}
	
	static getRadians(degrees: number)
	{
		return degrees * (Math.PI / 180);
	}

	static combineFunctions<T>(...funcs: Array<(arg: T) => T>) 
	{
  		return (initialValue: T): T => 
		{
    		return funcs.reduce((acc, currentFunc) => currentFunc(acc), initialValue);
  		};
	}

	static clamp(x: number, min: number, max: number)
	{
		return Math.max(min, Math.min(max, x));
	}

	static timeSince(lastTime: number, thisTime = Date.now())
	{
		return thisTime - lastTime;
	}

	static trigWiggle(startTime: number, frequency: number, amplitude: number, func: Function = Math.sin)
	{
		return func(this.timeSince(startTime) * frequency) * amplitude;
	}

	static getDistance(pointOne: Point2D, pointTwo: Point2D)
	{
		return Math.hypot(pointTwo.x - pointOne.x, pointTwo.y - pointOne.y);
	}

	static toDecimal(inputNum: number, inputBase: number)
	{
		if (typeof (inputNum) != "number") throw new Error("inputNum != number");
		if (typeof (inputBase) != "number") throw new Error("inputBase != number");
		
		const digits = ErrorManager.setIfExists(Array.from(String(inputNum), Number), `wf_Utils.toDecimal(): Array.from(String(inputNum), Number) did not exist, setting digits`);

		let currentPower = 1;
		let total = 0;

		for (let i = digits.length - 1; i > -1; i--)
		{
			total += digits[i] * currentPower;
			currentPower *= inputBase;
		}

		return total;
	}

	static getAngleBetween(x1: number, y1: number, x2: number, y2: number)
	{
		return this.forceMod(Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI), 360);
	}

	static percentBetween(current: number, lower: number, upper: number, clamp: boolean = false)
	{
		const amount = (current - lower) / (upper - lower);
		return (clamp) ? this.clamp(amount, 0, 1) : amount;
	}

	// Shape Helpers

	static getShape(points: number, fitToFace: boolean = true): Point2D[]
	{
		const outShape: Point2D[] = [];
		//const steps = 360 / points;

		let minX = Infinity;
		let maxX = -Infinity;
		let minY = Infinity;
		let maxY = -Infinity;

		for (let i = 0; i < points; i++)
		{
			let angle = i * (Utils.Tau / points);
			if (fitToFace) angle += (Math.PI / points);
			let x = Math.cos(angle) * 0.5;
			if (x < minX) minX = x;
			if (x > maxX) maxX = x;
			let y = Math.sin(angle) * 0.5;
			if (y < minY) minY = y;
			if (y > maxY) maxY = y;
			const out: Point2D = { x: x, y: y }	
			outShape.push(out);
		}

		const scaleFix = 1 / Math.max(maxX - minX, maxY - minY);

		for (let i = 0; i < outShape.length; i++)
		{
			const vert = ErrorManager.setIfExists(outShape[i], `wf_Utils.getShape(): outShape[i] did not exist, setting vert`);
			vert.x *= scaleFix;
			vert.y *= scaleFix;
		}
		
		return outShape;
	}

	static async getShapeFromSVG(filePath: string)
	{
		const response = await fetch(filePath);
		const text = ErrorManager.setIfExists(await response.text(), `wf_Utils.getShapeFromSVG(): content.match(regexExp) did not exist, setting array`);
		const content = text.match(/<path.*?d="(.*?)"/ms)[1];
		const asArray = content.split(" ");
		let outShapes: Record<number, Point2D[]> = { };
		
		let currentShape = -1;
		let currentCommand = "M";
		let lastPoint = { x: 0, y: 0 };
		let current_C = [];
		let current_c = [];

		asArray.forEach((element: string) =>
		{
			if (element.length == 1)
			{
				currentCommand = element;
				switch (element)
				{
					case "m":
					case "M":
						currentShape += 1;
						outShapes[currentShape] = [];
						break;
				}
			}
			else
			{
				const digit1 = parseFloat(ErrorManager.setIfExists(element.match(/(.*?),/), `wf_Utils.getShapeFromSVG(): element.match(/(.*?),/) did not exist, setting array`)[1]);
				const digit2 = parseFloat(ErrorManager.setIfExists(element.match(/,(.*)/), `wf_Utils.getShapeFromSVG(): element.match(/,(.*)/) did not exist, setting array`)[1]);
				const newPoint = { x: digit1, y: digit2 };

				switch (currentCommand)
				{
					case "m":
					case "l":
						newPoint.x += lastPoint.x;
						newPoint.y += lastPoint.y;
						outShapes[currentShape]?.push(newPoint);
						break;
					case "M":
					case "L":
						outShapes[currentShape]?.push(newPoint);
						break;
					case "C":
						if (current_C.length == 2)
						{
							// current_C[0] == Control point 1;
							// current_C[1] == Control point 2;
							// current_C[2] == End Point though not added to array as is newPoint;
							// whatever was before is the start;
							// currently skipping to current_C[3], will return;
							outShapes[currentShape]?.push(newPoint);
							current_C = [];
						}
						else
						{
							current_C.push(newPoint);
						}
						break;
					case "c":
						newPoint.x += lastPoint.x;
						newPoint.y += lastPoint.y;

						if (current_c.length == 2)
						{
							// current_C[0] == Control point 1;
							// current_C[1] == Control point 2;
							// current_C[2] == End Point though not added to array as is newPoint;
							// whatever was before is the start;
							// currently skipping to current_C[3], will return;
							outShapes[currentShape]?.push(newPoint);
							current_c = [];
						}
						else
						{
							current_c.push(newPoint);
						}
						break;
				}

				lastPoint = newPoint;
			}
		});
		return outShapes;
	}

	static forceMod(number: number, mod: number)
	{
		return ((number % mod) + mod) % mod;
	}

	static rotatePoint(x: number, y: number, angle: number, centerX = 0, centerY = 0): [number, number]
	{
		const cos = Math.cos(this.getRadians(angle));
		const sin = Math.sin(this.getRadians(angle));
		const newX: number = ((x - centerX) * cos) - ((y - centerY) * sin) + centerX;
		const newY: number = ((x - centerX) * sin) + ((y - centerY) * cos) + centerY;
		return [newX, newY];
	}

	// // Randomness

	static mulberry32(seed = Date.now() ^ (Math.random() * 0xffffffff))
	{
		seed |= 0;
		return function ()
		{
			let t = seed += 0x6D2B79F5;
			t = Math.imul(t ^ t >>> 15, t | 1);
			t ^= t + Math.imul(t ^ t >>> 7, t | 61);
			return ((t ^ t >>> 14) >>> 0) / 4294967296;
		}
	};

	static getRandomInteger(min: number, max: number)
	{
		min = Math.ceil(min);
		max = max | 0;
		return (this.random() * (max - min) | 0) + min;
	}

	static getRandomIntegerInclusive(min: number, max: number)
	{
		min = Math.ceil(min);
		max = max | 0;
		return (this.random() * (max - min + 1) | 0) + min;
	}

	static getRandomFloat(min: number, max: number)
	{
		return this.random() * (max - min) + min;
	}

	static getRandomChance(decimalChance: number, randomIn = this.random())
	{
		return randomIn <= decimalChance;
	}

	static getRandomAngleBetween(a1: number, a2: number)
	{
		if(a1 > a2) return this.forceMod(this.getRandomFloat(a1 - 360, a2), 360);
		return this.getRandomFloat(a1, a2)
	}

	// detection Helpers

	static isOnEdge(x: number, y: number, x1: number, y1: number, x2: number, y2: number)
	{
		const dx = (x2 - x1);
		const dy = (y2 - y1);
		const px = (x - x1);
		const py = (y - y1);
		const localPoint = px * dy - py * dx;

		if (localPoint !== 0) return false;

		return Math.min(x1, x2) <= x && x <= Math.max(x1, x2) && Math.min(y1, y2) <= y && y <= Math.max(y1, y2);
	}

	//static isInsidePolygon(polygon: Entity, coords: Point2D)
	//{
	//	const verticies = ErrorManager.setIfExists(polygon.verticies, `wf_Utils.isInsidePolygon(): polygon.verticies did not exist, setting verticies`);
	//	const n = verticies.length;
//
	//	let inside = false;
//
	//	for (let i = 0, j = n - 1; i < n; j = i++)
	//	{
	//		const x1 = verticies[i].x;
	//		const y1 = verticies[i].y;
	//		const x2 = verticies[j].x;
	//		const y2 = verticies[j].y;
	//		
	//		if (this.isOnEdge(coords.x, coords.y, x1, y1, x2, y2)) return true;
	//		
	//		const dx = (x2 - x1);
	//		const dy = (y2 - y1);
	//		const py = (coords.y - y1);
	//		const t = (py / dy);
	//		const px = (dx * t);
//
	//		if (((y1 > coords.y) !== (y2 > coords.y)) && (coords.x < px + x1)) inside = !inside;
	//	}
	//	
	//	return inside;
	//}

	static isWithinBounds(minX: number, maxX: number, minY: number, maxY: number, shapeRadius: number, shapePosX: number, shapePosY: number): boolean
	{
		if(shapePosX < minX - shapeRadius || shapePosX > maxX + shapeRadius || shapePosY < minY - shapeRadius || shapePosY > maxY + shapeRadius) return false;
		return true;
	}
}