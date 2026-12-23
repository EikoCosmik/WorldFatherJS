export declare class WorldFather2D {
    constructor(containerID: string, inherited?: Record<string, any>);
    start(): Promise<void>;
    stop(): void;
    addScene(scene: typeof Scene, name: string, sceneOverrides?: Record<string, any>): void;
    swapScene(name: string): void;
    createAndOrSwap(scene: typeof Scene, name: string, sceneOverrides?: Record<string, any>): void;
    createAndSwap(scene: typeof Scene, name: string, sceneOverrides?: Record<string, any>): void;
    swapToLastScene(): void;
    addCamera(name: string, overrides?: Record<string, any>): void;
    swapCamera(name: string): void;
    _timeStep(t: number): void;
    _update(dt: number): void;
    _resize(): void;
    _render(): void;
    _setupGlobalCamera(): void;
    updateCollisionGrid(object: Entity, collisionGrid: Record<string, [string, Entity[]]>): void;
    testCollisionGrid(collisionGrid: Record<string, [string, Entity[]]>): void;
    getCollisionNeighbours(cellPosition: string, collisionGrid: Record<string, [string, Entity[]]>): any[][];
    addToCellsForDebug(neighbourX: number, neighbourY: number, color: string): void;
    testNeighbourCells(neighbours: Entity[]): void;
    isColliding(objectPair: Entity[]): boolean;
    isKeyDown(key: string): boolean;
    onKeyDown: (e: KeyboardEvent) => void;
    onKeyUp: (e: KeyboardEvent) => void;
    isMouseDown(): boolean;
    mouseMove: (e: MouseEvent) => void;
    mouseDown: (e: MouseEvent) => void;
    mouseUp: (e: MouseEvent) => void;
    getWorldCoords(coords: MouseEvent): {
        x: any;
        y: any;
    };
}
//# sourceMappingURL=WorldFather2D.d.ts.map