const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

let bird, pipes, score, isGameOver, animationFrame;

function resetGame() {
  bird = {
    x: 50,
    y: canvas.height / 2,
    w: 24,
    h: 24,
    velocity: 0,
    gravity: 0.35,
    jump: -6.5,
  };
  pipes = [];
  score = 0;
  isGameOver = false;
  document.getElementById("score").innerText = score;

  document.getElementById("overlayTitle").innerText = "Flappy Bird";
  document.getElementById("overlaySubtitle").innerText =
    "Tap screen (mobile) or press Space (desktop) to jump!";
}

function startGame() {
  resetGame();
  document.getElementById("overlay").style.display = "none";
  cancelAnimationFrame(animationFrame);
  loop();
}

function endGame() {
  isGameOver = true;
  cancelAnimationFrame(animationFrame);
  document.getElementById("overlayTitle").innerText = "Game Over!";
  document.getElementById("overlaySubtitle").innerText = `Your score: ${score}`;
  document.getElementById("overlay").style.display = "grid";
}

function drawBird() {
  ctx.fillStyle = "gold";
  ctx.beginPath();
  ctx.arc(bird.x + bird.w / 2, bird.y + bird.h / 2, bird.w / 2, 0, Math.PI * 2);
  ctx.fill();
}

function drawPipes() {
  ctx.fillStyle = "green";
  pipes.forEach(pipe => {
    ctx.fillRect(pipe.x, 0, pipe.w, pipe.top);
    ctx.fillRect(pipe.x, canvas.height - pipe.bottom, pipe.w, pipe.bottom);
  });
}

function loop() {
  animationFrame = requestAnimationFrame(loop);
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Bird physics
  bird.velocity += bird.gravity;
  bird.y += bird.velocity;

  // Add pipes
  if (pipes.length === 0 || pipes[pipes.length - 1].x < canvas.width / 2) {
    let gap = canvas.height / 3;
    let top = Math.random() * (canvas.height - gap - 80) + 40;
    pipes.push({
      x: canvas.width,
      w: 50,
      top: top,
      bottom: canvas.height - top - gap,
    });
  }

  // Move pipes
  pipes.forEach(pipe => (pipe.x -= 2));

  // Remove off-screen pipes and add score
  if (pipes.length && pipes[0].x + pipes[0].w < 0) {
    pipes.shift();
    score++;
    document.getElementById("score").innerText = score;
  }

  // Collisions
  if (bird.y + bird.h > canvas.height || bird.y < 0) {
    endGame();
  }
  pipes.forEach(pipe => {
    if (
      bird.x < pipe.x + pipe.w &&
      bird.x + bird.w > pipe.x &&
      (bird.y < pipe.top || bird.y + bird.h > canvas.height - pipe.bottom)
    ) {
      endGame();
    }
  });

  drawBird();
  drawPipes();
}

// Controls
document.addEventListener("keydown", e => {
  if (e.code === "Space" && !isGameOver) {
    bird.velocity = bird.jump;
  }
});

canvas.addEventListener("click", () => {
  if (!isGameOver) bird.velocity = bird.jump;
});

canvas.addEventListener("touchstart", () => {
  if (!isGameOver) bird.velocity = bird.jump;
});

function startGame() {
  resetGame();
  document.getElementById("overlay").classList.remove("show");
  cancelAnimationFrame(animationFrame);
  loop();
}

function endGame() {
  isGameOver = true;
  cancelAnimationFrame(animationFrame);
  document.getElementById("overlayTitle").innerText = "Game Over!";
  document.getElementById("overlaySubtitle").innerText = `Your score: ${score}`;
  document.getElementById("overlay").classList.add("show");
}
