/* 喵博士科學實驗室 — 圖案與場景小零件 */
'use strict';

const Art = {
  // 喵博士：Q 版日系貓咪科學家（大頭、閃亮大眼、護目鏡推到額頭、小小實驗袍）
  mascot(opts = {}) {
    const coat = opts.coat || '#ffffff';
    const eye = (typeof aEye === 'function') ? aEye : () => '';
    const bl = (typeof blush === 'function') ? blush : () => '';
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="50" cy="96.5" rx="27" ry="3.6" fill="#28385a" opacity=".16"/>
      <path d="M74 86 Q92 84 90 68 Q89 60 83 62" stroke="#c46a1c" stroke-width="8.5" fill="none" stroke-linecap="round"/>
      <path d="M74 86 Q92 84 90 68 Q89 60 83 62" stroke="#ffb54d" stroke-width="5.5" fill="none" stroke-linecap="round"/>
      <path d="M30 96 Q28 76 38 70 L62 70 Q72 76 70 96 Z" fill="${coat}" stroke="#a9b8d0" stroke-width="2"/>
      <path d="M61 72 Q69 78 69 96 L60 96 Q62 84 61 72Z" fill="#dfe7f3"/>
      <path d="M50 72 L50 96" stroke="#a9b8d0" stroke-width="1.8"/>
      <path d="M42 70 L50 80 L58 70" fill="#ffe3cf" stroke="#a9b8d0" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M47 76 L50 80 L53 76 L50 74Z" fill="#ff6b8a"/>
      <rect x="54.5" y="84" width="9" height="7" rx="1.5" fill="#e8f0fb" stroke="#a9b8d0" stroke-width="1.2"/>
      <path d="M57 84 L57 79.5 M60 84 L60 78" stroke="#4dabf7" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="34.5" cy="88" rx="5.5" ry="4.5" fill="#ffc97a" stroke="#c46a1c" stroke-width="1.6"/>
      <path d="M15 32 L19 2 L43 20 Z" fill="#ffb54d" stroke="#c46a1c" stroke-width="2" stroke-linejoin="round"/>
      <path d="M85 32 L81 2 L57 20 Z" fill="#f2992f" stroke="#c46a1c" stroke-width="2" stroke-linejoin="round"/>
      <path d="M21 25 L22.5 11 L34 20 Z" fill="#ffc9d6"/><path d="M79 25 L77.5 11 L66 20 Z" fill="#f4b0c2"/>
      <ellipse cx="50" cy="44" rx="37" ry="30" fill="#ffb54d" stroke="#c46a1c" stroke-width="2"/>
      <path d="M72 20 Q92 42 78 66 Q68 74 52 74 Q80 56 72 20Z" fill="#f2992f"/>
      <path d="M13 46 Q19 44 23 48 M87 46 Q81 44 77 48" stroke="#d9771f" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <ellipse cx="50" cy="59" rx="16" ry="10.5" fill="#fff4e4"/>
      <path d="M17 26 Q50 12 83 26" stroke="#3b5bdb" stroke-width="6" fill="none" stroke-linecap="round"/>
      <circle cx="37" cy="20" r="9" fill="#cfe9ff" stroke="#3b5bdb" stroke-width="3"/>
      <circle cx="63" cy="20" r="9" fill="#cfe9ff" stroke="#3b5bdb" stroke-width="3"/>
      <path d="M32.5 16.5 Q35 13.5 39 14 M58.5 16.5 Q61 13.5 65 14" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M38 25 Q42 22 41 18 M64 25 Q68 22 67 18" stroke="#7fb8f0" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".8"/>
      ${eye(36, 44, 7.2, 8.8, 'sp-irisCat', '#2b2238')}${eye(64, 44, 7.2, 8.8, 'sp-irisCat', '#2b2238')}
      <path d="M47.3 54.5 L52.7 54.5 L50 57.4 Z" fill="#ff6b8a" stroke="#d94a6b" stroke-width="1" stroke-linejoin="round"/>
      <path class="mouth" d="M44.5 59.5 Q47.3 63.5 50 59.6 Q52.7 63.5 55.5 59.5" stroke="#5a2a2a" stroke-width="1.8" fill="#ff9fb2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M8 54 L24 56 M9 61 L24 60 M92 54 L76 56 M91 61 L76 60" stroke="#b5641c" stroke-width="1.4" stroke-linecap="round"/>
      ${bl(24, 56)}${bl(76, 56)}
      <ellipse cx="65.5" cy="88" rx="5.5" ry="4.5" fill="#f2b05c" stroke="#c46a1c" stroke-width="1.6"/>
    </svg>`;
  },

  // 實驗室背景：牆、窗、桌子
  room(svg, o = {}) {
    const wall = o.wall || ['#e9f4ff', '#d6eafc'];
    const g = S('g', { class: 'room' }, svg);
    const defs = S('defs', {}, g);
    const lg = S('linearGradient', { id: 'wallG', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    S('stop', { offset: 0, 'stop-color': wall[0] }, lg); S('stop', { offset: 1, 'stop-color': wall[1] }, lg);
    const tg = S('linearGradient', { id: 'tableG', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    S('stop', { offset: 0, 'stop-color': o.table || '#f3c98b' }, tg); S('stop', { offset: 1, 'stop-color': o.tableDark || '#d9a35e' }, tg);
    const wg = S('linearGradient', { id: 'waterG', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    S('stop', { offset: 0, 'stop-color': '#7cc6ff', 'stop-opacity': .85 }, wg); S('stop', { offset: 1, 'stop-color': '#3a8de0', 'stop-opacity': .9 }, wg);
    S('rect', { x: 0, y: 0, width: 800, height: 500, fill: 'url(#wallG)' }, g);
    // 左上方的主光：牆面柔和打亮
    const lightG = S('radialGradient', { id: 'wallLight', cx: .18, cy: 0, r: .9 }, defs);
    S('stop', { offset: 0, 'stop-color': '#ffffff', 'stop-opacity': o.dark ? .08 : .55 }, lightG);
    S('stop', { offset: 1, 'stop-color': '#ffffff', 'stop-opacity': 0 }, lightG);
    if (o.dark) S('rect', { x: 0, y: 0, width: 800, height: 500, fill: '#1d2240', opacity: o.dark }, g);
    S('rect', { x: 0, y: 0, width: 800, height: 500, fill: 'url(#wallLight)' }, g);
    // 牆上淡淡的實驗室磁磚（遠景：低對比）
    if (!o.plain) {
      const tile = S('pattern', { id: 'labTile', width: 64, height: 64, patternUnits: 'userSpaceOnUse' }, defs);
      S('path', { d: 'M64 0 L0 0 L0 64', fill: 'none', stroke: o.dark ? '#ffffff' : '#9cc0e4', 'stroke-width': 1.5 }, tile);
      S('rect', { x: 0, y: 0, width: 800, height: 500, fill: 'url(#labTile)', opacity: o.dark ? .05 : .22 }, g);
      const deco = S('g', { opacity: o.dark ? .12 : .4 }, g);
      for (let i = 0; i < 7; i++) {
        const cx = 60 + i * 115, cy = 40 + (i % 2) * 22;
        S('path', { d: `M${cx - 4} ${cy} L${cx} ${cy - 6} L${cx + 4} ${cy} L${cx} ${cy + 6} Z`, fill: ['#b8d8f5', '#ffd6e5', '#d3f9d8'][i % 3] }, deco);
      }
    }
    const tableY = o.tableY ?? 420;
    if (tableY < 500) {
      // 桌子和牆交界的陰影（AO）
      const ao = S('linearGradient', { id: 'tableAO', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
      S('stop', { offset: 0, 'stop-color': '#28385a', 'stop-opacity': 0 }, ao);
      S('stop', { offset: 1, 'stop-color': '#28385a', 'stop-opacity': o.dark ? .25 : .14 }, ao);
      S('rect', { x: 0, y: tableY - 34, width: 800, height: 34, fill: 'url(#tableAO)' }, g);
      S('rect', { x: 0, y: tableY, width: 800, height: 500 - tableY, fill: 'url(#tableG)' }, g);
      // 木紋（很淡）
      const grain = S('g', { stroke: '#a8743c', 'stroke-width': 2, fill: 'none', opacity: .16, 'stroke-linecap': 'round' }, g);
      for (let i = 0; i < 4; i++) {
        const yy = tableY + 16 + i * ((500 - tableY - 16) / 4);
        S('path', { d: `M${20 + i * 60} ${yy} Q${200 + i * 30} ${yy - 4} ${380 + i * 20} ${yy} T${760 - i * 40} ${yy}` }, grain);
      }
      S('rect', { x: 0, y: tableY, width: 800, height: 6, fill: '#fff', opacity: .45 }, g);
      S('rect', { x: 0, y: tableY + 6, width: 800, height: 3, fill: '#8a5a2b', opacity: .12 }, g);
    }
    return g;
  },

  // 透明玻璃杯，水位 0~1
  beaker(parent, x, y, w, h, o = {}) {
    const g = S('g', {}, parent);
    setPos(g, x, y);
    const id = 'clip' + Math.random().toString(36).slice(2, 8);
    const clip = S('clipPath', { id }, g);
    const r = o.round ?? 18;
    const shape = `M${-w / 2} ${-h} L${-w / 2} ${-r} Q${-w / 2} 0 ${-w / 2 + r} 0 L${w / 2 - r} 0 Q${w / 2} 0 ${w / 2} ${-r} L${w / 2} ${-h} Z`;
    S('path', { d: shape }, clip);
    if (o.shadow !== false) S('ellipse', { cx: 4, cy: 2, rx: w / 2 + 10, ry: 7, fill: '#28385a', opacity: .16 }, g);
    S('path', { d: shape, fill: 'url(#sp-glass)' }, g);
    const inner = S('g', { 'clip-path': `url(#${id})` }, g);
    const water = S('rect', { x: -w / 2 - 5, width: w + 10, y: 0, height: 0, fill: o.color || 'url(#waterG)' }, inner);
    const surf = S('ellipse', { cx: 0, cy: 0, rx: w / 2, ry: 5, fill: '#fff', opacity: .4 }, inner);
    const content = S('g', {}, inner); // 放進杯子裡（會被裁切）的東西
    // 玻璃的立體感：左亮右暗
    S('rect', { x: -w / 2, y: -h, width: w, height: h, fill: 'url(#sp-shade-r)', style: { pointerEvents: 'none' } }, inner);
    S('rect', { x: -w / 2, y: -10, width: w, height: 10, fill: '#ffffff', opacity: .28 }, inner);
    S('path', { d: shape, fill: 'none', stroke: '#8fb5dc', 'stroke-width': 5, 'stroke-linejoin': 'round' }, g);
    S('path', { d: shape, fill: 'none', stroke: '#ffffff', 'stroke-width': 1.6, 'stroke-linejoin': 'round', opacity: .7 }, g);
    S('path', { d: `M${-w / 2 + 10} ${-h + 14} L${-w / 2 + 10} ${-r - 6}`, stroke: '#fff', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: .85 }, g);
    S('path', { d: `M${-w / 2 + 20} ${-h + 20} L${-w / 2 + 20} ${-h * .45}`, stroke: '#fff', 'stroke-width': 2.5, 'stroke-linecap': 'round', opacity: .55 }, g);
    S('path', { d: `M${w / 2 - 7} ${-h + 18} L${w / 2 - 7} ${-r - 4}`, stroke: '#ffffff', 'stroke-width': 2, 'stroke-linecap': 'round', opacity: .45 }, g);
    // 刻度（讓器材更有科學感）
    if (o.ticks !== false && h > 90) {
      const tk = S('g', { stroke: '#6f93bd', 'stroke-width': 2, 'stroke-linecap': 'round', opacity: .5 }, g);
      for (let i = 1; i <= 4; i++) { const ty = -h * i / 5; S('line', { x1: w / 2 - 12 - (i % 2 ? 0 : 6), y1: ty, x2: w / 2 - 22, y2: ty }, tk); }
    }
    if (o.rim !== false) {
      S('ellipse', { cx: 0, cy: -h, rx: w / 2 + 3, ry: 6, fill: 'none', stroke: '#8fb5dc', 'stroke-width': 4 }, g);
      S('path', { d: `M${-w / 2 + 4} ${-h - 3} Q${-w / 4} ${-h - 6.5} 0 ${-h - 6}`, stroke: '#fff', 'stroke-width': 2, fill: 'none', 'stroke-linecap': 'round', opacity: .8 }, g);
    }
    const api = {
      g, inner, content, w, h, level: 0,
      setLevel(l) {
        api.level = l; const top = -h * l;
        water.setAttribute('y', top); water.setAttribute('height', h * l + 5);
        surf.setAttribute('cy', top); surf.style.display = l > 0.01 ? '' : 'none';
      },
      setColor(c) { water.setAttribute('fill', c); },
      surfaceY() { return y - h * api.level; },
      water,
    };
    api.setLevel(o.level ?? 0.6);
    return api;
  },

  // 一小撮星星閃光
  sparkle(parent, x, y, n = 10, colors = ['#ffd43b', '#ff6b8a', '#4dabf7', '#51cf66']) {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, d = rand(40, 90);
      const s = E('✨', x, y, rand(18, 30), parent);
      s.style.pointerEvents = 'none';
      tween(700, t => { s.setAttribute('x', x + Math.cos(a) * d * t); s.setAttribute('y', y + Math.sin(a) * d * t); s.setAttribute('opacity', 1 - t); }, Ease.out)
        .then(() => s.remove());
    }
  },

  // 從 (x,y) 冒出泡泡
  bubbles(parent, x, y, n = 8, spread = 30, rise = 120, color = '#ffffff') {
    for (let i = 0; i < n; i++) {
      const c = S('circle', { cx: x + rand(-spread, spread), cy: y, r: rand(3, 8), fill: 'none', stroke: color, 'stroke-width': 2.5, opacity: .9 }, parent);
      const delay = rand(0, 500), cx0 = +c.getAttribute('cx'), r = rand(rise * .6, rise);
      setTimeout(() => {
        tween(900, t => { c.setAttribute('cy', y - r * t); c.setAttribute('cx', cx0 + Math.sin(t * 8) * 5); c.setAttribute('opacity', .9 * (1 - t)); }, Ease.out).then(() => c.remove());
      }, delay);
    }
  },

  // 會動的波浪水面（大水槽用）
  waterTank(parent, x, y, w, h, o = {}) {
    const g = S('g', {}, parent);
    S('rect', { x, y, width: w, height: h, rx: o.rx ?? 16, fill: o.color || 'url(#waterG)' }, g);
    const wave = S('path', { fill: '#bfe4ff', opacity: .7 }, g);
    const stop = loop((dt, el) => {
      let d = `M${x} ${y + 8}`;
      for (let i = 0; i <= 20; i++) { const px = x + (w * i) / 20; d += ` L${px.toFixed(1)} ${(y + Math.sin(el * 2 + i * .8) * 4).toFixed(1)}`; }
      d += ` L${x + w} ${y + 14} L${x} ${y + 14} Z`;
      wave.setAttribute('d', d);
    });
    if (o.glass) S('rect', { x: x - 4, y: y - (o.glassTop || 60), width: w + 8, height: h + (o.glassTop || 60) + 4, rx: 18, fill: 'none', stroke: '#9cc3e6', 'stroke-width': 6 }, g);
    return { g, stop, top: y };
  },

  // 標籤牌
  label(parent, str, x, y, o = {}) {
    const g = S('g', { style: { pointerEvents: 'none' } }, parent);
    const w = o.w || Math.max(60, str.length * (o.size || 20) + 20);
    S('rect', { x: x - w / 2, y: y - 17, width: w, height: 34, rx: 17, fill: o.bg || '#fff', stroke: o.stroke || '#d7e2f3', 'stroke-width': 3 }, g);
    T(str, x, y + 1, o.size || 20, g, { fill: o.color || '#2b2d42' });
    return g;
  },

  // 大大的箭頭（提示用）
  arrow(parent, x, y, dir = 'down') {
    const rot = { down: 0, up: 180, left: 90, right: -90 }[dir];
    const g = S('g', { style: { pointerEvents: 'none' } }, parent);
    S('path', { d: 'M-14 -30 L14 -30 L14 -6 L28 -6 L0 22 L-28 -6 L-14 -6 Z', fill: '#ffcf3f', stroke: '#e6a800', 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
    let alive = true;
    loop((dt, t) => { if (!alive || !g.isConnected) return false; setPos(g, x, y + Math.sin(t * 5) * 6, 1, rot); });
    g.kill = () => { alive = false; g.remove(); };
    return g;
  },

  // 簡單的太陽、月亮（時間經過）
  dayNight(parent, x, y) {
    const g = S('g', { style: { pointerEvents: 'none' } }, parent);
    const sky = S('rect', { x: x - 70, y: y - 45, width: 140, height: 90, rx: 18, fill: '#9fd3ff', stroke: '#fff', 'stroke-width': 5 }, g);
    const sun = E('☀️', x, y, 40, g);
    const day = T('第 1 天', x, y + 62, 22, g);
    return {
      g,
      async run(days, onDay) {
        for (let d = 1; d <= days; d++) {
          day.textContent = `第 ${d} 天`;
          await tween(500, t => { sky.setAttribute('fill', `rgb(${lerp(159, 40, t)},${lerp(211, 50, t)},${lerp(255, 110, t)})`); sun.setAttribute('y', y + t * 60); }, Ease.inOut);
          sun.textContent = '🌙'; sun.setAttribute('y', y);
          await wait(250);
          await tween(450, t => { sky.setAttribute('fill', `rgb(${lerp(40, 159, t)},${lerp(50, 211, t)},${lerp(110, 255, t)})`); }, Ease.inOut);
          sun.textContent = '☀️';
          onDay && onDay(d, days);
        }
      },
    };
  },

  // 統一的立體陰影：光從左上來，影子落在右下（藍灰色，不用純黑）
  depth(svg) {
    if (!svg || document.body.classList.contains('low-fx')) return;
    const root = svg.ownerSVGElement || svg;
    let defs = root.querySelector(':scope > defs.fx');
    if (!defs) {
      defs = S('defs', { class: 'fx' }, null);
      root.insertBefore(defs, root.firstChild);
      const f = S('filter', { id: 'fx-depth', x: '-20%', y: '-20%', width: '150%', height: '160%' }, defs);
      S('feDropShadow', { dx: 3, dy: 5, stdDeviation: 3.2, 'flood-color': '#28385a', 'flood-opacity': .2 }, f);
    }
    const big = 800 * 500 * .45;
    for (const el of [...svg.children]) {
      if (el.tagName === 'defs' || el.classList.contains('room') || el.classList.contains('no-depth') || el.hasAttribute('filter')) continue;
      let bb; try { bb = el.getBBox(); } catch (e) { continue; }
      if (!bb || !bb.width || !bb.height || bb.width * bb.height > big) continue;
      el.setAttribute('filter', 'url(#fx-depth)');
    }
  },
};

