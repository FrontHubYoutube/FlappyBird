export class Bird {
  flapPower = 10*Number(localStorage.getItem('difficulty'))/1.2;
  gravity = Number(localStorage.getItem('difficulty'));
  spacePressed = false;
  start = false;
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.width = 90;
    this.height = 80;
    this.velocity = 0;
    this.image = new Image();
    this.image.src = `assets/bird.png`;
    document.addEventListener("keydown", this.keydown);
    document.addEventListener("keyup", this.keyup);
  }
  draw(ctx) {
    if (this.spacePressed) {
      this.flap();
    }
    if (this.start) {
      this.update();
    }
    ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
  }

  flap() {
    this.velocity = -this.flapPower;
  }

  update() {
    this.velocity += this.gravity;
    this.y += this.velocity;
  }

  keydown = (event) => {
    if (event.code == "Space" && !event.repeat) {
      this.spacePressed = true;
      this.start = true;
    }
    if (event.code == "Space" && event.repeat) {
      this.spacePressed = false;
    }
  };
  keyup = (event) => {
    if (event.code == "Space") {
      this.spacePressed = false;
    }
  };
}
