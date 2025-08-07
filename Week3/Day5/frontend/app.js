const projectsContainer = document.getElementById('projects');
const form = document.getElementById('add-form');
let projects = [];

// Chargement initial
function loadProjects() {
  projectsContainer.innerHTML = '';
  projects.forEach((project, index) => {
    const card = document.createElement('div');
    card.className = 'project-card';

    card.innerHTML = `
      <img src="${project.image}" alt="${project.title}" />
      <div class="project-content">
        <div class="project-title">${project.title}</div>
        <p>${project.description}</p>
      </div>
      <div class="project-actions">
        <button class="action-btn" onclick="editProject(${index})">✏️</button>
        <button class="action-btn" onclick="deleteProject(${index})">🗑️</button>
      </div>
    `;

    projectsContainer.appendChild(card);
  });
}

// Ajouter un projet
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('title').value;
  const description = document.getElementById('description').value;
  const image = document.getElementById('image').value;

  projects.push({ title, description, image });
  form.reset();
  loadProjects();
});

// Supprimer un projet
function deleteProject(index) {
  if (confirm('Supprimer ce projet ?')) {
    projects.splice(index, 1);
    loadProjects();
  }
}

// Modifier un projet
function editProject(index) {
  const p = projects[index];
  const newTitle = prompt('Nouveau titre :', p.title);
  const newDesc = prompt('Nouvelle description :', p.description);
  const newImage = prompt('Nouvelle URL de l’image :', p.image);

  if (newTitle && newDesc && newImage) {
    projects[index] = {
      title: newTitle,
      description: newDesc,
      image: newImage,
    };
    loadProjects();
  }
}

// Initialiser
loadProjects();
