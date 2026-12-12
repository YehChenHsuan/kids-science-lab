/* 喵博士科學實驗室 — 遊戲流程：畫面、實驗卡片、提問與講解、星星、圖鑑、設定 */
'use strict';

const App = {
  screen: 'title',
  cat: 'all',
  current: null,     // 目前的實驗定義
  ctx: null,         // 目前的實驗工具箱
  run: null,         // 這一次實驗的紀錄
};

const CAT = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));
const EXP_LIST = () => EXPERIMENTS;

/* ================= 畫面切換 ================= */
function show(id, push = true) {
  $$('.screen').forEach(s => s.classList.toggle('active', s.id === 'screen-' + id));
  App.screen = id;
  if (push) { try { history.pushState({ s: id }, ''); } catch (e) { } }
}
window.addEventListener('popstate', () => {
  if (!$('#modal').hidden) { closeModal(); return; }
  if (App.screen === 'lab') { leaveLab(); }
  else if (App.screen === 'map' || App.screen === 'book') { Voice.stop(); show('title', false); }
});
document.addEventListener('pointerdown', () => Sfx.unlock(), { capture: true });
Voice.onSpeaking(on => { const c = $('#guide-cat'); if (c) c.classList.toggle('talking', on); });

/* ================= 自然博物館大廳 =================
   實驗室是「自然博物館」首頁的第三個展館：
   - 被首頁用內嵌畫面打開時，載入完成要通知首頁收起讀取畫面，按「回博物館」請首頁切回大廳。
   - 直接打開實驗室網址時，同一個網站上的博物館首頁在 ../3d-museum-games/。 */
const Museum = {
  embedded: (() => { try { return window.parent !== window && window.parent.location.origin === location.origin; } catch (e) { return false; } })(),
  get onSite() { return /\.github\.io$/.test(location.hostname); },
  tell(type) { try { window.parent.postMessage({ type }, location.origin); } catch (e) { } },
  back() {
    Sfx.click(); Voice.stop();
    if (this.embedded) this.tell('museum:hub');
    else location.href = '../3d-museum-games/';
  },
  init() {
    const b = $('#btn-museum');
    if (!b || !(this.embedded || this.onSite)) return;
    b.hidden = false;
    b.addEventListener('click', () => this.back());
    if (this.embedded) document.body.classList.add('in-museum');
  },
};
// 離開頁面時把還在唸的語音停掉（有些瀏覽器換頁後還會繼續唸）
window.addEventListener('pagehide', () => { try { speechSynthesis.cancel(); } catch (e) { } });

/* ================= 標題 ================= */
function initTitle() {
  $('#title-mascot').innerHTML = Art.mascot();
  $('#guide-cat').innerHTML = Art.mascot();
  $('#btn-start').addEventListener('click', () => {
    Sfx.unlock(); Sfx.pop();
    openMap();
    if (!Store.data.welcomed) {
      Store.data.welcomed = true; Store.save();
      Voice.speak('歡迎來到喵博士科學實驗室！我是喵博士。這裡有二十六個好玩的實驗，選一個你喜歡的，我們一起來當小小科學家吧！');
    } else {
      Voice.speak('今天想做哪一個實驗呢？');
    }
  });
  $('#btn-settings-title').addEventListener('click', openSettings);
  $('#btn-book-title').addEventListener('click', openBook);
  $('#btn-parents').addEventListener('click', openParents);
  // 安裝成 App
  let deferred = null;
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault(); deferred = e;
    if (!Store.data.installDismissed && !Museum.embedded) $('#install-tip').hidden = false;
  });
  $('#btn-install').addEventListener('click', async () => {
    $('#install-tip').hidden = true;
    if (deferred) { deferred.prompt(); deferred = null; }
  });
  $('#btn-install-close').addEventListener('click', () => { $('#install-tip').hidden = true; Store.data.installDismissed = true; Store.save(); });
}

