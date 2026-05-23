# ForMyLove Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a 6-stage interactive fantasy website for Yoga's girlfriend — she plays as a lost princess, answers questions, receives affirmations, then meets Prince Yoga in a full-screen celebratory ending.

**Architecture:** Single-page app with 5 JS files. One `<div id="stage-content">` is populated/cleared per stage. Canvas runs behind everything for background FX and transitions. No framework, no build step.

**Tech Stack:** HTML5 + CSS3 + Vanilla JS + Anime.js (CDN) + Canvas API. GitHub Pages compatible.

---

## File Map

| File | Responsibility |
|------|---------------|
| `index.html` | Entry point. Two canvas elements, CDN script, div scaffolding |
| `style.css` | Enchanted Cosmos theme, typography, progress dots, inputs, buttons, shake animation |
| `characters.js` | Pixel art data arrays + `renderPixelArt()`, `renderPrincess()`, `renderPrince()`, `renderCompanion()` |
| `animations.js` | `startBackground()`, `playTransition()`, `playEnding()`, `colorNameToHex()` |
| `stages.js` | `buildStage(n)` + `buildEnding()` — one function per stage, writes into `#stage-content` |
| `app.js` | `state` object, `goToStage()`, `advance()`, `updateDots()` — loaded last |

Load order in `index.html`: `characters.js` → `animations.js` → `stages.js` → `app.js`

---

## Task 1: Scaffold — index.html + style.css

**Files:**
- Create: `index.html`
- Create: `style.css`

- [ ] **Step 1.1: Create index.html**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>For My Love ✨</title>
  <meta name="description" content="A magical journey just for you ✨" />
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>💖</text></svg>" />
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <canvas id="bg-canvas"></canvas>
  <canvas id="fx-canvas"></canvas>
  <canvas id="ending-canvas" style="position:fixed;inset:0;width:100%;height:100%;z-index:3;pointer-events:none;opacity:0;"></canvas>

  <div id="progress-container">
    <div class="dot" id="dot-1"></div>
    <div class="dot" id="dot-2"></div>
    <div class="dot" id="dot-3"></div>
    <div class="dot" id="dot-4"></div>
    <div class="dot" id="dot-5"></div>
    <div class="dot" id="dot-6"></div>
  </div>

  <div id="stage-content"></div>

  <script src="https://cdnjs.cloudflare.com/ajax/libs/animejs/3.2.1/anime.min.js"></script>
  <script src="characters.js"></script>
  <script src="animations.js"></script>
  <script src="stages.js"></script>
  <script src="app.js"></script>
</body>
</html>
```

- [ ] **Step 1.2: Create style.css**

```css
*, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

:root {
  --void:     #03001e;
  --deep:     #1a0533;
  --mystic:   #2d0b5e;
  --cosmic:   #7303c0;
  --aurora:   #ec38bc;
  --glow:     #e8b4ff;
  --star:     #ffd6ff;
  --purple:   #a855f7;
  --lavender: #c084fc;
}

body {
  background: var(--void);
  font-family: 'Georgia', 'Times New Roman', serif;
  color: var(--glow);
  height: 100vh;
  overflow: hidden;
}

#bg-canvas {
  position: fixed; inset: 0;
  width: 100%; height: 100%;
  z-index: 0;
}
#fx-canvas {
  position: fixed; inset: 0;
  width: 100%; height: 100%;
  z-index: 10;
  pointer-events: none;
}

#progress-container {
  position: fixed;
  top: 24px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 10px;
  z-index: 20;
}
.dot {
  width: 9px; height: 9px;
  border-radius: 50%;
  background: var(--deep);
  border: 1px solid var(--purple);
  transition: background 0.4s, box-shadow 0.4s;
}
.dot.active {
  background: var(--aurora);
  box-shadow: 0 0 8px var(--aurora);
  border-color: var(--aurora);
}
.dot.done {
  background: var(--cosmic);
  border-color: var(--cosmic);
  opacity: 0.6;
}

