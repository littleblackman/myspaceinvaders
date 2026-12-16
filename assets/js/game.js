/**
 * manage the game
 * life, point
 */
class Game {

    constructor(lifeSymbol) {
        // configuration
        this.lifeSymbol = lifeSymbol;
        this.life       = 3;
        this.score      = 0;
        this.status     = "play";   // play or over

        // the leader can't be hit again during this time, in seconds
        this.protection = 0;
    }

    /**
     * next level every 50 points
     * @returns {number}
     */
    get level() {
        return 1 + Math.floor(this.score / 50);
    }

    /**
     * speed of the new ennemies, in pixels per second
     * @returns {number}
     */
    get ennemySpeed() {
        return Math.min(500, 160 + 40 * (this.level - 1));
    }

    /**
     * time between two ennemies, in seconds
     * @returns {number}
     */
    get ennemyInterval() {
        return Math.max(0.4, 1.6 - 0.2 * (this.level - 1));
    }

    /**
     * @param delta time since the last image, in seconds
     */
    update(delta) {
        this.protection = Math.max(0, this.protection - delta);
    }

    /**
     * write panel informations
     *
     * @param ctx
     */
    draw(ctx) {
        // panel readable on any background
        ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
        ctx.fillRect(0, 0, ctx.canvas.width, 28);

        let width  = this.lifeSymbol.width/2;
        let height = this.lifeSymbol.height/2;

        for(let i = 1; i <= this.life; i++) {
            ctx.drawImage(this.lifeSymbol, ctx.canvas.width - i * (width + 4), 5, width, height);
        }

        ctx.fillStyle = "#000000";
        ctx.textAlign = "left";
        ctx.font = "bold 14px Arial";
        ctx.fillText("LEVEL: " + this.level + " - SCORE: " + this.score, 10, 20);
    }

    /**
     * draw the screen of game over
     * @param ctx
     */
    drawGameOver(ctx) {
        let xCenter = ctx.canvas.width/2;
        let yCenter = ctx.canvas.height/2;

        ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
        ctx.fillRect(xCenter - 160, yCenter - 60, 320, 120);

        ctx.fillStyle = "#000000";
        ctx.textAlign = "center";
        ctx.font = "30px Arial";
        ctx.fillText("GAME OVER", xCenter, yCenter - 5);
        ctx.font = "16px Arial";
        ctx.fillText("Score : " + this.score + " - Entrée pour rejouer", xCenter, yCenter + 30);
    }

    /**
     * check if an ennemy hits the leader
     *
     * @param leader
     * @param ennemies
     */
    checkCollisionLeader(leader, ennemies) {
        if(this.protection > 0) return;

        let ennemy = ennemies.find(ennemy => ennemy.state === 'on' && ennemy.contains(leader.xShipCenter, leader.yShipCenter));
        if(ennemy) {
            ennemy.state = 'destroyed';
            this.retrieveLife();
        }
    }

    /**
     * check if the ennemies are shouted
     *
     * @param leader
     * @param ennemies
     */
    checkEnnemiesShouted(leader, ennemies) {

        // keep only the shouts which hit nothing: one shout destroys one ennemy
        leader.salve = leader.salve.filter(shout => {
            let ennemy = ennemies.find(ennemy => ennemy.state === 'on' && ennemy.contains(shout.x, shout.y));
            if(!ennemy) return true;

            ennemy.state = 'destroyed';
            this.score += ennemy.point;
            return false;
        });
    }

    /**
     * retrieve a life
     */
    retrieveLife() {
        this.life--;
        this.protection = 1;

        if(this.life === 0) {
            this.status = "over";
        }
    }

}
