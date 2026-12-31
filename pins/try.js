// A tiny round of Pins to play on the page.
(() => {
  const canvas = document.getElementById('try');
  const note = document.getElementById('try-note');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  const W = 440, H = 600, X = W / 2, Y = 215, R = 112;
  const PIN = 112, HEAD = 33, DEPTH = 20, GAP = 0.235, SPEED = 1500, NEED = 7;
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * scale;
  canvas.height = H * scale;

  const load = (src) => { const i = new Image(); i.src = src; return i; };
  const target = load('/pins/watermelon.webp'), pinArt = load('/pins/pin.webp');

  let turn = 0, stuck, flying, left, over, fall, round = 1, raf = 0, last = 0, visible = true;
  let running = !matchMedia('(prefers-reduced-motion: reduce)').matches;

  function reset() {
    stuck = [0.4, 2.3, 4.5];
    flying = null;
    left = NEED;
    over = 0;
    fall = null;
  }
  const apart = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));

  function drawPin(x, y, angle) {
    // The tip is at x, y and the pin points along its own axis
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(1, -1); // The art points down
    ctx.drawImage(pinArt, -HEAD / 2, -PIN, HEAD, PIN);
    ctx.restore();
  }

  function draw() {
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, W, H);
    for (const a of stuck) {
      const t = a + turn, d = R - DEPTH;
      drawPin(X + Math.cos(t) * d, Y + Math.sin(t) * d, t - Math.PI / 2);
    }
    if (flying !== null) drawPin(X, flying, 0);
    if (fall) drawPin(fall.x, fall.y, fall.a);
    ctx.save();
    ctx.translate(X, Y);
    ctx.rotate(turn);
    ctx.drawImage(target, -R - 2, -R - 2, 2 * R + 4, 2 * R + 4);
    ctx.restore();
    if (left > 0 && flying === null && !over) drawPin(X, H - PIN - 14, 0);
    ctx.fillStyle = '#ffd84d';
    for (let i = 0; i < left; i++) {
      ctx.beginPath();
      ctx.arc(22, H - 22 - i * 18, 5, 0, 7);
      ctx.fill();
    }
  }

  function step(dt) {
    if (over) {
      over -= dt;
      if (over <= 0) reset();
    }
    turn += dt * (1.25 + round * 0.2) * (fall ? 0.25 : 1);
    if (fall) {
      fall.y += fall.v * dt;
      fall.v += 1800 * dt;
      fall.x += 130 * dt;
      fall.a += 7 * dt;
    }
    if (flying === null) return;
    flying -= SPEED * dt;
    if (flying > Y + R - DEPTH) return;
    const at = Math.PI / 2 - turn;
    if (stuck.some((a) => apart(a, at) < GAP)) {
      fall = { x: X, y: Y + R + 10, a: 0, v: 120 };
      over = 1.3;
      note.textContent = 'Ouch! You hit a pin. Tap to try again.';
    } else {
      stuck.push(at);
      left--;
      note.textContent = left ? `Nice! ${left} to go.` : 'Cleared! The real game gets much trickier.';
      if (!left) { over = 2; round = Math.min(round + 1, 8); }
    }
    flying = null;
  }

  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    for (let i = 0; i < 4; i++) step(dt / 4);
    draw();
    raf = visible && running ? requestAnimationFrame(frame) : 0;
  }
  function start() {
    if (raf || !visible || !running) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
  function shoot() {
    if (!running) { running = true; start(); return; }
    if (flying === null && !over && left) flying = H - PIN - 14;
  }

  reset();
  Promise.all([target.decode(), pinArt.decode()]).then(() => { draw(); start(); }, () => {});
  canvas.addEventListener('pointerdown', shoot);
  canvas.addEventListener('keydown', (e) => {
    if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); shoot(); }
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; start(); }).observe(canvas);
  }
})();
