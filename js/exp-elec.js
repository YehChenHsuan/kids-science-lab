/* 🧲 電與磁：4 個實驗 */
'use strict';

/* ---------- 電路小零件（燈泡、電池、電線、電流小點點） ---------- */
const ElecKit = {
  wire(parent, segs, color = '#e05a2b') {
    const d = segs.map(([x1, y1, x2, y2]) => `M${x1} ${y1} L${x2} ${y2}`).join(' ');
    S('path', { d, stroke: '#9c3a17', 'stroke-width': 14, 'stroke-linecap': 'round', fill: 'none' }, parent);
    return S('path', { d, stroke: color, 'stroke-width': 9, 'stroke-linecap': 'round', fill: 'none' }, parent);
  },
  // 直立的電池，正極在上面
  battery(parent, x, y) {
    const g = S('g', {}, parent);
    S('rect', { x: x - 10, y: y - 60, width: 20, height: 12, rx: 3, fill: '#c9ccd6', stroke: '#8a94a6', 'stroke-width': 2 }, g);
    S('rect', { x: x - 30, y: y - 50, width: 60, height: 100, rx: 10, fill: '#2b2d42' }, g);
    S('rect', { x: x - 30, y: y - 50, width: 60, height: 38, rx: 10, fill: '#f4b400' }, g);
    S('rect', { x: x - 30, y: y - 24, width: 60, height: 12, fill: '#f4b400' }, g);
    S('rect', { x: x - 23, y: y - 44, width: 6, height: 88, rx: 3, fill: '#fff', opacity: .22 }, g);
    S('rect', { x: x + 14, y: y - 46, width: 12, height: 92, rx: 6, fill: '#000', opacity: .12 }, g);
    T('+', x, y - 32, 28, g);
    T('−', x, y + 22, 28, g, { fill: '#fff' });
    return g;
  },
  // 燈泡：底座在 (x,y)，玻璃球在上面
  bulb(parent, x, y) {
    const g = S('g', {}, parent);
    const glow = S('circle', { cx: x, cy: y - 46, r: 78, fill: '#ffe14d', opacity: 0 }, g);
    const rays = S('g', { opacity: 0, stroke: '#ffcf3f', 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
      if (Math.sin(a) > .6) continue; // 下面不畫
      S('line', { x1: x + Math.cos(a) * 46, y1: y - 46 + Math.sin(a) * 46, x2: x + Math.cos(a) * 66, y2: y - 46 + Math.sin(a) * 66 }, rays);
    }
    const glass = S('circle', { cx: x, cy: y - 46, r: 34, fill: '#eef3fa', stroke: '#9fb0cc', 'stroke-width': 4 }, g);
    const fil = S('path', { d: `M${x - 9} ${y - 14} L${x - 9} ${y - 40} L${x - 4} ${y - 50} L${x + 1} ${y - 40} L${x + 5} ${y - 50} L${x + 9} ${y - 40} L${x + 9} ${y - 14}`, stroke: '#7a7f95', 'stroke-width': 3, fill: 'none', 'stroke-linejoin': 'round' }, g);
    S('rect', { x: x - 17, y: y - 16, width: 34, height: 26, rx: 4, fill: '#b8c0cc', stroke: '#7d8796', 'stroke-width': 3 }, g);
    S('path', { d: `M${x - 17} ${y - 7} L${x + 17} ${y - 7} M${x - 17} ${y + 2} L${x + 17} ${y + 2}`, stroke: '#7d8796', 'stroke-width': 2 }, g);
    S('circle', { cx: x - 12, cy: y - 58, r: 7, fill: '#fff', opacity: .8 }, g);
    return {
      g, on: false,
      async set(on) {
        this.on = on;
        await tween(400, t => {
          const k = on ? t : 1 - t;
          glow.setAttribute('opacity', .45 * k);
          rays.setAttribute('opacity', k);
          glass.setAttribute('fill', k > .5 ? '#fff3a3' : '#eef3fa');
          fil.setAttribute('stroke', k > .5 ? '#ff9f1c' : '#7a7f95');
        });
      },
    };
  },
  // 電流小點點：沿著封閉的折線 pts 一直跑
  flow(parent, pts, n = 20) {
    const g = S('g', { style: { pointerEvents: 'none' } }, parent);
    const segs = [];
    let L = 0;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length], len = dist(a[0], a[1], b[0], b[1]);
      segs.push({ a, b, len, s0: L }); L += len;
    }
    const at = s => {
      s = ((s % L) + L) % L;
      const sg = segs.find(q => s >= q.s0 && s <= q.s0 + q.len) || segs[0];
      const t = (s - sg.s0) / sg.len;
      return [lerp(sg.a[0], sg.b[0], t), lerp(sg.a[1], sg.b[1], t)];
    };
    const dots = [];
    for (let i = 0; i < n; i++) dots.push(S('circle', { r: 6, fill: '#ffe14d', stroke: '#e6a800', 'stroke-width': 2, opacity: 0 }, g));
    let stop = null;
    return {
      g,
      start() {
        if (stop) return;
        let off = 0;
        dots.forEach(d => d.setAttribute('opacity', 1));
        stop = loop(dt => {
          off += dt * 140;
          dots.forEach((d, i) => { const [x, y] = at(off + (i * L) / n); d.setAttribute('cx', x); d.setAttribute('cy', y); });
        });
      },
    };
  },
};