/* ================= 實驗地圖 ================= */
function openMap() { Voice.stop(); renderMap(); show('map'); }
function renderMap() {
  const tabs = $('#cat-tabs'); tabs.innerHTML = '';
  const all = [{ id: 'all', name: '全部', icon: '🧪', color: '#5b8def' }, ...CATEGORIES];
  all.forEach(c => {
    const list = c.id === 'all' ? EXP_LIST() : EXP_LIST().filter(e => e.cat === c.id);
    const done = list.filter(e => Store.starsOf(e.id) > 0).length;
    const b = H('button', { class: 'cat-tab' + (App.cat === c.id ? ' active' : ''), style: { '--c': c.color } }, tabs);
    b.innerHTML = `<span>${c.icon}</span><span>${c.name}</span><span class="cnt">${done}/${list.length}</span>`;
    b.addEventListener('click', () => { Sfx.click(); App.cat = c.id; renderMap(); });
  });
  const grid = $('#exp-grid'); grid.innerHTML = '';
  EXP_LIST().forEach((e, i) => {
    if (App.cat !== 'all' && e.cat !== App.cat) return;
    const st = Store.starsOf(e.id);
    const card = H('button', { class: 'exp-card' + (st ? ' done' : ''), style: { '--c': CAT[e.cat].color, animationDelay: (Math.min(i, 20) * 25) + 'ms' }, 'aria-label': e.title }, grid);
    card.innerHTML = `<span class="no">${i + 1}</span><span class="ico">${e.icon}</span><span class="name">${e.title}</span>
      <span class="stars">${[1, 2, 3].map(n => `<span class="${n <= st ? '' : 'off'}">⭐</span>`).join('')}</span>`;
    card.addEventListener('click', () => { Sfx.pop(); openLab(e); });
  });
  const total = EXP_LIST().length * 3, got = Store.totalStars();
  $('#map-stars').textContent = `⭐ ${got}`;
  $('#map-progress-bar').style.width = (got / total * 100) + '%';
  $('#map-progress-text').textContent = `已完成 ${Store.doneCount()} / ${EXP_LIST().length} 個實驗`;
}
$('#btn-map-home').addEventListener('click', () => { Sfx.click(); Voice.stop(); show('title'); });
$('#btn-settings').addEventListener('click', openSettings);
$('#btn-book').addEventListener('click', openBook);

/* ================= 實驗室 ================= */
const stage = $('#stage');
const controls = $('#controls');

function makeCtx(exp) {
  const ctx = {
    exp, svgEl: stage, svg: null, busy: false, targets: [], stepText: '', ended: false,
    W: 800, H: 500,
    layer(parent) { return S('g', {}, parent || ctx.svg); },
    room(o) { return Art.room(ctx.svg, o); },
    say(t) { return Voice.speak(t); },
    sfx: Sfx,
    step(text, ...targets) {
      ctx.stepText = text; ctx.targets = targets.flat().filter(Boolean);
      const gt = $('#guide-text'); gt.textContent = text;
      const b = $('#guide-bubble'); b.classList.remove('flash'); void b.offsetWidth; b.classList.add('flash');
      if (Store.settings.autoRead) Voice.speak(text);
    },
    pointAt(targets) {
      (targets || ctx.targets).forEach(t => {
        const cls = t instanceof SVGElement ? 'pulse' : 'ctrl-pulse';
        t.classList.remove(cls); void t.getBoundingClientRect(); t.classList.add(cls);
        setTimeout(() => t.classList.remove(cls), 3000);
      });
    },
    toast(text, ms = 1800) {
      const el = $('#toast'); el.textContent = text; el.hidden = false;
      el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
      clearTimeout(ctx._tt); ctx._tt = setTimeout(() => { el.hidden = true; }, ms);
    },
    group(label) {
      const g = H('div', { class: 'ctrl-group' }, controls);
      if (label) H('div', { class: 'ctrl-label', text: label }, g);
      return g;
    },
    // 選擇按鈕：items = [{id, label, e}]
    choices(label, items, onPick, o = {}) {
      const g = ctx.group(label);
      const row = H('div', { class: 'choice-row' }, g);
      let cur = o.selected ?? null;
      const btns = {};
      items.forEach(it => {
        const b = H('button', { class: 'choice' + (cur === it.id ? ' sel' : ''), 'aria-pressed': cur === it.id ? 'true' : 'false' }, row);
        b.innerHTML = `<span class="e">${it.e || ''}</span><span>${it.label}</span>`;
        if (o.wide) b.style.flexBasis = 'calc(50% - 8px)';
        b.addEventListener('click', () => {
          if (ctx.busy) return;
          Sfx.click();
          if (!o.multi) { cur = it.id; Object.entries(btns).forEach(([k, el]) => { el.classList.toggle('sel', k === String(it.id)); el.setAttribute('aria-pressed', k === String(it.id)); }); }
          onPick && onPick(it.id, it);
        });
        btns[it.id] = b;
      });
      return {
        el: g, btns,
        get value() { return cur; },
        set(id) { cur = id; Object.entries(btns).forEach(([k, el]) => el.classList.toggle('sel', k === String(id))); },
        mark(id, good) { const b = btns[id]; if (b) { b.classList.remove('tried-good', 'tried-bad'); b.classList.add(good ? 'tried-good' : 'tried-bad'); } },
        disable(id, on = true) { if (btns[id]) btns[id].disabled = on; },
      };
    },
    action(label, fn, cls = 'btn-green') {
      const b = H('button', { class: `btn ${cls} action-btn`, html: label }, controls);
      b.addEventListener('click', async () => {
        if (ctx.busy) return;
        Sfx.click();
        await fn();
      });
      return b;
    },
    button(label, fn, cls = 'btn-blue') { return ctx.action(label, fn, cls); },
    slider(label, o, onInput) {
      const g = ctx.group(label);
      const w = H('div', { class: 'slider-wrap' }, g);
      const inp = H('input', { type: 'range', class: 'kid-range', min: o.min, max: o.max, step: o.step || 1, value: o.value, 'aria-label': label }, w);
      const ends = H('div', { class: 'slider-ends' }, w);
      H('span', { text: o.left || '' }, ends); H('span', { text: o.right || '' }, ends);
      let lastTick = null;
      inp.addEventListener('input', () => {
        if (ctx.busy) { inp.value = inp._v; return; }
        inp._v = inp.value;
        const v = +inp.value;
        const tick = Math.round(v);
        if (tick !== lastTick) { lastTick = tick; Sfx.tone(400 + v * 10, 0.04, 'triangle', 0.06); }
        onInput && onInput(v);
      });
      inp._v = inp.value;
      return inp;
    },
    meter(label, emoji = '⚡') {
      const g = ctx.group(label);
      const m = H('div', { class: 'meter' }, g);
      H('span', { text: emoji }, m);
      const tr = H('div', { class: 'meter-track' }, m);
      const f = H('div', { class: 'meter-fill' }, tr);
      return { el: g, set(v) { f.style.width = (clamp(v, 0, 1) * 100) + '%'; } };
    },
    info(html) { return H('div', { class: 'ctrl-label', html }, controls); },
    lock(on) {
      ctx.busy = on;
      controls.style.pointerEvents = on ? 'none' : '';
      controls.style.opacity = on ? '.6' : '';
    },
    drag(el, o = {}) { return draggable(stage, el, Object.assign({ enabled: () => !ctx.busy }, o)); },
    tap(el, fn) { tappable(el, e => { if (!ctx.busy) fn(e); }); },
    success(text) { if (ctx.ended) return; ctx.ended = true; onSuccess(text); },
    fail(text, why, o = {}) { App.run.fails++; onFail(text, why, o); },
    reset() { startExperiment(exp, true); },
  };
  return ctx;
}

