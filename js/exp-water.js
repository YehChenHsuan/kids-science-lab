/* 💧 水的祕密：6 個實驗 */
'use strict';

/* ---------- 1. 黏土小船（浮力） ---------- */
defineExperiment({
  id: 'clay-boat', cat: 'water', icon: '⛵', title: '黏土小船',
  goal: '同一塊黏土，捏成什麼形狀才會浮在水上？做一艘黏土船，載小貓過河！',
  hint: '把黏土捏成「碗形」，中間凹下去像一艘小船，再按「放進水裡」。',
  quiz: {
    q: '同一塊黏土，為什麼捏成碗形就會浮起來？',
    options: [
      { t: '碗形推開很多水，水把它往上推', e: '🌊', ok: true },
      { t: '黏土捏過以後變輕了', e: '🪶' },
      { t: '因為小貓會游泳', e: '🐱' },
    ],
  },
  explain: '黏土的重量一點都沒有變喔！捏成碗的形狀時，它變得又寬又大，中間還裝著空氣，會推開很多很多的水。被推開的水會用力把它往上推，這個力量叫做「浮力」。推開的水越多，浮力就越大，所以碗形的黏土船就浮起來了。',
  fact: '大輪船是用很重的鐵做的，但是它的船身又寬又大、裡面是空的，可以推開好多好多的水，所以能浮在大海上。',
  summary: '東西推開的水越多，水往上推的「浮力」就越大。碗形的黏土推開很多水，所以會浮起來。',
  home: '請大人準備一盆水和一小塊黏土，先捏成圓球放進水裡，再捏成碗形試試看。',
  setup(ctx) {
    const svg = ctx.svg;
    ctx.room({ tableY: 445 });
    const tank = Art.waterTank(svg, 220, 300, 500, 140, { glass: true, glassTop: 80 });
    // 左右兩岸
    S('rect', { x: 20, y: 300, width: 190, height: 145, rx: 14, fill: '#8fd16a' }, svg);
    S('rect', { x: 730, y: 300, width: 60, height: 145, rx: 14, fill: '#8fd16a' }, svg);
    E('🏠', 760, 262, 54, svg);
    Art.label(svg, '對岸', 760, 210, { size: 18 });
    const cat = S('g', {}, svg); E('🐱', 0, 0, 58, cat); setPos(cat, 70, 266);
    // 黏土
    const clay = S('g', {}, svg); setPos(clay, 150, 270);
    const shapes = {
      ball: '<circle r="34" cx="0" cy="0" fill="#ef7f64" stroke="#b9503a" stroke-width="4"/><circle cx="-10" cy="-12" r="8" fill="#fff" opacity=".35"/>' + kFace(0, 6, 1.25),
      bowl: '<path d="M-64 -16 Q-60 26 0 28 Q60 26 64 -16 L50 -16 Q46 12 0 14 Q-46 12 -50 -16 Z" fill="#ef7f64" stroke="#b9503a" stroke-width="4" stroke-linejoin="round"/>',
      stick: '<rect x="-62" y="-12" width="124" height="24" rx="12" fill="#ef7f64" stroke="#b9503a" stroke-width="4"/><rect x="-52" y="-8" width="60" height="5" rx="2.5" fill="#fff" opacity=".3"/>' + kFace(18, 0, .75),
    };
    const clayInner = S('g', {}, clay);
    let shape = 'ball';
    const draw = () => { clayInner.innerHTML = shapes[shape]; };
    draw();
    const pick = ctx.choices('把黏土捏成：', [
      { id: 'ball', label: '圓球', e: '⚪' },
      { id: 'bowl', label: '碗形', e: '🥣' },
      { id: 'stick', label: '長條', e: '🥖' },
    ], async id => {
      shape = id;
      Sfx.pop();
      await tween(160, t => setPos(clayInner, 0, 0, 1 - t * .5));
      draw();
      await tween(260, t => setPos(clayInner, 0, 0, .5 + t * .5), Ease.back);
      ctx.step('形狀選好了！按「放進水裡」，看看黏土會不會浮起來。', btn);
    }, { selected: 'ball' });
    const btn = ctx.action('🌊 放進水裡', async () => {
      ctx.lock(true);
      await tween(700, t => setPos(clay, lerp(150, 400, t), 270 - Math.sin(t * Math.PI) * 90), Ease.inOut);
      Sfx.splash();
      Art.bubbles(svg, 400, 300, 8, 40, 60);
      if (shape === 'bowl') {
        await tween(500, t => setPos(clay, 400, 270 + Math.sin(t * Math.PI) * 18 + t * 14), Ease.out);
        ctx.toast('浮起來了！');
        // 小貓跳上船
        await tween(800, t => setPos(cat, lerp(70, 400, t), lerp(266, 262, t) - Math.sin(t * Math.PI) * 120), Ease.inOut);
        Sfx.boing();
        await tween(250, t => setPos(clay, 400, 284 + Math.sin(t * Math.PI) * 6));
        // 開船
        await tween(1800, t => {
          const x = lerp(400, 640, t), bob = Math.sin(t * 14) * 3;
          setPos(clay, x, 284 + bob); setPos(cat, x, 262 + bob);
        }, Ease.inOut);
        await tween(500, t => setPos(cat, lerp(640, 745, t), 262 - Math.sin(t * Math.PI) * 70));
        Art.sparkle(svg, 745, 262);
        ctx.success('碗形的黏土船浮在水上，載著小貓平安過河了！');
      } else {
        await tween(1600, t => setPos(clay, 400 + Math.sin(t * 10) * 4, lerp(300, 410, t), 1, t * 30), Ease.in);
        Art.bubbles(svg, 400, 410, 10, 20, 100);
        ctx.fail('黏土「咕嚕咕嚕」沉到水底了！',
          shape === 'ball' ? '圓圓的黏土球又小又緊，推開的水太少，水托不起它。' : '長條的黏土又細又實心，推開的水太少，水托不起它。');
      }
    });
    ctx.step('這是一塊圓圓的黏土。先選一個形狀：哪一種形狀可以浮在水上，載小貓過河呢？', pick.el);
  },
});

