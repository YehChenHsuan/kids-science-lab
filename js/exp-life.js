/* 🌱 生命與變化：4 個實驗 */
'use strict';

function mixRGB(a, b, t) {
  const pa = a.match(/\w\w/g).map(h => parseInt(h, 16)), pb = b.match(/\w\w/g).map(h => parseInt(h, 16));
  return `rgb(${pa.map((v, i) => Math.round(lerp(v, pb[i], t))).join(',')})`;
}

/* ---------- 1. 會變色的花（植物運送水分） ---------- */
defineExperiment({
  id: 'flower-color', cat: 'life', icon: '🌼', title: '會變色的花',
  goal: '把一朵白色的花，變成漂亮的藍色花！',
  hint: '選「藍色的水」，再按「插花，等兩天」。',
  quiz: {
    q: '白色的花瓣為什麼會變成藍色？',
    options: [
      { t: '花的莖像吸管，把藍色的水吸上去', e: '🥤', ok: true },
      { t: '花自己偷偷塗了顏色', e: '🖌️' },
      { t: '天空太藍，把花照藍了', e: '☁️' },
    ],
  },
  explain: '植物的莖裡面有很多細細的小管子，就像吸管一樣，可以把水從下面一路運送到葉子和花瓣。我們把水染成藍色，花喝了藍色的水，藍色就跟著水跑到花瓣上了。',
  fact: '大樹也是這樣喝水的！就算是幾十公尺高的大樹，也能把水從根一路送到最上面的葉子。',
  summary: '植物的莖像吸管，會把水送到葉子和花瓣。花喝了藍色的水，花瓣就變藍了。',
  home: '請大人買一朵白色的花（像康乃馨），插在加了食用色素的水裡，放一兩天看看花瓣的變化。',
  setup(ctx) {
    const svg = ctx.svg;
    ctx.room();
    const day = Art.dayNight(svg, 680, 110);
    const vase = Art.beaker(svg, 400, 432, 120, 170, { level: 0, round: 20 });
    // 花
    const flower = S('g', {}, svg);
    S('path', { d: 'M0 0 Q-6 -100 0 -210', stroke: '#4caf50', 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round' }, flower);
    const blueStem = S('path', { d: 'M0 0 Q-6 -100 0 -210', stroke: '#2f7de1', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round', 'stroke-dasharray': 230, 'stroke-dashoffset': 230 }, flower);
    S('ellipse', { cx: -22, cy: -110, rx: 26, ry: 10, fill: '#66bb6a', transform: 'rotate(-30 -22 -110)' }, flower);
    S('ellipse', { cx: 20, cy: -140, rx: 26, ry: 10, fill: '#66bb6a', transform: 'rotate(30 20 -140)' }, flower);
    const head = S('g', {}, flower); setPos(head, 0, -215);
    const petals = [];
    for (let i = 0; i < 10; i++) {
      petals.push(S('ellipse', { cx: 0, cy: -30, rx: 15, ry: 32, fill: '#ffffff', stroke: '#d7dde8', 'stroke-width': 2, transform: `rotate(${i * 36})` }, head));
    }
    S('circle', { r: 18, fill: '#ffd23f', stroke: '#e6a800', 'stroke-width': 3 }, head);
    S('circle', { cx: -5, cy: -6, r: 6, fill: '#fff', opacity: .35 }, head);
    cute(head, 0, 1, .82);
    setPos(flower, 640, 410, .8, -80);
    let water = null;
    const colors = { empty: null, clear: '#9fd3ff', blue: '#2f7de1' };
    const pick = ctx.choices('花瓶裡要裝什麼？', [
      { id: 'empty', label: '空空的', e: '🫙' },
      { id: 'clear', label: '清水', e: '💧' },
      { id: 'blue', label: '藍色的水', e: '🔵' },
    ], id => {
      water = id;
      if (id === 'empty') vase.setLevel(0);
      else { vase.setLevel(.6); vase.setColor(colors[id]); }
      Sfx.splash();
      ctx.step('花瓶準備好了！按「插花，等兩天」，看看花會怎麼樣。', btn);
    });
    const btn = ctx.action('🌼 插花，等兩天', async () => {
      if (!water) { ctx.toast('先選花瓶裡要裝什麼喔！'); ctx.pointAt([pick.el]); return; }
      ctx.lock(true);
      await tween(900, t => setPos(flower, lerp(640, 400, t), lerp(410, 425, t) - Math.sin(t * Math.PI) * 120, lerp(.8, 1, t), lerp(-80, 0, t)), Ease.inOut);
      Sfx.drop();
      await day.run(2, async (d, n) => {
        const p = d / n;
        if (water === 'blue') {
          tween(500, t => {
            const k = (d - 1 + t) / n;
            blueStem.setAttribute('stroke-dashoffset', 230 * (1 - Math.min(1, k * 1.6)));
            petals.forEach(pt => pt.setAttribute('fill', mixRGB('ffffff', '7fb6ff', k)));
          });
          if (vase.level > .45) vase.setLevel(vase.level - .05);
        } else if (water === 'empty') {
          tween(500, t => {
            const k = (d - 1 + t) / n;
            setPos(head, 0 + k * 20, -215 + k * 25, 1 - k * .15, k * 70);
            petals.forEach(pt => pt.setAttribute('fill', mixRGB('ffffff', 'c9b58f', k)));
          });
        }
        void p;
      });
      await wait(600);
      if (water === 'blue') {
        Art.sparkle(svg, 400, 210, 12);
        ctx.success('白色的花瓣慢慢變成淡藍色了！連莖裡面都有藍色的線。');
      } else if (water === 'clear') {
        ctx.fail('過了兩天，花還是白白的。', '清水沒有顏色，花喝了清水，花瓣也不會變色。');
      } else {
        ctx.fail('花垂下頭，枯萎了！', '花瓶裡沒有水，花喝不到水就會口渴、枯萎。');
      }
    });
    ctx.step('這是一朵白色的花。花瓶裡要裝什麼，才能讓它變成藍色的花呢？', pick.el);
  },
});

/* ---------- 2. 種子發芽（發芽的條件） ---------- */
defineExperiment({
  id: 'seed', cat: 'life', icon: '🌱', title: '種子發芽',
  goal: '讓綠豆種子發芽，長出小小的綠芽！',
  hint: '選「濕濕的棉花」和「溫暖的窗邊」，再按「等五天」。',
  quiz: {
    q: '種子發芽需要什麼？',
    options: [
      { t: '水和溫暖的溫度', e: '💧', ok: true },
      { t: '冷冷的冰箱', e: '❄️' },
      { t: '每天聽音樂', e: '🎶' },
    ],
  },
  explain: '種子裡面住著一個小小的寶寶植物，它正在睡覺。種子喝到水，又待在溫暖的地方，還有空氣可以呼吸，就會醒過來，長出白白的根和綠綠的芽，這就是「發芽」。太乾或太冷，種子就會一直睡覺不醒來。',
  fact: '發芽以後，小苗還需要陽光，才能長出綠綠的葉子、慢慢長大。我們吃的豆芽菜，就是剛發芽的綠豆喔！',
  summary: '種子發芽需要水、溫暖的溫度和空氣。太乾或太冷，種子就不會醒來。',
  home: '在小盤子裡鋪一層濕棉花，放幾顆綠豆，放在溫暖的地方，每天加一點水，觀察幾天後的變化。',
  setup(ctx) {
    const svg = ctx.svg;
    ctx.room({ tableY: 430 });
    // 窗戶
    S('rect', { x: 70, y: 60, width: 230, height: 200, rx: 12, fill: '#bfe7ff', stroke: '#fff', 'stroke-width': 10 }, svg);
    S('path', { d: 'M185 60 L185 260 M70 160 L300 160', stroke: '#fff', 'stroke-width': 8 }, svg);
    E('☀️', 240, 105, 50, svg);
    S('rect', { x: 60, y: 255, width: 250, height: 14, rx: 7, fill: '#e2d3b8' }, svg);
    Art.label(svg, '溫暖的窗邊', 185, 300, { size: 20 });
    // 冰箱（打開的）
    S('rect', { x: 520, y: 70, width: 220, height: 350, rx: 18, fill: '#f4f7fb', stroke: '#cbd5e3', 'stroke-width': 5 }, svg);
    S('rect', { x: 540, y: 90, width: 180, height: 300, rx: 10, fill: '#dff1ff' }, svg);
    S('rect', { x: 540, y: 250, width: 180, height: 8, fill: '#b8cfe6' }, svg);
    E('❄️', 600, 130, 30, svg); E('❄️', 680, 170, 24, svg);
    Art.label(svg, '冰箱', 630, 450, { size: 20 });
    const day = Art.dayNight(svg, 400, 95);
    // 盤子
    const dish = S('g', {}, svg);
    S('ellipse', { cx: 0, cy: 8, rx: 72, ry: 16, fill: '#ffffff', stroke: '#cfd8e6', 'stroke-width': 4 }, dish);
    const cotton = S('ellipse', { cx: 0, cy: 0, rx: 58, ry: 13, fill: '#ffffff', stroke: '#e3e8f0', 'stroke-width': 2 }, dish);
    const drops = S('g', { opacity: 0 }, dish);
    E('💧', -40, -12, 16, drops); E('💧', 35, -10, 14, drops);
    const sprouts = [];
    [-30, 0, 30].forEach(x => {
      S('ellipse', { cx: x, cy: -4, rx: 8, ry: 6, fill: '#6aa84f', stroke: '#3f7a2a', 'stroke-width': 2 }, dish);
      const sp = S('g', {}, dish); setPos(sp, x, -6, 0.001);
      S('path', { d: 'M0 0 Q-4 -30 2 -60', stroke: '#8bc34a', 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' }, sp);
      S('ellipse', { cx: -12, cy: -62, rx: 13, ry: 7, fill: '#66bb6a', transform: 'rotate(-25 -12 -62)' }, sp);
      S('ellipse', { cx: 14, cy: -64, rx: 13, ry: 7, fill: '#66bb6a', transform: 'rotate(25 14 -64)' }, sp);
      sprouts.push(sp);
    });
    setPos(dish, 400, 400);
    let wet = null, place = null;
    const spots = { warm: [185, 240], fridge: [630, 236] };
    const moveDish = async () => {
      const [x, y] = place ? spots[place] : [400, 400];
      const fx = dish._x, fy = dish._y;
      await tween(600, t => setPos(dish, lerp(fx, x, t), lerp(fy, y, t) - Math.sin(t * Math.PI) * 60), Ease.inOut);
    };
    const next = () => {
      if (wet === null) ctx.step('先選棉花要濕濕的，還是乾乾的。', wetPick.el);
      else if (place === null) ctx.step('接著選要把種子放在哪裡。', placePick.el);
      else ctx.step('都準備好了！按「等五天」，看看種子會不會發芽。', btn);
    };
    const wetPick = ctx.choices('棉花要：', [
      { id: true, label: '濕濕的棉花', e: '💧' },
      { id: false, label: '乾乾的棉花', e: '☁️' },
    ], id => {
      wet = id;
      cotton.setAttribute('fill', id ? '#d4e9fb' : '#ffffff');
      drops.setAttribute('opacity', id ? 1 : 0);
      if (id) Sfx.splash(); else Sfx.pop();
      next();
    }, { wide: true });
    const placePick = ctx.choices('把種子放在：', [
      { id: 'warm', label: '溫暖的窗邊', e: '☀️' },
      { id: 'fridge', label: '冷冷的冰箱', e: '❄️' },
    ], async id => {
      place = id; ctx.lock(true); await moveDish(); ctx.lock(false); next();
    }, { wide: true });
    const btn = ctx.action('⏳ 等五天', async () => {
      if (wet === null || place === null) { ctx.toast('棉花和位置都要選好喔！'); next(); ctx.pointAt(); return; }
      ctx.lock(true);
      const grow = wet && place === 'warm';
      await day.run(5, d => {
        if (grow && d >= 2) {
          const k = (d - 1) / 4;
          sprouts.forEach((sp, i) => tween(450, t => setPos(sp, sp._x, -6, Math.max(.001, lerp((d - 2) / 4, k, t) * (1 - i * .08))), Ease.back));
          Sfx.tone(500 + d * 80, .12, 'triangle', .1);
        }
      });
      await wait(400);
      if (grow) {
        Art.sparkle(svg, spots.warm[0], spots.warm[1] - 50);
        ctx.success('種子喝了水、曬著溫暖的陽光，長出綠綠的小芽了！');
      } else {
        const why = [];
        if (!wet) why.push('棉花乾乾的，種子喝不到水');
        if (place === 'fridge') why.push('冰箱裡太冷了，種子一直在睡覺');
        ctx.fail('過了五天，種子一點變化都沒有。', why.join('，而且') + '，所以醒不過來。');
      }
    });
    next();
  },
});

/* ---------- 3. 冰塊快快融化（溫度與融化） ---------- */
defineExperiment({
  id: 'ice-race', cat: 'life', icon: '🧊', title: '冰塊快快融化',
  goal: '和熊熊比賽：把你的冰塊放在哪裡，才能比熊熊的冰塊更快變成水？',
  hint: '選「太陽下」，再按「開始比賽」。',
  quiz: {
    q: '冰塊為什麼會融化成水？',
    options: [
      { t: '吸收了熱，從固體變成液體', e: '🔥', ok: true },
      { t: '被風吹走了', e: '🌬️' },
      { t: '冰塊睡著了', e: '😴' },
    ],
  },
  explain: '冰塊是「固體」的水。冰塊吸收了熱，就會慢慢變成會流動的「液體」水，這叫做「融化」。太陽光帶來很多熱，所以放在太陽下的冰塊融化得最快；冰箱裡很冷，冰塊就不會融化。',
  fact: '水有三種樣子：冰（固體）、水（液體）、水蒸氣（氣體）。冰加熱會變成水，水再加熱就會變成水蒸氣飛走喔！',
  summary: '冰塊吸收了熱會融化成水。越熱的地方，冰塊融化得越快。',
  home: '準備兩個一樣大的冰塊，一個放在陽光下、一個放在陰涼的地方，看看哪一個先融化。',
  setup(ctx) {
    const svg = ctx.svg;
    ctx.room({ tableY: 400, wall: ['#bfe6ff', '#e5f6ff'], table: '#9dd67a', tableDark: '#79b957' });
    // 三個地點
    E('☀️', 140, 80, 80, svg);
    for (let i = 0; i < 6; i++) S('line', { x1: 140, y1: 140, x2: 140 + (i - 2.5) * 30, y2: 330, stroke: '#ffd43b', 'stroke-width': 5, opacity: .5, 'stroke-dasharray': '10 10' }, svg);
    Art.label(svg, '太陽下', 140, 460, { size: 20 });
    E('🌳', 400, 210, 170, svg);
    S('ellipse', { cx: 400, cy: 395, rx: 110, ry: 20, fill: 'rgba(0,60,0,.2)' }, svg);
    Art.label(svg, '樹蔭下', 400, 460, { size: 20 });
    S('rect', { x: 580, y: 150, width: 150, height: 245, rx: 14, fill: '#f4f7fb', stroke: '#cbd5e3', 'stroke-width': 5 }, svg);
    S('rect', { x: 595, y: 230, width: 120, height: 150, rx: 8, fill: '#dff1ff' }, svg);
    E('❄️', 655, 190, 30, svg);
    Art.label(svg, '冰箱', 655, 460, { size: 20 });
    // 冰塊
    const makeIce = (label) => {
      const g = S('g', {}, svg);
      const puddle = S('ellipse', { cx: 0, cy: 8, rx: 10, ry: 4, fill: '#7cc6ff', opacity: .7 }, g);
      S('ellipse', { cx: 0, cy: 10, rx: 44, ry: 9, fill: '#fff', stroke: '#cfd8e6', 'stroke-width': 3 }, g);
      g.insertBefore(puddle, null);
      const ice = E('🧊', 0, -14, 52, g);
      T(label, 0, 36, 18, g);
      return { g, puddle, ice, melt(k) { setPos(ice, 0, k * 16, Math.max(.05, 1 - k)); ice.setAttribute('opacity', 1 - k * .7); puddle.setAttribute('rx', 10 + k * 40); puddle.setAttribute('ry', 4 + k * 6); } };
    };
    const mine = makeIce('我的');
    const bear = makeIce('熊熊的');
    setPos(bear.g, 470, 372);
    E('🐻', 520, 330, 46, svg);
    setPos(mine.g, 300, 440);
    const clock = Art.label(svg, '經過 0 分鐘', 400, 32, { w: 190, size: 22 });
    const spots = { sun: [140, 372], shade: [340, 372], fridge: [655, 362] };
    let where = null;
    const pick = ctx.choices('把我的冰塊放在：', [
      { id: 'sun', label: '太陽下', e: '☀️' },
      { id: 'shade', label: '樹蔭下', e: '🌳' },
      { id: 'fridge', label: '冰箱', e: '❄️' },
    ], async id => {
      where = id; ctx.lock(true);
      const fx = mine.g._x, fy = mine.g._y, [x, y] = spots[id];
      await tween(600, t => setPos(mine.g, lerp(fx, x, t), lerp(fy, y, t) - Math.sin(t * Math.PI) * 70), Ease.inOut);
      Sfx.drop(); ctx.lock(false);
      ctx.step('熊熊把冰塊放在樹蔭下。按「開始比賽」，看誰的冰塊先變成水！', btn);
    });
    const btn = ctx.action('🏁 開始比賽', async () => {
      if (!where) { ctx.toast('先選要把冰塊放在哪裡喔！'); ctx.pointAt([pick.el]); return; }
      ctx.lock(true);
      const speed = { sun: 1, shade: .5, fridge: 0 }[where];
      await tween(4000, t => {
        clock.querySelector('text').textContent = `經過 ${Math.round(t * 30)} 分鐘`;
        mine.melt(Math.min(1, t * speed));
        bear.melt(Math.min(1, t * .5));
      }, Ease.linear);
      if (where === 'sun') {
        Art.sparkle(svg, spots.sun[0], spots.sun[1] - 30);
        ctx.success('太陽下的冰塊最快變成一灘水，你贏了熊熊！');
      } else if (where === 'shade') {
        ctx.fail('你和熊熊的冰塊融化得一樣慢，沒有贏！', '你們都放在樹蔭下，溫度一樣，所以融化得一樣快。要找更熱的地方喔。');
      } else {
        ctx.fail('冰箱裡的冰塊一點都沒有融化！', '冰箱裡很冷，冰塊吸收不到熱，就不會變成水。');
      }
    });
    ctx.step('熊熊的冰塊放在樹蔭下。你的冰塊要放在哪裡，才會比熊熊更快融化呢？', pick.el);
  },
});

/* ---------- 4. 小蘇打火山（化學變化） ---------- */
defineExperiment({
  id: 'volcano', cat: 'life', icon: '🌋', title: '小蘇打火山',
  goal: '選兩樣東西倒進火山口，讓小火山「轟」地噴出好多泡泡！',
  hint: '選「小蘇打」和「醋」，再按「倒進火山，等等看」。',
  safety: '醋和小蘇打不能吃太多，也不要弄到眼睛；動手做時要有大人陪伴。',
  quiz: {
    q: '火山噴出來的泡泡裡面裝了什麼？',
    options: [
      { t: '一種叫二氧化碳的氣體', e: '💨', ok: true },
      { t: '真正的熔岩', e: '🔥' },
      { t: '果汁', e: '🧃' },
    ],
  },
  explain: '小蘇打和醋相遇的時候，會發生「化學變化」，變出新的東西。其中一種是叫做「二氧化碳」的氣體。好多好多氣體一下子冒出來，就把泡泡推出火山口，看起來就像火山爆發了！只有水或糖，不會發生這種變化。',
  fact: '做蛋糕、饅頭時加的小蘇打或泡打粉，也是靠冒出二氧化碳氣體，讓麵糊變得膨膨鬆鬆的。',
  summary: '小蘇打加醋會發生化學變化，冒出二氧化碳氣體，變成好多泡泡噴出來。',
  home: '在托盤上放一個杯子，倒入兩小匙小蘇打，再慢慢倒進醋，看泡泡湧出來（可以加一滴食用色素）。',
  setup(ctx) {
    const svg = ctx.svg;
    ctx.room({ tableY: 420 });
    S('rect', { x: 150, y: 405, width: 500, height: 30, rx: 15, fill: '#cfd8e6' }, svg);
    const foam = S('g', {}, svg);
    S('path', { d: 'M210 415 Q280 330 340 230 Q350 214 370 212 L430 212 Q450 214 460 230 Q520 330 590 415 Z', fill: '#a86b3c', stroke: '#7a4a24', 'stroke-width': 5, 'stroke-linejoin': 'round' }, svg);
    S('path', { d: 'M260 360 Q300 330 330 340 M470 350 Q500 340 530 370 M330 280 Q350 270 370 285', stroke: '#7a4a24', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }, svg);
    S('path', { d: 'M430 214 Q450 216 460 230 Q520 330 590 415 L470 415 Q470 300 430 214Z', fill: '#5a3418', opacity: .28 }, svg);
    S('path', { d: 'M345 236 Q300 310 250 380', stroke: '#c98a5a', 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round', opacity: .6 }, svg);
    cute(svg, 400, 332, 2.3);
    S('ellipse', { cx: 400, cy: 214, rx: 32, ry: 8, fill: '#4a2c14' }, svg);
    const over = S('g', {}, svg);
    const items = {
      soda: { label: '小蘇打', e: '🧂', x: 90 },
      vinegar: { label: '醋', e: '🍶', x: 700 },
      water: { label: '水', e: '💧', x: 90 },
      sugar: { label: '糖', e: '🍬', x: 700 },
    };
    const jars = {};
    const pos = { soda: [90, 300], water: [90, 160], vinegar: [710, 300], sugar: [710, 160] };
    Object.entries(items).forEach(([k, it]) => {
      const g = S('g', {}, svg);
      S('circle', { r: 48, fill: '#fff', stroke: '#d7e2f3', 'stroke-width': 4 }, g);
      E(it.e, 0, -6, 46, g);
      T(it.label, 0, 66, 20, g);
      setPos(g, pos[k][0], pos[k][1]);
      jars[k] = g;
      ctx.tap(g, () => toggle(k));
    });
    const inLbl = Art.label(svg, '火山裡有：（還沒有）', 400, 150, { w: 300, size: 20 });
    const chosen = new Set();
    const refresh = () => {
      Object.entries(pick.btns).forEach(([k, b]) => b.classList.toggle('sel', chosen.has(k)));
      Object.entries(jars).forEach(([k, g]) => g.querySelector('circle').setAttribute('stroke', chosen.has(k) ? '#5b8def' : '#d7e2f3'));
      inLbl.querySelector('text').textContent = '火山裡有：' + (chosen.size ? [...chosen].map(k => items[k].label).join(' + ') : '（還沒有）');
      if (chosen.size < 2) ctx.step(chosen.size ? '再選一樣東西。' : '選兩樣東西倒進火山。哪兩樣東西碰在一起，會冒出好多泡泡呢？', pick.el);
      else ctx.step('兩樣都選好了！按「倒進火山，等等看」。', btn);
    };
    const toggle = k => {
      if (ctx.busy) return;
      if (chosen.has(k)) chosen.delete(k);
      else { if (chosen.size >= 2) { ctx.toast('最多選兩樣喔！可以先點一下取消。'); return; } chosen.add(k); }
      Sfx.click(); refresh();
    };
    const pick = ctx.choices('選兩樣東西：', Object.entries(items).map(([id, it]) => ({ id, label: it.label, e: it.e })), id => toggle(id), { multi: true });
    Object.values(pick.btns).forEach(b => { b.style.flexBasis = 'calc(50% - 8px)'; });
    const btn = ctx.action('🌋 倒進火山，等等看', async () => {
      if (chosen.size < 2) { ctx.toast('要選兩樣東西喔！'); ctx.pointAt([pick.el]); return; }
      ctx.lock(true);
      for (const k of chosen) {
        const g = jars[k], [sx, sy] = pos[k];
        await tween(500, t => setPos(g, lerp(sx, 400, t), lerp(sy, 140, t), 1, t * (sx < 400 ? 120 : -120)), Ease.inOut);
        Sfx.splash();
        await tween(400, t => setPos(g, lerp(400, sx, t), lerp(140, sy, t), 1, (1 - t) * (sx < 400 ? 120 : -120)));
      }
      await wait(500);
      if (chosen.has('soda') && chosen.has('vinegar')) {
        Sfx.noise(2.5, .14, 700);
        const blobs = [];
        await tween(2600, (t, p) => {
          if (Math.random() < .55) {
            const side = Math.random() < .5 ? -1 : 1;
            const b = S('circle', { cx: 400 + rand(-20, 20), cy: 212, r: rand(10, 20), fill: ['#ff7043', '#ff8a65', '#ffab91', '#fff3e0'][Math.floor(rand(0, 4))], opacity: .95 }, over);
            blobs.push(b);
            const tx = 400 + side * rand(40, 170), up = rand(40, 130);
            tween(1200, q => {
              const x = lerp(400, tx, q), y = q < .35 ? lerp(212, 212 - up, q / .35) : lerp(212 - up, lerp(250, 400, Math.abs(tx - 400) / 180), (q - .35) / .65);
              b.setAttribute('cx', x); b.setAttribute('cy', y);
            }, Ease.out);
          }
          if (Math.random() < .2) Sfx.bubble();
        }, Ease.linear);
        void foam;
        Art.sparkle(svg, 400, 150, 12);
        await wait(500);
        ctx.success('小蘇打碰到醋，冒出好多好多泡泡，火山「轟」地爆發了！');
      } else {
        Art.bubbles(svg, 400, 214, 2, 10, 20);
        await wait(1500);
        const names = [...chosen].map(k => items[k].label).join('和');
        ctx.fail(`${names}倒進去以後，火山一點動靜都沒有。`, '要讓火山噴發，需要「小蘇打」和「醋」這兩個好朋友見面，才會變出好多氣體泡泡。');
      }
    });
    refresh();
  },
});