/* ---------- 1. 磁鐵釣魚（磁力） ---------- */
defineExperiment({
  id: 'magnet-fish', cat: 'elec', icon: '🎣', title: '磁鐵釣魚',
  goal: '池塘裡有 6 條紙做的魚。用磁鐵釣竿，釣起 3 條魚放進水桶！',
  hint: '找嘴巴上夾著銀色「迴紋針」的魚，點牠一下，或把磁鐵拖到牠身上。',
  quiz: {
    q: '磁鐵會吸住哪一種東西？',
    options: [
      { t: '鐵做的東西', e: '📎', ok: true },
      { t: '所有東西', e: '🌏' },
      { t: '紙和塑膠', e: '📄' },
    ],
  },
  explain: '磁鐵有一種看不見的力量，叫做「磁力」，可以把鐵做的東西吸過來。迴紋針是鐵做的，所以夾著迴紋針的紙魚會被磁鐵吸起來；只有紙的魚，磁鐵就吸不動。紙、塑膠、木頭都不會被磁鐵吸住喔。',
  fact: '冰箱貼能黏在冰箱門上，是因為冰箱門是用鐵做的，冰箱貼裡面的小磁鐵就把它吸住了。',
  summary: '磁鐵有看不見的「磁力」，會吸住鐵做的東西，像迴紋針；紙、塑膠、木頭就吸不起來。',
  home: '請大人準備一塊磁鐵，到家裡找找看哪些東西會被吸住：湯匙、鑰匙、鉛筆、橡皮擦……猜一猜再試一試！',
  setup(ctx) {
    const svg = ctx.svg;
    ctx.room({ tableY: 440 });
    // 池塘和岸邊
    S('rect', { x: 0, y: 250, width: 132, height: 190, rx: 14, fill: '#8fd16a' }, svg);
    Art.waterTank(svg, 140, 250, 530, 185);
    E('🧒', 62, 212, 64, svg);
    // 水桶（後面、裡面的魚、前面）
    S('ellipse', { cx: 735, cy: 352, rx: 50, ry: 12, fill: '#2f6fd1' }, svg);
    const bucketFish = S('g', {}, svg);
    S('path', { d: 'M685 352 L695 440 L775 440 L785 352 Z', fill: '#4d96ff', stroke: '#2f6fd1', 'stroke-width': 4, 'stroke-linejoin': 'round' }, svg);
    S('path', { d: 'M690 352 Q735 300 780 352', stroke: '#8a94a6', 'stroke-width': 4, fill: 'none' }, svg);
    const counter = Art.label(svg, '釣到 0 / 3', 735, 470, { size: 20, w: 130 });
    // 紙魚
    const COLORS = ['#ffadad', '#ffd6a5', '#fdffb6', '#caffbf', '#a0c4ff', '#ffc6ff'];
    const SPOTS = [[230, 305, 1], [395, 292, -1], [565, 308, 1], [260, 385, -1], [440, 380, 1], [600, 390, -1]];
    const CLIP = [false, true, false, true, false, true];
    const fishLayer = S('g', {}, svg);
    const fish = SPOTS.map(([x, y, dir], i) => {
      const g = S('g', {}, fishLayer);
      const body = S('g', { transform: `scale(${dir} 1)` }, g);
      S('path', { d: 'M-28 0 L-54 -20 L-54 20 Z', fill: COLORS[i], stroke: '#fff', 'stroke-width': 3, 'stroke-linejoin': 'round' }, body);
      S('ellipse', { cx: 0, cy: 0, rx: 38, ry: 21, fill: COLORS[i], stroke: '#fff', 'stroke-width': 3 }, body);
      S('path', { d: 'M-8 -18 Q-2 0 -8 18', stroke: 'rgba(0,0,0,.15)', 'stroke-width': 3, fill: 'none' }, body);
      S('ellipse', { cx: 0, cy: 8, rx: 30, ry: 9, fill: '#fff', opacity: .28 }, body);
      S('ellipse', { cx: -6, cy: -11, rx: 16, ry: 4, fill: '#fff', opacity: .45 }, body);
      S('ellipse', { cx: 19, cy: -4, rx: 4.6, ry: 6, fill: '#2b2238' }, body);
      S('circle', { cx: 17.6, cy: -6.4, r: 1.9, fill: '#fff' }, body);
      S('circle', { cx: 20.6, cy: -1.6, r: .9, fill: '#fff' }, body);
      S('ellipse', { cx: 12, cy: 7, rx: 5, ry: 2.8, fill: '#ff8fab', opacity: .6 }, body);
      S('path', { d: 'M27 6 Q29.5 9 32 6', stroke: '#5a2a2a', 'stroke-width': 1.8, fill: 'none', 'stroke-linecap': 'round' }, body);
      if (CLIP[i]) {
        S('path', { d: 'M28 -9 L52 -9 A6 6 0 0 1 52 3 L33 3 A4 4 0 0 1 33 -5 L49 -5', stroke: '#6f7a8a', 'stroke-width': 4.5, fill: 'none', 'stroke-linecap': 'round' }, body);
        S('path', { d: 'M28 -9 L52 -9 A6 6 0 0 1 52 3 L33 3 A4 4 0 0 1 33 -5 L49 -5', stroke: '#e3e8ef', 'stroke-width': 2, fill: 'none', 'stroke-linecap': 'round' }, body);
      }
      S('rect', { x: -60, y: -32, width: 120, height: 64, fill: '#fff', 'fill-opacity': 0 }, g);
      setPos(g, x, y);
      return { g, x, y, clip: CLIP[i], ph: i * 1.3, caught: false, bad: false, held: false };
    });

    // 釣竿和磁鐵
    const rod = S('line', { stroke: '#8b5a2b', 'stroke-width': 8, 'stroke-linecap': 'round' }, svg);
    const line = S('line', { stroke: '#555', 'stroke-width': 2 }, svg);
    const magnet = S('g', {}, svg);
    S('path', { d: 'M-16 20 L-16 -2 A16 16 0 0 1 16 -2 L16 20', stroke: '#e63946', 'stroke-width': 14, fill: 'none' }, magnet);
    S('rect', { x: -23, y: 14, width: 14, height: 12, fill: '#cfd6e0', stroke: '#8a94a6', 'stroke-width': 2 }, magnet);
    S('rect', { x: 9, y: 14, width: 14, height: 12, fill: '#cfd6e0', stroke: '#8a94a6', 'stroke-width': 2 }, magnet);
    S('rect', { x: -34, y: -30, width: 68, height: 66, fill: '#fff', 'fill-opacity': 0 }, magnet);
    const REST = [420, 165];
    setPos(magnet, REST[0], REST[1]);

    loop((dt, t) => {
      fish.forEach(f => {
        if (f.caught) return;
        setPos(f.g, f.x + Math.sin(t * .8 + f.ph) * 6, f.y + Math.sin(t * 1.6 + f.ph) * 4);
      });
      const mx = magnet._x, my = magnet._y, tipX = clamp(mx, 220, 720);
      rod.setAttribute('x1', 82); rod.setAttribute('y1', 222); rod.setAttribute('x2', tipX); rod.setAttribute('y2', 60);
      line.setAttribute('x1', tipX); line.setAttribute('y1', 60); line.setAttribute('x2', mx); line.setAttribute('y2', my - 18);
    });

    let count = 0;
    const left = () => fish.filter(f => f.clip && !f.caught).map(f => f.g);
    const moveMagnet = (x, y, ms = 450) => {
      const fx = magnet._x, fy = magnet._y;
      return tween(ms, t => setPos(magnet, lerp(fx, x, t), lerp(fy, y, t)), Ease.inOut);
    };
    const catchFish = async f => {
      ctx.lock(true);
      await moveMagnet(f.g._x, f.g._y - 40);
      Sfx.click();
      if (f.clip) {
        f.caught = true;
        Sfx.zap();
        const ox = f.g._x - magnet._x, oy = f.g._y - magnet._y;
        const follow = () => setPos(f.g, magnet._x + ox * .2, magnet._y + 40, 1, 0);
        await tween(250, t => { setPos(f.g, lerp(f.g._x, magnet._x + ox * .2, t), lerp(f.g._y, magnet._y + 40, t)); });
        Art.bubbles(svg, f.g._x, 250, 6, 30, 50);
        Sfx.splash();
        const fx = magnet._x, fy = magnet._y;
        await tween(600, t => { setPos(magnet, fx, lerp(fy, 110, t)); follow(); }, Ease.out);
        await tween(700, t => { setPos(magnet, lerp(fx, 735, t), 110 + Math.sin(t * Math.PI) * -20); follow(); }, Ease.inOut);
        bucketFish.appendChild(f.g);
        const bx = 715 + count * 20;
        await tween(450, t => setPos(f.g, lerp(f.g._x, bx, t), lerp(150, 362, t), lerp(1, .7, t), t * 70), Ease.in);
        Sfx.drop();
        count++;
        counter.querySelector('text').textContent = `釣到 ${count} / 3`;
        await moveMagnet(REST[0], REST[1], 500);
        if (count >= 3) {
          Art.sparkle(svg, 735, 360, 12);
          ctx.success('磁鐵把 3 條夾著迴紋針的魚全部釣起來了！');
          return;
        }
        ctx.lock(false);
        ctx.step(`釣到 ${count} 條了！還有 ${3 - count} 條可以釣，看清楚魚的身上有什麼喔。`, left());
      } else {
        f.bad = true;
        await tween(500, (t, p) => setPos(magnet, f.g._x + Math.sin(p * Math.PI * 6) * 8, f.g._y - 40), Ease.linear);
        await moveMagnet(f.g._x, 150, 400);
        // 做個記號：這條是紙魚
        S('circle', { cx: 0, cy: 0, r: 30, fill: 'none', stroke: '#e63946', 'stroke-width': 4, 'stroke-dasharray': '6 5' }, f.g);
        T('紙', 0, 0, 22, f.g, { fill: '#e63946' });
        f.g.setAttribute('opacity', .75);
        await moveMagnet(REST[0], REST[1], 400);
        ctx.fail('這條魚沒有被吸起來！', '它是紙做的，身上沒有鐵做的迴紋針。', {
          keep: true,
          onRetry: () => ctx.step('紙魚吸不起來。找一找，哪些魚的身上有銀色的迴紋針？', left()),
        });
      }
    };
    const tryFish = f => {
      if (ctx.busy || f.caught) return false;
      if (f.bad) { ctx.toast('這條是紙魚，沒有迴紋針，吸不起來喔！'); return false; }
      catchFish(f);
      return true;
    };
    fish.forEach(f => ctx.tap(f.g, () => tryFish(f)));
    ctx.drag(magnet, {
      onDrop(x, y) {
        const near = fish.filter(f => !f.caught).map(f => [f, dist(x, y + 20, f.g._x, f.g._y)]).sort((a, b) => a[1] - b[1])[0];
        if (near && near[1] < 70) return tryFish(near[0]);
        return false;
      },
    });
    ctx.step('池塘裡有 6 條紙魚。把磁鐵拖到魚身上，或直接點一條魚，看看能不能把牠釣起來！', left());
  },
});