/* ---------- 2. 鹽水浮蛋（密度） ---------- */
defineExperiment({
  id: 'salty-egg', cat: 'water', icon: '🥚', title: '鹽水浮蛋',
  goal: '雞蛋放進水裡會沉下去。想辦法讓雞蛋浮起來！',
  hint: '按「加一匙鹽」加 4 次以上，讓水變成很濃的鹽水，再按「放入雞蛋」。',
  quiz: {
    q: '為什麼雞蛋在鹽水裡會浮起來？',
    options: [
      { t: '鹽水比較「濃」，往上托的力量比較大', e: '💪', ok: true },
      { t: '鹽讓雞蛋變輕了', e: '🪶' },
      { t: '雞蛋怕鹹，自己跳上來', e: '😝' },
    ],
  },
  explain: '把鹽溶進水裡以後，同樣一杯水變得更重、更濃。越濃的水，往上托東西的力量（浮力）就越大。清水托不動雞蛋，但是加了很多鹽的濃鹽水，就可以把雞蛋托起來了。',
  fact: '世界上有一個叫做「死海」的湖，湖水非常非常鹹，人躺在上面不用游泳，也會像雞蛋一樣浮起來！',
  summary: '水裡溶了很多鹽，會變得更濃，往上托的浮力更大，所以雞蛋在濃鹽水裡會浮起來。',
  home: '準備一杯水和一顆生雞蛋，先放進清水看它沉下去，再撈起來，一匙一匙加鹽攪拌，看看加到第幾匙會浮起來。',
  setup(ctx) {
    const svg = ctx.svg;
    ctx.room();
    const cup = Art.beaker(svg, 400, 425, 210, 270, { level: .72 });
    const salty = S('rect', { x: -110, y: -300, width: 220, height: 300, fill: '#ffffff', opacity: 0 }, cup.content);
    const egg = S('g', {}, svg); E('🥚', 0, 0, 74, egg); setPos(egg, 140, 385);
    S('ellipse', { cx: 140, cy: 425, rx: 40, ry: 8, fill: 'rgba(0,0,0,.12)' }, svg);
    const jar = S('g', {}, svg); E('🧂', 0, 0, 80, jar); setPos(jar, 660, 375);
    const lbl = Art.label(svg, '鹽：0 匙', 660, 300, { w: 130, size: 22 });
    let salt = 0;
    const refresh = () => {
      lbl.querySelector('text').textContent = `鹽：${salt} 匙`;
      salty.setAttribute('opacity', Math.min(.32, salt * .045));
    };
    const addSalt = async () => {
      if (salt >= 8) { ctx.toast('鹽已經很多了，可以放雞蛋了！'); return; }
      ctx.lock(true);
      const spoon = S('g', {}, svg); E('🥄', 0, 0, 56, spoon);
      await tween(450, t => setPos(spoon, lerp(660, 430, t), lerp(330, 130, t), 1, -t * 40), Ease.inOut);
      for (let i = 0; i < 12; i++) {
        const d = S('circle', { cx: 400 + rand(-30, 30), cy: 150, r: rand(2, 4), fill: '#fff', stroke: '#ccc' }, svg);
        const y1 = cup.surfaceY() + rand(10, 120);
        tween(rand(500, 900), t => { d.setAttribute('cy', lerp(150, y1, t)); d.setAttribute('opacity', 1 - Math.max(0, t - .6) * 2.5); }, Ease.in).then(() => d.remove());
      }
      Sfx.noise(0.3, 0.08, 4000);
      await tween(350, t => setPos(spoon, lerp(430, 660, t), lerp(130, 330, t), 1, -40 + t * 40));
      spoon.remove();
      salt++; refresh(); Sfx.pop();
      ctx.lock(false);
      if (salt < 4) ctx.step(`已經加了 ${salt} 匙鹽。鹽溶進水裡不見了，但水變濃了！再多加一些吧。`, saltBtn);
      else ctx.step(`加了 ${salt} 匙鹽，鹽水變得好濃了！按「放入雞蛋」看看。`, eggBtn);
    };
    ctx.tap(jar, addSalt);
    const saltBtn = ctx.action('🧂 加一匙鹽', addSalt, 'btn-blue');
    const eggBtn = ctx.action('🥚 放入雞蛋', async () => {
      ctx.lock(true);
      await tween(700, t => setPos(egg, lerp(140, 400, t), lerp(385, 120, t) - Math.sin(t * Math.PI) * 60), Ease.inOut);
      const top = cup.surfaceY();
      await tween(380, t => setPos(egg, 400, lerp(120, top + 20, t)), Ease.in);
      Sfx.splash(); Art.bubbles(svg, 400, top + 10, 6, 30, 40);
      if (salt >= 4) {
        await tween(700, t => setPos(egg, 400, top + 20 + Math.sin(t * Math.PI) * 50), Ease.inOut);
        await tween(1000, t => setPos(egg, 400, top + 14 + Math.sin(t * Math.PI * 3) * 4, 1, Math.sin(t * 6) * 6));
        Art.sparkle(svg, 400, top);
        ctx.success('雞蛋在濃濃的鹽水裡浮起來了！');
      } else {
        await tween(1300, t => setPos(egg, 400, lerp(top + 20, 380, t), 1, t * 80), Ease.in);
        Sfx.drop();
        ctx.fail('雞蛋「咚」一聲沉到杯底了！',
          salt === 0 ? '清水往上托的力量太小，托不起雞蛋。' : `只加了 ${salt} 匙鹽，水還不夠濃，托不起雞蛋。`);
      }
    });
    refresh();
    ctx.step('杯子裡是清水，雞蛋放進去會沉下去。要讓雞蛋浮起來，可以先在水裡加一些鹽喔！', saltBtn, jar);
  },
});

