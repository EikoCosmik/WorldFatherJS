export class WorldFather2D {
    constructor(containerID, inherited = {}) {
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