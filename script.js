const canvas = document.getElementById("pong");
const ctx = canvas.getContext("2d");

const paddleWidth = 10, paddleHeight = 100;
const player = { x: 10, y: canvas.height / 2 - paddleHeight / 2, dy: 8 };
const computer = { x: canvas.width - paddleWidth - 10, y: canvas.height / 2 - paddleHeight / 2, dy: 5 };
const ball = { x: canvas.width / 2, y: canvas.height / 2, radius: 8, speed: 5, dx: 5, dy: 5 };

let playerScore = 0;
let computerScore = 0;
let aiDifficulty = 0.09;
let gameRunning = false;

// ปุ่มควบคุม
document.getElementById("upBtn").addEventListener("mousedown", () => playerMove(-1));
document.getElementById("downBtn").addEventListener("mousedown", () => playerMove(1));
document.getElementById("restartBtn").addEventListener("click", restartGame);
document.getElementById("homeBtn").addEventListener("click", goHome);

// ฟังก์ชันเริ่มเกม
function startGame(level) {
  document.getElementById("menu").style.display = "none";
  canvas.style.display = "block";
  document.getElementById("controls").style.display = "flex";
  gameRunning = true;

  if (level === 'easy') aiDifficulty = 0.04;
  else if (level === 'medium') aiDifficulty = 0.09;
  else if (level === 'hard') aiDifficulty = 0.18;
}

function playerMove(dir) {
  player.y += dir * player.dy;
  player.y = Math.max(Math.min(player.y, canvas.height - paddleHeight), 0);
}

// ควบคุมด้วยคีย์บอร์ด
document.addEventListener("keydown", e => {
  if (e.key === "ArrowUp") playerMove(-1);
  if (e.key === "ArrowDown") playerMove(1);
});

function drawRect(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function drawCircle(x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.closePath();
  ctx.fill();
}

function drawText(text, x, y, color) {
  ctx.fillStyle = color;
  ctx.font = "32px Arial";
  ctx.fillText(text, x, y);
}

function resetBall() {
  ball.x = canvas.width / 2;
  ball.y = canvas.height / 2;
  ball.dx = -ball.dx;
  ball.speed = 5;
}

function collision(b, p) {
  return b.x - b.radius < p.x + paddleWidth &&
         b.x + b.radius > p.x &&
         b.y - b.radius < p.y + paddleHeight &&
         b.y + b.radius > p.y;
}

function update() {
  if (!gameRunning) return;

  ball.x += ball.dx;
  ball.y += ball.dy;

  if (ball.y + ball.radius > canvas.height || ball.y - ball.radius < 0) {
    ball.dy *= -1;
  }

  let playerPaddle = (ball.x < canvas.width / 2) ? player : computer;
  if (collision(ball, playerPaddle)) {
    let collidePoint = (ball.y - (playerPaddle.y + paddleHeight / 2));
    collidePoint = collidePoint / (paddleHeight / 2);
    let angleRad = collidePoint * (Math.PI / 4);
    let direction = (ball.x < canvas.width / 2) ? 1 : -1;
    ball.dx = direction * ball.speed * Math.cos(angleRad);
    ball.dy = ball.speed * Math.sin(angleRad);
    ball.speed += 0.3;
  }

  computer.y += ((ball.y - (computer.y + paddleHeight / 2))) * aiDifficulty;

  if (ball.x - ball.radius < 0) {
    computerScore++;
    resetBall();
  } else if (ball.x + ball.radius > canvas.width) {
    playerScore++;
    resetBall();
  }
}

function render() {
  drawRect(0, 0, canvas.width, canvas.height, "#000");
  drawText(playerScore, canvas.width / 4, 50, "#fff");
  drawText(computerScore, 3 * canvas.width / 4, 50, "#fff");
  drawRect(player.x, player.y, paddleWidth, paddleHeight, "#fff");
  drawRect(computer.x, computer.y, paddleWidth, paddleHeight, "#fff");
  drawCircle(ball.x, ball.y, ball.radius, "#fff");
}

function restartGame() {
  playerScore = 0;
  computerScore = 0;
  player.y = canvas.height / 2 - paddleHeight / 2;
  computer.y = canvas.height / 2 - paddleHeight / 2;
  resetBall();
}

function goHome() {
  gameRunning = false;
  document.getElementById("menu").style.display = "block";
  document.getElementById("controls").style.display = "none";
  canvas.style.display = "none";
  restartGame();
}

function game() {
  update();
  render();
}

setInterval(game, 1000 / 60);