/* ---------- 3. 油水好朋友（乳化） ---------- */
defineExperiment({
  id: 'oil-water', cat: 'water', icon: '🫙', title: '油水好朋友',
  goal: '瓶子裡的油和水分成兩層。想辦法讓它們混在一起，不再分開！',
  hint: '先按「加洗碗精」，再按「搖一搖」。',
  quiz: {
    q: '洗碗精是怎麼讓油和水混在一起的？',
    options: [
      { t: '它一手抓油、一手抓水，把它們牽在一起', e: '🤝', ok: true },
      { t: '它把油吃掉了', e: '😋' },
      { t: '它把水變成了油', e: '🪄' },
    ],
  },
  explain: '油比水輕，而且油和水不喜歡混在一起，所以油總是浮在水的上面。洗碗精很特別，它的一頭喜歡油、另一頭喜歡水，就像一隻手抓住油、另一隻手抓住水，把小小的油滴包起來，散在水裡，油和水就混在一起了。',
  fact: '這就是洗碗精能把油膩膩的盤子洗乾淨的原因：它把油包起來，再讓水把油沖走！',
  summary: '油和水不會混在一起，油會浮在上面。洗碗精能一手抓油、一手抓水，讓油和水混在一起。',
  home: '在透明的瓶子裡倒水和一點食用油，蓋緊搖一搖，看油會不會浮回上面；再加一滴洗碗精搖一搖，比一比有什麼不同。',
  setup(ctx) {
    const svg = ctx.svg;
    ctx.room();
    const bottle = Art.beaker(svg, 380, 425, 160, 290, { level: 0, round: 24 });
    const water = S('rect', { x: -90, y: -120, width: 180, height: 125, fill: '#4aa3f0', opacity: .9 }, bottle.content);
    const oil = S('rect', { x: -90, y: -215, width: 180, height: 96, fill: '#ffd23f', opacity: .92 }, bottle.content);
    const mixed = S('rect', { x: -90, y: -215, width: 180, height: 220, fill: '#cfe7b8', opacity: 0 }, bottle.content);
    const drops = S('g', {}, bottle.content);
    const soapDots = S('g', { opacity: 0 }, bottle.content);
    for (let i = 0; i < 14; i++) S('circle', { cx: rand(-60, 60), cy: rand(-200, -20), r: rand(3, 6), fill: '#7ed957' }, soapDots);
    Art.label(svg, '油', 510, 425 - 170, { w: 60 });
    Art.label(svg, '水', 510, 425 - 60, { w: 60 });
    S('path', { d: 'M470 255 L462 255', stroke: '#999', 'stroke-width': 3 }, svg);
    const soap = S('g', {}, svg); E('🧴', 0, 0, 84, soap); setPos(soap, 660, 370);
    let hasSoap = false;
    const addSoap = async () => {
      if (hasSoap) { ctx.toast('已經加過洗碗精了！'); return; }
      ctx.lock(true);
      await tween(500, t => setPos(soap, lerp(660, 420, t), lerp(370, 100, t), 1, -t * 120), Ease.inOut);
      for (let i = 0; i < 3; i++) {
        const d = S('circle', { cx: 395, cy: 130, r: 7, fill: '#7ed957' }, svg);
        setTimeout(() => tween(500, t => d.setAttribute('cy', lerp(130, 215, t)), Ease.in).then(() => d.remove()), i * 180);
      }
      await wait(650);
      await tween(450, t => setPos(soap, lerp(420, 660, t), lerp(100, 370, t), 1, -120 + t * 120));
      hasSoap = true; Sfx.bubble();
      tween(500, t => soapDots.setAttribute('opacity', t * .9));
      soapBtn.innerHTML = '✅ 已加洗碗精';
      ctx.lock(false);
      ctx.step('洗碗精加好了！現在按「搖一搖」，用力搖瓶子。', shakeBtn);
    };
    ctx.tap(soap, addSoap);
    const soapBtn = ctx.action('🧴 加洗碗精', addSoap, 'btn-blue');
    const shakeBtn = ctx.action('🫨 搖一搖', async () => {
      ctx.lock(true);
      Sfx.noise(1.2, .1, 600);
      await tween(1300, (t, p) => {
        const a = Math.sin(p * Math.PI * 10) * 18 * (1 - p * .3);
        setPos(bottle.g, 380 + Math.sin(p * Math.PI * 10) * 10, 425, 1, a);
        mixed.setAttribute('opacity', Math.min(1, p * 2));
        oil.setAttribute('opacity', .92 * (1 - p)); water.setAttribute('opacity', .9 * (1 - p));
      }, Ease.linear);
      setPos(bottle.g, 380, 425);
      // 混合後的小油滴
      drops.innerHTML = '';
      for (let i = 0; i < 26; i++) S('circle', { cx: rand(-65, 65), cy: rand(-205, -10), r: rand(3, 7), fill: '#ffe066', opacity: .9 }, drops);
      await wait(900);
      if (hasSoap) {
        Art.bubbles(svg, 380, 215, 6, 50, 60);
        await tween(800, t => drops.setAttribute('opacity', 1 - t * .7));
        await wait(700);
        ctx.success('油和水混在一起，變成淡淡的乳液，等了好久都沒有分開！');
      } else {
        const cs = $$('circle', drops);
        const ys = cs.map(c => +c.getAttribute('cy'));
        await tween(2200, t => {
          cs.forEach((c, i) => c.setAttribute('cy', lerp(ys[i], -200 + (i % 5) * 18, t)));
          mixed.setAttribute('opacity', 1 - t); oil.setAttribute('opacity', .92 * t); water.setAttribute('opacity', .9 * t);
        }, Ease.inOut);
        drops.innerHTML = '';
        ctx.fail('搖完等一下，油和水又分成兩層了！', '油比水輕，又不喜歡和水在一起，所以油又慢慢浮回上面了。');
      }
    });
    ctx.step('瓶子裡有藍色的水和黃色的油，分成上下兩層。要怎麼讓它們混在一起、不再分開呢？先試試加一點洗碗精！', soapBtn, soap);
  },
});

