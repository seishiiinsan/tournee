const APP_NAME = 'Tournée';
const $app = document.getElementById('app'), $title = document.getElementById('title');
let cleanups = [];
const onLeave = f => cleanups.push(f);

// Couleur de fond / d'encre de chaque jeu : l'écran entier prend la couleur du jeu en cours,
// pour qu'on reconnaisse la partie d'un coup d'oeil quand le téléphone change de main dans une pièce sombre.
const INK = ['#0d0d0f', '#f2efe9'];
const THEMES = { undercover: ['#2c3cff', '#ffffff'], trait: ['#ffd23f', '#1a1400'], doublon: ['#8fe0bd', '#06241a'], dix: ['#ff5b2e', '#160a04'], curseur: ['#c9a6ff', '#1c0f33'] };
function theme(id) {
  const [bg, fg] = THEMES[id] || INK, s = document.documentElement.style;
  s.setProperty('--bg', bg); s.setProperty('--fg', fg);
  document.querySelector('meta[name=theme-color]').content = bg;
  document.body.classList.toggle('home', !THEMES[id]);
}
const card = (g, cls) => { const [bg, fg] = THEMES[g.id] || INK; return h('a', { class: 'card ' + cls, href: `#/jeu/${g.id}`, style: `--bg:${bg};--fg:${fg}` }, h('span', { class: 'tag' }, g.max ? `${g.min} à ${g.max} joueurs` : `${g.min} joueurs et +`), h('div', { class: 'art', html: ART[g.id] }), h('b', {}, g.name), h('span', { class: 'sub' }, g.desc)); };

// ---------- helpers ----------
const h = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'html') e.innerHTML = v; else if (k === 'class') e.className = v; else if (v !== false && v != null) e.setAttribute(k, v === true ? '' : v);
  }
  kids.flat().forEach(c => { if (c === false || c == null) return; e.append(c instanceof Node ? c : document.createTextNode(c)); });
  return e;
};
let deco = null;
const show = (title, ...nodes) => {
  $title.textContent = title;
  $app.replaceChildren(...nodes.flat(), ...(deco ? [h('div', { class: 'deco', html: deco })] : []));
  window.scrollTo(0, 0);
};
function chrome() {
  const [, a] = location.hash.slice(1).split('/'), t = a === 'joueurs' ? 'joueurs' : a === 'jeu' ? '' : 'jeux';
  document.querySelectorAll('[data-t]').forEach(x => x.classList.toggle('on', x.dataset.t === t));
  const cs = document.getElementById('ce-soir'), act = active();
  cs.replaceChildren(h('h3', {}, `Ce soir · ${act.length}`), ...(act.length ? act.map(n => h('div', { class: 'who-row' }, avOf(n, 'av'), n)) : [h('div', { class: 'hint' }, 'Aucun prénom')]), h('a', { href: '#/joueurs' }, 'Modifier'));
}
const btn = (label, onclick, cls = '') => h('button', { class: 'btn ' + cls, onclick }, label);

const load = (k, d) => { try { return JSON.parse(localStorage.getItem('tournee.' + k)) ?? d; } catch { return d; } };
const save = (k, v) => localStorage.setItem('tournee.' + k, JSON.stringify(v));
let players = load('players', []);   // [{name,on,av}]
const newAvatar = () => { const used = new Set(players.map(p => p.av)), free = [...Array(AVATAR_COUNT).keys()].filter(i => !used.has(i)); return pick(free.length ? free : [...Array(AVATAR_COUNT).keys()]); };
players.forEach(p => { if (p.av == null) p.av = newAvatar(); }); save('players', players);
const avOf = (name, cls = 'avbig') => { const p = players.find(x => x.name === name); return p ? h('div', { class: cls, html: avatar(p.av) }) : null; };
let comps = load('comps', []);       // [{id,name,teams:[[names]]}]
const active = () => players.filter(p => p.on).map(p => p.name);
const split = (list, n) => { const t = Array.from({ length: n }, () => []); shuffle(list).forEach((p, i) => t[i % n].push(p)); return t; };

// ---------- accueil ----------
let category = 'tous';
function home() {
  const list = GAMES.filter(g => category === 'tous' || g.cat === category);
  show(APP_NAME,
    h('div', { class: 'cats', role: 'tablist' }, CATEGORIES.map(([id, label]) =>
      h('button', { role: 'tab', 'aria-selected': String(id === category), onclick: () => { category = id; home(); } }, label))),
    list.length
      // première carte en grand quand le nombre est impair, pour ne pas laisser de trou sur téléphone
      ? h('div', { class: 'cards' }, list.map((g, i) => card(g, !i && list.length % 2 ? 'hero' : '')))
      : h('p', { class: 'empty' }, 'Pas encore de jeu dans cet onglet.'));
}

