import { Application } from "../../node_modules/pixi.js/dist/pixi.mjs";
import { ShapeManager } from './ShapeManager.js';
import { UIController } from './UIController.js';

export class ShapeGame {
  constructor(appWidth = 400, appHeight = 600) {
    this.appWidth = appWidth;
    this.appHeight = appHeight;
    this.app = null;
    this.shapeManager = null;
    this.uiController = null;
    this.autoSpawnInterval = null;
  }

  async init() {
    this.app = new Application();
    await this.app.init({ 
      width: this.appWidth, 
      height: this.appHeight, 
      backgroundColor: 0x333333 
    });
    document.body.appendChild(this.app.canvas);

    this.shapeManager = new ShapeManager(this.app, this.appWidth, this.appHeight);
    this.uiController = new UIController(this.shapeManager);

    this.setupTicker();
    this.setupCanvasClick();
    this.startAutoSpawn();
  }

  setupTicker() {
    this.app.ticker.add(() => {
      this.shapeManager.updateShapes(this.uiController.getGravity());
      this.uiController.updateInfo();
    });
  }

  setupCanvasClick() {
    this.app.canvas.addEventListener("pointerdown", (e) => {
      const rect = this.app.canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      this.shapeManager.addShape(x, y, false);
    });
  }

  startAutoSpawn() {
    this.autoSpawnInterval = setInterval(() => {
      const frequency = this.uiController.getFrequency();
      for (let i = 0; i < frequency; i++) {
        this.shapeManager.addShape(0, 0, true);
      }
    }, 1000);
  }

  destroy() {
    if (this.autoSpawnInterval) {
      clearInterval(this.autoSpawnInterval);
    }
    this.app.destroy(true);
  }
}
