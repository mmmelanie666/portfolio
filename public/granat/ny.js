// Новогодняя рамка: еловые ветки по краям (canvas) + мерцающие золотые огоньки
(() => {
  'use strict';
  const SRC = [1, 2, 3].map(i => `assets/fir-${i}.webp?v=1`);
  const SHADES = [0.5, 0.72, 1];            // дальний, средний, ближний слой
  const cv = document.getElementById('firFrame');
  const c = cv.getContext('2d');
  const lightsBox = document.getElementById('nyLights');
  const carpet = document.querySelector('.carpet');
  let sprites = [];                          // sprites[shade][i] — готовые canvas без фильтров на лету

  function rng(seed) {
    return () => {
      seed = (seed + 0x6D2B79F5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const lerpAngle = (a, b, k) => {
    const d = ((b - a + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
    return a + d * k;
  };

  // затемнённые копии веток делаем один раз (без ctx.filter — он тяжёлый и не везде есть)
  function makeShaded(im, shade) {
    const w = Math.min(640, im.naturalWidth), h = Math.round(w * im.naturalHeight / im.naturalWidth);
    const o = document.createElement('canvas');
    o.width = w; o.height = h;
    const x = o.getContext('2d');
    x.drawImage(im, 0, 0, w, h);
    if (shade < 1) {
      x.globalCompositeOperation = 'source-atop';
      x.fillStyle = `rgba(6, 22, 12, ${(1 - shade).toFixed(2)})`;
      x.fillRect(0, 0, w, h);
    }
    return o;
  }

  function drawSprig(R, layer, x, y, ang, len) {
    const set = sprites[layer];
    const im = set[(R() * set.length) | 0];
    const h = len * im.height / im.width;
    c.save();
    c.translate(x, y);
    c.rotate(ang);
    if (R() < 0.5) c.scale(1, -1);
    c.drawImage(im, -len * 0.05, -h / 2, len, h);   // основание ветки у точки привязки
    c.restore();
  }

  function render() {
    if (!sprites.length) return;
    const W = innerWidth, H = innerHeight;
    const dpr = Math.min(1.5, devicePixelRatio || 1);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, W, H);

    const F = parseFloat(getComputedStyle(carpet).borderTopWidth) || 50;
    const R = rng(20261212);
    const L = F * 2.9;                        // длина одной ветки

    const edges = [
      { x0: 0, y0: 0, x1: W, y1: 0, nx: 0, ny: 1 },     // верх
      { x0: W, y0: 0, x1: W, y1: H, nx: -1, ny: 0 },    // право
      { x0: W, y0: H, x1: 0, y1: H, nx: 0, ny: -1 },    // низ
      { x0: 0, y0: H, x1: 0, y1: 0, nx: 1, ny: 0 },     // лево
    ];
    // слои: плотный тёмный у самого края, средний, светлый ближний — объём и пушистость
    const passes = [
      { layer: 0, step: 0.2, depth: 0.15, spread: 0.25, lenK: 1.1, tilt: 0.12 },
      { layer: 1, step: 0.26, depth: 0.35, spread: 0.3, lenK: 1.0, tilt: 0.2 },
      { layer: 2, step: 0.34, depth: 0.5, spread: 0.3, lenK: 0.85, tilt: 0.26 },
    ];
    for (const p of passes) {
      for (const e of edges) {
        const len = Math.hypot(e.x1 - e.x0, e.y1 - e.y0);
        const tx = (e.x1 - e.x0) / len, ty = (e.y1 - e.y0) / len;
        const along = Math.atan2(ty, tx);
        const nAng = Math.atan2(e.ny, e.nx);
        for (let s = -L * 0.4; s < len + L * 0.4; s += L * p.step * (0.75 + R() * 0.5)) {
          const d = F * (p.depth + (R() - 0.5) * p.spread);
          const x = e.x0 + tx * s + e.nx * d, y = e.y0 + ty * s + e.ny * d;
          const base = R() < 0.5 ? along : along + Math.PI;            // кончик вперёд или назад вдоль края
          const ang = lerpAngle(base, nAng, p.tilt * (0.2 + R() * 0.8)); // и чуть внутрь
          drawSprig(R, p.layer, x, y, ang, L * p.lenK * (0.8 + R() * 0.4));
        }
      }
      // углы: ветки веером к центру
      for (const [cx, cy] of [[0, 0], [W, 0], [W, H], [0, H]]) {
        const toC = Math.atan2(H / 2 - cy, W / 2 - cx);
        for (let k = 0; k < 3; k++) {
          drawSprig(R, p.layer, cx + Math.cos(toC) * F * 0.2, cy + Math.sin(toC) * F * 0.2,
            toC + (k - 1) * 0.6 + (R() - 0.5) * 0.2, L * p.lenK * (0.8 + R() * 0.25));
        }
      }
    }
    placeLights(W, H, F, R);
  }

  // огоньки: по линии гирлянды, которая чуть волнится внутри веток
  function placeLights(W, H, F, R) {
    lightsBox.innerHTML = '';
    const frag = document.createDocumentFragment();
    const add = (x, y) => {
      const el = document.createElement('span');
      el.className = 'ny-light';
      const s = 0.75 + R() * 0.6;
      el.style.cssText = `left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;--s:${s.toFixed(2)};--d:${(1.8 + R() * 2.6).toFixed(2)}s;--delay:${(-R() * 4).toFixed(2)}s`;
      frag.appendChild(el);
    };
    const edgeRun = (x0, y0, x1, y1, nx, ny) => {
      const len = Math.hypot(x1 - x0, y1 - y0);
      const tx = (x1 - x0) / len, ty = (y1 - y0) / len;
      const phase = R() * 6;
      for (let s = 24 + R() * 24; s < len - 16; s += 38 + R() * 40) {
        const d = F * (0.6 + 0.3 * Math.sin(s / 140 + phase) + (R() - 0.5) * 0.25);
        add(x0 + tx * s + nx * d, y0 + ty * s + ny * d);
      }
    };
    edgeRun(0, 0, W, 0, 0, 1);
    edgeRun(W, 0, W, H, -1, 0);
    edgeRun(W, H, 0, H, 0, -1);
    edgeRun(0, H, 0, 0, 1, 0);
    lightsBox.appendChild(frag);
  }

  Promise.all(SRC.map(src => new Promise(res => {
    const im = new Image();
    im.onload = () => res(im);
    im.onerror = () => res(null);
    im.src = src;
  }))).then(list => {
    const ok = list.filter(Boolean);
    if (!ok.length) return;
    sprites = SHADES.map(sh => ok.map(im => makeShaded(im, sh)));
    render();
  });

  let t = null;
  addEventListener('resize', () => { clearTimeout(t); t = setTimeout(render, 120); });
})();
