# Tournée

PWA de jeux de soirée (jeux.gabin-hallosserie.com). Site statique, sans build.

- **Rooms** (chacun son téléphone) : Undercover, Qui est le plus susceptible, Buzzer. Connexion pair-à-pair via PeerJS : l'hôte fait office de serveur, les joueurs rejoignent avec un code à 4 lettres.
- **Un seul téléphone** : Action ou Vérité, Je n'ai jamais, Le plus susceptible, Devine le mot, Tirage au sort.
- **Joueurs & équipes** : prénoms et compositions d'équipes enregistrés sur l'appareil.

Ajouter un jeu : `games.js` (room : objet dans `ROOM_GAMES` ; local : `LOCAL_GAMES` + `localGame` dans `app.js`). Nom de l'app : constante `APP_NAME` dans `app.js` (+ `index.html`, `manifest.webmanifest`). Penser à incrémenter `V` dans `sw.js` si le cache pose problème.
