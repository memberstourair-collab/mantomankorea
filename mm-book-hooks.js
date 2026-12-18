/*
  MAN TO MAN Korea — proprietary file: mm-book-hooks.js
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  「내 예약」 통합 장바구니 ↔ 맨투맨코리아 화면 연결 (2026-12-16)
  · 상품 상세 시트에 「🛒 내 예약에 담기」 버튼을 붙입니다 (DOM 주입)
  · 지니 AI 답변 아래에 실제 상품 추천 카드(담기·상세보기·모아보기)를 붙입니다
  · 헤더·탭의 「내 예약」은 통합 장바구니로 연결합니다
*/
(function () {
  'use strict';
  if (!window.MTA_BOOK) return;
  var MB = window.MTA_BOOK;

  function L() { return (window.MM_I18N && window.MM_I18N.lang) ? window.MM_I18N.lang() : (typeof lang !== 'undefined' ? lang : 'ko'); }
  function nameOf(p) { return (L() !== 'ko' && p.en) ? p.en : p.ko; }
  function won(n) { try { return money(n); } catch (e) { return String(n); } }

  /* ---------------------------------------------------------- 카탈로그 */
  window.MTA_BOOK_CATALOG = function () {
    /* 📺 엠라이브(M-Live) 상품(region='live')은 여행 투어 카탈로그에서 뺍니다 — 엠라이브 쇼핑관에서 따로 담습니다 (2026-12-19) */
    var list = (window.PRODUCTS || []).filter(function (p) { return p && p.region !== 'live'; }).map(function (p) {
      var days = p.days ? p.days + '일' + (p.nights ? p.nights + '박' : '') : '';
      return {
        id: p.code, code: p.code, cat: 'tour',
        title: nameOf(p), titleEn: p.en || '', region: p.region || '',
        sub: [days, (window.regionLabel ? regionLabel(p.region) : '')].filter(Boolean).join(' · '),
        price: Number(p.price) > 0 ? Number(p.price) : null,
        tags: [(p.theme || ''), ((p.style || []).join ? (p.style || []).join(' ') : '')].join(' '),
        detail: { fn: 'product', code: p.code }
      };
    });
    return list;
  };

  /* ------------------------------------------------ 「내 예약」 → 통합 장바구니 */
  if (typeof window.openMyBookings === 'function') {
    var _mb = window.openMyBookings;
    window.openMyBookings = function () { MB.open(); };
  }

  /* ------------------------------------------- 상품 상세 시트에 담기 버튼 */
  function productOf(code) {
    var list = window.PRODUCTS || [];
    for (var i = 0; i < list.length; i++) if (list[i].code === code) return list[i];
    return null;
  }
  function paintAddRow() {
    var panel = document.querySelector('#sheet .panel');
    if (!panel) return;
    var box = panel.querySelector('.price-box');
    if (!box || panel.querySelector('.mbk-addrow')) return;
    var code = panel.getAttribute('data-code') || '';
    if (!code) {
      var btn = box.querySelector('[data-act="book"]');
      code = btn ? btn.getAttribute('data-code') : '';
    }
    var p = code ? productOf(code) : null;
    if (!p) return;
    var wrap = document.createElement('div');
    wrap.className = 'mbk-addrow';
    wrap.style.margin = '8px 0 2px';
    wrap.innerHTML = MB.addBtn({
      cat: 'tour', code: p.code, title: nameOf(p),
      sub: (p.days ? p.days + '일' : ''), price: Number(p.price) > 0 ? Number(p.price) : null,
      pax: 1, qty: 1
    }) + ' <button type="button" class="mbk-add" data-mbk-open style="background:#F7FCFB">📦 ' +
      (L() === 'en' ? 'My bookings' : '내 예약') + ' <b data-mbk-badge style="display:none"></b></button>';
    box.parentNode.insertBefore(wrap, box.nextSibling);
    MB.badge();
  }
  if (typeof window.openProduct === 'function') {
    var _op = window.openProduct;
    window.openProduct = function (code) {
      _op(code);
      setTimeout(paintAddRow, 30);
      setTimeout(paintAddRow, 220);
    };
  }

  /* ------------------------------------------------------ 지니 AI 추천 카드 */
  function renderRecoBlocks() {
    var box = document.getElementById('genieMsgs');
    if (!box || !window.GENIE) return;
    var msgs = window.GENIE.msgs || [];
    var lastUser = '';
    var bots = [];
    msgs.forEach(function (m) {
      if (m.role === 'user') lastUser = m.text;
      else if (m.role === 'bot') bots.push({ m: m, ask: lastUser });
    });
    var nodes = box.querySelectorAll('.gm.reco');
    for (var i = 0; i < nodes.length; i++) nodes[i].parentNode.removeChild(nodes[i]);
    /* 마지막 봇 답변 한 곳에만 카드를 붙입니다 (대화가 길어져도 화면이 넘치지 않게) */
    var pick = null;
    for (var j = bots.length - 1; j >= 0; j--) {
      var r = MB.recoFor(bots[j].ask);
      if (r && r.length) { pick = { list: r, after: bots[j].m }; break; }
    }
    if (!pick) {
      var lastAsk = '';
      for (var q = msgs.length - 1; q >= 0; q--) if (msgs[q].role === 'user') { lastAsk = msgs[q].text; break; }
      var r2 = MB.recoFor(lastAsk);
      if (r2 && r2.length) pick = { list: r2, after: null };
    }
    if (!pick) return;
    var kids = box.children;
    var target = null;
    var idx = -1, k;
    if (pick.after && pick.after.text) {
      for (k = 0; k < kids.length; k++) if (kids[k].textContent && kids[k].textContent.indexOf(String(pick.after.text).slice(0, 24)) === 0) idx = k;
    }
    if (idx >= 0) target = kids[idx];
    var d = document.createElement('div');
    d.className = 'gm bot reco';
    d.style.marginLeft = '30px';
    d.innerHTML = MB.recoHTML(pick.list);
    if (target && target.parentNode) target.parentNode.insertBefore(d, target.nextSibling);
    else box.appendChild(d);
    box.scrollTop = box.scrollHeight;
  }
  if (typeof window.genieRender === 'function') {
    var _gr = window.genieRender;
    window.genieRender = function () {
      _gr();
      try { renderRecoBlocks(); } catch (e) { /* ignore */ }
    };
  }

  /* -------------------------------------------- 지니 AI 실행 칩 (빠른 실행) */
  function chips() {
    var q = document.getElementById('genieQuick');
    if (!q || document.getElementById('genieAct')) return;
    var row = document.createElement('div');
    row.className = 'genie-quick';
    row.id = 'genieAct';
    row.style.cssText = 'display:flex;flex-wrap:nowrap;gap:6px;overflow-x:auto;padding:6px 12px;scrollbar-width:none';
    row.innerHTML =
      '<button type="button" data-mbk-open>🧺 내 예약 장바구니</button>' +
      '<button type="button" data-ga="talk">💬 담은 내역 Mtalk</button>' +
      '<button type="button" data-ga="reco">✨ 맞춤 일정·견적</button>' +
      '<button type="button" data-ga="partner">🤝 파트너 상품 등록</button>';
    q.parentNode.insertBefore(row, q.nextSibling);
    Array.prototype.forEach.call(row.querySelectorAll('button'), function (b) {
      b.style.cssText = 'flex:0 0 auto;white-space:nowrap;font-size:11px;padding:6px 9px;border:1px solid #CDE9E4;background:#F1FBFA;color:#067B78;font-weight:800;border-radius:999px;cursor:pointer';
    });
    row.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button[data-ga]') : null;
      if (!b) return;
      var a = b.getAttribute('data-ga');
      if (a === 'reco') { if (window.genieSend) window.genieSend('지금 인기 있는 상품 3개 추천해줘'); return; }
      if (a === 'partner') {
        var w = window.open('https://memberstourkorea.com/#partner', '_blank', 'noopener');
        if (!w) location.href = 'https://memberstourkorea.com/#partner';
        return;
      }
      if (a === 'talk') {
        var h = [];
        try { h = JSON.parse(localStorage.getItem('mta_mybook_hist_v1') || '[]'); } catch (err) { h = []; }
        if (h && h.length && h[0].code) location.assign('talk.html?room=' + encodeURIComponent(h[0].code));
        else { MB.open(); }
        return;
      }
    });
  }

  function boot() {
    chips();
    MB.badge();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 60); });
  else setTimeout(boot, 60);
  setTimeout(boot, 1200);
})();
