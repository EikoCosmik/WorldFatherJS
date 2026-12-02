import { Entity } from "./wf_Entity.js";
import { WFColor } from "../../wf_Colors.js";
export declare class Grid extends Entity {
    private _cellColor;
    get cellColor(): WFColor;
    private _drawGrid;
    get drawGrid(): boolean;
    private _drawCells;
    get drawCells(): boolean;
    private _gridCells;
    get gridCells(): any[];
    private _gridRows;
    get gridRows(): string[];
    private _gridColumns;
    get gridColumns(): string[];
    private _padding;
    get padding(): number;
    private _gridGap;
    get gridGap(): number;
    constructor(inherited?: Record<string, any>);
    draw(ctx: CanvasRenderingContext2D): void;
    calcGridCells(): void;
    onUpdateWorldData(): void;
    getCellReference(row: number, collumn: number): any;
}
//# sourceMappingURL=wf_Grid.d.ts.map