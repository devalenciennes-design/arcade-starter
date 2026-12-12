// ArcadeOps follow-along starter.
// index.html and styles.css are already built. You only write JavaScript here.
// Fill in each TODO as the lectures move forward. The page is loaded with
// <script defer src="app.js"></script>, so the whole DOM exists when this runs.

// --- Selecting nodes -------------------------------------------------------
// TODO: grab the nodes you will touch and store each in its own const.
//   #revenue, .revenue-bar, #top-score, #play-count, #log-play,
//   #player-name, #add-player-form, .leaderboard, .clock, the .cabinet rows.

// --- Click: log a play -----------------------------------------------------
// TODO: keep a plays counter starting at 0. On click of #log-play, add one and
//       write the new value into #play-count with textContent.

// --- Input: mirror the new player name -------------------------------------
// TODO: on the "input" event of #player-name, read event.target.value and
//       mirror it onto the page so the typing shows up live.

// --- classList: flip a cabinet online/offline ------------------------------
// TODO: on click of a .cabinet row, toggle the "offline" class on its .status
//       badge and update its text to "online" or "offline".

// --- Submit: add a player to the leaderboard -------------------------------
// TODO: on "submit" of #add-player-form, call event.preventDefault(), read the
//       typed name, append a new <li> row to the leaderboard, then clear the input.

// --- Timers: bring the dashboard to life on its own ------------------------
// TODO: with setInterval, tick the .clock every second, creep the revenue up
//       (update #revenue and the .revenue-bar width), and reshuffle the
//       leaderboard. Store the interval id and clearInterval it when needed.
