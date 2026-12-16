# Mon programme muscu

Application web installable (PWA) pour suivre un programme de musculation :
séances du jour, saisie des charges et répétitions, minuteur de repos,
progression par exercice, suivi du poids. Les données restent sur le téléphone.

## Contenu

- `index.html`, `style.css`, `app.js` : l'application
- `program.js` : le programme (exercices, séries, répétitions, planning)
- `food.js` : les recettes de l'onglet Repas (calories et protéines par portion)
- `img/` : photos de départ et d'arrivée des exercices
- `manifest.webmanifest`, `sw.js`, `icons/` : installation et mode hors-ligne

## Modifier le programme

Tout se passe dans `program.js` :

- `exercises` : la liste des exercices (nom, muscles, conseils, photo, pas de charge)
- `sessions` : les séances avec séries et fourchettes de répétitions
- `week` : le planning (0 = dimanche, 1 = lundi, ..., 6 = samedi)

Après une modification, change le nom du cache dans `sw.js` (`muscu-v1` en `muscu-v2`)
pour que le téléphone récupère la nouvelle version.

## Tester en local

```
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000

## Mettre en ligne avec GitHub Pages

1. Créer un dépôt GitHub et y envoyer ces fichiers à la racine.
2. Dans le dépôt : Settings > Pages > Source : branche `main`, dossier `/ (root)`.
3. Ouvrir l'adresse indiquée sur le téléphone.
4. Installer : Chrome (Android) menu ⋮ > « Installer l'application » ;
   Safari (iPhone) bouton Partager > « Sur l'écran d'accueil ».

## Sauvegarde

Onglet Programme > Mes données : sauvegarde et restauration au format JSON.

## Crédits

Photos des exercices : [Free Exercise DB](https://github.com/yuhonas/free-exercise-db),
base libre placée dans le domaine public (licence Unlicense).
