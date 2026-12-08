const form = document.getElementById("form-habitants");
const blocProjet = document.getElementById("bloc-projet");

function gererAffichageProjet() {
  const veutAssister = form.elements["souhaite_assister"].value === "Oui";
  blocProjet.hidden = !veutAssister;
  blocProjet.disabled = !veutAssister;
}

form.addEventListener("change", (event) => {
  if (event.target.name === "souhaite_assister") {
    gererAffichageProjet();
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  form.classList.add("was-validated");

  if (!form.checkValidity()) {
    return;
  }

  alert("Merci, vos réponses ont bien été enregistrées !");
  form.reset();
  form.classList.remove("was-validated");
  gererAffichageProjet();
});

form.addEventListener("reset", () => {
  setTimeout(gererAffichageProjet, 0);
  form.classList.remove("was-validated");
});

gererAffichageProjet();
