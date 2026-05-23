// app.js

const state = {
  name: '',
  favoriteColor: '',
  companion: '',
};

let _currentStage = 0;
let _transitioning = false;
let _queuedStage   = null;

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
  if (_transitioning) {
    _queuedStage = nextStage;
    return;
  }
  _transitioning = true;
  _queuedStage   = null;
  playTransition(
    () => goToStage(nextStage),
    nextStage === 'ending',
    () => {
      _transitioning = false;
      const inp = document.querySelector('#stage-content .magic-input');
      if (inp) inp.focus();
      if (_queuedStage !== null) {
        const q = _queuedStage;
        _queuedStage = null;
        advance(q);
      }
    }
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
