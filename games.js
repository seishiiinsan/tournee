// Catalogue et contenus des jeux. Tout se joue sur un seul téléphone.
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];

// Onglets de tri de l'accueil
const CATEGORIES = [['tous', 'Tous'], ['bluff', 'Bluff'], ['mots', 'Mots'], ['defis', 'Défis'], ['equipes', 'Équipes']];

const GAMES = [
  { id: 'undercover', cat: 'bluff', name: 'Undercover', min: 3, desc: "Les civils ont un mot, l'undercover un mot proche, Mr White rien. Éliminez les intrus !" },
  { id: 'trait', cat: 'bluff', name: 'Trait suspect', min: 4, max: 10, desc: 'Un seul dessin, un trait chacun. Quelqu’un ne sait pas ce qu’on dessine.' },
  { id: 'doublon', cat: 'mots', name: 'Sans doublon', min: 3, desc: 'Un indice écrit en secret chacun. Les indices identiques s’annulent.' },
  { id: 'dix', cat: 'defis', name: 'De 1 à 10', min: 4, max: 11, desc: 'Réponds avec l’intensité de ton nombre secret. Saura-t-on vous remettre dans l’ordre ?' },
  { id: 'curseur', cat: 'equipes', name: 'Le Curseur', min: 4, desc: 'Un indice pour placer l’aiguille au bon endroit entre deux extrêmes.' },
];

// Chaque fichier de jeux/ enregistre ici son lanceur
const PLAY = {};
