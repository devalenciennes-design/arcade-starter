# ArcadeOps follow-along starter

This folder is the prebuilt HTML/CSS starter for the D01 lectures on the DOM, events, and timers. It is the ArcadeOps dashboard the lectures keep coming back to: the instructor downloads it and codes the page to life live, one concept at a time, while students follow along.

> Manual action required: zip this folder and upload it once to S3 (see below). These source files are the content of that zip. The first lecture links to the S3 archive, not to this folder.

## What the starter contains

- `index.html`: the ArcadeOps dashboard, fully built (revenue card with a progress bar, top score, plays counter, a live leaderboard with an add-player form, and cabinet status badges). It already loads `app.js` with `defer`.
- `styles.css`: the styling, including `.status.online` / `.status.offline` for the cabinet badges, the `.revenue-bar { transition: width }` rule so the bar slides, and `.leaderboard li.leader` for the highlighted top row.
- `app.js`: a near-empty file with `// TODO:` comments at every spot the lectures animate. This is the only file you fill in.

test nano ctrl x to quit

The markup ids and classes are the contract the JavaScript targets: `#revenue`, `.revenue-bar`, `#top-score`, `#play-count`, `#log-play`, `#player-name`, `#add-player-form`, `.leaderboard`, `.clock`, and the `.cabinet` rows with their `.status` badges.

## Expected zip filename

```
arcadeops-starter.zip
```

The zip must contain the folder `arcadeops-starter/` with `index.html`, `styles.css`, `app.js`, and this `README.md`.

## Where instructors deposit it

Upload `arcadeops-starter.zip` to the Jedha Fullstack S3 bucket at:

```
https://product-builder-fullstack.s3.eu-west-3.amazonaws.com/M04_AI-Front-End-Development/arcadeops-starter.zip
```

That URL is already linked from the first DOM lecture. If S3 is unavailable, distribute the zip through the cohort's usual file channel and update the lecture link accordingly.

## How you use it

1. Download `arcadeops-starter.zip` from the link in the lecture.
2. Unzip it and open the `arcadeops-starter/` folder in Cursor.
3. Open `index.html` in the browser with the console open to confirm the dashboard renders.
4. Fill `app.js` as the lectures progress: select nodes, wire the "Log a play" counter, mirror the new-player input, toggle a cabinet badge, add a player on submit, then animate the page with timers.

The finished version lives in the sibling `arcadeops-final/` folder (same `index.html` and `styles.css`, with a complete `app.js`). Use it to check your work or to recover the end state shown in the recorded demos.

## Remaining manual action

Zip this folder as `arcadeops-starter.zip` (without any `.DS_Store` or editor files), upload it to the S3 path above, and confirm the link opens before the cohort starts the day.
