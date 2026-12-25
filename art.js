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
};
