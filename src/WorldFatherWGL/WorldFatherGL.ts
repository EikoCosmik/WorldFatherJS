import { Scene } from "./wf_Scene.js";
import { ErrorManager } from "./wf_ErrorManager.js";
import { Point2D } from "./wf_CustomTypes.js";

export class WorldFatherGL
{
	public static vertexSource =
	`#version 300 es
		in vec3 position;
		in vec3 color;
		out vec3 vColor;
		uniform float aspect;
		uniform vec3 scale;
		uniform vec3 offset;
		uniform mat4 rotation;
		void main()
		{
			vColor = color;
			vec3 r = (rotation * vec4(position, 1)).xyz;
			vec3 p = (r * scale) + offset;
			float w = 1.0 + p.z * 0.0;
			gl_Position = vec4(p.x / aspect, p.y, p.z * 0.5, 1);
		}
	`;

	public static fragmentSource =
	`#version 300 es
		precision mediump float;
		in vec3 vColor;
		out vec4 outColor;
		void main()
		{
			outColor = vec4(vColor, 1.0);
		}
	`;

	public program: WebGLProgram;


	/////////////////////////////


	private _renderID: number | null = null;
	get renderID(): number | null { return this._renderID};

	private _scenes: Record<string, Scene>;
	get scenes(): Record<string, Scene> { return this._scenes};

	private _currentScene: Scene;
	get currentScene(): Scene { return this._currentScene};

	private _lastScene: Scene;
	get lastScene(): Scene { return this._lastScene};

	private _scaleMod: number = 0;
	get scaleMod(): number { return this._scaleMod};
	
	private _screenCenter: Point2D = { x: 0, y: 0 };
	get screenCenter(): Point2D { return this._screenCenter};

	private _container: HTMLElement;
	get container(): HTMLElement { return this._container};

	private _canvas: HTMLCanvasElement;
	get canvas(): HTMLCanvasElement { return this._canvas };

	private _context: WebGL2RenderingContext; 
	get context(): WebGL2RenderingContext { return this._context };
	
	private _screenWidth: number;
	get screenWidth(): number { return this._screenWidth};

	private _screenHeight: number;
	get screenHeight(): number { return this._screenHeight};

	private _halfScreenWidth: number;
	get halfScreenWidth(): number { return this._halfScreenWidth};

	private _halfScreenHeight: number;
	get halfScreenHeight(): number { return this._halfScreenHeight};

	private _screenRatio: number;
	get screenRatio(): number { return this._screenRatio};

	private _ratioChord: number;
	get ratioChord(): number { return this._ratioChord};

	private _resizer: ResizeObserver;
	get resizer(): ResizeObserver { return this._resizer};

	private _keysPressed: Record<string, boolean>;
	get keysPressed(): Record<string, boolean> { return this._keysPressed};
	
	private _mouseIsDown: boolean;
	get mouseIsDown(): boolean { return this._mouseIsDown };

	private _sampleRate: number;
	get sampleRate(): number { return this._sampleRate };

	private _sampleTimer: number;
	get sampleTimer(): number { return this._sampleTimer };

	private _rawMove: MouseEvent | undefined;
	get rawMove(): MouseEvent | undefined { return this._rawMove };

	private _rawDown: MouseEvent | undefined;
	get rawDown(): MouseEvent | undefined { return this._rawDown };

	private _rawUp: MouseEvent | undefined;
	get rawUp(): MouseEvent | undefined { return this._rawUp };

	private _cellsForDebug: [number, number, string][];
	get cellsForDebug(): [number, number, string][] { return this._cellsForDebug };

