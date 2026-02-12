import { Graphics } from "../../node_modules/pixi.js/dist/pixi.mjs";

export class Shape {
  constructor(x, y, appWidth, randomStart = false) {
    this.graphics = new Graphics();
    this.shapeType = Math.floor(Math.random() * 7) + 1;
    this.color = Math.random() * 0xffffff;
    
    this.createGraphics();
    this.setPosition(x, y, appWidth, randomStart);
    this.setupInteractivity();
  }

  createGraphics() {
    this.graphics.fill(this.color);
    this.graphics.cursor = "pointer";

    switch (this.shapeType) {
      case 1: 
        this.graphics.poly([0, -20, 20, 20, -20, 20]);
        break;
      case 2: 
        this.graphics.rect(-20, -20, 40, 40);
        break;
      case 3: 
        this.graphics.poly([0, -20, 19, -6, 12, 16, -12, 16, -19, -6]);
        break;
      case 4: 
        this.graphics.poly([0, -20, 17, -10, 17, 10, 0, 20, -17, 10, -17, -10]);
        break;
      case 5: 
        this.graphics.circle(0, 0, 20);
        break;
      case 6: 
        this.graphics.ellipse(0, 0, 25, 15);
        break;
      case 7:
        this.graphics.star(0, 0, 5, 20, 10);
        break;
    }

    this.graphics.fill();
  }

  setPosition(x, y, appWidth, randomStart) {
    if (randomStart) {
      this.graphics.x = Math.random() * appWidth;
      this.graphics.y = -50;
    } else {
      this.graphics.x = x;
      this.graphics.y = y;
    }
  }

  setupInteractivity() {
    this.graphics.interactive = true;
    this.graphics.buttonMode = true;
  }

  applyGravity(gravity) {
    this.graphics.y += gravity;
  }

  isOutOfBounds(appHeight) {
    return this.graphics.y > appHeight + 50;
  }

  getArea() {
    return 40 * 40;
  }
}
