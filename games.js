// Catalogue et contenus des jeux. Tout se joue sur un seul téléphone.
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];

// Onglets de tri de l'accueil
const CATEGORIES = [['tous', 'Tous'], ['bluff', 'Bluff'], ['mots', 'Mots'], ['defis', 'Défis'], ['equipes', 'Équipes']];

const GAMES = [
  { id: 'undercover', cat: 'bluff', name: 'Undercover', min: 3, desc: "Les civils ont un mot, l'undercover un mot proche, Mr White rien. Éliminez les intrus !" },
];

const UNDERCOVER_PAIRS = [
    ["Pizza", "Quiche"], ["Chat", "Tigre"], ["Plage", "Piscine"], ["Café", "Thé"], ["Guitare", "Violon"], ["Football", "Rugby"], ["Cinéma", "Théâtre"],
    ["Train", "Métro"], ["Chocolat", "Caramel"], ["Hiver", "Automne"], ["Pomme", "Poire"], ["Loup", "Chien"], ["Hôpital", "Clinique"], ["Roi", "Empereur"],
    ["Voiture", "Camion"], ["Bière", "Cidre"], ["Soleil", "Lune"], ["Lunettes", "Jumelles"]];
