// document.querySelectorAll('.project-card').forEach(card => {
//   card.addEventListener('click', () => {
//     document.querySelectorAll('.project-card').forEach(c => {
//       if (c !== card) c.classList.remove('active');
//     });
//     card.classList.toggle('active');
//   });
// });

const projectCard = document.querySelector('.projet-card')
for(let card of projectCard) {
  card.addEventLisenner('click', function(){
    for(let c of projectCard){
      c.classList.remove('active')
    }
      card.classList.add('active')
  })
}