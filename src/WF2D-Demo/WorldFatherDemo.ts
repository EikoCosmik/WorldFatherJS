import { WorldFather2D } from "../WorldFatherX/WorldFather2D.js";
import { demoScreen } from "./demoScreen.js";
import { statusBars } from "./Tests/statusBars.js";
//import { UITest } from "./Tests/uiTest.js";

const WorldFather = new WorldFather2D("wfTest");
WorldFather.addScene("demoScreen", demoScreen);
WorldFather.addScene("curTest", statusBars);
WorldFather.swapScene("demoScreen");
WorldFather.start();