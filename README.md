# Cardboard Castle

A phone tower-defence game. You are a stray cat defending a cardboard box at
the end of an alley. A second cat lives alongside the game: feed him, name him,
tell him what you care about, and he brings home real published research.

Play it: https://404-cat-not-found.github.io/cardboard-castle/

On a phone, open that link and choose **Add to Home Screen**. It then opens
full screen, with no browser chrome.

## How it fits together

| File | What it is |
| --- | --- |
| `index.html` | The whole game: rendering, levels, the cat, English and Spanish |
| `worlds/world-1.js` | One file per world. Adding a world means adding a file like it |
| `pool.json` | The papers the cat can bring home, refreshed by a scheduled task |
| `sw.js`, `manifest.webmanifest` | What makes it installable and playable offline |
| `*.png`, `*.webp` | Art. Every sprite is anchored at its feet, exported at 2x |

The same `index.html` runs here and as a Claude artifact. Inside Claude the
cat reads the shared pool and saves from the artifact database; hosted here
there is no database, so the papers come from `pool.json` and progress is
kept in the browser, on one device.

## Languages

English and Spanish, picked up from the phone's language, with a toggle in the
map and den headers. Translations live in the `ES` table in `index.html`,
keyed by the English string — a missing one falls back to English rather than
breaking. The subjects the cat hunts must stay in step with the rotation list
the forager uses, or a player picks a subject nobody is collecting.
