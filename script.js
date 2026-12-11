// ---------- Stars ----------
const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let stars = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  // star count: lower the 6000 for more stars
  const count = Math.floor(canvas.width * canvas.height / 6000);
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.3 + 0.3,
    phase: Math.random() * Math.PI * 2,
    speed: Math.random() * 1.5 + 0.5,
    sparkle: Math.random() < 0.07 // some stars sparkle as little crosses
  }));
}

function draw(time) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const s of stars) {
    const a = 0.25 + 0.75 * Math.abs(Math.sin(s.phase + time / 1000 * s.speed));
    ctx.fillStyle = ctx.strokeStyle = `rgba(215, 220, 230, ${a})`;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
    if (s.sparkle) {
      const len = s.r * 6 * a;
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(s.x - len, s.y);
      ctx.lineTo(s.x + len, s.y);
      ctx.moveTo(s.x, s.y - len);
      ctx.lineTo(s.x, s.y + len);
      ctx.stroke();
    }
  }
  if (!still) requestAnimationFrame(draw);
}

window.addEventListener('resize', () => { resize(); if (still) draw(0); });
resize();
requestAnimationFrame(draw);

// ---------- Menu ----------
const btn = document.getElementById('menu-btn');
const drawer = document.getElementById('drawer');

function setMenu(open) {
  document.body.classList.toggle('menu-open', open);
  btn.setAttribute('aria-expanded', open);
  drawer.inert = !open;
}
btn.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
document.getElementById('overlay').addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
drawer.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));

// ---------- Page switching ----------
function showPage() {
  const id = location.hash.slice(1) || 'home';
  const page = document.querySelector(`.page[id="${CSS.escape(id)}"]`) || document.getElementById('home');
  document.querySelectorAll('.page').forEach(p => p.classList.toggle('active', p === page));
  drawer.querySelectorAll('nav a').forEach(a => a.classList.toggle('current', a.hash === '#' + page.id));
  window.scrollTo({ top: 0, behavior: 'instant' });
}
window.addEventListener('hashchange', showPage);
showPage();
