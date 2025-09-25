// script.js - Laberinto simple con colisiones robustas
document.addEventListener("DOMContentLoaded", () => {
  const maze = document.getElementById("maze");
  const player = document.getElementById("player");
  const goal = document.getElementById("goal");
  const walls = Array.from(document.querySelectorAll(".wall"));
  const message = document.getElementById("message");
  const resetBtn = document.getElementById("resetBtn");
  const movesSpan = document.getElementById("moves");
  const touchButtons = Array.from(document.querySelectorAll(".tbtn"));

  const STEP = 8; // px por movimiento
  let pos = { x: 10, y: 10 };
  const pSize = { w: player.offsetWidth, h: player.offsetHeight };
  let moves = 0;
  let finished = false;

  // Limitar dentro del laberinto (bounds relativos al contenedor)
  function clamp(n, min, max) { return Math.max(min, Math.min(max, n)); }

  function getRect(x, y, w, h) { return { x, y, w, h }; }

  function isColliding(r1, r2) {
    return !(r1.x + r1.w <= r2.x ||
             r1.x >= r2.x + r2.w ||
             r1.y + r1.h <= r2.y ||
             r1.y >= r2.y + r2.h);
  }

  // Obtener rect de pared/goal relativo al contenedor (offsetLeft / offsetTop)
  function getWallRect(el) {
    return { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight };
  }

  function getGoalRect() {
    return { x: goal.offsetLeft, y: goal.offsetTop, w: goal.offsetWidth, h: goal.offsetHeight };
  }

  function tryMove(dx, dy) {
    if (finished) return;
    const mazeW = maze.clientWidth, mazeH = maze.clientHeight;
    let newX = clamp(pos.x + dx, 0, mazeW - pSize.w);
    let newY = clamp(pos.y + dy, 0, mazeH - pSize.h);
    const playerRect = getRect(newX, newY, pSize.w, pSize.h);

    // Chequear colisiones con paredes
    const hit = walls.some(w => isColliding(playerRect, getWallRect(w)));
    if (!hit) {
      pos.x = newX; pos.y = newY;
      player.style.left = pos.x + "px";
      player.style.top = pos.y + "px";
      moves++;
      movesSpan.textContent = `Movimientos: ${moves}`;

      // Chequear meta
      if (isColliding(playerRect, getGoalRect())) {
        finished = true;
        message.textContent = "🎉 ¡Ganaste! Pulsa Reiniciar para jugar otra vez.";
        // efecto visual simple
        goal.style.transform = "scale(1.15)";
        goal.style.transition = "transform 150ms ease";
      } else {
        message.textContent = "Sigue intentando...";
      }
    } else {
      // opcional: pequeño feedback al chocar
      message.textContent = "¡Chocaste con una pared!";
    }
  }

  // Manejo de teclado
  window.addEventListener("keydown", (e) => {
    if (finished) return;
    switch (e.key) {
      case "ArrowUp":
      case "w":
      case "W":
        e.preventDefault(); tryMove(0, -STEP); break;
      case "ArrowDown":
      case "s":
      case "S":
        e.preventDefault(); tryMove(0, STEP); break;
      case "ArrowLeft":
      case "a":
      case "A":
        e.preventDefault(); tryMove(-STEP, 0); break;
      case "ArrowRight":
      case "d":
      case "D":
        e.preventDefault(); tryMove(STEP, 0); break;
    }
  });

  // Controles táctiles
  touchButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const dir = btn.dataset.dir;
      if (dir === "up") tryMove(0, -STEP);
      if (dir === "down") tryMove(0, STEP);
      if (dir === "left") tryMove(-STEP, 0);
      if (dir === "right") tryMove(STEP, 0);
    });
  });

  // Reiniciar
  function resetGame() {
    pos = { x: 10, y: 10 };
    player.style.left = pos.x + "px";
    player.style.top = pos.y + "px";
    moves = 0;
    movesSpan.textContent = `Movimientos: ${moves}`;
    message.textContent = "¡Comienza el juego!";
    finished = false;
    goal.style.transform = "none";
  }
  resetBtn.addEventListener("click", resetGame);

  // Inicializar
  resetGame();
});