function clearStage() {
  ANIM_EPOCH++;
  stage.innerHTML = '';
  controls.innerHTML = '';
  controls.style.pointerEvents = ''; controls.style.opacity = '';
  $('#toast').hidden = true;
}

function openLab(exp) {
  Voice.stop();
  App.current = exp;
  App.run = { fails: 0, quizOk: false, started: Date.now() };
  clearStage();
  $('#lab-title').textContent = `${exp.icon} ${exp.title}`;
  $('#guide-text').textContent = exp.goal;
  show('lab');
  // 先畫好場景當背景（不能操作），再蓋上開場卡片
  startExperiment(exp, false, true);
  introCard(exp);
}

function startExperiment(exp, isRetry, preview = false) {
  clearStage();
  closeCard();
  const ctx = makeCtx(exp);
  App.ctx = ctx;
  ctx.svg = S('g', { class: 'scene' }, stage);
  try { exp.setup(ctx); } catch (err) { console.error(err); ctx.step('這個實驗出了點小問題，請按右上角的 🔄 再試一次。'); }
  { const sc = ctx.svg; setTimeout(() => { if (sc.isConnected) Art.depth(sc); }, 60); }
  if (preview) { ctx.lock(true); Voice.stop(); }
  if (isRetry) Sfx.pop();
}

function leaveLab() {
  Voice.stop(); clearStage(); closeCard();
  App.current = null; App.ctx = null;
  renderMap(); show('map', false);
}
$('#btn-lab-back').addEventListener('click', () => { Sfx.click(); try { history.back(); } catch (e) { leaveLab(); } setTimeout(() => { if (App.screen === 'lab') leaveLab(); }, 120); });
$('#btn-lab-reset').addEventListener('click', () => {
  if (!App.current) return;
  Sfx.click();
  if (App.ctx && App.ctx.ended) return;
  App.run.fails = App.run.fails; startExperiment(App.current, true);
});
$('#btn-lab-voice').addEventListener('click', () => {
  Sfx.click();
  const c = $('#card');
  if (!$('#overlay').hidden && App.cardReplay) App.cardReplay();
  else if (!$('#overlay').hidden && c.dataset.say) Voice.speak(c.dataset.say);
  else if (App.ctx) Voice.speak(App.ctx.stepText || App.current.goal);
});
$('#btn-hint').addEventListener('click', () => {
  if (!App.ctx) return;
  Sfx.star();
  const t = '提示：' + App.current.hint;
  $('#guide-text').textContent = t;
  const b = $('#guide-bubble'); b.classList.remove('flash'); void b.offsetWidth; b.classList.add('flash');
  Voice.speak(t);
  App.ctx.pointAt();
});

