export class Nest {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.width = 200;
    this.height = 200;

    this.image = new Image();
    this.image.src = `assets/nest.png`;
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
    if (this.x <= -this.width) this.x = -this.width;
  }
  keydown = (event) => {
    if (event.code == "Space") {
      this.spacePressed = true;
    }
  };
}
