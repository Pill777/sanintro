// 편지 → 펑 → 빚 고지서 → 사이트 입장, 그리고 메뉴와 음악 버튼
{
  const intro = $('#intro'), letter = $('#letter'), bill = $('#bill'), rest = [$('#bar'), $('#main'), $('#foot')];
  const wait = ms => new Promise(r => setTimeout(r, calm ? Math.min(ms, 60) : ms));
  let ready = false, busy = false;

  const paint = () => { const b = $('#sound'); b.setAttribute('aria-pressed', Sound.on); $('span', b).textContent = Sound.on ? '음악 끄기' : '음악 켜기'; };
  $('#sound').onclick = () => { Sound.set(!Sound.on); paint(); };

  const enter = () => { document.body.classList.remove('locked'); rest.forEach(e => { e.inert = false; }); intro.hidden = true; };

  letter.onclick = async () => {
    if (busy) return; busy = true;
    Sound.fx('tap'); intro.dataset.step = 'shake';
    await wait(650);
    const r = letter.getBoundingClientRect();
    Sound.fx('boom'); intro.dataset.step = 'boom'; $('#flash').className = 'pop';
    burst(r.left + r.width / 2, r.top + r.height / 2, 190, 1.15);
    await wait(180);
    letter.hidden = true; $('#letterHint').hidden = true; bill.hidden = false; intro.dataset.step = 'bill';
    await wait(780);
    Sound.fx('stamp'); bill.classList.add('stamped'); bill.focus({ preventScroll: true });
    await wait(450);
    ready = true; busy = false;
  };

  // 고지서가 뜬 뒤에는 화면 어디를 눌러도 들어간다
  intro.addEventListener('click', async e => {
    if (!ready || busy) return; busy = true; ready = false;
    Sound.fx('whoosh'); Sound.set(true); paint();
    intro.dataset.step = 'leave'; $('#flash').className = 'snowy';
    await wait(620);
    scrollTo(0, 0); enter(); document.body.classList.add('arrive');
    await wait(1300);
    $('#flash').className = ''; busy = false;
  });

  $('#again').onclick = () => {
    Sound.set(false); paint(); scrollTo({ top: 0, behavior: 'instant' });
    document.body.classList.add('locked'); document.body.classList.remove('arrive'); rest.forEach(e => { e.inert = true; });
    intro.hidden = false; intro.dataset.step = 'letter'; letter.hidden = false; $('#letterHint').hidden = false; bill.hidden = true; bill.classList.remove('stamped');
    $('#flash').className = ''; ready = busy = false; letter.focus({ preventScroll: true });
  };

  // 메뉴는 주소를 바꾸지 않는다: 새로고침하면 다시 편지부터
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    e.preventDefault(); $(a.getAttribute('href')).scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  });

  // 주소 끝에 #robit 등을 붙여 온 사람은 인트로를 건너뛴다
  const go = ['#world', '#pay', '#people', '#robit'].find(h => h === location.hash);
  if (go) { enter(); requestAnimationFrame(() => $(go).scrollIntoView()); }

  // 산타타 놀리기
  const lines = ['“자, 잠깐! 산타 지금 안 당황했어!”', '“산타는 절대 안 봐줘! 대신 내기는 받아 줄게!”', '“귀신 얘기는 반칙이야! 산타 진짜 화낼 거야!”', '“이번엔 산타가 이겨! 사탕 걸고 한 판 더!”', '“샐러드? 그건 로빗 거야! 산타는 안 먹어!”', '“선물값은 꼭 받을 거야! 산타는 다 적어 놨어!”'];
  let n = 1;
  $('#face').onclick = () => {
    const i = (n++ - 1) % lines.length; $('#quote').textContent = lines[i];
    $('#face').classList.toggle('red', i % 2 === 0); Sound.fx('pop');
  };
}