/* ================= 卡片 ================= */
function card(html, o = {}) {
  const ov = $('#overlay'), c = $('#card');
  c.className = 'card ' + (o.cls || '');
  c.innerHTML = html;
  c.dataset.say = o.say || '';
  App.cardReplay = null;
  c.scrollTop = 0;
  ov.hidden = false;
  if (o.say) Voice.speak(o.say);
  return c;
}
function closeCard() { $('#overlay').hidden = true; $('#card').innerHTML = ''; }
function cardBtn(c, sel, fn) { const b = c.querySelector(sel); if (b) b.addEventListener('click', () => { Sfx.click(); fn(); }); }

function introCard(exp) {
  const cat = CAT[exp.cat];
  const say = `今天的實驗是：${exp.title}。${exp.goal}`;
  const c = card(`
    <span class="tag" style="--c:${cat.color}">${cat.icon} ${cat.name}</span>
    <div class="big-emoji">${exp.icon}</div>
    <h2>${exp.title}</h2>
    <p class="goal">🎯 ${exp.goal}</p>
    ${exp.safety ? `<p class="safety">⚠️ ${exp.safety}</p>` : ''}
    <div class="card-actions">
      <button class="btn btn-big btn-primary" data-a="go">開始實驗 ▶</button>
    </div>`, { say });
  cardBtn(c, '[data-a=go]', () => {
    closeCard();
    startExperiment(exp, false);
  });
}

function confetti() {
  const box = H('div', { class: 'confetti' }, $('#screen-lab'));
  const cols = ['#ffcf3f', '#ff6b8a', '#5b8def', '#3fbf7f', '#9b5de5', '#ff9f43'];
  for (let i = 0; i < 46; i++) {
    H('i', { style: { left: rand(0, 100) + '%', background: cols[i % cols.length], animationDelay: rand(0, .6) + 's', transform: `rotate(${rand(0, 180)}deg)` } }, box);
  }
  setTimeout(() => box.remove(), 2600);
}

function onFail(text, why, o) {
  const ctx = App.ctx;
  ctx.lock(true);
  Sfx.fail();
  const say = `哎呀，實驗失敗了！${text}${why ? '。' + why : ''}。沒關係，再試一次吧！`;
  setTimeout(() => {
    const c = card(`
      <div class="big-emoji">😮</div>
      <h2>哎呀！實驗失敗了</h2>
      <p>${text}</p>
      ${why ? `<p class="why">🤔 ${why}</p>` : ''}
      <p style="font-size:1rem;color:#6a6f8e">失敗也沒關係！科學家都是一次又一次試出來的。</p>
      <div class="card-actions">
        <button class="btn btn-primary" data-a="retry">🔄 再試一次</button>
        <button class="btn" data-a="hint">💡 看提示</button>
      </div>`, { cls: 'fail', say });
    const retry = (thenHint) => {
      closeCard();
      if (o.keep) { ctx.lock(false); o.onRetry && o.onRetry(); }
      else startExperiment(App.current, true);
      if (thenHint) setTimeout(() => $('#btn-hint').click(), 250);
      else if (o.keep) Voice.speak(App.ctx.stepText);
    };
    cardBtn(c, '[data-a=retry]', () => retry(false));
    cardBtn(c, '[data-a=hint]', () => retry(true));
  }, o.delay ?? 500);
}

function onSuccess(text) {
  const ctx = App.ctx, exp = App.current;
  ctx.lock(true);
  Sfx.success(); confetti();
  setTimeout(() => {
    const say = `太棒了，實驗成功！${text}。喵博士想問你一個問題喔！`;
    const c = card(`
      <div class="big-emoji">🎉</div>
      <h2>實驗成功！</h2>
      <p>${text}</p>
      <p style="color:#6a6f8e">喵博士想問你一個問題…</p>
      <div class="card-actions"><button class="btn btn-big btn-primary" data-a="quiz">回答問題 ❓</button></div>`, { cls: 'success', say });
    cardBtn(c, '[data-a=quiz]', () => quizCard(exp));
  }, 900);
}

