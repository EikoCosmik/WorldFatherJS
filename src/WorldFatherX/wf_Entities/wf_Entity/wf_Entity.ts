import { ErrorManager } from "../../wf_ErrorManager.js";
import { Utils } from "../../wf_Utils.js";
import { Point2D } from "../../wf_CustomTypes.js";
import { debug_EntityDirection, debug_EntityBoundingBox, debug_EntityNormals, debug_EntityVerticies, debug_EntityCircumscribeRadius } from "../../wf_DebugSwitches.js";
import { WorldFather2D } from "../../WorldFather2D.js";
import { Scene } from "../../wf_Scenes/wf_Scene.js";
import { WFColors, WFColor, WFColorUtils } from "../../wf_Colors.js";

export class Entity
{
	// #region ----- Entity Switches -----

	protected _useDraw: boolean;
	get useDraw(): boolean { return this._useDraw; }
	set useDraw(value: boolean) { this._useDraw = value; }

	protected _useCollision: boolean;
	get useCollision(): boolean { return this._useCollision; }
	set useCollision(value: boolean) { this._useCollision = value; }

	protected _useClick: boolean;
	get useClick(): boolean { return this._useClick }
	set useClick(value: boolean) { this._useClick = value; }

	protected _useText: boolean;
	get useText(): boolean { return this._useText }
	set useText(value: boolean) { this._useText = value; }

	protected _useImage: boolean;
	get useImage(): boolean { return this._useImage }
	set useImage(value: boolean) 
	{
		this._useImage = value;
		this.updateImageVariables();
	}

	// #endregion ----- Entity Switches -----

	// #region ----- Entity Data -----

	protected _id: string;
	get id(): string { return this._id; }

	protected _name: string;
	get name(): string { return this._name; }

	protected _ready: boolean;
	get ready(): boolean { return this._ready; }

	protected _dirtyData: boolean;
	get dirtyData(): boolean { return this._dirtyData; }
	set dirtyData(value: boolean) { this._dirtyData = value; }

	protected _isLive: boolean;
	get isLive(): boolean { return this._isLive; }
	set isLive(value: boolean) { this._isLive = value; }

	protected _startTime: number;
	get startTime(): number { return this._startTime; }

	// #endregion ----- Entity Data -----

	// #region ----- Physical Data -----

	protected _width: number;
	get width(): number { return this._width; }
	set width(value: number) { this._width = value; this._halfWidth = value * 0.5; this._dirtyData = true; }

	protected _height: number;
	get height(): number { return this._height; }
	set height(value: number) { this._height = value; this._halfHeight = value * 0.5; this._dirtyData = true; }

	protected _halfWidth: number;
	get halfWidth(): number { return this._halfWidth; }

	protected _halfHeight: number;
	get halfHeight(): number { return this._halfHeight; }

	protected _scaleX: number;
	get scaleX(): number { return this._scaleX; }
	set scaleX(value: number) { this._scaleX = value; this._dirtyData = true; }

	protected _scaleY: number;
	get scaleY(): number { return this._scaleY; }
	set scaleY(value: number) { this._scaleY = value; this._dirtyData = true; }

	protected _maxRadius: number;
	get maxRadius(): number { return this._maxRadius; }

	protected _verticies: Point2D[];
	get verticies(): Point2D[] { return this._verticies; }

	protected _normals: Point2D[];
	get normals(): Point2D[] { return this._normals; }

	// #endregion ----- Physical Data -----
	
	// #region ----- Locational Data -----

	protected _positionX: number;
	get positionX(): number
	{
		return this._positionX;
	}
	set positionX(value: number) { this._positionX = value; this._dirtyData = true; }

	protected _positionY: number;
	get positionY(): number
	{
		return this._positionY;
	}
	set positionY(value: number) { this._positionY = value; this._dirtyData = true; }

	protected _rotation: number;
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

	protected _sin: number;
	get sin(): number { return this._sin; }

	protected _cos: number;
	get cos(): number { return this._cos; }

