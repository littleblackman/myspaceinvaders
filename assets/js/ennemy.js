/**
 * create the ennemy object
 */
class Ennemy extends Ship {

    constructor(url, widthImg, imgHeight, canvasWith, canvasHeight, speed)
    {
        super(url, widthImg, imgHeight, canvasWith, canvasHeight);

        // ship position: random, just above the screen
        this.xShip = Math.random() * (this.canvasWith - this.width);
        this.yShip = -this.height;

        // speed in pixels per second
        this.speed = speed;

        // on, destroyed (explosion visible) or off (to delete)
        this.state = 'on';

        // explosion
        this.explosionImg     = new Image();
        this.explosionImg.src = "assets/image/explosion-90x85.png";
        this.explosionTime    = 0.2;

        this.point = 5;
    }

    /**
     * update the vertical position, or the explosion
     * @param delta time since the last image, in seconds
     */
    update(delta) {
        if(this.state === 'on') {
            this.yShip += this.speed * delta;

            // if out of screen set to off
            if(this.yShip > this.canvasHeight) this.state = 'off';

        } else if(this.state === 'destroyed') {
            this.explosionTime -= delta;
            if(this.explosionTime <= 0) this.state = 'off';
        }
    }

    /**
     * draw the ship or its explosion
     * @param ctx
     */
    draw(ctx) {
        if(this.state === 'on') super.draw(ctx);
        if(this.state === 'destroyed') this.drawDestroy(ctx);
    }

}
