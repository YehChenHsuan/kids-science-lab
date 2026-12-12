/* 喵博士科學實驗室 — 插畫角色與道具（取代表情符號）
 * 全域光源：左上方偏暖；暗面在右下，陰影帶藍灰色。
 * 每個圖案都是 viewBox 0 0 100 100 的 <symbol>，由 E() 用 <use> 畫出來。
 */
'use strict';

const SPRITE_DEFS = `
<linearGradient id="sp-skin-l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe6d2"/><stop offset=".55" stop-color="#f8c6a0"/><stop offset="1" stop-color="#e29a6f"/></linearGradient>
<radialGradient id="sp-skin" cx=".42" cy=".38" r=".68"><stop offset="0" stop-color="#ffeadb"/><stop offset=".6" stop-color="#f8c7a2"/><stop offset="1" stop-color="#e09a70"/></radialGradient>
<linearGradient id="sp-hair" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#7a523c"/><stop offset="1" stop-color="#2e1c13"/></linearGradient>
<linearGradient id="sp-shirt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6fb6ff"/><stop offset="1" stop-color="#2f6fc9"/></linearGradient>
<radialGradient id="sp-bear" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#d9a06c"/><stop offset=".65" stop-color="#b07444"/><stop offset="1" stop-color="#7d4d2a"/></radialGradient>
<radialGradient id="sp-muzzle" cx=".42" cy=".35" r=".7"><stop offset="0" stop-color="#fff2df"/><stop offset="1" stop-color="#e5c49d"/></radialGradient>
<radialGradient id="sp-cat" cx=".4" cy=".35" r=".72"><stop offset="0" stop-color="#ffd08a"/><stop offset=".6" stop-color="#ffaa45"/><stop offset="1" stop-color="#d9771f"/></radialGradient>
<radialGradient id="sp-egg" cx=".38" cy=".3" r=".75"><stop offset="0" stop-color="#fffdf7"/><stop offset=".5" stop-color="#f6e3c8"/><stop offset="1" stop-color="#cf9f74"/></radialGradient>
<linearGradient id="sp-metal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c9d3df"/><stop offset=".3" stop-color="#ffffff"/><stop offset=".65" stop-color="#a9b5c6"/><stop offset="1" stop-color="#7d8a9e"/></linearGradient>
<linearGradient id="sp-glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity=".75"/><stop offset=".35" stop-color="#e3f2ff" stop-opacity=".35"/><stop offset="1" stop-color="#a8c7e6" stop-opacity=".55"/></linearGradient>
<linearGradient id="sp-teal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8af0e0"/><stop offset=".45" stop-color="#2cc7b1"/><stop offset="1" stop-color="#138a7a"/></linearGradient>
<radialGradient id="sp-water" cx=".38" cy=".55" r=".7"><stop offset="0" stop-color="#d6f1ff"/><stop offset=".55" stop-color="#5db7f5"/><stop offset="1" stop-color="#1d68c2"/></radialGradient>
<linearGradient id="sp-fire-o" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e8381f"/><stop offset=".6" stop-color="#ff7a1a"/><stop offset="1" stop-color="#ffb03a"/></linearGradient>
<linearGradient id="sp-fire-i" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffb020"/><stop offset="1" stop-color="#fff3a0"/></linearGradient>
<linearGradient id="sp-heat" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff5a36"/><stop offset="1" stop-color="#ffbf47"/></linearGradient>
<linearGradient id="sp-ice-top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cdeeff"/></linearGradient>
<linearGradient id="sp-ice-l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c4eaff"/><stop offset="1" stop-color="#8fd0f5"/></linearGradient>
<linearGradient id="sp-ice-r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fcdf0"/><stop offset="1" stop-color="#4f9fd8"/></linearGradient>
<radialGradient id="sp-sun" cx=".4" cy=".38" r=".62"><stop offset="0" stop-color="#fffbd1"/><stop offset=".5" stop-color="#ffd43b"/><stop offset="1" stop-color="#ff9f1c"/></radialGradient>
<radialGradient id="sp-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe066" stop-opacity=".7"/><stop offset="1" stop-color="#ffe066" stop-opacity="0"/></radialGradient>
<radialGradient id="sp-moon" cx=".35" cy=".35" r=".75"><stop offset="0" stop-color="#fffbe0"/><stop offset="1" stop-color="#f5c64a"/></radialGradient>
<radialGradient id="sp-leaf" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#a6e87a"/><stop offset=".6" stop-color="#5cbc45"/><stop offset="1" stop-color="#2f7d2a"/></radialGradient>
<linearGradient id="sp-wood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b47a4a"/><stop offset=".4" stop-color="#9a6236"/><stop offset="1" stop-color="#6b3f1f"/></linearGradient>
<linearGradient id="sp-roof" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8a6b"/><stop offset="1" stop-color="#c43b2c"/></linearGradient>
<linearGradient id="sp-wall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff4dd"/><stop offset="1" stop-color="#f0cf9e"/></linearGradient>
<linearGradient id="sp-cloud" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#f3f8ff"/><stop offset="1" stop-color="#c9d9ee"/></linearGradient>
<radialGradient id="sp-boom" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffbe6"/><stop offset=".35" stop-color="#ffe14d"/><stop offset=".75" stop-color="#ff8f1f"/><stop offset="1" stop-color="#e8452a"/></radialGradient>
<linearGradient id="sp-red" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6b6b"/><stop offset="1" stop-color="#c92a2a"/></linearGradient>
<pattern id="sp-check" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#ffffff"/><rect width="8" height="8" fill="#2b2d42"/><rect x="8" y="8" width="8" height="8" fill="#2b2d42"/></pattern>
<linearGradient id="sp-shade-r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity=".35"/><stop offset=".5" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#1b2a4a" stop-opacity=".22"/></linearGradient>
<radialGradient id="sp-yolk" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#ffe680"/><stop offset=".6" stop-color="#ffb21c"/><stop offset="1" stop-color="#e37b00"/></radialGradient>
<linearGradient id="sp-star" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffbe0"/><stop offset=".5" stop-color="#ffd43b"/><stop offset="1" stop-color="#f08c00"/></linearGradient>
<linearGradient id="sp-note" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c3b1ff"/><stop offset="1" stop-color="#6741d9"/></linearGradient>
<radialGradient id="sp-iris" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#8fd0ff"/><stop offset=".7" stop-color="#2f7fd1"/><stop offset="1" stop-color="#1b4f91"/></radialGradient>
<radialGradient id="sp-eyeball" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d6deea"/></radialGradient>
<linearGradient id="sp-amber" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe0a3"/><stop offset=".4" stop-color="#e9a23b"/><stop offset="1" stop-color="#9c5c12"/></linearGradient>
<radialGradient id="sp-candy" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#ffd1e0"/><stop offset=".6" stop-color="#ff6b9a"/><stop offset="1" stop-color="#d6336c"/></radialGradient>
<radialGradient id="sp-bubble" cx=".5" cy=".5" r=".5"><stop offset=".6" stop-color="#ffffff" stop-opacity=".05"/><stop offset=".85" stop-color="#b5d8ff" stop-opacity=".45"/><stop offset=".95" stop-color="#e2b8ff" stop-opacity=".75"/><stop offset="1" stop-color="#ffffff" stop-opacity=".9"/></radialGradient>
<linearGradient id="sp-irisBrown" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2516"/><stop offset=".55" stop-color="#9a5530"/><stop offset="1" stop-color="#f0a25a"/></linearGradient>
<linearGradient id="sp-irisCat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#145c4a"/><stop offset=".55" stop-color="#2fa37f"/><stop offset="1" stop-color="#9ef0b8"/></linearGradient>
<linearGradient id="sp-irisBlue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c3f8a"/><stop offset=".55" stop-color="#3f7fe0"/><stop offset="1" stop-color="#9fd6ff"/></linearGradient>
<linearGradient id="sp-hairQ" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a44"/><stop offset="1" stop-color="#4e2f22"/></linearGradient>
<linearGradient id="sp-ant" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a4b36"/><stop offset="1" stop-color="#24150e"/></linearGradient>
`;

