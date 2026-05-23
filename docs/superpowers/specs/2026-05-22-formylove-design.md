# ForMyLove — Design Spec
**Date:** 2026-05-22
**Status:** Approved

---

## Overview
A multi-stage interactive fantasy website built as a gift for Yoga's girlfriend. She plays as a princess lost in an enchanted valley, answers questions, receives affirmations, then meets Yoga (the Sorcerer Prince) at the end.

**Deployment:** GitHub Pages (static, no server)
**Stack:** HTML + CSS + vanilla JS + Anime.js (CDN) + Canvas API
**Language:** English
**Platform target:** Desktop/laptop

---

## Visual Theme — "Enchanted Cosmos"
Fusion of Enchanted Night × Cosmic Love:
- **Background:** Deep black-purple (`#03001e`, `#1a0533`, `#2d0b5e`)
- **Accents:** Aurora pink-magenta (`#ec38bc`), cosmic purple (`#7303c0`, `#a855f7`)
- **Glow:** Soft lilac (`#e8b4ff`, `#ffd6ff`, `#c084fc`)

### Live Background (Canvas)
Always-on animations running behind all stages:
- **Shooting stars** — fall diagonally, fade out with tail
- **Floating sparkles** — tiny particles drift upward, pulse glow, respawn
- **Orbiting particles** — 16 particles orbit a center ellipse at varying speeds, leave short trails
- **Drifting rune symbols** (✦ ⟡ ⬡ ✧) — large, very low opacity, rotate slowly as they drift upward
- **Nebula blobs** — 3 radial gradient blobs shift slowly around center

### Character Style
**Pixel art** via CSS grid divs, no external images:
- **Princess** — pink dress, lavender crown, rosy cheeks
- **Prince Yoga** — gold crown, purple-magenta robe

---

## Stage Structure

Content floats freely over the background — NO bordered card boxes, NO hard container outlines. Text, inputs, and buttons sit directly on the cosmic background.

| # | Name | Type | Key mechanic |
|---|------|------|--------------|
| 1 | The Lost Princess | Input | Enter name → `state.name` |
| 2 | The Enchanted Garden | Question | Favorite color → `state.favoriteColor` |
| 3 | The Magical Companion | Question | Magical creature → `state.companion` |
| 4 | The Enchanted Mirror — Part I | Affirmation | No input. Appreciation for her struggles & battles |
| 5 | The Enchanted Mirror — Part II | Affirmation | No input. Her smile, all extraordinary things she's done |
| 6 | The Summit Gate | Question | Must type "yoga" (case-insensitive) to proceed |
| 💖 | The Grand Finale | Ending | Personalized with name / color / companion |

Progress indicator: row of 6 dots at top. No dots on ending.

Stage 6 wrong answer: input shakes (CSS keyframe). Right answer: triggers transition.

---

## Transitions — Vortex Explosion

Every stage change: 3-phase Canvas animation (~1.4s):

**Phase 1 — Suck In (0–45%)**
- Stage content shrinks + fades toward center (CSS transform)
- Concentric vortex rings contract to center
- Particles fly inward from edges

**Phase 2 — Flash (45–55%)**
- Radial white-to-aurora flash from center
- New stage swapped in (scale 0, opacity 0) at peak flash

**Phase 3 — Explode Out (55–100%)**
- 28 light streaks burst outward from center
- Expanding ring ripple fades
- New stage grows from scale(0.02) → scale(1), opacity fades in
- Center glow fades out

### Final Transition (Stage 6 → Ending)
After explosion, background **color-shifts from dark cosmic to bright warm aurora** — pink, gold, and white light flood the scene gradually. Ending is fully bright and celebratory.

---

## Ending — The Grand Finale

No boxes. Full-screen celebratory scene:
- Background shifts to bright aurora (pink, gold, white) over ~2s
- **Flowers bloom** from bottom (Canvas) — color matches `state.favoriteColor`
- **Companion** appears as pixel art beside the princess (mapped from `state.companion` text)
- **Pixel art reunion** — Princess + Prince Yoga center screen, 💖 between them
- **Heart fireworks** — Canvas particles that explode in heart shapes, aurora colors
- **Text:** `"You made it, [name]. I've been waiting for you."` + closing affirmation

---

## File Structure
```
ForMyLove/
├── index.html      ← single entry point
├── style.css       ← theme, typography, progress dots, stage layout
├── app.js          ← state object, stage navigation, transition trigger
├── stages.js       ← content & logic per stage
├── animations.js   ← Canvas bg loop + transition FX + ending scene
└── characters.js   ← pixel art CSS-grid definitions
```

## State Object
```js
const state = {
  name: "",
  favoriteColor: "",
  companion: "",
}
```

## Constraints
- GitHub Pages compatible — no build step, open `index.html` directly
- Anime.js via CDN only
- All pixel art via CSS div grids — zero image files
- Flowers & fireworks via Canvas API
