// animations.js

function colorNameToHex(name) {
  const n = (name || '').toLowerCase();
  const map = [
    [['red','merah'],            '#ff4466'],
    [['pink','merah muda'],      '#ff69b4'],
    [['blue','biru'],            '#6699ff'],
    [['purple','ungu','violet'], '#a855f7'],
    [['green','hijau'],          '#4ade80'],
    [['yellow','kuning'],        '#fbbf24'],
    [['orange','jingga'],        '#fb923c'],
    [['white','putih'],          '#f0e6ff'],
    [['gold','emas'],            '#ffd700'],
    [['lavender'],               '#e8b4ff'],
    [['black','hitam'],          '#6b21a8'],
    [['teal','tosca'],           '#2dd4bf'],
  ];
  for (const [keys, hex] of map) {
    if (keys.some(k => n.includes(k))) return hex;
  }
  return '#ec38bc';
}

let bgCanvas, bgCtx;

function startBackground() {
  bgCanvas = document.getElementById('bg-canvas');
  bgCtx    = bgCanvas.getContext('2d');
  _resizeBg();
  window.addEventListener('resize', _resizeBg);
  _bgLoop();
}

function _resizeBg() {
  bgCanvas.width  = window.innerWidth;
  bgCanvas.height = window.innerHeight;
}

function _newStar() {
  const fromLeft = Math.random() > 0.5;
  return {
    x:    fromLeft ? -20 : window.innerWidth + 20,
    y:    Math.random() * window.innerHeight * 0.75,
    vx:   fromLeft ? (Math.random() * 4 + 2) : -(Math.random() * 4 + 2),
    vy:   Math.random() * 2 + 1,
    len:  Math.random() * 90 + 50,
    alpha: Math.random() * 0.55 + 0.4,
    w:    Math.random() * 1.5 + 0.5,
    color: ['#ffffff','#e8b4ff','#ec38bc','#ffd6ff'][Math.floor(Math.random() * 4)],
    life: 0, maxLife: Math.random() * 160 + 100,
  };
}
const _stars = Array.from({ length: 8 }, _newStar);

function _newSparkle() {
  return {
    x:    Math.random() * window.innerWidth,
    y:    Math.random() * window.innerHeight,
    vx:   (Math.random() - 0.5) * 0.45,
    vy:   -(Math.random() * 0.7 + 0.15),
    r:    Math.random() * 2 + 0.5,
    alpha: Math.random() * 0.55 + 0.2,
    color: ['#ec38bc','#a855f7','#ffd6ff','#c084fc','#fff'][Math.floor(Math.random() * 5)],
    pulse: Math.random() * Math.PI * 2,
    life: 0, maxLife: Math.random() * 280 + 120,
  };
}
const _sparkles = Array.from({ length: 28 }, _newSparkle);

const _orbiters = Array.from({ length: 16 }, (_, i) => ({
  angle:  (i / 16) * Math.PI * 2,
  radius: 165 + Math.sin(i * 1.3) * 55,
  speed:  (0.001 + Math.random() * 0.003) * (Math.random() > 0.5 ? 1 : -1),
  size:   Math.random() * 2 + 0.8,
  color:  ['#ec38bc','#a855f7','#ffd6ff','#7303c0','#e8b4ff'][i % 5],
  alpha:  Math.random() * 0.5 + 0.25,
}));

const _RUNES = ['✦','⟡','⬡','✧','✦','⟡'];
const _drifters = Array.from({ length: 6 }, (_, i) => ({
  x:    Math.random() * window.innerWidth,
  y:    Math.random() * window.innerHeight,
  vx:   (Math.random() - 0.5) * 0.28,
  vy:   -(Math.random() * 0.25 + 0.08),
  sym:  _RUNES[i],
  size: 14 + Math.random() * 10,
  alpha: Math.random() * 0.18 + 0.06,
  color: ['#ec38bc','#a855f7','#ffd6ff','#c084fc','#ec38bc','#a855f7'][i],
  rot:  0,
  rotSpeed: (Math.random() - 0.5) * 0.005,
}));

