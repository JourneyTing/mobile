// ---------- 영수증 버전 ----------
(() => {
  const C = CONFIG, [d, Y, Mo, D] = weddingDay(), p2 = n => String(n).padStart(2, '0');
  const stamp = `${Y}-${p2(Mo + 1)}-${p2(D)}(${'일월화수목금토'[d.getDay()]}) ${p2(d.getHours())}:${p2(d.getMinutes())}`;
  const qty = C.receipt.reduce((s, [, q]) => s + q, 0);
  const tel = C.contacts['신랑측']?.[0]?.[2] || '';
  const sec = (title, body) => `<div class="sec"><h2>*** ${title} ***</h2>${body}</div>`;

  $('app').innerHTML = `
    <div class="printer"><span>WEDDING POS</span><i></i></div>
    <div class="feed"><div class="rc first">
      <p class="shop">WEDDING MART</p>
      <p class="c">웨딩마트 ${C.venue}점<br>${C.address}<br>TEL ${tel}</p>
      <hr>
      <p class="kv"><span>[영수증]</span><span>${stamp}</span></p>
      <p class="kv"><span>POS 01</span><span>NO. ${p2(Mo + 1)}${p2(D)}</span></p>
      <hr>
      <div class="items">
        <p class="h"><span>상품명</span><span>수량</span><span>금액</span></p>
        ${C.receipt.map(([n, q, w]) => `<p><span>${n}</span><span>${q}</span><span>${w}</span></p>`).join('')}
      </div>
      <hr>
      <p class="kv"><span>총 수량</span><span>${qty}</span></p>
      <p class="kv total"><span>합계</span><span>평생</span></p>
      <p class="kv"><span>결제수단</span><span>마음카드(일시불)</span></p>
      <p class="kv"><span>승인번호</span><span>${Y}${p2(Mo + 1)}${p2(D)}</span></p>
      <hr>
      <p class="c who">신랑 ${C.groom} ♥ 신부 ${C.bride}</p>
      <hr>
      <p class="c sm">[고객님께 드리는 말씀]</p>
      <p class="msg">${C.message}</p>
      <p class="c parents">${C.groomParents}의 ${C.groomRel} ${C.groom.slice(1)}<br>${C.brideParents}의 ${C.brideRel} ${C.bride.slice(1)}</p>
      <hr>
      <i class="barcode"></i>
      <p class="c sm">${ddayText()} · 교환/환불 불가<br>평생 1회 한정 이용 상품입니다</p>
      <div class="seal">축<br>결혼</div>
    </div></div>

    <div class="rc second">
      <p class="shop sm">상세 안내</p>
      ${sec('예식 일시', `<p class="c">${whenText()}</p>${calHTML()}`)}
      ${sec('상품 사진', galleryHTML())}
      ${sec('매장 오시는 길', mapHTML())}
      ${sec('참석 여부', `<p class="note c">원활한 준비를 위해 알려주세요</p>${rsvpHTML('참석 여부 전달하기')}`)}
      ${sec('고객센터', contactsHTML())}
      ${sec('마음 전하실 곳', accountsHTML())}
      ${sec('고객의 소리', gbHTML('등록하기', '축하 메시지를 남겨주세요'))}
      <p class="c sm thanks">이용해 주셔서 감사합니다<br>THANK YOU!</p>
      <div class="row"><button class="btn" id="share">영수증 공유하기</button></div>
    </div>`;
  bindCard();
})();
