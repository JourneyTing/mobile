// ---------- 비행기 탑승권 버전 ----------
(() => {
  const C = CONFIG, F = C.flight, [d, Y, Mo, D] = weddingDay(), p2 = n => String(n).padStart(2, '0');
  const hm = t => `${p2(t.getHours())}:${p2(t.getMinutes())}`;
  const board = new Date(d - 30 * 60e3); // 탑승 = 예식 30분 전
  const mon = d.toLocaleString('en', { month: 'short' }).toUpperCase();
  const no = `WD ${p2(Mo + 1)}${p2(D)}`;
  const sec = (icon, title, body) => `<section><h2><span>${icon}</span>${title}</h2>${body}</section>`;
  const cell = (k, v, cls = '') => `<div class="${cls}"><small>${k}</small><b>${v}</b></div>`;

  document.querySelector('#passport .who').textContent = `${C.groom} · ${C.bride}`;
  $('app').innerHTML = `
    <header class="hero">
      <p class="air">✈ WEDDING AIR</p>
      <h1>두 사람의 새로운 여정에<br>여러분을 초대합니다</h1>
      <div class="pass">
        <div class="top"><span>BOARDING PASS · 탑승권</span><span>${no}</span></div>
        <div class="route">
          <div><b>${F.from[0]}</b><small>${F.from[1]}</small></div>
          <div class="path"><i>✈</i></div>
          <div><b>${F.to[0]}</b><small>${F.to[1]}</small></div>
        </div>
        <div class="grid">
          ${cell('PASSENGER 탑승객', `${C.groom} · ${C.bride}`, 'wide')}
          ${cell('DATE 날짜', `${p2(D)} ${mon} ${Y}`)}
          ${cell('CLASS 등급', 'VIP')}
          ${cell('BOARDING 탑승', hm(board))}
          ${cell('DEPARTURE 출발', hm(d))}
          ${cell('GATE 게이트', C.venue, 'wide')}
          ${cell('SEAT 좌석', '하객석 · 자유석', 'wide')}
        </div>
        <div class="stub"><i class="barcode"></i><b>${ddayText()}</b></div>
      </div>
    </header>

    ${sec('📢', '기장 안내방송', `
      <p class="pa">승객 여러분, 안녕하십니까.<br>기장 <b>${C.groom}</b>, 부기장 <b>${C.bride}</b>입니다.</p>
      <p class="msg">${C.message}</p>
      <p class="parents">${C.groomParents}의 ${C.groomRel} <b>${C.groom.slice(1)}</b><br>${C.brideParents}의 ${C.brideRel} <b>${C.bride.slice(1)}</b></p>`)}
    ${sec('📷', '여행 앨범', galleryHTML())}
    ${sec('🗓', '운항 일정', `<p class="when">${whenText()}</p>${calHTML()}`)}
    ${sec('📍', '탑승 게이트 오시는 길', mapHTML())}
    ${sec('🎫', '탑승 수속', `<p class="note">참석 여부를 알려주시면 좌석을 준비해둘게요</p>${rsvpHTML('탑승 수속 완료하기')}`)}
    ${sec('🛎', '승무원 호출', contactsHTML())}
    ${sec('🎁', '마음 전하실 곳', accountsHTML())}
    ${sec('💌', '축하 메시지', gbHTML('보내기'))}

    <footer>
      <p>${F.to[1]}행 ${no}편에 탑승해 주셔서 감사합니다.<br>즐거운 여행 되세요!</p>
      <button class="btn" id="share">청첩장 공유하기</button>
    </footer>`;
  bindCard();

  // 여권 표지 넘기기
  const P = $('passport');
  const open = () => { if (P.classList.contains('open')) return; P.classList.add('open'); setTimeout(() => { P.remove(); document.body.classList.add('go'); }, 1100); };
  P.onclick = open;
  P.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } };
})();
