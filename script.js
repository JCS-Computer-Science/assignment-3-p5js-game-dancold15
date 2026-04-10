let playerX = 200;
let playerY = 350;
let playerSize = 40;

let blocks = [];
let score = 0;

let gameState = "start"; 

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(30);

  if (gameState === "start") {
    drawStartScreen();
  }

  else if (gameState === "play") {
    playGame();
  }

  else if (gameState === "gameover") {
    drawGameOver();
  }
}


function playGame() {
  if (keyIsDown(LEFT_ARROW)) {
    playerX -= 6;
  }

  if (keyIsDown(RIGHT_ARROW)) {
    playerX += 6;
  }

  playerX = constrain(playerX, 0, width - playerSize);
  fill(255);
  rect(playerX, playerY, playerSize, playerSize);


  if (frameCount % 30 === 0) {
    blocks.push({
      x: random(width),
      y: 0,
      size: 30
    });
  }

  for (let block of blocks) {
    block.y += 5;
    fill(255, 0, 0);
    rect(block.x, block.y, block.size, block.size);

    if (
      playerX < block.x + block.size &&
      playerX + playerSize > block.x &&
      playerY < block.y + block.size &&
      playerY + playerSize > block.y
    ) {
      gameState = "gameover";
    }
  }

  score++;
  fill(255);
  textSize(20);
  text("Score: " + score, 10, 25);
}

function drawStartScreen() {
  fill(255);
  textAlign(CENTER);

  textSize(40);
  text("Dodge Game", width / 2, 150);

  textSize(20);
  text("Press SPACE", width / 2, 220);
}

function drawGameOver() {
  fill(255);
  textAlign(CENTER);

  textSize(40);
  text("Game Over", width / 2, 160);

  textSize(20);
  text("Score: " + score, width / 2, 210);

  text("Press R to Restart", width / 2, 250);
}

function keyPressed() {

  if (gameState === "start" && key === " ") {
    gameState = "play";
  }

  if (gameState === "gameover" && (key === "r" || key === "R")) {
    restartGame();
  }
}

function restartGame() {
  blocks = [];
  score = 0;
  playerX = 200;
  gameState = "play";
}