/* Grafiken: alle Bilder sind als SVG/Canvas im Code gezeichnet. */
const ART = (() => {
  const INK = '#2b1c0e', PAP = '#dcc79c';

  const ornament = () => `<svg class="ornament" viewBox="0 0 180 14"><g fill="none" stroke="#c9a54a" stroke-width="1"><path d="M2 7 H70 M110 7 H178"/><path d="M70 7 q10 -8 20 0 q10 8 20 0"/><circle cx="90" cy="7" r="2.5" fill="#c9a54a"/></g></svg>`;

  /* ---------- Rätsel 1: Kupferstich nach Debucourt ---------- */
  function engraving() {
    return `<svg viewBox="0 0 400 285" id="engr">
<defs>
 <pattern id="h1" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="4" stroke="${INK}" stroke-width=".7"/></pattern>
 <pattern id="h2" width="3.4" height="3.4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><line x1="0" y1="0" x2="0" y2="3.4" stroke="${INK}" stroke-width="1"/></pattern>
 <pattern id="h3" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0 0 L3 3 M3 0 L0 3" stroke="${INK}" stroke-width=".6"/></pattern>
 <radialGradient id="brass" cx="35%" cy="30%"><stop offset="0" stop-color="#fff1b8"/><stop offset=".5" stop-color="#d4ac4c"/><stop offset="1" stop-color="#7a5716"/></radialGradient>
 <radialGradient id="paperG" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#e8d7ad"/><stop offset="1" stop-color="#b99d66"/></radialGradient>
</defs>
<rect width="400" height="285" fill="url(#paperG)"/>
<rect width="400" height="200" fill="url(#h1)" opacity=".28"/>
<path d="M175 105 L175 55 Q205 22 235 55 L235 105 Z" fill="#efe2bf" stroke="${INK}" stroke-width="1.5"/>
<path d="M205 32 V105 M175 72 H235" stroke="${INK}" stroke-width="1.2"/>
<rect x="250" y="40" width="40" height="55" fill="url(#h2)" opacity=".5" stroke="${INK}"/>
<path d="M0 200 H400 V285 H0 Z" fill="url(#h3)" opacity=".35"/>
<path d="M0 200 H400 M40 285 L120 200 M150 285 L180 200 M260 285 L235 200 M370 285 L300 200" stroke="${INK}" stroke-width=".7" opacity=".6"/>
<!-- Richter -->
<rect x="28" y="56" width="70" height="118" rx="30" fill="url(#h2)" stroke="${INK}" stroke-width="1.3" opacity=".9"/>
<rect x="18" y="172" width="108" height="26" fill="url(#h1)" stroke="${INK}" stroke-width="1.3"/>
<path d="M50 114 Q70 104 92 114 L104 174 L40 174 Z" fill="${INK}" opacity=".88"/>
<path d="M60 116 L70 140 L80 116" fill="none" stroke="${PAP}" stroke-width="1"/>
<g fill="#efe2bf" stroke="${INK}" stroke-width="1"><circle cx="59" cy="94" r="7"/><circle cx="81" cy="94" r="7"/><circle cx="57" cy="106" r="6.5"/><circle cx="83" cy="106" r="6.5"/><circle cx="70" cy="85" r="8.5"/></g>
<circle cx="70" cy="98" r="10" fill="#e9d6ae" stroke="${INK}" stroke-width="1.2"/>
<path d="M65 96 h3 M73 96 h3 M66 104 q4 -3 8 0 M64 93 l4 1 M76 93 l-4 1" stroke="${INK}" stroke-width="1.1" fill="none"/>
<path d="M90 122 L124 110" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cx="127" cy="109" r="3.2" fill="${INK}"/>
<!-- Frau Marthe -->
<path d="M136 130 Q150 120 164 130 L174 198 L126 198 Z" fill="url(#h1)" stroke="${INK}" stroke-width="1.3"/>
<path d="M136 132 Q150 150 166 132" fill="#efe2bf" stroke="${INK}"/>
<circle cx="149" cy="119" r="9" fill="#e9d6ae" stroke="${INK}" stroke-width="1.2"/>
<path d="M138 120 Q140 104 149 104 Q160 104 161 120 Q155 112 149 112 Q143 112 138 120 Z" fill="#efe2bf" stroke="${INK}"/>
<path d="M145 118 h3 M151 118 h3 M146 124 q3 2 6 0" stroke="${INK}" fill="none"/>
<path d="M162 136 L172 146 M138 138 L160 152" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
<path d="M164 142 Q161 134 166 132 L176 132 Q181 134 179 142 Q190 152 183 170 L162 170 Q155 152 164 142 Z" fill="#efe2bf" stroke="${INK}" stroke-width="1.3"/>
<path d="M179 136 q8 2 6 12" fill="none" stroke="${INK}" stroke-width="1.3"/>
<path d="M168 148 l5 6 l-3 5 l6 7" fill="none" stroke="${INK}" stroke-width="1.2"/>
<!-- Eve -->
<path d="M203 128 Q215 121 227 128 L236 198 L196 198 Z" fill="url(#h2)" stroke="${INK}" stroke-width="1.3"/>
<rect x="206" y="140" width="19" height="48" fill="#efe2bf" stroke="${INK}"/>
<circle cx="215" cy="118" r="8" fill="#e9d6ae" stroke="${INK}" stroke-width="1.2"/>
<path d="M207 116 Q215 104 223 116" fill="#efe2bf" stroke="${INK}"/>
<path d="M211 121 h3 M217 121 h3 M212 125 q3 -1 6 0" stroke="${INK}" fill="none"/>
<circle cx="210" cy="152" r="2.6" fill="#e9d6ae" stroke="${INK}"/><circle cx="220" cy="154" r="2.6" fill="#e9d6ae" stroke="${INK}"/>
<!-- Ruprecht -->
<path d="M271 120 Q285 111 299 120 L301 166 L269 166 Z" fill="${INK}" opacity=".82"/>
<rect x="272" y="166" width="12" height="32" fill="url(#h1)" stroke="${INK}"/><rect x="286" y="166" width="12" height="32" fill="url(#h1)" stroke="${INK}"/>
<circle cx="285" cy="106" r="9" fill="#e9d6ae" stroke="${INK}" stroke-width="1.2"/>
<ellipse cx="285" cy="98" rx="14" ry="3" fill="${INK}"/><rect x="278" y="88" width="14" height="10" rx="2" fill="${INK}"/>
<path d="M281 106 h3 M287 106 h3 M282 111 q3 2 6 0" stroke="${INK}" fill="none"/>
<path d="M297 124 L313 104 M273 124 L259 108" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
<circle cx="314" cy="102" r="3" fill="#e9d6ae" stroke="${INK}"/><circle cx="258" cy="106" r="3" fill="#e9d6ae" stroke="${INK}"/>
<!-- Schreiber Licht -->
<path d="M342 120 Q355 112 368 120 L371 152 L339 152 Z" fill="${INK}" opacity=".78"/>
<circle cx="355" cy="108" r="8" fill="#e9d6ae" stroke="${INK}" stroke-width="1.2"/>
<path d="M347 104 Q355 96 363 104" fill="none" stroke="${INK}" stroke-width="2"/>
<path d="M348 107 h3 M353 107 h3 M350 112 h5" stroke="${INK}" fill="none"/>
<rect x="322" y="150" width="74" height="10" fill="url(#h2)" stroke="${INK}"/><path d="M328 160 V198 M390 160 V198" stroke="${INK}" stroke-width="3"/>
<rect x="335" y="144" width="22" height="6" fill="#efe2bf" stroke="${INK}"/>
<path d="M368 146 L386 118" stroke="${INK}" stroke-width="1.3"/><path d="M386 118 q-8 6 -6 14 q6 -4 6 -14" fill="#efe2bf" stroke="${INK}"/>
<text x="200" y="232" text-anchor="middle" font-family="IM Fell English SC, serif" font-size="13" fill="${INK}" letter-spacing="2">LE JUGE, OU LA CRUCHE CASSÉE</text>
<text x="200" y="250" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="10" fill="${INK}" font-style="italic">Kupferstich von Le Veau nach Debucourt (Nachzeichnung)</text>
<g id="markers"></g>
</svg>`;
  }

  /* ---------- Rätsel 2: Paradies-Fenster ---------- */
  function paradise() {
    return `<svg viewBox="0 0 300 380" preserveAspectRatio="none" style="width:100%;height:100%">
<defs><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#244a9e"/><stop offset="1" stop-color="#0e2050"/></linearGradient></defs>
<rect width="300" height="380" fill="url(#pg)"/>
<g stroke="#111" stroke-width="5">
 <path d="M140 380 L140 230 Q138 200 120 180 M160 380 L160 230 Q165 200 180 182" fill="#6b3d17"/>
 <circle cx="150" cy="140" r="95" fill="#2f7a3a"/><circle cx="95" cy="170" r="45" fill="#3c8f45"/><circle cx="205" cy="168" r="45" fill="#28672f"/><circle cx="150" cy="80" r="50" fill="#45a04e"/>
 <circle cx="120" cy="120" r="13" fill="#c8221c"/><circle cx="190" cy="140" r="13" fill="#c8221c"/><circle cx="160" cy="70" r="12" fill="#d8301f"/><circle cx="100" cy="185" r="12" fill="#c8221c"/>
 <path d="M150 360 C 100 330, 200 300, 150 270 C 110 245, 190 220, 165 190" fill="none" stroke="#c9a133" stroke-width="12"/>
 <path d="M165 190 l18 -6 l-6 14 z" fill="#c9a133"/>
 <path d="M0 330 H300 M0 250 H300 M100 0 V380 M200 0 V380" fill="none" stroke-width="4"/>
</g>
<circle cx="180" cy="186" r="2" fill="#fff"/>
</svg>`;
  }

  /* ---------- Rätsel 3: Porträts ---------- */
  function portrait(kind) {
    const skin = { walter: '#cfae89', adam: '#c99a7a', eve: '#dcbca0', licht: '#d2b08e', ruprecht: '#c49a73', brigitte: '#b99a82' }[kind];
    const coat = { walter: '#1e2740', adam: '#2a1a14', eve: '#3d4a2a', licht: '#2b2b33', ruprecht: '#4a3420', brigitte: '#1a1a1a' }[kind];
    let hair = '', extra = '', emblem = '';
    switch (kind) {
      case 'walter':
        hair = `<path d="M30 46 Q32 22 50 21 Q68 22 70 46 Q66 34 50 33 Q34 34 30 46Z" fill="#e8e2d4"/><circle cx="30" cy="54" r="6" fill="#e8e2d4"/><circle cx="70" cy="54" r="6" fill="#e8e2d4"/>`;
        extra = `<path d="M44 82 L50 92 L56 82" fill="#f3efe6"/>`;
        emblem = `<g transform="translate(76,100) scale(.75)" stroke="#d9b45a" stroke-width="1.6" fill="none"><path d="M0 -12 V8 M-10 -9 H10"/><path d="M-10 -9 L-14 0 H-6 Z M10 -9 L6 0 H14 Z" fill="#d9b45a55"/><path d="M-5 8 H5"/></g>`;
        break;
      case 'adam':
        hair = `<path d="M31 44 Q30 30 38 28 M69 44 Q70 30 62 28" stroke="#5a4636" stroke-width="3" fill="none"/>`;
        extra = `<path d="M34 34 Q50 26 66 36" stroke="#efe9dc" stroke-width="6" fill="none"/><path d="M58 38 l4 10 M40 40 l-2 8" stroke="#8a1010" stroke-width="2"/><path d="M38 66 Q50 74 62 66" stroke="#5a3a2a" stroke-width="1.5" fill="none"/>`;
        emblem = `<g transform="translate(76,100)"><circle r="8" fill="#b52a1e" stroke="#d9b45a" stroke-width="1"/><path d="M0 -8 q1 -5 5 -6" stroke="#d9b45a" stroke-width="1.5" fill="none"/><path d="M1 -10 q5 -3 7 1 q-4 2 -7 -1" fill="#4a7a2a"/></g>`;
        break;
      case 'eve':
        hair = `<path d="M28 52 Q28 22 50 20 Q72 22 72 52 Q70 36 50 34 Q30 36 28 52Z" fill="#f1ece0"/><path d="M29 52 q-4 18 2 30 M71 52 q4 18 -2 30" stroke="#8b6a3e" stroke-width="5" fill="none"/>`;
        extra = `<path d="M42 82 Q50 88 58 82" fill="none" stroke="#f1ece0" stroke-width="3"/>`;
        emblem = `<g transform="translate(76,100)" fill="none" stroke="#d9b45a" stroke-width="1.6"><path d="M-8 10 V-10"/><path d="M-8 6 C 6 4, -6 -2, 6 -4 C 10 -5, 8 -10, 4 -9"/><circle cx="3" cy="-11" r="1" fill="#d9b45a"/></g>`;
        break;
      case 'licht':
        hair = `<path d="M31 46 Q32 24 50 23 Q68 24 69 46 Q64 32 50 31 Q36 32 31 46Z" fill="#6b5034"/><path d="M68 44 q6 4 4 10" stroke="#3a0d0d" stroke-width="3"/>`;
        emblem = `<g transform="translate(76,100)"><path d="M-8 4 Q0 -2 8 4 L4 8 H-4 Z" fill="#d9b45a"/><path d="M0 -2 q-4 -6 0 -12 q4 6 0 12" fill="#ffd36a"><animate attributeName="opacity" values="1;.5;1;.7;1" dur="1.4s" repeatCount="indefinite"/></path></g>`;
        break;
      case 'ruprecht':
        hair = `<path d="M30 42 Q32 24 50 23 Q68 24 70 42 Z" fill="#3a2c1c"/><path d="M28 42 H72" stroke="#3a2c1c" stroke-width="4"/>`;
        extra = `<path d="M40 70 H60" stroke="#5a3a2a" stroke-width="1.5"/>`;
        emblem = `<g transform="translate(76,100)"><ellipse cx="0" cy="2" rx="8" ry="6" fill="#c44a3a"/><circle cx="-6" cy="-4" r="4.5" fill="#222"/><path d="M-10 -4 l-4 1 l4 1" fill="#555"/><path d="M4 0 l9 -3 l-2 6 z" fill="#333"/></g>`;
        break;
      case 'brigitte':
        hair = `<path d="M24 60 Q24 18 50 17 Q76 18 76 60 L72 92 H28 Z" fill="#2c2620"/>`;
        extra = `<path d="M38 58 q4 2 6 0 M56 58 q4 2 6 0" stroke="#5a4636" fill="none"/>`;
        emblem = `<g transform="translate(76,100)"><rect x="-9" y="-10" width="18" height="20" fill="#efe6cf" stroke="#d9b45a"/><rect x="-9" y="-10" width="18" height="5" fill="#8a1a14"/><text x="0" y="6" text-anchor="middle" font-size="8" font-family="serif" fill="#2a1a0a" font-weight="700">1.II</text><path d="M-7 -12 l-3 -5 l5 3 M7 -12 l3 -5 l-5 3" fill="#8a1a14" stroke="#8a1a14"/></g>`;
        break;
    }
    return `<svg viewBox="0 0 100 125" data-kind="${kind}">
<defs><radialGradient id="pb-${kind}" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#4a3a26"/><stop offset="1" stop-color="#0d0905"/></radialGradient>
<radialGradient id="sk-${kind}" cx="40%" cy="35%"><stop offset="0" stop-color="${skin}"/><stop offset="1" stop-color="#5a3c26"/></radialGradient></defs>
<rect width="100" height="125" fill="url(#pb-${kind})"/>
<path d="M14 125 Q18 88 50 84 Q82 88 86 125 Z" fill="${coat}"/>
${kind === 'brigitte' ? hair : ''}
<ellipse cx="50" cy="56" rx="19" ry="24" fill="url(#sk-${kind})"/>
${kind !== 'brigitte' ? hair : ''}
${extra}
<g class="eyes">
 <ellipse cx="42" cy="54" rx="4.5" ry="2.8" fill="#e6dccb"/><ellipse cx="58" cy="54" rx="4.5" ry="2.8" fill="#e6dccb"/>
 <circle class="pupil" data-cx="42" cx="42" cy="54" r="1.8" fill="#120c06"/><circle class="pupil" data-cx="58" cx="58" cy="54" r="1.8" fill="#120c06"/>
</g>
<path d="M50 58 l-2 8 h4" stroke="#6b4a32" fill="none" stroke-width="1"/>
<rect width="100" height="125" fill="none" stroke="#000" stroke-width="3" opacity=".5"/>
<rect x="64" y="88" width="24" height="24" rx="3" fill="#0d0905" stroke="#7a5a1e" opacity=".9"/>
${emblem}
</svg>`;
  }

  /* ---------- Schreckgesicht ---------- */
  function ghostFace() {
    return `<svg viewBox="0 0 200 200">
<defs>
 <filter id="dist"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="3"><animate attributeName="baseFrequency" values="0.03;0.05;0.03" dur="0.4s" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" scale="9"/></filter>
 <radialGradient id="gf" cx="50%" cy="40%"><stop offset="0" stop-color="#e7efe3"/><stop offset=".7" stop-color="#9fb0a0"/><stop offset="1" stop-color="#2a3330"/></radialGradient>
 <radialGradient id="eyeR"><stop offset="0" stop-color="#ff2a1a"/><stop offset=".3" stop-color="#7a0000"/><stop offset="1" stop-color="#000"/></radialGradient>
</defs>
<rect width="200" height="200" fill="#000"/>
<g filter="url(#dist)">
 <ellipse cx="100" cy="98" rx="62" ry="80" fill="url(#gf)"/>
 <path d="M48 70 Q100 20 152 70" stroke="#efe9dc" stroke-width="12" fill="none" opacity=".8"/>
 <path d="M120 40 l6 40 l-4 30 M78 50 l-6 30" stroke="#7a0505" stroke-width="5" fill="none"/>
 <path d="M126 80 q2 20 -3 40" stroke="#5a0000" stroke-width="3" fill="none"/>
 <ellipse cx="76" cy="95" rx="16" ry="20" fill="url(#eyeR)"/><ellipse cx="124" cy="95" rx="16" ry="20" fill="url(#eyeR)"/>
 <path d="M70 140 Q100 132 130 140 Q126 178 100 182 Q74 178 70 140 Z" fill="#0a0505"/>
 <path d="M80 142 v8 M92 140 v9 M108 140 v9 M120 142 v8" stroke="#bfc6b4" stroke-width="3"/>
</g>
</svg>`;
  }

  /* ---------- Rätsel 4: Delfter Krug in 8 Scherben ---------- */
  const JB = [0, 100, 175, 265, 400];
  const JX = [-60, 40, 75, 105, 135, 165, 195, 225, 260, 360];
  const SPLIT = [[4, 5], [5, 4], [4, 6], [5, 4]];
  function jit(b, k) { if (b === 0 || b === 4 || k === 0 || k === JX.length - 1) return 0; const v = Math.sin(b * 12.9898 + k * 78.233) * 43758.5453; return ((v - Math.floor(v)) - 0.5) * 18; }
  function zig(b) { return JX.map((x, k) => [x, JB[b] + jit(b, k)]); }
  function jugPolys() {
    const polys = [];
    for (let i = 0; i < 4; i++) {
      const top = zig(i), bot = zig(i + 1), [ti, bi] = SPLIT[i];
      const mid = [(JX[ti] + JX[bi]) / 2 + (i % 2 ? 9 : -8), (JB[i] + JB[i + 1]) / 2];
      const left = [...top.slice(0, ti + 1), mid, ...bot.slice(0, bi + 1).reverse()];
      const right = [...top.slice(ti), ...bot.slice(bi).reverse(), mid];
      polys.push(left, right);
    }
    return polys;
  }
  const P = pts => pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
  const JUG = 'M100 36 Q150 28 200 36 L196 48 Q188 70 190 100 Q255 125 262 200 Q270 280 225 330 L220 350 L80 350 L75 330 Q30 280 38 200 Q45 125 110 100 Q112 70 104 48 Z';
  const HANDLE = 'M192 66 C 268 50, 300 160, 252 218 L 240 208 C 280 160, 258 82, 194 84 Z';
  function jug() {
    const polys = jugPolys();
    const D = '#24468c';
    const art = `<g id="jugArt">
  <path d="${HANDLE}" fill="url(#glaze)" stroke="#8b8576" stroke-width="1"/>
  <path d="${JUG}" fill="url(#glaze)"/>
  <g stroke="${D}" fill="none" stroke-width="2" stroke-linecap="round">
    <path d="M106 50 Q150 44 194 50"/><path d="M110 96 Q150 90 190 96"/>
    <path d="M140 66 c-6 -8 -16 0 -8 10 l8 8 l8 -8 c8 -10 -2 -18 -8 -10z" fill="${D}33"/>
    <path d="M156 64 c-6 -8 -16 0 -8 10 l8 8 l8 -8 c8 -10 -2 -18 -8 -10z" fill="${D}22"/>
    <circle cx="122" cy="74" r="3"/><circle cx="178" cy="74" r="3"/>
    <path d="M60 172 Q150 158 240 172"/>
    <path d="M136 118 l4 -8 l6 6 l4 -10 l4 10 l6 -6 l4 8 z" fill="${D}55"/>
    <g fill="${D}"><circle cx="112" cy="132" r="4"/><path d="M106 138 h12 l3 22 h-18z"/><circle cx="188" cy="132" r="4"/><path d="M182 138 h12 l3 22 h-18z"/></g>
    <path d="M121 150 H179" stroke-dasharray="3 3"/>
    <text x="150" y="164" text-anchor="middle" font-size="11" font-family="serif" fill="${D}" stroke="none" font-weight="700">1555</text>
    <path d="M90 140 q-8 6 -16 4 M210 140 q8 6 16 4"/>
    <path d="M150 262 V200"/><path d="M150 214 q-20 -6 -34 -22 M150 208 q22 -6 34 -22 M150 226 q-26 0 -40 -10 M150 222 q26 0 40 -12"/>
    <circle cx="150" cy="192" r="16" fill="${D}22"/><circle cx="122" cy="196" r="12" fill="${D}22"/><circle cx="178" cy="196" r="12" fill="${D}22"/>
    <circle cx="172" cy="212" r="4" fill="${D}"/>
    <path d="M158 260 C 120 248, 182 238, 146 228 C 128 222, 170 214, 160 206" stroke-width="2.6"/>
    <path d="M62 268 Q150 280 238 268"/>
    <path d="M118 322 L178 290" stroke-width="2.4"/><path d="M178 290 q-14 2 -18 14 q12 -2 18 -14" fill="${D}44"/>
    <path d="M90 300 q10 -14 20 0 t20 0 M170 314 q10 -14 20 0 t20 0"/>
    <path d="M86 340 H214"/>
  </g>
  <path d="${JUG}" fill="none" stroke="#6e6a60" stroke-width="1.2"/>
  <path d="M84 150 Q70 220 92 300" stroke="#ffffff" stroke-width="8" opacity=".35" fill="none" stroke-linecap="round"/>
</g>`;
    const regions = ['Frau Marthe', 'Geschichte', 'Bibel', 'Sprache & Dichtung'];
    const ly = [72, 140, 222, 308];
    let clips = '', slots = '', pieces = '', gold = '';
    polys.forEach((pl, k) => {
      clips += `<clipPath id="sh${k}"><polygon points="${P(pl)}"/></clipPath>`;
      slots += `<g class="slot" data-slot="${k}" data-band="${k >> 1}"><polygon class="hole" points="${P(pl)}"/></g>`;
      pieces += `<g class="piece" id="piece${k}" clip-path="url(#sh${k})" style="display:none"><use href="#jugArt"/><polygon points="${P(pl)}" fill="none" stroke="#3a3326" stroke-width="1.5"/></g>`;
      gold += `<polygon class="kintsugi" points="${P(pl)}"/>`;
    });
    return `<svg viewBox="0 0 300 380" id="jugSvg">
<defs>
 <linearGradient id="glaze" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c9c4b4"/><stop offset=".35" stop-color="#f6f3ea"/><stop offset=".7" stop-color="#ebe6d8"/><stop offset="1" stop-color="#a8a292"/></linearGradient>
 <clipPath id="jugClip"><path d="${JUG}"/><path d="${HANDLE}"/></clipPath>
 ${clips}
 ${art}
</defs>
<ellipse cx="150" cy="356" rx="110" ry="10" fill="#000" opacity=".5"/>
<g clip-path="url(#jugClip)">
 ${slots}
 ${regions.map((r, i) => `<text class="region-label" x="150" y="${ly[i]}" text-anchor="middle" pointer-events="none">${r.toUpperCase()}</text>`).join('')}
 ${pieces}
 <g id="goldLines" style="display:none">${gold}</g>
</g>
<path d="${JUG}" fill="none" stroke="#c9a54a" stroke-width="1" stroke-dasharray="3 5" opacity=".5" pointer-events="none"/>
<path d="${HANDLE}" fill="none" stroke="#c9a54a" stroke-width="1" stroke-dasharray="3 5" opacity=".5" pointer-events="none"/>
</svg>`;
  }

  /* ---------- Rätsel 5: Garten unter Eves Fenster (Canvas) ---------- */
  function drawGarden(c, W, H) {
    const g = c.createLinearGradient(0, 0, 0, H * 0.8);
    g.addColorStop(0, '#0b1430'); g.addColorStop(1, '#1a2340');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    // Sterne
    c.fillStyle = '#cfd8f0'; for (let i = 0; i < 40; i++) { const x = (i * 97) % W, y = (i * 53) % 120; c.globalAlpha = 0.3 + (i % 5) / 8; c.fillRect(x, y, 1.3, 1.3); } c.globalAlpha = 1;
    // Baum links (kahl)
    c.strokeStyle = '#05060b'; c.lineCap = 'round';
    const branch = (x, y, a, l, w) => { if (l < 6) return; const x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l; c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke(); branch(x2, y2, a - 0.45, l * 0.72, w * 0.65); branch(x2, y2, a + 0.38, l * 0.68, w * 0.65); };
    branch(40, 420, -1.45, 80, 10);
    // Haus (Fachwerk)
    c.fillStyle = '#2c2422'; c.fillRect(120, 95, 240, 300);
    c.strokeStyle = '#1a1412'; c.lineWidth = 1;
    for (let y = 100; y < 395; y += 12) { c.beginPath(); c.moveTo(120, y); c.lineTo(360, y); c.stroke(); for (let x = 120 + ((y / 12) % 2) * 14; x < 360; x += 28) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 12); c.stroke(); } }
    c.fillStyle = '#110c0a'; [[120, 95, 8, 300], [352, 95, 8, 300], [120, 240, 240, 8]].forEach(r => c.fillRect(...r));
    // Dach mit Schnee
    c.fillStyle = '#0d0a0a'; c.beginPath(); c.moveTo(105, 100); c.lineTo(240, 18); c.lineTo(375, 100); c.closePath(); c.fill();
    c.strokeStyle = '#dfe6f5'; c.lineWidth = 6; c.beginPath(); c.moveTo(105, 98); c.lineTo(240, 16); c.lineTo(375, 98); c.stroke();
    // Fenster Eve
    c.fillStyle = '#0e0d14'; c.fillRect(205, 140, 70, 76);
    c.fillStyle = 'rgba(255,190,110,.08)'; c.fillRect(209, 144, 62, 68);
    c.strokeStyle = '#4a3828'; c.lineWidth = 5; c.strokeRect(205, 140, 70, 76);
    c.beginPath(); c.moveTo(240, 140); c.lineTo(240, 216); c.moveTo(205, 178); c.lineTo(240, 178); c.stroke();
    c.fillStyle = '#3a2c20'; c.beginPath(); c.moveTo(275, 140); c.lineTo(300, 132); c.lineTo(300, 224); c.lineTo(275, 216); c.fill(); // offener Flügel
    c.fillStyle = '#dfe6f5'; c.fillRect(200, 214, 80, 5);
    // Tür
    c.fillStyle = '#1a120c'; c.fillRect(300, 300, 44, 95); c.fillStyle = '#c9a54a'; c.beginPath(); c.arc(336, 350, 2, 0, 7); c.fill();
    // Spalier + Weinstock
    c.strokeStyle = '#3c2c1c'; c.lineWidth = 2;
    for (let x = 150; x <= 196; x += 12) { c.beginPath(); c.moveTo(x, 135); c.lineTo(x, 395); c.stroke(); }
    for (let y = 140; y <= 390; y += 22) { c.beginPath(); c.moveTo(146, y); c.lineTo(200, y); c.stroke(); }
    c.strokeStyle = '#4b3420'; c.lineWidth = 5; c.beginPath(); c.moveTo(172, 398);
    c.bezierCurveTo(150, 340, 196, 300, 170, 260); c.bezierCurveTo(150, 230, 196, 190, 184, 150); c.stroke();
    c.lineWidth = 2; [[170, 260, 196, 248], [176, 300, 150, 286], [184, 190, 200, 172], [166, 230, 148, 214]].forEach(([a, b, d, e]) => { c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo((a + d) / 2, b - 14, d, e); c.stroke(); });
    c.fillStyle = '#4a3a1e'; [[196, 248], [150, 286], [200, 172], [148, 214], [160, 330]].forEach(([x, y]) => { c.beginPath(); c.ellipse(x, y, 6, 4, 0.6, 0, 7); c.fill(); });
    // Perücke im Weinstock
    c.fillStyle = '#d9d4c6'; c.strokeStyle = '#8f8a7c'; c.lineWidth = 1;
    [[170, 204, 9], [182, 206, 9], [176, 196, 10], [166, 214, 7], [186, 216, 7], [176, 214, 8], [164, 224, 5], [188, 226, 5]].forEach(([x, y, r]) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke(); });
    // Boden mit Schnee
    const sg = c.createLinearGradient(0, 380, 0, H); sg.addColorStop(0, '#c8d2e8'); sg.addColorStop(1, '#8b98b8');
    c.fillStyle = sg; c.beginPath(); c.moveTo(0, 395); c.quadraticCurveTo(W / 2, 380, W, 398); c.lineTo(W, H); c.lineTo(0, H); c.fill();
    // Zaun
    c.fillStyle = '#0c0b10'; for (let x = 4; x < 110; x += 16) { c.fillRect(x, 362, 6, 44); c.beginPath(); c.moveTo(x, 362); c.lineTo(x + 3, 354); c.lineTo(x + 6, 362); c.fill(); } c.fillRect(0, 372, 112, 4); c.fillRect(0, 392, 112, 4);
    // Spur: Menschenfuß und Pferdefuß
    c.fillStyle = '#5b6680';
    const steps = [[22, 468], [48, 452], [70, 444], [96, 430], [118, 424], [140, 412]];
    steps.forEach(([x, y], i) => {
      c.save(); c.translate(x, y); c.rotate(-0.5);
      if (i % 2 === 0) { c.beginPath(); c.ellipse(0, 0, 4, 8, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(0, -10, 3, 3.5, 0, 0, 7); c.fill(); }
      else { c.beginPath(); c.ellipse(-3, 0, 3, 7, 0.1, 0, 7); c.fill(); c.beginPath(); c.ellipse(3, 0, 3, 7, -0.1, 0, 7); c.fill(); }
      c.restore();
    });
    // Sand unter dem Fenster
    c.fillStyle = '#8a6a3c'; for (let i = 0; i < 90; i++) { const a = i * 2.39996, r = Math.sqrt(i) * 2.2; c.fillRect(246 + Math.cos(a) * r * 1.6, 402 + Math.sin(a) * r * 0.6, 1.8, 1.8); }
    // Türklinke im Schnee
    c.save(); c.translate(296, 440); c.rotate(-0.4); c.fillStyle = '#2b2b30'; c.fillRect(-4, -10, 8, 20); c.fillRect(0, -4, 26, 6); c.beginPath(); c.arc(26, -1, 4, 0, 7); c.fill(); c.restore();
    c.fillStyle = 'rgba(140,10,10,.6)'; [[312, 446], [318, 450], [306, 452]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 1.8, 0, 7); c.fill(); });
  }
  function drawMoon(c) {
    const g = c.createRadialGradient(305, 58, 4, 305, 58, 70); g.addColorStop(0, 'rgba(230,236,250,.9)'); g.addColorStop(0.3, 'rgba(190,205,240,.25)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.beginPath(); c.arc(305, 58, 70, 0, 7); c.fill(); c.fillStyle = '#eef2fb'; c.beginPath(); c.arc(305, 58, 17, 0, 7); c.fill();
  }
  function drawWindowGhost(c, a) {
    c.save(); c.globalAlpha = a;
    const g = c.createRadialGradient(240, 176, 2, 240, 178, 34); g.addColorStop(0, '#eef4ea'); g.addColorStop(0.7, '#9fb0a0'); g.addColorStop(1, 'rgba(20,30,30,0)');
    c.fillStyle = g; c.beginPath(); c.ellipse(240, 180, 26, 33, 0, 0, 7); c.fill();
    c.fillStyle = '#000'; c.beginPath(); c.ellipse(230, 176, 6, 8, 0, 0, 7); c.ellipse(250, 176, 6, 8, 0, 0, 7); c.fill();
    c.fillStyle = '#ff2a1a'; c.beginPath(); c.arc(230, 177, 1.6, 0, 7); c.arc(250, 177, 1.6, 0, 7); c.fill();
    c.fillStyle = '#0a0505'; c.beginPath(); c.ellipse(240, 199, 9, 7, 0, 0, 7); c.fill();
    c.strokeStyle = '#7a0505'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(248, 154); c.lineTo(252, 172); c.stroke();
    c.restore();
  }

  /* ---------- Rätsel 7: Scherenschnitte ---------- */
  const S = '#120c08';
  const man = (x, y = 0, wig = false, arm = '') => `<g transform="translate(${x},${y})" fill="${S}"><circle cx="0" cy="22" r="6"/>${wig ? '<circle cx="-5" cy="20" r="4.5"/><circle cx="5" cy="20" r="4.5"/><circle cx="0" cy="15" r="5"/>' : ''}<path d="M-8 30 Q0 27 8 30 L10 58 H-10 Z"/><rect x="-6" y="58" width="4" height="16"/><rect x="2" y="58" width="4" height="16"/>${arm}</g>`;
  const woman = (x, y = 0, arm = '') => `<g transform="translate(${x},${y})" fill="${S}"><circle cx="0" cy="24" r="5.5"/><path d="M-6 20 Q0 12 6 20 Z"/><path d="M-6 31 Q0 28 6 31 L14 74 H-14 Z"/>${arm}</g>`;
  const SIL = [
    `<rect x="70" y="52" width="22" height="16" rx="3" fill="${S}"/><path d="M70 56 L92 64 M92 56 L70 64" stroke="#f2e5c6" stroke-width="1.2"/>` + man(45, 0, false, '<rect x="-7" y="7" width="14" height="10" fill="#120c08"/><rect x="10" y="6" width="2.5" height="52" transform="rotate(6 11 32)"/>'),
    man(38, 0, true, '<path d="M8 34 L24 30" stroke="#120c08" stroke-width="4"/>') + `<rect x="60" y="22" width="16" height="20" fill="${S}"/><circle cx="72" cy="38" r="3" fill="#8a1a14"/>` + woman(96, 0, '<path d="M-5 32 L-14 26" stroke="#120c08" stroke-width="3"/>'),
    `<path d="M10 62 H70 L62 72 H18 Z" fill="${S}"/><path d="M38 62 V20 M24 62 V30" stroke="${S}" stroke-width="2.5"/><path d="M40 22 Q56 34 40 52 Z M26 32 Q38 42 26 56 Z" fill="${S}"/><path d="M0 74 q10 -4 20 0 t20 0 t20 0 t20 0" stroke="${S}" fill="none" stroke-width="2"/>` + `<g transform="translate(78,18) rotate(8)"><rect width="30" height="38" fill="${S}"/><path d="M4 8 H26 M4 14 H26 M4 20 H22 M4 26 H24" stroke="#f2e5c6" stroke-width="1.3"/><circle cx="22" cy="32" r="4" fill="#8a1a14"/></g>`,
    man(36, 0, true, '<path d="M8 36 L22 40" stroke="#120c08" stroke-width="4"/>') + `<rect x="54" y="34" width="14" height="10" fill="${S}"/>` + woman(86, 0, '<path d="M-6 36 L-18 40" stroke="#120c08" stroke-width="3"/>') + `<text x="60" y="11" font-size="8" text-anchor="middle" font-family="serif" fill="${S}" font-weight="700">List · List</text>`,
    `<circle cx="100" cy="16" r="9" fill="${S}"/><circle cx="104" cy="13" r="8" fill="#f2e5c6"/><rect x="56" y="10" width="26" height="30" fill="${S}"/><rect x="60" y="14" width="8" height="10" fill="#f2e5c6"/><rect x="70" y="14" width="8" height="10" fill="#f2e5c6"/>` + `<g fill="${S}">${[4, 14, 24, 34, 44].map(x => `<rect x="${x}" y="54" width="4" height="22"/>`).join('')}<rect x="0" y="60" width="50" height="3"/></g>` + man(70, 4, true),
    `<path d="M48 40 Q46 34 51 33 L63 33 Q68 34 66 40 Q80 50 72 72 L42 72 Q34 50 48 40 Z" fill="${S}"/><path d="M66 40 q10 2 8 16" stroke="${S}" fill="none" stroke-width="3"/>` + `<g fill="${S}"><circle cx="52" cy="30" r="6"/><circle cx="62" cy="30" r="6"/><circle cx="57" cy="24" r="6"/><circle cx="48" cy="36" r="4"/><circle cx="66" cy="36" r="4"/></g>` + `<rect x="88" y="8" width="26" height="66" fill="none" stroke="${S}" stroke-width="3"/><rect x="84" y="36" width="10" height="5" fill="${S}"/>`,
    `<rect x="40" y="8" width="44" height="44" fill="none" stroke="${S}" stroke-width="4"/><path d="M62 8 V52 M40 30 H84" stroke="${S}" stroke-width="2"/>` + `<g transform="translate(84,6) rotate(35)" fill="${S}"><circle cx="0" cy="22" r="6"/><path d="M-8 30 Q0 27 8 30 L10 52 H-10 Z"/><path d="M-6 52 L-14 66 M6 52 L14 64" stroke="${S}" stroke-width="4"/></g>` + `<path d="M30 70 l6 -6 l4 8 z M44 74 l6 -4 l2 6 z M22 74 l4 -6 l5 4 z" fill="${S}"/>` + man(16, 0, false, '<path d="M8 34 L16 26" stroke="#120c08" stroke-width="4"/>'),
  ];
  function silhouette(i) { return `<svg viewBox="0 0 120 80"><rect width="120" height="80" fill="#f2e5c6"/>${SIL[i]}<rect x="2" y="2" width="116" height="76" fill="none" stroke="#120c08" stroke-width="1" stroke-dasharray="2 3"/></svg>`; }

  function waxSeal(letter = 'K') {
    return `<svg class="waxseal" viewBox="0 0 66 66"><defs><radialGradient id="wx" cx="38%" cy="32%"><stop offset="0" stop-color="#d0463c"/><stop offset=".6" stop-color="#8a1414"/><stop offset="1" stop-color="#4a0606"/></radialGradient></defs>
<path d="M33 2 l6 5 l8 -2 l3 7 l8 2 l-1 8 l6 6 l-5 6 l3 8 l-7 3 l-1 8 l-8 0 l-4 7 l-7 -4 l-7 4 l-4 -7 l-8 0 l-1 -8 l-7 -3 l3 -8 l-5 -6 l6 -6 l-1 -8 l8 -2 l3 -7 l8 2 z" fill="url(#wx)"/>
<circle cx="33" cy="33" r="18" fill="none" stroke="#5a0a0a" stroke-width="2"/><text x="33" y="42" text-anchor="middle" font-family="UnifrakturMaguntia,serif" font-size="24" fill="#5a0a0a">${letter}</text></svg>`;
  }

  return { ornament, engraving, paradise, portrait, ghostFace, jug, jugPolys, drawGarden, drawMoon, drawWindowGhost, silhouette, waxSeal };
})();
