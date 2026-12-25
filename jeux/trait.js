// Trait suspect : un dessin commun, deux traits chacun, et un faux artiste qui ne connaît que le thème.
{
const THEMES_DESSIN = {
  'Animaux': ['Girafe', 'Escargot', 'Pieuvre', 'Éléphant', 'Crabe', 'Papillon', 'Tortue', 'Chauve-souris', 'Lapin', 'Crocodile', 'Hérisson', 'Paon'],
  'À manger': ['Pizza', 'Hamburger', 'Ananas', 'Glace en cornet', 'Croissant', 'Sushi', 'Bûche de Noël', 'Œuf au plat', 'Banane', 'Fromage', 'Crêpe', 'Champignon'],
  'À la maison': ['Canapé', 'Lampe', 'Baignoire', 'Machine à laver', 'Lit', 'Escalier', 'Cheminée', 'Brosse à dents', 'Parapluie', 'Horloge', 'Clé', 'Aspirateur'],
  'Transports': ['Vélo', 'Hélicoptère', 'Bateau à voile', 'Fusée', 'Tracteur', 'Montgolfière', 'Sous-marin', 'Train', 'Trottinette', 'Camion de pompiers', 'Avion', 'Traîneau'],
  'Lieux': ['Tour Eiffel', 'Château', 'Plage', 'Phare', 'Igloo', 'Pyramide', 'Volcan', 'Cirque', 'Moulin', 'Île déserte', 'Pont', 'Cimetière'],
  'Personnages': ['Père Noël', 'Pirate', 'Sorcière', 'Robot', 'Clown', 'Sirène', 'Fantôme', 'Astronaute', 'Roi', 'Vampire', 'Cow-boy', 'Bonhomme de neige'],
  'Sport et loisirs': ['Tennis', 'Ski', 'Pêche', 'Guitare', 'Football', 'Échecs', 'Boxe', 'Camping', 'Bowling', 'Piano', 'Plongée', 'Jongler'],
};
const INKS = ['#e5231b', '#2c3cff', '#1f8a5b', '#8b2bd1', '#ff8a00', '#0d0d0f', '#e0359b', '#00a3c4', '#8a5a2b', '#7a8b00'];
const TOURS = 2, NS = 'http://www.w3.org/2000/svg';

PLAY.trait = g => {
  const order = shuffle(active()), n = order.length, ink = p => INKS[order.indexOf(p)];
  let theme, word, fake, strokes;

  const start = () => {
    theme = pick(Object.keys(THEMES_DESSIN)); word = pick(THEMES_DESSIN[theme]); fake = pick(order); strokes = [];
    secret(0);
  };
  const secret = i => {
    if (i >= n) return ready();
    const p = order[i];
    passTo(g, p, 'Découvre en secret ce qu’il faut dessiner', () => show(g.name, say(`Thème : ${theme}`),
      ...(p === fake ? [big('Tu es le faux artiste !'), say('Tu ne connais que le thème. Dessine comme si tu savais.')] : [big(word), say('Dessine assez pour prouver que tu sais, pas assez pour aider le faux artiste.')]),
      btn('Compris, cacher', () => secret(i + 1))));
  };
  const ready = () => show(g.name, big('Tout le monde autour du téléphone'), say(`Chacun fait un seul trait, sans lever le doigt, puis passe au suivant. ${TOURS} tours, et on ne dit rien du mot.`), btn('Commencer le dessin', () => draw(0)));

  const pathOf = s => { const e = document.createElementNS(NS, 'path'); e.setAttribute('stroke', s.color); e.setAttribute('d', 'M' + s.pts.map(q => q.join(' ')).join('L')); return e; };
  const board = (cls = '') => { const b = document.createElementNS(NS, 'svg'); b.setAttribute('viewBox', '0 0 1000 1000'); b.setAttribute('class', 'board ' + cls); strokes.forEach(s => b.append(pathOf(s))); return b; };

  const draw = t => {
    if (t >= n * TOURS) return vote();
    const p = order[t % n], b = board();
    let cur = null, el = null, done = false;
    const at = ev => { const r = b.getBoundingClientRect(), c = v => Math.round(Math.max(0, Math.min(1000, v))); return [c((ev.clientX - r.left) / r.width * 1000), c((ev.clientY - r.top) / r.height * 1000)]; };
    const redo = btn('Refaire mon trait', () => { el.remove(); done = false; sync(); }, 'alt');
    const ok = btn('Valider', () => { strokes.push(cur); draw(t + 1); });
    const sync = () => { ok.disabled = redo.disabled = !done; };
    b.addEventListener('pointerdown', ev => { if (done || cur?.live) return; ev.preventDefault(); b.setPointerCapture(ev.pointerId); cur = { color: ink(p), pts: [at(ev)], live: ev.pointerId }; el = pathOf(cur); b.append(el); });
    b.addEventListener('pointermove', ev => { if (cur?.live !== ev.pointerId) return; cur.pts.push(at(ev)); el.setAttribute('d', 'M' + cur.pts.map(q => q.join(' ')).join('L')); });
    const up = ev => {
      if (cur?.live !== ev.pointerId) return;
      cur.live = null;
      const len = cur.pts.reduce((s, q, i, a) => i ? s + Math.hypot(q[0] - a[i - 1][0], q[1] - a[i - 1][1]) : 0, 0);
      if (len < 30) el.remove(); else done = true;   // un simple contact ne compte pas comme un trait
      sync();
    };
    b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up);
    sync();
    show(g.name, h('div', { class: 'turn' }, avOf(p, 'av'), p, h('span', { class: 'ink', style: `background:${ink(p)}` })), say(`Thème : ${theme} · tour ${Math.floor(t / n) + 1} sur ${TOURS}`), b, ok, redo);
  };

  const vote = () => show(g.name, big('Qui est le faux artiste ?'), board('small'), say('À trois, pointez tous quelqu’un du doigt. Touche ensuite la personne la plus désignée.'),
    ...order.map(p => h('button', { class: 'pick', onclick: () => accuse(p) }, avOf(p, 'av'), p, h('span', { class: 'ink', style: `background:${ink(p)};width:20px;height:20px;border-radius:50%;margin-left:auto` }))), btn('Égalité', () => accuse(null), 'alt'));
  const accuse = p => {
    if (p !== fake) return end('Le faux artiste gagne !', p ? `Vous avez accusé ${p}, à tort.` : 'Personne n’a été désigné.');
    show(g.name, avOf(p), big(`Bien vu, c’était ${p} !`), say(`${p} a une dernière chance : dire à voix haute ce que les autres dessinaient.`), btn('Voir la réponse', () => show(g.name, say('Le mot était :'), big(word), btn('Bien deviné', () => end('Le faux artiste gagne !', 'Démasqué, mais il fallait deviner le mot : c’est fait.')), btn('Raté', () => end('Les artistes gagnent !', 'Faux artiste démasqué, mot protégé.'), 'alt'))));
  };
  const end = (title, why) => show(g.name, big(title), say(why), say(`Faux artiste : ${fake} · Mot : ${word}`), board('small'), btn('Rejouer', start), menuBtn());
  start();
};
}
