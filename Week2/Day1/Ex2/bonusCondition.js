//🔸 Exercices bonus avec conditions
let poids = 70;
let taille = 1.75;
let imc = poids / (taille * taille);
// Vérifie si l’IMC est supérieur à 25
console.log(imc > 25); // true

let userInput = "";
// Vérifie si l'utilisateur a saisi quelque chose (non vide)
console.log(userInput !== ""); // false

let stock = 0;
// Affiche "Rupture" si stock est égal à 0
if (stock = 0) {
    console.log("Rupture");
}

let note = 9;
// Affiche "Ajourné" si note < 10, sinon "Admis"
if (note < 10) {
    console.log("Ajourné")}
else {
    console.log("Admis");}

let a = null;
let b = undefined;
// Teste les différents cas de comparaison (== et ===)
console.log(a == b); // true
console.log(a === b); // false