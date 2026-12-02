import { WorldFather2D } from "../WorldFatherX/WorldFather2D.js";
import { testScene } from "./testScene.js";
import { gridScene } from "./gridScene.js";
import { maxRadius } from "./maxRadius.js";
import { collisionSpeedTest } from "./collisionSpeedTest.js";
const WorldFather = new WorldFather2D("wfTest", { targetFPS: 50 });
WorldFather.addScene("testScene", testScene);
WorldFather.addScene("gridScene", gridScene);
WorldFather.addScene("collisionSpeedTest", collisionSpeedTest);
WorldFather.addScene("maxRadius", maxRadius);
WorldFather.swapScene("testScene");
WorldFather.start();
//# sourceMappingURL=WorldFatherDemo.js.map