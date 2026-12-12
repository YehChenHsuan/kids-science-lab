/* 🌈 光與顏色：4 個實驗 */
'use strict';

/* ---------- 1. 調出綠色（顏料三原色） ---------- */
defineExperiment({
  id: 'mix-green', cat: 'light', icon: '🎨', title: '調出綠色',
  goal: '綠色顏料用完了！用紅、黃、藍三罐顏料，調出綠色，幫小青蛙塗上顏色。',
  hint: '點「黃色」和「藍色」兩罐顏料，把它們倒進杯子裡，再按「塗上顏色」。',
  quiz: {
    q: '紅色加藍色會變成什麼顏色？',
    options: [
      { t: '紫色', e: '🍇', ok: true },
      { t: '綠色', e: '🥦' },
      { t: '黑色', e: '⚫' },
    ],
  },
  explain: '紅色、黃色、藍色叫做顏料的「三原色」。它們沒辦法用別的顏色調出來，可是把它們兩個兩個混在一起，就能變出新的顏色：黃色加藍色變成綠色，紅色加黃色變成橘色，紅色加藍色變成紫色。',
  fact: '畫家只要有紅、黃、藍三種顏料，就能調出好多好多顏色，像是橘色的橘子、綠色的樹葉、紫色的葡萄。',
  summary: '紅、黃、藍是顏料的三原色。兩種混在一起會變出新顏色：黃加藍變綠色，紅加黃變橘色，紅加藍變紫色。',
  home: '用水彩或手指畫顏料，把黃色和藍色擠在紙上混一混，再試試紅色加黃色、紅色加藍色會變成什麼。',
  setup(ctx) {
    const svg = ctx.svg;
    ctx.room();
    const PAINT = {
      red: { name: '紅色', c: '#e63946' },
      yellow: { name: '黃色', c: '#ffd23f' },
      blue: { name: '藍色', c: '#3a86ff' },
    };
    const MIX = {
      'red+yellow': { name: '橘色', c: '#ff8c1a' },
      'blue+yellow': { name: '綠色', c: '#43b047' },
      'blue+red': { name: '紫色', c: '#8e44ad' },
    };
    const mixOf = arr => arr.length === 1 ? PAINT[arr[0]] : MIX[arr.slice().sort().join('+')];
    const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
    const mixHex = (a, b, t) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], t))).join(',')})`; };

    // 青蛙（先畫白色底，再用會慢慢變寬的裁切框把顏色「刷」上去）
    const frog = S('g', {}, svg); setPos(frog, 640, 245);
    S('ellipse', { cx: 0, cy: 118, rx: 130, ry: 14, fill: 'rgba(0,0,0,.12)' }, frog);
    const frogShapes = (parent, fill) => {
      const st = { fill, stroke: '#2b2d42', 'stroke-width': 5, 'stroke-linejoin': 'round' };
      const g = S('g', {}, parent);
      S('ellipse', Object.assign({ cx: -88, cy: 62, rx: 44, ry: 26 }, st), g);
      S('ellipse', Object.assign({ cx: 88, cy: 62, rx: 44, ry: 26 }, st), g);
      S('ellipse', Object.assign({ cx: 0, cy: 34, rx: 92, ry: 68 }, st), g);
      S('ellipse', Object.assign({ cx: -46, cy: 100, rx: 28, ry: 12 }, st), g);
      S('ellipse', Object.assign({ cx: 46, cy: 100, rx: 28, ry: 12 }, st), g);
      S('ellipse', Object.assign({ cx: 0, cy: -38, rx: 80, ry: 54 }, st), g);
      S('circle', Object.assign({ cx: -46, cy: -84, r: 28 }, st), g);
      S('circle', Object.assign({ cx: 46, cy: -84, r: 28 }, st), g);
      return g;
    };
    frogShapes(frog, '#ffffff');
    const clipId = 'frogclip' + Math.random().toString(36).slice(2, 7);
    const clip = S('clipPath', { id: clipId }, frog);
    const clipRect = S('rect', { x: -140, y: -125, width: 0, height: 250 }, clip);
    const colorLayer = S('g', { 'clip-path': `url(#${clipId})` }, frog);
    const colored = frogShapes(colorLayer, '#ffffff');
    // 眼睛、嘴巴、腮紅
    [-46, 46].forEach(x => {
      S('circle', { cx: x, cy: -86, r: 15, fill: '#fff', stroke: '#2b2d42', 'stroke-width': 3 }, frog);
      S('circle', { cx: x + 3, cy: -86, r: 8, fill: '#2b2d42' }, frog);
      S('circle', { cx: x + 6, cy: -89, r: 3, fill: '#fff' }, frog);
    });
    S('path', { d: 'M-34 -22 Q0 6 34 -22', stroke: '#2b2d42', 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' }, frog);
    S('circle', { cx: -56, cy: -26, r: 9, fill: '#ff9fb2', opacity: .6 }, frog);
    S('circle', { cx: 56, cy: -26, r: 9, fill: '#ff9fb2', opacity: .6 }, frog);
    Art.label(svg, '幫青蛙塗上綠色', 640, 60, { size: 20, w: 180 });

    // 調色杯
    const cup = Art.beaker(svg, 455, 425, 130, 150, { level: 0, color: '#ffffff' });
    Art.label(svg, '調色杯', 455, 245, { size: 18, w: 90 });

    // 三罐顏料
    const pots = {};
    [['red', 85], ['yellow', 195], ['blue', 305]].forEach(([id, x]) => {
      const g = S('g', {}, svg); setPos(g, x, 420);
      S('rect', { x: -45, y: -84, width: 90, height: 84, rx: 12, fill: '#f1f3f8', stroke: '#b8c2d6', 'stroke-width': 4 }, g);
      S('ellipse', { cx: 0, cy: -84, rx: 45, ry: 13, fill: PAINT[id].c, stroke: '#b8c2d6', 'stroke-width': 4 }, g);
      S('path', { d: 'M-30 -80 Q-30 -56 -24 -50 Q-18 -56 -18 -78 Z', fill: PAINT[id].c }, g);
      S('rect', { x: -32, y: -48, width: 64, height: 30, rx: 8, fill: PAINT[id].c, opacity: .9 }, g);
      T(PAINT[id].name, x, 456, 22, svg);
      pots[id] = { g, x };
    });

    let inCup = [];
    const addPaint = async id => {
      if (inCup.includes(id)) { ctx.toast(`杯子裡已經有${PAINT[id].name}了！`); return; }
      if (inCup.length >= 2) { ctx.toast('杯子滿了！先按「倒掉重來」。'); ctx.pointAt([emptyBtn]); return; }
      ctx.lock(true);
      const p = pots[id];
      await tween(220, t => setPos(p.g, p.x, 420 - Math.sin(t * Math.PI) * 18));
      const blob = S('circle', { cx: p.x, cy: 330, r: 16, fill: PAINT[id].c, stroke: '#fff', 'stroke-width': 3 }, svg);
      await tween(550, t => {
        blob.setAttribute('cx', lerp(p.x, 455, t));
        blob.setAttribute('cy', lerp(330, 290, t) - Math.sin(t * Math.PI) * 110);
      }, Ease.inOut);
      blob.remove(); Sfx.drop();
      const before = inCup.length ? mixOf(inCup).c : PAINT[id].c;
      inCup.push(id);
      const l0 = cup.level, l1 = inCup.length * .38;
      if (inCup.length === 1) cup.setColor(PAINT[id].c);
      await tween(350, t => cup.setLevel(lerp(l0, l1, t)));
      if (inCup.length === 2) {
        // 用湯匙攪一攪，顏色慢慢混在一起
        const spoon = S('g', {}, svg); E('🥄', 0, 0, 52, spoon);
        const after = mixOf(inCup).c;
        Sfx.noise(.8, .06, 700);
        await tween(900, (t, p2) => {
          setPos(spoon, 455 + Math.sin(p2 * Math.PI * 6) * 30, 300, 1, 150 + Math.sin(p2 * Math.PI * 6) * 15);
          cup.setColor(mixHex(before, after, t));
        }, Ease.linear);
        spoon.remove();
        cup.setColor(after);
        Sfx.pop();
      }
      ctx.lock(false);
      if (inCup.length === 1) {
        ctx.step(`杯子裡有${PAINT[id].name}了。再點一罐顏料，加進第二種顏色！`, pick.el);
      } else {
        const m = mixOf(inCup);
        const [a, b] = inCup.map(k => PAINT[k].name);
        if (m.name === '綠色') ctx.step(`${a}加${b}，變成綠色了！按「塗上顏色」幫青蛙上色。`, paintBtn);
        else ctx.step(`${a}加${b}，變成${m.name}了！要用這個顏色就按「塗上顏色」，想重新調就按「倒掉重來」。`, paintBtn, emptyBtn);
      }
    };
    Object.keys(pots).forEach(id => ctx.tap(pots[id].g, () => addPaint(id)));
    const pick = ctx.choices('點顏料，倒進杯子裡：', [
      { id: 'red', label: '紅色', e: '🔴' },
      { id: 'yellow', label: '黃色', e: '🟡' },
      { id: 'blue', label: '藍色', e: '🔵' },
    ], id => addPaint(id), { multi: true });

    const emptyBtn = ctx.action('🗑️ 倒掉重來', async () => {
      if (!inCup.length) { ctx.toast('杯子本來就是空的喔！'); return; }
      ctx.lock(true);
      const l0 = cup.level;
      await tween(350, t => setPos(cup.g, 455, 425, 1, -t * 40));
      Sfx.splash();
      await tween(500, t => cup.setLevel(lerp(l0, 0, t)));
      await tween(300, t => setPos(cup.g, 455, 425, 1, -40 + t * 40));
      inCup = [];
      ctx.lock(false);
      ctx.step('杯子洗乾淨了！重新選兩種顏料，調出綠色吧。', pick.el);
    }, 'btn-blue');

    const paintBtn = ctx.action('🖌️ 塗上顏色', async () => {
      if (!inCup.length) { ctx.toast('杯子裡還沒有顏料喔！先點顏料罐。'); ctx.pointAt([pick.el]); return; }
      ctx.lock(true);
      const m = mixOf(inCup);
      $$('ellipse, circle', colored).forEach(el => el.setAttribute('fill', m.c));
      const brush = S('g', {}, svg); E('🖌️', 0, 0, 60, brush);
      Sfx.whoosh();
      await tween(1600, (t, p2) => {
        clipRect.setAttribute('width', 280 * t);
        setPos(brush, 640 - 120 + 240 * t, 245 + Math.sin(p2 * Math.PI * 8) * 80 - 20, 1, -20);
      }, Ease.linear);
      brush.remove();
      const names = inCup.map(k => PAINT[k].name);
      if (m.name === '綠色') {
        Sfx.boing();
        await tween(600, t => setPos(frog, 640, 245 - Math.sin(t * Math.PI) * 50), Ease.out);
        Art.sparkle(svg, 640, 200, 12);
        ctx.success('黃色加藍色調出了綠色，小青蛙變得綠油油的！');
      } else if (inCup.length === 1) {
        ctx.fail(`只有${names[0]}，青蛙變成${names[0]}的青蛙了！`,
          '只用一種顏色，不會變出新顏色。要把兩種顏色混在一起，才能變出新的顏色。');
      } else {
        ctx.fail(`${names[0]}加${names[1]}變成${m.name}了，青蛙變成${m.name}的青蛙！`,
          '只要加了紅色，就調不出綠色喔。綠色要用另外兩種顏色混出來。');
      }
    });
    ctx.step('小青蛙還沒有顏色，可是綠色顏料用完了！點兩罐顏料倒進杯子裡，調出綠色吧。', pick.el);
  },
});