/* ---------- 2. 靜電魔法（摩擦起電） ---------- */
defineExperiment({
  id: 'static', cat: 'elec', icon: '🎈', title: '靜電魔法',
  goal: '不用手碰，讓桌上的小紙屑自己跳起來，黏在氣球上！',
  hint: '按「在頭髮上摩擦」3 次以上（或拿氣球在頭髮上來回拖），等電力表快滿了，再按「把氣球靠近紙屑」。',
  quiz: {
    q: '摩擦後的氣球為什麼能吸起紙屑？',
    options: [
      { t: '摩擦讓氣球帶了靜電', e: '⚡', ok: true },
      { t: '氣球上有膠水', e: '🧴' },
      { t: '紙屑會飛', e: '🕊️' },
    ],
  },
  explain: '氣球在頭髮上摩擦的時候，頭髮上一些看不見的小小「電」會跑到氣球上，氣球就帶了「靜電」。帶靜電的氣球有一種看不見的吸力，可以把輕輕的小紙屑吸起來，也會讓頭髮翹起來、跟著氣球跑。',
  fact: '冬天天氣乾乾的，脫毛衣的時候常常會聽到「啪啪」的聲音，有時候還會被電一下，那就是靜電喔！',
  summary: '氣球在頭髮上摩擦會帶「靜電」，帶靜電的氣球可以吸起小紙屑，還會讓頭髮翹起來。',
  home: '吹一顆氣球，在乾乾的頭髮上摩擦幾下，再靠近撕得小小的紙片，看看紙片會不會跳起來。',
  setup(ctx) {
    const svg = ctx.svg;
    ctx.room();
    const C = [180, 250], R = 80;
    // 小朋友
    S('path', { d: 'M60 420 Q60 345 130 335 L230 335 Q300 345 300 420 Z', fill: '#7cc0ff', stroke: '#3f7fd0', 'stroke-width': 3.5 }, svg);
    S('path', { d: 'M240 340 Q296 352 298 420 L250 420 Q256 380 240 340Z', fill: '#5a9fec' }, svg);
    S('rect', { x: 162, y: 318, width: 36, height: 26, fill: '#ffd9b3' }, svg);
    S('circle', { cx: C[0], cy: C[1], r: R, fill: '#ffe6d4', stroke: '#d98c6a', 'stroke-width': 3.5 }, svg);
    S('path', { d: `M${C[0] + 50} ${C[1] - 62} Q${C[0] + 98} ${C[1]} ${C[0] + 44} ${C[1] + 66} Q${C[0] + 20} ${C[1] + 80} ${C[0]} ${C[1] + 80} Q${C[0] + 64} ${C[1] + 40} ${C[0] + 50} ${C[1] - 62} Z`, fill: '#f6c39f', opacity: .7 }, svg);
    S('g', { html: `${aEye(150, 268, 11, 14)}${aEye(210, 268, 11, 14)}${blush(134, 292, 1.6)}${blush(226, 292, 1.6)}
      <path d="M170 296 Q180 297 190 296 Q188 310 180 310 Q172 310 170 296Z" fill="#e8607a" stroke="#8e3a2a" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M174 305 Q180 302 186 305" stroke="#ff9fb2" stroke-width="2.5" fill="none" stroke-linecap="round"/>` }, svg);
    // 頭髮
    S('path', { d: `M${C[0] - 86} ${C[1] + 6} A86 86 0 0 1 ${C[0] + 86} ${C[1] + 6} Q${C[0]} ${C[1] - 40} ${C[0] - 86} ${C[1] + 6} Z`, fill: '#6b4423' }, svg);
    const hair = S('g', { stroke: '#6b4423', 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }, svg);
    const strands = [];
    for (let i = 0; i < 24; i++) {
      const a = lerp(Math.PI * 1.08, Math.PI * 1.92, i / 23);
      strands.push({ a, el: S('path', {}, hair), len: 36 + (i % 3) * 6 });
    }
    // 小紙屑
    const bits = [];
    const BCOL = ['#ff6b8a', '#ffd23f', '#4dabf7', '#51cf66', '#9b5de5', '#ff9f43'];
    for (let i = 0; i < 14; i++) {
      const x = 590 + (i % 7) * 26 + rand(-6, 6), y = 404 + Math.floor(i / 7) * 10 + rand(-3, 3);
      const r = S('rect', { x: -6, y: -4, width: 12, height: 8, rx: 1, fill: BCOL[i % BCOL.length] }, svg);
      setPos(r, x, y, 1, rand(-40, 40));
      bits.push(r);
    }
    Art.label(svg, '小紙屑', 670, 455, { size: 18, w: 90 });
    // 氣球
    const REST = [420, 170];
    const balloon = S('g', {}, svg);
    S('path', { d: 'M0 66 Q-14 100 6 128 Q20 150 2 178', stroke: '#888', 'stroke-width': 2.5, fill: 'none' }, balloon);
    S('ellipse', { cx: 0, cy: 0, rx: 52, ry: 62, fill: '#ff5d73', stroke: '#d63a52', 'stroke-width': 4 }, balloon);
    S('path', { d: 'M-8 60 L8 60 L4 70 L-4 70 Z', fill: '#d63a52' }, balloon);
    S('ellipse', { cx: -20, cy: -26, rx: 10, ry: 18, fill: '#fff', opacity: .45, transform: 'rotate(25 -20 -26)' }, balloon);
    S('path', { d: 'M30 -40 Q54 0 30 46 Q46 4 30 -40Z', fill: '#c42f47', opacity: .25 }, balloon);
    cute(balloon, 0, 10, 1.5);
    const minus = [[-18, 8], [16, -6], [0, 34], [-30, -10], [26, 22], [6, -38], [-20, 38], [30, -30]]
      .map(([x, y]) => T('−', x, y, 24, balloon, { fill: '#fff', opacity: 0 }));
    S('rect', { x: -58, y: -68, width: 116, height: 140, fill: '#fff', 'fill-opacity': 0 }, balloon);
    setPos(balloon, REST[0], REST[1]);

    const meter = ctx.meter('氣球上的靜電', '⚡');
    let charge = 0;
    const draw = () => {
      meter.set(charge);
      minus.forEach((m, i) => m.setAttribute('opacity', i < Math.round(charge * minus.length) ? .95 : 0));
      strands.forEach((s, i) => {
        const bx = C[0] + Math.cos(s.a) * 84, by = C[1] + Math.sin(s.a) * 84;
        const ux = Math.cos(s.a), uy = Math.sin(s.a);
        const side = Math.cos(s.a) < 0 ? -1 : 1;
        let rx = ux * .4 + side * .7, ry = uy * .4 + .8; // 平平地垂下來
        const n0 = Math.hypot(rx, ry); rx /= n0; ry /= n0;
        let dx = lerp(rx, ux, charge), dy = lerp(ry, uy - .15, charge);
        const n1 = Math.hypot(dx, dy); dx /= n1; dy /= n1;
        const L = s.len * (1 + charge * .25);
        const tx = bx + dx * L, ty = by + dy * L;
        const cxp = bx + dx * L * .5 + (i % 2 ? 4 : -4) * (1 - charge * .7), cyp = by + dy * L * .5;
        s.el.setAttribute('d', `M${bx.toFixed(1)} ${by.toFixed(1)} Q${cxp.toFixed(1)} ${cyp.toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}`);
      });
    };
    const READY = .75;
    const afterRub = () => {
      if (charge >= READY) ctx.step('電力表快滿了，頭髮都翹起來了！現在把氣球靠近紙屑看看。', attractBtn);
      else ctx.step('氣球帶了一點靜電，頭髮翹起來了！再多摩擦幾下，讓電力表變滿。', rubBtn, attractBtn);
    };
    const inHair = (x, y) => dist(x, y, C[0], C[1]) < 150 && y < C[1] + 20;

    // 拖著氣球在頭髮上來回摩擦
    let last = null, lastSfx = 0, before = 0;
    ctx.drag(balloon, {
      onStart(x, y) { last = [x, y]; before = charge; },
      onMove(x, y) {
        const d = dist(x, y, last[0], last[1]); last = [x, y];
        if (inHair(x, y) && charge < 1) {
          charge = Math.min(1, charge + d / 1500); draw();
          if (performance.now() - lastSfx > 160) { lastSfx = performance.now(); Sfx.noise(.12, .06, 3200); }
        }
      },
      onDrop(x, y) {
        if (x > 520 && y > 150) { attract(); return true; }
        if (charge > before) afterRub();
        return false;
      },
    });
    const rubBtn = ctx.action('💇 在頭髮上摩擦', async () => {
      if (charge >= 1) { ctx.toast('靜電已經滿滿的了！'); ctx.pointAt([attractBtn]); return; }
      ctx.lock(true);
      const fx = balloon._x, fy = balloon._y;
      await tween(450, t => setPos(balloon, lerp(fx, C[0], t), lerp(fy, C[1] - 120, t)), Ease.inOut);
      const c0 = charge;
      await tween(900, (t, p) => {
        setPos(balloon, C[0] + Math.sin(p * Math.PI * 6) * 55, C[1] - 120 + Math.abs(Math.sin(p * Math.PI * 6)) * 6, 1, Math.sin(p * Math.PI * 6) * 10);
        charge = Math.min(1, c0 + .26 * p); draw();
        if (Math.abs(Math.sin(p * Math.PI * 6)) > .98 && performance.now() - lastSfx > 120) { lastSfx = performance.now(); Sfx.noise(.15, .07, 3200); }
      }, Ease.linear);
      await tween(450, t => setPos(balloon, lerp(C[0], REST[0], t), lerp(C[1] - 120, REST[1], t)), Ease.inOut);
      ctx.lock(false);
      afterRub();
    }, 'btn-blue');
    const attract = async () => {
      ctx.lock(true);
      const fx = balloon._x, fy = balloon._y;
      await tween(600, t => setPos(balloon, lerp(fx, 668, t), lerp(fy, 300, t)), Ease.inOut);
      if (charge >= READY) {
        Sfx.zap();
        await Promise.all(bits.map((b, i) => wait(i * 70).then(() => {
          Sfx.tone(900 + rand(0, 400), .06, 'triangle', .08);
          const a = rand(.25, .75) * Math.PI, tx = 668 + Math.cos(a) * 44 * (rand(0, 1) > .5 ? 1 : -1), ty = 300 + Math.sin(a) * 54;
          const x0 = b._x, y0 = b._y, r0 = b._r;
          return tween(380, t => setPos(b, lerp(x0, tx, t), lerp(y0, ty, t), 1, lerp(r0, rand(-60, 60), t)), Ease.out);
        })));
        Art.sparkle(svg, 668, 300, 10);
        await wait(400);
        ctx.success('紙屑「咻」地跳起來，黏在氣球上了！');
      } else {
        // 靜電太少：紙屑最多只抖一下
        const ys = bits.map(b => b._y);
        await tween(900, (t, p) => bits.forEach((b, i) => setPos(b, b._x, ys[i] - (charge > .3 ? Math.abs(Math.sin(p * Math.PI * 4)) * 3 : 0), 1, b._r)), Ease.linear);
        await tween(500, t => setPos(balloon, lerp(668, REST[0], t), lerp(300, REST[1], t)), Ease.inOut);
        ctx.fail('紙屑一動也不動', '氣球還沒有帶夠靜電，要在頭髮上多摩擦幾下。', {
          keep: true,
          onRetry: () => ctx.step('再拿氣球在頭髮上多摩擦幾下，讓電力表變滿！', rubBtn, balloon),
        });
      }
    };
    const attractBtn = ctx.action('🎈 把氣球靠近紙屑', attract);
    draw();
    ctx.step('先拿氣球在頭髮上摩擦，讓氣球帶電！可以按「在頭髮上摩擦」，也可以拖著氣球在頭髮上來回滑。', rubBtn, balloon);
  },
});