function _bgLoop() {
  const ctx = bgCtx;
  const W = bgCanvas.width, H = bgCanvas.height;
  const cx = W / 2, cy = H / 2;

  ctx.fillStyle = '#03001e';
  ctx.fillRect(0, 0, W, H);

  const t = Date.now() / 8000;
  [
    { x: cx - 180 + Math.sin(t * 1.1) * 28, y: cy - 80,  r: 260, c: '#7303c0' },
    { x: cx + 140 + Math.cos(t * 0.9) * 22, y: cy + 100, r: 200, c: '#ec38bc' },
    { x: cx,                                 y: cy + 220,  r: 180, c: '#1a0533' },
  ].forEach(b => {
    const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
    g.addColorStop(0, b.c + '1e');
    g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
  });

  _orbiters.forEach(o => {
    o.angle += o.speed;
    const x = cx + Math.cos(o.angle) * o.radius;
    const y = cy + Math.sin(o.angle) * o.radius * 0.38;
    const aHex = Math.floor(o.alpha * 255).toString(16).padStart(2, '0');
    ctx.beginPath(); ctx.arc(x, y, o.size, 0, Math.PI * 2);
    ctx.fillStyle = o.color + aHex; ctx.fill();
    const gg = ctx.createRadialGradient(x, y, 0, x, y, o.size * 4);
    gg.addColorStop(0, o.color + Math.floor(o.alpha * 0.4 * 255).toString(16).padStart(2, '0'));
    gg.addColorStop(1, 'transparent');
    ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(x, y, o.size * 4, 0, Math.PI * 2); ctx.fill();
  });

  _sparkles.forEach((s, i) => {
    s.x += s.vx; s.y += s.vy; s.pulse += 0.04; s.life++;
    if (s.y < -10 || s.life > s.maxLife) { _sparkles[i] = _newSparkle(); return; }
    const a = s.alpha * (0.6 + 0.4 * Math.sin(s.pulse)) * (1 - s.life / s.maxLife * 0.4);
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = s.color + Math.floor(a * 255).toString(16).padStart(2, '0'); ctx.fill();
  });

  _drifters.forEach(d => {
    d.x += d.vx; d.y += d.vy; d.rot += d.rotSpeed;
    if (d.y < -40) { d.y = H + 20; d.x = Math.random() * W; }
    ctx.save();
    ctx.translate(d.x, d.y); ctx.rotate(d.rot);
    ctx.font = `${d.size}px serif`;
    ctx.fillStyle = d.color + Math.floor(d.alpha * 255).toString(16).padStart(2, '0');
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(d.sym, 0, 0);
    ctx.restore();
  });

  _stars.forEach((s, i) => {
    s.x += s.vx; s.y += s.vy; s.life++;
    if (s.life > s.maxLife || s.y > H + 40) { _stars[i] = _newStar(); return; }
    const a = s.alpha * (1 - s.life / s.maxLife);
    const steps = s.len / Math.abs(s.vx);
    const g = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * steps, s.y - s.vy * steps);
    g.addColorStop(0, s.color + Math.floor(a * 255).toString(16).padStart(2, '0'));
    g.addColorStop(1, 'transparent');
    ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - s.vx * steps, s.y - s.vy * steps);
    ctx.strokeStyle = g; ctx.lineWidth = s.w; ctx.stroke();
  });

  requestAnimationFrame(_bgLoop);
}

// ─── Transition ─────────────────────────────────────────────────
let fxCanvas, fxCtx;

function _initFx() {
  if (fxCanvas) return;
  fxCanvas = document.getElementById('fx-canvas');
  fxCtx    = fxCanvas.getContext('2d');
  fxCanvas.width  = window.innerWidth;
  fxCanvas.height = window.innerHeight;
  window.addEventListener('resize', () => {
    fxCanvas.width  = window.innerWidth;
    fxCanvas.height = window.innerHeight;
  });
}