/* ---------- 2. 三稜鏡彩虹（白光的色散） ---------- */
defineExperiment({
  id: 'prism', cat: 'light', icon: '🔺', title: '三稜鏡彩虹',
  goal: '在黑黑的房間裡，用手電筒和三稜鏡，在牆上變出一道彩虹！',
  hint: '把三稜鏡拖到中間的架子上（或按「把三稜鏡放到光線上」），再按「打開手電筒」。',
  quiz: {
    q: '彩虹的顏色是從哪裡來的？',
    options: [
      { t: '本來就藏在白光裡', e: '💡', ok: true },
      { t: '三稜鏡上塗了顏料', e: '🖍️' },
      { t: '手電筒是彩色的', e: '🔦' },
    ],
  },
  explain: '手電筒的白光看起來只有一種顏色，其實裡面藏著紅、橙、黃、綠、藍、靛、紫好多種顏色。光穿過三稜鏡的時候會「轉彎」，每一種顏色轉彎的多少不一樣：紅色轉得最少，紫色轉得最多。本來混在一起的顏色就這樣分開，排成一道彩虹了。',
  fact: '下過雨後，空氣裡有好多小水滴。每一顆小水滴都像一個小小的三稜鏡，把太陽的白光分成好多顏色，天空就出現彩虹了。',
  summary: '白光裡藏著很多種顏色。光穿過三稜鏡會轉彎，每種顏色轉彎的多少不一樣，就分開變成彩虹。',
  home: '晴天時背對太陽，請大人用水管噴出細細的水霧，就有機會看到小彩虹。',
  setup(ctx) {
    const svg = ctx.svg;
    ctx.room({ dark: .78 });
    const BY = 280; // 光線的高度
    // 牆壁
    const wall = S('rect', { x: 700, y: 40, width: 85, height: 380, rx: 8, fill: '#4a5272', stroke: '#6d769a', 'stroke-width': 4 }, svg);
    Art.label(svg, '牆壁', 742, 455, { size: 18, w: 76 });
    // 手電筒和架子
    S('rect', { x: 45, y: BY + 18, width: 30, height: 420 - BY - 18, fill: '#7b6a58' }, svg);
    const torch = S('g', {}, svg); setPos(torch, 95, BY);
    S('rect', { x: -70, y: -18, width: 72, height: 36, rx: 8, fill: '#4a5068', stroke: '#2b2d42', 'stroke-width': 3 }, torch);
    S('path', { d: 'M0 -18 L28 -28 L28 28 L0 18 Z', fill: '#6c7390', stroke: '#2b2d42', 'stroke-width': 3, 'stroke-linejoin': 'round' }, torch);
    const lens = S('ellipse', { cx: 28, cy: 0, rx: 5, ry: 26, fill: '#9aa0b5' }, torch);
    const torchBtn = S('circle', { cx: -34, cy: -18, r: 7, fill: '#e63946' }, torch);
    Art.label(svg, '手電筒', 70, 230, { size: 18, w: 92 });
    // 中間的架子
    S('rect', { x: 362, y: 330, width: 76, height: 90, rx: 6, fill: '#8d7b68', stroke: '#5e5044', 'stroke-width': 3 }, svg);
    Art.label(svg, '架子', 400, 455, { size: 18, w: 70 });
    // 光會走的路線（虛線）
    const guide = S('line', { x1: 125, y1: BY, x2: 700, y2: BY, stroke: '#fff', 'stroke-width': 3, 'stroke-dasharray': '10 12', opacity: .3 }, svg);
    const beams = S('g', { style: { pointerEvents: 'none' } }, svg);
    // 三稜鏡
    const prism = S('g', {}, svg);
    S('path', { d: 'M0 -62 L-56 36 L56 36 Z', fill: 'rgba(190,230,255,.45)', stroke: '#cdeeff', 'stroke-width': 4, 'stroke-linejoin': 'round' }, prism);
    S('path', { d: 'M-6 -40 L-34 12', stroke: '#fff', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: .7 }, prism);
    S('rect', { x: -66, y: -70, width: 132, height: 114, fill: '#fff', 'fill-opacity': 0 }, prism);
    const HOME = [230, 384], SPOT = [400, 294];
    setPos(prism, HOME[0], HOME[1]);
    const pLabel = Art.label(svg, '三稜鏡', 230, 455, { size: 18, w: 92 });
    let placed = false;

    const placePrism = async () => {
      ctx.lock(true);
      const fx = prism._x, fy = prism._y;
      await tween(500, t => setPos(prism, lerp(fx, SPOT[0], t), lerp(fy, SPOT[1], t) - Math.sin(t * Math.PI) * 60), Ease.inOut);
      Sfx.drop();
      placed = true; pLabel.style.display = 'none';
      placeBtn.innerHTML = '✅ 三稜鏡放好了';
      ctx.lock(false);
      ctx.step('三稜鏡放好了！按「打開手電筒」，看看牆上會出現什麼。', lightBtn);
    };
    ctx.drag(prism, {
      onDrop(x, y) {
        if (!placed && dist(x, y, SPOT[0], SPOT[1]) < 120) { placePrism(); return true; }
        return false;
      },
    });
    const placeBtn = ctx.action('🔺 把三稜鏡放到光線上', async () => {
      if (placed) { ctx.toast('三稜鏡已經放好了！'); return; }
      await placePrism();
    }, 'btn-blue');

    const lightBtn = ctx.action('🔦 打開手電筒', async () => {
      ctx.lock(true);
      Sfx.click();
      torchBtn.setAttribute('fill', '#3fbf7f');
      lens.setAttribute('fill', '#fff8d6');
      guide.style.display = 'none';
      const glowL = S('circle', { cx: 123, cy: BY, r: 30, fill: '#fff6c0', opacity: .5 }, beams);
      const beam = S('polygon', { fill: '#fffdf0', opacity: .85 }, beams);
      const endX = placed ? 373 : 700;
      Sfx.whoosh();
      await tween(placed ? 450 : 700, t => {
        const x = lerp(123, endX, t);
        beam.setAttribute('points', `123,${BY - 9} 123,${BY + 9} ${x},${BY + 11} ${x},${BY - 11}`);
      }, Ease.linear);
      if (placed) {
        // 光在三稜鏡裡轉彎
        const inside = S('polygon', { points: `373,${BY - 11} 373,${BY + 11} 373,${BY + 11} 373,${BY - 11}`, fill: '#fffdf0', opacity: .7 }, beams);
        await tween(250, t => {
          const x = lerp(373, 434, t), y = lerp(BY, BY + 12, t);
          inside.setAttribute('points', `373,${BY - 11} 373,${BY + 11} ${x},${y + 8} ${x},${y - 8}`);
        }, Ease.linear);
        const COLORS = ['#ff3b3b', '#ff9f1c', '#ffe14d', '#4cd964', '#3a86ff', '#4b3fbf', '#a65de5'];
        const ex = 434, ey = BY + 12, top = 186, bh = 30;
        const fans = COLORS.map(c => S('polygon', { fill: c, opacity: .8 }, beams));
        const bands = COLORS.map((c, i) => S('rect', { x: 700, y: top + i * bh, width: 85, height: bh, fill: c, opacity: 0 }, beams));
        Sfx.zap();
        await tween(900, t => {
          const x = lerp(ex, 700, t);
          fans.forEach((f, i) => {
            const y1 = lerp(ey, top + i * bh, t), y2 = lerp(ey, top + (i + 1) * bh, t);
            f.setAttribute('points', `${ex},${ey - 3 + i} ${x},${y1} ${x},${y2} ${ex},${ey - 2 + i}`);
          });
        }, Ease.out);
        await tween(500, t => bands.forEach(b => b.setAttribute('opacity', t * .95)));
        Art.sparkle(svg, 742, 290, 12);
        await wait(500);
        ctx.success('白白的光穿過三稜鏡，在牆上變出一道七彩的彩虹！');
      } else {
        const spot = S('ellipse', { cx: 712, cy: BY, rx: 0, ry: 0, fill: '#ffffff', opacity: .9 }, beams);
        await tween(400, t => { spot.setAttribute('rx', 16 * t); spot.setAttribute('ry', 34 * t); });
        wall.setAttribute('fill', '#5a6386');
        await wait(1200);
        ctx.fail('牆上只有一個白白的光點，沒有彩虹。', '光沒有穿過三稜鏡，白光就不會分開變成彩虹的顏色。');
      }
    });
    ctx.step('房間好暗喔。手電筒會照出白白的光，光會沿著虛線走。先把三稜鏡放到中間的架子上。', placeBtn, prism);
  },
});

