import { Pipe } from "./Pipe.js";

export class PipeController {
  pipes = [];
  spacing = 170;
  pipe = null;
  spacePressed = false;
  constructor(canvas, bird) {
    this.bird = bird;
    this.canvas = canvas;
    this.createPipes(canvas);
    document.addEventListener("keydown", this.keydown);
  }

  draw(ctx) {
    if (this.spacePressed) {
      this.drawPipes(ctx);
      this.updatePipes();
    }
  }
  createPipes(canvas) {
    this.canvas = canvas;
    this.canvasHeight = canvas.height;
    this.top =
      this.canvasHeight / 10 +
      Math.round(Math.random() * (this.canvasHeight / 3));
    this.bottom = this.top + this.spacing;
    this.pipe = new Pipe(this.top, this.bottom, canvas.width);
    this.pipes.push(this.pipe);
  }
  drawPipes(ctx) {
    this.pipes.forEach((pipe) => {
      pipe.draw(ctx);
      pipe.update();
    });
  }
  updatePipes() {
    if (this.pipe.x < 300) {
      this.createPipes(this.canvas);
    }
    if (this.pipes[0].x < -this.pipe.width) {
      this.pipes.shift();
    }
  }
  collideWith() {
    return this.pipes.some(pipe =>
    this.bird.x < pipe.x + pipe.width &&
            this.bird.x + this.bird.width > pipe.x &&
            (this.bird.y < pipe.top || (this.bird.y) > pipe.bottom - this.bird.height )
  );
  }
  keydown = (event) => {
    if (event.code == "Space") {
      this.spacePressed = true;
    }
  };
}
