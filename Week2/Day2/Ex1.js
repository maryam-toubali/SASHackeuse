//🔹 Partie 1 – Déclaration & accès aux éléments
let panier = ["pomme", "banane", "kiwi"];
console.log(panier[0]);
console.log(panier.length - 1);
panier[1] = "orange";
panier.push("fraise");
panier.unshift("mangue");
panier.pop(-1) // panier.splice(panier.length - 1, 1);

//🔹 Partie 2 – Méthodes classiques
console(panier.length)
if (panier.includes("kiwi")) {
    console.log("Kiwi est dans le panier");
} else {
    console.log("Kiwi n'est pas dans le panier");
}
// console.log(panier.indexOf("kiwi") !== -1 ? "Kiwi est dans le panier" : "Kiwi n'est pas dans le panier");
console.log(panier.indexOf("pomme"));
log(panier.slice(0, 2));
console.log(panier.splice(2, 1));
console.log(panier.splice(1, 0, "cerise", "mangue"));

//🔹 Partie 3 – Tableaux imbriqués
let panierCategories = [
["pomme", "banane"],
["lait", "fromage"],
["savon", "shampoing"]
];
console.log(panierCategories[1][0]);
if (panierCategories[2][1] === "shampoing") {
    panierCategories[2][1] = "gel douche";
}
if (panierCategories.length < 4) {
    panierCategories.push(["poulet", "steak"]);
}
console.log(panierCategories[0].join(", "));