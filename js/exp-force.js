/* 🚀 力與運動：5 個實驗 */
'use strict';

/* ---------- 1. 雞蛋降落傘（空氣阻力） ---------- */
defineExperiment({
  id: 'parachute', cat: 'force', icon: '🪂', title: '雞蛋降落傘',
  goal: '雞蛋寶寶要從高高的陽台下來。幫它選一個降落傘，讓它平安落地、不摔破！',
  hint: '選「大降落傘」，再按「放手！」。',
  quiz: {
    q: '大降落傘為什麼讓雞蛋慢慢掉下來？',
    options: [
      { t: '大大的傘兜住很多空氣，空氣往上頂', e: '🪂', ok: true },
      { t: '降落傘很輕', e: '🪶' },
      { t: '雞蛋會飛', e: '🕊️' },
    ],
  },
  explain: '東西往下掉的時候，會撞到很多看不見的空氣，空氣會往上頂住它，這個力量叫做「空氣阻力」。大降落傘打開以後又大又寬，可以兜住好多好多空氣，往上頂的力量變大，雞蛋就慢慢、慢慢地落下來。小降落傘兜住的空氣太少，雞蛋還是掉得太快。',
  fact: '跳傘的人，還有從太空回到地球的太空艙，都是用很大的降落傘，讓自己慢慢降落，平安回到地面。',
  summary: '降落傘越大，兜住的空氣越多，「空氣阻力」就越大，東西就掉得越慢。',
  home: '請大人陪你，用塑膠袋剪一塊方形，四個角綁上線，掛一個小玩偶。站在地上把手舉高，和沒有降落傘的玩偶一起放手，看誰比較慢落地。',
  setup(ctx) {
    const svg = ctx.svg;
    ctx.room({ tableY: 455, plain: true, wall: ['#9fd8ff', '#e6f6ff'], table: '#8fd16a', tableDark: '#5fae45' });
    E('☁️', 520, 80, 90, svg, { opacity: .9 });
    E('☁️', 700, 170, 70, svg, { opacity: .85 });
    E('☀️', 730, 60, 60, svg);
    // 高樓與陽台
    S('rect', { x: 20, y: 230, width: 180, height: 225, fill: '#f4a261', stroke: '#c9773a', 'stroke-width': 4 }, svg);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) {
      S('rect', { x: 45 + c * 80, y: 262 + r * 62, width: 50, height: 40, rx: 6, fill: '#cfeaff', stroke: '#fff', 'stroke-width': 4 }, svg);
    }
    S('rect', { x: 20, y: 230, width: 235, height: 14, rx: 5, fill: '#8d6e63' }, svg);
    for (let i = 0; i < 6; i++) S('line', { x1: 30 + i * 18, y1: 230, x2: 30 + i * 18, y2: 200, stroke: '#8d6e63', 'stroke-width': 4 }, svg);
    S('line', { x1: 26, y1: 200, x2: 126, y2: 200, stroke: '#8d6e63', 'stroke-width': 5, 'stroke-linecap': 'round' }, svg);
    // 降落點
    const LX = 360, GROUND = 455;
    S('ellipse', { cx: LX, cy: GROUND + 6, rx: 75, ry: 14, fill: '#fff', opacity: .55 }, svg);
    S('path', { d: `M${LX - 22} ${GROUND - 2} L${LX + 22} ${GROUND + 14} M${LX + 22} ${GROUND - 2} L${LX - 22} ${GROUND + 14}`, stroke: '#ff6b8a', 'stroke-width': 5, 'stroke-linecap': 'round' }, svg);
    Art.label(svg, '降落點', LX, 482, { size: 18, w: 96 });
    const shadow = S('ellipse', { cx: LX, cy: GROUND + 4, rx: 0, ry: 6, fill: 'rgba(0,0,0,.18)' }, svg);
    // 雞蛋寶寶
    const egg = S('g', {}, svg);
    const chute = S('g', {}, egg);
    const body = S('g', {}, egg);
    S('ellipse', { cx: 0, cy: 0, rx: 26, ry: 34, fill: 'url(#sp-egg)', stroke: '#c49a6c', 'stroke-width': 2.5 }, body);
    S('g', { html: `${aEye(-9, -4, 4.6, 5.8)}${aEye(9, -4, 4.6, 5.8)}${blush(-16, 8, .7)}${blush(16, 8, .7)}
      <path d="M-3.5 7 Q0 11.5 3.5 7 Z" fill="#e8607a" stroke="#8e3a2a" stroke-width="1.2" stroke-linejoin="round"/>
      <ellipse cx="-12" cy="-20" rx="5" ry="8" fill="#fff" opacity=".7" transform="rotate(25 -12 -20)"/>` }, body);
    const crack = S('path', { d: 'M-25 -2 L-14 6 L-6 -6 L4 6 L13 -4 L25 3', stroke: '#8a6d3b', 'stroke-width': 3, fill: 'none', opacity: 0 }, body);
    const START_X = 215, START_Y = 196;
    setPos(egg, START_X, START_Y);
    let size = 'none';
    const drawChute = () => {
      chute.innerHTML = '';
      if (size === 'none') return;
      const big = size === 'big';
      const w = big ? 180 : 64, hh = big ? 50 : 22, top = big ? -100 : -62, peak = top - hh * 1.3;
      [-.5, -.25, .25, .5].forEach(k => S('line', { x1: k * w, y1: top, x2: k * 30, y2: -24, stroke: '#7a7f99', 'stroke-width': 2 }, chute));
      const scallop = n => {
        let d = '';
        for (let i = n; i > 0; i--) { const xa = -w / 2 + (i - .5) * w / n, xb = -w / 2 + (i - 1) * w / n; d += ` Q${xa} ${top - 10} ${xb} ${top}`; }
        return d;
      };
      S('path', { d: `M${-w / 2} ${top} Q${-w / 2} ${peak} 0 ${peak} Q${w / 2} ${peak} ${w / 2} ${top}${scallop(4)} Z`, fill: '#ff6b8a', stroke: '#d6456a', 'stroke-width': 3, 'stroke-linejoin': 'round' }, chute);
      S('path', { d: `M${-w / 6} ${top - 3} Q${-w / 6} ${peak + 2} 0 ${peak + 2} Q${w / 6} ${peak + 2} ${w / 6} ${top - 3} Z`, fill: '#ffd43b', opacity: .9 }, chute);
    };
    const pick = ctx.choices('幫雞蛋選降落傘：', [
      { id: 'none', label: '不用降落傘', e: '🚫' },
      { id: 'small', label: '小降落傘', e: '☂️' },
      { id: 'big', label: '大降落傘', e: '🪂' },
    ], async id => {
      size = id;
      Sfx.pop();
      await tween(140, t => setPos(chute, 0, 0, 1 - t * .6));
      drawChute();
      await tween(260, t => setPos(chute, 0, 0, .4 + t * .6), Ease.back);
      ctx.step(id === 'none' ? '不用降落傘，雞蛋直接跳下去嗎？按「放手！」看看。' : '降落傘綁好了！按「放手！」，看雞蛋會怎麼落下來。', btn);
    }, { selected: 'none' });
    const btn = ctx.action('🫳 放手！', async () => {
      ctx.lock(true);
      await tween(380, t => setPos(egg, lerp(START_X, 265, t), START_Y - Math.sin(t * Math.PI) * 28), Ease.out);
      Sfx.whoosh();
      const Y1 = GROUND - 34;
      const near = p => { shadow.setAttribute('rx', 10 + p * 40); shadow.setAttribute('cx', egg._x); };
      if (size === 'big') {
        await tween(3800, (t, p) => {
          const sway = Math.sin(p * Math.PI * 4) * (1 - p);
          setPos(egg, lerp(265, LX, p) + sway * 24, lerp(START_Y, Y1, p), 1, sway * 9);
          near(p);
        }, Ease.linear);
        Sfx.drop();
        await tween(400, t => setPos(egg, LX, Y1 - Math.sin(t * Math.PI) * 8));
        await tween(300, t => setPos(chute, 0, 0, 1, -t * 70));
        Art.sparkle(svg, LX, Y1);
        ctx.success('大降落傘兜住好多空氣，雞蛋慢慢飄下來，平安落地了！');
      } else {
        const small = size === 'small';
        await tween(small ? 1100 : 750, (t, p) => {
          setPos(egg, lerp(265, LX, p), lerp(START_Y, Y1, t), 1, small ? Math.sin(p * 22) * 8 : 0);
          near(p);
        }, Ease.in);
        Sfx.noise(.3, .25, 1500); Sfx.drop();
        crack.setAttribute('opacity', 1);
        await tween(200, t => setPos(egg, LX, Y1 + t * 10, 1, 0));
        await wait(350);
        body.setAttribute('opacity', 0);
        chute.setAttribute('opacity', .5);
        E('🍳', LX, GROUND - 8, 76, svg);
        if (small) ctx.fail('雞蛋還是「啪」一聲摔破了！', '降落傘太小，接住的空氣不夠多，雞蛋還是掉得太快。');
        else ctx.fail('雞蛋掉得好快，「啪」一聲摔破了！', '沒有降落傘，沒有東西兜住空氣，雞蛋一路越掉越快。');
      }
    });
    ctx.step('雞蛋寶寶要從陽台下去，可是它好怕摔破！先幫它選一個降落傘吧。', pick.el);
  },
});