function quizCard(exp) {
  const q = exp.quiz;
  // 打亂選項順序
  const opts = q.options.map((o, i) => Object.assign({ i }, o));
  for (let i = opts.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [opts[i], opts[j]] = [opts[j], opts[i]]; }
  const letters = ['A', 'B', 'C', 'D'];
  const canTalk = Voice.supported && Store.settings.voice;
  const optSay = (o, k) => `${letters[k]}，${o.t}`;
  const c = card(`
    <div class="big-emoji">🤔</div>
    <p class="quiz-q">${q.q}</p>
    ${canTalk ? '<button class="btn quiz-listen" data-a="listen">🔊 再聽一次題目</button>' : ''}
    <div class="quiz-opts">${opts.map((o, k) => `
      <div class="quiz-row">
        <button class="quiz-opt" data-k="${k}"><span class="abc">${letters[k]}</span><span class="e">${o.e || ''}</span><span>${o.t}</span></button>
      </div>`).join('')}
    </div>
    <p style="font-size:.95rem;color:#6a6f8e;margin-top:10px">點一個答案，會先唸給你聽，再按 ✔ 決定！</p>`);
  c.dataset.say = `${q.q}。` + opts.map((o, k) => optSay(o, k) + '。').join('') + '你覺得是哪一個呢？';
  let answered = false, readTok = 0, confirmBox = null;
  const rows = $$('.quiz-row', c);
  const clearReading = () => rows.forEach(r => r.classList.remove('reading'));
  // 依序唸題目和每個選項，唸到哪個選項就把它亮起來
  const readAll = async () => {
    const my = ++readTok; clearReading();
    await Voice.speak(q.q);
    for (let k = 0; k < opts.length; k++) {
      if (my !== readTok || answered || confirmBox) return;
      rows[k].classList.add('reading');
      await Voice.speak(optSay(opts[k], k));
      rows[k].classList.remove('reading');
    }
    if (my === readTok && !answered && !confirmBox) Voice.speak('你覺得是哪一個呢？點一下答案聽聽看！');
  };
  App.cardReplay = () => { if (confirmBox) Voice.speak(confirmBox.dataset.say); else readAll(); };
  if (canTalk) readAll();
  cardBtn(c, '[data-a=listen]', () => { if (!answered) readAll(); });

  const closeConfirm = () => { if (confirmBox) { confirmBox.remove(); confirmBox = null; } clearReading(); };
  const commit = k => {
    if (answered) return; answered = true;
    closeConfirm(); Voice.stop();
    const o = opts[k];
    App.run.quizOk = !!o.ok;
    $$('.quiz-opt', c).forEach(x => {
      const ox = opts[+x.dataset.k];
      if (ox.ok) x.classList.add('right'); else if (+x.dataset.k === k) x.classList.add('wrong'); else x.classList.add('dim');
    });
    if (o.ok) Sfx.correct(); else Sfx.wrong();
    setTimeout(() => explainCard(exp, o), 1100);
  };
  // 第一次點選項：先唸出這個選項，再跳出 ✔ / ✘ 讓小朋友確定
  const ask = k => {
    if (answered) return;
    readTok++; closeConfirm();
    const o = opts[k];
    rows[k].classList.add('reading');
    const say = `${optSay(o, k)}。你要選這個嗎？`;
    confirmBox = H('div', { class: 'quiz-confirm', role: 'dialog', 'aria-label': '確定要選這個答案嗎？' }, $('#overlay'));
    confirmBox.dataset.say = say;
    confirmBox.innerHTML = `
      <div class="qc-panel">
        <div class="qc-opt"><span class="abc">${letters[k]}</span><span class="e">${o.e || ''}</span><span>${o.t}</span></div>
        <button class="qc-listen" aria-label="再聽一次">🔊</button>
        <p class="qc-ask">要選這個嗎？</p>
        <div class="qc-btns">
          <button class="qc-no" aria-label="不要，再想想">✘</button>
          <button class="qc-yes" aria-label="就選這個">✔</button>
        </div>
      </div>`;
    confirmBox.querySelector('.qc-yes').addEventListener('click', () => commit(k));
    confirmBox.querySelector('.qc-no').addEventListener('click', () => { Sfx.click(); Voice.stop(); closeConfirm(); });
    confirmBox.querySelector('.qc-listen').addEventListener('click', () => { Sfx.click(); Voice.speak(say); });
    Sfx.click();
    Voice.speak(say);
  };
  $$('.quiz-opt', c).forEach(b => b.addEventListener('click', () => ask(+b.dataset.k)));
}

