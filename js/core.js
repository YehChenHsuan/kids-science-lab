/* 喵博士科學實驗室 — 共用工具：存檔、音效、語音、SVG、拖曳、動畫 */
'use strict';

window.EXPERIMENTS = [];
window.CATEGORIES = [
  { id: 'water', name: '水的祕密', icon: '💧', color: '#3d9bf0', badge: '小小水博士' },
  { id: 'light', name: '光與顏色', icon: '🌈', color: '#f2a40c', badge: '彩虹魔法師' },
  { id: 'elec', name: '電與磁', icon: '🧲', color: '#9b5de5', badge: '電力小隊長' },
  { id: 'force', name: '力與運動', icon: '🚀', color: '#f0563d', badge: '大力發明家' },
  { id: 'sound', name: '聲音', icon: '🎵', color: '#00b894', badge: '聲音偵探' },
  { id: 'life', name: '生命與變化', icon: '🌱', color: '#5aa83c', badge: '自然觀察家' },
];
function defineExperiment(def) { window.EXPERIMENTS.push(def); }

/* ---------------- 存檔 ---------------- */
const Store = {
  key: 'meow-science-lab-v1',
  data: null,
  load() {
    try { this.data = JSON.parse(localStorage.getItem(this.key)) || {}; } catch (e) { this.data = {}; }
    this.data.stars = this.data.stars || {};
    this.data.settings = Object.assign({ voice: true, sfx: true, rate: 1, bigText: false, autoRead: true }, this.data.settings || {});
    return this.data;
  },
  save() { try { localStorage.setItem(this.key, JSON.stringify(this.data)); } catch (e) { /* 私密模式 */ } },
  get settings() { return this.data.settings; },
  starsOf(id) { return this.data.stars[id] || 0; },
  setStars(id, n) { if (n > this.starsOf(id)) { this.data.stars[id] = n; this.save(); } },
  totalStars() { return Object.values(this.data.stars).reduce((a, b) => a + b, 0); },
  doneCount() { return Object.keys(this.data.stars).length; },
  reset() { this.data.stars = {}; this.save(); },
};
Store.load();

/* ---------------- 音效（用 WebAudio 合成，不用下載檔案） ---------------- */
const Sfx = {
  ctx: null,
  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
  },
  get on() { return Store.settings.sfx && this.ctx; },
  tone(freq, dur = 0.15, type = 'sine', vol = 0.18, when = 0, slideTo = null) {
    if (!this.on) return;
    const c = this.ctx, t = c.currentTime + when;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.05);
  },
  noise(dur = 0.3, vol = 0.12, filterFreq = 1200, when = 0) {
    if (!this.on) return;
    const c = this.ctx, t = c.currentTime + when;
    const len = Math.floor(c.sampleRate * dur), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = buf; f.type = 'bandpass'; f.frequency.value = filterFreq; g.gain.value = vol;
    s.connect(f).connect(g).connect(c.destination); s.start(t);
  },
  click() { this.tone(660, 0.07, 'triangle', 0.12); },
  pop() { this.tone(420, 0.12, 'sine', 0.2, 0, 900); },
  pick() { this.tone(520, 0.08, 'triangle', 0.14); this.tone(780, 0.1, 'triangle', 0.12, 0.06); },
  drop() { this.tone(300, 0.18, 'sine', 0.2, 0, 140); },
  splash() { this.noise(0.45, 0.16, 900); this.tone(240, 0.25, 'sine', 0.1, 0, 120); },
  bubble() { this.tone(500 + Math.random() * 400, 0.09, 'sine', 0.1, 0, 1200); },
  whoosh() { this.noise(0.5, 0.12, 2200); },
  boing() { this.tone(180, 0.4, 'square', 0.08, 0, 90); this.tone(220, 0.35, 'sine', 0.12, 0.05, 110); },
  success() { [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.22, 'triangle', 0.16, i * 0.11)); },
  fanfare() { [523, 659, 784, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.25, 'square', 0.07, i * 0.12)); },
  fail() { [392, 330, 262].forEach((f, i) => this.tone(f, 0.28, 'sine', 0.16, i * 0.18)); },
  star() { this.tone(988, 0.15, 'triangle', 0.14); this.tone(1318, 0.25, 'triangle', 0.12, 0.08); },
  correct() { this.tone(784, 0.12, 'triangle', 0.15); this.tone(1046, 0.25, 'triangle', 0.15, 0.1); },
  wrong() { this.tone(330, 0.18, 'sine', 0.15); this.tone(294, 0.25, 'sine', 0.13, 0.14); },
  zap() { this.tone(1400, 0.2, 'sawtooth', 0.06, 0, 300); },
  note(freq, dur = 0.9, vol = 0.2) {
    // 玻璃杯的叮叮聲：基頻 + 泛音
    this.tone(freq, dur, 'sine', vol); this.tone(freq * 2.76, dur * 0.5, 'sine', vol * 0.25); this.tone(freq * 5.4, dur * 0.25, 'sine', vol * 0.08);
  },
  drum() { this.tone(140, 0.35, 'sine', 0.35, 0, 60); this.noise(0.15, 0.12, 300); },
};

