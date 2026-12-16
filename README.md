[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/zhangcc505-creator/somethings-wrong-dorm-404/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/zhangcc505-creator/somethings-wrong-dorm-404/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Entered in [Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400) on make.fun. Run it: open `game/index.html` in a desktop browser, or `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` to hand it in.

# 👁 Something's Wrong: Dorm 404

**72 ROOMS · 576 ANOMALIES**

A horror spot-the-difference game set in a student dormitory that should
have been demolished years ago. You are the night guard. Every one of the
72 rooms has **eight things in it that should not be there** — 576
anomalies in total, drawn from 44 kinds: the second face in the mirror,
the clock that strikes thirteen, the hand under the bunk, the eye in the
instant noodles, the poster that now says RUN.

Two pictures sit side by side. The left one is **NORMAL** — bunk beds,
a cluttered desk, laundry on the line, fairy lights, moonlight through
the curtains. The right one is **WRONG**: the same room, furnishing for
furnishing, with the anomalies hidden inside it. Click a wrong thing on
either picture and it vanishes, ringed on both, while the counter of how
many remain ticks down.

But every removal has a **35% chance of waking something**: a face where
no face should be, eyes opening in the dark, a whisper behind you,
flickering lights, a glitching room. At least once per room. Never more
than three times. Probably.

## How to play

Open `game/index.html` in a desktop browser. No install, no network.

- **Compare** NORMAL (left) against WRONG (right). **Click** anything
  that should not be there, on either picture. Found anomalies vanish
  from the right picture and are ringed on both; the remaining counter,
  combo and case log update.
- **Wrong clicks** cost 12 sanity. At zero sanity the room keeps its
  secrets.
- **Tools**: 💡 HINT pulses around one remaining anomaly (−50 points),
  🔍 LOUPE magnifies ×2.1 under your cursor, 🔦 UV light (3 charges per
  room) makes anomaly traces glow purple.
- **72-room dormitory map** across six wings, star ratings per room,
  progress saved between visits.
- **Keys**: `H` hint · `L` loupe · `U` UV light · `M` mute ·
  `R` restart room · `Esc` pause.
- Scares and sound can be switched off on the title screen.

## What's inside

- 72 procedurally furnished dorm rooms (seeded generation: palette,
  layout, posters, bedding, clutter and anomaly picks differ per room),
  each rendered with 40+ visible furnishings — bunk beds, desk with
  monitor/keyboard/lamp/noodles/kettle, wardrobe, mirror, shelf,
  laundry line, fairy lights, basketball, guitar, backpack, slippers,
  wash basin, power strip and more.
- One drawing routine renders both panels, so the two pictures are
  identical except for the anomalies themselves.
- 44 anomaly kinds, 8 hidden per room, 576 in total.
- Combo scoring, sanity, timer, hint/loupe/UV tools, case log,
  dormitory map, pause, star-rated clear screen.
- All art drawn in code, all sound synthesized with WebAudio.
  Single HTML file, fully offline.

## License

MIT — see `LICENSE`.
