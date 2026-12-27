/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: mm-whitelabel.js
  Origin: MTM-ORIGIN-20261209-CAB98972
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  https://mantomankorea.com/rights.html

  화이트라벨 (2026-12-18) · 기업 전용 B2E (2026-12-20) — 여행사/기업 1곳 = agencies.json 한 줄 + /<슬러그>/index.html
  · /amen/ 처럼 화이트라벨 주소로 들어오면 (또는 ?agency=AGT-AMEN · ?agency=CORP-DEMO)
      ① 로고·회사명·연락처·저작권 표시를 그 여행사(기업) 브랜드로 바꾸고
      ② 판매사 코드(AGT-XXX) 또는 기업 코드(CORP-XXX)를 이 기기에 저장하고 (mta_agent_v1)
      ③ 예약(bookings)·문의(inquiries) 저장 요청에
         agent_code = AGT-XXX / CORP-XXX 와 「[판매사: AGT-XXX · 회사명]」 또는
         「[기업: CORP-XXX · 회사명]」 태그를 자동으로 붙입니다.
  · 일반 맨투맨 주소(/)에서는 아무 일도 하지 않습니다.
*/
(function () {
  'use strict';

  var REG_URL = '/agencies.json';
  var LS_AGENT = 'mta_agent_v1';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function qs(name) {
    try {
      var q = String(location.search || '').replace(/^\?/, '');
      if (!q) return '';
      var ps = q.split('&');
      for (var i = 0; i < ps.length; i++) {
        var kv = ps[i].split('=');
        if (decodeURIComponent(kv[0] || '') === name) return decodeURIComponent(String(kv[1] || '').replace(/\+/g, ' ')).trim();
      }
    } catch (e) { }
    return '';
  }
  function setText(el, txt) { if (el && el.textContent !== txt) el.textContent = txt; }
  function setHTML(el, html) { if (el && el.getAttribute('data-wl') !== html) { el.innerHTML = html; el.setAttribute('data-wl', html); } }

  var AG = window.__MM_AGENCY__ || null;
  if (!AG) {
    var qa = qs('agency');
    if (qa && window.fetch) {
      fetch(REG_URL, { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (reg) {
        var list = (reg && reg.agencies) || [], key = qa.toLowerCase(), hit = null;
        for (var i = 0; i < list.length; i++) {
          var a = list[i];
          if (String(a.code || '').toLowerCase() === key || String(a.slug || '').toLowerCase() === key) { hit = a; break; }
        }
        if (hit && hit.active !== false) start(hit);
      }).catch(function () { });
    }
    /* 2026-12-20 — /amen/ · /corp/ 같은 화이트라벨 주소에서 저장된 판매사·기업 코드(mta_agent_v1)가
       일반 주소(/)에 남아 예약이 그 코드로 태깅되지 않게 정리합니다. (화이트라벨 주소 안에서는 유지) */
    try {
      var sv = JSON.parse(localStorage.getItem(LS_AGENT) || 'null');
      if (sv && sv.agency) {
        var hereAg = (/^\/([A-Za-z0-9_-]+)\//.exec(String(location.pathname || '')) || [])[1] || '';
        if (String(sv.agency).toLowerCase() !== hereAg.toLowerCase()) localStorage.removeItem(LS_AGENT);
      }
    } catch (e3) { }
    return;
  }
  start(AG);

  function start(ag) {
    AG = ag;
    window.__MM_AGENCY__ = ag;
    try { document.documentElement.setAttribute('data-agency', ag.slug || ''); } catch (e) { }
    installAgent(ag);
    installFetch(ag);
    applyAll();
    observe();
    window.MM_WHITELABEL = { agency: ag, apply: applyAll, code: ag.code };
    try { window.dispatchEvent(new CustomEvent('mm:whitelabel', { detail: { agency: ag } })); } catch (e) { }
  }

  /* ------------------------------------------------ ① 판매사 코드 자동 저장 */
  function installAgent(ag) {
    try {
      localStorage.setItem(LS_AGENT, JSON.stringify({
        code: ag.code, at: new Date().toISOString(), site: 'mm', agency: ag.slug, name: ag.name
      }));
    } catch (e) { }
    try { window.dispatchEvent(new CustomEvent('mta:agent', { detail: { code: ag.code } })); } catch (e) { }
  }

  /* ------------------------------------------------ ③ 예약·문의 저장 요청에 태그 */
  var TAG_RE = /\[(?:판매사|기업)\s*[:：]\s*(?:AGT|CORP)-[A-Z0-9][A-Z0-9-]{2,14}/;
  function isCorp(ag) { return !!(ag && (ag.kind === 'corp' || /^CORP-/.test(String(ag.code || '')))); }
  function tagText(ag) { return '[' + (isCorp(ag) ? '기업' : '판매사') + ': ' + ag.code + ' · ' + ag.name + ']'; }
  function tagRecord(rec, table, ag) {
    if (!rec || typeof rec !== 'object') return rec;
    var tag = tagText(ag);
    if (table === 'inquiries') {
      if (!rec.agent_code) rec.agent_code = ag.code;
      var m = String(rec.message == null ? '' : rec.message);
      if (!TAG_RE.test(m)) rec.message = (m ? m + '\n' : '') + tag;
    } else if (table === 'bookings') {
      if (!rec.agent_code) rec.agent_code = ag.code;
      var n = String(rec.note == null ? '' : rec.note);
      if (!TAG_RE.test(n)) rec.note = (n ? n + '\n' : '') + tag;
    }
    return rec;
  }
  function installFetch(ag) {
    if (window.__MM_WL_FETCH__ || !window.fetch) return;
    window.__MM_WL_FETCH__ = true;
    var orig = window.fetch.bind(window);
    window.fetch = function (input, init) {
      try {
        var url = typeof input === 'string' ? input : ((input && input.url) || '');
        var method = String((init && init.method) || (input && input.method) || 'GET').toUpperCase();
        var m = /\/(?:rest\/v1\/)(bookings|inquiries)(?:\?|$)/.exec(String(url));
        var bodyStr = init && typeof init.body === 'string' ? init.body.replace(/^\s+/, '') : '';
        if (m && method === 'POST' && (bodyStr.charAt(0) === '{' || bodyStr.charAt(0) === '[')) {
          var table = m[1];
          var origBody = JSON.parse(init.body);
          var isArr = Array.isArray(origBody);
          var tagged = JSON.parse(JSON.stringify(origBody));
          (isArr ? tagged : [tagged]).forEach(function (r) { tagRecord(r, table, ag); });
          var init2 = Object.assign({}, init, { body: JSON.stringify(tagged) });
          return orig(input, init2).then(function (res) {
            if (res.ok) return res;
            return res.clone().text().then(function (txt) {
              /* 아직 bookings.agent_code 열이 없는 DB(마이그레이션 전) — 태그(메모)만 남기고 다시 저장.
                 예약이 막히지 않게. SQL 실행 후에는 agent_code 열에도 함께 들어갑니다. */
              if (!/agent_code|PGRST204|column/i.test(txt)) return res;
              var fb = JSON.parse(JSON.stringify(origBody));
              (isArr ? fb : [fb]).forEach(function (r) {
                if (!r || typeof r !== 'object') return;
                delete r.agent_code;
                var key = table === 'inquiries' ? 'message' : 'note';
                var cur = String(r[key] == null ? '' : r[key]);
                if (!TAG_RE.test(cur)) r[key] = (cur ? cur + '\n' : '') + tagText(ag);
              });
              return orig(input, Object.assign({}, init, { body: JSON.stringify(fb) }));
            });
          });
        }
      } catch (e) { /* 태그 실패가 예약을 막지 않게 원래 요청 그대로 진행 */ }
      return orig(input, init);
    };
  }

  /* ------------------------------------------------ ② 브랜드 적용 */
  function applyAll() {
    var ag = AG;
    if (!ag) return;
    var name = ag.name || ag.slug, en = ag.nameEn || '', legal = ag.legal || name;
    var home = ag.home || ('/' + (ag.slug || '') + '/');

    /* 문서 제목·테마 */
    var ttl = ag.title || (name + ' ' + en + ' | 여행·항공·호텔 예약');
    if (document.title !== ttl) document.title = ttl;
    try {
      var tm = document.querySelector('meta[name="theme-color"]');
      if (tm && ag.theme) tm.setAttribute('content', ag.theme);
    } catch (e) { }

    /* 상단 헤더 브랜드 */
    var brand = document.querySelector('.topbar .brand');
    if (brand) {
      if (brand.getAttribute('href') !== home) brand.setAttribute('href', home);
      var al = '홈으로 · ' + name + ' 홈';
      if (brand.getAttribute('aria-label') !== al) brand.setAttribute('aria-label', al);
      var bimg = brand.querySelector('img');
      if (bimg) {
        if (ag.logo && bimg.getAttribute('src') !== ag.logo) bimg.setAttribute('src', ag.logo);
        var balt = name + ' 로고';
        if (bimg.getAttribute('alt') !== balt) bimg.setAttribute('alt', balt);
      }
      setText(brand.querySelector('b'), name);
      setText(brand.querySelector('div > span'), (en ? en + ' · ' : '') + 'TRAVEL');
    }

    /* 첫 화면 문구 — 「맨투맨이 … 」 → 여행사 이름 */
    var leadB = document.querySelector('.hero .lead b');
    if (leadB) {
      setText(leadB, name);
      /* 2026-12-23 — 화이트라벨 이름이 모음으로 끝날 때(예: 에이맨컴퍼니+가) 뒤 조사를 받침에 맞춰 이↔가 교정 */
      var nxtL = leadB.nextSibling;
      if (nxtL && nxtL.nodeType === 3) {
        var lastC = name.charAt(name.length - 1), cd = lastC.charCodeAt(0) - 0xAC00;
        var hasB = cd >= 0 && cd <= 11171 && (cd % 28) > 0;
        if (hasB) { if (/^\s*가(\s|$)/.test(nxtL.nodeValue)) nxtL.nodeValue = nxtL.nodeValue.replace(/^(\s*)가/, '$1이'); }
        else if (/^\s*이(\s|$)/.test(nxtL.nodeValue)) nxtL.nodeValue = nxtL.nodeValue.replace(/^(\s*)이/, '$1가');
      }
    }
    var kick = document.querySelector('.hero .kicker');
    if (kick && ag.kicker && !/i$/i.test(ag.kicker)) {
      var kn = kick.childNodes, done = false;
      for (var i = 0; i < kn.length; i++) if (kn[i].nodeType === 3 && /[가-힣]/.test(kn[i].nodeValue)) { if (kn[i].nodeValue.replace(/\s+/g, ' ').trim() !== ag.kicker) kn[i].nodeValue = ' ' + ag.kicker; done = true; break; }
      if (!done) setText(kick, ag.kicker);
    }

    /* ☰ 전체 메뉴 머리말 */
    var dhd = document.querySelector('#mmMenuDrawer .mmmn-hd small');
    if (dhd) setText(dhd, name + (en ? ' · ' + en : ''));

    /* 푸터 브랜드 */
    var fb = document.querySelector('footer .foot-brand');
    if (fb) {
      var fimg = fb.querySelector('img');
      if (fimg) { if (fimg.getAttribute('src') !== ag.logo) fimg.setAttribute('src', ag.logo); if (fimg.getAttribute('alt') !== en) fimg.setAttribute('alt', en || name); }
      setText(fb.querySelector('b'), name + (en ? ' · ' + en : ''));
      setText(fb.querySelector('span'), '여행은 여기 다 있다 · 사람과 사람을 잇는 여행');
    }

    /* 푸터 사업자 정보 — 여행사 기준으로 */
    var fbz = document.querySelector('footer .foot-biz');
    if (fbz) {
      var bizHtml =
        '<div><span class="fb-k">운영</span> ' + esc(legal) + (en ? ' (' + esc(en) + ')' : '') + (ag.ceo ? ' · 대표 ' + esc(ag.ceo) : '') + '</div>' +
        (ag.bizNo ? '<div><span class="fb-k">사업자등록번호</span> ' + esc(ag.bizNo) + '</div>' : '') +
        (ag.license ? '<div><span class="fb-k">인허가</span> ' + esc(ag.license) + '</div>' : '') +
        (ag.address ? '<div><span class="fb-k">주소</span> ' + esc(ag.address) + '</div>' : '') +
        (ag.tel ? '<div><span class="fb-k">대표전화</span> <a href="tel:' + esc(ag.telHref || ag.tel) + '">' + esc(ag.tel) + '</a>' + (ag.email ? ' · <a href="mailto:' + esc(ag.email) + '">' + esc(ag.email) + '</a>' : '') + '</div>' : '');
      setHTML(fbz, bizHtml);
      var fc = document.querySelector('footer .foot-biz');
      /* 화이트라벨 표기 (판매사 코드 + 운영 엔진) */
      if (fc && !fc.parentNode.querySelector('.wl-credit')) {
        var cred = document.createElement('div');
        cred.className = 'wl-credit';
        cred.style.cssText = 'margin:10px 0 0;font-size:11px;line-height:1.6;color:#6b7f7d';
        /* 2026-12-28 — 체험용 기업(CORP-DEMO)은 내부 코드를 숨기고 「체험용 미리보기」로 표기 */
        var isDemoCorp = isCorp(ag) && ((ag.corp && ag.corp.demo) || /^CORP-DEMO$/i.test(String(ag.code || '')));
        cred.innerHTML = isDemoCorp
          ? '기업 전용 예약 사이트 · 체험용 미리보기 · 예약·발권 운영: MAN TO MAN Korea(맨투맨코리아) · MEMBERS Tour'
          : ((isCorp(ag) ? '기업 전용 예약 사이트 · 기업 코드 ' : '화이트라벨 예약 사이트 · 판매사 코드 ') + '<b style="color:#0D6E6B">' + esc(ag.code) + '</b> · 예약·발권 운영: MAN TO MAN Korea(맨투맨코리아) · MEMBERS Tour');
        fc.parentNode.insertBefore(cred, fc.nextSibling);
      }
    }

    /* 제휴 고지·저작권 문구 */
    var disc = document.querySelector('footer .disclosure');
    if (disc && disc.textContent.indexOf('맨투맨코리아') >= 0) disc.textContent = disc.textContent.replace(/맨투맨코리아/g, name);
    var cgc = document.querySelector('.cg-legal .cg-c');
    if (cgc) setText(cgc, '© 2026 ' + legal + '. All rights reserved.');

    /* 전체 메뉴 푸터 */
    var dfs = document.querySelectorAll('#mmMenuDrawer footer span');
    for (var j = 0; j < dfs.length; j++) {
      if (dfs[j].textContent.trim() === '맨투맨코리아 · MAN TO MAN') setText(dfs[j], name + (en ? ' · ' + en : ''));
    }
    /* 연락처(mailto) — 상담 시트·안내문에 나오는 맨투맨 대표 메일을 여행사 메일로 */
    if (ag.email) {
      var mls = document.querySelectorAll('a[href^="mailto:memberstour@kakao.com"]');
      for (var k = 0; k < mls.length; k++) {
        var a = mls[k], href = a.getAttribute('href') || '';
        if (href.indexOf('mailto:memberstour@kakao.com') === 0) a.setAttribute('href', href.replace('mailto:memberstour@kakao.com', 'mailto:' + ag.email));
        if (a.textContent.indexOf('memberstour@kakao.com') >= 0) a.textContent = a.textContent.replace(/memberstour@kakao\.com/g, ag.email);
      }
      /* 예약 완료 안내·문의 시트 안의 맨글자 이메일도 여행사 메일로 */
      var hosts = document.querySelectorAll('footer, .sheet, .panel, .modal, #mmMenuDrawer');
      for (var hI = 0; hI < hosts.length; hI++) {
        if (!hosts[hI].textContent || hosts[hI].textContent.indexOf('memberstour@kakao.com') < 0) continue;
        try {
          var tw = document.createTreeWalker(hosts[hI], 4 /* SHOW_TEXT */, null, false), tn;
          while ((tn = tw.nextNode())) {
            if (tn.nodeValue && tn.nodeValue.indexOf('memberstour@kakao.com') >= 0) tn.nodeValue = tn.nodeValue.replace(/memberstour@kakao\.com/g, ag.email);
          }
        } catch (e) { }
      }
    }
  }

  var mo = null, raf = 0, applying = false;
  function observe() {
    if (mo || !window.MutationObserver) return;
    mo = new MutationObserver(function () {
      if (applying || raf) return;
      raf = window.requestAnimationFrame(function () {
        raf = 0; applying = true;
        try { applyAll(); } catch (e) { } finally { applying = false; }
      });
    });
    try { mo.observe(document.body, { childList: true, subtree: true, characterData: true }); } catch (e) { }
  }
})();