	//public _performanceData: Record<string, performaceData> = 
	//{
	//	"fps": new performaceData({ "name": "fps", "units": "f/s", "fixed": 0 }),
	//	"dt": new performaceData({ "name": "dt", "units": "s" }),
	//	"dt_ms": new performaceData({ "name": "dt_ms", "units": "ms" }),
	//	"update": new performaceData({ "name": "update", "units": "ms" }),
	//	"update_fps": new performaceData({ "name": "update_fps", "units": "f/s", "fixed": 0 }),
	//	"update_dt": new performaceData({ "name": "update_dt", "units": "ms" }),
	//	"draw": new performaceData({ "name": "draw", "units": "ms" }),
	//	"draw_fps": new performaceData({ "name": "draw_fps", "units": "f/s", "fixed": 0 }),
	//	"draw_dt": new performaceData({ "name": "draw_dt", "units": "ms" }),
	//	"testCollisionGrid": new performaceData({ "name": "testCollisionGrid", "units": "ms" }),
	//};
	//get performanceData(): Record<string, performaceData> { return this._performanceData };

	private _loopLastTime: number = 0;
	get loopLastTime(): number { return this._loopLastTime };

	private _lastUpdate: number = 0;
	get lastUpdate(): number { return this._lastUpdate };

	private _lastDraw: number = 0;
	get lastDraw(): number { return this._lastDraw };

	private _targetUpdateFPS: number = 0;
	get targetUpdateFPS(): number { return this._targetUpdateFPS };

	private _targetDrawFPS: number = 0;
	get targetDrawFPS(): number { return this._targetDrawFPS };

	private _specialDebugDraws: any[][] = [];
	get specialDebugDraws(): any[][] { return this._specialDebugDraws };
	set specialDebugDraws(value: any[][]) { this._specialDebugDraws = value };

	constructor(containerID: string, inherited: Record<string, any> = {})
	{
		this._targetUpdateFPS = inherited["targetUpdateFPS"] ?? 60;
		this._targetDrawFPS = inherited["targetDrawFPS"] ?? 60;

		// ==========| Icon Fonts |==========

		const iconFont = new FontFace("iconFont", "url(../src/WorldFatherX/wf_Internals/SymbolsNerdFontMono-Regular.ttf)");
		iconFont.load().then((loadedFont) =>
		{
			document.fonts.add(loadedFont);
		});

		// ==========| Renderer |==========
		this._screenWidth = inherited["screenWidth"] ?? 1440;
		this._screenHeight = inherited["screenHeight"] ?? 1080;
		this._halfScreenWidth = this._screenWidth * 0.5;
		this._halfScreenHeight = this._screenHeight * 0.5;
		this._screenRatio = inherited["screenRatio"] ?? 4/3;
		this._ratioChord = Math.sqrt(this._screenWidth * this._screenWidth + this._screenHeight * this._screenHeight);

		this._container = ErrorManager.setIfExists(document.getElementById(containerID), `wf_Renderer.setRenderVars(): document.getElementById(${containerID}) did not exist, setting this._container`);

		const canvasElement = document.createElement("canvas");
		canvasElement.id = containerID + "Canvas";
		canvasElement.style.width = "100%";
		canvasElement.style.height = "100%";
		canvasElement.style.display = "block";

		this._container.appendChild(canvasElement);

		this._canvas = ErrorManager.setIfExists(this._container.querySelector("#" + containerID + "Canvas"), `wf_Renderer.setRenderVars(): this.container.querySelector(${"#" + containerID + "Canvas"}) did not exist, setting this.canvas`);
		this._context = ErrorManager.setIfExists(this._canvas.getContext("webgl2"), `wf_Renderer.setRenderVars(): this.canvas.getContext("2d") did not exist, setting this.context`);

		this._resizer = new ResizeObserver(e =>
		{
			this._resize();
		});
		this._resizer.observe(this._container);

		// ==========| Key Inputs |==========
		this._keysPressed = {};

		// ==========| Click Inputs |==========
		this._mouseIsDown = false;
		this._sampleRate = 250;
		this._sampleTimer = Date.now();

		// ==========| Collision |==========
		this._cellsForDebug = [];

		////////////////// webgl

		this.program = this._context.createProgram();
		this._context.attachShader(this.program, this.compileShader(this._context.VERTEX_SHADER, WorldFatherGL.vertexSource));
		this._context.attachShader(this.program, this.compileShader(this._context.FRAGMENT_SHADER, WorldFatherGL.fragmentSource));
		this._context.linkProgram(this.program);
		if (!this._context.getProgramParameter(this.program, this._context.LINK_STATUS))
		{
			console.log(this._context.getProgramInfoLog(this.program))
			//throw new Error(this._context.getProgramInfoLog(program));
		}
		this._context.enable(this._context.DEPTH_TEST);


		// ==========| Scenes |==========
		this._scenes = { "DefaultScene": new Scene({ "_engine": this }) };
		const curScene = ErrorManager.setIfExists(this._scenes["DefaultScene"], `baseWorldFather.constructor(): this.scenes["DefaultScene"] did not exist, setting curScene`);
		this._lastScene = curScene;
		this._currentScene = curScene;
		//curScene.onSwapTo();
		//curScene._initialise(); 

		return this;
	}

