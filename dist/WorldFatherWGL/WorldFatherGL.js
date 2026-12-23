import { Scene } from "./wf_Scene.js";
import { ErrorManager } from "./wf_ErrorManager.js";
export class WorldFatherGL {
    static vertexSource = `#version 300 es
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
    static fragmentSource = `#version 300 es
		precision mediump float;
		in vec3 vColor;
		out vec4 outColor;
		void main()
		{
			outColor = vec4(vColor, 1.0);
		}
	`;
    program;
    _renderID = null;
    get renderID() { return this._renderID; }
    ;
    _scenes;
    get scenes() { return this._scenes; }
    ;
    _currentScene;
    get currentScene() { return this._currentScene; }
    ;
    _lastScene;
    get lastScene() { return this._lastScene; }
    ;
    _scaleMod = 0;
    get scaleMod() { return this._scaleMod; }
    ;
    _screenCenter = { x: 0, y: 0 };
    get screenCenter() { return this._screenCenter; }
    ;
    _container;
    get container() { return this._container; }
    ;
    _canvas;
    get canvas() { return this._canvas; }
    ;
    _context;
    get context() { return this._context; }
    ;
    _screenWidth;
    get screenWidth() { return this._screenWidth; }
    ;
    _screenHeight;
    get screenHeight() { return this._screenHeight; }
    ;
    _halfScreenWidth;
    get halfScreenWidth() { return this._halfScreenWidth; }
    ;
    _halfScreenHeight;
    get halfScreenHeight() { return this._halfScreenHeight; }
    ;
    _screenRatio;
    get screenRatio() { return this._screenRatio; }
    ;
    _ratioChord;
    get ratioChord() { return this._ratioChord; }
    ;
    _resizer;
    get resizer() { return this._resizer; }
    ;
    _keysPressed;
    get keysPressed() { return this._keysPressed; }
    ;
    _mouseIsDown;
    get mouseIsDown() { return this._mouseIsDown; }
    ;
    _sampleRate;
    get sampleRate() { return this._sampleRate; }
    ;
    _sampleTimer;
    get sampleTimer() { return this._sampleTimer; }
    ;
    _rawMove;
    get rawMove() { return this._rawMove; }
    ;
    _rawDown;
    get rawDown() { return this._rawDown; }
    ;
    _rawUp;
    get rawUp() { return this._rawUp; }
    ;
    _cellsForDebug;
    get cellsForDebug() { return this._cellsForDebug; }
    ;
    _loopLastTime = 0;
    get loopLastTime() { return this._loopLastTime; }
    ;
    _lastUpdate = 0;
    get lastUpdate() { return this._lastUpdate; }
    ;
    _lastDraw = 0;
    get lastDraw() { return this._lastDraw; }
    ;
    _targetUpdateFPS = 0;
    get targetUpdateFPS() { return this._targetUpdateFPS; }
    ;
    _targetDrawFPS = 0;
    get targetDrawFPS() { return this._targetDrawFPS; }
    ;
    _specialDebugDraws = [];
    get specialDebugDraws() { return this._specialDebugDraws; }
    ;
    set specialDebugDraws(value) { this._specialDebugDraws = value; }
    ;
    constructor(containerID, inherited = {}) {
        this._targetUpdateFPS = inherited["targetUpdateFPS"] ?? 60;
        this._targetDrawFPS = inherited["targetDrawFPS"] ?? 60;
        const iconFont = new FontFace("iconFont", "url(../src/WorldFatherX/wf_Internals/SymbolsNerdFontMono-Regular.ttf)");
        iconFont.load().then((loadedFont) => {
            document.fonts.add(loadedFont);
        });
        this._screenWidth = inherited["screenWidth"] ?? 1440;
        this._screenHeight = inherited["screenHeight"] ?? 1080;
        this._halfScreenWidth = this._screenWidth * 0.5;
        this._halfScreenHeight = this._screenHeight * 0.5;
        this._screenRatio = inherited["screenRatio"] ?? 4 / 3;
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
        this._resizer = new ResizeObserver(e => {
            this._resize();
        });
        this._resizer.observe(this._container);
        this._keysPressed = {};
        this._mouseIsDown = false;
        this._sampleRate = 250;
        this._sampleTimer = Date.now();
        this._cellsForDebug = [];
        this.program = this._context.createProgram();
        this._context.attachShader(this.program, this.compileShader(this._context.VERTEX_SHADER, WorldFatherGL.vertexSource));
        this._context.attachShader(this.program, this.compileShader(this._context.FRAGMENT_SHADER, WorldFatherGL.fragmentSource));
        this._context.linkProgram(this.program);
        if (!this._context.getProgramParameter(this.program, this._context.LINK_STATUS)) {
            console.log(this._context.getProgramInfoLog(this.program));
        }
        this._context.enable(this._context.DEPTH_TEST);
        this._scenes = { "DefaultScene": new Scene({ "_engine": this }) };
        const curScene = ErrorManager.setIfExists(this._scenes["DefaultScene"], `baseWorldFather.constructor(): this.scenes["DefaultScene"] did not exist, setting curScene`);
        this._lastScene = curScene;
        this._currentScene = curScene;
        return this;
    }
    compileShader(type, source) {
        const shader = ErrorManager.setIfExists(this._context.createShader(type), "WEBGL TEST compileShader");
        this._context.shaderSource(shader, source);
        this._context.compileShader(shader);
        if (!this._context.getShaderParameter(shader, this._context.COMPILE_STATUS)) {
            console.log(this._context.getShaderInfoLog(shader));
        }
        return shader;
    }
    async start() {
        if (this._renderID == null)
            this._renderID = requestAnimationFrame((t) => this._timeStep(t));
    }
    stop() {
        if (this._renderID !== null) {
            cancelAnimationFrame(this._renderID);
            this._renderID = null;
        }
    }
    addScene(scene, name, sceneOverrides = {}) {
        sceneOverrides["_engine"] = this;
        console.log(sceneOverrides["_engine"]);
        const newScene = new scene(sceneOverrides);
        this._scenes[name] = newScene;
    }
    swapScene(name) {
        this._lastScene = this._currentScene;
        const curScene = ErrorManager.setIfExists(this._scenes[name], `wf_Rendered.constructor(): this.scenes[${name}] did not exist, setting this.context`);
        this._currentScene = curScene;
    }
    _timeStep(t) {
        const deltaTime = (t - this._loopLastTime) / 1000;
        this._loopLastTime = t;
        this._update(deltaTime);
        this._render();
        this._renderID = requestAnimationFrame((t) => this._timeStep(t));
    }
    _update(dt) {
        this._currentScene._update(dt);
    }
    _resize() {
        let canvasBoundingBox = this._canvas.getBoundingClientRect();
        const width = canvasBoundingBox.width;
        const height = canvasBoundingBox.height;
        this._canvas.width = this.screenWidth;
        this._canvas.height = this.screenHeight;
        this._scaleMod = Math.sqrt(width * width + height * height) / this._ratioChord;
        this._screenCenter = { x: this.screenWidth * 0.5, y: this.screenHeight * 0.5 };
    }
    _render() {
        this._currentScene._draw(this.context);
    }
}
//# sourceMappingURL=WorldFatherGL.js.map