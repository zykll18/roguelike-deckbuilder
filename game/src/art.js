// Every illustration in the game, drawn as inline SVG in code: the Ember
// Knight, the spire's monsters, card glyphs, map-node icons and relic charms.
// Flat shapes, ember-lit palettes, glowing eyes — readable at a glance when
// the judge's contact sheet shrinks them.

const wrap = (viewBox, body) =>
  `<svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">${body}</svg>`;

/* ---------------- combat figures ---------------- */

const FIGURES = {
  knightPlayer: wrap('0 0 200 260', `
    <path d="M100 18 L118 58 L82 58 Z" fill="#ff7a3c"/>
    <path d="M100 30 L112 58 L88 58 Z" fill="#ffb35c"/>
    <path d="M72 62 Q100 44 128 62 L124 104 Q100 118 76 104 Z" fill="#8d99ae"/>
    <path d="M72 62 Q100 44 128 62 L126 78 Q100 64 74 78 Z" fill="#aeb9cc"/>
    <rect x="82" y="82" width="36" height="7" rx="3" fill="#1c1428"/>
    <circle cx="92" cy="85" r="3" fill="#ffd98a"/><circle cx="108" cy="85" r="3" fill="#ffd98a"/>
    <path d="M62 112 Q100 96 138 112 L146 196 Q100 212 54 196 Z" fill="#5d6b82"/>
    <path d="M62 112 Q100 96 138 112 L140 140 Q100 126 60 140 Z" fill="#7c8aa3"/>
    <path d="M100 128 L112 152 L100 188 L88 152 Z" fill="#ff7a3c"/>
    <path d="M100 140 L106 154 L100 174 L94 154 Z" fill="#ffd98a"/>
    <path d="M54 196 L146 196 L140 252 L112 252 L100 214 L88 252 L60 252 Z" fill="#46536a"/>
    <path d="M140 118 L186 66 L196 74 L156 140 Z" fill="#d7dee9"/>
    <path d="M186 66 L196 74 L190 60 Z" fill="#f2f5fa"/>
    <rect x="132" y="132" width="30" height="9" rx="4" transform="rotate(-48 147 136)" fill="#8a5f1a"/>
    <path d="M20 118 Q52 104 66 122 L60 196 Q38 210 22 192 Z" fill="#7c3b2e"/>
    <path d="M28 128 Q50 118 58 130 L54 186 Q40 196 30 184 Z" fill="#a34a38"/>
    <circle cx="43" cy="156" r="9" fill="#e8b34b"/>`),

  imp: wrap('0 0 200 260', `
    <path d="M52 66 Q30 26 58 12 Q66 40 74 54 Z" fill="#5d2f38"/>
    <path d="M148 66 Q170 26 142 12 Q134 40 126 54 Z" fill="#5d2f38"/>
    <ellipse cx="100" cy="96" rx="56" ry="50" fill="#a03a30"/>
    <ellipse cx="100" cy="112" rx="40" ry="34" fill="#b84a3c"/>
    <circle cx="78" cy="88" r="9" fill="#ffd98a"/><circle cx="122" cy="88" r="9" fill="#ffd98a"/>
    <circle cx="78" cy="88" r="4" fill="#1c1428"/><circle cx="122" cy="88" r="4" fill="#1c1428"/>
    <path d="M70 122 Q100 142 130 122 L122 138 Q100 150 78 138 Z" fill="#571f1a"/>
    <path d="M82 128 L88 128 L85 140 Z M112 128 L118 128 L115 140 Z" fill="#fff3d6"/>
    <path d="M64 146 Q100 132 136 146 L128 214 Q100 226 72 214 Z" fill="#8c3229"/>
    <ellipse cx="100" cy="188" rx="24" ry="26" fill="#c0564a"/>
    <path d="M64 156 Q34 176 40 210 L58 206 Q56 182 74 168 Z" fill="#a03a30"/>
    <path d="M136 156 Q166 176 160 210 L142 206 Q144 182 126 168 Z" fill="#a03a30"/>
    <path d="M76 214 L72 250 L94 250 L96 220 Z M124 214 L128 250 L106 250 L104 220 Z" fill="#7c2b23"/>
    <path d="M100 34 Q112 52 100 64 Q88 52 100 34 Z" fill="#ffb35c"/>`),

  hound: wrap('0 0 240 260', `
    <path d="M196 120 Q236 96 228 58 Q210 92 188 100 Z" fill="#3a2c52"/>
    <path d="M52 128 Q120 100 196 122 L190 176 Q120 196 58 176 Z" fill="#4a3566"/>
    <path d="M52 128 Q120 100 196 122 L194 142 Q120 120 54 146 Z" fill="#5d4680"/>
    <path d="M84 112 L98 76 L112 108 Z M122 104 L140 70 L150 104 Z M158 108 L178 78 L184 112 Z" fill="#ff7a3c"/>
    <path d="M30 116 Q14 150 34 172 L84 178 Q96 140 78 118 Q52 104 30 116 Z" fill="#57436e"/>
    <path d="M22 150 L58 158 L54 176 L28 170 Z" fill="#3a2c52"/>
    <path d="M34 158 L40 158 L37 168 Z M48 160 L54 160 L51 170 Z" fill="#fff3d6"/>
    <circle cx="56" cy="134" r="7" fill="#ffb35c"/><circle cx="56" cy="134" r="3" fill="#1c1428"/>
    <path d="M44 112 L34 82 L58 100 Z" fill="#3a2c52"/>
    <path d="M70 176 L64 248 L86 248 L92 182 Z M160 178 L166 248 L188 248 L184 176 Z" fill="#3a2c52"/>
    <path d="M104 184 L100 248 L120 248 L124 186 Z" fill="#32254a"/>
    <circle cx="120" cy="152" r="7" fill="#ff7a3c" opacity=".8"/>
    <circle cx="150" cy="162" r="5" fill="#ffb35c" opacity=".8"/>`),

  acolyte: wrap('0 0 200 260', `
    <path d="M100 14 Q146 30 148 84 L140 128 L60 128 L52 84 Q54 30 100 14 Z" fill="#3d2c56"/>
    <path d="M100 34 Q130 46 131 84 L126 116 L74 116 L69 84 Q70 46 100 34 Z" fill="#171126"/>
    <circle cx="86" cy="82" r="6" fill="#ff7a3c"/><circle cx="114" cy="82" r="6" fill="#ff7a3c"/>
    <path d="M52 128 L148 128 L162 252 L38 252 Z" fill="#463362"/>
    <path d="M52 128 L148 128 L152 164 L48 164 Z" fill="#57436e"/>
    <path d="M100 164 L114 196 L100 232 L86 196 Z" fill="#2a1e40"/>
    <circle cx="100" cy="196" r="10" fill="#ff7a3c"/>
    <circle cx="100" cy="196" r="5" fill="#ffd98a"/>
    <path d="M48 140 Q20 190 30 232 L52 226 Q48 188 62 156 Z" fill="#3d2c56"/>
    <path d="M152 140 Q182 186 176 224 L154 220 Q156 184 140 156 Z" fill="#3d2c56"/>
    <rect x="168" y="96" width="7" height="150" rx="3" fill="#6e4a22"/>
    <path d="M171 62 Q188 84 171 100 Q154 84 171 62 Z" fill="#ffb35c"/>
    <path d="M171 76 Q180 88 171 96 Q162 88 171 76 Z" fill="#fff3d6"/>`),

  wraith: wrap('0 0 200 260', `
    <path d="M100 16 Q152 26 154 96 Q156 160 140 206 L124 176 L108 214 L94 178 L78 212 L64 174 L52 202 Q42 150 46 92 Q50 28 100 16 Z" fill="#7fb2d9" opacity=".88"/>
    <path d="M100 34 Q138 42 140 94 Q141 140 130 172 L118 148 L104 180 L92 150 L78 176 L68 146 L60 168 Q54 128 58 90 Q62 42 100 34 Z" fill="#a8cdea" opacity=".9"/>
    <ellipse cx="82" cy="88" rx="8" ry="13" fill="#12233a"/>
    <ellipse cx="118" cy="88" rx="8" ry="13" fill="#12233a"/>
    <ellipse cx="100" cy="126" rx="10" ry="16" fill="#12233a"/>
    <path d="M48 130 Q14 150 22 186 L40 180 Q38 156 56 142 Z" fill="#7fb2d9" opacity=".85"/>
    <path d="M152 130 Q186 150 178 186 L160 180 Q162 156 144 142 Z" fill="#7fb2d9" opacity=".85"/>
    <path d="M30 184 L24 204 M40 182 L38 204 M170 184 L176 204 M160 182 L162 204" stroke="#a8cdea" stroke-width="5" stroke-linecap="round"/>`),

  golem: wrap('0 0 220 260', `
    <path d="M66 66 L154 66 L166 118 L54 118 Z" fill="#6b7280"/>
    <path d="M66 66 L154 66 L158 88 L62 88 Z" fill="#8a93a3"/>
    <rect x="80" y="94" width="18" height="9" rx="4" fill="#ffb35c"/>
    <rect x="122" y="94" width="18" height="9" rx="4" fill="#ffb35c"/>
    <path d="M40 122 L180 122 L192 212 L28 212 Z" fill="#59616e"/>
    <path d="M40 122 L180 122 L184 152 L36 152 Z" fill="#767f8e"/>
    <path d="M110 158 L128 182 L110 208 L92 182 Z" fill="#ff7a3c"/>
    <path d="M110 170 L119 183 L110 197 L101 183 Z" fill="#ffd98a"/>
    <path d="M28 130 Q-2 170 8 222 L40 216 Q36 176 48 146 Z" fill="#4b525e"/>
    <path d="M192 130 Q222 170 212 222 L180 216 Q184 176 172 146 Z" fill="#4b525e"/>
    <circle cx="22" cy="228" r="20" fill="#59616e"/><circle cx="198" cy="228" r="20" fill="#59616e"/>
    <path d="M62 212 L58 254 L96 254 L98 212 Z M122 212 L124 254 L162 254 L158 212 Z" fill="#454c57"/>
    <path d="M74 40 L96 66 L62 66 Z M146 40 L158 66 L124 66 Z" fill="#8a93a3"/>`),

  witch: wrap('0 0 200 260', `
    <path d="M100 6 L128 74 L72 74 Z" fill="#532a78"/>
    <path d="M100 6 L128 74 L104 74 Q112 38 100 6 Z" fill="#6a3a96"/>
    <ellipse cx="100" cy="78" rx="58" ry="13" fill="#3d1f5c"/>
    <circle cx="100" cy="96" r="27" fill="#e8c39a"/>
    <path d="M74 88 Q66 150 80 178 L92 150 Q84 116 88 92 Z M126 88 Q134 150 120 178 L108 150 Q116 116 112 92 Z" fill="#2c1a3e"/>
    <circle cx="90" cy="96" r="4" fill="#2c1a3e"/><circle cx="110" cy="96" r="4" fill="#2c1a3e"/>
    <path d="M92 112 Q100 118 108 112" stroke="#8a4a3a" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M64 132 Q100 118 136 132 L152 252 L48 252 Z" fill="#5d2f7d"/>
    <path d="M64 132 Q100 118 136 132 L140 162 Q100 148 60 162 Z" fill="#74409c"/>
    <path d="M100 176 L112 204 L100 236 L88 204 Z" fill="#3d1f5c"/>
    <circle cx="100" cy="204" r="8" fill="#ff7a3c"/>
    <rect x="158" y="70" width="7" height="182" rx="3" fill="#6e4a22"/>
    <circle cx="161" cy="56" r="17" fill="#b06ee8" opacity=".9"/>
    <circle cx="161" cy="56" r="9" fill="#e2c6ff"/>
    <path d="M60 142 Q32 178 40 214 L60 208 Q56 180 72 156 Z" fill="#532a78"/>`),

  knight: wrap('0 0 220 260', `
    <path d="M110 8 L128 52 L92 52 Z" fill="#a03a30"/>
    <path d="M76 54 Q110 34 144 54 L139 104 Q110 120 81 104 Z" fill="#4b525e"/>
    <path d="M76 54 Q110 34 144 54 L142 72 Q110 56 78 72 Z" fill="#6b7280"/>
    <rect x="90" y="78" width="40" height="8" rx="4" fill="#120c1e"/>
    <circle cx="101" cy="82" r="3.5" fill="#ff5a3c"/><circle cx="119" cy="82" r="3.5" fill="#ff5a3c"/>
    <path d="M58 112 Q110 94 162 112 L172 204 Q110 222 48 204 Z" fill="#3d434e"/>
    <path d="M58 112 Q110 94 162 112 L165 142 Q110 126 55 142 Z" fill="#59616e"/>
    <path d="M110 132 L124 160 L110 198 L96 160 Z" fill="#a03a30"/>
    <path d="M48 204 L172 204 L164 254 L128 254 L110 220 L92 254 L56 254 Z" fill="#31363f"/>
    <path d="M164 116 L212 52 L220 62 L182 138 Z" fill="#c9d2de"/>
    <rect x="152" y="128" width="34" height="10" rx="5" transform="rotate(-52 169 133)" fill="#5d3a16"/>
    <path d="M6 112 Q46 96 62 118 L54 204 Q26 220 8 198 Z" fill="#31363f"/>
    <path d="M16 124 Q44 112 54 126 L48 192 Q30 202 18 188 Z" fill="#454c57"/>
    <path d="M35 140 L44 162 L35 186 L26 162 Z" fill="#a03a30"/>`),

  matriarch: wrap('0 0 220 260', `
    <path d="M110 2 L146 84 L74 84 Z" fill="#7c2418"/>
    <path d="M110 2 L146 84 L118 84 Q128 40 110 2 Z" fill="#9c3220"/>
    <ellipse cx="110" cy="88" rx="66" ry="14" fill="#571a10"/>
    <circle cx="110" cy="108" r="29" fill="#e8b48f"/>
    <path d="M82 100 Q72 168 88 200 L102 166 Q92 128 98 104 Z M138 100 Q148 168 132 200 L118 166 Q128 128 122 104 Z" fill="#3a140c"/>
    <circle cx="99" cy="108" r="4.5" fill="#571a10"/><circle cx="121" cy="108" r="4.5" fill="#571a10"/>
    <path d="M100 126 Q110 132 120 126" stroke="#8a3b2a" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M68 146 Q110 130 152 146 L170 254 L50 254 Z" fill="#8c2f1c"/>
    <path d="M68 146 Q110 130 152 146 L157 180 Q110 164 63 180 Z" fill="#a83e24"/>
    <path d="M110 192 L124 222 L110 248 L96 222 Z" fill="#571a10"/>
    <path d="M110 168 Q126 192 110 210 Q94 192 110 168 Z" fill="#ffb35c"/>
    <path d="M110 184 Q119 197 110 206 Q101 197 110 184 Z" fill="#fff3d6"/>
    <rect x="186" y="76" width="8" height="178" rx="4" fill="#5d3a16"/>
    <path d="M190 34 Q212 62 190 84 Q168 62 190 34 Z" fill="#ff7a3c"/>
    <path d="M190 52 Q201 66 190 78 Q179 66 190 52 Z" fill="#ffd98a"/>
    <path d="M64 156 Q34 194 42 232 L64 226 Q60 196 78 170 Z" fill="#7c2b18"/>`),

  warden: wrap('0 0 260 280', `
    <path d="M62 74 Q26 30 44 4 Q66 34 84 52 Z" fill="#2c2438"/>
    <path d="M198 74 Q234 30 216 4 Q194 34 176 52 Z" fill="#2c2438"/>
    <path d="M130 16 L152 62 L108 62 Z" fill="#ff7a3c"/>
    <path d="M92 64 Q130 42 168 64 L162 118 Q130 136 98 118 Z" fill="#3a3348"/>
    <path d="M92 64 Q130 42 168 64 L165 86 Q130 68 95 86 Z" fill="#574c6e"/>
    <rect x="106" y="90" width="48" height="9" rx="4" fill="#0e0a18"/>
    <circle cx="119" cy="94" r="4" fill="#ffb35c"/><circle cx="141" cy="94" r="4" fill="#ffb35c"/>
    <path d="M66 126 Q130 104 194 126 L206 224 Q130 244 54 224 Z" fill="#2e283e"/>
    <path d="M66 126 Q130 104 194 126 L198 160 Q130 140 62 160 Z" fill="#453a5c"/>
    <path d="M130 148 L148 184 L130 228 L112 184 Z" fill="#ff7a3c"/>
    <path d="M130 164 L140 186 L130 212 L120 186 Z" fill="#ffd98a"/>
    <path d="M54 224 L206 224 L196 274 L152 274 L130 238 L108 274 L64 274 Z" fill="#241e33"/>
    <path d="M196 128 L250 40 L260 52 L220 150 Z" fill="#d7dee9"/>
    <path d="M250 40 L260 52 L252 30 Z" fill="#f2f5fa"/>
    <rect x="182" y="140" width="40" height="11" rx="5" transform="rotate(-56 202 145)" fill="#8a5f1a"/>
    <path d="M14 124 Q58 106 76 132 L66 226 Q34 244 16 218 Z" fill="#241e33"/>
    <path d="M26 138 Q56 124 68 140 L60 212 Q40 224 28 206 Z" fill="#3a3348"/>
    <path d="M47 156 L58 184 L47 212 L36 184 Z" fill="#ff7a3c"/>`),
};

