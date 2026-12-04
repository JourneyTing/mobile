// ---------- 공연장 입장 연출 (fan.html): 문틈 빛 → 문이 열림 → 응원봉 바다 → 빛이 팍 → 청첩장 ----------
(() => {
  const G = $('gate'), cv = $('gcv'), c = cv.getContext('2d');
  document.querySelector('.g-ko').textContent = `${CONFIG.groom} × ${CONFIG.bride}`;
  const finish = () => {
    if (G.classList.contains('out')) return;
    G.classList.add('out'); document.body.classList.add('entered'); document.body.classList.remove('locked');
    setTimeout(() => { done = true; G.remove(); }, 1000);
  };
  let done = false;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return finish();

  let w, h, dpr;
  const fit = () => { dpr = Math.min(devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight; cv.width = w * dpr; cv.height = h * dpr; };
  fit(); addEventListener('resize', fit);
  const ease = x => x <= 0 ? 0 : x >= 1 ? 1 : x < .5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;
  const span = (t, a, b) => ease((t - a) / (b - a));
  const TAU = Math.PI * 2;

  // 응원봉(멀리 있는 것부터 그림), 떠다니는 먼지, 필름 그레인
  const STICKS = []; // 객석 줄마다 앞으로 올수록 많고 크게
  for (let k = 0, R = 22; k < R; k++) for (let i = 0, n = 8 + k * 2.2 | 0; i < n; i++)
    STICKS.push({ u: (i + .5 + (Math.random() - .5) * .7) / n, z: (k + .5 + (Math.random() - .5) * .5) / R, ph: Math.random() * TAU, sp: .6 + Math.random() * 1.4 });
  const DUST = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), v: .02 + Math.random() * .05, r: .5 + Math.random() * 1.4 }));
  const N = document.createElement('canvas'); N.width = N.height = 128;
  { const n = N.getContext('2d'), im = n.createImageData(128, 128);
    for (let i = 0; i < im.data.length; i += 4) { im.data[i] = im.data[i + 1] = im.data[i + 2] = Math.random() * 255; im.data[i + 3] = 255; }
    n.putImageData(im, 0, 0); }
  const grain = c.createPattern(N, 'repeat');

  function inside(t, on) { // 문 너머 공연장
    const cx = w / 2, hy = h * .44;
    let g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#0d0207'); g.addColorStop(.44, '#3a0814'); g.addColorStop(1, '#080104');
    c.fillStyle = g; c.fillRect(-w, -h, w * 3, h * 3);
    c.globalCompositeOperation = 'lighter';
    g = c.createRadialGradient(cx, hy, 0, cx, hy, h * (.3 + .4 * on)); // 무대 빛
    g.addColorStop(0, `rgba(255,255,255,${.15 + .85 * on})`); g.addColorStop(.14, `rgba(255,190,200,${.75 * on})`);
    g.addColorStop(.5, `rgba(232,51,74,${.35 * on})`); g.addColorStop(1, 'rgba(232,51,74,0)');
    c.fillStyle = g; c.fillRect(-w, -h, w * 3, h * 3);
    for (let i = 0; i < 7; i++) { // 흔들리는 조명
      const a = -Math.PI / 2 + (i - 3) * .32 + Math.sin(t * .9 + i * 1.7) * .13, L = h * 1.3, sw = .045 + (i % 3) * .015;
      for (const [k, al] of [[3, .035], [1.8, .07], [1, .13]]) { // 넓고 흐린 것부터 겹쳐서 가장자리를 부드럽게
        g = c.createLinearGradient(cx, hy, cx + Math.cos(a) * L, hy + Math.sin(a) * L);
        g.addColorStop(0, `rgba(255,222,228,${al * on})`); g.addColorStop(.7, `rgba(255,140,160,${al * on * .3})`); g.addColorStop(1, 'rgba(255,120,140,0)');
        c.fillStyle = g; c.beginPath(); c.moveTo(cx, hy);
        c.lineTo(cx + Math.cos(a - sw * k) * L, hy + Math.sin(a - sw * k) * L); c.lineTo(cx + Math.cos(a + sw * k) * L, hy + Math.sin(a + sw * k) * L); c.fill();
      }
    }
    c.save(); c.translate(cx, hy + 14); c.scale(1, .1); // 무대 바닥 반사광 (납작한 타원, 가장자리 부드럽게)
    g = c.createRadialGradient(0, 0, 0, 0, 0, w * .45); g.addColorStop(0, `rgba(255,150,170,${.25 * on})`); g.addColorStop(1, 'rgba(255,150,170,0)');
    c.fillStyle = g; c.fillRect(-w * .45, -w * .45, w * .9, w * .9); c.restore();
    for (const s of STICKS) { // 펄레드 응원봉 바다
      const z = s.z, x = cx + (s.u - .5) * w * (.25 + 1.9 * z);
      if (x < -20 || x > w + 20) continue;
      const y = hy + 22 + (h - hy) * z ** 1.25 + Math.sin(t * s.sp * 3 + s.ph) * z * 6;
      const r = .7 + 3.2 * z, tw = .65 + .35 * Math.sin(t * s.sp * 4 + s.ph), a = on * tw;
      c.fillStyle = `rgba(232,51,74,${.09 * a})`; c.beginPath(); c.arc(x, y, r * 2.6, 0, TAU); c.fill();
      c.fillStyle = `rgba(255,${130 + 90 * tw | 0},${150 + 70 * tw | 0},${.92 * a})`; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
    }
    for (const p of DUST) { // 조명 속 먼지
      const y = (((p.y - t * p.v) % 1) + 1) % 1 * h * .6 + h * .04;
      c.fillStyle = `rgba(255,232,236,${.3 * on})`; c.beginPath(); c.arc(p.x * w + Math.sin(t + p.y * 9) * 8, y, p.r, 0, TAU); c.fill();
    }
    c.globalCompositeOperation = 'source-over';
    g = c.createLinearGradient(0, h * .72, 0, h); g.addColorStop(0, 'rgba(5,1,3,0)'); g.addColorStop(1, 'rgba(5,1,3,.85)');
    c.fillStyle = g; c.fillRect(-w, h * .72, w * 3, h);
  }

  function doors(open, leak) { // 묵직한 양문 + 문틈 빛
    const dx = open * (w * .5 + 60);
    for (const side of [-1, 1]) {
      const x0 = side < 0 ? -dx - w * .5 : w / 2 + dx, inner = side < 0 ? x0 + w : x0;
      const g = c.createLinearGradient(x0, 0, x0 + w, 0);
      g.addColorStop(side < 0 ? 0 : 1, '#030102'); g.addColorStop(side < 0 ? 1 : 0, '#1c070d');
      c.fillStyle = g; c.fillRect(x0, -h, w, h * 3);
      c.strokeStyle = 'rgba(255,200,210,.05)'; c.lineWidth = 1; // 패널 몰딩
      const px = side < 0 ? inner - w * .44 : inner + w * .06;
      c.strokeRect(px, h * .14, w * .38, h * .32); c.strokeRect(px, h * .52, w * .38, h * .34);
      const hx = inner + (side < 0 ? -18 : 14); // 금색 손잡이
      const hg = c.createLinearGradient(hx, 0, hx + 4, 0); hg.addColorStop(0, '#6b4a1c'); hg.addColorStop(.5, '#e9c77a'); hg.addColorStop(1, '#6b4a1c');
      c.fillStyle = hg; c.fillRect(hx, h * .43, 4, h * .1);
      const rim = c.createLinearGradient(inner - 14, 0, inner + 14, 0); // 문 가장자리에 비치는 빛
      rim.addColorStop(0, 'rgba(255,170,185,0)'); rim.addColorStop(.5, `rgba(255,190,200,${.25 + .5 * open})`); rim.addColorStop(1, 'rgba(255,170,185,0)');
      c.fillStyle = rim; c.fillRect(inner - 14, -h, 28, h * 3);
    }
    if (leak > 0) { // 닫힌 문틈으로 새는 빛
      c.globalCompositeOperation = 'lighter';
      c.save(); c.translate(w / 2, h * .46); c.scale(.05, 1);
      const g = c.createRadialGradient(0, 0, 0, 0, 0, h * .6);
      g.addColorStop(0, `rgba(255,240,244,${leak})`); g.addColorStop(.35, `rgba(255,120,140,${.5 * leak})`); g.addColorStop(1, 'rgba(232,51,74,0)');
      c.fillStyle = g; c.fillRect(-h, -h, h * 2, h * 2); c.restore();
      c.fillStyle = `rgba(255,255,255,${.9 * leak})`; c.fillRect(w / 2 - .75, 0, 1.5, h);
      c.globalCompositeOperation = 'source-over';
    }
  }

  let t0 = performance.now();
  function frame(now) {
    if (done) return;
    const t = (now - t0) / 1000, open = span(t, 1.15, 2.75), push = 1 + .24 * span(t, 1.1, 3.6);
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.save(); c.translate(w / 2, h * .46); c.scale(push, push); c.translate(-w / 2, -h * .46);
    inside(t, span(t, .9, 2.9));
    doors(open, span(t, .15, .95) * (1 - span(t, 1.15, 1.7))); // 문이 열리기 시작하면 문틈 빛은 사라짐
    c.restore();
    const v = c.createRadialGradient(w / 2, h / 2, h * .25, w / 2, h / 2, h * .8); // 비네팅
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.55)'); c.fillStyle = v; c.fillRect(0, 0, w, h);
    const bloom = span(t, 3.0, 3.45);
    if (bloom > 0) { c.fillStyle = `rgba(255,247,249,${bloom})`; c.fillRect(0, 0, w, h); }
    c.globalAlpha = .07; const ox = Math.random() * 128 | 0, oy = Math.random() * 128 | 0; // 필름 그레인
    c.translate(-ox, -oy); c.fillStyle = grain; c.fillRect(ox, oy, w + 128, h + 128); c.globalAlpha = 1;
    if (t > 3.05 && !G.classList.contains('bloom')) { G.classList.add('bloom'); if (navigator.vibrate) navigator.vibrate(50); }
    if (t > 3.5) finish();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  G.onclick = () => { const now = performance.now(); if (now - t0 < 2900) t0 = now - 2900; }; // 탭하면 빛으로 건너뛰기
})();