/* ---------- 2. 斜坡小車（重力） ---------- */
defineExperiment({
  id: 'ramp-car', cat: 'force', icon: '🚗', title: '斜坡小車',
  goal: '把小車從斜坡上放下去，讓它剛好停進「P」停車格！',
  hint: '斜坡疊「3 塊」積木，再按「放開小車」。',
  quiz: {
    q: '斜坡越高，小車會怎麼樣？',
    options: [
      { t: '跑得越快、越遠', e: '💨', ok: true },
      { t: '跑得越慢', e: '🐢' },
      { t: '一動也不動', e: '🧱' },
    ],
  },
  explain: '地球有一股看不見的力量，叫做「重力」，會把所有東西往下拉。小車放在斜坡上，重力就把它往下拉，讓它越滑越快。斜坡越高，小車滑到地上時速度越快，就會衝得越遠。斜坡太低跑不遠，太高又會衝過頭。',
  fact: '溜滑梯越高，滑下來就越快！雲霄飛車也是先慢慢爬到最高的地方，再靠重力「咻」地衝下來。',
  summary: '重力會把東西往下拉。斜坡越高，小車滑下來越快、跑得越遠。',
  home: '用幾本書疊成斜坡，上面放一塊厚紙板，讓玩具車滑下來。多疊一本書再試一次，看看小車是不是跑得更遠。',
  setup(ctx) {
    const svg = ctx.svg;
    ctx.room({ tableY: 440, table: '#e8c48f', tableDark: '#c99a5c' });
    const FLOOR = 440, X0 = 250, BH = 44, TOPX = 50, PER = 110, WALL = 712, FRONT = 40, BACK = 38;
    const BOX1 = 520, BOX2 = 630;
    // 停車格與 P 牌子
    S('rect', { x: BOX1, y: FLOOR + 4, width: BOX2 - BOX1, height: 40, fill: '#5b8def', opacity: .18 }, svg);
    S('rect', { x: BOX1, y: FLOOR + 4, width: BOX2 - BOX1, height: 40, fill: 'none', stroke: '#fff', 'stroke-width': 5, 'stroke-dasharray': '14 8' }, svg);
    S('line', { x1: (BOX1 + BOX2) / 2, y1: FLOOR, x2: (BOX1 + BOX2) / 2, y2: 330, stroke: '#8a94a6', 'stroke-width': 6 }, svg);
    const sign = S('g', {}, svg);
    S('rect', { x: (BOX1 + BOX2) / 2 - 30, y: 270, width: 60, height: 60, rx: 12, fill: '#3d7be0', stroke: '#fff', 'stroke-width': 4 }, sign);
    T('P', (BOX1 + BOX2) / 2, 301, 40, sign, { fill: '#fff' });
    // 積木牆
    const wallG = S('g', {}, svg);
    const drawWall = () => {
      wallG.innerHTML = '';
      ['#ff9f43', '#4dabf7', '#ff6b8a'].forEach((c, i) => {
        const b = S('g', {}, wallG);
        S('rect', { x: 0, y: -BH + 2, width: 60, height: BH - 2, rx: 6, fill: c, stroke: 'rgba(0,0,0,.2)', 'stroke-width': 2 }, b);
        setPos(b, WALL, FLOOR - i * BH);
      });
    };
    drawWall();
    const rampG = S('g', {}, svg);
    const flags = S('g', {}, svg);
    // 小車
    const car = S('g', {}, svg);
    S('path', { d: 'M-38 -14 L-38 -30 Q-38 -36 -32 -36 L-16 -36 L-6 -52 L18 -52 L30 -36 L34 -36 Q40 -36 40 -28 L40 -14 Z', fill: '#ff5d5d', stroke: '#c23b3b', 'stroke-width': 3, 'stroke-linejoin': 'round' }, car);
    S('path', { d: 'M-3 -48 L16 -48 L25 -38 L-9 -38 Z', fill: '#bfe6ff' }, car);
    S('circle', { cx: 35, cy: -26, r: 4, fill: '#ffe066' }, car);
    S('path', { d: 'M-34 -33 L28 -33', stroke: '#fff', 'stroke-width': 3, opacity: .45, 'stroke-linecap': 'round' }, car);
    cute(car, 6, -26, .68);
    const wheels = [-22, 24].map(wx => {
      const w = S('g', {}, car);
      S('circle', { r: 11, fill: '#333' }, w);
      S('circle', { r: 5, fill: '#ccc' }, w);
      S('line', { x1: 0, y1: -10, x2: 0, y2: 10, stroke: '#888', 'stroke-width': 2 }, w);
      setPos(w, wx, -11);
      return w;
    });
    const spin = s => wheels.forEach((w, i) => setPos(w, i ? 24 : -22, -11, 1, (s / 11) * 57.3));
    let level = 1;
    const geo = () => {
      const topY = FLOOR - level * BH, dx = X0 - TOPX, dy = FLOOR - topY;
      return { topY, dx, dy, L: Math.hypot(dx, dy), ang: Math.atan2(dy, dx) * 180 / Math.PI };
    };
    const placeOnRamp = s => { const g = geo(), k = s / g.L; setPos(car, TOPX + g.dx * k, g.topY + g.dy * k, 1, g.ang); };
    const drawRamp = () => {
      rampG.innerHTML = '';
      const g = geo();
      const cols = ['#ff6b8a', '#ffd43b', '#4dabf7', '#51cf66', '#9b5de5'];
      for (let i = 0; i < level; i++) {
        S('rect', { x: 18, y: FLOOR - (i + 1) * BH, width: 70, height: BH - 2, rx: 6, fill: cols[i], stroke: 'rgba(0,0,0,.2)', 'stroke-width': 2 }, rampG);
        T(String(i + 1), 40, FLOOR - (i + .5) * BH, 20, rampG, { fill: '#fff' });
      }
      S('path', { d: `M${TOPX} ${g.topY} L${X0 + 4} ${FLOOR} L${X0 - 30} ${FLOOR} L${TOPX} ${g.topY + 14} Z`, fill: '#c98a4b', stroke: '#8a5a2b', 'stroke-width': 3, 'stroke-linejoin': 'round' }, rampG);
    };
    const START = 45;
    drawRamp(); placeOnRamp(START);
    const pick = ctx.choices('斜坡要疊幾塊積木？', [1, 2, 3, 4, 5].map(n => ({ id: n, label: `${n} 塊`, e: '🧱' })), id => {
      level = id;
      drawRamp(); placeOnRamp(START); Sfx.pop();
      ctx.step(`斜坡疊了 ${id} 塊積木。按「放開小車」，看看小車會停在哪裡！`, btn);
    }, { selected: 1 });
    const btn = ctx.action('🚗 放開小車', async () => {
      ctx.lock(true);
      const g = geo(), rampLen = g.L - START;
      const rollDur = 450 + 800 / Math.sqrt(level);
      Sfx.noise((rollDur + 1600) / 1000, .05, 350);
      await tween(rollDur, t => { placeOnRamp(START + rampLen * t); spin(rampLen * t); }, Ease.in);
      const stopX = X0 + level * PER, contact = WALL - FRONT, bump = stopX > contact;
      const dur = 700 + level * 260;
      let endX = stopX;
      if (!bump) {
        await tween(dur, t => { const x = lerp(X0, stopX, t); setPos(car, x, FLOOR, 1, (1 - Math.min(1, t * 8)) * g.ang); spin(rampLen + x - X0); }, Ease.out);
      } else {
        endX = contact;
        await tween(dur * (contact - X0) / (stopX - X0) * .7, t => { const x = lerp(X0, contact, t); setPos(car, x, FLOOR, 1, (1 - Math.min(1, t * 8)) * g.ang); spin(rampLen + x - X0); }, Ease.linear);
        Sfx.boing(); Sfx.noise(.25, .2, 900);
        const boom = E('💥', WALL, FLOOR - 40, 60, svg);
        tween(500, t => boom.setAttribute('opacity', 1 - t)).then(() => boom.remove());
        const top = wallG.lastChild;
        await tween(220, t => setPos(car, contact - Math.sin(t * Math.PI) * 10, FLOOR, 1, -Math.sin(t * Math.PI) * 6));
        await tween(500, t => setPos(top, WALL + t * 60, lerp(FLOOR - 2 * BH, FLOOR - 60, t) - Math.sin(t * Math.PI) * 30, 1, t * 90), Ease.in);
      }
      // 留下小旗子
      const f = S('g', {}, flags);
      E('🚩', endX, FLOOR + 22, 28, f);
      T(String(level), endX + 20, FLOOR + 40, 16, f, { fill: '#c23b3b' });
      const inBox = endX - BACK >= BOX1 && endX + FRONT <= BOX2 + 2;
      if (inBox) {
        Art.sparkle(svg, (BOX1 + BOX2) / 2, 300);
        Sfx.star();
        ctx.success('小車從 3 塊積木高的斜坡滑下來，剛剛好停進停車格！');
        return;
      }
      pick.mark(level, false);
      const retry = {
        keep: true,
        onRetry() {
          drawWall(); placeOnRamp(START); spin(0);
          ctx.step('紅色小旗子是小車上次停下來的地方。換一個高度，再試一次！', pick.el);
        },
      };
      if (level < 3) ctx.fail('小車停在半路，沒有開進停車格。', '斜坡太低，滑下來的速度不夠快。', retry);
      else ctx.fail('小車衝過頭了！撞到了積木牆。', '斜坡太高，小車滑下來太快，停不下來。', retry);
    });
    ctx.step('小車要開進「P」停車格。先選斜坡要疊幾塊積木，再放開小車！', pick.el);
  },
});

