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
