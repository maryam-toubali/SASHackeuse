//ch1
const btn1 = document.querySelector('#changeColor')
const texte = document.querySelector('#texte')
btn1.addEventListener('click', function(){
    texte.style.color = "red"
})

//ch2
const input = document.querySelector("input")
const btn2 = document.querySelector("#addButton")
const ul = document.querySelector("ul")
btn2.addEventListener('click', function(){
    const li = document.createElement("li")
    if(input.value != ""){
    li.textContent = input.value
    ul.appendChild(li)
    input.value = ""
    }
})

//ch3
btn2.addEventListener('click', function() {
    const li = ul.lastElementChild;
    const btn3 = document.createElement("button");
    btn3.textContent = "Supprimer";
    btn3.addEventListener("click", function() {
        li.remove();
    });
    li.appendChild(btn3);
});

//ch4
const btn4 = document.getElementById('clickBtn');
const count = document.getElementById('count');
let cmpt = 0;
btn4.addEventListener('click', () => {
    cmpt++;
    count.textContent = cmpt;
});
