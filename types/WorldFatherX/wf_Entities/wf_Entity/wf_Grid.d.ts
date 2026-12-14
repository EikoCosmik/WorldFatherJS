import { Entity } from "./wf_Entity.js";
import { WFColor } from "../../wf_Colors.js";
export declare class Grid extends Entity {
    private _gridCellColor;
    get gridCellColor(): WFColor;
    private _gridDrawGrid;
    get gridDraw(): boolean;
    private _gridDrawCells;
    get gridDrawCells(): boolean;
    private _gridCells;
    get gridCells(): any[];
    private _gridRows;
    get gridRows(): string[];
    private _gridColumns;
    get gridColumns(): string[];
    private _gridPadding;
    get gridPadding(): number;
    private _gridGap;
    get gridGap(): number;
    constructor(inherited?: Record<string, any>);
    draw(ctx: CanvasRenderingContext2D): void;
    calcGridCells(): void;
    onUpdateWorldData(): void;
    getCellReference(row: number, collumn: number): any;
}
//# sourceMappingURL=wf_Grid.d.ts.map