/* ---------- 3. 影子變魔術（光直線前進） ---------- */
defineExperiment({
  id: 'shadow', cat: 'light', icon: '🐰', title: '影子變魔術',
  goal: '牆上有一個大兔子的框框。移動小兔子，讓它的影子剛好變得跟框框一樣大！',
  hint: '把拉桿往左拉到「2」左右，讓小兔子靠近手電筒，再按「比一比」。',
  quiz: {
    q: '怎樣讓影子變大？',
    options: [
      { t: '讓東西靠近光', e: '🔦', ok: true },
      { t: '讓東西靠近牆壁', e: '🧱' },
      { t: '把燈關掉', e: '🌑' },
    ],
  },
  explain: '光是走直線的，碰到不透明的東西就過不去，東西後面就出現一塊暗暗的地方，那就是「影子」。東西離光越近，擋住的光就越多，影子就越大；東西離光越遠、越靠近牆壁，擋住的光就越少，影子就越小。',
  fact: '晚上用手電筒照牆壁，用手比出狗狗、小鳥的樣子，就能玩「手影戲」。手靠近燈，影子就變得好大！',
  summary: '光走直線，被東西擋住就形成影子。東西離光越近，影子越大；離光越遠，影子越小。',
  home: '晚上請大人關燈，用手電筒照著牆壁，把玩偶前後移動，看看影子怎麼變大、變小。',
  setup(ctx) {
    const svg = ctx.svg;
    ctx.room({ dark: .55 });
    const LX = 110, LY = 230, WX = 715, D = WX - LX;
    const xOf = v => 200 + v * 40;           // 拉桿 0~10 → 兔子位置
    const kOf = v => D / (xOf(v) - LX);      // 影子放大倍數（相似三角形）
    const KT = kOf(2);                       // 框框的大小 = 拉桿在 2 時的影子

    // 兔子的形狀（玩具和影子用同一個形狀）
    const bunnyShape = (parent, st) => {
      const g = S('g', {}, parent);
      const a = o => Object.assign(o, st);
      S('ellipse', a({ cx: -8, cy: -30, rx: 7, ry: 17, transform: 'rotate(-12 -8 -30)' }), g);
      S('ellipse', a({ cx: 9, cy: -30, rx: 7, ry: 17, transform: 'rotate(12 9 -30)' }), g);
      S('circle', a({ cx: -26, cy: 20, r: 8 }), g);
      S('ellipse', a({ cx: -4, cy: 18, rx: 23, ry: 21 }), g);
      S('circle', a({ cx: 2, cy: -8, r: 17 }), g);
      S('ellipse', a({ cx: 8, cy: 38, rx: 11, ry: 5 }), g);
      return g;
    };

    // 手電筒照出來的光
    S('polygon', { points: `${LX},${LY - 14} ${LX},${LY + 14} 640,440 640,20`, fill: '#fff3b0', opacity: .16 }, svg);
    // 牆壁
    const wallClipId = 'wallclip' + Math.random().toString(36).slice(2, 7);
    const wc = S('clipPath', { id: wallClipId }, svg);
    S('rect', { x: 640, y: 20, width: 150, height: 420, rx: 8 }, wc);
    S('rect', { x: 640, y: 20, width: 150, height: 420, rx: 8, fill: '#f6efdc', stroke: '#d8ccaf', 'stroke-width': 4 }, svg);
    const onWall = S('g', { 'clip-path': `url(#${wallClipId})` }, svg);
    const shadow = bunnyShape(onWall, { fill: '#2b2d42', opacity: .85 });
    const outline = bunnyShape(onWall, { fill: 'none', stroke: '#e63946', 'stroke-width': 4, 'stroke-dasharray': '10 8', 'vector-effect': 'non-scaling-stroke' });
    outline.setAttribute('transform', `translate(${WX} ${LY}) scale(${(KT * .55).toFixed(3)} ${KT.toFixed(3)})`);
    Art.label(svg, '大兔子框框', WX, 465, { size: 18, w: 120 });
    // 從燈經過兔子頭頂、腳底到牆上的兩條光線
    const rayTop = S('line', { stroke: '#ffe066', 'stroke-width': 2.5, 'stroke-dasharray': '6 8', opacity: .8 }, svg);
    const rayBot = S('line', { stroke: '#ffe066', 'stroke-width': 2.5, 'stroke-dasharray': '6 8', opacity: .8 }, svg);

    // 手電筒
    S('rect', { x: 50, y: LY + 18, width: 26, height: 420 - LY - 18, fill: '#7b6a58' }, svg);
    const torch = S('g', {}, svg); setPos(torch, LX - 30, LY);
    S('rect', { x: -60, y: -18, width: 62, height: 36, rx: 8, fill: '#4a5068', stroke: '#2b2d42', 'stroke-width': 3 }, torch);
    S('path', { d: 'M0 -18 L26 -28 L26 28 L0 18 Z', fill: '#6c7390', stroke: '#2b2d42', 'stroke-width': 3, 'stroke-linejoin': 'round' }, torch);
    S('ellipse', { cx: 28, cy: 0, rx: 5, ry: 26, fill: '#fff8d6' }, torch);
    S('circle', { cx: LX, cy: LY, r: 26, fill: '#fff6c0', opacity: .45 }, svg);

    // 軌道和刻度
    S('rect', { x: 190, y: 396, width: 420, height: 10, rx: 5, fill: '#9aa3b5' }, svg);
    for (let v = 0; v <= 10; v += 2) {
      S('rect', { x: xOf(v) - 2, y: 406, width: 4, height: 12, fill: '#9aa3b5' }, svg);
      T(String(v), xOf(v), 440, 20, svg);
    }
    // 小兔子玩偶（插在可以滑動的底座上）
    const bunny = S('g', {}, svg);
    S('rect', { x: -4, y: 40, width: 8, height: 130, fill: '#c9b79c' }, bunny);
    S('rect', { x: -22, y: 162, width: 44, height: 14, rx: 6, fill: '#6d5a48' }, bunny);
    bunnyShape(bunny, { fill: '#ffffff', stroke: '#e0a9b8', 'stroke-width': 3 });
    S('circle', { cx: 9, cy: -11, r: 3, fill: '#2b2d42' }, bunny);
    S('circle', { cx: 18, cy: -4, r: 3, fill: '#ff8fab' }, bunny);
    S('ellipse', { cx: -8, cy: -30, rx: 3, ry: 11, fill: '#ffc2d1', transform: 'rotate(-12 -8 -30)' }, bunny);
    S('ellipse', { cx: 9, cy: -30, rx: 3, ry: 11, fill: '#ffc2d1', transform: 'rotate(12 9 -30)' }, bunny);
    S('rect', { x: -40, y: -55, width: 80, height: 230, fill: '#fff', 'fill-opacity': 0 }, bunny);

    let v = 8;
    const update = nv => {
      v = clamp(nv, 0, 10);
      const bx = xOf(v), k = kOf(v);
      setPos(bunny, bx, LY);
      shadow.setAttribute('transform', `translate(${WX} ${LY}) scale(${(k * .55).toFixed(3)} ${k.toFixed(3)})`);
      rayTop.setAttribute('x1', LX); rayTop.setAttribute('y1', LY); rayTop.setAttribute('x2', 640); rayTop.setAttribute('y2', LY - 47 * (640 - LX) / (bx - LX));
      rayBot.setAttribute('x1', LX); rayBot.setAttribute('y1', LY); rayBot.setAttribute('x2', 640); rayBot.setAttribute('y2', LY + 42 * (640 - LX) / (bx - LX));
    };
    let firstMove = true;
    const moved = () => {
      if (!firstMove) return;
      firstMove = false;
      ctx.step('影子的大小變了！等影子跟框框差不多大，就按「比一比」。', checkBtn);
    };
    const slider = ctx.slider('移動小兔子', { min: 0, max: 10, step: .5, value: v, left: '🔦 靠近手電筒', right: '靠近牆壁 🧱' }, nv => { update(nv); moved(); });
    ctx.drag(bunny, {
      bounds: { x1: xOf(0), y1: LY, x2: xOf(10), y2: LY },
      onMove(x) { const nv = (x - 200) / 40; slider.value = nv; slider._v = slider.value; update(nv); },
      onDrop(x) {
        const nv = Math.round((x - 200) / 40 * 2) / 2;
        slider.value = nv; slider._v = slider.value; update(nv); moved();
        return true;
      },
    });
    const checkBtn = ctx.action('📏 比一比', async () => {
      ctx.lock(true);
      const ratio = kOf(v) / KT;
      Sfx.pick();
      await tween(900, (t, p) => outline.setAttribute('opacity', .4 + .6 * Math.abs(Math.cos(p * Math.PI * 3))), Ease.linear);
      outline.setAttribute('opacity', 1);
      const again = { keep: true, onRetry: () => ctx.step('再移動小兔子試試看，讓影子剛好填滿框框。', slider, bunny) };
      if (ratio >= .86 && ratio <= 1.16) {
        await tween(500, t => shadow.setAttribute('opacity', .85 - t * .2));
        Art.sparkle(svg, WX, LY, 12);
        ctx.success('小兔子靠近手電筒，影子變成跟框框一樣大的大兔子了！');
      } else if (ratio < .86) {
        ctx.fail('影子太小了，裝不滿大兔子的框框。', '小兔子離手電筒太遠了，擋住的光比較少，影子就小小的。往手電筒那邊移過去吧。', again);
      } else {
        ctx.fail('影子太大了，超出框框了！', '小兔子離手電筒太近，擋住了太多光，影子變得太大。往牆壁那邊挪一點點。', again);
      }
    });
    update(v);
    ctx.step('手電筒照著小兔子，牆上出現了小小的影子。拉動拉桿移動小兔子，讓影子剛好填滿紅色的框框！', slider, bunny);
  },
});

