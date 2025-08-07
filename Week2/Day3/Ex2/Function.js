//Exercice1
function afficher() {
    console.log(`Bienvenue`)
}
afficher();

//Exercice2
function saisir() {
    let name = prompt("Entrez votre nom :");
    console.log(`Bonjour, ${name}`);
}
saisir();

//Exercice3
function pair () {
    let number = parseInt(prompt("Entrez un nombre :"));
    if (number % 2 === 0) {
        console.log(`${number} est un nombre pair.`);
    } else {
        console.log(`${number} est un nombre impair.`);
    }
}
pair();

//Exercice4
function square (number) {
    return number * number;
}
let num = parseInt(prompt("Entrez un nombre :"));
console.log(square(num))

//Exercice5
let numbers = [7, 7, 7, 6]
function somme () {
    let result = 0;
    for (let n of numbers) {
    result += n ;
}
    return result;
}
console.log(somme())

//Exercice6
function data () {
let tab = [];
for (let i = 0; i < 5; i++) {
    tab[i] = parseInt(prompt("Entrez un nombre :"));
}
return tab;
}
console.log(data());

//Exercice7
let table = [50, 10, 15, 20, 25];
function maximum () {
    let max = table[0];
    for(let i = 1; i < table.length; i++) {
        if (table[i] > max ) {
            max = table[i];
        }
    }
    return max;
}
console.log(maximum());

//Exercice8
function palindrome() {
    let word = prompt(`Entrer un mot`).toLowerCase()
    let reversedWord = word.split('').reverse().join('').toLowerCase()
    if(word === reversedWord) {
        console.log(`Ce mot est un palindrome`)
    } else {
        console.log(`Ce mot n'est pas un palindrome`)
    }
}
palindrome()

//Exercice9
function multiplTab (num) {
    for (let i = 1; i <= 10; i++) {
        console.log(`${num} x ${i} = ${num * i}`)
        }
    }
num = prompt(`Entrer un nombre:`)
multiplTab(num)


//Exercice10
function moyenne() {
    let tab = [];
    let nb = parseInt(prompt("Combien de notes voulez-vous saisir ?"));
    for (let i = 0; i < nb; i++) {
        tab.push(parseInt(prompt("Entrez une note :")));
    }
        let sum = tab.reduce((a, b) => a + b, 0);
        let moy = sum / tab.length;
        console.log(`La moyenne est de ${moy}`);
}
moyenne()





