import { WorldFather2D } from "../WorldFatherX/WorldFather2D.js";
import { AsteroidsMenuScene } from "./Demos/Asteroids.js";
import { demoScreen } from "./demoScreen.js";
const WorldFather = new WorldFather2D("wfTest");
WorldFather.addScene(demoScreen, "demoScreen");
WorldFather.addScene(AsteroidsMenuScene, "curTest");
WorldFather.swapScene("curTest");
WorldFather.start();
//# sourceMappingURL=WorldFatherDemo.js.map