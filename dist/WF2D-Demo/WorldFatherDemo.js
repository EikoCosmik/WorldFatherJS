import { WorldFather2D } from "../WorldFatherX/WorldFather2D.js";
import { demoScreen } from "./demoScreen.js";
import { ClockScene } from "./Tests/ClockScene.js";
const WorldFather = new WorldFather2D("wfTest", { targetDrawFPS: 30, screenWidth: 1920, screenHeight: 1080, screenRatio: 16 / 9 });
WorldFather.addScene(demoScreen, "demoScreen");
WorldFather.addScene(ClockScene, "curTest");
WorldFather.swapScene("curTest");
WorldFather.start();
//# sourceMappingURL=WorldFatherDemo.js.map