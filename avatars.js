// 100 personnages dessinés par code : chaque numéro (0 à 99) donne toujours le même visage.
const AVATAR_COUNT = 100;
const _rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const _P = {
  skin: ['#f6d3b5', '#eab58f', '#d89a6c', '#b97a4e', '#8d5a3a', '#6b4129', '#fbe0c8', '#c68a62'],
  hair: ['#1b1210', '#4a2c17', '#8a5a2b', '#d9a441', '#c6452b', '#7b7b82', '#e8dcc8', '#2a3b8f', '#7d3cff', '#1f8a5b'],
  bg: ['#ffd23f', '#ff6b6b', '#6bd6c0', '#9d8cff', '#ff9ec0', '#8fc7ff', '#b5e36b', '#ff9f43', '#e2e2e2', '#59c2ff'],
  cloth: ['#2c3cff', '#0d0d0f', '#f2efe9', '#ff5b2e', '#1f8a5b', '#8b2bd1', '#f2b01e', '#d6336c'],
};
function avatar(n) {
  n = ((n % AVATAR_COUNT) + AVATAR_COUNT) % AVATAR_COUNT;
  const r = _rng(n * 7919 + 13), pk = a => a[Math.floor(r() * a.length)], ri = k => Math.floor(r() * k);
  const skin = pk(_P.skin), hc = pk(_P.hair), bg = _P.bg[n % _P.bg.length], cl = pk(_P.cloth), ink = '#1b1210';
  const rx = 19 + ri(4), ry = 22 + ri(4), style = ri(10), eyes = ri(6), mouth = ri(5), extra = ri(9);
  const dark = c => c; // la peau du cou reste la même, l'ombre est faite par la transparence
  let back = '', front = '';
  const cap = `<path d="M${50 - rx - 1} 44Q${50 - rx} 20 50 20Q${50 + rx} 20 ${50 + rx + 1} 44Q62 33 50 33Q38 33 ${50 - rx - 1} 44Z" fill="${hc}"/>`;
  if (style === 1) front = cap;
  if (style === 2) { back = `<path d="M27 46Q25 18 50 18Q75 18 73 46L76 86H24Z" fill="${hc}"/>`; front = cap; }
  if (style === 3) { back = `<circle cx="50" cy="15" r="9" fill="${hc}"/>`; front = cap; }
  if (style === 4) front = `<rect x="44" y="6" width="12" height="26" rx="6" fill="${hc}"/>`;
  if (style === 5) front = [32, 42, 50, 58, 68].map((x, i) => `<circle cx="${x}" cy="${i % 2 ? 27 : 31}" r="10" fill="${hc}"/>`).join('');
  if (style === 6) { back = `<path d="M27 46Q25 18 50 18Q75 18 73 46L73 64H27Z" fill="${hc}"/>`; front = `<path d="M29 38Q50 18 71 38L71 30Q50 12 29 30Z" fill="${hc}"/>`; }
  if (style === 7) front = `<path d="M30 42L31 22L40 30L45 14L52 28L60 14L64 30L71 22L70 42Q50 30 30 42Z" fill="${hc}"/>`;
  if (style === 8) front = `<path d="M30 44Q28 18 52 19Q74 21 70 44Q64 29 44 31Q35 34 30 44Z" fill="${hc}"/>`;
  if (style === 9) back = `<circle cx="50" cy="34" r="27" fill="${hc}"/>`;
  const e = [
    `<circle cx="41" cy="48" r="2.8" fill="${ink}"/><circle cx="59" cy="48" r="2.8" fill="${ink}"/>`,
    `<path d="M37 50Q41 44 45 50M55 50Q59 44 63 50" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>`,
    `<circle cx="41" cy="48" r="5.5" fill="#fff"/><circle cx="59" cy="48" r="5.5" fill="#fff"/><circle cx="42" cy="49" r="2.6" fill="${ink}"/><circle cx="58" cy="49" r="2.6" fill="${ink}"/>`,
    `<path d="M37 48h8M55 48h8" stroke="${ink}" stroke-width="2.8" stroke-linecap="round"/>`,
    `<circle cx="41" cy="48" r="7" fill="none" stroke="${ink}" stroke-width="2.2"/><circle cx="59" cy="48" r="7" fill="none" stroke="${ink}" stroke-width="2.2"/><path d="M48 48h4" stroke="${ink}" stroke-width="2.2"/><circle cx="41" cy="48" r="2.4" fill="${ink}"/><circle cx="59" cy="48" r="2.4" fill="${ink}"/>`,
    `<rect x="34" y="43" width="14" height="9" rx="4" fill="${ink}"/><rect x="52" y="43" width="14" height="9" rx="4" fill="${ink}"/><path d="M48 47h4" stroke="${ink}" stroke-width="2"/>`,
  ][eyes];
  const m = [
    `<path d="M43 58Q50 66 57 58" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>`,
    `<ellipse cx="50" cy="61" rx="5.5" ry="4.5" fill="${ink}"/>`,
    `<path d="M44 61h12" stroke="${ink}" stroke-width="2.8" stroke-linecap="round"/>`,
    `<path d="M44 60Q52 63 58 57" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>`,
    `<path d="M43 58Q50 66 57 58Z" fill="${ink}"/><ellipse cx="50" cy="63" rx="3.6" ry="2.6" fill="#ff7a93"/>`,
  ][mouth];
  let ex = '', beard = '';
  if (extra === 1) beard = `<path d="M31 52Q33 76 50 76Q67 76 69 52Q60 65 50 65Q40 65 31 52Z" fill="${hc}"/>`;
  if (extra === 2) ex = `<path d="M40 57Q50 52 60 57Q50 61 40 57Z" fill="${hc}"/>`;
  if (extra === 3) ex = `<path d="M${49 - rx} 40Q${50 - rx} 17 50 17Q${50 + rx} 17 ${51 + rx} 40Z" fill="${pk(_P.cloth)}"/><rect x="${48 - rx}" y="37" width="${rx * 2 + 4}" height="7" rx="3.5" fill="${ink}" opacity=".85"/>`;
  if (extra === 4) ex = `<path d="M${49 - rx} 46Q${50 - rx} 14 50 14Q${50 + rx} 14 ${51 + rx} 46" fill="none" stroke="${ink}" stroke-width="4"/><rect x="${44 - rx}" y="42" width="8" height="14" rx="4" fill="${ink}"/><rect x="${48 + rx}" y="42" width="8" height="14" rx="4" fill="${ink}"/>`;
  if (extra === 5) ex = `<circle cx="${50 - rx - .5}" cy="56" r="3" fill="#ffd23f" stroke="${ink}" stroke-width="1"/>`;
  if (extra === 6) ex = `<ellipse cx="35" cy="56" rx="5" ry="3" fill="#ff7a93" opacity=".55"/><ellipse cx="65" cy="56" rx="5" ry="3" fill="#ff7a93" opacity=".55"/>`;
  if (extra === 7) ex = [[40, 54], [44, 56], [56, 56], [60, 54], [50, 54]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.1" fill="${ink}" opacity=".5"/>`).join('');
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><clipPath id="c${n}"><circle cx="50" cy="50" r="50"/></clipPath></defs><g clip-path="url(#c${n})"><rect width="100" height="100" fill="${bg}"/>${back}<path d="M16 104Q16 74 50 72Q84 74 84 104Z" fill="${cl}"/><rect x="43" y="62" width="14" height="14" rx="5" fill="${skin}"/><ellipse cx="50" cy="48" rx="${rx}" ry="${ry}" fill="${skin}"/><ellipse cx="${50 - rx}" cy="50" rx="3.5" ry="5" fill="${skin}"/><ellipse cx="${50 + rx}" cy="50" rx="3.5" ry="5" fill="${skin}"/>${beard}${front}${e}${m}${ex}</g></svg>`;
}