	protected _forwardX: number;
	get forwardX(): number { return this._forwardX; }

	protected _forwardY: number;
	get forwardY(): number { return this._forwardY; }

	protected _rightX: number;
	get rightX(): number { return this._rightX; }

	protected _rightY: number;
	get rightY(): number { return this._rightY; }

	protected _leftX: number;
	get leftX(): number { return this._leftX; }

	protected _leftY: number;
	get leftY(): number { return this._leftY; }

	protected _backX: number;
	get backX(): number { return this._backX; }

	protected _backY: number;
	get backY(): number { return this._backY; }

	// #endregion ----- Locational Data -----

	// #region ----- World Relative Data -----

	protected _worldPositionX: number;
	get worldPositionX(): number
	{
		if (this._dirtyData) this._updateWorldData(); 
		return this._worldPositionX;
	}

	protected _worldPositionY: number;
	get worldPositionY(): number 
	{
		if (this._dirtyData) this._updateWorldData();
		return this._worldPositionY;
	}

	protected _worldRotation: number;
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

	protected _worldSin: number;
	get worldSin(): number { return this._worldSin; }

	protected _worldCos: number;
	get worldCos(): number { return this._worldCos; }
	
	// #endregion ----- World Relative Data -----

	// #region ----- Draw Data -----

	protected _color: WFColor;
	get color(): WFColor { return this._color; }
	set color(value: WFColor) { this._color = value; }
	
	protected _shape: Point2D[];
	get shape(): Point2D[] { return this._shape; }
	set shape(value: Point2D[]) 
	{
		this._shape = value;
		this._dirtyData = true;
	}

	protected _borderWidth: number;
	get borderWidth(): number { return this._borderWidth }
	set borderWidth(value: number) { this._borderWidth = value; }

	protected _borderColor: WFColor;
	get borderColor(): WFColor { return this._borderColor }
	set borderColor(value: WFColor) { this._borderColor = value; }

	protected _paddingX: number;
	get paddingX(): number { return this._paddingX }
	set paddingX(value: number) { this._paddingX = value; }

	protected _paddingY: number;
	get paddingY(): number { return this._paddingY }
	set paddingY(value: number) { this._paddingY = value; }

	protected _borderRadius: number | number[];
	get borderRadius(): number | number[] { return this._borderRadius }
	set borderRadius(value: number | number[]) { this._borderRadius = value; }

	protected _holeShapes: Point2D[][];
	protected _holeVerticies: Point2D[][];

	protected _svgShapeReady: boolean;
	protected _svgShapes: Record<number, Point2D>;

	// #endregion ----- Draw Data -----

	// #region ----- Collision Data -----

	protected _collisionGridCells: any[];
	get collisionGridCells(): any[] { return this._collisionGridCells; }

	protected _collisionTestedAgainst: any[];
	get collisionTestedAgainst(): any[] { return this._collisionTestedAgainst; }

	// #endregion ----- Collision Data -----

	// #region ----- Reference Data -----

	protected _entityReference: Record<string, Entity>;
	get entityReference(): Record<string, Entity> { return this._entityReference; }

	protected _parent: Entity | undefined;
	get parent(): Entity | undefined { return this._parent; }

	protected _useParentSize: boolean;
	get useParentSize(): boolean { return this._useParentSize; }

	protected _WorldFather: WorldFather2D;
	get WorldFather(): WorldFather2D { return this._WorldFather; }

	protected _Scene: Scene | any;
	get Scene(): Scene | any { return this._Scene }

	protected _layer: string;
	get layer(): string { return this._layer }

	// #endregion ----- Reference Data -----

	// #region ----- Click Data -----

	protected _onClick: Function;
	get onClick(): Function { return this._onClick };

	protected _isHover: boolean;
	get isHover(): boolean { return this._isHover }

	// #endregion ----- Click Data -----

	// #region ----- Text Data -----

	protected _text: string[];
	get text(): string[] { return this._text }
	set text(value: string[]) { this._text = value; this._textMultiLineDirty = true; }