#stage-content {
  position: fixed; inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 5;
  padding: 20px;
  text-align: center;
  transform-origin: center;
}

.stage-icon {
  font-size: 3rem;
  margin-bottom: 16px;
  filter: drop-shadow(0 0 14px var(--aurora));
}
.stage-title {
  font-size: 1.1rem;
  font-weight: 700;
  letter-spacing: 3px;
  color: var(--star);
  text-shadow: 0 0 20px var(--aurora), 0 0 40px var(--cosmic);
  margin-bottom: 12px;
  text-transform: uppercase;
}
.stage-text {
  font-size: 1.05rem;
  font-style: italic;
  color: var(--lavender);
  line-height: 1.9;
  margin-bottom: 28px;
  max-width: 520px;
  text-shadow: 0 0 10px var(--cosmic);
}
.affirmation-line {
  font-size: 1.05rem;
  font-style: italic;
  color: var(--star);
  line-height: 2;
  max-width: 560px;
  text-shadow: 0 0 12px var(--aurora);
  opacity: 0;
  display: block;
  margin-bottom: 4px;
}

.input-row {
  display: flex;
  gap: 12px;
  justify-content: center;
  align-items: center;
}
.magic-input {
  background: rgba(3,0,30,0.6);
  border: 1px solid rgba(168,85,247,0.5);
  border-radius: 28px;
  padding: 10px 22px;
  color: var(--glow);
  font-size: 0.9rem;
  font-family: inherit;
  outline: none;
  width: 210px;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.magic-input::placeholder { color: rgba(168,85,247,0.4); }
.magic-input:focus {
  border-color: var(--aurora);
  box-shadow: 0 0 14px rgba(236,56,188,0.35);
}
.magic-btn {
  background: linear-gradient(135deg, var(--cosmic), var(--aurora));
  border: none;
  border-radius: 28px;
  padding: 10px 26px;
  color: #fff;
  font-size: 0.9rem;
  font-family: inherit;
  cursor: pointer;
  box-shadow: 0 0 16px rgba(236,56,188,0.45);
  transition: box-shadow 0.2s, transform 0.1s;
  letter-spacing: 0.5px;
}
.magic-btn:hover { box-shadow: 0 0 26px rgba(236,56,188,0.75); transform: scale(1.04); }
.magic-btn:active { transform: scale(0.97); }
.magic-btn.ghost {
  background: transparent;
  border: 1px solid rgba(236,56,188,0.5);
  color: var(--glow);
  box-shadow: 0 0 10px rgba(236,56,188,0.2);
}
.magic-btn.ghost:hover { box-shadow: 0 0 18px rgba(236,56,188,0.5); }

@keyframes shake {
  0%,100% { transform: translateX(0); }
  20%      { transform: translateX(-10px); }
  40%      { transform: translateX(10px); }
  60%      { transform: translateX(-8px); }
  80%      { transform: translateX(8px); }
}
.shake { animation: shake 0.5s ease; }

.ending-text {
  font-size: 1.3rem;
  font-style: italic;
  color: #1a0533;
  text-shadow: 0 0 20px rgba(255,255,255,0.8);
  margin-bottom: 10px;
  opacity: 0;
}
.ending-sub {
  font-size: 0.95rem;
  color: #2d0b5e;
  opacity: 0;
  max-width: 480px;
  line-height: 1.8;
}
.pixel-pair {
  display: flex;
  align-items: flex-end;
  gap: 24px;
  justify-content: center;
  margin-bottom: 18px;
}
.pixel-label {
  font-size: 0.65rem;
  letter-spacing: 1px;
  margin-top: 4px;
  text-align: center;
  color: #1a0533;
}
.heart-between {
  font-size: 1.6rem;
  margin-bottom: 14px;
  filter: drop-shadow(0 0 10px var(--aurora));
}
```

- [ ] **Step 1.3: Open in browser and verify**

Open `index.html`. Expected: dark `#03001e` background, 6 tiny progress dots at top center, no console errors.

- [ ] **Step 1.4: Commit**

```bash
git init
git add index.html style.css
git commit -m "feat: scaffold HTML and Enchanted Cosmos CSS theme"
```

---

## Task 2: Background Canvas Animation

**Files:**
- Create: `animations.js`

- [ ] **Step 2.1: Create animations.js**

```js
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
```

- [ ] **Step 2.2: Create temporary app.js to boot background**

```js
// app.js (temporary)
document.addEventListener('DOMContentLoaded', () => {
  startBackground();
});
```

- [ ] **Step 2.3: Open in browser and verify**

Expected: dark cosmic bg, shooting stars with tails, sparkles drifting upward, 16 orbiters in ellipse, faint rune symbols drifting. No console errors.

- [ ] **Step 2.4: Commit**

```bash
git add animations.js app.js
git commit -m "feat: add live cosmic background canvas animation"
```

---

## Task 3: Pixel Art Characters

**Files:**
- Create: `characters.js`

- [ ] **Step 3.1: Create characters.js**

```js
// characters.js

const _PRINCESS = [
  ['#ffd6ff','#c084fc','#c084fc','#c084fc','#ffd6ff','transparent'],
  ['#ffd6ff','#f9a8d4','#f9a8d4','#f9a8d4','#f9a8d4','#ffd6ff'],
  ['#c084fc','#f9a8d4','#111111','#f9a8d4','#111111','#c084fc'],
  ['transparent','#f9a8d4','#ec38bc','#f9a8d4','#f9a8d4','transparent'],
  ['transparent','#ec38bc','#ec38bc','#ec38bc','#ec38bc','transparent'],
  ['#f9a8d4','#ec38bc','#ffd6ff','#ffd6ff','#ec38bc','#f9a8d4'],
  ['transparent','#1a0533','transparent','transparent','#1a0533','transparent'],
  ['transparent','#1a0533','transparent','transparent','#1a0533','transparent'],
];

const _PRINCE = [
  ['#ffd700','#ffd700','#ffd700','#ffd700','#ffd700','#ffd700'],
  ['transparent','#f9a8d4','#f9a8d4','#f9a8d4','#f9a8d4','transparent'],
  ['#a855f7','#f9a8d4','#111111','#f9a8d4','#111111','#a855f7'],
  ['transparent','#f9a8d4','#ec38bc','#f9a8d4','#f9a8d4','transparent'],
  ['transparent','#a855f7','#7303c0','#7303c0','#a855f7','transparent'],
  ['#ec38bc','#a855f7','#7303c0','#7303c0','#a855f7','#ec38bc'],
  ['transparent','#1a0533','transparent','transparent','#1a0533','transparent'],
  ['transparent','#1a0533','transparent','transparent','#1a0533','transparent'],
];

function renderPixelArt(pixels, cellSize) {
  const cols = pixels[0].length;
  const wrapper = document.createElement('div');
  wrapper.style.cssText = `display:grid;grid-template-columns:repeat(${cols},${cellSize}px);gap:1px;image-rendering:pixelated;`;
  pixels.forEach(row => {
    row.forEach(color => {
      const cell = document.createElement('div');
      cell.style.cssText = `width:${cellSize}px;height:${cellSize}px;background:${color};`;
      wrapper.appendChild(cell);
    });
  });
  return wrapper;
}

function renderPrincess(cellSize = 12) { return renderPixelArt(_PRINCESS, cellSize); }
function renderPrince(cellSize = 12)   { return renderPixelArt(_PRINCE,   cellSize); }

function renderCompanion(name) {
  const n = (name || '').toLowerCase();
  const pairs = [
    [['cat','kitty','kucing'],     '🐱'],
    [['dog','puppy','anjing'],     '🐶'],
    [['rabbit','bunny','kelinci'], '🐰'],
    [['dragon','naga'],            '🐉'],
    [['unicorn'],                  '🦄'],
    [['wolf','serigala'],          '🐺'],
    [['fox','rubah'],              '🦊'],
    [['bear','beruang'],           '🐻'],
    [['owl','hantu'],              '🦉'],
    [['butterfly','kupu'],         '🦋'],
    [['phoenix'],                  '🐦‍🔥'],
    [['deer','rusa'],              '🦌'],
    [['horse','kuda'],             '🐴'],
    [['bird','burung'],            '🕊️'],
  ];
  let emoji = '🌟';
  for (const [keys, e] of pairs) {
    if (keys.some(k => n.includes(k))) { emoji = e; break; }
  }
  const el = document.createElement('div');
  el.textContent = emoji;
  el.style.cssText = 'font-size:2.8rem;filter:drop-shadow(0 0 14px #ec38bc);margin-bottom:6px;';
  return el;
}
```

- [ ] **Step 3.2: Quick visual verify — add temp test to app.js**

Replace `app.js` temporarily:

```js
document.addEventListener('DOMContentLoaded', () => {
  startBackground();
  const row = document.createElement('div');
  row.style.cssText = 'position:fixed;bottom:20px;left:50%;transform:translateX(-50%);display:flex;gap:20px;align-items:flex-end;z-index:50;';
  row.appendChild(renderPrincess(10));
  const h = document.createElement('div');
  h.textContent = '💖'; h.style.cssText = 'font-size:1.5rem;margin-bottom:6px;filter:drop-shadow(0 0 8px #ec38bc);';
  row.appendChild(h);
  row.appendChild(renderPrince(10));
  document.body.appendChild(row);
});
```

- [ ] **Step 3.3: Open in browser and verify**

Expected: pink princess (left) and purple prince with gold crown (right) at bottom of screen, 💖 between them.

- [ ] **Step 3.4: Revert app.js to minimal boot**

```js
// app.js
document.addEventListener('DOMContentLoaded', () => {
  startBackground();
});
```

- [ ] **Step 3.5: Commit**

```bash
git add characters.js app.js
git commit -m "feat: add pixel art princess and prince + companion emoji mapping"
```

---

## Task 4: App State & Stage System

**Files:**
- Modify: `app.js` (full replacement)
- Create: `stages.js` (stub)

- [ ] **Step 4.1: Replace app.js**

```js
// app.js

const state = {
  name: '',
  favoriteColor: '',
  companion: '',
};

let _currentStage = 0;
let _transitioning = false;

document.addEventListener('DOMContentLoaded', () => {
  startBackground();
  goToStage(1);
});

function goToStage(n) {
  _currentStage = n;
  const content = document.getElementById('stage-content');
  content.style.transform = 'scale(1)';
  content.style.opacity   = '1';

  if (n === 'ending') {
    document.getElementById('progress-container').style.display = 'none';
    buildEnding();
  } else {
    document.getElementById('progress-container').style.display = 'flex';
    _updateDots(n);
    buildStage(n);
  }
}

function advance(nextStage) {
  if (_transitioning) return;
  _transitioning = true;
  playTransition(
    () => goToStage(nextStage),
    nextStage === 'ending',
    () => { _transitioning = false; }
  );
}

function _updateDots(active) {
  for (let i = 1; i <= 6; i++) {
    const dot = document.getElementById('dot-' + i);
    dot.classList.remove('active', 'done');
    if (i < active)  dot.classList.add('done');
    if (i === active) dot.classList.add('active');
  }
}
```

- [ ] **Step 4.2: Create stages.js stub**

```js
// stages.js

function buildStage(n) {
  switch (n) {
    case 1: _stage1(); break;
    case 2: _stage2(); break;
    case 3: _stage3(); break;
    case 4: _stage4(); break;
    case 5: _stage5(); break;
    case 6: _stage6(); break;
  }
}

function _stage1() {
  document.getElementById('stage-content').innerHTML = `
    <div class="stage-icon">🏰</div>
    <h1 class="stage-title">THE LOST PRINCESS</h1>
    <p class="stage-text">Stage 1 placeholder</p>
  `;
}
function _stage2() { document.getElementById('stage-content').innerHTML = '<p class="stage-text">Stage 2</p>'; }
function _stage3() { document.getElementById('stage-content').innerHTML = '<p class="stage-text">Stage 3</p>'; }
function _stage4() { document.getElementById('stage-content').innerHTML = '<p class="stage-text">Stage 4</p>'; }
function _stage5() { document.getElementById('stage-content').innerHTML = '<p class="stage-text">Stage 5</p>'; }
function _stage6() { document.getElementById('stage-content').innerHTML = '<p class="stage-text">Stage 6</p>'; }
function buildEnding() { document.getElementById('stage-content').innerHTML = '<p class="stage-text">Ending</p>'; }
```

- [ ] **Step 4.3: Open in browser and verify**

Expected: "THE LOST PRINCESS" title floats over cosmic bg on load. Dot 1 is pink, others dim. No console errors.

- [ ] **Step 4.4: Commit**

```bash
git add app.js stages.js
git commit -m "feat: state object, stage navigation, progress dot system"
```

---

## Task 5: Stage Content — Stages 1, 2, 3

**Files:**
- Modify: `stages.js`

- [ ] **Step 5.1: Implement _stage1()**

```js
function _stage1() {
  document.getElementById('stage-content').innerHTML = `
    <div class="stage-icon">🏰</div>
    <h1 class="stage-title">The Lost Princess</h1>
    <p class="stage-text">
      "A princess lost in the Enchanted Valley...<br>
      What is your name, brave soul?"
    </p>
    <div class="input-row">
      <input class="magic-input" id="inp-name" placeholder="Enter your name..." autocomplete="off" />
      <button class="magic-btn" id="btn-s1">Begin ✨</button>
    </div>
  `;
  const inp = document.getElementById('inp-name');
  const btn = document.getElementById('btn-s1');
  function submit() {
    const val = inp.value.trim();
    if (!val) { inp.classList.remove('shake'); void inp.offsetWidth; inp.classList.add('shake'); return; }
    state.name = val;
    advance(2);
  }
  btn.addEventListener('click', submit);
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });
  inp.focus();
}
```

- [ ] **Step 5.2: Implement _stage2()**

```js
function _stage2() {
  document.getElementById('stage-content').innerHTML = `
    <div class="stage-icon">🌸</div>
    <h1 class="stage-title">The Enchanted Garden</h1>
    <p class="stage-text">
      "To pass this garden, name the color<br>
      that lives in your heart."
    </p>
    <div class="input-row">
      <input class="magic-input" id="inp-color" placeholder="Your favorite color..." autocomplete="off" />
      <button class="magic-btn" id="btn-s2">Continue →</button>
    </div>
  `;
  const inp = document.getElementById('inp-color');
  const btn = document.getElementById('btn-s2');
  function submit() {
    const val = inp.value.trim();
    if (!val) { inp.classList.remove('shake'); void inp.offsetWidth; inp.classList.add('shake'); return; }
    state.favoriteColor = val;
    advance(3);
  }
  btn.addEventListener('click', submit);
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });
  inp.focus();
}
```

- [ ] **Step 5.3: Implement _stage3()**

```js
function _stage3() {
  document.getElementById('stage-content').innerHTML = `
    <div class="stage-icon">🐾</div>
    <h1 class="stage-title">The Magical Companion</h1>
    <p class="stage-text">
      "Every princess needs a companion.<br>
      If magic could give you one creature,<br>
      what would it be?"
    </p>
    <div class="input-row">
      <input class="magic-input" id="inp-companion" placeholder="Name your companion..." autocomplete="off" />
      <button class="magic-btn" id="btn-s3">Continue →</button>
    </div>
  `;
  const inp = document.getElementById('inp-companion');
  const btn = document.getElementById('btn-s3');
  function submit() {
    const val = inp.value.trim();
    if (!val) { inp.classList.remove('shake'); void inp.offsetWidth; inp.classList.add('shake'); return; }
    state.companion = val;
    advance(4);
  }
  btn.addEventListener('click', submit);
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });
  inp.focus();
}
```

- [ ] **Step 5.4: Verify in browser console**

```js
goToStage(1)  // name input + Begin button, no box border
goToStage(2)  // color input
goToStage(3)  // companion input
```

Content should float freely over background with no card border. Empty submit → input shakes.

- [ ] **Step 5.5: Commit**

```bash
git add stages.js
git commit -m "feat: stages 1-3 — name, color, companion inputs"
```

---

## Task 6: Stage Content — Stages 4, 5, 6

**Files:**
- Modify: `stages.js`

- [ ] **Step 6.1: Implement _stage4()**

```js
function _stage4() {
  document.getElementById('stage-content').innerHTML = `
    <div class="stage-icon">✨</div>
    <h1 class="stage-title">The Enchanted Mirror</h1>
    <span class="affirmation-line" id="a41">"You have walked through storms that others never even saw."</span>
    <span class="affirmation-line" id="a42">"Every battle you faced, every hard day you pushed through —"</span>
    <span class="affirmation-line" id="a43">"it all counts. Every single moment of effort matters."</span>
    <span class="affirmation-line" id="a44">"You are braver than you know."</span>
    <button class="magic-btn ghost" id="btn-s4" style="opacity:0;margin-top:28px;">Continue →</button>
  `;
  anime.timeline({ easing: 'easeOutQuad' })
    .add({ targets: '#a41', opacity:[0,1], translateY:[14,0], duration:700 }, 300)
    .add({ targets: '#a42', opacity:[0,1], translateY:[14,0], duration:700 }, 950)
    .add({ targets: '#a43', opacity:[0,1], translateY:[14,0], duration:700 }, 1600)
    .add({ targets: '#a44', opacity:[0,1], translateY:[14,0], duration:700 }, 2250)
    .add({ targets: '#btn-s4', opacity:[0,1], duration:600 }, 3100);
  document.getElementById('btn-s4').addEventListener('click', () => advance(5));
}
```

- [ ] **Step 6.2: Implement _stage5()**

```js
function _stage5() {
  document.getElementById('stage-content').innerHTML = `
    <div class="stage-icon">💫</div>
    <h1 class="stage-title">The Enchanted Mirror</h1>
    <span class="affirmation-line" id="a51">"And through it all, you smiled."</span>
    <span class="affirmation-line" id="a52">"Not because everything was easy —"</span>
    <span class="affirmation-line" id="a53">"but because you chose to keep going anyway."</span>
    <span class="affirmation-line" id="a54">"You have done so many incredible things."</span>
    <span class="affirmation-line" id="a55">"You are enough. You are more than enough."</span>
    <button class="magic-btn ghost" id="btn-s5" style="opacity:0;margin-top:28px;">Continue →</button>
  `;
  anime.timeline({ easing: 'easeOutQuad' })
    .add({ targets: '#a51', opacity:[0,1], translateY:[14,0], duration:700 }, 300)
    .add({ targets: '#a52', opacity:[0,1], translateY:[14,0], duration:700 }, 950)
    .add({ targets: '#a53', opacity:[0,1], translateY:[14,0], duration:700 }, 1600)
    .add({ targets: '#a54', opacity:[0,1], translateY:[14,0], duration:700 }, 2250)
    .add({ targets: '#a55', opacity:[0,1], translateY:[14,0], duration:700 }, 2900)
    .add({ targets: '#btn-s5', opacity:[0,1], duration:600 }, 3700);
  document.getElementById('btn-s5').addEventListener('click', () => advance(6));
}
```

- [ ] **Step 6.3: Implement _stage6()**

```js
function _stage6() {
  document.getElementById('stage-content').innerHTML = `
    <div class="stage-icon">🗝️</div>
    <h1 class="stage-title">The Summit Gate</h1>
    <p class="stage-text">
      "The gate will only open for one who<br>
      knows the name of the Sorcerer Prince<br>
      waiting beyond..."
    </p>
    <div class="input-row">
      <input class="magic-input" id="inp-prince" placeholder="His name is..." autocomplete="off" />
      <button class="magic-btn" id="btn-s6">Open 🗝️</button>
    </div>
    <p id="hint-s6" style="margin-top:16px;font-size:0.78rem;color:rgba(168,85,247,0);transition:color 0.5s;">
      Think carefully... who has been waiting for you? 💜
    </p>
  `;
  const inp = document.getElementById('inp-prince');
  const btn = document.getElementById('btn-s6');
  let attempts = 0;
  function submit() {
    if (inp.value.trim().toLowerCase() === 'yoga') {
      advance('ending');
    } else {
      attempts++;
      inp.classList.remove('shake'); void inp.offsetWidth; inp.classList.add('shake');
      inp.value = '';
      if (attempts >= 2) document.getElementById('hint-s6').style.color = 'rgba(168,85,247,0.7)';
    }
  }
  btn.addEventListener('click', submit);
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });
  inp.focus();
}
```

- [ ] **Step 6.4: Verify in browser console**

```js
goToStage(4)  // lines fade in one by one, button appears last
goToStage(5)  // same pacing, 5 lines
goToStage(6)  // wrong answer shakes; no hint until 2 fails
```

- [ ] **Step 6.5: Commit**

```bash
git add stages.js
git commit -m "feat: stages 4-5 affirmations with Anime.js, stage 6 riddle gate"
```

---

## Task 7: Vortex Explosion Transition

**Files:**
- Modify: `animations.js` (append `playTransition`)

- [ ] **Step 7.1: Append playTransition() to animations.js**

```js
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

  function frame(now) {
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
      if (!swapped && p > 0.45) {
        swapped = true;
        content.style.transition = 'none';
        content.style.transform  = 'scale(0.02)';
        content.style.opacity    = '0';
        onSwap();
      }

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
      ctx.clearRect(0, 0, W, H);
      content.style.transform = 'scale(1)';
      content.style.opacity   = '1';
      if (isFinalTransition) _startBgWarm();
      onComplete();
    }
  }

  requestAnimationFrame(frame);
}

// Warm up background color for ending
function _startBgWarm() {
  const endCanvas = document.getElementById('ending-canvas');
  endCanvas.width  = window.innerWidth;
  endCanvas.height = window.innerHeight;
  anime({ targets: endCanvas, opacity: [0, 1], duration: 2200, easing: 'easeInOutQuad' });
}
```

- [ ] **Step 7.2: Walk through full flow in browser**

Complete all 6 stages. On each transition:
- Vortex rings contract to center
- Particles fly inward
- White-pink flash
- 28 light streaks burst outward
- New stage grows from center

On Stage 6 → Ending: after explosion, a warm overlay starts fading in.

- [ ] **Step 7.3: Commit**

```bash
git add animations.js
git commit -m "feat: vortex explosion transition — suck in, flash, streak burst"
```

---

## Task 8: Ending Scene

**Files:**
- Modify: `animations.js` (append `playEnding`)
- Modify: `stages.js` (implement `buildEnding`)

- [ ] **Step 8.1: Append playEnding() to animations.js**

```js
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

    // Bright aurora background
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

    // Flowers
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

    // Fireworks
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
```

- [ ] **Step 8.2: Implement buildEnding() in stages.js**

Replace the stub `buildEnding()`:

```js
function buildEnding() {
  const el = document.getElementById('stage-content');
  el.innerHTML = '';

  const wrap = document.createElement('div');
  wrap.style.cssText = 'display:flex;flex-direction:column;align-items:center;justify-content:center;';

  // Pixel pair
  const pair = document.createElement('div');
  pair.className = 'pixel-pair';

  const pWrap = document.createElement('div');
  pWrap.style.textAlign = 'center';
  pWrap.appendChild(renderPrincess(13));
  const pLbl = document.createElement('div');
  pLbl.className = 'pixel-label';
  pLbl.textContent = state.name || 'Princess';
  pWrap.appendChild(pLbl);

  const companion = renderCompanion(state.companion);

  const heart = document.createElement('div');
  heart.className = 'heart-between';
  heart.textContent = '💖';

  const prWrap = document.createElement('div');
  prWrap.style.textAlign = 'center';
  prWrap.appendChild(renderPrince(13));
  const prLbl = document.createElement('div');
  prLbl.className = 'pixel-label';
  prLbl.textContent = 'Prince Yoga';
  prWrap.appendChild(prLbl);

  pair.appendChild(pWrap);
  pair.appendChild(companion);
  pair.appendChild(heart);
  pair.appendChild(prWrap);

  const mainTxt = document.createElement('p');
  mainTxt.className = 'ending-text';
  mainTxt.innerHTML = `"You made it, ${state.name}.<br>I've been waiting for you."`;

  const subTxt = document.createElement('p');
  subTxt.className = 'ending-sub';
  subTxt.innerHTML = '"Keep shining — the whole cosmos is rooting for you. 💖"';

  wrap.appendChild(pair);
  wrap.appendChild(mainTxt);
  wrap.appendChild(subTxt);
  el.appendChild(wrap);

  playEnding();

  anime.timeline({ easing: 'easeOutQuad', delay: 1800 })
    .add({ targets: mainTxt, opacity:[0,1], translateY:[18,0], duration:900 })
    .add({ targets: subTxt,  opacity:[0,1], translateY:[12,0], duration:700 }, '-=300');
}
```

- [ ] **Step 8.3: Full run-through in browser**

Complete all 6 stages. Ending expected:
- Screen floods with bright aurora (pink/gold/white)
- Flowers bloom from bottom in the entered color
- Princess pixel (labeled with entered name) + companion emoji + 💖 + Prince Yoga
- Heart-shaped firework particles burst repeatedly
- Quote text fades in ~2s after ending starts
- Sub text fades in after quote

- [ ] **Step 8.4: Commit**

```bash
git add animations.js stages.js
git commit -m "feat: Grand Finale — aurora background, blooming flowers, heart fireworks, pixel reunion"
```

---

## Task 9: GitHub Pages Deploy

**Files:**
- No code changes needed

- [ ] **Step 9.1: Create GitHub repo and push**

```bash
git remote add origin https://github.com/<your-username>/ForMyLove.git
git branch -M main
git push -u origin main
```

- [ ] **Step 9.2: Enable GitHub Pages**

In repository → Settings → Pages → Source: Deploy from branch `main`, folder `/` (root) → Save.

- [ ] **Step 9.3: Wait and verify**

After ~60s, open `https://<your-username>.github.io/ForMyLove/`. Full run-through one more time to confirm everything works on the live URL.

- [ ] **Step 9.4: Share the link**

Send the GitHub Pages URL to your girlfriend. 💖

---

## Self-Review

**Spec coverage:**
- ✅ 6 stages + ending, correct names and types
- ✅ No card borders — content floats freely over background
- ✅ 6 progress dots with active/done states
- ✅ `state.name`, `state.favoriteColor`, `state.companion` collected and used
- ✅ Empty input → shake animation; stage 6 wrong answer → shake + hint after 2 attempts
- ✅ Vortex suck → flash → streak explosion on every transition
- ✅ Final transition → `_startBgWarm()` fades in ending-canvas
- ✅ Ending canvas renders bright aurora radial gradient
- ✅ Flowers bloom from bottom in `state.favoriteColor`
- ✅ Companion emoji appears in ending
- ✅ Pixel art Princess + Prince Yoga with labels
- ✅ Heart-shaped fireworks via parametric heart equation
- ✅ Affirmations fade in line-by-line via Anime.js (stages 4 & 5)
- ✅ GitHub Pages compatible — zero build step
- ✅ Anime.js via CDN only, zero image files

**Type consistency:** All function names consistent across tasks — `renderPrincess`, `renderPrince`, `renderCompanion`, `renderPixelArt`, `colorNameToHex`, `startBackground`, `playTransition`, `playEnding`, `buildStage`, `buildEnding`, `goToStage`, `advance`, `_updateDots`.
