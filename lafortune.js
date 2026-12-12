const etudiants = ["ingrid", "Bertrand", "Tahar", "Damien", "Élise"];
const indexAleatoire = Math.floor(Math.random() * etudiants.length);

console.log(`🎯 C'est au tour de notre gagnant du jour : ${etudiants[indexAleatoire]} !`);
