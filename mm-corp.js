/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: mm-corp.js
  Origin: MTM-ORIGIN-20261209-CAB98972
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  https://mantomankorea.com/rights.html

  기업 전용(B2E) 임직원 전용관 (2026-12-20)
  · /corp/ 처럼 기업 코드(CORP-)로 들어온 경우(또는 ?agency=CORP-XXXX)에만 동작합니다.
  · 첫 화면 위에 「기업 전용 빠른 메뉴」를 넣습니다 —
      출장 호텔(#hotels) · 출장 항공(실시간 항공권) · 단체·출장 문의(AI 맞춤) ·
      AI 통역 · 24시간 SOS + 기업 관리자 정산 리포트 안내(memberstourkorea.com/#settle).
  · 일반 맨투맨 주소(/)와 판매사 화이트라벨(/amen/ 등 AGT-)에서는 아무 일도 하지 않습니다.
*/
(function () {
  'use strict';

  function isCorp(ag) {
    return !!(ag && (ag.kind === 'corp' || /^CORP-/.test(String(ag.code || ''))));
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var CSS = ''
    + '.mmcorp{background:linear-gradient(180deg,#EAF7F5 0%,#F7FCFB 100%);border-bottom:1px solid #CFE9E6;padding:14px 0 12px}'
    + '.mmcorp .mmcorp-head{display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px;margin-bottom:10px}'
    + '.mmcorp .mmcorp-id{display:flex;align-items:center;flex-wrap:wrap;gap:6px 8px;min-width:0}'
    + '.mmcorp .mmcorp-bdg{display:inline-flex;align-items:center;gap:4px;background:#0D9488;color:#fff;font-size:11px;font-weight:800;letter-spacing:.02em;border-radius:999px;padding:4px 9px}'
    + '.mmcorp .mmcorp-id b{font-size:16px;font-weight:800;letter-spacing:-.03em;color:#0B2228}'
    + '.mmcorp .mmcorp-id b em{font-style:normal;color:#0B6B67}'
    + '.mmcorp .mmcorp-code{font-size:11px;color:#5d7078;font-weight:700}'
    + '.mmcorp .mmcorp-code code{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11.5px;font-weight:800;color:#0B6B67;background:#fff;border:1px solid #BDE9E4;border-radius:6px;padding:2px 6px}'
    + '.mmcorp .mmcorp-note{margin-left:auto;font-size:11.5px;font-weight:700;color:#6b7f7d}'
    + '.mmcorp .mmcorp-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}'
    + '.mmcorp .mmcorp-i{display:flex;align-items:center;gap:8px;width:100%;min-width:0;padding:10px 11px;border:1px solid #CFE9E6;border-radius:14px;background:#fff;color:inherit;font:inherit;text-align:left;text-decoration:none;cursor:pointer;box-shadow:0 6px 14px -12px rgba(10,120,116,.5);transition:transform .15s,border-color .15s,box-shadow .15s}'
    + '.mmcorp .mmcorp-i:hover,.mmcorp .mmcorp-i:focus-visible{transform:translateY(-1px);border-color:#12B7B0;box-shadow:0 12px 22px -16px rgba(10,120,116,.7)}'
    + '.mmcorp .mmcorp-i .ic{flex:0 0 32px;width:32px;height:32px;border-radius:11px;background:#E8F6F4;display:grid;place-items:center;font-size:17px;line-height:1}'
    + '.mmcorp .mmcorp-i .tx{min-width:0;display:flex;flex-direction:column;line-height:1.22}'
    + '.mmcorp .mmcorp-i .tx b{font-size:13px;font-weight:800;letter-spacing:-.03em;color:#0B2228;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.mmcorp .mmcorp-i .tx small{font-size:10.5px;font-weight:600;color:#6b7f7d;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.mmcorp .mmcorp-i .go{margin-left:auto;color:#0D9488;font-weight:800;font-size:15px;line-height:1}'
    + '.mmcorp .mmcorp-i.mmcorp-sos{border-color:#F3D2C4;background:#FFF9F6}'
    + '.mmcorp .mmcorp-i.mmcorp-sos .ic{background:#FDECE4}'
    + '.mmcorp .mmcorp-i.mmcorp-sos .go{color:#C2502B}'
    + '.mmcorp .mmcorp-admin{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:4px 12px;margin-top:9px;padding:8px 12px;border:1px dashed #BDE9E4;border-radius:11px;background:#fff;font-size:11.5px;line-height:1.5;color:#4a5a66}'
    + '.mmcorp .mmcorp-admin code{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-weight:800;color:#0B6B67}'
    + '.mmcorp .mmcorp-admin a{font-weight:800;color:#0D6E6B;text-decoration:none;white-space:nowrap}'
    + '.mmcorp .mmcorp-admin a:hover{text-decoration:underline}'
    + '@media (max-width:860px){.mmcorp .mmcorp-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.mmcorp .mmcorp-note{display:none}}'
    + '@media (max-width:560px){.mmcorp{padding:11px 0 10px}.mmcorp .mmcorp-id b{font-size:15px}.mmcorp .mmcorp-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.mmcorp .mmcorp-i{padding:9px 9px;gap:7px;border-radius:12px}.mmcorp .mmcorp-i .ic{flex-basis:28px;width:28px;height:28px;font-size:15px;border-radius:9px}.mmcorp .mmcorp-i .tx b{font-size:12.5px}.mmcorp .mmcorp-i .tx small{font-size:10px}.mmcorp .mmcorp-i .go{display:none}.mmcorp .mmcorp-i.mmcorp-sos{grid-column:1/-1}.mmcorp .mmcorp-admin{font-size:11px;padding:7px 10px}}';

  function injectCss() {
    if (document.getElementById('mmCorpCss')) return;
    var st = document.createElement('style');
    st.id = 'mmCorpCss';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  function build(ag) {
    if (document.getElementById('mmCorpBar')) return;
    var main = document.querySelector('main');
    if (!main) return;
    injectCss();
    try { document.documentElement.classList.add('mm-corp-on'); } catch (e) { }
    var name = ag.name || '우리 회사';
    var legal = ag.legal || name;
    var code = ag.code || '';
    var adminUrl = (ag.corp && ag.corp.adminUrl) || 'https://memberstourkorea.com/#settle';

    var sec = document.createElement('section');
    sec.id = 'mmCorpBar';
    sec.className = 'mmcorp';
    sec.setAttribute('aria-label', name + ' 임직원 전용 빠른 메뉴');
    sec.innerHTML =
      '<div class="wrap">' +
        '<div class="mmcorp-head">' +
          '<div class="mmcorp-id">' +
            '<span class="mmcorp-bdg">🏢 기업 전용</span>' +
            '<b>' + esc(name) + ' <em>임직원 전용관</em></b>' +
            '<span class="mmcorp-code">기업 코드 <code>' + esc(code) + '</code></span>' +
          '</div>' +
          '<span class="mmcorp-note">출장 · 복지 여행을 한 곳에서 — 별도 가입 없이 바로 이용</span>' +
        '</div>' +
        '<div class="mmcorp-grid">' +
          '<a class="mmcorp-i" href="#hotels" data-corp-act="hotels"><span class="ic" aria-hidden="true">🏨</span><span class="tx"><b>출장 호텔</b><small>실시간 최저가 검색</small></span><span class="go" aria-hidden="true">›</span></a>' +
          '<button type="button" class="mmcorp-i" data-act="flights"><span class="ic" aria-hidden="true">✈️</span><span class="tx"><b>출장 항공</b><small>실시간 항공권 조회</small></span><span class="go" aria-hidden="true">›</span></button>' +
          '<button type="button" class="mmcorp-i" data-corp-act="group"><span class="ic" aria-hidden="true">🧭</span><span class="tx"><b>단체·출장 문의</b><small>AI 맞춤 견적</small></span><span class="go" aria-hidden="true">›</span></button>' +
          '<button type="button" class="mmcorp-i" data-act="ai-tr-out"><span class="ic" aria-hidden="true">🗣</span><span class="tx"><b>AI 통역</b><small>15개 국어 · 듣기</small></span><span class="go" aria-hidden="true">›</span></button>' +
          '<button type="button" class="mmcorp-i mmcorp-sos" data-act="sos-out"><span class="ic" aria-hidden="true">🆘</span><span class="tx"><b>24시간 SOS</b><small>긴급 연락 010-6321-5945</small></span><span class="go" aria-hidden="true">›</span></button>' +
        '</div>' +
        '<div class="mmcorp-admin">' +
          '<span>📊 <b>기업 관리자</b> — <code>' + esc(code) + '</code> 코드로 접수된 예약·문의는 멤버스투어 정산·ERP에서 코드별로 집계됩니다.</span>' +
          '<a href="' + esc(adminUrl) + '" target="_blank" rel="noopener">기업 정산 리포트 열기 ↗</a>' +
        '</div>' +
      '</div>';

    main.insertBefore(sec, main.firstChild);

    /* 해시 링크(#hotels 등)는 <base href="/"> 때문에 루트(/)로 나가 버립니다 —
       기업 전용관(/corp/) 안에서 머물며 해당 섹션으로 스크롤되게 잡아 줍니다 */
    if (!window.__MM_CORP_HASH__) {
      window.__MM_CORP_HASH__ = true;
      document.addEventListener('click', function (e) {
        var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
        if (!a) return;
        var h = a.getAttribute('href') || '';
        if (h.charAt(0) !== '#') return;
        e.preventDefault();
        if (h.length < 2) return;
        try { history.replaceState(null, '', location.pathname + location.search + h); } catch (err) { }
        var el = null;
        try { el = document.querySelector(h); } catch (err) { }
        if (!el) return;
        if (window.MM_REVEAL) { try { window.MM_REVEAL(h); } catch (err) { } }
        if (el.classList.contains('mm-extra')) { try { el.classList.add('mm-force-show'); } catch (err) { } }
        setTimeout(function () {
          try { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (err) { try { el.scrollIntoView(); } catch (e2) { } }
        }, 30);
      }, true);
    }

    /* 단체·출장 문의 — 시트를 대표(법인·단체 행사) 유형으로 미리 골라 엽니다 */
    var gb = sec.querySelector('[data-corp-act="group"]');
    if (gb) {
      gb.addEventListener('click', function (e) {
        e.preventDefault();
        if (typeof window.openGroupInquiry === 'function') {
          window.openGroupInquiry({ label: '기업 출장 · 복지' });
          setTimeout(function () {
            try {
              var t = document.getElementById('gaiType');
              if (t && !t.value) { t.value = 'corporate'; t.dispatchEvent(new Event('change', { bubbles: true })); }
              var m = document.getElementById('gaiMsg');
              if (m && !m.value) m.value = legal + ' 임직원 출장·복지 여행 문의입니다.';
            } catch (err) { }
          }, 80);
        } else {
          /* 폴백 — 기본 단체·맞춤 문의 버튼 클릭 */
          var tmp = document.createElement('button');
          tmp.type = 'button'; tmp.setAttribute('data-act', 'group-inquiry'); tmp.setAttribute('data-gq-label', '기업 출장 · 복지');
          tmp.style.display = 'none'; document.body.appendChild(tmp); tmp.click(); tmp.remove();
        }
      });
    }

    try { window.dispatchEvent(new CustomEvent('mm:corp', { detail: { agency: ag } })); } catch (e) { }
  }

  function boot() {
    var ag = window.__MM_AGENCY__;
    if (isCorp(ag)) build(ag);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.addEventListener('mm:whitelabel', function (e) {
    var ag = (e && e.detail && e.detail.agency) || window.__MM_AGENCY__;
    if (isCorp(ag)) setTimeout(function () { build(ag); }, 0);
  });

  window.MM_CORP = { build: build, isCorp: isCorp };
})();
