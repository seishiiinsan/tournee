// Le Curseur : deux équipes. Une personne voit la cible et donne un indice, son équipe place l'aiguille, l'autre parie sur l'écart.
{
const AXES = [['Froid', 'Chaud'], ['Sous-coté', 'Surcoté'], ['Petit', 'Grand'], ['Triste', 'Joyeux'], ['Facile à faire', 'Difficile à faire'], ['Sans danger', 'Dangereux'], ['Pas cher', 'Hors de prix'], ['Moche', 'Beau'], ['Mauvais pour la santé', 'Bon pour la santé'], ['Ringard', 'À la mode'],
  ['Silencieux', 'Bruyant'], ['Lent', 'Rapide'], ['Inutile', 'Indispensable'], ['Doux', 'Rugueux'], ['Pour les enfants', 'Pour les adultes'], ['Ennuyeux', 'Passionnant'], ['Léger', 'Lourd'], ['Ancien', 'Moderne'], ['Gentil', 'Méchant'], ['Fade', 'Épicé'],
  ['Sent mauvais', 'Sent bon'], ['Rare', 'Courant'], ['Banal', 'Extraordinaire'], ['Se mange avec les doigts', 'Se mange avec des couverts'], ['Mauvais cadeau', 'Cadeau idéal'], ['Animal peureux', 'Animal courageux'], ['Reposant', 'Stressant'], ['Fragile', 'Incassable'], ['Mauvaise habitude', 'Bonne habitude'], ['Film à oublier', 'Chef-d’œuvre'],
  ['Pas effrayant', 'Terrifiant'], ['Métier tranquille', 'Métier difficile'], ['Dessert décevant', 'Dessert parfait'], ['Inconnu', 'Célèbre'], ['Sec', 'Mouillé'], ['Se fait seul', 'Se fait en groupe'], ['Naturel', 'Artificiel'], ['Poli', 'Impoli'], ['Vacances ratées', 'Vacances de rêve'], ['Simple', 'Compliqué'],
  ['Romantique', 'Pas du tout romantique'], ['Mou', 'Dur'], ['Pour le matin', 'Pour le soir'], ['Bonne excuse', 'Mauvaise excuse'], ['Chanson triste', 'Chanson pour danser'], ['Pratique', 'Encombrant']];
const GOAL = 10;
const points = (needle, target) => { const d = Math.abs(needle - target); return d <= 2.5 ? 4 : d <= 7.5 ? 3 : d <= 12.5 ? 2 : 0; };

// Demi-cadran : 0 à gauche, 100 à droite
const xy = (v, r) => { const a = Math.PI * (1 - v / 100); return `${(200 + r * Math.cos(a)).toFixed(1)} ${(200 - r * Math.sin(a)).toFixed(1)}`; };
const wedge = (from, to, color) => `<path d="M200 200L${xy(from, 180)}A180 180 0 0 1 ${xy(to, 180)}z" fill="${color}"/>`;
const label = (v, t) => { const [x, y] = xy(v, 158).split(' '); return `<text x="${x}" y="${+y + 6}" text-anchor="middle" font-size="17" font-weight="900" fill="#0d0d0f" font-family="system-ui,sans-serif">${t}</text>`; };
function dial({ target, needle }) {
  const t = target, bands = t == null ? '' : wedge(t - 12.5, t + 12.5, '#ffd23f') + wedge(t - 7.5, t + 7.5, '#ff8a3d') + wedge(t - 2.5, t + 2.5, '#ff3b30') + label(t - 10, 2) + label(t - 5, 3) + label(t, 4) + label(t + 5, 3) + label(t + 10, 2);
  const [x, y] = xy(needle ?? 50, 168).split(' ');
  return `<svg class="dial" viewBox="0 0 400 226" role="img" aria-label="Cadran"><path d="M${xy(0, 190)}A190 190 0 0 1 ${xy(100, 190)}z" fill="var(--fg)"/>${bands}${needle == null ? '' : `<line class="needle" x1="200" y1="200" x2="${x}" y2="${y}" stroke="#fff" stroke-width="9" stroke-linecap="round"/><circle cx="200" cy="200" r="22" fill="#fff"/>`}</svg>`;
}

PLAY.curseur = g => {
  const play = teams => {
    const score = [0, 0], axes = shuffle(AXES);
    let t = 0;
    const T = i => `Équipe ${i + 1}`, board = () => h('p', { class: 'score' }, `${T(0)} : ${score[0]} · ${T(1)} : ${score[1]}`);
    const turn = () => {
      const a = t % 2, b = 1 - a, medium = teams[a][Math.floor(t / 2) % teams[a].length], ax = axes[t % axes.length], target = 13 + Math.random() * 74;
      const ends = () => h('div', { class: 'ends' }, h('span', {}, '← ' + ax[0]), h('span', {}, ax[1] + ' →'));
      const place = () => {
        let v = 50; const box = h('div', { html: dial({ needle: v }) }), range = h('input', { type: 'range', min: 0, max: 100, step: .5, value: v, 'aria-label': `De ${ax[0]} à ${ax[1]}` });
        const line = box.querySelector('.needle'), svg = box.querySelector('svg');
        const set = x => { v = Math.max(0, Math.min(100, x)); const [px, py] = xy(v, 168).split(' '); line.setAttribute('x2', px); line.setAttribute('y2', py); range.value = v; };
        range.addEventListener('input', () => set(+range.value));
        const drag = ev => { const r = svg.getBoundingClientRect(), dx = (ev.clientX - r.left) / r.width * 400 - 200, dy = Math.max(0, 200 - (ev.clientY - r.top) / r.height * 226); set(100 * (1 - Math.atan2(dy, dx) / Math.PI)); };
        svg.addEventListener('pointerdown', ev => { svg.setPointerCapture(ev.pointerId); drag(ev); });
        svg.addEventListener('pointermove', ev => svg.hasPointerCapture(ev.pointerId) && drag(ev));
        show(g.name, board(), big(`${T(a)}, placez l’aiguille`), box, ends(), range, say(`${medium} ne dit plus rien et ne fait aucun signe.`), btn('Valider la position', () => side(v)));
      };
      const side = v => show(g.name, big(`${T(b)}, où est la cible ?`), h('div', { html: dial({ needle: v }) }), ends(), say('Un point si vous trouvez le bon côté.'),
        h('div', { class: 'row' }, btn('← À gauche', () => reveal(v, -1)), btn('À droite →', () => reveal(v, 1))));
      const reveal = (v, s) => {
        const p = points(v, target), good = p < 4 && Math.sign(target - v) === s;
        score[a] += p; if (good) score[b]++;
        t++;
        // on ne s'arrête qu'après le même nombre de tours pour chaque équipe, et jamais sur une égalité
        const over = t % 2 === 0 && Math.max(...score) >= GOAL && score[0] !== score[1];
        show(g.name, big(p === 4 ? 'En plein dans le mille !' : p ? `${p} points` : 'Raté !'), h('div', { html: dial({ target, needle: v }) }), ends(), say(`${T(a)} : +${p}. ${T(b)} : +${good ? 1 : 0}.`), board(), btn(over ? 'Voir le résultat' : 'Tour suivant', over ? end : turn));
      };
      passTo(g, medium, `${T(a)} joue · ${medium} donne l’indice`, () => show(g.name, say('Toi seul vois la cible.'), h('div', { html: dial({ target }) }), ends(), say('Trouve un indice qui tombe pile à cet endroit entre les deux extrêmes, et dis-le à voix haute.'), btn('Indice donné, cacher la cible', place)));
    };
    const end = () => { const w = score[0] > score[1] ? 0 : 1; show(g.name, big(`${T(w)} gagne !`), board(), say(teams[w].join(', ')), btn('Revanche', () => play(teams)), menuBtn()); };
    show(g.name, big('Les équipes'), ...teams.map((m, i) => h('div', { class: 'team' }, h('b', {}, i + 1), h('div', {}, m.join(', ')))), say(`Première équipe à ${GOAL} points, à nombre de tours égal.`), btn('Commencer', turn), btn('Changer d’équipes', () => PLAY.curseur(g), 'alt'));
  };
  const ready = comps.filter(c => c.teams.length === 2 && c.teams.every(m => m.length > 1));
  if (!ready.length) return play(split(active(), 2));
  show(g.name, big('Quelles équipes ?'), btn('Deux équipes au hasard', () => play(split(active(), 2))), ...ready.map(c => btn(c.name, () => play(c.teams), 'alt')));
};
}
