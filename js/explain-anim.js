/* 🎬 解說動畫：每個實驗一段小動畫＋幾個關鍵詞，語音唸到關鍵詞時亮起來 */
'use strict';

const XA = {
  W: '#8fd0ff', WD: '#5aa9e6',
  cyc: (t, T) => (t % T) / T,
  seg: (p, a, b) => clamp((p - a) / (b - a), 0, 1),
  g: (p, a = {}) => S('g', a, p),
  put(p, ch, x, y, s) { const g = S('g', {}, p); E(ch, 0, 0, s, g); setPos(g, x, y); return g; },
  arrow(p, x1, y1, x2, y2, c = '#ff7a45', w = 5) {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 3 + w * 1.8;
    const g = S('g', {}, p);
    S('line', { x1, y1, x2: x2 - Math.cos(a) * h * .6, y2: y2 - Math.sin(a) * h * .6, stroke: c, 'stroke-width': w, 'stroke-linecap': 'round' }, g);
    S('path', { d: `M${x2} ${y2} L${x2 - h * Math.cos(a - .55)} ${y2 - h * Math.sin(a - .55)} L${x2 - h * Math.cos(a + .55)} ${y2 - h * Math.sin(a + .55)}Z`, fill: c, stroke: c, 'stroke-width': 2, 'stroke-linejoin': 'round' }, g);
    return g;
  },
  table(p, y = 214) { S('rect', { x: 0, y, width: 400, height: 240 - y, fill: '#f0c48a' }, p); S('rect', { x: 0, y, width: 400, height: 4, fill: '#ffe2b8' }, p); },
  glass(p, x, y, w, h, level, color) { return Art.beaker(p, x, y, w, h, { level, color: color || XA.W, ticks: false, round: 14 }); },
  op(el, v) { el.setAttribute('opacity', v.toFixed(2)); },
  waves(p, x, y, n = 3, c = '#7c5cff') { return Array.from({ length: n }, () => S('path', { d: '', stroke: c, 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }, p)); },
  setWaves(ws, x, y, t, dir = 1, spread = 30) {
    ws.forEach((w, i) => {
      const k = (t * 1.2 + i / ws.length) % 1, r = 12 + k * spread * 2;
      w.setAttribute('d', `M${x + dir * r * .6} ${y - r * .8} Q${x + dir * r} ${y} ${x + dir * r * .6} ${y + r * .8}`);
      XA.op(w, 1 - k);
    });
  },
};