/* ---------- 3. 蹺蹺板平衡（槓桿） ---------- */
defineExperiment({
  id: 'seesaw', cat: 'force', icon: '⚖️', title: '蹺蹺板平衡',
  goal: '熊熊很重，小貓很輕。幫小貓找個位子坐，讓蹺蹺板變得平平的！',
  hint: '讓小貓坐在最遠的「4 號」位子（可以把小貓拖過去，或按「4 號」），再按「放手看看」。',
  quiz: {
    q: '輕輕的小貓，要怎麼和重重的熊熊一樣有力？',
    options: [
      { t: '坐得離中間遠一點', e: '↔️', ok: true },
      { t: '坐得離中間近一點', e: '🎯' },
      { t: '跳得高一點', e: '🦘' },
    ],
  },
  explain: '蹺蹺板中間撐住它的那個點，叫做「支點」。坐得離支點越遠，往下壓的力量就越大。熊熊有小貓的 2 倍重，坐在 2 號位子；小貓坐到 2 倍遠的 4 號位子，兩邊的力量就一樣大，蹺蹺板就平衡了。這就是「槓桿」的祕密。',
  fact: '剪刀、開瓶器和釘書機都用到了槓桿的原理，讓我們用小小的力氣，就能做很費力的事情。',
  summary: '離支點越遠，往下壓的力量越大。輕的小貓坐遠一點，就能和重的熊熊平衡。',
  home: '把一把尺放在一支圓鉛筆上當蹺蹺板，一邊疊 2 枚硬幣、另一邊放 1 枚，移一移硬幣的位置，找出平衡的地方。',
  setup(ctx) {
    const svg = ctx.svg;
    ctx.room({ tableY: 440, table: '#a8dc84', tableDark: '#7cbf5a' });
    const PX = 400, PY = 350, U = 75, TOP = -16;
    Art.label(svg, '🐻 熊熊比小貓重 2 倍', 400, 50, { w: 300, size: 22 });
    // 撐住蹺蹺板的積木
    const props = S('g', {}, svg);
    [PX - 290, PX + 290].forEach(x => {
      S('rect', { x: x - 22, y: PY, width: 44, height: 440 - PY, rx: 6, fill: '#c9ced9', stroke: '#9aa3b5', 'stroke-width': 3 }, props);
    });
    // 支點
    S('path', { d: `M${PX} ${PY} L${PX - 55} 440 L${PX + 55} 440 Z`, fill: '#9b5de5', stroke: '#7040b8', 'stroke-width': 4, 'stroke-linejoin': 'round' }, svg);
    T('支點', PX, 418, 18, svg, { fill: '#fff' });
    // 木板
    const plank = S('g', {}, svg);
    S('rect', { x: -320, y: TOP, width: 640, height: 16, rx: 8, fill: '#e0a060', stroke: '#a86a32', 'stroke-width': 3 }, plank);
    const seats = {};
    for (let i = -4; i <= 4; i++) {
      if (!i) continue;
      const right = i > 0;
      const s = S('g', {}, plank);
      setPos(s, i * U, 18);
      S('circle', { r: 15, fill: right ? '#fff' : '#f1f3f8', stroke: right ? '#ffb703' : '#c9ced9', 'stroke-width': 3 }, s);
      T(String(Math.abs(i)), 0, 1, 17, s, { fill: right ? '#2b2d42' : '#9aa3b5' });
      if (right) {
        S('rect', { x: -36, y: -110, width: 72, height: 140, fill: '#fff', 'fill-opacity': .01 }, s);
        seats[i] = s;
      }
    }
    setPos(plank, PX, PY);
    let ang = 0, seat = null;
    const world = (lx, ly) => {
      const a = ang * Math.PI / 180;
      return [PX + lx * Math.cos(a) - ly * Math.sin(a), PY + lx * Math.sin(a) + ly * Math.cos(a)];
    };
    const bear = S('g', {}, svg); E('🐻', 0, 0, 78, bear);
    const cat = S('g', {}, svg); E('🐱', 0, 0, 58, cat);
    const CAT_HOME = [760, 410];
    const catSeatPos = i => world(i * U, TOP - 26);
    const place = () => {
      setPos(plank, PX, PY, 1, ang);
      const [bx, by] = world(-2 * U, TOP - 36); setPos(bear, bx, by, 1, ang);
      if (seat) { const [cx, cy] = catSeatPos(seat); setPos(cat, cx, cy, 1, ang); }
    };
    place();
    setPos(cat, CAT_HOME[0], CAT_HOME[1]);
    const sit = async i => {
      seat = i; pick.set(i);
      const fx = cat._x, fy = cat._y, [tx, ty] = catSeatPos(i);
      Sfx.pop();
      await tween(380, t => setPos(cat, lerp(fx, tx, t), lerp(fy, ty, t) - Math.sin(t * Math.PI) * 50), Ease.out);
      ctx.step(`小貓坐在 ${i} 號位子。按「放手看看」，蹺蹺板會不會平平的呢？`, btn);
    };
    ctx.drag(cat, {
      onDrop(x, y) {
        for (let i = 1; i <= 4; i++) {
          const [sx, sy] = catSeatPos(i);
          if (dist(x, y, sx, sy) < 60) { sit(i); return true; }
        }
        return false;
      },
    });
    for (let i = 1; i <= 4; i++) ctx.tap(seats[i], () => sit(i));
    const pick = ctx.choices('小貓要坐幾號位子？', [1, 2, 3, 4].map(n => ({ id: n, label: `${n} 號`, e: '🐱' })), id => { sit(id); });
    const btn = ctx.action('✋ 放手看看', async () => {
      if (!seat) { ctx.toast('先讓小貓坐上蹺蹺板喔！'); ctx.pointAt([pick.el, cat]); return; }
      ctx.lock(true);
      await tween(350, t => props.setAttribute('opacity', 1 - t));
      const diff = seat * 1 - 2 * 2;
      if (diff === 0) {
        await tween(1500, (t, p) => { ang = Math.sin(p * 14) * 3 * (1 - p); place(); }, Ease.linear);
        ang = 0; place();
        Art.sparkle(svg, PX, PY - 60);
        ctx.success('小貓坐到最遠的 4 號位子，蹺蹺板平平的，平衡了！');
        return;
      }
      const target = clamp(diff * 4.5, -13, 13);
      Sfx.whoosh();
      await tween(1400, (t, p) => { ang = target * (1 - Math.exp(-5 * p) * Math.cos(p * 9)); place(); }, Ease.linear);
      ang = target; place();
      Sfx.boing();
      pick.mark(seat, false);
      ctx.fail('蹺蹺板往熊熊那邊歪了！', '小貓坐得離中間太近，力量不夠。', {
        keep: true,
        onRetry() {
          ctx.step('換一個位子試試看！小貓坐在哪裡，才能和熊熊一樣有力呢？', pick.el, cat);
          ctx.lock(true);
          const a0 = ang;
          tween(600, t => { ang = a0 * (1 - t); place(); props.setAttribute('opacity', t); }).then(() => { ang = 0; place(); ctx.lock(false); });
        },
      });
    });
    ctx.step('熊熊坐在 2 號位子。小貓要坐右邊幾號，蹺蹺板才會平平的？把小貓拖過去，或按號碼。', pick.el, cat);
  },
});

