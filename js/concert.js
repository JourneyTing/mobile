// ---------- 콘서트 티켓 버전 ----------
(() => {
  const C = CONFIG, [d, Y, Mo, D] = weddingDay(), p2 = n => String(n).padStart(2, '0');
  const dot = `${Y}.${p2(Mo + 1)}.${p2(D)}`, wk = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'][d.getDay()];
  const hm = `${p2(d.getHours())}:${p2(d.getMinutes())}`;
  const sec = (id, en, ko, body) => `<section id="${id}"><p class="en">${en}</p><h2>${ko}</h2>${body}</section>`;
  // 티켓 QR 무늬 (장식용, 날짜로 고정된 무늬)
  let s = Y * 10000 + (Mo + 1) * 100 + D;
  const qr = Array.from({ length: 121 }, (_, i) => {
    const r = i / 11 | 0, c = i % 11, eye = (r < 3 && c < 3) || (r < 3 && c > 7) || (r > 7 && c < 3);
    s = (s * 16807) % 2147483647;
    return `<i class="${eye || s % 2 ? 'on' : ''}"></i>`;
  }).join('');

  $('app').innerHTML = `
    <header class="stage">
      <div class="beams"><i></i><i></i><i></i><i></i></div>
      <p class="live"><span></span>LIVE</p>
      <p class="tour">THE WEDDING LIVE ${Y}</p>
      <h1><span>${C.groom}</span><b>×</b><span>${C.bride}</span></h1>
      <p class="sub">첫 번째 단독 콘서트</p>
      <p class="date">${dot} ${wk} ${hm}</p>
      <p class="hall">${C.venue}</p>
      <div class="crowd" aria-hidden="true">${'<i></i>'.repeat(18)}</div>
    </header>

    <div class="stick-wrap">
      <button class="stick" id="stick" aria-pressed="false"><i></i><span>응원봉 켜기</span></button>
    </div>

    ${sec('about', 'ABOUT THE SHOW', '공연 소개', `
      <p class="msg">${C.message}</p>
      <p class="parents">${C.groomParents}의 ${C.groomRel} <b>${C.groom.slice(1)}</b><br>${C.brideParents}의 ${C.brideRel} <b>${C.bride.slice(1)}</b></p>`)}

    ${sec('ticket', 'TICKET', '입장권', `
      <div class="ticket">
        <div class="tmain">
          <p class="tk">THE WEDDING LIVE</p>
          <p class="tt">${C.groom} × ${C.bride}</p>
          <dl>
            <div><dt>DATE</dt><dd>${dot} (${wk})</dd></div><div><dt>TIME</dt><dd>${hm}</dd></div>
            <div class="w"><dt>VENUE</dt><dd>${C.venue}</dd></div>
            <div><dt>ZONE</dt><dd>VIP 하객석</dd></div><div><dt>SEAT</dt><dd>자유석</dd></div>
          </dl>
        </div>
        <div class="tside"><div class="qr">${qr}</div><b>${ddayText()}</b></div>
      </div>
      <p class="when">${whenText()}</p>
      ${calHTML()}`)}

    ${sec('setlist', 'SET LIST', '세트리스트', `<ol class="setlist">${C.setlist.map((x, i) =>
      `<li${/^ENCORE/i.test(x) ? ' class="encore"' : ''}><b>${p2(i + 1)}</b>${x}</li>`).join('')}</ol>`)}
    ${sec('photo', 'PHOTO BOOK', '포토북', galleryHTML())}
    ${sec('venue', 'VENUE', '공연장 안내', mapHTML())}
    ${sec('rsvp-sec', 'RESERVATION', '예매하기', `<p class="note">참석 여부를 알려주시면 자리를 준비해둘게요</p>${rsvpHTML('예매 확정하기')}`)}
    ${sec('contact', 'CONTACT', '문의', contactsHTML())}
    ${sec('support', 'SUPPORT', '마음 전하실 곳', accountsHTML())}
    ${sec('letter', 'FAN LETTER', '팬레터', gbHTML('팬레터 보내기', '두 사람에게 팬레터를 남겨주세요'))}

    <footer>
      <p class="thx">THANK YOU<br>FOR BEING OUR FAN</p>
      <button class="btn" id="share">공연 소식 공유하기</button>
    </footer>`;
  bindCard();

  // 응원봉: 누르면 화면 전체가 펄레드로 물듦
  $('stick').onclick = () => {
    const on = document.body.classList.toggle('glow');
    $('stick').setAttribute('aria-pressed', on);
    $('stick').querySelector('span').textContent = on ? '응원봉 끄기' : '응원봉 켜기';
    if (on && navigator.vibrate) navigator.vibrate(30);
  };
})();
