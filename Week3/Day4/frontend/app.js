courriger : // const apiUrl = "http://localhost:4000/recipes";

// // 📌 Message dans la zone résultat
// function showResult(message) {
//   const resultDiv = document.getElementById("result");
//   resultDiv.textContent = message;
// }

// // 📚 Exemple de recette à envoyer
// const exempleRecette = {
//   title: "Pizza Margherita",
//   ingredients: ["farine", "tomate", "mozzarella"],
//   steps: "Mélanger, cuire, déguster.",
//   duration: "45 minutes"
// };

// // ➕ Créer (POST)
// function ajouterRecette() {
//   fetch(apiUrl, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json"
//     },
//     body: JSON.stringify(exempleRecette)
//   })
//     .then(res => res.json())
//     .then(data => showResult(✅ Recette ajoutée : ${data.title}))
//     .catch(() => showResult("❌ Erreur lors de l'ajout"));
// }

// // 📖 Lire (GET)
// function afficherRecettes() {
//   fetch(apiUrl)
//     .then(res => res.json())
//     .then(data => {
//       if (data.length === 0) {
//         showResult("📭 Aucune recette trouvée.");
//       } else {
//         const titres = data.map(r => • ${r.title}).join("\n");
//         showResult(📚 Recettes :\n${titres});
//       }
//     })
//     .catch(() => showResult("❌ Erreur lors de la récupération"));
// }

// // ✏️ Modifier (PUT, ici sur ID = 1 pour test)
// function modifierRecette(id = 1) {
//   const modifie = { ...exempleRecette, title: "Pizza Modifiée 🍕" };

//   fetch(${apiUrl}/${id}, {
//     method: "PUT",
//     headers: {
//       "Content-Type": "application/json"
//     },
//     body: JSON.stringify(modifie)
//   })
//     .then(res => res.json())
//     .then(data => showResult(✏️ Recette modifiée : ${data.title}))
//     .catch(() => showResult("❌ Erreur lors de la modification"));
// }

// // 🗑 Supprimer (DELETE, ici sur ID = 1 pour test)
// function supprimerRecette(id = 1) {
//   fetch(${apiUrl}/${id}, {
//     method: "DELETE"
//   })
//     .then(() => showResult(🗑 Recette supprimée (ID ${id})))
//     .catch(() => showResult("❌ Erreur lors de la suppression"));
// }

// // 🎯 Attacher les événements aux boutons
// document.querySelector(".add-btn").addEventListener("click", ajouterRecette);
// document.querySelector(".read-btn").addEventListener("click", afficherRecettes);
// document.querySelector(".update-btn").addEventListener("click", () => modifierRecette(1));
// document.querySelector(".delete-btn").addEventListener("click", () => supprimerRecette(1));


const afficher = document.getElementById('afficher');

afficher.addEventListener('click', () => {
  axios.get('http://localhost:4000/recipes')
    .then(res => {
      const data = res.data;
      const resultat = document.getElementById('result');

      const htmlCards = data.map(i => `
        <div class="card">
          <h2>${i.title}</h2>
          <p><strong>Ingrédients :</strong> ${Array.isArray(i.ingredients) ? i.ingredients.join(', ') : i.ingredients}</p>
          <p><strong>Étapes :</strong> ${i.steps}</p>
          <p><strong>Durée :</strong> ${i.duration}</p>
        </div>
      `);

      resultat.innerHTML = htmlCards.join('');
    })
});
