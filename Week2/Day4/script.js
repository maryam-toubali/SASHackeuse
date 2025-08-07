//1
const h1 = document.querySelector('h1');
h1.textContent = "Bienvenue dans le mindset CTO !"

//2
const p = document.querySelector('p');
p.style.color = "lightblue";

//3
const ul = document.querySelector('ul');
const li = document.createElement('li');
li.textContent = "Former une vision long terme"
ul.appendChild(li)

//4
const img = document.querySelector('img');
img.remove();

//5
const a = document.querySelectorAll('nav a')[2];
a.setAttribute('href', 'mailto:cto@entreprise.com')

//6
const form = document.querySelector('form');
form.style.display = "";  //"none"

//7
const date = new Date().toLocaleDateString();
const dateElement = document.createElement('p');
dateElement.textContent = date;
h1.append(dateElement);

//8
const textarea = document.querySelector('textarea');
textarea.placeholder = "Votre question sur la stratégie technique"

//9
p.classList.add('important')

//10
const bottom = document.createElement("bottom")
botton.innerText = "Télécharger le guide CTO"
form.insertAdjacentElement('afterend', bottom);

//11
const items = document.querySelectorAll('li');
console.log(`Il y a ${items.length} éléments <li> dans la page.`);