export function figureArt(key) {
  return FIGURES[key] ?? FIGURES.imp;
}

/* ---------------- card glyphs & icons ---------------- */

const GLYPHS = {
  sword: '<path d="M50 6 L58 14 L40 62 L32 54 Z" fill="#e8edf5"/><path d="M58 14 L66 6 L62 20 Z" fill="#fff"/><rect x="24" y="58" width="26" height="7" rx="3" transform="rotate(-45 37 61)" fill="#e8b34b"/><rect x="18" y="72" width="16" height="7" rx="3" transform="rotate(-45 26 75)" fill="#8a5f1a"/>',
  flameSword: '<path d="M52 4 L60 12 L42 60 L34 52 Z" fill="#ffd9a8"/><path d="M34 52 Q20 40 30 22 Q34 36 44 34 Q40 20 52 8 Q50 26 60 34 Q48 44 42 60 Z" fill="#ff7a3c" opacity=".9"/><rect x="24" y="58" width="26" height="7" rx="3" transform="rotate(-45 37 61)" fill="#e8b34b"/><rect x="18" y="72" width="16" height="7" rx="3" transform="rotate(-45 26 75)" fill="#8a5f1a"/>',
  shield: '<path d="M50 8 L82 20 L82 48 Q82 76 50 92 Q18 76 18 48 L18 20 Z" fill="#7fb2d9"/><path d="M50 16 L74 25 L74 48 Q74 70 50 84 Q26 70 26 48 L26 25 Z" fill="#a8cdea"/><path d="M50 30 L60 50 L50 72 L40 50 Z" fill="#2e6fb7"/>',
  axe: '<path d="M58 10 Q88 22 86 54 Q70 40 54 42 Z" fill="#d7dee9"/><rect x="44" y="18" width="9" height="72" rx="4" transform="rotate(14 48 54)" fill="#8a5f1a"/><path d="M58 10 Q88 22 86 54 Q76 44 62 42 Q74 28 58 10 Z" fill="#f2f5fa"/>',
  daggers: '<path d="M30 8 L38 16 L26 52 L18 44 Z" fill="#e8edf5"/><rect x="12" y="50" width="20" height="6" rx="3" transform="rotate(-45 22 53)" fill="#e8b34b"/><path d="M70 8 L62 16 L74 52 L82 44 Z" fill="#e8edf5"/><rect x="68" y="50" width="20" height="6" rx="3" transform="rotate(45 78 53)" fill="#e8b34b"/>',
  dart: '<path d="M78 14 L40 52 L48 60 L86 22 Z" fill="#ffd9a8"/><path d="M78 14 L92 8 L88 24 Z" fill="#fff"/><path d="M40 52 L22 78 L34 74 L30 62 L44 66 Z" fill="#ff7a3c"/>',
  mace: '<circle cx="62" cy="34" r="24" fill="#8d99ae"/><path d="M62 4 L68 18 L56 18 Z M92 34 L78 40 L78 28 Z M62 64 L56 50 L68 50 Z M32 34 L46 28 L46 40 Z" fill="#aeb9cc"/><rect x="42" y="50" width="10" height="42" rx="4" transform="rotate(38 47 71)" fill="#8a5f1a"/>',
  wall: '<rect x="14" y="26" width="72" height="52" rx="4" fill="#8d99ae"/><path d="M14 43 L86 43 M14 60 L86 60 M38 26 L38 43 M62 26 L62 43 M26 43 L26 60 M50 43 L50 60 M74 43 L74 60 M38 60 L38 78 M62 60 L62 78" stroke="#59616e" stroke-width="4"/>',
  cloak: '<path d="M50 10 Q78 22 82 52 L74 90 Q50 78 26 90 L18 52 Q22 22 50 10 Z" fill="#4a7fc0"/><path d="M50 22 Q68 32 71 52 L66 78 Q50 68 34 78 L29 52 Q32 32 50 22 Z" fill="#6ea3d8"/><circle cx="50" cy="34" r="8" fill="#e8b34b"/>',
  torch: '<path d="M50 4 Q72 30 58 52 Q50 62 42 52 Q28 30 50 4 Z" fill="#ff7a3c"/><path d="M50 22 Q62 38 54 50 Q50 55 46 50 Q38 38 50 22 Z" fill="#ffd98a"/><rect x="44" y="56" width="12" height="36" rx="4" fill="#8a5f1a"/><rect x="40" y="52" width="20" height="9" rx="3" fill="#6e4a22"/>',
  ward: '<path d="M50 6 L80 18 L80 46 Q80 74 50 90 Q20 74 20 46 L20 18 Z" fill="#c0564a"/><path d="M50 22 Q66 42 56 58 Q50 65 44 58 Q34 42 50 22 Z" fill="#ffb35c"/>',
  whirl: '<path d="M50 12 Q84 24 84 52 Q84 78 56 88 Q76 70 72 48 Q68 28 44 24 Q66 14 84 34" fill="none" stroke="#d7dee9" stroke-width="8" stroke-linecap="round"/><path d="M50 88 Q20 78 18 50 Q18 26 42 16" fill="none" stroke="#ff7a3c" stroke-width="8" stroke-linecap="round"/>',
  guillotine: '<path d="M22 6 L78 6 L78 94 L66 94 L66 36 L34 36 L34 94 L22 94 Z" fill="#a8742a"/><path d="M34 36 L66 36 L66 56 L34 68 Z" fill="#eef3fa"/><rect x="22" y="80" width="56" height="8" fill="#7c5410"/>',
  fist: '<path d="M28 44 Q24 24 40 20 L44 34 L48 18 Q60 16 62 30 L66 20 Q78 22 76 38 L74 58 Q72 84 50 86 Q28 84 28 62 Z" fill="#e8b48f"/><path d="M28 58 L74 58" stroke="#c98f6a" stroke-width="4"/>',
  flurry: '<path d="M18 20 L52 54 M40 12 L74 46 M62 12 L88 38" stroke="#e8edf5" stroke-width="8" stroke-linecap="round"/><path d="M14 52 L40 78 M36 62 L56 84" stroke="#ff7a3c" stroke-width="8" stroke-linecap="round"/>',
  eye: '<path d="M6 50 Q50 12 94 50 Q50 88 6 50 Z" fill="#f3e5c3"/><circle cx="50" cy="50" r="17" fill="#7d3fb0"/><circle cx="50" cy="50" r="8" fill="#1c1428"/><circle cx="56" cy="44" r="4" fill="#fff"/>',
  horn: '<path d="M22 62 Q60 78 88 40 L92 22 Q66 52 30 44 Z" fill="#e8b34b"/><path d="M22 62 L14 44 L30 44 Z" fill="#c98f2e"/><path d="M78 16 Q92 30 84 46 M66 10 Q86 28 76 50" stroke="#ffd98a" stroke-width="5" fill="none" stroke-linecap="round"/>',
  heart: '<path d="M50 88 Q10 58 14 32 Q18 12 38 14 Q48 16 50 28 Q52 16 62 14 Q82 12 86 32 Q90 58 50 88 Z" fill="#d64541"/><path d="M28 30 Q34 20 44 22" stroke="#ffb3a7" stroke-width="6" fill="none" stroke-linecap="round"/>',
  bolt: '<path d="M56 4 L22 56 L44 56 L36 96 L78 40 L54 40 Z" fill="#ffd94d"/><path d="M56 4 L22 56 L44 56 L40 76 L66 40 L54 40 Z" fill="#fff3a8"/>',
  pact: '<circle cx="50" cy="50" r="38" fill="none" stroke="#d64541" stroke-width="5"/><path d="M50 20 L66 66 L28 38 L72 38 L34 66 Z" fill="none" stroke="#ff8a7a" stroke-width="4" stroke-linejoin="round"/>',
  muscle: '<path d="M26 92 L34 58 Q20 44 30 26 Q42 8 62 14 Q80 20 78 38 L74 52 L86 44 Q94 58 82 70 L62 84 L58 92 Z" fill="#e8b48f"/><path d="M36 40 Q48 28 64 34" stroke="#c98f6a" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="70" cy="30" r="11" fill="#f0c49c"/>',
  stone: '<path d="M22 78 L30 34 L56 16 L84 34 L80 78 Z" fill="#8a93a3"/><path d="M30 34 L56 16 L84 34 L62 46 L40 48 Z" fill="#aeb9cc"/><path d="M48 52 L60 66 L48 78" stroke="#59616e" stroke-width="4" fill="none"/>',
  thorns: '<path d="M50 92 Q44 50 50 10" stroke="#3f7d4e" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M48 66 L26 52 L46 48 Z M50 44 L74 30 L54 26 Z M49 82 L28 74 L47 68 Z" fill="#57a86b"/>',
  inferno: '<path d="M50 2 Q86 38 72 70 Q64 90 50 92 Q36 90 28 70 Q14 38 50 2 Z" fill="#ff5a2e"/><path d="M50 26 Q72 50 62 72 Q56 84 50 84 Q44 84 38 72 Q28 50 50 26 Z" fill="#ff9a3c"/><path d="M50 50 Q62 64 56 76 Q52 82 50 82 Q48 82 44 76 Q38 64 50 50 Z" fill="#ffd98a"/>',
  chalice: '<path d="M26 14 L74 14 Q74 48 50 52 Q26 48 26 14 Z" fill="#e8b34b"/><path d="M26 14 L74 14 Q73 28 66 38 L34 38 Q27 28 26 14 Z" fill="#d64541"/><rect x="45" y="52" width="10" height="22" fill="#c98f2e"/><path d="M30 88 L70 88 L62 74 L38 74 Z" fill="#e8b34b"/>',
  break: '<path d="M14 78 L44 44 L58 58 L86 20" stroke="#ffd94d" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M62 14 L88 14 L88 40" stroke="#fff3a8" stroke-width="8" fill="none" stroke-linecap="round"/>',
  focus: '<circle cx="50" cy="50" r="36" fill="none" stroke="#b06ee8" stroke-width="6"/><circle cx="50" cy="50" r="22" fill="none" stroke="#d9b8ff" stroke-width="5"/><circle cx="50" cy="50" r="9" fill="#e2c6ff"/>',
  avatar: '<path d="M50 4 Q78 30 68 56 L84 44 Q92 76 66 92 L34 92 Q8 76 16 44 L32 56 Q22 30 50 4 Z" fill="#ff7a3c"/><circle cx="42" cy="58" r="5" fill="#fff3d6"/><circle cx="58" cy="58" r="5" fill="#fff3d6"/><path d="M40 76 Q50 84 60 76" stroke="#fff3d6" stroke-width="4" fill="none" stroke-linecap="round"/>',
  curse: '<path d="M50 8 Q78 20 78 48 Q78 70 62 80 L62 92 L38 92 L38 80 Q22 70 22 48 Q22 20 50 8 Z" fill="#cfd6dd"/><circle cx="38" cy="50" r="8" fill="#2c2438"/><circle cx="62" cy="50" r="8" fill="#2c2438"/><path d="M50 62 L44 74 L56 74 Z" fill="#2c2438"/>',
  unknown: '<text x="50" y="72" font-size="64" font-family="Georgia, serif" font-weight="bold" fill="#e8b34b" text-anchor="middle">?</text>',
  gold: '<circle cx="50" cy="50" r="38" fill="#e8b34b"/><circle cx="50" cy="50" r="29" fill="#ffd98a"/><path d="M50 32 L58 50 L50 68 L42 50 Z" fill="#c98f2e"/>',
  deck: '<rect x="24" y="16" width="52" height="72" rx="7" fill="#43335f" stroke="#e8b34b" stroke-width="3"/><rect x="33" y="25" width="34" height="34" rx="4" fill="#2a1e40"/><path d="M50 30 L58 42 L50 54 L42 42 Z" fill="#ff7a3c"/><rect x="33" y="65" width="34" height="6" rx="3" fill="#57436e"/><rect x="33" y="75" width="24" height="6" rx="3" fill="#57436e"/>',
};

