// 눈 내리는 밤길 배경, 눈송이, 폭죽 효과
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rnd = (a, b) => a + Math.random() * (b - a);

{
  const INK = '#101433';
  // 고정된 난수: 새로고침해도 풍경이 같다
  let seed = 7;
  const R = (a, b) => { seed = (seed * 16807) % 2147483647; return a + (seed / 2147483647) * (b - a); };

  const fir = (x, y, h, tone = 0) => {
    const c = [['#1f4a55', '#173a49'], ['#2f6a70', '#24545f'], ['#3f7f86', '#356f7a']][tone];
    const w = h * .3, sw = Math.max(1.2, h / 75);
    let s = `<g stroke="${tone === 2 ? 'none' : INK}" stroke-width="${sw}" stroke-linejoin="round"><path d="M${x - h * .035} ${y}v${-h * .15}h${h * .07}v${h * .15}z" fill="#3b2433"/>`;
    for (let i = 0; i < 4; i++) {
      const top = y - h + i * h * .19, bot = top + h * .33, ww = w * (.42 + i * .2);
      s += `<path d="M${x} ${top}Q${x + ww * .35} ${bot - h * .1} ${x + ww} ${bot}Q${x + ww * .6} ${bot - 2} ${x + ww * .42} ${bot + h * .025}Q${x} ${bot - h * .02} ${x - ww * .42} ${bot + h * .025}Q${x - ww * .6} ${bot - 2} ${x - ww} ${bot}Q${x - ww * .35} ${bot - h * .1} ${x} ${top}Z" fill="${c[0]}"/>`
        + `<path d="M${x} ${top}Q${x + ww * .35} ${bot - h * .1} ${x + ww} ${bot}Q${x + ww * .3} ${bot - h * .07} ${x} ${top}Z" fill="${c[1]}" stroke="none"/>`
        + `<path d="M${x} ${top}Q${x - ww * .3} ${bot - h * .12} ${x - ww * .86} ${bot - h * .02}Q${x - ww * .3} ${bot - h * .05} ${x - ww * .1} ${bot - h * .15}Q${x + ww * .12} ${bot - h * .15} ${x} ${top}Z" fill="${tone === 2 ? '#a9cfd0' : '#d7e8e2'}" stroke="none"/>`;
    }
    return s + '</g>';
  };

  const house = (x, y, w, c, glow = '#ffd67a') => {
    const h = w * .62, r = w * .5;
    return `<g stroke="${INK}" stroke-width="${w / 45}" stroke-linejoin="round">
      <path d="M${x + w * .7} ${y - h - r * .7}h${w * .13}v${r * .6}h${-w * .13}z" fill="#5b2a38"/><path d="M${x + w * .67} ${y - h - r * .78}h${w * .19}v${r * .14}h${-w * .19}z" fill="#dcebe6"/>
      <path d="M${x} ${y}V${y - h}L${x + w / 2} ${y - h - r * .72}L${x + w} ${y - h}V${y}Z" fill="${c}"/>
      <path d="M${x + w * .12} ${y - h * .72}h${w * .24}v${h * .36}h${-w * .24}zM${x + w * .64} ${y - h * .72}h${w * .24}v${h * .36}h${-w * .24}z" fill="${glow}"/>
      <path d="M${x + w * .41} ${y}v${-h * .55}q${w * .09} ${-h * .14} ${w * .18} 0v${h * .55}z" fill="#6b2434"/>
      <path d="M${x + w * .24} ${y - h * .72}v${h * .36}M${x + w * .76} ${y - h * .72}v${h * .36}" stroke-width="${w / 60}"/>
      <path d="M${x - w * .1} ${y - h + r * .1}L${x + w / 2} ${y - h - r * .86}L${x + w * 1.1} ${y - h + r * .1}Q${x + w * 1.02} ${y - h + r * .26} ${x + w * .93} ${y - h + r * .04}L${x + w / 2} ${y - h - r * .52}L${x + w * .07} ${y - h + r * .04}Q${x - w * .02} ${y - h + r * .26} ${x - w * .1} ${y - h + r * .1}Z" fill="#dcebe6"/></g>`;
  };

  const lamp = (x, y, h) => `<ellipse cx="${x}" cy="${y + h * .02}" rx="${h * .62}" ry="${h * .13}" fill="#ffd98a" opacity=".34"/><ellipse cx="${x}" cy="${y + h * .02}" rx="${h * .36}" ry="${h * .075}" fill="#ffe6ae" opacity=".5"/>
    <circle cx="${x}" cy="${y - h * .93}" r="${h * .5}" fill="url(#halo)"/>
    <g stroke="${INK}" stroke-width="${h / 70}" stroke-linejoin="round"><path d="M${x - h * .018} ${y}V${y - h * .82}h${h * .036}V${y}Z" fill="#33304f"/><path d="M${x - h * .05} ${y}l${h * .02}${-h * .1}h${h * .06}l${h * .02} ${h * .1}z" fill="#33304f"/>
    <path d="M${x - h * .055} ${y - h * .82}h${h * .11}l${h * .025}${-h * .16}h${-h * .16}z" fill="#ffe29a"/><path d="M${x - h * .1} ${y - h * .98}q${h * .1}${-h * .12} ${h * .2} 0z" fill="#eaf4ec"/>
    <path d="M${x - h * .06} ${y - h * .72}q${h * .06} ${h * .06} ${h * .12} 0l${h * .012} ${h * .08}l${-h * .07}${-h * .045}l${-h * .07} ${h * .045}z" fill="#c91a12"/></g>`;

  let stars = '';
  for (let i = 0; i < 110; i++) stars += `<circle cx="${R(0, 1600) | 0}" cy="${R(0, 430) | 0}" r="${R(.7, 2.4).toFixed(1)}" fill="#f6eed2" opacity="${R(.35, 1).toFixed(2)}"/>`;
  let far = '';
  for (let i = 0; i < 46; i++) { const x = i * 36 + R(-10, 10); if (x < 610 || x > 1000) far += fir(x, 585 + R(-8, 16), R(70, 125), 2); }
  let steps = '';
  for (let i = 0; i < 17; i++) {
    const t = i / 17, y = 640 + 350 * t ** 1.25, cx = 800 + Math.sin(t * 4.4) * 62 * (.25 + t), s = 3 + t * 13;
    steps += `<ellipse cx="${cx + (i % 2 ? s * 1.5 : -s * 1.5)}" cy="${y}" rx="${s * .62}" ry="${s * .42}" fill="#3a5f86"/>`;
  }

  $('#scene').innerHTML = `<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121a40"/><stop offset=".55" stop-color="#23456f"/><stop offset="1" stop-color="#5b9ca2"/></linearGradient>
    <linearGradient id="gnd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fb9c6"/><stop offset="1" stop-color="#4a759b"/></linearGradient>
    <linearGradient id="way" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8dcd6"/><stop offset="1" stop-color="#6c97b4"/></linearGradient>
    <radialGradient id="halo"><stop offset="0" stop-color="#ffe6a4" stop-opacity=".75"/><stop offset=".35" stop-color="#ffd06e" stop-opacity=".26"/><stop offset="1" stop-color="#ffd06e" stop-opacity="0"/></radialGradient>
    <radialGradient id="mhalo"><stop offset="0" stop-color="#f3f0cf" stop-opacity=".45"/><stop offset="1" stop-color="#f3f0cf" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1600" height="640" fill="url(#sky)"/>${stars}
  <circle cx="905" cy="165" r="190" fill="url(#mhalo)"/><circle cx="905" cy="165" r="58" fill="#f6eed2"/><path d="M880 140a14 14 0 1 0 1 0M925 175a19 19 0 1 0 1 0M900 196a8 8 0 1 0 1 0" fill="#ddd6b4"/>
  <path d="M0 500Q160 400 330 470Q470 380 640 475Q800 420 940 480Q1110 370 1290 465Q1440 400 1600 480V660H0Z" fill="#3f7288"/>
  <path d="M330 470Q470 380 640 475Q560 450 500 470Q440 440 330 470ZM940 480Q1110 370 1290 465Q1200 440 1130 465Q1050 435 940 480ZM0 500Q160 400 330 470Q220 445 160 470Q80 450 0 500Z" fill="#8db8bf"/>
  ${far}
  ${house(640, 590, 54, '#a5232f')}${house(712, 582, 46, '#d08a4c')}${house(832, 582, 48, '#3c7f83')}${house(896, 591, 58, '#c04a32')}
  <path d="M0 610Q240 560 480 592Q700 572 800 584Q1000 566 1180 594Q1400 560 1600 606V1000H0Z" fill="url(#gnd)"/>
  <path d="M0 700Q220 640 470 690Q600 720 640 800Q520 760 380 780Q180 740 0 800ZM1600 690Q1400 640 1160 690Q1040 720 1000 790Q1120 750 1260 775Q1440 730 1600 780Z" fill="#a8cbd1" opacity=".6"/>
  <path d="M784 586Q770 640 730 690Q650 790 520 1000H1110Q1000 800 870 690Q815 640 806 586Z" fill="url(#way)"/>
  <path d="M784 586Q770 640 730 690Q650 790 520 1000H575Q690 800 755 700Q790 640 784 586ZM806 586Q815 640 870 690Q1000 800 1110 1000H1062Q960 810 850 705Q800 650 806 586Z" fill="#dcebe2" opacity=".75"/>
  ${steps}
  ${fir(560, 660, 170, 1)}${fir(1050, 655, 160, 1)}${fir(470, 690, 215, 1)}${fir(1140, 690, 230, 1)}
  ${lamp(718, 660, 130)}${lamp(880, 660, 130)}
  ${house(250, 745, 190, '#a5232f')}${house(1230, 735, 170, '#3c7f83')}
  ${fir(180, 790, 330, 0)}${fir(1470, 780, 340, 0)}
  ${lamp(640, 800, 250)}${lamp(1000, 815, 270)}
  ${fir(40, 900, 520, 0)}${fir(1580, 910, 540, 0)}${fir(350, 900, 250, 0)}${fir(1300, 905, 270, 0)}
  <path d="M0 910Q200 850 420 930Q480 960 500 1000H0ZM1600 900Q1380 850 1200 930Q1140 960 1130 1000H1600Z" fill="#9fc4cf" stroke="${INK}" stroke-width="4"/>
  </svg>`;

  // 전구 줄
  for (const el of $$('.lights')) {
    const n = +el.dataset.n, W = 600, col = ['#e2392c', '#ffd36b', '#6fb58a', '#8fd0d6'];
    let p = 'M0 10', b = '';
    for (let i = 0; i < n; i++) {
      const x0 = i * W / n, x1 = (i + 1) * W / n, m = (x0 + x1) / 2;
      p += `Q${m} 48 ${x1} 10`;
      b += `<g transform="translate(${m} 31)"><path d="M-5-4h10v8h-10z" fill="#1b1020"/><path class="bulb" style="animation-delay:${-(i % 4) * .6}s" d="M0 3C12 8 12 26 0 34-12 26-12 8 0 3Z" fill="${col[i % 4]}" stroke="#1b1020" stroke-width="3"/></g>`;
    }
    el.innerHTML = `<svg viewBox="0 0 600 72"><path d="${p}" fill="none" stroke="#1b1020" stroke-width="4"/>${b}</svg>`;
  }

  // 눈
  const cv = $('#snow'), c = cv.getContext('2d');
  let W, H, flakes = [], wind = 0, aim = 0;
  const fit = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0);
    const n = Math.min(190, W * H / 6500 | 0);
    flakes = Array.from({ length: n }, () => { const z = Math.random() ** 2; return { x: rnd(0, W), y: rnd(0, H), z, r: 1 + z * 4, p: rnd(0, 6.3) }; });
    if (calm) draw(0);
  };
  const draw = dt => {
    c.clearRect(0, 0, W, H); c.fillStyle = '#f4f8ee'; wind += (aim - wind) * .02;
    for (const f of flakes) {
      f.p += dt * .9; f.y += dt * (24 + f.z * 80); f.x += dt * (Math.sin(f.p) * 14 + wind * (8 + f.z * 34));
      if (f.y > H + 6) { f.y = -6; f.x = rnd(0, W); }
      if (f.x > W + 6) f.x = -6; else if (f.x < -6) f.x = W + 6;
      c.globalAlpha = .45 + f.z * .5; c.beginPath(); c.arc(f.x, f.y, f.r, 0, 7); c.fill();
    }
  };
  addEventListener('resize', fit); fit();
  addEventListener('pointermove', e => { aim = (e.clientX / innerWidth - .5) * 2; }, { passive: true });
  if (!calm) { let last = performance.now(); const go = t => { draw(Math.min(.05, (t - last) / 1000)); last = t; requestAnimationFrame(go); }; requestAnimationFrame(go); }

  // 스크롤하면 배경이 조금 어두워져 글이 잘 읽힌다
  const dim = () => { $('#veil').style.opacity = Math.min(1, scrollY / (innerHeight * .7)); };
  addEventListener('scroll', dim, { passive: true }); dim();

  // 폭죽: 종이 조각, 사탕, 별
  const fx = $('#fx'), g = fx.getContext('2d'); let parts = [], on = false;
  const COL = ['#c91a12', '#f6eed2', '#8cc0b8', '#ffd36b', '#4f8a4a', '#fffbe9'];
  window.burst = (x, y, n = 120, power = 1) => {
    if (calm) return;
    if (!on) { fx.width = innerWidth; fx.height = innerHeight; }
    for (let i = 0; i < n; i++) {
      const a = rnd(0, 6.283), v = rnd(120, 900) * power;
      parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 220 * power, a: rnd(0, 6), va: rnd(-9, 9), s: rnd(6, 20) * (power < .6 ? .7 : 1), k: i % 5, c: COL[i % 6], l: rnd(1.1, 2.4) });
    }
    if (!on) { on = true; last2 = performance.now(); requestAnimationFrame(tick); }
  };
  let last2 = 0;
  const tick = t => {
    const real = (t - last2) / 1000, dt = Math.min(.04, real); last2 = t; g.clearRect(0, 0, fx.width, fx.height);
    parts = parts.filter(p => (p.l -= real) > 0);
    for (const p of parts) {
      p.vx *= 1 - 1.9 * dt; p.vy = p.vy * (1 - 1.5 * dt) + 620 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt;
      g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.globalAlpha = Math.min(1, p.l * 2.5); g.fillStyle = p.c; g.strokeStyle = '#1b1020'; g.lineWidth = 2; g.lineJoin = 'round';
      const s = p.s; g.beginPath();
      if (p.k === 0) { g.moveTo(-s, -s * .5); g.lineTo(s, -s * .8); g.lineTo(s * .4, s); g.closePath(); }
      else if (p.k === 1) { g.rect(-s * .8, -s * .3, s * 1.6, s * .6); }
      else if (p.k === 2) { for (let i = 0; i < 10; i++) { const r = i % 2 ? s * .4 : s * .9, q = i * .628; g.lineTo(Math.cos(q) * r, Math.sin(q) * r); } g.closePath(); }
      else if (p.k === 3) { g.moveTo(-s * .5, 0); g.lineTo(-s * 1.2, -s * .5); g.lineTo(-s * 1.2, s * .5); g.lineTo(s * 1.2, -s * .5); g.lineTo(s * 1.2, s * .5); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.arc(0, 0, s * .6, 0, 7); }
      else g.arc(0, 0, s * .4, 0, 7);
      g.fill(); g.stroke(); g.restore();
    }
    if (parts.length) requestAnimationFrame(tick); else { on = false; g.clearRect(0, 0, fx.width, fx.height); }
  };
}