function explainCard(exp, chosen) {
  const right = exp.quiz.options.find(o => o.ok);
  const head = chosen.ok ? '答對了！你好厲害！' : '差一點點！沒關係，我們一起來看看。';
  const ans = chosen.ok ? '' : `正確答案是：「${right.t}」。`;
  const say = `${head}${ans}${exp.explain}${exp.fact ? '。' + exp.fact : ''}`;
  const def = (typeof EXPLAIN_ANIM !== 'undefined' && EXPLAIN_ANIM[exp.id]) || { keys: [] };
  const keys = def.keys.map(k => Array.isArray(k) ? { t: k[0], m: k[1] } : { t: k, m: k });
  const c = card(`
    <div class="ex-head"><span class="ex-emo">${chosen.ok ? '🥳' : '💡'}</span><h2>${chosen.ok ? '答對了！' : '差一點點！'}</h2></div>
    ${ans ? `<div class="ex-ans"><b>✔</b><span class="e">${right.e || ''}</span><span>${right.t}</span></div>` : ''}
    <div class="ex-stage-wrap"><svg class="ex-stage" viewBox="0 0 400 240" role="img" aria-label="${exp.title}的原理動畫"><rect width="400" height="240" rx="18" fill="#f4f9ff"/></svg></div>
    <div class="ex-keys">${keys.map((k, i) => `<span class="ex-key" data-i="${i}">${k.t}</span>`).join('')}${exp.fact && def.life ? `<span class="ex-key ex-life" data-life="1">🌏 ${def.life}</span>` : ''}</div>
    <div class="card-actions">
      <button class="btn" data-a="again">🔊 再聽一次</button>
      <button class="btn btn-big btn-green" data-a="ok">我聽懂了 👍</button>
    </div>
    <button class="ex-text-toggle" data-a="text">📄 文字說明（給大人）</button>
    <div class="ex-text" hidden><p>🔬 ${exp.explain}</p>${exp.fact ? `<p>🌏 ${exp.fact}</p>` : ''}</div>`);
  c.dataset.say = say;
  const stage = c.querySelector('.ex-stage');
  playExplainAnim(exp.id, stage);
  const chips = $$('.ex-key', c);
  const split = s => (String(s).match(/[^。！？!?]+[。！？!?]*/g) || []).map(x => x.trim()).filter(Boolean);
  const lines = [...split(head + ans).map(t => ({ t })), ...split(exp.explain).map(t => ({ t })), ...split(exp.fact || '').map(t => ({ t, life: true }))];
  let tok = 0;
  const light = line => chips.forEach(ch => {
    const hit = ch.dataset.life ? !!line.life : line.t.includes(keys[+ch.dataset.i].m);
    ch.classList.toggle('now', hit);
    if (hit) ch.classList.add('seen');
  });
  const narrate = async () => {
    const my = ++tok;
    chips.forEach(ch => ch.classList.remove('now', 'seen'));
    if (!Voice.supported || !Store.settings.voice) { chips.forEach(ch => ch.classList.add('seen')); return; }
    for (const line of lines) {
      if (my !== tok || !stage.isConnected) return;
      light(line);
      await Voice.speak(line.t);
    }
    if (my === tok) chips.forEach(ch => { ch.classList.remove('now'); ch.classList.add('seen'); });
  };
  App.cardReplay = narrate;
  narrate();
  cardBtn(c, '[data-a=again]', narrate);
  cardBtn(c, '[data-a=text]', () => { const t = c.querySelector('.ex-text'); t.hidden = !t.hidden; });
  cardBtn(c, '[data-a=ok]', () => { tok++; Voice.stop(); finishCard(exp); });
}

