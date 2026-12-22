import { mettreAJourCV } from "./cv.js";

const formulaire = document.querySelector("#form-cv");
const cv = document.querySelector("#cv");
const listeCompetences = document.querySelector("#cv-competences");
const boutonImprimer = document.querySelector("#bouton-imprimer");
const boutonAjouterExperience =
    document.querySelector("#ajouter-experience");
const boutonAjouterFormation =
    document.querySelector("#ajouter-formation");
const experiencesContainer =
    document.querySelector("#experiences-container");
const formationsContainer =
    document.querySelector("#formations-container");
const modeleExperience =
    document.querySelector("#experience-template");
const modeleFormation =
    document.querySelector("#formation-template");

function actualiserApercu() {
    mettreAJourCV(formulaire, cv, listeCompetences);
}

function ajouterBloc(modele, conteneur) {
    const nouveauBloc =
        modele.content.firstElementChild.cloneNode(true);

    conteneur.appendChild(nouveauBloc);
    actualiserApercu();
    nouveauBloc.querySelector("input, textarea, select").focus();
}

formulaire.addEventListener("input", actualiserApercu);
formulaire.addEventListener("change", actualiserApercu);

boutonAjouterExperience.addEventListener("click", () => {
    ajouterBloc(modeleExperience, experiencesContainer);
});

boutonAjouterFormation.addEventListener("click", () => {
    ajouterBloc(modeleFormation, formationsContainer);
});

boutonImprimer.addEventListener("click", () => {
    window.print();
});

actualiserApercu();
