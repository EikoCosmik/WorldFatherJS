import { Scene } from "./wf_Scenes/wf_Scene.js";
import { ErrorManager } from "./wf_ErrorManager.js";
import { performaceData } from "./wf_CustomTypes.js";
import { CameraEntity } from "./wf_Entities/wf_InternalEntities/wf_Camera.js";
import { debug_drawCamera, debug_collisionCells, debug_renderPerformanceData } from "./wf_DebugSwitches.js";
import { Utils } from "./wf_Utils.js";
import { WFColor } from "./wf_Colors.js";
export class WorldFather2D {
    _renderID = null;
    get renderID() { return this._renderID; }
    ;
    _scenes;
    get scenes() { return this._scenes; }
    ;
    _currentScene;
    get currentScene() { return this._currentScene; }
    ;
    _cameras;
    get cameras() { return this._cameras; }
    ;
    _currentCamera;
    get currentCamera() { return this._currentCamera; }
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
    _bufferCanvas;
    get bufferCanvas() { return this._bufferCanvas; }
    ;
    _context;
    get context() { return this._context; }
    ;
    _bufferContext;
    get bufferContext() { return this._bufferContext; }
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
    _performanceData = {
        "fps": new performaceData({ "name": "fps", "units": "f/s", "fixed": 0 }),
        "dt": new performaceData({ "name": "dt", "units": "s" }),
        "dt_ms": new performaceData({ "name": "dt_ms", "units": "ms" }),
        "update": new performaceData({ "name": "update", "units": "ms" }),
        "update_fps": new performaceData({ "name": "update_fps", "units": "f/s", "fixed": 0 }),
        "update_dt": new performaceData({ "name": "update_dt", "units": "ms" }),
        "draw": new performaceData({ "name": "draw", "units": "ms" }),
        "draw_fps": new performaceData({ "name": "draw_fps", "units": "f/s", "fixed": 0 }),
        "draw_dt": new performaceData({ "name": "draw_dt", "units": "ms" }),
        "testCollisionGrid": new performaceData({ "name": "testCollisionGrid", "units": "ms" }),
    };
    get performanceData() { return this._performanceData; }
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
        this._cameras = { "DefaultCamera": new CameraEntity({ engine: this }) };
        const curCamera = ErrorManager.setIfExists(this._cameras["DefaultCamera"], `baseWorldFather.constructor(): this.cameras["DefaultCamera"] did not exist, setting curCamera`);
        this._currentCamera = curCamera;
        this._scenes = { "DefaultScene": new Scene() };
        const curScene = ErrorManager.setIfExists(this._scenes["DefaultScene"], `baseWorldFather.constructor(): this.scenes["DefaultScene"] did not exist, setting curScene`);
        this._lastScene = curScene;
        this._currentScene = curScene;
        curScene.onSwapTo();
        curScene._initialise();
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
        const bufferCanvasElement = document.createElement("canvas");
        bufferCanvasElement.id = containerID + "Buffer";
        bufferCanvasElement.style.display = "none";
        this._container.appendChild(canvasElement);
        this._container.appendChild(bufferCanvasElement);
        this._canvas = ErrorManager.setIfExists(this._container.querySelector("#" + containerID + "Canvas"), `wf_Renderer.setRenderVars(): this.container.querySelector(${"#" + containerID + "Canvas"}) did not exist, setting this.canvas`);
        this._bufferCanvas = ErrorManager.setIfExists(this._container.querySelector("#" + containerID + "Buffer"), `wf_Renderer.setRenderVars(): this.container.querySelector(${"#" + containerID + "Buffer"}) did not exist, setting this.canvas`);
        this._context = ErrorManager.setIfExists(this._canvas.getContext("2d"), `wf_Renderer.setRenderVars(): this.canvas.getContext("2d") did not exist, setting this.context`);
        this._bufferContext = ErrorManager.setIfExists(this._bufferCanvas.getContext("2d"), `wf_Renderer.setRenderVars(): this.canvas.getContext("2d") did not exist, setting this.context`);
        this._resizer = new ResizeObserver(e => {
            this._resize();
        });
        this._resizer.observe(this._container);
        this._keysPressed = {};
        window.addEventListener('keydown', this.onKeyDown);
        window.addEventListener('keyup', this.onKeyUp);
        this._mouseIsDown = false;
        this._sampleRate = 250;
        this._sampleTimer = Date.now();
        this.canvas.addEventListener('mousemove', this.mouseMove);
        this.canvas.addEventListener('mousedown', this.mouseDown);
        this.canvas.addEventListener('mouseup', this.mouseUp);
        this._cellsForDebug = [];
        return this;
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
        sceneOverrides["engine"] = this;
        const newScene = new scene(sceneOverrides);
        this._scenes[name] = newScene;
        newScene._initialise();
    }
    swapScene(name) {
        this._lastScene = this._currentScene;
        const curScene = ErrorManager.setIfExists(this._scenes[name], `wf_Rendered.constructor(): this.scenes[${name}] did not exist, setting this.context`);
        this._currentScene = curScene;
        curScene.onSwapTo();
    }
    createAndOrSwap(scene, name, sceneOverrides = {}) {
        if (this._scenes[name] == null)
            this.addScene(scene, name, sceneOverrides);
        this.swapScene(name);
    }
    createAndSwap(scene, name, sceneOverrides = {}) {
        this.addScene(scene, name, sceneOverrides);
        this.swapScene(name);
    }
    swapToLastScene() {
        const tempHold = this._currentScene;
        this._currentScene = this._lastScene;
        this._lastScene = tempHold;
        this._currentScene.onSwapTo();
    }
    addCamera(name, overrides = {}) {
        overrides["engine"] = this;
        const newCam = new CameraEntity(overrides);
        newCam._initialise();
        this._cameras[name] = newCam;
    }
    swapCamera(name) {
        this._currentCamera = ErrorManager.setIfExists(this._cameras[name], `baseWorldFather.swapCamera(): this.cameras[name] did not exist, setting this.currentCamera`);
    }
    _timeStep(t) {
        const deltaTime = (t - this._loopLastTime) / 1000;
        this._loopLastTime = t;
        const updateDT = (t - this._lastUpdate) / 1000;
        const updateCheck = updateDT >= 1 / (this._targetUpdateFPS + 1);
        if (updateCheck) {
            this._lastUpdate = t;
            this._update(updateDT);
            this._performanceData["update_dt"]["value"] = updateDT;
            this._performanceData["update_fps"]["value"] = 1 / updateDT;
        }
        const drawDT = (t - this._lastDraw) / 1000;
        if (updateCheck && drawDT >= 1 / (this._targetDrawFPS + 1)) {
            this._lastDraw = t;
            this._render();
            this._performanceData["draw_dt"]["value"] = drawDT;
            this._performanceData["draw_fps"]["value"] = 1 / drawDT;
        }
        if (debug_renderPerformanceData) {
            this._context.font = "20px monospace";
            this._context.textAlign = "end";
            const fps = 1 / deltaTime;
            const g = 255 * Utils.percentBetween(fps, 0, 60, true);
            this._context.fillStyle = new WFColor({ r: 255 - g, g: g, b: 0 }).toString();
            this._performanceData["fps"]["value"] = fps;
            this._performanceData["dt"]["value"] = deltaTime;
            this._performanceData["dt_ms"]["value"] = deltaTime * 1000;
            let loop = 0;
            Object.entries(this._performanceData).forEach(([key, value]) => {
                loop++;
                this._context.fillText(value.toString(8), this.screenWidth - 15, loop * 25);
            });
        }
        this._renderID = requestAnimationFrame((t) => this._timeStep(t));
    }
    _update(dt) {
        if (debug_renderPerformanceData)
            this._performanceData["update"]["value"] = performance.now();
        this._currentScene._update(dt);
        this._currentCamera.cameraUpdate(dt);
        if (debug_renderPerformanceData)
            this._performanceData["update"]["value"] = performance.now() - this._performanceData["update"]["value"];
    }
    _resize() {
        let canvasBoundingBox = this._canvas.getBoundingClientRect();
        const width = canvasBoundingBox.width;
        const height = canvasBoundingBox.height;
        this._canvas.width = this.screenWidth;
        this._canvas.height = this.screenHeight;
        this._bufferCanvas.width = this.screenWidth;
        this._bufferCanvas.height = this.screenHeight;
        this._scaleMod = Math.sqrt(width * width + height * height) / this._ratioChord;
        this._screenCenter = { x: this.screenWidth * 0.5, y: this.screenHeight * 0.5 };
    }
    _render() {
        if (debug_renderPerformanceData)
            this._performanceData["draw"]["value"] = performance.now();
        this._bufferContext.save();
        this._setupGlobalCamera();
        this._currentScene._draw(this._bufferContext);
        if (debug_drawCamera)
            this._currentCamera._draw(this._bufferContext);
        this._bufferContext.restore();
        this._context.drawImage(this._bufferCanvas, 0, 0);
        if (debug_renderPerformanceData)
            this._performanceData["draw"]["value"] = performance.now() - this._performanceData["draw"]["value"];
    }
    _setupGlobalCamera() {
        const currentCamera = this._currentCamera;
        this._bufferContext.translate(this._screenCenter.x, this._screenCenter.y);
        this._bufferContext.scale((currentCamera.scaleX), (currentCamera.scaleY));
        this._bufferContext.rotate(Utils.getRadians(-currentCamera.worldRotation));
        this._bufferContext.translate(-currentCamera.worldPositionX, -currentCamera.worldPositionY);
    }
    updateCollisionGrid(object, collisionGrid) {
        const objectCells = object.getGridCells();
        for (let j = 0; j < objectCells.length; j++) {
            let cellString = `${objectCells[j]}`;
            if (collisionGrid[cellString] == null)
                collisionGrid[cellString] = [objectCells[j], [object]];
            else if (!collisionGrid[cellString][1].includes(object))
                collisionGrid[cellString][1].push(object);
        }
    }
    testCollisionGrid(collisionGrid) {
        if (debug_renderPerformanceData)
            this._performanceData["testCollisionGrid"]["value"] = performance.now();
        if (debug_collisionCells)
            this._cellsForDebug = [];
        let neighbourRepeatChecker = new Set([]);
        for (let key in collisionGrid) {
            const cellPosition = ErrorManager.setIfExists(collisionGrid[key], `wf_CollisionDetection.testCollisionGrid(): collisionGrid[key] did not exist, setting cellPosition`)[0];
            const checkedNeighbours = ErrorManager.setIfExists(this.getCollisionNeighbours(cellPosition, collisionGrid), `wf_CollisionDetection.testCollisionGrid(): this.getCollisionNeighbours(cellPosition, collisionGrid) did not exist, setting checkedNeighbours`);
            const neighbours = checkedNeighbours[0];
            if (neighbours.length > 1) {
                const checkRepeatString = `${checkedNeighbours[1].sort().join("")}`;
                if (!neighbourRepeatChecker.has(checkRepeatString)) {
                    this.testNeighbourCells(neighbours);
                    neighbourRepeatChecker.add(checkRepeatString);
                }
            }
        }
        if (debug_renderPerformanceData)
            this._performanceData["testCollisionGrid"]["value"] = performance.now() - this._performanceData["testCollisionGrid"]["value"];
    }
    getCollisionNeighbours(cellPosition, collisionGrid) {
        const tempNeightbours = [];
        const repeatReducerCheck = [];
        for (let i = -1; i < 2; i++) {
            const neighbourX = ErrorManager.setIfExists(cellPosition[0], `wf_CollisionDetection.getCollisionNeighbours(): cellPosition[0] did not exist, setting neighbourX`) + i;
            for (let j = -1; j < 2; j++) {
                const neighbourY = ErrorManager.setIfExists(cellPosition[1], `wf_CollisionDetection.getCollisionNeighbours(): cellPosition[1] did not exist, setting neighbourY`) + j;
                const neighbourCellKey = `${[neighbourX, neighbourY]}`;
                const neighbourCell = collisionGrid[neighbourCellKey];
                if (neighbourCell !== undefined) {
                    if (debug_collisionCells)
                        this.addToCellsForDebug(neighbourX, neighbourY, "cyan");
                    for (let k = 0; k < neighbourCell[1].length; k++) {
                        const object = ErrorManager.setIfExists(neighbourCell[1][k], `wf_CollisionDetection.getCollisionNeighbours(): neighbourCell[1][k] did not exist, setting object`);
                        if (!tempNeightbours.includes(object)) {
                            tempNeightbours.push(object);
                            repeatReducerCheck.push(object.id);
                        }
                    }
                }
                else if (debug_collisionCells) {
                    this.addToCellsForDebug(neighbourX, neighbourY, "magenta");
                }
            }
        }
        return [tempNeightbours, repeatReducerCheck];
    }
    addToCellsForDebug(neighbourX, neighbourY, color) {
        const gridSize = this.currentScene.gridSize;
        const posX = neighbourX * gridSize + (gridSize * 0.5);
        const posY = neighbourY * gridSize + (gridSize * 0.5);
        this.cellsForDebug.push([posX, posY, color]);
    }
    testNeighbourCells(neighbours) {
        for (let i = 0; i < neighbours.length; i++) {
            for (let j = 0; j < neighbours.length; j++) {
                const object1 = ErrorManager.setIfExists(neighbours[i], `wf_CollisionDetection.testNeighbourCells(): neighbours[i] did not exist, setting object1`);
                const object2 = ErrorManager.setIfExists(neighbours[j], `wf_CollisionDetection.testNeighbourCells(): neighbours[j] did not exist, setting object2`);
                if (object1.id == object2.id)
                    continue;
                if (object1._collisionTestedAgainst.includes(object2))
                    continue;
                const isColliding = this.isColliding([object1, object2]);
                object1._collisionTestedAgainst.push(object2);
                object2._collisionTestedAgainst.push(object1);
                if (isColliding) {
                    object1.onCollision?.(object2);
                    object2.onCollision?.(object1);
                }
            }
        }
    }
    isColliding(objectPair) {
        const objectOne = ErrorManager.setIfExists(objectPair[0], `wf_CollisionDetection.isColliding(): objectPair[0] did not exist, setting objectOne`);
        const objectTwo = ErrorManager.setIfExists(objectPair[1], `wf_CollisionDetection.isColliding(): objectPair[1] did not exist, setting objectTwo`);
        if (Utils.getDistance({ x: objectOne.worldPositionX, y: objectOne.worldPositionY }, { x: objectTwo.worldPositionX, y: objectTwo.worldPositionY }) > objectOne.maxRadius + objectTwo.maxRadius)
            return false;
        for (let i = 0; i < 2; i++) {
            const objPi = ErrorManager.setIfExists(objectPair[i], `wf_CollisionDetection.isColliding(): objectPair[i] did not exist, setting objPi`);
            for (let j = 0; j < objPi.normals.length; j++) {
                let max = [-Infinity, -Infinity];
                let min = [Infinity, Infinity];
                let normal = objPi.normals[j];
                for (let k = 0; k < objectPair.length; k++) {
                    const objPk = ErrorManager.setIfExists(objectPair[k], `wf_CollisionDetection.isColliding(): objectPair[k] did not exist, setting objPk`);
                    for (const vertex of objPk.verticies) {
                        let dotProduct = normal.x * vertex.x + normal.y * vertex.y;
                        if (dotProduct > max[k])
                            max[k] = dotProduct;
                        if (dotProduct < min[k])
                            min[k] = dotProduct;
                    }
                    ;
                }
                const test = (max[0] >= min[1] && max[1] >= min[0]);
                if (!test)
                    return false;
            }
        }
        return true;
    }
    isKeyDown(key) {
        return this._keysPressed[key] ?? false;
    }
    onKeyDown = (e) => {
        this._keysPressed[e.code] = true;
        this.currentScene._keyEvent(e.code, "down");
    };
    onKeyUp = (e) => {
        delete this._keysPressed[e.code];
        this.currentScene._keyEvent(e.code, "up");
    };
    isMouseDown() {
        return this.mouseIsDown;
    }
    mouseMove = (e) => {
        this._rawMove = e;
    };
    mouseDown = (e) => {
        this._rawDown = e;
        this._mouseIsDown = true;
        this.currentScene._mouseEvent(e, { type: "down", button: e.button });
    };
    mouseUp = (e) => {
        this._rawUp = e;
        this._mouseIsDown = false;
        this.currentScene._mouseEvent(e, { type: "up", button: e.button });
    };
    getWorldCoords(coords) {
        const cursorX = (((coords.offsetX - (this._halfScreenWidth * this.scaleMod)) / this.scaleMod) / this.currentCamera.scaleX) + this.currentCamera.worldPositionX;
        const cursorY = (((coords.offsetY - (this._halfScreenHeight * this.scaleMod)) / this.scaleMod) / this.currentCamera.scaleY) + this.currentCamera.worldPositionY;
        const rotatedCoords = Utils.rotatePoint(cursorX, cursorY, this.currentCamera.worldRotation, this.currentCamera.worldPositionX, this.currentCamera.worldPositionY);
        return { x: rotatedCoords[0], y: rotatedCoords[1] };
    }
}
//# sourceMappingURL=WorldFather2D.js.map