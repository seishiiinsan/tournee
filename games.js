// Contenus et logique des jeux. Les jeux "room" sont exécutés par l'hôte.
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];

const CONTENT = {
  action: [
    "Imite un animal jusqu'à ce que quelqu'un devine lequel.", "Fais ta meilleure imitation d'un joueur de la pièce.", "Parle avec un accent de ton choix pendant 3 tours.",
    "Danse 30 secondes sans musique.", "Fais 10 pompes (ou 5 si tu n'y arrives pas).", "Chante le refrain de la dernière chanson que tu as écoutée.",
    "Laisse le joueur à ta droite écrire un mot sur ton bras.", "Raconte une blague. Si personne ne rit, tu bois.", "Fais un compliment sincère à chaque personne.",
    "Marche comme un mannequin dans toute la pièce.", "Mets un glaçon dans ton cou jusqu'à ce qu'il fonde.", "Appelle un proche et dis-lui que tu l'aimes, sans expliquer.",
    "Garde les yeux fermés jusqu'à ton prochain tour.", "Fais deviner un film uniquement avec des bruitages.", "Échange un vêtement avec la personne de ton choix."],
  verite: [
    "Quelle est ta plus grosse honte en public ?", "Quel est ton pire date ?", "Quelle est la dernière chose que tu as cherchée sur Google ?",
    "Quel est ton plus gros mensonge ?", "Qui dans cette pièce ferait le meilleur colocataire ? Le pire ?", "Quelle application passes-tu le plus de temps à utiliser ?",
    "Quel est ton plus vieux souvenir gênant ?", "As-tu déjà fait semblant d'être malade pour éviter quelque chose ?", "Quelle est la chose la plus folle que tu aies faite par amour ?",
    "Quel surnom détestes-tu le plus ?", "Quel est ton talent le plus inutile ?", "Quelle personne célèbre aurais-tu aimé avoir comme parent ?",
    "Qu'est-ce que tu n'avoueras jamais à tes parents ?", "Quel est le dernier message que tu as regretté d'avoir envoyé ?", "Quelle est ta plus grande peur irrationnelle ?"],
  jamais: [
    "Je n'ai jamais menti sur mon âge.", "Je n'ai jamais pleuré devant un film d'animation.", "Je n'ai jamais envoyé un message à la mauvaise personne.",
    "Je n'ai jamais raté un train ou un avion.", "Je n'ai jamais chanté sous la douche.", "Je n'ai jamais fait semblant de ne pas voir quelqu'un dans la rue.",
    "Je n'ai jamais dormi en cours ou au travail.", "Je n'ai jamais mangé quelque chose tombé par terre.", "Je n'ai jamais stalké l'ex de quelqu'un.",
    "Je n'ai jamais oublié l'anniversaire d'un proche.", "Je n'ai jamais fait un fou rire au mauvais moment.", "Je n'ai jamais trop bu un soir de semaine.",
    "Je n'ai jamais dit « je suis en route » en étant encore chez moi.", "Je n'ai jamais lu les messages de quelqu'un sans le dire.", "Je n'ai jamais fait semblant de connaître une chanson."],
  susceptible: [
    "arriver en retard à son propre mariage", "devenir célèbre", "se perdre dans sa propre ville", "pleurer devant une pub",
    "oublier son téléphone au restaurant", "finir en prison par erreur", "adopter dix chats", "gagner au loto et tout perdre en un an",
    "se disputer avec un inconnu sur Internet", "partir vivre à l'étranger sur un coup de tête", "s'endormir pendant un film au cinéma",
    "survivre à une apocalypse zombie", "lancer une secte sans le faire exprès", "manger un truc périmé par flemme de cuisiner",
    "répondre « haha » sans avoir compris la blague", "tomber en panne d'essence"],
  mots: [
    "Pizza", "Tour Eiffel", "Dinosaure", "Karaoké", "Ordinateur", "Parachute", "Licorne", "Barbecue", "Pirate", "Astronaute", "Mariage", "Déménagement",
    "Harry Potter", "Titanic", "Spiderman", "Batman", "Shrek", "Pikachu", "Mario", "Bowling", "Surf", "Football", "Danse", "Magicien", "Zombie",
    "Vampire", "Robot", "Fantôme", "Cuisinier", "Dentiste", "Coiffeur", "Pompier", "Éléphant", "Girafe", "Pingouin", "Kangourou", "Escargot",
    "Selfie", "Tinder", "Netflix", "Sandwich", "Croissant", "Raclette", "Fondue", "Champagne", "Montgolfière", "Trampoline", "Camping", "Plage", "Neige"],
  undercover: [
    ["Pizza", "Quiche"], ["Chat", "Tigre"], ["Plage", "Piscine"], ["Café", "Thé"], ["Guitare", "Violon"], ["Football", "Rugby"], ["Cinéma", "Théâtre"],
    ["Train", "Métro"], ["Chocolat", "Caramel"], ["Hiver", "Automne"], ["Pomme", "Poire"], ["Loup", "Chien"], ["Hôpital", "Clinique"], ["Roi", "Empereur"],
    ["Voiture", "Camion"], ["Bière", "Cidre"], ["Soleil", "Lune"], ["Lunettes", "Jumelles"]],
};

