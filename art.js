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
  trait: A(`
    <g transform="rotate(-4 112 84)"><rect x="42" y="14" width="140" height="136" rx="12" fill="#fff"/>
      <g fill="none" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><path d="M72 128V82" stroke="#2c3cff"/><path d="M62 84l50-42 50 42" stroke="#ff3b30"/><path d="M72 128h80" stroke="#1f8a5b"/><path d="M152 128V84" stroke="#8b2bd1"/><path d="M96 126c-4-34 34-10 22-32s-22 6 14 12" stroke="#1a1400"/></g></g>
    <g transform="translate(150 96) rotate(-42)"><path d="M0 0l22-11v22z" fill="#fff"/><path d="M0 0l9-4.500v9z" fill="var(--fg)"/><rect x="22" y="-11" width="58" height="22" fill="var(--fg)"/><rect x="80" y="-11" width="14" height="22" rx="5" fill="#ff3b30"/></g>`),
  doublon: A(`
    <g fill="var(--fg)"><path d="M20 22h76a12 12 0 0 1 12 12v32a12 12 0 0 1-12 12H48l-18 18V78H20A12 12 0 0 1 8 66V34a12 12 0 0 1 12-12z"/><path d="M144 22h76a12 12 0 0 1 12 12v32a12 12 0 0 1-12 12h-10v18l-18-18h-48a12 12 0 0 1-12-12V34a12 12 0 0 1 12-12z"/></g>
    <g fill="var(--bg)"><rect x="28" y="45" width="60" height="10" rx="5"/><rect x="152" y="45" width="60" height="10" rx="5"/></g>
    <g stroke="#ff3b30" stroke-width="10" stroke-linecap="round"><path d="M32 28l52 44M156 28l52 44"/></g>
    <path d="M86 92h68a12 12 0 0 1 12 12v32a12 12 0 0 1-12 12H86a12 12 0 0 1-12-12v-32a12 12 0 0 1 12-12z" fill="#fff"/><path d="M106 120l11 11 20-22" fill="none" stroke="#06241a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`),
  dix: A(`
    <g fill="var(--fg)"><rect x="14" y="122" width="46" height="38" rx="8"/><rect x="68" y="98" width="46" height="62" rx="8"/><rect x="176" y="50" width="50" height="110" rx="8"/></g>
    <rect x="122" y="74" width="46" height="86" rx="8" fill="#ffd23f"/>
    <g font-family="system-ui,sans-serif" font-weight="900" font-size="26" text-anchor="middle"><g fill="var(--bg)"><text x="37" y="150">1</text><text x="91" y="138">4</text><text x="201" y="98">10</text></g><text x="145" y="118" fill="#160a04">?</text></g>
    <g fill="none" stroke="var(--fg)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M22 92L148 32"/><path d="M126 30l24 1-12 21"/></g>`),
  curseur: A(`
    <path d="M20 138a100 100 0 0 1 200 0z" fill="var(--fg)"/>
    <path d="M120 138L141 40.200A100 100 0 0 1 204 84z" fill="#ffd23f"/><path d="M120 138L160 46.300A100 100 0 0 1 190 66.600z" fill="#ff3b30"/>
    <path d="M120 138L88 52" stroke="#fff" stroke-width="9" stroke-linecap="round"/><circle cx="120" cy="138" r="17" fill="#fff"/>`),
};
