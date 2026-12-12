const panier = [
  { nom: 'Livre', prix: 15, enStock: true },
  { nom: 'Stylo', prix: 3, enStock: false },
  { nom: 'Sac à dos', prix: 50, enStock: true }
];

// 1. On garde uniquement les produits en stock
const articlesDispo = panier.filter(produit => produit.enStock);
// Résultat : [ {Livre, 15}, {Sac à dos, 50} ]

// 2. On extrait uniquement les prix
const prixUnitaires = articlesDispo.map(produit => produit.prix);
// Résultat : [15, 50]

// 3. On calcule le total du panier avec reduce()
const total = prixUnitaires.reduce((accumulateur, prixActuel) => accumulateur + prixActuel, 0);
// Résultat : 65

// on affiche les resultats de nos filtrages

console.log(`on affiche les articles : ${articlesDispo} merci les template string `);
console.log(prixUnitaires);
console.log(articlesDispo);