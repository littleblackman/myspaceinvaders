/*** game management **/

window.onload = function () {

    const canvas = document.getElementById("myCanvasGame");
    const ctx    = canvas.getContext('2d');

    const background = new Background("assets/image/ice-map.jpg", canvas.height);

    let leader, game, ennemies, nextEnnemy, lastTime;

    keyboardListener();
    initGame();

    /**
     * start a new game
     */
    function initGame() {
        leader     = new Leader("assets/image/star-wars-tie-fighter-drawing-40x30.png", 40, 30, canvas.width, canvas.height);
        game       = new Game(leader.img);
        ennemies   = [];
        nextEnnemy = 0;
        lastTime   = null;
        requestAnimationFrame(animate);
    }

    /**
     * game loop
     * @param time given by the browser, in milliseconds
     */
    function animate(time) {

        // The screen can display 60, 120 or 144 images per second: each move depends on the elapsed time,
        // never on the number of images. The limit avoids a big jump when the player comes back on the tab.
        let delta = lastTime === null ? 0 : Math.min((time - lastTime) / 1000, 1/30);
        lastTime  = time;

        update(delta);
        draw();

        // stop the loop when the game is over
        if(game.status === "over") {
            game.drawGameOver(ctx);
            return;
        }
        requestAnimationFrame(animate);
    }

    function update(delta) {
        nextEnnemy -= delta;
        if(nextEnnemy <= 0) {
            addEnnemy();
            nextEnnemy = game.ennemyInterval;
        }

        background.update(delta);
        game.update(delta);
        leader.update(delta);
        ennemies.forEach(ennemy => ennemy.update(delta));

        game.checkEnnemiesShouted(leader, ennemies);
        game.checkCollisionLeader(leader, ennemies);

        ennemies = ennemies.filter(ennemy => ennemy.state !== 'off');
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        background.draw(ctx);

        ennemies.forEach(ennemy => ennemy.draw(ctx));
        leader.drawShout(ctx);

        // the leader has just been hit
        if(game.protection > 0.7) {
            leader.drawDestroy(ctx);
        // then it blinks as long as it is protected
        } else if(Math.floor(game.protection * 10) % 2 === 0) {
            leader.draw(ctx);
        }

        game.draw(ctx);
    }

    function addEnnemy() {
        ennemies.push(new Ennemy("assets/image/x-wing-40x40.png", 40, 40, canvas.width, canvas.height, game.ennemySpeed));
    }

    /**
     * listen the keyboard interaction
     */
    function keyboardListener() {

        // keys currently pressed
        const keys = new Set();

        function updateDirection() {
            leader.direction = (keys.has('ArrowRight') ? 1 : 0) - (keys.has('ArrowLeft') ? 1 : 0);
        }

        document.addEventListener('keydown', (event) => {
            if(event.code === 'Enter' && game.status === "over") initGame();
            if(event.code === 'Space') leader.addShout();

            // the page must not scroll
            if(['ArrowLeft', 'ArrowRight', 'Space'].includes(event.code)) event.preventDefault();

            keys.add(event.code);
            updateDirection();
        });

        document.addEventListener('keyup', (event) => {
            keys.delete(event.code);
            updateDirection();
        });

        // a key released in another window is never notified
        window.addEventListener('blur', () => {
            keys.clear();
            updateDirection();
        });
    }

};
