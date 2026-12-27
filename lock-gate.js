/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: lock-gate.js
  Origin: MTM-ORIGIN-20261209-CAB98972
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  Unauthorized reproduction, distribution or automated collection is prohibited.
  https://mantomankorea.com/rights.html

  정식 오픈 전 관계자 전용 입장 잠금 (2026-12-15)
  - 입장 코드의 SHA-256 해시값만 이 파일에 둡니다(평문 없음).
  - 2026-12-24 — 통과 토큰을 sessionStorage에만 둡니다. 같은 탭 안에서 새로고침·하위 페이지 이동(/news/ 등)
    후 ← 뒤로 돌아올 때는 유지되고, 새 탭·브라우저/앱 재실행(재접속) 시에는 반드시 코드를 다시 입력합니다.
    예전 기기의 localStorage 영구 토큰(mmGateToken)은 로드 즉시 삭제합니다.
  - 풋터의 「🔒 화면 다시 잠그기」로 언제든 다시 잠글 수 있습니다.
  - 잠금 중에는 뒤쪽 본문이 스크롤·클릭·포커스되지 않습니다.
*/
(function () {
  'use strict';

  var CODE_SHA256 = 'd4533b7422f79e230f1d30d1b6a16f3c8de7a8bcb43b8e0e35903278072b0d50';
  var STORE_KEY = 'mmGateToken';
  var STORE_VAL = 'mm-open-v1-' + CODE_SHA256.slice(0, 16);

  /* 2026-12-24 — 예전 localStorage에 남아 있는 영구 입장 토큰은 로드 즉시 지웁니다(기존 기기도 다음 방문부터 재입력). */
  function purgeLegacyToken() {
    try { window.localStorage.removeItem(STORE_KEY); } catch (e) { }
  }
  function readToken() {
    try { return window.sessionStorage.getItem(STORE_KEY); } catch (e) { return null; }
  }
  function writeToken() {
    try { window.sessionStorage.setItem(STORE_KEY, STORE_VAL); } catch (e) { }
  }
  function clearToken() {
    try { window.sessionStorage.removeItem(STORE_KEY); } catch (e) { }
    try { window.localStorage.removeItem(STORE_KEY); } catch (e) { }
  }
  function isOpen() { return readToken() === STORE_VAL; }

  purgeLegacyToken();

  function whenReady(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
      window.addEventListener('load', fn);
    } else {
      fn();
    }
  }

  /* ---------- 잠금 화면 ---------- */
  var STYLE = ''
    + 'html.mm-locked,html.mm-locked body{overflow:hidden!important;overscroll-behavior:none!important}'
    + '#mmGate{position:fixed!important;inset:0!important;z-index:2147483000!important;display:flex;align-items:center;justify-content:center;'
    + 'padding:max(20px,env(safe-area-inset-top)) 20px max(20px,env(safe-area-inset-bottom));'
    + 'background:'
    + 'radial-gradient(75% 55% at 18% 2%,rgba(24,110,132,.92) 0%,rgba(24,110,132,0) 68%),'
    + 'radial-gradient(80% 70% at 100% 100%,rgba(16,160,148,.88) 0%,rgba(16,160,148,0) 70%),'
    + 'linear-gradient(160deg,#0F2B46 0%,#0d3346 55%,#0e4c52 100%);'
    + 'font-family:"Pretendard","Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR","Noto Sans CJK KR","Noto Sans",-apple-system,BlinkMacSystemFont,"Segoe UI","Helvetica Neue",Arial,Roboto,sans-serif;'
    + '-webkit-font-smoothing:antialiased;overflow:auto;overscroll-behavior:contain;box-sizing:border-box}'
    + '#mmGate *{box-sizing:border-box}'
    + '#mmGate .mmg-card{position:relative;width:100%;max-width:430px;background:#fff;border-radius:24px;overflow:hidden;'
    + 'box-shadow:0 30px 80px rgba(4,24,34,.45),0 1px 0 rgba(255,255,255,.6) inset;padding:28px 26px 22px;text-align:center}'
    + '#mmGate .mmg-logo{width:86px;height:86px;object-fit:contain;margin:4px auto 6px;display:block}'
    + '#mmGate .mmg-word{font-size:11px;font-weight:800;letter-spacing:.3em;color:#0D9488;margin:0 0 12px;text-indent:.3em}'
    + '#mmGate .mmg-badge{display:inline-block;font-size:11px;font-weight:800;letter-spacing:.06em;color:#0D9488;'
    + 'background:#E8F6F4;border:1px solid #BDE9E4;border-radius:999px;padding:5px 11px;margin-bottom:12px}'
    + '#mmGate h1{margin:0 0 6px;font-size:21px;line-height:1.32;font-weight:800;color:#0F2B46;letter-spacing:-.02em}'
    + '#mmGate h1 em{font-style:normal;display:block;color:#0D9488}'
    + '#mmGate .mmg-en{margin:0 0 14px;font-size:11.5px;font-weight:700;letter-spacing:.01em;color:#7c8b96}'
    + '#mmGate .mmg-desc{margin:0 0 18px;font-size:13px;line-height:1.6;color:#4a5a66}'
    + '#mmGate .mmg-desc span{display:block;font-size:11.5px;color:#8b98a1;margin-top:4px;line-height:1.5}'
    + '#mmGate .mmg-open{display:inline-flex;align-items:center;gap:6px;margin:0 0 3px;padding:5px 12px;border-radius:999px;'
    + 'background:#FFF9E8;border:1px solid #E9D492;color:#6B4F0B;font-size:11.5px;font-weight:800;letter-spacing:-.01em;line-height:1.4}'
    + '#mmGate .mmg-open i{flex:0 0 auto;width:6px;height:6px;border-radius:50%;background:#C9A227}'
    + '#mmGate .mmg-open-en{margin:0 0 14px;font-size:10.5px;font-weight:700;letter-spacing:.01em;color:#8b98a1}'
    + '#mmGate form{display:flex;flex-direction:column;gap:9px;margin:0 0 12px}'
    + '#mmGate input{width:100%;height:50px;border:1.5px solid #d7e3e3;border-radius:13px;background:#F7FBFA;'
    + 'padding:0 14px;font-size:16px;font-weight:700;letter-spacing:.12em;color:#0F2B46;text-align:center;'
    + 'font-family:inherit;outline:none;transition:border-color .15s,background .15s;-webkit-appearance:none}'
    + '#mmGate input::placeholder{letter-spacing:0;font-weight:600;color:#a8b6bd;font-size:14px}'
    + '#mmGate input:focus{border-color:#0D9488;background:#fff;box-shadow:0 0 0 4px rgba(13,148,136,.12)}'
    + '#mmGate button{width:100%;height:50px;border:0;border-radius:13px;cursor:pointer;font-family:inherit;'
    + 'background:linear-gradient(180deg,#12a89b,#0D9488);color:#fff;font-size:15px;font-weight:800;letter-spacing:-.01em;'
    + 'box-shadow:0 8px 20px rgba(13,148,136,.32);transition:transform .12s,filter .15s;-webkit-appearance:none}'
    + '#mmGate button:active{transform:translateY(1px)}'
    + '#mmGate button[disabled]{filter:grayscale(.25) opacity(.7);cursor:default}'
    + '#mmGate .mmg-err{margin:0 0 10px;font-size:12.5px;line-height:1.5;font-weight:700;color:#b4231f;'
    + 'background:#FDECEC;border:1px solid #f7c9c7;border-radius:11px;padding:9px 10px}'
    + '#mmGate .mmg-err span{display:block;font-weight:600;color:#a9574f;font-size:11.5px;margin-top:2px}'
    + '#mmGate .mmg-legal{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 14px;margin:8px 0 4px}'
    + '#mmGate .mmg-legal a{font-size:11.5px;color:#5d7078;text-decoration:none;font-weight:600}'
    + '#mmGate .mmg-legal a:hover{color:#0D9488;text-decoration:underline}'
    + '#mmGate .mmg-copy{margin:8px 0 0;font-size:10.5px;color:#a2b0b8;letter-spacing:.01em}'
    + '#mmGate .mmg-bar{position:absolute;left:0;right:0;top:0;height:4px;background:linear-gradient(90deg,#0F2B46,#0D9488)}'
    + '@media (max-width:420px){#mmGate{padding:16px 14px}#mmGate .mmg-card{padding:22px 18px 18px;border-radius:20px}'
    + '#mmGate .mmg-logo{width:74px;height:74px}#mmGate h1{font-size:19px}}'
    + '@media (min-width:1000px){#mmGate .mmg-card{max-width:460px;padding:34px 34px 26px}'
    + '#mmGate .mmg-logo{width:96px;height:96px}#mmGate h1{font-size:23px}}'

  /* 「다시 잠그기」 버튼 스타일은 잠금 해제 뒤에도 남겨 둡니다(별도 <style>) */
  var RELOCK_STYLE = ''
    + '.mm-relock-wrap{display:flex!important;justify-content:center!important;align-items:center!important;'
    + 'margin:14px 0 4px!important;padding:0!important;width:100%!important}'
    + '.mm-relock{display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:5px!important;'
    + 'font-family:inherit!important;font-size:12px!important;line-height:1!important;font-weight:600!important;'
    + 'color:#5d7078!important;background:#fff!important;border:1px solid #d7e3e3!important;border-radius:999px!important;'
    + 'padding:8px 13px!important;margin:0!important;cursor:pointer!important;box-shadow:none!important;text-decoration:none!important}'
    + '.mm-relock:hover{color:#0D9488!important;border-color:#0D9488!important}'
    + '.mm-relock-float{position:fixed!important;right:14px!important;bottom:14px!important;z-index:900!important;'
    + 'background:#fff!important;box-shadow:0 6px 18px rgba(15,43,70,.18)!important}';

  function ensureRelockStyle() {
    if (document.getElementById('mmLockStyle')) return;
    var el = document.createElement('style');
    el.id = 'mmLockStyle';
    el.textContent = RELOCK_STYLE;
    (document.head || document.documentElement).appendChild(el);
  }

  var HTML = ''
    + '<div class="mmg-bar"></div>'
    + '<img class="mmg-logo" src="/images/logo-mark.png" alt="MAN TO MAN Korea">'
    + '<div class="mmg-word">MAN TO MAN KOREA</div>'
    + '<span class="mmg-badge">정식 오픈 준비 중 · OPENING SOON</span>'
    + '<h1>맨투맨코리아<em>관계자 전용 입장</em></h1>'
    + '<p class="mmg-en">MAN TO MAN KOREA — Authorized access only</p>'
    + '<p class="mmg-desc">정식 오픈 전까지는 관계자만 입장할 수 있습니다.'
    + '<span>This site opens to the public soon. Please enter your access code.</span></p>'
    + '<p class="mmg-open"><i aria-hidden="true"></i>2027년 1월 말 오픈 예정</p>'
    + '<p class="mmg-open-en">Launching Late January 2027</p>'
    + '<form id="mmGateForm" autocomplete="off" novalidate>'
    /* 2026-12-24 — 입장 코드는 입력 중에도 평문이 보이지 않도록 항상 마스킹(type="password") */
    + '<input id="mmGateCode" type="password" name="access-code" inputmode="text" autocapitalize="off" autocomplete="off" '
    + 'autocorrect="off" spellcheck="false" placeholder="입장 코드 · Access code" aria-label="입장 코드 / Access code">'
    + '<button type="submit" id="mmGateBtn">입장하기 · Enter</button>'
    + '</form>'
    + '<p class="mmg-err" id="mmGateErr" role="alert" hidden>입장 코드가 올바르지 않습니다. 다시 확인해 주세요.'
    + '<span>Incorrect access code. Please try again.</span></p>'
    + '<div class="mmg-legal"><a href="/privacy.html">개인정보처리방침</a><a href="/terms.html">이용약관</a>'
    + '<a href="/rights.html">저작권 정책</a><a href="/credits.html">사진 출처</a></div>'
    + '<p class="mmg-copy">© 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.</p>';

  /* 2026-12-18 — 화이트라벨(/amen/ 등)에서는 잠금 화면도 그 여행사 로고·이름으로 */
  function agencyGateHTML(ag) {
    var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var name = ag.name || '', en = ag.nameEn || '', legal = ag.legal || name;
    return HTML
      .replace('/images/logo-mark.png', esc(ag.logo || '/images/logo-mark.png'))
      .replace('alt="MAN TO MAN Korea"', 'alt="' + esc(en || name) + '"')
      .replace('>MAN TO MAN KOREA<', '>' + esc(en || name) + '<')
      .replace('<h1>맨투맨코리아', '<h1>' + esc(name))
      .replace('MAN TO MAN KOREA — Authorized access only', esc(en || name) + ' — Authorized access only')
      .replace('© 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.', '© 2026 ' + esc(legal) + '. All rights reserved.');
  }

  /* 우리가 inert/aria-hidden을 건 요소만 되돌립니다(페이지 자체 설정 보존) */
  var touched = [];

  function lockBehind(gate) {
    var apply = function () {
      var kids = document.body.children;
      for (var i = 0; i < kids.length; i++) {
        var el = kids[i];
        if (el === gate || el.tagName === 'SCRIPT' || el.tagName === 'STYLE' || el.tagName === 'LINK') continue;
        if (el.hasAttribute('data-mm-lock')) continue;
        el.setAttribute('data-mm-lock', '1');
        el.setAttribute('data-mm-aria', el.getAttribute('aria-hidden') === null ? '' : el.getAttribute('aria-hidden'));
        touched.push(el);
        try { el.setAttribute('inert', ''); } catch (e) { }
        el.setAttribute('aria-hidden', 'true');
      }
    };
    apply();
    try {
      var mo = new MutationObserver(apply);
      mo.observe(document.body, { childList: true });
      observerRefs.push(mo);
    } catch (e) { }

    /* 2026-12-18 — 잠금 중에만 막고, 풀면 반드시 떼어 냅니다.
       (예전에는 이 리스너들을 그대로 둔 채 잠금만 풀어서, 코드를 입력한 PC 세션에서는
        마우스 휠·터치 스크롤이 영영 막혀 있었습니다 — 「화면이 안 넘어감」) */
    var stop = function (e) { if (!gate.contains(e.target)) { e.preventDefault(); } };
    var keepFocus = function (e) {
      if (!gate.contains(e.target)) {
        try { var inp = gate.querySelector('#mmGateCode'); if (inp) inp.focus(); } catch (err) { }
      }
    };
    var blockEsc = function (e) {
      if (e.key === 'Escape') { e.preventDefault(); }
    };
    window.addEventListener('wheel', stop, { passive: false });
    window.addEventListener('touchmove', stop, { passive: false });
    window.addEventListener('focusin', keepFocus);
    window.addEventListener('keydown', blockEsc);
    lockHandlers.push([['wheel', stop, { passive: false }], ['touchmove', stop, { passive: false }],
      ['focusin', keepFocus, false], ['keydown', blockEsc, false]]);
  }

  var observerRefs = [];
  var lockHandlers = [];

  function unlockBehind() {
    for (var j = 0; j < observerRefs.length; j++) { try { observerRefs[j].disconnect(); } catch (e) { } }
    observerRefs.length = 0;
    for (var k = 0; k < lockHandlers.length; k++) {
      var hs = lockHandlers[k];
      for (var m = 0; m < hs.length; m++) {
        try { window.removeEventListener(hs[m][0], hs[m][1], hs[m][2]); } catch (e) { }
      }
    }
    lockHandlers.length = 0;
    for (var i = 0; i < touched.length; i++) {
      var el = touched[i];
      try { el.removeAttribute('inert'); } catch (e) { }
      var was = el.getAttribute('data-mm-aria');
      if (was === '' || was === null) { el.removeAttribute('aria-hidden'); }
      else { el.setAttribute('aria-hidden', was); }
      el.removeAttribute('data-mm-lock');
      el.removeAttribute('data-mm-aria');
    }
    touched.length = 0;
  }

  function build() {
    if (document.getElementById('mmGate')) return;
    ensureRelockStyle();
    var st = document.createElement('style');
    st.id = 'mmGateStyle';
    st.textContent = STYLE;
    (document.head || document.documentElement).appendChild(st);

    var gate = document.createElement('div');
    gate.id = 'mmGate';
    gate.setAttribute('role', 'dialog');
    gate.setAttribute('aria-modal', 'true');
    var wlAg = window.__MM_AGENCY__ || null;
    gate.setAttribute('aria-label', (wlAg ? (wlAg.name || '') : '맨투맨코리아') + ' 정식 오픈 준비 중 · 관계자 전용 입장');
    gate.innerHTML = '<div class="mmg-card">' + (wlAg ? agencyGateHTML(wlAg) : HTML) + '</div>';
    document.body.insertBefore(gate, document.body.firstChild);

    document.documentElement.classList.add('mm-locked');
    lockBehind(gate);

    var form = gate.querySelector('#mmGateForm');
    var input = gate.querySelector('#mmGateCode');
    var err = gate.querySelector('#mmGateErr');
    var btn = gate.querySelector('#mmGateBtn');

    /* 2026-12-27 — 빈칸 제출과 틀린 코드 안내를 구분합니다 */
    var MSG = {
      blank: { ko: '입장 코드를 입력해 주세요.', en: 'Please enter the access code.' },
      bad: { ko: '입장 코드가 올바르지 않습니다. 다시 확인해 주세요.', en: 'Incorrect access code. Please try again.' },
      crypto: { ko: '이 브라우저에서는 입장 코드를 확인할 수 없습니다.', en: 'This browser cannot verify the code. Please use a recent Chrome, Safari or Edge.' }
    };
    function setErr(m) {
      err.hidden = false;
      if (err.firstChild && err.firstChild.nodeType === 3) err.firstChild.nodeValue = m.ko;
      var sub = err.querySelector('span');
      if (sub) sub.textContent = m.en;
    }

    function fail(m) {
      setErr(m || MSG.bad);
      input.value = '';
      try { input.focus(); } catch (e) { }
      var card = gate.querySelector('.mmg-card');
      var n = 0;
      var shake = function () {
        card.style.transition = 'transform .07s';
        card.style.transform = 'translateX(' + (n % 2 ? 7 : -7) + 'px)';
        if (++n < 6) { setTimeout(shake, 55); } else { card.style.transform = 'translateX(0)'; }
      };
      shake();
    }

    function pass() {
      writeToken();
      unlockBehind();
      document.documentElement.classList.remove('mm-locked');
      if (gate.parentNode) gate.parentNode.removeChild(gate);
      var s = document.getElementById('mmGateStyle');
      if (s && s.parentNode) s.parentNode.removeChild(s);
      relockDone = false;
      addRelock();
      window.addEventListener('load', function () { setTimeout(addRelock, 500); });
    }

    function verify(value) {
      var norm = String(value || '').replace(/\s+/g, '').toUpperCase();
      if (!norm) { fail(MSG.blank); return; }
      if (!(window.crypto && window.crypto.subtle && window.crypto.subtle.digest)) {
        setErr(MSG.crypto);
        return;
      }
      btn.disabled = true;
      window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(norm)).then(function (buf) {
        var hex = Array.prototype.map.call(new Uint8Array(buf), function (b) {
          return ('0' + b.toString(16)).slice(-2);
        }).join('');
        if (hex === CODE_SHA256) { pass(); } else { fail(); }
      }).catch(function () { fail(); }).then(function () { btn.disabled = false; });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      verify(input.value);
    });
    input.addEventListener('input', function () { err.hidden = true; });

    setTimeout(function () { try { input.focus(); } catch (e) { } }, 80);
  }

  /* ---------- 「🔒 화면 다시 잠그기」 ---------- */
  var relockDone = false;

  function relock() {
    clearToken();
    try { window.location.reload(); } catch (e) { window.location.href = window.location.href; }
  }

  function addRelock() {
    if (relockDone || !isOpen()) return;
    ensureRelockStyle();
    if (document.querySelector('.mm-relock, .mm-relock-item')) { relockDone = true; return; }

    /* ① 본문 풋터 — 안내 시트 속 풋터(.mmgb, 숨김, 다이얼로그)는 건너뜁니다 */
    var foots = Array.prototype.filter.call(document.querySelectorAll('footer'), function (f) {
      return !f.closest('.mmgb,[hidden],[role="dialog"]');
    });
    if (foots.length) {
      var host = foots[0];
      var wrap = document.createElement('div');
      wrap.className = 'mm-relock-wrap';
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'mm-relock';
      b.id = 'mmRelockBtn';
      b.textContent = '🔒 화면 다시 잠그기';
      b.addEventListener('click', relock);
      wrap.appendChild(b);
      var links = host.querySelector('.foot-links');
      if (links && links.parentNode === host) { host.insertBefore(wrap, links.nextSibling); }
      else { host.appendChild(wrap); }
      relockDone = true;
    }

    /* ② 전체 메뉴(☰) 안 — 모바일에서도 바로 닿는 자리 */
    var dbody = document.querySelector('#mmMenuDrawer .mmmn-body');
    if (dbody) {
      var g = document.createElement('div');
      g.className = 'mmmn-g';
      g.innerHTML = '<h4>잠금 · LOCK</h4>';
      var item = document.createElement('button');
      item.type = 'button';
      item.className = 'mmmn-i mm-relock-item';
      item.id = 'mmRelockMenuBtn';
      item.innerHTML = '<span class="ic">🔒</span><span class="tx"><b>화면 다시 잠그기</b>'
        + '<small>입장 코드로 다시 잠급니다 · Lock this screen</small></span><span class="go">›</span>';
      item.addEventListener('click', relock);
      g.appendChild(item);
      dbody.appendChild(g);
      relockDone = true;
    }

    if (relockDone) return;
    if (document.readyState !== 'complete') return;   /* load 뒤에 그려지는 풋터·메뉴 대비 */
    var f = document.createElement('button');
    f.type = 'button';
    f.className = 'mm-relock mm-relock-float';
    f.textContent = '🔒 다시 잠그기';
    f.addEventListener('click', relock);
    document.body.appendChild(f);
    relockDone = true;
  }

  /* ---------- 이미 풀린 상태: 「다시 잠그기」만 붙이고 끝 ---------- */
  if (isOpen()) {
    whenReady(addRelock);
    window.addEventListener('load', function () { setTimeout(addRelock, 500); });
  } else if (document.body) {
    build();
  } else {
    whenReady(build);
  }
})();
