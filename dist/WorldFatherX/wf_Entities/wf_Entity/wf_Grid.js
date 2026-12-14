import { ErrorManager } from "../../wf_ErrorManager.js";
import { Entity } from "./wf_Entity.js";
import { WFColors } from "../../wf_Colors.js";
export class Grid extends Entity {
    _gridCellColor;
    get gridCellColor() { return this._gridCellColor; }
    _gridDrawGrid;
    get gridDraw() { return this._gridDrawGrid; }
    _gridDrawCells;
    get gridDrawCells() { return this._gridDrawCells; }
    _gridCells;
    get gridCells() { return this._gridCells; }
    _gridRows;
    get gridRows() { return this._gridRows; }
    _gridColumns;
    get gridColumns() { return this._gridColumns; }
    _gridPadding;
    get gridPadding() { return this._gridPadding; }
    _gridGap;
    get gridGap() { return this._gridGap; }
    constructor(inherited = {}) {
        super(inherited);
        this._gridCellColor = inherited["cellColor"] ?? WFColors.magenta;
        this._gridDrawGrid = inherited["drawGrid"] ?? false;
        this._gridDrawCells = inherited["drawCells"] ?? false;
        this._gridCells = inherited["gridCells"] ?? [];
        this._gridRows = inherited["gridRows"] ?? ["1fr", "1fr"];
        this._gridColumns = inherited["gridColumns"] ?? ["1fr", "1fr"];
        this._gridPadding = inherited["padding"] ?? 0;
        this._gridGap = inherited["gridGap"] ?? 0;
        this._updateWorldData();
    }
    draw(ctx) {
        if (this._gridDrawGrid) {
            ctx.strokeStyle = this.color.toString();
            ctx.beginPath();
            this._tracePath(ctx, this.verticies);
            ctx.closePath();
            ctx.stroke();
        }
        if (this._gridDrawCells) {
            ctx.save();
            this._resetCamera(ctx);
            for (let i = 0; i < this.gridCells.length; i++) {
                const currentRow = this.gridCells[i];
                for (let j = 0; j < currentRow.length; j++) {
                    const currentCell = currentRow[j];
                    currentCell._draw(ctx);
                }
            }
            ctx.restore();
        }
    }
    calcGridCells() {
        let rowFractionalCount = 0;
        let rowReserved = 0;
        let columnFractionalCount = 0;
        let columnReserved = 0;
        const reservedPadding = this._gridPadding * 2;
        const reservedHeightGap = this.gridGap * (this.gridRows.length - 1);
        const reservedWidthGap = this.gridGap * (this.gridColumns.length - 1);
        const actualHeight = (this.height - reservedHeightGap - reservedPadding);
        const actualWidth = (this.width - reservedWidthGap - reservedPadding);
        for (let i = 0; i < this.gridRows.length; i++) {
            let currentItem = this.gridRows[i];
            if (typeof currentItem !== "string") {
                this.gridRows[i] = `${currentItem}`;
                currentItem = `${currentItem}`;
            }
            if (currentItem.endsWith("fr"))
                rowFractionalCount += parseInt(currentItem);
            else if (currentItem.endsWith("%"))
                rowReserved += actualHeight * (parseInt(currentItem) * 0.01);
            else
                rowReserved += parseInt(currentItem);
        }
        for (let i = 0; i < this.gridColumns.length; i++) {
            let currentItem = this.gridColumns[i];
            if (typeof currentItem !== "string") {
                this.gridColumns[i] = `${currentItem}`;
                currentItem = `${currentItem}`;
            }
            if (currentItem.endsWith("fr"))
                columnFractionalCount += parseInt(currentItem);
            else if (currentItem.endsWith("%"))
                columnReserved += actualWidth * (parseInt(currentItem) * 0.01);
            else
                columnReserved += parseInt(currentItem);
        }
        const rowFraction = (actualHeight - rowReserved) / rowFractionalCount;
        const columnFraction = (actualWidth - columnReserved) / columnFractionalCount;
        const newGrid = [];
        let rowsRunningYTotal = -this.height * 0.5 + this.gridPadding;
        for (let i = 0; i < this.gridRows.length; i++) {
            let currentRow = [];
            let rowData = ErrorManager.setIfExists(this.gridRows[i], `wf_Grid.calcGridCells(): this.gridRows[i] did not exist, setting rowData`);
            let rowHeight = parseInt(rowData);
            if (rowData.endsWith("fr"))
                rowHeight *= rowFraction;
            else if (rowData.endsWith("%"))
                rowHeight *= (0.01 * actualHeight);
            let cellPositionY = rowsRunningYTotal + (rowHeight * 0.5);
            rowsRunningYTotal += rowHeight + this.gridGap;
            let columnsRunningXTotal = -this.width * 0.5 + this.gridPadding;
            for (let j = 0; j < this.gridColumns.length; j++) {
                let columnData = ErrorManager.setIfExists(this.gridColumns[j], `wf_Grid.calcGridCells(): this.gridColumns[j] did not exist, setting columnData`);
                let columnWidth = parseInt(columnData);
                if (columnData.endsWith("fr"))
                    columnWidth *= columnFraction;
                else if (columnData.endsWith("%"))
                    columnWidth *= (0.01 * actualWidth);
                let cellPositionX = columnsRunningXTotal + (columnWidth * 0.5);
                columnsRunningXTotal += columnWidth + this.gridGap;
                if (this.gridCells[i] && this.gridCells[i][j]) {
                    const oldCell = this.gridCells[i][j];
                    oldCell.width = columnWidth;
                    oldCell.height = rowHeight;
                    oldCell.positionX = cellPositionX;
                    oldCell.positionY = cellPositionY;
                    oldCell.setParent(this);
                    currentRow.push(oldCell);
                }
                else {
                    const newCell = new GridCell({ name: `GridCell${i}${j}`, engine: this.WorldFather, width: columnWidth, height: rowHeight, positionX: cellPositionX, positionY: cellPositionY, color: this.gridCellColor });
                    newCell.setParent(this);
                    newCell._initialise();
                    currentRow.push(newCell);
                    this.addReference(newCell);
                }
            }
            newGrid.push(currentRow);
        }
        this._gridCells = newGrid;
    }
    onUpdateWorldData() {
        this.calcGridCells();
        for (let i = 0; i < this.gridCells.length; i++) {
            const currentRow = this.gridCells[i];
            for (let j = 0; j < currentRow.length; j++) {
                const currentCell = currentRow[j];
                currentCell._updateWorldData();
            }
        }
    }
    getCellReference(row, collumn) {
        if (this.dirtyData)
            this._updateWorldData();
        return this.gridCells[row][collumn];
    }
}
class GridCell extends Entity {
    draw(ctx) {
        ctx.strokeStyle = this.color.invertString();
        ctx.beginPath();
        this._tracePath(ctx, this.verticies);
        ctx.closePath();
        ctx.stroke();
    }
}
//# sourceMappingURL=wf_Grid.js.map