/* ---------------- 語音（瀏覽器內建語音，台灣中文） ---------------- */
const Voice = {
  voice: null,
  supported: 'speechSynthesis' in window,
  token: 0,
  listeners: [],
  init() {
    if (!this.supported) return;
    const pick = () => {
      const vs = speechSynthesis.getVoices();
      if (!vs.length) return;
      const score = v => {
        const l = (v.lang || '').replace('_', '-').toLowerCase();
        let s = 0;
        if (l === 'zh-tw') s += 100; else if (l.startsWith('zh-hant')) s += 90; else if (l === 'zh-hk') s += 60; else if (l.startsWith('zh')) s += 40; else return -1;
        if (/google|natural|online|neural|premium|enhanced/i.test(v.name)) s += 10;
        if (/mei-?jia|hanhan|yating|zhiwei|hsiaochen|hsiaoyu/i.test(v.name)) s += 8;
        return s;
      };
      const best = vs.map(v => [score(v), v]).filter(a => a[0] >= 0).sort((a, b) => b[0] - a[0])[0];
      this.voice = best ? best[1] : null;
    };
    pick();
    speechSynthesis.addEventListener ? speechSynthesis.addEventListener('voiceschanged', pick) : (speechSynthesis.onvoiceschanged = pick);
  },
  clean(text) {
    return String(text)
      .replace(/<[^>]+>/g, '')
      .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu, '')
      .replace(/[「」『』]/g, '')
      .replace(/\s+/g, ' ').trim();
  },
  onSpeaking(fn) { this.listeners.push(fn); },
  emit(on) { this.listeners.forEach(f => f(on)); },
  stop() {
    this.token++;
    if (this.supported) speechSynthesis.cancel();
    this.emit(false);
  },
  // 依句子切段播放（避免某些瀏覽器長句會被截斷）
  speak(text) {
    const my = ++this.token;
    if (!this.supported || !Store.settings.voice) return Promise.resolve();
    speechSynthesis.cancel();
    const t = this.clean(text);
    if (!t) return Promise.resolve();
    const parts = t.match(/[^。！？!?；;\n]+[。！？!?；;]*/g) || [t];
    this.emit(true);
    return new Promise(resolve => {
      let i = 0;
      const next = () => {
        if (my !== this.token) return resolve();
        if (i >= parts.length) { this.emit(false); return resolve(); }
        const u = new SpeechSynthesisUtterance(parts[i++]);
        u.lang = this.voice ? this.voice.lang : 'zh-TW';
        if (this.voice) u.voice = this.voice;
        u.rate = Store.settings.rate; u.pitch = 1.08; u.volume = 1;
        let done = false;
        const fin = () => { if (done) return; done = true; clearTimeout(guard); next(); };
        u.onend = fin; u.onerror = fin;
        const guard = setTimeout(fin, 1500 + u.text.length * 380 / Store.settings.rate);
        speechSynthesis.speak(u);
        if (speechSynthesis.paused) speechSynthesis.resume();
      };
      next();
    });
  },
};
Voice.init();

