// Sans doublon : coopératif. Chacun écrit un indice en secret, les indices identiques disparaissent avant que le devineur les voie.
{
const MOTS = ['Chocolat', 'Pirate', 'Neige', 'Mariage', 'Fromage', 'Dentiste', 'Volcan', 'Camping', 'Vampire', 'Piano', 'Désert', 'Anniversaire', 'Moustache', 'Fusée', 'Sieste', 'Licorne', 'Parapluie', 'Football', 'Miel', 'Fantôme',
  'Bibliothèque', 'Requin', 'Karaoké', 'Lune', 'Barbecue', 'Escargot', 'Cinéma', 'Sorcière', 'Plage', 'Robot', 'Tracteur', 'Diamant', 'Grenouille', 'Hôpital', 'Orage', 'Pyjama', 'Château', 'Ski', 'Momie', 'Citron',
  'Facteur', 'Perroquet', 'Bougie', 'Labyrinthe', 'Magicien', 'Raclette', 'Tatouage', 'Sous-marin', 'École', 'Cactus', 'Parachute', 'Bonbon', 'Ronflement', 'Miroir', 'Pompier', 'Dinosaure', 'Croissant', 'Vacances', 'Loup', 'Ascenseur',
  'Trésor', 'Jardin', 'Prison', 'Cirque', 'Montre', 'Océan', 'Sapin', 'Coiffeur', 'Guitare', 'Pingouin', 'Autoroute', 'Zombie', 'Crêpe', 'Boxe', 'Abeille', 'Chaussette', 'Policier', 'Jungle', 'Selfie', 'Lunettes',
  'Champagne', 'Araignée', 'Épouvantail', 'Olympiques', 'Berger', 'Sirène', 'Moulin', 'Brouillard', 'Super-héros', 'Clown', 'Glaçon', 'Radio', 'Voisin', 'Boulangerie', 'Espion', 'Tempête', 'Poubelle', 'Couronne', 'Mammouth', 'Loterie'];
// « Bateaux », « bateau » et « BATEAU » sont le même indice
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/[^a-z0-9]/g, '').replace(/^(..+)[sx]$/, '$1');

PLAY.doublon = g => {
  const order = shuffle(active()), n = order.length, rounds = n < 6 ? n * 2 : n, per = n === 3 ? 2 : 1;
  const words = shuffle(MOTS).slice(0, rounds);
  let r = 0, score = 0;

  const round = () => {
    if (r >= rounds) return end();
    const guesser = order[r % n], word = words[r], givers = order.filter(p => p !== guesser), clues = [];
    const status = `Manche ${r + 1} sur ${rounds} · ${score} trouvé${score > 1 ? 's' : ''}`;

    const write = i => {
      if (i >= givers.length) return review();
      const p = givers[i];
      passTo(g, p, `Un indice pour ${guesser}`, () => {
        const inputs = Array.from({ length: per }, (_, k) => h('input', { placeholder: per > 1 ? `Indice ${k + 1}` : 'Ton indice, un seul mot', 'aria-label': `Indice ${k + 1}`, maxlength: 24, autocomplete: 'off', autocorrect: 'off', enterkeyhint: 'done' }));
        const err = say('');
        const ok = () => {
          const v = inputs.map(x => x.value.trim());
          if (v.some(x => !norm(x))) return err.textContent = per > 1 ? 'Il faut deux indices.' : 'Écris un indice.';
          if (v.some(x => /\s/.test(x))) return err.textContent = 'Un seul mot par indice.';
          if (v.some(x => norm(x) === norm(word))) return err.textContent = 'C’est le mot à faire deviner !';
          v.forEach(text => clues.push({ p, text, off: false })); write(i + 1);
        };
        inputs.forEach(x => x.addEventListener('keydown', e => e.key === 'Enter' && ok()));
        show(g.name, say(`À faire deviner à ${guesser} :`), big(word), ...inputs, err, btn('Valider et cacher', ok));
      });
    };
    const review = () => {
      const count = {}; clues.forEach(c => count[norm(c.text)] = (count[norm(c.text)] || 0) + 1);
      clues.forEach(c => c.off = count[norm(c.text)] > 1);
      const draw = () => show(g.name, say(`${guesser}, ne regarde pas !`), big('Vérifiez les indices'), say(`Mot : ${word}. Les doublons sont barrés. Touchez un indice pour barrer aussi les mots de la même famille.`),
        ...clues.map(c => h('button', { class: 'pick' + (c.off ? ' off' : ''), 'aria-pressed': String(c.off), onclick: () => { c.off = !c.off; keepScroll(draw); } }, c.text, h('small', {}, c.p))), btn('C’est bon', () => passTo(g, guesser, 'À toi de deviner', guess)));
      draw();
    };
    const guess = () => {
      const left = clues.filter(c => !c.off);
      show(g.name, say(status), big(left.length ? 'Quel est le mot ?' : 'Aïe, tous les indices se sont annulés'), ...left.map(c => h('div', { class: 'pick' }, c.text)), say('Une seule réponse, à voix haute.'),
        btn('Voir la réponse', () => show(g.name, say('Le mot était :'), big(word), btn('Trouvé', () => { score++; r++; round(); }), btn('Raté', () => { r++; round(); }, 'alt'))));
    };
    show(g.name, say(status), avOf(guesser), big(`${guesser} devine`), say(`Les autres écrivent chacun ${per > 1 ? 'deux indices' : 'un indice'} en secret. ${guesser}, laisse le téléphone aux autres.`), btn('Commencer', () => write(0)));
  };
  const end = () => {
    const q = score / rounds;
    show(g.name, big(`${score} sur ${rounds}`), say(q === 1 ? 'Sans faute. Vous lisez dans les pensées.' : q >= .7 ? 'Très belle équipe.' : q >= .4 ? 'Pas mal, il y a de l’écho dans vos idées.' : 'Vous pensez tous à la même chose, et c’est bien le problème.'), btn('Rejouer', () => PLAY.doublon(g)), menuBtn());
  };
  round();
};
}