/* ---------- 4. 胡椒粉逃跑（表面張力） ---------- */
defineExperiment({
  id: 'pepper', cat: 'water', icon: '🧂', title: '胡椒粉逃跑',
  goal: '水面上撒滿了胡椒粉。用手指施魔法，讓胡椒粉全部「逃跑」！',
  hint: '先按「手指沾洗碗精」（或把手指拖到洗碗精上），再把手指放到盤子中間的水裡。',
  quiz: {
    q: '手指沾了洗碗精，胡椒粉為什麼會逃跑？',
    options: [
      { t: '洗碗精讓中間的水面變鬆，旁邊的水面把胡椒拉走', e: '🫧', ok: true },
      { t: '胡椒粉怕手指', e: '😱' },
      { t: '盤子自己在轉', e: '🌀' },
    ],
  },
  explain: '水的表面就像一層有彈性的薄薄的「皮」，可以把輕輕的胡椒粉托住，這叫做「表面張力」。洗碗精一碰到水，中間那層皮就變得鬆鬆的，旁邊還繃得緊緊的水面，就把胡椒粉往外拉，看起來就像胡椒粉在逃跑！',
  fact: '有一種小昆蟲叫「水黽」，可以站在水面上走路，靠的就是水面上這層看不見的「皮」。',
  summary: '水面像一層有彈性的皮（表面張力）。洗碗精讓中間的皮變鬆，旁邊的水面就把胡椒粉拉走了。',
  home: '在盤子裡裝水，撒一點胡椒粉。先用乾淨的手指碰水面，再用沾了洗碗精的手指碰，看看有什麼不同。',
  setup(ctx) {
    const svg = ctx.svg;
    ctx.room({ tableY: 0, plain: true, wall: ['#f6e7cf', '#ebd3ad'] });
    const cx = 400, cy = 255, R = 195;
    S('circle', { cx, cy: cy + 10, r: R + 28, fill: 'rgba(0,0,0,.12)' }, svg);
    S('circle', { cx, cy, r: R + 28, fill: '#fff', stroke: '#e5e9f0', 'stroke-width': 4 }, svg);
    const plate = S('circle', { cx, cy, r: R, fill: '#cfe9ff', stroke: '#a9d3f5', 'stroke-width': 4 }, svg);
    S('ellipse', { cx: cx - 70, cy: cy - 90, rx: 60, ry: 18, fill: '#fff', opacity: .45, transform: `rotate(-25 ${cx - 70} ${cy - 90})` }, svg);
    const pepper = S('g', {}, svg);
    const dots = [];
    for (let i = 0; i < 90; i++) {
      const a = rand(0, Math.PI * 2), r = Math.sqrt(Math.random()) * (R - 22);
      const d = S('circle', { cx: cx + Math.cos(a) * r, cy: cy + Math.sin(a) * r, r: rand(2.5, 4.5), fill: i % 4 ? '#3b3028' : '#6b5644' }, pepper);
      dots.push(d);
    }
    const soap = S('g', {}, svg); E('🧴', 0, 0, 78, soap); setPos(soap, 90, 400);
    Art.label(svg, '洗碗精', 90, 470, { size: 18, w: 96 });
    const finger = S('g', {}, svg);
    E('👇', 0, -30, 76, finger);
    const foam = E('🫧', 30, -60, 34, finger); foam.style.display = 'none';
    setPos(finger, 700, 400);
    let soapy = false;
    const dip = async () => {
      if (soapy) { ctx.toast('手指已經沾好洗碗精了！'); return; }
      soapy = true; foam.style.display = ''; Sfx.bubble(); Sfx.bubble();
      soapBtn.innerHTML = '✅ 手指有洗碗精了';
      ctx.toast('手指沾到洗碗精了！');
      ctx.step('手指沾好洗碗精了！把手指放到盤子中間的水裡。', touchBtn, plate);
    };
    const touch = async (x, y) => {
      ctx.lock(true);
      const ring = S('circle', { cx: x, cy: y, r: 5, fill: 'none', stroke: '#fff', 'stroke-width': 4 }, svg);
      tween(800, t => { ring.setAttribute('r', 5 + t * 60); ring.setAttribute('opacity', 1 - t); }).then(() => ring.remove());
      Sfx.drop();
      if (soapy) {
        const from = dots.map(d => [+d.getAttribute('cx'), +d.getAttribute('cy')]);
        const to = from.map(([px, py]) => {
          let a = Math.atan2(py - y, px - x); if (!isFinite(a)) a = rand(0, 6.28);
          const r2 = R - rand(6, 22);
          return [cx + Math.cos(a) * r2, cy + Math.sin(a) * r2];
        });
        Sfx.whoosh();
        await tween(900, t => dots.forEach((d, i) => { d.setAttribute('cx', lerp(from[i][0], to[i][0], t)); d.setAttribute('cy', lerp(from[i][1], to[i][1], t)); }), Ease.out);
        await tween(400, t => setPos(finger, lerp(x, 700, t), lerp(y, 400, t)));
        ctx.success('手指一碰，胡椒粉「咻」地一下全部逃到盤子邊邊了！');
      } else {
        await tween(600, t => dots.forEach((d, i) => { if (dist(+d.getAttribute('cx'), +d.getAttribute('cy'), x, y) < 40) d.setAttribute('transform', `translate(${Math.sin(t * 20) * 1.5} 0)`); }));
        await wait(700);
        await tween(400, t => setPos(finger, lerp(x, 700, t), lerp(y, 400, t)));
        ctx.fail('手指碰到水，胡椒粉一動也不動。', '手指上沒有洗碗精，水面那層有彈性的「皮」還是好好的，胡椒粉就不會跑。');
      }
    };
    ctx.drag(finger, {
      onDrop(x, y) {
        if (dist(x, y, 90, 400) < 85) { dip(); return false; }
        if (dist(x, y, cx, cy) < R) { touch(x, y); return true; }
        return false;
      },
    });
    ctx.tap(soap, async () => {
      ctx.lock(true);
      await tween(450, t => setPos(finger, lerp(700, 105, t), lerp(400, 380, t)), Ease.inOut);
      await dip();
      await tween(450, t => setPos(finger, lerp(105, 700, t), lerp(380, 400, t)), Ease.inOut);
      ctx.lock(false);
    });
    const soapBtn = ctx.action('🧴 手指沾洗碗精', async () => {
      ctx.lock(true);
      await tween(450, t => setPos(finger, lerp(700, 105, t), lerp(400, 380, t)), Ease.inOut);
      await dip();
      await tween(450, t => setPos(finger, lerp(105, 700, t), lerp(380, 400, t)), Ease.inOut);
      ctx.lock(false);
    }, 'btn-blue');
    const touchBtn = ctx.action('👇 手指點水中間', async () => {
      ctx.lock(true);
      await tween(500, t => setPos(finger, lerp(700, cx, t), lerp(400, cy, t)), Ease.inOut);
      touch(cx, cy);
    });
    ctx.step('盤子的水面上撒了胡椒粉。我們要讓胡椒粉「逃跑」！先讓手指沾一點洗碗精。', soapBtn, soap);
  },
});

