// //1
// let l = 1;
// let L = 3;
// let calculerSurface = (l,L) =>  l * L

// //2
// let age = parseInt(prompt('Entrer votre age:'))
// let verifierMajorite = age => age>=18? console.log('Vous êtes majeur'):console.log('Vous êtes mineur')

// //3
// let prenom = prompt('Entrer votre prenom:')
// let metier = prompt('Entrer votre metier:')
// let creeMessage = (prenom, metier) => `Bonjour ${prenom}, vous travaillez comme ${metier}. Bienvenue !`

//4
let produit = {
    nom: prompt('Entrer le nom du produit:'),
    prixHT: parseFloat(prompt('Entrer le prix HT du produit:')),
    tauxTVA: parseFloat(prompt('Entrer le taux de TVA:'))
}
let {nom, prixHT, tauxTVA} = produit // distractering

let afficherPrix = ({nom, prixHT, tauxTVA = 20}) =>
    {   montantTVA = prixHT * tauxTVA/100
        return `${nom} : ${prixHT + montantTVA}` }

console.log(afficherPrix(produit))

//5
let utilisateur = {
    
}