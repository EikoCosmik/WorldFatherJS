import { ErrorManager } from "../../wf_ErrorManager.js";
import { Utils } from "../../wf_Utils.js";
import { Point2D } from "../../wf_CustomTypes.js";
import { debug_EntityDirection, debug_EntityBoundingBox, debug_EntityNormals, debug_EntityVerticies, debug_EntityCircumscribeRadius } from "../../wf_DebugSwitches.js";
import { WorldFather2D } from "../../WorldFather2D.js";
import { Scene } from "../../wf_Scenes/wf_Scene.js";
import { WFColors, WFColor, WFColorUtils } from "../../wf_Colors.js";

export class Entity
{
	private _id: string;
	get id(): string { return this._id; }

	private _name: string;
	get name(): string { return this._name; }

	private _ready: boolean;
	get ready(): boolean { return this._ready; }

	private _dirtyData: boolean = true;
	get dirtyData(): boolean { return this._dirtyData; }
	set dirtyData(value: boolean) { this._dirtyData = value; }

	private _isLive: boolean;
	get isLive(): boolean { return this._isLive; }
	set isLive(value: boolean) { this._isLive = value; }

	private _scaleX: number;
	get scaleX(): number { return this._scaleX; }
	set scaleX(value: number) { this._scaleX = value; this._dirtyData = true; }

	private _scaleY: number;
	get scaleY(): number { return this._scaleY; }
	set scaleY(value: number) { this._scaleY = value; this._dirtyData = true; }

	private _positionX: number;
	get positionX(): number
	{
		return this._positionX;
	}
	set positionX(value: number) { this._positionX = value; this._dirtyData = true; }

	private _positionY: number;
	get positionY(): number
	{
		return this._positionY; 
	}
	set positionY(value: number) { this._positionY = value; this._dirtyData = true; }

