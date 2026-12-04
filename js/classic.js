// ---------- 어른용: 큰 글씨 · 종이 청첩장 같은 격식 ----------
(() => {
  const C = CONFIG, P = C.photos, [d, Y, Mo, D] = weddingDay(), p2 = n => String(n).padStart(2, '0');
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const left = Math.round((new Date(Y, Mo, D) - today) / 864e5);
  const wk = '일월화수목금토'[d.getDay()] + '요일', h = d.getHours(), mi = d.getMinutes();
  const time = `${h < 12 ? '오전' : h === 12 ? '낮' : '오후'} ${h > 12 ? h - 12 : h}시${mi ? ` ${mi}분` : ''}`;
  const sec = (cap, title, body, cls = '') => `<section class="${cls}"><p class="cap">${cap}</p><h2>${title}</h2>${body}</section>`;
  $('app').innerHTML = `
    <header class="cover"><div class="frame">
      <p class="cap">WEDDING INVITATION</p>
      ${P[0] ? `<img class="main-ph" src="${P[0]}" alt="웨딩 사진">` : `<p class="num">${Y}<i></i>${p2(Mo + 1)}<i></i>${p2(D)}</p>`}
      <h1><span>${C.groom}</span><small>그리고</small><span>${C.bride}</span></h1>
      <p class="lead">저희 두 사람, 결혼합니다</p>
      <p class="when">${Mo + 1}월 ${D}일 ${wk} ${time}<br><b>${C.venue}</b></p>
    </div></header>
    ${sec('INVITATION', '초대합니다', `<div class="card"><p class="msg">${C.message}</p>
      <p class="parents">${C.groomParents}의 ${C.groomRel} <b>${C.groom}</b><br>${C.brideParents}의 ${C.brideRel} <b>${C.bride}</b></p></div>`)}
    ${sec('THE DAY', '예식 일시', `<p class="day">${Mo + 1}월 ${D}일</p><p class="big">${Y}년 ${wk} ${time}</p>
      <div class="card cal-card">${calHTML()}</div>
      <p class="dd">${left > 0 ? `결혼식까지 <b>${left}일</b> 남았습니다` : left === 0 ? '<b>오늘</b> 결혼합니다' : '저희 결혼했습니다'}</p>`, 'alt')}
    ${P.length ? sec('GALLERY', '사진', galleryHTML()) : ''}
    ${sec('LOCATION', '오시는 길', mapHTML())}
    ${sec('R.S.V.P.', '참석 여부', `<p class="note">식사 준비를 위해 알려주시면 감사하겠습니다</p>${rsvpHTML()}`, 'alt')}
    ${sec('CONTACT', '연락하기', contactsHTML())}
    ${sec('GIFT', '마음 전하실 곳', `<p class="note">참석이 어려우신 분들을 위해 적어두었습니다</p>${accountsHTML()}`, 'alt')}
    ${sec('GUESTBOOK', '축하 메시지', gbHTML('남기기', '축하의 말씀을 남겨주세요'))}
    <footer>
      <p class="thx">함께해 주셔서<br>진심으로 감사합니다</p>
      <p class="from">${C.groom} · ${C.bride} 올림</p>
      <div class="row"><button class="btn" id="share">청첩장 공유하기</button></div>
      <a class="other" href="fan.html">신부 덕질 버전 보기 →</a>
    </footer>`;
  bindCard();
})();
