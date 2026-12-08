import { Scene } from "../../WorldFatherX/wf_Scenes/wf_Scene.js";
import { WFColor } from "../../WorldFatherX/wf_Colors.js";
import { Entity } from "../../WorldFatherX/wf_Entities/wf_Entity/wf_Entity.js";
import { Utils } from "../../WorldFatherX/wf_Utils.js";
export class solarSystem extends Scene {
    onSetup() {
        this.addEntity(Entity, { width: 50, height: 50, color: new WFColor({ r: 255, g: Utils.getRandomIntegerInclusive(75, 175), b: 0 }) });
        const planetCount = 10;
        for (let i = 0; i < planetCount; i++) {
            const size = Utils.getRandomFloat(10, 20);
            this.addEntity(planet, { width: size, height: size, radius: 50 + i * 30, color: new WFColor({ r: Utils.getRandomIntegerInclusive(0, 255), g: Utils.getRandomIntegerInclusive(0, 255), b: Utils.getRandomIntegerInclusive(0, 255) }) });
        }
    }
}
class planet extends Entity {
    radius;
    speed;
    constructor(inherited = {}) {
        super(inherited);
        this.radius = inherited.radius ?? 50;
        this.speed = 100;
        this.positionY = -this.radius;
    }
    update(dt) {
        this.rotation = ((this.rotation + this.speed / this.radius)) % 360;
        this.positionX = this.forwardX * this.radius;
        this.positionY = this.forwardY * this.radius;
    }
    draw(ctx) {
        ctx.fillStyle = this.color.toString();
        ctx.beginPath();
        ctx.arc(0, 0, this.halfWidth, 0, 2 * Math.PI);
        ctx.fill();
    }
}
//# sourceMappingURL=ExampleScenes.js.map