# Captain Milo

Site d'apprentissage de la lecture pour tablette (paysage), à utiliser avec un parent.
Cahier des charges : document « Captain Milo – Cahier des charges ».

## Utilisation

- Ouvrir le site dans Chrome sur la tablette, puis menu (trois points) > « Installer l'application » ou « Ajouter à l'écran d'accueil ».
- Les progrès sont enregistrés sur la tablette uniquement. Exporter une sauvegarde régulièrement depuis l'Espace parent > Profils et sauvegarde.

## Organisation

- `js/content.js` : tout le contenu (lettres, mots, épisodes, gadgets, règles). Ajouter un épisode ou un mot se fait ici.
- `js/engine.js` : composition des séances, suivi des notions, révisions espacées, récompenses.
- `js/ateliers.js` : les 6 ateliers.
- `js/art.js` : tous les dessins vectoriels.
- `js/app.js` : les écrans. `js/store.js` : stockage et sauvegarde. `js/sound.js` : sons générés.
- `sw.js` + `manifest.webmanifest` : installation et fonctionnement hors ligne.

Aucune étape de compilation : ce sont des fichiers statiques, servis tels quels (GitHub Pages).

## Image de puzzle d'un épisode

Déposer l'image dans `img/` (format 3:2, par ex. 1200 x 800) et renseigner `puzzleImage` dans l'épisode (`js/content.js`).
Sans image, un dessin vectoriel est utilisé.

## Licences

Police Andika : SIL Open Font License 1.1 (SIL International).

## Missions (depuis le 17/12/2026)

- Documents de référence : `docs/cahier-des-charges-pedagogique.md`, `docs/referentiel-pedagogique.md`, une fiche par mission (`docs/mission-XX-*.md`), rédigés avec ChatGPT.
- `js/referentiel.js` : identifiants stables des objectifs (gp.*, GP_DEC, GP_ENC, PH_INIT, OR_SYL, FUS, SYL_READ, SYL_ENC…).
- `js/mechanics.js` : mini-jeux réutilisables (son d'une lettre, découverte, chasse au son, lettre mystère, son → lettre, train des syllabes, tri, emplacements, code, réponse orale). Ils ne contiennent aucun contenu.
- `js/missions/mXX.js` : contenu d'une fiche et son parcours adaptatif (un défi à la fois) ; `js/missions/kit.js` : prérequis communs (son enseigné, « prêt », rotation des items).
- Le niveau « lecture » joue les missions ; le niveau « lettres » garde les anciens ateliers (`js/ateliers.js`).
