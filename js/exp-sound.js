/* 🎵 聲音：3 個實驗 */
'use strict';

/* ---------- 1. 水杯音樂會（振動與音高） ---------- */
defineExperiment({
  id: 'water-glass', cat: 'sound', icon: '🥛', title: '水杯音樂會',
  goal: '桌上有 4 杯水，水的高度都不一樣。敲一敲，找出聲音最高、最尖的那一杯！',
  hint: '水最少的杯子，聲音最高。點那一杯敲敲看，再按「就是這杯最高！」。',
  safety: '真的敲玻璃杯時要輕輕敲，請大人陪著，小心不要打破。',
  quiz: {
    q: '敲杯子的時候，水越多，聲音會怎麼樣？',
    options: [
      { t: '聲音越低', e: '🐘', ok: true },
      { t: '聲音越高', e: '🐦' },
      { t: '聲音都一樣', e: '🟰' },
    ],
  },
  explain: '用湯匙敲杯子，杯子和裡面的水會一起快速地抖動，這叫做「振動」。振動得越快，聲音就越高；振動得越慢，聲音就越低。水越多，要一起抖動的東西就越重，振動變慢，聲音就比較低；水越少，振動越快，聲音就越高。',
  fact: '有一種樂器叫做「水杯琴」，音樂家把很多杯子裝進不同高度的水，就能敲出好聽的歌！',
  summary: '敲杯子時，杯子和水會振動。水越多，振動越慢，聲音越低；水越少，振動越快，聲音越高。',
  home: '準備幾個一樣的玻璃杯，倒進不同高度的水，請大人陪你用湯匙輕輕敲，排出「Do Re Mi」。',
  setup(ctx) {
    const svg = ctx.svg;
    ctx.room({ tableY: 400 });
    const BASE = 400, W = 110, HGT = 200;
    const LEVELS = [.22, .42, .62, .82];          // 0 號水最少
    const NOTES = [1046.5, 784, 659.3, 523.3];     // 水越少，聲音越高
    const COLORS = ['#ff8fab', '#ffd166', '#7bdff2', '#b5e48c'];
    const XS = [160, 320, 480, 640];
    const order = [0, 1, 2, 3];
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    if (order[0] === 0) [order[0], order[2]] = [order[2], order[0]]; // 最高音不要剛好在第一杯
    const glows = [], cups = [];
    XS.forEach((x, k) => {
      glows.push(S('rect', { x: x - 72, y: BASE - HGT - 30, width: 144, height: HGT + 44, rx: 24, fill: '#fff3b0', stroke: '#ffcf3f', 'stroke-width': 5, opacity: 0 }, svg));
    });
    XS.forEach((x, k) => {
      const li = order[k];
      const b = Art.beaker(svg, x, BASE, W, HGT, { level: LEVELS[li], color: COLORS[li] });
      S('rect', { x: -W / 2 - 14, y: -HGT - 30, width: W + 28, height: HGT + 44, fill: '#fff', 'fill-opacity': .01 }, b.g);
      T(`${k + 1} 號`, x, BASE + 34, 22, svg);
      cups.push(b);
    });
    let sel = null, told = false;
    const heard = new Set();
    const select = k => { sel = k; glows.forEach((g, i) => g.setAttribute('opacity', i === k ? 1 : 0)); };
    const ring = async k => {
      const x = XS[k], b = cups[k], li = order[k];
      const spoon = S('g', { style: { pointerEvents: 'none' } }, svg);
      E('🥄', 0, 0, 50, spoon);
      await tween(180, t => setPos(spoon, lerp(x + 120, x + 70, t), lerp(BASE - HGT - 40, BASE - HGT + 30, t), 1, lerp(-60, -20, t)), Ease.in);
      Sfx.note(NOTES[li]);
      const note = E(li === 0 ? '🎶' : '🎵', x, BASE - HGT - 20, 34 + (3 - li) * 4, svg, { style: { pointerEvents: 'none' } });
      tween(1000, t => { note.setAttribute('y', BASE - HGT - 20 - t * 90); note.setAttribute('opacity', 1 - t); }, Ease.out).then(() => note.remove());
      tween(220, t => setPos(spoon, lerp(x + 70, x + 120, t), lerp(BASE - HGT + 30, BASE - HGT - 40, t), 1, lerp(-20, -60, t))).then(() => spoon.remove());
      await tween(500, (t, p) => setPos(b.g, x + Math.sin(p * 50) * 2.5 * (1 - p), BASE), Ease.linear);
      setPos(b.g, x, BASE);
    };
    const tapGlass = async k => {
      select(k);
      const first = heard.size === 0;
      heard.add(k);
      await ring(k);
      if (first) ctx.step('叮！再敲敲別的杯子，比一比哪一杯的聲音最高、最尖。', cups.filter((c, i) => i !== k).map(c => c.g));
      else if (heard.size === 4 && !told) { told = true; ctx.step('4 杯都聽過了！點選聲音最高的那一杯，再按「就是這杯最高！」。', checkBtn); }
    };
    cups.forEach((c, k) => ctx.tap(c.g, () => tapGlass(k)));
    const playBtn = ctx.action('🎶 從低到高敲一遍', async () => {
      ctx.lock(true);
      for (let li = 3; li >= 0; li--) { await ring(order.indexOf(li)); await wait(200); }
      ctx.lock(false);
      ctx.step('聽到了嗎？聲音一杯比一杯高！水越少，聲音越高。點選最高的那一杯，再按「就是這杯最高！」。', checkBtn);
    }, 'btn-blue');
    const checkBtn = ctx.action('🏆 就是這杯最高！', async () => {
      if (sel === null) { ctx.toast('先點一個杯子敲一敲，選好再按喔！'); ctx.pointAt(cups.map(c => c.g)); return; }
      ctx.lock(true);
      await ring(sel);
      if (order[sel] === 0) {
        Art.sparkle(svg, XS[sel], BASE - HGT);
        ctx.success(`你找到了！${sel + 1} 號杯的水最少，敲起來的聲音最高！`);
      } else {
        ctx.fail('這杯不是最高的聲音。', `${sel + 1} 號杯的水比較多，聲音比較低。`, {
          keep: true,
          onRetry() { ctx.step('再敲敲看別的杯子，找出聲音最高、最尖的那一杯！', cups.map(c => c.g)); },
        });
      }
    });
    ctx.step('點一個杯子，用湯匙敲敲看！聽一聽每一杯的聲音有什麼不一樣。', cups.map(c => c.g), playBtn);
  },
});

