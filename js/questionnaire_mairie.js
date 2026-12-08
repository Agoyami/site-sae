const form = document.getElementById("form-mairie");
const blocManifestations = document.getElementById("bloc-manifestations");
const listeEpreuves = document.getElementById("liste-epreuves");
const modeleEpreuve = document.getElementById("modele-epreuve");
const boutonAjouter = document.getElementById("btn-ajouter");

let compteur = 0; 

function majAffichage() {
  const veutParticiper = form.elements["souhaite_participer"].value === "Oui";
  blocManifestations.hidden = !veutParticiper;
  blocManifestations.disabled = !veutParticiper;
}

function renumeroter() {
  const epreuves = listeEpreuves.querySelectorAll(".epreuve");
  epreuves.forEach((epreuve, index) => {
    epreuve.querySelector(".numero").textContent = index + 1;
    epreuve.querySelector(".btn-supprimer").hidden = epreuves.length === 1;
  });
}

function ajouterEpreuve() {
  compteur++;
  const html = modeleEpreuve.innerHTML.replaceAll("__N__", compteur);
  listeEpreuves.insertAdjacentHTML("beforeend", html);
  renumeroter();
}

function reinitialiserEpreuves() {
  listeEpreuves.replaceChildren();
  compteur = 0;
  ajouterEpreuve();
}

boutonAjouter.addEventListener("click", ajouterEpreuve);


listeEpreuves.addEventListener("click", (event) => {
  const bouton = event.target.closest(".btn-supprimer");
  if (bouton) {
    bouton.closest(".epreuve").remove();
    renumeroter();
  }
});

form.addEventListener("change", (event) => {
  if (event.target.name === "souhaite_participer") {
    majAffichage();
  }
});

form.addEventListener("reset", () => {
  reinitialiserEpreuves();

  setTimeout(majAffichage, 0);
  form.classList.remove("was-validated");
});


reinitialiserEpreuves();
majAffichage();