	protected _textFont: string;
	get textFont(): string { return this._textFont }
	set textFont(value: string) { this._textFont = value; this._textMultiLineDirty = true; }

	protected _textSize: number;
	get textSize(): number { return this._textSize }
	set textSize(value: number) { this._textSize = value; this._textMultiLineDirty = true; }

	protected _textLinePadding: number;
	get textLinePadding(): number { return this._textLinePadding }
	set textLinePadding(value: number) { this._textLinePadding = value; this._textMultiLineDirty = true; }

	protected _textColor: WFColor;
	get textColor(): WFColor { return this._textColor }
	set textColor(value: WFColor) { this._textColor = value; this._textMultiLineDirty = true; }

	protected _textAlign: CanvasTextAlign;
	get textAlign(): CanvasTextAlign { return this._textAlign }
	set textAlign(value: CanvasTextAlign) { this._textAlign = value; this._textMultiLineDirty = true; }

	protected _textOutlineColor: WFColor;
	get textOutlineColor(): WFColor { return this._textOutlineColor }
	set textOutlineColor(value: WFColor) { this._textOutlineColor = value; this._textMultiLineDirty = true; }

	protected _textOutlineWidth: number;
	get textOutlineWidth(): number { return this._textOutlineWidth }
	set textOutlineWidth(value: number) { this._textOutlineWidth = value; this._textMultiLineDirty = true; }

	protected _textWrap: boolean;
	get textWrap(): boolean { return this._textWrap }
	set textWrap(value: boolean) { this._textWrap = value; this._textMultiLineDirty = true; }

	protected _textFitWidth: boolean;
	get textFitWidth(): boolean { return this._textFitWidth }
	set textFitWidth(value: boolean) { this._textFitWidth = value; this._textMultiLineDirty = true; }

	protected _textPadding: number;
	get textPadding(): number { return this._textPadding }
	set textPadding(value: number) { this._textPadding = value; this._textMultiLineDirty = true; }

	protected _textSquish: boolean;
	get textSquish(): boolean { return this._textSquish }
	set textSquish(value: boolean) { this._textSquish = value; this._textMultiLineDirty = true; }

	protected _textMultiLineDirty: boolean;
	get textMultiLineDirty(): boolean { return this._textMultiLineDirty }
	set textMultiLineDirty(value: boolean) { this._textMultiLineDirty = value; this._textMultiLineDirty = true; }

	protected _textLineJoin: CanvasLineJoin;
	get textLineJoin(): CanvasLineJoin { return this._textLineJoin }
	set textLineJoin(value: CanvasLineJoin) { this._textLineJoin = value; this._textMultiLineDirty = true; }

	protected _textMiterLimit: number;
	get textMiterLimit(): number { return this._textMiterLimit }
	set textMiterLimit(value: number) { this._textMiterLimit = value; this._textMultiLineDirty = true; }

	// #endregion ----- Text Data -----

	// #region ----- Image Data -----

	protected _imageSrc: string;
	get imageSrc(): string { return this._imageSrc }
	set imageSrc(value: string)
	{
		this._imageSrc = value;
		this.updateImageVariables();
	}

	protected _imageWidth: number;
	get imageWidth(): number { return this._imageWidth }
	set imageWidth(value: number) { this._imageWidth = value; }

	protected _imageHeight: number;
	get imageHeight(): number { return this._imageHeight }
	set imageHeight(value: number) { this._imageHeight = value; }

	protected _imageAspectRatio: number;
	get imageAspectRatio(): number { return this._imageAspectRatio }
	set imageAspectRatio(value: number) { this._imageAspectRatio = value; }

	protected _imagePaddingX: number;
	get imagePaddingX(): number { return this._imagePaddingX }
	set imagePaddingX(value: number) { this._imagePaddingX = value; }

	protected _imagePaddingY: number;
	get imagePaddingY(): number { return this._imagePaddingY }
	set imagePaddingY(value: number) { this._imagePaddingY = value; }

