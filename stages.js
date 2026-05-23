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
}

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
}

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
}

function buildEnding() {
  const el = document.getElementById('stage-content');
  el.innerHTML = '';

  const wrap = document.createElement('div');
  wrap.style.cssText = 'display:flex;flex-direction:column;align-items:center;justify-content:center;';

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