/* ---------- 5. 乾乾的紙巾（空氣佔有空間） ---------- */
defineExperiment({
  id: 'dry-tissue', cat: 'water', icon: '🥤', title: '乾乾的紙巾',
  goal: '杯底塞了一張紙巾，把杯子倒過來壓進水裡，紙巾還能保持乾乾的嗎？',
  hint: '選「直直壓下去」，再按「把杯子壓進水裡」。杯子不要歪喔！',
  quiz: {
    q: '杯子直直壓進水裡，紙巾為什麼不會濕？',
    options: [
      { t: '杯子裡有空氣，空氣佔住位置，水進不來', e: '💨', ok: true },
      { t: '紙巾會防水', e: '🧻' },
      { t: '水太冷了不想進去', e: '🥶' },
    ],
  },
  explain: '杯子看起來空空的，其實裡面裝滿了「空氣」。空氣雖然看不見，但它也會佔住位置。杯子直直壓下去，空氣跑不出去，就像一個看不見的保護罩，把水擋在外面，紙巾就保持乾乾的了。如果杯子歪掉，空氣變成泡泡跑走，水就會跑進來。',
  fact: '以前的人用一個大大的「潛水鐘」，倒扣著沉進水裡，裡面的空氣讓人可以在水底下呼吸、工作。',
  summary: '空氣看不見，但會佔住位置。倒扣的杯子直直壓進水裡，空氣擋住水，紙巾就不會濕。',
  home: '把一張衛生紙塞進透明杯底，倒過來直直壓進一盆水裡，再直直拿出來摸摸看紙有沒有濕。',
  setup(ctx) {
    const svg = ctx.svg;
    ctx.room({ tableY: 445 });
    Art.waterTank(svg, 210, 290, 380, 150, { glass: true, glassTop: 170 });
    const cup = S('g', {}, svg);
    const id = 'cupclip' + Math.random().toString(36).slice(2, 7);
    const cl = S('clipPath', { id }, cup);
    S('path', { d: 'M-58 0 L-46 -150 L46 -150 L58 0 Z' }, cl);
    S('path', { d: 'M-58 0 L-46 -150 L46 -150 L58 0 Z', fill: 'rgba(255,255,255,.45)' }, cup);
    const inner = S('g', { 'clip-path': `url(#${id})` }, cup);
    const inWater = S('rect', { x: -70, y: 0, width: 140, height: 0, fill: 'url(#waterG)' }, inner);
    const tissue = S('path', { d: 'M-44 -146 L44 -146 L42 -104 Q30 -96 20 -104 Q8 -96 -4 -104 Q-16 -96 -28 -104 Q-36 -98 -42 -104 Z', fill: '#ffffff', stroke: '#cfd8e6', 'stroke-width': 3 }, inner);
    const airLbl = T('空氣', 0, -60, 22, inner, { fill: '#5b8def', opacity: 0 });
    S('path', { d: 'M-58 0 L-46 -150 L46 -150 L58 0', fill: 'none', stroke: '#9cc3e6', 'stroke-width': 6, 'stroke-linejoin': 'round' }, cup);
    S('path', { d: 'M-40 -20 L-34 -130', stroke: '#fff', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: .8 }, cup);
    setPos(cup, 400, 170);
    const hand = S('g', {}, svg); E('✋', 0, 0, 60, hand); setPos(hand, 400, 2);
    const follow = (x, y, r) => { setPos(cup, x, y, 1, r); setPos(hand, x, y - 178, 1, r); };
    follow(400, 170, 0);
    let mode = null;
    const pick = ctx.choices('杯子要怎麼壓下去？', [
      { id: 'straight', label: '直直壓下去', e: '⬇️' },
      { id: 'tilt', label: '斜斜壓下去', e: '↘️' },
    ], id => {
      mode = id;
      ctx.step('選好了！按「把杯子壓進水裡」試試看。', btn);
    }, { wide: true });
    const btn = ctx.action('🥤 把杯子壓進水裡', async () => {
      if (!mode) { ctx.toast('先選一種壓下去的方法喔！'); ctx.pointAt([pick.el]); return; }
      ctx.lock(true);
      const tilt = mode === 'tilt';
      await tween(1200, t => {
        follow(400, lerp(170, 405, t), tilt ? t * 28 : 0);
        const under = clamp((lerp(170, 405, t) - 290) / 115, 0, 1);
        inWater.setAttribute('y', -under * (tilt ? 30 : 22));
        inWater.setAttribute('height', under * (tilt ? 30 : 22) + 5);
      }, Ease.inOut);
      Sfx.splash();
      if (!tilt) {
        tween(400, t => airLbl.setAttribute('opacity', t));
        await wait(1300);
      } else {
        for (let k = 0; k < 4; k++) { Art.bubbles(svg, 440, 360, 5, 10, 90); Sfx.bubble(); await wait(250); }
        await tween(1300, t => {
          inWater.setAttribute('y', lerp(-30, -152, t)); inWater.setAttribute('height', lerp(35, 160, t));
          tissue.setAttribute('fill', `rgb(${lerp(255, 160, t)},${lerp(255, 200, t)},${lerp(255, 238, t)})`);
        }, Ease.inOut);
      }
      await tween(1000, t => {
        follow(400, lerp(405, 170, t), tilt ? 28 * (1 - t) : 0);
        const under = clamp((lerp(405, 170, t) - 290) / 115, 0, 1);
        if (!tilt) { inWater.setAttribute('y', -under * 22); inWater.setAttribute('height', under * 22 + 5); }
        else { inWater.setAttribute('height', lerp(160, 0, t)); inWater.setAttribute('y', lerp(-152, 0, t)); }
        airLbl.setAttribute('opacity', 1 - t);
      }, Ease.inOut);
      Sfx.drop();
      if (!tilt) {
        Art.sparkle(svg, 400, 50);
        ctx.toast('摸摸看：乾乾的！');
        await wait(600);
        ctx.success('杯子拿出來，紙巾還是乾乾的！');
      } else {
        E('💧', 430, 70, 30, svg); E('💧', 370, 90, 24, svg);
        ctx.fail('紙巾變得濕答答的！', '杯子斜斜的，裡面的空氣變成泡泡跑出去，水就跑進杯子，把紙巾弄濕了。');
      }
    });
    ctx.step('杯底塞了一張紙巾。把杯子倒過來壓進水裡，要怎麼做紙巾才不會濕呢？先選一種方法。', pick.el);
  },
});

