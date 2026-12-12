/* 喵博士科學實驗室 — 圖案與場景小零件 */
'use strict';

const Art = {
  // 喵博士（穿實驗袍、戴護目鏡的貓）
  mascot(opts = {}) {
    const coat = opts.coat || '#ffffff';
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="50" cy="96" rx="28" ry="4" fill="rgba(0,0,0,.12)"/>
      <path d="M26 92 Q24 70 34 62 L66 62 Q76 70 74 92 Z" fill="${coat}" stroke="#c9d3e6" stroke-width="2"/>
      <path d="M50 64 L50 92" stroke="#c9d3e6" stroke-width="2"/>
      <circle cx="44" cy="74" r="2" fill="#9fb0cc"/><circle cx="44" cy="83" r="2" fill="#9fb0cc"/>
      <rect x="56" y="70" width="10" height="9" rx="2" fill="#dbe8ff" stroke="#9fb0cc"/>
      <path d="M58 70 L58 66 M61 70 L61 64 M64 70 L64 67" stroke="#ff6b8a" stroke-width="2" stroke-linecap="round"/>
      <path d="M24 26 L30 6 L44 20 Z" fill="#ffb347" stroke="#e08a1e" stroke-width="2" stroke-linejoin="round"/>
      <path d="M76 26 L70 6 L56 20 Z" fill="#ffb347" stroke="#e08a1e" stroke-width="2" stroke-linejoin="round"/>
      <path d="M29 22 L31 12 L38 19 Z" fill="#ffd9e0"/><path d="M71 22 L69 12 L62 19 Z" fill="#ffd9e0"/>
      <ellipse cx="50" cy="40" rx="30" ry="26" fill="#ffb347" stroke="#e08a1e" stroke-width="2"/>
      <path d="M40 16 Q44 22 42 28 M50 15 L50 26 M60 16 Q56 22 58 28" stroke="#e08a1e" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="50" cy="52" rx="18" ry="12" fill="#fff1dc"/>
      <rect x="25" y="29" width="50" height="17" rx="8" fill="rgba(160,220,255,.55)" stroke="#3f6fd1" stroke-width="3"/>
      <path d="M50 30 L50 45" stroke="#3f6fd1" stroke-width="3"/>
      <circle cx="38" cy="38" r="5" fill="#2b2d42"/><circle cx="62" cy="38" r="5" fill="#2b2d42"/>
      <circle cx="39.6" cy="36.2" r="1.8" fill="#fff"/><circle cx="63.6" cy="36.2" r="1.8" fill="#fff"/>
      <ellipse cx="50" cy="51" rx="3.2" ry="2.3" fill="#ff6b8a"/>
      <path class="mouth" d="M44 57 Q47 61 50 57 Q53 61 56 57" stroke="#2b2d42" stroke-width="2" fill="#ff9fb2" stroke-linecap="round"/>
      <path d="M22 50 L34 52 M22 56 L34 55 M78 50 L66 52 M78 56 L66 55" stroke="#c97a2a" stroke-width="1.5" stroke-linecap="round"/>
      <circle cx="31" cy="56" r="4" fill="#ff9fb2" opacity=".55"/><circle cx="69" cy="56" r="4" fill="#ff9fb2" opacity=".55"/>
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
    if (o.dark) S('rect', { x: 0, y: 0, width: 800, height: 500, fill: '#1d2240', opacity: o.dark }, g);
    // 牆上小裝飾
    if (!o.plain) {
      const deco = S('g', { opacity: o.dark ? .15 : .5 }, g);
      for (let i = 0; i < 7; i++) S('circle', { cx: 60 + i * 115, cy: 40 + (i % 2) * 22, r: 5, fill: '#b8d8f5' }, deco);
    }
    const tableY = o.tableY ?? 420;
    if (tableY < 500) {
      S('rect', { x: 0, y: tableY, width: 800, height: 500 - tableY, fill: 'url(#tableG)' }, g);
      S('rect', { x: 0, y: tableY, width: 800, height: 8, fill: '#fff', opacity: .35 }, g);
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
    S('path', { d: shape, fill: 'rgba(255,255,255,.35)' }, g);
    const inner = S('g', { 'clip-path': `url(#${id})` }, g);
    const water = S('rect', { x: -w / 2 - 5, width: w + 10, y: 0, height: 0, fill: o.color || 'url(#waterG)' }, inner);
    const surf = S('ellipse', { cx: 0, cy: 0, rx: w / 2, ry: 5, fill: '#fff', opacity: .35 }, inner);
    const content = S('g', {}, inner); // 放進杯子裡（會被裁切）的東西
    S('path', { d: shape, fill: 'none', stroke: '#9cc3e6', 'stroke-width': 5, 'stroke-linejoin': 'round' }, g);
    S('path', { d: `M${-w / 2 + 10} ${-h + 14} L${-w / 2 + 10} ${-r - 6}`, stroke: '#fff', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: .8 }, g);
    if (o.rim !== false) S('ellipse', { cx: 0, cy: -h, rx: w / 2 + 3, ry: 6, fill: 'none', stroke: '#9cc3e6', 'stroke-width': 4 }, g);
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
};
