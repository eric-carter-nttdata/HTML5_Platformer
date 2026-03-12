const canvas = document.getElementById('main_screen');
const context = canvas.getContext("2d");
let pressedKeys = {};
window.onkeyup   = function(e) { pressedKeys[e.keyCode] = false; }
window.onkeydown = function(e) { pressedKeys[e.keyCode] = true;  }

const titleScreen = document.getElementById("title-screen");

const layers = [
    document.getElementById("parallax-industrial-bg"),
    document.getElementById("parallax-industrial-building-far"),
    document.getElementById("parallax-industrial-building"),
    document.getElementById("parallax-industrial-foreground")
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

const heroShootFrames = [
    document.getElementById("hero-shoot-frame-1"),
    document.getElementById("hero-shoot-frame-2"),
    document.getElementById("hero-shoot-frame-3"),
    document.getElementById("hero-shoot-frame-4"),
];

const heroRunShootFrames = [
    document.getElementById("hero-run-shoot-frame-1"),
    document.getElementById("hero-run-shoot-frame-2"),
    document.getElementById("hero-run-shoot-frame-3"),
    document.getElementById("hero-run-shoot-frame-4"),
    document.getElementById("hero-run-shoot-frame-5"),
    document.getElementById("hero-run-shoot-frame-6"),
    document.getElementById("hero-run-shoot-frame-7"),
    document.getElementById("hero-run-shoot-frame-8"),
    document.getElementById("hero-run-shoot-frame-9"),
];

const heroJumpShootFrames = [
    document.getElementById("hero-jump-shoot-frame-1"),
    document.getElementById("hero-jump-shoot-frame-2"),
    document.getElementById("hero-jump-shoot-frame-3"),
    document.getElementById("hero-jump-shoot-frame-4"),
    document.getElementById("hero-jump-shoot-frame-5"),
];

/* Destroyer enemy sprites */
const destroyerWalkImg = document.getElementById("destroyer-walk");
const destroyerIdleImg = document.getElementById("destroyer-idle");
const destroyerShotImg = document.getElementById("destroyer-shot");
const destroyerDeadImg = document.getElementById("destroyer-dead");
const DESTROYER_WALK_FRAMES = 8;
const DESTROYER_IDLE_FRAMES = 5;
const DESTROYER_SHOT_FRAMES = 8;
const DESTROYER_DEAD_FRAMES = 7;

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

let projectiles = [];
let firePressedLastFrame = false;

let destroyerProjectiles = [];

let heroDying = false;
let heroDeathStartTime = null;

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
let distanceFromFloor = 0;
let nearestFloorHeight = -59;
let newJumpPress = false;
let attackCompleted = false;

/* Destroyer enemies state */
let destroyers = [];

let hero = {
    spriteWidth: 100,
    spriteHeight: 59,
    levelX: 140,
    levelY: 480-32-59,
    renderX: 100,
    renderY: 480-32-59,
    velocityY: 0,
}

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
    initDestroyers();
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
    heroDying = false;
    heroDeathStartTime = null;
}

