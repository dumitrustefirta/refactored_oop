export class UIController {
  constructor(shapeManager) {
    this.shapeManager = shapeManager;
    this.gravity = 1;
    this.shapeFrequency = 1;
    this.setupControls();
  }

  setupControls() {
    document.getElementById("plusFreq").onclick = () => this.increaseFrequency();
    document.getElementById("minusFreq").onclick = () => this.decreaseFrequency();
    document.getElementById("plusGrav").onclick = () => this.increaseGravity();
    document.getElementById("minusGrav").onclick = () => this.decreaseGravity();
  }

  increaseFrequency() {
    this.shapeFrequency++;
  }

  decreaseFrequency() {
    if (this.shapeFrequency > 1) this.shapeFrequency--;
  }

  increaseGravity() {
    this.gravity++;
  }

  decreaseGravity() {
    if (this.gravity > 1) this.gravity--;
  }

  updateInfo() {
    document.getElementById("shapeCount").textContent = `Shapes: ${this.shapeManager.getShapeCount()}`;
    document.getElementById("areaCount").textContent = `Area: ${this.shapeManager.getTotalArea()} px²`;
    document.getElementById("gravValue").textContent = `Gravity: ${this.gravity}`;
    document.getElementById("freqValue").textContent = `${this.shapeFrequency}`;
  }

  getGravity() {
    return this.gravity;
  }

  getFrequency() {
    return this.shapeFrequency;
  }
}
