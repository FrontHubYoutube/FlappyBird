export class Ground {
  spacePressed = false;
  constructor(canvas, bird) {
    this.bird = bird
    this.canvas = canvas;
    this.width = this.canvas.width * 2;
    this.height = 100;
    this.x = 0;
    this.y = this.canvas.height - this.height;
    this.image = new Image();
    this.image.src = `assets/ground.png`;
    document.addEventListener("keydown", this.keydown);
  }

  draw(ctx) {
    if (this.spacePressed) {
      this.update();
    }
    ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
  }
  update(speed = 3) {
    this.x -= speed;
    if (this.x <= -this.width / 2) this.x = 0;
  }
  keydown = (event) => {
    if (event.code == "Space") {
      this.spacePressed = true;
    }
  };
  collideWith() {
    return this.bird.y + this.bird.height > this.y
  }
}
