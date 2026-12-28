// board
let board;
let boardWidth = 360;
let boardHeight = 640;
let context;
// let birdImg;
let birdImgs = [];
let birdImgsIndex = 0;

// bird
let birdWidth = 34; // width/height ration = 408/228 = 17/12
let birdHeight = 24;
let birdX = boardWidth / 8;
let birdY = boardHeight /2;

let bird = {
    x : birdX,
    y : birdY,
    width: birdWidth,
    height: birdHeight
};

// pipes
 let pipeArray = [];
 let pipeWidth = 64; // width/height ratio = 364/3072 = 1/8
 let pipeHeight = 512;
 let pipeX = boardWidth;
 let pipeY = 0;
 

 let topPipeImg;
 let bottomPipeImg;

 // physics
 let velocityX = -2; // pipes moving left speed
 let velocityY = 0 // bird jump speed
 let gravity = 0.4

 let gameOver = false;
 let score = 0;

 let wingSound = new Audio("./sound/sfx_wing.wav");
 let hitSound = new Audio("./sound/sfx_hit.wav");
 let bgm = new Audio("./sound/bgm_mario.mp3")
bgm.loop = true;

window.onload = function() {
    board = document.getElementById("board");
    board.height = boardHeight;
    board.width = boardWidth;
    context = board.getContext("2d"); // used for  drawing on the board

    // // draw flappy bird 
    // context.fillStyle = "green";
    // context.fillRect(bird.x, bird.y, bird.width, bird.height);

    // // load image
    // birdImg = new Image();
    // birdImg.onload = function() {
    //     context.drawImage(birdImg, bird.x, bird.y, bird.width, bird.height);
    // }
    // birdImg.src = "./images/flappybird.png";

    for (let i = 0; i < 4; i++) {
        let birdImg = new Image();
        birdImg.src = `./images/flappybird${i}.png`;
        birdImgs.push(birdImg);
    }

    topPipeImg = new Image();
    topPipeImg.src = "./images/toppipe.png";

    bottomPipeImg = new Image();
    bottomPipeImg.src = "./images/bottompipe.png";

    requestAnimationFrame(update);
    setInterval(placePipes, 1500); // every 1.5 seconds
    setInterval(animateBird, 100); // every 1/10 second
    document.addEventListener("keydown",moveBird);
    bgm.play();
}


function update() {
    requestAnimationFrame(update);
    if (gameOver) {
        return;
    }
    context.clearRect(0, 0, board.width, board.height)

    // bird 
    velocityY += gravity;
    // bird.y += velocityY;
    bird.y = Math.max(bird.y + velocityY , 0); // apply gravity to current bird.y , limit the bird.y to top of the canvas
    // context.drawImage(birdImg, bird.x, bird.y, bird.width, bird.height);
    context.drawImage(birdImgs[birdImgsIndex], bird.x, bird.y, bird.width, bird.height);
    // birdImgsIndex++; // Increment  to next frame
    // birdImgsIndex %= birdImgs.length // circle back with modules , max frames is 4

    if (bird.y > board.height) {
        gameOver = true;
        bgm.pause();
    }

    // pipes
    for (let i = 0; i < pipeArray.length; i++) {
        let pipe = pipeArray[i];
        pipe.x += velocityX;
        context.drawImage(pipe.img, pipe.x, pipe.y, pipe.width, pipe.height);
        
        if (!pipe.passed && bird.x > pipe.x + pipe.width) {
            score += 0.5; // 0.5 because there are 2 pipes! so 0.5*2 = 1, 1 for each set of pipes
            pipe.passed = true;
        }

        if (detectCollision(bird, pipe)) {
            hitSound.play();
            gameOver = true;
        }
    }

    // clear pipes 
    while (pipeArray.length > 0 && pipeArray[0].x < -pipeWidth) {
        pipeArray.shift(); // removes first element from the arrawy
    }

    // score
         context.fillStyle = "white";
        context.font= "45px san-serif";
        context.fillText(score,5,45)


    if (gameOver) {
        context.fillText("GAMEOVER",5, 90);
        bgm.pause();
        bgm.currentTime = 0;
    }
}

function animateBird() {
    birdImgsIndex++; // Increment  to next frame
    birdImgsIndex %= birdImgs.length // circle back with modules , max frames is 4
}

function placePipes() {
    if (gameOver) {
        return;
    }

    //(0-1) * pipeHeight/2
    // 0 -> 128 (pipeHeight /4)
    // 1 -> 128 -256 (pipeHeight - pipeHeight/2) = -3/4 * pipeHeight
    let randomPipeY = pipeY - pipeHeight/4 - Math.random()*(pipeHeight/2);
    let openingSpace = board.height/4;

    let topPipe = {
        img : topPipeImg,
        x : pipeX,
        y: randomPipeY,
        width: pipeWidth,
        height: pipeHeight,
        passed: false
    }

    pipeArray.push(topPipe);

    let bottomPipe = {
        img: bottomPipeImg,
        x: pipeX,
        y: randomPipeY + pipeHeight + openingSpace,
        width : pipeWidth,
        height: pipeHeight,
        passed: false
    }
    pipeArray.push(bottomPipe);
}

function moveBird(e) {
    if (e.code == "Space" || e.code == "ArrowUp" || e.code == "KeyX") {
        if (bgm.paused) {
            bgm.play();
        }

        wingSound.play();
        // jump 
        velocityY = -6;

        //reset
        if (gameOver) {
            bird.y = birdY;
            pipeArray = [];
            score = 0;
            gameOver = false;
        }

    }
}

function detectCollision(a,b) {
    return a.x < b.x + b.width &&
           a.x + a.width > b.x && 
           a.y < b.y + b.height && 
           a.y + a.height > b.y;
}