/* ---------- 2. 紙杯傳聲筒（聲音靠振動傳遞） ---------- */
defineExperiment({
  id: 'string-phone', cat: 'sound', icon: '🥫', title: '紙杯傳聲筒',
  goal: '用紙杯和一條線做成傳聲筒，讓遠遠的熊熊聽到你說「你好」！',
  hint: '選「線拉緊」，再按「對著杯子說：你好！」。',
  quiz: {
    q: '聲音是怎麼跑到熊熊的杯子裡的？',
    options: [
      { t: '順著拉緊的線振動過去', e: '〰️', ok: true },
      { t: '從線裡面的電話線跑過去', e: '☎️' },
      { t: '聲音用飛的', e: '🦋' },
    ],
  },
  explain: '說話的時候，聲音會讓紙杯的杯底跟著抖動，這就是「振動」。線拉緊的時候，振動可以順著線一路傳過去，讓熊熊的紙杯也一起振動，熊熊就聽到聲音了。線鬆鬆的，振動在半路就不見了，聲音就傳不過去。聲音不只能在空氣裡跑，也能在線、木頭和水裡跑喔！',
  fact: '把耳朵貼在桌子上，請別人輕輕敲桌子的另一頭，你會聽得特別清楚，因為聲音可以從木頭桌子傳過來。',
  summary: '聲音是一種振動。拉緊的線能把振動傳過去，所以紙杯傳聲筒能讓遠遠的人聽到聲音。',
  home: '請大人在兩個紙杯的杯底各戳一個小洞，穿過一條長長的線並打結。兩個人把線拉緊，一個人對著杯子說悄悄話，另一個人把杯子貼在耳朵上聽。',
  setup(ctx) {
    const svg = ctx.svg;
    ctx.room({ tableY: 440 });
    const CY = 300, MOVE = 70;
    const cupPath = dir => `M${-30 * dir} -34 L${30 * dir} -18 L${30 * dir} 18 L${-30 * dir} 34 Z`;
    const kid = S('g', {}, svg);
    E('🧒', 80, 320, 110, kid);
    S('path', { d: cupPath(1), fill: '#fff', stroke: '#c9d3e6', 'stroke-width': 3, transform: `translate(165 ${CY})` }, kid);
    S('path', { d: 'M-8 -30 L8 -25 L8 25 L-8 30 Z', fill: '#ff6b8a', transform: `translate(165 ${CY})` }, kid);
    const bear = S('g', {}, svg);
    E('🐻', 720, 320, 110, bear);
    S('path', { d: cupPath(-1), fill: '#fff', stroke: '#c9d3e6', 'stroke-width': 3, transform: `translate(635 ${CY})` }, bear);
    S('path', { d: 'M8 -30 L-8 -25 L-8 25 L8 30 Z', fill: '#4dabf7', transform: `translate(635 ${CY})` }, bear);
    const string = S('path', { fill: 'none', stroke: '#8a6d3b', 'stroke-width': 4, 'stroke-linecap': 'round' }, svg);
    const waves = S('g', {}, svg);
    const bubbles = S('g', {}, svg);
    let tight = 0; // 0 = 鬆，1 = 緊
    const apply = k => {
      const dx = (1 - k) * MOVE;
      setPos(kid, dx, 0); setPos(bear, -dx, 0);
      const x1 = 195 + dx, x2 = 605 - dx, sag = (1 - k) * 110;
      string.setAttribute('d', `M${x1} ${CY} Q${(x1 + x2) / 2} ${CY + sag * 2} ${x2} ${CY}`);
    };
    apply(0);
    const bubble = (x, y, text, w) => {
      const g = S('g', {}, bubbles);
      S('rect', { x: x - w / 2, y: y - 30, width: w, height: 60, rx: 22, fill: '#fff', stroke: '#d7e2f3', 'stroke-width': 4 }, g);
      S('path', { d: `M${x - 10} ${y + 28} L${x} ${y + 50} L${x + 12} ${y + 28} Z`, fill: '#fff' }, g);
      T(text, x, y + 1, 26, g);
      tween(300, t => g.setAttribute('opacity', t), Ease.out);
      return g;
    };
    const pick = ctx.choices('線要怎麼拉？', [
      { id: 'tight', label: '線拉緊', e: '📏' },
      { id: 'loose', label: '線鬆鬆的', e: '〰️' },
    ], async id => {
      const to = id === 'tight' ? 1 : 0, from = tight;
      tight = to;
      if (from !== to) {
        ctx.lock(true); Sfx.boing();
        await tween(600, t => apply(lerp(from, to, t)), Ease.out);
        ctx.lock(false);
      }
      ctx.step(id === 'tight' ? '線拉得直直的了！按「對著杯子說：你好！」試試看。' : '線鬆鬆地垂下來了。按「對著杯子說：你好！」，看看熊熊聽不聽得到。', btn);
    }, { selected: 'loose', wide: true });
    const btn = ctx.action('🗣️ 對著杯子說：你好！', async () => {
      ctx.lock(true);
      bubbles.innerHTML = '';
      const dx = (1 - tight) * MOVE;
      bubble(120 + dx, 170, '你好！', 130);
      [0, 1, 2].forEach(i => Sfx.tone(330 + i * 50, .14, 'triangle', .1, i * .16));
      const L = string.getTotalLength();
      const rings = [0, 1, 2, 3].map(() => S('circle', { r: 11, fill: '#ffd43b', stroke: '#ff9f1c', 'stroke-width': 3, opacity: 0 }, waves));
      if (tight) string.setAttribute('stroke', '#ff9f1c');
      await tween(1900, (t, p) => {
        rings.forEach((c, i) => {
          const q = clamp((p - i * .1) / .7, 0, 1);
          const pt = string.getPointAtLength(q * L);
          const wob = tight ? Math.sin(p * 60 + i) * 4 : 0;
          c.setAttribute('cx', pt.x); c.setAttribute('cy', pt.y + wob);
          const op = q <= 0 || q >= 1 ? 0 : (tight ? 1 : Math.max(0, 1 - q * 2.3));
          c.setAttribute('opacity', op);
        });
      }, Ease.linear);
      waves.innerHTML = '';
      string.setAttribute('stroke', '#8a6d3b');
      if (tight) {
        Sfx.tone(330, .14, 'triangle', .06); Sfx.tone(380, .14, 'triangle', .06, .16);
        bubble(640, 170, '聽到了：你好！', 230);
        Art.sparkle(svg, 640, 300);
        await wait(700);
        ctx.success('線拉得緊緊的，振動傳過去，熊熊聽到你說「你好」了！');
      } else {
        await wait(400);
        bubble(680 - dx, 170, '❓❓', 110);
        await wait(700);
        ctx.fail('熊熊什麼都沒聽到。', '線鬆鬆的，振動傳不過去。');
      }
    });
    ctx.step('你和熊熊各拿一個紙杯，中間用線連起來。線要怎麼拉，熊熊才聽得到你說話呢？先選一個。', pick.el);
  },
});

