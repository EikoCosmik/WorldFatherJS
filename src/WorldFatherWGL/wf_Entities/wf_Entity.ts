import { Utils } from "../wf_Utils.js";
import { WorldFatherGL } from "../WorldFatherGL.js";

export class Entity
{
	public worldfather: WorldFatherGL;
	public renderable: { vao: WebGLVertexArrayObject; count: number; };


	public orientation: [number, number, number, number] = [0, 0, 0, 1];

	public corners: number[];

	// #region ----- Physical Data -----
	
	protected _width: number;
	get width(): number { return this._width; }
	set width(value: number) { this._width = value; this._halfWidth = value * 0.5; }

	protected _height: number;
	get height(): number { return this._height; }
	set height(value: number) { this._height = value; this._halfHeight = value * 0.5; }

	protected _halfWidth: number;
	get halfWidth(): number { return this._halfWidth; }

	protected _halfHeight: number;
	get halfHeight(): number { return this._halfHeight; }

	protected _scaleX: number;
	get scaleX(): number { return this._scaleX; }
	set scaleX(value: number) { this._scaleX = value; }

	protected _scaleY: number;
	get scaleY(): number { return this._scaleY; }
	set scaleY(value: number) { this._scaleY = value; }

	protected _scaleZ: number;
	get scaleZ(): number { return this._scaleZ; }
	set scaleZ(value: number) { this._scaleZ = value; }

	protected _maxRadius: number;
	get maxRadius(): number { return this._maxRadius; }

	// #endregion ----- Physical Data -----
	
	// #region ----- Locational Data -----

	protected _positionX: number;
	get positionX(): number
	{
		return this._positionX;
	}
	set positionX(value: number) { this._positionX = value; }

	protected _positionY: number;
	get positionY(): number
	{
		return this._positionY;
	}
	set positionY(value: number) { this._positionY = value; }

	protected _positionZ: number;
	get positionZ(): number
	{
		return this._positionZ;
	}
	set positionZ(value: number) { this._positionZ = value; }

	protected _rotationX: number;
	get rotationX(): number { return this._rotationX; }
	set rotationX(value: number)
	{
		this._rotationX = Utils.forceMod(value, 360);
		//const sin = Math.sin(Utils.getRadians(this._rotation));
		//const cos = Math.cos(Utils.getRadians(this._rotation));
		// this._sin = sin;
		// this._cos = cos;
		// this._forwardX = cos;
		// this._forwardY = sin;
		// this._rightX = -sin;
		// this._rightY = cos;
		// this._leftX = sin;
		// this._leftY = -cos;
		// this._backX = -cos;
		// this._backY = -sin;
	}

	protected _rotationY: number;
	get rotationY(): number { return this._rotationY; }
	set rotationY(value: number) { this._rotationY = Utils.forceMod(value, 360); }

	protected _rotationZ: number;
	get rotationZ(): number { return this._rotationZ; }
	set rotationZ(value: number) { this._rotationZ = Utils.forceMod(value, 360); }

	// protected _sin: number;
	// get sin(): number { return this._sin; }

	// protected _cos: number;
	// get cos(): number { return this._cos; }

	// protected _forwardX: number;
	// get forwardX(): number { return this._forwardX; }

	// protected _forwardY: number;
	// get forwardY(): number { return this._forwardY; }

	// protected _rightX: number;
	// get rightX(): number { return this._rightX; }

	// protected _rightY: number;
	// get rightY(): number { return this._rightY; }

	// protected _leftX: number;
	// get leftX(): number { return this._leftX; }

	// protected _leftY: number;
	// get leftY(): number { return this._leftY; }

	// protected _backX: number;
	// get backX(): number { return this._backX; }

	// protected _backY: number;
	// get backY(): number { return this._backY; }

	// #endregion ----- Locational Data -----

	constructor(inherited: Record<string, any> = {})
	{
		this.worldfather = inherited["_engine"];
		
		//Square
		// this.renderable = this.createShape([
		// 	0.5, 0.5, 0, 1, 0, 0,
		// 	0.5, -0.5, 0, 0, 1, 0,
		// 	-0.5, -0.5, 0, 0, 0, 1,
		// 	-0.5, 0.5, 0, 1, 0, 1,
		// ], [0,1,2,0,2,3]);

		//Cube

		this.corners = [
			0.5, 0.5, 0.5, 1, 0, 0,
			0.5, -0.5, 0.5, 0, 1, 0,
			-0.5, -0.5, 0.5, 0, 0, 1,
			-0.5, 0.5, 0.5, 0, 0, 0,

			0.5, 0.5, -0.5, 1, 1, 0,
			0.5, -0.5, -0.5, 1, 0, 1,
			-0.5, -0.5, -0.5, 0, 1, 1,
			-0.5, 0.5, -0.5, 1, 1, 1,
		];
		this.renderable = this.createShape(this.corners, 
		[
			0, 1, 2, 0, 2, 3,
			4, 5, 6, 4, 6, 7,
			4, 5, 6, 4, 6, 7,
			0, 4, 1, 4, 5, 1,
			3, 2, 7, 7, 6, 2,
			7, 3, 0, 0, 4, 7,
			1, 2, 5, 5, 6, 2
		]);

		// ----- Physical Data -----
		
		this._width = inherited["width"] ?? 100;
		this._height = inherited["height"] ?? 100;
		this._halfWidth = this._width * 0.5;
		this._halfHeight = this._height * 0.5;
		this._scaleX = inherited["scaleX"] ?? 1;
		this._scaleY = inherited["scaleY"] ?? 1;
		this._scaleZ = inherited["scaleZ"] ?? 1;
		this._maxRadius = 0;

		// ----- Locational Data -----

		this._positionX = inherited["positionX"] ?? 0;
		this._positionY = inherited["positionY"] ?? 0;
		this._positionZ = inherited["positionZ"] ?? 0;
		this._rotationX = inherited["rotationX"] ?? 0;
		this._rotationY = inherited["rotationY"] ?? 0;
		this._rotationZ = inherited["rotationZ"] ?? 0;
		//const sin = Math.sin(Utils.getRadians(this._rotation));
		//const cos = Math.cos(Utils.getRadians(this._rotation));
		//this._sin = sin;
		//this._cos = cos;
		//this._forwardX = cos;
		//this._forwardY = sin;
		//this._rightX = -sin;
		//this._rightY = cos;
		//this._leftX = sin;
		//this._leftY = -cos;
		//this._backX = -cos;
		//this._backY = -sin;
	}

