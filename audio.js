// 음원 파일 없이 브라우저가 직접 연주하는 캐롤풍 자작곡과 효과음
const Sound = (() => {
  let ac, music, sfx, wet, noise, timer, step = 0, next = 0, playing = false, wanted = false, sleepy = false;

  // [미디 음, 박자]  0은 쉼표
  const A = [[74,1],[71,.5],[72,.5],[74,1],[79,1], [76,1.5],[74,.5],[71,2], [72,.5],[74,.5],[76,1],[79,1],[76,1], [74,1.5],[72,.5],[69,2],
             [74,1],[71,.5],[72,.5],[74,1],[79,1], [83,1.5],[81,.5],[79,2], [76,.5],[78,.5],[79,1],[78,1],[81,1], [79,3],[0,1]];
  const B = [[76,1],[76,.5],[78,.5],[79,1],[76,1], [74,1],[71,1],[74,2], [72,1],[72,.5],[74,.5],[76,1],[72,1], [69,1],[72,.5],[71,.5],[69,2],
             [76,1],[76,.5],[78,.5],[79,1],[84,1], [83,1.5],[81,.5],[79,2], [81,.5],[79,.5],[76,1],[78,1],[81,1], [79,3],[0,1]];
  const CH = { G:[43,59,62,67], Em:[40,59,64,67], C:[48,60,64,67], D:[50,57,62,66], Am:[45,60,64,69] };
  const cA = 'G G Em Em C C D D G G Em Em C D G G'.split(' '), cB = 'C C G G Am Am D D C C G G Am D G G'.split(' ');
  const flat = m => { const o = {}; let t = 0; for (const [n, d] of m) { if (n) o[Math.round(t * 2)] = [n, d]; t += d; } return o; };
  const FORM = [[flat(A), cA], [flat(A), cA], [flat(B), cB], [flat(A), cA]];

  const init = () => {
    if (ac) return;
    ac = new (window.AudioContext || window.webkitAudioContext)();
    const out = ac.createDynamicsCompressor(); out.connect(ac.destination);
    music = ac.createGain(); music.gain.value = 0; music.connect(out);
    sfx = ac.createGain(); sfx.gain.value = .55; sfx.connect(out);
    noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const ir = ac.createBuffer(2, ac.sampleRate * 2.2, ac.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const b = ir.getChannelData(ch); for (let i = 0; i < b.length; i++) b[i] = (Math.random() * 2 - 1) * (1 - i / b.length) ** 3; }
    wet = ac.createConvolver(); wet.buffer = ir; const wg = ac.createGain(); wg.gain.value = .3; wet.connect(wg); wg.connect(music);
  };
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  const tone = (f, t, len, vol, type = 'sine', to = music, slide) => {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + len * .7);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(.0004, t + len);
    o.connect(g); g.connect(to); if (to === music) g.connect(wet); o.start(t); o.stop(t + len + .03);
  };
  const hiss = (t, len, vol, freq, type = 'bandpass', to = sfx, q = 1) => {
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; f.type = type; f.frequency.value = freq; f.Q.value = q;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0004, t + len); s.connect(f); f.connect(g); g.connect(to); s.start(t, Math.random() * .5); s.stop(t + len + .03);
  };
  const box = (m, t, len, v) => { const f = hz(m); tone(f, t, len, v); tone(f * 2, t, len * .6, v * .35); tone(f * 4.02, t, .18, v * .22); };

  const beat = t => {
    const part = FORM[(step / 64 | 0) % 4], i = step % 64, half = i % 2, spb = sleepy ? .42 : .235;
    const n = part[0][i], ch = CH[part[1][i / 4 | 0]];
    if (n) { box(n[0], t, Math.max(.9, n[1] * spb * 3.4), sleepy ? .1 : .15); if (!sleepy && (step / 64 | 0) % 4 === 3) box(n[0] + 12, t, .6, .035); }
    if (i % 4 === 0) tone(hz(ch[0]), t, 1.0, sleepy ? .1 : .17, 'triangle');
    if (sleepy) { if (!half) tone(hz(ch[1 + (i / 2 | 0) % 3]), t, 1.4, .045); }
    else {
      if (i % 4 === 2) for (const m of ch.slice(1)) tone(hz(m), t, .4, .04, 'triangle');
      hiss(t, half ? .05 : .1, half ? .018 : .045, 8200, 'highpass', music);
      if (!half) tone(5200, t, .09, .008);
    }
    step++; next += spb * (sleepy ? 1 : half ? .88 : 1.12);
  };
  const pump = () => { if (!playing) return; if (next < ac.currentTime) next = ac.currentTime + .06; while (next < ac.currentTime + .25) beat(next); };
  const sync = () => {
    if (!ac) return; const go = wanted && !document.hidden;
    if (go && !playing) { ac.resume(); playing = true; next = ac.currentTime + .08; timer = setInterval(pump, 70); }
    if (!go && playing) { playing = false; clearInterval(timer); }
    music.gain.cancelScheduledValues(ac.currentTime); music.gain.setTargetAtTime(go ? .75 : 0, ac.currentTime, go ? .5 : .12);
  };
  document.addEventListener('visibilitychange', sync);

  const FX = {
    tap: t => tone(1320, t, .5, .12, 'sine', sfx),
    pop: t => tone(420, t, .12, .22, 'sine', sfx, 880),
    boom: t => { hiss(t, .7, .9, 380, 'lowpass'); tone(150, t, .5, .7, 'sine', sfx, 40); [79, 83, 86, 91, 95, 98].forEach((m, i) => tone(hz(m), t + .08 + i * .06, .9, .13, 'sine', sfx)); },
    stamp: t => { tone(170, t, .16, .6, 'sine', sfx, 60); hiss(t, .06, .35, 900, 'lowpass'); },
    whoosh: t => { hiss(t, .9, .3, 1200, 'bandpass', sfx, .6); [98, 95, 91, 86, 91, 95, 98].forEach((m, i) => tone(hz(m), t + i * .07, .7, .07, 'sine', sfx)); },
    ming: t => { tone(760, t, .13, .2, 'triangle', sfx, 1180); tone(1180, t + .11, .26, .22, 'triangle', sfx, 940); },
    munch: t => { for (let i = 0; i < 3; i++) hiss(t + i * .26, .09, .4, 1500, 'bandpass', sfx, 1.4); },
    bubble: t => tone(rnd(500, 900), t, .09, .09, 'sine', sfx, rnd(1000, 1700)),
    water: t => hiss(t, 1.1, .22, 2600, 'bandpass', sfx, .5),
    foot: t => { tone(210, t, .07, .3, 'sine', sfx, 120); tone(210, t + .17, .07, .3, 'sine', sfx, 120); },
    roar: t => tone(150, t, .5, .22, 'sawtooth', sfx, 85),
    yay: t => [67, 71, 74, 79, 83, 86].forEach((m, i) => tone(hz(m), t + i * .09, .7, .14, 'sine', sfx)),
  };
  return {
    fx(n) { try { init(); if (ac.state !== 'running') ac.resume(); FX[n](ac.currentTime + .01); } catch (e) { /* 소리가 막힌 환경에서도 화면은 계속 동작 */ } },
    set(on) { wanted = on; try { init(); if (on) ac.resume(); sync(); } catch (e) { wanted = false; } return wanted; },
    get on() { return wanted; },
    lullaby(v) { if (sleepy !== v) { sleepy = v; step = Math.ceil(step / 64) * 64; } },
  };
})();
