/**
 * create the leader object
 */
class Leader extends Ship {

    constructor(url, widthImg, imgHeight, canvasWith, canvasHeight) {

        super(url, widthImg, imgHeight, canvasWith, canvasHeight);

        // ship position
        this.xShip = this.canvasWith/2 - this.width/2;
        this.yShip = this.canvasHeight - this.height;

        // speed in pixels per second
        this.speed      = 500;
        this.shoutSpeed = 900;

        // shout missile
        this.shoutWidth  = 2;
        this.shoutHeight = 20;
        this.shoutColor  = "#ff0000";

        // salve shouts: list of {x, y}
        this.salve = [];

        // limit of shout
        this.limitShout = 3;

        // -1: left, 0: don't move, 1: right
        this.direction = 0;

        // explosion
        this.explosionImg     = new Image();
        this.explosionImg.src = "assets/image/explosion-blue-90x85.png";

    }

    /**
     * move the ship and its shouts
     * @param delta time since the last image, in seconds
     */
    update(delta) {
        let newXShip = this.xShip + this.direction * this.speed * delta;
        this.xShip = Math.min(this.limitRight, Math.max(this.limitLeft, newXShip));

        this.salve.forEach(shout => shout.y -= this.shoutSpeed * delta);

        // delete the shouts out of canvas
        this.salve = this.salve.filter(shout => shout.y + this.shoutHeight > 0);
    }

    /**
     * draw the shouts in ctx
     * @param ctx
     */
    drawShout(ctx) {
        ctx.fillStyle = this.shoutColor;
        this.salve.forEach(shout => ctx.fillRect(shout.x, shout.y, this.shoutWidth, this.shoutHeight));
    }

    /**
     * add a shout in the salve array
     */
    addShout() {
        if(this.salve.length < this.limitShout) {
            this.salve.push({x: this.xShipCenter, y: this.yShip});
        }
    }

}