	protected _image: Record<string, any>;
	get image(): Record<string, any> { return this._image }

	protected _imageDirty: boolean;
	get imageDirty(): boolean { return this._imageDirty }

	protected _imageFillShape: boolean;
	get imageFillShape(): boolean { return this._imageFillShape }
	set imageFillShape(value: boolean) { this._imageFillShape = value; }

	// #endregion ----- Image Data -----

	// #region ----- Debug Data -----
	
	protected _debugExtras: Record<string, any>;
	
	protected _normalsDebugPoints: Point2D[];

	// #endregion ----- Debug Data -----

	constructor(inherited: Record<string, any> = {})
	{
		// ----- Entity Switches -----

		this._useDraw = inherited["useDraw"] ?? true;
		this._useCollision = inherited["useCollision"] ?? false;
		this._useClick = inherited["useClick"] ?? false;
		this._useText = inherited["useText"] ?? false;
		this._useImage = inherited["useImage"] ?? false;

		// ----- Entity Data -----

		this._id = crypto.randomUUID();
		this._name = inherited["name"] ?? `${this.constructor.name}${Date.now()}`;
		this._ready = false;
		this._dirtyData = true;
		this._isLive = inherited["isLive"] ?? true;
		this._startTime = Date.now();

		// ----- Physical Data -----

		this._width = inherited["width"] ?? 100;
		this._height = inherited["height"] ?? 100;
		this._halfWidth = this._width * 0.5;
		this._halfHeight = this._height * 0.5;
		this._scaleX = inherited["scaleX"] ?? 1;
		this._scaleY = inherited["scaleY"] ?? 1;
		this._maxRadius = 0;
		this._verticies = [];
		this._normals = [];

		// ----- Locational Data -----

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

		// ----- World Relative Data -----

		this._worldPositionX = inherited["positionX"] ?? 0;
		this._worldPositionY = inherited["positionY"] ?? 0;
		this._worldRotation = inherited["rotation"] ?? 0;
		this._worldSin = sin;
		this._worldCos = cos;

		// ----- Draw Data -----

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
		if (inherited["SVGShapePath"] != null)
		{
			Utils.getShapeFromSVG(inherited["SVGShapePath"]).then((result) => 
			{
				this._svgShapes = ErrorManager.setIfExists(result, `wf_Entity.constructor(): result did not exist, setting this._svgShapes`);
				this._shape = ErrorManager.setIfExists(result[0], `wf_Entity.constructor(): result[0] did not exist, setting this._shape`);

				let newHoles: Point2D[][] = [];

				if (Object.keys(this._svgShapes).length > 1)
				{
					for (let i = 1; i < Object.keys(this._svgShapes).length; i++)
					{
						newHoles.push(ErrorManager.setIfExists(this._svgShapes[i], `wf_Entity.constructor(): this._svgShapes[i] did not exist, setting this._WorldFather`));
					}
				}

				this._holeShapes = newHoles;

				this._svgShapeReady = true;
				this._dirtyData = true;
			});
		}
		else
		{
			this._svgShapeReady = true;
		}

		// ----- Collision Data -----

		this._collisionGridCells = [];
		this._collisionTestedAgainst = [];

		// ----- Reference Data -----

		this._entityReference = {};
		this._parent = undefined;
		this._useParentSize = false;
		this._WorldFather = ErrorManager.setIfExists(inherited["engine"], `wf_Entity.constructor(): inherited["engine"] did not exist, setting this._WorldFather`);
		this._Scene = inherited["scene"];
		this._layer = inherited["layer"];

		// ----- Click Data -----

		this._onClick = inherited["onClick"] ?? function () { };
		this._isHover = false;

		// ----- Text Data -----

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

		// ----- Image Data -----

		this._imageSrc = inherited["imageSrc"] ?? "";
		this._imageWidth = inherited["imageWidth"] ?? this.width;
		this._imageHeight = inherited["imageHeight"] ?? this.height;
		this._imageAspectRatio = inherited["aspectRatio"] ?? -1;
		this._imagePaddingX = inherited["imagePaddingX"] ?? 0;
		this._imagePaddingY = inherited["imagePaddingY"] ?? 0;
		this._imageDirty = inherited["imageDirty"] ?? false;
		this._image = inherited["image"] ?? { isReady: false, image: null };
		this._imageFillShape = inherited["imageFillShape"] ?? false;

		// ----- Debug Data -----

		this._debugExtras = {};
		this._normalsDebugPoints = [];

		// -- EndVars --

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
		this.onDraw(ctx);
		ctx.restore();

		this._updateWorldShape();
	}

