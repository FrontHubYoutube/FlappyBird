export class Pipe {
  width = 100;

  constructor(top, bottom, x) {
    this.top = top;
    this.bottom = bottom;
    this.x = x;
    this.topPipeImg = new Image()
    this.bottomPipeImg  = new Image()
    this.topPipeImg.src = 'assets/top-pipe.png'
    this.bottomPipeImg.src = 'assets/bottom-pipe.png'
  }

  draw(ctx) {
    ctx.drawImage(
      this.topPipeImg,
      this.x,
      this.top - this.topPipeImg.height,
    );

    ctx.drawImage(
      this.bottomPipeImg,
      this.x,
      this.bottom
    );
  }

  update(speed = 3) {
    this.x -= speed;
  }
}