/* ---------- 3. 點亮小燈泡（電路） ---------- */
defineExperiment({
  id: 'bulb', cat: 'elec', icon: '💡', title: '點亮小燈泡',
  goal: '把電路接好，讓小燈泡亮起來！',
  hint: '點兩個「？」把缺口補上電線（或按「補上電線」兩次），再按下開關，最後按「測試電路」。',
  safety: '家裡插座的電很危險，絕對不能玩！做電池實驗也要請大人陪著。',
  quiz: {
    q: '燈泡要亮，電路要怎麼樣？',
    options: [
      { t: '連成一圈、沒有缺口', e: '⭕', ok: true },
      { t: '只要有電池就好', e: '🔋' },
      { t: '電線越亂越好', e: '🧶' },
    ],
  },
  explain: '電池裡的電會從一頭出發，沿著電線跑過燈泡，再回到電池的另一頭。電要能跑完一整圈，燈泡才會亮，這一整圈的路叫做「電路」。只要有一個缺口，或是開關沒有接好，電就過不去，燈泡就不會亮。',
  fact: '家裡的電燈開關，就是用來把電路「接起來」或「斷開」的。按一下開關，電路接通，燈就亮；再按一下，電路斷開，燈就關了。',
  summary: '電要從電池出發、繞一整圈再回到電池，燈泡才會亮。這一圈叫「電路」，有缺口電就過不去。',
  setup(ctx) {
    const svg = ctx.svg;
    ctx.room();
    const X1 = 150, Y1 = 120, X2 = 650, Y2 = 400;
    const flow = ElecKit.flow(svg, [[X1, Y2], [X1, Y1], [X2, Y1], [X2, Y2]], 22);
    ElecKit.wire(svg, [
      [X1, Y2, X1, 310], [X1, 210, X1, Y1], [X1, Y1, 382, Y1], [418, Y1, X2, Y1],
      [X2, Y1, X2, 240], [X2, 300, X2, Y2], [X2, Y2, 432, Y2], [370, Y2, 290, Y2], [230, Y2, X1, Y2],
    ]);
    flow.g.parentNode.appendChild(flow.g);
    const batt = ElecKit.battery(svg, X1, 260);
    Art.label(svg, '電池', 72, 260, { size: 18, w: 70 });
    const bulb = ElecKit.bulb(svg, 400, Y1);
    // 開關
    const sw = S('g', {}, svg);
    S('circle', { cx: 370, cy: Y2, r: 9, fill: '#b8c0cc', stroke: '#7d8796', 'stroke-width': 3 }, sw);
    S('circle', { cx: 432, cy: Y2, r: 9, fill: '#b8c0cc', stroke: '#7d8796', 'stroke-width': 3 }, sw);
    const lever = S('g', {}, sw);
    S('line', { x1: 0, y1: 0, x2: 62, y2: 0, stroke: '#7d8796', 'stroke-width': 8, 'stroke-linecap': 'round' }, lever);
    S('circle', { cx: 62, cy: 0, r: 10, fill: '#e63946' }, lever);
    S('rect', { x: 335, y: Y2 - 70, width: 130, height: 95, fill: '#fff', 'fill-opacity': 0 }, sw);
    Art.label(svg, '開關', 400, 455, { size: 18, w: 70 });
    let closed = false;
    const drawSwitch = () => setPos(lever, 370, Y2, 1, closed ? 0 : -40);
    drawSwitch();
    // 兩個缺口
    const gaps = [
      { x1: X2, y1: 240, x2: X2, y2: 300, cx: X2, cy: 270 },
      { x1: 230, y1: Y2, x2: 290, y2: Y2, cx: 260, cy: Y2 },
    ].map(gp => {
      S('circle', { cx: gp.x1, cy: gp.y1, r: 7, fill: '#b8c0cc', stroke: '#7d8796', 'stroke-width': 2 }, svg);
      S('circle', { cx: gp.x2, cy: gp.y2, r: 7, fill: '#b8c0cc', stroke: '#7d8796', 'stroke-width': 2 }, svg);
      const piece = S('g', { opacity: 0 }, svg);
      ElecKit.wire(piece, [[gp.x1, gp.y1, gp.x2, gp.y2]], '#3fbf7f');
      const mk = S('g', {}, svg);
      S('circle', { cx: 0, cy: 0, r: 32, fill: '#fff', stroke: '#e63946', 'stroke-width': 4, 'stroke-dasharray': '8 6' }, mk);
      T('?', 0, 2, 34, mk, { fill: '#e63946' });
      setPos(mk, gp.cx, gp.cy);
      return Object.assign(gp, { piece, mk, filled: false });
    });
    // 電流小點點畫在電線和補上的電線上面，但在電池、燈泡、開關和「？」下面
    [flow.g, batt, bulb.g, sw, ...gaps.map(gp => gp.mk)].forEach(el => svg.appendChild(el));
    loop((dt, t) => gaps.forEach((gp, i) => { if (!gp.filled) setPos(gp.mk, gp.cx, gp.cy, 1 + Math.sin(t * 5 + i) * .08); }));

    const missing = () => gaps.filter(gp => !gp.filled);
    const nextStep = () => {
      const m = missing();
      if (m.length === 2) ctx.step('電路有兩個缺口「？」。點一下缺口，把電線補起來！', m.map(gp => gp.mk), wireBtn);
      else if (m.length === 1) ctx.step(closed ? '開關按下去了，可是還有一個缺口，把它補起來吧！' : '補好一個了！還有一個缺口。', m[0].mk, wireBtn);
      else if (!closed) ctx.step('電線都補好了！再按下開關，把電路接起來。', sw, swBtn);
      else ctx.step('電路接好了！按「測試電路」，看看燈泡會不會亮。', testBtn);
    };
    const fill = async gp => {
      if (gp.filled) return;
      ctx.lock(true);
      gp.filled = true;
      Sfx.click();
      await tween(300, t => { gp.piece.setAttribute('opacity', t); setPos(gp.mk, gp.cx, gp.cy, 1 - t); });
      gp.mk.style.display = 'none';
      Sfx.pop();
      ctx.lock(false);
      nextStep();
    };
    gaps.forEach(gp => ctx.tap(gp.mk, () => fill(gp)));
    const wireBtn = ctx.action('🔌 補上電線', async () => {
      const m = missing();
      if (!m.length) { ctx.toast('缺口都補好了！'); return; }
      await fill(m[0]);
    }, 'btn-blue');
    const toggle = async () => {
      ctx.lock(true);
      closed = !closed;
      const r0 = closed ? -40 : 0, r1 = closed ? 0 : -40;
      await tween(250, t => setPos(lever, 370, Y2, 1, lerp(r0, r1, t)), Ease.out);
      Sfx.click();
      swBtn.innerHTML = closed ? '👆 抬起開關' : '👇 按下開關';
      ctx.lock(false);
      if (closed) nextStep();
      else ctx.step('開關抬起來了，電路斷開了一個口。', sw, swBtn);
    };
    ctx.tap(sw, toggle);
    const swBtn = ctx.action('👇 按下開關', toggle, 'btn-blue');
    const testBtn = ctx.action('⚡ 測試電路', async () => {
      ctx.lock(true);
      const m = missing();
      await wait(500);
      if (!m.length && closed) {
        Sfx.zap();
        flow.start();
        await bulb.set(true);
        await wait(1600);
        ctx.success('電路連成一圈，電流跑來跑去，小燈泡亮起來了！');
        return;
      }
      ctx.pointAt(m.length ? m.map(gp => gp.mk) : [sw]);
      await wait(700);
      ctx.fail('燈泡沒有亮！',
        m.length ? `電線還有 ${m.length} 個缺口，電走到一半就過不去了。` : '開關沒有按下去，電路斷了一個口，電過不去。',
        { keep: true, onRetry: nextStep });
    });
    nextStep();
  },
});

