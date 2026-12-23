# Cardboard Castle

A phone tower-defence game. You are a stray cat defending a cardboard box at
the end of an alley. A second cat lives alongside the game: feed him, name him,
tell him what you care about, and he brings home real published research.

**Play it: https://404-cat-not-found.github.io/cardboard-castle/**

English and Spanish. It works in any phone browser, and installs to your Home
Screen so it opens full screen with no browser chrome around it.

## Install it on your phone

**iPhone and iPad** — it has to be Safari, not Chrome.

1. Open the link above in Safari
2. Tap **Share**, the square with an arrow, at the bottom of the screen
3. Scroll down and tap **Add to Home Screen**
4. Tap **Add**
5. Open it from the new icon, and turn the phone sideways

**Android** — Chrome.

1. Open the link above in Chrome
2. Tap the **⋮** menu, top right
3. Tap **Add to Home screen**, sometimes shown as **Install app**
4. Tap **Install** or **Add**
5. Open it from the icon or your app drawer

Tapping the link inside Instagram, WhatsApp or another app won't offer this.
Open it in Safari or Chrome first — there's usually an "open in browser"
option in that app's corner menu.

## Things worth knowing

Progress is saved on the phone you play on, and does not follow you to another
device. Clearing your browser data clears the game.

The cat won't fetch anything until you have fed him, named him, and told him
what you want him looking for. He goes out three times a day after that.

It works offline once you have opened it a first time.

## Telling me something is wrong

Open an issue: https://github.com/404-Cat-not-found/cardboard-castle/issues/new

There's also a link on the title screen. What phone, what browser, and where
in the game it happened is usually enough to find it.

## How the code fits together

| File | What it is |
| --- | --- |
| `index.html` | The whole game: rendering, levels, the cat, English and Spanish |
| `worlds/world-1.js` | One file per world. Adding a world means adding a file like it |
| `pool.json` | The papers the cat can bring home, refreshed by a scheduled task |
| `sw.js`, `manifest.webmanifest` | What makes it installable and playable offline |
| `*.png`, `*.webp` | Art. Every sprite is anchored at its feet, exported at 2x |

The same `index.html` runs here and as a Claude artifact. Inside Claude the cat
reads the shared pool and saves from the artifact database; hosted here there
is no database, so the papers come from `pool.json` and progress stays in the
browser.

Translations live in the `ES` table in `index.html`, keyed by the English
string, so a missing one falls back to English rather than breaking. A paper's
title is never translated in place: the Spanish rendering is shown as a gloss
with the real published title underneath it, because a paper cannot be looked
up under a name its authors never gave it.
