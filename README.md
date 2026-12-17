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

Déposer l'image dans `img/` (format 4:3, par ex. 1600 x 1200) et renseigner `puzzleImage` dans l'épisode (`js/content.js`).
Sans image, un dessin vectoriel est utilisé.

## Licences

Police Andika : SIL Open Font License 1.1 (SIL International).