// 日系 Q 版大眼睛：上深下亮的瞳孔、大小兩個亮點、粗上睫毛
function aEye(cx, cy, rx, ry, iris = 'sp-irisBrown', line = '#3a2418') {
  const f = n => n.toFixed(1);
  return `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="${line}"/>
  <ellipse cx="${f(cx)}" cy="${f(cy + ry * .14)}" rx="${f(rx * .8)}" ry="${f(ry * .8)}" fill="url(#${iris})"/>
  <ellipse cx="${f(cx)}" cy="${f(cy + ry * .2)}" rx="${f(rx * .4)}" ry="${f(ry * .42)}" fill="${line}" opacity=".85"/>
  <ellipse cx="${f(cx - rx * .3)}" cy="${f(cy - ry * .32)}" rx="${f(rx * .42)}" ry="${f(ry * .34)}" fill="#fff"/>
  <circle cx="${f(cx + rx * .38)}" cy="${f(cy + ry * .42)}" r="${f(rx * .2)}" fill="#fff" opacity=".9"/>
  <path d="M${f(cx - rx - 1.2)} ${f(cy - ry * .5)} Q${f(cx)} ${f(cy - ry * 1.22)} ${f(cx + rx + 1.2)} ${f(cy - ry * .5)}" stroke="${line}" stroke-width="${f(rx * .3)}" fill="none" stroke-linecap="round"/>`;
}
// 腮紅（含日系斜線）
function blush(cx, cy, s = 1) {
  return `<ellipse cx="${cx}" cy="${cy}" rx="${6 * s}" ry="${3.4 * s}" fill="#ff9fb5" opacity=".62"/>
  <path d="M${cx - 3.5 * s} ${cy + 1.4 * s} l${2 * s} ${-3 * s} M${cx - .5 * s} ${cy + 1.4 * s} l${2 * s} ${-3 * s} M${cx + 2.5 * s} ${cy + 1.4 * s} l${2 * s} ${-3 * s}" stroke="#ff6f92" stroke-width="${1.1 * s}" stroke-linecap="round" opacity=".8"/>`;
}
// 物品上的小臉（可愛化）
function kFace(cx, cy, s = 1, mood = 'smile') {
  const mouth = mood === 'o'
    ? `<ellipse cx="${cx}" cy="${cy + 5 * s}" rx="${2.2 * s}" ry="${2.6 * s}" fill="#7a2d3a"/>`
    : `<path d="M${cx - 3.6 * s} ${cy + 3.6 * s} Q${cx - 1.8 * s} ${cy + 6.4 * s} ${cx} ${cy + 3.8 * s} Q${cx + 1.8 * s} ${cy + 6.4 * s} ${cx + 3.6 * s} ${cy + 3.6 * s}" stroke="#5a2a2a" stroke-width="${1.6 * s}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `<ellipse cx="${cx - 9 * s}" cy="${cy - 2 * s}" rx="${2.6 * s}" ry="${3.4 * s}" fill="#2b2238"/><circle cx="${cx - 9.8 * s}" cy="${cy - 3.3 * s}" r="${1.1 * s}" fill="#fff"/>
  <ellipse cx="${cx + 9 * s}" cy="${cy - 2 * s}" rx="${2.6 * s}" ry="${3.4 * s}" fill="#2b2238"/><circle cx="${cx + 8.2 * s}" cy="${cy - 3.3 * s}" r="${1.1 * s}" fill="#fff"/>
  ${mouth}
  <ellipse cx="${cx - 14 * s}" cy="${cy + 3.5 * s}" rx="${3.6 * s}" ry="${2.2 * s}" fill="#ff9fb5" opacity=".6"/><ellipse cx="${cx + 14 * s}" cy="${cy + 3.5 * s}" rx="${3.6 * s}" ry="${2.2 * s}" fill="#ff9fb5" opacity=".6"/>`;
}

// 在場景物件上加一張小臉
function cute(parent, cx, cy, s = 1, mood = 'smile') { return S('g', { html: kFace(cx, cy, s, mood), class: 'cute' }, parent); }

// Q 版小朋友（大頭小身體）mouth: smile / blow
function spKid(mouth) {
  const m = mouth === 'blow'
    ? `<ellipse cx="50" cy="67" rx="3.4" ry="3.8" fill="#b8324d" stroke="#8e2a3a" stroke-width="1.2"/>
       <ellipse cx="29" cy="62" rx="8" ry="5.5" fill="#ff9fb5" opacity=".55"/><ellipse cx="71" cy="62" rx="8" ry="5.5" fill="#ff9fb5" opacity=".55"/>`
    : `<path d="M45 64 Q50 64.6 55 64 Q54 70.5 50 70.5 Q46 70.5 45 64Z" fill="#e8607a" stroke="#8e3a2a" stroke-width="1.5" stroke-linejoin="round"/>
       <path d="M47 68.6 Q50 67.2 53 68.6" stroke="#ff9fb2" stroke-width="1.6" fill="none" stroke-linecap="round"/>
       ${blush(29, 62)}${blush(71, 62)}`;
  return `
  <path d="M28 100 Q28 79 50 77 Q72 79 72 100Z" fill="#7cc0ff" stroke="#3f7fd0" stroke-width="2"/>
  <path d="M62 80 Q71 86 71 100 L61 100 Q62 90 62 80Z" fill="#5a9fec"/>
  <path d="M42 77 L50 86 L58 77" fill="#fff" stroke="#3f7fd0" stroke-width="1.8" stroke-linejoin="round"/>
  <circle cx="50" cy="91" r="2.6" fill="#ffd43b" stroke="#e0a800" stroke-width="1"/>
  <path d="M13 52 Q11 12 50 9 Q89 12 87 52 Q87 70 79 76 L21 76 Q13 70 13 52Z" fill="#5a3628" stroke="#3a2118" stroke-width="2"/>
  <ellipse cx="50" cy="52" rx="31" ry="27" fill="#ffe6d4" stroke="#d98c6a" stroke-width="2"/>
  <path d="M72 38 Q83 52 74 70 Q68 76 60 78 Q76 64 72 38Z" fill="#f8cdb2"/>
  <path d="M21 44 Q50 54 79 44 L79 37 Q50 46 21 37Z" fill="#f6c5a8"/>
  <path d="M15 50 Q13 15 50 11 Q87 15 85 50 L79 37 L73 47 L66 32 L58 45 L50 30 L42 45 L34 32 L27 47 L21 37 Z" fill="url(#sp-hairQ)" stroke="#3a2118" stroke-width="2" stroke-linejoin="round"/>
  <path d="M68 18 Q80 26 84 44 L79 37 L73 47 L66 32Z" fill="#4a2c20" opacity=".5"/>
  <path d="M51 12 Q44 0 57 -1 Q50 5 55 11" fill="#6b4434" stroke="#3a2118" stroke-width="1.8" stroke-linejoin="round"/>
  <path d="M27 26 Q38 17 52 17" stroke="#d6ab8f" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/>
  <path d="M58 19 Q64 19 68 22" stroke="#d6ab8f" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
  ${aEye(37.5, 55, 6.8, 8.6)}${aEye(62.5, 55, 6.8, 8.6)}
  ${m}`;
}

// 手的共用描邊
const HAND = 'fill="url(#sp-skin-l)" stroke="#c98760" stroke-width="2.2" stroke-linejoin="round"';

const SPRITES = {
  kid: spKid('smile'),
  kidBlow: spKid('blow'),

  bear: `
  <circle cx="21" cy="26" r="15" fill="#c48a58" stroke="#6b4226" stroke-width="2.2"/>
  <circle cx="79" cy="26" r="15" fill="#a8703f" stroke="#6b4226" stroke-width="2.2"/>
  <circle cx="21" cy="27" r="7.5" fill="#ffd1b8"/><circle cx="79" cy="27" r="7.5" fill="#f2b99c"/>
  <ellipse cx="50" cy="56" rx="40" ry="37" fill="#c48a58" stroke="#6b4226" stroke-width="2.2"/>
  <path d="M74 30 Q94 52 78 82 Q66 92 50 93 Q78 74 74 30Z" fill="#a8703f"/>
  <ellipse cx="50" cy="72" rx="16" ry="12" fill="#fff0de" stroke="#c49a74" stroke-width="1.6"/>
  <ellipse cx="50" cy="66" rx="6.5" ry="4.6" fill="#3a2418"/><ellipse cx="48" cy="64.6" rx="2.3" ry="1.3" fill="#fff" opacity=".8"/>
  <path d="M50 70.5 L50 73.5 M44.5 74 Q47.3 77.5 50 73.5 Q52.7 77.5 55.5 74" stroke="#3a2418" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  ${aEye(34, 54, 6.6, 7.8, 'sp-irisBrown', '#2a1810')}${aEye(66, 54, 6.6, 7.8, 'sp-irisBrown', '#2a1810')}
  ${blush(25, 67, 1.05)}${blush(75, 67, 1.05)}
  <path d="M26 34 Q36 24 50 23" stroke="#e7b98e" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>`,

  cat: `
  <path d="M13 46 L17 6 L45 27 Z" fill="#ffb54d" stroke="#c46a1c" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M87 46 L83 6 L55 27 Z" fill="#f2992f" stroke="#c46a1c" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M20 37 L22 17 L36 28 Z" fill="#ffc9d6"/><path d="M80 37 L78 17 L64 28 Z" fill="#f4b0c2"/>
  <ellipse cx="50" cy="58" rx="40" ry="35" fill="#ffb54d" stroke="#c46a1c" stroke-width="2.2"/>
  <path d="M74 31 Q94 54 78 82 Q66 92 50 93 Q78 74 74 31Z" fill="#f2992f"/>
  <path d="M40 25 Q43 31 41 36 M50 24 L50 34 M60 25 Q57 31 59 36" stroke="#d9771f" stroke-width="3.2" fill="none" stroke-linecap="round"/>
  <path d="M13 56 Q20 54 24 58 M87 56 Q80 54 76 58" stroke="#d9771f" stroke-width="3" fill="none" stroke-linecap="round"/>
  <ellipse cx="50" cy="73" rx="17" ry="11" fill="#fff4e4"/>
  ${aEye(35, 56, 7, 8.6, 'sp-irisCat', '#2b2238')}${aEye(65, 56, 7, 8.6, 'sp-irisCat', '#2b2238')}
  <path d="M47.2 67 L52.8 67 L50 70 Z" fill="#ff6b8a" stroke="#d94a6b" stroke-width="1" stroke-linejoin="round"/>
  <path d="M44 72 Q47 75.5 50 72 Q53 75.5 56 72 M50 70 L50 72" stroke="#5a2a2a" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M8 66 L26 68 M9 74 L26 72 M92 66 L74 68 M91 74 L74 72" stroke="#b5641c" stroke-width="1.5" stroke-linecap="round"/>
  ${blush(25, 68)}${blush(75, 68)}
  <path d="M24 40 Q34 30 48 29" stroke="#ffe0b0" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>`,

  egg: `
  <path d="M50 5 C73 5 87 42 87 61 C87 84 71 96 50 96 C29 96 13 84 13 61 C13 42 27 5 50 5Z" fill="url(#sp-egg)" stroke="#b9875e" stroke-width="2"/>
  <circle cx="62" cy="40" r="1.4" fill="#c89a72" opacity=".6"/><circle cx="69" cy="58" r="1.1" fill="#c89a72" opacity=".6"/><circle cx="57" cy="74" r="1.3" fill="#c89a72" opacity=".55"/><circle cx="38" cy="66" r="1" fill="#c89a72" opacity=".45"/>
  <ellipse cx="36" cy="32" rx="8" ry="13" fill="#fff" opacity=".7" transform="rotate(20 36 32)"/>
  <ellipse cx="33" cy="26" rx="3" ry="4.5" fill="#fff" transform="rotate(20 33 26)"/>
  <path d="M76 66 Q74 84 56 90" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".45"/>
  ${kFace(50, 62, 1.1)}`,

  salt: `
  <path d="M24 34 L76 34 L72 92 Q71 96 66 96 L34 96 Q29 96 28 92 Z" fill="url(#sp-glass)" stroke="#8aa6c4" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M26.5 58 L73.5 58 L72 92 Q71 96 66 96 L34 96 Q29 96 28 92 Z" fill="#f8fbff" stroke="none"/>
  <path d="M26.5 58 Q50 53 73.5 58" fill="#ffffff" stroke="#dbe6f2" stroke-width="1.5"/>
  <g fill="#d5e1ee"><circle cx="38" cy="70" r="1.3"/><circle cx="55" cy="66" r="1.2"/><circle cx="63" cy="80" r="1.4"/><circle cx="44" cy="85" r="1.2"/><circle cx="50" cy="76" r="1"/></g>
  <path d="M30 40 L32 88" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/>
  <path d="M68 42 L66 86" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity=".5"/>
  <path d="M22 34 Q22 14 50 12 Q78 14 78 34 Z" fill="url(#sp-metal)" stroke="#6f7d92" stroke-width="2.2" stroke-linejoin="round"/>
  <rect x="20" y="31" width="60" height="7" rx="3.5" fill="url(#sp-metal)" stroke="#6f7d92" stroke-width="2"/>
  <g fill="#55627a"><circle cx="40" cy="21" r="2"/><circle cx="50" cy="18" r="2"/><circle cx="60" cy="21" r="2"/><circle cx="45" cy="27" r="2"/><circle cx="55" cy="27" r="2"/></g>
  <path d="M30 26 Q34 17 46 15" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".9"/>`,

  spoon: `
  <g transform="rotate(-45 50 50)">
    <rect x="45" y="44" width="10" height="54" rx="5" fill="url(#sp-metal)" stroke="#6f7d92" stroke-width="2"/>
    <ellipse cx="50" cy="24" rx="17" ry="22" fill="url(#sp-metal)" stroke="#6f7d92" stroke-width="2"/>
    <ellipse cx="51" cy="26" rx="11" ry="15" fill="#aeb9c9" opacity=".55"/>
    <ellipse cx="44" cy="17" rx="4" ry="8" fill="#fff" opacity=".9"/>
    <path d="M47.5 52 L47.5 90" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".85"/>
  </g>`,

  soap: `
  <path d="M30 40 Q30 32 38 32 L62 32 Q70 32 70 40 L72 88 Q72 96 64 96 L36 96 Q28 96 28 88 Z" fill="url(#sp-teal)" stroke="#0e6f62" stroke-width="2.2"/>
  <rect x="41" y="20" width="18" height="13" rx="3" fill="#eef3f8" stroke="#7d8a9e" stroke-width="2"/>
  <rect x="47" y="8" width="6" height="13" rx="2" fill="url(#sp-metal)" stroke="#6f7d92" stroke-width="1.6"/>
  <path d="M36 6 L60 6 Q64 6 64 10 L64 12 L36 12 Q30 12 30 9 Q30 6 36 6Z" fill="#f5f8fc" stroke="#7d8a9e" stroke-width="2" stroke-linejoin="round"/>
  <rect x="36" y="52" width="28" height="28" rx="7" fill="#ffffff" opacity=".92"/>
  <path d="M50 57 Q57 66 57 70 A7 7 0 0 1 43 70 Q43 66 50 57Z" fill="url(#sp-water)"/>
  <path d="M34 40 L34.5 86" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>
  <ellipse cx="44" cy="38" rx="8" ry="2.5" fill="#fff" opacity=".45"/>`,

  pointDown: `
  <g transform="rotate(180 50 50)">
  <rect x="30" y="4" width="15" height="54" rx="7.5" ${HAND}/>
  <path d="M28 56 Q28 44 40 44 L66 44 Q76 44 76 56 L76 72 Q76 94 52 94 Q28 94 28 72 Z" ${HAND}/>
  <rect x="44" y="40" width="12" height="17" rx="6" ${HAND}/>
  <rect x="55" y="42" width="11.5" height="17" rx="5.75" ${HAND}/>
  <rect x="65.5" y="46" width="10.5" height="15" rx="5.25" ${HAND}/>
  <path d="M30 70 Q40 58 58 62 Q64 64 60 70 Q50 74 36 78" ${HAND}/>
  <ellipse cx="37.5" cy="10" rx="4.5" ry="4" fill="#ffe9de" stroke="#d6a080" stroke-width="1.2"/>
  <path d="M34 18 L34 48" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".5"/>
  </g>`,

  hand: `
  <path d="M30 58 Q14 46 16 40 Q19 34 27 40 L34 48 Z" ${HAND}/>
  <rect x="31" y="14" width="11" height="46" rx="5.5" ${HAND}/>
  <rect x="43" y="7" width="11" height="52" rx="5.5" ${HAND}/>
  <rect x="55" y="10" width="11" height="50" rx="5.5" ${HAND}/>
  <rect x="67" y="20" width="10" height="42" rx="5" ${HAND}/>
  <path d="M28 52 Q28 46 34 46 L72 46 Q79 46 79 54 L77 76 Q74 96 52 96 Q32 96 29 78 Z" ${HAND}/>
  <path d="M40 62 Q50 70 62 62" stroke="#d6956c" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>
  <path d="M35 20 L35 44 M47 13 L47 42" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".55"/>`,

  fist: `
  <path d="M18 40 Q18 24 34 24 L70 24 Q84 24 84 40 L84 66 Q84 90 58 92 L42 92 Q18 90 18 66 Z" ${HAND}/>
  <path d="M36 24 L36 44 M52 24 L52 44 M68 24 L68 44" stroke="#c98760" stroke-width="2" stroke-linecap="round"/>
  <path d="M18 50 Q34 44 60 52 Q68 56 62 62 Q52 66 30 62" ${HAND}/>
  <path d="M26 32 Q30 27 38 27" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".6"/>
  <path d="M80 44 Q82 66 70 84" stroke="#c98760" stroke-width="2" fill="none" opacity=".35"/>`,

  drop: `
  <path d="M50 6 C50 6 82 46 82 66 A32 32 0 0 1 18 66 C18 46 50 6 50 6Z" fill="url(#sp-water)" stroke="#1f63b5" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M33 58 Q34 44 44 32" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/>
  <circle cx="34" cy="70" r="3" fill="#fff" opacity=".85"/>
  <path d="M70 72 Q66 86 52 90" stroke="#bfe6ff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/>
  ${kFace(50, 69, .82)}`,

  fire: `
  <ellipse cx="50" cy="66" rx="40" ry="32" fill="url(#sp-glow)"/>
  <path d="M50 4 Q58 26 72 34 Q86 46 84 66 Q82 92 50 96 Q18 92 16 66 Q15 48 30 36 Q30 48 38 52 Q34 28 50 4Z" fill="url(#sp-fire-o)" stroke="#c22d16" stroke-width="2" stroke-linejoin="round"/>
  <path d="M50 38 Q56 52 66 58 Q72 66 70 76 Q68 90 50 92 Q32 90 30 76 Q30 64 40 58 Q42 66 46 66 Q44 52 50 38Z" fill="url(#sp-fire-i)"/>
  <ellipse cx="50" cy="80" rx="9" ry="9" fill="#fffbe6" opacity=".85"/>`,

  heat: `
  <g fill="none" stroke-linecap="round">
    <path d="M28 88 Q18 74 28 60 Q38 46 28 30 Q22 20 28 10" stroke="#ffd8b0" stroke-width="12" opacity=".5"/>
    <path d="M50 92 Q40 78 50 62 Q60 48 50 32 Q44 22 50 8" stroke="#ffd8b0" stroke-width="12" opacity=".5"/>
    <path d="M72 88 Q62 74 72 60 Q82 46 72 30 Q66 20 72 10" stroke="#ffd8b0" stroke-width="12" opacity=".5"/>
    <path d="M28 88 Q18 74 28 60 Q38 46 28 30 Q22 20 28 10" stroke="url(#sp-heat)" stroke-width="6.5"/>
    <path d="M50 92 Q40 78 50 62 Q60 48 50 32 Q44 22 50 8" stroke="url(#sp-heat)" stroke-width="6.5"/>
    <path d="M72 88 Q62 74 72 60 Q82 46 72 30 Q66 20 72 10" stroke="url(#sp-heat)" stroke-width="6.5"/>
  </g>`,

  ice: `
  <path d="M50 10 L88 28 L50 46 L12 28 Z" fill="url(#sp-ice-top)" stroke="#5aa6d8" stroke-width="2" stroke-linejoin="round"/>
  <path d="M12 28 L50 46 L50 92 L12 72 Z" fill="url(#sp-ice-l)" stroke="#5aa6d8" stroke-width="2" stroke-linejoin="round"/>
  <path d="M88 28 L50 46 L50 92 L88 72 Z" fill="url(#sp-ice-r)" stroke="#3f8cc4" stroke-width="2" stroke-linejoin="round"/>
  <path d="M18 34 L18 64" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".85"/>
  <path d="M30 24 L52 16" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9"/>
  <path d="M24 52 L40 60 M60 56 L78 48" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".5"/>
  <path d="M50 46 L50 92" stroke="#ffffff" stroke-width="1.5" opacity=".7"/>
  ${kFace(31, 64, .62)}`,

  snow: `
  <g stroke-linecap="round" fill="none">
    ${[0, 60, 120, 180, 240, 300].map(a => `<g transform="rotate(${a} 50 50)"><path d="M50 50 L50 8 M50 22 L40 14 M50 22 L60 14 M50 34 L42 28 M50 34 L58 28" stroke="#5aa6d8" stroke-width="7"/><path d="M50 50 L50 8 M50 22 L40 14 M50 22 L60 14 M50 34 L42 28 M50 34 L58 28" stroke="#e8f7ff" stroke-width="3.2"/></g>`).join('')}
  </g>
  <circle cx="50" cy="50" r="7" fill="#e8f7ff" stroke="#5aa6d8" stroke-width="2.5"/>`,

  sun: `
  <circle cx="50" cy="50" r="48" fill="url(#sp-glow)"/>
  <g fill="#ffb627" stroke="#f08c00" stroke-width="1.5" stroke-linejoin="round">
    ${Array.from({ length: 12 }, (_, i) => `<path d="M50 3 L55 17 L45 17 Z" transform="rotate(${i * 30} 50 50)"/>`).join('')}
  </g>
  <circle cx="50" cy="50" r="27" fill="url(#sp-sun)" stroke="#f08c00" stroke-width="2.2"/>
  <ellipse cx="41" cy="40" rx="8" ry="5" fill="#fff" opacity=".6" transform="rotate(-30 41 40)"/>
  ${kFace(50, 52, .95)}`,

  moon: `
  <circle cx="50" cy="50" r="46" fill="url(#sp-glow)" opacity=".6"/>
  <path d="M60 10 A40 40 0 1 0 88 66 A32 32 0 1 1 60 10Z" fill="url(#sp-moon)" stroke="#d9a21b" stroke-width="2.2" stroke-linejoin="round"/>
  <circle cx="34" cy="60" r="5" fill="#eebc3e" opacity=".55"/><circle cx="46" cy="78" r="3.5" fill="#eebc3e" opacity=".5"/><circle cx="28" cy="40" r="3" fill="#eebc3e" opacity=".5"/>
  ${kFace(31, 56, .55)}`,

  tree: `
  <path d="M44 96 L46 60 L40 48 M54 60 L60 50" stroke="#6b3f1f" stroke-width="2" fill="none"/>
  <path d="M42 98 Q45 76 44 56 L56 56 Q55 76 58 98 Z" fill="url(#sp-wood)" stroke="#5b3416" stroke-width="2"/>
  <path d="M46 64 L46 92" stroke="#c8925e" stroke-width="2" stroke-linecap="round" opacity=".7"/>
  <circle cx="30" cy="48" r="20" fill="url(#sp-leaf)" stroke="#2a6b24" stroke-width="2"/>
  <circle cx="70" cy="48" r="20" fill="url(#sp-leaf)" stroke="#2a6b24" stroke-width="2"/>
  <circle cx="50" cy="56" r="22" fill="url(#sp-leaf)" stroke="#2a6b24" stroke-width="2"/>
  <circle cx="40" cy="28" r="20" fill="url(#sp-leaf)" stroke="#2a6b24" stroke-width="2"/>
  <circle cx="62" cy="30" r="21" fill="url(#sp-leaf)" stroke="#2a6b24" stroke-width="2"/>
  <ellipse cx="38" cy="20" rx="9" ry="4.5" fill="#d9ffb8" opacity=".55" transform="rotate(-20 38 20)"/>
  <circle cx="58" cy="44" r="3" fill="#d9ffb8" opacity=".5"/><circle cx="30" cy="44" r="2.5" fill="#d9ffb8" opacity=".5"/>`,

  house: `
  <rect x="68" y="18" width="10" height="20" fill="#b55a3c" stroke="#7a3522" stroke-width="2"/>
  <path d="M18 50 L18 92 L82 92 L82 50" fill="url(#sp-wall)" stroke="#b58553" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M8 54 L50 16 L92 54 L84 58 L50 28 L16 58 Z" fill="url(#sp-roof)" stroke="#8e2a1e" stroke-width="2.2" stroke-linejoin="round"/>
  <rect x="42" y="64" width="16" height="28" rx="2" fill="#a0612f" stroke="#6b3f1f" stroke-width="2"/>
  <circle cx="54" cy="79" r="1.6" fill="#ffd43b"/>
  <rect x="24" y="60" width="13" height="12" rx="1.5" fill="#bfe4ff" stroke="#6b8db5" stroke-width="2"/>
  <rect x="64" y="60" width="13" height="12" rx="1.5" fill="#bfe4ff" stroke="#6b8db5" stroke-width="2"/>
  <path d="M26 62 L30 62 M66 62 L70 62" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
  <path d="M78 54 L78 90" stroke="#d6a56d" stroke-width="5" opacity=".45"/>`,

  cloud: `
  <path d="M22 76 Q6 76 8 62 Q10 48 26 50 Q26 30 46 28 Q62 26 68 40 Q80 34 88 46 Q98 58 88 70 Q84 76 74 76 Z" fill="url(#sp-cloud)" stroke="#b9cbe2" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M30 44 Q34 34 46 33" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M18 72 Q50 80 86 70" stroke="#c3d3e8" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
  ${kFace(50, 57, .85)}`,

  boom: `
  <path d="M50 2 L60 30 L88 16 L72 42 L98 52 L70 60 L84 88 L56 72 L48 98 L40 72 L12 86 L28 60 L2 50 L28 40 L14 14 L42 30 Z" fill="url(#sp-boom)" stroke="#c92a2a" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M50 26 L56 42 L72 40 L60 52 L68 66 L52 60 L46 74 L42 58 L26 60 L38 48 L30 34 L44 40 Z" fill="#fff3bf" opacity=".85"/>`,

  wind: `
  <g fill="none" stroke-linecap="round">
    <path d="M8 38 L60 38 Q76 38 76 26 Q76 14 64 16 Q56 18 58 26" stroke="#9fb3cc" stroke-width="9"/>
    <path d="M8 56 L78 56 Q94 56 92 70 Q90 82 78 80 Q70 78 72 70" stroke="#9fb3cc" stroke-width="9"/>
    <path d="M20 74 L48 74" stroke="#9fb3cc" stroke-width="9"/>
    <path d="M8 38 L60 38 Q76 38 76 26 Q76 14 64 16 Q56 18 58 26" stroke="#f4f8ff" stroke-width="5"/>
    <path d="M8 56 L78 56 Q94 56 92 70 Q90 82 78 80 Q70 78 72 70" stroke="#f4f8ff" stroke-width="5"/>
    <path d="M20 74 L48 74" stroke="#f4f8ff" stroke-width="5"/>
  </g>`,

  flagRed: `
  <rect x="26" y="6" width="6" height="90" rx="3" fill="url(#sp-metal)" stroke="#6f7d92" stroke-width="1.5"/>
  <path d="M32 10 Q52 4 62 14 Q72 22 88 16 L80 36 L88 52 Q72 58 62 50 Q50 42 32 50 Z" fill="url(#sp-red)" stroke="#a51d1d" stroke-width="2" stroke-linejoin="round"/>
  <path d="M38 16 Q50 12 58 18" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".55"/>
  <circle cx="29" cy="6" r="4.5" fill="#ffd43b" stroke="#e0a800" stroke-width="1.5"/>`,

  flagCheck: `
  <rect x="16" y="6" width="6" height="90" rx="3" fill="url(#sp-metal)" stroke="#6f7d92" stroke-width="1.5"/>
  <path d="M22 10 Q42 2 58 12 Q74 22 92 12 L92 52 Q74 62 58 52 Q42 42 22 50 Z" fill="url(#sp-check)" stroke="#2b2d42" stroke-width="2" stroke-linejoin="round"/>
  <path d="M22 10 Q42 2 58 12 Q74 22 92 12 L92 52 Q74 62 58 52 Q42 42 22 50 Z" fill="url(#sp-shade-r)"/>
  <circle cx="19" cy="6" r="4.5" fill="#ffd43b" stroke="#e0a800" stroke-width="1.5"/>`,

  splat: `
  <ellipse cx="50" cy="80" rx="44" ry="12" fill="#1b2a4a" opacity=".12"/>
  <path d="M10 76 Q8 64 22 64 Q24 54 36 58 Q44 48 56 56 Q70 50 76 62 Q92 62 90 74 Q90 86 70 84 Q58 90 44 86 Q26 90 18 84 Q8 84 10 76Z" fill="#ffffff" stroke="#cbd6e4" stroke-width="2"/>
  <ellipse cx="48" cy="70" rx="15" ry="11" fill="url(#sp-yolk)" stroke="#d98b00" stroke-width="1.6"/>
  <ellipse cx="43" cy="66" rx="5" ry="3" fill="#fff" opacity=".75"/>
  <path d="M74 50 L86 44 L84 58 L78 54 Z" fill="url(#sp-egg)" stroke="#b9875e" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M16 54 L26 46 L30 58 L22 56 Z" fill="url(#sp-egg)" stroke="#b9875e" stroke-width="1.6" stroke-linejoin="round"/>`,

  sparkle: `
  <path d="M42 8 Q46 34 70 38 Q46 42 42 70 Q38 42 14 38 Q38 34 42 8Z" fill="url(#sp-star)" stroke="#e8890c" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M76 52 Q78 64 90 66 Q78 68 76 80 Q74 68 62 66 Q74 64 76 52Z" fill="url(#sp-star)" stroke="#e8890c" stroke-width="1.2" stroke-linejoin="round"/>
  <path d="M26 66 Q27 74 34 75 Q27 76 26 84 Q25 76 18 75 Q25 74 26 66Z" fill="url(#sp-star)" stroke="#e8890c" stroke-width="1" stroke-linejoin="round"/>
  <circle cx="40" cy="30" r="3" fill="#fff" opacity=".9"/>`,

  ant: `
  <g stroke="#24150e" stroke-width="3" stroke-linecap="round" fill="none">
    <path d="M40 58 L30 78 M48 60 L46 82 M56 58 L64 80 M40 54 L28 46 M56 54 L70 46"/>
    <path d="M78 44 Q86 30 96 32 M76 44 Q78 28 88 24"/>
  </g>
  <ellipse cx="22" cy="56" rx="17" ry="13" fill="url(#sp-ant)"/>
  <ellipse cx="49" cy="54" rx="11" ry="8" fill="url(#sp-ant)"/>
  <circle cx="72" cy="48" r="10" fill="url(#sp-ant)"/>
  <ellipse cx="17" cy="50" rx="6" ry="3" fill="#fff" opacity=".35"/><circle cx="69" cy="44" r="2.5" fill="#fff" opacity=".45"/>`,

  eye: `
  <path d="M6 52 Q50 4 94 52 Q50 96 6 52Z" fill="url(#sp-eyeball)" stroke="#3b3f5c" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="50" cy="52" r="20" fill="url(#sp-iris)" stroke="#173d70" stroke-width="2"/>
  <circle cx="50" cy="52" r="9" fill="#141824"/>
  <circle cx="43" cy="45" r="5" fill="#fff"/><circle cx="57" cy="58" r="2" fill="#fff" opacity=".8"/>
  <path d="M14 40 L8 32 M30 26 L26 16 M50 21 L50 10 M70 26 L74 16 M86 40 L92 32" stroke="#3b3f5c" stroke-width="3" stroke-linecap="round"/>`,

  brush: `
  <g transform="rotate(40 50 50)">
    <rect x="44" y="-4" width="12" height="56" rx="6" fill="url(#sp-wood)" stroke="#5b3416" stroke-width="2"/>
    <path d="M47 4 L47 46" stroke="#e0b07c" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>
    <rect x="42" y="50" width="16" height="14" rx="2" fill="url(#sp-metal)" stroke="#6f7d92" stroke-width="2"/>
    <path d="M42 64 L58 64 Q60 84 50 104 Q40 84 42 64Z" fill="#6b4a3a" stroke="#3b2418" stroke-width="2" stroke-linejoin="round"/>
    <path d="M45 68 Q46 82 49 94" stroke="#b08a72" stroke-width="2" fill="none" stroke-linecap="round"/>
  </g>`,

  note1: `
  <path d="M38 76 L38 14 Q60 18 70 34 Q62 28 46 28 L46 76" fill="url(#sp-note)" stroke="#4a2fb0" stroke-width="2.2" stroke-linejoin="round"/>
  <ellipse cx="32" cy="78" rx="14" ry="11" fill="url(#sp-note)" stroke="#4a2fb0" stroke-width="2.2" transform="rotate(-20 32 78)"/>
  <ellipse cx="27" cy="74" rx="4.5" ry="2.5" fill="#fff" opacity=".7" transform="rotate(-20 27 74)"/>`,

  note2: `
  <path d="M30 78 L30 22 L76 12 L76 68" fill="none" stroke="#4a2fb0" stroke-width="7" stroke-linejoin="round"/>
  <path d="M30 22 L76 12 L76 24 L30 34 Z" fill="url(#sp-note)" stroke="#4a2fb0" stroke-width="2" stroke-linejoin="round"/>
  <path d="M30 78 L30 22 M76 68 L76 12" stroke="#8f74ff" stroke-width="3"/>
  <ellipse cx="22" cy="80" rx="12" ry="9.5" fill="url(#sp-note)" stroke="#4a2fb0" stroke-width="2.2" transform="rotate(-20 22 80)"/>
  <ellipse cx="68" cy="70" rx="12" ry="9.5" fill="url(#sp-note)" stroke="#4a2fb0" stroke-width="2.2" transform="rotate(-20 68 70)"/>
  <ellipse cx="18" cy="77" rx="4" ry="2.2" fill="#fff" opacity=".7" transform="rotate(-20 18 77)"/>
  <ellipse cx="64" cy="67" rx="4" ry="2.2" fill="#fff" opacity=".7" transform="rotate(-20 64 67)"/>`,

  bottle: `
  <path d="M42 8 L58 8 L58 30 Q78 40 78 66 Q78 96 50 96 Q22 96 22 66 Q22 40 42 30 Z" fill="url(#sp-amber)" stroke="#7a4610" stroke-width="2.2" stroke-linejoin="round"/>
  <rect x="40" y="2" width="20" height="10" rx="3" fill="#c58a4a" stroke="#7a4610" stroke-width="2"/>
  <rect x="30" y="56" width="40" height="22" rx="5" fill="#fffaf0" stroke="#d9b98a" stroke-width="1.5"/>
  <path d="M38 67 L62 67" stroke="#c0392b" stroke-width="4" stroke-linecap="round"/>
  <path d="M31 46 Q27 62 30 84" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".65"/>
  <path d="M46 12 L46 30" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".6"/>`,

  candy: `
  <path d="M28 50 L6 32 L10 50 L6 68 Z" fill="#ff9fc0" stroke="#d6336c" stroke-width="2" stroke-linejoin="round"/>
  <path d="M72 50 L94 32 L90 50 L94 68 Z" fill="#ff9fc0" stroke="#d6336c" stroke-width="2" stroke-linejoin="round"/>
  <circle cx="50" cy="50" r="24" fill="url(#sp-candy)" stroke="#c2255c" stroke-width="2.2"/>
  <path d="M34 34 Q50 50 40 70 M52 27 Q66 46 58 73" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".75"/>
  <ellipse cx="42" cy="38" rx="6" ry="3.5" fill="#fff" opacity=".7" transform="rotate(-30 42 38)"/>
  ${kFace(50, 52, .75)}`,

  bubbles: `
  <circle cx="40" cy="58" r="30" fill="url(#sp-bubble)" stroke="#9cc3f0" stroke-width="1.5"/>
  <circle cx="74" cy="30" r="18" fill="url(#sp-bubble)" stroke="#9cc3f0" stroke-width="1.5"/>
  <circle cx="78" cy="74" r="12" fill="url(#sp-bubble)" stroke="#9cc3f0" stroke-width="1.5"/>
  <path d="M22 46 Q26 36 36 33" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M64 22 Q67 17 72 16" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
  <circle cx="72" cy="68" r="2.2" fill="#fff"/>`,
};

// 表情符號 → 插畫（沒有對應的維持原樣）
const SPRITE_MAP = {
  '🧒': 'kid', '😗': 'kidBlow', '🐻': 'bear', '🐱': 'cat', '🥚': 'egg', '🧂': 'salt', '🥄': 'spoon',
  '🧴': 'soap', '👇': 'pointDown', '✋': 'hand', '✊': 'fist', '💧': 'drop', '🔥': 'fire', '♨️': 'heat',
  '🧊': 'ice', '❄️': 'snow', '☀️': 'sun', '🌙': 'moon', '🌳': 'tree', '🏠': 'house', '☁️': 'cloud',
  '💥': 'boom', '💨': 'wind', '🚩': 'flagRed', '🏁': 'flagCheck', '🍳': 'splat', '✨': 'sparkle',
  '🐜': 'ant', '👁️': 'eye', '🖌️': 'brush', '🎵': 'note1', '🎶': 'note2', '🍶': 'bottle', '🍬': 'candy',
  '🫧': 'bubbles',
};

(function installSprites() {
  const symbols = Object.entries(SPRITES)
    .map(([id, body]) => `<symbol id="spr-${id}" viewBox="0 0 100 100" overflow="visible">${body}</symbol>`).join('');
  // 注意：不能用 display:none，否則漸層不會顯示
  const html = `<svg id="sprite-sheet" xmlns="http://www.w3.org/2000/svg" width="0" height="0" aria-hidden="true" focusable="false" style="position:absolute;width:0;height:0;overflow:hidden"><defs>${SPRITE_DEFS}</defs>${symbols}</svg>`;
  const put = () => document.body.insertAdjacentHTML('afterbegin', html);
  if (document.body) put(); else document.addEventListener('DOMContentLoaded', put);
})();

// 用插畫畫一個「表情符號」：保留舊的 text 介面（x/y 是中心點、font-size 是大小、textContent 可換圖）
function spriteUse(name, ch, x, y, size, parent, extra) {
  const XL = 'http://www.w3.org/1999/xlink';
  const u = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  const native = u.setAttribute.bind(u);
  const setHref = n => { native('href', '#spr-' + n); u.setAttributeNS(XL, 'xlink:href', '#spr-' + n); };
  let cx = +x, cy = +y, sz = +size, cur = ch;
  const place = () => { native('x', (cx - sz / 2).toFixed(1)); native('y', (cy - sz / 2).toFixed(1)); native('width', sz.toFixed(1)); native('height', sz.toFixed(1)); };
  u.setAttribute = (k, v) => {
    if (k === 'x') { cx = +v; place(); }
    else if (k === 'y') { cy = +v; place(); }
    else if (k === 'font-size') { sz = parseFloat(v); place(); }
    else native(k, v);
  };
  Object.defineProperty(u, 'textContent', {
    get: () => cur,
    set: v => { const n = SPRITE_MAP[v]; if (n) { cur = v; setHref(n); } },
  });
  setHref(name); place();
  native('class', 'emo spr');
  for (const [k, v] of Object.entries(extra || {})) {
    if (v === null || v === undefined) continue;
    if (k === 'style' && typeof v === 'object') Object.assign(u.style, v);
    else if (k.startsWith('on')) u.addEventListener(k.slice(2), v);
    else if (k !== 'text') u.setAttribute(k, v);
  }
  if (parent) parent.appendChild(u);
  return u;
}
