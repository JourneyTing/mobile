// ---------- 영화 포스터·티켓 버전 ----------
(() => {
  const C = CONFIG, M = C.movie, [d, Y, Mo, D] = weddingDay(), p2 = n => String(n).padStart(2, '0');
  const dot = `${Y}. ${p2(Mo + 1)}. ${p2(D)}`, hm = `${p2(d.getHours())}:${p2(d.getMinutes())}`;
  const wk = '일월화수목금토'[d.getDay()], photo = C.photos[0];
  const sec = (id, en, ko, body) => `<section id="${id}"><p class="tag">${en}</p><h2>${ko}</h2>${body}</section>`;

  $('app').innerHTML = `
    <header class="poster${photo ? '' : ' empty'}">
      <div class="bg"${photo ? ` style="background-image:url('${photo}')"` : ''}></div>
      <div class="reviews">${M.reviews.map(([q, who]) => `<p><span class="stars">★★★★★</span>“${q}”<small>— ${who}</small></p>`).join('')}</div>
      <div class="mid">
        <p class="starring">${C.groom} &nbsp;·&nbsp; ${C.bride}</p>
        <h1>${M.title}</h1>
        <p class="tagline">${M.tagline}</p>
      </div>
      <div class="billing">
        <p class="release">${dot} <b>대개봉</b></p>
        <p class="credit">주연 <b>${C.groom} ${C.bride}</b> 제작 <b>양가 부모님</b> 특별출연 <b>하객 여러분</b> 상영관 <b>${C.venue}</b></p>
        <p class="rating"><span>ALL</span> 전체관람가 · ${ddayText()}</p>
      </div>
      <a class="down" href="#synopsis" aria-label="아래로">▼</a>
    </header>

    ${sec('synopsis', 'SYNOPSIS', '시놉시스', `
      <p class="msg">${C.message}</p>
      <p class="parents">${C.groomParents}의 ${C.groomRel} <b>${C.groom.slice(1)}</b><br>${C.brideParents}의 ${C.brideRel} <b>${C.bride.slice(1)}</b></p>`)}

    ${sec('stills', 'STILL CUT', '스틸컷', galleryHTML())}

    ${sec('ticket', 'TICKET', '초대권', `
      <div class="ticket">
        <div class="main">
          <p class="admit">ADMIT ONE · 초대권</p>
          <h3>${M.title}</h3>
          <dl><dt>DATE</dt><dd>${dot} (${wk})</dd><dt>TIME</dt><dd>${hm}</dd><dt>THEATER</dt><dd>${C.venue}</dd><dt>SEAT</dt><dd>하객석 · 자유석</dd></dl>
        </div>
        <div class="stub"><b>${ddayText()}</b><i class="barcode"></i><small>No.${Y}${p2(Mo + 1)}${p2(D)}</small></div>
      </div>
      <p class="when">${whenText()}</p>
      ${calHTML()}`)}

    ${sec('map', 'LOCATION', '극장 오시는 길', mapHTML())}
    ${sec('rsvp-sec', 'RESERVATION', '예매하기', `<p class="note">참석 여부를 미리 알려주시면 좌석을 준비해둘게요</p>${rsvpHTML('예매하기')}`)}
    ${sec('contact', 'CONTACT', '문의하기', contactsHTML())}
    ${sec('gift', 'GIFT', '마음 전하실 곳', accountsHTML())}
    ${sec('review', 'REVIEW', '관람평', gbHTML('관람평 남기기', '두 사람에게 축하의 한 줄 평을 남겨주세요'))}

    <footer class="credits">
      <p class="role">신랑</p><p>${C.groom}</p>
      <p class="role">신부</p><p>${C.bride}</p>
      <p class="role">제작</p><p>${C.groomParents}<br>${C.brideParents}</p>
      <p class="role">특별출연</p><p>이 초대장을 받은 당신</p>
      <p class="end">THE END</p>
      <p class="thanks">함께해 주셔서 감사합니다</p>
      <button class="btn" id="share">청첩장 공유하기</button>
    </footer>`;
  bindCard();

  // 오프닝 카운트다운 (탭하면 건너뜀)
  const L = $('leader'), num = L.querySelector('b');
  let n = 3;
  const done = () => { clearInterval(tick); L.classList.add('out'); document.body.classList.add('go'); setTimeout(() => L.remove(), 600); };
  const tick = setInterval(() => (--n ? (num.textContent = n) : done()), 800);
  L.onclick = done;
})();
