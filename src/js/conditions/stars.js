
const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');

// Resize to fill the window
function resize() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

// Create a pool of stars
const STAR_COUNT = 200;
const stars = [];

for (let i = 0; i < STAR_COUNT; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.2 + 0.3,   // radius
    vx: (Math.random() - 0.5) * 0.05, // horizontal drift
    vy: (Math.random() - 0.5) * 0.05  // vertical drift
  });
}

function draw() {
  ctx.fillStyle = '#000';                 // night sky
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#fff';
  for (const s of stars) {
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();

    // Move star
    s.x += s.vx;
    s.y += s.vy;

    // Wrap around edges
    if (s.x < 0) s.x = canvas.width;
    if (s.x > canvas.width) s.x = 0;
    if (s.y < 0) s.y = canvas.height;
    if (s.y > canvas.height) s.y = 0;
  }

  requestAnimationFrame(draw);
}

draw();