/* ---------- 3. 跳舞的米粒（聲音來自振動） ---------- */
defineExperiment({
  id: 'drum-rice', cat: 'sound', icon: '🥁', title: '跳舞的米粒',
  goal: '鼓面上放了好多米粒。想個辦法，讓米粒跳起舞來！',
  hint: '按「用鼓棒敲」，敲一敲鼓面。',
  quiz: {
    q: '米粒為什麼會跳起來？',
    options: [
      { t: '鼓面在快速振動', e: '🥁', ok: true },
      { t: '米粒自己會跳舞', e: '💃' },
      { t: '有風在吹', e: '🌬️' },
    ],
  },
  explain: '用鼓棒敲鼓的時候，鼓面會很快很快地上下抖動，這叫做「振動」。振動太快了，眼睛幾乎看不出來，可是鼓面上的米粒被一直往上彈，就跳起舞來了。鼓面振動也會推動空氣，把聲音傳到我們的耳朵裡。所有的聲音，都是東西振動發出來的喔！',
  fact: '把手輕輕放在喉嚨上，說「啊——」，你會感覺到喉嚨在抖動，那就是你的聲帶在振動，所以你才能說話和唱歌！',
  summary: '所有的聲音都是東西振動發出來的。敲鼓時鼓面快速振動，就把米粒彈得跳起來。',
  home: '用保鮮膜把一個碗口緊緊包起來，上面撒幾粒米，再用湯匙敲一敲旁邊的鍋子，或對著碗大聲說「啊——」，看看米粒會不會跳。',
  setup(ctx) {
    const svg = ctx.svg;
    ctx.room({ tableY: 440 });
    const CX = 400, CY = 250, RX = 210, RY = 55;
    const drum = S('g', {}, svg);
    S('ellipse', { cx: CX, cy: 412, rx: RX, ry: RY, fill: '#b5303b' }, drum);
    S('rect', { x: CX - RX, y: CY, width: RX * 2, height: 162, fill: '#e63946' }, drum);
    let lace = `M${CX - RX + 10} ${CY + 20}`;
    for (let i = 0; i <= 12; i++) lace += ` L${CX - RX + 10 + i * 32.5} ${i % 2 ? CY + 140 : CY + 20}`;
    S('path', { d: lace, fill: 'none', stroke: '#fff', 'stroke-width': 4, opacity: .85 }, drum);
    S('rect', { x: CX - RX, y: CY + 4, width: RX * 2, height: 14, fill: '#ffd166' }, drum);
    S('rect', { x: CX - RX, y: CY + 144, width: RX * 2, height: 14, fill: '#ffd166' }, drum);
    const skin = S('ellipse', { cx: CX, cy: CY, rx: RX, ry: RY, fill: '#fff4dc', stroke: '#c98a4b', 'stroke-width': 6 }, drum);
    const rice = [];
    for (let i = 0; i < 25; i++) {
      const a = rand(0, Math.PI * 2), r = Math.sqrt(Math.random()) * .82;
      const g = S('g', {}, drum);
      S('ellipse', { rx: 6, ry: 3, fill: '#fffdf5', stroke: '#cfc3a6', 'stroke-width': 1.5 }, g);
      const bx = CX + Math.cos(a) * RX * r, by = CY + Math.sin(a) * RY * r, rot = rand(0, 180);
      setPos(g, bx, by, 1, rot);
      rice.push({ g, bx, by, rot });
    }
    // 鼓棒
    const PVX = 680, PVY = 120, REST = 25;
    const stick = S('g', {}, svg);
    S('line', { x1: 0, y1: 0, x2: -200, y2: 90, stroke: '#a0785a', 'stroke-width': 12, 'stroke-linecap': 'round' }, stick);
    S('circle', { cx: -200, cy: 90, r: 17, fill: '#ffd166', stroke: '#c9a227', 'stroke-width': 3 }, stick);
    E('✊', 0, 0, 52, stick);
    setPos(stick, PVX, PVY, 1, REST);
    const rings = S('g', { style: { pointerEvents: 'none' } }, svg);
    const shake = async () => {
      for (let i = 0; i < 2; i++) {
        const c = S('ellipse', { cx: CX, cy: CY + 80, rx: RX + 10, ry: 120, fill: 'none', stroke: '#ffb703', 'stroke-width': 5 }, rings);
        tween(700, t => { c.setAttribute('rx', RX + 10 + t * 150); c.setAttribute('ry', 120 + t * 90); c.setAttribute('opacity', 1 - t); }, Ease.out).then(() => c.remove());
        await wait(150);
      }
    };
    const jumps = () => {
      const hs = rice.map(() => [rand(25, 70), rand(2, 3.2), rand(-7, 7), rand(-200, 200)]);
      return tween(900, (t, p) => {
        const dec = 1 - p, wob = Math.sin(p * 50) * dec;
        skin.setAttribute('ry', RY + wob * 7); skin.setAttribute('cy', CY + wob * 3);
        rice.forEach((r, i) => {
          const [h, k, jx, spin] = hs[i];
          setPos(r.g, r.bx + jx * p, r.by + wob * 3 - h * Math.abs(Math.sin(p * Math.PI * k)) * dec, 1, r.rot + spin * p);
        });
      }, Ease.linear).then(() => {
        skin.setAttribute('ry', RY); skin.setAttribute('cy', CY);
        rice.forEach(r => { const nx = r.g._x; if (((nx - CX) / RX) ** 2 + ((r.by - CY) / RY) ** 2 < .75) r.bx = nx; r.rot = r.g._r; setPos(r.g, r.bx, r.by, 1, r.rot); });
      });
    };
    const retry = {
      keep: true,
      onRetry() { ctx.step('再試一次！要怎麼做，才能讓鼓面振動，米粒跳起來呢？', touchBtn, hitBtn, blowBtn); },
    };
    const hit = async () => {
      ctx.lock(true);
      for (let i = 0; i < 3; i++) {
        await tween(130, t => setPos(stick, PVX, PVY, 1, REST * (1 - t)), Ease.in);
        Sfx.drum(); shake();
        tween(220, t => setPos(stick, PVX, PVY, 1, REST * t), Ease.out);
        await jumps();
      }
      Art.sparkle(svg, CX, CY - 40);
      ctx.success('咚咚咚！鼓面一振動，米粒就跳起舞來了！');
    };
    const touch = async () => {
      ctx.lock(true);
      const hand = E('✋', CX, 40, 70, svg);
      await tween(600, t => hand.setAttribute('y', lerp(40, CY - 30, t)), Ease.inOut);
      Sfx.tone(180, .12, 'sine', .05);
      await tween(500, t => hand.setAttribute('x', CX + Math.sin(t * Math.PI * 2) * 30));
      await wait(400);
      await tween(500, t => hand.setAttribute('y', lerp(CY - 30, 40, t)), Ease.inOut);
      hand.remove();
      ctx.fail('米粒沒有跳起來。', '輕輕摸鼓面，鼓面沒有振動起來。', retry);
    };
    const blow = async () => {
      ctx.lock(true);
      const face = E('😗', 90, CY - 60, 70, svg);
      Sfx.noise(1, .07, 700);
      for (let i = 0; i < 5; i++) {
        const w = E('💨', 150, CY - 60 + rand(-15, 15), 36, svg);
        tween(900, t => { w.setAttribute('x', 150 + t * 300); w.setAttribute('opacity', 1 - t); }, Ease.out).then(() => w.remove());
        await wait(150);
      }
      rice.slice(0, 3).forEach(r => { const x0 = r.bx; r.bx += 3; tween(400, t => setPos(r.g, x0 + t * 3, r.by, 1, r.rot)); });
      await wait(800);
      face.remove();
      ctx.fail('米粒沒有跳起來。', '吹的氣太輕了，鼓面沒有振動起來。', retry);
    };
    ctx.tap(stick, hit);
    const touchBtn = ctx.action('✋ 輕輕摸鼓面', touch, 'btn-blue');
    const hitBtn = ctx.action('🥁 用鼓棒敲', hit, 'btn-blue');
    const blowBtn = ctx.action('🌬️ 對鼓吹氣', blow, 'btn-blue');
    ctx.step('鼓面上放了好多米粒。選一個方法，讓米粒跳起舞來！', touchBtn, hitBtn, blowBtn);
  },
});