function playTransition(onSwap, isFinalTransition, onComplete) {
  _initFx();
  const W = fxCanvas.width, H = fxCanvas.height;
  const cx = W / 2, cy = H / 2;
  const ctx = fxCtx;

  const content = document.getElementById('stage-content');
  content.style.transition = 'transform 0.5s cubic-bezier(0.7,0,1,0.5), opacity 0.45s';
  content.style.transform  = 'scale(0.02)';
  content.style.opacity    = '0';

  const particles = Array.from({ length: 65 }, () => {
    const a = Math.random() * Math.PI * 2;
    const d = Math.random() * Math.max(W, H) * 0.55 + 80;
    return {
      x: cx + Math.cos(a) * d, y: cy + Math.sin(a) * d,
      r: Math.random() * 3 + 1,
      color: ['#ec38bc','#a855f7','#ffd6ff','#7303c0','#fff'][Math.floor(Math.random() * 5)],
    };
  });

  const streaks = Array.from({ length: 28 }, (_, i) => ({
    angle:  (i / 28) * Math.PI * 2 + Math.random() * 0.14,
    len:    0,
    maxLen: Math.random() * Math.max(W, H) * 0.55 + 160,
    w:      Math.random() * 3 + 0.8,
    color:  ['#ec38bc','#ffd6ff','#a855f7','#fff','#e8b4ff'][Math.floor(Math.random() * 5)],
  }));

  const DURATION = 1450;
  const start    = performance.now();
  let swapped    = false;
  let completed  = false;

  // Idempotent helpers — safe to call multiple times
  function _doSwap() {
    if (swapped) return;
    swapped = true;
    content.style.transition = 'none';
    content.style.transform  = 'scale(0.02)';
    content.style.opacity    = '0';
    onSwap();
  }

  function _doComplete() {
    if (completed) return;
    completed = true;
    clearTimeout(swapFallback);
    clearTimeout(completeFallback);
    ctx.clearRect(0, 0, W, H);
    content.style.transition = '';
    content.style.transform  = 'scale(1)';
    content.style.opacity    = '1';
    if (isFinalTransition) _startBgWarm();
    onComplete();
  }

  // Safety timers: fire if the rAF loop stalls or throws an exception
  const swapFallback     = setTimeout(_doSwap,     700);
  const completeFallback = setTimeout(_doComplete, 1600);

  function frame(now) {
    if (completed) return;
    try {
      const t = Math.min((now - start) / DURATION, 1);
      ctx.clearRect(0, 0, W, H);

      if (t < 0.45) {
        const p = t / 0.45;
        for (let i = 0; i < 6; i++) {
          const r  = (1 - p) * (120 + i * 22) + 4;
          const al = p * 0.7 * (1 - i * 0.12);
          ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.strokeStyle = (i % 2 ? '#ec38bc' : '#a855f7') + Math.floor(al * 255).toString(16).padStart(2, '0');
          ctx.lineWidth = 2.5 - i * 0.3; ctx.stroke();
        }
        particles.forEach(p2 => {
          const lx = p2.x + (cx - p2.x) * p;
          const ly = p2.y + (cy - p2.y) * p;
          ctx.beginPath(); ctx.arc(lx, ly, p2.r * (1 - p * 0.5), 0, Math.PI * 2);
          ctx.fillStyle = p2.color + Math.floor((1 - p * 0.15) * 200).toString(16).padStart(2, '0');
          ctx.fill();
          ctx.beginPath(); ctx.moveTo(lx, ly);
          ctx.lineTo(lx + (p2.x - cx) * 0.1, ly + (p2.y - cy) * 0.1);
          ctx.strokeStyle = p2.color + '44'; ctx.lineWidth = p2.r * 0.7; ctx.stroke();
        });
        const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, 60 + p * 40);
        cg.addColorStop(0, '#ec38bc' + Math.floor(p * 0.55 * 255).toString(16).padStart(2, '0'));
        cg.addColorStop(0.5, '#7303c0' + Math.floor(p * 0.25 * 255).toString(16).padStart(2, '0'));
        cg.addColorStop(1, 'transparent');
        ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(cx, cy, 60 + p * 40, 0, Math.PI * 2); ctx.fill();

      } else if (t < 0.55) {
        const p = (t - 0.45) / 0.10;
        const alpha = Math.sin(p * Math.PI);
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H));
        g.addColorStop(0,    `rgba(255,255,255,${alpha * 0.95})`);
        g.addColorStop(0.25, `rgba(236,56,188,${alpha * 0.7})`);
        g.addColorStop(0.6,  `rgba(115,3,192,${alpha * 0.3})`);
        g.addColorStop(1, 'transparent');
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        if (p > 0.45) _doSwap();

      } else {
        const p = (t - 0.55) / 0.45;
        streaks.forEach(s => {
          s.len = Math.min(s.len + s.maxLen * 0.06, s.maxLen * Math.min(p * 1.55, 1));
          if (s.len <= 0) return;
          const ex = cx + Math.cos(s.angle) * s.len;
          const ey = cy + Math.sin(s.angle) * s.len;
          const sg = ctx.createLinearGradient(cx, cy, ex, ey);
          sg.addColorStop(0,   s.color + Math.floor((1 - p) * 180).toString(16).padStart(2, '0'));
          sg.addColorStop(0.5, s.color + Math.floor((1 - p) * 80).toString(16).padStart(2, '0'));
          sg.addColorStop(1, 'transparent');
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(ex, ey);
          ctx.strokeStyle = sg; ctx.lineWidth = s.w * (1 - p * 0.65); ctx.stroke();
        });
        if (p < 0.65) {
          const rr = p * Math.max(W, H) * 0.9;
          ctx.beginPath(); ctx.arc(cx, cy, rr, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255,214,255,${(1 - p / 0.65) * 0.45})`; ctx.lineWidth = 3 * (1 - p / 0.65); ctx.stroke();
        }
        const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, 80 * (1 - p) + 10);
        cg.addColorStop(0, `rgba(236,56,188,${(1 - p) * 0.45})`); cg.addColorStop(1, 'transparent');
        ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(cx, cy, 80 * (1 - p) + 10, 0, Math.PI * 2); ctx.fill();
        content.style.transform = `scale(${Math.min(0.02 + p * 0.98, 1)})`;
        content.style.opacity   = String(Math.min(p * 1.4, 1));
      }

      if (t < 1) {
        requestAnimationFrame(frame);
      } else {
        _doComplete();
      }
    } catch (err) {
      // canvas draw error — safety timers will guarantee swap + completion
    }
  }

  requestAnimationFrame(frame);
}

function _startBgWarm() {
  const endCanvas = document.getElementById('ending-canvas');
  endCanvas.width  = window.innerWidth;
  endCanvas.height = window.innerHeight;
  anime({ targets: endCanvas, opacity: [0, 1], duration: 2200, easing: 'easeInOutQuad' });
}

// ─── Ending Scene ───────────────────────────────────────────────
function playEnding() {
  const canvas = document.getElementById('ending-canvas');
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const flowerHex = colorNameToHex(state.favoriteColor);

  const flowers = Array.from({ length: 14 }, (_, i) => ({
    x:      (i / 13) * W * 0.88 + W * 0.06,
    stemH:  0,
    maxH:   Math.random() * H * 0.32 + H * 0.14,
    delay:  i * 110 + Math.random() * 90,
    petals: Math.floor(Math.random() * 3) + 5,
    size:   Math.random() * 9 + 11,
    bloomT: 0, bloomed: false, started: false,
  }));

  const fireworks = [];

  function _heartPts(cx2, cy2, color) {
    return Array.from({ length: 36 }, (_, i) => {
      const tt = (i / 36) * Math.PI * 2;
      const hx = 16 * Math.pow(Math.sin(tt), 3);
      const hy = -(13 * Math.cos(tt) - 5 * Math.cos(2*tt) - 2 * Math.cos(3*tt) - Math.cos(4*tt));
      const sc = 3.8 + Math.random() * 2;
      return {
        x: cx2, y: cy2,
        vx: hx * sc * 0.12 + (Math.random() - 0.5) * 1.5,
        vy: hy * sc * 0.12 + (Math.random() - 0.5) * 1.5,
        r: Math.random() * 2.5 + 1, color,
        alpha: 1, life: 0, maxLife: Math.random() * 55 + 48,
      };
    });
  }

  function spawnFw() {
    const cx2 = Math.random() * W * 0.65 + W * 0.17;
    const cy2 = Math.random() * H * 0.38 + H * 0.04;
    const c   = [flowerHex,'#ec38bc','#ffd6ff','#a855f7','#ffd700'][Math.floor(Math.random() * 5)];
    fireworks.push({ cx: cx2, cy: cy2, pts: _heartPts(cx2, cy2, c), life: 0 });
  }

  const startTime = performance.now();
  let fwTimer = 0;

  function loop(now) {
    const elapsed = now - startTime;
    ctx.clearRect(0, 0, W, H);

    const bg = ctx.createRadialGradient(W/2, H/2, 0, W/2, H/2, Math.max(W,H) * 0.85);
    bg.addColorStop(0,   'rgba(255,240,255,0.98)');
    bg.addColorStop(0.3, flowerHex + 'cc');
    bg.addColorStop(0.6, 'rgba(236,56,188,0.55)');
    bg.addColorStop(1,   'rgba(115,3,192,0.35)');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

    const topG = ctx.createLinearGradient(0, 0, 0, H * 0.4);
    topG.addColorStop(0, 'rgba(255,215,0,0.3)');
    topG.addColorStop(1, 'transparent');
    ctx.fillStyle = topG; ctx.fillRect(0, 0, W, H * 0.4);

    flowers.forEach(f => {
      if (elapsed < f.delay) return;
      f.started = true;
      if (!f.bloomed) {
        f.stemH = Math.min(f.stemH + 2.4, f.maxH);
        if (f.stemH >= f.maxH) f.bloomed = true;
      }
      if (f.bloomed) f.bloomT = Math.min(f.bloomT + 0.022, 1);

      const tipY = H - f.stemH;
      ctx.beginPath(); ctx.moveTo(f.x, H); ctx.lineTo(f.x, tipY);
      ctx.strokeStyle = '#4ade8088'; ctx.lineWidth = 2.5; ctx.stroke();

      if (f.bloomed) {
        for (let pi = 0; pi < f.petals; pi++) {
          const angle = (pi / f.petals) * Math.PI * 2;
          const dist  = f.size * f.bloomT;
          ctx.beginPath(); ctx.arc(f.x + Math.cos(angle) * dist, tipY + Math.sin(angle) * dist * 0.7, f.size * 0.52 * f.bloomT, 0, Math.PI * 2);
          ctx.fillStyle = flowerHex + 'cc'; ctx.fill();
        }
        ctx.beginPath(); ctx.arc(f.x, tipY, f.size * 0.32 * f.bloomT, 0, Math.PI * 2);
        ctx.fillStyle = '#ffd700'; ctx.fill();
      }
    });

    fwTimer++;
    if (fwTimer % 55 === 0 && elapsed > 1200) spawnFw();
    for (let fi = fireworks.length - 1; fi >= 0; fi--) {
      const fw = fireworks[fi];
      fw.life++;
      fw.pts.forEach(p2 => {
        p2.x += p2.vx; p2.y += p2.vy; p2.vy += 0.045; p2.life++;
        p2.alpha = Math.max(0, 1 - p2.life / p2.maxLife);
        if (p2.alpha <= 0) return;
        ctx.beginPath(); ctx.arc(p2.x, p2.y, p2.r * p2.alpha, 0, Math.PI * 2);
        ctx.fillStyle = p2.color + Math.floor(p2.alpha * 255).toString(16).padStart(2, '0');
        ctx.fill();
      });
      if (fw.life > 100) fireworks.splice(fi, 1);
    }

    requestAnimationFrame(loop);
  }

  setTimeout(() => requestAnimationFrame(loop), 100);
}
