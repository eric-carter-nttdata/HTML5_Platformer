const canvas = document.getElementById('main_screen');
const context = canvas.getContext("2d");
let pressedKeys = {};
window.onkeyup   = function(e) { pressedKeys[e.keyCode] = false; }
window.onkeydown = function(e) { pressedKeys[e.keyCode] = true;  }

const titleScreen = document.getElementById("title-screen");

const layers = [
    document.getElementById("parallax-mountain-bg"),
    document.getElementById("parallax-mountain-montain-far"),
    document.getElementById("parallax-mountain-mountains"),
    document.getElementById("parallax-mountain-trees"),
    document.getElementById("parallax-mountain-foreground-trees")
];

const tiles = document.getElementById("tiles");

const heroRunFrames = [
    document.getElementById("hero-run-frame-1"),
    document.getElementById("hero-run-frame-2"),
    document.getElementById("hero-run-frame-3"),
    document.getElementById("hero-run-frame-4"),
    document.getElementById("hero-run-frame-5"),
    document.getElementById("hero-run-frame-6"),
    document.getElementById("hero-run-frame-7"),
    document.getElementById("hero-run-frame-8"),
];

const heroIdleFrames = [
    document.getElementById("hero-idle-frame-1"),
    document.getElementById("hero-idle-frame-2"),
    document.getElementById("hero-idle-frame-3"),
    document.getElementById("hero-idle-frame-4"),
    document.getElementById("hero-idle-frame-5"),
    document.getElementById("hero-idle-frame-6"),
    document.getElementById("hero-idle-frame-7"),
    document.getElementById("hero-idle-frame-8"),
    document.getElementById("hero-idle-frame-9"),
    document.getElementById("hero-idle-frame-10"),
];

const heroJumpFrames = [
    document.getElementById("hero-jump-frame-1"),
    document.getElementById("hero-jump-frame-2"),
    document.getElementById("hero-jump-frame-3"),
    document.getElementById("hero-jump-frame-4"),
    document.getElementById("hero-jump-frame-5"),
    document.getElementById("hero-jump-frame-6"),
    document.getElementById("hero-jump-frame-7"),
    document.getElementById("hero-jump-frame-8"),
    document.getElementById("hero-jump-frame-9"),
    document.getElementById("hero-jump-frame-10"),
];

const heroDeadFrames = [
    document.getElementById("hero-dead-frame-1"),
    document.getElementById("hero-dead-frame-2"),
    document.getElementById("hero-dead-frame-3"),
    document.getElementById("hero-dead-frame-4"),
    document.getElementById("hero-dead-frame-5"),
    document.getElementById("hero-dead-frame-6"),
    document.getElementById("hero-dead-frame-7"),
    document.getElementById("hero-dead-frame-8"),
    document.getElementById("hero-dead-frame-9"),
    document.getElementById("hero-dead-frame-10"),
];

let heroAnimationIndex = 1;
let heroDirection = 1;
let heroJumping = false;
let heroPeakJumping = false;
let jumpPressedLastFrame = false;
let hoverjump = false;

let scrollX = 0;

let resetAnimationTime = Date.now();
let previousHeroAnimationIndex = 1;
let currentLevel = [];

let points = 0;

let gameStarted = false;
let gameOver = false;

let demoComplete = false;

