export class Entity {
    worldfather;
    renderable;
    constructor(inherited = {}) {
        this.worldfather = inherited["_engine"];
        this.renderable = this.createShape([
            0.2, -0.3, 1, 1, 0,
            0.8, -0.3, 1, 1, 0,
            0.8, 0.5, 1, 1, 0,
            0.2, -0.3, 1, 1, 0,
            0.8, 0.5, 1, 1, 0,
            0.2, 0.5, 1, 1, 0,
        ]);
    }
    createShape(rows) {
        const gl = this.worldfather.context;
        const vao = gl.createVertexArray();
        gl.bindVertexArray(vao);
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(rows), gl.STATIC_DRAW);
        this.attribute('position', 2, 0);
        this.attribute('color', 3, 2);
        return { vao, count: rows.length / 5 };
    }
    attribute(name, size, offset) {
        const gl = this.worldfather.context;
        const stride = 5 * Float32Array.BYTES_PER_ELEMENT;
        const location = gl.getAttribLocation(this.worldfather.program, name);
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(location, size, gl.FLOAT, false, stride, offset * Float32Array.BYTES_PER_ELEMENT);
    }
}
//# sourceMappingURL=wf_Entity.js.map