// Exercice 2 : Pair ou impair
let nombre = 8;
if (nombre % 2 == 0) {
    console.log("Pair");
} else {
    console.log("Impair");
}

// Exercice 3 : Note validée
let note = 20
if (note >= 10) {
    console.log("Validé");
} else {
    console.log("Echec");
}

// Exercice 4 : Catégoriser une température
let température = 26
if (température < 10) {
    console.log("Froid");
} else if (température >= 10 && température <= 25) {
    console.log("Tempéré");
} else {
    console.log("Chaud");
}

// Exercice 5 : Mode de passe sécurisé
let longueur = "motdepasse123";
let contientChiffre = true;
if (longueur.length >= 8 && contientChiffre === true) {
    console.log("Mot de passe sécurisé");
} else {
    console.log("Mot de passe faible");
}

// Exercice 6 : Autorisation d'accès
let isLoggedIn = true;
let hasPaidSubscription = false;
if (isLoggedIn === true && hasPaidSubscription === true) {
    console.log("Accès autorisé");
} else if (isLoggedIn === true && hasPaidSubscription === false) {
    console.log("Abonnement requis");
} else {
    console.log("Connexion requise")
}

// Exercice 7 : Meilleure matière
let noteMath = 15;
let noteFr = 12;
let noteInfo = 18;
if (noteMath > noteFr && noteMath > noteInfo) {
    console.log("La meilleure matière est les Mathématiques");
} else if (noteFr > noteMath && noteFr > noteInfo) {
    console.log("La meilleure matière est le Français");
} else {
    console.log("La meilleure matière est les Sciences");
}

// Exercice 8 : Culculer le prix final avec remise
let prix = 110
estMembre = true;
if (estMembre === true && prix >= 100) {
    console.log("Prix final avec remise : " + prix * 0.1);
} else {
    console.log("Prix final : " + prix);
}

// Exercice 9 : Bonus d'ancienneté
let anciennete = 2010
let salaire = 20000
let anneeActuelle = Date.now();
if (anneeActuelle - anciennete >= 5) {
    console.log(salaire + 500);
} else if ((anneeActuelle - anciennete >= 2) && (anneeActuelle - anciennete < 5)) {
    console.log(salaire + 200);
} else {
    console.log(salaire);
}

// Exercice 10 : Conditions imbriquées
let moyenne = 15;
if (moyenne >= 10) {
    if (moyenne >= 16) {
        console.log("Très bien");
    } else if (moyenne >= 14) {
        console.log("Bien");
    } else if (moyenne >= 12) {
        console.log("Assez bien");
    } else {
        console.log("Passable");
    }
} else {
    console.log("Refusé");
}
