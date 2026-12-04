// ---------- 신문 호외 버전 ----------
(() => {
  const C = CONFIG, [d, Y, Mo, D] = weddingDay(), photo = C.photos[0];
  const wk = '일월화수목금토'[d.getDay()];
  const first = C.message.split('\n').filter(Boolean).slice(0, 2).join(' ');
  const page = (n, title, body, cls = '') => `<section class="${cls}"><p class="pg"><b>${n}면</b>${title}</p>${body}</section>`;

  $('app').innerHTML = `
    <article class="front">
      <header class="mast">
        <span class="ear red">號外</span>
        <h1>웨딩일보</h1>
        <span class="ear">${ddayText()}</span>
      </header>
      <p class="dateline"><span>${Y}년 ${Mo + 1}월 ${D}일 ${wk}요일</span><span>제1호</span><span>값: 축하 한마디</span></p>
      <p class="kicker">[단독] 양가 공식 발표</p>
      <h2 class="headline">${C.groom}·${C.bride}<br>결혼 전격 발표</h2>
      <p class="deck">“${first}”</p>
      <figure class="photo${photo ? '' : ' empty'}">
        ${photo ? `<img src="${photo}" alt="두 사람 사진">` : '<span>보도 사진</span>'}
        <figcaption>▲ 결혼을 앞둔 ${C.groom}·${C.bride} 씨. 사진=본인 제공</figcaption>
      </figure>
      <div class="cols">
        <p class="lead"><b>【서울=웨딩일보】</b> 신랑 ${C.groom} 씨와 신부 ${C.bride} 씨가 ${whenText()} ${C.venue}에서 백년가약을 맺는다고 양가가 밝혔다.</p>
        <p class="msg">${C.message}</p>
        <p>신랑 ${C.groom} 씨는 ${C.groomParents}의 ${C.groomRel}이며, 신부 ${C.bride} 씨는 ${C.brideParents}의 ${C.brideRel}다.</p>
        <p>두 사람은 “귀한 걸음 해주시면 평생 잊지 않겠다”고 전했다.</p>
        <p class="by">/ 신랑·신부 기자</p>
      </div>
      <div class="boxes">
        <div class="box"><h3>오늘의 날씨</h3><p class="big">☀</p><p>맑음 · 사랑 확률 100%</p></div>
        <div class="box"><h3>이 날의 운세</h3><p>모든 띠: 기쁜 소식이 있음.<br>귀인을 만나 배부르게 먹음.</p></div>
      </div>
    </article>

    ${page(2, '예식 안내', `<h2>${Mo + 1}월 ${D}일, 단 하루</h2><p class="when">${whenText()}</p>${calHTML()}`)}
    ${page(3, '화보', `<h2>사진으로 보는 두 사람</h2>${galleryHTML()}`)}
    ${page(4, '사회', `<h2>예식장 가는 길 총정리</h2>${mapHTML()}`)}
    ${page(5, '독자 회신', `<h2>참석 여부를 알려주세요</h2><p class="note">회신해 주시면 원활한 준비에 큰 도움이 됩니다</p>${rsvpHTML('회신 보내기')}`)}
    ${page(6, '제보·문의', `<h2>연락처</h2>${contactsHTML()}`)}
    ${page(7, '광고', `<div class="ad"><p class="adtag">광 고</p><h2>마음 전하실 곳</h2>${accountsHTML()}</div>`)}
    ${page(8, '독자 투고', `<h2>축하 한마디</h2>${gbHTML('투고하기', '두 사람에게 축하 한마디를 남겨주세요')}`)}

    <footer><p>웨딩일보 · 발행인 ${C.groom} ${C.bride} · 구독료 무료</p><button class="btn" id="share">이 신문 돌려보기</button></footer>`;
  bindCard();
})();
