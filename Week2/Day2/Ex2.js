const crName = "user";
const crPass = "pass";

for (let user = 1; user <= 3; user++) {
  let userName = prompt(`Utilisateur ${user-1} - Entrez votre nom :`);

  if (userName === nomCorrect) {
    let password;
    let successCnx = false;
    let tentative = 0;

    while (tentative < 3) {
      password = prompt(`Tentative ${tentative + 1} - Entrez votre mot de passe :`);

      if (password === crPass) {
        alert("Connexion réussie !");
        successCnx = true;
        break;
      } else {
        alert("Mot de passe incorrect.");
      }

      tentative++;
    }

    if (!successCnx) {
      alert("Trop de tentatives. Accès refusé.");
    }

  } else {
    alert("Nom d'utilisateur incorrect.");
  }

}
