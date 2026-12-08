# Sport et transition écologique

Site web statique réalisé dans le cadre de la **SAÉ S1 4-5-6** du BUT Informatique (IUT Grand Ouest Normandie, 2026-2027) : *« Découverte de l'environnement économique & écologique via un recueil de besoins et la création d'une BDD »*.

## Présentation du projet

Le site a un double objectif :

1. **Faire comprendre** la transition écologique et le développement durable dans le sport : pratique sportive en France, compétitions, externalités des manifestations sportives (emploi, environnement, individus), réglementation et leviers d'action.
2. **Recueillir les attentes** des habitants, des mairies et des organisations (entreprises, associations) sur la prise en charge des transports vers les manifestations sportives, grâce à trois questionnaires.

Une partie **Administration** présente les résultats de l'étude sous forme de tableaux croisés dynamiques.

Les données chiffrées proviennent de sources institutionnelles : INJEP (Baromètre de la pratique sportive 2025), Ministère des Sports, INSEE (enquêtes *Pratiques physiques et sportives* et *Emploi du temps*), Agence nationale du Sport, GIEC, ADEME (outil *Coach Climat événement*), DARES et Légifrance.

## Lancer le projet

Le site est **100 % statique** : pas de serveur, pas de compilation, pas de gestionnaire de dépendances.

**Option 1 : ouvrir directement le fichier**

Double-cliquer sur `index.html`, ou l'ouvrir depuis le navigateur (`Fichier > Ouvrir`).

**Option 2 : serveur local (facultatif, pratique pour le développement)**

Avec l'extension *Live Server* de VS Code (clic droit sur `index.html` > *Open with Live Server*), ou en ligne de commande :

```bash
python3 -m http.server 8000
```

puis ouvrir <http://localhost:8000>.

> Une connexion Internet est nécessaire pour charger Bootstrap depuis le CDN jsDelivr. Sans connexion, le contenu reste lisible mais sans la mise en forme Bootstrap.

## Pages du site

| Page | Fichier | Contenu |
|---|---|---|
| Accueil / présentation de l'étude | `index.html` | Objectifs de l'étude, point d'entrée du site |
| Pratique sportive en France | `pages/caracteristiques_pratique_sportive.html` | Chiffres clés, écarts selon l'âge, le diplôme, la santé et le genre, disciplines, lieux, motivations |
| Participation aux compétitions | `pages/participation_sportive.html` | Licences, fédérations, Normandie, effet des grands événements |
| Externalités : emploi | `pages/externalite_emploi.html` | Emplois du sport, précarité, poids économique, JOP Paris 2024 |
| Externalités : environnement | `pages/externalite_environnement.html` | Contexte climatique (GIEC), émissions liées au sport, lien avec la santé |
| Externalités : individus | `pages/externalite_individus.html` | Effets du sport sur la santé et le bien-être |
| Réglementation | `pages/reglementation.html` | Règles françaises à respecter, focus sur les transports |
| Leviers d'action | `pages/levier-action.html` | Actions pour les organisateurs, comparatif des émissions par mode de transport |
| Questionnaire habitants | `pages/questionnaire_habitant.html` | Formulaire à destination des habitants |
| Questionnaire mairies | `pages/questionnaire_mairie.html` | Formulaire à destination des communes |
| Questionnaire organisations | `pages/questionnaire_entreprise.html` | Formulaire à destination des entreprises et associations |
| Administration | `pages/administration.html` | Résultats de l'étude (tableaux croisés dynamiques) |

## Structure des fichiers

```
.
├── index.html            # Point d'entrée du site
├── README.md
├── css/
│   ├── reset.css         # Remise à zéro des styles navigateur
│   ├── general.css       # Variables CSS et styles communs (chargé en premier)
│   ├── header.css        # Barre de navigation et en-tête
│   ├── footer.css        # Pied de page
│   ├── questionnaire.css # Styles partagés par les 3 questionnaires
│   └── *.css             # Une feuille spécifique par page de contenu
├── js/
│   ├── questionnaire_habitant.js
│   ├── questionnaire_mairie.js
│   └── questionnaire_entreprise.js
├── img/                  # Captures des tableaux croisés dynamiques
└── pages/                # Toutes les pages autres que l'accueil
```

Choix d'organisation :