// Chaque jeu en room : min joueurs, start(room), view(room,pid)->{big,lines,buttons}, act(room,pid,msg)
const names = room => room.order.map(id => room.players[id].name);
const others = (room, pid) => room.order.filter(id => id !== pid);
const tally = room => {
  const c = {}; Object.values(room.d.votes).forEach(t => c[t] = (c[t] || 0) + 1);
  return room.order.map(id => [id, c[id] || 0]).sort((a, b) => b[1] - a[1]);
};
const voteButtons = (room, pid) => others(room, pid).map(id => ({ label: room.players[id].name, msg: { a: 'v', to: id } }));
const waitVotes = room => `En attente des autres (${Object.keys(room.d.votes).length}/${room.order.length})`;
const hostBtn = (pid, ...b) => pid === 'host' ? b : [];

const ROOM_GAMES = {
  undercover: {
    name: 'Undercover', emoji: '🕵️', min: 3, desc: "Les civils ont un mot, l'undercover un mot proche, Mr White rien. Éliminez les intrus !",
    start(room) {
      const [a, b] = shuffle(pick(CONTENT.undercover)), n = room.order.length;
      const nu = n >= 9 ? 2 : 1, white = n >= 6, ids = shuffle(room.order), role = {};
      ids.forEach((id, i) => role[id] = i < nu ? 'under' : (white && i === nu) ? 'white' : 'civil');
      room.d = { civil: a, under: b, role, dead: {}, seen: {}, votes: {}, last: null, winner: null, round: 1, order: [] };
      room.phase = 'reveal';
    },
    act(room, pid, m) {
      const d = room.d, alive = () => room.order.filter(id => !d.dead[id]);
      const check = () => {
        const al = alive(), bad = al.filter(id => d.role[id] !== 'civil').length, good = al.length - bad;
        if (!bad) d.winner = 'civil'; else if (good <= bad) d.winner = 'bad';
        if (d.winner) room.phase = 'end'; else { d.round++; d.votes = {}; d.order = shuffle(alive()); room.phase = 'talk'; }
      };
      if (room.phase === 'reveal' && m.a === 'seen') {
        d.seen[pid] = 1;
        if (Object.keys(d.seen).length === room.order.length) { d.order = shuffle(room.order); room.phase = 'talk'; }
      } else if (room.phase === 'talk' && pid === 'host' && m.a === 'vote') room.phase = 'vote';
      else if (room.phase === 'vote' && room.local && pid === 'host' && m.a === 'elim') {
        d.last = m.to || null; if (d.last) d.dead[d.last] = 1; room.phase = 'result';
      } else if (room.phase === 'vote' && m.a === 'v' && !d.dead[pid] && !d.dead[m.to] && m.to !== pid && !d.votes[pid]) {
        d.votes[pid] = m.to;
        if (Object.keys(d.votes).length === alive().length) {
          const t = tally(room).filter(x => !d.dead[x[0]]), tie = t[1] && t[1][1] === t[0][1];
          d.last = tie ? null : t[0][0];
          if (d.last) d.dead[d.last] = 1;
          room.phase = 'result';
        }
      } else if (room.phase === 'result' && pid === 'host' && m.a === 'continue') {
        if (d.last && d.role[d.last] === 'white') room.phase = 'guess'; else check();
      } else if (room.phase === 'guess' && pid === 'host' && (m.a === 'found' || m.a === 'missed')) {
        if (m.a === 'found') { d.winner = 'white'; room.phase = 'end'; } else check();
      }
    },
    view(room, pid) {
      const d = room.d, P = room.players, nm = id => P[id].name, alive = room.order.filter(id => !d.dead[id]);
      const roleName = r => r === 'under' ? 'Undercover' : r === 'white' ? 'Mr White' : 'Civil';
      if (room.phase === 'reveal') {
        const r = d.role[pid];
        return d.seen[pid]
          ? { big: 'Mot mémorisé', lines: [`En attente des autres (${Object.keys(d.seen).length}/${room.order.length})`] }
          : { lines: ['Ton mot secret :'], big: r === 'white' ? "Tu es Mr White ! Pas de mot : bluffe." : r === 'under' ? d.under : d.civil, buttons: [{ label: "J'ai vu mon mot", msg: { a: 'seen' } }] };
      }
      if (room.phase === 'talk') return { big: `Tour ${d.round} : indices`, lines: ['Chacun donne un mot ou une courte phrase en lien avec son mot, dans cet ordre :', d.order.filter(id => !d.dead[id]).map(nm).join(' → '), d.dead[pid] && !room.local ? 'Tu es éliminé : tu observes.' : ''].filter(Boolean),
        buttons: hostBtn(pid, { label: 'Passer au vote', msg: { a: 'vote' } }) };
      if (room.phase === 'vote') return d.dead[pid] ? { big: 'Éliminé', lines: ['Tu observes le vote…'] }
        : d.votes[pid] ? { big: 'Vote enregistré', lines: [`En attente des autres (${Object.keys(d.votes).length}/${alive.length})`] }
        : { lines: ['Qui faut-il éliminer ?'], buttons: alive.filter(id => id !== pid).map(id => ({ label: nm(id), msg: { a: 'v', to: id } })) };
      if (room.phase === 'result') return { big: d.last ? `${nm(d.last)} est éliminé` : 'Égalité : personne ne part', lines: d.last ? [`Il était : ${roleName(d.role[d.last])}`] : [],
        buttons: hostBtn(pid, { label: 'Continuer', msg: { a: 'continue' } }) };
      if (room.phase === 'guess') return { big: `${nm(d.last)}, tu es Mr White !`, lines: ['Devine le mot des civils à voix haute. L\'hôte valide.'],
        buttons: hostBtn(pid, { label: 'Il a trouvé le mot', msg: { a: 'found' }, gold: 1 }, { label: 'Raté', msg: { a: 'missed' }, alt: 1 }) };
      const who = r => room.order.filter(id => d.role[id] === r).map(nm).join(', ');
      return { big: d.winner === 'civil' ? 'Les civils gagnent !' : d.winner === 'white' ? 'Mr White a trouvé le mot !' : 'Les intrus gagnent !',
        lines: [`Mot des civils : ${d.civil}`, `Mot de l'undercover : ${d.under}`, `Undercover : ${who('under')}`, who('white') && `Mr White : ${who('white')}`].filter(Boolean),
        buttons: hostBtn(pid, { label: 'Rejouer', msg: { a: 'again' } }) };
    },
  },
  susceptible: {
    name: 'Qui est le plus susceptible', emoji: '🗳️', min: 3, desc: "Votez en secret pour le joueur qui correspond le mieux.",
    start(room) { room.d = { qs: shuffle(CONTENT.susceptible), i: 0, votes: {} }; room.phase = 'vote'; },
    act(room, pid, m) {
      const d = room.d;
      if (room.phase === 'vote' && m.a === 'v' && m.to !== pid && !d.votes[pid]) {
        d.votes[pid] = m.to; if (Object.keys(d.votes).length === room.order.length) room.phase = 'result';
      } else if (room.phase === 'result' && pid === 'host' && m.a === 'next') { d.i = (d.i + 1) % d.qs.length; d.votes = {}; room.phase = 'vote'; }
    },
    view(room, pid) {
      const d = room.d, q = `Qui est le plus susceptible de… ${d.qs[d.i]} ?`;
      if (room.phase === 'vote') return d.votes[pid] ? { big: 'Vote enregistré', lines: [waitVotes(room)] } : { big: q, buttons: voteButtons(room, pid) };
      const t = tally(room), win = t.filter(x => x[1] === t[0][1]).map(x => room.players[x[0]].name).join(' & ');
      return { big: `${win}`, lines: [q, ...t.map(([id, n]) => `${room.players[id].name} : ${n}`)],
        buttons: hostBtn(pid, { label: 'Question suivante', msg: { a: 'next' } }, { label: 'Terminer', msg: { a: 'again' }, alt: 1 }) };
    },
  },
  buzzer: {
    name: 'Buzzer', emoji: '🔔', min: 2, desc: "Le plus rapide à buzzer répond. Idéal pour un quiz.",
    start(room) { room.d = { winner: null }; room.phase = 'armed'; },
    act(room, pid, m) {
      if (room.phase === 'armed' && m.a === 'buzz') { room.d.winner = pid; room.phase = 'buzzed'; }
      else if (room.phase === 'buzzed' && pid === 'host' && m.a === 'rearm') { room.d.winner = null; room.phase = 'armed'; }
    },
    view(room, pid) {
      if (room.phase === 'armed') return { big: '🔔', lines: ["Appuie le premier !"], buttons: [{ label: 'BUZZ !', msg: { a: 'buzz' }, gold: 1 }] };
      return { big: `${room.players[room.d.winner].name} a buzzé !`, buttons: hostBtn(pid, { label: 'Réarmer', msg: { a: 'rearm' } }, { label: 'Terminer', msg: { a: 'again' }, alt: 1 }) };
    },
  },
};

const LOCAL_GAMES = [
  { id: 'undercover', name: 'Undercover', emoji: '🕵️', desc: 'On se passe le téléphone pour découvrir son mot en secret.' },
  { id: 'av', name: 'Action ou Vérité', emoji: '🎭', desc: 'Chacun son tour, un défi ou une question.' },
  { id: 'jamais', name: "Je n'ai jamais", emoji: '🙈', desc: 'Levez la main si vous l’avez déjà fait.' },
  { id: 'susc', name: 'Le plus susceptible', emoji: '👉', desc: 'Au « 3, 2, 1 », tout le monde pointe quelqu’un.' },
  { id: 'devine', name: 'Devine le mot', emoji: '⏱️', desc: 'Par équipes : faire deviner un max de mots en 60 s.' },
  { id: 'tirage', name: 'Tirage au sort', emoji: '🎲', desc: 'Désigne un joueur au hasard.' },
];