/* ---------- 4. 放大鏡偵探（凸透鏡） ---------- */
defineExperiment({
  id: 'magnifier', cat: 'light', icon: '🔍', title: '放大鏡偵探',
  goal: '葉子上有一隻好小好小的螞蟻。調整放大鏡的高度，幫螞蟻拍一張又大又清楚的照片！',
  hint: '把拉桿慢慢拉到中間（大約「5」的位置），等圓圈裡的螞蟻又大又清楚，再按「拍照！」。',
  safety: '絕對不可以用放大鏡看太陽，眼睛會受傷！也不要拿放大鏡對著太陽照東西，可能會燒起來。',
  quiz: {
    q: '放大鏡為什麼能把東西變大？',
    options: [
      { t: '中間厚的鏡片讓光轉彎', e: '🔍', ok: true },
      { t: '鏡片上畫了大螞蟻', e: '🖍️' },
      { t: '螞蟻自己變大了', e: '🐜' },
    ],
  },
  explain: '放大鏡的鏡片中間厚、旁邊薄，叫做「凸透鏡」。光穿過凸透鏡的時候會轉彎，讓我們的眼睛看到一個比真的東西還要大的影像。放大鏡要拿在剛剛好的高度，看起來才會又大又清楚；太近或太遠，看起來就會糊糊的。',
  fact: '眼鏡、相機、望遠鏡和顯微鏡裡面都有透鏡，幫我們看清楚很小或很遠的東西。',
  summary: '放大鏡是中間厚、旁邊薄的「凸透鏡」，讓光轉彎，就能看到放大的影像。要拿在剛好的高度才會清楚。',
  home: '請大人陪你，用放大鏡看看葉子和手指頭的紋路，慢慢上下移動放大鏡，找到最清楚的位置。',
  setup(ctx) {
    const svg = ctx.svg;
    ctx.room({ wall: ['#eefbe8', '#d9f0cf'] });
    const yOf = v => lerp(398, 150, v / 10);
    // 尺
    S('rect', { x: 34, y: 140, width: 36, height: 272, rx: 6, fill: '#fff3c4', stroke: '#e0c46c', 'stroke-width': 3 }, svg);
    for (let v = 0; v <= 10; v += 2) {
      S('line', { x1: 58, y1: yOf(v), x2: 70, y2: yOf(v), stroke: '#a88c2d', 'stroke-width': 3 }, svg);
      T(String(v), 46, yOf(v), 18, svg, { fill: '#7a6320' });
    }
    // 葉子和小螞蟻（側面看）
    S('path', { d: 'M90 414 Q220 396 360 414 Q220 424 90 414 Z', fill: '#5fb544', stroke: '#3f8a2c', 'stroke-width': 3 }, svg);
    E('🐜', 222, 404, 16, svg);
    Art.label(svg, '葉子上的小螞蟻', 225, 458, { size: 18, w: 170 });
    // 眼睛
    E('👁️', 222, 72, 46, svg);
    const sight = S('line', { x1: 222, y1: 98, x2: 222, y2: 398, stroke: '#7a8aa8', 'stroke-width': 2.5, 'stroke-dasharray': '6 8' }, svg);
    // 放大鏡（側面）
    const mag = S('g', {}, svg);
    S('rect', { x: 82, y: -7, width: 110, height: 14, rx: 7, fill: '#c0392b', stroke: '#8e2a20', 'stroke-width': 2 }, mag);
    S('path', { d: 'M-80 0 Q0 -18 80 0 Q0 18 -80 0 Z', fill: 'rgba(170,220,255,.65)', stroke: '#5aa0d8', 'stroke-width': 4 }, mag);
    S('rect', { x: -86, y: -24, width: 284, height: 48, fill: '#fff', 'fill-opacity': 0 }, mag);

    // 右邊：從放大鏡看到的畫面
    const VX = 600, VY = 245, VR = 172;
    const uid = Math.random().toString(36).slice(2, 7);
    const defs = S('defs', {}, svg);
    const filt = S('filter', { id: 'mblur' + uid, x: '-30%', y: '-30%', width: '160%', height: '160%' }, defs);
    const blur = S('feGaussianBlur', { stdDeviation: 0 }, filt);
    const vclip = S('clipPath', { id: 'mview' + uid }, defs);
    S('circle', { cx: VX, cy: VY, r: VR }, vclip);
    T('從放大鏡看到的', VX, 42, 20, svg);
    S('circle', { cx: VX, cy: VY, r: VR, fill: '#7cc95a' }, svg);
    const view = S('g', { 'clip-path': `url(#mview${uid})` }, svg);
    const zoom = S('g', { filter: `url(#mblur${uid})` }, view);
    // 放大後的葉脈和螞蟻（以螞蟻為中心）
    S('rect', { x: -260, y: -260, width: 520, height: 520, fill: '#7cc95a' }, zoom);
    S('path', { d: 'M-260 30 L260 -10', stroke: '#a8e08a', 'stroke-width': 7 }, zoom);
    for (let i = -3; i <= 3; i++) S('path', { d: `M${i * 70} ${28 - i * 6} L${i * 70 + 70} -90 M${i * 70} ${28 - i * 6} L${i * 70 + 60} 120`, stroke: '#9bd87c', 'stroke-width': 4 }, zoom);
    const ant = S('g', {}, zoom);
    const legs = S('g', { stroke: '#2b2d42', 'stroke-width': 1.6, fill: 'none', 'stroke-linecap': 'round' }, ant);
    [[-4, -1], [0, 1], [4, 1]].forEach(([x]) => {
      S('path', { d: `M${x} 0 L${x - 4} -9 L${x - 8} -13` }, legs);
      S('path', { d: `M${x} 0 L${x - 4} 9 L${x - 8} 13` }, legs);
    });
    S('ellipse', { cx: -13, cy: 0, rx: 9, ry: 6.5, fill: '#3b2f2f' }, ant);
    S('ellipse', { cx: 0, cy: 0, rx: 5, ry: 3.6, fill: '#3b2f2f' }, ant);
    S('circle', { cx: 10, cy: 0, r: 5, fill: '#3b2f2f' }, ant);
    S('circle', { cx: 12, cy: -2, r: 1.3, fill: '#fff' }, ant);
    const ants = S('g', { stroke: '#2b2d42', 'stroke-width': 1.3, fill: 'none', 'stroke-linecap': 'round' }, ant);
    const antL = S('path', {}, ants), antR = S('path', {}, ants);
    S('circle', { cx: VX, cy: VY, r: VR, fill: 'none', stroke: '#8d6e63', 'stroke-width': 14 }, svg);
    S('circle', { cx: VX, cy: VY, r: VR - 10, fill: 'none', stroke: '#fff', 'stroke-width': 3, opacity: .5 }, svg);
    const flash = S('circle', { cx: VX, cy: VY, r: VR, fill: '#fff', opacity: 0, style: { pointerEvents: 'none' } }, svg);

    loop((dt, t) => {
      const w = Math.sin(t * 6) * 3;
      antL.setAttribute('d', `M13 -3 Q18 ${-10 + w} 23 ${-11 + w}`);
      antR.setAttribute('d', `M13 3 Q18 ${10 - w} 23 ${11 - w}`);
    });

    let v = 1;
    const sdOf = x => Math.max(0, Math.abs(x - 5) - .5) * 2;
    const update = nv => {
      v = clamp(nv, 0, 10);
      const y = yOf(v);
      setPos(mag, 222, y);
      sight.setAttribute('y2', 398);
      const s = .7 + v * .55;
      zoom.setAttribute('transform', `translate(${VX} ${VY}) scale(${s.toFixed(3)})`);
      blur.setAttribute('stdDeviation', sdOf(v).toFixed(2));
    };
    let firstMove = true;
    const slider = ctx.slider('放大鏡的高度', { min: 0, max: 10, step: .5, value: v, left: '貼近葉子', right: '拿得很高' }, nv => {
      update(nv);
      if (firstMove) { firstMove = false; ctx.step('圓圈裡的螞蟻變了！等螞蟻又大又清楚的時候，按「拍照！」。', photoBtn); }
    });
    // 也可以直接上下拖動放大鏡
    ctx.drag(mag, {
      bounds: { x1: 222, y1: yOf(10), x2: 222, y2: yOf(0) },
      onMove(x, y) { const nv = (398 - y) / 24.8; slider.value = nv; slider._v = slider.value; update(nv); },
      onDrop(x, y) {
        const nv = Math.round((398 - y) / 24.8 * 2) / 2;
        slider.value = nv; slider._v = slider.value; update(nv);
        if (firstMove) { firstMove = false; ctx.step('圓圈裡的螞蟻變了！等螞蟻又大又清楚的時候，按「拍照！」。', photoBtn); }
        return true;
      },
    });
    const photoBtn = ctx.action('📸 拍照！', async () => {
      ctx.lock(true);
      Sfx.click(); Sfx.noise(.15, .1, 3000);
      await tween(450, t => flash.setAttribute('opacity', 1 - t), Ease.out);
      await wait(400);
      const again = { keep: true, onRetry: () => ctx.step('再慢慢調整放大鏡的高度，看圓圈裡的螞蟻什麼時候最清楚。', slider) };
      if (Math.abs(v - 5) <= 1) {
        const frame = S('rect', { x: VX - VR - 14, y: VY - VR - 14, width: VR * 2 + 28, height: VR * 2 + 28, rx: 24, fill: 'none', stroke: '#ffcf3f', 'stroke-width': 8 }, svg);
        Art.sparkle(svg, VX, VY, 12);
        await tween(500, t => frame.setAttribute('opacity', t));
        ctx.success('拍到了！放大鏡下的小螞蟻又大又清楚，連觸角和六隻腳都看得清清楚楚！');
      } else if (v < 5) {
        ctx.fail('照片看起來糊糊的！', '放大鏡離葉子太近了，還沒到看得最清楚的高度。把放大鏡慢慢往上拿高一點。', again);
      } else {
        ctx.fail('照片看起來糊糊的！', '放大鏡拿得太高了，超過看得最清楚的高度。把放大鏡往下降一點。', again);
      }
    });
    update(v);
    ctx.step('葉子上有一隻好小的螞蟻。拉動拉桿，調整放大鏡的高度，看看右邊圓圈裡的螞蟻！', slider, mag);
  },
});
