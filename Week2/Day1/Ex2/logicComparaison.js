//🔹 Exercices de logique avec comparaison
let score = 90;
// Affiche "Excellent" si score > 85
if (score > 85) console.log("Excellent")

let age = 18;
// Affiche "Majeur" si age >= 18 sinon "Mineur"
(age >= 18) ? console.log("Majeur") : console.log("Mineur");

let motDePasse = "azerty";
let confirmation = "azerty";
// Vérifie si les deux champs sont identiques
console.log(motDePasse == confirmation);

let produit = "ordinateur";
let categorie = "Ordinateur";
// Compare en ignorant la casse (utilise toLowerCase)
console.log(produit == categorie.toLowerCase());

let num1 = 12;
let num2 = 12;
let num3 = "12";
// Quelle est la différence entre == et === pour ces trois ?
console.log(num1 == num2); // true
console.log(num1 == num3); // true
console.log(num1 === num3); // false
console.log(num1 === num2); // true
console.log(num2 === num3); // false