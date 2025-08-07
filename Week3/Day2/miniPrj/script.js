const sessions = ["Matin", "Après-midi"];
const options = [
  { label: '<i class="fas fa-utensils"></i> Déjeuner sur place (+150dh)', value: "Déjeuner" },
  { label: '<i class="fas fa-car"></i> Parking privé (+100dh)', value: "Parking" },
  { label: '<i class="fas fa-gift"></i> Pack goodies (+50dh)', value: "Goodies" }
];

// Remplir la liste des sessions
const sessionSelect = document.getElementById("session");
sessions.forEach(s => {
  const option = document.createElement("option");
  option.value = s.toLowerCase();
  option.textContent = s;
  sessionSelect.appendChild(option);
});

// Générer les options supplémentaires
const optionsContainer = document.getElementById("options-container");
options.forEach(opt => {
  const wrapper = document.createElement("label");
  wrapper.className = "checkbox-option";

  const input = document.createElement("input");
  input.type = "checkbox";
  input.value = opt.value;
  input.name = "options";

  const text = document.createElement("span");
  text.innerHTML = opt.label;

  wrapper.appendChild(input);
  wrapper.appendChild(text);
  optionsContainer.appendChild(wrapper);
});

// Validation et message de confirmation
document.getElementById("registration-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const session = sessionSelect.value;
  const optionsChecked = [...document.querySelectorAll('input[name="options"]:checked')].map(c => c.value);

  if (!name || !email || !session) {
    alert("Veuillez remplir tous les champs obligatoires.");
    return;
  }

  const confirmation = document.getElementById("confirmation-message");
  confirmation.textContent = `Merci ${name} ! Inscription confirmée pour la session "${session}". Options : ${optionsChecked.join(", ") || "Aucune"}.`;
});
