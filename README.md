# Tournée

PWA de jeux de soirée (jeux.gabin-hallosserie.com), à jouer sur un seul téléphone. Site statique, sans build.

- **Jeux** : Undercover, Trait suspect, Sans doublon, De 1 à 10, Le Curseur. L'accueil trie les jeux par onglets (`CATEGORIES` dans `games.js`).
- **Joueurs & équipes** : prénoms, personnages et compositions d'équipes enregistrés sur l'appareil.

Ajouter un jeu : une entrée dans `GAMES` (`games.js`), un fichier `jeux/<id>.js` qui définit `PLAY.<id>` (à charger dans `index.html`), une couleur dans `THEMES` (`app.js`), une illustration dans `ART` (`art.js`). Les fichiers à garder hors-ligne sont listés dans `sw.js`.

Les anciennes rooms PeerJS et les autres jeux restent dans l'historique git (commit e151caa).
