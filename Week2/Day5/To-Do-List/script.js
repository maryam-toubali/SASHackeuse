// Récupération des éléments HTML
const input = document.querySelector("input");
const button = document.querySelector("button");
const ul = document.querySelector("ul");

// Tableau global des tâches
let tasks = [];

// ➕ Ajouter une tâche
button.addEventListener("click", function () {
  const text = input.value.trim();
  if (text === "") return;

  // Ajout dans le tableau
  tasks.push({ text: text, completed: false });
  input.value = "";

  renderTasks();
});

// Fonction pour afficher toutes les tâches
function renderTasks() {
  ul.innerHTML = ""; // Nettoyer la liste

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task.text;

    // Marquer comme complétée
    if (task.completed) {
      li.classList.add("completed");
    }

    li.addEventListener("click", function () {
      tasks[index].completed = !tasks[index].completed;
      renderTasks();
    });

    // Supprimer une tâche
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑️";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", function (e) {
      e.stopPropagation(); // Empêcher le toggle
      tasks.splice(index, 1); // Supprimer du tableau
      renderTasks();
    });

    li.appendChild(deleteBtn);
    ul.appendChild(li);
  });
}