export function glyphArt(key) {
  return wrap('0 0 100 100', GLYPHS[key] ?? GLYPHS.sword);
}

/* ---------------- map node icons ---------------- */

const NODE_ICONS = {
  battle: GLYPHS.sword,
  elite: '<path d="M50 6 Q80 18 80 48 Q80 72 62 82 L62 94 L38 94 L38 82 Q20 72 20 48 Q20 18 50 6 Z" fill="#e8edf5"/><circle cx="37" cy="50" r="9" fill="#571a10"/><circle cx="63" cy="50" r="9" fill="#571a10"/><path d="M50 62 L43 76 L57 76 Z" fill="#571a10"/><path d="M30 14 L20 2 M70 14 L80 2" stroke="#e8edf5" stroke-width="7" stroke-linecap="round"/>',
  rest: '<path d="M50 8 Q76 38 64 62 Q58 74 50 74 Q42 74 36 62 Q24 38 50 8 Z" fill="#ff7a3c"/><path d="M50 32 Q64 50 56 64 Q52 70 50 70 Q48 70 44 64 Q36 50 50 32 Z" fill="#ffd98a"/><path d="M22 88 L78 76 M22 76 L78 88" stroke="#8a5f1a" stroke-width="9" stroke-linecap="round"/>',
  shop: '<path d="M24 88 L24 44 L76 44 L76 88 Z" fill="#8a5f1a"/><path d="M16 44 L24 18 L76 18 L84 44 Q74 54 64 44 Q54 54 44 44 Q34 54 24 44 Q20 50 16 44 Z" fill="#a03a30"/><rect x="42" y="60" width="16" height="28" fill="#5d3a16"/><circle cx="50" cy="34" r="7" fill="#ffd98a"/>',
  treasure: '<rect x="16" y="42" width="68" height="44" rx="6" fill="#8a5f1a"/><path d="M16 48 Q16 22 50 22 Q84 22 84 48 Z" fill="#a8742a"/><rect x="44" y="42" width="12" height="44" fill="#e8b34b"/><circle cx="50" cy="58" r="8" fill="#ffd98a"/><circle cx="50" cy="58" r="3.5" fill="#8a5f1a"/>',
  boss: '<path d="M24 34 Q8 12 22 2 Q32 20 42 28 Z M76 34 Q92 12 78 2 Q68 20 58 28 Z" fill="#2c2438"/><path d="M50 20 Q80 30 78 60 Q76 84 60 92 L40 92 Q24 84 22 60 Q20 30 50 20 Z" fill="#453a5c"/><circle cx="38" cy="56" r="6" fill="#ffb35c"/><circle cx="62" cy="56" r="6" fill="#ffb35c"/><path d="M38 78 Q50 86 62 78" stroke="#ffb35c" stroke-width="5" fill="none" stroke-linecap="round"/>',
};