let initDestroyers = function() {
    destroyers = [];
    const baseLevel = levels[0];
    const enemyWidth = Math.round(96 * 1.1);
    const enemyHeight = Math.round(64 * 1.1);

    const spawnDestroyerOnSegment = function(rowIndex, startCol, endCol, initialDirection) {
        const platformY = rowIndex * TILE_SIZE;
        const platformStartX = startCol * TILE_SIZE;
        const platformEndX = (endCol + 1) * TILE_SIZE;

        destroyers.push({
            spriteWidth: enemyWidth,
            spriteHeight: enemyHeight,
            levelX: platformStartX,
            levelY: platformY - enemyHeight,
            leftBound: platformStartX,
            rightBound: platformEndX - enemyWidth,
            speed: 70,
            direction: initialDirection,      // 1 = right, -1 = left
            state: "walk",     // "walk", "idle", "shoot", "dying", "dead"
            nextStateTime: 0,  // generic state timer
            deathStartTime: null,
            pendingTurnDirection: null,
            activated: false,
        });
    };

    // Original "1,1,1,1,1,1,3" platform: keep one central destroyer
    (function() {
        const pattern = [1,1,1,1,1,1,3];
        let platformInfo = null;
        for (let rowIndex = 0; rowIndex < baseLevel.length; rowIndex++) {
            const row = baseLevel[rowIndex];
            for (let col = 0; col <= row.length - pattern.length; col++) {
                let matches = true;
                for (let k = 0; k < pattern.length; k++) {
                    if (row[col + k] !== pattern[k]) {
                        matches = false;
                        break;
                    }
                }
                if (matches) {
                    platformInfo = {
                        rowIndex: rowIndex,
                        startCol: col,
                        endCol: col + pattern.length - 1,
                    };
                    break;
                }
            }
            if (platformInfo) break;
        }
        if (platformInfo) {
            spawnDestroyerOnSegment(
                platformInfo.rowIndex,
                platformInfo.startCol,
                platformInfo.endCol,
                1
            );
        }
    })();

    // Two destroyers on "1,1,1,1,2,3,4,5,4,3,2,1,1,1,1"
    (function() {
        const pattern = [1,1,1,1,2,3,4,5,4,3,2,1,1,1,1];
        let info = null;
        for (let rowIndex = 0; rowIndex < baseLevel.length; rowIndex++) {
            const row = baseLevel[rowIndex];
            for (let col = 0; col <= row.length - pattern.length; col++) {
                let matches = true;
                for (let k = 0; k < pattern.length; k++) {
                    if (row[col + k] !== pattern[k]) {
                        matches = false;
                        break;
                    }
                }
                if (matches) {
                    info = { rowIndex, startCol: col };
                    break;
                }
            }
            if (info) break;
        }
        if (info) {
            const leftStart = info.startCol;
            const leftEnd = info.startCol + 4;  // "1,1,1,1,2"
            const rightStart = info.startCol + 10; // "2,1,1,1,1"
            const rightEnd = info.startCol + 14;

            spawnDestroyerOnSegment(info.rowIndex, leftStart, leftEnd, 1);
            spawnDestroyerOnSegment(info.rowIndex, rightStart, rightEnd, -1);
        }
    })();

    // One destroyer at the end of the level on "1,1,1,1,1,1,1,1,1,1,1,1,1"
    (function() {
        const pattern = [1,1,1,1,1,1,1,1,1,1,1,1,1];
        let info = null;
        for (let rowIndex = 0; rowIndex < baseLevel.length; rowIndex++) {
            const row = baseLevel[rowIndex];
            for (let col = 0; col <= row.length - pattern.length; col++) {
                let matches = true;
                for (let k = 0; k < pattern.length; k++) {
                    if (row[col + k] !== pattern[k]) {
                        matches = false;
                        break;
                    }
                }
                if (matches) {
                    info = {
                        rowIndex,
                        startCol: col,
                        endCol: col + pattern.length - 1,
                    };
                    break;
                }
            }
            if (info) break;
        }
        if (info) {
            spawnDestroyerOnSegment(
                info.rowIndex,
                info.startCol,
                info.endCol,
                -1
            );
        }
    })();
}

