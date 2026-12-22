export function mettreAJourCV(formulaire, cv, listeCompetences) {
    const donnees = formulaire.elements;

    document.querySelector("#cv-nom").textContent =
        lireValeur(donnees, "nom") || "Votre nom";

    const coordonnees = [
        lireValeur(donnees, "courriel"),
        lireValeur(donnees, "telephone"),
        lireValeur(donnees, "ville")
    ].filter(Boolean);

    document.querySelector("#cv-coordonnees").textContent =
        coordonnees.length > 0
            ? coordonnees.join(" - ")
            : "Courriel - Téléphone - Ville";

    document.querySelector("#cv-profil").textContent =
        lireValeur(donnees, "profil") || "Votre profil professionnel";

    afficherExperiences(formulaire);
    afficherFormations(formulaire);
    afficherCompetences(lireValeur(donnees, "competences"), listeCompetences);

    const theme = lireValeur(donnees, "couleur");
    const themesAutorises = ["bleu", "vert", "bordeaux"];

    cv.classList.remove(...themesAutorises);
    cv.classList.add(themesAutorises.includes(theme) ? theme : "bleu");
}

function lireValeur(donnees, nom) {
    const controle = donnees.namedItem(nom);
    return controle ? controle.value.trim() : "";
}

function lireChamp(item, nom) {
    return item.querySelector(`[data-field="${nom}"]`).value.trim();
}

export function afficherExperiences(formulaire) {
    const cible = document.querySelector("#cv-experiences");
    const experiences = formulaire.querySelectorAll(".experience-item");
    const fragment = document.createDocumentFragment();

    for (const experience of experiences) {
        const poste = lireChamp(experience, "poste");
        const entreprise = lireChamp(experience, "entreprise");
        const dates = lireChamp(experience, "dates");
        const description = lireChamp(experience, "description");

        if (!poste && !entreprise && !dates && !description) {
            continue;
        }

        const bloc = creerEntree(
            poste || "Titre du poste",
            [entreprise, dates].filter(Boolean).join(" - "),
            description
        );

        fragment.appendChild(bloc);
    }

    if (!fragment.hasChildNodes()) {
        fragment.appendChild(
            creerMessageVide("Ajoutez une expérience professionnelle.")
        );
    }

    cible.replaceChildren(fragment);
}

export function afficherFormations(formulaire) {
    const cible = document.querySelector("#cv-formations");
    const formations = formulaire.querySelectorAll(".formation-item");
    const fragment = document.createDocumentFragment();

    for (const formation of formations) {
        const diplome = lireChamp(formation, "diplome");
        const etablissement = lireChamp(formation, "etablissement");
        const dates = lireChamp(formation, "dates");

        if (!diplome && !etablissement && !dates) {
            continue;
        }

        const bloc = creerEntree(
            diplome || "Diplôme ou programme",
            [etablissement, dates].filter(Boolean).join(" - ")
        );

        fragment.appendChild(bloc);
    }

    if (!fragment.hasChildNodes()) {
        fragment.appendChild(
            creerMessageVide("Ajoutez une formation.")
        );
    }

    cible.replaceChildren(fragment);
}

function creerEntree(titre, details = "", description = "") {
    const entree = document.createElement("article");
    const titreElement = document.createElement("h4");

    entree.className = "cv-entry";
    titreElement.textContent = titre;
    entree.appendChild(titreElement);

    if (details) {
        const detailsElement = document.createElement("p");
        detailsElement.className = "cv-entry__meta";
        detailsElement.textContent = details;
        entree.appendChild(detailsElement);
    }

    if (description) {
        const descriptionElement = document.createElement("p");
        descriptionElement.textContent = description;
        entree.appendChild(descriptionElement);
    }

    return entree;
}

function creerMessageVide(message) {
    const element = document.createElement("p");
    element.className = "preview-placeholder";
    element.textContent = message;
    return element;
}

export function afficherCompetences(texte, liste) {
    const competences = texte
        .split(",")
        .map((competence) => competence.trim())
        .filter(Boolean);
    const fragment = document.createDocumentFragment();

    for (const competence of competences) {
        const element = document.createElement("li");
        element.textContent = competence;
        fragment.appendChild(element);
    }

    if (!fragment.hasChildNodes()) {
        const element = document.createElement("li");
        element.textContent = "Vos compétences";
        fragment.appendChild(element);
    }

    liste.replaceChildren(fragment);
}
