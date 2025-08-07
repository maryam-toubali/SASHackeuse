//Exercice1
let personne = {
    nom: "Maryam",
    age: 17,
}
console.log(personne.nom)

//Exercice2
personne.age = 27
console.log(personne.age)

//Exercice3
personne.profession = "Développeuse"
console.log(personne.profession)

//Exercice4
function presentation(personne) {console.log(`Bonjour, je m'appelle ${personne.nom} et j'ai ${personne.age} ans.`)}
presentation(personne)

//exercice5
let etudiant = {
    nom: "Maryam",
    notes: [15, 18, 20],
    moyenne: function() {
        let moy = 0;
        for (let note of etudiant.notes) {
            moy += note;
        }
        return moy / etudiant.notes.length
    }
}
console.log(etudiant.moyenne())