- **Une seule page à la racine** (`index.html`), toutes les autres dans `pages/` : la racine reste lisible et le point d'entrée est évident.
- **Séparation HTML / CSS / JS** dans des dossiers dédiés : chaque fichier a un rôle unique, ce qui facilite le travail à plusieurs sans conflit.
- **CSS commun + CSS par page** : `general.css`, `header.css` et `footer.css` sont partagés par toutes les pages ; chaque page ajoute sa propre feuille si besoin. Ajouter une page revient à reprendre l'en-tête et le pied de page, puis à créer son fichier CSS.
- **Chemins relatifs uniquement** (`./css/…` depuis l'accueil, `../css/…` depuis `pages/`) : le dossier du projet peut être déplacé n'importe où sans casser les liens.

## Choix techniques

### Technologies

- **HTML5** : balises sémantiques (`header`, `nav`, `main`, `section`, `footer`, `fieldset`/`legend` dans les formulaires), attribut `lang="fr"`, balise `meta viewport`.
- **CSS3** : styles personnalisés par-dessus Bootstrap.
- **JavaScript** natif (sans bibliothèque) pour les éléments dynamiques.
- **Bootstrap 5.3** (framework CSS demandé par le sujet), chargé via CDN : grille, boutons, menus déroulants de la navigation, validation visuelle des formulaires. Son JS (`bootstrap.bundle.min.js`) gère l'ouverture des menus déroulants.

Conformément au sujet, **aucun** framework frontend (React, Vue…), backend, outil de compilation ou `npm` n'est utilisé.

### Variables CSS

Les couleurs et espacements sont définis une seule fois dans `css/general.css`, puis réutilisés avec `var(--nom)` :

```css
:root {
  --bleu: #000091;        /* couleur principale */
  --bleu-fonce: #000060;
  --rouge: #e1000f;       /* couleur d'accent */
  --couleur-texte: #1e1e2e;
  --couleur-fond: #f5f5fa;
  --espace: 1rem;
  --largeur-max: 960px;
}
```

Changer une couleur ici la change sur tout le site. La palette bleu / blanc / rouge rappelle les sites institutionnels français et offre un **bon contraste** texte/fond pour l'accessibilité.

### Mise en page : Flexbox et Grid

- **Flexbox** pour la structure de page (`.page` en colonne, `.contenu { flex: 1 }` pousse le pied de page en bas même si la page est courte) et pour la barre de navigation.
- **Grid** pour les cartes de chiffres clés (`grid-template-columns`), qui passent de 1 colonne sur mobile à 2 puis 3 ou 4 colonnes sur grand écran.

### Responsive

Approche **mobile first** : les styles de base visent le mobile, puis des media queries `@media (min-width: …)` ajoutent des colonnes sur tablette et ordinateur. La navigation utilise `flex-wrap` pour passer à la ligne sur petit écran, et les images ont `max-width: 100%`.

### Éléments dynamiques en JavaScript

Chaque questionnaire a son propre script dans `js/` :

| Script | Comportement |
|---|---|
| `questionnaire_habitant.js` | Affiche le bloc « projet de déplacement » seulement si l'habitant souhaite assister à une manifestation |
| `questionnaire_mairie.js` | Affiche le bloc des manifestations si la mairie souhaite participer ; permet d'**ajouter / supprimer des épreuves** à la volée (à partir d'un `<template>`), avec renumérotation automatique |
| `questionnaire_entreprise.js` | Affiche des questions différentes selon le type d'organisation (entreprise ou association) et selon qu'elle organise un voyage |

Points communs aux trois scripts :

- Les blocs masqués reçoivent `hidden` **et** `disabled` : leurs champs `required` ne bloquent pas l'envoi et ne sont pas lus par les lecteurs d'écran.
- Un seul écouteur `change` sur le formulaire (délégation d'événements) au lieu d'un écouteur par champ.
- À l'envoi, la validation native HTML5 (`checkValidity()`) est utilisée avec les classes Bootstrap `was-validated` pour afficher les erreurs. `event.preventDefault()` empêche le rechargement de la page, puisqu'il n'y a pas de serveur pour recevoir les réponses.
- Le bouton « Réinitialiser » remet aussi l'affichage conditionnel dans son état initial.

### Accessibilité

- Contrastes de couleurs suffisants (bleu foncé sur fond clair, blanc sur bleu).
- Chaque champ de formulaire est relié à un `<label>`, les groupes de questions sont dans des `<fieldset>` avec `<legend>`.
- Attributs `aria-expanded` sur les menus déroulants et `aria-current="page"` sur le lien de la page active.
- Texte alternatif (`alt`) sur les images.

### SEO et normes W3C

- Une balise `<title>` et une `<meta name="description">` propres à chaque page.
- Un seul `<h1>` par page et une hiérarchie de titres respectée.
- Validation du HTML avec le [validateur W3C](https://validator.w3.org/) et audit avec **Google Lighthouse** (onglet *Lighthouse* des outils de développement de Chrome).

## Auteurs

Groupe E, BUT Informatique 1re année

| Nom | Prénom | TD |
|---|---|---|
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |

## Travail collaboratif

Le projet est versionné avec Git et hébergé sur GitHub (`Agoyami/site-sae`) :

```bash
git remote add origin git@github.com:Agoyami/site-sae.git
git pull --no-rebase --allow-unrelated-histories --no-edit origin <branche>
git push -u origin <branche>
```