/* ---------------- 小工具 ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const wait = ms => new Promise(r => setTimeout(r, ms));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (a, b) => a + Math.random() * (b - a);
const Ease = {
  linear: t => t,
  inOut: t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2,
  out: t => 1 - Math.pow(1 - t, 3),
  in: t => t * t * t,
  back: t => { const c = 1.7; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); },
  bounce: t => {
    const n = 7.5625, d = 2.75;
    if (t < 1 / d) return n * t * t; if (t < 2 / d) return n * (t -= 1.5 / d) * t + .75;
    if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + .9375; return n * (t -= 2.625 / d) * t + .984375;
  },
};
// 補間動畫：在 dur 毫秒內呼叫 fn(0..1)
let ANIM_EPOCH = 0; // 換實驗時遞增，讓舊動畫自動停止
function tween(dur, fn, ease = Ease.inOut) {
  const epoch = ANIM_EPOCH;
  return new Promise(resolve => {
    const t0 = performance.now();
    const step = now => {
      if (epoch !== ANIM_EPOCH) return resolve(false);
      const p = clamp((now - t0) / dur, 0, 1);
      fn(ease(p), p);
      if (p < 1) requestAnimationFrame(step); else resolve(true);
    };
    requestAnimationFrame(step);
  });
}
// 持續動畫：fn(dt, elapsed) 回傳 false 就停止
function loop(fn) {
  const epoch = ANIM_EPOCH;
  let last = performance.now(), start = last, alive = true;
  const step = now => {
    if (!alive || epoch !== ANIM_EPOCH) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (fn(dt, (now - start) / 1000) === false) return;
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
  return () => { alive = false; };
}

/* ---------------- SVG 小幫手 ---------------- */
const SVGNS = 'http://www.w3.org/2000/svg';
function S(tag, attrs = {}, parent = null) {
  const el = document.createElementNS(SVGNS, tag);
  for (const k in attrs) {
    const v = attrs[k];
    if (v === null || v === undefined) continue;
    if (k === 'text') el.textContent = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else el.setAttribute(k, v);
  }
  if (parent) parent.appendChild(el);
  return el;
}
function H(tag, attrs = {}, parent = null) {
  const el = document.createElement(tag);
  for (const k in attrs) {
    const v = attrs[k];
    if (v === null || v === undefined) continue;
    if (k === 'text') el.textContent = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'class') el.className = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else el.setAttribute(k, v);
  }
  if (parent) parent.appendChild(el);
  return el;
}
// emoji 文字（置中）
function E(ch, x, y, size, parent, extra = {}) {
  const spr = (typeof SPRITE_MAP !== 'undefined') && SPRITE_MAP[ch];
  if (spr) return spriteUse(spr, ch, x, y, size, parent, extra);
  return S('text', Object.assign({ x, y, 'font-size': size, 'text-anchor': 'middle', 'dominant-baseline': 'central', text: ch, class: 'emo' }, extra), parent);
}
// 舞台上的中文字
function T(str, x, y, size, parent, extra = {}) {
  return S('text', Object.assign({ x, y, 'font-size': size, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-weight': 800, fill: '#2b2d42', 'font-family': 'var(--font)', text: str }, extra), parent);
}
function setPos(el, x, y, s = 1, r = 0) {
  el.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})` + (r ? ` rotate(${r.toFixed(1)})` : '') + (s !== 1 ? ` scale(${s.toFixed(3)})` : ''));
  el._x = x; el._y = y; el._s = s; el._r = r;
}

// 把螢幕座標換成舞台座標
function svgPoint(svg, clientX, clientY) {
  const pt = svg.createSVGPoint(); pt.x = clientX; pt.y = clientY;
  const m = svg.getScreenCTM();
  return m ? pt.matrixTransform(m.inverse()) : { x: 0, y: 0 };
}

/*
 * 拖曳：el 必須用 setPos 定位（_x/_y）
 * opts.onStart(x,y), opts.onMove(x,y), opts.onDrop(x,y) 回傳 true 表示接受，不回彈
 * opts.bounds = {x1,y1,x2,y2}
 */
function draggable(svg, el, opts = {}) {
  el.classList.add('grab');
  el.style.touchAction = 'none';
  let dragging = false, dx = 0, dy = 0, sx = 0, sy = 0, pid = null, moved = 0;
  const b = opts.bounds || { x1: 20, y1: 20, x2: 780, y2: 480 };
  el.addEventListener('pointerdown', e => {
    if (opts.enabled && !opts.enabled()) return;
    e.preventDefault(); e.stopPropagation();
    Sfx.unlock();
    const p = svgPoint(svg, e.clientX, e.clientY);
    dragging = true; pid = e.pointerId; moved = 0;
    sx = el._x; sy = el._y; dx = p.x - el._x; dy = p.y - el._y;
    try { el.setPointerCapture(pid); } catch (err) { }
    el.parentNode.appendChild(el); // 放到最上層
    Sfx.pick();
    opts.onStart && opts.onStart(el._x, el._y);
  });
  el.addEventListener('pointermove', e => {
    if (!dragging || e.pointerId !== pid) return;
    const p = svgPoint(svg, e.clientX, e.clientY);
    const nx = clamp(p.x - dx, b.x1, b.x2), ny = clamp(p.y - dy, b.y1, b.y2);
    moved += Math.hypot(nx - el._x, ny - el._y);
    setPos(el, nx, ny, el._s || 1, el._r || 0);
    opts.onMove && opts.onMove(nx, ny);
  });
  const end = e => {
    if (!dragging || e.pointerId !== pid) return;
    dragging = false;
    const ok = opts.onDrop ? opts.onDrop(el._x, el._y, moved) : true;
    if (!ok && opts.snapBack !== false) {
      const fx = el._x, fy = el._y;
      tween(260, t => setPos(el, lerp(fx, sx, t), lerp(fy, sy, t), el._s || 1, el._r || 0), Ease.out);
    }
  };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
  return { get dragging() { return dragging; } };
}
// 點一下（舞台上的物件）
function tappable(el, fn) {
  el.classList.add('tap');
  el.addEventListener('pointerup', e => { e.stopPropagation(); Sfx.unlock(); fn(e); });
}
function dist(ax, ay, bx, by) { return Math.hypot(ax - bx, ay - by); }