	draw(ctx: CanvasRenderingContext2D): void
	{
		if(!this._svgShapeReady) return;
		ctx.fillStyle = this._color.toString();
		ctx.beginPath();
		this._tracePath(ctx, this._verticies);
		ctx.closePath();

		if (this._holeVerticies.length > 0) this._drawHoles(ctx);

		ctx.fill("evenodd");
	}

	_tracePath(ctx: CanvasRenderingContext2D, vertexArray: Point2D[])
	{
		for (let i = 0; i < vertexArray.length; i++)
		{
			const vert = ErrorManager.setIfExists(vertexArray[i], `wf_Entity._tracePath(): vertexArray[i] did not exist, setting vert`);
			if (i == 0) ctx.moveTo(vert.x, vert.y);
			else ctx.lineTo(vert.x, vert.y);
		}
	}

	_drawHoles(ctx: CanvasRenderingContext2D)
	{
		this._holeVerticies.forEach(hole => {
			this._tracePath(ctx, hole);
			ctx.closePath();
		});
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
			ctx.save();

			for (let i = 0; i < this.normals.length; i++)
			{
				const normal = ErrorManager.setIfExists(this.normals[i], `wf_Entity_Debugging._drawDebuging(): this.normals[i] did not exist, setting normal`);
				const normalStart = ErrorManager.setIfExists(this._normalsDebugPoints[i], `wf_Entity_Debugging._drawDebuging(): this.normals[i] did not exist, setting normal`);
				ctx.beginPath();
				ctx.moveTo(normalStart.x, normalStart.y)
				ctx.lineTo(normal.x * 50 + normalStart.x, normal.y * 50 + normalStart.y);
				const color = (this._debugExtras["debugTertiaryColor"] != null) ? this._debugExtras["debugTertiaryColor"] : this._debugExtras["debugTertiaryColor"] = WFColorUtils.hueRotate(this._color, 65);
				ctx.strokeStyle = color;
				ctx.lineWidth = 4;
				ctx.stroke();
			}

			ctx.restore();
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
		if(this._holeShapes.length > 0) this._updateHoleVerticies();
		if (this._useCollision) this._calcCollisionGridCells();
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

	_updateHoleVerticies()
	{
		let newHolesVerts: Point2D[][] = [];
		this._holeShapes.forEach((hole: Point2D[]) => {

			newHolesVerts.push(this.shapeArrayToWorldVetexArray(hole))
		});
		this._holeVerticies = newHolesVerts;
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
		return outPoint;
	}

	_updateWorldShape(): void
	{
		const normals = [];
		this._maxRadius = 0;

		this._verticies = this.shapeArrayToWorldVetexArray(this._shape);

		for (let i = 0; i < this._verticies.length; i++)
		{			
			let vertexOne = ErrorManager.setIfExists(this._verticies[i], `wf_Entity_WorldData._updateWorldShape(): this._verticies[i] did not exist, setting vertexOne`);
			let vertexTwo = ErrorManager.setIfExists(this._verticies[(i + 1) % this._verticies.length], `wf_Entity_WorldData._updateWorldShape(): this._verticies[secondVertFix] did not exist, setting vertexTwo`);
			
			if (debug_EntityNormals) this._normalsDebugPoints[i] = { x: (vertexOne.x + vertexTwo.x) / 2, y: (vertexOne.y + vertexTwo.y) / 2 };

			const dx = (vertexTwo.x - vertexOne.x);
			const dy = (vertexTwo.y - vertexOne.y);
			const nx = dy;
			const ny = -dx;
			const length = Math.sqrt(nx * nx + ny * ny);
			normals[i] = { x: (length > 0) ? nx / length : 0, y: (length > 0) ? ny / length : 0 };
		}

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
		ctx.font = `${this._textSize}px ${this._textFont}`;
		ctx.lineWidth = this._textOutlineWidth;
		ctx.strokeStyle = this._textOutlineColor.toString();
		ctx.fillStyle = this._textColor.toString();
		ctx.lineJoin = this._textLineJoin;
		ctx.miterLimit = this._textMiterLimit;

		let posX = 0;

		switch (this._textAlign)
		{
			case "left":
				posX = (-this._width * 0.5) + this._textPadding * 0.5 + this._borderWidth * 0.5;
				break;
			case "right":
				posX = (this._width * 0.5) - this._textPadding * 0.5 - this._borderWidth * 0.5;
				break;
		}

		if (this._textWrap && this._textMultiLineDirty)
		{
			this.testMultiLine(ctx);
		}

		ctx.save();
		this._resetCamera(ctx);
		ctx.translate(this._worldPositionX, this._worldPositionY);
		ctx.rotate(Utils.getRadians(this._worldRotation));

		if (this._textSquish)
		{
			const boxHeight = this.height - this.borderWidth - this.textPadding;
			let renderHeight = this._text.length * (this._textSize + this._textLinePadding) - this._textLinePadding;

			if (renderHeight > boxHeight)
			{
				ctx.scale(1, boxHeight / renderHeight);
			}
		}

		for (let i = 0; i < this._text.length; i++)
		{
			const posY = ((-this._text.length * 0.5 + i) * (this._textSize + this._textLinePadding)) + this._textSize * 0.5 + this._textLinePadding;
			const text = ErrorManager.setIfExists(this._text[i], `wf_Entity.drawText(): this._text[i] did not exist, setting text`);
			const maxStringWidth = (this._textFitWidth) ? this._width - this._textPadding - this.borderWidth : undefined;
			ctx.beginPath();
			if (this._textOutlineWidth > 0) ctx.strokeText(text, posX, posY, maxStringWidth);
			ctx.fillText(text, posX, posY, maxStringWidth);

		}
		ctx.restore();
	} 

	testMultiLine(ctx: CanvasRenderingContext2D)
	{
		if(!this._textFitWidth)
		{
			this._text = ErrorManager.setIfExists(this._text[0]?.split("\n"), `wf_Entity.testMultiLine(): this._text[0].split(" ") did not exist, setting text`);
		}
		else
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
		}
		this._textMultiLineDirty = false;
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

		const drawWidth = (this._imageFillShape) ? this._width - this.imagePaddingX - this._borderWidth : this._imageWidth;
		const drawHeight = (this._imageFillShape) ? this._height - this._imagePaddingY - this._borderWidth : this._imageHeight;

		if (this._image["isReady"]) ctx.drawImage(this._image["image"], -drawWidth * 0.5, -drawHeight * 0.5, drawWidth, drawHeight);
		ctx.restore();
	}

	calcRatio()
	{
		const paddedWidth = this._width - this._imagePaddingX - this._borderWidth;
		const paddedHeight = this._height - this._imagePaddingY - this._borderWidth;
		const isWidthSmaller = paddedWidth < paddedHeight;

		const aspectRatio = (this._imageAspectRatio > 1) ? 1 / this._imageAspectRatio : this._imageAspectRatio;
		this._imageHeight = (isWidthSmaller) ? paddedWidth * aspectRatio : paddedHeight;
		this._imageWidth = (isWidthSmaller) ? paddedWidth : paddedHeight * aspectRatio;
		this._imageDirty = false;
	}

	// #endregion ==============| UI Image |=========================
}