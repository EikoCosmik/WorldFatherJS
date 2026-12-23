import { WorldFatherGL } from "../../WorldFatherGL";
export declare class Entity {
    worldfather: WorldFatherGL;
    renderable: {
        vao: WebGLVertexArrayObject;
        count: number;
    };
    constructor(inherited?: Record<string, any>);
    createShape(rows: number[]): {
        vao: WebGLVertexArrayObject;
        count: number;
    };
    attribute(name: string, size: number, offset: number): void;
}
//# sourceMappingURL=wf_Entity.d.ts.map