/* ---------- 4. 氣球火箭（作用力與反作用力） ---------- */
defineExperiment({
  id: 'balloon-rocket', cat: 'force', icon: '🎈', title: '氣球火箭',
  goal: '幫氣球火箭打氣，讓它沿著繩子衝過終點旗子！',
  hint: '按「打氣」5 到 7 下（不要超過 7 下喔），再按「放開氣球」。',
  quiz: {
    q: '氣球火箭為什麼會往前飛？',
    options: [
      { t: '空氣往後噴，把氣球往前推', e: '💨', ok: true },
      { t: '繩子在拉它', e: '🧵' },
      { t: '風在吹它', e: '🌬️' },
    ],
  },
  explain: '氣球裡的空氣被擠得緊緊的，一放開，空氣就從後面的洞口用力往後噴。空氣往後推的時候，也會把氣球往前推，這叫做「作用力與反作用力」。空氣越多，往後噴的力量越大，火箭就飛得越遠。可是氣打太多，氣球撐不住就會爆掉喔！',
  fact: '真正的火箭也是這樣飛上太空的：火箭把熱熱的氣體用力往下噴，氣體就把火箭往上推，越飛越高！',
  summary: '空氣往後噴，就會把氣球往前推，這叫「作用力與反作用力」。真正的火箭也是這樣飛上天的。',
  home: '請大人幫忙，把一條線穿過吸管，線的兩頭綁在兩張椅子上拉緊。吹一顆氣球、捏住口，用膠帶黏在吸管下面，放手看它往前衝。',
  setup(ctx) {
    const svg = ctx.svg;
    ctx.room({ tableY: 440 });
    const SY = 150, X0 = 140, FINISH = 690;
    // 兩邊的柱子和繩子
    [30, 770].forEach(x => {
      S('rect', { x: x - 9, y: SY - 20, width: 18, height: 440 - SY + 20, rx: 6, fill: '#a0785a' }, svg);
      S('rect', { x: x - 30, y: 430, width: 60, height: 14, rx: 6, fill: '#7d5a40' }, svg);
    });
    S('line', { x1: FINISH, y1: SY - 50, x2: FINISH, y2: 420, stroke: '#ff6b8a', 'stroke-width': 4, 'stroke-dasharray': '12 10', opacity: .7 }, svg);
    E('🏁', FINISH + 22, SY - 62, 50, svg);
    Art.label(svg, '終點', FINISH, 405, { size: 18, w: 76 });
    S('line', { x1: 30, y1: SY, x2: 770, y2: SY, stroke: '#6b6f80', 'stroke-width': 3 }, svg);
    const counter = Art.label(svg, '打氣 0 下', 400, 345, { w: 170, size: 24 });
    // 火箭（吸管＋氣球）
    const rocket = S('g', {}, svg);
    const balloon = S('g', {}, rocket);
    const knot = S('path', { fill: '#e8435f' }, balloon);
    const skin = S('ellipse', { cx: 0, fill: '#ff6b8a', stroke: '#e8435f', 'stroke-width': 3 }, balloon);
    const shine = S('ellipse', { fill: '#fff', opacity: .45 }, balloon);
    S('rect', { x: -45, y: -9, width: 90, height: 18, rx: 6, fill: '#ffd43b', stroke: '#e0a800', 'stroke-width': 3 }, rocket);
    [-22, 18].forEach(x => S('rect', { x, y: -10, width: 12, height: 30, fill: '#e8eefc', opacity: .85 }, rocket));
    setPos(rocket, X0, SY);
    let n = 0;
    const dims = k => { const ry = 14 + k * 5; return { rx: 26 + k * 9, ry, cy: 8 + ry }; };
    const drawBalloon = k => {
      const { rx, ry, cy } = dims(k);
      skin.setAttribute('rx', rx); skin.setAttribute('ry', ry); skin.setAttribute('cy', cy);
      shine.setAttribute('cx', rx * .35); shine.setAttribute('cy', cy - ry * .45); shine.setAttribute('rx', rx * .25); shine.setAttribute('ry', ry * .18);
      knot.setAttribute('d', `M${-rx + 4} ${cy} L${-rx - 14} ${cy - 9} L${-rx - 14} ${cy + 9} Z`);
      return { rx, cy };
    };
    drawBalloon(0);
    const setCount = () => { counter.querySelector('text').textContent = `打氣 ${n} 下`; };
    const pump = async () => {
      if (n >= 8) return;
      ctx.lock(true);
      const { rx, cy } = dims(n);
      const puff = E('💨', X0 - rx - 70, SY + cy, 40, svg);
      Sfx.noise(.25, .08, 1500);
      Sfx.tone(300 + n * 60, .3, 'sine', .12, 0, 520 + n * 60);
      await tween(320, t => { drawBalloon(n + t); puff.setAttribute('x', X0 - rx - 70 + t * 30); puff.setAttribute('opacity', 1 - t); }, Ease.out);
      puff.remove();
      n++; setCount();
      if (n >= 8) {
        Sfx.noise(.45, .35, 2500); Sfx.pop();
        const { cy: c } = dims(n);
        balloon.setAttribute('opacity', 0);
        const boom = E('💥', X0, SY + c, 120, svg);
        for (let i = 0; i < 6; i++) {
          const bit = S('circle', { cx: X0, cy: SY + c, r: 7, fill: '#ff6b8a' }, svg);
          const a = rand(0, Math.PI * 2), d = rand(60, 120);
          tween(600, t => { bit.setAttribute('cx', X0 + Math.cos(a) * d * t); bit.setAttribute('cy', SY + c + Math.sin(a) * d * t + t * t * 60); }, Ease.out);
        }
        await tween(500, t => boom.setAttribute('font-size', 120 + t * 40));
        ctx.fail('砰！氣球爆掉了！', '打太多氣，氣球撐不住了。');
        return;
      }
      ctx.lock(false);
      if (n < 5) ctx.step(`打了 ${n} 下。氣球還小小的，再多打幾下！`, pumpBtn, rocket);
      else if (n < 7) ctx.step(`打了 ${n} 下，氣球鼓起來了！可以按「放開氣球」囉。`, goBtn);
      else ctx.step('氣球已經好大、好緊了！不要再打了，快按「放開氣球」！', goBtn);
    };
    ctx.tap(rocket, pump);
    const pumpBtn = ctx.action('💨 打氣', pump, 'btn-blue');
    const goBtn = ctx.action('🚀 放開氣球', async () => {
      if (!n) { ctx.toast('氣球裡還沒有空氣喔！先打氣。'); ctx.pointAt([pumpBtn]); return; }
      ctx.lock(true);
      const travel = Math.min(n * 112, 575), dur = 1100 + travel * 1.6;
      Sfx.whoosh(); Sfx.tone(240, dur / 1000 * .8, 'sawtooth', .05, 0, 110);
      let lastPuff = 0;
      await tween(dur, (t, p) => {
        const x = X0 + travel * t, k = n * (1 - Math.min(1, p * 1.25));
        setPos(rocket, x, SY);
        const { rx, cy } = drawBalloon(k);
        if (p - lastPuff > .035 && p < .8) {
          lastPuff = p;
          const px = x - rx - 16, py = SY + cy;
          const c = S('circle', { cx: px, cy: py + rand(-4, 4), r: rand(5, 9), fill: '#fff', stroke: '#c9d6ea', 'stroke-width': 2 }, svg);
          tween(500, q => { c.setAttribute('cx', px - q * 60); c.setAttribute('opacity', 1 - q); c.setAttribute('r', 6 + q * 8); }, Ease.out).then(() => c.remove());
        }
      }, Ease.out);
      if (X0 + travel >= FINISH) {
        Art.sparkle(svg, FINISH + 20, SY - 60);
        ctx.success(`打了 ${n} 下氣，氣球火箭「咻」地衝過終點旗子了！`);
      } else {
        ctx.fail('火箭飛到一半就停了。', '氣球裡的空氣不夠多，往後噴的力量不夠。');
      }
    });
    ctx.step('這是一支氣球火箭！先按「打氣」，幫氣球裝進空氣。', pumpBtn, rocket);
  },
});

