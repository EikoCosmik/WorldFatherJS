import { WorldFather2D } from "../WorldFatherX/WorldFather2D.js";
import { demoScreen } from "./demoScreen.js";
import { trigCircle } from "./Tests/trigCircle.js";
const WorldFather = new WorldFather2D("wfTest", { targetDrawFPS: 30 });
WorldFather.addScene(demoScreen, "demoScreen");
WorldFather.addScene(trigCircle, "curTest");
WorldFather.swapScene("curTest");
WorldFather.start();
//# sourceMappingURL=WorldFatherDemo.js.map