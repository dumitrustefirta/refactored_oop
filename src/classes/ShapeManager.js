import { Shape } from './Shape.js';

export class ShapeManager {
  constructor(app, appWidth, appHeight) {
    this.app = app;
    this.appWidth = appWidth;
    this.appHeight = appHeight;
    this.shapes = [];
  }

  addShape(x, y, randomStart = false) {
    const shape = new Shape(x, y, this.appWidth, randomStart);
    
    shape.graphics.on("pointerdown", () => {
      this.removeShape(shape);
    });

    this.shapes.push(shape);
    this.app.stage.addChild(shape.graphics);
  }

  removeShape(shape) {
    this.app.stage.removeChild(shape.graphics);
    const index = this.shapes.indexOf(shape);
    if (index > -1) {
      this.shapes.splice(index, 1);
    }
  }

  updateShapes(gravity) {
    this.shapes.forEach(shape => {
      shape.applyGravity(gravity);
    });

    for (let i = this.shapes.length - 1; i >= 0; i--) {
      if (this.shapes[i].isOutOfBounds(this.appHeight)) {
        this.app.stage.removeChild(this.shapes[i].graphics);
        this.shapes.splice(i, 1);
      }
    }
  }

  getShapeCount() {
    return this.shapes.length;
  }

  getTotalArea() {
    return this.shapes.reduce((total, shape) => total + shape.getArea(), 0);
  }
}
