/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: mm-golf.js
  Origin: MTM-ORIGIN-20261209-CAB98972
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  https://mantomankorea.com/rights.html

  ⛳ 골프 · 🏌️ 파크골프 채널 (2026-12-21)
  · 채널은 자체 화면 라우트(html.gft-on · #golf / #parkgolf)로 연다 — 메인 첫 화면(히어로 · 여행 폴더)에는
    상품 카드가 펼쳐지지 않고, 폴더(테마 채널 · ☰ 메뉴)를 눌렀을 때만 이 화면으로 바뀐다.
    화면 좌상단 「← 홈으로」([data-golf-back])로 메인으로 돌아간다.
  · 맨투맨코리아 main 의 #golf 섹션(.sec.mm-extra)을 그립니다 — 채널 탭(⛳ 골프 / 🏌️ 파크골프)과
    범위 탭(전체 · 🇰🇷 국내 / 🌏 해외)으로 나눠 카탈로그(MM_GOLF_DATA)를 카드로 보여 줍니다.
  · 카드: 사진 · 배지 · 지역 · 상품명 · 대표 스펙 해시태그 · 1인 기준 요금 · [상세 보기] · [견적 요청]
      - 상세 보기 → 기존 openProduct(code) 시트 (일정·포함사항·맞춤 견적·예약 문의)
      - 견적 요청 / 채널 하단 CTA → 기존 단체·맞춤 문의(openGroupInquiry)에
        골프 조건(유형=골프 투어, 특별 요청=골프, 지역·세부지역, 인원, 상품명, 요청 본문)을 채워 엽니다.
  · 진입: 여행 폴더 아래 「테마 채널」 바(⛳ 골프 · 🏌️ 파크골프) · ☰ 메뉴 · 해시 #golf / #parkgolf
      · 기업 전용관(/corp/) 은 mm-corp.js 가 「⛳ 기업 골프 · 비즈니스 라운딩」 → 이 채널/견적폼으로 연결합니다.
  · 라벨은 전부 mmDict() 로 그려 15개 국어(mm-i18n-data.js)로 바뀌며, 언어가 바뀌면 MM_I18N_RERENDER 로 다시 그립니다.
*/
(function () {
  'use strict';

  var G = { ch: 'golf', scope: 'all', open: false, painted: false };

  function D() {
    var d = window.MM_GOLF_DATA;
    if (!d || !d.golf) d = { golf: { domestic: [], overseas: [] }, parkgolf: { domestic: [], overseas: [] } };
    return d;
  }
  function curLang() {
    try { if (window.MM_I18N && window.MM_I18N.lang) return window.MM_I18N.lang() || 'ko'; } catch (e) { }
    return (typeof window.lang === 'string' && window.lang) ? window.lang : 'ko';
  }
  function T(ko) {
    try { if (typeof window.mmDict === 'function') return window.mmDict(ko); } catch (e) { }
    return ko;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function money(n) {
    try { if (typeof window.money === 'function') return window.money(n); } catch (e) { }
    return Number(n || 0).toLocaleString('ko-KR');
  }
  function prod(code) {
    if (!code) return null;
    try { if (typeof window.findProduct === 'function') { var p = window.findProduct(code); if (p) return p; } } catch (e) { }
    var list = window.PRODUCTS || [];
    for (var i = 0; i < list.length; i++) if (list[i] && list[i].code === code) return list[i];
    return null;
  }
  function pName(p) {
    if (!p) return '';
    var l = curLang();
    if (l === 'ko') return p.ko || p.en || '';
    return p[l] || p.en || p.ko || '';
  }
  function pSum(p) {
    if (!p) return '';
    if (curLang() === 'ko') return p.sum || '';
    return p.sumEn || p.sum || '';
  }
  function durLabel(p) {
    if (!p) return '';
    if (typeof window.durLabel === 'function') { try { return window.durLabel(p); } catch (e) { } }
    return (p.days ? p.days + '일' : '') + (p.nights ? ' · ' + p.nights + '박' : '');
  }
  function entryList(ch, scope) {
    var c = D()[ch] || {};
    var dom = c.domestic || [], ovs = c.overseas || [];
    if (scope === 'dom') return dom;
    if (scope === 'ovs') return ovs;
    return dom.concat(ovs);
  }
  function findEntry(code) {
    if (!code) return null;
    var d = D(), chs = ['golf', 'parkgolf'];
    for (var c = 0; c < chs.length; c++) {
      var g = d[chs[c]] || {};
      var lists = [g.domestic || [], g.overseas || []];
      for (var k = 0; k < lists.length; k++)
        for (var i = 0; i < lists[k].length; i++) if (lists[k][i].code === code) return lists[k][i];
    }
    return null;
  }
  function isParkGolf(p) {
    return !!(p && (p.theme === 'parkgolf' || /^MTA-PG(-|$)/.test(String(p.code || ''))));
  }
  function isGolf(p) {
    if (!p) return false;
    if (isParkGolf(p)) return true;
    if (p.theme === 'golf' || /^MTA-GF(-|$|\d)/.test(String(p.code || ''))) return true;
    if (p.style && p.style.indexOf && p.style.indexOf('golf') >= 0) return true;
    return !!findEntry(p.code);
  }

  /* ---------------------------------------------------------------- 렌더 */
  function channelBtnHTML(ch, b, sub, n, on) {
    return '<button type="button" role="tab" class="gft-ch-b' + (ch === 'golf' ? ' golf' : ' pg') + (on ? ' on' : '') + '"' +
      ' data-golf-ch="' + ch + '" aria-selected="' + (on ? 'true' : 'false') + '">' +
      '<span class="gft-ch-ic" aria-hidden="true">' + (ch === 'golf' ? '⛳' : '🏌️') + '</span>' +
      '<span class="gft-ch-tx"><b>' + esc(b) + '</b><small>' + esc(sub) + '</small></span>' +
      '<span class="gft-ch-n">' + n + '</span></button>';
  }
  function scopeBtnHTML(k, em, lab, n, on) {
    return '<button type="button" role="tab" class="gft-sc-b' + (on ? ' on' : '') + '" data-golf-scope="' + k + '" aria-selected="' + (on ? 'true' : 'false') + '">' +
      (em ? '<span class="gft-sc-em" aria-hidden="true">' + em + '</span>' : '') +
      '<b>' + esc(lab) + '</b><em>' + n + '</em></button>';
  }
  function cardHTML(ch, e) {
    var p = prod(e.code);
    if (!p) return '';
    var name = pName(p), place = T(e.place || ''), sum = pSum(p);
    var isPg = ch === 'parkgolf';
    var badge = isPg ? ('🏌️ ' + T('파크골프 데모')) : ('⛳ ' + T('골프'));
    var tags = (e.specs || []).map(function (s) { return '<span>#' + esc(T(s)) + '</span>'; }).join('');
    var price = Number(p.price) > 0
      ? '<small>' + esc(T('1인 기준')) + '</small><b>' + money(p.price) + '</b><small>원~</small>'
      : '<b style="font-size:12.5px;color:var(--muted,#6b7f7d)">' + esc(T('견적 후 안내')) + '</b>';
    return '<article class="gft-card' + (isPg ? ' pg' : '') + '" data-golf-code="' + esc(p.code) + '" tabindex="0" role="button" aria-label="' + esc(name + ' · ' + T('상세 보기')) + '">' +
      '<div class="gft-ph">' +
        '<img loading="lazy" decoding="async" src="' + esc(p.photo || 'images/hero-seoul.webp') + '" alt="' + esc(name) + '" onerror="this.onerror=null;this.src=\'images/hero-seoul.webp\'">' +
        '<span class="gft-badge">' + esc(badge) + '</span>' +
        '<span class="gft-code">' + esc(p.code) + '</span>' +
      '</div>' +
      '<div class="gft-bd">' +
        '<span class="gft-place"><i aria-hidden="true">📍</i> ' + esc(place) + '</span>' +
        '<h3>' + esc(name) + '</h3>' +
        (sum ? '<p class="gft-sum">' + esc(sum) + '</p>' : '') +
        (tags ? '<div class="gft-tags">' + tags + '</div>' : '') +
        '<div class="gft-foot"><div class="gft-pr">' + price + '</div><span class="gft-dur">' + esc(durLabel(p)) + '</span></div>' +
        '<div class="gft-act">' +
          '<button type="button" class="gft-btn gft-detail" data-golf-detail="' + esc(p.code) + '">' + esc(T('상세 보기')) + '</button>' +
          '<button type="button" class="gft-btn gft-quote" data-golf-quote="' + esc(p.code) + '" data-golf-qch="' + ch + '"><span aria-hidden="true">' + (isPg ? '🏌️' : '⛳') + '</span> ' + esc(T('견적 요청')) + '</button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }
  function ctaHTML(ch) {
    var isPg = ch === 'parkgolf';
    var title = isPg ? T('파크골프 단체·맞춤 견적 요청') : T('골프 단체·맞춤 견적 요청');
    return '<div class="gft-cta-in">' +
      '<div class="gft-cta-tx">' +
        '<b><span class="ic" aria-hidden="true">' + (isPg ? '🏌️' : '⛳') + '</span>' + esc(title) + '</b>' +
        '<p>' + esc(T('라운딩 인원·그린피·카트·캐디·숙소 조건을 적어 주시면 담당자가 견적을 드립니다.')) + '</p>' +
      '</div>' +
      '<button type="button" class="gft-cta-btn" data-golf-quote-all="' + ch + '">' +
        '<span aria-hidden="true">' + (isPg ? '🏌️' : '⛳') + '</span> ' + esc(title) + '</button>' +
    '</div>';
  }

  function paint() {
    var sec = document.getElementById('golf');
    if (!sec) return;
    var chHost = document.getElementById('golfChannelTabs');
    var scHost = document.getElementById('golfScopeTabs');
    var noteHost = document.getElementById('golfNote');
    var gridHost = document.getElementById('golfGrid');
    var ctaHost = document.getElementById('golfCta');
    if (!chHost || !scHost || !gridHost) return;
    if (G.ch !== 'parkgolf') G.ch = 'golf';

    var d = D()[G.ch] || { domestic: [], overseas: [] };
    var nDom = (d.domestic || []).length, nOvs = (d.overseas || []).length, nAll = nDom + nOvs;
    var dg = D().golf || { domestic: [], overseas: [] }, dp = D().parkgolf || { domestic: [], overseas: [] };
    var nG = (dg.domestic || []).length + (dg.overseas || []).length;
    var nP = (dp.domestic || []).length + (dp.overseas || []).length;

    chHost.innerHTML =
      channelBtnHTML('golf', T('골프'), T('그린피 · 카트 · 캐디 · 2인/4인 라운딩'), nG, G.ch === 'golf') +
      channelBtnHTML('parkgolf', T('파크골프'), T('동호회 · 시니어 · 사내 대회'), nP, G.ch === 'parkgolf');

    var labDom = G.ch === 'parkgolf' ? '국내 파크골프' : '국내 골프';
    var labOvs = G.ch === 'parkgolf' ? '해외 파크골프' : '해외 골프';
    scHost.innerHTML =
      scopeBtnHTML('all', '', T('전체'), nAll, G.scope === 'all') +
      scopeBtnHTML('dom', '🇰🇷', T(labDom), nDom, G.scope === 'dom') +
      scopeBtnHTML('ovs', '🌏', T(labOvs), nOvs, G.scope === 'ovs');

    if (noteHost) {
      noteHost.textContent = G.ch === 'parkgolf'
        ? T('예시 라인업입니다 — 마음에 드는 코스를 고르면 담당자가 실제 코스·요금으로 맞춰 드립니다.')
        : T('카드를 누르면 상세 일정·예약 문의로 이어지고, 견적 요청은 단체·맞춤 문의 폼에 골프 조건을 채워 드립니다.');
    }
    var list = entryList(G.ch, G.scope);
    var html = list.map(function (e) { return cardHTML(G.ch, e); }).join('');
    gridHost.innerHTML = html || ('<div class="gft-empty">' + esc(T('해당 지역 상품이 곧 올라옵니다. 문의 주시면 맞춰 드려요.')) + '</div>');
    if (ctaHost) ctaHost.innerHTML = ctaHTML(G.ch);
    G.painted = true;
  }

  /* ---------------------------------------------------------------- 열기 */
  function open(ch, opt) {
    opt = opt || {};
    G.ch = (ch === 'parkgolf') ? 'parkgolf' : 'golf';
    G.scope = (opt.scope === 'dom' || opt.scope === 'ovs') ? opt.scope : 'all';
    var sec = document.getElementById('golf');
    if (!sec) return null;
    /* 2026-12-22 — 🔙 전역 뒤로가기(MM_NAV): 채널을 열기 전 화면을 기억한다 (복원 호출 opt.restore 는 기록하지 않음) */
    if (window.MM_NAV && MM_NAV.enter && !opt.restore) MM_NAV.enter({ k: 'golf', ch: G.ch, scope: G.scope });
    /* 2026-12-21 — 채널은 메인 위에 펼쳐지는 상품 목록이 아니라 자체 화면(html.gft-on)이다.
       메인 첫 화면(히어로 · 여행 폴더)은 그대로 두고, 폴더를 눌렀을 때만 이 화면으로 바뀐다. */
    try {
      if (typeof window.setScope === 'function' && window.state && window.state.scope !== 'home') {
        window.setScope('home');
      }
    } catch (e) { }
    document.documentElement.classList.add('gft-on');
    G.open = true;
    paint();
    try { history.replaceState(history.state || null, '', location.pathname + location.search + (G.ch === 'parkgolf' ? '#parkgolf' : '#golf')); } catch (e) { }
    try { window.scrollTo({ top: (opt.y || 0), behavior: 'auto' }); } catch (e2) { }
    return sec;
  }
  function close(opt) {
    var on = document.documentElement.classList.contains('gft-on');
    document.documentElement.classList.remove('gft-on');
    G.open = false;
    if (on) {
      try {
        var hNow = String(location.hash || '').toLowerCase();
        if (hNow === '#golf' || hNow === '#parkgolf') history.replaceState(history.state || null, '', location.pathname + location.search);
        else history.replaceState(history.state || null, '', location.pathname + location.search + (location.hash || ''));
      } catch (e) { }
    }
  }

  /* ---------------------------------------------------------------- 견적 프리필 */
  function applyQuoteForm(ch, p, e) {
    var form = document.getElementById('inqForm');
    if (!form) return;
    var isPg = ch === 'parkgolf';
    var setv = function (id, v) { var el = document.getElementById(id); if (el != null && el !== undefined) el.value = v; };
    var typeEl = document.getElementById('gaiType');
    if (typeEl) typeEl.value = 'golf';
    if (!isPg) {
      var cb = document.querySelector('#gaiExtras input[name="extras"][value="golf"]');
      if (cb) {
        cb.checked = true;
        var lab = cb.closest ? cb.closest('.gai-chip-l') : null;
        if (lab && lab.classList) lab.classList.add('on');
      }
    }
    var destEl = document.getElementById('gaiDest');
    if (destEl && p) destEl.value = pName(p);
    var paxEl = document.getElementById('gaiPax');
    if (paxEl && !paxEl.value) paxEl.value = isPg ? '8' : '4';
    if (p) {
      var nEl = document.getElementById('gaiNights'), dEl = document.getElementById('gaiDays');
      if (nEl && !nEl.value && p.nights) nEl.value = p.nights;
      if (dEl && !dEl.value && p.days) dEl.value = p.days;
    }
    var mEl = document.getElementById('gaiMsg');
    if (mEl && !mEl.value) {
      var msg = [];
      msg.push((isPg ? '🏌️ 파크골프' : '⛳ 골프') + ' 단체·맞춤 견적 요청');
      if (p) msg.push('· 상품: ' + pName(p) + ' (' + p.code + ')');
      else msg.push('· 희망: ' + (isPg ? '국내·해외 파크골프 동호회·시니어 단체' : '국내·해외 골프 라운딩·동호회·기업 단체'));
      if (e && e.place) msg.push('· 지역: ' + T(e.place));
      if (e && e.specs && e.specs.length) msg.push('· 스펙: ' + e.specs.map(function (s) { return '#' + T(s); }).join(' '));
      msg.push('· 희망 인원: ' + (isPg ? '8' : '4') + '명 (라운딩·단체 인원 조정 가능)');
      msg.push('· 그린피·카트·캐디·숙소·출발일을 일정에 맞게 조정해 주세요.');
      mEl.value = msg.join('\n');
    }
    try { if (window.GAI_STATE && p) window.GAI_STATE.pick = p.code; } catch (err) { }
    try {
      if (typeof window.gaiStatus === 'function') {
        window.gaiStatus(T(isPg ? '파크골프 견적 요청으로 열었습니다 — 인원·일정만 확인해 주세요.' : '골프 견적 요청으로 열었습니다 — 인원·일정만 확인해 주세요.'), 'on');
      }
    } catch (err2) { }
    try { if (typeof window.gaiRefreshRecs === 'function') window.gaiRefreshRecs(); } catch (err3) { }
  }

  function quote(opt) {
    opt = opt || {};
    var ch = opt.channel === 'parkgolf' ? 'parkgolf' : 'golf';
    var code = opt.code || '';
    var p = code ? prod(code) : null;
    var e = code ? findEntry(code) : null;
    var isPg = ch === 'parkgolf';
    var preset = { label: T(isPg ? '파크골프 단체·맞춤 견적' : '골프 단체·맞춤 견적') };
    if (e && e.gai && e.gai[0]) { preset.region = e.gai[0]; preset.sub = e.gai[1] || ''; }
    else if ((opt.scope || G.scope) === 'dom') { preset.region = 'korea'; preset.sub = ''; }
    if (typeof window.openGroupInquiry !== 'function') { location.hash = '#golf'; return; }
    /* 이미 같은 단체·맞춤 문의 시트가 열려 있으면 새 프리필로 다시 그립니다 */
    var cur = document.getElementById('inqForm');
    if (cur && cur.getAttribute('data-kind') === 'general') { try { window.closeSheet(); } catch (err) { } }
    window.openGroupInquiry(preset);
    setTimeout(function () { applyQuoteForm(ch, p, e); }, 30);
    setTimeout(function () { applyQuoteForm(ch, p, e); }, 160);
  }

  function sheetQuoteHTML(p) {
    if (!isGolf(p)) return '';
    var isPg = isParkGolf(p);
    var label = T(isPg ? '파크골프 단체·맞춤 견적 요청' : '골프 단체·맞춤 견적 요청');
    return '<div class="cq-cta gft-sheet-cta">' +
      '<button type="button" class="btn btn-primary btn-full" data-golf-quote="' + esc(p.code) + '" data-golf-qch="' + (isPg ? 'parkgolf' : 'golf') + '">' +
      (isPg ? '🏌️' : '⛳') + ' ' + esc(label) + '</button>' +
      '<p class="note" style="margin-top:6px">' + esc(T(isPg ? '파크골프 단체·맞춤 견적' : '골프 단체·맞춤 견적')) + ' · ' + esc(T('라운딩 인원·그린피·카트·캐디·숙소 조건을 적어 주시면 담당자가 견적을 드립니다.')) + '</p>' +
    '</div>';
  }

  /* ---------------------------------------------------------------- 이벤트 */
  function onOpenProduct(code) {
    if (!code) return;
    try { if (typeof window.openProduct === 'function') window.openProduct(code); } catch (e) { }
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var el;
    if ((el = t.closest('[data-golf-back]'))) {
      e.preventDefault();
      /* 2026-12-22 — 🔙 뒤로가기: 직전 화면(메인 · 기업 전용관 등)으로 한 단계 복귀 */
      if (window.MM_NAV && MM_NAV.userBack) { try { MM_NAV.userBack(); return; } catch (err0) { } }
      close();
      try { window.scrollTo({ top: 0, behavior: 'auto' }); } catch (err) { }
      return;
    }
    if ((el = t.closest('[data-golf-open]'))) {
      e.preventDefault();
      open(el.getAttribute('data-golf-open') || 'golf');
      return;
    }
    if ((el = t.closest('[data-golf-ch]'))) {
      e.preventDefault();
      G.ch = el.getAttribute('data-golf-ch') === 'parkgolf' ? 'parkgolf' : 'golf';
      G.scope = 'all';
      paint();
      try { if (G.open) history.replaceState(history.state || null, '', location.pathname + location.search + (G.ch === 'parkgolf' ? '#parkgolf' : '#golf')); } catch (e2) { }
      return;
    }
    if ((el = t.closest('[data-golf-scope]'))) {
      e.preventDefault();
      var s = el.getAttribute('data-golf-scope');
      G.scope = (s === 'dom' || s === 'ovs') ? s : 'all';
      paint();
      return;
    }
    if ((el = t.closest('[data-golf-quote-all]'))) {
      e.preventDefault();
      quote({ channel: el.getAttribute('data-golf-quote-all'), scope: G.scope });
      return;
    }
    if ((el = t.closest('[data-golf-quote]'))) {
      e.preventDefault();
      e.stopPropagation();
      quote({ channel: el.getAttribute('data-golf-qch') || G.ch, code: el.getAttribute('data-golf-quote') });
      return;
    }
    if ((el = t.closest('[data-golf-detail]'))) {
      e.preventDefault();
      onOpenProduct(el.getAttribute('data-golf-detail'));
      return;
    }
    if ((el = t.closest('.gft-card'))) {
      onOpenProduct(el.getAttribute('data-golf-code'));
      return;
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var c = e.target && e.target.closest ? e.target.closest('.gft-card') : null;
    if (!c || e.target !== c) return;
    e.preventDefault();
    onOpenProduct(c.getAttribute('data-golf-code'));
  });

  /* ---------------------------------------------------------------- 언어 변경 */
  (function hookRerender() {
    var prev = window.MM_I18N_RERENDER;
    window.MM_I18N_RERENDER = function () {
      try { if (typeof prev === 'function') prev(); } catch (e) { }
      try { paint(); } catch (e2) { }
    };
  })();

  function boot() {
    paint();
    try {
      var h = String(location.hash || '').toLowerCase();
      if (h === '#golf' || h === '#parkgolf') open(h === '#parkgolf' ? 'parkgolf' : 'golf');
    } catch (e) { }
    window.addEventListener('hashchange', function () {
      if (window.MM_NAV && MM_NAV.justRestored && MM_NAV.justRestored()) return;   /* 🔙 popstate 복원으로 인한 해시 변화는 건너뛴다 */
      var h2 = String(location.hash || '').toLowerCase();
      if (h2 === '#golf' || h2 === '#parkgolf') open(h2 === '#parkgolf' ? 'parkgolf' : 'golf');
      else if (G.open) close();   /* 다른 해시(#hotels · #products · #living …)로 이동하면 채널 화면을 닫는다 */
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.MM_GOLF = {
    v: '20261222a',
    open: open,
    close: close,
    paint: paint,
    quote: quote,
    isGolf: isGolf,
    isParkGolf: isParkGolf,
    sheetQuoteHTML: sheetQuoteHTML,
    state: function () { return { ch: G.ch, scope: G.scope, open: G.open }; },
    counts: function () {
      var d = D();
      var f = function (x) { x = x || {}; return { dom: (x.domestic || []).length, ovs: (x.overseas || []).length }; };
      return { golf: f(d.golf), parkgolf: f(d.parkgolf) };
    }
  };
})();
