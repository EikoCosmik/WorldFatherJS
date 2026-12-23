import { Utils } from "../wf_Utils.js";
export class Entity {
    worldfather;
    renderable;
    orientation = [0, 0, 0, 1];
    corners;
    _width;
    get width() { return this._width; }
    set width(value) { this._width = value; this._halfWidth = value * 0.5; }
    _height;
    get height() { return this._height; }
    set height(value) { this._height = value; this._halfHeight = value * 0.5; }
    _halfWidth;
    get halfWidth() { return this._halfWidth; }
    _halfHeight;
    get halfHeight() { return this._halfHeight; }
    _scaleX;
    get scaleX() { return this._scaleX; }
    set scaleX(value) { this._scaleX = value; }
    _scaleY;
    get scaleY() { return this._scaleY; }
    set scaleY(value) { this._scaleY = value; }
    _scaleZ;
    get scaleZ() { return this._scaleZ; }
    set scaleZ(value) { this._scaleZ = value; }
    _maxRadius;
    get maxRadius() { return this._maxRadius; }
    _positionX;
    get positionX() {
        return this._positionX;
    }
    set positionX(value) { this._positionX = value; }
    _positionY;
    get positionY() {
        return this._positionY;
    }
    set positionY(value) { this._positionY = value; }
    _positionZ;
    get positionZ() {
        return this._positionZ;
    }
    set positionZ(value) { this._positionZ = value; }
    _rotationX;
    get rotationX() { return this._rotationX; }
    set rotationX(value) {
        this._rotationX = Utils.forceMod(value, 360);
    }
    _rotationY;
    get rotationY() { return this._rotationY; }
    set rotationY(value) { this._rotationY = Utils.forceMod(value, 360); }
    _rotationZ;
    get rotationZ() { return this._rotationZ; }
    set rotationZ(value) { this._rotationZ = Utils.forceMod(value, 360); }
    constructor(inherited = {}) {
        this.worldfather = inherited["_engine"];
        this.corners = [
            0.5, 0.5, 0.5, 1, 0, 0,
            0.5, -0.5, 0.5, 0, 1, 0,
            -0.5, -0.5, 0.5, 0, 0, 1,
            -0.5, 0.5, 0.5, 0, 0, 0,
            0.5, 0.5, -0.5, 1, 1, 0,
            0.5, -0.5, -0.5, 1, 0, 1,
            -0.5, -0.5, -0.5, 0, 1, 1,
            -0.5, 0.5, -0.5, 1, 1, 1,
        ];
        this.renderable = this.createShape(this.corners, [
            0, 1, 2, 0, 2, 3,
            4, 5, 6, 4, 6, 7,
            4, 5, 6, 4, 6, 7,
            0, 4, 1, 4, 5, 1,
            3, 2, 7, 7, 6, 2,
            7, 3, 0, 0, 4, 7,
            1, 2, 5, 5, 6, 2
        ]);
        this._width = inherited["width"] ?? 100;
        this._height = inherited["height"] ?? 100;
        this._halfWidth = this._width * 0.5;
        this._halfHeight = this._height * 0.5;
        this._scaleX = inherited["scaleX"] ?? 1;
        this._scaleY = inherited["scaleY"] ?? 1;
        this._scaleZ = inherited["scaleZ"] ?? 1;
        this._maxRadius = 0;
        this._positionX = inherited["positionX"] ?? 0;
        this._positionY = inherited["positionY"] ?? 0;
        this._positionZ = inherited["positionZ"] ?? 0;
        this._rotationX = inherited["rotationX"] ?? 0;
        this._rotationY = inherited["rotationY"] ?? 0;
        this._rotationZ = inherited["rotationZ"] ?? 0;
    }
    fromAxis(ax, ay, az, angle) {
        const s = Math.sin(angle / 2);
        return [ax * s, ay * s, az * s, Math.cos(angle / 2)];
    }
    multiply([ax, ay, az, aw], [bx, by, bz, bw]) {
        return [
            aw * bx + ax * bw + ay * bz - az * by,
            aw * by - ax * bz + ay * bw + az * bx,
            aw * bz + ax * by - ay * bx + az * bw,
            aw * bw - ax * bx - ay * by - az * bz,
        ];
    }
    toMatrix([x, y, z, w]) {
        return new Float32Array([
            1 - 2 * (y * y + z * z), 2 * (x * y + z * w), 2 * (x * z - y * w), 0,
            2 * (x * y - z * w), 1 - 2 * (x * x + z * z), 2 * (y * z + x * w), 0,
            2 * (x * z + y * w), 2 * (y * z - x * w), 1 - 2 * (x * x + y * y), 0,
            0, 0, 0, 1,
        ]);
    }
    getWorldVertices(corners, m, pos) {
        return corners.map(([x, y, z]) => [
            m[0] * x + m[4] * y + m[8] * z + pos[0],
            m[1] * x + m[5] * y + m[9] * z + pos[1],
            m[2] * x + m[6] * y + m[10] * z + pos[2],
        ]);
    }
    _update(dt) {
        this.rotationZ += 45 * dt;
        this.positionY += Math.sin(Utils.getRadians(this.rotationZ)) * dt;
        this.positionX += Math.cos(Utils.getRadians(this.rotationZ)) * dt;
    }
    _draw(gl) {
        const q = this.multiply(this.fromAxis(0, 1, 0, Utils.getRadians(this.rotationY)), this.multiply(this.fromAxis(1, 0, 0, Utils.getRadians(this.rotationX)), this.fromAxis(0, 0, 1, Utils.getRadians(this.rotationZ))));
        gl.uniformMatrix4fv(gl.getUniformLocation(this.worldfather.program, 'rotation'), false, this.toMatrix(q));
        gl.uniform3f(gl.getUniformLocation(this.worldfather.program, 'offset'), this._positionX, this._positionY, 0);
        gl.uniform3f(gl.getUniformLocation(this.worldfather.program, 'scale'), this._scaleX, this._scaleY, this._scaleZ);
        gl.uniform1f(gl.getUniformLocation(this.worldfather.program, 'aspect'), this.worldfather.screenWidth / this.worldfather.screenHeight);
        const corners = [[0.5, 0.5, 0.5, 1, 0, 0,],
            [0.5, -0.5, 0.5, 0, 1, 0,],
            [-0.5, -0.5, 0.5, 0, 0, 1,],
            [-0.5, 0.5, 0.5, 0, 0, 0,],
            [0.5, 0.5, -0.5, 1, 1, 0,],
            [0.5, -0.5, -0.5, 1, 0, 1,],
            [-0.5, -0.5, -0.5, 0, 1, 1,],
            [-0.5, 0.5, -0.5, 1, 1, 1,]];
        console.log(this.getWorldVertices(corners, this.toMatrix(q), [this.positionX, this.positionY, this.positionZ]));
        gl.bindVertexArray(this.renderable.vao);
        gl.drawElements(gl.TRIANGLES, this.renderable.count, gl.UNSIGNED_SHORT, 0);
    }
    createShape(rows, indices) {
        const gl = this.worldfather.context;
        const vao = gl.createVertexArray();
        gl.bindVertexArray(vao);
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(rows), gl.STATIC_DRAW);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);
        this.attribute('position', 3, 0);
        this.attribute('color', 3, 3);
        return { vao, count: indices.length };
    }
    attribute(name, size, offset) {
        const gl = this.worldfather.context;
        const stride = 6 * Float32Array.BYTES_PER_ELEMENT;
        const location = gl.getAttribLocation(this.worldfather.program, name);
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(location, size, gl.FLOAT, false, stride, offset * Float32Array.BYTES_PER_ELEMENT);
    }
}
//# sourceMappingURL=wf_Entity.js.map