let levels = [
    [
        [ 0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1],
        [ 0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1],
        [ 0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,12,0,1,1,1,1],
        [ 0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,8,8,1,1,1,1],
        [ 0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1],
        [ 0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,1,4,1,0,0,0,0,0,1,6,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1],
        [ 0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1],
        [ 0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1],
        [ 0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1],
        [ 8,0,8,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1],
        [ 9,0,9,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1],
        [ 9,3,9,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,6,1,0,0,0,1,4,1,0,0,0,0,0,0,0,0,8,3,8,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,6,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1],
        [ 1,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,9,9,9,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,8,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
        [ 1,3,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,9,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,9,1,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,10,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
        [ 1,1,1,1,1,1,1,1,4,5,6,1,1,1,1,1,1,0,0,0,0,3,2,0,0,0,0,0,0,0,3,0,0,0,0,0,0,0,1,1,1,1,1,1,3,0,0,0,8,0,0,0,0,8,0,0,0,0,1,1,1,1,2,3,4,5,4,3,2,1,1,1,1,0,0,0,0,5,0,0,0,1,6,1,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1],
    ],
];

const SCREEN_WIDTH = 816;
const SCREEN_HEIGHT = 480;
const TILE_SIZE = 32;
const ENEMY_RADIUS = 18;
let distanceFromFloor = 0;
let nearestFloorHeight = -59;
let newJumpPress = false;
let attackCompleted = false;

let hero = {
    spriteWidth: 100,
    spriteHeight: 59,
    levelX: 140,
    levelY: 480-32-59,
    renderX: 100,
    renderY: 480-32-59,
    velocityY: 0,
}

let enemy = {
    x: SCREEN_WIDTH / 2,
    y: SCREEN_HEIGHT / 2,
    vx: 0,
    vy: 0,
};

let lastEnemyDirectionChange = Date.now();

/* Load Game Music */
let audioElement = document.getElementById("theAudio");
audioElement.load();
audioElement.volume = 0.6;
let audioPlaying = false;

/* For Safari Audio Compatibility */
let enterPressedInitially = false;
let beyondTitleScreen = false;
onInitialEnterPress = function(e) {
    if (e.key === "Enter") {
        enterPressedInitially = true;
        audioElement.play();
    }
}
document.addEventListener('keypress', onInitialEnterPress);

/* Draw Single Level Tile, 32x32 pixels */
let drawTile = function(x, y, tileIndex) {
    let sx = (tileIndex*32) - (64*Math.floor(tileIndex/64)*32);
    let sy = Math.floor(tileIndex/64)*32;
    context.drawImage(tiles, sx, sy, 32, 32, x, y, 32, 32);
}

/* Render Level Tiles */
let drawLevelTiles = function(level, hTiles, vTiles, scrollX) {
    for (let i=0; i<hTiles; i++) {
        for (let j=0; j<vTiles; j++) {
            if (level[j][i] === 1) {
                drawTile(32*i-scrollX, j*32, 18+64*3);
            }
            else if (level[j][i] === 10) {
                drawTile(32*i-scrollX, j*32, 49+64*9);
            }
            else if (level[j][i] === 12) {
                drawTile(32*i-scrollX, j*32, 23+64*1);
            }
            else if (level[j][i] !== 0) {
                drawTile(32*i-scrollX, j*32, (41+level[j][i])+64*6);
            }
        }
    }
}

/* Check Single Tile for Collision with Player or other Sprite */
let checkSpriteTileCollision = function(sprite, tileX, tileY, tileIndex, collisions) {
    if ((sprite.levelX + sprite.spriteWidth >= tileX &&
        sprite.levelX <= tileX + TILE_SIZE) && 
        (sprite.levelY + sprite.spriteHeight >= tileY &&
            sprite.levelY <= tileY + TILE_SIZE)) {
                let intersect = {
                    x: Math.max(sprite.levelX,tileX),
                    y: Math.max(sprite.levelY,tileY),
                }
                intersect.width = Math.min(sprite.levelX + sprite.spriteWidth, 
                    tileX + TILE_SIZE) - intersect.x;
                intersect.height = Math.min(sprite.levelY + sprite.spriteHeight, 
                    tileY + TILE_SIZE) - intersect.y;
                if (sprite.levelX+sprite.spriteWidth/2 > tileX+TILE_SIZE/2 && 
                    intersect.height > intersect.width) collisions.left = true;
                if (sprite.levelX+sprite.spriteWidth/2 < tileX+TILE_SIZE/2 && 
                    intersect.height > intersect.width) collisions.right = true;
                if (sprite.levelY+sprite.spriteHeight/2 < tileY+TILE_SIZE/2 && 
                    intersect.width > intersect.height && intersect.width > 4) {
                    collisions.top = true;
                    collisions.topY = tileY;
                }
                if (sprite.levelY+sprite.spriteHeight/2 > tileY+TILE_SIZE/2 && 
                    intersect.width > intersect.height && intersect.width > 4) {
                        collisions.bottom = true;
                }
        }
}

/* Check for Collision Between Hero and Level Tiles */
let checkSpriteTileCollisions = function(sprite, level) {
    let levelWidth = level[0].length;
    let levelHeight = level.length;
    let collisions = {
        left: false,
        right: false,
        top: false,
        bottom: false,
        topY: null,
    }
    for (let i=0; i<levelWidth; i++) {
        for (let j=0; j<levelHeight; j++) {
            if (level[j][i] !== 0) {
                checkSpriteTileCollision(sprite, i*TILE_SIZE, 
                    j*TILE_SIZE, level[j][i], collisions);
            }
        }
    }
    return collisions;
}

let initEnemy = function() {
    const margin = 10;
    // Start near the top-left corner of the screen
    enemy.x = ENEMY_RADIUS + margin;
    enemy.y = ENEMY_RADIUS + margin;
    enemy.vx = 0;
    enemy.vy = 0;
    lastEnemyDirectionChange = Date.now();
}

let updateEnemy = function(interval) {
    // Determine target position: chase the hero during gameplay, screen center on title
    let targetX;
    let targetY;
    if (gameStarted) {
        const heroCenterX = hero.renderX + hero.spriteWidth / 2;
        const heroCenterY = hero.renderY + hero.spriteHeight / 2;
        targetX = heroCenterX;
        targetY = heroCenterY;
    } else {
        targetX = SCREEN_WIDTH / 2;
        targetY = SCREEN_HEIGHT / 2;
    }

    const dx = targetX - enemy.x;
    const dy = targetY - enemy.y;
    const dist = Math.sqrt(dx * dx + dy * dy) || 1;

    const speed = 27; // pixels per second
    enemy.vx = (dx / dist) * speed;
    enemy.vy = (dy / dist) * speed;

    enemy.x += enemy.vx * interval;
    enemy.y += enemy.vy * interval;

    if (enemy.x < ENEMY_RADIUS) {
        enemy.x = ENEMY_RADIUS;
    } else if (enemy.x > SCREEN_WIDTH - ENEMY_RADIUS) {
        enemy.x = SCREEN_WIDTH - ENEMY_RADIUS;
    }

    if (enemy.y < ENEMY_RADIUS) {
        enemy.y = ENEMY_RADIUS;
    } else if (enemy.y > SCREEN_HEIGHT - ENEMY_RADIUS) {
        enemy.y = SCREEN_HEIGHT - ENEMY_RADIUS;
    }
}

let circleHitsHero = function() {
    const rectX = hero.renderX;
    const rectY = hero.renderY;
    const rectW = hero.spriteWidth;
    const rectH = hero.spriteHeight;

    const closestX = Math.max(rectX, Math.min(enemy.x, rectX + rectW));
    const closestY = Math.max(rectY, Math.min(enemy.y, rectY + rectH));

    const dx = enemy.x - closestX;
    const dy = enemy.y - closestY;

    return dx * dx + dy * dy <= ENEMY_RADIUS * ENEMY_RADIUS;
}

/* Reset Game and Level */
let resetGame = function() {
    hero = {
        spriteWidth: 100,
        spriteHeight: 59,
        levelX: 140,
        levelY: 480-32-59,
        renderX: 100,
        renderY: 480-32-59,
        velocityY: 0,
    };
    currentLevel = JSON.parse(JSON.stringify(levels[0]));
    scrollX = 0;
    points = 0;
    hoverjump = false;
    heroAnimationIndex = 1;
    heroDirection = 1;
    heroJumping = false;
    heroPeakJumping = false;
    jumpPressedLastFrame = false;
    hoverjump = false;
    scrollX = 0;
    resetAnimationTime = Date.now();
    previousHeroAnimationIndex = 1;
    points = 0;
    distanceFromFloor = 0;
    nearestFloorHeight = -59;
    newJumpPress = false;
    attackCompleted = false;
    initEnemy();
}

/* Title / Menu Screen */
let titleScreenLoop = function(now, oldTime) {
    let sx=0;
    let sy=0;
    let swidth=384;
    let sheight=224;
    context.drawImage(titleScreen, sx, sy, swidth, sheight, 0, 0, 816, 480);
    context.font = "90px Luminari, fantasy";
    context.fillStyle = "rgb(242,131,28)";
    context.fillText("Platform Pillage", 75, 140);
    context.font = "60px Luminari, fantasy";
    context.fillStyle = "rgb(255, 247, 227, " + 
        (0.75+0.15*Math.cos(2*3.1415*(Math.round(now - oldTime)/1000))) + ")";
    context.fillText("Press Enter", 240, 260);
    // Title screen hero: use new idle frames (heroAnimationIndex is 1 = idle right)
    let idleFrameIndex = Math.floor((((Date.now())/100) % heroIdleFrames.length));
    let titleHeroImg = heroIdleFrames[idleFrameIndex];
    context.drawImage(titleHeroImg, SCREEN_WIDTH/2-100, 280, 200, 59*2);
    if (pressedKeys["13"] || (enterPressedInitially && !beyondTitleScreen)) {
        gameStarted = true;
        beyondTitleScreen = true;
    }
}

/* Game Over Screen */
let gameOverScreen = function(now, oldTime) {
    context.fillStyle = "black";
    context.fillRect(0, 0, 816, 480);
    context.font = "90px Luminari, fantasy";
    context.fillStyle = "red";
    context.fillText("Game Over", 170, 140);
    context.font = "60px Luminari, fantasy";
    context.fillStyle = "rgb(255, 247, 227, " + 
        (0.50+0.10*Math.cos(2*3.1415*(Math.round(now - oldTime)/1000))) + ")";
    context.fillText("Press ESC to Exit", 170, 260);
    // Loop the Dead animation (slower: ~120ms per frame)
    let deadFrameIndex = Math.floor((((Date.now())/120) % heroDeadFrames.length));
    context.drawImage(heroDeadFrames[deadFrameIndex], SCREEN_WIDTH/2-100, 280, 200, 59*2);
    if (pressedKeys["27"]) {
        resetGame();
        gameOver = false;
    }
}

/* Level / Demo Complete Screen */
let demoCompleteScreen = function(now, oldTime) {
    context.fillStyle = "rgb(67, 67, 67)";
    context.fillRect(0, 0, 816, 480);
    context.font = "90px Luminari, fantasy";
    context.fillStyle = "#4BB543";
    context.fillText("Level Complete", 90, 140);
    context.font = "60px Luminari, fantasy";
    context.fillStyle = "white";
    const zeroPad = (num, places) => String(num).padStart(places, '0');
    context.fillText("Score: " + zeroPad(points, 5) + " Pts", 180, 220);
    context.font = "50px Luminari, fantasy";
    context.fillStyle = "rgb(255, 247, 227, " + 
        (0.50+0.10*Math.cos(2*3.1415*(Math.round(now - oldTime)/1000))) + ")";
    context.fillText("Press ESC to Exit", 200, 290);
    // Hero running in place facing right using new run frames
    let runFrameIndex = Math.floor((((Date.now())/100) % heroRunFrames.length));
    context.drawImage(heroRunFrames[runFrameIndex], SCREEN_WIDTH/2-100, 280, 200, 59*2);
    if (pressedKeys["27"]) {
        resetGame();
        demoComplete = false;
    }
}

let drawHeroFrameImage = function(image, x, y, width, height, facingRight) {
    if (facingRight) {
        context.drawImage(image, x, y, width, height);
    } else {
        context.save();
        context.translate(x + width, y);
        context.scale(-1, 1);
        context.drawImage(image, 0, 0, width, height);
        context.restore();
    }
}

/* Main Game Loop */
let gameLoop = function(interval) {

    /* Clear Screen */
	context.clearRect(0, 0, canvas.width, canvas.height);

    /* Update scroll position */
    if (hero.levelX + hero.spriteWidth/2 >= SCREEN_WIDTH/2 && 
        scrollX+SCREEN_WIDTH < currentLevel[0].length*TILE_SIZE ||
        (hero.levelX + SCREEN_WIDTH/2 + hero.spriteWidth/2 <= 
        currentLevel[0].length*TILE_SIZE && scrollX > 0)) {
        scrollX = hero.levelX - SCREEN_WIDTH/2 + hero.spriteWidth/2;
    }
    hero.renderX = hero.levelX - scrollX;
    hero.renderY = hero.levelY;

    /* Draw Parallax Layers */
    for (let i=0; i<layers.length; i++) {
        if (i === 0) {
            context.drawImage(layers[i], 0, 0, 816, 480);
        } else {
            let sx=0.0050*scrollX*Math.pow(2, i);
            if (i === 1) sx-=0;
            else if (i === 4) sx-=Math.floor(sx/263)*263;
            else sx-=Math.floor(sx/272)*272;
            let sy=0;
            let swidth=272;
            let sheight=160;
            context.drawImage(layers[i], sx, sy, swidth, sheight, 0, 0, 816, 480);
        }
    }

    drawLevelTiles(currentLevel, currentLevel[0].length, currentLevel.length, scrollX);

    /* Draw Hero */
    // Peak jump: hold the last frame when at the top of the jump (using new jump frames)
    if ((heroAnimationIndex === 4 || heroAnimationIndex === 5) && heroJumping) {
        let jumpFrameIndex = Math.floor((((Date.now()-resetAnimationTime)/100) % heroJumpFrames.length));
        if (jumpFrameIndex === heroJumpFrames.length - 1) heroPeakJumping = true;
    }

    // Use new individual run-frame images when running
    if (heroAnimationIndex === 2 || heroAnimationIndex === 3) {
        const runFrameIndex = Math.floor((((Date.now()-resetAnimationTime)/100) % 
            heroRunFrames.length));
        const frameImage = heroRunFrames[runFrameIndex];
        drawHeroFrameImage(frameImage, hero.renderX, hero.renderY,
            hero.spriteWidth, hero.spriteHeight, heroDirection === 1);
    } else if (heroAnimationIndex === 0 || heroAnimationIndex === 1) {
        // Use new individual idle-frame images when idle
        const idleFrameIndex = Math.floor((((Date.now()-resetAnimationTime)/100) % 
            heroIdleFrames.length));
        const frameImage = heroIdleFrames[idleFrameIndex];
        drawHeroFrameImage(frameImage, hero.renderX, hero.renderY,
            hero.spriteWidth, hero.spriteHeight, heroDirection === 1);
    } else if (heroAnimationIndex === 4 || heroAnimationIndex === 5) {
        // Use new individual jump-frame images when jumping
        let jumpFrameIndex = heroPeakJumping ? heroJumpFrames.length - 1 : Math.floor((((Date.now()-resetAnimationTime)/100) % heroJumpFrames.length));
        const frameImage = heroJumpFrames[jumpFrameIndex];
        drawHeroFrameImage(frameImage, hero.renderX, hero.renderY,
            hero.spriteWidth, hero.spriteHeight, heroDirection === 1);
    }

    let collisions = checkSpriteTileCollisions({
        levelX: hero.levelX+25,
        levelY: hero.levelY,
        spriteWidth: 50,
        spriteHeight: hero.spriteHeight
    }, currentLevel);

    /* A */
    if (pressedKeys["65"]) {
        if (hero.levelX > -25 && !collisions.left) {
            hero.levelX -= 240*interval;
        }
        heroAnimationIndex = 2;
        heroDirection = 0;
    }

    /* D */
    if (pressedKeys["68"]) {
        if (hero.levelX + hero.spriteWidth - 25 - 30 < 
            currentLevel[0].length*TILE_SIZE && !collisions.right) {
            hero.levelX += 240*interval;
        }
        heroAnimationIndex = 3;
        heroDirection = 1;
    }

    if (!(pressedKeys[65] || pressedKeys[68])) {
        if (heroDirection) heroAnimationIndex = 1;
        else heroAnimationIndex = 0;
    }

    /* S */
    if (pressedKeys["83"]) {
        if (heroDirection) {
            heroAnimationIndex = 9;
        } else {
            heroAnimationIndex = 8;
        }
    }

    /* K */
    if (pressedKeys["75"]) {
        if (heroDirection) {

            if (attackCompleted && pressedKeys["68"]) {
                heroAnimationIndex = 3;
            }  else if (attackCompleted && 
                !(pressedKeys[65] || pressedKeys[68])) {
                heroAnimationIndex = 1;
            } else {
                heroAnimationIndex = 7;
            }
        }
        else {

            if (attackCompleted && pressedKeys["65"]) {    
                heroAnimationIndex = 2;
            } else if (attackCompleted && 
                !(pressedKeys[65] || pressedKeys[68])) {
                heroAnimationIndex = 0;
            } else {
                heroAnimationIndex = 6;
            }
        }
    } else {
        attackCompleted = false;
    }

    /* W */
    if (pressedKeys["87"]) {
        if (distanceFromFloor > 0 || hoverjump) {
            if (heroDirection) heroAnimationIndex = 5;
            else heroAnimationIndex = 4;
        }
        heroJumping = true;
    } else {
        heroJumping = false;
        heroPeakJumping = false;
    }
    

    if (previousHeroAnimationIndex !== heroAnimationIndex) {
        resetAnimationTime = Date.now();
    }

    /* Physics */
    if ((hero.velocityY >= 0 && collisions.top)) {
        nearestFloorHeight = SCREEN_HEIGHT-collisions.topY;
    } else nearestFloorHeight = -hero.spriteHeight;

    distanceFromFloor = SCREEN_HEIGHT - 
        nearestFloorHeight - (hero.levelY + hero.spriteHeight);
    if (distanceFromFloor > 0 && !(hoverjump && heroJumping)) {
        hero.velocityY += 0.5;      /* Gravity */
    } else {
        hero.velocityY = 0;
    }
    if (distanceFromFloor <= 0) {
        hero.levelY = SCREEN_HEIGHT - nearestFloorHeight - 
            hero.spriteHeight;
    }

    /* Hover Jump */
    if (hoverjump) {
        newJumpPress = heroJumping && !newJumpPress;
        if (newJumpPress) {
            // hero.levelY -= 1;
            hero.velocityY = -4;
        }
    } else {
        /* Traditional Jump */
        newJumpPress = heroJumping && !newJumpPress &&
            distanceFromFloor <= 0 && !jumpPressedLastFrame;
        if (newJumpPress) {
            hero.levelY -= 1;
            hero.velocityY = -10;
        }
    }

    if ((hero.velocityY > 0 && collisions.top) || 
        (hero.velocityY < 0 && hero.levelY <= -10) ||
        (hero.velocityY < 0 && collisions.bottom)) {
        hero.velocityY = 0;
    }
    hero.levelY += hero.velocityY;

    /* Enemy movement and rendering */
    updateEnemy(interval);
    context.fillStyle = "rgba(255, 0, 0, 0.8)";
    context.beginPath();
    context.arc(enemy.x, enemy.y, ENEMY_RADIUS, 0, 2 * Math.PI);
    context.fill();

    /* Wings */
    let touchedWings = {top: false, topY:null, 
        bottom:false, left: false, right: false};
    checkSpriteTileCollision({
        levelX: hero.levelX+25,
        levelY: hero.levelY,
        spriteWidth: 50,
        spriteHeight: hero.spriteHeight
    }, 82*TILE_SIZE, 13*TILE_SIZE, 10, touchedWings);
    if (touchedWings.top || touchedWings.bottom || 
        touchedWings.left || touchedWings.right) {
        if (currentLevel[13][82] === 10) {
            points += 800;
            currentLevel[13][82] = 0;
        }
        hoverjump = true;
    }

    /* Golden Cross */
    let touchedCross = {top: false, topY:null, 
        bottom:false, left: false, right: false};
    checkSpriteTileCollision({
        levelX: hero.levelX+25,
        levelY: hero.levelY,
        spriteWidth: 50,
        spriteHeight: hero.spriteHeight
    }, 102*TILE_SIZE, 2*TILE_SIZE, 10, touchedCross);
    if (touchedCross.top || touchedCross.bottom || 
        touchedCross.left || touchedCross.right) {
        if (currentLevel[2][102] === 12) {
            points += 10000;
            currentLevel[2][102] = 0;
        }
    }

    jumpPressedLastFrame = pressedKeys["87"];
    previousHeroAnimationIndex = heroAnimationIndex;

    if (circleHitsHero()) {
        gameOver = true;
        gameStarted = false;
    }

    if (hero.levelX + hero.spriteWidth/2 >= 
        TILE_SIZE*currentLevel[0].length) {
        demoComplete = true;
        gameStarted = false;
    }

    if (hero.levelY >= SCREEN_HEIGHT) {
        gameOver = true;
        gameStarted = false;
    }
}

/* Set FPS */
let FPS = 60;
let interval = 1 / FPS;
let frameCounter = 0;
let oldTime = Date.now();
let previousFrameTime = oldTime;

/* Load Current Level */
currentLevel = JSON.parse(JSON.stringify(levels[0]));
initEnemy();

/* Game States */
setInterval(function() {
    let now = Date.now();
    if (!gameStarted) {
        if (gameOver) {
            if (audioPlaying) {
                audioElement.pause();
                audioPlaying = false;
            }
            gameOverScreen(now, oldTime);
        } else if (demoComplete){
            demoCompleteScreen(now, oldTime);
        } else {
            if (audioPlaying) {
                audioElement.pause();
                audioPlaying = false;
            }
            titleScreenLoop(now, oldTime);
        }
    } else {
        if (!audioPlaying) {
            audioElement.currentTime = 0;
            if (enterPressedInitially) {
                audioElement.play();
                document.removeEventListener('keypress', 
                    onInitialEnterPress);
            }
            audioPlaying = true;
        }
        gameLoop(interval);
        context.font = "28px Luminari, fantasy";
        context.fillStyle = "rgb(255, 247, 227)";
        context.fillText(points + " Pts", 10, 50);
    }
    previousFrameTime = now;
    frameCounter++;
    if (now - oldTime > 1000) {
        frameCounter = 0;
        oldTime = Date.now();
    }
}, interval * 1000);