	private _rotation: number = 0;
	get rotation(): number { return this._rotation; }
	set rotation(value: number)
	{ 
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
	
	private _sin: number = 0;
	get sin(): number { return this._sin; }

	private _cos: number = 0;
	get cos(): number { return this._cos; }

	private _forwardX: number = 0;
	get forwardX(): number { return this._forwardX; }

	private _forwardY: number = 0;
	get forwardY(): number { return this._forwardY; }

	private _rightX: number = 0;
	get rightX(): number { return this._rightX; }

	private _rightY: number = 0;
	get rightY(): number { return this._rightY; }

	private _leftX: number = 0;
	get leftX(): number { return this._leftX; }

	private _leftY: number = 0;
	get leftY(): number { return this._leftY; }

	private _backX: number = 0;
	get backX(): number { return this._backX; }

	private _backY: number = 0;
	get backY(): number { return this._backY; }

	private _worldPositionX: number;
	get worldPositionX(): number
	{
		if (this._dirtyData) this._updateWorldData(); 
		return this._worldPositionX;
	}

	private _worldPositionY: number;
	get worldPositionY(): number 
	{
		if (this._dirtyData) this._updateWorldData();
		return this._worldPositionY;
	}

	private _worldRotation: number;
	get worldRotation(): number
	{
		if (this._dirtyData) this._updateWorldData(); 
		return this._worldRotation;
	}
	set worldRotation(value: number)
	{
		this._worldSin = Math.sin(Utils.getRadians(value));
		this._worldCos = Math.cos(Utils.getRadians(value));
		this._worldRotation = value;
	}

	private _worldSin: number = 0;
	get worldSin(): number { return this._worldSin; }

	private _worldCos: number = 0;
	get worldCos(): number { return this._worldCos; }
	
	private _width: number = 0;
	get width(): number { return this._width; }
	set width(value: number) { this._width = value; this._halfWidth = value * 0.5; this._dirtyData = true; }
	
	private _height: number = 0;
	get height(): number { return this._height; }
	set height(value: number) { this._height = value; this._halfHeight = value * 0.5; this._dirtyData = true; }
	
	private _halfWidth: number = 0;
	get halfWidth(): number { return this._halfWidth; }
	
	private _halfHeight: number = 0;
	get halfHeight(): number { return this._halfHeight; }

	private _maxRadius: number = 0;
	get maxRadius(): number { return this._maxRadius; }
	
	private _startTime: number;
	get startTime(): number { return this._startTime; }
	
	private _shape: Point2D[];
	get shape(): Point2D[] { return this._shape; }
	set shape(value: Point2D[]) 
	{
		this._shape = value;
		this._dirtyData = true;
	}
	
	private _color: WFColor;
	get color(): WFColor { return this._color; }
	set color(value: WFColor) { this._color = value; }
	
	private _WorldFather: WorldFather2D;
	get WorldFather(): WorldFather2D { return this._WorldFather; }

	private _Scene: Scene;
	get Scene(): Scene { return this._Scene }
	
	private _collisionGridCells: any[];
	get collisionGridCells(): any[] { return this._collisionGridCells; }
	
	private _collisionTestedAgainst: any[];
	get collisionTestedAgainst(): any[] { return this._collisionTestedAgainst; }

	private _usingCollision: boolean = false;
	get usingCollision(): boolean { return this._usingCollision; }
	set usingCollision(value: boolean) { this._usingCollision = value; }

	private _useDraw: boolean;
	get useDraw(): boolean { return this._useDraw; }
	set useDraw(value: boolean) { this._useDraw = value; }
	
	private _verticies: Point2D[] = [];
	get verticies(): Point2D[] { return this._verticies; }
	
	private _normals: Point2D[] = [];
	get normals(): Point2D[] { return this._normals; }

	private _entityReference: Record<string, Entity> = {};
	get entityReference(): Record<string, Entity> { return this._entityReference; }

	private _parent: Entity | undefined;
	get parent(): Entity | undefined { return this._parent; }

	private _useParentSize: boolean;
	get useParentSize(): boolean { return this._useParentSize; }

	private _isHover: boolean;
	get isHover(): boolean { return this._isHover }
	
	private _layer: string;
	get layer(): string { return this._layer }

	private _clickable: boolean;
	get clickable(): boolean { return this._clickable }
	set clickable(value: boolean) { this._clickable = value; }

	private _onClick: Function;
	get onClick(): Function { return this._onClick };

	private _updateID: number;
	get updateID(): number { return this._updateID };

	protected _debugExtras: Record<string, any> = {};

	// private _useImage: boolean;
	// get useImage(): boolean { return this._useImage }
	// set useImage(value: boolean) { this._useImage = value; }

	private _useText: boolean;
	get useText(): boolean { return this._useText }
	set useText(value: boolean) { this._useText = value; }

	private _text: string[];
	get text(): string[] { return this._text }
	set text(value: string[]) { this._text = value; }

	private _font: string;
	get font(): string { return this._font }
	set font(value: string) { this._font = value; }

	private _fontSize: number;
	get fontSize(): number { return this._fontSize }
	set fontSize(value: number) { this._fontSize = value; }

	private _linePadding: number;
	get linePadding(): number { return this._linePadding }
	set linePadding(value: number) { this._linePadding = value; }

	private _textColor: WFColor;
	get textColor(): WFColor { return this._textColor }
	set textColor(value: WFColor) { this._textColor = value; }

	private _textAlign: CanvasTextAlign;
	get textAlign(): CanvasTextAlign { return this._textAlign }
	set textAlign(value: CanvasTextAlign) { this._textAlign = value; }

	private _textOutlineColor: WFColor;
	get textOutlineColor(): WFColor { return this._textOutlineColor }
	set textOutlineColor(value: WFColor) { this._textOutlineColor = value; }

	private _textOutlineWidth: number;
	get textOutlineWidth(): number { return this._textOutlineWidth }
	set textOutlineWidth(value: number) { this._textOutlineWidth = value; }
	
	private _textWrap: number;
	get textWrap(): number { return this._textWrap }
	set textWrap(value: number) { this._textWrap = value; }

	private _textPadding: number;
	get textPadding(): number { return this._textPadding }
	set textPadding(value: number) { this._textPadding = value; }

	private _textSquish: number;
	get textSquish(): number { return this._textSquish }
	set textSquish(value: number) { this._textSquish = value; }

	private _multiLineDirty: boolean;
	get multiLineDirty(): boolean { return this._multiLineDirty }
	set multiLineDirty(value: boolean) { this._multiLineDirty = value; }

	//private _textBaseline: boolean;
	//get textBaseline(): boolean { return this._textBaseline }
	//set textBaseline(value: boolean) { this._textBaseline = value; }

	private _textLineJoin: CanvasLineJoin;
	get textLineJoin(): CanvasLineJoin { return this._textLineJoin }
	set textLineJoin(value: CanvasLineJoin) { this._textLineJoin = value; }

	private _textMiterLimit: number;
	get textMiterLimit(): number { return this._textMiterLimit }
	set textMiterLimit(value: number) { this._textMiterLimit = value; }
	
	private _useImage: boolean;
	get useImage(): boolean { return this._useImage }
	set useImage(value: boolean) 
	{
		this._useImage = value;
		this.updateImageVariables();
	}

	private _imageSrc: string;
	get imageSrc(): string { return this._imageSrc }
	set imageSrc(value: string)
	{ 
		this._imageSrc = value;
		this.updateImageVariables();
	}

	private _imageWidth: number;
	get imageWidth(): number { return this._imageWidth }
	set imageWidth(value: number) { this._imageWidth = value; }

	private _imageHeight: number;
	get imageHeight(): number { return this._imageHeight }
	set imageHeight(value: number) { this._imageHeight = value; }

	private _aspectRatio: number;
	get aspectRatio(): number { return this._aspectRatio }
	set aspectRatio(value: number) { this._aspectRatio = value; }

	private _imagePaddingX: number;
	get imagePaddingX(): number { return this._imagePaddingX }
	set imagePaddingX(value: number) { this._imagePaddingX = value; }

	private _imagePaddingY: number;
	get imagePaddingY(): number { return this._imagePaddingY }
	set imagePaddingY(value: number) { this._imagePaddingY = value; }

	private _image: Record<string, any>;
	get image(): Record<string, any> { return this._image }

	private _imageDirty: boolean;
	get imageDirty(): boolean { return this._imageDirty }

	private _borderWidth: number;
	get borderWidth(): number { return this._borderWidth }
	set borderWidth(value: number) { this._borderWidth = value; }
	
	private _borderColor: WFColor;
	get borderColor(): WFColor { return this._borderColor }
	set borderColor(value: WFColor) { this._borderColor = value; }
	
	private _paddingX: number;
	get paddingX(): number { return this._paddingX }
	set paddingX(value: number) { this._paddingX = value; }
	
	private _paddingY: number;
	get paddingY(): number { return this._paddingY }
	set paddingY(value: number) { this._paddingY = value; }
	
	private _borderRadius: number | number[];
	get borderRadius(): number | number[] { return this._borderRadius }
	set borderRadius(value: number | number[]) { this._borderRadius = value; }

	private _fillImage: boolean;
	get fillImage(): boolean { return this._fillImage }
	set fillImage(value: boolean) { this._fillImage = value; }

	private _minWorldX: number = Infinity;
	get minWorldX(): number { return this._minWorldX }

	private _maxWorldX: number = -Infinity;
	get maxWorldX(): number { return this._maxWorldX }

	private _minWorldY: number = Infinity;
	get minWorldY(): number { return this._minWorldY }

	private _maxWorldY: number = -Infinity;
	get maxWorldY(): number { return this._maxWorldY }

	constructor(inherited: Record<string, any> = {})
	{
		this._WorldFather = ErrorManager.setIfExists(inherited["engine"], `wf_Entity.constructor(): inherited["engine"] did not exist, setting this._WorldFather`);
		this._Scene = inherited["scene"];
		this._id = crypto.randomUUID()
		this._name = inherited["name"] ?? `${this.constructor.name}${Date.now()}`;
		this._ready = false;
		this._isLive = inherited["isLive"] ?? true;
		this._positionX = inherited["positionX"] ?? 0;
		this._positionY = inherited["positionY"] ?? 0;
		this._worldPositionX = inherited["positionX"] ?? 0;
		this._worldPositionY = inherited["positionY"] ?? 0;
		this._scaleX = inherited["scaleX"] ?? 1;
		this._scaleY = inherited["scaleY"] ?? 1;
		this.rotation = inherited["rotation"] ?? 0;
		this._worldRotation = inherited["rotation"] ?? 0;
		this._width = inherited["width"] ?? 100;
		this._height = inherited["height"] ?? 100;
		this._halfWidth = inherited["width"] ?? this._width * 0.5;
		this._halfHeight = inherited["height"] ?? this._height* 0.5;
		this._color = inherited["color"] ?? WFColors.magenta;
		this._startTime = Date.now();
		this._collisionGridCells = [];
		this._collisionTestedAgainst = [];
		this._useDraw = inherited["useDraw"] ?? true;
		this._shape = inherited["shape"] ?? Utils.getShape(4);
		this._isHover = false;
		this._layer = inherited["layer"];
		this._clickable = inherited["clickable"] ?? false;
		this._onClick = inherited["onClick"] ?? function (){};
		this._updateID = -1;
		this._useParentSize = false;

		this._borderWidth = inherited["borderWidth"] ?? 0;
		this._borderColor = inherited["borderColor"] ?? WFColors.yellow;
		this._paddingX = inherited["paddingX"] ?? 0;
		this._paddingY = inherited["paddingY"] ?? 0;
		this._borderRadius = inherited["borderRadius"] ?? 0;

		this._useText = inherited["useText"] ?? false;
		this._text = inherited["text"] ?? ["Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."];
		this._font = inherited["font"] ?? "Arial";
		this._fontSize = inherited["fontSize"] ?? 25;
		this._linePadding = inherited["linePadding"] ?? 2;
		this._textColor = inherited["textColor"] ?? WFColors.aqua;
		this._textAlign = inherited["textAlign"] ?? "center";
		this._textOutlineColor = inherited["textOutlineColor"] ?? WFColors.red;
		this._textOutlineWidth = inherited["textOutlineWidth"] ?? 0;
		this._textWrap = inherited["textWrap"] ?? true;
		this._textSquish = inherited["textSquish"] ?? true;
		this._multiLineDirty = true;
		this._textPadding = inherited["textPadding"] ?? 10;
		this._textLineJoin = inherited["textLineJoin"] ?? "round";
		this._textMiterLimit = inherited["textMiterLimit"] ?? inherited["fontSize"] ?? 25;

		this._useImage = inherited["useImage"] ?? false;
		this._imageSrc = inherited["imageSrc"] ?? "";
		this._imageWidth = inherited["imageWidth"] ?? this.width;
		this._imageHeight = inherited["imageHeight"] ?? this.height;
		this._aspectRatio = inherited["aspectRatio"] ?? -1;
		this._imagePaddingX = inherited["imagePaddingX"] ?? 0;
		this._imagePaddingY = inherited["imagePaddingY"] ?? 0;
		this._imageDirty = inherited["imageDirty"] ?? false;
		this._image = inherited["image"] ?? { isReady: false, image: null };
		this._fillImage = inherited["fillImage"] ?? false;
		this.updateImageVariables();
	}

	// #region ================================================================
	// #region =================| Setup & Initialise |=========================
	// #region ================================================================

	_initialise(): void 
	{
		this._ready = true;
		this.onSetup();
	}

	onSetup(): void { }

	// #endregion ==============| Setup & Initialise |=========================

	// #region ====================================================
	// #region =================| Update |=========================
	// #region ====================================================

	_update(dt: number, parentalOverride: boolean = false): void
	{
		if (this.parent == null || parentalOverride)
		{
			//if (this.name == "mainMenuGrid") debugger;
			this.update(dt);
			this._collisionTestedAgainst = [];
			const dirtyChildHandler = this._dirtyData;
			if (this._dirtyData) this._updateWorldData();
			this.onUpdate(dt);

			Object.entries(this.entityReference).forEach(([name, entity]) =>
			{
				if(entity.parent == this)
				{
					if (dirtyChildHandler == true) entity._dirtyData = true;
					entity._update(dt, true);
					if (!this.isLive) entity.isLive = false;
				}
			});
		}
	}

	update(dt: number): void { }

	onUpdate(dt: number): void { }

	// #endregion ==============| Update |=========================

	// #region ==================================================
	// #region =================| Draw |=========================
	// #region ==================================================

	_draw(ctx: CanvasRenderingContext2D): void
	{
		ctx.save();
		if (this._useDraw) this.draw(ctx);
		if (this._useImage) this.drawImage(ctx);
		if (this._useText) this.drawText(ctx);
		this._drawDebuging?.(ctx);
		ctx.restore();
	}

	draw(ctx: CanvasRenderingContext2D): void
	{
		ctx.fillStyle = this._color.toString();
		ctx.beginPath();
		this._tracePath(ctx, this._verticies);
		ctx.closePath();
		ctx.fill("evenodd");
	}

	_tracePath(ctx: CanvasRenderingContext2D, vertexArray: Point2D[])
	{
		for (let i = 0; i < vertexArray.length; i++)
		{
			const vert = ErrorManager.setIfExists(vertexArray[i], `wf_Entity.draw(): this._verticies[i] did not exist, setting vert`);
			if (i == 0) ctx.moveTo(vert.x, vert.y);
			else ctx.lineTo(vert.x, vert.y);
		}
	}

	_drawDebuging(ctx: CanvasRenderingContext2D)
	{
		if (debug_EntityVerticies)
		{
			for (let i = 0; i < this.verticies.length; i++)
			{
				ctx.beginPath();
				const vertex = ErrorManager.setIfExists(this.verticies[i], `wf_Entity_Debugging._drawDebuging(): this.verticies[i] did not exist, setting vertex`);
				ctx.arc(vertex.x, vertex.y, 10, 0, 2 * Math.PI);

				const color = (this._debugExtras["debugPrimaryColor"] != null) ? this._debugExtras["debugPrimaryColor"] : this._debugExtras["debugPrimaryColor"] = WFColorUtils.hueRotate(this._color, 130);

				ctx.strokeStyle = color;
				ctx.lineWidth = 4;
				ctx.stroke();
			}
		}

		if (debug_EntityBoundingBox)
		{
			ctx.save();
			this._tracePath(ctx, this._verticies);
			ctx.clip();
			ctx.beginPath();
			for (let i = 0; i < this.verticies.length; i++)
			{
				const vertex = ErrorManager.setIfExists(this.verticies[i], `wf_Entity_Debugging._drawDebuging(): this.verticies[i] did not exist, setting vertex`);

				if (i == 0) ctx.moveTo(vertex.x, vertex.y);
				ctx.lineTo(vertex.x, vertex.y);
			}
			ctx.closePath();

			const color = (this._debugExtras["debugSecondaryColor"] != null) ? this._debugExtras["debugSecondaryColor"] : this._debugExtras["debugSecondaryColor"] = WFColorUtils.hueRotate(this._color, 230);

			ctx.strokeStyle = color;
			ctx.lineWidth = 8;
			ctx.stroke();
			ctx.restore();
		}

		if (debug_EntityNormals)
		{
			for (let i = 0; i < 4; i++)
			{
				const normal = ErrorManager.setIfExists(this.normals[i], `wf_Entity_Debugging._drawDebuging(): this.normals[i] did not exist, setting normal`);

				ctx.beginPath();
				ctx.moveTo(this.worldPositionX - normal.x * this.width, this.worldPositionY - normal.y * this.height);
				ctx.lineTo(this.worldPositionX, this.worldPositionY);
				ctx.closePath();

				const color = (this._debugExtras["debugTertiaryColor"] != null) ? this._debugExtras["debugTertiaryColor"] : this._debugExtras["debugTertiaryColor"] = WFColorUtils.hueRotate(this._color, 65);

				ctx.strokeStyle = color;
				ctx.lineWidth = 4;
				ctx.stroke();
			}
		}

		if (debug_EntityDirection)
		{
			const tip = this.getWorldVertex({ x: 0.5, y: 0 })
			const up = this.getWorldVertex({ x: 0.25, y: 0.25 })
			const down = this.getWorldVertex({ x: 0.25, y: -0.25 })

			ctx.beginPath();
			ctx.moveTo(up.x, up.y);
			ctx.lineTo(tip.x, tip.y);
			ctx.lineTo(down.x, down.y)
			ctx.moveTo(tip.x, tip.y);
			ctx.lineTo(this.worldPositionX, this.worldPositionY);
			ctx.closePath();

			ctx.strokeStyle = this._color.invertString();
			ctx.lineWidth = 4;
			ctx.stroke();
		}

		if (debug_EntityCircumscribeRadius)
		{

			ctx.beginPath();
			ctx.arc(this.worldPositionX, this.worldPositionY, this.maxRadius, 0, Math.PI * 2)
			ctx.closePath();

			ctx.strokeStyle = this._color.invertString();
			ctx.lineWidth = 4;
			ctx.stroke();
		}
	}

	onDraw(ctx: CanvasRenderingContext2D): void { }

	_resetCamera(ctx: CanvasRenderingContext2D)
	{
		ctx.resetTransform();
		this._WorldFather._setupGlobalCamera();
	}

	// #endregion ==============| Draw |=========================

	// #region =======================================================
	// #region =================| Collision |=========================
	// #region =======================================================

	getGridCells()
	{
		if (this._collisionGridCells.length < 1) this._updateWorldData();
		return this._collisionGridCells;
	}

	_calcCollisionGridCells()
	{
		const scene = this._WorldFather.currentScene;

		const leftX = Math.floor((this._worldPositionX - this._width * 0.5) / scene.gridSize);
		const rightX = Math.floor((this._worldPositionX + this._width * 0.5) / scene.gridSize);
		const upY = Math.floor((this._worldPositionY - this._height * 0.5) / scene.gridSize);
		const downY = Math.floor((this._worldPositionY + this._height * 0.5) / scene.gridSize);

		const distanceX = rightX - leftX;
		const distanceY = downY - upY;

		const gridCells = [];

		for (let i = 0; i < distanceX + 1; i++)
		{
			for (let j = 0; j < distanceY + 1; j++)
			{
				gridCells.push([leftX + i, upY + j]);
			}
		}

		this._collisionGridCells = gridCells;
	}

	onCollision(collidedObject: Entity) { }

	// #endregion ==============| Collision |=========================

	// #region ===========================================================
	// #region =================| WorldPosition |=========================
	// #region ===========================================================

	_updateWorldData(): void
	{		
		if(this._useParentSize)
		{
			if(this.parent != undefined)
			{
				this.width = this.parent.width;
				this.height = this.parent.height;
			}
		}
		this.updateWorldData();
		this._setWorldRotation();
		this._setWorldPosition();
		this._updateWorldShape();
		if (this._usingCollision) this._calcCollisionGridCells();
		this._dirtyData = false;
		this.onUpdateWorldData();
	}

	updateWorldData(): void { }
	onUpdateWorldData(): void { }

	_setWorldPosition(): void
	{
		let outPosX = this._positionX;
		let outPosY = this._positionY;

		if (this.parent != null)
		{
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

	_setWorldRotation(): void
	{
		let outRotation = this.rotation;

		if (this.parent != null)
		{
			const parent = this.parent;
			const parentRotation = parent.worldRotation;
			outRotation += parentRotation;
		}

		this.worldRotation = outRotation;
	}

	shapeArrayToWorldVetexArray(shapeArray: Point2D[]): Point2D[]
	{
		let outArray: Point2D[] = []
		shapeArray.forEach(shapePoint => 
		{
			outArray.push(this.getWorldVertex(shapePoint));
		});
		return outArray;
	}

	getWorldVertex(vertexIn: Point2D): any
	{
		const scaledX = vertexIn.x * this._width;
		const scaledY = vertexIn.y * this._height;
		const rotatedX = (scaledX * this._worldCos) - (scaledY * this._worldSin);
		const rotatedY = (scaledX * this._worldSin) + (scaledY * this._worldCos);
		const outX = rotatedX + this._worldPositionX;
		const outY = rotatedY + this._worldPositionY;
		const outPoint = { x: outX, y: outY }
		const maxRadiusCheck = Utils.getDistance(outPoint, { x: this._worldPositionX, y: this._worldPositionY });
		if (maxRadiusCheck > this._maxRadius) this._maxRadius = maxRadiusCheck;
		if (outX < this.minWorldX) this._minWorldX = outX;
		if (outX > this.maxWorldX) this._maxWorldX = outX;
		if (outY < this.minWorldY) this._minWorldY = outY;
		if (outY > this.maxWorldY) this._maxWorldY = outY;
		return outPoint;
	}

	_updateWorldShape(): void
	{
		let verticies: any[] = [null, null, null, null];
		const normals = [];
		this._maxRadius = 0;

		this._minWorldX = Infinity;
		this._maxWorldX = -Infinity;
		this._minWorldY = Infinity;
		this._maxWorldY = -Infinity;

		for (let i = 0; i < this._shape.length; i++)
		{			
			// Calculate vertex
			verticies[i] = (verticies[i] != null) ? verticies[i] : this.getWorldVertex(ErrorManager.setIfExists(this._shape[i], `wf_Entity_WorldData._updateWorldShape(): this.shape[i] did not exist, setting verticies[i]`));
			verticies[(i + 1) % verticies.length] = (verticies[(i + 1) % verticies.length] != null) ? verticies[(i + 1) % verticies.length] : this.getWorldVertex(ErrorManager.setIfExists(this._shape[(i + 1) % verticies.length], `wf_Entity_WorldData._updateWorldShape(): this.shape[i] did not exist, setting verticies[(i + 1) % verticies.length]`));

			let vertexOne = ErrorManager.setIfExists(verticies[i], `wf_Entity_WorldData._updateWorldShape(): verticies[i] did not exist, setting vertexOne`);
			let vertexTwo = ErrorManager.setIfExists(verticies[(i + 1) % verticies.length], `wf_Entity_WorldData._updateWorldShape(): verticies[secondVertFix] did not exist, setting vertexTwo`);

			// Calculate normals				
			const dx = (vertexTwo.x - vertexOne.x);
			const dy = (vertexTwo.y - vertexOne.y);
			const nx = -dy;
			const ny = dx;
			const length = Math.sqrt(nx * nx + ny * ny);
			normals[i] = { x: (length > 0) ? nx / length : 0, y: (length > 0) ? ny / length : 0 };
		}
		
		this._verticies = verticies;
		this._normals = normals;
	}

	// #endregion ==============| WorldData |=========================

	// #region ===================================================
	// #region =================| Death |=========================
	// #region ===================================================

	_onDeath(): void
	{
		this.onDeath();
	}

	onDeath(): void { }

	// #endregion ==============| Death |=========================

	// #region ==============================================================
	// #region =================| Entity Reference |=========================
	// #region ==============================================================

	public addReference(entity: Entity): void
	{
		this._entityReference[entity.id] = entity;
	}

	public setParent(entity: Entity, useSize: boolean = false): void
	{
		this._parent = entity;
		entity.addReference(this);
		if (useSize)
		{
			this._useParentSize = true; 
		}
		this._dirtyData = true;
	}

	// #endregion ==============| Entity Reference |=========================

	// #region =========================================================
	// #region =================| Click Tests |=========================
	// #region =========================================================

	_testHover(worldCoords: Point2D)
	{
		this._isHover = Utils.isInsidePolygon(this, worldCoords);
	}

	onClicked(worldCoords: Point2D, coords: MouseEvent, data: Record<string, any> = {})
	{
		this._onClick(worldCoords, coords, data);
	}

	// #endregion ==============| Click Tests |=========================

	// #region =====================================================
	// #region =================| UI Text |=========================
	// #region =====================================================

	drawText(ctx: CanvasRenderingContext2D)
	{
		if (!Array.isArray(this._text)) this._text = [this._text];

		ctx.textBaseline = "middle";
		ctx.textAlign = this._textAlign;
		ctx.font = `${this._fontSize}px ${this._font}`;
		ctx.lineWidth = this._textOutlineWidth;
		ctx.strokeStyle = this._textOutlineColor.toString();
		ctx.fillStyle = this._textColor.toString();
		ctx.lineJoin = this._textLineJoin;
		ctx.miterLimit = this._textMiterLimit;

		let posX = 0;

		switch (this._textAlign)
		{
			case "left":
				posX = (-this.width * 0.5) + this._textPadding * 0.5 + this._borderWidth * 0.5;
				break;
			case "right":
				posX = (this.width * 0.5) - this._textPadding * 0.5 - this._borderWidth * 0.5;
				break;
		}

		if (this.textWrap && this.multiLineDirty)
		{
			this.testMultiLine(ctx);
		}

		ctx.save();
		this._resetCamera(ctx);
		ctx.translate(this._worldPositionX, this._worldPositionY);
		ctx.rotate(Utils.getRadians(this._worldRotation));

		if (this.textSquish)
		{
			const boxHeight = this.height - this.borderWidth - this.textPadding;
			let renderHeight = this._text.length * (this.fontSize + this._linePadding) - this._linePadding;

			if (renderHeight > boxHeight)
			{
				ctx.scale(1, boxHeight / renderHeight);
			}
		}

		for (let i = 0; i < this._text.length; i++)
		{
			const posY = ((-this._text.length * 0.5 + i) * (this._fontSize + this._linePadding)) + this._fontSize * 0.5 + this._linePadding;
			const text = ErrorManager.setIfExists(this._text[i], `wf_Entity.drawText(): this._text[i] did not exist, setting text`);
			ctx.beginPath();
			if (this._textOutlineWidth > 0) ctx.strokeText(text, posX, posY, this._width - this._textPadding - this.borderWidth);
			ctx.fillText(text, posX, posY, this._width - this._textPadding - this.borderWidth);

		}
		ctx.restore();
	} 

	testMultiLine(ctx: CanvasRenderingContext2D)
	{
		this._text = [this._text.join(" ")];
		const newLineArr = ErrorManager.setIfExists(this._text[0]?.split(" "), `wf_Entity.testMultiLine(): this._text[0].split(" ") did not exist, setting text`);
		let stopper = Infinity;

		let curLine = "";

		for (let i = 0; i < stopper; i++)
		{
			if (newLineArr[0].includes("\n"))
			{
				const lineBroken = newLineArr.shift().split('\n');
				this._text[i] = (curLine == "") ? lineBroken.shift() : curLine + " " + lineBroken.shift();
				newLineArr.unshift(lineBroken.join("\n"));
				curLine = "";
			}
			else if (ctx.measureText(curLine + newLineArr[0]).width < this._width - this._textPadding - this._borderWidth)
			{
				curLine += (curLine == "") ? newLineArr.shift() : " " + newLineArr.shift();
				i--;
			}
			else if (ctx.measureText(newLineArr[0]).width > this._width - this._textPadding - this._borderWidth && curLine == "")
			{
				this._text[i] = newLineArr.shift();
			}
			else
			{
				this._text[i] = curLine;
				curLine = "";
			}
			if (newLineArr.length == 0)
			{
				if (curLine != "") this._text[i + 1] = curLine;
				stopper = -Infinity;
			}
		}
		this._multiLineDirty = false;
	}

	// #endregion ==============| UI Text |=========================

	// #region =====================================================
	// #region =================| UI Image |=========================
	// #region =====================================================

	updateImageVariables()
	{
		if(this._imageSrc != null)
		{
			this._image = { isReady: false, image: new Image() };
			this._image["image"].src = this._imageSrc;
			this._image["image"].onload = () => 
			{
				this._image["isReady"] = true;
			};
			this._imageDirty = true;
		}
	}

	drawImage(ctx: CanvasRenderingContext2D)
	{
		if (this._imageDirty) this.calcRatio();

		ctx.save();
		this._resetCamera(ctx);
		ctx.translate(this._worldPositionX, this._worldPositionY);
		ctx.rotate(Utils.getRadians(this._worldRotation));

		const drawWidth = (this._fillImage) ? this._width - this.imagePaddingX - this._borderWidth : this._imageWidth;
		const drawHeight = (this._fillImage) ? this._height - this._imagePaddingY - this._borderWidth : this._imageHeight;

		if (this._image["isReady"]) ctx.drawImage(this._image["image"], -drawWidth * 0.5, -drawHeight * 0.5, drawWidth, drawHeight);
		ctx.restore();
	}

	calcRatio()
	{
		const paddedWidth = this._width - this._imagePaddingX - this._borderWidth;
		const paddedHeight = this._height - this._imagePaddingY - this._borderWidth;
		const isWidthSmaller = paddedWidth < paddedHeight;

		const aspectRatio = (this._aspectRatio > 1) ? 1 / this._aspectRatio : this._aspectRatio;
		this._imageHeight = (isWidthSmaller) ? paddedWidth * aspectRatio : paddedHeight;
		this._imageWidth = (isWidthSmaller) ? paddedWidth : paddedHeight * aspectRatio;
		this._imageDirty = false;
	}

	// #endregion ==============| UI Image |=========================
}