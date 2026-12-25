// Illustrations dessinées à la main en SVG (formes plates). Elles utilisent --fg / --bg du thème de la carte :
// elles changent donc de couleur avec le jeu, sans fichier image.
const A = (body) => `<svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" preserveAspectRatio="xMidYMid meet">${body}</svg>`;
const bust = (cx, y, extra = '') => `<circle cx="${cx}" cy="${y}" r="17" ${extra}/><path d="M${cx - 27} 160q0-50 27-50t27 50z" ${extra}/>`;
const ART = {
  undercover: A(`
    <g fill="var(--fg)">${bust(34, 68)}${bust(206, 68)}</g>
    <g fill="none" stroke="var(--fg)" stroke-width="4" stroke-dasharray="3 7" stroke-linecap="round">${bust(148, 68)}</g>
    <g fill="#ffd23f">${bust(91, 68)}</g>
    <rect x="73" y="60" width="17" height="10" rx="3" fill="#0d0d0f"/><rect x="92" y="60" width="17" height="10" rx="3" fill="#0d0d0f"/><rect x="88" y="62" width="6" height="3" fill="#0d0d0f"/>
    <path d="M70 50h42l-8-18h-26z" fill="#0d0d0f"/>
    <line x1="64" y1="118" x2="40" y2="146" stroke="var(--bg)" stroke-width="16" stroke-linecap="round"/>
    <line x1="64" y1="118" x2="40" y2="146" stroke="var(--fg)" stroke-width="9" stroke-linecap="round"/>
    <circle cx="91" cy="82" r="46" fill="none" stroke="var(--bg)" stroke-width="14"/>
    <circle cx="91" cy="82" r="46" fill="none" stroke="var(--fg)" stroke-width="7"/>`),
  susceptible: A(`
    <g transform="rotate(-9 120 52)"><rect x="88" y="10" width="64" height="84" rx="5" fill="#fff"/>
      <path d="M102 36l16 16m0-16l-16 16" stroke="var(--bg)" stroke-width="8" stroke-linecap="round"/><rect x="102" y="64" width="36" height="6" rx="3" fill="var(--bg)" opacity=".4"/><rect x="102" y="76" width="24" height="6" rx="3" fill="var(--bg)" opacity=".4"/></g>
    <rect x="42" y="88" width="156" height="74" rx="12" fill="var(--fg)"/>
    <rect x="86" y="84" width="68" height="14" rx="7" fill="var(--bg)"/>
    <circle cx="70" cy="125" r="9" fill="var(--bg)" opacity=".35"/><circle cx="170" cy="125" r="9" fill="var(--bg)" opacity=".35"/>
    <path d="M104 126l10 10 24-24" fill="none" stroke="var(--bg)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`),
  buzzer: A(`
    <g fill="none" stroke="var(--fg)" stroke-width="7" stroke-linecap="round"><path d="M44 48q-16 28 0 56"/><path d="M22 36q-30 40 0 80" opacity=".5"/><path d="M196 48q16 28 0 56"/><path d="M218 36q30 40 0 80" opacity=".5"/></g>
    <rect x="52" y="110" width="136" height="34" rx="12" fill="var(--fg)"/>
    <path d="M66 112a54 54 0 0 1 108 0z" fill="#ff3b30"/>
    <path d="M82 100a40 40 0 0 1 22-30" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/>
    <rect x="66" y="126" width="108" height="6" rx="3" fill="var(--bg)" opacity=".25"/>`),
  av: A(`
    <g transform="rotate(-11 88 84)"><rect x="40" y="22" width="96" height="124" rx="14" fill="var(--fg)"/>
      <path transform="translate(88 84) scale(1.35)" d="M0-34C16-14 24 0 10 18 5 27-5 27-10 18-24 0-12-14 0-34z" fill="var(--bg)"/></g>
    <g transform="rotate(9 156 80)"><rect x="108" y="18" width="96" height="124" rx="14" fill="#fff"/>
      <rect x="124" y="42" width="64" height="44" rx="14" fill="#0d0d0f"/><path d="M142 84l-6 18 22-18z" fill="#0d0d0f"/>
      <text x="156" y="76" font-size="38" font-weight="900" text-anchor="middle" fill="#fff" font-family="system-ui,sans-serif">?</text></g>`),
  jamais: A(`
    <g fill="var(--fg)"><rect x="94" y="84" width="70" height="66" rx="24"/>
      <rect x="95" y="26" width="15" height="74" rx="7.5"/><rect x="112" y="14" width="15" height="88" rx="7.5"/><rect x="129" y="20" width="15" height="82" rx="7.5"/><rect x="146" y="34" width="15" height="66" rx="7.5"/>
      <rect x="68" y="98" width="42" height="15" rx="7.5" transform="rotate(32 100 106)"/></g>
    <g stroke="var(--fg)" stroke-width="6" stroke-linecap="round" opacity=".6"><path d="M50 40l-12-8"/><path d="M44 66l-16 0"/><path d="M190 40l12-8"/><path d="M196 66h16"/></g>
    <path d="M110 120l14 14 22-26" fill="none" stroke="var(--bg)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity=".0"/>`),
  devine: A(`
    <rect x="107" y="14" width="26" height="14" rx="4" fill="var(--fg)"/><rect x="115" y="26" width="10" height="12" fill="var(--fg)"/>
    <circle cx="120" cy="92" r="58" fill="var(--fg)"/><circle cx="120" cy="92" r="46" fill="var(--bg)"/>
    <path d="M120 92V46a46 46 0 0 1 40 23z" fill="#ff3b30"/>
    <g stroke="var(--fg)" stroke-width="5" stroke-linecap="round"><path d="M120 92l-22 22"/><path d="M120 54v8M158 92h-8M120 130v-8M82 92h8" /></g>
    <circle cx="120" cy="92" r="7" fill="var(--fg)"/>
    <g transform="translate(170 10)"><rect width="58" height="36" rx="12" fill="#fff"/><path d="M12 34l-6 14 20-14z" fill="#fff"/><g fill="#0d0d0f"><circle cx="17" cy="18" r="4"/><circle cx="29" cy="18" r="4"/><circle cx="41" cy="18" r="4"/></g></g>`),
  tirage: A(`
    <g transform="rotate(-13 84 104)"><rect x="44" y="64" width="80" height="80" rx="18" fill="var(--fg)"/>
      <g fill="var(--bg)"><circle cx="66" cy="86" r="7"/><circle cx="102" cy="86" r="7"/><circle cx="84" cy="104" r="7"/><circle cx="66" cy="122" r="7"/><circle cx="102" cy="122" r="7"/></g></g>
    <g transform="rotate(15 164 76)"><rect x="128" y="36" width="72" height="72" rx="16" fill="#fff"/>
      <g fill="#0d0d0f"><circle cx="150" cy="58" r="6.5"/><circle cx="164" cy="72" r="6.5"/><circle cx="178" cy="86" r="6.5"/></g></g>
    <g stroke="var(--fg)" stroke-width="5" stroke-linecap="round" opacity=".6"><path d="M30 40l10 8"/><path d="M212 130l-10-6"/><path d="M110 28v12"/></g>`),
  equipes: A(`
    <g fill="var(--fg)">${bust(48, 64).replace(/r="17"/, 'r="15"')}${bust(112, 64)}</g>
    <g fill="#ffd23f">${bust(176, 64)}</g>
    <path d="M8 148h224" stroke="var(--fg)" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round" opacity=".6"/>`),
  rejoindre: A(`
    ${['K', '7', 'R', '2'].map((c, i) => `<rect x="${12 + i * 56}" y="44" width="48" height="62" rx="12" fill="var(--fg)"/><text x="${36 + i * 56}" y="89" font-size="34" font-weight="900" text-anchor="middle" fill="var(--bg)" font-family="system-ui,sans-serif">${c}</text>`).join('')}
    <rect x="68" y="118" width="48" height="8" rx="4" fill="var(--fg)" opacity=".5"/>`),
};
ART.susc = ART.susceptible;
