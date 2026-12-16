/**
 * create the scrolling background
 */
class Background {

    constructor(url, canvasHeight) {
        this.img = new Image();
        this.img.src = url;

        this.canvasHeight = canvasHeight;

        // speed in pixels per second
        this.speed = 60;

        // distance already covered
        this.distance = 0;
    }

    /**
     * @param delta time since the last image, in seconds
     */
    update(delta) {
        this.distance += this.speed * delta;
    }

    /**
     * draw the copies of the map visible on the screen, from bottom to top
     * @param ctx
     */
    draw(ctx) {
        let height = this.img.height;

        // not loaded yet
        if(!height) return;

        let first = Math.floor(this.distance / height);
        let last  = Math.floor((this.distance + this.canvasHeight) / height);

        for(let i = first; i <= last; i++) {
            let y = this.canvasHeight + this.distance - (i + 1) * height;

            // every other copy is upside down: the edges are identical, so the join is invisible
            if(i % 2 === 0) {
                ctx.drawImage(this.img, 0, y);
            } else {
                ctx.save();
                ctx.translate(0, y + height);
                ctx.scale(1, -1);
                ctx.drawImage(this.img, 0, 0);
                ctx.restore();
            }
        }
    }

}