/* ---------- 4. 誰能導電（導體和絕緣體） ---------- */
defineExperiment({
  id: 'conductor', cat: 'elec', icon: '🥄', title: '誰能導電',
  goal: '電路上有一個缺口。找出哪一樣東西放上去，能讓電通過、點亮燈泡！',
  hint: '金屬做的東西才能讓電通過。把「金屬湯匙」拖到缺口上，或點它一下。',
  quiz: {
    q: '為什麼電線外面要包一層塑膠？',
    options: [
      { t: '塑膠不導電，可以保護我們', e: '🛡️', ok: true },
      { t: '讓電線比較漂亮', e: '🎀' },
      { t: '讓電跑得比較快', e: '🏃' },
    ],
  },
  explain: '能讓電通過的東西叫做「導體」，像湯匙、迴紋針這些金屬做的東西都是導體。電過不去的東西叫做「絕緣體」，像塑膠、木頭、橡皮擦都是絕緣體。電線裡面是金屬，讓電通過；外面包著塑膠，讓電不會跑到我們身上。',
  fact: '電工叔叔阿姨修理電線時，會戴橡膠手套、用握把包著塑膠的工具，因為橡膠和塑膠是絕緣體，可以保護他們。',
  summary: '能讓電通過的叫「導體」，像金屬湯匙；電過不去的叫「絕緣體」，像塑膠、木頭、橡皮擦。',
  safety: '家裡插座的電很危險，絕對不能拿東西去插插座！',
  setup(ctx) {
    const svg = ctx.svg;
    ctx.room();
    const X1 = 100, Y1 = 90, X2 = 530, Y2 = 350, GX = 320, G1 = 275, G2 = 365;
    const flow = ElecKit.flow(svg, [[X1, Y2], [X1, Y1], [X2, Y1], [X2, Y2]], 20);
    ElecKit.wire(svg, [
      [X1, Y2, X1, 270], [X1, 170, X1, Y1], [X1, Y1, 297, Y1], [333, Y1, X2, Y1],
      [X2, Y1, X2, Y2], [X2, Y2, G2, Y2], [G1, Y2, X1, Y2],
    ]);
    flow.g.parentNode.appendChild(flow.g);
    ElecKit.battery(svg, X1, 220);
    const bulb = ElecKit.bulb(svg, 315, Y1);
    // 缺口的兩個夾子
    S('circle', { cx: G1, cy: Y2, r: 9, fill: '#b8c0cc', stroke: '#7d8796', 'stroke-width': 3 }, svg);
    S('circle', { cx: G2, cy: Y2, r: 9, fill: '#b8c0cc', stroke: '#7d8796', 'stroke-width': 3 }, svg);
    const slot = S('rect', { x: G1 - 20, y: Y2 - 32, width: G2 - G1 + 40, height: 64, rx: 14, fill: 'none', stroke: '#ffb703', 'stroke-width': 4, 'stroke-dasharray': '10 8' }, svg);
    Art.label(svg, '放在這裡', GX, Y2 + 58, { size: 18, w: 104 });
    loop((dt, t) => slot.setAttribute('opacity', .5 + Math.sin(t * 4) * .4));
    // 材料盤
    S('rect', { x: 578, y: 28, width: 206, height: 446, rx: 20, fill: '#fff', opacity: .75, stroke: '#d7e2f3', 'stroke-width': 4 }, svg);
    const TX = 681, ROWS = [80, 190, 300, 410];
    const make = {
      spoon(g) {
        S('rect', { x: -66, y: -6, width: 82, height: 12, rx: 6, fill: '#c3cad6', stroke: '#8a94a6', 'stroke-width': 2 }, g);
        S('ellipse', { cx: 38, cy: 0, rx: 28, ry: 17, fill: '#d5dbe4', stroke: '#8a94a6', 'stroke-width': 3 }, g);
        S('ellipse', { cx: 32, cy: -5, rx: 10, ry: 5, fill: '#fff', opacity: .8 }, g);
      },
      ruler(g) {
        S('rect', { x: -66, y: -14, width: 132, height: 28, rx: 3, fill: '#9fe0ff', opacity: .9, stroke: '#4fa3d1', 'stroke-width': 2 }, g);
        for (let i = 0; i < 12; i++) S('line', { x1: -58 + i * 10.5, y1: -14, x2: -58 + i * 10.5, y2: i % 5 === 0 ? 2 : -5, stroke: '#2b6c9e', 'stroke-width': 1.5 }, g);
      },
      chopsticks(g) {
        S('path', { d: 'M-66 -12 L66 -7 L66 -3 L-66 -4 Z', fill: '#c68642', stroke: '#8b5a2b', 'stroke-width': 2 }, g);
        S('path', { d: 'M-66 4 L66 3 L66 7 L-66 12 Z', fill: '#c68642', stroke: '#8b5a2b', 'stroke-width': 2 }, g);
      },
      eraser(g) {
        S('rect', { x: -54, y: -18, width: 108, height: 36, rx: 6, fill: '#ff8fab', stroke: '#d9627f', 'stroke-width': 2 }, g);
        S('rect', { x: -12, y: -19, width: 66, height: 38, rx: 3, fill: '#4d96ff', stroke: '#2f6fd1', 'stroke-width': 2 }, g);
      },
    };
    const ITEMS = [
      { id: 'spoon', name: '金屬湯匙', metal: true },
      { id: 'ruler', name: '塑膠尺' },
      { id: 'chopsticks', name: '木頭筷子' },
      { id: 'eraser', name: '橡皮擦' },
    ];
    // 打亂擺放順序，讓答案不會永遠在同一格
    const order = ITEMS.slice().sort(() => Math.random() - .5);
    const items = order.map((it, i) => {
      const y = ROWS[i];
      const lbl = T(it.name, TX, y + 36, 20, svg);
      const g = S('g', {}, svg);
      make[it.id](g);
      S('rect', { x: -72, y: -30, width: 144, height: 60, fill: '#fff', 'fill-opacity': 0 }, g);
      setPos(g, TX, y);
      return Object.assign({}, it, { g, lbl, hx: TX, hy: y, tried: false });
    });
    const spoon = items.find(o => o.metal);

    const test = async o => {
      ctx.lock(true);
      const fx = o.g._x, fy = o.g._y;
      await tween(450, t => setPos(o.g, lerp(fx, GX, t), lerp(fy, Y2, t)), Ease.inOut);
      Sfx.click();
      await wait(500);
      if (o.metal) {
        Sfx.zap();
        flow.start();
        await bulb.set(true);
        o.lbl.setAttribute('fill', '#2f9e44');
        o.lbl.textContent = '✔ ' + o.name;
        await wait(1500);
        ctx.success('金屬湯匙把缺口接起來，電通過了，小燈泡亮起來了！');
        return;
      }
      await wait(600);
      ctx.fail(`${o.name}放上去，燈泡還是暗暗的。`, `${o.name}是「絕緣體」，電過不去。`, {
        keep: true,
        onRetry: async () => {
          o.tried = true;
          o.lbl.setAttribute('fill', '#e63946');
          o.lbl.textContent = '✘ ' + o.name;
          ctx.step(`${o.name}不能讓電通過。再換一樣東西試試看！`, spoon.g);
          ctx.lock(true);
          await tween(400, t => setPos(o.g, lerp(GX, o.hx, t), lerp(Y2, o.hy, t)), Ease.inOut);
          o.g.setAttribute('opacity', .55);
          ctx.lock(false);
        },
      });
    };
    const place = o => {
      if (ctx.busy) return false;
      if (o.tried) { ctx.toast(`${o.name}已經試過了，電過不去喔！`); return false; }
      test(o);
      return true;
    };
    items.forEach(o => ctx.drag(o.g, {
      onDrop(x, y, moved) {
        if (moved < 10 || dist(x, y, GX, Y2) < 100) return place(o);
        return false;
      },
    }));
    ctx.step('電路上有一個缺口，燈泡不會亮。從右邊選一樣東西，拖到缺口上，或點它一下！', spoon.g);
  },
});