	compileShader(type: number, source: string)
	{
		const shader: WebGLShader = ErrorManager.setIfExists(this._context.createShader(type), "WEBGL TEST compileShader");

		this._context.shaderSource(shader, source);
		this._context.compileShader(shader);
		if (!this._context.getShaderParameter(shader, this._context.COMPILE_STATUS))
		{
			console.log(this._context.getShaderInfoLog(shader))
			//throw new Error(this._context.getShaderInfoLog(shader));
		}
		return shader;
	}

	// #region ===================================================================
	// #region =================| Start / Stop Controls |=========================
	// #region ===================================================================

	async start()
	{
		if (this._renderID == null) this._renderID = requestAnimationFrame((t) => this._timeStep(t));
	}

	stop()
	{
		if (this._renderID !== null)
		{
			cancelAnimationFrame(this._renderID);
			this._renderID = null;
		}
	}

	// #endregion ==============! Start / Stop Controls !=========================

	// #region ============================================================
	// #region =================| Scene Controls |=========================
	// #region ============================================================

	addScene(scene: typeof Scene, name: string, sceneOverrides: Record<string, any> = {})
	{
		sceneOverrides["_engine"] = this;
		console.log(sceneOverrides["_engine"]);
		const newScene = new scene(sceneOverrides);
		this._scenes[name] = newScene;
	}

	swapScene(name: string)
	{
		this._lastScene = this._currentScene;
		const curScene = ErrorManager.setIfExists(this._scenes[name], `wf_Rendered.constructor(): this.scenes[${name}] did not exist, setting this.context`);
		this._currentScene = curScene;
		//curScene.onSwapTo();
	}

	// #endregion ==============! Scene Controls !=========================

	// #region =========================================================
	// #region =================| Engine Loop |=========================
	// #region =========================================================

	_timeStep(t: number)
	{
		const deltaTime = (t - this._loopLastTime) / 1000;
		this._loopLastTime = t;
		this._update(deltaTime);
		this._render();		
		this._renderID = requestAnimationFrame((t) => this._timeStep(t));
	}

	_update(dt: number)
	{
		this._currentScene._update(dt);		
	}

	// #endregion ==============! Engine Loop !=========================

	// #region ======================================================
	// #region =================| Renderer |=========================
	// #region ======================================================

	_resize(): void
	{
		let canvasBoundingBox = this._canvas.getBoundingClientRect();

		const width = canvasBoundingBox.width;
		const height = canvasBoundingBox.height;

		this._canvas.width = this.screenWidth;
		this._canvas.height = this.screenHeight;

		this._scaleMod = Math.sqrt(width * width + height * height) / this._ratioChord;
		this._screenCenter = { x: this.screenWidth * 0.5, y: this.screenHeight * 0.5 };
	}

	_render(): void
	{
		this._currentScene._draw(this.context);
	}
}