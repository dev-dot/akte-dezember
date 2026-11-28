// Schneefall im Hintergrund (geteilt von Kalender und Fall-Seiten)
function startSnow() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = document.getElementById('snow');
  const ctx = canvas.getContext('2d');
  let w, h, flakes = [];
  const color = getComputedStyle(document.documentElement).getPropertyValue('--snow').trim() || '#fff';

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const target = Math.min(140, Math.round(w * h / 12000));
    while (flakes.length < target) flakes.push(makeFlake(true));
    flakes.length = target;
  }
  function makeFlake(anywhere) {
    const r = Math.random() * 2.2 + 0.6;
    return { x: Math.random() * w, y: anywhere ? Math.random() * h : -5, r, vy: r * 0.35 + 0.2, sway: Math.random() * Math.PI * 2, a: Math.random() * 0.5 + 0.35 };
  }
  function tick() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = color;
    for (const f of flakes) {
      f.y += f.vy; f.sway += 0.01; f.x += Math.sin(f.sway) * 0.3;
      if (f.y > h + 5) Object.assign(f, makeFlake(false));
      ctx.globalAlpha = f.a;
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  window.addEventListener('resize', resize);
  resize();
  tick();
}

startSnow();
