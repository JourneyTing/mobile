// ---------- 청첩장 (8비트 버전) ----------
function openCard() {
  $('game').classList.add('out');
  setTimeout(() => { running = false; $('game').hidden = true; $('game').classList.remove('out'); $('card').hidden = false; scrollTo(0, 0); }, 400);
}
function replay() { $('card').hidden = true; $('game').hidden = false; startGame(); }

function renderCard() {
  const C = CONFIG, when = whenText();
  $('card').innerHTML = `
    <div class="hero">
      <canvas id="couple" width="40" height="24"></canvas>
      <p class="eyebrow">WEDDING INVITATION</p>
      <h1>${C.groom} <span>♥</span> ${C.bride}</h1>
      <p>${when}</p>
      <p>${C.venue}</p>
      <p class="dday">${ddayText()}</p>
    </div>
    <section class="box px"><h2>초대합니다</h2>
      <p class="msg">${C.message}</p>
      <p class="parents">${C.groomParents}의 ${C.groomRel} <b>${C.groom.slice(1)}</b><br>${C.brideParents}의 ${C.brideRel} <b>${C.bride.slice(1)}</b></p>
    </section>
    <section class="box px"><h2>갤러리</h2>${galleryHTML()}</section>
    <section class="box px"><h2>예식 일시</h2>
      <p style="margin:0;font-size:14px">${when}</p>
      ${calHTML()}
    </section>
    <section class="box px"><h2>오시는 길</h2>${mapHTML()}</section>
    <section class="box px"><h2>연락하기</h2>${contactsHTML()}</section>
    <section class="box px"><h2>참석 여부</h2>
      <p class="note">원활한 준비를 위해 참석 여부를 알려주세요</p>
      ${rsvpHTML()}
    </section>
    <section class="box px"><h2>마음 전하실 곳</h2>${accountsHTML()}</section>
    <section class="box px"><h2>방명록</h2>${gbHTML()}</section>
    <footer class="row">
      <button class="btn" id="share">청첩장 공유하기</button>
      <button class="btn ghost" id="replay">🎮 다시 플레이</button>
    </footer>`;
  const c = $('couple').getContext('2d');
  spr(c, groomRows('idle'), 5, 22 - GH); spr(c, HEART, 16, 1); spr(c, BRIDE, 23, 6);
  c.fillStyle = '#3fae5a'; c.fillRect(0, 22, 40, 2);
  $('replay').onclick = replay;
  bindCard();
}

renderCard();
startGame();
