let playerX = 200;
let playerY = 350;
let playerSize = 40;
let blocks = [];
let score = 0;

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(30);

  if (keyIsDown(LEFT_ARROW)) {
    playerX -= 5;
  }
  if (keyIsDown(RIGHT_ARROW)) {
    playerX += 5;
  }

  // Spawn blocks every 60 frames
  if (frameCount % 60 === 0) {
    blocks.push({
      x: random(width),
      y: 0,
      size: 30
    });
  }

  // Move and draw blocks
  for (let block of blocks) {
    block.y += 4;
    rect(block.x, block.y, block.size, block.size);
  }

  // Draw player
  rect(playerX, playerY, playerSize, playerSize);

  // Collision detection
  for (let block of blocks) {
    if (
      playerX < block.x + block.size &&
      playerX + playerSize > block.x &&
      playerY < block.y + block.size &&
      playerY + playerSize > block.y
    ) {
      textSize(40);
      text("Game Over", 100, 200);
      noLoop();
    }
  }

  // Score
  score++;
  textSize(20);
  fill(255);
  text("Score: " + score, 10, 25);
}