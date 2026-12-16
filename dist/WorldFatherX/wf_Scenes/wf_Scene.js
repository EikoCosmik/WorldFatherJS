import { ErrorManager } from "../wf_ErrorManager.js";
import { debug_sceneCenter, debug_sceneCenterRings, debug_collisionGrid, debug_collisionCells } from "../wf_DebugSwitches.js";
import { Utils } from "../wf_Utils.js";
export class Scene {
    _layers = { "_hindGrid": [], "_hindGround": [], "default": [], "_foreGround": [], "_topUI": [] };
    get layers() { return this._layers; }
    ;
    _gridSize = 100;
    get gridSize() { return this._gridSize; }
    ;
    _startTime = Date.now();
    get startTime() { return this._startTime; }
    ;
    _backgroundColor = "#000000";
    get backgroundColor() { return this._backgroundColor; }
    ;
    _WorldFather;
    get WorldFather() { return this._WorldFather; }
    ;
    _collisionGrid = {};
    get collisionGrid() { return this._collisionGrid; }
    ;
    _importantObjects = {};
    get importantObjects() { return this._importantObjects; }
    ;
    _mouseWorldCoords;
    get mouseWorldCoords() { return this._mouseWorldCoords; }
    ;
    _clickableObjects = {};
    get clickableObjects() { return this._clickableObjects; }
    ;
    _updateIDLoop = 0;
    get updateIDLoop() { return this._updateIDLoop; }
    ;
    constructor(inherited = {}) {
        this._WorldFather = inherited["engine"];
        this._mouseWorldCoords = { x: 0, y: 0 };
    }
    _initialise() {
        this.onSetup();
    }
    onSetup() { }
    onSwapTo() { }
    _update(dt) {
        this.update(dt);
        this._collisionGrid = {};
        Object.entries(this._layers).forEach(([key, layer]) => {
            for (let i = layer.length - 1; i > -1; i--) {
                const entity = ErrorManager.setIfExists(layer[i], `wf_Scene._update(): layer[i] did not exist, setting const entity`);
                entity._update(dt);
                if (!entity._isLive)
                    this.removeEntity(i, layer, entity);
                else if (entity.useCollision != null && entity.useCollision)
                    this._WorldFather.updateCollisionGrid(entity, this._collisionGrid);
            }
            ;
        });
        if (Object.keys(this._collisionGrid).length > 0)
            this._WorldFather.testCollisionGrid(this._collisionGrid);
        this.onUpdate(dt);
    }
    update(dt) { }
    onUpdate(dt) { }
    _draw(ctx) {
        const worldFather = this._WorldFather;
        ctx.fillStyle = this._backgroundColor;
        const scaleWidth = worldFather.halfScreenWidth / worldFather.currentCamera.scaleX;
        const scaleHeight = worldFather.halfScreenHeight / worldFather.currentCamera.scaleY;
        const shape = [
            { x: -scaleWidth, y: -scaleHeight },
            { x: scaleWidth, y: -scaleHeight },
            { x: scaleWidth, y: scaleHeight },
            { x: -scaleWidth, y: scaleHeight }
        ];
        ctx.beginPath();
        for (let i = 0; i < shape.length; i++) {
            const shapeVert = ErrorManager.setIfExists(shape[i], `wf_Scene.draw(): shape[i] did not exist, setting shapeVert`);
            const outX = (shapeVert.x * worldFather.currentCamera.worldCos) - (shapeVert.y * worldFather.currentCamera.worldSin) + worldFather.currentCamera.worldPositionX;
            const outY = (shapeVert.x * worldFather.currentCamera.worldSin) + (shapeVert.y * worldFather.currentCamera.worldCos) + worldFather.currentCamera.worldPositionY;
            if (i == 0)
                ctx.moveTo(outX, outY);
            else
                ctx.lineTo(outX, outY);
        }
        ctx.closePath();
        ctx.fill();
        this.draw(ctx);
        Object.entries(this._layers).forEach(([key, layer]) => {
            for (let i = layer.length - 1; i > -1; i--) {
                const entity = ErrorManager.setIfExists(layer[i], `wf_Scene._draw(): layer[i] did not exist, setting const entity`);
                entity._draw(ctx);
            }
            ;
        });
        this._drawDebuging(ctx);
        this.onDraw(ctx);
    }
    draw(ctx) { }
    _drawDebuging(ctx) {
        if (debug_collisionCells) {
            for (let i = 0; i < this.WorldFather.cellsForDebug.length; i++) {
                const cell = ErrorManager.setIfExists(this.WorldFather.cellsForDebug[i], `wf_Scene._drawDebuging(): this.WorldFather.cellsForDebug[i] did not exist, setting const cell`);
                ctx.fillStyle = cell[2];
                ctx.beginPath();
                ctx.arc(cell[0], cell[1], this._gridSize * 0.25, 0, Utils.Tau);
                ctx.fill();
            }
        }
        if (debug_collisionGrid) {
            ctx.strokeStyle = "white";
            const gridsLength = 1000;
            for (let i = 0; i < 10; i++) {
                ctx.beginPath();
                ctx.moveTo(this._gridSize * i, gridsLength);
                ctx.lineTo(this._gridSize * i, -gridsLength);
                ctx.moveTo(-this._gridSize * i, gridsLength);
                ctx.lineTo(-this._gridSize * i, -gridsLength);
                ctx.moveTo(gridsLength, this._gridSize * i);
                ctx.lineTo(-gridsLength, this._gridSize * i);
                ctx.moveTo(gridsLength, -this._gridSize * i);
                ctx.lineTo(-gridsLength, -this._gridSize * i);
                ctx.stroke();
            }
        }
        if (debug_sceneCenterRings) {
            const count = 15;
            const colChange = 255 / count;
            for (let i = 1; i <= count; i++) {
                const curColStep = colChange * i;
                ctx.strokeStyle = `#${(255 - curColStep).toString(16)}${curColStep.toString(16)}ff`;
                ctx.beginPath();
                ctx.arc(0, 0, (this._gridSize * i) - 50, 0, 2 * Math.PI);
                ctx.stroke();
            }
        }
        if (debug_sceneCenter) {
            ctx.fillStyle = "cyan";
            ctx.beginPath();
            ctx.arc(0, 0, 25, 0, 2 * Math.PI);
            ctx.fill();
        }
        if (this.WorldFather.specialDebugDraws.length > 0) {
            ctx.fillStyle = "red";
            ctx.strokeStyle = "red";
            this.WorldFather.specialDebugDraws.forEach(drawEvent => {
                switch (drawEvent[0]) {
                    case "arc":
                        ctx.beginPath();
                        ctx.arc(drawEvent[1], drawEvent[2], drawEvent[3], drawEvent[4], drawEvent[5]);
                        ctx.stroke();
                        break;
                }
            });
            this.WorldFather.specialDebugDraws = [];
        }
    }
    onDraw(ctx) { }
    removeEntity(index, layer, entity) {
        layer.splice(index, 1);
        if (this.importantObjects[entity.name] != undefined)
            delete this.importantObjects[entity.name];
        entity._onDeath();
    }
    addEntity(entity, entityOverrides = {}) {
        entityOverrides["engine"] = this._WorldFather;
        entityOverrides["scene"] = this;
        const newEntity = new entity(entityOverrides);
        this._layers[entityOverrides["layer"] ?? "default"]?.unshift(newEntity);
        if (entityOverrides["name"] != null)
            this._importantObjects[entityOverrides["name"]] = newEntity;
        if (entityOverrides["useClick"] != null)
            this._clickableObjects[entityOverrides["name"]] = newEntity;
        newEntity._initialise();
    }
    _keyEvent(code, action) {
        this.keyEvent(code, action);
        this.onKeyEvent(code, action);
    }
    keyEvent(code, action) { }
    onKeyEvent(code, action) { }
    _mouseEvent(coords, data = {}) {
        this._mouseWorldCoords = this.WorldFather.getWorldCoords(coords);
        this.mouseEvent(this.mouseWorldCoords, coords, data);
        let highestObj;
        const layerKeys = Object.keys(this.layers);
        Object.entries(this.clickableObjects).forEach(([name, entity]) => {
            if (Utils.getDistance(this.mouseWorldCoords, { x: entity.worldPositionX, y: entity.worldPositionY }) <= entity.maxRadius) {
                entity._testHover(this.mouseWorldCoords);
                if (entity.isHover && (highestObj === undefined || layerKeys.indexOf(entity.layer) >= layerKeys.indexOf(highestObj.layer)))
                    highestObj = entity;
            }
        });
        if (highestObj !== undefined)
            highestObj.onClicked(this.mouseWorldCoords, coords, data);
        this.onMouseEvent(this.mouseWorldCoords, coords, data);
    }
    mouseEvent(worldCoords, coords, data = {}) { }
    onMouseEvent(worldCoords, coords, data = {}) { }
    transferDataTo(key, value) {
        if (key in this) {
            this[key] = value;
        }
    }
}
//# sourceMappingURL=wf_Scene.js.map