// De 1 à 10 : coopératif. Chacun joue une réponse à la hauteur de son nombre secret, le capitaine remet tout le monde dans l'ordre.
{
// [consigne, ce que vaut 1, ce que vaut 10]
const SITUATIONS = [
  ['Tu trouves un cheveu dans ton assiette. Ta réaction ?', 'très zen', 'explosive'], ['Invente un plat', 'délicieux', 'immangeable'], ['Un cadeau de Noël', 'le pire', 'le meilleur'],
  ['Une excuse pour ton retard', 'crédible', 'délirante'], ['Un animal à croiser en forêt', 'mignon', 'terrifiant'], ['Quelque chose à emporter sur une île déserte', 'inutile', 'indispensable'],
  ['Dis bonjour à quelqu’un', 'glacial', 'beaucoup trop chaleureux'], ['Un métier', 'reposant', 'épuisant'], ['Une phrase à dire à un premier rendez-vous', 'parfaite', 'catastrophique'],
  ['Un super-pouvoir', 'nul', 'surpuissant'], ['Mime quelqu’un qui a froid', 'petite brise', 'pôle Nord'], ['Un prénom pour un chien', 'classique', 'ridicule'],
  ['Une bêtise d’enfant', 'mignonne', 'dramatique'], ['Ris', 'petit souffle du nez', 'fou rire incontrôlable'], ['Ce que tu ferais pour un million', 'facile', 'presque impossible'],
  ['Un bruit qui réveille la nuit', 'discret', 'insupportable'], ['Une chanson à passer en soirée', 'ambiance ruinée', 'tout le monde danse'], ['Une invention', 'inutile', 'révolutionnaire'],
  ['Une tenue pour un mariage', 'élégante', 'scandaleuse'], ['Annonce que tu as mangé le dernier chocolat', 'sans remords', 'rongé par la culpabilité'], ['Une chose à trouver sous son lit', 'rassurante', 'horrible'],
  ['Une raison d’appeler les pompiers', 'ridicule', 'très sérieuse'], ['Un sport', 'pour la sieste', 'extrême'], ['Imite un moteur', 'trottinette', 'fusée au décollage'],
  ['Une odeur', 'divine', 'infecte'], ['Une question à poser à Mamie', 'toute douce', 'très gênante'], ['Un endroit où passer ses vacances', 'cauchemar', 'paradis'],
  ['Un message à recevoir à 3 h du matin', 'anodin', 'inquiétant'], ['Fais un compliment à ta voisine ou ton voisin', 'timide', 'complètement exagéré'], ['Un objet pour se défendre contre un zombie', 'inutile', 'redoutable'],
  ['Une nouvelle règle à l’école', 'raisonnable', 'absurde'], ['Une façon de quitter une soirée', 'discrète', 'spectaculaire'], ['Un film à voir en famille', 'mauvaise idée', 'idéal'],
  ['Une punition', 'légère', 'terrible'], ['Vante les mérites d’une cuillère', 'peu convaincu', 'vendeur du siècle'], ['Un secret à avouer', 'banal', 'énorme'],
];
const MANCHES = 5;

PLAY.dix = g => {
  const order = shuffle(active()), n = order.length, sits = shuffle(SITUATIONS).slice(0, MANCHES);
  let r = 0, lives = n;
  const status = () => `Manche ${r + 1} sur ${MANCHES} · ${lives} vie${lives > 1 ? 's' : ''}`;

  const round = () => {
    const cap = order[r % n], who = order.filter(p => p !== cap), [q, lo, hi] = sits[r], pool = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]), num = {};
    who.forEach((p, i) => num[p] = pool[i]);
    const ends = () => h('div', { class: 'ends' }, h('span', {}, `1 = ${lo}`), h('span', {}, `10 = ${hi}`));
    const secret = i => {
      if (i >= who.length) return answers();
      passTo(g, who[i], 'Découvre ton nombre en secret', () => show(g.name, say('Ton nombre secret :'), h('div', { class: 'number' }, num[who[i]]), big(q), ends(), say('Prépare une réponse de cette intensité. Ne dis jamais ton nombre.'), btn('Compris, cacher', () => secret(i + 1))));
    };
    const answers = () => show(g.name, say(status()), big(q), ends(), say(`Chacun répond à voix haute. ${cap}, écoute bien : tu devras classer tout le monde.`), btn(`Au classement de ${cap}`, rank));
    const rank = () => {
      const picked = [];
      const draw = () => {
        const ok = btn('Révéler les nombres', () => reveal(picked)); ok.disabled = picked.length < who.length;
        show(g.name, big(q), ends(), say(`${cap}, touche les joueurs du plus petit au plus grand. Retouche un nom pour l’enlever.`),
          ...who.map(p => { const k = picked.indexOf(p); return h('button', { class: 'pick' + (k >= 0 ? ' on' : ''), 'aria-pressed': String(k >= 0), onclick: () => { k >= 0 ? picked.splice(k, 1) : picked.push(p); keepScroll(draw); } }, h('span', { class: 'n' }, k >= 0 ? k + 1 : '·'), avOf(p, 'av'), p); }), ok);
      };
      draw();
    };
    const reveal = list => {
      const bad = list.map((p, i) => i > 0 && num[p] < num[list[i - 1]]), miss = bad.filter(Boolean).length;
      lives = Math.max(0, lives - miss);
      const last = r === MANCHES - 1 || !lives;
      show(g.name, big(miss ? `${miss} erreur${miss > 1 ? 's' : ''}` : 'Ordre parfait !'), ...list.map((p, i) => h('div', { class: 'pick' + (bad[i] ? ' bad' : '') }, h('span', { class: 'n' }, num[p]), avOf(p, 'av'), p, bad[i] && h('small', {}, 'mal placé'))),
        say(`Il vous reste ${lives} vie${lives > 1 ? 's' : ''}.`), btn(last ? 'Voir le résultat' : 'Manche suivante', () => { if (last) return end(); r++; round(); }));
    };
    show(g.name, say(status()), avOf(cap), big(`${cap} est capitaine`), say('Tous les autres reçoivent un nombre secret de 1 à 10. Le capitaine devra les remettre dans l’ordre d’après leurs réponses. Chaque erreur coûte une vie.'), btn('Distribuer les nombres', () => secret(0)));
  };
  const end = () => show(g.name, big(lives ? 'Vous avez gagné !' : 'Plus de vies, c’est perdu'), say(lives ? `${MANCHES} manches passées avec ${lives} vie${lives > 1 ? 's' : ''} sur ${n}.` : `Vous êtes allés jusqu’à la manche ${r + 1} sur ${MANCHES}.`), btn('Rejouer', () => PLAY.dix(g)), menuBtn());
  round();
};
}