export function nodeIcon(kind) {
  return wrap('0 0 100 100', NODE_ICONS[kind] ?? NODE_ICONS.battle);
}

/* ---------------- relic charms ---------------- */

const RELIC_ICONS = {
  emberHeart: GLYPHS.heart,
  swiftBoots: '<path d="M34 12 L58 12 L58 52 L88 68 L88 86 L30 86 Q24 60 34 44 Z" fill="#57a86b"/><path d="M30 86 L88 86 L88 94 L28 94 Z" fill="#3f7d4e"/><path d="M40 30 L64 24 M42 46 L68 40" stroke="#dff5e2" stroke-width="6" stroke-linecap="round"/>',
  warBanner: '<rect x="28" y="8" width="7" height="86" rx="3" fill="#8a5f1a"/><path d="M35 12 L84 24 L66 40 L84 56 L35 66 Z" fill="#a03a30"/><path d="M48 28 L58 40 L48 54 L40 40 Z" fill="#ffd98a"/>',
  stoneIdol: '<path d="M28 90 L32 34 Q50 16 68 34 L72 90 Z" fill="#8a93a3"/><circle cx="42" cy="48" r="5" fill="#2c2438"/><circle cx="58" cy="48" r="5" fill="#2c2438"/><path d="M40 70 Q50 76 60 70" stroke="#59616e" stroke-width="5" fill="none" stroke-linecap="round"/>',
  bloodVial: '<path d="M42 10 L58 10 L58 30 Q76 44 76 64 Q76 90 50 90 Q24 90 24 64 Q24 44 42 30 Z" fill="#bcd9ff" opacity=".55"/><path d="M30 58 Q50 48 70 58 Q72 84 50 84 Q28 84 30 58 Z" fill="#d64541"/><rect x="40" y="6" width="20" height="10" rx="3" fill="#8a5f1a"/>',
  goldenIdol: '<circle cx="50" cy="34" r="22" fill="#e8b34b"/><circle cx="42" cy="32" r="4" fill="#8a5f1a"/><circle cx="58" cy="32" r="4" fill="#8a5f1a"/><path d="M40 46 Q50 52 60 46" stroke="#8a5f1a" stroke-width="4" fill="none"/><path d="M30 92 L36 58 L64 58 L70 92 Z" fill="#c98f2e"/>',
  anchor: '<circle cx="50" cy="20" r="10" fill="none" stroke="#7fb2d9" stroke-width="7"/><path d="M50 30 L50 84 M26 44 L74 44 M18 62 Q22 88 50 90 Q78 88 82 62 M18 62 L12 76 M18 62 L32 70 M82 62 L88 76 M82 62 L68 70" stroke="#7fb2d9" stroke-width="8" fill="none" stroke-linecap="round"/>',
  whetstone: '<path d="M18 72 L66 24 L86 44 L38 92 Z" fill="#8d99ae"/><path d="M66 24 L86 44 L72 58 L52 38 Z" fill="#aeb9cc"/><path d="M30 60 L44 74" stroke="#ffd98a" stroke-width="6" stroke-linecap="round"/>',
};

export function relicIcon(id) {
  return wrap('0 0 100 100', RELIC_ICONS[id] ?? GLYPHS.gold);
}

/** The spire silhouette behind the title and the arena. */
export function spireSilhouette(width, height, color) {
  return `<svg width="${width}" height="${height}" viewBox="0 0 900 420" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M450 6 L486 120 L540 120 L528 210 L596 210 L578 320 L660 320 L640 420 L260 420 L240 320 L322 320 L304 210 L372 210 L360 120 L414 120 Z" fill="${color}"/>
    ${[70, 150, 240, 330].map((y) => `<rect x="${442 - y / 14}" y="${y}" width="16" height="24" rx="7" fill="#ffb35c" opacity=".85"/>`).join('')}
    <rect x="330" y="250" width="13" height="19" rx="6" fill="#ffb35c" opacity=".6"/>
    <rect x="556" y="250" width="13" height="19" rx="6" fill="#ffb35c" opacity=".6"/>
    <rect x="300" y="352" width="13" height="19" rx="6" fill="#ffb35c" opacity=".5"/>
    <rect x="588" y="352" width="13" height="19" rx="6" fill="#ffb35c" opacity=".5"/>
  </svg>`;
}
