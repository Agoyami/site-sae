
const form = document.getElementById("form-organisation");

const blocEntreprise = document.getElementById("bloc-entreprise");
const blocAssociation = document.getElementById("bloc-association");
const blocVoyage = document.getElementById("bloc-voyage");
const voyageEntreprise = document.getElementById("voyage-entreprise");
const voyageAssociation = document.getElementById("voyage-association");


function basculer(bloc, afficher) {
  bloc.hidden = !afficher;
  bloc.disabled = !afficher;
}

function majAffichage() {
  const type = form.elements["type_organisation"].value; 
  const voyage = form.elements["organise_voyage"].value;
  const veutVoyager = voyage === "Oui" || voyage === "Peut-être";

  basculer(blocEntreprise, type === "Entreprise");
  basculer(blocAssociation, type === "Association");
  basculer(blocVoyage, veutVoyager);
  basculer(voyageEntreprise, veutVoyager && type === "Entreprise");
  basculer(voyageAssociation, veutVoyager && type === "Association");
}

form.addEventListener("change", (event) => {
  if (event.target.name === "type_organisation" || event.target.name === "organise_voyage") {
    majAffichage();
  }
});

form.addEventListener("reset", () => {

  setTimeout(majAffichage, 0);
  form.classList.remove("was-validated");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  form.classList.add("was-validated");

  if (!form.checkValidity()) {
    const premiereErreur = form.querySelector("input:invalid, select:invalid");
    if (premiereErreur) premiereErreur.focus();
    return;
  }

  alert("Merci pour vos réponses !");
  form.reset(); 
});

majAffichage();