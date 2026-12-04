// ---------- 골프·등산 버전 ----------
(() => {
  const C = CONFIG, [d, Y, Mo, D] = weddingDay(), p2 = n => String(n).padStart(2, '0');
  const M = C.milestones, last = M.length - 1;
  const sec = (en, ko, body, cls = '') => `<section class="${cls}"><p class="en">${en}</p><h2>${ko}</h2>${body}</section>`;

  $('app').innerHTML = `
    <header class="hero">
      <svg class="mt" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path d="M0 210 L70 150 L120 175 L190 95 L250 150 L300 120 L400 190 V300 H0Z" fill="#b9d3e6"/>
        <path d="M0 250 L60 205 L110 225 L200 130 L290 215 L340 195 L400 230 V300 H0Z" fill="#5e9a6a"/>
        <path d="M0 300 V270 Q100 245 200 262 T400 255 V300Z" fill="#8fd07e"/>
        <ellipse cx="300" cy="270" rx="34" ry="7" fill="#f2e3b6"/>
        <path class="arc" d="M60 290 Q120 40 199 128" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="3 6"/>
        <g class="flag"><line x1="200" y1="132" x2="200" y2="92" stroke="#fff" stroke-width="2"/><path d="M201 92 L224 99 L201 106Z" fill="#e0463c"/></g>
      </svg>
      <div class="txt">
        <p class="hio">HOLE IN ONE</p>
        <h1>정상에서<br>만나요</h1>
        <p class="nm">${C.groom} <span>&amp;</span> ${C.bride}</p>
        <p class="dt">${whenText()}<br>${C.venue}</p>
      </div>
    </header>

    ${sec('TEE OFF', '초대합니다', `
      <p class="msg">${C.message}</p>
      <p class="parents">${C.groomParents}의 ${C.groomRel} <b>${C.groom.slice(1)}</b><br>${C.brideParents}의 ${C.brideRel} <b>${C.bride.slice(1)}</b></p>`)}

    ${sec('OUR COURSE', '함께 오른 코스', `
      <ol class="trail">${M.map(([when, what], i) => `<li class="${i === last ? 'top' : ''}">
        <span class="alt">${i === last ? '정상' : `해발 ${(i + 1) * 300}m`}</span>
        <p class="hole">${i === last ? 'SUMMIT · HOLE IN ONE' : `HOLE ${i + 1}`}</p>
        <p class="what">${what}</p><p class="when">${when}</p></li>`).reverse().join('')}</ol>
      <p class="note">아래에서부터 위로, 함께 올라온 길이에요</p>`, 'green')}

    ${sec('TEE TIME', '예식 일시', `
      <div class="score">
        <div><small>DATE</small><b>${Y}.${p2(Mo + 1)}.${p2(D)}</b></div>
        <div><small>TEE TIME</small><b>${p2(d.getHours())}:${p2(d.getMinutes())}</b></div>
        <div><small>COURSE</small><b>${C.venue}</b></div>
        <div><small>REMAIN</small><b>${ddayText()}</b></div>
      </div>
      ${calHTML()}`)}
    ${sec('BEST SHOT', '베스트 샷', galleryHTML())}
    ${sec('CLUBHOUSE', '오시는 길', mapHTML())}
    ${sec('JOIN', '참석 여부', `<p class="note">함께해 주실지 알려주세요</p>${rsvpHTML('참석 여부 전달하기')}`)}
    ${sec('CONTACT', '연락하기', contactsHTML())}
    ${sec('GIFT', '마음 전하실 곳', accountsHTML())}
    ${sec('SUMMIT BOOK', '정상 방명록', gbHTML('남기기', '정상에 오른 두 사람에게 한마디!'))}

    <footer><p class="fl">⛳</p><p>끝까지 함께 걸어주셔서 감사합니다</p><button class="btn" id="share">청첩장 공유하기</button></footer>`;
  bindCard();
})();
