// 로빗 키우기
{
  const K = '#1b1020', KEY = 'santa-debt-robit-v1';
  const ink = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;

  /* ---------- 그림 ---------- */
  const DIRT = [[104, 84], [196, 78], [150, 60], [118, 214], [182, 222], [92, 128], [206, 132]];
  const ball = (x, y, c, r = 8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${ink} stroke-width="3"/><path d="M${x - r * .4} ${y - r * .3}q${r * .3}${-r * .3} ${r * .5}${-r * .2}" stroke="#fff" stroke-width="2" fill="none"/>`;
  const fluff = (y, x0, x1, n, r) => { let s = ''; for (let i = 0; i <= n; i++) { const t = i / n; s += `<circle cx="${x0 + (x1 - x0) * t}" cy="${y + Math.sin(t * Math.PI) * 9}" r="${r}"/>`; } return `<g fill="#1b1020" stroke="#1b1020" stroke-width="7">${s}</g><g fill="#f4f1dd">${s}</g>`; };
  const antler = `<path d="M0 0C-4-18-16-26-18-44M-10-22C-20-22-26-26-28-34" fill="none" stroke="${K}" stroke-width="19" stroke-linecap="round"/><path d="M0 0C-4-18-16-26-18-44M-10-22C-20-22-26-26-28-34" fill="none" stroke="#5a3230" stroke-width="11" stroke-linecap="round"/>`;
  const ear = `<path d="M0 0C-20-30-62-34-76-18-72 10-34 28-4 20Z" fill="#b9733f" ${ink}/><path d="M-14 3C-28-14-50-18-62-12-54 4-32 14-14 12Z" fill="#f4a58d"/>`;
  const leg = (x, cls) => `<g class="${cls}"><path d="M${x - 11} 226V274Q${x} 280 ${x + 11} 274V226Z" fill="#c58148" ${ink}/><path d="M${x - 12} 268Q${x} 262 ${x + 12} 268L${x + 13} 284Q${x} 289 ${x - 13} 284Z" fill="#3a2026" ${ink}/></g>`;
  $('#act').innerHTML = `<svg id="fawn" data-face="open" viewBox="0 0 300 300" role="img" aria-label="아기 사슴 로빗">
    <ellipse cx="150" cy="284" rx="78" ry="11" fill="#1b1020" opacity=".28"/>
    <g class="tail"><path d="M198 206C222 190 236 200 232 214 226 226 208 224 196 220Z" fill="#b9733f" ${ink}/><path d="M212 208C224 202 230 208 227 215 222 220 212 218 206 215Z" fill="#fbf4dc"/></g>
    ${leg(112, 'hind')}${leg(188, 'hind')}
    <path class="coat" d="M96 184C84 214 90 244 104 252Q150 266 196 252C210 244 216 214 204 184Z" ${ink}/>
    <path d="M188 172C206 200 206 236 192 252 204 250 214 226 204 184Z" fill="#1b1020" opacity=".2"/>
    <path d="M100 212Q150 232 201 212" fill="none" stroke="#f0c04c" stroke-width="4"/>
    ${ball(114, 222, '#8fd0d6')}${ball(186, 222, '#ffd36b')}${ball(133, 238, '#6fb58a', 7)}${ball(168, 239, '#f6eed2', 7)}
    ${fluff(250, 100, 200, 7, 9)}
    ${leg(130, 'fore')}${leg(170, 'fore tapper')}
    ${fluff(182, 104, 196, 6, 12)}
    <g class="bell"><path d="M136 206Q136 190 150 190 164 190 164 206L168 212H132Z" fill="#f0c04c" ${ink}/><circle cx="150" cy="215" r="5" fill="${K}"/></g>
    <g class="head">
      <g class="antlers"><g transform="translate(120 54)">${antler}</g><g transform="translate(180 54) scale(-1 1)">${antler}</g></g>
      <g class="earL" transform="translate(92 88)">${ear}</g><g class="earR" transform="translate(208 88) scale(-1 1)">${ear}</g>
      <path d="M150 42C196 42 226 70 226 114 226 156 192 178 150 178 108 178 74 156 74 114 74 70 104 42 150 42Z" fill="#c98549" ${ink}/>
      <path d="M150 46C176 46 190 52 200 62 176 60 162 72 150 90 138 72 124 60 100 62 110 52 124 46 150 46Z" fill="#a9633a"/>
      <path d="M96 84C108 74 124 78 128 92 118 88 104 90 94 98ZM204 84C192 74 176 78 172 92 182 88 196 90 206 98Z" fill="#fbf0d2"/>
      <path d="M150 124C176 122 194 136 192 152 184 170 168 175 150 175 132 175 116 170 108 152 106 136 124 122 150 124Z" fill="#fbf0d2"/>
      <circle cx="96" cy="140" r="11" fill="#f2937c" opacity=".75"/><circle cx="204" cy="140" r="11" fill="#f2937c" opacity=".75"/>
      <g class="f open"><g fill="${K}"><ellipse cx="112" cy="114" rx="13" ry="16"/><ellipse cx="188" cy="114" rx="13" ry="16"/></g><path d="M112 124a8 6 0 0 0 9-6M188 124a8 6 0 0 0 9-6" stroke="#9a5a3a" stroke-width="4" fill="none"/><g fill="#fff"><circle cx="107" cy="107" r="5"/><circle cx="183" cy="107" r="5"/><circle cx="117" cy="119" r="2.4"/><circle cx="193" cy="119" r="2.4"/></g><path d="M99 104 89 99M99 111 88 110M201 104 211 99M201 111 212 110" ${ink}/></g>
      <g class="f happy" fill="none" ${ink} stroke-width="6"><path d="M99 118Q112 100 125 118M175 118Q188 100 201 118"/></g>
      <g class="f closed" fill="none" ${ink} stroke-width="5"><path d="M99 114Q112 126 125 114M175 114Q188 126 201 114"/></g>
      <g class="f sulk"><g fill="${K}"><path d="M100 112H126Q124 130 113 130 102 130 100 112ZM174 112H200Q198 130 187 130 176 130 174 112Z"/></g><path d="M96 106 126 114M204 106 174 114" ${ink} stroke-width="6"/></g>
      <path d="M137 134Q150 126 163 134 162 148 150 149 138 148 137 134Z" fill="${K}"/><path d="M143 134Q148 131 153 133" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path class="m shut" d="M138 160Q144 165 150 158 156 165 162 160" fill="none" ${ink}/><path class="m wide" d="M138 156Q150 160 162 156 162 173 150 173 138 173 138 156Z" fill="#c9443c" ${ink}/><path class="m pout" d="M142 164Q150 156 158 164" fill="none" ${ink}/>
    </g>
    <g class="dirt">${DIRT.map(([x, y], i) => `<path data-i="${i}" transform="translate(${x} ${y}) rotate(${i * 50})" d="M-15 2C-18-8-6-16 4-12 16-14 20-2 14 6 10 16-2 12-8 12-14 12-16 8-15 2Z" fill="#5d4638" opacity=".9"/>`).join('')}</g>
    <g class="foam"></g>
    </svg>`;

  $('#room').innerHTML = `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <rect width="800" height="360" fill="#8c1628"/>${Array.from({ length: 13 }, (_, i) => `<path d="M${i * 66} 0V360" stroke="#741022" stroke-width="5"/>`).join('')}
    <path d="M0 352H800V500H0Z" fill="#b06a3b"/><path d="M0 352H800V368H0Z" fill="#5a2430" ${ink}/><path d="M0 405H800M0 452H800M150 368V405M420 368V405M660 368V405M80 405V452M560 405V452M300 452V500M700 452V500" stroke="#8a4a30" stroke-width="4"/>
    <g ${ink}><path d="M318 46H482V206H318Z" fill="#5b9ca2"/><path d="M322 50H478V130H322Z" fill="#23456f" stroke="none"/><path d="M320 170Q360 148 400 166 440 146 480 168V204H320Z" fill="#dcebe6" stroke-width="3"/><path d="M345 172 360 124 375 172ZM432 172 450 112 468 172Z" fill="#2f6a70" stroke-width="3"/><circle cx="442" cy="80" r="13" fill="#f6eed2" stroke="none"/>
    <path d="M308 36H492V216H308Z" fill="none" stroke="${K}" stroke-width="16"/><path d="M308 36H492V216H308Z" fill="none" stroke="#e8c48a" stroke-width="8"/><path d="M400 40V212" stroke="#e8c48a" stroke-width="7"/><path d="M298 214Q340 200 400 208 460 200 502 214 500 230 470 226 440 236 400 226 350 238 320 226 300 232 298 214Z" fill="#eef5ea"/></g>
    <g ${ink}><path d="M20 190H204V360H20Z" fill="#c9b69a"/><path d="M20 226H62M160 226H204M20 264H56M168 264H204M20 304H56M168 304H204M44 190V226M182 190V226" stroke="#93806c" stroke-width="3"/><path d="M58 360V258Q112 212 166 258V360Z" fill="#2b1422"/><path d="M8 170H216V194H8Z" fill="#5a2430"/>
    <path class="fire" d="M112 270C140 298 146 318 138 340 132 356 92 356 86 340 80 318 98 312 112 270Z" fill="#f28b2c"/><path class="fire" d="M112 304C126 320 128 332 122 344 116 352 106 352 102 344 96 332 104 326 112 304Z" fill="#ffd36b" stroke="none"/><path d="M80 344H146V358H80Z" fill="#7a4630"/>
    <path d="M38 192V228Q38 240 50 240H66Q74 230 62 226V192Z" fill="#c91a12"/><path d="M34 190H66V202H34Z" fill="#f4f1dd"/><path d="M160 192V228Q160 240 172 240H188Q196 230 184 226V192Z" fill="#4f8a4a"/><path d="M156 190H188V202H156Z" fill="#f4f1dd"/><path d="M96 170V146H122V170ZM150 170V136H168V170Z" fill="#f4f1dd"/><path d="M109 146V136M159 136V126" /></g>
    <g ${ink}><path d="M686 330H708V372H686Z" fill="#5a3230"/><path d="M697 60 746 150H726L770 226H742L790 316Q697 344 604 316L652 226H624L668 150H648Z" fill="#2f6a4c"/><path d="M697 60 746 150H726L770 226H742L790 316Q750 330 720 330 730 200 697 60Z" fill="#235540" stroke="none"/><path d="M656 164Q700 184 736 160M632 238Q700 264 762 232M612 306Q700 324 780 304" fill="none" stroke="#ffd36b"/><path d="M697 36 704 54 723 55 708 67 713 86 697 75 681 86 686 67 671 55 690 54Z" fill="#ffd36b"/></g>
    ${ball(686, 140, '#e2392c')}${ball(714, 206, '#8fd0d6')}${ball(660, 212, '#ffd36b')}${ball(690, 270, '#f6eed2')}${ball(742, 284, '#e2392c')}${ball(638, 288, '#8fd0d6')}
    <g ${ink}><path d="M596 344H650V396H596ZM656 356H728V402H656Z" fill="#8cc0b8"/><path d="M656 356H728V402H656Z" fill="#ffd36b"/><path d="M618 344H630V396H618ZM686 356H698V402H686Z" fill="#c91a12"/></g>
    <ellipse cx="400" cy="444" rx="222" ry="40" fill="#3c7f83" ${ink}/><ellipse cx="400" cy="442" rx="184" ry="29" fill="none" stroke="#f6eed2" stroke-width="5" stroke-dasharray="14 12"/></svg>`;

  const ICON = {
    carrot: `<svg viewBox="0 0 80 80" aria-hidden="true"><g ${ink}><path d="M44 26C40 10 48 6 52 14 58 2 68 8 62 18 74 16 74 28 60 30Z" fill="#4f8a4a"/><path d="M36 26C46 18 62 30 56 42 46 60 24 72 12 70 8 60 22 36 36 26Z" fill="#f28b2c"/><path d="M34 36 42 42M26 48 33 54" stroke-width="3"/></g></svg>`,
    salad: `<svg viewBox="0 0 80 80" aria-hidden="true"><g ${ink}><path d="M12 42C6 26 20 18 28 24 32 10 50 10 52 22 66 16 76 30 68 42Z" fill="#7dbb5c"/><circle cx="32" cy="34" r="8" fill="#e2392c"/><path d="M46 38 60 26" stroke="#f28b2c" stroke-width="7"/><path d="M8 42H72C72 60 58 70 40 70 22 70 8 60 8 42Z" fill="#f6eed2"/><path d="M14 52Q40 60 66 52" stroke="#8cc0b8" fill="none"/></g></svg>`,
    candy: `<svg viewBox="0 0 80 80" aria-hidden="true"><g ${ink}><path d="M24 40 6 28V54ZM56 40 74 26V52Z" fill="#8cc0b8"/><circle cx="40" cy="40" r="20" fill="#e2392c"/></g><path d="M40 22C52 28 52 36 40 40 28 44 28 52 40 58" stroke="#fffbe9" stroke-width="6" fill="none"/></svg>`,
    sponge: `<svg viewBox="0 0 80 80" aria-hidden="true"><g ${ink}><rect x="10" y="30" width="60" height="36" rx="9" fill="#ffd36b"/><circle cx="26" cy="46" r="3" fill="${K}"/><circle cx="44" cy="54" r="3" fill="${K}"/><circle cx="56" cy="42" r="3" fill="${K}"/><circle cx="24" cy="24" r="10" fill="#e4f4f4"/><circle cx="44" cy="18" r="12" fill="#fff"/><circle cx="60" cy="28" r="7" fill="#e4f4f4"/></g></svg>`,
    moon: `<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M50 10C22 12 14 48 36 64 50 72 66 66 70 54 48 58 36 34 50 10Z" fill="#f6eed2" ${ink}/><path d="M56 16H70L56 32H70" fill="none" ${ink}/></svg>`,
    hand: `<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M22 72C8 58 6 46 12 44 18 42 22 50 24 52V20C24 12 34 12 34 20V38 14C34 6 45 6 45 14V38 18C45 10 56 10 56 18V42 28C56 20 66 21 66 29V52C66 64 60 72 54 74Z" fill="#fbd9b0" ${ink}/></svg>`,
    sheep: `<svg viewBox="0 0 110 90" aria-hidden="true"><g ${ink}><path d="M36 62V82M52 64V84M68 64V84M80 60V80" stroke-width="8"/><path d="M22 54C8 50 10 34 22 34 20 18 38 12 46 20 54 8 72 10 74 22 90 20 96 36 86 44 92 58 76 68 66 60 58 72 42 70 38 62 30 68 20 62 22 54Z" fill="#fbf6e2"/><path d="M80 24C94 20 104 30 102 42 98 54 84 52 78 42Z" fill="#e6cfa6"/><path d="M80 28 70 24" stroke-width="7"/></g><circle cx="91" cy="36" r="3" fill="${K}"/></svg>`,
    tiger: `<svg viewBox="0 0 160 160" aria-hidden="true"><g ${ink}><circle cx="40" cy="40" r="19" fill="#f2a03c"/><circle cx="120" cy="40" r="19" fill="#f2a03c"/><path d="M80 24C126 24 144 54 142 90 138 128 112 142 80 142 48 142 22 128 18 90 16 54 34 24 80 24Z" fill="#f2a03c"/><path d="M80 28V50M64 30 68 46M96 30 92 46M20 78 40 82M22 98 40 96M140 78 120 82M138 98 120 96" stroke-width="7"/><path d="M80 92C104 88 116 104 106 118 98 130 88 128 80 122 72 128 62 130 54 118 44 104 56 88 80 92Z" fill="#fbf0d2"/><path d="M72 92H88L80 102Z" fill="${K}"/><path d="M80 102V110M66 112Q80 122 94 112" fill="none"/></g><circle cx="54" cy="74" r="8" fill="${K}"/><circle cx="106" cy="74" r="8" fill="${K}"/><path d="M42 60 64 66M118 60 96 66" stroke="${K}" stroke-width="6" stroke-linecap="round"/></svg>`,
    heart: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 35C4 24 3 6 13 6 18 6 20 11 20 13 20 11 22 6 27 6 37 6 36 24 20 35Z" fill="#e2392c" ${ink}/></svg>`,
    note: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3 24 16 37 20 24 24 20 37 16 24 3 20 16 16Z" fill="#ffd36b" ${ink} stroke-width="3"/></svg>`,
  };
  const label = { feed: ['carrot', '먹이기'], wash: ['sponge', '씻기기'], sleep: ['moon', '재우기'], petting: ['hand', '쓰다듬기'] };
  for (const b of $$('#tools button')) { const [i, t] = label[b.dataset.do]; b.innerHTML = ICON[i] + `<span>${t}</span>`; }
  $('#tray').innerHTML = [['carrot', '당근'], ['salad', '샐러드'], ['candy', '산타 사탕']].map(([k, t]) => `<button type="button" id="food-${k}" data-food="${k}">${ICON[k]}<span>${t}</span></button>`).join('');
  $('#tiger').innerHTML = ICON.tiger;

  /* ---------- 상태 ---------- */
  const STAT = [['food', '배부름'], ['clean', '깨끗함'], ['nap', '기운'], ['mood', '기분']];
  const COATS = [['#c91a12', '빨강', 0], ['#3f7f4c', '트리 초록', 4], ['#3a5fa0', '밤하늘', 8]];
  const fresh = () => ({ food: 45, clean: 35, nap: 40, mood: 60, st: { feed: 0, wash: 0, sleep: 0 }, coat: 0, done: false, at: Date.now() });
  let s = fresh();
  try {
    const o = JSON.parse(localStorage.getItem(KEY));
    if (o && o.st) { s = { ...s, ...o, st: { ...s.st, ...o.st } }; const h = Math.min(12, (Date.now() - (s.at || Date.now())) / 36e5); for (const [k] of STAT) s[k] = Math.max(12, s[k] - h * 5); }
  } catch (e) { /* 저장이 막혀 있으면 새로 시작 */ }
  const save = () => { s.at = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* 무시 */ } };
  const total = () => s.st.feed + s.st.wash + s.st.sleep;

  $('#stats').innerHTML = STAT.map(([k, t]) => `<div id="s-${k}"><span>${t}</span><b role="meter" aria-label="${t}" aria-valuemin="0" aria-valuemax="100"><i></i></b></div>`).join('');
  const stage = $('#stage'), fawn = $('#fawn'), act = $('#act'), tip = $('#tip'), say = $('#say');
  const render = () => {
    for (const [k] of STAT) { const e = $('#s-' + k); $('i', e).style.width = s[k] + '%'; $('b', e).setAttribute('aria-valuenow', Math.round(s[k])); e.classList.toggle('low', s[k] < 25); }
    const n = total(); $('#count').textContent = `${n} / 12`;
    $('#stamps').innerHTML = ['feed', 'wash', 'sleep'].map(k => `<div><span>${label[k][1]}</span>${[0, 1, 2, 3].map(i => `<i class="${i < s.st[k] ? 'on' : ''}">${ICON[label[k][0]]}</i>`).join('')}</div>`).join('');
    $('#coats').innerHTML = COATS.map(([c, t, need], i) => `<button type="button" id="coat-${i}" data-coat="${i}" aria-pressed="${s.coat === i}" ${n < need ? 'disabled' : ''}><i style="background:${c}"></i><span>${n < need ? `도장 ${need}개` : t}</span></button>`).join('');
    fawn.style.setProperty('--coat', COATS[s.coat][0]);
    $('#pet').style.setProperty('--grow', .84 + n * .0135); fawn.style.setProperty('--ant', .7 + n * .034);
    if (mode !== 'wash') $$('.dirt path', fawn).forEach((p, i) => { p.style.opacity = s.clean < 78 - i * 11 ? .85 : 0; });
  };

  /* ---------- 연출 ---------- */
  let mode = 'idle', busy = false, run = 0, sayT, faceT;
  const sleepMs = ms => new Promise(r => setTimeout(r, ms));
  const rest = () => mode === 'nap' ? 'closed' : s.mood < 25 ? 'sulk' : 'open';
  const face = (f, ms) => { clearTimeout(faceT); fawn.dataset.face = f; if (ms) faceT = setTimeout(() => { fawn.dataset.face = rest(); }, ms); };
  const talk = (t, ms = 1500) => { clearTimeout(sayT); say.textContent = t; say.className = 'on'; sayT = setTimeout(() => { say.className = ''; }, ms); };
  const ming = (t = '밍!', ms) => { talk(t, ms); Sound.fx('ming'); };
  const motion = async (c, ms) => { act.className = ''; void act.offsetWidth; act.className = c; await sleepMs(ms); if (act.className === c) act.className = ''; };
  const add = (k, v) => { s[k] = Math.max(0, Math.min(100, s[k] + v)); };
  const at = (x, y) => { const f = fawn.getBoundingClientRect(), r = stage.getBoundingClientRect(); return [f.left - r.left + x / 300 * f.width, f.top - r.top + y / 300 * f.height]; };
  const float = (icon, x, y, n = 1) => {
    for (let i = 0; i < n; i++) {
      const e = document.createElement('i'); e.innerHTML = ICON[icon]; e.style.cssText = `left:${x + rnd(-50, 50)}px;top:${y + rnd(-30, 20)}px;animation-delay:${i * 90}ms`;
      $('#bits').append(e); setTimeout(() => e.remove(), 1500 + i * 90);
    }
  };
  const LINES = {
    hi: ['로빗은 산타 보물이야! 살살 다뤄 줘!'], back: ['왔어? 로빗이 문 앞만 보고 있었어!'],
    carrot: ['역시 로빗은 당근이지!', '잘 먹는다! 산타가 다 뿌듯해!'], salad: ['저 풀을 왜 좋아하지? 산타는 이해 못 해!', '산타 몫까지 로빗이 다 먹어도 돼!'],
    candy: ['그건 산타 사탕이야! 내려놔!'], full: ['그만! 로빗 배가 빵빵해!'],
    wash: ['반짝반짝해! 산타보다 깨끗하잖아!', '방울까지 닦았어? 제법인데!'], sleep: ['쉿! 산타가 조용히 하랬지!', '자는 것도 귀여워! 산타가 졌어!'],
    pet: ['산타도 쓰다듬을래! 비켜 봐!', '꼬리 흔드는 거 봤어? 산타는 봤어!'], tiger: ['으악! 저 호랑이 인형 누가 놨어!'], shoo: ['휴! 산타는 하나도 안 무서웠어!'],
    unlock: ['도장 모았네! 새 털옷은 산타가 짠 거야!'], sulky: ['로빗 삐쳤다! 얼른 쓰다듬어 줘!'],
  };
  const boss = (k, red = false) => { const l = LINES[k]; $('#bossSay').textContent = l[Math.random() * l.length | 0]; $('#bossImg').src = red ? 'img/santa-fluster.png' : 'img/santa-smile.png'; };

  const stamp = async k => {
    const before = total(); if (s.st[k] < 4) s.st[k]++;
    const n = total(); render(); save();
    if (n === before) return;
    Sound.fx('stamp'); const el = $$('#stamps div')[['feed', 'wash', 'sleep'].indexOf(k)].querySelectorAll('i')[s.st[k] - 1]; el.classList.add('new');
    if (n === 4 || n === 8) boss('unlock');
    if (n === 12 && !s.done) {
      s.done = true; save(); await sleepMs(1600); Sound.fx('yay');
      $('#done').showModal(); burst(innerWidth / 2, innerHeight / 3, 130, .9);
    }
  };

  const setMode = m => {
    run++; mode = m; stage.dataset.mode = m; $('#tray').hidden = m !== 'feed'; $('#pen').innerHTML = ''; $('.foam', fawn).innerHTML = '';
    for (const b of $$('#tools button')) b.setAttribute('aria-pressed', b.dataset.do === m || (m === 'nap' && b.dataset.do === 'sleep'));
    tip.textContent = { idle: '로빗을 문질러 쓰다듬어 보세요', feed: '먹이를 로빗에게 끌어다 주거나 눌러 주세요', wash: '얼룩을 스펀지로 문질러 주세요', sleep: '울타리를 넘는 양을 눌러서 다섯 마리 세어 주세요', nap: '쉿, 로빗이 자고 있어요' }[m];
    Sound.lullaby(m === 'sleep' || m === 'nap'); face(rest()); render();
  };

  /* ---------- 먹이기 ---------- */
  const eat = async k => {
    if (busy) return; busy = true;
    if (k === 'candy') { add('mood', -10); face('sulk'); boss('candy', true); talk('흥!'); Sound.fx('foot'); render(); await motion('tap', 1300); face(rest()); busy = false; save(); return; }
    if (s.food >= 96) { face('sulk'); talk('…밍.'); boss('full'); await motion('no', 900); face(rest()); busy = false; return; }
    const my = run; boss(k); act.className = 'chew'; face('chew'); Sound.fx('munch');
    const [x, y] = at(150, 165), m = document.createElement('b'); m.className = 'bite'; m.innerHTML = ICON[k]; m.style.cssText = `left:${x}px;top:${y}px`; $('#bits').append(m);
    await sleepMs(1000); m.remove(); add('food', k === 'carrot' ? 24 : 20); add('mood', 8); add('clean', -5); render();
    face('happy', 1900); ming('밍!'); float('heart', x, y - 60, 4); await motion('spin', 1900);
    busy = false; await stamp('feed'); if (my === run && s.food >= 96) setMode('idle');
  };
  const mouthNear = (x, y) => { const f = fawn.getBoundingClientRect(); return x > f.left - 20 && x < f.right + 20 && y > f.top && y < f.bottom; };
  for (const b of $$('#tray button')) {
    let g, x0, y0, moved;
    const stop = () => { if (g) g.remove(); g = null; b.classList.remove('held'); };
    b.addEventListener('pointerdown', e => { if (busy) return; x0 = e.clientX; y0 = e.clientY; moved = false; b.setPointerCapture(e.pointerId); g = document.createElement('div'); g.className = 'ghost'; g.innerHTML = ICON[b.dataset.food]; g.hidden = true; document.body.append(g); });
    b.addEventListener('pointermove', e => { if (!g) return; if (Math.hypot(e.clientX - x0, e.clientY - y0) > 8) moved = true; if (moved) { g.hidden = false; b.classList.add('held'); g.style.left = e.clientX + 'px'; g.style.top = e.clientY + 'px'; } });
    b.addEventListener('pointerup', e => { if (!g) return; const hit = moved && mouthNear(e.clientX, e.clientY); stop(); if (hit) eat(b.dataset.food); });
    b.addEventListener('pointercancel', stop);
    b.addEventListener('click', () => { if (!moved) eat(b.dataset.food); moved = false; });
  }

  /* ---------- 씻기기 ---------- */
  let spots = [];
  const washStart = () => { setMode('wash'); spots = DIRT.map(([x, y]) => ({ x, y, hp: 100 })); $$('.dirt path', fawn).forEach(p => { p.style.opacity = .9; }); };
  const foam = (x, y) => { $('.foam', fawn).insertAdjacentHTML('beforeend', `<circle cx="${x + rnd(-20, 20)}" cy="${y + rnd(-16, 16)}" r="${rnd(6, 16)}" fill="#fff" stroke="#1b1020" stroke-width="2.5"/>`); };
  const scrub = async (i, amount) => {
    const p = spots[i]; if (p.hp <= 0 || busy) return; const was = p.hp; p.hp -= amount;
    if ((was / 25 | 0) !== (Math.max(0, p.hp) / 25 | 0)) { foam(p.x, p.y); Sound.fx('bubble'); }
    $$('.dirt path', fawn)[i].style.opacity = Math.max(0, p.hp / 110);
    if (!spots.every(q => q.hp <= 0)) return;
    busy = true; tip.textContent = '깨끗한 물로 헹구는 중'; Sound.fx('water'); face('closed');
    $('#pen').innerHTML = `<div class="rain">${Array.from({ length: 22 }, () => `<i style="left:${rnd(30, 70)}%;animation-delay:${rnd(0, .7).toFixed(2)}s"></i>`).join('')}</div>`;
    await sleepMs(1300); $('.foam', fawn).innerHTML = ''; $('#pen').innerHTML = '';
    s.clean = 100; add('mood', 6); boss('wash'); await motion('shake', 800);
    const [x, y] = at(150, 110); float('note', x, y, 6); face('happy', 1500); ming(); busy = false; setMode('idle'); face('happy', 1500); stamp('wash');
  };

  /* ---------- 재우기 ---------- */
  const sleepStart = async () => {
    setMode('sleep'); const my = run; let count = 0; $('#pen').innerHTML = '<div class="fence"></div><output id="sheepN">0마리</output>'; boss('sleep');
    const hop = () => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'sheep'; b.setAttribute('aria-label', '양 세기'); b.innerHTML = ICON.sheep;
      b.onclick = () => {
        if (b.disabled || my !== run) return; b.disabled = true; b.classList.add('got'); count++; Sound.fx('pop'); $('#sheepN').textContent = count + '마리';
        if (count >= 3) face('closed'); if (count === 5) nap(my);
      };
      $('#pen').append(b); setTimeout(() => b.remove(), 4300);
    };
    while (my === run && count < 5) { hop(); await sleepMs(1700); }
  };
  const nap = async my => {
    await sleepMs(700); if (my !== run) return;
    setMode('nap'); const me = run; busy = true; act.className = 'doze'; face('closed'); $('#pen').innerHTML = '<div class="zzz"><i>음</i><i>냐</i><i>밍</i></div>';
    for (let i = 0; i < 20; i++) { await sleepMs(260); add('nap', 5); render(); }
    add('nap', 100); add('mood', 8); busy = false; act.className = ''; if (me === run) setMode('idle'); face('happy', 1500); ming('밍~!'); motion('hop', 700); stamp('sleep');
  };

  /* ---------- 쓰다듬기 ---------- */
  let love = 0, petAt = 0;
  const stroke = v => {
    if (busy || mode !== 'idle') return; love += v; if (fawn.dataset.face !== 'happy') face('happy'); clearTimeout(faceT); faceT = setTimeout(() => face(rest()), 700); act.classList.add('wag'); clearTimeout(petAt); petAt = setTimeout(() => act.classList.remove('wag'), 700);
    if (love > 420) { love = 0; add('mood', 7); const [x, y] = at(150, 60); float('heart', x, y, 3); ming(); if (Math.random() < .5) boss('pet'); render(); save(); }
  };
  let px = null, py = null;
  stage.addEventListener('pointermove', e => {
    const d = px === null ? 0 : Math.min(60, Math.hypot(e.clientX - px, e.clientY - py)); px = e.clientX; py = e.clientY;
    const r = stage.getBoundingClientRect(); stage.style.setProperty('--mx', e.clientX - r.left + 'px'); stage.style.setProperty('--my', e.clientY - r.top + 'px');
    if (e.pointerType !== 'mouse' && !e.isPrimary) return;
    const f = fawn.getBoundingClientRect(), x = (e.clientX - f.left) / f.width * 300, y = (e.clientY - f.top) / f.height * 300;
    if (x < 40 || x > 260 || y < 10 || y > 280) return;
    if (mode === 'idle') stroke(d); if (mode === 'wash') spots.forEach((p, i) => { if (Math.hypot(p.x - x, p.y - y) < 36) scrub(i, d * .9); });
  });
  stage.addEventListener('pointerleave', () => { px = null; });
  stage.addEventListener('pointerdown', e => { px = e.clientX; py = e.clientY; });
  $('#pet').addEventListener('click', () => stroke(140));

  $('#tools').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset.do;
    if (busy) return;
    Sound.fx('tap');
    if (d === 'petting') { if (mode !== 'idle') setMode('idle'); stroke(230); const [x, y] = at(150, 60); float('heart', x, y, 1); return; }
    // 키보드만으로도 할 수 있게: 씻기기 버튼을 다시 누르면 얼룩 하나를 닦는다
    if (d === 'wash' && mode === 'wash') { const i = spots.findIndex(p => p.hp > 0); if (i >= 0) scrub(i, 100); return; }
    if (d === mode) { setMode('idle'); return; }
    if (d === 'feed') setMode('feed'); if (d === 'wash') washStart(); if (d === 'sleep') sleepStart();
  });
  $('#coats').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.disabled) return; s.coat = +b.dataset.coat; render(); save(); $('#coat-' + s.coat).focus(); if (!busy && mode === 'idle') { face('happy', 1400); ming(); motion('spin', 1900); } });

  /* ---------- 호랑이 인형과 시간의 흐름 ---------- */
  let seen = false, tigerIn = 40;
  const watch = new IntersectionObserver(es => { seen = es[0].isIntersecting; }, { threshold: .3 }); watch.observe(stage);
  const tiger = $('#tiger'); let tigerT;
  const tigerCome = () => { tiger.hidden = false; act.className = 'scared'; face('closed'); talk('밍…!', 2500); Sound.fx('roar'); boss('tiger', true); tip.textContent = '호랑이 인형을 눌러서 치워 주세요'; tigerT = setTimeout(() => tigerGo(false), 11000); };
  const tigerGo = ok => {
    clearTimeout(tigerT); if (tiger.hidden) return; tiger.hidden = true; act.className = ''; tigerIn = rnd(50, 90); add('mood', ok ? 12 : -8);
    if (ok) { const r = tiger.parentElement.getBoundingClientRect(); burst(r.right - 70, r.top + r.height * .62, 26, .45); Sound.fx('pop'); boss('shoo'); face('happy', 1500); ming(); motion('hop', 700); } else face(rest());
    if (mode === 'idle') tip.textContent = '로빗을 문질러 쓰다듬어 보세요'; render(); save();
  };
  tiger.onclick = () => tigerGo(true);
  setInterval(() => {
    if (document.hidden || !seen || busy || $('#main').inert) return;
    add('food', -.35); add('clean', -.25); add('nap', -.25); add('mood', -.2); render();
    if (mode === 'idle' && tiger.hidden) {
      if ((tigerIn -= 1) <= 0) { tigerCome(); return; }
      if (s.mood < 25 && Math.random() < .12) { face('sulk'); Sound.fx('foot'); talk('…밍.'); boss('sulky'); motion('tap', 1300); }
      else if (!act.className && Math.random() < .05) motion('hop', 700);
    }
  }, 1000);
  setInterval(() => { if (seen && !document.hidden) save(); }, 15000);

  // 호랑이가 나와 있을 때 다른 돌봄을 시작하면 호랑이는 물러난다
  $('#tools').addEventListener('click', () => { if (!tiger.hidden && mode !== 'idle') { clearTimeout(tigerT); tiger.hidden = true; act.className = ''; tigerIn = 60; } });

  $('#keep').onclick = () => $('#done').close();
  $('#reset').onclick = () => { s.st = { feed: 0, wash: 0, sleep: 0 }; s.done = false; s.coat = 0; save(); render(); $('#done').close(); };

  const known = total() > 0; setMode('idle'); boss(known ? 'back' : 'hi');
}