// ---------- joueurs & équipes ----------
function playersPage() {
  const input = h('input', { placeholder: 'Ajouter un prénom', autocomplete: 'off', enterkeyhint: 'done' });
  const list = h('div'), teamsBox = h('div'), saved = h('div');
  let current = null;
  const add = () => { const n = input.value.trim(); if (n && !players.some(p => p.name.toLowerCase() === n.toLowerCase())) { players.push({ name: n, on: true, av: newAvatar() }); save('players', players); } input.value = ''; draw(); input.focus(); };
  input.addEventListener('keydown', e => e.key === 'Enter' && add());
  const draw = () => {
    list.replaceChildren(...players.map((p, i) => h('div', { class: 'chip' + (p.on ? '' : ' off') },
      h('label', {}, h('input', { type: 'checkbox', checked: p.on, onchange: e => { p.on = e.target.checked; save('players', players); draw(); } }), h('span', { class: 'av', title: 'Changer de personnage', html: avatar(p.av), onclick: ev => { ev.preventDefault(); p.av = newAvatar(); save('players', players); draw(); } }), p.name),
      h('button', { 'aria-label': 'Supprimer ' + p.name, onclick: () => { players.splice(i, 1); save('players', players); draw(); } }, '✕'))));
    savedDraw(); chrome();
  };
  const teamsView = (teams) => teams.map((t, i) => h('div', { class: 'team' }, h('b', {}, i + 1), h('div', {}, t.join(', '))));
  const gen = n => { current = split(active(), n); teamsBox.replaceChildren(...teamsView(current),
    btn('Enregistrer cette composition', () => { const name = prompt('Nom de la composition ?', `Soirée ${comps.length + 1}`); if (!name) return; comps.push({ id: Date.now(), name, teams: current }); save('comps', comps); savedDraw(); }, 'alt')); };
  const savedDraw = () => saved.replaceChildren(...comps.map((c, i) => h('div', { class: 'team' }, h('b', {}, c.name), h('button', { class: 'chip', style: 'float:right;border:0;color:var(--mut)', onclick: () => { comps.splice(i, 1); save('comps', comps); savedDraw(); } }, '✕'), ...c.teams.map((t, j) => h('div', {}, `${j + 1}. ${t.join(', ')}`)))));
  draw();
  show('Joueurs & équipes', input, btn('Ajouter', add), h('p', { class: 'hint' }, "Décoche un prénom pour le laisser de côté ce soir."), list,
    h('h2', {}, 'Créer des équipes au hasard'),
    h('div', { class: 'row' }, [2, 3, 4, 5].map(n => btn(n + ' éq.', () => active().length >= n ? gen(n) : alert('Pas assez de joueurs présents.'), 'alt'))),
    teamsBox, h('h2', {}, 'Compositions enregistrées'), saved);
}

// ---------- jeux ----------
const say = (...t) => h('p', { class: 'mut' }, t), big = t => h('div', { class: 'big' }, t);
const menuBtn = () => btn('Menu', () => location.hash = '#/', 'alt');
// Redessine l'écran en cours sans remonter en haut de la liste
const keepScroll = f => { const y = scrollY; f(); scrollTo(0, y); };
// Écran neutre entre deux joueurs : rien de secret n'est affiché tant que la bonne personne n'a pas confirmé.
const passTo = (g, p, hint, then) => show(g.name, say(hint), avOf(p), big(`Passe le téléphone à ${p}`), btn(`C'est moi, ${p}`, then));

function requirePlayers(min, title, render) {
  if (active().length < min) return show(title, h('p', { class: 'mut' }, `Il faut au moins ${min} joueur(s) présent(s).`), btn('Ajouter des joueurs', () => location.hash = '#/joueurs'));
  render();
}

function game(id) {
  const g = GAMES.find(x => x.id === id); if (!g) return home();
  const n = active().length;
  if (g.max && n > g.max) return show(g.name, say(`Ce jeu se joue à ${g.max} maximum, vous êtes ${n}. Décoche quelques prénoms.`), btn('Gérer les joueurs', () => location.hash = '#/joueurs'));
  requirePlayers(g.min, g.name, () => PLAY[id](g));
}

// ---------- routeur ----------
function route() {
  cleanups.forEach(f => f()); cleanups = [];
  const [, a, b] = location.hash.slice(1).split('/');
  theme(a === 'jeu' ? b : null);
  document.body.classList.toggle('narrow', a === 'joueurs');
  deco = a === 'jeu' ? ART[b] : null; chrome();
  if (a === 'joueurs') playersPage();
  else if (a === 'jeu') game(b);
  else home();
}
addEventListener('hashchange', route);
route();
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js'));
