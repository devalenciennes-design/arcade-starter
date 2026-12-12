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
 javascript
// Projet de démarrage ArcadeOps – Suivi du cours.
// index.html et styles.css sont déjà créés. Tu dois uniquement écrire le JavaScript ici.
// Complète chaque TODO au fur et à mesure des cours. La page est chargée avec
// <script defer src="app.js"></script>, donc tout le DOM est disponible à l'exécution.

// --- Sélection des éléments -----------------------------------------------
// TODO : récupère les éléments HTML que tu vas utiliser et stocke chacun dans
// une constante (const).
//   #revenue, .revenue-bar, #top-score, #play-count, #log-play,
//   #player-name, #add-player-form, .leaderboard, .clock, les lignes .cabinet.

// --- Clic : enregistrer une partie ----------------------------------------
// TODO : crée un compteur de parties commençant à 0.
// Lors d'un clic sur #log-play, ajoute 1 au compteur et
// affiche la nouvelle valeur dans #play-count avec textContent.

// --- Saisie : afficher le nouveau nom du joueur ----------------------------
// TODO : utilise l'événement "input" sur #player-name.
// Récupère event.target.value et affiche-le également sur la page
// afin que le texte saisi apparaisse en direct.

// --- classList : basculer une borne entre en ligne et hors ligne ------------
// TODO : lors d'un clic sur une ligne .cabinet, ajoute ou retire
// la classe "offline" du badge .status et mets à jour son texte
// en "online" ou "offline".

// --- Submit : ajouter un joueur au classement ------------------------------
// TODO : lors de l'événement "submit" de #add-player-form, appelle
// event.preventDefault(), récupère le nom saisi, ajoute un nouvel élément
// <li> au classement (leaderboard), puis vide le champ de saisie.

// --- Timers : animer automatiquement le tableau de bord --------------------
// TODO : utilise setInterval pour mettre à jour l'horloge (.clock) chaque seconde,
// faire augmenter progressivement le chiffre d'affaires (en mettant à jour
// #revenue et la largeur de .revenue-bar), et mélanger l'ordre des joueurs
// dans le classement (leaderboard).
//
// Stocke l'identifiant de l'intervalle et utilise clearInterval
// lorsque tu souhaites arrêter le minuteur.

crees le code

Voici le code JavaScript complet à mettre dans ton fichier app.js. Il reprend tous les TODO de ton exercice ArcadeOps.


javascript

// --- Sélection des éléments -----------------------------------------------

const revenue = document.querySelector("#revenue");
const revenueBar = document.querySelector(".revenue-bar");
const topScore = document.querySelector("#top-score");
const playCount = document.querySelector("#play-count");
const logPlay = document.querySelector("#log-play");
const playerName = document.querySelector("#player-name");
const addPlayerForm = document.querySelector("#add-player-form");
const leaderboard = document.querySelector(".leaderboard");
const clock = document.querySelector(".clock");
const cabinets = document.querySelectorAll(".cabinet");

// --- Click : log a play ----------------------------------------------------

let plays = 0;

logPlay.addEventListener("click", () => {
    plays++;
    playCount.textContent = plays;
});

// --- Input : mirror the new player name -----------------------------------

playerName.addEventListener("input", (event) => {
    const name = event.target.value;

    // Afficher le nom saisi en direct
    topScore.textContent = name;
});

// --- classList : flip a cabinet online/offline -----------------------------

cabinets.forEach((cabinet) => {
    cabinet.addEventListener("click", () => {
        const status = cabinet.querySelector(".status");

        status.classList.toggle("offline");

        if (status.classList.contains("offline")) {
            status.textContent = "offline";
        } else {
            status.textContent = "online";
        }
    });
});

// --- Submit : add a player to the leaderboard ------------------------------

addPlayerForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = playerName.value.trim();

    if (name === "") return;

    const newPlayer = document.createElement("li");
    newPlayer.textContent = name;

    leaderboard.appendChild(newPlayer);

    playerName.value = "";
    topScore.textContent = "";
});

// --- Timers : bring the dashboard to life ----------------------------------

let revenueAmount = 1000;

let intervalId = setInterval(() => {

    // Mettre à jour l'horloge
    clock.textContent = new Date().toLocaleTimeString();

    // Augmenter le chiffre d'affaires
    revenueAmount += 10;
    revenue.textContent = revenueAmount + " €";

    // Mettre à jour la barre de progression
    revenueBar.style.width = Math.min(revenueAmount / 20, 100) + "%";

    // Mélanger les joueurs du classement
    const players = Array.from(leaderboard.children);

    players.sort(() => Math.random() - 0.5);

    players.forEach((player) => {
        leaderboard.appendChild(player);
    });

}, 1000);

// Pour arrêter le minuteur :
// clearInterval(intervalId);
À quoi servent les principales fonctions ?
querySelector() : sélectionne un élément HTML.

addEventListener() : détecte un événement (clic, saisie, envoi).

textContent : modifie le texte affiché.

classList.toggle() : ajoute ou retire une classe CSS.

createElement() : crée un nouvel élément HTML.

appendChild() : ajoute un élément dans la page.

setInterval() : répète une action à intervalles réguliers.

clearInterval() : arrête le minuteur.