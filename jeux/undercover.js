{
const PAIRS = [
    ["Pizza", "Quiche"], ["Chat", "Tigre"], ["Plage", "Piscine"], ["Café", "Thé"], ["Guitare", "Violon"], ["Football", "Rugby"], ["Cinéma", "Théâtre"],
    ["Train", "Métro"], ["Chocolat", "Caramel"], ["Hiver", "Automne"], ["Pomme", "Poire"], ["Loup", "Chien"], ["Hôpital", "Clinique"], ["Roi", "Empereur"],
    ["Voiture", "Camion"], ["Bière", "Cidre"], ["Soleil", "Lune"], ["Lunettes", "Jumelles"]];

PLAY.undercover = g => {
  const ROLE = { civil: 'Civil', under: 'Undercover', white: 'Mr White' };
  const order = shuffle(active()), n = order.length;
  let words, role, alive, round;

  const start = () => {
    words = shuffle(pick(PAIRS)); role = {}; alive = [...order]; round = 1;
    const under = n >= 9 ? 2 : 1, white = n >= 6 ? 1 : 0;
    shuffle(order).forEach((p, i) => role[p] = i < under ? 'under' : i < under + white ? 'white' : 'civil');
    pass(0);
  };
  const pass = i => {
    if (i >= n) return clues();
    const p = order[i];
    passTo(g, p, 'Découvre ton mot en secret', () => secret(i));
  };
  const secret = i => {
    const r = role[order[i]];
    show(g.name, ...(r === 'white' ? [big('Tu es Mr White !'), say("Tu n'as pas de mot : bluffe.")] : [say('Ton mot secret :'), big(words[r === 'under' ? 1 : 0])]),
      btn('Compris, cacher mon mot', () => pass(i + 1)));
  };
  const clues = () => show(g.name, big(`Tour ${round} : indices`), say('Chacun donne un indice en lien avec son mot, dans cet ordre :'), say(shuffle(alive).join(' → ')), btn('Passer au vote', vote));
  const vote = () => show(g.name, big('Pointez du doigt !'), say('À trois, tout le monde pointe la personne à éliminer en même temps.'), say('Celui qui tient le téléphone touche le joueur désigné.'),
    ...alive.map(p => btn(p, () => eliminate(p))), btn('Égalité : personne ne part', () => eliminate(null), 'alt'));
  const eliminate = p => {
    if (!p) return show(g.name, big('Égalité : personne ne part'), btn('Continuer', next));
    alive = alive.filter(x => x !== p);
    show(g.name, avOf(p), big(`${p} sort du jeu`), say(`Son rôle : ${ROLE[role[p]]}`), btn('Continuer', () => role[p] === 'white' ? guess(p) : next()));
  };
  const guess = p => show(g.name, avOf(p), big(`${p}, devine le mot des civils`), say('À voix haute, une seule chance.'), btn('Mot trouvé', () => end('Mr White a trouvé le mot !')), btn('Raté', next, 'alt'));
  const next = () => {
    const bad = alive.filter(p => role[p] !== 'civil').length;
    if (!bad) return end('Les civils gagnent !');
    if (alive.length - bad <= bad) return end('Les intrus gagnent !');
    round++; clues();
  };
  const end = title => {
    const who = r => order.filter(p => role[p] === r).join(', ');
    show(g.name, big(title), say(`Mot des civils : ${words[0]}`), say(`Mot de l'undercover : ${words[1]}`), say(`Undercover : ${who('under')}`), who('white') && say(`Mr White : ${who('white')}`),
      btn('Rejouer', start), btn('Menu', () => location.hash = '#/', 'alt'));
  };
  start();
};
}