function finishCard(exp) {
  const stars = 1 + (App.run.quizOk ? 1 : 0) + 1;
  const before = Store.starsOf(exp.id);
  Store.setStars(exp.id, stars);
  const list = EXP_LIST(), idx = list.indexOf(exp);
  const next = list.slice(idx + 1).find(e => !Store.starsOf(e.id)) || list.find(e => !Store.starsOf(e.id)) || list[(idx + 1) % list.length];
  const catDone = list.filter(e => e.cat === exp.cat).every(e => Store.starsOf(e.id) > 0);
  const newBadge = catDone && before === 0;
  const cat = CAT[exp.cat];
  let say = `你得到了 ${stars} 顆星星！這個發現已經收進你的科學圖鑑了。`;
  if (newBadge) say += `恭喜你，${cat.name}的實驗全部完成，你是${cat.badge}！`;
  const c = card(`
    <h2>實驗完成！</h2>
    <div class="stars-big">${[1, 2, 3].map((n, i) => `<span class="${n <= stars ? '' : 'off'}" style="animation-delay:${i * 0.25}s">⭐</span>`).join('')}</div>
    <p style="font-size:1rem">⭐ 完成實驗　${App.run.quizOk ? '⭐' : '☆'} 答對問題　⭐ 聽懂原理</p>
    ${newBadge ? `<p class="goal">🏅 新徽章：<b>${cat.badge}</b>！</p>` : '<p>📖 新的發現卡已收進「我的發現」！</p>'}
    ${exp.home ? `<p class="fact">🏠 <b>在家試試看：</b>${exp.home}</p>` : ''}
    <div class="card-actions">
      <button class="btn" data-a="map">🗺️ 實驗列表</button>
      <button class="btn" data-a="again">🔄 再玩一次</button>
      <button class="btn btn-primary" data-a="next">下一個：${next.icon} ${next.title} ▶</button>
    </div>`, { say, cls: 'success' });
  [0, 1, 2].forEach(i => { if (i < stars) setTimeout(() => Sfx.star(), 250 * i + 100); });
  if (newBadge) setTimeout(() => { Sfx.fanfare(); confetti(); }, 900);
  cardBtn(c, '[data-a=map]', () => { history.back(); setTimeout(() => { if (App.screen === 'lab') leaveLab(); }, 120); });
  cardBtn(c, '[data-a=again]', () => openLab(exp));
  cardBtn(c, '[data-a=next]', () => openLab(next));
}

/* ================= 圖鑑 ================= */
function openBook() {
  Sfx.click(); Voice.stop();
  const br = $('#badge-row'); br.innerHTML = '';
  CATEGORIES.forEach(c => {
    const list = EXP_LIST().filter(e => e.cat === c.id);
    const done = list.filter(e => Store.starsOf(e.id) > 0).length;
    const ok = done === list.length;
    H('div', { class: 'badge' + (ok ? '' : ' locked'), html: `<span class="e">${ok ? '🏅' : c.icon}</span>${c.badge}<br><small>${done}/${list.length}</small>` }, br);
  });
  const g = $('#book-grid'); g.innerHTML = '';
  EXP_LIST().forEach((e, i) => {
    const done = Store.starsOf(e.id) > 0;
    const d = H('div', { class: 'book-card' + (done ? '' : ' locked'), style: { '--c': CAT[e.cat].color } }, g);
    if (done) {
      d.innerHTML = `<h3>${e.icon} ${i + 1}. ${e.title} ${'⭐'.repeat(Store.starsOf(e.id))}</h3><p>${e.summary}</p>
        <button class="btn btn-small listen">🔊 聽聽看</button>`;
      d.querySelector('.listen').addEventListener('click', () => Voice.speak(`${e.title}。${e.summary}`));
    } else {
      d.innerHTML = `<h3>❔ ${i + 1}. ${e.title}</h3><p>完成這個實驗，就能解開這張發現卡！</p>`;
    }
  });
  $('#book-count').textContent = `${Store.doneCount()} / ${EXP_LIST().length}`;
  show('book');
}
$('#btn-book-back').addEventListener('click', () => { Sfx.click(); history.back(); setTimeout(() => { if (App.screen === 'book') show('title', false); }, 120); });

/* ================= 設定 / 給大人 ================= */
function openModal(html) { $('#modal-card').innerHTML = html; $('#modal').hidden = false; try { history.pushState({ m: 1 }, ''); } catch (e) { } }
function closeModal() { $('#modal').hidden = true; }
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') history.back(); });

