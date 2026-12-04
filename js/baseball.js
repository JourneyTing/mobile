// ---------- 야구 경기 버전 ----------
(() => {
  const C = CONFIG, [d, Y, Mo, D] = weddingDay(), p2 = n => String(n).padStart(2, '0');
  const [t1, t2] = C.teams, hm = `${p2(d.getHours())}:${p2(d.getMinutes())}`;
  const wk = '일월화수목금토'[d.getDay()];
  const sec = (en, ko, body, cls = '') => `<section class="${cls}"><p class="en">${en}</p><h2>${ko}</h2>${body}</section>`;
  // 전광판: 1~8회는 0, 9회말에 ♥
  const row = (name, r) => `<tr><th>${name}</th>${Array.from({ length: 9 }, (_, i) =>
    `<td style="animation-delay:${.3 + i * .12 + r * .06}s">${i === 8 ? '♥' : 0}</td>`).join('')}<td class="r">∞</td></tr>`;
  const player = (no, pos, name, line) => `<div class="card"><p class="no">#${no}</p><p class="pos">${pos}</p><p class="nm">${name}</p>
    <dl><dt>애정도</dt><dd>★★★★★</dd><dt>타율</dt><dd>사랑 10할</dd><dt>특기</dt><dd>${line}</dd></dl></div>`;

  $('app').innerHTML = `
    <header class="park">
      <div class="board">
        <p class="series">WEDDING SERIES ${Y}</p>
        <table class="score">
          <tr><th></th>${Array.from({ length: 9 }, (_, i) => `<td class="h">${i + 1}</td>`).join('')}<td class="h r">R</td></tr>
          ${row(t1, 0)}${row(t2, 1)}
        </table>
        <div class="ticker"><p>♥ ${C.groom} ♥ ${C.bride} 결혼을 축하합니다 ♥ ${Y}.${p2(Mo + 1)}.${p2(D)} ${C.venue} ♥ 직관 오세요 ♥</p></div>
        <p class="bso"><span>B</span><i class="g"></i><i class="g"></i><i></i><span>S</span><i class="y"></i><i class="y"></i><span>O</span><i class="r"></i><i></i></p>
      </div>
      <div class="field">
        <i class="ball"></i>
        <p class="hr">HOME RUN!</p>
        <h1>PLAY BALL!</h1>
        <p class="when">${Y}.${p2(Mo + 1)}.${p2(D)} (${wk}) ${hm}</p>
        <p class="at">${C.venue}</p>
      </div>
    </header>

    ${sec('OPENING', '개막 인사', `<p class="msg">${C.message}</p>`)}
    ${sec('LINE UP', '오늘의 선발 라인업', `
      <div class="cards">${player(1, '신랑', C.groom, '골프 · 등산')}${player(2, '신부', C.bride, '야구 직관 · 콘서트')}</div>
      <ul class="staff">
        <li><span>감독</span>${C.groomParents} <small>(신랑측 · ${C.groomRel} ${C.groom.slice(1)})</small></li>
        <li><span>감독</span>${C.brideParents} <small>(신부측 · ${C.brideRel} ${C.bride.slice(1)})</small></li>
        <li><span>응원단</span>하객 여러분</li>
      </ul>`)}
    ${sec('TICKET', '경기 일정', `
      <div class="ticket">
        <div class="tm"><p class="k">WEDDING SERIES · ${t1} vs ${t2}</p>
          <p class="big">${p2(Mo + 1)}.${p2(D)} <small>${wk}</small> ${hm}</p>
          <p class="pl">${C.venue}</p>
          <p class="seat"><span>GATE</span>하객 입구 <span>ZONE</span>응원석 <span>SEAT</span>자유석</p></div>
        <div class="ts"><b>${ddayText()}</b><i class="barcode"></i></div>
      </div>
      <p class="date">${whenText()}</p>${calHTML()}`, 'dirt')}
    ${sec('HIGHLIGHT', '하이라이트', galleryHTML())}
    ${sec('STADIUM', '구장 오시는 길', mapHTML())}
    ${sec('RSVP', '직관 신청', `<p class="note">참석 여부를 알려주시면 좌석을 준비해둘게요</p>${rsvpHTML('직관 신청하기')}`)}
    ${sec('CONTACT', '구단 연락처', contactsHTML())}
    ${sec('GIFT', '마음 전하실 곳', accountsHTML())}
    ${sec('CHEER', '응원 한마디', gbHTML('응원하기', '두 사람에게 응원 한마디를 남겨주세요'))}

    <footer><p class="set">GAME SET</p><p>함께 응원해 주셔서 감사합니다</p><button class="btn" id="share">경기 소식 공유하기</button></footer>`;
  bindCard();
})();