	fromAxis(ax: number, ay: number, az: number, angle: number): [number, number, number, number]
	{
		const s = Math.sin(angle / 2);
		return [ax * s, ay * s, az * s, Math.cos(angle / 2)];
	}

	multiply([ax, ay, az, aw]: [number, number, number, number], [bx, by, bz, bw]: [number, number, number, number]): [number, number, number, number]
	{
		return [
			aw * bx + ax * bw + ay * bz - az * by,
			aw * by - ax * bz + ay * bw + az * bx,
			aw * bz + ax * by - ay * bx + az * bw,
			aw * bw - ax * bx - ay * by - az * bz,
		];
	}

	toMatrix([x, y, z, w]: [number, number, number, number])
	{
		return new Float32Array([
			1 - 2 * (y * y + z * z), 2 * (x * y + z * w), 2 * (x * z - y * w), 0,
			2 * (x * y - z * w), 1 - 2 * (x * x + z * z), 2 * (y * z + x * w), 0,
			2 * (x * z + y * w), 2 * (y * z - x * w), 1 - 2 * (x * x + y * y), 0,
			0, 0, 0, 1,
		]);
	}

	getWorldVertices(corners: number[][], m: Float32Array, pos: number[])
	{
		return corners.map(([x, y, z]) => [
			m[0]! * x! + m[4]! * y! + m[8]! * z! + pos[0]!,
			m[1]! * x! + m[5]! * y! + m[9]! * z! + pos[1]!,
			m[2]! * x! + m[6]! * y! + m[10]! * z! + pos[2]!,
		]);
	}

	_update(dt: number)
	{
		//this.rotationZ = 45;
		//this.rotationX = Math.atan(1 / Math.SQRT2) * 180 / Math.PI;
		//this.rotationX = Math.atan(Math.SQRT2) * 180 / Math.PI;		
		//this.rotationY += 45 * dt;
		this.rotationZ += 45 * dt;
		this.positionY += Math.sin(Utils.getRadians(this.rotationZ)) * dt;
		this.positionX += Math.cos(Utils.getRadians(this.rotationZ)) * dt;
	}
	
	_draw(gl: WebGL2RenderingContext)
	{
		const q = this.multiply(this.fromAxis(0, 1, 0, Utils.getRadians(this.rotationY)), this.multiply(this.fromAxis(1, 0, 0, Utils.getRadians(this.rotationX)), this.fromAxis(0, 0, 1, Utils.getRadians(this.rotationZ))));
		gl.uniformMatrix4fv(gl.getUniformLocation(this.worldfather.program, 'rotation'), false, this.toMatrix(q));
		gl.uniform3f(gl.getUniformLocation(this.worldfather.program, 'offset'), this._positionX, this._positionY, 0);
		gl.uniform3f(gl.getUniformLocation(this.worldfather.program, 'scale'), this._scaleX, this._scaleY, this._scaleZ);
		gl.uniform1f(gl.getUniformLocation(this.worldfather.program, 'aspect'), this.worldfather.screenWidth / this.worldfather.screenHeight);

		const corners = [[0.5, 0.5, 0.5, 1, 0, 0,],
		[0.5, -0.5, 0.5, 0, 1, 0,],
		[-0.5, -0.5, 0.5, 0, 0, 1,],
		[-0.5, 0.5, 0.5, 0, 0, 0,],
		[0.5, 0.5, -0.5, 1, 1, 0,],
		[0.5, -0.5, -0.5, 1, 0, 1,],
		[-0.5, -0.5, -0.5, 0, 1, 1,],
		[-0.5, 0.5, -0.5, 1, 1, 1,]]

		console.log(this.getWorldVertices(corners, this.toMatrix(q), [this.positionX, this.positionY, this.positionZ]))

		gl.bindVertexArray(this.renderable.vao);
		gl.drawElements(gl.TRIANGLES, this.renderable.count, gl.UNSIGNED_SHORT, 0);
	}

	createShape(rows: number[], indices: number[])
	{
		const gl = this.worldfather.context;

		const vao = gl.createVertexArray();

		gl.bindVertexArray(vao);

		gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(rows), gl.STATIC_DRAW);

		gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
		gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);

		this.attribute('position', 3, 0);
		this.attribute('color', 3, 3);

		return { vao, count: indices.length };
	}
	
	attribute(name: string, size: number, offset: number)
	{
		const gl = this.worldfather.context;
		const stride = 6 * Float32Array.BYTES_PER_ELEMENT;
		const location = gl.getAttribLocation(this.worldfather.program, name);
		gl.enableVertexAttribArray(location);
		gl.vertexAttribPointer(location, size, gl.FLOAT, false, stride, offset * Float32Array.BYTES_PER_ELEMENT);
	}
}