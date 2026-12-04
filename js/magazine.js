// ---------- 매거진 커버 버전 ----------
(() => {
  const C = CONFIG, [d, Y, Mo, D] = weddingDay(), photo = C.photos[0];
  const month = d.toLocaleString('en', { month: 'long' }).toUpperCase();
  const g = C.groom.slice(1), b = C.bride.slice(1);
  const toc = [
    ['letter', "Editor's Letter", '초대의 글'], ['interview', 'Interview', '두 사람의 이야기'], ['pictorial', 'Pictorial', '화보'],
    ['date', 'The Date', '예식 일시'], ['location', 'Location', '오시는 길'], ['rsvp-sec', 'RSVP', '참석 여부'],
    ['contact', 'Contact', '연락하기'], ['gift', 'Gift', '마음 전하실 곳'], ['letters', 'Letters', '방명록'],
  ];
  const page = i => String(4 + i * 4).padStart(2, '0');
  const art = (i, title, body, cls = '') => `<section id="${toc[i][0]}" class="${cls}">
    <p class="kicker"><span>${page(i)}</span>${toc[i][1].toUpperCase()}</p><h2>${title}</h2>${body}</section>`;

  $('app').innerHTML = `
    <header class="cover${photo ? '' : ' empty'}">
      <div class="bg"${photo ? ` style="background-image:url('${photo}')"` : ''}>${photo ? '' : '<span>COVER PHOTO</span>'}</div>
      <div class="issue"><span>VOL. ${Y}</span><span>${month} ISSUE</span><span>₩ PRICELESS</span></div>
      <h1 class="mast">WEDDING</h1>
      <ul class="lines">
        <li><em>EXCLUSIVE</em>${C.groom} ♥ ${C.bride}<br>드디어 결혼 발표</li>
        <li><em>INTERVIEW</em>두 사람이 직접 말하는<br>우리의 이야기</li>
        <li><em>SPECIAL</em>${whenText()}<br>${C.venue}</li>
      </ul>
      <p class="names"><i>${g}</i><span>&amp;</span><i>${b}</i></p>
      <div class="code"><i></i><small>${ddayText()}</small></div>
    </header>

    <nav class="toc"><h2>Contents</h2><ol>${toc.map(([id, en, ko], i) =>
      `<li><a href="#${id}"><b>${page(i)}</b><span>${en}</span><small>${ko}</small></a></li>`).join('')}</ol></nav>

    ${art(0, '저희, 결혼합니다', `
      <p class="msg">${C.message}</p>
      <p class="parents">${C.groomParents}의 ${C.groomRel} <b>${g}</b><br>${C.brideParents}의 ${C.brideRel} <b>${b}</b></p>
      <p class="sign">— ${C.groom} &amp; ${C.bride}</p>`)}

    ${art(1, `${g} &amp; ${b},<br>사랑을 말하다`, `
      <blockquote>“${C.interview[0][2]}”</blockquote>
      ${C.interview.map(([q, ga, ba]) => `<div class="qa"><p class="q">${q}</p>
        <p class="a"><b>${g}</b>${ga}</p><p class="a"><b>${b}</b>${ba}</p></div>`).join('')}`, 'dark')}

    ${art(2, 'Our Moments', galleryHTML(5))}
    ${art(3, `${Mo + 1}월 ${D}일`, `<p class="when">${whenText()}</p>${calHTML()}<p class="dday">${ddayText()}</p>`)}
    ${art(4, C.venue, mapHTML())}
    ${art(5, '참석 여부를 알려주세요', `<p class="note">원활한 준비를 위해 참석 여부를 알려주시면 감사하겠습니다</p>${rsvpHTML()}`)}
    ${art(6, '연락하기', contactsHTML())}
    ${art(7, '마음 전하실 곳', accountsHTML())}
    ${art(8, 'Letters to the Couple', gbHTML('보내기', '두 사람에게 보내는 편지를 남겨주세요'))}

    <footer class="back">
      <p class="mast small">WEDDING</p>
      <p>${Y}. ${Mo + 1}. ${D} — ${C.venue}</p>
      <button class="btn" id="share">청첩장 공유하기</button>
    </footer>`;
  bindCard();
})();
