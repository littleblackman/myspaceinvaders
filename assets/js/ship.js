/**
 * create the ship object
 */
class Ship {

    constructor(url, widthImg, imgHeight, canvasWith, canvasHeight) {

        // construct img;
        this.img = new Image();
        this.img.src = url;

        // img property
        this.width  = widthImg;
        this.height = imgHeight;

        // canvas dimension
        this.canvasWith   = canvasWith;
        this.canvasHeight = canvasHeight;

        // limit ship area
        this.limitLeft  = this.width/2;
        this.limitRight = this.canvasWith - this.width*1.5;

    }

    /**
     * x coord center of a ship
     *
     * @returns {number}
     */
    get xShipCenter()
    {
        return this.xShip + this.width/2;
    }

    /**
     * y coord center of a ship
     *
     * @returns {number}
     */
    get yShipCenter()
    {
        return this.yShip + this.height/2;
    }

    /**
     * check if a point is inside the ship
     *
     * @param x
     * @param y
     * @returns {boolean}
     */
    contains(x, y)
    {
        return x > this.xShip && x < this.xShip + this.width
            && y > this.yShip && y < this.yShip + this.height;
    }

    /**
     * draw the ship in ctx
     * @param ctx
     */
    draw(ctx) {
        ctx.drawImage(this.img, this.xShip, this.yShip);
    }

    /**
     * draw the explosion, centered on the ship
     * @param ctx
     */
    drawDestroy(ctx) {
        ctx.drawImage(this.explosionImg, this.xShipCenter - this.explosionImg.width/2, this.yShipCenter - this.explosionImg.height/2);
    }

}