/* ---------- 6. 杯子裡下雨（水的循環） ---------- */
defineExperiment({
  id: 'rain-cup', cat: 'water', icon: '🌧️', title: '鍋子上下雨',
  goal: '在鍋子上面做出一場小小的「雨」！',
  hint: '先按「開火」，選「冰冰的盤子」，再按「蓋上盤子，等一等」。',
  safety: '真的做這個實驗要用火和熱水，一定要請大人操作！',
  quiz: {
    q: '冰盤子下面的小水滴是從哪裡來的？',
    options: [
      { t: '熱水變成水蒸氣，碰到冰盤子又變回水滴', e: '♨️', ok: true },
      { t: '冰塊融化，從盤子漏下來', e: '🧊' },
      { t: '盤子自己在流汗', e: '😓' },
    ],
  },
  explain: '水被加熱以後，會變成看不見的「水蒸氣」飛上去。水蒸氣碰到冰冰的盤子，就被冷卻，又變回一顆顆小水滴。小水滴越聚越大、越來越重，就滴下來了，就像下雨一樣！',
  fact: '天上的雨也是這樣來的：太陽把海和河的水曬成水蒸氣，水蒸氣飛到冷冷的高空，變成小水滴聚成雲，水滴變大就落下來變成雨。這叫做「水的循環」。',
  summary: '水加熱變成水蒸氣，水蒸氣遇冷變回小水滴，水滴變大就落下來，這就是下雨的原理。',
  setup(ctx) {
    const svg = ctx.svg;
    ctx.room({ tableY: 445 });
    // 爐子
    S('rect', { x: 270, y: 420, width: 260, height: 40, rx: 10, fill: '#5d6275' }, svg);
    S('rect', { x: 290, y: 410, width: 220, height: 14, rx: 7, fill: '#3b3f50' }, svg);
    const flames = S('g', { opacity: 0 }, svg);
    for (let i = 0; i < 5; i++) E('🔥', 330 + i * 35, 400, 34, flames);
    const pot = Art.beaker(svg, 400, 400, 230, 120, { level: .55, color: '#5aaef5' });
    S('rect', { x: 275, y: 280, width: 250, height: 12, rx: 6, fill: '#9aa3b5' }, svg);
    const steam = S('g', {}, svg);
    // 盤子
    const plate = S('g', { opacity: 0 }, svg);
    const plateBody = S('ellipse', { cx: 0, cy: 0, rx: 150, ry: 20, fill: '#eef2f8', stroke: '#b9c4d6', 'stroke-width': 4 }, plate);
    const plateTop = S('g', {}, plate);
    const drips = S('g', {}, plate);
    setPos(plate, 400, 120);
    let heat = false, plateType = null;
    let steamT = 0;
    loop(dt => {
      flames.setAttribute('opacity', heat ? .9 + Math.sin(performance.now() / 80) * .1 : 0);
      if (!heat) return;
      steamT += dt;
      if (steamT > .22) {
        steamT = 0;
        const x0 = 400 + rand(-80, 80);
        const c = S('circle', { cx: x0, cy: 330, r: rand(8, 14), fill: '#fff', opacity: .7 }, steam);
        const topY = plateType && plate._placed ? 260 : 120;
        tween(1400, t => {
          c.setAttribute('cy', lerp(330, topY, t)); c.setAttribute('r', 10 + t * 14);
          c.setAttribute('cx', x0 + Math.sin(t * 6) * 10 + (plate._placed && plateType === 'warm' ? (x0 > 400 ? 1 : -1) * t * t * 140 : 0));
          c.setAttribute('opacity', .7 * (1 - t));
        }, Ease.out).then(() => c.remove());
        if (Math.random() < .5) Art.bubbles(svg, 400 + rand(-70, 70), 380, 1, 5, 40);
      }
    });
    const heatBtn = ctx.action('🔥 開火', async () => {
      heat = !heat;
      heatBtn.innerHTML = heat ? '🧯 關火' : '🔥 開火';
      if (heat) { Sfx.noise(.6, .1, 500); ctx.step('水越來越熱，冒出白白的水蒸氣了！接著選一個盤子蓋在上面。', pick.el); }
      else ctx.step('火關掉了。要讓水變成水蒸氣，記得要開火喔！', heatBtn);
    }, 'btn-pink');
    const pick = ctx.choices('要蓋上哪一個盤子？', [
      { id: 'ice', label: '冰冰的盤子', e: '🧊' },
      { id: 'warm', label: '熱熱的盤子', e: '♨️' },
    ], id => {
      plateType = id;
      plateTop.innerHTML = '';
      if (id === 'ice') { for (let i = 0; i < 4; i++) E('🧊', -75 + i * 50, -26, 40, plateTop); plateBody.setAttribute('fill', '#dff1ff'); }
      else { E('♨️', 0, -32, 46, plateTop); plateBody.setAttribute('fill', '#ffe3d4'); }
      plate.setAttribute('opacity', 1);
      ctx.step(heat ? '盤子準備好了！按「蓋上盤子，等一等」，看看會發生什麼事。' : '盤子準備好了！可是水還沒加熱喔，要不要先開火呢？', heat ? goBtn : heatBtn);
    }, { wide: true });
    const goBtn = ctx.action('⏳ 蓋上盤子，等一等', async () => {
      if (!plateType) { ctx.toast('先選一個盤子喔！'); ctx.pointAt([pick.el]); return; }
      ctx.lock(true);
      await tween(700, t => setPos(plate, 400, lerp(120, 250, t)), Ease.inOut);
      plate._placed = true; Sfx.drop();
      if (!heat) {
        await wait(2200);
        ctx.fail('等了好久，盤子下面一滴水都沒有。', '水沒有加熱，不會變成水蒸氣飛上去。');
        return;
      }
      if (plateType === 'warm') {
        await wait(2600);
        ctx.fail('水蒸氣從盤子旁邊跑掉了，沒有下雨。', '熱熱的盤子沒辦法讓水蒸氣變冷，水蒸氣就變不回小水滴。');
        return;
      }
      // 冰盤子：水珠長大後滴下
      const beads = [];
      for (let i = 0; i < 11; i++) beads.push(S('circle', { cx: -110 + i * 22, cy: 22, r: 0, fill: '#7cc6ff', stroke: '#fff', 'stroke-width': 1.5 }, drips));
      await tween(1600, t => beads.forEach((b, i) => b.setAttribute('r', Math.max(0, t * 7 - (i % 3)))));
      for (let k = 0; k < 8; k++) {
        const b = beads[(k * 4) % beads.length];
        const x = 400 + +b.getAttribute('cx');
        const d = E('💧', x, 280, 22, svg);
        Sfx.tone(900 + rand(0, 300), .08, 'sine', .1);
        tween(500, t => d.setAttribute('y', lerp(280, 345, t)), Ease.in).then(() => { d.remove(); Art.bubbles(svg, x, 345, 2, 6, 15); });
        await wait(260);
      }
      ctx.success('冰盤子下面變出好多小水滴，像下雨一樣滴下來了！');
    });
    ctx.step('我們要在鍋子上面做出「下雨」！先按「開火」，把鍋子裡的水加熱。', heatBtn);
  },
});