/* Title / Menu Screen */
let titleScreenLoop = function(now, oldTime) {
    let sx=0;
    let sy=0;
    let swidth=384;
    let sheight=224;
    context.drawImage(titleScreen, sx, sy, swidth, sheight, 0, 0, 816, 480);
    context.font = "75px 'Orbitron', sans-serif";
    context.fillStyle = "rgb(242,131,28)";
    context.fillText("RomperBot 9000", 45, 140);
    context.font = "60px 'Orbitron', sans-serif";
    context.fillStyle = "rgb(255, 247, 227, " + 
        (0.75+0.15*Math.cos(2*3.1415*(Math.round(now - oldTime)/1000))) + ")";
    context.fillText("Press Enter", 220, 260);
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
    context.font = "90px 'Orbitron', sans-serif";
    context.fillStyle = "red";
    context.fillText("Game Over", 130, 140);
    context.font = "60px 'Orbitron', sans-serif";
    context.fillStyle = "rgb(255, 247, 227, " + 
        (0.50+0.10*Math.cos(2*3.1415*(Math.round(now - oldTime)/1000))) + ")";
    context.fillText("Press ESC to Exit", 130, 260);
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
    context.font = "70px 'Orbitron', sans-serif";
    context.fillStyle = "#4BB543";
    context.fillText("Level Complete", 97, 140);
    context.font = "60px 'Orbitron', sans-serif";
    context.fillStyle = "white";
    const zeroPad = (num, places) => String(num).padStart(places, '0');
    context.fillText("Score: " + zeroPad(points, 5) + " Pts", 130, 220);
    context.font = "50px 'Orbitron', sans-serif";
    context.fillStyle = "rgb(255, 247, 227, " + 
        (0.50+0.10*Math.cos(2*3.1415*(Math.round(now - oldTime)/1000))) + ")";
    context.fillText("Press ESC to Exit", 165, 290);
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

/* Draw a single frame from the Destroyer walk spritesheet */
let drawDestroyerWalkFrame = function(frameIndex, x, y, width, height, facingRight) {
    if (!destroyerWalkImg) return;

    const totalWidth = destroyerWalkImg.width || 1024;
    const totalHeight = destroyerWalkImg.height || 128;
    const frameWidth = totalWidth / DESTROYER_WALK_FRAMES;
    const frameHeight = totalHeight;

    const sx = frameIndex * frameWidth;
    const sy = 0;

    if (facingRight) {
        context.drawImage(
            destroyerWalkImg,
            sx, sy, frameWidth, frameHeight,
            x, y, width, height
        );
    } else {
        context.save();
        context.translate(x + width, y);
        context.scale(-1, 1);
        context.drawImage(
            destroyerWalkImg,
            sx, sy, frameWidth, frameHeight,
            0, 0, width, height
        );
        context.restore();
    }
}

/* Draw a single frame from the Destroyer idle spritesheet */
let drawDestroyerIdleFrame = function(frameIndex, x, y, width, height, facingRight) {
    if (!destroyerIdleImg) return;

    const totalWidth = destroyerIdleImg.width || 1024;
    const totalHeight = destroyerIdleImg.height || 128;
    const frameWidth = totalWidth / DESTROYER_IDLE_FRAMES;
    const frameHeight = totalHeight;

    const sx = frameIndex * frameWidth;
    const sy = 0;

    if (facingRight) {
        context.drawImage(
            destroyerIdleImg,
            sx, sy, frameWidth, frameHeight,
            x, y, width, height
        );
    } else {
        context.save();
        context.translate(x + width, y);
        context.scale(-1, 1);
        context.drawImage(
            destroyerIdleImg,
            sx, sy, frameWidth, frameHeight,
            0, 0, width, height
        );
        context.restore();
    }
}

/* Draw a single frame from the Destroyer shooting spritesheet */
let drawDestroyerShotFrame = function(frameIndex, x, y, width, height, facingRight) {
    if (!destroyerShotImg) return;

    const totalWidth = destroyerShotImg.width || 1024;
    const totalHeight = destroyerShotImg.height || 128;
    const frameWidth = totalWidth / DESTROYER_SHOT_FRAMES;
    const frameHeight = totalHeight;

    const sx = frameIndex * frameWidth;
    const sy = 0;

    if (facingRight) {
        context.drawImage(
            destroyerShotImg,
            sx, sy, frameWidth, frameHeight,
            x, y, width, height
        );
    } else {
        context.save();
        context.translate(x + width, y);
        context.scale(-1, 1);
        context.drawImage(
            destroyerShotImg,
            sx, sy, frameWidth, frameHeight,
            0, 0, width, height
        );
        context.restore();
    }
}

/* Draw a single frame from the Destroyer death spritesheet */
let drawDestroyerDeadFrame = function(frameIndex, x, y, width, height, facingRight) {
    if (!destroyerDeadImg) return;

    const totalWidth = destroyerDeadImg.width || 1024;
    const totalHeight = destroyerDeadImg.height || 128;
    const frameWidth = totalWidth / DESTROYER_DEAD_FRAMES;
    const frameHeight = totalHeight;

    const clampedIndex = Math.min(frameIndex, DESTROYER_DEAD_FRAMES - 1);
    const sx = clampedIndex * frameWidth;
    const sy = 0;

    if (facingRight) {
        context.drawImage(
            destroyerDeadImg,
            sx, sy, frameWidth, frameHeight,
            x, y, width, height
        );
    } else {
        context.save();
        context.translate(x + width, y);
        context.scale(-1, 1);
        context.drawImage(
            destroyerDeadImg,
            sx, sy, frameWidth, frameHeight,
            0, 0, width, height
        );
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
        const layerImg = layers[i];

        if (i === 0) {
            // Static background
            context.drawImage(layerImg, 0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
            // Dark bar along the bottom of the background
            context.fillStyle = "#19281f";
            context.fillRect(0, SCREEN_HEIGHT - 30, SCREEN_WIDTH, 30);
        } else {
            const layerWidth = layerImg.width || SCREEN_WIDTH;
            const layerHeight = layerImg.height || SCREEN_HEIGHT;

            // Parallax scroll based on hero position (no direction flipping)
            const parallax = 0.0050 * scrollX * Math.pow(2, i);

            // Horizontal tile offset, wrapped within one image width
            let offset = -(parallax % layerWidth);
            if (offset > 0) {
                offset -= layerWidth;
            }

            // Foreground anchored to the bottom; others span full height
            const destHeight = (i === layers.length - 1) ? SCREEN_HEIGHT * 0.65 : SCREEN_HEIGHT;
            const destY = (i === layers.length - 1) ? SCREEN_HEIGHT - destHeight : 0;

            // Tile the full image horizontally so it always covers the screen
            for (let x = offset; x < SCREEN_WIDTH; x += layerWidth) {
                context.drawImage(layerImg, 0, 0, layerWidth, layerHeight,
                    x, destY, layerWidth, destHeight);
            }
        }
    }

    drawLevelTiles(currentLevel, currentLevel[0].length, currentLevel.length, scrollX);

    /* Destroyer enemies movement and rendering */
    for (let di = 0; di < destroyers.length; di++) {
        const destroyer = destroyers[di];
        const now = Date.now();

        const enemyRenderX = destroyer.levelX - scrollX;
        const enemyRenderY = destroyer.levelY;

        // Activate shooting logic only once the Destroyer is on screen
        if (!destroyer.activated &&
            enemyRenderX + destroyer.spriteWidth > 0 &&
            enemyRenderX < SCREEN_WIDTH) {
            destroyer.activated = true;
        }

        if (destroyer.state === "walk") {
            destroyer.levelX += destroyer.speed * interval * destroyer.direction;

            if (destroyer.levelX <= destroyer.leftBound) {
                destroyer.levelX = destroyer.leftBound;
                if (destroyer.activated) {
                    destroyer.state = "shoot";
                    destroyer.nextStateTime = now + 550;
                    destroyer.pendingTurnDirection = 1;
                } else {
                    // Just turn around off-screen without shooting
                    destroyer.direction = 1;
                }
            } else if (destroyer.levelX >= destroyer.rightBound) {
                destroyer.levelX = destroyer.rightBound;
                if (destroyer.activated) {
                    destroyer.state = "shoot";
                    destroyer.nextStateTime = now + 550;
                    destroyer.pendingTurnDirection = -1;
                } else {
                    // Just turn around off-screen without shooting
                    destroyer.direction = -1;
                }
            }
        } else if (destroyer.state === "idle") {
            if (now >= destroyer.nextStateTime) {
                destroyer.state = "walk";
                if (destroyer.pendingTurnDirection !== null) {
                    destroyer.direction = destroyer.pendingTurnDirection;
                    destroyer.pendingTurnDirection = null;
                }
            }
        } else if (destroyer.state === "shoot") {
            if (now >= destroyer.nextStateTime) {
                // Fire a single projectile at the end of the shoot animation
                const dir = destroyer.direction;
                const projSpeed = 260;
                destroyerProjectiles.push({
                    x: destroyer.levelX + (dir === 1 ? destroyer.spriteWidth : 0) + dir * 8,
                    y: destroyer.levelY + destroyer.spriteHeight * 0.55,
                    vx: projSpeed * dir,
                });
                destroyer.state = "idle";
                destroyer.nextStateTime = now + 800;
            }
        } else if (destroyer.state === "dying") {
            const elapsed = now - (destroyer.deathStartTime || now);
            const deathFrameIndex = Math.floor(elapsed / 120);
            if (deathFrameIndex >= DESTROYER_DEAD_FRAMES) {
                destroyer.state = "dead";
            }
        }

        if (destroyer.state === "walk") {
            const walkFrameIndex = Math.floor(((Date.now()) / 100) % DESTROYER_WALK_FRAMES);
            drawDestroyerWalkFrame(
                walkFrameIndex,
                enemyRenderX,
                enemyRenderY,
                destroyer.spriteWidth,
                destroyer.spriteHeight,
                destroyer.direction === 1
            );
        } else if (destroyer.state === "shoot") {
            const shotFrameIndex = Math.floor(((Date.now()) / 90) % DESTROYER_SHOT_FRAMES);
            drawDestroyerShotFrame(
                shotFrameIndex,
                enemyRenderX,
                enemyRenderY,
                destroyer.spriteWidth,
                destroyer.spriteHeight,
                destroyer.direction === 1
            );
        } else if (destroyer.state === "idle") {
            const idleFrameIndex = Math.floor(((Date.now()) / 140) % DESTROYER_IDLE_FRAMES);
            drawDestroyerIdleFrame(
                idleFrameIndex,
                enemyRenderX,
                enemyRenderY,
                destroyer.spriteWidth,
                destroyer.spriteHeight,
                destroyer.direction === 1
            );
        } else if (destroyer.state === "dying" || destroyer.state === "dead") {
            const elapsed = now - (destroyer.deathStartTime || now);
            const deathFrameIndex = Math.floor(elapsed / 120);
            drawDestroyerDeadFrame(
                deathFrameIndex,
                enemyRenderX,
                enemyRenderY,
                destroyer.spriteWidth,
                destroyer.spriteHeight,
                destroyer.direction === 1
            );
        }
    }

    /* Draw Hero */
    if (heroDying) {
        const elapsed = Date.now() - (heroDeathStartTime || Date.now());
        let deadFrameIndex = Math.floor((elapsed / 120) % heroDeadFrames.length);
        if (deadFrameIndex >= heroDeadFrames.length) {
            deadFrameIndex = heroDeadFrames.length - 1;
        }
        const frameImage = heroDeadFrames[deadFrameIndex];
        drawHeroFrameImage(frameImage, hero.renderX, hero.renderY,
            hero.spriteWidth, hero.spriteHeight, heroDirection === 1);
    } else {
        const isShooting = !!pressedKeys["70"]; // F key

        // Peak jump: hold the last frame when at the top of the jump (using new jump frames)
        if ((heroAnimationIndex === 4 || heroAnimationIndex === 5) && heroJumping) {
            let jumpFrameIndex = Math.floor((((Date.now()-resetAnimationTime)/100) % heroJumpFrames.length));
            if (jumpFrameIndex === heroJumpFrames.length - 1) heroPeakJumping = true;
        }

        // Choose animation frames based on movement state and shooting
        if (heroAnimationIndex === 2 || heroAnimationIndex === 3) {
            // Running
            if (isShooting) {
                const idx = Math.floor((((Date.now()-resetAnimationTime)/100) % heroRunShootFrames.length));
                const frameImage = heroRunShootFrames[idx];
                drawHeroFrameImage(frameImage, hero.renderX, hero.renderY,
                    hero.spriteWidth, hero.spriteHeight, heroDirection === 1);
            } else {
                const runFrameIndex = Math.floor((((Date.now()-resetAnimationTime)/100) % 
                    heroRunFrames.length));
                const frameImage = heroRunFrames[runFrameIndex];
                drawHeroFrameImage(frameImage, hero.renderX, hero.renderY,
                    hero.spriteWidth, hero.spriteHeight, heroDirection === 1);
            }
        } else if (heroAnimationIndex === 0 || heroAnimationIndex === 1) {
            // Idle
            if (isShooting) {
                const idx = Math.floor((((Date.now()-resetAnimationTime)/120) % heroShootFrames.length));
                const frameImage = heroShootFrames[idx];
                drawHeroFrameImage(frameImage, hero.renderX, hero.renderY,
                    hero.spriteWidth, hero.spriteHeight, heroDirection === 1);
            } else {
                const idleFrameIndex = Math.floor((((Date.now()-resetAnimationTime)/100) % 
                    heroIdleFrames.length));
                const frameImage = heroIdleFrames[idleFrameIndex];
                drawHeroFrameImage(frameImage, hero.renderX, hero.renderY,
                    hero.spriteWidth, hero.spriteHeight, heroDirection === 1);
            }
        } else if (heroAnimationIndex === 4 || heroAnimationIndex === 5) {
            // Jumping
            if (isShooting) {
                const idx = heroPeakJumping
                    ? heroJumpShootFrames.length - 1
                    : Math.floor((((Date.now()-resetAnimationTime)/120) % heroJumpShootFrames.length));
                const frameImage = heroJumpShootFrames[idx];
                drawHeroFrameImage(frameImage, hero.renderX, hero.renderY,
                    hero.spriteWidth, hero.spriteHeight, heroDirection === 1);
            } else {
                let jumpFrameIndex = heroPeakJumping
                    ? heroJumpFrames.length - 1
                    : Math.floor((((Date.now()-resetAnimationTime)/100) % heroJumpFrames.length));
                const frameImage = heroJumpFrames[jumpFrameIndex];
                drawHeroFrameImage(frameImage, hero.renderX, hero.renderY,
                    hero.spriteWidth, hero.spriteHeight, heroDirection === 1);
            }
        }
    }

    let collisions = checkSpriteTileCollisions({
        levelX: hero.levelX+25,
        levelY: hero.levelY,
        spriteWidth: 50,
        spriteHeight: hero.spriteHeight
    }, currentLevel);

    if (!heroDying) {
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
    }

    /* Physics */
    if (!heroDying) {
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
    }

    /* Projectiles */
    if (!heroDying) {
        const firePressed = !!pressedKeys["70"]; // F key
        if (firePressed && !firePressedLastFrame) {
            const projSpeed = 400;
            const dir = heroDirection === 1 ? 1 : -1;
            projectiles.push({
                x: hero.levelX + hero.spriteWidth / 2 + dir * 10,
                y: hero.levelY + hero.spriteHeight / 2,
                vx: projSpeed * dir,
            });
        }
        firePressedLastFrame = firePressed;
    }

    // Update and draw projectiles
    context.fillStyle = "rgb(255, 230, 90)";
    for (let i = projectiles.length - 1; i >= 0; i--) {
        const p = projectiles[i];
        p.x += p.vx * interval;

        // Check collision with Destroyers (while alive)
        if (destroyers.length > 0) {
            const projRadius = 5;
            const projBox = {
                x: p.x - projRadius,
                y: p.y - projRadius,
                w: projRadius * 2,
                h: projRadius * 2,
            };

            let projectileConsumed = false;
            for (let di = 0; di < destroyers.length; di++) {
                const d = destroyers[di];
                if (!(d.state === "walk" || d.state === "idle" || d.state === "shoot")) {
                    continue;
                }
                const destroyerBox = {
                    x: d.levelX + 40,
                    y: d.levelY + 24,
                    w: d.spriteWidth - 80,
                    h: d.spriteHeight - 48,
                };

                const hit =
                    projBox.x < destroyerBox.x + destroyerBox.w &&
                    projBox.x + projBox.w > destroyerBox.x &&
                    projBox.y < destroyerBox.y + destroyerBox.h &&
                    projBox.y + projBox.h > destroyerBox.y;

                if (hit) {
                    d.state = "dying";
                    d.deathStartTime = Date.now();
                    points += 5000;
                    projectiles.splice(i, 1);
                    projectileConsumed = true;
                    break;
                }
            }
            if (projectileConsumed) {
                continue;
            }
        }

        const renderX = p.x - scrollX;
        const renderY = p.y;

        context.beginPath();
        context.arc(renderX, renderY, 5, 0, 2 * Math.PI);
        context.fill();

        // Remove if far off the level or off screen horizontally
        if (p.x < -100 || p.x > currentLevel[0].length * TILE_SIZE + 100) {
            projectiles.splice(i, 1);
        }
    }

    // Destroyer projectiles (light-blue, smaller)
    context.fillStyle = "rgb(170, 230, 255)";
    for (let i = destroyerProjectiles.length - 1; i >= 0; i--) {
        const p = destroyerProjectiles[i];
        p.x += p.vx * interval;

        const projRadius = 3;
        const renderX = p.x - scrollX;
        const renderY = p.y;

        context.beginPath();
        context.arc(renderX, renderY, projRadius, 0, 2 * Math.PI);
        context.fill();

        // Hero collision with Destroyer projectile
        if (!gameOver && !heroDying) {
            const heroMarginX = 20;
            const heroMarginY = 16;
            const heroBox = {
                x: hero.levelX + heroMarginX,
                y: hero.levelY + heroMarginY,
                w: hero.spriteWidth - heroMarginX * 2,
                h: hero.spriteHeight - heroMarginY * 2,
            };
            const projBox = {
                x: p.x - projRadius,
                y: p.y - projRadius,
                w: projRadius * 2,
                h: projRadius * 2,
            };
            const hit =
                heroBox.x < projBox.x + projBox.w &&
                heroBox.x + heroBox.w > projBox.x &&
                heroBox.y < projBox.y + projBox.h &&
                heroBox.y + heroBox.h > projBox.y;
            if (hit) {
                heroDying = true;
                heroDeathStartTime = Date.now();
                destroyerProjectiles.splice(i, 1);
                continue;
            }
        }

        // Remove if far off the level or off-screen horizontally
        if (p.x < -100 || p.x > currentLevel[0].length * TILE_SIZE + 100) {
            destroyerProjectiles.splice(i, 1);
        }
    }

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

    /* Hero vs. Destroyer collision -> Game Over (only while any Destroyer is alive and the hero not already dying) */
    if (!gameOver && !heroDying && destroyers.length > 0) {
        const heroMarginX = 34;
        const heroMarginY = 22;
        const destroyerMarginX = 40;
        const destroyerMarginY = 22;

        const heroBox = {
            x: hero.levelX + heroMarginX,
            y: hero.levelY + heroMarginY,
            w: hero.spriteWidth - heroMarginX * 2,
            h: hero.spriteHeight - heroMarginY * 2,
        };

        for (let di = 0; di < destroyers.length; di++) {
            const d = destroyers[di];
            if (d.state === "dying" || d.state === "dead") continue;

            const destroyerBox = {
                x: d.levelX + destroyerMarginX,
                y: d.levelY + destroyerMarginY,
                w: d.spriteWidth - destroyerMarginX * 2,
                h: d.spriteHeight - destroyerMarginY * 2,
            };

            const overlap =
                heroBox.x < destroyerBox.x + destroyerBox.w &&
                heroBox.x + heroBox.w > destroyerBox.x &&
                heroBox.y < destroyerBox.y + destroyerBox.h &&
                heroBox.y + heroBox.h > destroyerBox.y;

            if (overlap) {
                gameOver = true;
                gameStarted = false;
                break;
            }
        }
    }

    jumpPressedLastFrame = pressedKeys["87"];
    previousHeroAnimationIndex = heroAnimationIndex;

    if (heroDying) {
        const elapsedDeath = Date.now() - (heroDeathStartTime || Date.now());
        if (elapsedDeath > 1000) {
            gameOver = true;
            gameStarted = false;
            heroDying = false;
        }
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
initDestroyers();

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
        context.font = "28px 'Orbitron', sans-serif";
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