function openSettings() {
  Sfx.click();
  const s = Store.settings;
  const seg = (key, opts) => `<div class="seg" data-k="${key}">${opts.map(([v, l]) => `<button data-v="${v}" class="${String(s[key]) === String(v) ? 'on' : ''}">${l}</button>`).join('')}</div>`;
  const noVoice = !Voice.supported ? '這個瀏覽器不支援語音朗讀，請改用 Chrome、Safari 或 Edge。'
    : (!Voice.voice ? '找不到中文語音。可以到裝置的「設定 → 語言／文字轉語音」加入「中文（台灣）」語音。' : '');
  openModal(`
    <h2>⚙️ 設定</h2>
    <div class="set-row">🔊 語音講解 ${seg('voice', [[true, '開'], [false, '關']])}</div>
    <div class="set-row">🐢 講話速度 ${seg('rate', [[0.8, '慢慢'], [1, '剛好'], [1.2, '快快']])}</div>
    <div class="set-row">📢 自動唸提示 ${seg('autoRead', [[true, '開'], [false, '關']])}</div>
    <div class="set-row">🎵 音效 ${seg('sfx', [[true, '開'], [false, '關']])}</div>
    <div class="set-row">🔠 大字體 ${seg('bigText', [[true, '開'], [false, '關']])}</div>
    ${noVoice ? `<div class="voice-warn">⚠️ ${noVoice}</div>` : `<div class="voice-warn" style="background:#e9f7ef">✅ 使用的語音：${Voice.voice.name}</div>`}
    <div class="modal-close-row">
      <button class="btn" id="btn-test-voice">🗣️ 試聽</button>
      <button class="btn btn-pink" id="btn-reset">🗑️ 清除進度</button>
      <button class="btn btn-primary" id="btn-close-modal">完成</button>
    </div>`);
  $$('#modal-card .seg').forEach(sg => sg.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const k = sg.dataset.k; let v = b.dataset.v;
    v = v === 'true' ? true : v === 'false' ? false : +v;
    s[k] = v; Store.save(); applySettings();
    $$('button', sg).forEach(x => x.classList.toggle('on', x === b));
    Sfx.unlock(); Sfx.click();
    if (k === 'voice' && v) Voice.speak('語音打開了！');
    if (k === 'rate') Voice.speak('這樣的速度可以嗎？');
  }));
  $('#btn-test-voice').addEventListener('click', () => { Sfx.unlock(); Voice.speak('你好，我是喵博士！我們一起做實驗吧！'); });
  let armed = false;
  $('#btn-reset').addEventListener('click', e => {
    if (!armed) { armed = true; e.target.textContent = '再按一次確定清除'; return; }
    Store.reset(); e.target.textContent = '已清除 ✓'; renderMap();
  });
  $('#btn-close-modal').addEventListener('click', () => history.back());
}

function openParents() {
  Sfx.click();
  const groups = CATEGORIES.map(c => `<li><b>${c.icon} ${c.name}</b>：${EXP_LIST().filter(e => e.cat === c.id).map(e => e.title).join('、')}</li>`).join('');
  openModal(`
    <h2>👨‍👩‍👧 給爸爸媽媽、老師</h2>
    <div class="info">
      <p>「喵博士科學實驗室」是給 <b>6 歲以上</b>小朋友的互動科學遊戲，共 <b>${EXP_LIST().length} 個實驗</b>。手機、平板、電腦都能玩，安裝到主畫面後也能離線使用。</p>
      <h3>怎麼玩</h3>
      <p>1. 喵博士會說出實驗目標，畫面右邊（直拿時在下方）的對話框會一步一步提示。<br>
      2. <b>照著提示做，一定會成功</b>；故意做不一樣的選擇，就會看到「失敗」的結果和原因，這也是學習的一部分。<br>
      3. 成功後，喵博士會先問一個問題讓孩子選，<b>不管選對選錯都會講解原理</b>，並用電腦語音唸出來。<br>
      4. 每個實驗最多 3 顆星，完成的實驗會收進「我的發現」圖鑑，完成一個主題可得到徽章。</p>
      <h3>實驗清單</h3>
      <ul>${groups}</ul>
      <h3>小提醒</h3>
      <p>• 語音使用裝置內建的「中文（台灣）」語音；沒有聲音時請確認裝置沒有靜音，或到「設定」按「試聽」。<br>
      • 遊戲裡的實驗是模擬的。標示「在家試試看」的實驗可以在大人陪伴下動手做；和火、熱水、電有關的實驗，請一定由大人操作，<b>絕對不要玩插座</b>。<br>
      • 遊戲不需要登入，也不會收集任何資料，進度只存在這台裝置上。</p>
    </div>
    <div class="modal-close-row"><button class="btn btn-primary" id="btn-close-modal">知道了</button></div>`);
  $('#btn-close-modal').addEventListener('click', () => history.back());
}

function applySettings() { document.body.classList.toggle('big-text', !!Store.settings.bigText); }

/* ================= 啟動 ================= */
function boot() {
  applySettings();
  initTitle();
  Museum.init();
  try { history.replaceState({ s: 'title' }, ''); } catch (e) { }
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').catch(() => { });
  }
  // 讓 iOS 的語音在第一次點擊後可用
  document.addEventListener('click', function once() {
    if (Voice.supported) { try { const u = new SpeechSynthesisUtterance(''); speechSynthesis.speak(u); } catch (e) { } }
    document.removeEventListener('click', once, true);
  }, true);
  window.__labReady = true;
  if (Museum.embedded) Museum.tell('museum:ready');
}
boot();