/* ---------- 5. 冰壺滑滑樂（摩擦力） ---------- */
defineExperiment({
  id: 'curling', cat: 'force', icon: '🥌', title: '冰壺滑滑樂',
  goal: '用一樣的力氣推冰壺，讓它滑進最右邊的圓心！要選哪一種地板呢？',
  hint: '選「冰面」，再按「推一下！」。',
  quiz: {
    q: '為什麼冰壺在冰上滑得比較遠？',
    options: [
      { t: '冰面光滑，摩擦力小', e: '🧊', ok: true },
      { t: '冰比較冷', e: '🥶' },
      { t: '冰壺喜歡冰', e: '😍' },
    ],
  },
  explain: '東西在地上滑的時候，地面會偷偷「拉住」它，讓它慢下來，這個力量叫做「摩擦力」。地面越粗糙，摩擦力越大，東西很快就停下來；冰面又平又滑，摩擦力很小，冰壺就能一直滑、滑得好遠。',
  fact: '下雨天地板濕濕的，就像冰面一樣，摩擦力變小，很容易滑倒，所以走路要慢慢走、小心喔！',
  summary: '地面越光滑，摩擦力越小，東西滑得越遠；地面越粗糙，摩擦力越大，東西很快就停下來。',
  home: '用一樣的力氣，在木頭地板、地毯和巧拼墊上推一個小盒子，比比看在哪裡滑得最遠。',
  setup(ctx) {
    const svg = ctx.svg;
    ctx.room({ tableY: 190, table: '#cfd8e3', tableDark: '#aab6c6' });
    const LY = 300, X0 = 105, TX = 680;
    Art.label(svg, '每次推的力氣都一樣喔！', 400, 110, { size: 20 });
    const lane = S('g', {}, svg);
    const clipId = 'lane' + Math.random().toString(36).slice(2, 7);
    const cp = S('clipPath', { id: clipId }, lane);
    S('rect', { x: 20, y: LY - 72, width: 760, height: 144, rx: 22 }, cp);
    const tex = S('g', { 'clip-path': `url(#${clipId})` }, lane);
    S('rect', { x: 20, y: LY - 72, width: 760, height: 144, rx: 22, fill: 'none', stroke: '#fff', 'stroke-width': 6 }, lane);
    // 圓心
    const target = S('g', {}, svg);
    [[62, '#4dabf7'], [42, '#fff'], [22, '#ff6b8a'], [7, '#fff']].forEach(([r, c]) => S('circle', { cx: TX, cy: LY, r, fill: c, opacity: .9 }, target));
    Art.label(svg, '圓心', TX, LY - 98, { size: 18, w: 76 });
    const surfLbl = Art.label(svg, '地毯', 400, 410, { size: 22, w: 140 });
    const SURF = {
      ice: { name: '冰面', d: TX - X0, dur: 3000 },
      carpet: { name: '地毯', d: 255, dur: 1400 },
      sand: { name: '砂紙', d: 85, dur: 650 },
    };
    let surf = 'carpet';
    const drawSurface = () => {
      tex.innerHTML = '';
      const r = (x, y, w, h, fill, o = {}) => S('rect', Object.assign({ x, y, width: w, height: h, fill }, o), tex);
      if (surf === 'ice') {
        r(20, LY - 72, 760, 144, '#dff4ff');
        for (let i = 0; i < 14; i++) { const x = 40 + i * 55; S('line', { x1: x, y1: LY + 60, x2: x + 40, y2: LY - 60, stroke: '#fff', 'stroke-width': 5, opacity: .7, 'stroke-linecap': 'round' }, tex); }
        for (let i = 0; i < 8; i++) E('✨', rand(60, 740), rand(LY - 55, LY + 55), 16, tex, { opacity: .7 });
      } else if (surf === 'carpet') {
        r(20, LY - 72, 760, 144, '#e76f51');
        for (let y = LY - 66; y < LY + 72; y += 12) for (let x = 26 + (y % 24 ? 6 : 0); x < 780; x += 12) S('circle', { cx: x, cy: y, r: 2.6, fill: '#c4553a' }, tex);
      } else {
        r(20, LY - 72, 760, 144, '#d9b77c');
        for (let i = 0; i < 420; i++) S('circle', { cx: rand(22, 778), cy: rand(LY - 70, LY + 70), r: rand(1, 2.6), fill: i % 3 ? '#a8864d' : '#f3dfb4' }, tex);
      }
      surfLbl.querySelector('text').textContent = SURF[surf].name;
    };
    drawSurface();
    // 推冰壺的小朋友和冰壺
    const kid = S('g', {}, svg); E('🧒', 0, 0, 64, kid); setPos(kid, 50, LY - 4);
    const stone = S('g', {}, svg);
    S('circle', { r: 30, fill: '#7d8597', stroke: '#5c6375', 'stroke-width': 3 }, stone);
    S('circle', { r: 21, fill: '#b8c0cf' }, stone);
    S('rect', { x: -5, y: -24, width: 10, height: 34, rx: 5, fill: '#e63946' }, stone);
    S('circle', { cx: 0, cy: -20, r: 7, fill: '#e63946' }, stone);
    setPos(stone, X0, LY);
    const pick = ctx.choices('選一種地板：', [
      { id: 'ice', label: '冰面', e: '🧊' },
      { id: 'carpet', label: '地毯', e: '🟥' },
      { id: 'sand', label: '砂紙', e: '🟫' },
    ], id => {
      surf = id; drawSurface(); Sfx.pop();
      ctx.step(`地板換成${SURF[id].name}了！按「推一下！」，看看冰壺會滑多遠。`, btn);
    }, { selected: 'carpet' });
    const btn = ctx.action('👐 推一下！', async () => {
      ctx.lock(true);
      await tween(250, t => setPos(kid, 50 + t * 30, LY - 4));
      const s = SURF[surf];
      if (surf === 'ice') Sfx.noise(3, .05, 3200);
      else if (surf === 'carpet') Sfx.noise(1.4, .08, 500);
      else { Sfx.noise(.7, .14, 1800); Sfx.tone(120, .3, 'square', .04); }
      tween(300, t => setPos(kid, 80 - t * 30, LY - 4));
      await tween(s.dur, t => setPos(stone, X0 + s.d * t, LY, 1, s.d * t * .6), Ease.out);
      if (surf === 'ice') {
        Sfx.star();
        await tween(600, t => target.setAttribute('transform', `translate(${TX} ${LY}) scale(${1 + Math.sin(t * Math.PI) * .12}) translate(${-TX} ${-LY})`));
        target.removeAttribute('transform');
        Art.sparkle(svg, TX, LY);
        ctx.success('冰壺在光滑的冰面上一路滑呀滑，滑進圓心了！');
        return;
      }
      pick.mark(surf, false);
      const retry = {
        keep: true,
        onRetry() {
          setPos(stone, X0, LY);
          ctx.step('冰壺回到起點了。換一種地板，再推一次看看！', pick.el);
        },
      };
      if (surf === 'carpet') ctx.fail('冰壺滑到一半就停住了。', '地毯毛毛的，摩擦力比較大，把冰壺拉住了。', retry);
      else ctx.fail('冰壺才滑一下下就停住了。', '砂紙粗粗的，摩擦力好大，冰壺一下子就被拉住了。', retry);
    });
    ctx.step('冰壺要滑進右邊的圓心。每次推的力氣都一樣，先選一種地板吧！', pick.el);
  },
});
