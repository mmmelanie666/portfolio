(() => {
  'use strict';

  // ---------------------------------------------------------------------------
  // Константы
  // ---------------------------------------------------------------------------
  const PW = 686, PH = 741;                 // целый гранат
  const HALF_W = 705, HALF_H = 718;         // раскрытая половинка
  const CUT = [
    [0.405, -0.03], [0.415, 0.22], [0.605, 0.42], [0.455, 0.62],
    [0.655, 0.78], [0.495, 0.93], [0.55, 1.04],
  ];
  const LOADER_ICONS = Array.from({ length: 12 }, (_, i) => `assets/loader-${String(i + 1).padStart(2, '0')}.webp`);
  const LOADER_FINAL = 5;
  const SEED_SRC = [1, 2, 3, 4].map(i => `assets/seed-${i}.webp`);
  const HALF_SRC = {
    fullL: 'assets/pom-half-left.webp', fullR: 'assets/pom-half-right.webp',
    emptyL: 'assets/half-empty-left.webp', emptyR: 'assets/half-empty-right.webp',
  };
  const ASSETS = [
    'assets/frame.webp', 'assets/pattern.jpg', 'assets/pom-whole.webp', 'assets/knife.webp',
    ...Object.values(HALF_SRC), ...SEED_SRC,
  ];
  const SEEDS_MAX = 650;
  const ERASE_R = 36;
  const TAPS_TO_CLEAN = 6;                 // нажатий на одну половинку до полной очистки                       // радиус «выковыривания» в px картинки половинки
  const KNIFE_DIR = (() => { const l = Math.hypot(420, 247); return [420 / l, 247 / l]; })();

  // ---------------------------------------------------------------------------
  // DOM
  // ---------------------------------------------------------------------------
  const $ = id => document.getElementById(id);
  const stage = $('stage');
  const pomWhole = $('pomWhole'), pomInner = pomWhole.querySelector('.pom__inner');
  const cutL = $('cutL'), cutR = $('cutR');
  const openL = $('openL'), openR = $('openR');
  const cutWhite = $('cutWhite'), cutGap = $('cutGap');
  const startBtn = $('startBtn');
  const fortune = $('fortune'), fortuneSeed = $('fortuneSeed'), fortuneText = $('fortuneText');
  const loader = $('loader');
  const knife = $('knife'), knifeImg = knife.querySelector('img');
  const canvas = $('seeds'), ctx = canvas.getContext('2d');
  const stainCv = $('stains'), stx = stainCv.getContext('2d');

  const wait = ms => new Promise(r => setTimeout(r, ms));
  const rand = (a, b) => a + Math.random() * (b - a);
  const imgs = {};

  function loadImg(src) {
    return new Promise(res => {
      const im = new Image();
      im.onload = () => (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(() => res(im));
      im.onerror = () => res(im);
      im.src = src;
    });
  }

  // transform без поворотов по Y — только сдвиг/масштаб (+ поворот для дрожи)
  const tf = (x, y, { r = 0, s = 1 } = {}) => `translate(${x}px, ${y}px) rotate(${r}deg) scale(${s})`;

  function anim(el, frames, opts) {
    const a = el.animate(frames, { fill: 'forwards', ...opts });
    return a.finished.then(() => {
      try { a.commitStyles(); } catch (e) { /* noop */ }
      a.cancel();
    });
  }

  // ---------------------------------------------------------------------------
  // Нож-курсор
  // ---------------------------------------------------------------------------
  const pointer = { x: -500, y: -500, down: false };

  function moveKnife() {
    knife.style.transform = `translate(${pointer.x - 1}px, ${pointer.y - 2}px)`;
  }

  function chop() {
    knifeImg.animate([
      { transform: 'rotate(0deg)' },
      { transform: 'rotate(-16deg) translate(-2%, 7%)', offset: 0.35 },
      { transform: 'rotate(0deg)' },
    ], { duration: 220, easing: 'ease-out' });
  }

  // ---------------------------------------------------------------------------
  // Раскладка
  // ---------------------------------------------------------------------------
  let W = 0, H = 0, K = 1;
  const L = {};
  let state = 'loading';

  function computeLayout() {
    const r = stage.getBoundingClientRect();
    W = r.width; H = r.height;
    // в новогодней версии нижние ветки заходят на сцену — пол для зёрен чуть выше
    const fk = parseFloat(getComputedStyle(stage).getPropertyValue('--floor-inset-k')) || 0;
    L.floorInset = fk * (parseFloat(getComputedStyle(stage.parentElement).borderBottomWidth) || 0);

    const pw = Math.min(H * 0.58 * PW / PH, W * 0.62);
    const ph = pw * PH / PW;
    L.pw = pw; L.ph = ph;
    L.introX = (W - pw) / 2; L.introY = H * 0.40 - ph / 2;
    L.cutX = L.introX;       L.cutY = H * 0.47 - ph / 2;

    const hw = Math.min(H * 0.56 * HALF_W / HALF_H, W * 0.44);
    const hh = hw * HALF_H / HALF_W;
    const gap = Math.max(10, W * 0.025);
    L.hw = hw; L.hh = hh;
    L.openY = H * 0.47 - hh / 2;
    L.openLX = W / 2 - gap / 2 - hw;
    L.openRX = W / 2 + gap / 2;

    K = Math.max(0.5, Math.min(1.6, hw / 350));

    for (const el of [pomWhole, cutL, cutR]) { el.style.width = pw + 'px'; el.style.height = ph + 'px'; }
    for (const el of [openL, openR]) { el.style.width = hw + 'px'; el.style.height = hh + 'px'; }

    const s = pw / PW;
    const k = Math.max(0.7, Math.min(1.25, pw / 360));
    cutWhite.style.strokeWidth = (9 * k / s).toFixed(2);
    cutGap.style.strokeWidth = (3.2 * k / s).toFixed(2);
    document.querySelectorAll('.cut-edge').forEach(p => (p.style.strokeWidth = (7 * k / s).toFixed(2)));

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    staticCanvas.width = canvas.width; staticCanvas.height = canvas.height;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stainCv.width = canvas.width; stainCv.height = canvas.height;
    stx.setTransform(dpr, 0, 0, dpr, 0, 0);
    physics.onResize();
  }

  function applyStatic() {
    if (state === 'loading' || state === 'intro') {
      pomWhole.style.transform = tf(L.introX, L.introY);
    } else if (state === 'ready' || state === 'cutting' || state === 'cut') {
      pomWhole.style.transform = tf(L.cutX, L.cutY);
    } else if (state === 'split') {
      pomWhole.style.transform = tf(L.cutX, L.cutY);
      cutL.style.transform = tf(L.cutX - L.pw * 0.07, L.cutY);
      cutR.style.transform = tf(L.cutX + L.pw * 0.07, L.cutY);
    } else if (state === 'cleaning' || state === 'done') {
      openL.style.transform = tf(L.openLX, L.openY);
      openR.style.transform = tf(L.openRX, L.openY);
    }
  }

  function setupCutGeometry() {
    const pts = CUT.map(([u, v]) => `${(u * PW).toFixed(1)},${(v * PH).toFixed(1)}`).join(' ');
    for (const p of [cutWhite, cutGap]) p.setAttribute('points', pts);
    document.querySelectorAll('.cut-edge').forEach(p => p.setAttribute('points', pts));

    const pct = ([u, v]) => `${(u * 100).toFixed(2)}% ${(v * 100).toFixed(2)}%`;
    const first = CUT[0], last = CUT[CUT.length - 1];
    const left = [[-0.2, -0.2], [first[0], -0.2], ...CUT, [last[0], 1.2], [-0.2, 1.2]];
    const right = [[first[0], -0.2], [1.2, -0.2], [1.2, 1.2], [last[0], 1.2], ...CUT.slice().reverse()];
    cutL.style.clipPath = `polygon(${left.map(pct).join(', ')})`;
    cutR.style.clipPath = `polygon(${right.map(pct).join(', ')})`;
  }

  // ---------------------------------------------------------------------------
  // Линия разреза
  // ---------------------------------------------------------------------------
  let cutLen = 0, cutProgress = 0;
  function renderCut() {
    if (!cutLen) cutLen = cutWhite.getTotalLength();
    const off = cutLen * (1 - cutProgress);
    for (const p of [cutWhite, cutGap]) {
      p.style.strokeDasharray = `${cutLen} ${cutLen}`;
      p.style.strokeDashoffset = off;
    }
  }

  function drawCutLine(duration) {
    return new Promise(res => {
      const t0 = performance.now();
      const tick = t => {
        const p = Math.min(1, (t - t0) / duration);
        cutProgress = 1 - Math.pow(1 - p, 2);
        renderCut();
        if (p < 1) requestAnimationFrame(tick); else res();
      };
      requestAnimationFrame(tick);
    });
  }

  function inEllipse(el, cx, cy, k = 0.92) {
    const r = el.getBoundingClientRect();
    const nx = (cx - (r.left + r.width / 2)) / (r.width * 0.5);
    const ny = (cy - (r.top + r.height / 2)) / (r.height * 0.5);
    return nx * nx + ny * ny < k;
  }

  // ---------------------------------------------------------------------------
  // Половинки, которые реально чистятся
  // ---------------------------------------------------------------------------
  class Half {
    constructor(el, full, empty, mirror) {
      this.el = el;
      this.full = full; this.empty = empty;
      this.cv = document.createElement('canvas');
      this.cv.width = HALF_W; this.cv.height = HALF_H;
      this.cv.className = 'half-canvas';
      this.c = this.cv.getContext('2d');
      this.ov = document.createElement('canvas');
      this.ov.width = HALF_W; this.ov.height = HALF_H;
      this.oc = this.ov.getContext('2d');
      const inner = el.querySelector('.pom__inner');
      inner.innerHTML = '';
      inner.appendChild(this.cv);
      const D = window.HALF_DATA || { points: [] };
      this.basePts = D.points.map(([x, y]) => [mirror ? HALF_W - x : x, y]);
      this.reset();
    }
    reset() {
      this.pts = this.basePts.map(p => ({ x: p[0], y: p[1], alive: true }));
      this.alive = this.pts.length;
      this.taps = 0;
      this.oc.globalCompositeOperation = 'source-over';
      this.oc.clearRect(0, 0, HALF_W, HALF_H);
      this.oc.drawImage(this.full, 0, 0, HALF_W, HALF_H);
      this.render();
    }
    render() {
      this.c.clearRect(0, 0, HALF_W, HALF_H);
      this.c.drawImage(this.empty, 0, 0, HALF_W, HALF_H);
      this.c.drawImage(this.ov, 0, 0);
    }
    get left() { return this.pts.length ? this.alive / this.pts.length : 0; }
    toImage(cx, cy) {
      const r = this.el.getBoundingClientRect();
      return [(cx - r.left) / r.width * HALF_W, (cy - r.top) / r.height * HALF_H];
    }
    toScreen(ix, iy) {
      const r = this.el.getBoundingClientRect();
      return [r.left + ix / HALF_W * r.width, r.top + iy / HALF_H * r.height];
    }
    eraseAt(x, y) {
      const oc = this.oc;
      oc.globalCompositeOperation = 'destination-out';
      const g = oc.createRadialGradient(x, y, ERASE_R * 0.78, x, y, ERASE_R);
      g.addColorStop(0, 'rgba(0,0,0,1)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      oc.fillStyle = g;
      oc.beginPath(); oc.arc(x, y, ERASE_R, 0, Math.PI * 2); oc.fill();
      oc.globalCompositeOperation = 'source-over';
      for (const p of this.pts) {
        if (p.alive && Math.hypot(p.x - x, p.y - y) < ERASE_R * 0.85) { p.alive = false; this.alive--; }
      }
    }
    // одно нажатие = 1/6 зёрен половинки (ближайшие к ножу); 6-е нажатие добирает всё
    tap(cx, cy) {
      if (this.alive <= 0) return [];
      this.taps++;
      const total = this.pts.length;
      const target = this.taps >= TAPS_TO_CLEAN ? 0 : Math.round(total * (1 - this.taps / TAPS_TO_CLEAN));
      const [ix, iy] = this.toImage(cx, cy);
      const out = [];
      let guard = 400;
      while (this.alive > target && guard-- > 0) {
        let best = null, bd = Infinity;
        for (const p of this.pts) {
          if (!p.alive) continue;
          const d = Math.hypot(p.x - ix, p.y - iy);
          if (d < bd) { bd = d; best = p; }
        }
        const ex = best.x + rand(-5, 5), ey = best.y + rand(-5, 5);
        this.eraseAt(ex, ey);
        out.push(this.toScreen(ex, ey));
      }
      this.render();
      return out;
    }
  }
  let halfL = null, halfR = null;

  // ---------------------------------------------------------------------------
  // Сценарий
  // ---------------------------------------------------------------------------
  async function moveToCut() {
    state = 'moving';
    startBtn.classList.add('is-hidden');
    await anim(pomWhole, [
      { transform: tf(L.introX, L.introY) },
      { transform: tf(L.cutX, L.cutY) },
    ], { duration: 650, easing: 'cubic-bezier(.22,1,.36,1)' });
    state = 'ready';
  }

  async function onStart() {
    if (state !== 'intro') return;
    await moveToCut();
  }

  // клик 1 (кнопка или гранат): гранат встаёт в центр
  // клик 2: прорезается линия
  // клик 3: половинки чуть раздвигаются
  // клик 4: меняются на раскрытые половинки
  async function cut() {
    if (state !== 'ready') return;
    state = 'cutting';
    await drawCutLine(420);
    state = 'cut';
  }

  async function split() {
    if (state !== 'cut') return;
    state = 'splitting';
    const x = L.cutX, y = L.cutY, d1 = L.pw * 0.07;
    for (const el of [cutL, cutR]) { el.style.transform = tf(x, y); el.style.opacity = 1; }
    pomWhole.style.opacity = 0;
    await Promise.all([
      anim(cutL, [{ transform: tf(x, y) }, { transform: tf(x - d1, y) }], { duration: 450, easing: 'cubic-bezier(.22,1,.36,1)' }),
      anim(cutR, [{ transform: tf(x, y) }, { transform: tf(x + d1, y) }], { duration: 450, easing: 'cubic-bezier(.22,1,.36,1)' }),
    ]);
    state = 'split';
  }

  // половинки меняются на раскрытые — без поворотов
  async function openUp() {
    if (state !== 'split') return;
    state = 'opening';
    const x = L.cutX, y = L.cutY, pw = L.pw, ph = L.ph, d1 = pw * 0.07;
    halfL.reset(); halfR.reset();
    const s0 = 0.72;
    const cy = y + ph * 0.5;
    const lcx = x - d1 + pw * 0.27, rcx = x + d1 + pw * 0.76;
    const d2 = pw * 0.16;
    const dur = 520, ease = 'cubic-bezier(.4,0,.2,1)';
    await Promise.all([
      anim(cutL, [{ transform: tf(x - d1, y), opacity: 1 }, { transform: tf(x - d1 - d2, y), opacity: 0 }], { duration: dur, easing: ease }),
      anim(cutR, [{ transform: tf(x + d1, y), opacity: 1 }, { transform: tf(x + d1 + d2, y), opacity: 0 }], { duration: dur, easing: ease }),
      anim(openL, [
        { transform: tf(lcx - L.hw / 2, cy - L.hh / 2, { s: s0 }), opacity: 0 },
        { transform: tf(L.openLX, L.openY), opacity: 1 },
      ], { duration: dur, easing: ease }),
      anim(openR, [
        { transform: tf(rcx - L.hw / 2, cy - L.hh / 2, { s: s0 }), opacity: 0 },
        { transform: tf(L.openRX, L.openY), opacity: 1 },
      ], { duration: dur, easing: ease }),
    ]);
    state = 'cleaning';
  }

  function checkDone() {
    if (state === 'cleaning' && halfL.alive === 0 && halfR.alive === 0) finale();
  }

  // ---------------------------------------------------------------------------
  // Финал: пустые половинки 3 секунды трясутся, и из них вылупляются и прыгают гранатинки
  // ---------------------------------------------------------------------------
  const FINALE_MS = 3000;
  const HATCH_COUNT = 70;

  function shake(el, dur) {
    const N = 90, kf = [];
    let sgn = 1;
    for (let i = 0; i <= N; i++) {
      const p = i / N;
      const amp = i === N ? 0 : 0.3 + 0.7 * Math.pow(p, 1.2);   // дрожь нарастает
      sgn = -sgn;                                                // туда-обратно, чтобы читалось как тряска
      kf.push({ transform: `translate(${(sgn * rand(0.5, 1) * amp * 2.2).toFixed(2)}%, ${(rand(-1, 1) * amp * 1.4).toFixed(2)}%) rotate(${(sgn * rand(0.4, 1) * amp * 4.5).toFixed(2)}deg)` });
    }
    return el.querySelector('.pom__inner').animate(kf, { duration: dur, easing: 'linear' });
  }

  function hatchFrom(h) {
    const p = h.basePts[(Math.random() * h.basePts.length) | 0];
    const [sx, sy] = h.toScreen(p[0], p[1]);
    const r = stage.getBoundingClientRect();
    physics.hatch(sx - r.left, sy - r.top, h === halfL ? -1 : 1);
  }

  async function finale() {
    state = 'finale';
    await wait(900);                                  // дать упасть последним зёрнам
    shake(openL, FINALE_MS); shake(openR, FINALE_MS);
    for (let i = 0; i < HATCH_COUNT; i++) {
      // по нарастающей: сначала по одной, потом всё больше и больше
      const t = 300 + (FINALE_MS - 300) * Math.pow(i / HATCH_COUNT, 0.4);
      setTimeout(() => hatchFrom(i % 2 ? halfR : halfL), t);
    }
    await wait(FINALE_MS + 300);
    state = 'done';
  }

  // ---------------------------------------------------------------------------
  // Чистка
  // ---------------------------------------------------------------------------
  function halfAt(cx, cy) {
    if (inEllipse(openL, cx, cy, 0.95)) return halfL;
    if (inEllipse(openR, cx, cy, 0.95)) return halfR;
    return null;
  }

  function clean(h, cx, cy) {
    const spots = h.tap(cx, cy);
    const r = stage.getBoundingClientRect();
    spots.forEach(([sx, sy], i) => {
      if (i > 0 && Math.random() > 0.42) return;      // падает примерно каждое второе-третье
      setTimeout(() => {
        physics.spawn(sx - r.left + rand(-6, 6) * K, sy - r.top + rand(-6, 6) * K);
      }, i * 14);
    });
    if (spots.length) juice.burst(cx - r.left, cy - r.top, spots.map(([sx, sy]) => [sx - r.left, sy - r.top]));
    checkDone();
  }

  // ---------------------------------------------------------------------------
  // Брызги сока: мелкие капли летят по дуге и оставляют пятнышки на «скатерти»
  // ---------------------------------------------------------------------------
  const juice = {
    drops: [],
    burst(x, y, spots, count) {
      const n = count || Math.min(48, 18 + spots.length * 2 + ((Math.random() * 8) | 0));
      for (let i = 0; i < n; i++) {
        const src = Math.random() < 0.5 ? [x, y] : spots[(Math.random() * spots.length) | 0];
        // в основном вверх и в стороны, мелкие капли быстрее и их больше
        const ang = -Math.PI / 2 + rand(-1.35, 1.35) + (Math.random() < 0.2 ? rand(-0.5, 0.5) : 0);
        const big = Math.random() < 0.18;
        const r = (big ? rand(3, 5) : 1 + Math.pow(Math.random(), 1.8) * 2.4) * K;
        const sp = (big ? rand(6, 11) : rand(7, 10) + Math.pow(Math.random(), 1.3) * 11) * K;
        this.drops.push({
          x: src[0] + rand(-4, 4) * K, y: src[1] + rand(-4, 4) * K,
          vx: Math.cos(ang) * sp * 1.1, vy: Math.sin(ang) * sp * 0.7,   // больше в стороны, чем вверх
          r, life: 0,
          land: (big ? rand(45, 80) : rand(40, 95)) | 0,    // через сколько кадров капля упадёт на «скатерть»
          delay: (Math.random() * 4) | 0,
          a: rand(0.85, 1),
        });
      }
    },
    step() {
      const g = 0.26 * K;
      for (let i = this.drops.length - 1; i >= 0; i--) {
        const d = this.drops[i];
        if (d.delay > 0) { d.delay--; continue; }
        d.vy += g;
        d.vx *= 0.992; d.vy *= 0.992;
        d.x += d.vx; d.y += d.vy;
        d.life++;
        // улетевшие за край ткани просто исчезают — без пятен у рамки
        if (d.y > H + 10 || d.x < -10 || d.x > W + 10) { this.drops.splice(i, 1); continue; }
        if (d.life >= d.land && d.vy > 0) {
          this.stain(d);
          this.drops.splice(i, 1);
        }
      }
    },
    // пятно: неровная капля с тёмным ободком, как высохший сок
    stain(d) {
      const sp = Math.hypot(d.vx, d.vy);
      const ang = Math.atan2(d.vy, d.vx);
      const r = d.r * rand(1.4, 2);
      const x = d.x, y = d.y;
      stx.save();
      stx.translate(x, y);
      stx.rotate(ang);
      const stretch = 1 + Math.min(1.2, sp / (9 * K));
      const grd = stx.createRadialGradient(0, 0, 0, 0, 0, r);
      // сок впитался в ткань: чуть темнее и мягче по краю
      grd.addColorStop(0, `rgba(178, 18, 50, ${0.78 * d.a})`);
      grd.addColorStop(0.7, `rgba(166, 14, 46, ${0.86 * d.a})`);
      grd.addColorStop(0.9, `rgba(124, 4, 32, ${0.92 * d.a})`);
      grd.addColorStop(1, 'rgba(124, 4, 32, 0)');
      stx.fillStyle = grd;
      stx.scale(stretch, 1);
      stx.filter = 'blur(0.5px)';
      stx.beginPath();
      // неровный край
      const k = 9;
      for (let i = 0; i <= k; i++) {
        const t = i / k * Math.PI * 2;
        const rr = r * (0.86 + Math.random() * 0.22);
        const px = Math.cos(t) * rr, py = Math.sin(t) * rr;
        i ? stx.lineTo(px, py) : stx.moveTo(px, py);
      }
      stx.closePath();
      stx.fill();
      stx.restore();
      // мелкие брызги-сателлиты по направлению полёта у быстрых капель
      if (sp > 5 * K && d.r > 1.6 * K) {
        const m = 1 + ((Math.random() * 3) | 0);
        for (let j = 0; j < m; j++) {
          const dist = r * stretch * rand(1.3, 2.6);
          const sx = x + Math.cos(ang + rand(-0.35, 0.35)) * dist, sy = y + Math.sin(ang + rand(-0.35, 0.35)) * dist;
          stx.fillStyle = `rgba(170, 16, 48, ${0.85 * d.a})`;
          stx.beginPath(); stx.arc(sx, sy, d.r * rand(0.25, 0.5), 0, Math.PI * 2); stx.fill();
        }
      }
    },
    render(c) {
      for (const d of this.drops) {
        if (d.delay > 0) continue;
        const sp = Math.hypot(d.vx, d.vy);
        c.save();
        c.translate(d.x, d.y);
        c.rotate(Math.atan2(d.vy, d.vx));
        // капля вытягивается по направлению движения
        const len = d.r + Math.min(sp * 0.55, d.r * 2.6);
        c.fillStyle = `rgba(226, 30, 66, ${d.a})`;
        c.beginPath(); c.ellipse(0, 0, len, d.r, 0, 0, Math.PI * 2); c.fill();
        if (d.r > 1.3 * K) {
          c.fillStyle = 'rgba(255, 225, 230, 0.75)';
          c.beginPath(); c.ellipse(len * 0.25, -d.r * 0.35, d.r * 0.35, d.r * 0.22, 0, 0, Math.PI * 2); c.fill();
        }
        c.restore();
      }
    },
    clear() { this.drops.length = 0; stx.clearRect(0, 0, W, H); },
  };

  // ---------------------------------------------------------------------------
  // Физика зёрен
  // ---------------------------------------------------------------------------
  const staticCanvas = document.createElement('canvas');
  const sctx = staticCanvas.getContext('2d');
  const seedImgs = [];
  const knifeBody = { on: false, ax: 0, ay: 0, bx: 0, by: 0, r: 0, vx: 0, vy: 0 };

  const physics = {
    list: [], dirty: false, stepN: 0,
    spawn(x, y) {
      if (this.list.length >= SEEDS_MAX) return;
      const r = 14 * K * rand(0.85, 1.15);
      this.list.push({
        x, y, r,
        vx: rand(-2.4, 2.4) * K, vy: rand(-4, -0.5) * K,
        a: rand(0, Math.PI * 2),
        img: (Math.random() * seedImgs.length) | 0,
        flip: Math.random() < 0.5 ? -1 : 1,
        sleep: false, still: 0, slow: 0, sup: 0, snx: 0, floor: false, age: 0,
      });
    },
    hatching: [],
    // зерно проклёвывается из мякоти (растёт), потом выпрыгивает и скачет
    hatch(x, y, side) {
      if (this.list.length >= SEEDS_MAX) return;
      this.hatching.push({
        x, y, r: 14 * K * rand(0.85, 1.15), side,
        t: 0, dur: (rand(14, 22)) | 0,
        a: rand(0, Math.PI * 2),
        img: (Math.random() * seedImgs.length) | 0,
        flip: Math.random() < 0.5 ? -1 : 1, sc: 0.1,
      });
    },
    stepHatching() {
      for (let i = this.hatching.length - 1; i >= 0; i--) {
        const h = this.hatching[i];
        h.t++;
        const p = Math.min(1, h.t / h.dur);
        h.sc = 0.1 + 0.9 * (1 + 2.2 * Math.pow(p - 1, 3) + 1.2 * Math.pow(p - 1, 2)); // easeOutBack
        h.a += Math.sin(h.t * 1.3) * 0.08;
        if (h.t >= h.dur) {
          this.hatching.splice(i, 1);
          this.list.push({
            x: h.x, y: h.y, r: h.r,
            vx: (h.side * rand(0.8, 3.6) + rand(-1, 1)) * K, vy: -rand(6.5, 10) * K,
            a: h.a, img: h.img, flip: h.flip,
            sleep: false, still: 0, slow: 0, sup: 0, snx: 0, floor: false, age: 0,
            hops: 2 + ((Math.random() * 3) | 0), hopWait: 0,
          });
          juice.burst(h.x, h.y, [[h.x, h.y]], 3 + ((Math.random() * 4) | 0));
        }
      }
    },
    clear() { this.list.length = 0; this.hatching.length = 0; sctx.clearRect(0, 0, W, H); },
    wake(s) { if (s.sleep) { s.sleep = false; s.still = 0; s.slow = 0; this.dirty = true; } },
    onResize() {
      const fx = this.prevW ? W / this.prevW : 1, fy = this.prevH ? H / this.prevH : 1;
      this.prevW = W; this.prevH = H;
      for (const s of this.list) {
        s.x *= fx; s.y *= fy;
        s.x = Math.min(Math.max(s.x, s.r), W - s.r);
        s.y = Math.min(s.y, H - s.r);
        s.sleep = false; s.still = 0;
      }
      sctx.clearRect(0, 0, W, H);
    },
    step() {
      const list = this.list;
      if (!list.length) return;
      this.stepN++;
      const g = 0.36 * K;
      const floor = H - 1 - L.floorInset;
      const cell = 34 * K;

      for (const s of list) {
        s.age++;
        if (s.sleep) continue;
        s.vy += g;
        s.vx *= 0.995; s.vy *= 0.995;
        s.x += s.vx; s.y += s.vy;
        s.a += s.vx / s.r * 0.6;
        s.sup = 0; s.floor = false; s.snx = 0;
      }

      // нож толкает зёрна (лезвие = капсула от кончика вдоль клинка)
      if (knifeBody.on) {
        const { ax, ay, bx, by, r: kr, vx: kvx, vy: kvy } = knifeBody;
        const ex = bx - ax, ey = by - ay, el2 = ex * ex + ey * ey;
        const sp = Math.hypot(kvx, kvy);
        for (const s of list) {
          if (s.age < 25) continue;
          let u = ((s.x - ax) * ex + (s.y - ay) * ey) / el2;
          u = Math.max(0, Math.min(1, u));
          const cx = ax + ex * u, cy = ay + ey * u;
          let dx = s.x - cx, dy = s.y - cy;
          const d = Math.hypot(dx, dy), min = s.r + kr;
          if (d >= min) continue;
          this.wake(s);
          let nx, ny;
          if (d < 1e-3) { nx = 0; ny = -1; } else { nx = dx / d; ny = dy / d; }
          s.x = cx + nx * min; s.y = cy + ny * min;
          s.vx = s.vx * 0.3 + kvx * 0.75 + nx * 0.8 * K;
          s.vy = s.vy * 0.3 + kvy * 0.75 + ny * 0.8 * K - Math.min(sp, 30 * K) * 0.22;
          const v = Math.hypot(s.vx, s.vy), vmax = 22 * K;
          if (v > vmax) { s.vx *= vmax / v; s.vy *= vmax / v; }
        }
      }

      const grid = new Map();
      const key = (cx, cy) => cx * 73856093 ^ cy * 19349663;
      for (let i = 0; i < list.length; i++) {
        const s = list[i];
        const k = key(Math.floor(s.x / cell), Math.floor(s.y / cell));
        let b = grid.get(k); if (!b) grid.set(k, b = []); b.push(i);
      }

      for (let it = 0; it < 4; it++) {
        for (let i = 0; i < list.length; i++) {
          const a = list[i];
          if (a.sleep) continue;
          if (a.y + a.r > floor) {
            a.y = floor - a.r;
            if (a.vy > 0) a.vy = -a.vy * (a.hops ? 0.45 : 0.12);   // живые зёрна отскакивают
            a.vx *= 0.75;
            a.floor = true;
          }
          if (a.x - a.r < 0) { a.x = a.r; a.vx = Math.abs(a.vx) * 0.3; a.sup += 1; }
          if (a.x + a.r > W) { a.x = W - a.r; a.vx = -Math.abs(a.vx) * 0.3; a.sup += 1; }

          const gx = Math.floor(a.x / cell), gy = Math.floor(a.y / cell);
          for (let ox = -1; ox <= 1; ox++) for (let oy = -1; oy <= 1; oy++) {
            const b = grid.get(key(gx + ox, gy + oy));
            if (!b) continue;
            for (const j of b) {
              if (j === i) continue;
              const o = list[j];
              if (!o.sleep && j < i) continue;
              let dx = a.x - o.x, dy = a.y - o.y;
              const rr = a.r + o.r;
              const d2 = dx * dx + dy * dy;
              if (d2 >= rr * rr) continue;
              let d = Math.sqrt(d2);
              if (d < 1e-4) { dx = rand(-1, 1); dy = -1; d = Math.hypot(dx, dy); }
              const nx = dx / d, ny = dy / d;
              const pen = rr - d;
              if (o.sleep) {
                a.x += nx * pen; a.y += ny * pen;
                const vn = a.vx * nx + a.vy * ny;
                if (vn < 0) { a.vx -= vn * nx * 1.1; a.vy -= vn * ny * 1.1; }
                const tx = -ny, ty = nx;
                const vt = a.vx * tx + a.vy * ty;
                a.vx -= vt * tx * 0.2; a.vy -= vt * ty * 0.2;
                if (ny < -0.3) { a.sup++; a.snx += nx; }
              } else {
                a.x += nx * pen * 0.5; a.y += ny * pen * 0.5;
                o.x -= nx * pen * 0.5; o.y -= ny * pen * 0.5;
                const rvx = a.vx - o.vx, rvy = a.vy - o.vy;
                const vn = rvx * nx + rvy * ny;
                if (vn < 0) {
                  const j2 = -vn * 0.55;
                  a.vx += j2 * nx; a.vy += j2 * ny;
                  o.vx -= j2 * nx; o.vy -= j2 * ny;
                }
                const tx = -ny, ty = nx;
                const vt = rvx * tx + rvy * ty;
                a.vx -= vt * tx * 0.15; a.vy -= vt * ty * 0.15;
                o.vx += vt * tx * 0.15; o.vy += vt * ty * 0.15;
                if (ny < -0.3) { a.sup++; a.snx += nx; }
                if (ny > 0.3) { o.sup++; o.snx -= nx; }
              }
            }
          }
        }
      }

      const sleepV = 0.16 * K;
      for (const s of list) {
        if (s.sleep) continue;
        // лежит ровно на одном зерне — сталкиваем, чтобы не росли столбики
        if (!s.floor && s.sup > 0 && s.sup <= 4 && Math.abs(s.snx / s.sup) < 0.35) {
          s.vx += (s.snx === 0 ? (Math.random() < 0.5 ? 1 : -1) : Math.sign(s.snx)) * 0.22 * K;
        }
        const rested = s.floor || s.sup >= 7;
        // вылупившееся зерно ещё несколько раз подпрыгивает
        if (s.hops) {
          s.still = 0; s.slow = 0;
          if ((s.floor || s.sup > 0) && Math.abs(s.vy) < 1.2 * K && ++s.hopWait > 6 + ((Math.random() * 10) | 0)) {
            s.hops--; s.hopWait = 0;
            s.vy = -rand(3.5, 6.5) * K;
            s.vx = rand(-2.6, 2.6) * K;
          }
          continue;
        }
        const slow = Math.abs(s.vx) < sleepV * 2 && Math.abs(s.vy) < sleepV * 2;
        s.slow = slow ? s.slow + 1 : 0;
        if ((rested && Math.abs(s.vx) < sleepV && Math.abs(s.vy) < sleepV * 1.5) || s.slow > 150) {
          if (++s.still > 12 || s.slow > 150) {
            s.sleep = true; s.vx = s.vy = 0;
            if (!this.dirty) drawSeed(sctx, s);
          }
        } else s.still = 0;
      }

      // спящие зёрна без опоры снизу (например, нож выбил нижние) — падают
      if (this.stepN % 6 === 0) {
        for (const s of list) {
          if (!s.sleep || s.y + s.r >= floor - 2) continue;
          if (s.x - s.r <= 1 || s.x + s.r >= W - 1) continue;
          const gx = Math.floor(s.x / cell), gy = Math.floor(s.y / cell);
          let supported = false;
          for (let ox = -1; ox <= 1 && !supported; ox++) for (let oy = 0; oy <= 1 && !supported; oy++) {
            const b = grid.get(key(gx + ox, gy + oy));
            if (!b) continue;
            for (const j of b) {
              const o = list[j];
              if (o === s || o.y <= s.y + s.r * 0.2) continue;
              const rr = (s.r + o.r) * 1.15;
              if ((o.x - s.x) ** 2 + (o.y - s.y) ** 2 < rr * rr) { supported = true; break; }
            }
          }
          if (!supported) this.wake(s);
        }
      }
    },
    render() {
      if (this.dirty) {
        this.dirty = false;
        sctx.clearRect(0, 0, W, H);
        for (const s of this.list) if (s.sleep) drawSeed(sctx, s);
      }
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(staticCanvas, 0, 0, W, H);
      for (const s of this.list) if (!s.sleep) drawSeed(ctx, s);
      for (const h of this.hatching) drawSeed(ctx, h);
      juice.render(ctx);
    },
  };

  function drawSeed(c, s) {
    const im = seedImgs[s.img];
    if (!im || !im.naturalWidth) return;
    const m = (s.r * 2.6 * (s.sc || 1)) / Math.max(im.naturalWidth, im.naturalHeight);
    const w = im.naturalWidth * m, h = im.naturalHeight * m;
    c.save();
    c.translate(s.x, s.y);
    c.rotate(s.a);
    c.scale(s.flip, 1);
    c.drawImage(im, -w / 2, -h / 2, w, h);
    c.restore();
  }

  let acc = 0, lastT = performance.now(), lastPX = null, lastPY = null;
  function loop(t) {
    acc += Math.min(100, t - lastT); lastT = t;

    // нож как физическое тело
    const sr = stage.getBoundingClientRect();
    const px = pointer.x - sr.left, py = pointer.y - sr.top;
    const kw = knife.offsetWidth;
    knifeBody.on = fortuneState === 'closed' && physics.list.length > 0 && px > -50 && py > -50 && px < W + 50 && py < H + 50;
    knifeBody.vx = lastPX === null ? 0 : px - lastPX;
    knifeBody.vy = lastPY === null ? 0 : py - lastPY;
    lastPX = px; lastPY = py;
    knifeBody.ax = px; knifeBody.ay = py;
    knifeBody.bx = px + KNIFE_DIR[0] * kw * 0.5; knifeBody.by = py + KNIFE_DIR[1] * kw * 0.5;
    knifeBody.r = kw * 0.055;

    const dt = 1000 / 60;
    let n = 0;
    while (acc >= dt && n < 4) { physics.step(); physics.stepHatching(); juice.step(); acc -= dt; n++; knifeBody.vx = knifeBody.vy = 0; }
    if (n === 4) acc = 0;

    physics.render();
    requestAnimationFrame(loop);
  }

  // ---------------------------------------------------------------------------
  // Предсказание в упавшей гранатинке
  // ---------------------------------------------------------------------------
  let fortuneState = 'closed';   // closed | opening | open | closing
  let fortuneBag = [];

  function nextFortune() {
    if (!fortuneBag.length) {
      fortuneBag = (window.FORTUNES || ['Сегодня будет хороший день']).slice();
      for (let i = fortuneBag.length - 1; i > 0; i--) {
        const j = (Math.random() * (i + 1)) | 0;
        [fortuneBag[i], fortuneBag[j]] = [fortuneBag[j], fortuneBag[i]];
      }
    }
    return fortuneBag.pop();
  }

  // упавшее (уже лежащее) зерно под ножом
  function seedAt(cx, cy) {
    const r = stage.getBoundingClientRect();
    const x = cx - r.left, y = cy - r.top;
    let best = -1, bd = Infinity;
    physics.list.forEach((s, i) => {
      if (s.age < 30) return;
      if (!s.sleep && Math.hypot(s.vx, s.vy) > 3 * K) return;
      const d = Math.hypot(s.x - x, s.y - y);
      if (d < s.r * 1.2 && d < bd) { bd = d; best = i; }
    });
    return best;
  }

  async function openFortune(idx) {
    fortuneState = 'opening';
    const s = physics.list[idx];
    physics.list.splice(idx, 1);
    physics.dirty = true;

    const im = seedImgs[s.img];
    const m = (s.r * 2.6) / Math.max(im.naturalWidth, im.naturalHeight);
    const w = im.naturalWidth * m, h = im.naturalHeight * m;

    fortuneSeed.src = im.src;
    fortuneSeed.style.transform = `scaleX(${s.flip})`;
    fortuneSeed.classList.add('is-waiting');
    fortuneText.textContent = nextFortune();
    fortune.classList.add('is-open');

    // зерно взлетает из горки в карточку
    const fly = document.createElement('img');
    fly.className = 'flying-seed';
    fly.src = im.src;
    fly.style.width = w + 'px'; fly.style.height = h + 'px';
    stage.appendChild(fly);
    await new Promise(r => requestAnimationFrame(r));
    const sr = stage.getBoundingClientRect();
    const tr = fortuneSeed.getBoundingClientRect();
    // карточка ещё «подъезжает» снизу на 18px и из scale(.96) — целимся в её конечное положение
    const tx = tr.left - sr.left + tr.width / 2, ty = tr.top - sr.top + tr.height / 2 - 18;
    const ts = Math.min(tr.width / 0.96 / w, tr.height / 0.96 / h);
    const deg = s.a * 180 / Math.PI;
    await fly.animate([
      { transform: `translate(${s.x - w / 2}px, ${s.y - h / 2}px) rotate(${deg}deg) scale(${s.flip}, 1)` },
      { transform: `translate(${(s.x + tx) / 2 - w / 2}px, ${Math.min(s.y, ty) - H * 0.12 - h / 2}px) rotate(${deg + 200}deg) scale(${s.flip * ts * 0.7}, ${ts * 0.7})`, offset: 0.55 },
      { transform: `translate(${tx - w / 2}px, ${ty - h / 2}px) rotate(${Math.round((deg + 360) / 360) * 360}deg) scale(${s.flip * ts}, ${ts})` },
    ], { duration: 650, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }).finished;
    fortuneSeed.classList.remove('is-waiting');
    fly.remove();
    fortuneState = 'open';
  }

  async function closeFortune() {
    if (fortuneState !== 'open') return;
    fortuneState = 'closing';
    fortune.classList.remove('is-open');
    await wait(380);
    fortuneState = 'closed';
  }

  // ---------------------------------------------------------------------------
  // События
  // ---------------------------------------------------------------------------
  window.addEventListener('pointermove', e => {
    pointer.x = e.clientX; pointer.y = e.clientY;
    moveKnife();
  }, { passive: true });

  window.addEventListener('pointerdown', e => {
    pointer.x = e.clientX; pointer.y = e.clientY;
    pointer.down = true;
    moveKnife();
    chop();
    if (fortuneState !== 'closed') { closeFortune(); return; }
    if (e.target === startBtn) return;
    if (state === 'cleaning' || state === 'finale' || state === 'done') {
      const idx = seedAt(pointer.x, pointer.y);
      if (idx >= 0) { openFortune(idx); return; }
    }
    if (inEllipse(pomWhole, pointer.x, pointer.y, state === 'split' ? 1.4 : 1)) {
      if (state === 'intro') { moveToCut(); return; }
      if (state === 'ready') { cut(); return; }
      if (state === 'cut') { split(); return; }
      if (state === 'split') { openUp(); return; }
    }
    if (state === 'cleaning') {
      const h = halfAt(pointer.x, pointer.y);
      if (h) clean(h, pointer.x, pointer.y);
    }
  });
  const up = () => { pointer.down = false; };
  window.addEventListener('pointerup', up);
  window.addEventListener('pointercancel', up);
  document.documentElement.addEventListener('mouseleave', () => { knife.style.opacity = 0; });
  document.documentElement.addEventListener('mouseenter', () => { knife.style.opacity = 1; });

  startBtn.addEventListener('click', onStart);

  let resizeT = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeT);
    resizeT = setTimeout(() => { computeLayout(); applyStatic(); renderCut(); }, 80);
  });

  // ---------------------------------------------------------------------------
  // Прелоадер
  // ---------------------------------------------------------------------------
  async function runLoader() {
    const box = $('loaderIcons');
    const icons = await Promise.all(LOADER_ICONS.map(loadImg));
    icons.forEach(im => { im.alt = ''; im.draggable = false; box.appendChild(im); });

    let loaded = false;
    const t0 = performance.now();
    Promise.all([
      Promise.all(ASSETS.map(loadImg)),
      document.fonts ? document.fonts.ready : Promise.resolve(),
    ]).then(([list]) => {
      ASSETS.forEach((src, i) => (imgs[src] = list[i]));
      SEED_SRC.forEach((src, i) => (seedImgs[i] = imgs[src]));
      halfL = new Half(openL, imgs[HALF_SRC.fullL], imgs[HALF_SRC.emptyL], false);
      halfR = new Half(openR, imgs[HALF_SRC.fullR], imgs[HALF_SRC.emptyR], true);
      loaded = true;
    });

    let i = 0, prev = null;
    const show = k => {
      if (prev) prev.classList.remove('is-on');
      prev = icons[k]; prev.classList.add('is-on');
    };
    for (;;) {
      show(i % icons.length);
      await wait(170);
      i++;
      if (loaded && performance.now() - t0 > 2600 && i % icons.length === LOADER_FINAL) break;
    }
    show(LOADER_FINAL);
    await wait(380);

    $('halfL').src = $('halfR').src = LOADER_ICONS[LOADER_FINAL];
    if (pointer.x >= 0) chop();
    loader.classList.add('is-cut');
    await wait(60);
    loader.classList.add('is-open');
    await wait(1200);
    loader.classList.add('is-gone');
    state = 'intro';
  }

  // ---------------------------------------------------------------------------
  // Старт
  // ---------------------------------------------------------------------------
  setupCutGeometry();
  computeLayout();
  applyStatic();
  renderCut();
  requestAnimationFrame(loop);
  runLoader();
})();
