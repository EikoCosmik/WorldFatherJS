import { ErrorManager } from "../../wf_ErrorManager.js";
import { Utils } from "../../wf_Utils.js";
import { debug_EntityDirection, debug_EntityBoundingBox, debug_EntityNormals, debug_EntityVerticies, debug_EntityCircumscribeRadius } from "../../wf_DebugSwitches.js";
import { WFColors, WFColorUtils } from "../../wf_Colors.js";
export class Entity {
    _useDraw;
    get useDraw() { return this._useDraw; }
    set useDraw(value) { this._useDraw = value; }
    _useCollision;
    get useCollision() { return this._useCollision; }
    set useCollision(value) { this._useCollision = value; }
    _useClick;
    get useClick() { return this._useClick; }
    set useClick(value) { this._useClick = value; }
    _useText;
    get useText() { return this._useText; }
    set useText(value) { this._useText = value; }
    _useImage;
    get useImage() { return this._useImage; }
    set useImage(value) {
        this._useImage = value;
        this.updateImageVariables();
    }
    _id;
    get id() { return this._id; }
    _name;
    get name() { return this._name; }
    _ready;
    get ready() { return this._ready; }
    _dirtyData;
    get dirtyData() { return this._dirtyData; }
    set dirtyData(value) { this._dirtyData = value; }
    _isLive;
    get isLive() { return this._isLive; }
    set isLive(value) { this._isLive = value; }
    _startTime;
    get startTime() { return this._startTime; }
    _width;
    get width() { return this._width; }
    set width(value) { this._width = value; this._halfWidth = value * 0.5; this._dirtyData = true; }
    _height;
    get height() { return this._height; }
    set height(value) { this._height = value; this._halfHeight = value * 0.5; this._dirtyData = true; }
    _halfWidth;
    get halfWidth() { return this._halfWidth; }
    _halfHeight;
    get halfHeight() { return this._halfHeight; }
    _scaleX;
    get scaleX() { return this._scaleX; }
    set scaleX(value) { this._scaleX = value; this._dirtyData = true; }
    _scaleY;
    get scaleY() { return this._scaleY; }
    set scaleY(value) { this._scaleY = value; this._dirtyData = true; }
    _maxRadius;
    get maxRadius() { return this._maxRadius; }
    _verticies;
    get verticies() { return this._verticies; }
    _normals;
    get normals() { return this._normals; }
    _positionX;
    get positionX() {
        return this._positionX;
    }
    set positionX(value) { this._positionX = value; this._dirtyData = true; }
    _positionY;
    get positionY() {
        return this._positionY;
    }
    set positionY(value) { this._positionY = value; this._dirtyData = true; }
    _rotation;
    get rotation() { return this._rotation; }
    set rotation(value) {
        this._rotation = Utils.forceMod(value, 360);
        const sin = Math.sin(Utils.getRadians(this._rotation));
        const cos = Math.cos(Utils.getRadians(this._rotation));
        this._sin = sin;
        this._cos = cos;
        this._forwardX = cos;
        this._forwardY = sin;
        this._rightX = -sin;
        this._rightY = cos;
        this._leftX = sin;
        this._leftY = -cos;
        this._backX = -cos;
        this._backY = -sin;
        this._dirtyData = true;
    }
    _sin;
    get sin() { return this._sin; }
    _cos;
    get cos() { return this._cos; }
    _forwardX;
    get forwardX() { return this._forwardX; }
    _forwardY;
    get forwardY() { return this._forwardY; }
    _rightX;
    get rightX() { return this._rightX; }
    _rightY;
    get rightY() { return this._rightY; }
    _leftX;
    get leftX() { return this._leftX; }
    _leftY;
    get leftY() { return this._leftY; }
    _backX;
    get backX() { return this._backX; }
    _backY;
    get backY() { return this._backY; }
    _worldPositionX;
    get worldPositionX() {
        if (this._dirtyData)
            this._updateWorldData();
        return this._worldPositionX;
    }
    _worldPositionY;
    get worldPositionY() {
        if (this._dirtyData)
            this._updateWorldData();
        return this._worldPositionY;
    }
    _worldRotation;
    get worldRotation() {
        if (this._dirtyData)
            this._updateWorldData();
        return this._worldRotation;
    }
    set worldRotation(value) {
        this._worldSin = Math.sin(Utils.getRadians(value));
        this._worldCos = Math.cos(Utils.getRadians(value));
        this._worldRotation = value;
    }
    _worldSin;
    get worldSin() { return this._worldSin; }
    _worldCos;
    get worldCos() { return this._worldCos; }
    _color;
    get color() { return this._color; }
    set color(value) { this._color = value; }
    _shape;
    get shape() { return this._shape; }
    set shape(value) {
        this._shape = value;
        this._dirtyData = true;
    }
    _borderWidth;
    get borderWidth() { return this._borderWidth; }
    set borderWidth(value) { this._borderWidth = value; }
    _borderColor;
    get borderColor() { return this._borderColor; }
    set borderColor(value) { this._borderColor = value; }
    _paddingX;
    get paddingX() { return this._paddingX; }
    set paddingX(value) { this._paddingX = value; }
    _paddingY;
    get paddingY() { return this._paddingY; }
    set paddingY(value) { this._paddingY = value; }
    _borderRadius;
    get borderRadius() { return this._borderRadius; }
    set borderRadius(value) { this._borderRadius = value; }
    _holeShapes;
    _holeVerticies;
    _svgShapeReady;
    _svgShapes;
    _collisionGridCells;
    get collisionGridCells() { return this._collisionGridCells; }
    _collisionTestedAgainst;
    get collisionTestedAgainst() { return this._collisionTestedAgainst; }
    _entityReference;
    get entityReference() { return this._entityReference; }
    _parent;
    get parent() { return this._parent; }
    _useParentSize;
    get useParentSize() { return this._useParentSize; }
    _WorldFather;
    get WorldFather() { return this._WorldFather; }
    _Scene;
    get Scene() { return this._Scene; }
    _layer;
    get layer() { return this._layer; }
    _onClick;
    get onClick() { return this._onClick; }
    ;
    _isHover;
    get isHover() { return this._isHover; }
    _text;
    get text() { return this._text; }
    set text(value) { this._text = value; this._textMultiLineDirty = true; }
    _textFont;
    get textFont() { return this._textFont; }
    set textFont(value) { this._textFont = value; this._textMultiLineDirty = true; }
    _textSize;
    get textSize() { return this._textSize; }
    set textSize(value) { this._textSize = value; this._textMultiLineDirty = true; }
    _textLinePadding;
    get textLinePadding() { return this._textLinePadding; }
    set textLinePadding(value) { this._textLinePadding = value; this._textMultiLineDirty = true; }
    _textColor;
    get textColor() { return this._textColor; }
    set textColor(value) { this._textColor = value; this._textMultiLineDirty = true; }
    _textAlign;
    get textAlign() { return this._textAlign; }
    set textAlign(value) { this._textAlign = value; this._textMultiLineDirty = true; }
    _textOutlineColor;
    get textOutlineColor() { return this._textOutlineColor; }
    set textOutlineColor(value) { this._textOutlineColor = value; this._textMultiLineDirty = true; }
    _textOutlineWidth;
    get textOutlineWidth() { return this._textOutlineWidth; }
    set textOutlineWidth(value) { this._textOutlineWidth = value; this._textMultiLineDirty = true; }
    _textWrap;
    get textWrap() { return this._textWrap; }
    set textWrap(value) { this._textWrap = value; this._textMultiLineDirty = true; }
    _textFitWidth;
    get textFitWidth() { return this._textFitWidth; }
    set textFitWidth(value) { this._textFitWidth = value; this._textMultiLineDirty = true; }
    _textPadding;
    get textPadding() { return this._textPadding; }
    set textPadding(value) { this._textPadding = value; this._textMultiLineDirty = true; }
    _textSquish;
    get textSquish() { return this._textSquish; }
    set textSquish(value) { this._textSquish = value; this._textMultiLineDirty = true; }
    _textMultiLineDirty;
    get textMultiLineDirty() { return this._textMultiLineDirty; }
    set textMultiLineDirty(value) { this._textMultiLineDirty = value; this._textMultiLineDirty = true; }
    _textLineJoin;
    get textLineJoin() { return this._textLineJoin; }
    set textLineJoin(value) { this._textLineJoin = value; this._textMultiLineDirty = true; }
    _textMiterLimit;
    get textMiterLimit() { return this._textMiterLimit; }
    set textMiterLimit(value) { this._textMiterLimit = value; this._textMultiLineDirty = true; }
    _imageSrc;
    get imageSrc() { return this._imageSrc; }
    set imageSrc(value) {
        this._imageSrc = value;
        this.updateImageVariables();
    }
    _imageWidth;
    get imageWidth() { return this._imageWidth; }
    set imageWidth(value) { this._imageWidth = value; }
    _imageHeight;
    get imageHeight() { return this._imageHeight; }
    set imageHeight(value) { this._imageHeight = value; }
    _imageAspectRatio;
    get imageAspectRatio() { return this._imageAspectRatio; }
    set imageAspectRatio(value) { this._imageAspectRatio = value; }
    _imagePaddingX;
    get imagePaddingX() { return this._imagePaddingX; }
    set imagePaddingX(value) { this._imagePaddingX = value; }
    _imagePaddingY;
    get imagePaddingY() { return this._imagePaddingY; }
    set imagePaddingY(value) { this._imagePaddingY = value; }
    _image;
    get image() { return this._image; }
    _imageDirty;
    get imageDirty() { return this._imageDirty; }
    _imageFillShape;
    get imageFillShape() { return this._imageFillShape; }
    set imageFillShape(value) { this._imageFillShape = value; }
    _debugExtras;
    _normalsDebugPoints;
    constructor(inherited = {}) {
        this._useDraw = inherited["useDraw"] ?? true;
        this._useCollision = inherited["useCollision"] ?? false;
        this._useClick = inherited["useClick"] ?? false;
        this._useText = inherited["useText"] ?? false;
        this._useImage = inherited["useImage"] ?? false;
        this._id = crypto.randomUUID();
        this._name = inherited["name"] ?? `${this.constructor.name}${Date.now()}`;
        this._ready = false;
        this._dirtyData = true;
        this._isLive = inherited["isLive"] ?? true;
        this._startTime = Date.now();
        this._width = inherited["width"] ?? 100;
        this._height = inherited["height"] ?? 100;
        this._halfWidth = this._width * 0.5;
        this._halfHeight = this._height * 0.5;
        this._scaleX = inherited["scaleX"] ?? 1;
        this._scaleY = inherited["scaleY"] ?? 1;
        this._maxRadius = 0;
        this._verticies = [];
        this._normals = [];
        this._positionX = inherited["positionX"] ?? 0;
        this._positionY = inherited["positionY"] ?? 0;
        this._rotation = inherited["rotation"] ?? 0;
        const sin = Math.sin(Utils.getRadians(this._rotation));
        const cos = Math.cos(Utils.getRadians(this._rotation));
        this._sin = sin;
        this._cos = cos;
        this._forwardX = cos;
        this._forwardY = sin;
        this._rightX = -sin;
        this._rightY = cos;
        this._leftX = sin;
        this._leftY = -cos;
        this._backX = -cos;
        this._backY = -sin;
        this._worldPositionX = inherited["positionX"] ?? 0;
        this._worldPositionY = inherited["positionY"] ?? 0;
        this._worldRotation = inherited["rotation"] ?? 0;
        this._worldSin = sin;
        this._worldCos = cos;
        this._color = inherited["color"] ?? WFColors.magenta;
        this._shape = inherited["shape"] ?? Utils.getShape(4);
        this._borderWidth = inherited["borderWidth"] ?? 0;
        this._borderColor = inherited["borderColor"] ?? WFColors.yellow;
        this._paddingX = inherited["paddingX"] ?? 0;
        this._paddingY = inherited["paddingY"] ?? 0;
        this._borderRadius = inherited["borderRadius"] ?? 0;
        this._holeShapes = [];
        this._holeVerticies = [];
        this._svgShapeReady = false;
        this._svgShapes = [];
        if (inherited["SVGShapePath"] != null) {
            Utils.getShapeFromSVG(inherited["SVGShapePath"]).then((result) => {
                this._svgShapes = ErrorManager.setIfExists(result, `wf_Entity.constructor(): result did not exist, setting this._svgShapes`);
                this._shape = ErrorManager.setIfExists(result[0], `wf_Entity.constructor(): result[0] did not exist, setting this._shape`);
                let newHoles = [];
                if (Object.keys(this._svgShapes).length > 1) {
                    for (let i = 1; i < Object.keys(this._svgShapes).length; i++) {
                        newHoles.push(ErrorManager.setIfExists(this._svgShapes[i], `wf_Entity.constructor(): this._svgShapes[i] did not exist, setting this._WorldFather`));
                    }
                }
                this._holeShapes = newHoles;
                this._svgShapeReady = true;
                this._dirtyData = true;
            });
        }
        else {
            this._svgShapeReady = true;
        }
        this._collisionGridCells = [];
        this._collisionTestedAgainst = [];
        this._entityReference = {};
        this._parent = undefined;
        this._useParentSize = false;
        this._WorldFather = ErrorManager.setIfExists(inherited["engine"], `wf_Entity.constructor(): inherited["engine"] did not exist, setting this._WorldFather`);
        this._Scene = inherited["scene"];
        this._layer = inherited["layer"];
        this._onClick = inherited["onClick"] ?? function () { };
        this._isHover = false;
        this._text = inherited["text"] ?? ["Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."];
        this._textFont = inherited["textFont"] ?? "Monospace";
        this._textSize = inherited["textSize"] ?? 25;
        this._textLinePadding = inherited["textLinePadding"] ?? 2;
        this._textColor = inherited["textColor"] ?? WFColors.aqua;
        this._textAlign = inherited["textAlign"] ?? "center";
        this._textOutlineColor = inherited["textOutlineColor"] ?? WFColors.red;
        this._textOutlineWidth = inherited["textOutlineWidth"] ?? 0;
        this._textWrap = inherited["textWrap"] ?? true;
        this._textFitWidth = inherited["textFitWidth"] ?? true;
        this._textSquish = inherited["textSquish"] ?? true;
        this._textMultiLineDirty = true;
        this._textPadding = inherited["textPadding"] ?? 10;
        this._textLineJoin = inherited["textLineJoin"] ?? "round";
        this._textMiterLimit = inherited["textMiterLimit"] ?? inherited["fontSize"] ?? 25;
        this._imageSrc = inherited["imageSrc"] ?? "";
        this._imageWidth = inherited["imageWidth"] ?? this.width;
        this._imageHeight = inherited["imageHeight"] ?? this.height;
        this._imageAspectRatio = inherited["aspectRatio"] ?? -1;
        this._imagePaddingX = inherited["imagePaddingX"] ?? 0;
        this._imagePaddingY = inherited["imagePaddingY"] ?? 0;
        this._imageDirty = inherited["imageDirty"] ?? false;
        this._image = inherited["image"] ?? { isReady: false, image: null };
        this._imageFillShape = inherited["imageFillShape"] ?? false;
        this._debugExtras = {};
        this._normalsDebugPoints = [];
        this.updateImageVariables();
    }
    _initialise() {
        this._ready = true;
        this.onSetup();
    }
    onSetup() { }
    _update(dt, parentalOverride = false) {
        if (this.parent == null || parentalOverride) {
            this.update(dt);
            this._collisionTestedAgainst = [];
            const dirtyChildHandler = this._dirtyData;
            if (this._dirtyData)
                this._updateWorldData();
            this.onUpdate(dt);
            Object.entries(this.entityReference).forEach(([name, entity]) => {
                if (entity.parent == this) {
                    if (dirtyChildHandler == true)
                        entity._dirtyData = true;
                    entity._update(dt, true);
                    if (!this.isLive)
                        entity.isLive = false;
                }
            });
        }
    }
    update(dt) { }
    onUpdate(dt) { }
    _draw(ctx) {
        ctx.save();
        if (this._useDraw)
            this.draw(ctx);
        if (this._useImage)
            this.drawImage(ctx);
        if (this._useText)
            this.drawText(ctx);
        this._drawDebuging?.(ctx);
        this.onDraw(ctx);
        ctx.restore();
        this._updateWorldShape();
    }
    draw(ctx) {
        if (!this._svgShapeReady)
            return;
        ctx.fillStyle = this._color.toString();
        ctx.beginPath();
        this._tracePath(ctx, this._verticies);
        ctx.closePath();
        if (this._holeVerticies.length > 0)
            this._drawHoles(ctx);
        ctx.fill("evenodd");
    }
    _tracePath(ctx, vertexArray) {
        for (let i = 0; i < vertexArray.length; i++) {
            const vert = ErrorManager.setIfExists(vertexArray[i], `wf_Entity._tracePath(): vertexArray[i] did not exist, setting vert`);
            if (i == 0)
                ctx.moveTo(vert.x, vert.y);
            else
                ctx.lineTo(vert.x, vert.y);
        }
    }
    _drawHoles(ctx) {
        this._holeVerticies.forEach(hole => {
            this._tracePath(ctx, hole);
            ctx.closePath();
        });
    }
    _drawDebuging(ctx) {
        if (debug_EntityVerticies) {
            for (let i = 0; i < this.verticies.length; i++) {
                ctx.beginPath();
                const vertex = ErrorManager.setIfExists(this.verticies[i], `wf_Entity_Debugging._drawDebuging(): this.verticies[i] did not exist, setting vertex`);
                ctx.arc(vertex.x, vertex.y, 10, 0, 2 * Math.PI);
                const color = (this._debugExtras["debugPrimaryColor"] != null) ? this._debugExtras["debugPrimaryColor"] : this._debugExtras["debugPrimaryColor"] = WFColorUtils.hueRotate(this._color, 130);
                ctx.strokeStyle = color;
                ctx.lineWidth = 4;
                ctx.stroke();
            }
        }
        if (debug_EntityBoundingBox) {
            ctx.save();
            this._tracePath(ctx, this._verticies);
            ctx.clip();
            ctx.beginPath();
            for (let i = 0; i < this.verticies.length; i++) {
                const vertex = ErrorManager.setIfExists(this.verticies[i], `wf_Entity_Debugging._drawDebuging(): this.verticies[i] did not exist, setting vertex`);
                if (i == 0)
                    ctx.moveTo(vertex.x, vertex.y);
                ctx.lineTo(vertex.x, vertex.y);
            }
            ctx.closePath();
            const color = (this._debugExtras["debugSecondaryColor"] != null) ? this._debugExtras["debugSecondaryColor"] : this._debugExtras["debugSecondaryColor"] = WFColorUtils.hueRotate(this._color, 230);
            ctx.strokeStyle = color;
            ctx.lineWidth = 8;
            ctx.stroke();
            ctx.restore();
        }
        if (debug_EntityNormals) {
            ctx.save();
            for (let i = 0; i < this.normals.length; i++) {
                const normal = ErrorManager.setIfExists(this.normals[i], `wf_Entity_Debugging._drawDebuging(): this.normals[i] did not exist, setting normal`);
                const normalStart = ErrorManager.setIfExists(this._normalsDebugPoints[i], `wf_Entity_Debugging._drawDebuging(): this.normals[i] did not exist, setting normal`);
                ctx.beginPath();
                ctx.moveTo(normalStart.x, normalStart.y);
                ctx.lineTo(normal.x * 50 + normalStart.x, normal.y * 50 + normalStart.y);
                const color = (this._debugExtras["debugTertiaryColor"] != null) ? this._debugExtras["debugTertiaryColor"] : this._debugExtras["debugTertiaryColor"] = WFColorUtils.hueRotate(this._color, 65);
                ctx.strokeStyle = color;
                ctx.lineWidth = 4;
                ctx.stroke();
            }
            ctx.restore();
        }
        if (debug_EntityDirection) {
            const tip = this.getWorldVertex({ x: 0.5, y: 0 });
            const up = this.getWorldVertex({ x: 0.25, y: 0.25 });
            const down = this.getWorldVertex({ x: 0.25, y: -0.25 });
            ctx.beginPath();
            ctx.moveTo(up.x, up.y);
            ctx.lineTo(tip.x, tip.y);
            ctx.lineTo(down.x, down.y);
            ctx.moveTo(tip.x, tip.y);
            ctx.lineTo(this.worldPositionX, this.worldPositionY);
            ctx.closePath();
            ctx.strokeStyle = this._color.invertString();
            ctx.lineWidth = 4;
            ctx.stroke();
        }
        if (debug_EntityCircumscribeRadius) {
            ctx.beginPath();
            ctx.arc(this.worldPositionX, this.worldPositionY, this.maxRadius, 0, Math.PI * 2);
            ctx.closePath();
            ctx.strokeStyle = this._color.invertString();
            ctx.lineWidth = 4;
            ctx.stroke();
        }
    }
    onDraw(ctx) { }
    _resetCamera(ctx) {
        ctx.resetTransform();
        this._WorldFather._setupGlobalCamera();
    }
    getGridCells() {
        if (this._collisionGridCells.length < 1)
            this._updateWorldData();
        return this._collisionGridCells;
    }
    _calcCollisionGridCells() {
        const scene = this._WorldFather.currentScene;
        const leftX = Math.floor((this._worldPositionX - this._width * 0.5) / scene.gridSize);
        const rightX = Math.floor((this._worldPositionX + this._width * 0.5) / scene.gridSize);
        const upY = Math.floor((this._worldPositionY - this._height * 0.5) / scene.gridSize);
        const downY = Math.floor((this._worldPositionY + this._height * 0.5) / scene.gridSize);
        const distanceX = rightX - leftX;
        const distanceY = downY - upY;
        const gridCells = [];
        for (let i = 0; i < distanceX + 1; i++) {
            for (let j = 0; j < distanceY + 1; j++) {
                gridCells.push([leftX + i, upY + j]);
            }
        }
        this._collisionGridCells = gridCells;
    }
    onCollision(collidedObject) { }
    _updateWorldData() {
        if (this._useParentSize) {
            if (this.parent != undefined) {
                this.width = this.parent.width;
                this.height = this.parent.height;
            }
        }
        this.updateWorldData();
        this._setWorldRotation();
        this._setWorldPosition();
        this._updateWorldShape();
        if (this._holeShapes.length > 0)
            this._updateHoleVerticies();
        if (this._useCollision)
            this._calcCollisionGridCells();
        this._dirtyData = false;
        this.onUpdateWorldData();
    }
    updateWorldData() { }
    onUpdateWorldData() { }
    _setWorldPosition() {
        let outPosX = this._positionX;
        let outPosY = this._positionY;
        if (this.parent != null) {
            const parent = this.parent;
            const parentPosX = parent.worldPositionX;
            const parentPosY = parent.worldPositionY;
            const parentRotation = parent.worldRotation;
            outPosX = outPosX + parentPosX;
            outPosY += parentPosY;
            const rotated = Utils.rotatePoint(outPosX, outPosY, parentRotation, parentPosX, parentPosY);
            outPosX = rotated[0];
            outPosY = rotated[1];
        }
        this._worldPositionX = outPosX;
        this._worldPositionY = outPosY;
    }
    _setWorldRotation() {
        let outRotation = this.rotation;
        if (this.parent != null) {
            const parent = this.parent;
            const parentRotation = parent.worldRotation;
            outRotation += parentRotation;
        }
        this.worldRotation = outRotation;
    }
    shapeArrayToWorldVetexArray(shapeArray) {
        let outArray = [];
        shapeArray.forEach(shapePoint => {
            outArray.push(this.getWorldVertex(shapePoint));
        });
        return outArray;
    }
    _updateHoleVerticies() {
        let newHolesVerts = [];
        this._holeShapes.forEach((hole) => {
            newHolesVerts.push(this.shapeArrayToWorldVetexArray(hole));
        });
        this._holeVerticies = newHolesVerts;
    }
    getWorldVertex(vertexIn) {
        const scaledX = vertexIn.x * this._width;
        const scaledY = vertexIn.y * this._height;
        const rotatedX = (scaledX * this._worldCos) - (scaledY * this._worldSin);
        const rotatedY = (scaledX * this._worldSin) + (scaledY * this._worldCos);
        const outX = rotatedX + this._worldPositionX;
        const outY = rotatedY + this._worldPositionY;
        const outPoint = { x: outX, y: outY };
        const maxRadiusCheck = Utils.getDistance(outPoint, { x: this._worldPositionX, y: this._worldPositionY });
        if (maxRadiusCheck > this._maxRadius)
            this._maxRadius = maxRadiusCheck;
        return outPoint;
    }
    _updateWorldShape() {
        const normals = [];
        this._maxRadius = 0;
        this._verticies = this.shapeArrayToWorldVetexArray(this._shape);
        for (let i = 0; i < this._verticies.length; i++) {
            let vertexOne = ErrorManager.setIfExists(this._verticies[i], `wf_Entity_WorldData._updateWorldShape(): this._verticies[i] did not exist, setting vertexOne`);
            let vertexTwo = ErrorManager.setIfExists(this._verticies[(i + 1) % this._verticies.length], `wf_Entity_WorldData._updateWorldShape(): this._verticies[secondVertFix] did not exist, setting vertexTwo`);
            if (debug_EntityNormals)
                this._normalsDebugPoints[i] = { x: (vertexOne.x + vertexTwo.x) / 2, y: (vertexOne.y + vertexTwo.y) / 2 };
            const dx = (vertexTwo.x - vertexOne.x);
            const dy = (vertexTwo.y - vertexOne.y);
            const nx = dy;
            const ny = -dx;
            const length = Math.sqrt(nx * nx + ny * ny);
            normals[i] = { x: (length > 0) ? nx / length : 0, y: (length > 0) ? ny / length : 0 };
        }
        this._normals = normals;
    }
    _onDeath() {
        this.onDeath();
    }
    onDeath() { }
    addReference(entity) {
        this._entityReference[entity.id] = entity;
    }
    setParent(entity, useSize = false) {
        this._parent = entity;
        entity.addReference(this);
        if (useSize) {
            this._useParentSize = true;
        }
        this._dirtyData = true;
    }
    _testHover(worldCoords) {
        this._isHover = Utils.isInsidePolygon(this, worldCoords);
    }
    onClicked(worldCoords, coords, data = {}) {
        this._onClick(worldCoords, coords, data);
    }
    drawText(ctx) {
        if (!Array.isArray(this._text))
            this._text = [this._text];
        ctx.textBaseline = "middle";
        ctx.textAlign = this._textAlign;
        ctx.font = `${this._textSize}px ${this._textFont}`;
        ctx.lineWidth = this._textOutlineWidth;
        ctx.strokeStyle = this._textOutlineColor.toString();
        ctx.fillStyle = this._textColor.toString();
        ctx.lineJoin = this._textLineJoin;
        ctx.miterLimit = this._textMiterLimit;
        let posX = 0;
        switch (this._textAlign) {
            case "left":
                posX = (-this._width * 0.5) + this._textPadding * 0.5 + this._borderWidth * 0.5;
                break;
            case "right":
                posX = (this._width * 0.5) - this._textPadding * 0.5 - this._borderWidth * 0.5;
                break;
        }
        if (this._textWrap && this._textMultiLineDirty) {
            this.testMultiLine(ctx);
        }
        ctx.save();
        this._resetCamera(ctx);
        ctx.translate(this._worldPositionX, this._worldPositionY);
        ctx.rotate(Utils.getRadians(this._worldRotation));
        if (this._textSquish) {
            const boxHeight = this.height - this.borderWidth - this.textPadding;
            let renderHeight = this._text.length * (this._textSize + this._textLinePadding) - this._textLinePadding;
            if (renderHeight > boxHeight) {
                ctx.scale(1, boxHeight / renderHeight);
            }
        }
        for (let i = 0; i < this._text.length; i++) {
            const posY = ((-this._text.length * 0.5 + i) * (this._textSize + this._textLinePadding)) + this._textSize * 0.5 + this._textLinePadding;
            const text = ErrorManager.setIfExists(this._text[i], `wf_Entity.drawText(): this._text[i] did not exist, setting text`);
            const maxStringWidth = (this._textFitWidth) ? this._width - this._textPadding - this.borderWidth : undefined;
            ctx.beginPath();
            if (this._textOutlineWidth > 0)
                ctx.strokeText(text, posX, posY, maxStringWidth);
            ctx.fillText(text, posX, posY, maxStringWidth);
        }
        ctx.restore();
    }
    testMultiLine(ctx) {
        if (!this._textFitWidth) {
            this._text = ErrorManager.setIfExists(this._text[0]?.split("\n"), `wf_Entity.testMultiLine(): this._text[0].split(" ") did not exist, setting text`);
        }
        else {
            this._text = [this._text.join(" ")];
            const newLineArr = ErrorManager.setIfExists(this._text[0]?.split(" "), `wf_Entity.testMultiLine(): this._text[0].split(" ") did not exist, setting text`);
            let stopper = Infinity;
            let curLine = "";
            for (let i = 0; i < stopper; i++) {
                if (newLineArr[0].includes("\n")) {
                    const lineBroken = newLineArr.shift().split('\n');
                    this._text[i] = (curLine == "") ? lineBroken.shift() : curLine + " " + lineBroken.shift();
                    newLineArr.unshift(lineBroken.join("\n"));
                    curLine = "";
                }
                else if (ctx.measureText(curLine + newLineArr[0]).width < this._width - this._textPadding - this._borderWidth) {
                    curLine += (curLine == "") ? newLineArr.shift() : " " + newLineArr.shift();
                    i--;
                }
                else if (ctx.measureText(newLineArr[0]).width > this._width - this._textPadding - this._borderWidth && curLine == "") {
                    this._text[i] = newLineArr.shift();
                }
                else {
                    this._text[i] = curLine;
                    curLine = "";
                }
                if (newLineArr.length == 0) {
                    if (curLine != "")
                        this._text[i + 1] = curLine;
                    stopper = -Infinity;
                }
            }
        }
        this._textMultiLineDirty = false;
    }
    updateImageVariables() {
        if (this._imageSrc != null) {
            this._image = { isReady: false, image: new Image() };
            this._image["image"].src = this._imageSrc;
            this._image["image"].onload = () => {
                this._image["isReady"] = true;
            };
            this._imageDirty = true;
        }
    }
    drawImage(ctx) {
        if (this._imageDirty)
            this.calcRatio();
        ctx.save();
        this._resetCamera(ctx);
        ctx.translate(this._worldPositionX, this._worldPositionY);
        ctx.rotate(Utils.getRadians(this._worldRotation));
        const drawWidth = (this._imageFillShape) ? this._width - this.imagePaddingX - this._borderWidth : this._imageWidth;
        const drawHeight = (this._imageFillShape) ? this._height - this._imagePaddingY - this._borderWidth : this._imageHeight;
        if (this._image["isReady"])
            ctx.drawImage(this._image["image"], -drawWidth * 0.5, -drawHeight * 0.5, drawWidth, drawHeight);
        ctx.restore();
    }
    calcRatio() {
        const paddedWidth = this._width - this._imagePaddingX - this._borderWidth;
        const paddedHeight = this._height - this._imagePaddingY - this._borderWidth;
        const isWidthSmaller = paddedWidth < paddedHeight;
        const aspectRatio = (this._imageAspectRatio > 1) ? 1 / this._imageAspectRatio : this._imageAspectRatio;
        this._imageHeight = (isWidthSmaller) ? paddedWidth * aspectRatio : paddedHeight;
        this._imageWidth = (isWidthSmaller) ? paddedWidth : paddedHeight * aspectRatio;
        this._imageDirty = false;
    }
}
//# sourceMappingURL=wf_Entity.js.map