const EXPLAIN_ANIM = {
  /* ---------- 💧 水 ---------- */
  'clay-boat': {
    keys: [['推開很多水', '推開'], '浮力'], life: '🚢',
    draw(g) {
      S('rect', { x: 20, y: 120, width: 360, height: 100, rx: 12, fill: XA.W }, g);
      S('rect', { x: 20, y: 120, width: 360, height: 8, fill: '#c9ecff' }, g);
      const ball = S('g', {}, g); S('circle', { r: 22, fill: '#ef7f64', stroke: '#b9503a', 'stroke-width': 3 }, ball); S('g', { html: kFace(0, 3, .8, 'o') }, ball);
      const bowl = S('g', {}, g);
      S('path', { d: 'M-60 -14 Q-56 22 0 24 Q56 22 60 -14 L48 -14 Q44 10 0 12 Q-44 10 -48 -14Z', fill: '#ef7f64', stroke: '#b9503a', 'stroke-width': 3, 'stroke-linejoin': 'round' }, bowl);
      S('g', { html: kFace(0, 15, .55) }, bowl);
      const push = S('ellipse', { cx: 280, cy: 132, rx: 70, ry: 18, fill: 'none', stroke: '#2f7de1', 'stroke-width': 3, 'stroke-dasharray': '6 6' }, g);
      const ups = [250, 280, 310].map(x => XA.arrow(g, x, 196, x, 166, '#2f7de1', 5));
      return t => {
        const p = XA.cyc(t, 4.5);
        const d = XA.seg(p, 0, .3);
        setPos(ball, 110, lerp(30, 188, Ease.in(d)) + (p > .3 ? 0 : 0));
        const b = XA.seg(p, 0, .3), bob = Math.sin(t * 3) * 2;
        setPos(bowl, 280, lerp(30, 120, Ease.out(b)) + (b >= 1 ? bob : 0));
        const a = XA.seg(p, .35, .55);
        XA.op(push, a); ups.forEach((u, i) => { XA.op(u, a * (.6 + .4 * Math.sin(t * 6 + i))); setPos(u, 0, -Math.sin(t * 4 + i) * 4); });
      };
    },
  },
  'salty-egg': {
    keys: [['鹽水更濃', '更濃'], '浮力'], life: '🌊',
    draw(g) {
      XA.table(g);
      const a = XA.glass(g, 110, 214, 120, 170, .8);
      const b = XA.glass(g, 290, 214, 120, 170, .8);
      const e1 = XA.put(g, '🥚', 110, 182, 50);
      const e2 = XA.put(g, '🥚', 290, 182, 50);
      const salt = XA.put(g, '🧂', 290, 18, 36);
      const grains = Array.from({ length: 10 }, (_, i) => S('rect', { width: 4, height: 4, rx: 1, fill: '#fff', stroke: '#c6d0de', 'stroke-width': 1 }, g));
      const ups = [270, 310].map(x => XA.arrow(g, x, 200, x, 170, '#2f7de1', 5));
      return t => {
        const p = XA.cyc(t, 5);
        const s = XA.seg(p, .05, .45);
        b.setColor(`rgb(${lerp(143, 120, s) | 0},${lerp(208, 190, s) | 0},${lerp(255, 245, s) | 0})`);
        grains.forEach((gr, i) => {
          const k = (t * 1.3 + i / 10) % 1;
          gr.setAttribute('x', 282 + (i % 5) * 4); gr.setAttribute('y', 34 + k * 120);
          XA.op(gr, p < .5 ? 1 - k * .7 : 0);
        });
        setPos(salt, 290 + Math.sin(t * 12) * (p < .5 ? 3 : 0), 18, 1, p < .5 ? 160 : 0);
        const r = XA.seg(p, .4, .7);
        setPos(e2, 290, lerp(182, 92, Ease.out(r)) + (r >= 1 ? Math.sin(t * 3) * 2 : 0));
        setPos(e1, 110, 182);
        ups.forEach((u, i) => { XA.op(u, r * (.6 + .4 * Math.sin(t * 6 + i))); });
      };
    },
  },
  'oil-water': {
    keys: [['油比水輕', '油比水輕'], ['抓油又抓水', '一隻手抓住油']], life: '🍽️',
    draw(g) {
      XA.table(g);
      const gl = XA.glass(g, 200, 214, 170, 180, .85);
      const oil = S('rect', { x: 118, y: 62, width: 164, height: 34, fill: '#ffd24d', opacity: .9 }, g);
      const drops = Array.from({ length: 9 }, () => {
        const d = S('g', {}, g);
        S('circle', { r: 9, fill: '#ffd24d', stroke: '#e0a800', 'stroke-width': 2 }, d);
        for (let i = 0; i < 6; i++) {
          const a = i / 6 * Math.PI * 2;
          S('line', { x1: Math.cos(a) * 10, y1: Math.sin(a) * 10, x2: Math.cos(a) * 17, y2: Math.sin(a) * 17, stroke: '#2fb7a0', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, d);
          S('circle', { cx: Math.cos(a) * 18, cy: Math.sin(a) * 18, r: 2.6, fill: '#2fb7a0' }, d);
        }
        return d;
      });
      const soap = XA.put(g, '🧴', 330, 40, 42);
      return t => {
        const p = XA.cyc(t, 6);
        const m = XA.seg(p, .3, .6);
        XA.op(oil, 1 - m);
        setPos(soap, 330, 40, 1, p > .2 && p < .35 ? -30 : 0);
        drops.forEach((d, i) => {
          const tx = 140 + (i % 3) * 60 + Math.sin(t * 1.5 + i) * 8, ty = 110 + Math.floor(i / 3) * 30 + Math.cos(t * 1.3 + i) * 6;
          setPos(d, lerp(150 + i * 12, tx, m), lerp(78, ty, m), lerp(.6, 1, m));
          XA.op(d, m);
        });
      };
    },
  },
  'pepper': {
    keys: ['表面張力', ['水面變鬆', '鬆鬆的'], ['往外拉', '往外拉']], life: '🦟',
    draw(g) {
      S('ellipse', { cx: 200, cy: 126, rx: 170, ry: 100, fill: '#fff', stroke: '#d7e2f3', 'stroke-width': 6 }, g);
      S('ellipse', { cx: 200, cy: 126, rx: 156, ry: 88, fill: XA.W }, g);
      const net = S('g', { stroke: '#fff', 'stroke-width': 1.5, opacity: .6, fill: 'none' }, g);
      const rings = [20, 45, 70].map(r => S('ellipse', { cx: 200, cy: 126, rx: r * 1.7, ry: r }, net));
      const dots = Array.from({ length: 46 }, (_, i) => {
        const a = i * 2.4, r = 10 + (i * 37 % 60);
        return { a, r, el: S('circle', { r: 3, fill: '#3a2e2a' }, g) };
      });
      const outs = [0, 1, 2, 3, 4, 5].map(i => { const a = i / 6 * Math.PI * 2; return XA.arrow(g, 200 + Math.cos(a) * 60, 126 + Math.sin(a) * 34, 200 + Math.cos(a) * 110, 126 + Math.sin(a) * 62, '#ff7a45', 4); });
      const finger = XA.put(g, '👇', 200, 70, 50);
      return t => {
        const p = XA.cyc(t, 5);
        const f = XA.seg(p, .15, .3), o = XA.seg(p, .3, .7);
        setPos(finger, 200, lerp(20, 98, f));
        XA.op(finger, p < .85 ? 1 : 0);
        rings.forEach((r, i) => r.setAttribute('stroke-dasharray', o > 0 && i === 0 ? '4 6' : 'none'));
        dots.forEach(d => {
          const r = lerp(d.r, 64 + d.r * .4, Ease.out(o));
          d.el.setAttribute('cx', 200 + Math.cos(d.a) * r * 1.7); d.el.setAttribute('cy', 126 + Math.sin(d.a) * r);
        });
        outs.forEach(a => XA.op(a, o > 0 && o < 1 ? .9 : 0));
      };
    },
  },
  'dry-tissue': {
    keys: ['空氣', ['佔住位置', '佔住位置'], ['保護罩', '保護罩']], life: '🔔',
    draw(g) {
      S('rect', { x: 60, y: 90, width: 280, height: 140, rx: 12, fill: XA.W }, g);
      const cup = S('g', {}, g);
      const air = S('rect', { x: -40, y: -96, width: 80, height: 70, fill: '#ffffff', opacity: .7 }, cup);
      S('path', { d: 'M-44 -100 L-38 0 L38 0 L44 -100', fill: 'none', stroke: '#9fc3e8', 'stroke-width': 5, 'stroke-linejoin': 'round' }, cup);
      S('path', { d: 'M-34 -96 L34 -96 L30 -78 Q20 -72 10 -80 Q0 -72 -10 -80 Q-20 -72 -30 -78Z', fill: '#fff', stroke: '#c9d3e6', 'stroke-width': 2 }, cup);
      const bubbles = [-18, 0, 18].map(x => S('circle', { cx: x, cy: -50, r: 7, fill: 'none', stroke: '#2f7de1', 'stroke-width': 2.5 }, cup));
      const inWater = S('rect', { x: -38, y: -20, width: 76, height: 20, fill: XA.W }, cup);
      const pushes = [-1, 1].map(s => XA.arrow(g, 200 + s * 90, 200, 200 + s * 48, 200, '#2f7de1', 5));
      const shield = S('path', { d: 'M150 196 Q200 170 250 196', stroke: '#ffd43b', 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' }, g);
      return t => {
        const p = XA.cyc(t, 5);
        const d = XA.seg(p, .05, .35), u = XA.seg(p, .8, 1);
        const y = lerp(lerp(60, 214, Ease.inOut(d)), 60, u);
        setPos(cup, 200, y);
        const under = clamp((y - 90) / 124, 0, 1);
        inWater.setAttribute('height', 20 * under); inWater.setAttribute('y', -20 * under);
        bubbles.forEach((b, i) => b.setAttribute('cy', -40 - Math.sin(t * 3 + i) * 10));
        pushes.forEach(a => XA.op(a, under > .9 ? .5 + .5 * Math.sin(t * 6) : 0));
        XA.op(shield, under > .9 ? .9 : 0); shield.setAttribute('transform', `translate(0 ${y - 214})`);
      };
    },
  },
  'rain-cup': {
    keys: ['水蒸氣', ['碰到冰盤子', '冰冰的盤子'], ['變回水滴', '變回']], life: '🌧️',
    draw(g) {
      XA.table(g);
      XA.put(g, '🔥', 200, 206, 40);
      S('path', { d: 'M110 120 L120 190 L280 190 L290 120Z', fill: '#9aa6b8', stroke: '#6f7a8a', 'stroke-width': 4, 'stroke-linejoin': 'round' }, g);
      S('rect', { x: 118, y: 140, width: 164, height: 44, fill: XA.W, opacity: .8 }, g);
      S('rect', { x: 96, y: 52, width: 208, height: 16, rx: 8, fill: '#bfe6ff', stroke: '#7cb8e6', 'stroke-width': 3 }, g);
      XA.put(g, '❄️', 316, 60, 26);
      const steam = Array.from({ length: 8 }, () => S('circle', { r: 5, fill: '#fff', opacity: .8 }, g));
      const drops = [140, 180, 220, 260].map(() => S('g', {}, g));
      drops.forEach(d => E('💧', 0, 0, 20, d));
      return t => {
        steam.forEach((s, i) => {
          const k = (t * .6 + i / 8) % 1;
          s.setAttribute('cx', 130 + (i * 23) % 140 + Math.sin(t * 3 + i) * 6); s.setAttribute('cy', 136 - k * 64); s.setAttribute('r', 4 + k * 5);
          XA.op(s, .85 * (1 - k * .6));
        });
        drops.forEach((d, i) => {
          const k = (t * .35 + i * .27) % 1;
          const grow = XA.seg(k, 0, .6), fall = XA.seg(k, .6, 1);
          setPos(d, 140 + i * 40, 78 + Ease.in(fall) * 60, .4 + grow * .6);
          XA.op(d, fall < 1 ? 1 : 0);
        });
      };
    },
  },
  /* ---------- 🌈 光 ---------- */
  'mix-green': {
    keys: ['三原色', ['黃＋藍＝綠', '黃色加藍色'], ['紅＋黃＝橘', '紅色加黃色'], ['紅＋藍＝紫', '紅色加藍色']], life: '🎨',
    draw(g) {
      const pairs = [['#ffd43b', '#3b82f6', '#3cc46a'], ['#f03e3e', '#ffd43b', '#ff922b'], ['#f03e3e', '#3b82f6', '#9b5de5']];
      const blob = c => { const b = S('g', {}, g); S('circle', { r: 34, fill: c, stroke: '#fff', 'stroke-width': 5 }, b); S('circle', { cx: -11, cy: -12, r: 9, fill: '#fff', opacity: .45 }, b); return b; };
      const A = blob('#fff'), B = blob('#fff'), C = blob('#fff');
      const plus = T('＋', 200, 120, 34, g, { fill: '#6a6f8e' });
      return t => {
        const i = Math.floor(t / 3) % 3, p = XA.cyc(t, 3), [a, b, c] = pairs[i];
        A.firstChild.setAttribute('fill', a); B.firstChild.setAttribute('fill', b); C.firstChild.setAttribute('fill', c);
        const m = XA.seg(p, .35, .6);
        setPos(A, lerp(110, 200, Ease.inOut(m)), 120, 1 - m * .3);
        setPos(B, lerp(290, 200, Ease.inOut(m)), 120, 1 - m * .3);
        setPos(C, 200, 120, Ease.back(XA.seg(p, .55, .8)) * 1.3);
        XA.op(C, p > .55 ? 1 : 0); XA.op(plus, 1 - m);
      };
    },
  },
  'prism': {
    keys: ['白光', '轉彎', '彩虹'], life: '🌈',
    draw(g) {
      S('rect', { width: 400, height: 240, rx: 18, fill: '#2b3150' }, g);
      const beam = S('line', { x1: 20, y1: 150, x2: 170, y2: 120, stroke: '#fff', 'stroke-width': 8, 'stroke-linecap': 'round' }, g);
      S('path', { d: 'M200 50 L140 170 L260 170Z', fill: 'rgba(190,230,255,.35)', stroke: '#cdeeff', 'stroke-width': 4, 'stroke-linejoin': 'round' }, g);
      const cols = ['#ff4d4d', '#ff9f43', '#ffd43b', '#51cf66', '#4dabf7', '#5c7cfa', '#b197fc'];
      const rays = cols.map((c, i) => S('line', { x1: 228, y1: 126, x2: 390, y2: 120 + i * 16, stroke: c, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-dasharray': 200, 'stroke-dashoffset': 200 }, g));
      beam.setAttribute('stroke-dasharray', 170);
      return t => {
        const p = XA.cyc(t, 4);
        beam.setAttribute('stroke-dashoffset', 170 * (1 - XA.seg(p, 0, .3)));
        const r = XA.seg(p, .3, .65);
        rays.forEach((ray, i) => ray.setAttribute('stroke-dashoffset', 200 * (1 - clamp(r * 1.2 - i * .03, 0, 1))));
      };
    },
  },
  'shadow': {
    keys: [['光走直線', '直線'], '影子', ['靠近光，影子變大', '越近']], life: '🐶',
    draw(g) {
      S('rect', { width: 400, height: 240, rx: 18, fill: '#3b4466' }, g);
      S('rect', { x: 340, y: 10, width: 46, height: 220, rx: 8, fill: '#f4ead2' }, g);
      XA.put(g, '🔦', 40, 120, 46);
      const beamTop = S('line', { x1: 58, y1: 120, stroke: '#ffe38a', 'stroke-width': 2, 'stroke-dasharray': '5 5' }, g);
      const beamBot = S('line', { x1: 58, y1: 120, stroke: '#ffe38a', 'stroke-width': 2, 'stroke-dasharray': '5 5' }, g);
      const shadow = S('ellipse', { cx: 360, cy: 120, rx: 14, fill: '#1d2238' }, g);
      const bunny = S('g', {}, g);
      S('ellipse', { cx: 0, cy: 8, rx: 14, ry: 16, fill: '#fff', stroke: '#c9d3e6', 'stroke-width': 2 }, bunny);
      S('ellipse', { cx: -6, cy: -16, rx: 5, ry: 13, fill: '#fff', stroke: '#c9d3e6', 'stroke-width': 2 }, bunny);
      S('ellipse', { cx: 6, cy: -16, rx: 5, ry: 13, fill: '#fff', stroke: '#c9d3e6', 'stroke-width': 2 }, bunny);
      S('g', { html: kFace(0, 6, .5) }, bunny);
      return t => {
        const p = (Math.sin(t * 1.1) + 1) / 2;
        const x = lerp(110, 300, p);
        setPos(bunny, x, 120);
        const half = 30 * (360 - 58) / (x - 58);
        shadow.setAttribute('ry', clamp(half, 20, 110));
        [beamTop, beamBot].forEach((b, i) => { b.setAttribute('x2', 340); b.setAttribute('y2', 120 + (i ? 1 : -1) * clamp(half, 20, 110)); });
      };
    },
  },
  'magnifier': {
    keys: ['凸透鏡', '轉彎', ['看起來更大', '還要大']], life: '🔬',
    draw(g) {
      const ant = XA.put(g, '🐜', 60, 120, 26);
      S('ellipse', { cx: 170, cy: 120, rx: 16, ry: 70, fill: 'rgba(190,230,255,.6)', stroke: '#7cb8e6', 'stroke-width': 4 }, g);
      const rays = [-50, -25, 0, 25, 50].map(dy => S('path', { d: `M70 ${120 + dy * .3} L170 ${120 + dy} L330 ${120 - dy * .9}`, stroke: '#ffb703', 'stroke-width': 3, fill: 'none', 'stroke-dasharray': 300, 'stroke-dashoffset': 300 }, g));
      const eye = XA.put(g, '👁️', 360, 120, 40);
      const big = XA.put(g, '🐜', 60, 120, 26); big.setAttribute('opacity', 0);
      return t => {
        const p = XA.cyc(t, 4.5);
        const r = XA.seg(p, 0, .4);
        rays.forEach(ray => ray.setAttribute('stroke-dashoffset', 300 * (1 - r)));
        const b = XA.seg(p, .45, .7);
        setPos(big, lerp(60, 90, b), 120, lerp(1, 3.2, Ease.back(b)));
        XA.op(big, b * .55);
        setPos(ant, 60, 120);
      };
    },
  },
  /* ---------- 🧲 電與磁 ---------- */
  'magnet-fish': {
    keys: ['磁力', ['吸住鐵', '鐵做的']], life: '🧊',
    draw(g) {
      const mag = S('g', {}, g);
      S('path', { d: 'M-24 34 L-24 0 A24 24 0 0 1 24 0 L24 34', stroke: '#e63946', 'stroke-width': 18, fill: 'none' }, mag);
      S('rect', { x: -33, y: 26, width: 18, height: 14, fill: '#dde3ec' }, mag); S('rect', { x: 15, y: 26, width: 18, height: 14, fill: '#dde3ec' }, mag);
      setPos(mag, 200, 40);
      const lines = [40, 60, 80].map(r => S('path', { d: `M176 80 Q200 ${80 + r * 1.2} 224 80`, stroke: '#ff6b8a', 'stroke-width': 3, fill: 'none', 'stroke-dasharray': '6 8' }, g));
      const clip = S('g', {}, g);
      S('path', { d: 'M-18 -8 L18 -8 A7 7 0 0 1 18 6 L-12 6 A5 5 0 0 1 -12 -4 L14 -4', stroke: '#6f7a8a', 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' }, clip);
      const paper = S('g', {}, g);
      S('rect', { x: -22, y: -16, width: 44, height: 32, rx: 4, fill: '#fff4dc', stroke: '#d9b98a', 'stroke-width': 2 }, paper);
      S('g', { html: kFace(0, 0, .5) }, paper);
      setPos(paper, 300, 196);
      return t => {
        lines.forEach((l, i) => l.setAttribute('stroke-dashoffset', -t * 30 - i * 5));
        const p = XA.cyc(t, 3.5), k = XA.seg(p, .2, .5);
        setPos(clip, lerp(110, 200, Ease.in(k)), lerp(196, 118, Ease.in(k)), 1, k * 20);
        setPos(paper, 300, 196 + Math.sin(t * 2) * 2);
      };
    },
  },
  'static': {
    keys: ['摩擦', '靜電', ['吸起紙屑', '吸起來']], life: '🧥',
    draw(g) {
      const head = S('g', {}, g);
      S('circle', { cx: 80, cy: 150, r: 50, fill: '#ffe6d4', stroke: '#d98c6a', 'stroke-width': 3 }, head);
      S('path', { d: 'M30 150 A50 50 0 0 1 130 150 Q80 115 30 150Z', fill: '#6b4423' }, head);
      S('g', { html: `${aEye(64, 156, 7, 9)}${aEye(96, 156, 7, 9)}${blush(56, 172, 1)}${blush(104, 172, 1)}` }, head);
      const balloon = S('g', {}, g);
      S('ellipse', { rx: 34, ry: 40, fill: '#ff5d73', stroke: '#d63a52', 'stroke-width': 3 }, balloon);
      S('ellipse', { cx: -12, cy: -16, rx: 6, ry: 11, fill: '#fff', opacity: .45 }, balloon);
      const minus = Array.from({ length: 6 }, () => T('−', 0, 0, 20, g, { fill: '#2f7de1' }));
      const bits = Array.from({ length: 6 }, (_, i) => S('rect', { width: 10, height: 7, rx: 1.5, fill: ['#ff6b8a', '#ffd43b', '#4dabf7', '#51cf66'][i % 4] }, g));
      return t => {
        const p = XA.cyc(t, 6);
        const rub = p < .4, mv = XA.seg(p, .4, .6), lift = XA.seg(p, .65, .85);
        const bx = rub ? 80 + Math.sin(t * 14) * 26 : lerp(80, 300, Ease.inOut(mv)), by = rub ? 80 : lerp(80, 110, mv);
        setPos(balloon, bx, by);
        minus.forEach((m, i) => {
          const k = clamp(p / .4 * 1.2 - i * .12, 0, 1);
          m.setAttribute('x', lerp(60 + i * 8, bx - 15 + (i % 3) * 14, k)); m.setAttribute('y', lerp(112, by - 10 + Math.floor(i / 3) * 18, k));
          XA.op(m, k > 0 ? 1 : 0);
        });
        bits.forEach((b, i) => {
          const y0 = 206, y1 = by + 34 + (i % 2) * 6;
          b.setAttribute('x', 268 + i * 11); b.setAttribute('y', lerp(y0, y1, Ease.back(clamp(lift * 1.3 - i * .05, 0, 1))));
        });
      };
    },
  },
  'bulb': {
    keys: ['電路', ['連成一圈', '一整圈'], ['有缺口就不亮', '缺口']], life: '💡',
    draw(g) {
      const path = 'M80 180 L80 50 L320 50 L320 180 Z';
      S('path', { d: path, stroke: '#9c3a17', 'stroke-width': 12, fill: 'none', 'stroke-linejoin': 'round' }, g);
      S('path', { d: path, stroke: '#e05a2b', 'stroke-width': 7, fill: 'none', 'stroke-linejoin': 'round' }, g);
      const gap = S('rect', { x: 180, y: 172, width: 40, height: 18, fill: '#f4f9ff' }, g);
      const sw = S('line', { x1: 180, y1: 180, x2: 220, y2: 180, stroke: '#6f7a8a', 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
      S('rect', { x: 60, y: 90, width: 40, height: 64, rx: 8, fill: '#2b2d42' }, g); S('rect', { x: 60, y: 90, width: 40, height: 24, rx: 8, fill: '#f4b400' }, g);
      T('+', 80, 102, 18, g);
      const glow = S('circle', { cx: 200, cy: 50, r: 48, fill: '#ffe14d', opacity: 0 }, g);
      S('circle', { cx: 200, cy: 46, r: 24, fill: '#eef3fa', stroke: '#9fb0cc', 'stroke-width': 3 }, g);
      const fil = S('path', { d: 'M192 60 L192 44 L196 38 L200 44 L204 38 L208 44 L208 60', stroke: '#7a7f95', 'stroke-width': 2.5, fill: 'none' }, g);
      const dots = Array.from({ length: 14 }, () => S('circle', { r: 5, fill: '#ffd43b', stroke: '#e0a800', 'stroke-width': 1.5 }, g));
      const len = 2 * (240 + 130);
      const at = d => { d = ((d % len) + len) % len; if (d < 130) return [80, 180 - d]; d -= 130; if (d < 240) return [80 + d, 50]; d -= 240; if (d < 130) return [320, 50 + d]; d -= 130; return [320 - d, 180]; };
      return t => {
        const on = Math.floor(t / 3.5) % 2 === 0;
        sw.setAttribute('x2', on ? 220 : 214); sw.setAttribute('y2', on ? 180 : 156);
        XA.op(gap, on ? 0 : 1);
        XA.op(glow, on ? .5 + .15 * Math.sin(t * 8) : 0);
        fil.setAttribute('stroke', on ? '#ff9f1c' : '#7a7f95');
        dots.forEach((d, i) => { const [x, y] = at(i * len / 14 + (on ? t * 70 : 0)); d.setAttribute('cx', x); d.setAttribute('cy', y); XA.op(d, on ? 1 : .35); });
      };
    },
  },
  'conductor': {
    keys: ['導體', '絕緣體'], life: '🧤',
    draw(g) {
      const path = 'M80 190 L80 60 L320 60 L320 190 L230 190 M170 190 L80 190';
      S('path', { d: path, stroke: '#9c3a17', 'stroke-width': 12, fill: 'none', 'stroke-linejoin': 'round' }, g);
      S('path', { d: path, stroke: '#e05a2b', 'stroke-width': 7, fill: 'none', 'stroke-linejoin': 'round' }, g);
      S('rect', { x: 60, y: 100, width: 40, height: 64, rx: 8, fill: '#2b2d42' }, g); S('rect', { x: 60, y: 100, width: 40, height: 24, rx: 8, fill: '#f4b400' }, g);
      const glow = S('circle', { cx: 200, cy: 60, r: 46, fill: '#ffe14d', opacity: 0 }, g);
      S('circle', { cx: 200, cy: 56, r: 22, fill: '#eef3fa', stroke: '#9fb0cc', 'stroke-width': 3 }, g);
      const spoon = XA.put(g, '🥄', 200, 190, 52);
      const ruler = S('g', {}, g);
      S('rect', { x: -38, y: -8, width: 76, height: 16, rx: 3, fill: '#a5d8ff', stroke: '#4dabf7', 'stroke-width': 2 }, ruler);
      setPos(ruler, 200, 190);
      const ok = T('✔', 300, 120, 40, g, { fill: '#2fb866' }), no = T('✘', 300, 120, 40, g, { fill: '#ec5a78' });
      const dots = Array.from({ length: 10 }, () => S('circle', { r: 5, fill: '#ffd43b', stroke: '#e0a800', 'stroke-width': 1.5 }, g));
      const pts = [[170, 190], [80, 190], [80, 60], [320, 60], [320, 190], [230, 190], [170, 190]];
      const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), L = segs.reduce((a, b) => a + b);
      const at = d => { d = ((d % L) + L) % L; for (let i = 0; i < segs.length; i++) { if (d <= segs[i]) { const k = d / segs[i]; return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]; } d -= segs[i]; } return pts[0]; };
      return t => {
        const metal = Math.floor(t / 3.5) % 2 === 0;
        XA.op(spoon, metal ? 1 : 0); XA.op(ruler, metal ? 0 : 1);
        XA.op(ok, metal ? 1 : 0); XA.op(no, metal ? 0 : 1);
        XA.op(glow, metal ? .5 : 0);
        dots.forEach((d, i) => { const [x, y] = at(i * L / 10 + (metal ? t * 70 : 0)); d.setAttribute('cx', x); d.setAttribute('cy', y); XA.op(d, metal ? 1 : .35); });
      };
    },
  },
  /* ---------- 🚀 力 ---------- */
  'parachute': {
    keys: ['空氣阻力', ['兜住空氣', '兜住']], life: '🪂',
    draw(g) {
      S('rect', { width: 400, height: 240, rx: 18, fill: '#dff1ff' }, g);
      const mk = (w) => {
        const p = S('g', {}, g);
        S('path', { d: `M${-w} 0 Q0 ${-w * 1.1} ${w} 0 Q${w / 2} -8 0 0 Q${-w / 2} -8 ${-w} 0Z`, fill: '#ff8fab', stroke: '#e05a7a', 'stroke-width': 3 }, p);
        S('path', { d: `M${-w} 0 L-6 34 M${w} 0 L6 34 M0 0 L0 34`, stroke: '#888', 'stroke-width': 1.5 }, p);
        const e = S('g', {}, p); E('🥚', 0, 46, 30, e);
        return p;
      };
      const small = mk(20), big = mk(60);
      const ups = [-30, 0, 30].map(x => XA.arrow(g, 0, 0, 0, -26, '#2f7de1', 4));
      return t => {
        const ps = XA.cyc(t, 2.4), pb = XA.cyc(t, 6);
        setPos(small, 110, lerp(20, 190, Ease.in(ps)));
        const by = lerp(40, 190, pb);
        setPos(big, 290, by, 1, Math.sin(t * 2) * 4);
        ups.forEach((u, i) => { setPos(u, 290 + (i - 1) * 30, by + 30 + ((t * 40 + i * 10) % 24)); XA.op(u, .8); });
      };
    },
  },
  'ramp-car': {
    keys: ['重力', ['越高越快', '越高']], life: '🎢',
    draw(g) {
      XA.table(g, 200);
      const ramp = S('path', { fill: '#d29a5c', stroke: '#a0703c', 'stroke-width': 3 }, g);
      const car = S('g', {}, g);
      S('path', { d: 'M-24 -8 L-24 -18 Q-24 -22 -20 -22 L-10 -22 L-4 -32 L12 -32 L20 -22 L24 -22 L24 -8Z', fill: '#ff5d5d', stroke: '#c23b3b', 'stroke-width': 2 }, car);
      S('circle', { cx: -13, cy: -6, r: 7, fill: '#333' }, car); S('circle', { cx: 13, cy: -6, r: 7, fill: '#333' }, car);
      S('g', { html: kFace(2, -16, .4) }, car);
      const grav = XA.arrow(g, 0, 0, 0, 30, '#9b5de5', 5);
      return t => {
        const i = Math.floor(t / 4) % 2, h = i ? 120 : 50, p = XA.cyc(t, 4);
        ramp.setAttribute('d', `M20 200 L20 ${200 - h} L${20 + h * 1.4} 200Z`);
        const down = XA.seg(p, .1, .45), run = XA.seg(p, .45, .9);
        const sx = 30 + down * (h * 1.4 - 10), sy = 200 - h + 6 + down * (h - 6);
        const dist = i ? 220 : 90;
        const x = down < 1 ? sx : 20 + h * 1.4 + Ease.out(run) * dist, y = down < 1 ? sy : 200;
        setPos(car, x, y, 1, down < 1 ? Math.atan2(h, h * 1.4) * 57.3 : 0);
        setPos(grav, x, y - 46); XA.op(grav, down > 0 && down < 1 ? 1 : 0);
      };
    },
  },
  'seesaw': {
    keys: ['支點', ['坐遠一點更有力', '越遠'], '槓桿'], life: '✂️',
    draw(g) {
      S('path', { d: 'M200 150 L172 206 L228 206Z', fill: '#9b5de5', stroke: '#7048c0', 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
      const plank = S('g', {}, g);
      S('rect', { x: -170, y: -6, width: 340, height: 12, rx: 6, fill: '#d29a5c', stroke: '#a0703c', 'stroke-width': 2 }, plank);
      [1, 2, 3, 4].forEach(n => { T(n, -n * 38, 22, 14, plank, { fill: '#a0703c' }); T(n, n * 38, 22, 14, plank, { fill: '#a0703c' }); });
      const bear = S('g', {}, plank); E('🐻', 0, -26, 44, bear); setPos(bear, -76, 0);
      const cat = S('g', {}, plank); E('🐱', 0, -20, 34, cat);
      const ok = T('✔', 200, 30, 34, g, { fill: '#2fb866' });
      return t => {
        const p = XA.cyc(t, 6);
        const pos = p < .25 ? 1 : p < .5 ? 2 : p < .75 ? 3 : 4;
        const slide = clamp((p % .25) / .08, 0, 1), from = Math.max(1, pos - 1);
        const cx = lerp(from, pos, Ease.inOut(slide)) * 38;
        setPos(cat, cx, 0);
        const tilt = clamp((2 * 38 * 2 - cx) / 76, -1, 1) * -14;
        setPos(plank, 200, 150, 1, tilt);
        XA.op(ok, Math.abs(tilt) < 1 ? 1 : 0);
      };
    },
  },
  'balloon-rocket': {
    keys: [['空氣往後噴', '往後噴'], ['氣球往前', '往前推'], '反作用力'], life: '🚀',
    draw(g) {
      S('line', { x1: 10, y1: 90, x2: 390, y2: 90, stroke: '#888', 'stroke-width': 2 }, g);
      const r = S('g', {}, g);
      S('ellipse', { cx: 0, cy: 28, rx: 48, ry: 26, fill: '#ff6b8a', stroke: '#e8435f', 'stroke-width': 3 }, r);
      S('rect', { x: -40, y: -6, width: 80, height: 12, rx: 5, fill: '#ffd43b', stroke: '#e0a800', 'stroke-width': 2 }, r);
      S('g', { html: kFace(8, 28, .65) }, r);
      const puffs = Array.from({ length: 6 }, () => S('circle', { r: 8, fill: '#fff', stroke: '#c9d3e6', 'stroke-width': 2 }, g));
      const back = XA.arrow(g, 0, 0, -46, 0, '#2f7de1', 6), fwd = XA.arrow(g, 0, 0, 46, 0, '#ff7a45', 6);
      return t => {
        const p = XA.cyc(t, 4), x = lerp(70, 330, Ease.out(XA.seg(p, .05, .85)));
        setPos(r, x, 90);
        puffs.forEach((pf, i) => {
          const k = (t * 2 + i / 6) % 1;
          pf.setAttribute('cx', x - 52 - k * 60); pf.setAttribute('cy', 118 + Math.sin(i * 2) * 8); pf.setAttribute('r', 4 + k * 8);
          XA.op(pf, p < .85 ? 1 - k : 0);
        });
        setPos(back, x - 60, 170); setPos(fwd, x + 10, 170);
        XA.op(back, p < .85 ? 1 : 0); XA.op(fwd, p < .85 ? 1 : 0);
      };
    },
  },
  'curling': {
    keys: ['摩擦力', ['冰面很滑', '冰面']], life: '☔',
    draw(g) {
      S('rect', { x: 10, y: 40, width: 380, height: 60, rx: 12, fill: '#e3f4ff', stroke: '#a5d8ff', 'stroke-width': 3 }, g);
      S('rect', { x: 10, y: 140, width: 380, height: 60, rx: 12, fill: '#e06b4c' }, g);
      const dots = S('g', { fill: '#b84a30' }, g); for (let i = 0; i < 70; i++) S('circle', { cx: 18 + (i * 53) % 370, cy: 146 + (i * 29) % 50, r: 2 }, dots);
      XA.put(g, '🧊', 380, 30, 22);
      const st = () => { const s = S('g', {}, g); S('circle', { r: 20, fill: '#7d8597', stroke: '#5c6375', 'stroke-width': 3 }, s); S('circle', { r: 13, fill: '#b8c0cf' }, s); S('rect', { x: -4, y: -16, width: 8, height: 20, rx: 4, fill: '#e63946' }, s); return s; };
      const a = st(), b = st();
      const fr = [0, 1, 2].map(i => XA.arrow(g, 0, 0, -22, 0, '#ff7a45', 4));
      return t => {
        const p = XA.cyc(t, 4.5), k = XA.seg(p, .05, .8);
        setPos(a, lerp(40, 350, Ease.out(k)), 70);
        const xb = lerp(40, 140, Ease.out(XA.seg(p, .05, .35)));
        setPos(b, xb, 170);
        fr.forEach((f, i) => { setPos(f, xb - 26, 158 + i * 12); XA.op(f, p > .05 && p < .35 ? .9 : 0); });
      };
    },
  },
  /* ---------- 🎵 聲音 ---------- */
  'water-glass': {
    keys: ['振動', ['水多，聲音低', '聲音就比較低']], life: '🎼',
    draw(g) {
      XA.table(g);
      const levels = [.25, .55, .85], xs = [90, 200, 310];
      const gl = levels.map((l, i) => XA.glass(g, xs[i], 214, 80, 120, l));
      const notes = xs.map((x, i) => XA.put(g, '🎵', x, 50, 28));
      const spoon = XA.put(g, '🥄', 0, 0, 36);
      const ws = xs.map(() => XA.waves(g, 0, 0, 3, '#7c5cff'));
      return t => {
        const i = Math.floor(t / 1.6) % 3, p = XA.cyc(t, 1.6);
        setPos(spoon, xs[i] + 52, 120, 1, -40 + (p < .15 ? 30 : 0));
        gl.forEach((b, j) => setPos(b.g, xs[j] + (j === i && p < .6 ? Math.sin(t * (j === 0 ? 90 : j === 1 ? 60 : 35)) * 2 : 0), 214));
        notes.forEach((n, j) => { setPos(n, xs[j], [26, 48, 70][j] - (j === i ? Math.sin(p * Math.PI) * 6 : 0), j === i ? 1.25 : .8); XA.op(n, j === i ? 1 : .35); });
        ws.forEach((w, j) => { if (j === i) XA.setWaves(w, xs[j] + 44, 140, t * ([1.6, 1.1, .7][j]), 1, 24); else w.forEach(x => XA.op(x, 0)); });
      };
    },
  },
  'string-phone': {
    keys: ['振動', ['線要拉緊', '線拉緊']], life: '🪑',
    draw(g) {
      XA.put(g, '🧒', 40, 120, 60); XA.put(g, '🐻', 360, 120, 60);
      S('path', { d: 'M80 104 L96 96 L96 132 L80 124Z', fill: '#ff8fab', stroke: '#e05a7a', 'stroke-width': 2 }, g);
      S('path', { d: 'M320 104 L304 96 L304 132 L320 124Z', fill: '#74c0fc', stroke: '#339af0', 'stroke-width': 2 }, g);
      const line = S('path', { stroke: '#8a6a3c', 'stroke-width': 3, fill: 'none' }, g);
      const ws = XA.waves(g, 0, 0, 3, '#7c5cff');
      return t => {
        const p = XA.cyc(t, 2.2), x = lerp(96, 304, p);
        let d = 'M96 114';
        for (let k = 0; k <= 26; k++) { const xx = 96 + k * 8; const amp = Math.abs(xx - x) < 20 ? 7 * Math.cos((xx - x) / 20 * Math.PI / 2) * Math.sin(xx * .8) : 0; d += ` L${xx} ${114 + amp}`; }
        line.setAttribute('d', d);
        XA.setWaves(ws, 308, 114, t, 1, 12);
        ws.forEach(w => XA.op(w, p > .85 ? 1 : 0));
      };
    },
  },
  'drum-rice': {
    keys: ['振動', '聲音'], life: '🎤',
    draw(g) {
      S('rect', { x: 90, y: 120, width: 220, height: 80, fill: '#e63946' }, g);
      S('ellipse', { cx: 200, cy: 200, rx: 110, ry: 22, fill: '#b5303b' }, g);
      const skin = S('ellipse', { cx: 200, cy: 120, rx: 110, ry: 26, fill: '#fff4dc', stroke: '#c98a4b', 'stroke-width': 4 }, g);
      const rice = Array.from({ length: 12 }, (_, i) => S('ellipse', { rx: 4, ry: 2.4, fill: '#fff', stroke: '#c9b48a', 'stroke-width': 1 }, g));
      const stick = S('g', {}, g); S('line', { x1: 0, y1: 0, x2: 70, y2: -40, stroke: '#a0703c', 'stroke-width': 6, 'stroke-linecap': 'round' }, stick); S('circle', { r: 9, fill: '#ffd43b' }, stick);
      const ws = XA.waves(g, 0, 0, 3, '#7c5cff');
      XA.put(g, '👂', 370, 110, 34);
      return t => {
        const p = XA.cyc(t, 1.4), hit = p < .12;
        setPos(stick, 250, hit ? 112 : 80, 1, hit ? 0 : -10);
        const v = Math.exp(-p * 5) * Math.sin(t * 60) * 4;
        skin.setAttribute('ry', 26 + v);
        rice.forEach((r, i) => {
          const j = Math.abs(Math.sin(t * 7 + i)) * 30 * Math.exp(-p * 2.5);
          r.setAttribute('cx', 130 + i * 12); r.setAttribute('cy', 118 - j + (i % 2) * 4);
        });
        XA.setWaves(ws, 310, 110, t, 1, 18);
      };
    },
  },
  /* ---------- 🌱 生命與變化 ---------- */
  'flower-color': {
    keys: [['莖像吸管', '吸管'], ['藍色的水', '藍色的水']], life: '🌳',
    draw(g) {
      XA.table(g);
      const vase = XA.glass(g, 200, 214, 90, 80, .6, '#4d8ff0');
      S('rect', { x: 192, y: 60, width: 16, height: 150, rx: 8, fill: '#4caf50' }, g);
      S('rect', { x: 196, y: 60, width: 8, height: 150, fill: '#d8f5d0', opacity: .7 }, g);
      const dots = Array.from({ length: 8 }, () => S('circle', { r: 3, fill: '#2f7de1' }, g));
      const head = S('g', {}, g); setPos(head, 200, 52);
      const petals = Array.from({ length: 10 }, (_, i) => S('ellipse', { cx: 0, cy: -24, rx: 11, ry: 24, fill: '#fff', stroke: '#d7dde8', 'stroke-width': 2, transform: `rotate(${i * 36})` }, head));
      S('circle', { r: 14, fill: '#ffd23f', stroke: '#e6a800', 'stroke-width': 3 }, head);
      S('g', { html: kFace(0, 1, .62) }, head);
      return t => {
        const p = XA.cyc(t, 6);
        dots.forEach((d, i) => { const k = (t * .5 + i / 8) % 1; d.setAttribute('cx', 200); d.setAttribute('cy', 206 - k * 150); });
        const c = XA.seg(p, .2, .8);
        petals.forEach(pt => pt.setAttribute('fill', mixRGB('ffffff', '7fb6ff', c)));
      };
    },
  },
  'seed': {
    keys: ['水', '溫暖', '發芽'], life: '🌱',
    draw(g) {
      S('rect', { x: 0, y: 140, width: 400, height: 100, fill: '#a9744a' }, g);
      S('rect', { x: 0, y: 140, width: 400, height: 6, fill: '#c58c5c' }, g);
      XA.put(g, '☀️', 340, 40, 50);
      const drop = XA.put(g, '💧', 140, 40, 34);
      const seed = S('g', {}, g);
      S('ellipse', { rx: 22, ry: 15, fill: '#b5e48c', stroke: '#76a84a', 'stroke-width': 3 }, seed);
      S('g', { html: kFace(0, 0, .5) }, seed);
      setPos(seed, 200, 170);
      const root = S('path', { d: 'M200 182 Q196 200 202 220 Q206 232 198 238', stroke: '#fff', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round', 'stroke-dasharray': 70 }, g);
      const sprout = S('g', {}, g);
      S('path', { d: 'M0 0 L0 -50', stroke: '#51cf66', 'stroke-width': 5, 'stroke-linecap': 'round' }, sprout);
      S('ellipse', { cx: -14, cy: -52, rx: 14, ry: 7, fill: '#69db7c', transform: 'rotate(-25 -14 -52)' }, sprout);
      S('ellipse', { cx: 14, cy: -52, rx: 14, ry: 7, fill: '#69db7c', transform: 'rotate(25 14 -52)' }, sprout);
      return t => {
        const p = XA.cyc(t, 6);
        const d = XA.seg(p, 0, .2);
        setPos(drop, lerp(140, 190, d), lerp(40, 160, Ease.in(d))); XA.op(drop, d < 1 ? 1 : 0);
        root.setAttribute('stroke-dashoffset', 70 * (1 - XA.seg(p, .3, .6)));
        const s = XA.seg(p, .5, .8);
        setPos(sprout, 200, 158, Math.max(.001, Ease.back(s))); XA.op(sprout, s > 0 ? 1 : 0);
        setPos(seed, 200, 170, 1, Math.sin(t * 6) * (p > .2 && p < .35 ? 6 : 0));
      };
    },
  },
  'ice-race': {
    keys: ['固體', '液體', '融化'], life: '♨️',
    draw(g) {
      XA.table(g, 190);
      const sun = XA.put(g, '☀️', 70, 50, 60);
      const rays = [0, 1, 2].map(i => S('path', { stroke: '#ff922b', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }, g));
      const pud = S('ellipse', { cx: 250, cy: 192, rx: 10, ry: 4, fill: XA.W }, g);
      const ice = XA.put(g, '🧊', 250, 160, 70);
      return t => {
        const p = XA.cyc(t, 6), m = XA.seg(p, .1, .85);
        setPos(ice, 250, lerp(160, 186, m), Math.max(.05, 1 - m * .95));
        XA.op(ice, 1 - XA.seg(p, .8, .9));
        pud.setAttribute('rx', 10 + m * 60); pud.setAttribute('ry', 4 + m * 6);
        rays.forEach((r, i) => {
          const k = (t * .8 + i / 3) % 1, x = lerp(110, 210, k), y = lerp(80, 150, k);
          r.setAttribute('d', `M${x} ${y} q6 -6 12 0 q6 6 12 0`); XA.op(r, 1 - k);
        });
        setPos(sun, 70, 50, 1 + Math.sin(t * 3) * .05);
      };
    },
  },
  'volcano': {
    keys: ['化學變化', '二氧化碳'], life: '🎂',
    draw(g) {
      XA.table(g, 214);
      S('path', { d: 'M90 214 Q150 140 180 90 L220 90 Q250 140 310 214Z', fill: '#a86b3c', stroke: '#7a4a24', 'stroke-width': 4, 'stroke-linejoin': 'round' }, g);
      S('g', { html: kFace(200, 160, 1.2) }, g);
      const soda = XA.put(g, '🧂', 60, 60, 36), vin = XA.put(g, '🍶', 340, 60, 38);
      const bub = Array.from({ length: 10 }, () => { const b = S('g', {}, g); S('circle', { r: 13, fill: '#fff', stroke: '#c9d3e6', 'stroke-width': 2 }, b); T('CO₂', 0, 1, 9, b, { fill: '#5c7cfa' }); return b; });
      const foam = S('path', { fill: '#fff', stroke: '#d7e2f3', 'stroke-width': 3 }, g);
      return t => {
        const p = XA.cyc(t, 6), a = XA.seg(p, 0, .25);
        setPos(soda, lerp(60, 175, a), lerp(60, 80, a), 1, a * 60); XA.op(soda, a < 1 ? 1 : 0);
        setPos(vin, lerp(340, 225, a), lerp(60, 80, a), 1, -a * 60); XA.op(vin, a < 1 ? 1 : 0);
        const e = XA.seg(p, .25, .9);
        bub.forEach((b, i) => {
          const k = (t * .7 + i / 10) % 1;
          setPos(b, 200 + Math.sin(i * 2.3) * (20 + k * 60), 90 - k * 80, .6 + k * .5); XA.op(b, e > 0 ? 1 - k * .8 : 0);
        });
        const f = e * 60;
        foam.setAttribute('d', `M178 92 Q200 ${82 - f * .3} 222 92 L${222 + f * .4} ${92 + f} Q200 ${100 + f * .6} ${178 - f * .4} ${92 + f}Z`);
        XA.op(foam, e > 0 ? 1 : 0);
      };
    },
  },
};

// 把解說的動畫畫到 svg 裡；回傳停止函式
function playExplainAnim(id, svg) {
  const def = EXPLAIN_ANIM[id];
  if (!def) return () => {};
  const g = S('g', {}, svg);
  let tick;
  try { tick = def.draw(g); } catch (e) { console.error('explain anim', id, e); return () => {}; }
  let alive = true; const t0 = performance.now();
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const step = now => {
    if (!alive || !svg.isConnected) return;
    // 第一格的時間可能比 t0 早一點，不能是負的
    try { tick(reduce ? 2.2 : Math.max(0, (now - t0) / 1000)); } catch (e) { console.error('explain anim', id, e); return; }
    if (!reduce) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
  return () => { alive = false; };
}
