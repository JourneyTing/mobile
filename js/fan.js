// ---------- 덕질 버전: 성덕 신부의 웨딩 앨범 ----------
(() => {
  const C = CONFIG, F = C.fan, P = C.photos, [d, Y, Mo, D] = weddingDay(), p2 = n => String(n).padStart(2, '0');
  const wk = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'][d.getDay()], hm = `${p2(d.getHours())}:${p2(d.getMinutes())}`;
  const br = s => s.replace(/\n/g, '<br>');
  const sec = (en, ko, body, cls = '') => `<section class="${cls}"><p class="en">${en}</p><h2>${ko}</h2>${body}</section>`;
  // 사진이 없으면 이름이 적힌 임시 포카
  const face = (i, label, tone) => P[i] ? `<img src="${P[i]}" alt="${label}">` : `<div class="ph-fake t${tone}"><span>${label}</span></div>`;
  const POOL = [ // 랜덤 포카: [등급, 확률, 사진 번호, 이름]
    ['N', .5, 0, `${C.groom} 단독 포카`], ['R', .35, 1, `${C.bride} 단독 포카`], ['SSR', .15, 2, '투샷 포카'],
  ];
  const profile = (pos, name, stats, tone) => `<div class="prof t${tone}"><p class="pos">${pos}</p><p class="nm">${name}</p>
    <dl>${stats.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></div>`;
  const cards = (P.length ? P : Array(6).fill('')).map((_, i) => `<div class="pc holo" data-n="${i}" tabindex="0">
    <div class="front">${face(i, `PHOTOCARD ${i + 1}`, i % 3)}<i class="shine"></i></div>
    <div class="back"><b>${p2(i + 1)}</b><span>To. 하객님<br>와주셔서 고마워요 ♥</span>${P[i] ? `<button class="btn sm" data-big="${i}">크게 보기</button>` : ''}</div></div>`).join('');

  document.body.classList.add('locked'); // 개봉 전에는 스크롤 잠금
  document.querySelector('.a-ko').innerHTML = br(F.title);
  $('app').innerHTML = `
    <header class="hero">
      <div class="h-top"><span>Wedding Album</span><span>Vol. 01</span></div>
      <div class="h-mid"><p class="h-script">The Wedding</p><h1>${br(F.title)}</h1></div>
      <dl class="h-meta">
        <dt>Artist</dt><dd>${C.groom} <i>&amp;</i> ${C.bride}</dd>
        <dt>Release</dt><dd>${Y}. ${p2(Mo + 1)}. ${p2(D)} ${wk} ${hm}</dd>
        <dt>Venue</dt><dd>${C.venue}</dd>
      </dl>
      <div class="h-foot"><span class="dday">${ddayText()}</span><button class="perk" id="perk">입장 특전 포토카드 받기 →</button></div>
    </header>

    ${sec('INTRO', '초대합니다', `<p class="msg">${C.message}</p>
      <p class="parents">${C.groomParents}의 ${C.groomRel} <b>${C.groom.slice(1)}</b><br>${C.brideParents}의 ${C.brideRel} <b>${C.bride.slice(1)}</b></p>`)}
    ${sec('PROFILE', '멤버 프로필', `<div class="profs">
      ${profile('신부 · 성덕', C.bride, F.bride, 1)}${profile('신랑 · 신부 전담 매니저', C.groom, F.groom, 0)}</div>`, 'soft')}
    ${sec('DISCOGRAPHY', '우리의 발매 이력', `<ol class="disco">${C.milestones.map(([dt, ev], i, a) =>
      `<li class="${i === a.length - 1 ? 'now' : ''}"><span class="yr">${dt}</span><span class="ty">${i === 0 ? 'Debut' : i === a.length - 1 ? 'Full Album' : 'Single'}</span><b>${ev}</b></li>`).join('')}</ol>`)}
    ${sec('TRACK LIST', '식순', `<ol class="tracks">${F.tracks.map((t, i) =>
      `<li class="${/TITLE/.test(t) ? 'title' : ''}"><b>${p2(i + 1)}</b><span>${t.replace('★TITLE', '<em>TITLE</em>')}</span></li>`).join('')}</ol>`)}
    ${sec('PHOTOCARD', '포카 컬렉션', `<p class="note">카드를 탭하면 뒷면이 보여요</p><div class="pcs">${cards}</div>
      ${P.length ? '' : '<p class="note">config.js의 photos에 사진을 넣으면 포카가 돼요</p>'}`)}
    ${sec('SCHEDULE', '발매 일정', `<p class="when">${whenText()}</p>${calHTML()}<p class="dd">${ddayText()}</p>`)}
    ${sec('LOCATION', '공연장 안내', mapHTML())}
    ${sec('TICKETING', '피켓팅', `<div class="queue"><span>대기 인원 <b>0</b>명</span><span>예상 대기 <b>0초</b></span><span>당신은 <b>VIP</b></span></div>
      <p class="note">피켓팅 걱정 없어요. 참석 여부만 알려주세요</p>${rsvpHTML('피켓팅 성공하기')}`, 'soft')}
    ${sec('ADMISSION', '입장 티켓', `<p class="note">이름을 넣으면 나만의 입장 티켓이 발권돼요</p>
      <div class="form"><input id="tkName" maxlength="10" placeholder="이름" autocomplete="name"><canvas class="tk" id="tk" role="img" aria-label="입장 티켓"></canvas>
      <button class="btn" id="tkSave">티켓 이미지 저장</button></div>`)}
    ${sec('CONTACT', '문의하기', contactsHTML())}
    ${sec('SUPPORT', '서포트', accountsHTML())}
    ${sec('FAN LETTER', '팬레터', gbHTML('팬레터 보내기', '두 사람에게 팬레터를 남겨주세요'))}

    <footer><p class="forever">탈덕 불가 · 평생 활동 예정</p>
      <div class="row"><button class="btn" id="share">청첩장 영업하기</button><button class="btn ghost" id="repull">포카 다시 뽑기</button></div></footer>`;
  bindCard();

  // 하객 입장 티켓: 캔버스에 그려서 그대로 이미지로 저장
  const T = $('tk'), tc = T.getContext('2d');
  function ticket() {
    const name = $('tkName').value.trim() || '소중한 하객', W = 600, H = 940, PAPER = '#f5f1ea', DIM = 'rgba(245,241,234,.55)', RED = '#e2697c';
    let h = 7; for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    T.width = W * 2; T.height = H * 2; tc.setTransform(2, 0, 0, 2, 0, 0);
    const t = (s, x, y, font, color, align = 'left', ls = '0px') => { tc.font = font; tc.fillStyle = color; tc.textAlign = align; tc.letterSpacing = ls; tc.fillText(s, x, y); };
    const line = (y, x0 = 40, x1 = W - 40) => { tc.fillStyle = 'rgba(245,241,234,.2)'; tc.fillRect(x0, y, x1 - x0, 1); };
    tc.fillStyle = '#0e0c0c'; tc.fillRect(0, 0, W, H);
    t('WEDDING ALBUM · VOL. 01', 40, 62, '500 11px "Noto Sans KR"', DIM, 'left', '3px');
    t('ADMIT ONE', W - 40, 62, '500 11px "Noto Sans KR"', RED, 'right', '3px');
    t('The Wedding', 36, 230, 'italic 400 92px "Cormorant Garamond"', PAPER);
    tc.fillStyle = RED; tc.fillRect(40, 270, 30, 1.5);
    F.title.split(/\n/).forEach((s, i) => t(s, 40, 318 + i * 42, '300 27px "Noto Serif KR"', PAPER));
    line(420); line(505); line(590);
    [['Date', `${Y}. ${p2(Mo + 1)}. ${p2(D)} ${wk}`, 40, 420], ['Time', hm, 340, 420], ['Venue', C.venue, 40, 505], ['Seat', '전석 VIP', 340, 505]].forEach(([k, v, x, y]) => {
      t(k, x, y + 30, 'italic 400 17px "Cormorant Garamond"', DIM); t(v, x, y + 64, '400 19px "Noto Sans KR"', PAPER); });
    tc.setLineDash([5, 7]); tc.strokeStyle = 'rgba(245,241,234,.35)'; tc.beginPath(); tc.moveTo(34, 640); tc.lineTo(W - 34, 640); tc.stroke(); tc.setLineDash([]);
    tc.fillStyle = PAPER; for (const x of [0, W]) { tc.beginPath(); tc.arc(x, 640, 18, 0, Math.PI * 2); tc.fill(); } // 절취선 홈
    t('Guest', 40, 700, 'italic 400 17px "Cormorant Garamond"', DIM);
    t(`No. ${Y}${p2(Mo + 1)}${p2(D)}-${String(h % 10000).padStart(4, '0')}`, W - 40, 700, 'italic 400 17px "Cormorant Garamond"', DIM, 'right');
    t(`${name} 님`, 40, 752, '500 36px "Noto Serif KR"', PAPER);
    tc.fillStyle = 'rgba(245,241,234,.85)'; // 이름으로 정해지는 바코드
    for (let x = 40, r = h; x < W - 40;) { r = (r * 1103515245 + 12345) >>> 0; const bw = 1 + (r >>> 8) % 3; tc.fillRect(x, 792, bw, 64); x += bw + 1 + (r >>> 12) % 4; }
    t('탈덕 불가 · 평생 유효', W / 2, 900, '400 12px "Noto Sans KR"', 'rgba(245,241,234,.4)', 'center', '2px');
  }
  const drawTicket = () => { const n = $('tkName').value;
    Promise.all(['italic 400 92px "Cormorant Garamond"', '300 27px "Noto Serif KR"', '500 36px "Noto Serif KR"', '400 19px "Noto Sans KR"', '500 11px "Noto Sans KR"']
      .map(f => document.fonts.load(f, F.title + n + C.venue + '전석탈덕불가평생유효님하객소중한'))).catch(() => {}).then(ticket); };
  $('tkName').addEventListener('input', drawTicket); drawTicket();
  $('tkSave').onclick = () => T.toBlob(async b => {
    const f = new File([b], 'wedding-ticket.png', { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [f] })) { try { return await navigator.share({ files: [f] }); } catch (e) { if (e.name === 'AbortError') return; } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = f.name; a.click();
  });

  // 포카: 기울이면 반짝, 탭하면 뒤집기
  for (const c of document.querySelectorAll('.holo')) {
    c.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
      c.style.setProperty('--rx', (y - .5) * -16 + 'deg'); c.style.setProperty('--ry', (x - .5) * 16 + 'deg');
    });
    c.addEventListener('pointerleave', () => { c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); });
    c.addEventListener('click', e => { if (e.target.closest('[data-big]')) return lbShow(+e.target.closest('[data-big]').dataset.big); c.classList.toggle('flip'); });
    c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.classList.toggle('flip'); } });
  }

  // 앨범 언박싱 + 랜덤 포카
  const U = $('unbox'), pc = $('pc');
  function roll() {
    let r = Math.random(), k = 0; while (k < POOL.length - 1 && (r -= POOL[k][1]) > 0) k++;
    const [rank, , i, name] = POOL[k];
    pc.classList.remove('flip-in'); void pc.offsetWidth;
    pc.querySelector('.front').innerHTML = face(i, name, i) + '<i class="shine"></i>';
    pc.className = `pc big r-${rank} flip-in`;
    $('rare').textContent = rank === 'SSR' ? '✨ SSR 당첨! ✨' : rank === 'R' ? 'R 등급' : 'N 등급';
    $('rare').className = `rare r-${rank}`;
    $('pcName').textContent = name;
    if (navigator.vibrate && rank === 'SSR') navigator.vibrate([40, 40, 80]);
  }
  $('album').onclick = () => {
    if (U.classList.contains('opened')) return;
    U.classList.add('opened'); $('hint').hidden = true;
    setTimeout(() => { $('pull').hidden = false; roll(); }, 750);
  };
  $('again').onclick = roll;
  $('enter').onclick = () => { U.classList.add('gone'); document.body.classList.remove('locked'); setTimeout(() => { U.hidden = true; }, 500); };
  // 입장 특전: 앨범을 새로 열어 포카 뽑기
  const perk = () => {
    U.hidden = false; U.classList.remove('gone', 'opened'); $('pull').hidden = true; $('hint').hidden = false;
    document.body.classList.add('locked');
  };
  $('perk').onclick = perk; $('repull').onclick = perk;

})();
