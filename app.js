const APP_NAME = 'Tournée';
const $app = document.getElementById('app'), $title = document.getElementById('title');
let cleanups = [];
const onLeave = f => cleanups.push(f);

// Couleur de fond / d'encre de chaque jeu : l'écran entier prend la couleur du jeu en cours,
// pour qu'on reconnaisse la partie d'un coup d'oeil quand le téléphone change de main dans une pièce sombre.
const INK = ['#0d0d0f', '#f2efe9'];
const THEMES = { undercover: ['#2c3cff', '#ffffff'], susceptible: ['#ff5b2e', '#160a04'], buzzer: ['#f2b01e', '#160f02'],
  av: ['#8fe0bd', '#06241a'], jamais: ['#c9a6ff', '#1c0f33'], susc: ['#ff5b2e', '#160a04'], devine: ['#f2b01e', '#160f02'], tirage: ['#ff9ec0', '#3a0a1c'] };
function theme(id) {
  const [bg, fg] = THEMES[id] || INK, s = document.documentElement.style;
  s.setProperty('--bg', bg); s.setProperty('--fg', fg);
  document.querySelector('meta[name=theme-color]').content = bg;
  document.body.classList.toggle('home', !THEMES[id]);
}
const card = (href, id, name, desc, tag, cls = '') => { const [bg, fg] = THEMES[id] || INK; return h('a', { class: 'card ' + cls, href, style: `--bg:${bg};--fg:${fg}` }, h('div', { class: 'art', html: ART[id] }), h('span', { class: 'tag' }, tag), h('b', {}, name), h('span', { class: 'sub' }, desc)); };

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
  const [, a] = location.hash.slice(1).split('/'), t = a === 'joueurs' ? 'joueurs' : a === 'rejoindre' ? 'rejoindre' : (a === 'jeu' || a === 'room') ? '' : 'jeux';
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
function home() {
  show(APP_NAME,
    h('div', { class: 'mark' }, 'Tournée'),
    h('p', { class: 'who' }, active().length ? `Ce soir : ${active().join(', ')}` : 'Personne n’est encore inscrit.', ' ', h('a', { href: '#/joueurs' }, active().length ? 'modifier' : 'ajouter les prénoms')),
    h('h2', {}, 'Chacun sur son téléphone'),
    h('div', { class: 'cards' }, Object.entries(ROOM_GAMES).map(([id, g], i) => card(`#/room/${id}`, id, g.name, g.desc, 'En room', i ? '' : 'hero')),
      card('#/rejoindre', 'rejoindre', 'Rejoindre avec un code', 'Quelqu’un a déjà ouvert une room.', 'Code à 4 lettres', 'join wide')),
    h('h2', {}, 'Un seul téléphone qu’on se passe'),
    h('div', { class: 'cards' }, LOCAL_GAMES.map((g, i) => card(`#/jeu/${g.id}`, g.id, g.name, g.desc, '1 téléphone', i ? '' : 'hero')),
      card('#/joueurs', 'equipes', 'Joueurs & équipes', 'Prénoms, équipes au hasard, compositions gardées.', 'Préparer', 'join')));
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

// ---------- jeux locaux ----------
function requirePlayers(min, title, render) {
  if (active().length < min) return show(title, h('p', { class: 'mut' }, `Il faut au moins ${min} joueur(s) présent(s).`), btn('Ajouter des joueurs', () => location.hash = '#/joueurs'));
  render();
}
const deck = (arr) => { let q = []; return () => { if (!q.length) q = shuffle(arr); return q.pop(); }; };

function localGame(id) {
  const g = LOCAL_GAMES.find(x => x.id === id); if (!g) return home();
  if (id === 'undercover') return requirePlayers(3, g.name, () => localUndercover(g));
  if (id === 'av') return requirePlayers(2, g.name, () => {
    const act = deck(CONTENT.action), ver = deck(CONTENT.verite); let i = 0, order = shuffle(active());
    const turn = () => show(g.name, avOf(order[i % order.length]), h('div', { class: 'big' }, order[i % order.length]), h('p', { class: 'mut' }, 'À toi de choisir'),
      btn('Action', () => res('Action', act())), btn('Vérité', () => res('Vérité', ver()), 'gold'));
    const res = (k, t) => show(g.name, h('p', { class: 'mut' }, `${order[i % order.length]} · ${k}`), h('div', { class: 'big' }, t), btn('Joueur suivant', () => { i++; turn(); }));
    turn();
  });
  if (id === 'jamais') { const d = deck(CONTENT.jamais); const next = () => show(g.name, h('div', { class: 'big' }, d()), h('p', { class: 'mut' }, 'Ceux qui l’ont déjà fait lèvent la main (ou boivent une gorgée).'), btn('Suivant', next)); return next(); }
  if (id === 'susc') return requirePlayers(3, g.name, () => {
    const d = deck(CONTENT.susceptible);
    const next = () => show(g.name, h('p', { class: 'mut' }, 'Qui est le plus susceptible de…'), h('div', { class: 'big' }, d()), h('p', { class: 'mut' }, 'Comptez jusqu’à 3 et pointez tous en même temps !'), btn('Suivant', next));
    next();
  });
  if (id === 'tirage') return requirePlayers(2, g.name, () => {
    let last; const out = h('div', { class: 'big' }, '?'), face = h('div', { class: 'avbig' });
    const go = () => { let n = 0; const iv = setInterval(() => { last = pick(active()); out.textContent = last; face.replaceChildren(avOf(last, 'avin') || ''); if (++n > 14) clearInterval(iv); }, 90); onLeave(() => clearInterval(iv)); };
    show(g.name, face, out, btn('Tirer au sort', go));
  });
  if (id === 'devine') return devine(g);
}


// Undercover sur un seul téléphone : même moteur que la room, avec passage du téléphone
function localUndercover(g) {
  const G = ROOM_GAMES.undercover, ns = shuffle(active()), room = { local: true, game: 'undercover', phase: 'lobby', players: {}, order: [], d: {} };
  ns.forEach((n, i) => { const id = i ? 'p' + i : 'host'; room.players[id] = { name: n }; room.order.push(id); });
  let cur = null;   // joueur dont on affiche le secret
  const sendAs = (pid, m) => { cur = null; if (m.a === 'again') G.start(room); else G.act(room, pid, m); draw(); };
  const draw = () => {
    const pid = room.phase === 'reveal' ? room.order.find(id => !room.d.seen[id])
      : null;
    if (pid && cur !== pid) return show(g.name, h('p', { class: 'mut' }, room.phase === 'reveal' ? 'Découvre ton mot en secret' : 'Au tour de voter'), avOf(room.players[pid].name), h('div', { class: 'big' }, `Passe le téléphone à ${room.players[pid].name}`), btn(`C'est moi, ${room.players[pid].name}`, () => { cur = pid; draw(); }));
    const v = G.view(room, pid || 'host');
    if (room.phase === 'vote') Object.assign(v, { big: 'Pointez du doigt !', lines: ['À trois, tout le monde pointe la personne à éliminer en même temps.', 'Celui qui tient le téléphone touche le joueur désigné.'],
      buttons: [...room.order.filter(id => !room.d.dead[id]).map(id => ({ label: room.players[id].name, msg: { a: 'elim', to: id } })), { label: 'Égalité : personne ne part', msg: { a: 'elim', to: null }, alt: 1 }] });
    if (pid && room.phase === 'reveal') v.buttons = [{ label: 'Compris, cacher mon mot', msg: { a: 'seen' } }];
    show(g.name, renderView(v, m => sendAs(pid || 'host', m)), room.phase === 'end' && btn('Menu', () => location.hash = '#/', 'alt'));
  };
  G.start(room); draw();
}

function devine(g) {
  const start = teams => {
    const words = deck(CONTENT.mots), scores = teams.map(() => 0), turns = teams.length * 3; let t = 0, iv;
    onLeave(() => clearInterval(iv));
    const ready = () => {
      if (t >= turns) return show(g.name, h('div', { class: 'big' }, 'Fin de partie'), ...teams.map((tm, i) => h('div', { class: 'team' }, h('b', {}, `Équipe ${i + 1}`), ` — ${scores[i]} pt`, h('div', { class: 'hint' }, tm.join(', ')))), btn('Menu', () => location.hash = '#/'));
      const i = t % teams.length;
      show(g.name, h('p', { class: 'mut' }, `Manche ${Math.floor(t / teams.length) + 1}/3`), h('div', { class: 'big' }, `Équipe ${i + 1}`), h('p', { class: 'mut' }, teams[i].join(', ')),
        h('p', { class: 'hint', style: 'text-align:center' }, 'Un joueur tient le téléphone et fait deviner SANS dire le mot. 60 secondes !'), btn('Go !', () => play(i)));
    };
    const play = i => {
      let left = 60, w = words(); const timer = h('div', { class: 'timer' }, left), word = h('div', { class: 'big' }, w), sc = h('p', { class: 'mut' }, 'Trouvés : 0'); let found = 0;
      iv = setInterval(() => { timer.textContent = --left; if (left <= 0) { clearInterval(iv); navigator.vibrate?.(300); scores[i] += found; t++; show(g.name, h('div', { class: 'big' }, 'Temps écoulé !'), h('p', { class: 'mut' }, `+${found} point(s) pour l’équipe ${i + 1}`), btn('Suite', ready)); } }, 1000);
      show(g.name, timer, word, sc, btn('Trouvé ✓', () => { found++; sc.textContent = 'Trouvés : ' + found; word.textContent = words(); }), btn('Passer', () => { word.textContent = words(); }, 'alt'));
    };
    ready();
  };
  const n = active().length;
  show(g.name, h('p', { class: 'mut' }, 'Choisis les équipes'),
    ...comps.map(c => btn(`${c.name} (${c.teams.length} éq.)`, () => start(c.teams), 'alt')),
    ...[2, 3, 4].map(k => btn(`Équipes aléatoires : ${k}`, () => n >= k * 1 && n >= 2 ? start(split(active(), k)) : alert('Pas assez de joueurs présents.'))),
    h('a', { href: '#/joueurs', class: 'hint' }, 'Gérer joueurs et compositions'));
}

// ---------- rooms (PeerJS : l'hôte fait office de serveur) ----------
const PREFIX = 'tournee-room-';
const codeChars = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
const makeCode = () => Array.from({ length: 4 }, () => pick([...codeChars])).join('');
const savedName = () => load('myname', '');

function renderView(v, send) {
  return [v.big && h('div', { class: 'big' }, v.big), ...(v.lines || []).map(l => h('p', { class: 'mut' }, l)),
    ...(v.buttons || []).map(b => btn(b.label, () => send(b.msg), b.gold ? 'gold' : b.alt ? 'alt' : ''))].filter(Boolean);
}

async function hostRoom(gameId) {
  const G = ROOM_GAMES[gameId]; if (!G) return home();
  const name = (prompt('Ton prénom ?', savedName() || active()[0] || '') || '').trim(); if (!name) { location.hash = '#/'; return; }
  save('myname', name);
  show(G.name, h('p', { class: 'mut' }, 'Création de la room…'));
  const room = { game: gameId, phase: 'lobby', players: { host: { name } }, order: ['host'], d: {} };
  let peer, code, dead = false;
  const open = () => new Promise((res, rej) => { code = makeCode(); peer = new Peer(PREFIX + code); peer.on('open', res); peer.on('error', e => e.type === 'unavailable-id' ? open().then(res, rej) : rej(e)); });
  try { await open(); } catch { return show(G.name, h('p', { class: 'mut' }, 'Impossible de créer la room (connexion ?).'), btn('Retour', () => location.hash = '#/')); }
  onLeave(() => { dead = true; peer.destroy(); });
  const conns = {}; let n = 0;
  const lobbyView = pid => ({ big: null, lines: [`${G.desc}`, `Joueurs (${room.order.length}) : ${names(room).join(', ')}`, pid === 'host' && room.order.length < G.min ? `Il faut au moins ${G.min} joueurs.` : pid === 'host' ? '' : "En attente du lancement par l'hôte…"].filter(Boolean),
    buttons: pid === 'host' && room.order.length >= G.min ? [{ label: 'Lancer la partie', msg: { a: 'start' } }] : [] });
  const viewFor = pid => room.phase === 'lobby' ? lobbyView(pid) : G.view(room, pid);
  const head = () => h('div', {}, h('p', { class: 'mut' }, 'Code de la room (à donner aux joueurs)'), h('div', { class: 'code' }, code));
  const draw = () => { if (dead) return; show(G.name, room.phase === 'lobby' && head(), renderView(viewFor('host'), m => dispatch('host', m)));
    room.order.forEach(id => id !== 'host' && conns[id]?.open && conns[id].send({ t: 'view', v: viewFor(id), lobby: room.phase === 'lobby' })); };
  const dispatch = (pid, m) => {
    if (pid === 'host' && m.a === 'start' && room.phase === 'lobby' && room.order.length >= G.min) G.start(room);
    else if (pid === 'host' && m.a === 'again') { room.phase = 'lobby'; room.d = {}; }
    else if (room.phase !== 'lobby') G.act(room, pid, m);
    draw();
  };
  peer.on('connection', c => {
    const id = 'p' + (++n);
    c.on('data', m => {
      if (m.t === 'join') {
        if (room.phase !== 'lobby') return c.send({ t: 'err', msg: 'La partie a déjà commencé.' });
        room.players[id] = { name: String(m.name).slice(0, 20) }; room.order.push(id); conns[id] = c; draw();
      } else if (m.t === 'act' && room.players[id]) dispatch(id, m.msg);
    });
    c.on('close', () => { if (room.phase === 'lobby' && room.players[id]) { delete room.players[id]; room.order = room.order.filter(x => x !== id); } delete conns[id]; draw(); });
  });
  draw();
}

function joinRoom() {
  const code = h('input', { placeholder: 'Code (4 lettres)', maxlength: 4, autocapitalize: 'characters', autocomplete: 'off' }), nm = h('input', { placeholder: 'Ton prénom', value: savedName() || active()[0] || '' });
  const status = h('p', { class: 'mut' });
  show('Rejoindre une room', code, h('p'), nm, btn('Rejoindre', () => {
    const c = code.value.trim().toUpperCase(), name = nm.value.trim(); if (c.length !== 4 || !name) return status.textContent = 'Entre le code et ton prénom.';
    save('myname', name); status.textContent = 'Connexion…';
    const peer = new Peer(); onLeave(() => peer.destroy());
    const fail = msg => { status.textContent = msg; };
    peer.on('error', () => fail('Room introuvable. Vérifie le code.'));
    peer.on('open', () => {
      const conn = peer.connect(PREFIX + c, { reliable: true });
      conn.on('open', () => conn.send({ t: 'join', name }));
      conn.on('data', m => {
        if (m.t === 'err') return fail(m.msg);
        if (m.t === 'view') show('Room ' + c, renderView(m.v, msg => conn.send({ t: 'act', msg })));
      });
      conn.on('close', () => show('Room ' + c, h('p', { class: 'mut' }, 'La room est fermée.'), btn('Accueil', () => location.hash = '#/')));
    });
  }), status);
}

// ---------- routeur ----------
function route() {
  cleanups.forEach(f => f()); cleanups = [];
  const [, a, b] = location.hash.slice(1).split('/');
  theme(a === 'jeu' || a === 'room' ? b : null);
  document.body.classList.toggle('narrow', a === 'joueurs' || a === 'rejoindre');
  deco = (a === 'jeu' || a === 'room') ? ART[b] : null; chrome();
  if (a === 'joueurs') playersPage();
  else if (a === 'jeu') localGame(b);
  else if (a === 'room') hostRoom(b);
  else if (a === 'rejoindre') joinRoom();
  else home();
}
addEventListener('hashchange', route);
route();
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js'));
