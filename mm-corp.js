/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: mm-corp.js
  Origin: MTM-ORIGIN-20261209-CAB98972
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  https://mantomankorea.com/rights.html

  🏢 기업 전용관(B2E) 임직원 전용관 — 동적 연동 v2 (2026-12-21)
  · /corp/ 처럼 기업 코드(CORP-)로 들어온 경우(또는 ?agency=CORP-XXXX)에만 동작합니다.
  · 기업 설정(corp_clients) 불러오기 — ① URL ?c=CORP-… + &d=설정(링크에 담김)
      ② Supabase corp_clients_public(실DB) ③ agencies.json 의 corp 설정(CORP-DEMO)
      ④ 사내 이메일 / 기업코드+인증코드 로그인 (corp_login RPC · 로컬 목록)
    → company_name · brand_color · departments · policy(허용 캐빈 · 1박 상한 · 자동승인 기준액 ·
      복지지원% · 월말 정산일)가 이 기업 것으로 동적으로 바뀝니다.
  · 상품 카드 · 예약 폼에 「✓ 출장 규정 이내 · 자동 승인」 / 「⚠️ … 팀장 승인 필요」 실시간 배지,
    부서 · 사번 · 직원명 · 결제수단(법인 후불 / 임직원 복지포인트 / 법인카드) · 항공 캐빈 입력.
  · 예약 저장(bookings) 요청에 업무 규정 메타([CORP_META])를 함께 넣습니다 —
    DB 에 corp_meta jsonb 열이 생기면 그 열에도, 없으면 메모(note) 태그로 멤버스 올인원(#corp)이 읽습니다.
  · 일반 맨투맨 주소(/)와 판매사 화이트라벨(/amen/ 등 AGT-)에서는 아무 일도 하지 않습니다.
  · 🚪 맨투맨코리아 홈 나가기 (2026-12-22) — /corp/ 상단에 「← 맨투맨코리아 홈」 알약 버튼(#mmCorpExitBar)을
    항상 표시하고(스크롤해도 고정 · /corp/ 에서 여는 모든 시트 상단 바에도 함께), 누르면 즉시 /(맨투맨코리아 본체)로
    나갑니다. 「← 뒤로가기」도 history 맨 처음이면 / 로 빠져나옵니다(MM_NAV.userBack 보정).
    데모 기업(CORP-DEMO)이면 상단 힌트·시트 배지·제목에 (데모) 를 함께 보여 줍니다.
  · 🏛️ M·I·C·E 4축 + 30초 맞춤 견적(RFP) + 파트너 포트폴리오 (2026-12-24)
    — 기업행사·MICE 전문 파트너는 고정 상품가가 아니라 「목적(M/I/C/E) → RFP(제안 요청) → 맞춤 견적」 구조로 응대합니다.
    — 대시보드에 「🏛️ MICE · 기업행사 맞춤」 배너·타일을 추가하고, 전용 시트(miceSheet)에서
      M·I·C·E 4축 목적 탭 · 30초 RFP 폼 · 파트너 포트폴리오 카드 슬롯(샘플 배지 · 금액 없음)을 제공합니다.
    — RFP 접수: Supabase inquiries (kind='mice_rfp' · corp_meta.inquiry_type='mice_rfp' · [CORP_META])
      → 실패 시 기기 저장 + 메일토(memberstour@kakao.com) 폴백 안내 → 성공 시 「✅ 접수 완료」 배지.
    — 기존 CORP-DEMO 로그인 · 출장 규정 · 쿠칭 4박6일 MICE · 베이징 로봇격투 Track B(MTA-OB-BJRB-B) · ← 나가기는 그대로 보존.
*/
(function () {
  'use strict';

  var DB_URL = 'https://bbrdnbmhdpkxvzoqtbjs.supabase.co';
  var DB_KEY = 'sb_publishable_KRQt77DpmURpjOVdbA8Qpg_plVaDsHT';
  var LS_AGENT = 'mta_agent_v1';
  var LS_SESSION = 'mm_corp_session_v1';
  var LS_REG = 'mm_corp_reg_v1';
  var SS_DB = 'mm_corp_db_v1';           /* 이 탭에서 corp_clients_public 이 있는지 확인한 결과 (ok/down) */

  var CABIN_KO = { economy: '이코노미', premium: '프리미엄 이코노미', business: '비즈니스', first: '퍼스트' };
  var PAY = [
    { id: 'corp', label: '법인 후불 (월말 통합 정산)', short: '법인후불' },
    { id: 'points', label: '임직원 복지포인트', short: '복지포인트' },
    { id: 'card', label: '법인카드', short: '법인카드' }
  ];
  var PAY_KO = { corp: '법인 후불 (월말 통합 정산)', points: '임직원 복지포인트', card: '법인카드' };
  var PAY_SHORT = { corp: '법인후불', points: '복지포인트', card: '법인카드' };
  var DEFAULT_POLICY = { cabins: ['economy'], hotelCap: 200000, approvalThreshold: 500000, welfarePct: 50, settleDay: 25, businessExecOnly: true };
  var DEFAULT_DEPTS = ['임원실', '경영지원팀', '영업팀', '기술팀'];
  /* 🏢 기업 7대 구분 (2026-12-25) — 일반기업 · 대기업·상장사 · 협회·동문사 · 학교·교육기관 · 상조·라이프케어 · 종교·성지순례 · 공공·기타 */
  var CORP_TYPES = [
    { id: 'general', label: '일반기업 (중소·중견)', ic: '🏢' },
    { id: 'enterprise', label: '대기업·상장사', ic: '🏛️' },
    { id: 'association', label: '협회·동문사', ic: '🤝' },
    { id: 'school', label: '학교·교육기관', ic: '🎓' },
    { id: 'sangjo', label: '상조·라이프케어', ic: '🕊️' },
    { id: 'religion', label: '종교·성지순례', ic: '⛪' },
    { id: 'public', label: '공공·기타', ic: '🏛' }
  ];
  var CORP_TYPE_MAP = {}; CORP_TYPES.forEach(function (x) { CORP_TYPE_MAP[x.id] = x; });
  function corpTypeOf(c) { var k = String((c && c.corp_type) || 'general'); return CORP_TYPE_MAP[k] || CORP_TYPE_MAP.general; }
  /* 👥 [샘플] CORP-DEMO 임직원 3명 — 실DB RPC 가 없을 때만 쓰는 데모 값 (실제 개인정보 아님) */
  var DEMO_EMPLOYEES = [
    { emp_no: 'DEMO-001', name: '[샘플] 김샘플', dept: '임원실', title: '부장', email_masked: 'd***@samplecorp.example', verified: true },
    { emp_no: 'DEMO-002', name: '[샘플] 박샘플', dept: '영업팀', title: '대리', email_masked: 'd***@samplecorp.example', verified: true },
    { emp_no: 'DEMO-003', name: '[샘플] 이샘플', dept: '기술팀', title: '사원', email_masked: 'd***@samplecorp.example', verified: true }
  ];
  /* 💳 [샘플] CORP-DEMO 법인카드 — 실DB corp_billing_cards_public 이 없을 때 표시 (카드번호·CVC 없음 · 끝 4자리만) */
  var DEMO_CARDS = [
    { card_label: '[샘플] 영업부 법인카드', issuer: '신한카드', last4: '1234', dept_scope: 'ALL', per_tx_limit_krw: 1000000, monthly_limit_krw: 5000000, is_default: true, status: 'pending_pg', sample: true }
  ];

  var CORP = { cfg: null, source: '', dbReady: false, extReady: false, pending: null, bar: null, sheets: {}, extra: { cards: null, cardSrc: '', empStats: null, empList: null, empSrc: '', fetchedCode: '', dbLoaded: false } };

  /* ------------------------------------------------------------ helpers */
  function isCorp(ag) { return !!(ag && (ag.kind === 'corp' || /^CORP-/.test(String(ag.code || '')))); }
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
  function won(n) { var f = (typeof window.money === 'function') ? window.money : function (x) { return Number(x || 0).toLocaleString('ko-KR'); }; return f(n); }
  function arr(v) { if (Array.isArray(v)) return v.slice(); if (typeof v === 'string') { try { var x = JSON.parse(v); return Array.isArray(x) ? x : []; } catch (e) { return []; } } return []; }
  function obj(v) { if (v && typeof v === 'object') return v; if (typeof v === 'string') { try { var x = JSON.parse(v); return (x && typeof x === 'object') ? x : {}; } catch (e) { return {}; } } return {}; }
  function b64uEnc(s) {
    try { return btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); } catch (e) { return ''; }
  }
  function b64uDec(s) {
    try {
      s = String(s || '').replace(/-/g, '+').replace(/_/g, '/');
      while (s.length % 4) s += '=';
      return decodeURIComponent(escape(atob(s)));
    } catch (e) { return ''; }
  }
  function readJson(key) { try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return null; } }
  function writeJson(key, v) { try { if (v == null) localStorage.removeItem(key); else localStorage.setItem(key, JSON.stringify(v)); } catch (e) { } }
  function langNow() { try { return (window.MM_I18N && MM_I18N.lang) ? MM_I18N.lang() : 'ko'; } catch (e) { return 'ko'; } }
  /* 동적으로 숫자·값이 섞이는 문구용 — 사전(mm-i18n-data.js)의 ko 키를 현재 언어로 (없으면 ko 그대로) */
  function tl(ko) {
    try {
      var lg = langNow(); if (lg === 'ko') return ko;
      var row = (window.MM_I18N_DATA || {})[ko];
      if (row) return row[lg] || row.en || ko;
    } catch (e) { }
    return ko;
  }
  function cabinLabel(c) { return tl(CABIN_KO[c] || c); }

  /* ------------------------------------------------------------ color / logo */
  function hexRgb(hex) {
    var h = String(hex || '').replace('#', '').trim();
    if (h.length === 3) h = h.charAt(0) + h.charAt(0) + h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2);
    if (!/^[0-9a-fA-F]{6}$/.test(h)) h = '0F5B5A';
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function toHex(r, g, b) { function p(x) { x = Math.max(0, Math.min(255, Math.round(x))); return (x < 16 ? '0' : '') + x.toString(16); } return '#' + p(r) + p(g) + p(b); }
  function mix(hex, target, w) { var a = hexRgb(hex); var t = hexRgb(target); return toHex(a[0] + (t[0] - a[0]) * w, a[1] + (t[1] - a[1]) * w, a[2] + (t[2] - a[2]) * w); }
  function darken(hex, w) { return mix(hex, '#0B2228', w); }
  function lighten(hex, w) { return mix(hex, '#FFFFFF', w); }
  function normColor(c) { var h = String(c || '').trim(); if (/^#[0-9a-fA-F]{3}$/.test(h) || /^#[0-9a-fA-F]{6}$/.test(h)) return h.length === 4 ? ('#' + h[1] + h[1] + h[2] + h[2] + h[3] + h[3]) : h; return '#0F5B5A'; }
  function corpLogo(cfg) {
    if (cfg && cfg.logo) return cfg.logo;
    var col = normColor(cfg && cfg.brand_color);
    var nm = String((cfg && cfg.company_name) || 'C').replace(/^\(주\)\s*|^주식회사\s*/, '').trim();
    var ch = nm.charAt(0) || 'C';
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" rx="26" fill="' + col + '"/><text x="48" y="63" text-anchor="middle" font-family="Pretendard,\'Apple SD Gothic Neo\',\'Malgun Gothic\',sans-serif" font-size="46" font-weight="800" fill="#ffffff">' + esc(ch).replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</text></svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
  function applyBrandColor(hex) {
    var col = normColor(hex);
    try {
      var de = document.documentElement.style;
      de.setProperty('--corp', col);
      de.setProperty('--corp-deep', darken(col, 0.22));
      de.setProperty('--corp-soft', lighten(col, 0.9));
      de.setProperty('--corp-line', lighten(col, 0.72));
      /* 맨투맨 화면 전체 포인트 색 — 기업 브랜드 컬러로 */
      de.setProperty('--teal', col);
      de.setProperty('--teal-deep', darken(col, 0.22));
      de.setProperty('--teal-soft', lighten(col, 0.9));
      de.setProperty('--teal-line', lighten(col, 0.72));
      var tm = document.querySelector('meta[name="theme-color"]'); if (tm) tm.setAttribute('content', col);
    } catch (e) { }
  }

  /* ------------------------------------------------------------ config normalize */
  function normPolicy(p) {
    p = obj(p) || {};
    var pol = {
      cabins: (arr(p.cabins).length ? arr(p.cabins) : DEFAULT_POLICY.cabins).map(function (c) { return String(c).toLowerCase(); }),
      hotelCap: Number(p.hotelCap != null ? p.hotelCap : DEFAULT_POLICY.hotelCap) || 0,
      approvalThreshold: Number(p.approvalThreshold != null ? p.approvalThreshold : DEFAULT_POLICY.approvalThreshold) || 0,
      welfarePct: Math.max(0, Math.min(100, Number(p.welfarePct != null ? p.welfarePct : DEFAULT_POLICY.welfarePct) || 0)),
      settleDay: Math.max(1, Math.min(31, Number(p.settleDay != null ? p.settleDay : DEFAULT_POLICY.settleDay) || 25)),
      businessExecOnly: (p.businessExecOnly == null) ? true : !!p.businessExecOnly
    };
    return pol;
  }
  function normCfg(row) {
    row = row || {};
    var deps = arr(row.departments).map(function (d) { return String(typeof d === 'string' ? d : (d && (d.name || d.label)) || '').trim(); }).filter(Boolean);
    if (!deps.length) deps = DEFAULT_DEPTS.slice();
    return {
      corp_code: String(row.corp_code || row.code || '').toUpperCase(),
      /* 2026-12-28 — 체험용 기업(CORP-DEMO): 실DB·옛 캐시에 데모 회사명(샘플기업 (데모) · 예시 기업 (미리보기) · Example Company (Preview))이 남아 있어도 화면에는 「체험용 기업」으로 표시 */
      company_name: (function (code, nm) {
        var v = String(nm || '').trim();
        if (String(code || '').toUpperCase() === 'CORP-DEMO') {
          if (!v || /^(샘플기업|Sample Corp|예시 기업|Example Company|체험용 기업)/i.test(v)) return '체험용 기업';
        }
        return v || '우리 회사';
      })(row.corp_code || row.code, row.company_name || row.name),
      brand_color: normColor(row.brand_color || row.brandColor || '#0F5B5A'),
      email_domain: String(row.email_domain || row.emailDomain || '').replace(/^@/, '').trim().toLowerCase(),
      corp_type: CORP_TYPE_MAP[String(row.corp_type || 'general')] ? String(row.corp_type || 'general') : 'general',
      auto_approve_domain: !!row.auto_approve_domain,
      departments: deps,
      policy: normPolicy(row.policy),
      logo: row.logo || '',
      manager_name: row.manager_name || '',
      from: row.from || ''
    };
  }
  function cfgFromAgency(ag) {
    if (!ag) return null;
    var c = (ag.corp && typeof ag.corp === 'object') ? ag.corp : {};
    return normCfg({
      corp_code: ag.code || 'CORP-DEMO', company_name: ag.name || '우리 회사',
      brand_color: c.brandColor || c.brand_color || '#0F5B5A',
      email_domain: c.emailDomain || c.email_domain || '',
      departments: c.departments || DEFAULT_DEPTS,
      policy: c.policy || DEFAULT_POLICY,
      logo: ag.logo || '', manager_name: c.managerName || ''
    });
  }
  function payloadCfg(cfg) {
    var c = normCfg(cfg);
    return { v: 1, corp_code: c.corp_code, company_name: c.company_name, brand_color: c.brand_color, email_domain: c.email_domain, departments: c.departments, policy: c.policy, corp_type: c.corp_type };
  }

  /* ------------------------------------------------------------ Supabase (corp_clients_public · corp_login) */
  function dbState() { try { return sessionStorage.getItem(SS_DB) || ''; } catch (e) { return ''; } }
  function dbSet(v) { try { sessionStorage.setItem(SS_DB, v); } catch (e) { } }
  function dbFetch(path, opt) {
    opt = opt || {};
    return fetch(DB_URL.replace(/\/$/, '') + '/rest/v1/' + path, {
      method: opt.method || 'GET',
      headers: { 'apikey': DB_KEY, 'Authorization': 'Bearer ' + DB_KEY, 'Content-Type': 'application/json' },
      body: opt.body ? JSON.stringify(opt.body) : undefined,
      cache: 'no-store'
    }).then(function (r) {
      if (r.status === 404) { dbSet('down'); var e = new Error('corp db not ready'); e.dbDown = true; throw e; }
      if (!r.ok) return r.text().then(function (x) { throw new Error('corp db ' + r.status + ' ' + String(x).slice(0, 120)); });
      return r.text().then(function (x) { try { return x ? JSON.parse(x) : null; } catch (e2) { return null; } });
    });
  }
  function dbLookupByCode(code) {
    if (!code || dbState() === 'down') return Promise.resolve(null);
    return dbFetch('corp_clients_public?corp_code=eq.' + encodeURIComponent(code) + '&select=*&limit=1')
      .then(function (rows) { dbSet('ok'); return (rows && rows[0]) ? rows[0] : null; });
  }
  function dbLogin(payload) {
    if (dbState() === 'down') return Promise.reject(new Error('down'));
    return dbFetch('rpc/corp_login', { method: 'POST', body: payload }).then(function (rows) {
      dbSet('ok');
      return (Array.isArray(rows) && rows[0]) ? rows[0] : null;
    });
  }
  /* 선택 기능(임직원 명단 · 법인카드 · 라이프 파트) — 테이블이 아직 없어도 dbState 를 down 시키지 않는 별도 fetch */
  function dbTry(path, opt) {
    opt = opt || {};
    return fetch(DB_URL.replace(/\/$/, '') + '/rest/v1/' + path, {
      method: opt.method || 'GET',
      headers: { 'apikey': DB_KEY, 'Authorization': 'Bearer ' + DB_KEY, 'Content-Type': 'application/json' },
      body: opt.body ? JSON.stringify(opt.body) : undefined, cache: 'no-store'
    }).then(function (r) {
      if (!r.ok) throw new Error('opt db ' + r.status);
      return r.text().then(function (x) { try { return x ? JSON.parse(x) : null; } catch (e2) { return null; } });
    });
  }

  /* ---------- 🏢 기업 7대 구분 · 👥 임직원 명단 · 💳 법인카드 (PG 준비) (2026-12-25) ---------- */
  function loadCorpExtra() {
    var cfg = CORP.cfg; if (!cfg) return;
    var code = cfg.corp_code || '';
    var demo = isCorpDemo();
    if (CORP.extra.fetchedCode === code && CORP.extra.dbLoaded) return;
    CORP.extra = { cards: null, cardSrc: '', empStats: null, empList: null, empSrc: '', fetchedCode: code, dbLoaded: false };
    if (!CORP.extReady) {
      /* 2026-12-28 — 체험용 미리보기(CORP-DEMO)에는 샘플 임직원 3명 · 샘플 법인카드(신한카드 **** 1234)를 채우지 않습니다 */
      try { refreshCorpSheetIfOpen(); } catch (e) { }
      try { paintCardLine(); } catch (e0) { }
      return;
    }
    var j1 = dbTry('rpc/corp_employee_stats', { method: 'POST', body: { p_corp_code: code } }).then(function (rows) {
      var r = (Array.isArray(rows) && rows[0]) || null;
      if (r) { CORP.extra.empStats = { total: Number(r.total_count) || 0, active: Number(r.active_count) || 0, verified: Number(r.verified_count) || 0, auto_domain: !!r.auto_approve_domain }; CORP.extra.empSrc = 'db'; }
    }).catch(function () { });
    var j2 = dbTry('corp_billing_cards_public?corp_code=eq.' + encodeURIComponent(code) + '&status=neq.deleted&select=corp_code,card_label,issuer,last4,pg_provider,dept_scope,per_tx_limit_krw,monthly_limit_krw,is_default,status&order=is_default.desc,created_at.asc&limit=20')
      .then(function (rows) { if (Array.isArray(rows)) { CORP.extra.cards = rows; CORP.extra.cardSrc = 'db'; } }).catch(function () { })
    Promise.all([j1, j2]).then(function () {
      /* 2026-12-28 — 체험용 미리보기(CORP-DEMO)는 DB에 들어 있는 샘플 임직원 수·샘플 법인카드를 화면에 쓰지 않습니다 */
      if (demo) { CORP.extra.empStats = null; CORP.extra.empList = null; CORP.extra.empSrc = ''; CORP.extra.cards = null; CORP.extra.cardSrc = ''; }
      CORP.extra.dbLoaded = true;
      try { refreshCorpSheetIfOpen(); } catch (e) { }
      try { paintCardLine(); } catch (e0) { }
    });
  }
  function refreshCorpSheetIfOpen() {
    var panel = document.getElementById('panel');
    if (panel && panel.querySelector('.corp-sheet') && typeof window.showSheet === 'function') {
      var keep = 0; try { keep = panel.scrollTop || 0; } catch (e0) { }
      try { window.showSheet(corpSheetHTML()); } catch (e) { }
      try { panel.scrollTop = keep; } catch (e1) { }   /* 데이터 도착으로 다시 그릴 때는 보던 위치 유지 */
    }
  }
  function corpEmpSummaryText() {
    if (isCorpDemo()) return tl('체험용 미리보기 · 임직원 명단은 도입 후 사내 이메일·CSV로 자동 승인됩니다');
    var st = CORP.extra.empStats;
    if (!st) return tl('임직원 명단 연결 대기');
    var s = tl('등록 {n}명').replace('{n}', String(st.total)) + ' · ' + tl('재직 {n}명').replace('{n}', String(st.active)) + ' · ' + tl('인증 {n}명').replace('{n}', String(st.verified));
    if (st.sample) s = tl('[샘플]') + ' ' + s;
    return s;
  }
  function corpEmpSummaryHtml() {
    var st = CORP.extra.empStats || {};
    return '<div class="cs-hr" id="corpEmpSummary" role="status">' +
      '<span class="cs-hr-ic" aria-hidden="true">👥</span>' +
      '<span class="cs-hr-tx"><b>' + esc(tl('임직원 명단')) + '</b>' + (st.auto_domain ? ' <span class="cs-hr-on">' + esc(tl('사내 도메인 자동 승인')) + '</span>' : '') +
      '<small>' + esc(corpEmpSummaryText()) + ' · ' + esc(tl('휴대폰·이메일 원문은 비공개')) + '</small></span>' +
      '</div>';
  }
  function issuerLabel(x) {
    var s = String(x || '');
    if (langNow() === 'ko') return s;
    var row = (window.MM_I18N_DATA || {})[s];
    return (row && (row[langNow()] || row.en)) ? (row[langNow()] || row.en) : s;
  }
  function pickCorpCard(dept) {
    if (isCorpDemo()) return null;   /* 2026-12-28 — 체험용 미리보기: 샘플 법인카드(신한카드 **** 1234) 노출 안 함 */
    var list = CORP.extra.cards || [];
    var ok = list.filter(function (c) { return c.status !== 'suspended'; });
    if (!ok.length) ok = list;
    if (!ok.length) return null;
    for (var i = 0; i < ok.length; i++) { var c = ok[i]; if ((c.dept_scope === 'ALL' || c.dept_scope === dept || !dept) && c.is_default) return c; }
    for (var j = 0; j < ok.length; j++) { if (ok[j].dept_scope === 'ALL' || ok[j].dept_scope === dept || !dept) return ok[j]; }
    return ok[0];
  }
  function cardLineText(c) {
    if (!c) return '';
    var bits = [];
    if (c.per_tx_limit_krw != null) bits.push(tl('건당 {n}원 한도').replace('{n}', won(Number(c.per_tx_limit_krw))));
    if (c.monthly_limit_krw != null) bits.push(tl('월 {n}원 한도').replace('{n}', won(Number(c.monthly_limit_krw))));
    var st = c.status === 'active' ? tl('카드 연결됨') : (c.status === 'suspended' ? tl('정지됨') : tl('결제 연동 준비 중'));
    return (c.sample ? tl('[샘플]') + ' ' : '') + issuerLabel(c.issuer) + ' · **** ' + esc(String(c.last4 || '')) + (bits.length ? ' · ' + bits.join(' · ') : '') + ' (' + st + ')';
  }
  function cardLineHtml(c) {
    return '<span class="cf-cardline-ic" aria-hidden="true">💳</span>' + esc(tl('법인카드')) + ' ' + esc(cardLineText(c));
  }
  function paintCardLine() {
    var form = document.getElementById('bookForm'); if (!form) return;
    var el = form.querySelector('#bookCorpCardLine'); if (!el) return;
    var pay = form.querySelector('[name="corp_pay"]');
    if (!pay || pay.value !== 'card') { el.hidden = true; return; }
    var dept = form.querySelector('[name="corp_dept"]');
    var card = pickCorpCard(dept ? dept.value : '');
    el.hidden = false;
    if (card) el.innerHTML = cardLineHtml(card);
    else el.textContent = '💳 ' + tl('등록된 법인카드가 없습니다 — 법인 후불 또는 복지포인트로 결제해 주세요.');
  }

  /* ------------------------------------------------------------ local registry (links opened on this device + agencies.json) */
  function regAll() { return readJson(LS_REG) || {}; }
  function remember(cfg) {
    if (!cfg || !cfg.corp_code) return;
    var r = regAll(); r[cfg.corp_code] = normCfg(cfg); writeJson(LS_REG, r);
  }
  function regFind(code) {
    var r = regAll(); code = String(code || '').toUpperCase();
    if (r[code]) return normCfg(r[code]);
    var ag = window.__MM_AGENCY__;
    if (ag && isCorp(ag) && String(ag.code || '').toUpperCase() === code) return cfgFromAgency(ag);
    return null;
  }
  function regFindByEmail(email) {
    email = String(email || '').trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+$/.test(email)) return null;
    var dom = email.split('@')[1];
    var hit = null;
    var r = regAll();
    Object.keys(r).forEach(function (k) { if (!hit && r[k] && r[k].email_domain && String(r[k].email_domain).toLowerCase() === dom) hit = normCfg(r[k]); });
    if (!hit) {
      var ag = window.__MM_AGENCY__;
      if (ag && isCorp(ag)) { var c = cfgFromAgency(ag); if (c.email_domain && c.email_domain.toLowerCase() === dom) hit = c; }
    }
    return hit;
  }

  /* ------------------------------------------------------------ 출장 규정 판정 (자동 승인 / 팀장 승인 필요) */
  function evalPolicy(cfg, p, o) {
    o = o || {};
    var pol = (cfg && cfg.policy) || normPolicy({});
    var flags = [];
    var price = Number(p && p.price) || 0;
    var pax = Math.max(1, parseInt(o.pax, 10) || 1);
    var total = price * pax;
    var nights = Number(p && p.nights) || 0;
    var days = Number(p && p.days) || (nights + 1);
    var perNight = nights > 0 ? Math.round(price / Math.max(1, days)) : 0;
    var cabin = String(o.cabin || 'economy').toLowerCase();
    var cabins = (pol.cabins && pol.cabins.length) ? pol.cabins : ['economy'];
    var dept = String(o.dept || '').trim();

    if (cabin !== 'economy') {
      if (cabins.indexOf(cabin) < 0) {
        flags.push({ code: 'cabin', short: (CABIN_KO[cabin] || cabin) + ' 캐빈 · 팀장 승인 필요',
          msg: (CABIN_KO[cabin] || cabin) + ' 캐빈은 우리 회사 출장 규정에 없는 캐빈입니다 · 팀장 승인 필요' });
      } else if (pol.businessExecOnly && dept !== '임원실') {
        flags.push({ code: 'cabin', short: '임원실 외 ' + (CABIN_KO[cabin] || cabin) + ' · 팀장 승인 필요',
          msg: (CABIN_KO[cabin] || cabin) + ' 캐빈은 임원실 소속만 자동 승인됩니다 · 팀장 승인 필요' });
      }
    }
    if (nights > 0 && Number(pol.hotelCap) > 0 && perNight > Number(pol.hotelCap)) {
      var over = perNight - Number(pol.hotelCap);
      flags.push({ code: 'cap', short: '1박 상한 초과 (+' + won(over) + '원) · 팀장 승인 필요',
        msg: '1박 환산 ' + won(perNight) + '원 — 1박 상한 ' + won(pol.hotelCap) + '원 초과 (+' + won(over) + '원) · 팀장 승인 필요' });
    }
    if (Number(pol.approvalThreshold) > 0 && total > Number(pol.approvalThreshold)) {
      flags.push({ code: 'threshold', short: '기준액 초과 · 팀장 승인 필요',
        msg: '합계 ' + won(total) + '원 — 자동 승인 기준액 ' + won(pol.approvalThreshold) + '원 초과 · 팀장 승인 필요' });
    }
    return { ok: flags.length === 0, flags: flags, total: total, pax: pax, price: price, nights: nights, days: days, perNight: perNight };
  }
  function badgeOf(ev) {
    if (ev.ok) return { ok: true, text: '✓ 출장 규정 이내 · 자동 승인', flags: [] };
    return { ok: false, text: '⚠️ ' + ev.flags[0].short, flags: ev.flags };
  }

  /* ------------------------------------------------------------ 적용 (브랜드·회사명·규정) */
  function applyCorp(cfg, opt) {
    opt = opt || {};
    var c = normCfg(cfg);
    CORP.cfg = c;
    if (opt.source) CORP.source = opt.source;
    CORP.dbReady = (CORP.source === 'db');
    applyBrandColor(c.brand_color);

    /* 화이트라벨(agencies.json) 기업 객체를 이 기업 것으로 바꿔 mm-whitelabel 이 다시 그리게 합니다 */
    var ag = window.__MM_AGENCY__;
    if (ag) {
      ag.code = c.corp_code;
      ag.name = c.company_name;
      ag.legal = c.company_name;
      ag.nameEn = ag.kind === 'corp' ? (ag.nameEn || 'CORPORATE') : (ag.nameEn || '');
      ag.logo = corpLogo(c);
      ag.title = corpTitle(c);
      ag.kicker = '임직원 출장·복지 여행을 한 곳에서';
      ag.corp = {
        demo: !!ag.corp && !!ag.corp.demo, adminUrl: (ag.corp && ag.corp.adminUrl) || 'https://memberstourkorea.com/#corp', sos: (ag.corp && ag.corp.sos) || '',
        brandColor: c.brand_color, departments: c.departments, policy: c.policy, emailDomain: c.email_domain
      };
      try { window.__MM_AGENCY__ = ag; } catch (e) { }
    }
    if (document.title !== corpTitle(c)) document.title = corpTitle(c);
    try { if (window.MM_WHITELABEL && typeof window.MM_WHITELABEL.apply === 'function') window.MM_WHITELABEL.apply(); } catch (e) { }

    /* 판매사·기업 코드 자동 저장 (예약 태깅용) */
    try {
      localStorage.setItem(LS_AGENT, JSON.stringify({ code: c.corp_code, at: new Date().toISOString(), site: 'mm', agency: (ag && ag.slug) || 'corp', name: c.company_name }));
      window.dispatchEvent(new CustomEvent('mta:agent', { detail: { code: c.corp_code } }));
    } catch (e) { }
    remember(c);
    buildBar();
    buildExitBar();
    decorate();
    try { loadCorpExtra(); } catch (e) { }
  }

  /* ------------------------------------------------------------ CSS */
  var CSS = ''
    /* 2026-12-29 — 기업관(/corp/) 한글 단어 단위 줄바꿈(keep-all). 중국어·일본어는 기본 줄바꿈 유지 */
    + 'html.mm-corp-on body{word-break:keep-all;overflow-wrap:break-word}'
    + 'html.mm-corp-on[lang^="zh"] body,html.mm-corp-on[lang^="ja"] body{word-break:normal;overflow-wrap:break-word}'
    + '.mmcorp{background:linear-gradient(180deg,var(--corp-soft,#EAF7F5) 0%,#F7FCFB 100%);border-bottom:1px solid var(--corp-line,#CFE9E6);padding:14px 0 12px}'
    + '.mmcorp .mmcorp-head{display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px;margin-bottom:10px}'
    + '.mmcorp .mmcorp-id{display:flex;align-items:center;flex-wrap:wrap;gap:6px 8px;min-width:0}'
    + '.mmcorp .mmcorp-bdg{display:inline-flex;align-items:center;gap:4px;background:var(--corp,#0D9488);color:#fff;font-size:11px;font-weight:800;letter-spacing:.02em;border-radius:999px;padding:4px 9px}'
    + '.mmcorp .mmcorp-id b{font-size:16px;font-weight:800;letter-spacing:-.03em;color:#0B2228}'
    + '.mmcorp .mmcorp-id b em{font-style:normal;color:var(--corp-deep,#0B6B67)}'
    + '.mmcorp .mmcorp-code{font-size:11px;color:#5d7078;font-weight:700}'
    + '.mmcorp .mmcorp-code code{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11.5px;font-weight:800;color:var(--corp-deep,#0B6B67);background:#fff;border:1px solid var(--corp-line,#BDE9E4);border-radius:6px;padding:2px 6px}'
    + '.mmcorp .mmcorp-note{margin-left:auto;font-size:11.5px;font-weight:700;color:#6b7f7d}'
    + '.mmcorp .mmcorp-pol{display:flex;flex-wrap:wrap;gap:4px 6px;margin:0 0 10px}'
    + '.mmcorp .mmcorp-pol span{display:inline-flex;align-items:center;gap:4px;background:#fff;border:1px solid var(--corp-line,#CFE9E6);border-radius:999px;padding:3px 9px;font-size:10.5px;font-weight:800;color:var(--corp-deep,#0B6B67);white-space:nowrap}'
    + '.mmcorp .mmcorp-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}'
    + '.mmcorp .mmcorp-i{display:flex;align-items:center;gap:8px;width:100%;min-width:0;padding:10px 11px;border:1px solid var(--corp-line,#CFE9E6);border-radius:14px;background:#fff;color:inherit;font:inherit;text-align:left;text-decoration:none;cursor:pointer;box-shadow:0 6px 14px -12px rgba(10,120,116,.5);transition:transform .15s,border-color .15s,box-shadow .15s}'
    + '.mmcorp .mmcorp-i:hover,.mmcorp .mmcorp-i:focus-visible{transform:translateY(-1px);border-color:var(--corp,#12B7B0);box-shadow:0 12px 22px -16px rgba(10,120,116,.7)}'
    + '.mmcorp .mmcorp-i .ic{flex:0 0 32px;width:32px;height:32px;border-radius:11px;background:var(--corp-soft,#E8F6F4);display:grid;place-items:center;font-size:17px;line-height:1}'
    + '.mmcorp .mmcorp-i .tx{min-width:0;display:flex;flex-direction:column;line-height:1.22}'
    + '.mmcorp .mmcorp-i .tx b{font-size:13px;font-weight:800;letter-spacing:-.03em;color:#0B2228;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.mmcorp .mmcorp-i .tx small{font-size:10.5px;font-weight:600;color:#6b7f7d;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.mmcorp .mmcorp-i .go{margin-left:auto;color:var(--corp,#0D9488);font-weight:800;font-size:15px;line-height:1}'
    + '.mmcorp .mmcorp-i.mmcorp-sos{border-color:#F3D2C4;background:#FFF9F6}'
    + '.mmcorp .mmcorp-i.mmcorp-sos .ic{background:#FDECE4}'
    + '.mmcorp .mmcorp-i.mmcorp-sos .go{color:#C2502B}'
    + '.mmcorp .mmcorp-i.mmcorp-golf{border-color:#D3E8C0;background:linear-gradient(180deg,#FCFFF7,#F1FAE8)}'
    + '.mmcorp .mmcorp-i.mmcorp-golf .ic{background:#E5F4D6}'
    + '.mmcorp .mmcorp-i.mmcorp-golf .go{color:#4E7A23}'
    + '.mmcorp .mmcorp-i.mmcorp-golf .tx b,.mmcorp .mmcorp-i.mmcorp-golf .tx small{white-space:normal;overflow:visible;text-overflow:clip;word-break:keep-all;line-height:1.25}'
    + '.mmcorp .mmcorp-admin{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px 12px;margin-top:9px;padding:8px 12px;border:1px dashed var(--corp-line,#BDE9E4);border-radius:11px;background:#fff;font-size:11.5px;line-height:1.5;color:#4a5a66}'
    + '.mmcorp .mmcorp-admin code{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-weight:800;color:var(--corp-deep,#0B6B67)}'
    + '.mmcorp .mmcorp-admin .mmcorp-acts{display:flex;align-items:center;gap:6px;flex-wrap:wrap}'
    + '.mmcorp .mmcorp-admin a,.mmcorp .mmcorp-admin button{font:inherit;font-weight:800;color:var(--corp-deep,#0D6E6B);text-decoration:none;white-space:nowrap;background:none;border:0;padding:0;cursor:pointer}'
    + '.mmcorp .mmcorp-admin a:hover,.mmcorp .mmcorp-admin button:hover{text-decoration:underline}'
    + '.cf-cardbadge{display:inline-flex;align-items:center;gap:4px;margin:5px 0 2px;padding:4px 8px;border-radius:8px;font-size:10.5px;font-weight:800;line-height:1.25;letter-spacing:-.01em}'
    + '.cf-cardbadge.ok{background:#E7F8EF;color:#0B7A47;border:1px solid #B9E8D0}'
    + '.cf-cardbadge.warn{background:#FFF4E5;color:#A4530B;border:1px solid #F3D6A6}'
    + '.cs-cat{display:inline-flex;align-items:center;gap:4px;margin:0 0 4px;padding:3px 9px;border-radius:999px;background:#EEF4FF;border:1px solid #C9D9FA;color:#2A4E9E;font-size:10.5px;font-weight:800;white-space:nowrap}'
    + '.cs-hr{display:flex;align-items:center;gap:8px;margin:8px 0 2px;padding:8px 10px;border:1px solid #CFE9E6;border-radius:12px;background:#F7FBFA}'
    + '.cs-hr-ic{flex:none;width:28px;height:28px;border-radius:9px;background:#EAF7F5;display:grid;place-items:center;font-size:15px;line-height:1}'
    + '.cs-hr-tx{min-width:0;display:flex;flex-direction:column;line-height:1.25}'
    + '.cs-hr-tx b{font-size:12px;font-weight:800;color:#0B2228}'
    + '.cs-hr-tx small{font-size:10.5px;font-weight:700;color:#5d7472;word-break:keep-all}'
    + '.cs-hr-on{display:inline-block;margin-left:4px;font-size:9.5px;font-weight:800;color:#0B6B67;background:#E7F6F4;border-radius:999px;padding:1px 6px}'
    + '.cf-cardline{margin-top:6px;padding:8px 10px;border-radius:10px;border:1px solid #C9D9FA;background:#F4F7FF;color:#1E3A8A;font-size:11.5px;font-weight:800;line-height:1.5}'
    + '.cf-cardline-ic{margin-right:2px}'
    + '.cf-emp-hint{min-height:0;margin-top:4px;font-size:11px;font-weight:800;color:#0B6B67}'
    + '.cf-box{margin:10px 0 2px;padding:10px 12px;border-radius:12px;border:1px solid var(--corp-line,#CFE9E6);background:var(--corp-soft,#F4FBFA)}'
    + '.cf-box .cf-h{font-size:12.5px;font-weight:800;letter-spacing:-.02em;color:var(--corp-deep,#0B6B67);margin-bottom:8px;display:flex;align-items:center;gap:6px}'
    + '.cf-box .cf-two{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px}'
    + '.cf-box label{display:flex;flex-direction:column;gap:3px;font-size:11px;font-weight:800;color:#45605f}'
    + '.cf-box select,.cf-box input{width:100%;box-sizing:border-box;height:40px;padding:0 9px;border:1px solid var(--corp-line,#CFE9E6);border-radius:10px;background:#fff;font:inherit;font-size:13px;color:#0D2E2C}'
    + '.cf-live{margin-top:8px;padding:8px 10px;border-radius:10px;font-size:12px;font-weight:800;line-height:1.45}'
    + '.cf-live.ok{background:#E7F8EF;color:#0B7A47;border:1px solid #B9E8D0}'
    + '.cf-live.warn{background:#FFF4E5;color:#A4530B;border:1px solid #F3D6A6}'
    + '.cf-live small{display:block;font-weight:700;font-size:11px;margin-top:2px;opacity:.9}'
    + '.cf-flags{margin:6px 0 0;padding:0 0 0 16px;font-size:11px;color:#8A4B10;font-weight:700;line-height:1.55}'
    + '.cf-wel{margin-top:6px;font-size:11px;color:#45605f;font-weight:700}'
    + '.cf-done{margin:10px 0 0;padding:10px 12px;border-radius:12px;font-size:12px;font-weight:800;line-height:1.55}'
    + '.cf-done.ok{background:#E7F8EF;color:#0B7A47;border:1px solid #B9E8D0}'
    + '.cf-done.warn{background:#FFF4E5;color:#A4530B;border:1px solid #F3D6A6}'
    + '.cf-done small{display:block;font-size:11px;font-weight:700;margin-top:3px;color:#4a5a66}'
    + '.cfl-sheet .cfl-row{margin-bottom:10px}'
    + '.cfl-sheet label{display:block;font-size:11.5px;font-weight:800;color:#45605f;margin-bottom:4px}'
    + '.cfl-sheet input{width:100%;box-sizing:border-box;height:44px;padding:0 11px;border:1px solid #CFE9E6;border-radius:11px;font:inherit;font-size:14px;background:#fff}'
    + '.cfl-sheet .cfl-or{text-align:center;font-size:11px;font-weight:800;color:#7b8f8e;margin:10px 0}'
    + '.cfl-sheet .cfl-err{color:#b4231f;font-size:11.5px;font-weight:700;min-height:16px;margin:2px 0 6px}'
    + '.cfg-opt{display:grid;grid-template-columns:1fr;gap:8px;margin:0 0 12px}'
    + '.cfg-b{display:flex;align-items:center;gap:10px;width:100%;min-width:0;padding:11px 12px;border:1.5px solid #D5EAE4;border-radius:14px;background:#fff;color:inherit;font:inherit;text-align:left;cursor:pointer;box-shadow:0 8px 18px -14px rgba(10,120,116,.5);transition:transform .15s,border-color .15s}'
    + '.cfg-b:hover,.cfg-b:focus-visible{transform:translateY(-1px);border-color:var(--corp,#0D9488);outline:none}'
    + '.cfg-b .ic{flex:0 0 38px;width:38px;height:38px;border-radius:12px;background:#EEF8F5;display:grid;place-items:center;font-size:19px;line-height:1}'
    + '.cfg-b .tx{min-width:0;display:flex;flex-direction:column;line-height:1.25}'
    + '.cfg-b .tx b{font-size:14px;font-weight:800;letter-spacing:-.02em;color:#0B2228}'
    + '.cfg-b .tx small{font-size:11px;font-weight:600;color:#5d7472;margin-top:2px;line-height:1.4;word-break:keep-all}'
    + '.cfg-b .go{margin-left:auto;flex:none;font-size:11.5px;font-weight:800;color:#0B6B67;background:#EEF8F5;border-radius:999px;padding:4px 9px;white-space:nowrap}'
    + '.cfg-b[data-cg-opt="park"] .ic{background:#EEF7E3}'
    + '.cfg-b[data-cg-opt="park"] .go{color:#4E7A23;background:#EEF7E3}'
    + '.cfg-ch .btn{height:auto;min-height:46px;white-space:normal;line-height:1.3;padding:8px 12px}'
    + '.cfq-ev{display:inline-flex;align-items:center;gap:5px;margin-top:6px;padding:4px 10px;border-radius:999px;background:#EAF8F5;border:1px solid #C7EAE2;color:#076F6B;font-size:11.5px;font-weight:800}'
    + '@media (max-width:860px){.mmcorp .mmcorp-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.mmcorp .mmcorp-note{display:none}}'
    + '@media (max-width:560px){.mmcorp{padding:11px 0 10px}.mmcorp .mmcorp-id b{font-size:15px}.mmcorp .mmcorp-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.mmcorp .mmcorp-i{padding:9px 9px;gap:7px;border-radius:12px}.mmcorp .mmcorp-i .ic{flex-basis:28px;width:28px;height:28px;font-size:15px;border-radius:9px}.mmcorp .mmcorp-i .tx b{font-size:12.5px}.mmcorp .mmcorp-i .tx small{font-size:10px}.mmcorp .mmcorp-i .go{display:none}.mmcorp .mmcorp-admin{font-size:11px;padding:7px 10px}.cf-box .cf-two{grid-template-columns:1fr}}';

  /* 🏢 기업 전용관 대시보드 시트 (2026-12-21 — 엠라이브처럼 폴더 하나로) */
  var CSS3 = ''
    + '.sheet .body.corp-sheet{padding:20px 18px 22px}'
    + '.cs-hero{display:flex;align-items:center;gap:12px;margin:0 0 10px}'
    + '.cs-hero-ic{flex:none;width:52px;height:52px;border-radius:16px;display:grid;place-items:center;font-size:26px;line-height:1;background:linear-gradient(160deg,#EAF7F5,#D5EFEA);border:1px solid #C9ECE7}'
    + '.cs-kick{display:inline-flex;align-items:center;font-size:10.5px;font-weight:800;letter-spacing:.08em;color:#0D9488;background:#E9F8F5;border:1px solid #C9ECE7;border-radius:999px;padding:3px 9px}'
    + '.cs-hero-tx h3{margin:6px 0 3px;font-size:19px;letter-spacing:-.03em;line-height:1.25;color:#0B2228;font-weight:800;word-break:keep-all}'
    + '.cs-hero-tx h3 em{font-style:normal;color:#0D9488}'
    + '.cs-hero-tx p{margin:0;font-size:12px;font-weight:700;color:#5d7078;line-height:1.5;word-break:keep-all}'
    + '.cs-hero-tx p code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:11.5px;font-weight:800;color:#0B6B67;background:#F1FAF8;border:1px solid #BDE9E4;border-radius:6px;padding:1px 6px}'
    + '.cs-sec-h{display:flex;align-items:baseline;gap:6px;margin:14px 0 7px;font-size:12.5px;font-weight:800;color:#0B2228;letter-spacing:-.02em}'
    + '.cs-sec-h small{font-size:11px;font-weight:600;color:#6b7f7d}'
    + '.cs-pol{display:flex;flex-wrap:wrap;gap:5px 6px}'
    + '.cs-pol span{display:inline-flex;align-items:center;gap:4px;background:#F7FBFA;border:1px solid #CFE9E6;border-radius:999px;padding:4px 10px;font-size:11px;font-weight:800;color:#0B6B67;white-space:nowrap}'
    + '.cs-pol span.cs-pol-card{white-space:normal;word-break:keep-all;line-height:1.45;border-radius:12px;max-width:100%;box-sizing:border-box}'
    + '.cs-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}'
    + '.cs-tile{display:flex;align-items:center;gap:9px;width:100%;min-width:0;padding:11px 11px;border:1px solid #CFE9E6;border-radius:15px;background:#fff;color:inherit;font:inherit;text-align:left;cursor:pointer;box-shadow:0 6px 14px -12px rgba(10,120,116,.5);transition:transform .15s,border-color .15s,box-shadow .15s}'
    + '.cs-tile:hover,.cs-tile:focus-visible{transform:translateY(-1px);border-color:#0D9488;box-shadow:0 12px 22px -16px rgba(10,120,116,.7)}'
    + '.cs-tile .cs-ic{flex:0 0 34px;width:34px;height:34px;border-radius:11px;background:#EAF7F5;display:grid;place-items:center;font-size:18px;line-height:1}'
    + '.cs-tile .cs-tx{min-width:0;display:flex;flex-direction:column;line-height:1.25}'
    + '.cs-tile .cs-tx b{font-size:13px;font-weight:800;letter-spacing:-.03em;color:#0B2228;word-break:keep-all}'
    + '.cs-tile .cs-tx small{font-size:10.5px;font-weight:600;color:#6b7f7d;margin-top:2px;word-break:keep-all;line-height:1.35}'
    + '.cs-tile .cs-go{margin-left:auto;color:#0D9488;font-weight:800;font-size:15px;line-height:1}'
    + '.cs-tile.golf{border-color:#D3E8C0;background:linear-gradient(180deg,#FCFFF7,#F1FAE8)}'
    + '.cs-tile.golf .cs-ic{background:#E5F4D6}'
    + '.cs-tile.golf .cs-go{color:#4E7A23}'
    + '.cs-tile.sos{border-color:#F3D2C4;background:#FFF9F6}'
    + '.cs-tile.sos .cs-ic{background:#FDECE4}'
    + '.cs-tile.sos .cs-go{color:#C2502B}'
    + '.cs-rec-wrap{margin-top:10px}'
    + '.cs-tile.cs-rec{border-color:#D6D9F5;background:linear-gradient(180deg,#F7F8FF,#EEF1FF)}'
    + '.cs-tile.cs-rec .cs-ic{background:#E3E7FF}'
    + '.cs-tile.cs-rec .cs-go{color:#4A55B8}'
    + '.cs-admin{margin:14px 0 0;padding:10px 12px;border:1px dashed #BDE9E4;border-radius:13px;background:#F7FCFB;font-size:11.5px;line-height:1.55;color:#4a5a66}'
    + '.cs-admin code{font-family:ui-monospace,Menlo,Consolas,monospace;font-weight:800;color:#0B6B67}'
    + '.cs-admin-acts{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;margin-top:6px}'
    + '.cs-admin-acts button,.cs-admin-acts a{font:inherit;font-weight:800;color:#0B6B67;text-decoration:none;white-space:nowrap;background:none;border:0;padding:0;cursor:pointer}'
    + '.cs-admin-acts button:hover,.cs-admin-acts a:hover{text-decoration:underline}'
    + '.cs-foot{margin:12px 0 2px;font-size:11px;color:#6b7f7d;line-height:1.55;font-weight:600}'
    + '@media (min-width:700px){.cs-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}'
    + '@media (max-width:360px){.cs-grid{grid-template-columns:minmax(0,1fr)}}';


  /* ⛳ 기업 골프 시트 깔끔 업그레이드 (2026-12-22) */
  var CSS4 = ''
    + '.cgf-sheet{padding-left:16px!important;padding-right:16px!important}'
    + '.cgf-hero{position:relative;overflow:hidden;border-radius:20px;padding:20px 18px 18px;margin:0 0 14px;color:#fff;background:linear-gradient(104deg,rgba(5,42,48,.96) 0%,rgba(7,74,74,.93) 46%,rgba(10,124,120,.82) 80%,rgba(16,158,148,.68) 100%),url("images/golf-jeju-3.webp") center 58%/cover no-repeat;box-shadow:0 18px 34px -24px rgba(6,60,62,.8)}'
    + '.cgf-hero::after{content:"";position:absolute;right:-60px;top:-60px;width:190px;height:190px;border-radius:50%;background:radial-gradient(circle,rgba(244,201,93,.36),rgba(244,201,93,0) 68%);pointer-events:none}'
    + '.cgf-kick{position:relative;z-index:1;display:inline-flex;align-items:center;gap:5px;font-size:10px;font-weight:800;letter-spacing:.1em;color:#F6D77A;border:1px solid rgba(246,215,122,.45);background:rgba(246,215,122,.12);border-radius:999px;padding:4px 10px}'
    + '.cgf-hero h3{position:relative;z-index:1;margin:10px 0 5px;font-size:21px;font-weight:800;letter-spacing:-.03em;line-height:1.25;color:#fff;word-break:keep-all}'
    + '.cgf-hero p{position:relative;z-index:1;margin:0;font-size:12px;line-height:1.6;color:rgba(235,250,248,.92);word-break:keep-all}'
    + '.cgf-hero p code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:11px;font-weight:800;color:#0B4A48;background:#EAFBF8;border-radius:6px;padding:1px 6px;margin-left:3px}'
    + '.cgf-chips{position:relative;z-index:1;display:flex;flex-wrap:wrap;gap:5px 6px;margin:10px 0 0}'
    + '.cgf-chips span{font-size:11px;font-weight:700;color:#EAFBF8;background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.18);border-radius:999px;padding:4px 9px;white-space:nowrap}'
    + '.cgf-hero-acts{position:relative;z-index:1;display:flex;gap:7px;flex-wrap:wrap;margin:14px 0 0}'
    + '.cgf-hcta,.cgf-hghost{min-height:44px;padding:0 16px;border-radius:12px;font:inherit;font-size:13px;font-weight:800;font-family:inherit;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:5px;white-space:nowrap}'
    + '.cgf-hcta{border:0;background:linear-gradient(135deg,#17C6BC,#0A918B);color:#fff;box-shadow:0 12px 22px -14px rgba(0,0,0,.55)}'
    + '.cgf-hghost{background:rgba(255,255,255,.10);border:1.5px solid rgba(255,255,255,.38);color:#fff}'
    + '.cgf-sec-h{display:flex;align-items:baseline;gap:6px;flex-wrap:wrap;margin:16px 0 8px;font-size:13px;font-weight:800;color:#0B2228;letter-spacing:-.02em}'
    + '.cgf-sec-h small{font-size:11px;font-weight:600;color:#6b7f7d}'
    + '.cgf-opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin:0 0 4px}'
    + '.cgf-opt{padding:9px 10px;gap:8px;border-radius:13px}'
    + '.cgf-opt .ic{flex-basis:32px;width:32px;height:32px;font-size:16px;border-radius:10px}'
    + '.cgf-opt .tx b{font-size:12.5px;white-space:normal;word-break:keep-all;line-height:1.25}'
    + '.cgf-opt .tx small{font-size:10.5px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}'
    + '.cgf-opt .go{display:none}'
    + '.cgf-opt:last-child:nth-child(odd){grid-column:1/-1}'
    + '.cgf-bens{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}'
    + '.cgf-ben{display:flex;flex-direction:column;min-width:0;padding:13px;border:1.5px solid #D5EFE9;border-radius:17px;background:#fff;box-shadow:0 10px 22px -18px rgba(10,120,116,.55)}'
    + '.cgf-ben.gold{border-color:#EFDDA8;background:linear-gradient(180deg,#FFFDF6,#FFFFFF)}'
    + '.cgf-ben-top{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:7px}'
    + '.cgf-ben-ic{width:36px;height:36px;border-radius:11px;display:grid;place-items:center;font-size:18px;line-height:1;background:linear-gradient(140deg,#E7FBF8,#D6F1F7)}'
    + '.cgf-ben.gold .cgf-ben-ic{background:linear-gradient(140deg,#FDF3D6,#F7E3AC)}'
    + '.cgf-ben-tag{font-size:8.5px;font-weight:800;letter-spacing:.07em;color:#0A8D86;background:#EAF8F6;border:1px solid #CFEFEA;border-radius:999px;padding:3px 7px;white-space:nowrap}'
    + '.cgf-ben.gold .cgf-ben-tag{color:#8A6414;background:#FBF0D2;border-color:#F0E0B4}'
    + '.cgf-ben h4{margin:0 0 4px;font-size:14px;font-weight:800;letter-spacing:-.03em;line-height:1.3;color:#0D2E2C}'
    + '.cgf-ben h4 small{display:inline;font-size:11px;color:#5E7C79;font-weight:700}'
    + '.cgf-ben p{margin:0 0 7px;font-size:11px;line-height:1.5;color:#5E7C79;word-break:keep-all}'
    + '.cgf-ben ul{list-style:none;margin:0 0 10px;padding:0;display:flex;flex-direction:column;gap:4px}'
    + '.cgf-ben li{position:relative;padding-left:15px;font-size:11px;line-height:1.45;color:#264744;word-break:keep-all}'
    + '.cgf-ben li::before{content:"✓";position:absolute;left:0;top:0;font-size:10px;font-weight:800;color:#0D9488}'
    + '.cgf-ben.gold li::before{color:#B8860B}'
    + '.cgf-ben-btn{margin-top:auto;min-height:40px;width:100%;padding:5px 8px;border-radius:11px;border:1.5px solid #12B7B0;background:#fff;color:#0A7D78;font:inherit;font-family:inherit;font-size:11.5px;font-weight:800;cursor:pointer;line-height:1.3}'
    + '.cgf-ben.gold .cgf-ben-btn{border-color:transparent;background:linear-gradient(135deg,#D9A62E,#B8860B);color:#fff}'
    + '.cgf-note{margin:8px 0 0;font-size:10.5px;color:#7A8F8C;line-height:1.5}'
    + '.cgf-form-wrap{scroll-margin-top:70px}'
    + '.cgf-form{background:#fff;border:1.5px solid #CFEDE7;border-radius:18px;padding:14px;box-shadow:0 12px 28px -22px rgba(8,120,116,.65)}'
    + '.cgf-form.cgf-flash{animation:cgfFlash 1.1s ease}'
    + '@keyframes cgfFlash{0%{box-shadow:0 0 0 0 rgba(18,183,176,.55)}100%{box-shadow:0 0 0 12px rgba(18,183,176,0)}}'
    + '.cgf-auto{display:flex;flex-wrap:wrap;gap:5px 7px;align-items:center;margin:0 0 10px;font-size:11px;font-weight:700;color:#45605f}'
    + '.cgf-auto span{display:inline-flex;align-items:center;gap:4px;background:#F1FAF8;border:1px solid #CFE9E6;border-radius:999px;padding:4px 9px}'
    + '.cgf-auto code{font-family:ui-monospace,Menlo,Consolas,monospace;font-weight:800;font-size:10.5px;color:#0B6B67}'
    + '.cgf-two{display:grid;grid-template-columns:1fr 1fr;gap:9px}'
    + '.cgf-row{margin:0 0 9px;min-width:0}'
    + '.cgf-form label{display:block;font-size:11px;font-weight:800;color:#45605f;margin:0 0 4px}'
    + '.cgf-form .opt{font-weight:600;color:#8DA3A0}'
    + '.cgf-form input,.cgf-form select{width:100%;box-sizing:border-box;height:42px;padding:0 10px;border:1.5px solid #CFE9E6;border-radius:11px;background:#fff;font:inherit;font-size:13px;color:#0D2E2C;font-family:inherit}'
    + '.cgf-form input:focus,.cgf-form select:focus{outline:none;border-color:#12B7B0;box-shadow:0 0 0 3px rgba(18,183,176,.14)}'
    + '.cgf-seg{display:flex;gap:5px;flex-wrap:wrap}'
    + '.cgf-seg-b{flex:1 1 auto;min-width:0;height:42px;padding:0 8px;border-radius:11px;border:1.5px solid #CFE9E6;background:#F7FBFA;font:inherit;font-family:inherit;font-size:12px;font-weight:800;color:#2D5552;cursor:pointer;white-space:nowrap}'
    + '.cgf-seg-b.on{background:linear-gradient(135deg,#12B7B0,#089490);border-color:transparent;color:#fff}'
    + '.cgf-crow{display:flex;gap:5px;align-items:center;min-width:0}'
    + '.cgf-crow .cgf-seg{flex:0 0 auto;flex-wrap:nowrap}'
    + '.cgf-crow .cgf-seg-b{flex:0 0 auto;padding:0 8px;font-size:11px}'
    + '.cgf-crow input{flex:1 1 110px;min-width:0}'
    + '.cgf-err{color:#b4231f;font-size:11.5px;font-weight:800;min-height:16px;margin:2px 0 6px;line-height:1.45}'
    + '.cgf-sub{height:auto;min-height:48px;white-space:normal;line-height:1.3;font-size:14px}'
    + '.cgf-foot{margin:7px 0 0;font-size:10.5px;color:#7A8F8C;line-height:1.5;text-align:center}'
    + '.cgf-done{background:#fff;border:1.5px solid #BFE8DC;border-radius:18px;padding:20px 14px;text-align:center;box-shadow:0 12px 28px -22px rgba(8,120,116,.65)}'
    + '.cgf-done-ic{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;margin:0 auto 8px;font-size:23px;background:linear-gradient(140deg,#E7FBF8,#D6F1F7);border:1px solid #C9ECE7}'
    + '.cgf-done h4{margin:0 0 4px;font-size:17px;font-weight:800;letter-spacing:-.03em;color:#0D2E2C}'
    + '.cgf-done p{margin:0;font-size:12px;color:#5E7C79;line-height:1.55}'
    + '.cgf-done p.ref b{color:#0A7D78}'
    + '.cgf-done p.ref code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:11px;font-weight:800;color:#0B6B67;background:#F1FAF8;border:1px solid #BDE9E4;border-radius:6px;padding:1px 5px;margin-left:3px}'
    + '.cgf-recap{display:flex;flex-wrap:wrap;justify-content:center;gap:5px;margin:10px 0 10px}'
    + '.cgf-recap span{font-size:11px;font-weight:800;color:#0B7A70;background:#EFF9F7;border:1px solid #D3EBE6;border-radius:999px;padding:3px 9px;white-space:nowrap}'
    + '.cgf-done-acts{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:10px 0 0}'
    + '.cgf-done-acts a,.cgf-done-acts button{min-height:40px;padding:0 12px;border-radius:11px;font:inherit;font-family:inherit;font-size:12px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;gap:4px;text-decoration:none;cursor:pointer;white-space:nowrap}'
    + '.cgf-done-acts a{border:1.5px solid #12B7B0;background:#fff;color:#0A7D78}'
    + '.cgf-done-acts a:first-child{border-color:transparent;background:linear-gradient(135deg,#12B7B0,#06807D);color:#fff}'
    + '.cgf-done-acts button{border:1.5px solid #CFE9E6;background:#F7FBFA;color:#2D5552}'
    + '.cgf-faq{display:flex;flex-direction:column;gap:6px}'
    + '.cgf-faq-i{border:1.5px solid #D5EFE9;border-radius:13px;background:#fff;overflow:hidden}'
    + '.cgf-faq-i summary{list-style:none;display:flex;align-items:center;gap:8px;padding:11px 12px;font-size:12px;font-weight:800;color:#0D2E2C;line-height:1.45;cursor:pointer}'
    + '.cgf-faq-i summary::-webkit-details-marker{display:none}'
    + '.cgf-faq-i summary .q{flex:none;width:20px;height:20px;border-radius:7px;display:grid;place-items:center;font-size:10px;font-weight:800;color:#fff;background:linear-gradient(135deg,#12B7B0,#089490)}'
    + '.cgf-faq-i summary .tx{flex:1 1 auto;min-width:0}'
    + '.cgf-faq-i summary .ar{flex:none;color:#0A8D86;font-size:16px;line-height:1;transition:transform .2s}'
    + '.cgf-faq-i[open] summary .ar{transform:rotate(45deg)}'
    + '.cgf-faq-i .a{padding:0 12px 11px 40px;font-size:11.5px;line-height:1.6;color:#4F6D69;word-break:keep-all}'
    + '.cgf-faq-i .a p{margin:0}'
    + '@media (max-width:720px){.cgf-bens{grid-template-columns:minmax(0,1fr)}.cgf-ben{padding:13px 14px}}'
    + '@media (max-width:440px){.cgf-two{grid-template-columns:1fr;gap:0}.cgf-crow{flex-wrap:wrap}.cgf-crow .cgf-seg{flex:1 1 100%}.cgf-crow .cgf-seg-b{flex:1 1 0}.cgf-crow input{flex:1 1 100%}.cgf-hero h3{font-size:19px}.cgf-hero-acts .cgf-hcta,.cgf-hero-acts .cgf-hghost{flex:1 1 100%}}';

  /* 🚪 맨투맨코리아 홈 나가기 바 · 알약 버튼 · 데모 힌트 (2026-12-22) — /corp/ 에서만 */
  var CSS5 = ''
    + '#mmCorpExitBar{position:sticky;top:0;z-index:45;display:flex;align-items:center;min-height:48px;padding:6px max(14px,env(safe-area-inset-left)) 6px max(14px,env(safe-area-inset-right));background:rgba(255,255,255,.97);border-bottom:1px solid #CFE9E6;box-shadow:0 6px 16px -12px rgba(10,120,116,.55);backdrop-filter:saturate(160%) blur(14px);-webkit-backdrop-filter:saturate(160%) blur(14px);box-sizing:border-box}'
    + '#mmCorpExitBar .mm-exit-in{display:flex;align-items:center;gap:8px;width:100%;max-width:var(--max,1200px);margin:0 auto;min-width:0}'
    + '.mm-corp-exit-btn{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:36px;padding:0 14px;border-radius:999px;border:1.5px solid #12B7B0;background:#fff;color:#0B6B67;font:800 13px/1 inherit;font-family:inherit;letter-spacing:-.01em;white-space:nowrap;text-decoration:none;box-shadow:0 6px 14px -10px rgba(10,120,116,.5);-webkit-tap-highlight-color:transparent;touch-action:manipulation;cursor:pointer}'
    + '.mm-corp-exit-btn:hover,.mm-corp-exit-btn:focus-visible{border-color:#0D9488;background:#F1FAF8}'
    + '.mm-corp-exit-btn:active{transform:scale(.97)}'
    + '.mm-corp-exit-btn .arr{font-size:15px;line-height:1;font-weight:800}'
    + '.mm-exit-hint{min-width:0;flex:1 1 auto;font-size:11.5px;font-weight:800;color:#0B6B67;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.3}'
    + '.mm-exit-hint em{font-style:normal;color:#0D9488}'
    + '.mm-corp-gov-btn{flex:0 1 auto;min-width:0;max-width:100%;overflow:hidden;margin-left:auto;display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:36px;padding:0 12px;border-radius:999px;border:1.5px solid #C9A24B;background:linear-gradient(135deg,#0B2A3C,#004D45);color:#F3E7C9;font:800 12.5px/1 inherit;font-family:inherit;letter-spacing:-.01em;white-space:nowrap;text-decoration:none;box-shadow:0 8px 16px -12px rgba(11,42,60,.8);-webkit-tap-highlight-color:transparent}'
    + '.mm-corp-gov-btn span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + '.mm-corp-gov-btn:hover,.mm-corp-gov-btn:focus-visible{border-color:#E3C680;filter:brightness(1.12)}'
    + '.mm-corp-gov-btn:active{transform:scale(.97)}'
    + 'html.mm-corp-on .topbar{top:var(--mm-exit-h,48px)}'
    + 'html.mm-corp-on #products,html.mm-corp-on #channels,html.mm-corp-on #hotels,html.mm-corp-on .mm-extra,html.mm-corp-on #brand,html.mm-corp-on #about,html.mm-corp-on #bohun{scroll-margin-top:calc(72px + var(--mm-exit-h,48px))}'
    + '.mm-sheet-nav .mm-corp-exit-btn{min-height:40px;padding:0 14px;font-size:13px;margin-left:8px}'
    + '.cs-kick.cs-demo{margin-left:5px;color:#8A6414;background:#FBF0D2;border-color:#F0E0B4}'
    + '@media (max-width:420px){.mm-sheet-nav .mm-corp-exit-btn{padding:0 12px;font-size:12.5px;margin-left:6px}.mm-sheet-nav .mm-corp-exit-btn .arr{font-size:14px}}'
    + '@media (max-width:360px){#mmCorpExitBar .mm-exit-in{gap:6px}.mm-corp-exit-btn{padding:0 11px;font-size:12px}.mm-corp-gov-btn{padding:0 9px;font-size:11.5px}.mm-exit-hint{font-size:10.5px}html.mm-corp-on .mm-sheet-nav .mm-corp-exit-btn{padding:0 9px;font-size:11.5px;margin-left:4px}html.mm-corp-on .mm-sheet-nav .mm-back-btn{padding:0 10px;font-size:12px}}';


  /* 🏛️ MICE · 기업행사 — 4축 탭 · 30초 RFP · 포트폴리오 (2026-12-24) */
  var CSS6 = ''
    + '.cs-mice{display:flex;align-items:center;gap:10px;width:100%;min-width:0;margin:2px 0 12px;padding:12px 12px;border:1.5px solid #C9D8F4;border-radius:16px;background:linear-gradient(135deg,#F4F7FF 0%,#EEF8F7 100%);color:inherit;font:inherit;text-align:left;cursor:pointer;box-shadow:0 8px 18px -14px rgba(24,60,120,.5);transition:transform .15s,border-color .15s}'
    + '.cs-mice:hover,.cs-mice:focus-visible{transform:translateY(-1px);border-color:#3E6FD8;outline:none}'
    + '.cs-mice .cs-mice-ic{flex:0 0 38px;width:38px;height:38px;border-radius:12px;background:#E3EAFF;display:grid;place-items:center;font-size:19px;line-height:1}'
    + '.cs-mice .cs-mice-tx{min-width:0;display:flex;flex-direction:column;line-height:1.3;text-align:left}'
    + '.cs-mice .cs-mice-tx b{font-size:13.5px;font-weight:800;letter-spacing:-.03em;color:#17305F}'
    + '.cs-mice .cs-mice-tx small{font-size:10.5px;font-weight:700;color:#54688F;word-break:keep-all;line-height:1.35;margin-top:2px}'
    + '.cs-mice .cs-mice-go{flex:none;margin-left:auto;font-size:11px;font-weight:800;color:#2F5BC4;background:#E7EDFF;border-radius:999px;padding:5px 9px;white-space:nowrap}'
    + '.cs-tile.mice{grid-column:1/-1;border-color:#C9D8F4;background:linear-gradient(180deg,#FAFBFF,#F0F5FF)}'
    + '.cs-tile.mice .cs-ic{background:#E3EAFF}'
    + '.cs-tile.mice .cs-go{color:#2F5BC4}'
    + '.mice-sheet{padding-left:16px!important;padding-right:16px!important}'
    + '.mc-hero{position:relative;overflow:hidden;border-radius:20px;padding:18px 16px 16px;margin:0 0 14px;color:#fff;background:linear-gradient(104deg,#0A2540 0%,#123A6B 48%,#1C5FA8 100%);box-shadow:0 18px 34px -24px rgba(8,30,70,.8)}'
    + '.mc-hero::after{content:"";position:absolute;right:-60px;top:-60px;width:190px;height:190px;border-radius:50%;background:radial-gradient(circle,rgba(244,201,93,.32),rgba(244,201,93,0) 68%);pointer-events:none}'
    + '.mc-kick{position:relative;z-index:1;display:inline-flex;align-items:center;gap:5px;font-size:10px;font-weight:800;letter-spacing:.1em;color:#F6D77A;border:1px solid rgba(246,215,122,.45);background:rgba(246,215,122,.12);border-radius:999px;padding:4px 10px}'
    + '.mc-hero h3{position:relative;z-index:1;margin:10px 0 5px;font-size:21px;font-weight:800;letter-spacing:-.03em;line-height:1.25;color:#fff;word-break:keep-all}'
    + '.mc-hero p{position:relative;z-index:1;margin:0;font-size:12px;line-height:1.6;color:rgba(235,244,255,.92);word-break:keep-all}'
    + '.mc-hero p code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:11px;font-weight:800;color:#0B3A6B;background:#EAF2FF;border-radius:6px;padding:1px 6px;margin-left:3px}'
    + '.mc-hchips{position:relative;z-index:1;display:flex;flex-wrap:wrap;gap:5px 6px;margin:10px 0 0}'
    + '.mc-hchips span{font-size:11px;font-weight:700;color:#EAF2FF;background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.18);border-radius:999px;padding:4px 9px;white-space:nowrap}'
    + '.mc-hero-acts{position:relative;z-index:1;display:flex;gap:7px;flex-wrap:wrap;margin:14px 0 0}'
    + '.mc-hcta,.mc-hghost{min-height:44px;padding:0 16px;border-radius:12px;font:inherit;font-size:13px;font-weight:800;font-family:inherit;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:5px;white-space:nowrap}'
    + '.mc-hcta{border:0;background:linear-gradient(135deg,#FFD66B,#F2B33D);color:#12294F;box-shadow:0 12px 22px -14px rgba(0,0,0,.55)}'
    + '.mc-hghost{background:rgba(255,255,255,.10);border:1.5px solid rgba(255,255,255,.38);color:#fff}'
    + '.mc-sec-h{display:flex;align-items:baseline;gap:6px;flex-wrap:wrap;margin:16px 0 8px;font-size:13px;font-weight:800;color:#0B2228;letter-spacing:-.02em}'
    + '.mc-sec-h small{font-size:11px;font-weight:600;color:#6b7f7d}'
    + '.mc-tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin:0 0 8px}'
    + '.mc-tab{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:0;padding:9px 3px 8px;border:1.5px solid #D5E0F2;border-radius:14px;background:#fff;font:inherit;font-family:inherit;text-align:center;cursor:pointer;color:#1B335E;transition:transform .15s,border-color .15s,background .15s}'
    + '.mc-tab:active{transform:scale(.98)}'
    + '.mc-tab b{font-size:19px;font-weight:800;line-height:1;letter-spacing:-.02em;color:#2F5BC4}'
    + '.mc-tab span{font-size:11px;font-weight:800;letter-spacing:-.01em}'
    + '.mc-tab small{font-size:9px;font-weight:700;color:#6a7c98;line-height:1.25;word-break:keep-all}'
    + '.mc-tab.on{background:linear-gradient(180deg,#2C63C8,#1C4A9E);border-color:transparent;box-shadow:0 10px 20px -14px rgba(20,55,120,.8)}'
    + '.mc-tab.on b,.mc-tab.on span,.mc-tab.on small{color:#fff}'
    + '.mc-panel{border:1.5px solid #D5E0F2;border-radius:16px;background:#fff;padding:13px 13px 12px;box-shadow:0 12px 28px -24px rgba(20,55,120,.6)}'
    + '.mc-axis-h{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 8px}'
    + '.mc-axis-h b{font-size:15px;font-weight:800;letter-spacing:-.03em;color:#17305F}'
    + '.mc-axis-h span{font-size:11.5px;font-weight:800;color:#2F5BC4}'
    + '.mc-axis-d{margin:5px 0 9px;font-size:12px;line-height:1.6;color:#48607c;word-break:keep-all}'
    + '.mc-chips2{display:flex;flex-wrap:wrap;gap:5px;margin:0 0 10px}'
    + '.mc-chip{font-size:10.5px;font-weight:800;color:#1E4A8C;background:#EDF3FF;border:1px solid #D3E1FA;border-radius:999px;padding:3px 9px;white-space:nowrap}'
    + '.mc-links{display:grid;gap:6px;margin:0 0 10px}'
    + '.mc-link{display:flex;align-items:center;gap:6px;width:100%;min-height:42px;padding:7px 11px;border:1.5px solid #E3D7B4;border-radius:12px;background:linear-gradient(180deg,#FFFDF5,#FFF8E6);color:#6A4E0E;font:inherit;font-family:inherit;font-size:12px;font-weight:800;text-decoration:none;text-align:left;line-height:1.35;cursor:pointer;box-sizing:border-box}'
    + '.mc-axis-cta{width:100%;min-height:44px;padding:8px 12px;border-radius:12px;border:0;background:linear-gradient(135deg,#2C63C8,#1C4A9E);color:#fff;font:inherit;font-family:inherit;font-size:13px;font-weight:800;cursor:pointer;line-height:1.3}'
    + '.mc-rfp-wrap,.mc-pf-wrap{scroll-margin-top:74px}'
    + '.mc-rfp-form{background:#fff;border:1.5px solid #D5E0F2;border-radius:18px;padding:13px;box-shadow:0 12px 28px -22px rgba(20,55,120,.65)}'
    + '.mc-rfp-form.mc-flash{animation:mcFlash 1.1s ease}'
    + '@keyframes mcFlash{0%{box-shadow:0 0 0 0 rgba(60,110,220,.55)}100%{box-shadow:0 0 0 12px rgba(60,110,220,0)}}'
    + '.mc-auto{display:flex;flex-wrap:wrap;gap:5px 7px;align-items:center;margin:0 0 10px;font-size:11px;font-weight:700;color:#45605f}'
    + '.mc-auto span{display:inline-flex;align-items:center;gap:4px;background:#F1F5FD;border:1px solid #D5E0F2;border-radius:999px;padding:4px 9px}'
    + '.mc-auto code{font-family:ui-monospace,Menlo,Consolas,monospace;font-weight:800;font-size:10.5px;color:#1B4A8C}'
    + '.mc-row{margin:0 0 9px;min-width:0}'
    + '.mc-rfp-form label{display:block;font-size:11px;font-weight:800;color:#45605f;margin:0 0 4px}'
    + '.mc-rfp-form .opt{font-weight:600;color:#8DA3A0}'
    + '.mc-rfp-form input,.mc-rfp-form select,.mc-rfp-form textarea{width:100%;box-sizing:border-box;height:42px;padding:0 10px;border:1.5px solid #D5E0F2;border-radius:11px;background:#fff;font:inherit;font-size:13px;color:#0D2E2C;font-family:inherit}'
    + '.mc-rfp-form textarea{height:auto;min-height:82px;padding:9px 10px;resize:vertical;line-height:1.5}'
    + '.mc-rfp-form input:focus,.mc-rfp-form select:focus,.mc-rfp-form textarea:focus{outline:none;border-color:#3E6FD8;box-shadow:0 0 0 3px rgba(62,111,216,.15)}'
    + '.mc-seg{display:flex;gap:5px;flex-wrap:wrap}'
    + '.mc-seg-b{flex:1 1 auto;min-width:0;height:40px;padding:0 6px;border-radius:11px;border:1.5px solid #D5E0F2;background:#F7F9FE;font:inherit;font-family:inherit;font-size:12px;font-weight:800;color:#2D4566;cursor:pointer;white-space:nowrap}'
    + '.mc-seg-b.on{background:linear-gradient(135deg,#2C63C8,#1C4A9E);border-color:transparent;color:#fff}'
    + '.mc-seg4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px}'
    + '.mc-seg4 .mc-seg-b{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;height:46px;padding:0 2px;font-size:10.5px;line-height:1.15}'
    + '.mc-seg4 .mc-seg-b b{font-size:15px;line-height:1;font-weight:800}'
    + '.mc-two{display:grid;grid-template-columns:1fr 1fr;gap:9px}'
    + '.mc-err{color:#b4231f;font-size:11.5px;font-weight:800;min-height:16px;margin:2px 0 6px;line-height:1.45}'
    + '.mc-sub{height:auto;min-height:48px;white-space:normal;line-height:1.3;font-size:14px}'
    + '.mc-foot{margin:7px 0 0;font-size:10.5px;color:#7A8F8C;line-height:1.5;text-align:center}'
    + '.mc-done{background:#fff;border:1.5px solid #BFE8DC;border-radius:18px;padding:20px 14px;text-align:center;box-shadow:0 12px 28px -22px rgba(8,120,116,.65)}'
    + '.mc-done-badge{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:800;color:#0B7A47;background:#E7F8EF;border:1px solid #B9E8D0;border-radius:999px;padding:5px 12px;margin:0 0 8px}'
    + '.mc-done h4{margin:0 0 4px;font-size:17px;font-weight:800;letter-spacing:-.03em;color:#0D2E2C}'
    + '.mc-done p{margin:0;font-size:12px;color:#5E7C79;line-height:1.55}'
    + '.mc-done p.ref b{color:#0B4A8C}'
    + '.mc-done p.ref code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:11px;font-weight:800;color:#0B6B67;background:#F1FAF8;border:1px solid #BDE9E4;border-radius:6px;padding:1px 5px;margin-left:3px}'
    + '.mc-recap{display:flex;flex-wrap:wrap;justify-content:center;gap:5px;margin:10px 0}'
    + '.mc-recap span{font-size:11px;font-weight:800;color:#1E4A8C;background:#EDF3FF;border:1px solid #D3E1FA;border-radius:999px;padding:3px 9px;white-space:nowrap}'
    + '.mc-done-acts{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:10px 0 0}'
    + '.mc-done-acts a,.mc-done-acts button{min-height:40px;padding:0 12px;border-radius:11px;font:inherit;font-family:inherit;font-size:12px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;gap:4px;text-decoration:none;cursor:pointer;white-space:nowrap}'
    + '.mc-done-acts a{border:1.5px solid #12B7B0;background:#fff;color:#0A7D78}'
    + '.mc-done-acts button{border:1.5px solid #D5E0F2;background:#F7F9FE;color:#2D4566}'
    + '.mc-fail{margin:0 0 10px;padding:12px;border-radius:14px;border:1.5px solid #F3D6A6;background:#FFF9EE}'
    + '.mc-fail b{display:block;font-size:13px;font-weight:800;color:#8A4B10;margin-bottom:4px}'
    + '.mc-fail p{margin:0 0 8px;font-size:11.5px;line-height:1.55;color:#6A4E20;word-break:keep-all}'
    + '.mc-fail-acts{display:flex;flex-wrap:wrap;gap:6px}'
    + '.mc-fail-acts a,.mc-fail-acts button{min-height:40px;padding:0 12px;border-radius:11px;font:inherit;font-family:inherit;font-size:12px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;gap:4px;text-decoration:none;cursor:pointer;white-space:nowrap}'
    + '.mc-fail-acts a:first-child{border:0;background:linear-gradient(135deg,#2C63C8,#1C4A9E);color:#fff}'
    + '.mc-fail-acts a+a,.mc-fail-acts button{border:1.5px solid #E6CE9E;background:#fff;color:#6A4E0E}'
    + '.mc-pf-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}'
    + '.mc-pf{display:flex;flex-direction:column;min-width:0;padding:11px 11px 10px;border:1.5px solid #D5E0F2;border-radius:15px;background:#fff;box-shadow:0 8px 18px -16px rgba(20,55,120,.5)}'
    + '.mc-pf-top{display:flex;align-items:center;justify-content:space-between;gap:5px;margin-bottom:5px}'
    + '.mc-pf-axis{font-size:9.5px;font-weight:800;letter-spacing:.02em;color:#1E4A8C;background:#EDF3FF;border:1px solid #D3E1FA;border-radius:999px;padding:2px 7px;white-space:nowrap}'
    + '.mc-pf-sample{font-size:9px;font-weight:800;color:#8A6414;background:#FBF0D2;border:1px solid #F0E0B4;border-radius:999px;padding:2px 7px;white-space:nowrap}'
    + '.mc-pf h4{margin:0 0 4px;font-size:13px;font-weight:800;letter-spacing:-.03em;color:#12294F;line-height:1.3;word-break:keep-all}'
    + '.mc-pf-kv{display:flex;flex-wrap:wrap;gap:2px 8px;font-size:10.5px;color:#5a708c;font-weight:700}'
    + '.mc-pf-kv b{color:#17305F;font-weight:800}'
    + '.mc-pf p{margin:5px 0 0;font-size:10.5px;line-height:1.5;color:#5a708c;word-break:keep-all}'
    + '.mc-note{margin:8px 0 0;font-size:10.5px;color:#7A8F8C;line-height:1.5}'
    + '.mc-slot{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:9px 0 0;padding:10px 11px;border:1.5px dashed #C9D8F4;border-radius:14px;background:#FAFCFF}'
    + '.mc-slot-tx{flex:1 1 180px;min-width:0;font-size:11px;font-weight:700;color:#55698C;line-height:1.5;word-break:keep-all}'
    + '.mc-slot-tx b{display:block;font-size:12px;font-weight:800;color:#17305F;margin-bottom:2px}'
    + '.mc-slot-a{flex:none;min-height:38px;padding:0 12px;border-radius:10px;border:1.5px solid #3E6FD8;background:#fff;color:#1E4A8C;font:inherit;font-family:inherit;font-size:11.5px;font-weight:800;text-decoration:none;display:inline-flex;align-items:center;white-space:nowrap}'
    + '@media (max-width:560px){.mc-tabs{gap:4px}.mc-tab{padding:8px 2px 7px;border-radius:12px}.mc-tab b{font-size:17px}.mc-tab span{font-size:10px}.mc-tab small{font-size:8.5px}.mc-two{grid-template-columns:1fr;gap:0}.mc-hero h3{font-size:19px}.mc-hero-acts .mc-hcta,.mc-hero-acts .mc-hghost{flex:1 1 100%}.mc-pf-grid{grid-template-columns:1fr}}'
    + '@media (max-width:360px){.mc-seg4{grid-template-columns:repeat(2,minmax(0,1fr))}}';

  /* 🏢 2026-12-26 — /corp/ 기업 전용관 오리지널 리디자인 — Sky(하늘 #1E5AA8) × Heart(HX #D62828) × Land(땅 #004D45·#019882)
     · 순백 #FFFFFF × 스카이 미스트 #F4F8FC 캔버스 · 비대칭 2단 히어로(좌: HX 배지·헤드라인·증거 스트립·CTA / 우: 흰색 바로가기 카드 6타일)
     · 섹션 내비: 좌측 보더 + 밑줄 스카이 스텝퍼(01 출장·비자 · 02 MICE · 03 복지·바우처 · 04 라이프관 · 05 안전·SOS)
     · Pre/On/Post 3단계는 스카이 타임라인 · 비교표 · 24H 밴드 · 실정보 푸터 — 자사 오리지널 아이덴티티(타사 유사점 0) */
  var CSS7 = ''
    + '@media (min-width:760px){#panel:has(.corp-sheet.cx){width:min(1240px,96vw);max-width:1240px;border-radius:26px}}'
    + '#panel:has(.corp-sheet.cx){background:#F4F8FC}'
    + '.sheet .body.corp-sheet.cx{max-width:1180px;margin:0 auto;padding:18px 26px 30px;background:transparent}'
    + '.corp-sheet.cx{--cx-sky:#1E5AA8;--cx-sky-deep:#154785;--cx-sky-soft:#E9F1FB;--cx-sky-line:#CFE0F5;--cx-mist:#F4F8FC;--cx-land:#004D45;--cx-teal:#019882;--cx-teal-soft:#E5F5F1;--cx-heart:#D62828;--cx-gold:#C9A227;--cx-gold-soft:#FBF3D9;--cx-ink:#10233B;--cx-mut:#5A6B82;--cx-line:#DCE6F2;--cx-soft:#F4F8FC}'
    + '.corp-sheet.cx *{box-sizing:border-box}'
    /* ── HERO: 비대칭 2단 분할 (좌: 브랜드·헤드라인 / 우: 바로가기 카드) ── */
    + '.corp-sheet.cx .cx-hero{position:relative;display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,.88fr);gap:24px;align-items:stretch;overflow:hidden;border-radius:26px;padding:30px 30px 28px;background:linear-gradient(118deg,#FFFFFF 0%,#FFFFFF 56%,#F1F6FD 100%);border:1px solid var(--cx-line);box-shadow:0 26px 50px -38px rgba(30,90,168,.55)}'
    + '.corp-sheet.cx .cx-hero::before{content:"";position:absolute;left:0;top:0;right:0;height:5px;background:linear-gradient(90deg,#1E5AA8 0%,#2E72C4 46%,#019882 78%,#C9A227 100%);pointer-events:none}'
    + '.corp-sheet.cx .cx-hero::after{content:"";position:absolute;right:-120px;top:-140px;width:380px;height:380px;border-radius:50%;background:radial-gradient(circle,rgba(30,90,168,.10),rgba(30,90,168,0) 68%);pointer-events:none}'
    + '.corp-sheet.cx .cx-hero-l{position:relative;z-index:1;min-width:0;display:flex;flex-direction:column}'
    + '.corp-sheet.cx .cx-hero-top{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin:0 0 14px}'
    + '.corp-sheet.cx .cx-hx-badge{display:inline-flex;align-items:center;gap:4px;padding:5px 11px 5px 9px;border-radius:999px;border:1px solid var(--cx-sky-line);background:#fff;font-size:11.5px;font-weight:800;letter-spacing:.02em;color:var(--cx-ink);white-space:nowrap;box-shadow:0 6px 14px -12px rgba(30,90,168,.55)}'
    + '.corp-sheet.cx .cx-hx-badge .cx-hx-s{color:var(--cx-sky);font-size:13px;font-weight:800}'
    + '.corp-sheet.cx .cx-hx-badge .cx-hx-h{color:var(--cx-heart);font-size:12px;line-height:1}'
    + '.corp-sheet.cx .cx-hx-badge .cx-hx-l{color:var(--cx-land);font-size:13px;font-weight:800}'
    + '.corp-sheet.cx .cx-hx-badge .cx-hx-dot{color:#9FB4CE;font-weight:700}'
    + '.corp-sheet.cx .cx-hx-badge .cx-hx-bar{width:1px;height:12px;background:var(--cx-sky-line);margin:0 4px 0 5px}'
    + '.corp-sheet.cx .cx-hx-badge .cx-hx-tx{color:var(--cx-ink);font-size:11.5px;letter-spacing:-.01em}'
    + '.corp-sheet.cx .cx-eyebrow{font-size:10.5px;font-weight:800;letter-spacing:.16em;color:#6E88A8}'
    + '.corp-sheet.cx .cx-demo{display:inline-flex;align-items:center;font-size:10.5px;font-weight:800;letter-spacing:.03em;color:#8A6A12;background:var(--cx-gold-soft);border:1px solid #EAD9A8;border-radius:999px;padding:3px 9px;white-space:nowrap}'
    + '.corp-sheet.cx .cx-cat{display:inline-flex;align-items:center;gap:4px;margin-left:auto;padding:4px 10px;border-radius:999px;background:var(--cx-teal-soft);border:1px solid #C7E8E0;color:#0B5A52;font-size:11px;font-weight:800;white-space:nowrap}'
    + '.corp-sheet.cx .cx-company{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin:0 0 12px;font-size:12.5px;color:var(--cx-mut);font-weight:700}'
    + '.corp-sheet.cx .cx-co-ic{flex:none;width:30px;height:30px;border-radius:10px;display:grid;place-items:center;font-size:16px;line-height:1;background:var(--cx-sky-soft);border:1px solid var(--cx-sky-line)}'
    + '.corp-sheet.cx .cx-company b{font-size:14px;font-weight:800;letter-spacing:-.02em;color:var(--cx-ink)}'
    + '.corp-sheet.cx .cx-co-sub{font-size:12px;font-weight:800;color:var(--cx-land)}'
    + '.corp-sheet.cx .cx-co-sep{color:#A9B9CC}'
    + '.corp-sheet.cx .cx-code{margin:0 0 0 6px;font-size:11.5px;font-weight:700;color:var(--cx-mut)}'
    + '.corp-sheet.cx .cx-code code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:11.5px;font-weight:800;color:var(--cx-sky-deep);background:var(--cx-sky-soft);border:1px solid var(--cx-sky-line);border-radius:6px;padding:2px 7px;margin-left:3px}'
    + '.corp-sheet.cx .cx-headline{margin:0;font-size:clamp(24px,2.9vw,40px);font-weight:800;letter-spacing:-.045em;line-height:1.2;color:var(--cx-ink);word-break:keep-all}'
    + '.corp-sheet.cx .cx-headline em{font-style:normal;color:var(--cx-sky)}'
    + '.corp-sheet.cx .cx-sub{margin:12px 0 0;font-size:15px;font-weight:600;line-height:1.6;letter-spacing:-.02em;color:#40536B;word-break:keep-all;max-width:46ch}'
    + '.corp-sheet.cx .cx-hxline{display:inline-flex;align-items:center;gap:6px;margin:12px 0 0;font-size:12.5px;font-weight:800;letter-spacing:-.01em;color:var(--cx-land)}'
    + '.corp-sheet.cx .cx-heart{display:inline-grid;place-items:center;width:18px;height:18px;border-radius:50%;background:#FDECEC;color:var(--cx-heart);font-size:10px;line-height:1}'
    + '.corp-sheet.cx .cx-hw{display:inline-flex;align-items:center;gap:.26em;white-space:nowrap;color:var(--cx-heart);font-weight:800;letter-spacing:-.01em;padding:0 0 .05em;border-bottom:1.5px solid rgba(214,40,40,.30)}'
    + '.corp-sheet.cx .cx-hw .cx-hic{flex:none;width:.92em;height:.92em;fill:var(--cx-heart);margin-top:.06em}'
    + '.corp-sheet.cx .cx-proof{display:inline-flex;flex-wrap:wrap;align-items:center;gap:0;align-self:flex-start;list-style:none;margin:14px 0 0;padding:7px 6px;border-radius:999px;background:#fff;border:1px solid var(--cx-sky-line);box-shadow:0 10px 22px -20px rgba(30,90,168,.6)}'
    + '.corp-sheet.cx .cx-proof li{display:inline-flex;align-items:baseline;gap:3px;padding:0 11px;font-size:12px;font-weight:700;color:#40536B;white-space:nowrap;line-height:1.4}'
    + '.corp-sheet.cx .cx-proof li+li{border-left:1px solid var(--cx-sky-line)}'
    + '.corp-sheet.cx .cx-proof li b{font-size:13px;font-weight:800;color:var(--cx-sky);font-variant-numeric:tabular-nums}'
    + '.corp-sheet.cx .cx-hero-cta{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0 0}'
    + '.corp-sheet.cx .cx-cta.cx-cta-gov{background:linear-gradient(135deg,#0B2A3C,#004D45);color:#F3E7C9;border:1px solid rgba(201,162,75,.65);text-decoration:none;box-shadow:0 12px 22px -14px rgba(11,42,60,.8)}'
    + '.corp-sheet.cx .cx-cta.cx-cta-gov:hover{filter:brightness(1.12)}'
    + '.corp-sheet.cx .cx-cta{min-height:46px;padding:0 20px;border-radius:12px;border:0;background:linear-gradient(135deg,#1E5AA8,#154785);color:#fff;font:inherit;font-family:inherit;font-size:14px;font-weight:800;letter-spacing:-.01em;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;box-shadow:0 12px 22px -14px rgba(30,90,168,.75)}'
    + '.corp-sheet.cx .cx-cta:hover,.corp-sheet.cx .cx-cta:focus-visible{background:linear-gradient(135deg,#2468BE,#1A55A0);outline:none}'
    + '.corp-sheet.cx .cx-cta.ghost{background:#fff;border:1.5px solid var(--cx-sky);color:var(--cx-sky);box-shadow:none}'
    + '.corp-sheet.cx .cx-cta.ghost:hover{background:var(--cx-sky-soft)}'
    /* ── 우측: 흰색 바로가기 카드 (6타일) ── */
    + '.corp-sheet.cx .cx-quick{position:relative;z-index:1;display:flex;flex-direction:column;min-width:0;padding:18px 18px 16px;border-radius:22px;background:#fff;border:1px solid var(--cx-line);box-shadow:0 24px 44px -30px rgba(30,90,168,.55)}'
    + '.corp-sheet.cx .cx-quick-h{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:0 2px 12px}'
    + '.corp-sheet.cx .cx-quick-h b{font-size:15.5px;font-weight:800;letter-spacing:-.03em;color:var(--cx-ink)}'
    + '.corp-sheet.cx .cx-quick-h span{font-size:9.5px;font-weight:800;letter-spacing:.16em;color:#7C95B5}'
    + '.corp-sheet.cx .cx-quick-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;flex:1 1 auto}'
    + '.corp-sheet.cx .cx-q{display:flex;align-items:center;gap:9px;width:100%;min-width:0;min-height:56px;padding:9px 10px;border-radius:15px;border:1px solid var(--cx-line);background:#FBFDFF;color:inherit;font:inherit;font-family:inherit;text-align:left;cursor:pointer;transition:border-color .15s,background .15s,transform .15s}'
    + '.corp-sheet.cx .cx-q:hover,.corp-sheet.cx .cx-q:focus-visible{border-color:var(--cx-sky);background:var(--cx-sky-soft);outline:none;transform:translateY(-1px)}'
    + '.corp-sheet.cx .cx-q:active{transform:scale(.98)}'
    + '.corp-sheet.cx .cx-q-ic{flex:0 0 34px;width:34px;height:34px;border-radius:11px;display:grid;place-items:center;font-size:17px;line-height:1;background:#fff;border:1px solid var(--cx-sky-line)}'
    + '.corp-sheet.cx .cx-q-tx{min-width:0;font-size:12.5px;font-weight:800;letter-spacing:-.02em;color:var(--cx-ink);line-height:1.25;word-break:keep-all}'
    + '.corp-sheet.cx .cx-q-go{margin-left:auto;flex:none;color:var(--cx-sky);font-size:15px;font-weight:800;line-height:1}'
    /* ── 섹션 내비: 좌측 보더 + 밑줄 스카이 스텝퍼 ── */
    + '.corp-sheet.cx .cx-tabs{position:sticky;top:56px;z-index:5;display:flex;gap:0;margin:14px -6px 0;padding:0 6px;background:rgba(244,248,252,.97);border-bottom:1.5px solid var(--cx-sky-line);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}'
    + '.corp-sheet.cx .cx-tabs::-webkit-scrollbar{display:none}'
    + '.corp-sheet.cx .cx-tab{flex:0 0 auto;display:inline-flex;align-items:center;gap:6px;min-height:46px;padding:0 14px;margin:0 0 -1.5px;border:0;border-left:2.5px solid transparent;border-bottom:3px solid transparent;background:transparent;color:#4A5D76;font:inherit;font-family:inherit;font-size:13px;font-weight:800;letter-spacing:-.01em;white-space:nowrap;cursor:pointer;transition:color .15s,border-color .15s,background .15s}'
    + '.corp-sheet.cx .cx-tab:hover,.corp-sheet.cx .cx-tab:focus-visible{color:var(--cx-sky);background:rgba(30,90,168,.05);outline:none}'
    + '.corp-sheet.cx .cx-tab-n{font-size:11px;font-weight:800;letter-spacing:.05em;color:#8FA9CA;font-variant-numeric:tabular-nums}'
    + '.corp-sheet.cx .cx-tab.on{color:var(--cx-sky);border-left-color:var(--cx-sky);border-bottom-color:var(--cx-sky);background:linear-gradient(180deg,rgba(30,90,168,.06),rgba(30,90,168,0))}'
    + '.corp-sheet.cx .cx-tab.on .cx-tab-n{color:var(--cx-sky)}'
    /* ── Pre / On / Post 3단계 — 스카이 타임라인 ── */
    + '.corp-sheet.cx .cx-flow{position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:16px 0 0}'
    + '.corp-sheet.cx .cx-flow::before{content:"";position:absolute;left:26px;right:26px;top:20px;height:2px;border-radius:2px;background:linear-gradient(90deg,#1E5AA8,#5E95D8 55%,#019882);opacity:.38;pointer-events:none}'
    + '.corp-sheet.cx .cx-step{position:relative;min-width:0;padding:44px 16px 14px;border-radius:18px;border:1px solid var(--cx-line);background:#fff;box-shadow:0 14px 30px -28px rgba(30,90,168,.45)}'
    + '.corp-sheet.cx .cx-step-n{position:absolute;left:16px;top:8px;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:var(--cx-sky);color:#fff;font-size:12px;font-weight:800;box-shadow:0 0 0 4px #fff;font-variant-numeric:tabular-nums}'
    + '.corp-sheet.cx .cx-step-k{display:block;font-size:10.5px;font-weight:800;letter-spacing:.13em;color:var(--cx-sky)}'
    + '.corp-sheet.cx .cx-step b{display:block;margin:4px 0 8px;font-size:16px;font-weight:800;letter-spacing:-.03em;color:var(--cx-land);line-height:1.3}'
    + '.corp-sheet.cx .cx-step ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:5px}'
    + '.corp-sheet.cx .cx-step li{position:relative;padding-left:14px;font-size:12px;line-height:1.5;color:#45596F;font-weight:600;word-break:keep-all}'
    + '.corp-sheet.cx .cx-step li::before{content:"";position:absolute;left:2px;top:7px;width:5px;height:5px;border-radius:50%;background:var(--cx-teal)}'
    /* ── 섹션 공통 ── */
    + '.corp-sheet.cx .cx-sec{margin:14px 0 0;padding:24px 26px 22px;border-radius:24px;border:1px solid var(--cx-line);background:#fff;box-shadow:0 18px 36px -32px rgba(30,90,168,.4);scroll-margin-top:118px}'
    + '.corp-sheet.cx .cx-sec-h{display:flex;gap:12px;align-items:flex-start;margin:0 0 16px}'
    + '.corp-sheet.cx .cx-sec-n{flex:none;width:38px;height:38px;border-radius:12px;background:var(--cx-sky);color:#fff;font-size:12.5px;font-weight:800;display:grid;place-items:center;letter-spacing:.02em;box-shadow:0 10px 18px -12px rgba(30,90,168,.8)}'
    + '.corp-sheet.cx .cx-sec-h h3{margin:0;font-size:21px;font-weight:800;letter-spacing:-.035em;color:var(--cx-land);line-height:1.25}'
    + '.corp-sheet.cx .cx-sec-h p{margin:4px 0 0;font-size:12.5px;line-height:1.55;color:var(--cx-mut);font-weight:600;word-break:keep-all}'
    + '.corp-sheet.cx .cx-sub-h{display:flex;align-items:baseline;gap:6px;flex-wrap:wrap;margin:18px 0 8px;font-size:13px;font-weight:800;color:var(--cx-ink);letter-spacing:-.02em}'
    + '.corp-sheet.cx .cx-sub-h small{font-size:11px;font-weight:600;color:var(--cx-mut)}'
    + '.corp-sheet.cx .cs-grid.cx-tools{grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}'
    + '.corp-sheet.cx .cs-tile{min-height:64px;border:1px solid var(--cx-line);border-radius:15px;background:#fff;box-shadow:0 10px 20px -18px rgba(30,90,168,.5)}'
    + '.corp-sheet.cx .cs-tile:hover,.corp-sheet.cx .cs-tile:focus-visible{border-color:var(--cx-sky);box-shadow:0 14px 24px -18px rgba(30,90,168,.6)}'
    + '.corp-sheet.cx .cs-tile .cs-ic{background:var(--cx-sky-soft)}'
    + '.corp-sheet.cx .cs-tile .cs-tx b{color:var(--cx-ink)}'
    + '.corp-sheet.cx .cs-tile .cs-tx small{color:var(--cx-mut)}'
    + '.corp-sheet.cx .cs-tile .cs-go{color:var(--cx-sky)}'
    + '.corp-sheet.cx .cs-tile.golf{border-color:#C7E8E0;background:linear-gradient(180deg,#F7FCFA,#EFF8F5)}'
    + '.corp-sheet.cx .cs-tile.golf .cs-ic{background:var(--cx-teal-soft)}'
    + '.corp-sheet.cx .cs-tile.golf .cs-go{color:var(--cx-land)}'
    + '.corp-sheet.cx .cs-tile.sos{border-color:#F4CFCF;background:linear-gradient(180deg,#FFF8F8,#FDEFEF)}'
    + '.corp-sheet.cx .cs-tile.sos .cs-ic{background:#FBE3E3}'
    + '.corp-sheet.cx .cs-tile.sos .cs-go{color:var(--cx-heart)}'
    + '.corp-sheet.cx .cs-tile.cs-rec{border-color:#D5E3F5;background:linear-gradient(180deg,#F8FBFF,#EEF4FD)}'
    + '.corp-sheet.cx .cs-tile.cs-rec .cs-ic{background:var(--cx-sky-soft)}'
    + '.corp-sheet.cx .cs-tile.cs-rec .cs-go{color:var(--cx-sky)}'
    + '.corp-sheet.cx .cx-card{margin:12px 0 0;padding:16px 18px;border-radius:20px;border:1px solid var(--cx-line);background:var(--cx-mist);scroll-margin-top:118px}'
    + '.corp-sheet.cx .cx-card-h{display:flex;gap:10px;align-items:flex-start}'
    + '.corp-sheet.cx .cx-card-ic{flex:none;width:38px;height:38px;border-radius:12px;background:#fff;border:1px solid var(--cx-sky-line);display:grid;place-items:center;font-size:19px;line-height:1}'
    + '.corp-sheet.cx .cx-card-h b{display:block;font-size:14.5px;font-weight:800;letter-spacing:-.03em;color:var(--cx-ink);line-height:1.3}'
    + '.corp-sheet.cx .cx-card-h small{display:block;margin-top:3px;font-size:11.5px;line-height:1.5;color:var(--cx-mut);font-weight:700;word-break:keep-all}'
    + '.corp-sheet.cx .cx-note{margin:8px 0 0;font-size:11.5px;line-height:1.55;color:#67788C;font-weight:600;word-break:keep-all}'
    + '.corp-sheet.cx .cx-check{display:inline-flex;align-items:center;gap:7px;margin:12px 0 0;font-size:12.5px;font-weight:800;color:var(--cx-ink);cursor:pointer}'
    + '.corp-sheet.cx .cx-check input{width:18px;height:18px;accent-color:var(--cx-sky);margin:0}'
    + '.corp-sheet.cx .cx-gf-row{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr) auto;gap:8px;align-items:end;margin:10px 0 0}'
    + '.corp-sheet.cx .cx-gf-row label{display:flex;flex-direction:column;gap:4px;min-width:0;font-size:11px;font-weight:800;color:#4A5F78}'
    + '.corp-sheet.cx .cx-gf-row input{width:100%;height:44px;padding:0 11px;border:1.5px solid var(--cx-line);border-radius:12px;background:#fff;font:inherit;font-size:14px;color:var(--cx-ink)}'
    + '.corp-sheet.cx .cx-gf-row input:focus{outline:none;border-color:var(--cx-sky);box-shadow:0 0 0 3px rgba(30,90,168,.14)}'
    + '.corp-sheet.cx .cx-arrow{align-self:end;padding:0 2px 12px;color:var(--cx-sky);font-weight:800;font-size:16px}'
    + '.corp-sheet.cx .cx-chips{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 0}'
    + '.corp-sheet.cx .cx-chip{display:inline-flex;align-items:center;min-height:36px;padding:0 13px;border-radius:999px;border:1px solid var(--cx-sky-line);background:#fff;color:var(--cx-land);font:inherit;font-family:inherit;font-size:12px;font-weight:800;text-decoration:none;cursor:pointer;white-space:nowrap}'
    + '.corp-sheet.cx .cx-chip:hover,.corp-sheet.cx .cx-chip:focus-visible{border-color:var(--cx-sky);background:var(--cx-sky-soft);color:var(--cx-sky-deep);outline:none}'
    + '.corp-sheet.cx .cx-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:44px;padding:0 16px;border-radius:12px;border:0;background:linear-gradient(135deg,#1E5AA8,#154785);color:#fff;font:inherit;font-family:inherit;font-size:13px;font-weight:800;letter-spacing:-.01em;cursor:pointer;text-decoration:none;white-space:nowrap}'
    + '.corp-sheet.cx .cx-btn:hover,.corp-sheet.cx .cx-btn:focus-visible{background:linear-gradient(135deg,#2468BE,#1A55A0);outline:none}'
    + '.corp-sheet.cx .cx-btn.gold{background:linear-gradient(135deg,#D6B243,#B08C1D);color:#2B2200;box-shadow:0 10px 20px -14px rgba(150,120,30,.8)}'
    + '.corp-sheet.cx .cx-btn.ghost{background:#fff;border:1.5px solid var(--cx-sky);color:var(--cx-sky)}'
    + '.corp-sheet.cx .cx-btn.ghost:hover{background:var(--cx-sky-soft)}'
    + '.corp-sheet.cx .cx-2col{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}'
    + '.corp-sheet.cx .cx-2col .cx-card{margin:0}'
    + '.corp-sheet.cx .cx-pol-wrap{margin:16px 0 0;padding:14px 16px;border-radius:18px;border:1px solid var(--cx-sky-line);background:var(--cx-mist)}'
    + '.corp-sheet.cx .cx-pol-wrap .cx-sub-h{margin:0 0 8px}'
    + '.corp-sheet.cx .cx-pol-wrap .cs-pol span{background:#fff}'
    + '.corp-sheet.cx #corpEmpSummary{margin-top:10px;scroll-margin-top:118px}'
    /* ── MICE · 바우처(샴페인 골드 배지) ── */
    + '.corp-sheet.cx .cs-mice{background:linear-gradient(120deg,#154785 0%,#1E5AA8 58%,#2B73C9 100%);border-color:transparent;box-shadow:0 20px 36px -26px rgba(21,71,133,.85)}'
    + '.corp-sheet.cx .cs-mice:hover,.corp-sheet.cx .cs-mice:focus-visible{border-color:transparent;box-shadow:0 24px 40px -24px rgba(21,71,133,.9)}'
    + '.corp-sheet.cx .cs-mice .cs-mice-ic{background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.24)}'
    + '.corp-sheet.cx .cs-mice .cs-mice-tx b{color:#fff}'
    + '.corp-sheet.cx .cs-mice .cs-mice-tx small{color:rgba(233,241,251,.92)}'
    + '.corp-sheet.cx .cs-mice .cs-mice-go{color:var(--cx-sky);background:#fff}'
    + '.corp-sheet.cx .cx-3pill{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 0}'
    + '.corp-sheet.cx .cx-3pill span{font-size:11px;font-weight:800;color:var(--cx-sky-deep);background:var(--cx-sky-soft);border:1px solid var(--cx-sky-line);border-radius:999px;padding:5px 11px;white-space:nowrap}'
    + '.corp-sheet.cx .cx-voucher{margin:12px 0 0;padding:20px 22px 18px;border-radius:22px;border:1.5px solid #EAD9A8;background:linear-gradient(140deg,#FFFDF6 0%,#FFF8E6 55%,#F4F8FC 100%);box-shadow:0 20px 40px -32px rgba(150,120,30,.5);scroll-margin-top:118px}'
    + '.corp-sheet.cx .cx-voucher-top{display:flex;align-items:center;justify-content:space-between;gap:8px}'
    + '.corp-sheet.cx .cx-voucher-kick{font-size:10px;font-weight:800;letter-spacing:.16em;color:#8A6A12}'
    + '.corp-sheet.cx .cx-voucher-tag{font-size:10.5px;font-weight:800;color:#8A6A12;background:var(--cx-gold-soft);border:1px solid #EAD9A8;border-radius:999px;padding:3px 9px;white-space:nowrap}'
    + '.corp-sheet.cx .cx-voucher h4{margin:8px 0 4px;font-size:19px;font-weight:800;letter-spacing:-.035em;color:var(--cx-ink);line-height:1.3}'
    + '.corp-sheet.cx .cx-voucher-sub{margin:0;font-size:12.5px;font-weight:800;color:#6A5720;line-height:1.5;word-break:keep-all}'
    + '.corp-sheet.cx .cx-voucher-list{list-style:none;margin:12px 0 0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 14px}'
    + '.corp-sheet.cx .cx-voucher-list li{position:relative;padding-left:18px;font-size:12px;line-height:1.5;font-weight:700;color:#3B4552;word-break:keep-all}'
    + '.corp-sheet.cx .cx-voucher-list li::before{content:"✓";position:absolute;left:0;top:0;font-size:11px;font-weight:800;color:var(--cx-gold)}'
    + '.corp-sheet.cx .cx-voucher-acts{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:14px 0 0}'
    + '.corp-sheet.cx .cx-voucher-acts .cx-note{margin:0}'
    + '.corp-sheet.cx .cx-live-act{margin:12px 0 0}'
    + '.corp-sheet.cx .cx-sos-tile{margin:0}'
    /* ── 비교표 · 24H 밴드 · 관리 · 푸터 ── */
    + '.corp-sheet.cx .cx-cmp{margin:14px 0 0;padding:24px 26px 20px;border-radius:24px;border:1px solid var(--cx-line);background:#fff;box-shadow:0 18px 36px -32px rgba(30,90,168,.4)}'
    + '.corp-sheet.cx .cx-cmp-h{margin:0 0 14px}'
    + '.corp-sheet.cx .cx-eyebrow2{display:block;font-size:10.5px;font-weight:800;letter-spacing:.16em;color:var(--cx-sky)}'
    + '.corp-sheet.cx .cx-cmp-h h3{margin:4px 0 0;font-size:21px;font-weight:800;letter-spacing:-.035em;color:var(--cx-land);line-height:1.25}'
    + '.corp-sheet.cx .cx-cmp-head,.corp-sheet.cx .cx-cmp-r{display:grid;grid-template-columns:1.05fr 1fr 1.25fr;gap:8px;align-items:center}'
    + '.corp-sheet.cx .cx-cmp-head{padding:0 12px 8px;font-size:11px;font-weight:800;color:#7B8CA2}'
    + '.corp-sheet.cx .cx-cmp-head span:last-child{color:var(--cx-sky)}'
    + '.corp-sheet.cx .cx-cmp-r{padding:11px 12px;border-top:1px solid #E6EEF8;font-size:12px;line-height:1.45;word-break:keep-all}'
    + '.corp-sheet.cx .cx-cmp-k{font-weight:800;color:var(--cx-ink)}'
    + '.corp-sheet.cx .cx-cmp-a{color:#8395AA;font-weight:600}'
    + '.corp-sheet.cx .cx-cmp-b{font-weight:800;color:var(--cx-sky-deep)}'
    + '.corp-sheet.cx .cx-cmp-b i{font-style:normal;color:var(--cx-teal);margin-right:3px}'
    + '.corp-sheet.cx .cx-band{display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap;margin:14px 0 0;padding:26px 30px;border-radius:24px;color:#fff;background:linear-gradient(120deg,#154785 0%,#1E5AA8 55%,#2B73C9 100%);box-shadow:0 22px 42px -30px rgba(21,71,133,.9)}'
    + '.corp-sheet.cx .cx-band-l{min-width:0}'
    + '.corp-sheet.cx .cx-band-k{display:block;font-size:10.5px;font-weight:800;letter-spacing:.16em;color:rgba(225,236,250,.8)}'
    + '.corp-sheet.cx .cx-band-title{display:block;margin:6px 0 4px;font-size:19px;font-weight:800;letter-spacing:-.03em;line-height:1.3}'
    + '.corp-sheet.cx .cx-band-tel{display:inline-block;font-size:28px;font-weight:800;letter-spacing:-.02em;color:#fff;text-decoration:none;font-variant-numeric:tabular-nums}'
    + '.corp-sheet.cx .cx-band-l p{margin:4px 0 0;font-size:12px;line-height:1.5;color:rgba(225,236,250,.88);font-weight:600;word-break:keep-all}'
    + '.corp-sheet.cx .cx-band-r{display:flex;flex-wrap:wrap;gap:8px}'
    + '.corp-sheet.cx .cx-band-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:46px;padding:0 18px;border-radius:999px;border:0;background:#fff;color:var(--cx-sky-deep);font:inherit;font-family:inherit;font-size:13px;font-weight:800;text-decoration:none;cursor:pointer;white-space:nowrap}'
    + '.corp-sheet.cx .cx-band-btn.ghost{background:rgba(255,255,255,.12);border:1.5px solid rgba(255,255,255,.45);color:#fff}'
    + '.corp-sheet.cx .cs-admin{margin:14px 0 0;padding:12px 14px;border:1px dashed var(--cx-sky-line);border-radius:14px;background:#fff;font-size:11.5px;line-height:1.55;color:#4A5F78}'
    + '.corp-sheet.cx .cs-admin code{font-family:ui-monospace,Menlo,Consolas,monospace;font-weight:800;color:var(--cx-sky-deep)}'
    + '.corp-sheet.cx .cs-admin-acts{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;margin-top:6px}'
    + '.corp-sheet.cx .cs-admin-acts button,.corp-sheet.cx .cs-admin-acts a{font:inherit;font-weight:800;color:var(--cx-sky);text-decoration:none;white-space:nowrap;background:none;border:0;padding:0;cursor:pointer}'
    + '.corp-sheet.cx .cs-admin-acts button:hover,.corp-sheet.cx .cs-admin-acts a:hover{text-decoration:underline}'
    + '.corp-sheet.cx .cx-foot{margin:16px 0 0;padding:6px 4px 0;background:transparent;border-top:0;font-size:11px;color:#61748A}'
    + '.corp-sheet.cx .cx-foot-links{display:flex;flex-wrap:wrap;gap:6px 16px;margin:0 0 10px}'
    + '.corp-sheet.cx .cx-foot-links a{font-size:11.5px;font-weight:800;color:var(--cx-land);text-decoration:none}'
    + '.corp-sheet.cx .cx-foot-links a:hover{text-decoration:underline}'
    + '.corp-sheet.cx .cx-foot-biz{display:flex;flex-direction:column;gap:4px;font-size:11px;line-height:1.6;color:#61748A;font-weight:600;word-break:keep-all}'
    + '.corp-sheet.cx .cx-foot-biz span{font-weight:800;color:var(--cx-land)}'
    + '.corp-sheet.cx .cx-foot-biz a{color:var(--cx-land);font-weight:700;text-decoration:none}'
    + '.corp-sheet.cx .cx-foot-note{margin:10px 0 0;font-size:11px;line-height:1.55;color:#7B8CA2;font-weight:600;word-break:keep-all}'
    + '.corp-sheet.cx .cx-foot-copy{margin:8px 0 0;font-size:10.5px;font-weight:800;letter-spacing:.08em;color:#8FA3BA}'
    /* ── 반응형 ── */
    + '@media (max-width:900px){.corp-sheet.cx .cx-hero{grid-template-columns:minmax(0,1fr);gap:16px}}'
    + '@media (max-width:700px){.corp-sheet.cx .cs-grid.cx-tools{grid-template-columns:repeat(2,minmax(0,1fr))}.corp-sheet.cx .cs-grid.cx-tools .cs-tile:last-child:nth-child(odd){grid-column:1/-1}}'
    + '@media (max-width:760px){'
    + '.sheet .body.corp-sheet.cx{padding:12px 12px 22px}'
    + '.corp-sheet.cx .cx-hero{padding:20px 16px 16px;border-radius:20px}'
    + '.corp-sheet.cx .cx-hero-top{margin-bottom:10px}'
    + '.corp-sheet.cx .cx-cat{margin-left:0}'
    + '.corp-sheet.cx .cx-company{margin-bottom:10px}'
    + '.corp-sheet.cx .cx-headline{font-size:23px}'
    + '.corp-sheet.cx .cx-sub{font-size:13.5px;margin-top:10px}'
    + '.corp-sheet.cx .cx-hxline{font-size:12px;margin-top:10px}'
    + '.corp-sheet.cx .cx-proof{margin-top:12px;padding:6px 4px;border-radius:16px}'
    + '.corp-sheet.cx .cx-proof li{padding:0 8px;font-size:11px}'
    + '.corp-sheet.cx .cx-proof li b{font-size:12px}'
    + '.corp-sheet.cx .cx-hero-cta .cx-cta{flex:1 1 100%}'
    + '.corp-sheet.cx .cx-quick{padding:14px 12px 12px;border-radius:18px}'
    + '.corp-sheet.cx .cx-quick-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}'
    + '.corp-sheet.cx .cx-q{flex-direction:column;justify-content:center;gap:5px;min-height:74px;padding:8px 4px;text-align:center}'
    + '.corp-sheet.cx .cx-q-ic{flex:none;width:32px;height:32px;font-size:16px}'
    + '.corp-sheet.cx .cx-q-tx{font-size:11px;line-height:1.2;text-align:center}'
    + '.corp-sheet.cx .cx-q-go{display:none}'
    + '.corp-sheet.cx .cx-tab{padding:0 10px;min-height:44px;font-size:12px}'
    + '.corp-sheet.cx .cx-flow{grid-template-columns:minmax(0,1fr);gap:8px;margin-top:12px}'
    + '.corp-sheet.cx .cx-flow::before{left:20px;right:auto;top:16px;bottom:16px;width:2px;height:auto;background:linear-gradient(180deg,#1E5AA8,#5E95D8 55%,#019882)}'
    + '.corp-sheet.cx .cx-step{padding:12px 14px 12px 48px}'
    + '.corp-sheet.cx .cx-step-n{left:7px;top:12px;width:26px;height:26px}'
    + '.corp-sheet.cx .cx-step b{font-size:15px}'
    + '.corp-sheet.cx .cx-sec{padding:18px 16px 16px;border-radius:20px}'
    + '.corp-sheet.cx .cx-sec-h h3{font-size:18px}'
    + '.corp-sheet.cx .cx-gf-row{grid-template-columns:minmax(0,1fr);gap:8px}'
    + '.corp-sheet.cx .cx-arrow{display:none}'
    + '.corp-sheet.cx .cx-2col{grid-template-columns:minmax(0,1fr)}'
    + '.corp-sheet.cx .cx-voucher{padding:16px 15px 15px;border-radius:18px}'
    + '.corp-sheet.cx .cx-voucher h4{font-size:17px}'
    + '.corp-sheet.cx .cx-voucher-list{grid-template-columns:minmax(0,1fr)}'
    + '.corp-sheet.cx .cx-cmp{padding:18px 14px 14px;border-radius:20px}'
    + '.corp-sheet.cx .cx-cmp-head,.corp-sheet.cx .cx-cmp-r{grid-template-columns:0.95fr 0.95fr 1.25fr;gap:6px}'
    + '.corp-sheet.cx .cx-cmp-head{padding:0 8px 6px;font-size:10px}'
    + '.corp-sheet.cx .cx-cmp-r{padding:9px 8px;font-size:10.5px;line-height:1.42}'
    + '.corp-sheet.cx .cx-cmp-h h3{font-size:18px}'
    + '.corp-sheet.cx .cx-band{padding:20px 18px;border-radius:20px;gap:12px}'
    + '.corp-sheet.cx .cx-band-tel{font-size:24px}'
    + '.corp-sheet.cx .cx-band-r{width:100%}'
    + '.corp-sheet.cx .cx-band-btn{flex:1 1 100%}'
    + '}'
    + '@media (max-width:360px){.corp-sheet.cx .cs-grid.cx-tools{grid-template-columns:minmax(0,1fr)}}';

  /* 💍 2026-12-27 — /corp/ 07 임직원 허니문 · 스드메(K-웨딩) 결혼 준비 복지 연계 [corp-honeymoon-20261227]
     · Sky #1E5AA8 × Land Teal #004D45·#019882 × HX Heart #D62828 × Gold #C9A227(배지 한정) — 기존 디자인 시스템 그대로 */
  var CSS9 = ''
    + '.corp-sheet.cx .cx-q.cx-q-honey{grid-column:1/-1;border-color:#EAD9A8;background:linear-gradient(120deg,#FFFDF6 0%,#FFF8E6 55%,#EEF4FC 100%)}'
    + '.corp-sheet.cx .cx-q.cx-q-honey .cx-q-ic{background:#fff;border-color:#EAD9A8}'
    + '.corp-sheet.cx .cx-q.cx-q-honey .cx-q-tx small{display:block;margin-top:2px;font-size:10.5px;font-weight:700;letter-spacing:-.01em;color:#6A5720;line-height:1.3}'
    + '.corp-sheet.cx .cx-q.cx-q-honey:hover,.corp-sheet.cx .cx-q.cx-q-honey:focus-visible{border-color:#C9A227;background:var(--cx-gold-soft)}'
    + '.corp-sheet.cx .cx-honey .cx-sec-h h3{word-break:keep-all}'
    + '.corp-sheet.cx .hm-chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 2px}'
    + '.corp-sheet.cx .hm-chip{display:inline-flex;align-items:center;gap:4px;min-height:34px;padding:0 12px;border-radius:999px;border:1px solid var(--cx-sky-line);background:#fff;color:var(--cx-land);font-size:12px;font-weight:800;white-space:nowrap}'
    + '.corp-sheet.cx .hm-chip.gold{border-color:#EAD9A8;background:var(--cx-gold-soft);color:#7A5E10}'
    + '.corp-sheet.cx .hm-chip.heart{border-color:#F4CFCF;background:#FDECEC;color:#A61E1E}'
    + '.corp-sheet.cx .hm-note-chip{display:inline-flex;align-items:center;font-size:10.5px;font-weight:800;letter-spacing:.02em;color:#8A6A12;background:var(--cx-gold-soft);border:1px solid #EAD9A8;border-radius:999px;padding:3px 9px;white-space:nowrap}'
    + '.corp-sheet.cx .hm-courses{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}'
    + '.corp-sheet.cx .hm-card{position:relative;display:flex;flex-direction:column;min-width:0;padding:16px 15px 14px;border-radius:18px;border:1px solid var(--cx-line);background:linear-gradient(180deg,#FFFFFF 0%,#F8FBFF 100%);box-shadow:0 14px 30px -26px rgba(30,90,168,.55);overflow:hidden}'
    + '.corp-sheet.cx .hm-card::before{content:"";position:absolute;left:0;right:0;top:0;height:3px;background:linear-gradient(90deg,#1E5AA8 0%,#5E95D8 55%,#019882 100%)}'
    + '.corp-sheet.cx .hm-card-top{display:flex;align-items:center;gap:6px;margin:0 0 8px}'
    + '.corp-sheet.cx .hm-n{display:inline-grid;place-items:center;min-width:30px;height:26px;padding:0 7px;border-radius:999px;background:var(--cx-sky);color:#fff;font-size:11px;font-weight:800;letter-spacing:.03em;font-variant-numeric:tabular-nums}'
    + '.corp-sheet.cx .hm-tag{display:inline-flex;align-items:center;font-size:10.5px;font-weight:800;color:#7A5E10;background:var(--cx-gold-soft);border:1px solid #EAD9A8;border-radius:999px;padding:3px 9px;white-space:nowrap}'
    + '.corp-sheet.cx .hm-ic{margin-left:auto;font-size:20px;line-height:1}'
    + '.corp-sheet.cx .hm-card h4{margin:0 0 5px;font-size:16.5px;font-weight:800;letter-spacing:-.03em;line-height:1.3;color:var(--cx-ink);word-break:keep-all}'
    + '.corp-sheet.cx .hm-desc{margin:0 0 10px;font-size:11.5px;line-height:1.55;color:var(--cx-mut);font-weight:600;word-break:keep-all}'
    + '.corp-sheet.cx .hm-feat{list-style:none;margin:0 0 12px;padding:0;display:flex;flex-direction:column;gap:5px}'
    + '.corp-sheet.cx .hm-feat li{position:relative;padding-left:17px;font-size:11.5px;line-height:1.45;font-weight:700;color:#2D425A;word-break:keep-all}'
    + '.corp-sheet.cx .hm-feat li::before{content:"✓";position:absolute;left:0;top:0;font-size:10.5px;font-weight:800;color:var(--cx-teal)}'
    + '.corp-sheet.cx .hm-price{margin:auto 0 10px;padding:9px 11px;border-radius:12px;border:1px solid #EAD9A8;background:linear-gradient(120deg,#FFFDF6,#FFF8E6);display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 6px}'
    + '.corp-sheet.cx .hm-price b{font-size:13px;font-weight:800;color:#6E560E;letter-spacing:-.02em}'
    + '.corp-sheet.cx .hm-price span{font-size:10.5px;font-weight:800;color:#8A6A12}'
    + '.corp-sheet.cx .hm-price span::before{content:"· ";font-weight:800}'
    + '.corp-sheet.cx .hm-cta{width:100%;min-height:44px;padding:8px 12px;border-radius:12px;border:0;background:linear-gradient(135deg,#1E5AA8,#154785);color:#fff;font:inherit;font-family:inherit;font-size:13px;font-weight:800;line-height:1.3;cursor:pointer;box-shadow:0 10px 20px -14px rgba(30,90,168,.8)}'
    + '.corp-sheet.cx .hm-cta:hover,.corp-sheet.cx .hm-cta:focus-visible{background:linear-gradient(135deg,#2468BE,#1A55A0);outline:none}'
    + '.corp-sheet.cx .hm-cta:active{transform:scale(.98)}'
    + '.corp-sheet.cx .hm-sdme{margin:12px 0 0;padding:16px 18px 15px;border-radius:20px;border:1px solid #EAD9A8;background:linear-gradient(135deg,#FFFDF6 0%,#FFFFFF 46%,#F4F8FC 100%);box-shadow:0 18px 36px -32px rgba(150,120,30,.5);scroll-margin-top:118px}'
    + '.corp-sheet.cx .hm-sdme-hd{display:flex;gap:11px;align-items:flex-start}'
    + '.corp-sheet.cx .hm-sdme-ic{flex:none;width:42px;height:42px;border-radius:13px;display:grid;place-items:center;font-size:21px;line-height:1;background:var(--cx-gold-soft);border:1px solid #EAD9A8}'
    + '.corp-sheet.cx .hm-sdme-tx{min-width:0}'
    + '.corp-sheet.cx .hm-sdme-k{display:block;font-size:10px;font-weight:800;letter-spacing:.14em;color:#8A6A12}'
    + '.corp-sheet.cx .hm-sdme-tx h4{margin:3px 0 4px;font-size:16.5px;font-weight:800;letter-spacing:-.03em;line-height:1.3;color:var(--cx-ink);word-break:keep-all}'
    + '.corp-sheet.cx .hm-sdme-tx p{margin:0;font-size:11.5px;line-height:1.55;color:var(--cx-mut);font-weight:600;word-break:keep-all}'
    + '.corp-sheet.cx .hm-flow{list-style:none;display:flex;flex-wrap:wrap;align-items:center;gap:6px 4px;margin:12px 0 0;padding:10px 12px;border-radius:14px;border:1px solid var(--cx-sky-line);background:#fff}'
    + '.corp-sheet.cx .hm-flow-i{display:inline-flex;align-items:center;gap:6px;min-width:0;font-size:11.5px;font-weight:800;color:var(--cx-ink);word-break:keep-all}'
    + '.corp-sheet.cx .hm-flow-i:not(:last-child)::after{content:"→";margin-left:4px;color:var(--cx-sky);font-weight:800}'
    + '.corp-sheet.cx .hm-flow-n{flex:none;display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:var(--cx-sky-soft);border:1px solid var(--cx-sky-line);color:var(--cx-sky-deep);font-size:10px;font-weight:800;font-variant-numeric:tabular-nums}'
    + '.corp-sheet.cx .hm-sdme-feat{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px 14px;margin:10px 0 0}'
    + '.corp-sheet.cx .hm-sdme-foot{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:12px 0 0}'
    + '.corp-sheet.cx .hm-sdme-foot .hm-price{flex:1 1 220px;margin:0}'
    + '.corp-sheet.cx .hm-sdme-foot .hm-cta{flex:0 0 auto;width:auto;min-width:170px;padding:8px 18px}'
    + '.corp-sheet.cx .hm-hrs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}'
    + '.corp-sheet.cx .hm-hr{display:flex;gap:9px;align-items:flex-start;min-width:0;padding:13px 13px 12px;border-radius:16px;border:1px solid var(--cx-line);background:linear-gradient(180deg,#FFFFFF 0%,#F7FAFE 100%);box-shadow:0 14px 28px -26px rgba(30,90,168,.55)}'
    + '.corp-sheet.cx .hm-hr-ic{flex:0 0 34px;width:34px;height:34px;border-radius:11px;display:grid;place-items:center;font-size:17px;line-height:1;background:var(--cx-sky-soft);border:1px solid var(--cx-sky-line)}'
    + '.corp-sheet.cx .hm-hr-bd{min-width:0}'
    + '.corp-sheet.cx .hm-hr-bd b{display:block;font-size:12.5px;font-weight:800;letter-spacing:-.02em;line-height:1.35;color:var(--cx-ink);word-break:keep-all}'
    + '.corp-sheet.cx .hm-hr-bd p{margin:4px 0 0;font-size:11px;line-height:1.5;color:var(--cx-mut);font-weight:600;word-break:keep-all}'
    + '.corp-sheet.cx .hm-hr.hm-hr-hx{border-color:#F4CFCF;background:linear-gradient(180deg,#FFF8F8 0%,#FDEFEF 100%);box-shadow:0 14px 28px -26px rgba(180,30,30,.45)}'
    + '.corp-sheet.cx .hm-hr.hm-hr-hx .hm-hr-ic{background:#FBE3E3;border-color:#F4CFCF}'
    + '.corp-sheet.cx .hm-hr.hm-hr-hx .hm-hr-bd b{color:#8E1C1C}'
    + '.corp-sheet.cx .hm-band{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;margin:16px 0 0;padding:18px 20px;border-radius:20px;border:1px solid #EAD9A8;background:linear-gradient(120deg,#FFFDF6 0%,#FFF8E6 52%,#F4F8FC 100%);box-shadow:0 18px 36px -30px rgba(150,120,30,.5);scroll-margin-top:118px}'
    + '.corp-sheet.cx .hm-band-l{min-width:0;flex:1 1 320px}'
    + '.corp-sheet.cx .hm-band-l > b{display:block;font-size:16.5px;font-weight:800;letter-spacing:-.03em;line-height:1.3;color:var(--cx-ink);word-break:keep-all}'
    + '.corp-sheet.cx .hm-band-l > p{margin:5px 0 0;font-size:12px;line-height:1.55;color:#5A6B82;font-weight:600;word-break:keep-all}'
    + '.corp-sheet.cx .hm-contact{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;margin-top:9px!important}'
    + '.corp-sheet.cx .hm-contact-k{display:inline-flex;align-items:center;font-size:10.5px;font-weight:800;color:#7A5E10;background:var(--cx-gold-soft);border:1px solid #EAD9A8;border-radius:999px;padding:3px 9px;white-space:nowrap}'
    + '.corp-sheet.cx .hm-contact a{font-size:12.5px;font-weight:800;color:var(--cx-sky-deep);text-decoration:none;white-space:nowrap;font-variant-numeric:tabular-nums}'
    + '.corp-sheet.cx .hm-contact a:hover{text-decoration:underline}'
    + '.corp-sheet.cx .hm-band-r{display:flex;flex-wrap:wrap;gap:8px}'
    + '.corp-sheet.cx .hm-band-r .cx-btn{min-height:46px;padding:0 20px;font-size:14px;white-space:normal;line-height:1.3}'
    + '@media (max-width:980px){.corp-sheet.cx .hm-courses{grid-template-columns:minmax(0,1fr)}.corp-sheet.cx .hm-hrs{grid-template-columns:repeat(2,minmax(0,1fr))}.corp-sheet.cx .hm-sdme-feat{grid-template-columns:minmax(0,1fr)}}'
    + '@media (max-width:760px){'
    + '.corp-sheet.cx .cx-q.cx-q-honey{flex-direction:row;min-height:56px;padding:8px 12px;gap:9px;text-align:left}'
    + '.corp-sheet.cx .cx-q.cx-q-honey .cx-q-tx{text-align:left}'
    + '.corp-sheet.cx .hm-card{padding:14px 13px 13px}'
    + '.corp-sheet.cx .hm-sdme{padding:14px 13px 13px;border-radius:18px}'
    + '.corp-sheet.cx .hm-sdme-foot .hm-cta{flex:1 1 100%;width:100%}'
    + '.corp-sheet.cx .hm-band{padding:16px 14px 14px;border-radius:18px}'
    + '.corp-sheet.cx .hm-band-r{width:100%}'
    + '.corp-sheet.cx .hm-band-r .cx-btn{flex:1 1 100%}'
    + '}'
    + '@media (max-width:560px){.corp-sheet.cx .hm-hrs{grid-template-columns:minmax(0,1fr)}.corp-sheet.cx .hm-contact a{font-size:12px}}';

  /* 🕊️📈 2026-12-28 — /corp/ 「상조 · 라이프케어」 · 「환율 · 주식」 바로가기 [corp-sangjo-finance-20261228]
     · 홈 테마관/채널 줄에서 빠진 두 칩을 기업 전용관(QUICK ACCESS + 03 복지·바우처 「복지 연계 서비스」)으로 이동
     · 기존 Sky(#1E5AA8) × Land(#004D45) 토큰 위에 상조=라벤더(#F1ECFC)·환율=민트(#E7F6F2) 미세 포인트만 */
  var CSS10 = ''
    + '.corp-sheet.cx .cx-q.cx-q-sangjo{border-color:#D9CFF0;background:linear-gradient(120deg,#F7F3FF 0%,#F1ECFC 55%,#EEF4FC 100%)}'
    + '.corp-sheet.cx .cx-q.cx-q-sangjo .cx-q-ic{background:#fff;border-color:#D9CFF0}'
    + '.corp-sheet.cx .cx-q.cx-q-sangjo .cx-q-tx small{color:#56477A}'
    + '.corp-sheet.cx .cx-q.cx-q-sangjo:hover,.corp-sheet.cx .cx-q.cx-q-sangjo:focus-visible{border-color:#8A6BC9;background:#F1ECFC}'
    + '.corp-sheet.cx .cx-q.cx-q-fin{border-color:#BFE3DC;background:linear-gradient(120deg,#F0FBF8 0%,#E7F6F2 55%,#EEF4FC 100%)}'
    + '.corp-sheet.cx .cx-q.cx-q-fin .cx-q-ic{background:#fff;border-color:#BFE3DC}'
    + '.corp-sheet.cx .cx-q.cx-q-fin .cx-q-tx small{color:#1E5C55}'
    + '.corp-sheet.cx .cx-q.cx-q-fin:hover,.corp-sheet.cx .cx-q.cx-q-fin:focus-visible{border-color:#0B8C86;background:#E7F6F2}'
    + '.corp-sheet.cx .cx-linkcard .cx-live-act{margin:12px 0 0}'
    + '.corp-sheet.cx .cx-linkcard .cx-btn{width:100%;margin:0}';

  function injectCss() {
    if (document.getElementById('mmCorpCss')) return;
    var st = document.createElement('style');
    st.id = 'mmCorpCss';
    st.textContent = CSS + CSS2 + CSS3 + CSS4 + CSS5 + CSS6 + CSS7 + CSS8 + CSS9 + CSS10;
    (document.head || document.documentElement).appendChild(st);
  }

  /* ------------------------------------------------------------ 🚪 맨투맨코리아 홈 나가기 바 (2026-12-22)
     사용자 지시: 「왜 우리 맨투맨이 (데모 기업 이름)이 되어 있어? 거기서 빠져나오기가 없어 ㅠㅠ」
     · /corp/ 이면 페이지 맨 위에 sticky 바(#mmCorpExitBar)를 두고 「← 맨투맨코리아 홈」 알약 버튼 + 데모 힌트를 항상 보여 준다.
     · /corp/ 에서 여는 모든 시트(대시보드·기업 골프·견적·상품·통역·로그인·상품 상세 …)에는 같은 알약 버튼을
       시트 상단 고정 바(.mm-sheet-nav)에 함께 넣는다 — 시트가 화면을 덮고 있어도 한 번에 나갈 수 있게.
     · 버튼은 <a href="/"> — 누르면 즉시 mantomankorea.com/ (맨투맨코리아 본체)로 이동. 일반 주소(/)·판매사 페이지에서는 아무 일도 하지 않는다. */
  var EXIT_HTML = '<span class="arr" aria-hidden="true">←</span><span>맨투맨코리아 홈</span>';

  function isCorpPath() {
    if (window.__MM_WL_SLUG__ === 'corp' || /^\/corp(\/|$)/i.test(String(location.pathname || ''))) return true;
    return !!(CORP.cfg && isCorp(window.__MM_AGENCY__));
  }
  function isCorpDemo() {
    var ag = window.__MM_AGENCY__;
    var code = (CORP.cfg && CORP.cfg.corp_code) || (ag && ag.code) || '';
    return !!(ag && ag.corp && ag.corp.demo) || /^CORP-DEMO$/i.test(String(code));
  }
  /* 2026-12-28 — 화면에 보이는 기업 코드: 체험용 미리보기(CORP-DEMO)는 내부 코드 대신 「체험용」으로 표기 (DB 저장·조회에는 실제 코드를 그대로 사용) */
  function dcode(cfg) {
    try {
      if (isCorpDemo()) return tl('체험용 미리보기');
      return String((cfg && cfg.corp_code) || (CORP.cfg && CORP.cfg.corp_code) || '');
    } catch (e) { return ''; }
  }
  function corpTitle(c) {
    c = c || CORP.cfg || {};
    var nm = c.company_name || '우리 회사';
    /* 2026-12-28 — 체험용 기업(CORP-DEMO): 「(미리보기)」 접두·조사 오류 없이 깔끔한 제목 */
    if (isCorpDemo()) return nm + ' 임직원 전용 | 맨투맨코리아 기업 전용관';
    return nm + ' 임직원 전용 | 출장·복지 여행 서비스';
  }
  function updateExitHint() {
    var el = document.getElementById('mmCorpExitHint');
    if (!el) return;
    var cfg = CORP.cfg || {};
    var code = cfg.corp_code || '';
    el.innerHTML = '🏢 ' + esc(tl('기업 전용관')) + (isCorpDemo() ? ' <em>' + esc(tl('체험용 미리보기')) + '</em>' : (code ? ' · ' + esc(code) : ''));
  }
  function buildExitBar() {
    if (!isCorpPath() || !document.body) return;
    var bar = document.getElementById('mmCorpExitBar');
    if (bar) { updateExitHint(); return; }
    bar = document.createElement('div');
    bar.id = 'mmCorpExitBar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', tl('기업 전용관 — 맨투맨코리아 홈으로 나가기'));
    bar.innerHTML = '<div class="mm-exit-in">' +
      '<a class="mm-corp-exit-btn" id="mmCorpHomeBtn" href="/" aria-label="' + esc(tl('맨투맨코리아 홈으로 나가기')) + '">' + EXIT_HTML + '</a>' +
      '<span class="mm-exit-hint" id="mmCorpExitHint"></span>' +
      '<a class="mm-corp-gov-btn" href="/gov/" aria-label="' + esc(tl('관공서·의전 전용창구')) + '">🏛️ <span>' + esc(tl('관공서·의전')) + '</span></a>' +
      '</div>';
    document.body.insertBefore(bar, document.body.firstChild);
    updateExitHint();
    try {
      var h = Math.round(bar.getBoundingClientRect().height) || 48;
      document.documentElement.style.setProperty('--mm-exit-h', h + 'px');
    } catch (e) { }
  }
  function paintSheetExit() {
    /* 2026-12-28 — 상단 중복 버튼 정리: 시트 안에는 「← 뒤로가기」 1개만 두고, 「← 맨투맨코리아 홈」은 페이지 맨 위 바(#mmCorpExitBar) 1곳에만 둡니다.
       (시트 첫 화면에서 「← 뒤로가기」는 history 가 없어도 MM_NAV.userBack 이 / 로 빠져나옵니다) */
    return;
  }
  function hookShowSheet() {
    if (window.__MM_CORP_SHOWHOOK__) return;
    if (typeof window.showSheet !== 'function') return;
    window.__MM_CORP_SHOWHOOK__ = true;
    var orig = window.showSheet;
    window.showSheet = function (html) {
      var r = orig.apply(this, arguments);
      /* 2026-12-26 — 새 시트는 맨 위부터 (대시보드를 스크롤한 채 하위 시트를 열면 중간부터 보이던 문제) */
      try { var pn = document.getElementById('panel'); if (pn) pn.scrollTop = 0; } catch (eS) { }
      try { paintSheetExit(); } catch (e) { }
      /* 2026-12-24 — 새로 그려진 시트(대시보드·MICE·통역·견적·골프·로그인 …)를 현재 언어로 다시 입힙니다.
         mm-i18n 자동 패스가 늦거나 건너뛴 경우를 대비한 직접 apply (한국어 모드에서는 아무 일도 하지 않음) */
      try {
        if (window.MM_I18N && typeof MM_I18N.apply === 'function' && MM_I18N.lang() !== 'ko') {
          setTimeout(function () { try { MM_I18N.apply(); } catch (e0) { } }, 40);
          setTimeout(function () { try { MM_I18N.apply(); } catch (e1) { } }, 420);
        }
      } catch (e) { }
      return r;
    };
  }

  /* ------------------------------------------------------------ 🏢 기업 전용관 폴더 · 대시보드 시트 (2026-12-21)
     사용자 지시: 「기업전용관을 엠라이브처럼 하나의 폴더를 만들어줘」
     · 메인(/) 에는 엠라이브(.mlv-bar)와 같은 「🏢 기업 전용관」 폴더 카드 하나만 보입니다(index.html #corpFolderBar).
     · /corp/ 로 들어오면 그 카드를 기업용으로 바꾸고, 첫 화면을 덮던 6타일 바(#mmCorpBar) 대신
       「🏢 기업 전용관」 대시보드 시트를 깔끔하게 열어 줍니다 — 6대 기능 · 출장 규정 · 월말 정산.
     · 시트를 닫아도 메인 화면은 깨끗하고, 폴더 카드를 다시 누르면 대시보드가 열립니다. */
  var CORP_TILES = [
    { act: 'travel',   ic: '✈️', t: '항공 · 호텔 조회',      s: '실시간 항공·호텔 · 출장 규정·한도 확인' },
    { act: 'quote',    ic: '📋', t: '국내 · 해외 맞춤 견적',  s: '출장 · 워크숍 · 바이어 의전 견적' },
    { act: 'products', ic: '🧳', t: '전체 상품 고르기',      s: '국내·해외 상품 → 기업 코드 신청' },
    { act: 'interp',   ic: '🗣️', t: '기업 실시간 통역관',    s: 'QR 동시 통역방 · 회의록 내보내기' },
    { act: 'golf',     ic: '⛳', t: '기업 골프 · 비즈니스 라운딩', s: '비즈니스 · 임원 라운딩 · 사내 대회', cls: 'golf' }
  ];
  var CX_TAB_SEC = { travel: 'corpSecTravel', mice: 'corpSecMice', welfare: 'corpSecWelfare', living: 'corpSecLiving', sos: 'corpSecSos', buyer: 'corpSecBuyer', honey: 'corpSecHoneymoon' };

  function cxStat(num, label) {
    return '<div class="cx-stat"><b>' + esc(num) + '</b><span>' + esc(tl(label)) + '</span></div>';
  }
  function cxItem(txt, n) {
    var t = tl(txt);
    if (n != null) t = t.replace('{n}', String(n));
    return '<li>' + esc(t) + '</li>';
  }

  /* 🏢 2026-12-26 — /corp/ 기업 전용관 오리지널 리디자인 — Sky(하늘 #1E5AA8) × Heart(HX #D62828) × Land(땅 #004D45·#019882)
     · 순백 #FFFFFF × 스카이 미스트 #F4F8FC 캔버스 · 비대칭 2단 히어로(좌: HX 배지·헤드라인·증거 스트립·CTA / 우: 흰색 바로가기 카드 6타일)
     · 섹션 내비: 좌측 보더 + 밑줄 스카이 스텝퍼(01 출장·비자 · 02 MICE · 03 복지·바우처 · 04 라이프관 · 05 안전·SOS)
     · Pre/On/Post 3단계는 스카이 타임라인 · 비교표 · 24H 밴드 · 실정보 푸터
     · 기존 기능(기업 로그인 · 7대 구분 · 임직원 명단/CSV 요약 · 법인카드 빌링 · MICE 4축 RFP · 비자 · Global Fare · 바우처 · 통역 · 골프 · SOS · 월말 정산)은 그대로 보존합니다. */
  function cxProof(num, label) {
    return '<li><b>' + esc(num) + '</b> ' + esc(tl(label)) + '</li>';
  }
  /* ❤️ 2026-12-26 — HX 슬로건 ‘중심 심장’ (홈 #hxSlogan 과 같은 문구 · 같은 ♥ 포인트)
     문장을 앞 / ‘중심 심장’(브랜드 레드 + 하트 SVG) / 뒤 3조각으로 나눠 15개 국어 사전(mm-i18n-data.js)에서 읽는다 */
  var CX_HEART_SVG = '<svg class="cx-hic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
  function cxHxSub() {
    var lg = langNow();
    var tight = (lg === 'ja' || lg === 'zh' || lg === 'zh-TW');
    var pre = esc(tl('AI가 귀찮은 일은 덜어 주고, 사람은 진짜 중요한 세계의'));
    var word = esc(tl('중심 심장'));
    var post = esc(tl('입니다.'));
    var sp = tight ? '' : ' ';
    var spPost = (lg === 'ko' || tight) ? '' : ' ';
    return pre + sp + '<span class="cx-hw">' + CX_HEART_SVG + '<span>' + word + '</span></span>' + spPost + post;
  }
  function cxQuick(ic, label, act, go, cls, subKo) {
    var sub = subKo ? '<small>' + esc(tl(subKo)) + '</small>' : '';
    var inner = '<span class="cx-q-ic" aria-hidden="true">' + ic + '</span>' +
      '<span class="cx-q-tx">' + esc(tl(label)) + sub + '</span>' +
      '<span class="cx-q-go" aria-hidden="true">›</span>';
    var c = 'cx-q' + (cls ? ' ' + cls : '');
    if (go) return '<button type="button" class="' + c + '" data-cx-go="' + esc(go) + '">' + inner + '</button>';
    return '<button type="button" class="' + c + '" data-corp-act="' + esc(act) + '">' + inner + '</button>';
  }
  function corpSheetHTML() {
    var cfg = CORP.cfg; if (!cfg) return '';
    var ag = window.__MM_AGENCY__;
    var code = cfg.corp_code;
    var pol = cfg.policy || normPolicy({});
    var adminUrl = (ag && ag.corp && ag.corp.adminUrl) || 'https://memberstourkorea.com/#corp';
    var cabinTxt = (pol.cabins || ['economy']).map(function (c) { return cabinLabel(c); }).join('·');
    var polChips = ''
      + '<span>✈️ ' + esc(tl('허용 캐빈')) + ' ' + esc(cabinTxt) + (pol.businessExecOnly ? ' · ' + esc(tl('비즈니스는 임원실만')) : '') + '</span>'
      + (pol.hotelCap ? '<span>🏨 ' + esc(tl('1박 상한 {n}원').replace('{n}', won(pol.hotelCap))) + '</span>' : '')
      + (pol.approvalThreshold ? '<span>🧾 ' + esc(tl('{n}원 초과 시 팀장 승인').replace('{n}', won(pol.approvalThreshold))) + '</span>' : '')
      + '<span>💳 ' + esc(tl('법인 후불 · 복지포인트 {n}%').replace('{n}', String(pol.welfarePct))) + '</span>'
      + '<span>📅 ' + esc(tl('매월 {n}일 월말 통합 정산').replace('{n}', String(pol.settleDay))) + '</span>';
    var cardOne = pickCorpCard('');
    if (cardOne) polChips += '<span class="cs-pol-card">💳 ' + esc(cardLineText(cardOne)) + '</span>';
    var tiles = CORP_TILES.map(function (x) {
      return '<button type="button" class="cs-tile cx-tool' + (x.cls ? ' ' + x.cls : '') + '" data-corp-act="' + x.act + '">' +
        '<span class="cs-ic" aria-hidden="true">' + x.ic + '</span>' +
        '<span class="cs-tx"><b>' + esc(tl(x.t)) + '</b><small>' + esc(tl(x.s)) + '</small></span>' +
        '<span class="cs-go" aria-hidden="true">›</span></button>';
    }).join('');
    var quickHtml = ''
      + cxQuick('✈️', '기업 출장', 'travel', '')
      + cxQuick('🛂', '비자 대행', '', '#cxVisa')
      + cxQuick('🌐', 'Global Fare', '', '#cxGlobalFare')
      + cxQuick('🎁', '여행 바우처', '', '#cxVoucher')
      + cxQuick('👥', '임직원 CSV', '', '#corpEmpSummary')
      + cxQuick('💳', '법인카드', '', '#cxCard')
      + cxQuick('🤝', '해외 바이어 매칭', '', '#cxBuyer', 'cx-q-wide', '현지 바이어·파트너 리스트업 · 1:1 미팅 요청')
      + cxQuick('💍', '임직원 허니문', '', '#cxHoneymoon', 'cx-q-wide cx-q-honey', '법인 바우처·복지포인트 · 맞춤 견적');
    var ct = corpTypeOf(cfg);
    var flowSteps = [
      { k: 'STEP 1 · PRE-TRIP', h: '견적 · 승인', items: ['출장 규정·한도 자동 확인', '국내·해외 맞춤 견적 · Global Fare · 비자', '30초 MICE RFP · 기업 코드 자동 태깅'] },
      { k: 'STEP 2 · ON-TRIP', h: '항공 · 호텔 · 비자 · 지원', items: ['실시간 항공·호텔 · 법인카드 빌링', '비자·전자입국 대행 (K-ETA · ESTA · 중국·일본·동남아·유럽)', 'QR 동시 통역 15개 국어 · 엠톡 · 위치 SOS'] },
      { k: 'STEP 3 · POST-TRIP', h: '월말 통합 정산 · 리포트', items: ['매월 {n}일 통합 정산 · 세금계산서', '법인카드 정산 · 복지포인트 정산', '기업 승인 큐 · 출장 리포트'] }
    ];
    var flowHtml = flowSteps.map(function (st, i) {
      return '<div class="cx-step"><span class="cx-step-n" aria-hidden="true">' + (i + 1) + '</span>' +
        '<div class="cx-step-bd"><span class="cx-step-k">' + esc(st.k) + '</span><b>' + esc(tl(st.h)) + '</b><ul>' +
        st.items.map(function (it) { return cxItem(it, pol.settleDay); }).join('') + '</ul></div></div>';
    }).join('');
    var cmpRows = [
      ['기업 구분', '일반 고객 단일 서비스', '기업 7대 구분 전용관'],
      ['임직원 관리', '수기 입력', '임직원 명단 · CSV · 도메인 자동 승인'],
      ['법인카드', '카드 실물 결제', '법인카드 (카드사 · 끝 4자리 · 한도)'],
      ['MICE · 행사', '일반 문의 접수', '30초 RFP · M·I·C·E 4축'],
      ['비자 대행', '안내만 가능', '전 세계 비자 대행 요청'],
      ['해외 출발 항공', '국내 출발만', 'Global Fare · 해외 지사 출발'],
      ['AI 통역 · SOS', '별도 앱 필요', 'QR 동시 통역 15개 국어 · 위치 SOS'],
      ['기명식 바우처', '종이 상품권', '멤버스 여행 바우처 · 수수료 0%']
    ];
    var cmpHtml = cmpRows.map(function (r) {
      return '<div class="cx-cmp-r"><span class="cx-cmp-k">' + esc(tl(r[0])) + '</span><span class="cx-cmp-a">' + esc(tl(r[1])) + '</span><span class="cx-cmp-b"><i aria-hidden="true">✓</i>' + esc(tl(r[2])) + '</span></div>';
    }).join('');
    var visaChips = ['K-ETA', 'ESTA', '중국 비자', '일본 비자', '동남아 비자', '유럽 비자'].map(function (v) {
      return '<button type="button" class="cx-chip" data-corp-act="quote-visa" data-visa="' + esc(v) + '">' + esc(tl(v)) + '</button>';
    }).join('');
    var liveParts = ['주거·임대', '유학·어학당', '취업·비자', '의료·건강검진', '금융·통신·생활', '쇼핑·K-컬처', '차량·이동', '법무·행정·번역'].map(function (v) {
      return '<a class="cx-chip" href="/#living">' + esc(tl(v)) + '</a>';
    }).join('');
    var cfgName = esc(cfg.company_name);
    return '<button class="close" data-act="close-sheet" aria-label="닫기">✕</button>' +
      '<div class="body corp-sheet cx">' +
        /* ── HERO: 비대칭 2단 (좌: 브랜드·헤드라인 / 우: 바로가기 카드) ──── */
        '<section class="cx-hero" aria-label="' + esc(tl('기업 전용관')) + '">' +
          '<div class="cx-hero-l">' +
            '<div class="cx-hero-top">' +
              '<span class="cx-hx-badge"><span class="cx-hx-s">S</span><span class="cx-hx-dot" aria-hidden="true">·</span><span class="cx-hx-h" aria-hidden="true">♥</span><span class="cx-hx-dot" aria-hidden="true">·</span><span class="cx-hx-l">L</span><span class="cx-hx-bar" aria-hidden="true"></span><span class="cx-hx-tx">' + esc(tl('기업 전용관')) + '</span></span>' +
              '<span class="cx-eyebrow">B2E CORPORATE · MEMBERS TOUR</span>' +
              (isCorpDemo() ? '<span class="cx-demo">' + esc(tl('체험용 미리보기')) + '</span>' : '') +
            '</div>' +
            '<div class="cx-company">' +
              '<span class="cx-co-ic" aria-hidden="true">🏢</span>' +
              '<b>' + cfgName + '</b>' +
              '<span class="cx-co-sep" aria-hidden="true">·</span>' +
              '<span class="cx-co-sub">' + esc(tl('임직원 전용관')) + '</span>' +
              (isCorpDemo() ? '' : '<span class="cx-code">' + esc(tl('기업 코드')) + '<code>' + esc(code) + '</code></span>') +
              '<span class="cx-cat" id="corpTypeBadge">' + ct.ic + ' ' + esc(tl(ct.label)) + '</span>' +
            '</div>' +
            '<h2 class="cx-headline">' + esc(tl('기업 출장·MICE·복지, 사람이 중심인 비즈니스 여행')) + '</h2>' +
            '<p class="cx-sub">' + cxHxSub() + '</p>' +
            '<p class="cx-hxline"><span class="cx-heart" aria-hidden="true">♥</span><span>' + esc(tl('사람이 사람을 만든다 — HX (Human Experience)')) + '</span></p>' +
            '<ul class="cx-proof">' + cxProof('209', '개 상품') + cxProof('710', '개 지역') + cxProof('15', '개 국어') + cxProof(tl('24시간'), 'SOS') + '</ul>' +
            '<div class="cx-hero-cta">' +
              '<button type="button" class="cx-cta" data-corp-act="quote">📋 ' + esc(tl('출장 견적 요청')) + '</button>' +
              '<button type="button" class="cx-cta ghost" data-corp-act="mice">🏛️ ' + esc(tl('MICE 30초 RFP')) + '</button>' +
              '<a class="cx-cta cx-cta-gov" href="/gov/">🏛️ ' + esc(tl('관공서·의전 전용창구')) + ' <span aria-hidden="true">→</span></a>' +
            '</div>' +
          '</div>' +
          '<aside class="cx-quick" aria-labelledby="cxQuickH">' +
            '<div class="cx-quick-h"><b id="cxQuickH">' + esc(tl('바로 시작하기')) + '</b><span>QUICK ACCESS</span></div>' +
            '<div class="cx-quick-grid">' + quickHtml + '</div>' +
          '</aside>' +
        '</section>' +
        /* ── 섹션 내비: 좌측 보더 + 밑줄 스카이 스텝퍼 (sticky) ───────── */
        '<nav class="cx-tabs" aria-label="' + esc(tl('기업 전용관 바로가기')) + '">' +
          '<button type="button" class="cx-tab on" data-cx-tab="travel" aria-selected="true"><span class="cx-tab-n" aria-hidden="true">01</span><span class="cx-tab-t">' + esc(tl('출장·비자')) + '</span></button>' +
          '<button type="button" class="cx-tab" data-cx-tab="mice"><span class="cx-tab-n" aria-hidden="true">02</span><span class="cx-tab-t">MICE</span></button>' +
          '<button type="button" class="cx-tab" data-cx-tab="welfare"><span class="cx-tab-n" aria-hidden="true">03</span><span class="cx-tab-t">' + esc(tl('복지·바우처')) + '</span></button>' +
          '<button type="button" class="cx-tab" data-cx-tab="living"><span class="cx-tab-n" aria-hidden="true">04</span><span class="cx-tab-t">' + esc(tl('라이프관')) + '</span></button>' +
          '<button type="button" class="cx-tab" data-cx-tab="sos"><span class="cx-tab-n" aria-hidden="true">05</span><span class="cx-tab-t">' + esc(tl('안전·SOS')) + '</span></button>' +
          '<button type="button" class="cx-tab" data-cx-tab="buyer"><span class="cx-tab-n" aria-hidden="true">06</span><span class="cx-tab-t">🤝 ' + esc(tl('해외 바이어 매칭')) + '</span></button>' +
          '<button type="button" class="cx-tab" data-cx-tab="honey"><span class="cx-tab-n" aria-hidden="true">07</span><span class="cx-tab-t">💍 ' + esc(tl('임직원 허니문')) + '</span></button>' +
        '</nav>' +
        /* ── PRE / ON / POST-TRIP — 스카이 타임라인 ─────────────────── */
        '<section class="cx-flow" aria-label="' + esc(tl('출장 3단계 프로세스')) + '">' + flowHtml + '</section>' +
        /* ── 01 기업출장 · 비자 ────────────────────────────────────── */
        '<section class="cx-sec" id="corpSecTravel" aria-labelledby="cxHTravel">' +
          '<div class="cx-sec-h"><span class="cx-sec-n" aria-hidden="true">01</span><div><h3 id="cxHTravel">' + esc(tl('기업출장')) + '</h3>' +
            '<p>' + esc(tl('출장 규정·한도에 맞춰 실시간 항공·호텔 조회부터 견적·승인·정산까지 한 곳에서.')) + '</p></div></div>' +
          '<div class="cs-grid cx-tools">' + tiles + '</div>' +
          /* ✈️ NEW — 해외 출발 항공권 (Global Fare) */
          '<div class="cx-card cx-gf" id="cxGlobalFare">' +
            '<div class="cx-card-h"><span class="cx-card-ic" aria-hidden="true">✈️</span><div><b>' + esc(tl('해외 출발 항공권 (Global Fare)')) + '</b>' +
              '<small>' + esc(tl('해외 지사·현장 근무자의 출발 도시 → 도착 도시를 적으면 Global Fare 견적으로 접수됩니다.')) + '</small></div></div>' +
            '<label class="cx-check"><input type="checkbox" id="cxGfOn" checked><span>' + esc(tl('해외 지사 · 현장 근무자 출발')) + '</span></label>' +
            '<div class="cx-gf-row" id="cxGfRow">' +
              '<label>' + esc(tl('출발 도시 (해외)')) + '<input type="text" id="cxGfFrom" maxlength="40" placeholder="' + esc(tl('예: 로스앤젤레스')) + '" aria-label="' + esc(tl('출발 도시 (해외)')) + '"></label>' +
              '<span class="cx-arrow" aria-hidden="true">→</span>' +
              '<label>' + esc(tl('도착 도시')) + '<input type="text" id="cxGfTo" maxlength="40" placeholder="' + esc(tl('예: 서울 · 인천')) + '" aria-label="' + esc(tl('도착 도시')) + '"></label>' +
              '<button type="button" class="cx-btn" data-corp-act="quote-gf">' + esc(tl('해외 출발 견적 요청')) + '</button>' +
            '</div>' +
          '</div>' +
          /* 🛂 NEW — 전 세계 비자 대행 요청 */
          '<div class="cx-card cx-visa" id="cxVisa">' +
            '<div class="cx-card-h"><span class="cx-card-ic" aria-hidden="true">🛂</span><div><b>' + esc(tl('전 세계 비자 대행 요청')) + '</b>' +
              '<small>' + esc(tl('K-ETA / ESTA / 중국·일본·동남아·유럽 비자')) + '</small></div></div>' +
            '<div class="cx-chips">' + visaChips + '</div>' +
            '<p class="cx-note">' + esc(tl('접수 후 담당자가 필요 서류와 처리 일정을 안내합니다. 여권 사본·사진은 상담 후 안전하게 전달받습니다.')) + '</p>' +
          '</div>' +
          '<div class="cx-pol-wrap">' +
            '<div class="cx-sub-h">📌 ' + esc(tl('우리 회사 출장 규정')) + '</div>' +
            '<div class="cs-pol">' + polChips + '</div>' +
          '</div>' +
          corpEmpSummaryHtml() +
        '</section>' +
        /* ── 02 MICE · 행사 ─────────────────────────────────────── */
        '<section class="cx-sec" id="corpSecMice" aria-labelledby="cxHMice">' +
          '<div class="cx-sec-h"><span class="cx-sec-n" aria-hidden="true">02</span><div><h3 id="cxHMice">' + esc(tl('MICE · 행사')) + '</h3>' +
            '<p>' + esc(tl('M·I·C·E 4축 목적별 제안 — 30초 RFP로 목적·인원·시기·예산에 맞춘 맞춤 견적을 받아보세요.')) + '</p></div></div>' +
          '<button type="button" class="cs-mice" data-corp-act="mice" aria-label="' + esc(tl('MICE · 기업행사 맞춤 — M I C E 4축 · 30초 맞춤 견적(RFP)')) + '">' +
            '<span class="cs-mice-ic" aria-hidden="true">🏛️</span>' +
            '<span class="cs-mice-tx"><b>' + esc(tl('MICE · 기업행사 맞춤')) + '</b><small>' + esc(tl('M · I · C · E 4축 목적별 제안 · 30초 맞춤 견적(RFP) · 파트너 포트폴리오')) + '</small></span>' +
            '<span class="cs-mice-go" aria-hidden="true">RFP ›</span>' +
          '</button>' +
          '<div class="cx-3pill"><span>M · Meeting</span><span>I · Incentive</span><span>C · Convention</span><span>E · Exhibition</span></div>' +
          '<div class="cs-rec-wrap">' +
            '<div class="cx-sub-h">' + esc(tl('🤖 2027 기업 연수 추천')) + ' <small>' + esc(tl('베이징 로봇 위크 · WRC 2027')) + '</small></div>' +
            '<button type="button" class="cs-tile cs-rec" data-corp-act="open-product" data-code="MTA-OB-BJRB-B" aria-label="' + esc(tl('2027 베이징 로봇 위크 기업 기술 시찰 상품 보기')) + '">' +
            '<span class="cs-ic" aria-hidden="true">🤖</span>' +
            '<span class="cs-tx"><b>' + esc(tl('2027 베이징 로봇 위크 기업 기술 시찰 (3박4일 · B2E)')) + '</b><small>' + esc(tl('WRC 2027 8.18~22 확정 참관 · 이좡 로봇산업원·구심지능로봇혁신센터 견학 · 산업 특강·네트워킹 만찬 · 상담 후 확정가')) + '</small></span>' +
            '<span class="cs-go" aria-hidden="true">›</span></button>' +
          '</div>' +
        '</section>' +
        /* ── 03 복지 · 법인카드 · 바우처 ────────────────────── */
        '<section class="cx-sec" id="corpSecWelfare" aria-labelledby="cxHWelfare">' +
          '<div class="cx-sec-h"><span class="cx-sec-n" aria-hidden="true">03</span><div><h3 id="cxHWelfare">' + esc(tl('복지 · 법인카드 · 바우처')) + '</h3>' +
            '<p>' + esc(tl('임직원 복지포인트와 법인카드 빌링, 기업 선구매 기명식 여행 바우처까지.')) + '</p></div></div>' +
          '<div class="cx-2col">' +
            '<div class="cx-card" id="cxCard"><div class="cx-card-h"><span class="cx-card-ic" aria-hidden="true">💳</span><div><b>' + esc(tl('법인카드 빌링')) + '</b>' +
              '<small>' + esc(cardOne ? cardLineText(cardOne) : tl('등록된 법인카드가 없습니다')) + '</small></div></div>' +
              '<p class="cx-note">' + esc(tl('카드번호·CVC는 저장하지 않고 카드사·끝 4자리·한도만 관리합니다.')) + '</p></div>' +
            '<div class="cx-card"><div class="cx-card-h"><span class="cx-card-ic" aria-hidden="true">🎟️</span><div><b>' + esc(tl('임직원 복지포인트')) + '</b>' +
              '<small>' + esc(tl('회사 지원 {n}% · 법인 후불과 함께 월말 통합 정산됩니다.').replace('{n}', String(pol.welfarePct))) + '</small></div></div>' +
              '<p class="cx-note">' + esc(tl('예약 폼에서 결제수단을 복지포인트로 선택하면 회사 지원분이 자동 계산됩니다.')) + '</p></div>' +
          '</div>' +
          /* 🎁 NEW — 멤버스 여행 바우처 · 선택적 복지 */
          '<div class="cx-voucher" id="cxVoucher">' +
            '<div class="cx-voucher-top"><span class="cx-voucher-kick">MEMBERS TRAVEL VOUCHER</span><span class="cx-voucher-tag">' + esc(tl('선택적 복지')) + '</span></div>' +
            '<h4>' + esc(tl('멤버스 여행 바우처 · 선택적 복지')) + '</h4>' +
            '<p class="cx-voucher-sub">' + esc(tl('기업 선구매 기명식 여행 바우처 — 수수료 0% · 복지몰 제휴 가능')) + '</p>' +
            '<ul class="cx-voucher-list">' +
              cxItem('기명식 바우처 — 임직원 이름으로 안전하게 발행') +
              cxItem('수수료 0% — 기업 선구매 금액 그대로 사용') +
              cxItem('복지몰 제휴 — 사내 복지몰·포인트 연동 상담 가능') +
              cxItem('발행 · 잔액 · 사용 이력 관리') +
            '</ul>' +
            '<div class="cx-voucher-acts">' +
              '<button type="button" class="cx-btn gold" data-corp-act="quote-voucher">🎁 ' + esc(tl('바우처 도입 상담')) + '</button>' +
              '<span class="cx-note">' + esc(tl('※ 실제 발행 조건·정산은 상담 후 확정됩니다.')) + '</span>' +
            '</div>' +
          '</div>' +
        '</section>' +
        /* ── 04 주재원 · 라이프관 ──────────────────────────── */
        '<section class="cx-sec" id="corpSecLiving" aria-labelledby="cxHLiving">' +
          '<div class="cx-sec-h"><span class="cx-sec-n" aria-hidden="true">04</span><div><h3 id="cxHLiving">' + esc(tl('주재원 · 라이프관')) + '</h3>' +
            '<p>' + esc(tl('해외 주재원·현장 근무자의 정착을 돕는 글로벌 라이프관 8대 파트로 연결합니다.')) + '</p></div></div>' +
          '<div class="cx-chips">' + liveParts + '</div>' +
          '<p class="cx-note">' + esc(tl('주재원 서비스(비자·출입국 / 해외 주택 / 학교 / 세무·법률 / 정착 / 귀임) 상담은 글로벌 라이프관에서.')) + '</p>' +
          '<div class="cx-live-act"><a class="cx-btn ghost" href="/#living">🏠 ' + esc(tl('글로벌 라이프관 열기')) + ' ↗</a></div>' +
        '</section>' +
        /* ── 05 안전 · SOS ──────────────────────────────────── */
        '<section class="cx-sec" id="corpSecSos" aria-labelledby="cxHSos">' +
          '<div class="cx-sec-h"><span class="cx-sec-n" aria-hidden="true">05</span><div><h3 id="cxHSos">' + esc(tl('안전 · SOS')) + '</h3>' +
            '<p>' + esc(tl('24시간 긴급 상황 대응 — 현지 경찰·구급·대사관 번호와 위치 SOS를 바로 연결합니다.')) + '</p></div></div>' +
          '<div class="cx-2col">' +
            '<button type="button" class="cs-tile sos cx-sos-tile" data-act="sos-out">' +
              '<span class="cs-ic" aria-hidden="true">🆘</span>' +
              '<span class="cs-tx"><b>' + esc(tl('24시간 SOS')) + '</b><small>' + esc(tl('현지 경찰 · 구급 · 대사관')) + '</small></span>' +
              '<span class="cs-go" aria-hidden="true">›</span></button>' +
            '<div class="cx-card"><div class="cx-card-h"><span class="cx-card-ic" aria-hidden="true">📍</span><div><b>' + esc(tl('실시간 위치 SOS')) + '</b>' +
              '<small>' + esc(tl('48개국 응급번호 · 위치 공유')) + '</small></div></div>' +
              '<p class="cx-note">' + esc(tl('출장 중 긴급 상황이 생기면 24시간 대표번호 070-7547-5947로 바로 연결됩니다.')) + '</p></div>' +
          '</div>' +
        '</section>' +
        /* ── 06 🤝 해외 바이어 매칭 · 해외 파트너 찾기 ──────────── */
        cxBuyerSectionHTML() +
        /* ── 07 💍 임직원 허니문 · 결혼 축하 프라이빗 복지 ──────── */
        cxHoneySectionHTML() +
        /* ── ＋ 추가 복지 제휴 (하단) — 상조·라이프케어 / 환율·주식 / 스드메(K-웨딩) (2026-12-28) ── */
        '<section class="cx-sec cx-extra" id="cxExtraWelfare" aria-labelledby="cxHExtra">' +
          '<div class="cx-sec-h"><span class="cx-sec-n" aria-hidden="true">＋</span><div><h3 id="cxHExtra">' + esc(tl('추가 복지 제휴')) + '</h3>' +
            '<p>' + esc(tl('임직원 복지와 출장 정산을 돕는 연계 서비스입니다.')) + '</p></div></div>' +
          '<div class="cx-2col">' +
            '<div class="cx-card cx-linkcard" id="cxSangjo"><div class="cx-card-h"><span class="cx-card-ic" aria-hidden="true">🕊️</span><div><b>' + esc(tl('상조 · 라이프케어')) + '</b>' +
              '<small>' + esc(tl('장례·후불제 상조 · 본국 송환 · 크루즈 전환')) + '</small></div></div>' +
              '<p class="cx-note">' + esc(tl('임직원과 가족의 장례·후불제 상조를 검증된 제휴 상조회사로 연결합니다. 15개 국어 상담.')) + '</p>' +
              '<div class="cx-live-act"><button type="button" class="cx-btn ghost" data-corp-act="sangjo">🕊️ ' + esc(tl('상조 · 라이프케어 열기')) + ' ↗</button></div></div>' +
            '<div class="cx-card cx-linkcard" id="cxFinance"><div class="cx-card-h"><span class="cx-card-ic" aria-hidden="true">📈</span><div><b>' + esc(tl('환율 · 주식')) + '</b>' +
              '<small>' + esc(tl('오늘의 환율 · 증시 · 여행자 계산기')) + '</small></div></div>' +
              '<p class="cx-note">' + esc(tl('출장·법인카드 정산에 필요한 오늘의 환율과 국내외 증시, 여행자 환율 계산기를 한 화면에서.')) + '</p>' +
              '<div class="cx-live-act"><button type="button" class="cx-btn ghost" data-corp-act="finance">📈 ' + esc(tl('환율 · 주식 열기')) + ' ↗</button></div></div>' +
            '<div class="cx-card cx-linkcard" id="cxSdme"><div class="cx-card-h"><span class="cx-card-ic" aria-hidden="true">💐</span><div><b>' + esc(tl('스드메(K-웨딩)')) + '</b>' +
              '<small>' + esc(tl('스드메(K-웨딩) 결혼 준비 복지 연계')) + '</small></div></div>' +
              '<p class="cx-note">' + esc(tl('스튜디오 · 드레스 · 메이크업과 허니문까지 임직원 결혼 준비를 한 번에 상담합니다.')) + '</p>' +
              '<div class="cx-live-act"><button type="button" class="cx-btn ghost" data-corp-act="quote-honey" data-hm-course="sdme">💐 ' + esc(tl('스드메 상담 요청')) + ' ↗</button></div></div>' +
          '</div>' +
        '</section>' +
        /* ── 비교표 — 일반 여행사 vs 멤버스 기업 전용관 ─────── */
        '<section class="cx-cmp" aria-labelledby="cxHCmp">' +
          '<div class="cx-cmp-h"><span class="cx-eyebrow2">WHY MEMBERS</span><h3 id="cxHCmp">' + esc(tl('일반 여행사 vs 멤버스 기업 전용관')) + '</h3></div>' +
          '<div class="cx-cmp-head"><span>' + esc(tl('구분')) + '</span><span>' + esc(tl('일반 여행사')) + '</span><span>' + esc(tl('멤버스 기업 전용관')) + '</span></div>' +
          cmpHtml +
        '</section>' +
        /* ── 24H CORPORATE SUPPORT BAND ─────────────────────── */
        '<section class="cx-band" aria-label="' + esc(tl('24시간 기업 지원')) + '">' +
          '<div class="cx-band-l">' +
            '<span class="cx-band-k">24H CORPORATE SUPPORT</span>' +
            '<b class="cx-band-title">' + esc(tl('24시간 365일 기업 지원')) + '</b>' +
            '<a class="cx-band-tel" href="tel:+827075475947">070-7547-5947</a>' +
            '<p>' + esc(tl('평일 09:00–18:00 전담 매니저 · 야간·주말 24시간 긴급 SOS')) + '</p>' +
          '</div>' +
          '<div class="cx-band-r">' +
            '<a class="cx-band-btn" href="/talk.html">💬 ' + esc(tl('알림톡 · 엠톡 상담')) + '</a>' +
            '<button type="button" class="cx-band-btn ghost" data-act="sos-out">🆘 ' + esc(tl('위치 SOS')) + '</button>' +
          '</div>' +
        '</section>' +
        /* ── 기업 관리(로그인 · 정산 리포트) — 기존 그대로 ──── */
        '<div class="cs-admin">' +
          '<div>📊 <b>' + esc(tl('월말 통합 정산')) + '</b> — ' + (isCorpDemo() ? '<b>' + esc(tl('체험용 미리보기')) + '</b>' : '<code>' + esc(code) + '</code>') + esc(' ' + tl('코드로 접수된 예약·문의는 멤버스투어') + ' ') + '<b>' + esc(tl('기업 전용관(B2E)')) + '</b>' + esc(' ' + tl('승인 큐 · 매월 {n}일 월말 통합 정산에 자동으로 모입니다.').replace('{n}', esc(pol.settleDay))) + '</div>' +
          '<div class="cs-admin-acts">' +
            '<button type="button" data-corp-act="login">🔐 ' + esc(tl('기업 로그인')) + '</button>' +
            (CORP.source !== 'agency' ? '<button type="button" data-corp-act="logout">↩ ' + esc(tl('기본 기업관으로')) + '</button>' : '') +
            '<a href="' + esc(adminUrl) + '" target="_blank" rel="noopener">' + esc(tl('기업 정산 리포트 열기 ↗')) + '</a>' +
          '</div>' +
        '</div>' +
        /* ── REAL BUSINESS FOOTER ───────────────────────────── */
        '<footer class="cx-foot">' +
          '<div class="cx-foot-links">' +
            '<a href="/terms.html">' + esc(tl('이용약관')) + '</a>' +
            '<a href="/privacy.html">' + esc(tl('개인정보처리방침')) + '</a>' +
            '<a href="/rights.html">' + esc(tl('저작권 정책')) + '</a>' +
            '<a href="/gov/">🏛️ ' + esc(tl('관공서·의전 전용창구')) + '</a>' +
          '</div>' +
          '<div class="cx-foot-biz">' +
            '<div><span>' + esc(tl('운영')) + '</span> ' + esc(tl('㈜에이맨컴퍼니')) + ' · ' + esc(tl('대표전화')) + ' <a href="tel:+827075475947">070-7547-5947</a> · <a href="mailto:memberstour@kakao.com">memberstour@kakao.com</a></div>' +
            '<div><span>' + esc(tl('사업자등록번호')) + '</span> 890-86-03758 · <span>' + esc(tl('통신판매업')) + '</span> ' + esc(tl('제2026-서울중구-1797호')) + ' · <span>' + esc(tl('관광사업자')) + '</span> ' + esc(tl('제2024-000075호')) + ' (종합여행업 · 2024.7.24 등록)</div>' +
            '<div>' + esc(tl('여행 상품 판매·주최')) + ': ' + esc(tl('멤버스투어')) + ' (' + esc(tl('대표')) + ' 이승우 · ' + esc(tl('사업자등록번호')) + ' 209-06-64087 · ' + esc(tl('제2019-000075호')) + ' · 2023.7.26)</div>' +
          '</div>' +
          '<p class="cx-foot-note">💡 ' + esc(tl('이 전용관은 {n} 임직원만을 위한 페이지입니다 · 다른 회사는 기업 로그인에서 기업 코드로 입장하세요.').replace('{n}', tl(cfg.company_name))) + '</p>' +
          '<p class="cx-foot-copy">© 2026 MEMBERS TOUR · AMEN COMPANY · HX (Human Experience)</p>' +
        '</footer>' +
      '</div>';
  }

  /* 7탭 서브내비 — 섹션으로 부드럽게 이동 + 스크롤 위치에 맞춰 활성 탭 표시 */
  var CX_TAB_UNTIL = 0;
  /* 🧭 2026-12-26 — 바로가기 카드 타일 → 해당 카드/섹션으로 이동 + 탭 표시 동기화 */
  function cxJump(sel) {
    var el = null;
    try { el = document.querySelector(sel); } catch (e0) { el = null; }
    if (!el) return;
    CX_TAB_UNTIL = Date.now() + 1200;
    try { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e1) { try { el.scrollIntoView(); } catch (e2) { } }
    var sec = el.closest ? el.closest('.cx-sec') : null;
    var mapId = { corpSecTravel: 'travel', corpSecMice: 'mice', corpSecWelfare: 'welfare', corpSecLiving: 'living', corpSecSos: 'sos', corpSecBuyer: 'buyer', corpSecHoneymoon: 'honey' };
    var key = sec ? mapId[sec.id] : null;
    if (!key) return;
    Array.prototype.forEach.call(document.querySelectorAll('.cx-tabs [data-cx-tab]'), function (t) {
      var on = t.getAttribute('data-cx-tab') === key;
      t.classList.toggle('on', on);
      if (on) t.setAttribute('aria-selected', 'true'); else t.removeAttribute('aria-selected');
    });
    cxTabEnsure(key);
  }
  /* 7탭 서브내비 — 활성 탭이 모바일 가로 스크롤 밖에 있으면 가운데로 보이게 */
  function cxTabEnsure(key) {
    var nav = document.querySelector('.corp-sheet.cx .cx-tabs'); if (!nav) return;
    var tb = nav.querySelector('[data-cx-tab="' + key + '"]'); if (!tb) return;
    try {
      var max = nav.scrollWidth - nav.clientWidth; if (max <= 2) return;
      var nr = nav.getBoundingClientRect(), tr = tb.getBoundingClientRect();
      var to = nav.scrollLeft + (tr.left - nr.left) - (nav.clientWidth - tr.width) / 2;
      to = Math.max(0, Math.min(max, to));
      if (nav.scrollTo) nav.scrollTo({ left: to, behavior: 'smooth' }); else nav.scrollLeft = to;
    } catch (e) { }
  }
  function cxGoTab(key, btn) {
    var id = CX_TAB_SEC[key]; if (!id) return;
    CX_TAB_UNTIL = Date.now() + 1000;   /* 부드러운 스크롤 중에는 스크롤 추적이 탭을 덮어쓰지 않게 */
    var sec = document.getElementById(id);
    if (sec && sec.scrollIntoView) { try { sec.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { try { sec.scrollIntoView(); } catch (e2) { } } }
    Array.prototype.forEach.call(document.querySelectorAll('.cx-tabs [data-cx-tab]'), function (t) {
      var on = btn ? (t === btn) : (t.getAttribute('data-cx-tab') === key);
      t.classList.toggle('on', on);
      if (on) t.setAttribute('aria-selected', 'true'); else t.removeAttribute('aria-selected');
    });
    cxTabEnsure(key);
  }
  function cxWireTabs() {
    var panel = document.getElementById('panel');
    if (!panel || !panel.querySelector || !panel.querySelector('.corp-sheet.cx')) return;
    if (panel.__cxSpy) { try { panel.removeEventListener('scroll', panel.__cxSpy); } catch (e0) { } panel.__cxSpy = null; }
    var tick = 0;
    panel.__cxSpy = function () {
      if (tick) return;
      tick = window.requestAnimationFrame(function () {
        tick = 0;
        if (Date.now() < CX_TAB_UNTIL) return;
        var keys = ['travel', 'mice', 'welfare', 'living', 'sos', 'buyer', 'honey'], cur = 'travel', prevCur = '';
        var curBtn = panel.querySelector('.cx-tabs [data-cx-tab].on'); if (curBtn) prevCur = curBtn.getAttribute('data-cx-tab') || '';
        for (var i = 0; i < keys.length; i++) {
          var el = document.getElementById(CX_TAB_SEC[keys[i]]);
          if (el && el.getBoundingClientRect().top <= 205) cur = keys[i];
        }
        Array.prototype.forEach.call(panel.querySelectorAll('.cx-tabs [data-cx-tab]'), function (t) {
          var on = t.getAttribute('data-cx-tab') === cur;
          if (t.classList.contains('on') !== on) { t.classList.toggle('on', on); if (on) t.setAttribute('aria-selected', 'true'); else t.removeAttribute('aria-selected'); }
        });
        if (cur !== prevCur) cxTabEnsure(cur);
      });
    };
    panel.addEventListener('scroll', panel.__cxSpy, { passive: true });
  }

  function openCorpSheet() {
    if (!CORP.cfg) return;
    if (window.MM_NAV && MM_NAV.enter) MM_NAV.enter({ k: 'corp-dash' });
    if (typeof window.showSheet !== 'function') return;
    window.showSheet(corpSheetHTML());
    try { cxWireTabs(); } catch (e) { }
  }

  function buildBar() {
    var cfg = CORP.cfg;
    var ag = window.__MM_AGENCY__;
    if (!cfg || !isCorp(ag)) return;
    var main = document.querySelector('main');
    if (!main) return;
    injectCss();
    try { document.documentElement.classList.add('mm-corp-on'); } catch (e) { }
    /* 예전의 6타일 상단 바는 더 이상 쓰지 않는다 */
    var old = document.getElementById('mmCorpBar');
    if (old && old.parentNode) old.parentNode.removeChild(old);

    /* 엠라이브처럼 「🏢 기업 전용관」 폴더 하나 — index.html 의 #corpFolderBar 를 기업용으로 */
    var wrap = document.getElementById('corpBarWrap');
    var bar = document.getElementById('corpFolderBar');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'mlv-bar-wrap'; wrap.id = 'corpBarWrap';
      var anchor = document.getElementById('mliveBarWrap') || document.getElementById('spotBarWrap');
      var host = (anchor && anchor.parentNode) ? anchor.parentNode : (document.querySelector('#channels .wrap') || main);
      if (anchor && anchor.nextSibling) host.insertBefore(wrap, anchor.nextSibling); else host.appendChild(wrap);
    }
    if (!bar) {
      bar = document.createElement('a');
      bar.className = 'mlv-bar corp-bar'; bar.id = 'corpFolderBar';
      wrap.appendChild(bar);
    }
    bar.setAttribute('href', location.pathname + location.search);
    bar.setAttribute('aria-label', '🏢 ' + cfg.company_name + ' 기업 전용관 — 출장 항공·호텔 · 기업 실시간 통역 · 비즈니스 골프 · 월말 정산 열기');
    bar.innerHTML =
      '<span class="mlv-bar-ic" aria-hidden="true">🏢</span>' +
      '<span class="mlv-bar-tx"><b>기업 전용관 · ' + esc(cfg.company_name) + '</b>' +
      '<small>출장 항공·호텔 · 기업 실시간 통역 · 비즈니스 골프 · 월말 정산</small></span>' +
      '<span class="mlv-bar-go">전용관 열기</span>';
    if (!bar.__corpBound) {
      bar.__corpBound = true;
      bar.addEventListener('click', function (e) { e.preventDefault(); openCorpSheet(); });
    }
    CORP.bar = bar;

    var oldT = document.getElementById('corpTravel');
    if (oldT && oldT.parentNode) oldT.parentNode.removeChild(oldT);
    if (TR.open) travelEnsure();

    bindCorpActs();

    /* 로그인 등으로 설정이 바뀌면 열려 있는 전용관 대시보드도 새 설정으로 다시 그린다 */
    var panel = document.getElementById('panel');
    if (panel && panel.querySelector('.corp-sheet') && typeof window.showSheet === 'function') {
      try { window.showSheet(corpSheetHTML()); } catch (e) { }
    }
    try { window.dispatchEvent(new CustomEvent('mm:corp', { detail: { agency: ag, config: cfg } })); } catch (e) { }
    try { hookHashLinks(bar); } catch (e) { }
  }

  /* 전용관 대시보드(시트)의 6대 기능 · 기업 로그인 — 문서 수준 한 번만 바인딩 */
  function bindCorpActs() {
    if (window.__MM_CORP_ACT_BOUND__) return;
    window.__MM_CORP_ACT_BOUND__ = true;
    document.addEventListener('click', function (e) {
      var tb = e.target && e.target.closest ? e.target.closest('[data-cx-tab]') : null;
      if (tb && CORP.cfg) { e.preventDefault(); cxGoTab(tb.getAttribute('data-cx-tab'), tb); return; }
      var gb = e.target && e.target.closest ? e.target.closest('[data-cx-go]') : null;
      if (gb && CORP.cfg) { e.preventDefault(); cxJump(gb.getAttribute('data-cx-go')); return; }
      var b = e.target && e.target.closest ? e.target.closest('[data-corp-act]') : null;
      if (!b || !CORP.cfg) return;
      var a = b.getAttribute('data-corp-act');
      if (a === 'login') { e.preventDefault(); loginSheet(); }
      else if (a === 'logout') { e.preventDefault(); logoutCorp(); }
      else if (a === 'travel') {
        e.preventDefault();
        if (typeof window.closeSheet === 'function') window.closeSheet();
        travelShow('flight');
      }
      else if (a === 'interp') { e.preventDefault(); interpSheet(); }
      else if (a === 'quote') {
        e.preventDefault();
        /* ⚡ 2026-12-31 v199 — 「📋 출장 견적 요청」 → 통합 30초 모듈형 견적(기업·출장 채널 · /corp/) */
        if (window.openUnifiedQuote) {
          window.openUnifiedQuote({ channel: 'corp', source: 'corp', corpCode: CORP.cfg.corp_code, preset: { company: tl(CORP.cfg.company_name) } });
        } else quoteSheet();
      }
      else if (a === 'products') { e.preventDefault(); productsSheet(); }
      else if (a === 'golf') { e.preventDefault(); golfSheet(); }
      else if (a === 'mice') {
        e.preventDefault();
        /* ⚡ 2026-12-31 v199 — 「MICE 30초 RFP」 → 통합 30초 모듈형 견적(기업·출장 채널 · 행사명 MICE 프리필) */
        if (window.openUnifiedQuote) {
          window.openUnifiedQuote({ channel: 'corp', source: 'corp', corpCode: CORP.cfg.corp_code, event_title: 'MICE · 기업행사', preset: { company: tl(CORP.cfg.company_name), memo: tl('MICE · 기업행사 맞춤 견적(RFP) 문의') } });
        } else miceSheet();
      }
      else if (a === 'quote-visa') {
        e.preventDefault();
        var vt = b.getAttribute('data-visa') || 'K-ETA';
        quoteSheet({ kind: '비자 · 전자입국 대행', visa: true, visaType: vt, msg: tl('비자 대행 문의 — ') + vt });
      }
      else if (a === 'quote-gf') {
        e.preventDefault();
        var gfOn = document.getElementById('cxGfOn');
        var fromEl = document.getElementById('cxGfFrom'), toEl = document.getElementById('cxGfTo');
        var gfFrom = fromEl ? String(fromEl.value || '').trim() : '';
        var gfTo = toEl ? String(toEl.value || '').trim() : '';
        if (gfOn && !gfOn.checked) { try { if (typeof window.toast === 'function') window.toast(tl('해외 지사 · 현장 근무자 출발을 먼저 선택해 주세요.')); } catch (e0) { } try { gfOn.focus(); } catch (e1) { } return; }
        if (!gfFrom || !gfTo) { try { if (typeof window.toast === 'function') window.toast(tl('출발 도시(해외)와 도착 도시를 입력해 주세요.')); } catch (e2) { } try { (gfFrom ? toEl : fromEl).focus(); } catch (e3) { } return; }
        quoteSheet({ mode: 'out', kind: '출장 (비즈니스 출장)', globalFare: true, gfFrom: gfFrom, gfTo: gfTo });
      }
      else if (a === 'quote-voucher') {
        e.preventDefault();
        quoteSheet({ kind: '여행 바우처 · 선택적 복지', voucher: true, msg: tl('「멤버스 여행 바우처」 도입 상담 문의드립니다.\n· 대상 인원: \n· 1인 지급 예정 금액: \n· 도입 희망 시기: \n· 복지몰 제휴 여부: ') });
      }
      else if (a === 'quote-honey') {
        e.preventDefault();
        var hk = b.getAttribute('data-hm-course') || '';
        var hPick = HM_COURSES.concat([HM_SDME]), hc = null;
        for (var hci = 0; hci < hPick.length; hci++) if (hPick[hci].k === hk) { hc = hPick[hci]; break; }
        var hmLines = [tl('「임직원 허니문」 맞춤 상담 문의드립니다.')];
        if (hc) hmLines.push('· ' + tl('희망 코스') + ': ' + tl(hc.t));
        hmLines.push('· ' + tl('대상 인원') + ': ' + (hc && hc.k !== 'sdme' ? tl('예비부부 2명') : ''));
        hmLines.push('· ' + tl('희망 시기') + ': ');
        hmLines.push('· ' + tl('법인 바우처·복지포인트 활용') + ': ');
        quoteSheet({ mode: hc && hc.k === 'sdme' ? 'in' : 'out', kind: '임직원 허니문', honey: true, dest: hc ? tl(hc.dest) : '', pax: 2, msg: hmLines.join('\n') });
      }
      else if (a === 'sangjo') {
        /* 🕊️ 2026-12-28 — 상조 · 라이프케어 (홈 테마관에서 기업 전용관으로 이동) — 시트를 닫고 /corp/#sangjo 상조관으로 */
        e.preventDefault();
        try { if (typeof window.closeSheet === 'function') window.closeSheet(); } catch (e0) { }
        if (location.hash !== '#sangjo') { try { location.hash = '#sangjo'; } catch (e1) { } }
        else { try { if (typeof window.sjShow === 'function') window.sjShow(); } catch (e2) { } }
      }
      else if (a === 'finance') {
        /* 📈 2026-12-28 — 환율 · 주식 (홈 테마관에서 기업 전용관으로 이동) — 시트를 닫고 #finance 섹션으로 (뒤로가기로 전용관 복귀) */
        e.preventDefault();
        try { if (typeof window.closeSheet === 'function') window.closeSheet(); } catch (e0) { }
        try {
          if (window.MM_FIN && typeof window.MM_FIN.open === 'function') {
            if (window.MM_NAV && MM_NAV.enter) MM_NAV.enter({ k: 'sec', id: 'finance' });
            window.MM_FIN.open();
          } else if (location.hash !== '#finance') { location.hash = '#finance'; }
        } catch (e1) { }
      }
      else if (a === 'open-product') {
        e.preventDefault();
        var cd = b.getAttribute('data-code');
        if (typeof window.closeSheet === 'function') window.closeSheet();
        setTimeout(function () { try { if (typeof window.openProduct === 'function') window.openProduct(cd); } catch (err) { } }, 260);
      }
    }, true);
  }


  function hookHashLinks(sec) {
    if (!window.__MM_CORP_HASH__) {
      window.__MM_CORP_HASH__ = true;
      document.addEventListener('click', function (e) {
        var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
        if (!a) return;
        var h = a.getAttribute('href') || '';
        if (h.charAt(0) !== '#') return;
        e.preventDefault();
        if (h.length < 2) return;
        var el = null;
        try { el = document.querySelector(h); } catch (err) { }
        if (!el) return;
        if (window.MM_REVEAL) { try { window.MM_REVEAL(h); } catch (err) { } }
        else { try { history.replaceState(history.state || null, '', location.pathname + location.search + h); } catch (err) { } }
        if (el.classList.contains('mm-extra')) { try { el.classList.add('mm-force-show'); } catch (err) { } }
        setTimeout(function () {
          try { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (err) { try { el.scrollIntoView(); } catch (e2) { } }
        }, 30);
      }, true);
    }
  }

  /* ------------------------------------------------------------ 상품 카드 · 상세 시트 규정 배지 */
  function decorate() {
    var cfg = CORP.cfg;
    if (!cfg || !window.findProduct) return;
    var cards = document.querySelectorAll('article.card[data-code]');
    Array.prototype.forEach.call(cards, function (card) {
      if (card.querySelector(':scope > .bd > .cf-cardbadge')) return;
      var code = card.getAttribute('data-code');
      var p = window.findProduct(code);
      if (!p) return;
      var bd = card.querySelector('.bd');
      if (!bd) return;
      var ev = evalPolicy(cfg, p, { pax: 1, dept: '', cabin: 'economy' });
      var b = badgeOf(ev);
      var el = document.createElement('div');
      el.className = 'cf-cardbadge ' + (b.ok ? 'ok' : 'warn');
      el.setAttribute('title', b.flags.length ? b.flags.map(function (f) { return f.msg; }).join(' / ') : '출장 규정 이내 — 자동 승인');
      el.textContent = b.text;
      var h3 = bd.querySelector('h3');
      if (h3 && h3.nextSibling) bd.insertBefore(el, h3.nextSibling); else bd.appendChild(el);
    });
    /* 상세 시트(가격 박스 위) */
    var panel = document.querySelector('#sheet .panel');
    if (panel && !panel.querySelector('.cf-sheetbadge')) {
      var pbtn = panel.querySelector('[data-act="book"][data-code]');
      var scode = pbtn ? pbtn.getAttribute('data-code') : (panel.getAttribute('data-code') || '');
      var p2 = scode && window.findProduct(scode);
      var box = panel.querySelector('.price-box');
      if (p2 && box) {
        var ev2 = evalPolicy(cfg, p2, { pax: 1, dept: '', cabin: 'economy' });
        var b2 = badgeOf(ev2);
        var e2 = document.createElement('div');
        e2.className = 'cf-cardbadge cf-sheetbadge ' + (b2.ok ? 'ok' : 'warn');
        e2.textContent = b2.text;
        box.parentNode.insertBefore(e2, box);
      }
    }
  }

  /* ------------------------------------------------------------ 예약 폼 — 부서·사번·결제수단·캐빈 + 실시간 배지 */
  function payLabel(id) {
    var pol = (CORP.cfg && CORP.cfg.policy) || normPolicy({});
    if (id === 'points') return tl('임직원 복지포인트') + ' (' + tl('회사 지원 {n}%').replace('{n}', String(pol.welfarePct)) + ')';
    return tl(PAY_KO[id] || PAY_KO.corp);
  }
  function injectForm() {
    var form = document.getElementById('bookForm');
    if (!form || form.querySelector('#bookCorpBox')) return;
    var cfg = CORP.cfg; if (!cfg) return;
    var code = form.getAttribute('data-code') || '';
    var p = window.findProduct ? window.findProduct(code) : null;
    if (!p) return;
    var depsOpts = (cfg.departments || []).map(function (d) { return '<option value="' + esc(d) + '">' + esc(tl(d)) + '</option>'; }).join('');
    var box = document.createElement('div');
    box.className = 'cf-box';
    box.id = 'bookCorpBox';
    box.innerHTML =
      '<div class="cf-h">🏢 ' + esc(tl(cfg.company_name)) + ' ' + esc(tl('출장·복지 예약 정보')) + '</div>' +
      '<div class="cf-two">' +
        '<label>' + esc(tl('부서')) + '<select name="corp_dept" aria-label="' + esc(tl('부서')) + '">' + depsOpts + '</select></label>' +
        '<label>' + esc(tl('사번')) + '<input name="corp_empno" maxlength="20" placeholder="' + esc(tl('예: A-1024')) + '" aria-label="' + esc(tl('사번')) + '"></label>' +
      '</div>' +
      '<div class="cf-two">' +
        '<label>' + esc(tl('직원명')) + '<input name="corp_emp" maxlength="40" placeholder="' + esc(tl('예약자와 같으면 비워 두세요')) + '" aria-label="' + esc(tl('직원명')) + '"></label>' +
        '<label>' + esc(tl('결제수단')) + '<select name="corp_pay" aria-label="' + esc(tl('결제수단')) + '">' +
          PAY.map(function (x) { return '<option value="' + x.id + '">' + esc(payLabel(x.id)) + '</option>'; }).join('') +
        '</select></label>' +
      '</div>' +
      '<div class="cf-cardline" id="bookCorpCardLine" hidden role="status"></div>' +
      '<div class="cf-emp-hint" id="bookCorpEmpHint" role="status"></div>' +
      '<label style="display:flex;flex-direction:column;gap:3px;font-size:11px;font-weight:800;color:#45605f">' + esc(tl('항공 캐빈 (출장 항공)')) + '<select name="corp_cabin" aria-label="' + esc(tl('항공 캐빈')) + '">' +
        '<option value="economy">' + esc(cabinLabel('economy')) + ' (' + esc(tl('기본')) + ')</option><option value="business">' + esc(cabinLabel('business')) + '</option><option value="first">' + esc(cabinLabel('first')) + '</option>' +
      '</select></label>' +
      '<div class="cf-live ok" id="bookCorpBadge" role="status" aria-live="polite"></div>' +
      '<ul class="cf-flags" id="bookCorpFlags"></ul>' +
      '<div class="cf-wel" id="bookCorpWel"></div>';
    var first = form.firstChild;
    form.insertBefore(box, first);
    form.addEventListener('change', paintLive);
    form.addEventListener('input', paintLive);
    form.addEventListener('input', function (e) {
      var t = e.target; if (!t || !t.name) return;
      if (t.name === 'corp_empno' || t.name === 'corp_emp') { try { onCorpEmpInput(t); } catch (e0) { } }
    });
    paintLive();
  }
  function computeMeta(form) {
    var cfg = CORP.cfg; if (!cfg) return null;
    var code = form.getAttribute('data-code') || '';
    var p = (window.findProduct && window.findProduct(code)) || { price: 0 };
    var d = new FormData(form);
    var adult = parseInt(d.get('adult'), 10); if (isNaN(adult) || adult < 1) adult = 1;
    var child = parseInt(d.get('child'), 10) || 0;
    var infant = parseInt(d.get('infant'), 10) || 0;
    var pax = adult + child + infant;
    var dept = String(d.get('corp_dept') || (cfg.departments && cfg.departments[0]) || '');
    var empName = String(d.get('corp_emp') || '').trim() || String(d.get('customer_name') || '').trim();
    var empNo = String(d.get('corp_empno') || '').trim();
    var pay = String(d.get('corp_pay') || 'corp');
    var cabin = String(d.get('corp_cabin') || 'economy');
    var tourDate = String(d.get('tour_date') || '');
    var ev = evalPolicy(cfg, p, { pax: adult, dept: dept, cabin: cabin });
    var pol = cfg.policy || normPolicy({});
    var wel = pay === 'points' ? Math.round(ev.total * (Number(pol.welfarePct) || 0) / 100) : 0;
    var b = badgeOf(ev);
    var month = tourDate ? tourDate.slice(0, 7) : new Date().toISOString().slice(0, 7);
    return {
      corp_code: cfg.corp_code, company_name: cfg.company_name,
      dept: dept, emp_name: empName, emp_no: empNo,
      payment: pay, payment_label: PAY_SHORT[pay] || pay,
      cabin: cabin, cabin_label: CABIN_KO[cabin] || cabin,
      pax: pax, adult: adult, nights: ev.nights, days: ev.days,
      unit_price: ev.price, per_night: ev.perNight, total: ev.total,
      policy_ok: ev.ok, flags: ev.flags,
      approval: ev.ok ? 'auto_approved' : 'pending_approval',
      welfare_pct: Number(pol.welfarePct) || 0, welfare_amount: wel,
      month: month, requested_at: new Date().toISOString()
    };
  }
  function paintLive() {
    var form = document.getElementById('bookForm'); if (!form) return;
    var box = form.querySelector('#bookCorpBox'); if (!box) return;
    var meta = computeMeta(form); if (!meta) return;
    var bdg = form.querySelector('#bookCorpBadge'), fl = form.querySelector('#bookCorpFlags'), wel = form.querySelector('#bookCorpWel');
    if (bdg) {
      bdg.className = 'cf-live ' + (meta.policy_ok ? 'ok' : 'warn');
      if (meta.policy_ok) {
        bdg.innerHTML = tl('✓ 출장 규정 이내 · 자동 승인') + '<small>' + esc(tl(meta.dept)) + ' · ' + esc(tl('합계 {n}원').replace('{n}', won(meta.total))) + ' · ' + esc(tl(PAY_SHORT[meta.payment] || meta.payment)) + '</small>';
      } else {
        bdg.innerHTML = '⚠️ ' + esc(meta.flags[0].short) + '<small>' + esc(tl(meta.dept)) + ' · ' + esc(tl('합계 {n}원').replace('{n}', won(meta.total))) + ' · ' + esc(tl('승인 전에는 확정·후불 정산에 반영되지 않습니다')) + '</small>';
      }
    }
    if (fl) fl.innerHTML = meta.policy_ok ? '' : meta.flags.map(function (f) { return '<li>' + esc(f.msg) + '</li>'; }).join('');
    if (wel) {
      if (meta.payment === 'points') {
        wel.textContent = '임직원 복지포인트 — 회사 지원 ' + meta.welfare_pct + '% (' + won(meta.welfare_amount) + '원) · 본인 부담 ' + won(Math.max(0, meta.total - meta.welfare_amount)) + '원';
      } else if (meta.payment === 'corp') {
        wel.textContent = '법인 후불 — ' + meta.month.replace('-', '년 ') + '월 월말 통합 정산(매월 ' + ((CORP.cfg.policy || {}).settleDay || 25) + '일)에 자동 합산됩니다.';
      } else { wel.textContent = tl('법인카드 — 결제 연동 준비 중 · 카드번호·CVC 미저장'); }
    }
    try { paintCardLine(); } catch (e0) { }
  }
  /* 👥 임직원 명단 자동완성 힌트 — 사번/이름을 입력하면 부서·직원명을 채워 줍니다 (휴대폰·이메일 원문 비노출) */
  var empLookupTimer = 0;
  function onCorpEmpInput(t) {
    if (!CORP.cfg) return;
    var form = document.getElementById('bookForm'); if (!form) return;
    var q = String(t.value || '').trim();
    var hint = form.querySelector('#bookCorpEmpHint');
    if (hint) hint.textContent = '';
    if (q.length < 2) return;
    var demo = isCorpDemo();
    var list = CORP.extra.empList || (demo ? DEMO_EMPLOYEES : []);
    var hit = null;
    for (var i = 0; i < list.length; i++) {
      var e = list[i];
      if ((e.emp_no && e.emp_no.toUpperCase() === q.toUpperCase()) || (e.name && e.name === q)) { hit = e; break; }
    }
    if (!hit && demo) {
      for (var j = 0; j < DEMO_EMPLOYEES.length; j++) {
        var d = DEMO_EMPLOYEES[j];
        if ((d.emp_no && d.emp_no.toUpperCase().indexOf(q.toUpperCase()) === 0) || (d.name && d.name.indexOf(q) >= 0)) { hit = d; break; }
      }
    }
    if (hit) { applyEmpHit(form, hit, t); return; }
    if (CORP.dbReady) {
      clearTimeout(empLookupTimer);
      empLookupTimer = setTimeout(function () {
        dbTry('rpc/corp_employee_hint', { method: 'POST', body: { p_corp_code: CORP.cfg.corp_code, p_query: q } }).then(function (rows) {
          if (Array.isArray(rows) && rows[0]) {
            var r = rows[0];
            applyEmpHit(form, { emp_no: r.emp_no, name: r.emp_name, dept: r.dept, title: r.title, verified: r.verified }, t);
          }
        }).catch(function () { });
      }, 260);
    }
  }
  function applyEmpHit(form, hit, t) {
    var hint = form.querySelector('#bookCorpEmpHint');
    var deptSel = form.querySelector('[name="corp_dept"]');
    var empIn = form.querySelector('[name="corp_emp"]');
    if (deptSel && hit.dept) {
      var found = false;
      for (var i = 0; i < deptSel.options.length; i++) if (deptSel.options[i].value === hit.dept) { found = true; break; }
      if (!found) { var o = document.createElement('option'); o.value = hit.dept; o.textContent = hit.dept; deptSel.appendChild(o); }
      deptSel.value = hit.dept;
    }
    if (empIn && hit.name && (!empIn.value || t.name === 'corp_empno')) empIn.value = hit.name;
    if (hint) hint.textContent = tl('✓ 임직원 명단 확인 · 부서·직원명 자동 입력') + ' (' + (hit.emp_no || hit.name || '') + ')';
    try { paintLive(); } catch (e) { }
  }

  /* ------------------------------------------------------------ 예약 저장 가로채기 — [CORP_META] · corp_meta */
  var META_RE = /\[CORP_META\]\s*(\{[^\n]*\})/;
  function attachMeta(rec) {
    if (!rec || typeof rec !== 'object' || !CORP.pending) return rec;
    var m = CORP.pending;
    var n = String(rec.note == null ? '' : rec.note);
    if (!META_RE.test(n)) rec.note = (n ? n + '\n' : '') + '[CORP_META] ' + JSON.stringify(m);
    if (CORP.dbReady) rec.corp_meta = m;
    return rec;
  }
  function hookFetch() {
    if (window.__MM_CORP_FETCH__ || !window.fetch) return;
    window.__MM_CORP_FETCH__ = true;
    var orig = window.fetch.bind(window);
    window.fetch = function (input, init) {
      try {
        var url = typeof input === 'string' ? input : ((input && input.url) || '');
        var method = String((init && init.method) || (input && input.method) || 'GET').toUpperCase();
        var mt = /\/rest\/v1\/bookings(?:\?|$)/.exec(String(url));
        var bodyStr = init && typeof init.body === 'string' ? init.body.replace(/^\s+/, '') : '';
        if (mt && method === 'POST' && (bodyStr.charAt(0) === '{' || bodyStr.charAt(0) === '[') && CORP.pending) {
          var origBody = JSON.parse(init.body);
          var isArr = Array.isArray(origBody);
          var tagged = JSON.parse(JSON.stringify(origBody));
          (isArr ? tagged : [tagged]).forEach(attachMeta);
          var init2 = Object.assign({}, init, { body: JSON.stringify(tagged) });
          return orig(input, init2).then(function (res) {
            if (res.ok) return res;
            return res.clone().text().then(function (txt) {
              if (!/corp_meta|PGRST204|column/i.test(txt)) return res;
              /* corp_meta 열이 없는 DB(마이그레이션 전) — [CORP_META] 메모 태그만 남기고 다시 저장 */
              var fb = JSON.parse(JSON.stringify(origBody));
              (isArr ? fb : [fb]).forEach(function (r) { if (r && typeof r === 'object') delete r.corp_meta; attachMeta(r); });
              return orig(input, Object.assign({}, init, { body: JSON.stringify(fb) }));
            });
          });
        }
      } catch (e) { /* 메타 첨부 실패가 예약을 막지 않게 원래 요청 그대로 진행 */ }
      return orig(input, init);
    };
  }
  function doneBoxHtml(meta) {
    var b = badgeOf({ ok: meta.policy_ok, flags: meta.flags || [] });
    var lines = '';
    if (meta.policy_ok) {
      lines = '<small>🏢 ' + esc(meta.company_name) + ' · ' + esc(meta.dept) + (meta.emp_no ? ' · ' + esc(meta.emp_no) : '') + ' · ' + esc(PAY_SHORT[meta.payment] || meta.payment) + ' · 합계 ' + won(meta.total) + '원<br>법인 후불은 담당자 확정 후 ' + esc(String(meta.month || '').replace('-', '년 ')) + '월 월말 통합 정산에 반영됩니다.</small>';
    } else {
      lines = '<small>🏢 ' + esc(meta.company_name) + ' · ' + esc(meta.dept) + (meta.emp_no ? ' · ' + esc(meta.emp_no) : '') + ' · ' + esc(PAY_SHORT[meta.payment] || meta.payment) + ' · 합계 ' + won(meta.total) + '원<br>' +
        (meta.flags || []).map(function (f) { return '· ' + esc(f.msg); }).join('<br>') +
        '<br>멤버스투어 담당자 확인 후 팀장 승인으로 확정되며, 승인 전에는 후불 정산에 반영되지 않습니다.</small>';
    }
    return '<div class="cf-done ' + (meta.policy_ok ? 'ok' : 'warn') + '">' + esc(b.text) + lines + '</div>';
  }
  function hookBookingFns() {
    if (window.__MM_CORP_BOOK__) return;
    window.__MM_CORP_BOOK__ = true;
    var _bf = window.bookingForm;
    if (typeof _bf === 'function') {
      window.bookingForm = function () {
        var r = _bf.apply(this, arguments);
        setTimeout(injectForm, 20); setTimeout(injectForm, 200);
        return r;
      };
    }
    var _sb = window.submitBooking;
    if (typeof _sb === 'function') {
      window.submitBooking = function (form) {
        if (CORP.cfg) { try { CORP.pending = computeMeta(form); } catch (e) { CORP.pending = null; } }
        return _sb.apply(this, arguments);
      };
    }
    var _fb = window.finishBooking;
    if (typeof _fb === 'function') {
      window.finishBooking = function (b) {
        var meta = CORP.pending;
        var r = _fb.apply(this, arguments);
        if (meta) {
          setTimeout(function () {
            try {
              var body = document.querySelector('#sheet .body');
              if (body && !body.querySelector('.cf-done')) {
                var ok = body.querySelector('.ok-box');
                var d = document.createElement('div');
                d.innerHTML = doneBoxHtml(meta);
                if (ok && ok.parentNode) ok.parentNode.insertBefore(d.firstChild, ok.nextSibling); else body.appendChild(d.firstChild);
              }
            } catch (e) { }
          }, 20);
          setTimeout(function () { CORP.pending = null; }, 12000);
        }
        return r;
      };
    }
  }

  /* ------------------------------------------------------------ 기업 로그인 시트 (기업코드+인증코드 / 사내 이메일) */
  function loginSheet() {
    if (window.MM_NAV && MM_NAV.enter) MM_NAV.enter({ k: 'corp-login' });
    var html = '<button class="close" data-act="close-sheet" aria-label="닫기">✕</button>' +
      '<div class="body cfl-sheet" style="padding-top:20px">' +
      '<h3 style="margin:0 0 4px">🔐 기업 임직원 로그인</h3>' +
      '<p class="note" style="margin-top:0">기업 코드와 인증코드, 또는 <b>사내 이메일</b>로 우리 회사 전용관을 엽니다.</p>' +
      '<form id="cflForm" autocomplete="off">' +
      '<div class="cfl-row"><label>기업 코드</label><input name="code" placeholder="예: CORP-XXXX" maxlength="24" autocomplete="off" spellcheck="false"></div>' +
      '<div class="cfl-row"><label>인증코드</label><input name="auth" placeholder="회사에서 안내받은 인증코드" maxlength="24" autocomplete="off" spellcheck="false"></div>' +
      '<div class="cfl-or">— 또는 —</div>' +
      '<div class="cfl-row"><label>사내 이메일</label><input name="email" type="email" placeholder="name@company.com" maxlength="80" autocomplete="off"></div>' +
      '<p class="cfl-err" id="cflErr" role="alert"></p>' +
      '<button class="btn btn-primary btn-full" type="submit">우리 회사 전용관 열기</button>' +
      '</form></div>';
    if (typeof window.showSheet === 'function') window.showSheet(html);
    var f = document.getElementById('cflForm');
    if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      loginSubmit(f);
    });
  }
  function loginFail(msg) { var el = document.getElementById('cflErr'); if (el) el.textContent = msg || ''; }
  function loginSubmit(form) {
    var d = new FormData(form);
    var code = String(d.get('code') || '').trim().toUpperCase();
    var auth = String(d.get('auth') || '').trim();
    var email = String(d.get('email') || '').trim().toLowerCase();
    loginFail('');
    if (!code && !email) { loginFail('기업 코드 또는 사내 이메일을 입력해 주세요.'); return; }
    if (email) {
      /* ① 실DB corp_login(사내 이메일) ② 로컬 목록(이 기기에서 연 링크 · CORP-DEMO) */
      dbLogin({ p_email: email }).then(function (row) {
        if (row && row.email_ok) return row;
        if (dbState() === 'ok') return null;
        return regFindByEmail(email) || null;
      }).catch(function () { return regFindByEmail(email) || null; }).then(function (row) {
        if (!row) { loginFail('사내 이메일 도메인이 등록된 기업과 맞지 않습니다.'); return; }
        loginOk(row);
      });
      return;
    }
    /* 기업코드 + 인증코드 */
    dbLogin({ p_code: code, p_auth: auth }).then(function (row) {
      if (row && row.auth_ok) return row;
      if (dbState() === 'ok') { loginFail('기업 코드 또는 인증코드가 맞지 않습니다.'); return; }
      var local = regFind(code);
      if (local && auth) { loginFail('인증코드 확인은 DB(SQL 실행) 후 가능합니다. 사내 이메일로 로그인해 주세요.'); return; }
      if (local) { loginOk(local); return; }
      loginFail('등록된 기업 코드를 찾지 못했습니다.');
    }).catch(function () {
      var local = regFind(code);
      if (local && auth) { loginFail('인증코드 확인은 DB(SQL 실행) 후 가능합니다. 사내 이메일로 로그인해 주세요.'); return; }
      if (local) { loginOk(local); return; }
      loginFail('기업 코드를 찾지 못했습니다.');
    });
  }
  function loginOk(row) {
    var cfg = normCfg(row);
    if (row && Object.prototype.hasOwnProperty.call(row, 'corp_type')) CORP.extReady = true;
    writeJson(LS_SESSION, payloadCfg(cfg));
    applyCorp(cfg, { source: row.auth_ok != null || row.email_ok != null ? 'db' : 'session' });
    if (typeof window.closeSheet === 'function') window.closeSheet();
    try { if (typeof window.toast === 'function') window.toast('🏢 ' + cfg.company_name + ' 임직원 전용관으로 입장했습니다'); } catch (e) { }
    /* 우리 회사 전용관 대시보드를 바로 띄운다 */
    setTimeout(function () { try { openCorpSheet(); } catch (e2) { } }, 160);
  }
  function logoutCorp() {
    writeJson(LS_SESSION, null);
    /* 링크에 담긴 기업 코드(?c=·&d=)를 떼고 기본 기업관(/corp/ · CORP-DEMO)으로 */
    location.href = location.pathname;
  }

  /* ============================================================================
     2026-12-21 — 기업 전용관 확장 (사용자 지시: 기업체 전용관을 하나 만들자)
       ① 🗣️ 기업 실시간 통역관 — 회의명을 넣고 기업명이 상단에 뜨는 전용 QR 통역방(/interpreter.html?b2e=…)
       ② ✈️ 항공 · 🏨 호텔 전용 폴더(#corpTravel) — 출장 규정·한도 배지 · 실시간 조회(genie-api) · 예약·문의 접수
       ③ 📋 국내 · 해외 맞춤 견적 요청 — 국내/해외 · 출장·워크숍·바이어 의전 등 기업 맞춤 견적 폼
       ④ 🧳 전체 상품 고르기 — 맨투맨 국내·해외 기존 상품(규정 배지 · 기업 코드 · 월말 통합정산 연결)
     ========================================================================== */

  var CSS2 = ''
    + '.cf-interp-hd{display:flex;align-items:center;gap:10px;margin:0 0 10px;padding:10px 12px;border:1px solid var(--corp-line,#CFE9E6);border-radius:14px;background:linear-gradient(135deg,var(--corp-soft,#EEF9F7),#fff)}'
    + '.cf-interp-ic{flex:none;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;font-size:21px;background:#fff;border:1px solid var(--corp-line,#CFE9E6)}'
    + '.cf-interp-hd h3{font-size:16px;font-weight:800;letter-spacing:-.02em;color:#0B2228}'
    + '.cf-interp-hd p code,.cf-last code{font-family:ui-monospace,Menlo,Consolas,monospace;font-weight:800;font-size:11px;color:var(--corp-deep,#0B6B67);background:#fff;border:1px solid var(--corp-line,#BDE9E4);border-radius:6px;padding:1px 5px}'
    + '.cfl-sheet select,.cfl-sheet textarea{width:100%;box-sizing:border-box;padding:0 11px;border:1px solid #CFE9E6;border-radius:11px;font:inherit;font-size:14px;background:#fff}'
    + '.cfl-sheet select{height:44px}'
    + '.cfl-sheet textarea{padding:10px 11px;resize:vertical;line-height:1.5;min-height:84px}'
    + '.cfl-sheet .opt{font-weight:600;color:#7b8f8e}'
    + '.cfl-chips{display:flex;flex-wrap:wrap;gap:5px;margin:-2px 0 10px}'
    + '.cfl-chip{height:32px;padding:0 10px;border-radius:999px;border:1px solid #CFE9E6;background:#F7FBFA;font:800 11.5px/1 inherit;font-family:inherit;color:#23524f;cursor:pointer;white-space:nowrap}'
    + '.cfl-chip:active{transform:scale(.97)}'
    + '.cfl-chip.on{background:var(--corp,#0D9488);color:#fff;border-color:transparent}'
    + '.cf-last{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 10px;padding:8px 10px;border-radius:11px;background:#F5FAF9;border:1px dashed #CFE9E6;font-size:12px;font-weight:700;color:#4a5a66}'
    + '.btn-inline{border:1px solid var(--corp-line,#CFE9E6);background:#fff;border-radius:9px;height:32px;padding:0 10px;font:800 11.5px/1 inherit;font-family:inherit;color:var(--corp-deep,#0B6B67);cursor:pointer;white-space:nowrap}'
    + '.cf-guide{margin:12px 0 0;padding:0 0 0 17px;font-size:11.5px;line-height:1.65;color:#4a5a66;font-weight:600}'
    + '.cf-guide b{color:#0B2228;font-weight:800}'
    + '.cf-two{display:grid;grid-template-columns:1fr 1fr;gap:8px}'
    + '.cfq-seg{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:0 0 10px}'
    + '.cfq-seg-b{height:46px;border-radius:13px;border:1.5px solid #CFE9E6;background:#F7FBFA;font:800 13px/1 inherit;font-family:inherit;color:#2d5552;cursor:pointer}'
    + '.cfq-seg-b.on{background:linear-gradient(180deg,#12A89B,var(--corp,#0D9488));border-color:transparent;color:#fff;box-shadow:0 8px 18px -12px rgba(10,107,105,.8)}'
    + '.cfq-opt{margin:0 0 12px;padding:10px 11px;border:1px solid #CFE9E6;border-radius:13px;background:#F7FBFA}'
    + '.cfq-ck{display:flex;align-items:flex-start;gap:7px;font-size:12px;font-weight:800;color:#234E4A;line-height:1.45;cursor:pointer;margin:2px 0}'
    + '.cfq-ck input{flex:none;width:17px;height:17px;margin:1px 0 0;accent-color:var(--corp,#0D9488)}'
    + '.cfq-ck span{min-width:0;word-break:keep-all}'
    + '.cfq-sub{margin:6px 0 4px 24px}'
    + '.cfq-sub .cfl-row{margin-bottom:6px}'
    + '.cfq-sub .cf-two{gap:6px}'
    + '.cfl-sheet .cfq-opt select{height:40px;font-size:13px}'
    + '.cf-recap{margin:10px 0 12px;padding:10px 12px;border-radius:12px;background:#F5FAF9;border:1px solid #CFE9E6}'
    + '.cf-recap small{display:block;font-size:11.5px;font-weight:700;color:#45605f;line-height:1.6}'
    + '.cfp-btns{display:grid;gap:8px;margin:4px 0 0}'
    + '#corpTravel{padding:14px 0 4px;scroll-margin-top:72px}'
    + '.cft-box{border:1px solid var(--corp-line,#CFE9E6);border-radius:18px;background:#fff;overflow:hidden;box-shadow:0 16px 36px -30px rgba(10,80,78,.55)}'
    + '.cft-head{display:flex;align-items:center;gap:10px;padding:14px 16px;background:linear-gradient(135deg,var(--corp-soft,#EEF9F7),#fff);border-bottom:1px solid var(--corp-line,#E3EDEB)}'
    + '.cft-ic{flex:none;width:40px;height:40px;border-radius:12px;background:#fff;border:1px solid var(--corp-line,#CFE9E6);display:grid;place-items:center;font-size:16px;letter-spacing:-1px}'
    + '.cft-head h2{margin:0;font-size:18px;font-weight:800;letter-spacing:-.03em;color:#0B2228}'
    + '.cft-head p{margin:2px 0 0;font-size:11.5px;font-weight:600;color:#6b7f7d}'
    + '.cft-close{margin-left:auto;flex:none;width:34px;height:34px;border-radius:50%;border:1px solid #CFE9E6;background:#fff;color:#45605f;font-size:15px;cursor:pointer}'
    + '.cft-pol{display:flex;flex-wrap:wrap;gap:5px 6px;padding:11px 16px 0}'
    + '.cft-pol span{display:inline-flex;align-items:center;gap:4px;background:#F7FBFA;border:1px solid #CFE9E6;border-radius:999px;padding:3px 9px;font-size:10.5px;font-weight:800;color:var(--corp-deep,#0B6B67);white-space:nowrap}'
    + '.cft-tabs{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:12px 16px 0}'
    + '.cft-tab{height:42px;padding:0 16px;border-radius:13px 13px 0 0;border:1px solid transparent;border-bottom:0;background:transparent;font:800 13px/1 inherit;font-family:inherit;color:#4a5a66;cursor:pointer}'
    + '.cft-tab.on{background:#fff;border-color:var(--corp-line,#CFE9E6);color:var(--corp-deep,#0B6B67);box-shadow:0 -6px 14px -12px rgba(10,80,78,.5)}'
    + '.cft-settle{margin-left:auto;font-size:11px;font-weight:700;color:#5d7078}'
    + '.cft-settle a{color:var(--corp-deep,#0B6B67);font-weight:800;text-decoration:none}'
    + '.cft-body{border-top:1px solid var(--corp-line,#CFE9E6);padding:14px 16px 16px}'
    + '.cft-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px;align-items:end}'
    + '.cft-grid label{display:flex;flex-direction:column;gap:4px;font-size:11px;font-weight:800;color:#45605f;min-width:0}'
    + '.cft-grid input,.cft-grid select{width:100%;box-sizing:border-box;height:42px;border:1px solid #CFE9E6;border-radius:11px;padding:0 9px;font:inherit;font-size:13px;background:#fff;color:#0D2E2C;min-width:0}'
    + '.cft-grid .cft-full{grid-column:1/-1;display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:2px}'
    + '.cft-note{font-size:11px;font-weight:700;color:#6b7f7d}'
    + '.cft-res{display:flex;flex-direction:column;gap:8px;margin-top:12px}'
    + '.cft-empty{margin:2px 0;font-size:12px;font-weight:700;color:#61787C;line-height:1.6}'
    + '.cft-more{margin:0;font-size:11.5px;font-weight:700;color:#5d7078}'
    + '.cft-more a{color:var(--corp-deep,#0B6B67);font-weight:800}'
    + '.cft-item{border:1px solid #E3EDEB;border-radius:14px;padding:10px 12px;background:#FCFEFE}'
    + '.cft-item-h{display:flex;align-items:center;gap:7px;flex-wrap:wrap}'
    + '.cft-item-h b{font-size:13.5px;font-weight:800;color:#0F2B46;letter-spacing:-.01em}'
    + '.cft-stars{color:#E0A80D;font-size:11px;letter-spacing:-1px}'
    + '.cft-item-h .price{margin-left:auto;font-size:15px;font-weight:800;color:#0F2B46;font-variant-numeric:tabular-nums}'
    + '.cft-item-h .price small{font-size:10px;font-weight:700;color:#6b7f7d;margin-left:2px}'
    + '.cft-item>small{display:block;margin-top:3px;font-size:11px;font-weight:600;color:#61787C;line-height:1.5}'
    + '.cft-item-acts{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px}'
    + '.cft-b{height:34px;padding:0 12px;border-radius:10px;border:0;background:linear-gradient(180deg,#12A89B,var(--corp,#0D9488));color:#fff;font:800 11.5px/1 inherit;font-family:inherit;cursor:pointer}'
    + '.cft-b:active{transform:scale(.97)}'
    + '.cft-a{font-size:11.5px;font-weight:800;color:var(--corp-deep,#0B6B67);text-decoration:none}'
    + '.cf-badge{display:inline-flex;align-items:center;gap:4px;border-radius:999px;padding:3px 8px;font-size:10.5px;font-weight:800;line-height:1.3}'
    + '.cf-badge.ok{background:#E7F8EF;color:#0B7A47;border:1px solid #B9E8D0}'
    + '.cf-badge.warn{background:#FFF4E5;color:#A4530B;border:1px solid #F3D6A6}'
    + '@media (max-width:980px){.cft-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}'
    + '@media (max-width:600px){.cft-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.cft-head h2{font-size:16px}.cft-settle{margin-left:0;width:100%}.cf-two{grid-template-columns:1fr}}';

  var PD = window.PP_TOOLS_DATA || null;
  var C_LANGS = (PD && PD.LANGS && PD.LANGS.length) ? PD.LANGS : ['ko', 'en', 'zh', 'zh-TW', 'ja', 'ru', 'es', 'vi', 'th', 'id', 'fr', 'de', 'ar', 'hi', 'el', 'he'];
  var C_LNAME = (PD && PD.LNAME) || { ko: '한국어', en: 'English' };
  var C_LFLAG = (PD && PD.LFLAG) || {};
  var CF_WORKER = 'https://genie-api.memberstourair.workers.dev';
  var CFT_CITIES = [
    ['서울', 'Seoul', 'KR'], ['부산', 'Busan', 'KR'], ['제주', 'Jeju', 'KR'], ['경주', 'Gyeongju', 'KR'], ['인천', 'Incheon', 'KR'], ['속초', 'Sokcho', 'KR'],
    ['도쿄', 'Tokyo', 'JP'], ['오사카', 'Osaka', 'JP'], ['후쿠오카', 'Fukuoka', 'JP'], ['삿포로', 'Sapporo', 'JP'],
    ['방콕', 'Bangkok', 'TH'], ['치앙마이', 'Chiang Mai', 'TH'], ['다낭', 'Da Nang', 'VN'], ['하노이', 'Hanoi', 'VN'], ['호찌민', 'Ho Chi Minh', 'VN'],
    ['타이베이', 'Taipei', 'TW'], ['홍콩', 'Hong Kong', 'HK'], ['싱가포르', 'Singapore', 'SG'], ['발리', 'Bali', 'ID'], ['파리', 'Paris', 'FR']
  ];
  var CFT_APS = [
    ['인천', 'ICN'], ['김포', 'GMP'], ['부산', 'PUS'], ['제주', 'CJU'], ['도쿄 나리타', 'NRT'], ['도쿄 하네다', 'HND'], ['오사카 간사이', 'KIX'],
    ['후쿠오카', 'FUK'], ['삿포로', 'CTS'], ['방콕', 'BKK'], ['다낭', 'DAD'], ['하노이', 'HAN'], ['호찌민', 'SGN'], ['상하이', 'PVG'], ['베이징', 'PEK'],
    ['타이베이', 'TPE'], ['홍콩', 'HKG'], ['싱가포르', 'SIN'], ['마닐라', 'MNL'], ['쿠알라룸푸르', 'KUL'], ['파리', 'CDG'], ['프랑크푸르트', 'FRA'],
    ['런던', 'LHR'], ['뉴욕', 'JFK'], ['로스앤젤레스', 'LAX'], ['시드니', 'SYD']
  ];
  var TR = {
    open: false, tab: 'flight',
    flBusy: false, flErr: '', flList: [], flSum: null, flQ: null, flFrom: '', flTo: '', flDate: '', flRet: '', flAd: 1, flCab: '',
    htBusy: false, htErr: '', htList: [], htSum: '', htQ: null, htNights: 1, htCity: 0, htIn: '', htOut: '', htAd: 1, htRooms: 1
  };

  function cfP2(n) { return (n < 10 ? '0' : '') + n; }
  function cfToday(n) { var d = new Date(); d.setDate(d.getDate() + (n || 0)); return d.getFullYear() + '-' + cfP2(d.getMonth() + 1) + '-' + cfP2(d.getDate()); }
  function cfCode() { var s = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', r = ''; for (var i = 0; i < 4; i++) r += s.charAt(Math.floor(Math.random() * s.length)); return 'MT-' + r; }
  function cfKey() { var s = 'abcdef0123456789', r = ''; for (var i = 0; i < 16; i++) r += s.charAt(Math.floor(Math.random() * s.length)); return r; }
  function cfPolicy() { return (CORP.cfg && CORP.cfg.policy) || normPolicy({}); }
  function cfAdminUrl() { var ag = window.__MM_AGENCY__; return (ag && ag.corp && ag.corp.adminUrl) || 'https://memberstourkorea.com/#corp'; }
  function cfCabins() {
    var pol = cfPolicy();
    var list = (pol.cabins && pol.cabins.length) ? pol.cabins.slice() : ['economy'];
    if (list.indexOf('economy') < 0) list.unshift('economy');
    return list;
  }
  function cfKrCode(c) { return ['ICN', 'GMP', 'PUS', 'CJU', 'TAE', 'KWJ', 'CJJ', 'YNY', 'KPO', 'RSU', 'USN', 'WJU'].indexOf(String(c || '').toUpperCase()) >= 0; }

  /* ------------------------------------------------------------ ① 🗣️ 기업 실시간 통역관 */
  function interpSheet() {
    var cfg = CORP.cfg; if (!cfg) return;
    if (window.MM_NAV && MM_NAV.enter) MM_NAV.enter({ k: 'corp-interp' });
    var key = 'mm_interp_corp_' + cfg.corp_code;
    var last = readJson(key) || null;
    if (last && (!last.code || !last.key)) last = null;
    var sess = readJson(LS_SESSION) || null;
    var defName = (sess && sess.email) ? String(sess.email).split('@')[0] : '';
    var defTitle = (last && last.co) ? last.co : '';
    var defHl = (last && last.hl && C_LANGS.indexOf(last.hl) >= 0) ? last.hl : 'ko';
    var titles = ['해외 바이어 미팅', '글로벌 세미나', '출장 현지 미팅', '사내 교육·연수', '공장·현장 투어', '컨퍼런스 통역'];
    var chips = titles.map(function (t) { return '<button type="button" class="cfl-chip" data-cfi-t="' + esc(t) + '">' + esc(t) + '</button>'; }).join('');
    var langs = C_LANGS.map(function (l) { return '<option value="' + esc(l) + '"' + (l === defHl ? ' selected' : '') + '>' + esc((C_LFLAG[l] || '') + ' ' + (C_LNAME[l] || l)) + '</option>'; }).join('');
    var lastHtml = last ? '<div class="cf-last"><span>↻ 최근 방 <b>' + esc(last.co || '기업 회의') + '</b> <code>' + esc(last.code) + '</code></span>' +
      '<button type="button" class="btn-inline" data-cfi-reopen="1" data-code="' + esc(last.code) + '" data-key="' + esc(last.key) + '" data-hl="' + esc(last.hl || 'ko') + '" data-co="' + esc(last.co || '') + '" data-hn="' + esc(last.hn || '') + '">이어서 열기</button></div>' : '';
    var html = '<button class="close" data-act="close-sheet" aria-label="닫기">✕</button>' +
      '<div class="body cfl-sheet" style="padding-top:20px">' +
      '<div class="cf-interp-hd"><span class="cf-interp-ic" aria-hidden="true">🗣️</span><div>' +
      '<h3 style="margin:0">기업 실시간 통역관</h3>' +
      '<p class="note" style="margin:2px 0 0"><b>' + esc(cfg.company_name) + '</b> · <code>' + esc(dcode(cfg)) + '</code> 전용 — 회사명이 상단에 표시되는 QR 동시 통역방</p></div></div>' +
      lastHtml +
      '<form id="cfiForm" autocomplete="off">' +
      '<div class="cfl-row"><label for="cfiTitle">회의명 · 방 제목</label>' +
      '<input name="title" id="cfiTitle" maxlength="40" placeholder="예: 해외 바이어 미팅 · 글로벌 세미나" value="' + esc(defTitle) + '" required></div>' +
      '<div class="cfl-chips" role="group">' + chips + '</div>' +
      '<div class="cfl-row"><label for="cfiHl">호스트(진행자) 언어</label><select name="hl" id="cfiHl">' + langs + '</select></div>' +
      '<div class="cfl-row"><label for="cfiHost">담당자 이름 <span class="opt">(선택)</span></label>' +
      '<input name="host" id="cfiHost" maxlength="20" placeholder="예: 김민수 과장" value="' + esc(defName) + '"></div>' +
      '<p class="cfl-err" id="cfiErr" role="alert"></p>' +
      '<button class="btn btn-primary btn-full" type="submit">📱 QR 실시간 통역방 열기</button>' +
      '</form>' +
      '<ul class="cf-guide">' +
      '<li>손님은 <b>QR만 찍으면 입장 코드 없이</b> 바로 입장 — 손님 화면에 <b>' + esc(cfg.company_name) + ' · Powered by MANTOMAN B2E</b> 표시</li>' +
      '<li>15개 국어 실시간 번역 자막 + 🔊 음성 듣기 · 손님도 마이크·키보드로 답장</li>' +
      '<li>호스트 화면에서 <b>회의록 .txt 저장 · 복사</b> — 기업 회의·바이어 미팅 기록 보관</li>' +
      '</ul></div>';
    if (typeof window.showSheet === 'function') window.showSheet(html);
    var f = document.getElementById('cfiForm');
    if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      openCorpRoom({ title: document.getElementById('cfiTitle').value, hl: document.getElementById('cfiHl').value, host: document.getElementById('cfiHost').value });
    });
    f.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('[data-cfi-t]') : null;
      if (!b) return;
      var inp = document.getElementById('cfiTitle');
      if (inp) { inp.value = b.getAttribute('data-cfi-t'); try { inp.focus(); } catch (err) { } }
    });
    var rp = document.querySelector('[data-cfi-reopen]');
    if (rp) rp.addEventListener('click', function () {
      openCorpRoom({
        code: rp.getAttribute('data-code'), key: rp.getAttribute('data-key'), hl: rp.getAttribute('data-hl'),
        title: rp.getAttribute('data-co'), host: rp.getAttribute('data-hn')
      });
    });
  }

  function openCorpRoom(o) {
    var cfg = CORP.cfg; if (!cfg) return;
    o = o || {};
    var title = String(o.title || '').replace(/\s+/g, ' ').trim().slice(0, 40) || '기업 회의';
    var hl = C_LANGS.indexOf(o.hl) >= 0 ? o.hl : 'ko';
    var host = String(o.host || '').replace(/\s+/g, ' ').trim().slice(0, 20);
    var code = (o.code && /^MT-[A-Z0-9]{4}$/.test(o.code)) ? o.code : cfCode();
    var key = o.key || cfKey();
    var q = '?room=' + encodeURIComponent(code) + '&host=' + encodeURIComponent(key) + '&hl=' + encodeURIComponent(hl) +
      '&b2e=' + encodeURIComponent(cfg.corp_code) + '&cn=' + encodeURIComponent(cfg.company_name) +
      '&co=' + encodeURIComponent(title) + '&bc=' + encodeURIComponent(normColor(cfg.brand_color)) +
      (host ? '&hn=' + encodeURIComponent(host) : '');
    location.href = '/interpreter.html' + q;
  }

  /* ------------------------------------------------------------ ② ✈️ 🏨 항공 · 호텔 전용 폴더 */
  function travelShow(tab) {
    if (window.MM_NAV && MM_NAV.enter) MM_NAV.enter({ k: 'corp-travel', tab: tab === 'hotel' ? 'hotel' : 'flight' });
    TR.open = true;
    if (tab) TR.tab = tab === 'hotel' ? 'hotel' : 'flight';
    if (!TR.flCab) TR.flCab = cfCabins()[0];
    var sec = document.getElementById('corpTravel');
    if (!sec) sec = travelEnsure();
    if (sec && sec.scrollIntoView) setTimeout(function () { try { sec.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { try { sec.scrollIntoView(); } catch (e2) { } } }, 40);
  }
  function travelEnsure() {
    if (!CORP.cfg) return null;
    var old = document.getElementById('corpTravel');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var main = document.querySelector('main');
    if (!main) return null;
    var sec = document.createElement('section');
    sec.id = 'corpTravel';
    sec.className = 'cftravel';
    sec.setAttribute('aria-label', CORP.cfg.company_name + ' 출장 항공 · 호텔 조회');
    sec.innerHTML = travelShellHTML();
    main.insertBefore(sec, main.firstChild);
    bindTravel(sec);
    paintTravel();
    try { if (window.MM_I18N && typeof MM_I18N.apply === 'function' && MM_I18N.lang() !== 'ko') setTimeout(function () { try { MM_I18N.apply(); } catch (e) { } }, 40); } catch (e0) { }
    return sec;
  }
  function travelShellHTML() {
    var cfg = CORP.cfg, pol = cfPolicy();
    var cabins = cfCabins().map(function (c) { return CABIN_KO[c] || c; }).join('·');
    return '<div class="wrap"><div class="cft-box">' +
      '<div style="padding:10px 12px 0"><button type="button" class="mm-back-btn" data-mm-back="1" aria-label="뒤로가기"><span class="arr" aria-hidden="true">←</span><span class="tx">뒤로가기</span></button></div>' +
      '<div class="cft-head">' +
        '<span class="cft-ic" aria-hidden="true">✈️🏨</span>' +
        '<div><h2>출장 항공 · 호텔 조회</h2><p>' + esc(cfg.company_name) + ' 출장 규정·한도에 맞춰 실시간 조회 → 예약·문의 → 월말 통합정산으로 이어집니다</p></div>' +
        '<button type="button" class="cft-close" data-cft="close" aria-label="닫기">✕</button>' +
      '</div>' +
      '<div class="cft-pol">' +
        '<span>✈️ 허용 캐빈 ' + esc(cabins) + (pol.businessExecOnly ? ' · 비즈니스 임원실만' : '') + '</span>' +
        (pol.hotelCap ? '<span>🏨 1박 상한 ' + won(pol.hotelCap) + '원</span>' : '') +
        (pol.approvalThreshold ? '<span>🧾 ' + won(pol.approvalThreshold) + '원 초과 시 팀장 승인</span>' : '') +
        '<span>💳 법인 후불 · 매월 ' + esc(pol.settleDay) + '일 월말 통합 정산</span>' +
      '</div>' +
      '<div class="cft-tabs" role="tablist">' +
        '<button type="button" class="cft-tab" data-cft="tab" data-tab="flight" role="tab">✈️ 항공 조회</button>' +
        '<button type="button" class="cft-tab" data-cft="tab" data-tab="hotel" role="tab">🏨 호텔 조회</button>' +
        '<span class="cft-settle">📅 법인 후불 정산 내역 — <a href="' + esc(cfAdminUrl()) + '" target="_blank" rel="noopener">기업 정산 리포트 ↗</a></span>' +
      '</div>' +
      '<div class="cft-body" id="cftBody"></div>' +
    '</div></div>';
  }
  function bindTravel(sec) {
    sec.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('[data-cft]') : null;
      if (!b) return;
      var a = b.getAttribute('data-cft');
      if (a === 'close') {
        if (window.MM_NAV && MM_NAV.currentKind && MM_NAV.currentKind() === 'corp-travel') { MM_NAV.back(); return; }
        TR.open = false; if (sec.parentNode) sec.parentNode.removeChild(sec); return;
      }
      if (a === 'tab') { TR.tab = b.getAttribute('data-tab') === 'hotel' ? 'hotel' : 'flight'; paintTravel(); return; }
      if (a === 'fl-inq') { var f = TR.flList[Number(b.getAttribute('data-i')) || 0]; if (f) askFromFlight(f); return; }
      if (a === 'fl-quote') { askFromQuery(); return; }
      if (a === 'ht-inq') { var h = TR.htList[Number(b.getAttribute('data-i')) || 0]; if (h) askFromHotel(h); return; }
    });
    sec.addEventListener('submit', function (e) {
      if (e.target && e.target.id === 'cftFlForm') { e.preventDefault(); runFlightSearch(); }
      else if (e.target && e.target.id === 'cftHtForm') { e.preventDefault(); runHotelSearch(); }
    });
  }
  function paintTravel() {
    var sec = document.getElementById('corpTravel'); if (!sec) return;
    Array.prototype.forEach.call(sec.querySelectorAll('.cft-tab'), function (b) { b.classList.toggle('on', b.getAttribute('data-tab') === TR.tab); });
    var body = document.getElementById('cftBody'); if (!body) return;
    body.innerHTML = TR.tab === 'hotel' ? hotelTabHTML() : flightTabHTML();
  }
  function flightTabHTML() {
    var pol = cfPolicy();
    var cabins = cfCabins();
    var curCab = (TR.flCab && cabins.indexOf(TR.flCab) >= 0) ? TR.flCab : cabins[0];
    var cabOpts = cabins.map(function (c) {
      var label = CABIN_KO[c] || c;
      if (c === 'business' && pol.businessExecOnly) label += ' · 임원실만';
      return '<option value="' + esc(c) + '"' + (c === curCab ? ' selected' : '') + '>' + esc(label) + '</option>';
    }).join('');
    var aps = CFT_APS.map(function (a) { return '<option value="' + esc(a[1]) + '" label="' + esc(a[0] + ' ' + a[1]) + '"></option>'; }).join('');
    var rows = '';
    if (TR.flBusy) rows = '<p class="cft-empty">⏳ 구글 플라이트에서 실시간 최저가를 찾고 있습니다… (10~20초)</p>';
    else if (TR.flErr) rows = '<p class="cft-empty" style="color:#A6402F">' + esc(TR.flErr) + '</p>';
    else if (TR.flList && TR.flList.length) rows = TR.flList.map(function (f, i) { return flightItemHTML(f, i); }).join('') +
      '<p class="cft-more" style="margin-top:10px"><button type="button" class="cft-b" data-cft="fl-quote">📋 이 조건으로 기업 맞춤 견적 · RFP 요청</button> <span>전체 결과와 최저 운임은 담당자가 견적으로 안내합니다</span></p>';
    else if (TR.flSum) rows = '<p class="cft-empty">해당 날짜의 항공편을 찾지 못했습니다. 날짜를 바꿔 보거나 출장 에약·문의로 남겨 주세요.</p>';
    return '<form id="cftFlForm" class="cft-grid" autocomplete="off">' +
      '<label>출발 공항<input id="cftFlFrom" list="cftAps" value="' + esc(TR.flFrom || 'ICN') + '" placeholder="도시·공항 (예: 서울, ICN)"></label>' +
      '<label>도착 공항<input id="cftFlTo" list="cftAps" value="' + esc(TR.flTo || 'NRT') + '" placeholder="예: 도쿄, NRT"></label>' +
      '<label>가는 날<input type="date" id="cftFlDate" min="' + cfToday(0) + '" value="' + esc(TR.flDate || cfToday(14)) + '"></label>' +
      '<label>오는 날<input type="date" id="cftFlRet" min="' + cfToday(0) + '" value="' + esc(TR.flRet || cfToday(17)) + '"></label>' +
      '<label>인원<select id="cftFlAd">' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return '<option value="' + n + '"' + (n === (Number(TR.flAd) || 1) ? ' selected' : '') + '>' + n + '명</option>'; }).join('') + '</select></label>' +
      '<label>좌석 등급<select id="cftFlCab">' + cabOpts + '</select></label>' +
      '<div class="cft-full"><button type="submit" class="btn btn-primary" style="height:42px;padding:0 18px">✈️ 실시간 항공 조회</button>' +
      '<span class="cft-note">출장 규정 캐빈만 선택 가능 · 결과마다 규정 배지</span></div>' +
      '<datalist id="cftAps">' + aps + '</datalist>' +
      '</form>' +
      '<div class="cft-res" id="cftFlRes">' + rows + '</div>';
  }
  function hotelTabHTML() {
    var pol = cfPolicy();
    var curCity = Number(TR.htCity) || 0;
    var opts = CFT_CITIES.map(function (c, i) { return '<option value="' + i + '"' + (i === curCity ? ' selected' : '') + '>' + esc(c[0]) + ' · ' + esc(c[1]) + '</option>'; }).join('');
    var rows = '';
    if (TR.htBusy) rows = '<p class="cft-empty">⏳ 실시간 호텔 요금을 조회하고 있습니다…</p>';
    else if (TR.htErr) rows = '<p class="cft-empty" style="color:#A6402F">' + esc(TR.htErr) + '</p>';
    else if (TR.htList && TR.htList.length) rows = (TR.htSum ? '<p class="cft-more">' + esc(TR.htSum) + '</p>' : '') + TR.htList.map(function (h, i) { return hotelItemHTML(h, i); }).join('');
    else if (TR.htSum) rows = '<p class="cft-empty">조건에 맞는 호텔이 없습니다 — 도시·날짜를 바꿔 보세요.</p>';
    return '<form id="cftHtForm" class="cft-grid" autocomplete="off">' +
      '<label>도시<select id="cftHtCity">' + opts + '</select></label>' +
      '<label>체크인<input type="date" id="cftHtIn" min="' + cfToday(0) + '" value="' + esc(TR.htIn || cfToday(14)) + '"></label>' +
      '<label>체크아웃<input type="date" id="cftHtOut" min="' + cfToday(1) + '" value="' + esc(TR.htOut || cfToday(16)) + '"></label>' +
      '<label>성인<select id="cftHtAd">' + [1, 2, 3, 4, 5, 6].map(function (n) { return '<option value="' + n + '"' + (n === (Number(TR.htAd) || 1) ? ' selected' : '') + '>' + n + '명</option>'; }).join('') + '</select></label>' +
      '<label>객실<select id="cftHtRooms">' + [1, 2, 3, 4].map(function (n) { return '<option value="' + n + '"' + (n === (Number(TR.htRooms) || 1) ? ' selected' : '') + '>' + n + '실</option>'; }).join('') + '</select></label>' +
      '<div class="cft-full"><button type="submit" class="btn btn-primary" style="height:42px;padding:0 18px">🏨 실시간 호텔 조회</button>' +
      '<span class="cft-note">' + (pol.hotelCap ? '1박 상한 ' + won(pol.hotelCap) + '원 기준으로 규정 배지 표시' : '실시간 원화 요금 · 세금 포함') + '</span></div>' +
      '</form>' +
      '<div class="cft-res" id="cftHtRes">' + rows + '</div>';
  }
  function flightItemHTML(f, i) {
    var price = Math.round(Number(f.per_adult || f.price || 0));
    var stops = Number(f.stops) || 0;
    var pol = cfPolicy();
    var cab = TR.flCab || cfCabins()[0];
    var flags = [];
    if (cab !== 'economy') {
      if (cfCabins().indexOf(cab) < 0) flags.push((CABIN_KO[cab] || cab) + ' 캐빈은 규정 외 — 팀장 승인 필요');
      else if (pol.businessExecOnly) flags.push((CABIN_KO[cab] || cab) + ' 캐빈은 임원실만 자동 승인 — 팀장 승인 필요');
    }
    if (Number(pol.approvalThreshold) > 0 && price > Number(pol.approvalThreshold)) flags.push('1인 ' + won(price) + '원 — 기준액 ' + won(pol.approvalThreshold) + '원 초과 · 팀장 승인 필요');
    var badge = flags.length
      ? '<span class="cf-badge warn" title="' + esc(flags.join(' / ')) + '">⚠️ ' + esc(flags[0]) + '</span>'
      : '<span class="cf-badge ok">✓ 출장 규정 이내 · 자동 승인</span>';
    var depT = String(f.depart || '').split(' ')[1] || String(f.depart || '');
    var arrT = String(f.arrive || '').split(' ')[1] || String(f.arrive || '');
    var dur = Number(f.duration_min || 0);
    var durTxt = dur ? Math.floor(dur / 60) + '시간 ' + (dur % 60) + '분' : '';
    return '<div class="cft-item">' +
      '<div class="cft-item-h"><b>' + esc(f.airline || '') + ' ' + esc((f.flight_numbers || []).join(' / ')) + '</b>' + badge +
      '<span class="price">' + (price > 0 ? won(price) + '원 <small>1인</small>' : '운임 확인') + '</span></div>' +
      '<small>' + esc(String(depT).slice(0, 5)) + ' → ' + esc(String(arrT).slice(0, 5)) + ' · ' + (stops ? stops + '회 경유' : '직항') + (durTxt ? ' · ' + durTxt : '') + ' · ' + esc(TR.flDate || '') + (TR.flRet ? ' ~ ' + esc(TR.flRet) : '') + ' · ' + esc(CABIN_KO[cab] || cab) + ' · ' + esc((TR.flQ && TR.flQ.from) || '') + '→' + esc((TR.flQ && TR.flQ.to) || '') + '</small>' +
      '<div class="cft-item-acts">' +
        '<button type="button" class="cft-b" data-cft="fl-inq" data-i="' + i + '">🧾 출장 예약 · 문의 접수</button>' +
      '</div></div>';
  }
  function hotelItemHTML(h, i) {
    var pol = cfPolicy();
    var nights = TR.htNights || 1;
    var perNight = Math.round((Number(h.price) || 0) / Math.max(1, nights));
    var flags = [];
    if (Number(pol.hotelCap) > 0 && perNight > Number(pol.hotelCap)) flags.push('1박 환산 ' + won(perNight) + '원 — 1박 상한 ' + won(pol.hotelCap) + '원 초과 · 팀장 승인 필요');
    if (Number(pol.approvalThreshold) > 0 && Number(h.price) > Number(pol.approvalThreshold)) flags.push('총 ' + won(h.price) + '원 — 기준액 ' + won(pol.approvalThreshold) + '원 초과 · 팀장 승인 필요');
    var badge = flags.length
      ? '<span class="cf-badge warn" title="' + esc(flags.join(' / ')) + '">⚠️ ' + esc(flags[0]) + '</span>'
      : '<span class="cf-badge ok">✓ 출장 규정 이내' + (pol.hotelCap ? ' · 1박 상한 이내' : '') + '</span>';
    var stars = h.stars ? '★'.repeat(Math.min(5, h.stars)) : '';
    return '<div class="cft-item">' +
      '<div class="cft-item-h"><b>' + esc(h.name || '') + '</b>' + (stars ? '<span class="cft-stars">' + stars + '</span>' : '') + badge +
      '<span class="price">' + won(h.price) + '원 <small>' + nights + '박 합계</small></span></div>' +
      '<small>1박 ' + won(perNight) + '원 · ' + (h.taxesIncluded === false ? '세금 별도' : '세금 포함') + ' · ' + (h.refundable === 'RFN' ? '무료 취소' : (h.refundable ? '환불 불가' : '취소 규정 확인')) + (h.board ? ' · ' + esc(h.board) : '') + (h.rating ? ' · 평점 ' + Number(h.rating).toFixed(1) : '') + (h.address ? ' · ' + esc(h.address) : '') + '</small>' +
      '<div class="cft-item-acts">' +
        '<button type="button" class="cft-b" data-cft="ht-inq" data-i="' + i + '">🧾 출장 예약 · 문의 접수</button>' +
      '</div></div>';
  }
  function resolveAp(v) {
    var raw = String(v || '').trim();
    if (!raw) return '';
    if (/^[A-Za-z]{3}$/.test(raw)) return raw.toUpperCase();
    if (typeof window.flResolve === 'function') { var c = window.flResolve(raw, ''); if (c) return c; }
    var m = /([A-Z]{3})\s*$/.exec(raw.toUpperCase());
    return m ? m[1] : '';
  }
  function diffNights(a, b) {
    var d1 = Date.parse(String(a || '').replace(/-/g, '/')), d2 = Date.parse(String(b || '').replace(/-/g, '/'));
    if (isNaN(d1) || isNaN(d2)) return 1;
    return Math.max(1, Math.round((d2 - d1) / 86400000));
  }
  function runFlightSearch() {
    var ffrom = document.getElementById('cftFlFrom'), fto = document.getElementById('cftFlTo');
    var from = resolveAp(ffrom ? ffrom.value : '');
    var to = resolveAp(fto ? fto.value : '');
    var date = document.getElementById('cftFlDate').value;
    var ret = document.getElementById('cftFlRet').value;
    var ad = Number(document.getElementById('cftFlAd').value) || 1;
    var cab = document.getElementById('cftFlCab').value || 'economy';
    TR.flFrom = ffrom ? ffrom.value : TR.flFrom;
    TR.flTo = fto ? fto.value : TR.flTo;
    TR.flDate = date; TR.flRet = (ret && ret >= date) ? ret : ''; TR.flAd = ad; TR.flCab = cab;
    if (!from || !to) { TR.flErr = '출발·도착 공항을 선택하거나 3자리 공항코드(예: ICN)를 입력해 주세요.'; TR.flList = []; TR.flSum = null; paintTravel(); return; }
    if (from === to) { TR.flErr = '출발과 도착 공항이 같습니다.'; TR.flList = []; TR.flSum = null; paintTravel(); return; }
    if (ffrom) ffrom.value = from;
    if (fto) fto.value = to;
    TR.flBusy = true; TR.flErr = ''; TR.flList = []; TR.flSum = null;
    paintTravel();
    var q = ['departure_id=' + encodeURIComponent(from), 'arrival_id=' + encodeURIComponent(to), 'outbound_date=' + encodeURIComponent(date),
      'adults=' + ad, 'currency=KRW', 'hl=ko'];
    if (TR.flRet) q.push('return_date=' + encodeURIComponent(TR.flRet));
    if (window.FL_CABIN && window.FL_CABIN[cab]) q.push('travel_class=' + window.FL_CABIN[cab]);
    TR.flQ = { from: from, to: to, date: date, ret: TR.flRet, ad: ad, cab: cab };
    fetch(CF_WORKER + '/api/flights?' + q.join('&'), { cache: 'no-store' })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok || !j || !j.ok) throw new Error((j && j.error) || ('HTTP ' + r.status)); return j; }); })
      .then(function (d) {
        TR.flBusy = false;
        var rows = (d.best || []).concat(d.other || []);
        var seen = {}, out = [];
        rows.forEach(function (f) { var k = ((f.flight_numbers || []).join('/')) + '|' + (f.depart || ''); if (!seen[k]) { seen[k] = 1; out.push(f); } });
        TR.flList = out.slice(0, 10);
        TR.flSum = TR.flQ;
        paintTravel();
      })
      .catch(function (err) {
        TR.flBusy = false;
        TR.flErr = '지금 실시간 항공 조회가 잠시 지연되고 있어요. 잠시 후 다시 시도하거나 문의로 남겨 주세요.';
        paintTravel();
      });
  }
  function runHotelSearch() {
    var idx = Number(document.getElementById('cftHtCity').value) || 0;
    var city = CFT_CITIES[idx] || CFT_CITIES[0];
    var cin = document.getElementById('cftHtIn').value;
    var cout = document.getElementById('cftHtOut').value;
    var ad = Number(document.getElementById('cftHtAd').value) || 1;
    var rooms = Number(document.getElementById('cftHtRooms').value) || 1;
    TR.htCity = idx; TR.htIn = cin; TR.htOut = cout; TR.htAd = ad; TR.htRooms = rooms;
    if (!cin) { cin = cfToday(14); TR.htIn = cin; }
    if (!cout || cout <= cin) {
      var d = new Date(cin.replace(/-/g, '/'));
      d.setDate(d.getDate() + 2);
      cout = d.getFullYear() + '-' + cfP2(d.getMonth() + 1) + '-' + cfP2(d.getDate());
      TR.htOut = cout;
    }
    TR.htBusy = true; TR.htErr = ''; TR.htList = []; TR.htSum = ''; TR.htNights = diffNights(cin, cout);
    paintTravel();
    var q = '?city=' + encodeURIComponent(city[1]) + '&country=' + encodeURIComponent(city[2]) +
      '&checkin=' + encodeURIComponent(cin) + '&checkout=' + encodeURIComponent(cout) +
      '&adults=' + ad + '&rooms=' + rooms + '&currency=KRW&lang=ko';
    TR.htQ = { city: city, cin: cin, cout: cout, ad: ad, rooms: rooms };
    fetch(CF_WORKER + '/api/hotels/search' + q, { cache: 'no-store' })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok || !j || !j.ok) throw new Error((j && j.error) || ('HTTP ' + r.status)); return j; }); })
      .then(function (d) {
        TR.htBusy = false;
        var items = (d.items || []).filter(function (x) { return x && x.price; }).slice().sort(function (a, b) { return a.price - b.price; });
        TR.htList = items.slice(0, 12);
        TR.htNights = d.nights || TR.htNights;
        TR.htSum = '🏨 ' + city[0] + ' · ' + cin + ' ~ ' + cout + ' (' + TR.htNights + '박) · 성인 ' + ad + '명 · ' + items.length + '곳 — 가격 낮은 순';
        paintTravel();
      })
      .catch(function (err) {
        TR.htBusy = false;
        TR.htErr = '지금 실시간 호텔 조회가 잠시 지연되고 있어요. 잠시 후 다시 시도해 주세요.';
        paintTravel();
      });
  }
  function askFromFlight(f) {
    var q = TR.flQ || {}; var cab = q.cab || 'economy';
    var price = Math.round(Number(f.per_adult || f.price || 0));
    var domestic = cfKrCode(q.from) && cfKrCode(q.to);
    var msg = '[출장 항공 조회]\n' +
      '노선: ' + (q.from || '') + ' → ' + (q.to || '') + (q.ret ? ' (왕복 ' + q.date + ' ~ ' + q.ret + ')' : ' (편도 ' + q.date + ')') + '\n' +
      '항공편: ' + (f.airline || '') + ' ' + (f.flight_numbers || []).join(' / ') + ' · ' + ((f.depart || '') + ' → ' + (f.arrive || '')) + '\n' +
      '운임: ' + (price > 0 ? won(price) + '원 (1인)' : '운임 확인') + ' · 좌석 ' + (CABIN_KO[cab] || cab) + ' · ' + (q.ad || 1) + '명';
    quoteSheet({ mode: domestic ? 'in' : 'out', kind: '출장', msg: msg, dest: '' });
  }
  function askFromQuery() {
    var q = TR.flQ || {}; var cab = q.cab || 'economy';
    var msg = '[출장 항공 조회]\n' +
      '노선: ' + (q.from || '') + ' → ' + (q.to || '') + (q.ret ? ' (왕복 ' + q.date + ' ~ ' + q.ret + ')' : ' (편도 ' + q.date + ')') + '\n' +
      '조회 결과 ' + ((TR.flList || []).length) + '편 기준 · 좌석 ' + (CABIN_KO[cab] || cab) + ' · ' + (q.ad || 1) + '명\n' +
      '요청: 전체 결과 기준 최저 운임 · 발권 가능 여부를 기업 맞춤 견적으로 안내 (RFP 상담)';
    var domestic = cfKrCode(q.from) && cfKrCode(q.to);
    quoteSheet({ mode: domestic ? 'in' : 'out', kind: '출장', msg: msg, dest: '' });
  }
  function askFromHotel(h) {
    var q = TR.htQ || {}; var nights = TR.htNights || 1;
    var perNight = Math.round((Number(h.price) || 0) / Math.max(1, nights));
    var country = q.city ? q.city[2] : 'KR';
    var msg = '[출장 호텔 조회]\n' +
      '호텔: ' + (h.name || '') + (h.stars ? ' (' + h.stars + '성급)' : '') + '\n' +
      '일정: ' + (q.cin || TR.htIn || '') + ' ~ ' + (q.cout || TR.htOut || '') + ' (' + nights + '박) · 성인 ' + (q.ad || TR.htAd || 1) + '명 · ' + (q.rooms || TR.htRooms || 1) + '실\n' +
      '요금: 1박 ' + won(perNight) + '원 · 합계 ' + won(h.price) + '원 (' + (h.taxesIncluded === false ? '세금 별도' : '세금 포함') + ')';
    quoteSheet({ mode: country === 'KR' ? 'in' : 'out', kind: '출장', msg: msg, dest: q.city ? q.city[0] : '' });
  }

  /* ------------------------------------------------------------ ③ 📋 국내 · 해외 맞춤 견적 요청 */
  function quoteSheet(opt) {
    var cfg = CORP.cfg; if (!cfg) return;
    opt = opt || {};
    if (window.MM_NAV && MM_NAV.enter) MM_NAV.enter({ k: 'corp-quote', opt: opt });
    var pol = cfPolicy();
    var sess = readJson(LS_SESSION) || null;
    var mode = opt.mode === 'out' ? 'out' : 'in';
    var kinds = ['출장 (비즈니스 출장)', '워크숍 · 연수', '바이어 의전 · 방문', '인센티브 · 포상', '단체 교육 · 견학', '골프 · 레저', '비자 · 전자입국 대행', '여행 바우처 · 선택적 복지', '임직원 허니문 · 결혼 축하 복지', '기타'];
    var kind = '출장 (비즈니스 출장)';
    if (opt.kind) { for (var i = 0; i < kinds.length; i++) if (kinds[i].indexOf(String(opt.kind).slice(0, 2)) === 0) { kind = kinds[i]; break; } }
    var deps = (cfg.departments || []).map(function (d) { return '<option value="' + esc(d) + '">' + esc(d) + '</option>'; }).join('');
    var domChips = ['서울', '제주', '부산', '경주', '강원', '여수'];
    var ovsChips = ['다낭', '도쿄', '오사카', '방콕', '상하이', '싱가포르', '파리', '시드니'];
    function chips(arr) { return arr.map(function (c) { return '<button type="button" class="cfl-chip" data-cfq-dest="' + esc(c) + '">' + esc(c) + '</button>'; }).join(''); }
    var html = '<button class="close" data-act="close-sheet" aria-label="닫기">✕</button>' +
      '<div class="body cfl-sheet" style="padding-top:20px">' +
      '<div class="cf-interp-hd"><span class="cf-interp-ic" aria-hidden="true">📋</span><div>' +
      '<h3 style="margin:0">국내 · 해외 맞춤 견적 요청</h3>' +
      '<p class="note" style="margin:2px 0 0"><b>' + esc(cfg.company_name) + '</b> · <code>' + esc(dcode(cfg)) + '</code> — 출장·워크숍·바이어 의전 등 기업 맞춤 견적을 받아 보세요</p>' +
      (opt.event ? '<div class="cfq-ev">⛳ ' + esc(opt.event) + '</div>' : '') + '</div></div>' +
      '<form id="cfqForm" autocomplete="off">' +
      '<input type="hidden" name="mode" id="cfqModeV" value="' + mode + '">' +
      '<input type="hidden" name="event" id="cfqEvent" value="' + esc(opt.event || '') + '">' +
      '<div class="cfq-seg" role="group" aria-label="' + esc(tl('국내 · 해외')) + '">' +
        '<button type="button" class="cfq-seg-b' + (mode === 'in' ? ' on' : '') + '" data-cfq-mode="in">🇰🇷 국내 (인바운드)</button>' +
        '<button type="button" class="cfq-seg-b' + (mode === 'out' ? ' on' : '') + '" data-cfq-mode="out">✈️ 해외 (아웃바운드)</button>' +
      '</div>' +
      /* ✈️ Global Fare · 🛂 비자 대행 — 2026-12-26 */
      '<div class="cfq-opt" role="group" aria-label="' + esc(tl('특별 요청')) + '">' +
        '<label class="cfq-ck"><input type="checkbox" id="cfqVisa" name="visa"' + (opt.visa ? ' checked' : '') + '><span>' + esc(tl('🛂 비자 대행 요청 (전자입국 · 비자 포함)')) + '</span></label>' +
        '<div class="cfq-sub" id="cfqVisaRow"' + (opt.visa ? '' : ' hidden') + '>' +
          '<div class="cfl-row"><label for="cfqVisaType">' + esc(tl('비자 종류')) + '</label><select id="cfqVisaType" name="visa_type">' +
            ['K-ETA', 'ESTA', '중국 비자', '일본 비자', '동남아 비자', '유럽 비자', '기타'].map(function (v) { return '<option value="' + esc(v) + '"' + (String(opt.visaType || '') === v ? ' selected' : '') + '>' + esc(tl(v)) + '</option>'; }).join('') +
          '</select></div>' +
        '</div>' +
        '<label class="cfq-ck"><input type="checkbox" id="cfqGf" name="global_fare"' + (opt.globalFare ? ' checked' : '') + '><span>' + esc(tl('✈️ 해외 출발 항공권 (Global Fare · 해외 지사·현장 근무자 출발)')) + '</span></label>' +
        '<div class="cfq-sub" id="cfqGfRow"' + (opt.globalFare ? '' : ' hidden') + '>' +
          '<div class="cf-two">' +
            '<div class="cfl-row"><label for="cfqGfFrom">' + esc(tl('출발 도시 (해외)')) + '</label><input id="cfqGfFrom" name="gf_from" maxlength="40" placeholder="' + esc(tl('예: 로스앤젤레스')) + '" value="' + esc(opt.gfFrom || '') + '"></div>' +
            '<div class="cfl-row"><label for="cfqGfTo">' + esc(tl('도착 도시')) + '</label><input id="cfqGfTo" name="gf_to" maxlength="40" placeholder="' + esc(tl('예: 서울 · 인천')) + '" value="' + esc(opt.gfTo || '') + '"></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="cfl-row"><label for="cfqKind">견적 유형</label><select id="cfqKind" name="kind">' + kinds.map(function (k) { return '<option value="' + esc(k) + '"' + (k === kind ? ' selected' : '') + '>' + esc(k) + '</option>'; }).join('') + '</select></div>' +
      '<div class="cfl-row"><label for="cfqDest">여행지 · 도시</label><input id="cfqDest" name="dest" maxlength="60" placeholder="' + esc(tl('예: 서울 · 제주 / 다낭 · 도쿄')) + '" value="' + esc(opt.dest || '') + '"></div>' +
      '<div class="cfl-chips" id="cfqDestChips">' + chips(mode === 'in' ? domChips : ovsChips) + '</div>' +
      '<div class="cf-two">' +
        '<div class="cfl-row"><label for="cfqDate">출발일 <span class="opt">(선택)</span></label><input id="cfqDate" name="date" type="date" min="' + cfToday(0) + '"></div>' +
        '<div class="cfl-row"><label for="cfqDur">기간</label><select id="cfqDur" name="dur">' + ['당일', '1박 2일', '2박 3일', '3박 4일', '4박 5일', '5박 이상', '일정 협의'].map(function (d) { return '<option' + (opt.dur && d === opt.dur ? ' selected' : '') + '>' + d + '</option>'; }).join('') + '</select></div>' +
      '</div>' +
      '<div class="cf-two">' +
        '<div class="cfl-row"><label for="cfqPax">인원</label><input id="cfqPax" name="pax" type="number" inputmode="numeric" min="1" max="2000" value="' + esc(String(opt.pax || 10)) + '"></div>' +
        '<div class="cfl-row"><label for="cfqBudget">1인 예산 <span class="opt">(선택)</span></label><input id="cfqBudget" name="budget" maxlength="30" placeholder="' + esc(tl('예: 1인 150만원')) + '"></div>' +
      '</div>' +
      '<div class="cfl-row"><label for="cfqMsg">요청 내용</label><textarea id="cfqMsg" name="msg" rows="3" maxlength="900" placeholder="' + esc(tl('예: 3월 워크숍 40명, 5성급 2박 3일, 회의실·골프 포함 견적 부탁드립니다.')) + '">' + esc(opt.msg || '') + '</textarea></div>' +
      '<div class="cf-two">' +
        '<div class="cfl-row"><label for="cfqDept">부서</label><select id="cfqDept" name="dept">' + deps + '</select></div>' +
        '<div class="cfl-row"><label for="cfqName">담당자 이름</label><input id="cfqName" name="name" maxlength="40" placeholder="예: 김민수 과장" required></div>' +
      '</div>' +
      '<div class="cf-two">' +
        '<div class="cfl-row"><label for="cfqPhone">연락처</label><input id="cfqPhone" name="phone" maxlength="30" inputmode="tel" placeholder="010-0000-0000"></div>' +
        '<div class="cfl-row"><label for="cfqEmail">사내 이메일</label><input id="cfqEmail" name="email" type="email" maxlength="80" placeholder="name@company.com" value="' + esc((sess && sess.email) || '') + '"></div>' +
      '</div>' +
      '<div class="cfl-row"><label for="cfqPay">결제 희망</label><select id="cfqPay" name="pay">' +
        '<option value="corp">법인 후불 (매월 ' + esc(pol.settleDay) + '일 월말 통합 정산)</option>' +
        '<option value="points">임직원 복지포인트 (회사 ' + esc(pol.welfarePct) + '% 지원)</option>' +
        '<option value="card">법인카드</option>' +
        '<option value="talk">협의</option></select></div>' +
      '<label class="ag-ck cfq-agree"><input type="checkbox" id="cfqAgree" name="privacy_agree"><span class="ag-tx"><b>[필수] 개인정보 수집·이용에 동의합니다</b><a href="/privacy.html" target="_blank" rel="noopener">개인정보처리방침 보기 →</a></span></label>' +
      '<p class="cfl-err" id="cfqErr" role="alert"></p>' +
      '<button class="btn btn-primary btn-full" type="submit">📋 견적 요청 보내기</button>' +
      '<p class="note" style="margin-top:6px">접수된 요청은 <b>' + esc(dcode(cfg)) + '</b> 코드로 멤버스투어 담당자에게 전달되고, 법인 후불은 월말 통합 정산에 합산됩니다.</p>' +
      '</form></div>';
    if (typeof window.showSheet === 'function') window.showSheet(html);
    var f = document.getElementById('cfqForm');
    if (!f) return;
    f.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('[data-cfq-mode],[data-cfq-dest]') : null;
      if (!b) return;
      if (b.hasAttribute('data-cfq-mode')) {
        var md = b.getAttribute('data-cfq-mode') === 'out' ? 'out' : 'in';
        document.getElementById('cfqModeV').value = md;
        Array.prototype.forEach.call(f.querySelectorAll('[data-cfq-mode]'), function (x) { x.classList.toggle('on', x === b); });
        var box = document.getElementById('cfqDestChips');
        if (box) box.innerHTML = chips(md === 'in' ? domChips : ovsChips);
      } else if (b.hasAttribute('data-cfq-dest')) {
        var di = document.getElementById('cfqDest');
        if (di) di.value = b.getAttribute('data-cfq-dest');
      }
    });
    f.addEventListener('change', function (e) {
      var t = e.target; if (!t || !t.id) return;
      if (t.id === 'cfqVisa') { var vr = document.getElementById('cfqVisaRow'); if (vr) vr.hidden = !t.checked; }
      if (t.id === 'cfqGf') { var gr = document.getElementById('cfqGfRow'); if (gr) gr.hidden = !t.checked; }
    });
    f.addEventListener('submit', function (e) { e.preventDefault(); submitQuote(f); });
  }

  function submitQuote(f) {
    var cfg = CORP.cfg; if (!cfg) return;
    if (f._mmBusy) return;   /* 🛡️ 중복 제출 잠금 (2026-12-25) */
    var err = document.getElementById('cfqErr'); if (err) err.textContent = '';
    var g = function (id) { var el = document.getElementById(id); return el ? String(el.value || '').trim() : ''; };
    var mode = g('cfqModeV') === 'out' ? 'out' : 'in';
    var kind = g('cfqKind'), dest = g('cfqDest'), date = g('cfqDate'), dur = g('cfqDur') || '일정 협의', pax = g('cfqPax') || '1', budget = g('cfqBudget'), msg = g('cfqMsg');
    var dept = g('cfqDept'), name = g('cfqName'), phone = g('cfqPhone'), email = g('cfqEmail'), pay = g('cfqPay') || 'corp', evt = g('cfqEvent');
    var vEl = document.getElementById('cfqVisa'), gEl = document.getElementById('cfqGf');
    var visa = !!(vEl && vEl.checked), globalFare = !!(gEl && gEl.checked);
    var visaType = g('cfqVisaType') || 'K-ETA', gfFrom = g('cfqGfFrom'), gfTo = g('cfqGfTo');
    if (!name) { if (err) err.textContent = tl('담당자 이름을 입력해 주세요.'); return; }
    if (!dest && !msg && !globalFare) { if (err) err.textContent = tl('여행지나 요청 내용을 적어 주세요.'); return; }
    if (globalFare && (!gfFrom || !gfTo)) { if (err) err.textContent = tl('해외 출발 도시와 도착 도시를 입력해 주세요.'); return; }
    var agq = f.querySelector('input[name=privacy_agree]');
    if (!agq || !agq.checked) { if (err) err.textContent = tl('개인정보 수집·이용 동의를 확인해 주세요.'); if (agq) try { agq.focus(); } catch (e0) { } return; }
    var pol = cfPolicy();
    var payLabel = pay === 'corp' ? ('법인 후불 (매월 ' + pol.settleDay + '일 월말 통합 정산)') : pay === 'points' ? ('임직원 복지포인트 (회사 ' + pol.welfarePct + '% 지원)') : pay === 'card' ? '법인카드' : '협의';
    var crid = f.dataset.crid || (f.dataset.crid = (typeof window.MM_UUID === 'function' ? window.MM_UUID() : ('cq-' + Date.now() + '-' + Math.random().toString(16).slice(2, 10))));
    var meta = {
      corp_code: cfg.corp_code, company_name: cfg.company_name, dept: dept, requester: name, email: email,
      kind: 'corp_quote', mode: mode, quote_type: kind, dest: dest, date: date, dur: dur, pax: Number(pax) || 1,
      budget: budget, pay: pay, golf_event: evt || '', client_request_id: crid, at: new Date().toISOString(),
      visa: visa, visa_type: visa ? visaType : '', global_fare: globalFare, gf_from: globalFare ? gfFrom : '', gf_to: globalFare ? gfTo : ''
    };
    var lines = [];
    lines.push('[' + (mode === 'in' ? '국내' : '해외') + ' 기업 맞춤 견적] ' + kind);
    lines.push('회사: ' + cfg.company_name + ' (' + cfg.corp_code + ')');
    lines.push('구분: ' + (mode === 'in' ? '국내(인바운드)' : '해외(아웃바운드)') + ' · 유형: ' + kind + (evt ? ' · 행사: ' + evt : ''));
    if (dest) lines.push('여행지: ' + dest);
    if (visa) lines.push('비자 대행: ' + visaType);
    if (globalFare) lines.push('해외 출발 항공권(Global Fare): ' + gfFrom + ' → ' + gfTo);
    if (date) lines.push('출발일: ' + date);
    lines.push('기간: ' + dur + ' · 인원: ' + (Number(pax) || 1) + '명' + (budget ? ' · 1인 예산: ' + budget : ''));
    lines.push('결제 희망: ' + payLabel);
    lines.push('[개인정보 수집·이용 동의] 예');
    if (dept) lines.push('부서: ' + dept + ' · 담당자: ' + name + (phone ? ' · ' + phone : '') + (email ? ' · ' + email : ''));
    if (msg) lines.push('요청 내용:\n' + msg);
    lines.push('[요청ID] ' + crid);
    lines.push('[CORP_META] ' + JSON.stringify(meta));
    var message = lines.join('\n');
    var payload = { kind: 'general', name: name, phone: phone, email: email, message: message, lang: 'ko', status: 'new', site: 'mantoman' };
    function localSave() {
      try {
        var arr = JSON.parse(localStorage.getItem('mm_inquiries_local') || '[]');
        arr.unshift(payload); localStorage.setItem('mm_inquiries_local', JSON.stringify(arr.slice(0, 30)));
      } catch (e) { }
    }
    function done() {
      var html = '<button class="close" data-act="close-sheet" aria-label="닫기">✕</button>' +
        '<div class="body" style="padding-top:22px">' +
        '<div class="ok-box"><b>📋 기업 맞춤 견적 요청이 접수되었습니다</b><p class="note" style="color:var(--ink2);margin-top:6px">' + esc(cfg.company_name) + ' · ' + esc(dcode(cfg)) + ' 코드로 담당자에게 전달됩니다. 영업시간 30분 안에 연락드립니다.</p></div>' +
        '<div class="cf-recap"><small>' + esc((mode === 'in' ? '🇰🇷 국내' : '✈️ 해외') + ' · ' + kind + ' · ' + (dest || (globalFare ? (gfFrom + ' → ' + gfTo) : '여행지 미정')) + ' · ' + dur + ' · ' + (Number(pax) || 1) + '명' + (visa ? ' · 🛂 ' + visaType : '') + (globalFare ? ' · ✈️ Global Fare' : '')) + '</small>' +
        '<small>💳 ' + esc(payLabel) + (pay === 'corp' ? ' — 담당자 확정 후 월말 통합 정산에 자동 합산됩니다.' : '') + '</small></div>' +
        '<a class="btn btn-line btn-full" href="/talk.html">💬 Mtalk으로 상담</a>' +
        '<a class="btn btn-line btn-full" href="https://pf.kakao.com/_Uxjjen" target="_blank" rel="noopener">💛 카카오톡 채널로 상담</a></div>';
      if (typeof window.showSheet === 'function') window.showSheet(html);
    }
    var btn = f.querySelector('button[type=submit]');
    function qBusy(on) {
      f._mmBusy = on;
      if (!btn) return;
      if (on) {
        if (!btn.dataset.mmLabel) btn.dataset.mmLabel = btn.innerHTML;
        btn.disabled = true; btn.setAttribute('aria-busy', 'true');
        btn.innerHTML = '<span class="mm-spin" aria-hidden="true"></span> 접수 중…';
      } else {
        btn.disabled = false; btn.removeAttribute('aria-busy');
        if (btn.dataset.mmLabel) { btn.innerHTML = btn.dataset.mmLabel; delete btn.dataset.mmLabel; }
      }
    }
    function fail(e) {
      qBusy(false);
      localSave();   /* 실패해도 적은 내용은 이 기기에 보관 */
      if (err) err.textContent = '접수하지 못했습니다. 통신 오류로 서버에 저장되지 않았습니다. 입력하신 내용은 그대로 남아 있으니 다시 시도해 주세요. 계속 문제가 있으면 070-7547-5947 · memberstour@kakao.com 으로 연락해 주세요.';
      try { if (window.MM_LOG_ERROR) window.MM_LOG_ERROR('corp_quote_submit_fail', { message: (e && e.message) || String(e || 'network error'), client_request_id: crid, corp_code: cfg.corp_code, step: 'inquiries.insert' }); } catch (eL) { }
      try { if (err && err.scrollIntoView) err.scrollIntoView({ block: 'center' }); } catch (eS) { }
    }
    qBusy(true);
    try {
      if (typeof window.sbFetch === 'function' && typeof window.sbOn === 'function' && window.sbOn()) {
        window.sbFetch('inquiries', { method: 'POST', body: payload, headers: { 'Prefer': 'return=minimal' } })
          .then(function () { try { if (window.MTA_NOTIFY && window.MTA_NOTIFY.send) window.MTA_NOTIFY.send('inquiry', payload, { site: 'mantoman' }); } catch (e2) { } f._mmBusy = false; done(); })
          .catch(fail);
      } else { fail(new Error('supabase not configured')); }
    } catch (e) { fail(e); }
  }

  /* ------------------------------------------------------------ ④ 🧳 전체 상품 고르기 */
  function productsSheet() {
    var cfg = CORP.cfg; if (!cfg) return;
    if (window.MM_NAV && MM_NAV.enter) MM_NAV.enter({ k: 'corp-products' });
    var html = '<button class="close" data-act="close-sheet" aria-label="닫기">✕</button>' +
      '<div class="body cfl-sheet" style="padding-top:20px">' +
      '<div class="cf-interp-hd"><span class="cf-interp-ic" aria-hidden="true">🧳</span><div>' +
      '<h3 style="margin:0">전체 상품 고르기</h3>' +
      '<p class="note" style="margin:2px 0 0"><b>' + esc(cfg.company_name) + '</b> 이 원하는 맨투맨 국내·해외 상품을 골라 <code>' + esc(dcode(cfg)) + '</code> 코드로 신청·정산까지 연결합니다.</p></div></div>' +
      '<div class="cfp-btns">' +
        '<button type="button" class="btn btn-primary btn-full" data-cfp="in">🇰🇷 국내(인바운드) 상품 보기</button>' +
        '<button type="button" class="btn btn-primary btn-full" data-cfp="out">✈️ 해외(아웃바운드) 상품 보기</button>' +
        '<button type="button" class="btn btn-line btn-full" data-cfp="travel">✈️🏨 출장 항공 · 호텔 조회 바로가기</button>' +
      '</div>' +
      '<ul class="cf-guide">' +
      '<li>상품 카드에 <b>✓ 출장 규정 이내 · 자동 승인 / ⚠️ 팀장 승인 필요</b> 배지가 함께 표시됩니다</li>' +
      '<li>상품을 누르면 상세 → 예약 폼에 <b>부서 · 사번 · 결제수단(법인 후불 · 복지포인트 · 법인카드) · 항공 캐빈</b>이 자동으로 붙습니다</li>' +
      '<li>예약은 <b>' + esc(dcode(cfg)) + '</b> 코드와 <code>[CORP_META]</code>로 저장되어 기업 승인 큐 · <b>월말 통합 정산</b>에 자동 합산됩니다</li>' +
      '</ul></div>';
    if (typeof window.showSheet === 'function') window.showSheet(html);
    var box = document.querySelector('#sheet [data-cfp]');
    box = box ? box.closest('.body') : null;
    if (!box) return;
    box.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('[data-cfp]') : null;
      if (!b) return;
      var k = b.getAttribute('data-cfp');
      if (typeof window.closeSheet === 'function') window.closeSheet();
      if (k === 'travel') { travelShow('flight'); return; }
      setTimeout(function () {
        try {
          if (typeof window.setScope === 'function') window.setScope(k === 'out' ? 'out' : 'in');
          if (typeof window.mmGoProducts === 'function') window.mmGoProducts();
        } catch (err) { }
      }, 240);
    });
  }

  /* ------------------------------------------------------------ ⛳ 기업 골프 · 비즈니스 라운딩 (2026-12-21 · 2026-12-22 깔끔 업그레이드)
     기업 담당자가 임원·VIP 라운딩, 부서·워크숍·고객사 단체, 사내 골프대회를
     깔끔한 히어로 + 기업 맞춤 특전 3종 + 1분 간편 견적(실DB inquiries) + FAQ 로 한 번에 요청합니다.
     · 접수: Supabase inquiries — kind='general' · [CORP_META] · agent_code=기업코드 (기존 기업 맞춤 견적과 같은 경로)
     · 회사명·기업코드(cfg.company_name · cfg.corp_code)는 자동으로 채워집니다. */
  var CORP_GOLF_OPTS = [
    { k: 'dom', ic: '🇰🇷', t: '국내 비즈니스 골프', s: '제주·평창·태안·여수 — 국내 명문 코스 비즈니스 라운딩', type: 'biz', region: 'dom', pax: 4,
      memo: '국내 비즈니스 골프 라운딩 견적 문의입니다. 인원·코스·출발일을 조정해 주세요.' },
    { k: 'ovs', ic: '🌏', t: '해외 비즈니스 골프', s: '해구·방콕·호치민·다낭·가고시마·하문·괌', type: 'biz', region: 'ovs', pax: 4,
      memo: '해외 비즈니스 골프 라운딩 견적 문의입니다. 인원·코스·출발일을 조정해 주세요.' },
    { k: 'exec', ic: '👔', t: '임원 라운딩', s: '임원·VIP 동반 — 조용한 명문 코스 · 전용 차량 · 식사', type: 'exec', region: 'any', pax: 4,
      memo: '임원 라운딩 견적 문의입니다. 조용한 명문 코스와 전용 차량·식사 포함으로 부탁드립니다.' },
    { k: 'event', ic: '🏆', t: '사내 골프대회', s: '전사·부서 골프대회 — 시상 · 식사 · 차량 · 기념품', type: 'event', region: 'dom', pax: 40,
      memo: '사내 골프대회 견적 문의입니다. 인원·코스·식사·시상·차량을 함께 구성해 주세요.' },
    { k: 'park', ic: '🏌️', t: '파크골프 단체·사내 대회', s: '동호회·시니어·사내 파크골프 대회', type: 'park', region: 'dom', pax: 20,
      memo: '파크골프 단체·사내 대회 견적 문의입니다. 인원·코스·식사·차량을 함께 구성해 주세요.' }
  ];
  var CG_TYPES = [
    { k: 'exec', t: '임원·VIP 라운딩' },
    { k: 'group', t: '부서·워크숍·고객사 단체' },
    { k: 'event', t: '사내 골프대회' },
    { k: 'biz', t: '비즈니스 라운딩' },
    { k: 'park', t: '파크골프 단체·대회' }
  ];
  var CG_REGS = [{ k: 'dom', t: '국내', ic: '🇰🇷' }, { k: 'ovs', t: '해외', ic: '🌏' }, { k: 'any', t: '아직 미정', ic: '🗺️' }];
  var CG_CHS = [{ k: 'phone', t: '전화', ic: '📞' }, { k: 'email', t: '이메일', ic: '✉️' }, { k: 'kakao', t: '카톡', ic: '💬' }];
  var CG = { type: 'biz', region: 'any', pax: '4', paxAuto: true, month: '', name: '', dept: '', ch: 'phone', contact: '', memo: '', busy: false, done: null };

  function cgTypeLabel(k) { for (var i = 0; i < CG_TYPES.length; i++) if (CG_TYPES[i].k === k) return CG_TYPES[i].t; return CG_TYPES[3].t; }
  function cgRegLabel(k) { for (var i = 0; i < CG_REGS.length; i++) if (CG_REGS[i].k === k) return CG_REGS[i].t; return '아직 미정'; }
  function cgChLabel(k) { for (var i = 0; i < CG_CHS.length; i++) if (CG_CHS[i].k === k) return CG_CHS[i].t; return '전화'; }
  function cgReset() {
    CG.type = 'biz'; CG.region = 'any'; CG.pax = '4'; CG.paxAuto = true; CG.month = '';
    CG.name = ''; CG.dept = ''; CG.ch = 'phone'; CG.contact = ''; CG.memo = ''; CG.busy = false; CG.done = null;
  }
  function cgMonthOptions() {
    var out = '<option value="">선택해 주세요</option><option value="asap"' + (CG.month === 'asap' ? ' selected' : '') + '>빠른 시일 내 (1개월 이내)</option>';
    var d = new Date(); d.setDate(1);
    for (var i = 0; i < 12; i++) {
      var y = d.getFullYear(), m = d.getMonth() + 1, val = y + '-' + ('0' + m).slice(-2);
      out += '<option value="' + val + '"' + (CG.month === val ? ' selected' : '') + '>' + y + '년 ' + m + '월</option>';
      d.setMonth(d.getMonth() + 1);
    }
    return out;
  }
  function cgFormHTML() {
    var cfg = CORP.cfg; if (!cfg) return '';
    var depts = cfg.departments || [];
    var deptSel = depts.length
      ? '<select id="cgfDept" name="dept">' + depts.map(function (d) { return '<option value="' + esc(d) + '"' + (CG.dept === d ? ' selected' : '') + '>' + esc(d) + '</option>'; }).join('') + '</select>'
      : '<input id="cgfDept" name="dept" maxlength="40" value="' + esc(CG.dept) + '" placeholder="예: 총무팀">';
    var ph = CG.ch === 'email' ? 'name@company.com' : (CG.ch === 'kakao' ? '예: 카카오톡 ID' : '010-0000-0000');
    return '<form id="cgfForm" class="cgf-form" autocomplete="off" novalidate>' +
      '<div class="cgf-auto"><span>🏢 <b>' + esc(cfg.company_name) + '</b></span><span>기업코드 <code>' + esc(dcode(cfg)) + '</code></span></div>' +
      '<div class="cgf-two">' +
        '<div class="cgf-row"><label for="cgfType">문의 유형</label><select id="cgfType" name="type">' +
          CG_TYPES.map(function (t) { return '<option value="' + t.k + '"' + (CG.type === t.k ? ' selected' : '') + '>' + esc(t.t) + '</option>'; }).join('') + '</select></div>' +
        '<div class="cgf-row"><label for="cgfMonth">출발 희망월 <span class="opt">*</span></label><select id="cgfMonth" name="month">' + cgMonthOptions() + '</select></div>' +
      '</div>' +
      '<div class="cgf-row"><label>희망 지역 <span class="opt">*</span></label><div class="cgf-seg" id="cgfRegion" role="group" aria-label="희망 지역">' +
        CG_REGS.map(function (r) { return '<button type="button" class="cgf-seg-b' + (CG.region === r.k ? ' on' : '') + '" data-cgf-region="' + r.k + '" aria-pressed="' + (CG.region === r.k ? 'true' : 'false') + '">' + r.ic + ' ' + esc(r.t) + '</button>'; }).join('') +
      '</div></div>' +
      '<div class="cgf-two">' +
        '<div class="cgf-row"><label for="cgfPax">인원 <span class="opt">*</span></label><input id="cgfPax" name="pax" type="number" inputmode="numeric" min="1" max="2000" value="' + esc(CG.pax) + '" placeholder="예: 4"></div>' +
        '<div class="cgf-row"><label for="cgfDept">부서</label>' + deptSel + '</div>' +
      '</div>' +
      '<div class="cgf-two">' +
        '<div class="cgf-row"><label for="cgfName">담당자 이름 <span class="opt">*</span></label><input id="cgfName" name="name" type="text" maxlength="40" value="' + esc(CG.name) + '" placeholder="예: 김민수 과장"></div>' +
        '<div class="cgf-row"><label>연락처 <span class="opt">*</span></label><div class="cgf-crow"><div class="cgf-seg" id="cgfCh" role="group" aria-label="연락처">' +
          CG_CHS.map(function (c) { return '<button type="button" class="cgf-seg-b' + (CG.ch === c.k ? ' on' : '') + '" data-cgf-ch="' + c.k + '" aria-pressed="' + (CG.ch === c.k ? 'true' : 'false') + '">' + c.ic + ' ' + esc(c.t) + '</button>'; }).join('') +
        '</div><input id="cgfContact" name="contact" type="' + (CG.ch === 'email' ? 'email' : (CG.ch === 'phone' ? 'tel' : 'text')) + '" maxlength="80" value="' + esc(CG.contact) + '" placeholder="' + esc(ph) + '"></div></div>' +
      '</div>' +
      '<div class="cgf-row"><label for="cgfMemo">요청 메모 <span class="opt">(선택)</span></label><input id="cgfMemo" name="memo" type="text" maxlength="200" value="' + esc(CG.memo) + '" placeholder="예: 3월 워크숍, 5성급 2박 3일, 세금계산서 발행"></div>' +
      '<label class="ag-ck cgf-agree"><input type="checkbox" id="cgfAgree" name="privacy_agree"><span class="ag-tx"><b>[필수] 개인정보 수집·이용에 동의합니다</b><a href="/privacy.html" target="_blank" rel="noopener">개인정보처리방침 보기 →</a></span></label>' +
      '<p class="cgf-err" id="cgfErr" role="alert"></p>' +
      '<button type="submit" class="btn btn-primary btn-full cgf-sub" id="cgfSubmit">⛳ 기업 골프 1분 견적 보내기</button>' +
      '<p class="cgf-foot">접수된 견적은 <b>' + esc(dcode(cfg)) + '</b> 코드로 기업 승인 큐·월말 통합 정산에 자동으로 모입니다.</p>' +
    '</form>';
  }
  function cgDoneHTML() {
    var cfg = CORP.cfg; var d = CG.done || {};
    return '<div class="cgf-done" id="cgfDone" role="status">' +
      '<div class="cgf-done-ic" aria-hidden="true">✅</div>' +
      '<h4>기업 골프 견적 요청이 접수되었습니다</h4>' +
      '<p class="ref">접수번호 <b>' + esc(d.ref || '') + '</b> · 기업코드 <code>' + esc(dcode(cfg)) + '</code></p>' +
      '<div class="cgf-recap">' +
        '<span>' + esc(d.type || '') + '</span><span>' + esc(d.reg || '') + '</span><span>' + esc(String(d.pax || '')) + '명</span><span>' + esc(d.month || '') + '</span>' +
      '</div>' +
      '<p>담당자가 확인 후 순차적으로 연락드립니다. 법인 후불은 월말 통합 정산에 합산됩니다.</p>' +
      '<div class="cgf-done-acts">' +
        '<a href="tel:+827075475947">📞 070-7547-5947</a>' +
        '<a href="https://pf.kakao.com/_Uxjjen" target="_blank" rel="noopener">💬 카카오톡 채널</a>' +
        '<button type="button" data-cgf-reset>새 견적 작성</button>' +
      '</div>' +
    '</div>';
  }
  function cgBenefitsHTML() {
    var pol = (CORP.cfg && CORP.cfg.policy) || {};
    var settle = pol.settleDay || 25;
    return '<div class="cgf-bens">' +
      '<article class="cgf-ben"><div class="cgf-ben-top"><span class="cgf-ben-ic" aria-hidden="true">👔</span><span class="cgf-ben-tag">EXECUTIVE · VIP</span></div>' +
        '<h4>임원 · VIP 소규모 라운딩 <small>2~4인</small></h4>' +
        '<p>조용한 명문 코스와 전용 차량·식사까지, 임원·VIP 일정에 맞춰 조용하고 정확하게 준비합니다.</p>' +
        '<ul><li>2~4인 소규모 · 조용한 명문 코스</li><li>전용 차량·기사 · 프라이빗 식사</li><li>항공·호텔·티타임 통합 조율</li><li>수행·동반 인원 구성 상담</li></ul>' +
        '<button type="button" class="cgf-ben-btn" data-cgf-ben="exec">임원·VIP 상담 신청 →</button></article>' +
      '<article class="cgf-ben gold"><div class="cgf-ben-top"><span class="cgf-ben-ic" aria-hidden="true">🏢</span><span class="cgf-ben-tag">TEAM · GROUP</span></div>' +
        '<h4>부서 · 워크숍 · 고객사 단체 <small>8인 이상</small></h4>' +
        '<p>부서 워크숍·고객사 초청 라운딩·사내 골프대회까지, 인원에 맞춰 차량·코스·식사를 통으로 잡아 드립니다.</p>' +
        '<ul><li>단체 할인 (예시: 8인 이상 1인 3만 원 상당)</li><li>전담 담당자 1:1 배정</li><li>단체 전용 차량 · 조인 라운드 방지</li><li>사내 대회 시상·식사·기념품 옵션</li></ul>' +
        '<button type="button" class="cgf-ben-btn" data-cgf-ben="group">단체·사내대회 상담 신청 →</button></article>' +
      '<article class="cgf-ben"><div class="cgf-ben-top"><span class="cgf-ben-ic" aria-hidden="true">🧾</span><span class="cgf-ben-tag">BILLING · TAX</span></div>' +
        '<h4>법인 월말 통합 정산 · 세금계산서</h4>' +
        '<p>법인 후불로 진행하고 매월 ' + esc(String(settle)) + '일 월말 통합 정산합니다. 세금계산서·복지포인트·법인카드 결제를 상담합니다.</p>' +
        '<ul><li>법인 후불 · 매월 ' + esc(String(settle)) + '일 월말 통합 정산</li><li>세금계산서 발행</li><li>복지포인트·법인카드 결제 상담</li><li>출장 규정·예산 한도 확인</li></ul>' +
        '<button type="button" class="cgf-ben-btn" data-cgf-ben="bill">정산·세금계산서 상담 →</button></article>' +
    '</div>' +
    '<p class="cgf-note">※ 표시된 혜택 금액과 조건은 예시이며, 실제 혜택·정산 조건은 상담 후 확정됩니다.</p>';
  }
  function cgFaqHTML() {
    var items = [
      ['기업 골프 견적은 어떻게 진행되나요?', '유형·지역·인원·출발 희망월·담당자 연락처만 남기면 접수됩니다. 담당자가 항공·시즌·코스를 확인해 기업 코드가 붙은 견적을 드립니다.'],
      ['법인 카드·세금계산서·월말 정산이 되나요?', '네. 법인 후불·월말 통합 정산, 세금계산서 발행, 복지포인트·법인카드 결제를 상담·계약에 따라 진행합니다.'],
      ['임원·VIP 라운딩은 조용하게 진행할 수 있나요?', '네. 조용한 명문 코스·전용 차량·프라이빗 식사로 구성하고, 일정과 동선을 별도로 협의합니다.'],
      ['취소·환불 규정은 어떻게 되나요?', '항공·시즌·골프장 규정에 따라 상품별로 다릅니다. 예약 전에 취소·환불 규정과 우천 시 그린피 환불 기준을 서면으로 안내합니다.']
    ];
    return '<div class="cgf-faq">' + items.map(function (q) {
      return '<details class="cgf-faq-i"><summary><span class="q" aria-hidden="true">Q</span><span class="tx">' + esc(q[0]) + '</span><span class="ar" aria-hidden="true">+</span></summary><div class="a"><p>' + esc(q[1]) + '</p></div></details>';
    }).join('') + '</div>';
  }
  function cgSheetHTML() {
    var cfg = CORP.cfg; if (!cfg) return '';
    return '<button class="close" data-act="close-sheet" aria-label="닫기">✕</button>' +
      '<div class="body cfl-sheet cgf-sheet" style="padding-top:20px">' +
      '<div class="cgf-hero">' +
        '<span class="cgf-kick">⛳ CORPORATE GOLF · B2E</span>' +
        '<h3>⛳ 기업 골프 · 비즈니스 라운딩</h3>' +
        '<p><b>' + esc(cfg.company_name) + '</b> <code>' + esc(dcode(cfg)) + '</code> — 임원·VIP 라운딩부터 부서 워크숍·고객사 단체, 사내 골프대회·법인 정산까지 한 번에.</p>' +
        '<div class="cgf-chips"><span>✓ 국내·해외 골프 15종</span><span>✓ 임원·단체 맞춤</span><span>✓ 법인 월말 통합 정산</span><span>✓ 1분 간편 견적</span></div>' +
        '<div class="cgf-hero-acts">' +
          '<button type="button" class="cgf-hcta" data-cgf-go="form"><span aria-hidden="true">⛳</span> 1분 간편 견적 받기</button>' +
          '<button type="button" class="cgf-hghost" data-cg-channel="golf">골프 상품 보기 →</button>' +
        '</div>' +
      '</div>' +
      '<div class="cgf-sec-h">빠른 견적 유형 <small>누르면 아래 1분 견적에 자동으로 채워집니다</small></div>' +
      '<div class="cgf-opts">' + CORP_GOLF_OPTS.map(function (o) {
        return '<button type="button" class="cfg-b cgf-opt" data-cg-opt="' + o.k + '"' + (o.k === 'park' ? ' data-pg="1"' : '') + '><span class="ic" aria-hidden="true">' + o.ic + '</span>' +
          '<span class="tx"><b>' + esc(o.t) + '</b><small>' + esc(o.s) + '</small></span><span class="go" aria-hidden="true">선택 ›</span></button>';
      }).join('') + '</div>' +
      '<div class="cgf-sec-h">기업 맞춤 특전</div>' +
      cgBenefitsHTML() +
      '<div class="cgf-form-wrap" id="cgfFormWrap">' +
        '<div class="cgf-sec-h">1분 간편 견적 <small>회사명·기업코드는 자동으로 채워집니다</small></div>' +
        '<div id="cgfFormHost">' + (CG.done ? cgDoneHTML() : cgFormHTML()) + '</div>' +
      '</div>' +
      '<div class="cgf-sec-h">자주 묻는 질문</div>' +
      cgFaqHTML() +
      '<div class="cfg-ch">' +
        '<button type="button" class="btn btn-line btn-full" data-cg-channel="golf">⛳ 골프 · 파크골프 채널 보기</button>' +
        '<p class="note" style="margin:6px 0 0">국내·해외 골프 상품과 파크골프 라인업을 먼저 둘러보고 싶으면 채널로 이동합니다. 상품을 누르면 <b>' + esc(dcode(cfg)) + '</b> 코드로 견적·문의까지 연결됩니다.</p>' +
      '</div></div>';
  }
  function cgSync() {
    var host = document.getElementById('cgfFormHost'); if (!host) return;
    var ts = host.querySelector('#cgfType'); if (ts) ts.value = CG.type;
    var pax = host.querySelector('#cgfPax'); if (pax && String(pax.value) !== String(CG.pax)) pax.value = CG.pax;
    var dp = host.querySelector('#cgfDept'); if (dp && CG.dept) dp.value = CG.dept;
    Array.prototype.forEach.call(host.querySelectorAll('[data-cgf-region]'), function (b) {
      var on = b.getAttribute('data-cgf-region') === CG.region; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    Array.prototype.forEach.call(host.querySelectorAll('[data-cgf-ch]'), function (b) {
      var on = b.getAttribute('data-cgf-ch') === CG.ch; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var ci = host.querySelector('#cgfContact');
    if (ci) {
      ci.type = CG.ch === 'email' ? 'email' : (CG.ch === 'phone' ? 'tel' : 'text');
      ci.placeholder = CG.ch === 'email' ? 'name@company.com' : (CG.ch === 'kakao' ? '예: 카카오톡 ID' : '010-0000-0000');
    }
  }
  function cgRefreshForm() {
    var host = document.getElementById('cgfFormHost'); if (!host) return;
    host.innerHTML = CG.done ? cgDoneHTML() : cgFormHTML();
  }
  function cgScrollForm(focusEl) {
    var w = document.getElementById('cgfFormWrap'); if (!w) return;
    try { w.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { try { w.scrollIntoView(); } catch (e2) { } }
    var host = document.getElementById('cgfFormHost');
    if (host) { var f = host.querySelector('.cgf-form'); if (f) { f.classList.remove('cgf-flash'); void f.offsetWidth; f.classList.add('cgf-flash'); } }
    if (focusEl) { try { setTimeout(function () { focusEl.focus({ preventScroll: true }); }, 380); } catch (e3) { } }
  }
  function cgReadDom() {
    var host = document.getElementById('cgfFormHost'); if (!host) return;
    var v = function (id) { var el = host.querySelector('#' + id); return el ? String(el.value || '').trim() : ''; };
    if (host.querySelector('#cgfType')) CG.type = v('cgfType');
    if (host.querySelector('#cgfMonth')) CG.month = v('cgfMonth');
    if (host.querySelector('#cgfPax')) CG.pax = v('cgfPax');
    if (host.querySelector('#cgfName')) CG.name = v('cgfName');
    if (host.querySelector('#cgfDept')) CG.dept = v('cgfDept');
    if (host.querySelector('#cgfContact')) CG.contact = v('cgfContact');
    if (host.querySelector('#cgfMemo')) CG.memo = v('cgfMemo');
  }
  function cgErr(msg) { var e = document.getElementById('cgfErr'); if (e) e.textContent = msg || ''; try { if (msg && typeof window.toast === 'function') window.toast(msg); } catch (x) { } }
  function cgBusy(on) {
    CG.busy = on;
    var b = document.getElementById('cgfSubmit');
    if (b) { b.disabled = on; b.textContent = on ? '⏳ 접수 중…' : '⛳ 기업 골프 1분 견적 보내기'; }
  }
  function cgSubmit() {
    var cfg = CORP.cfg; if (!cfg || CG.busy) return;
    cgReadDom();
    cgErr('');
    var paxNum = parseInt(CG.pax, 10);
    if (!(paxNum >= 1 && paxNum <= 2000)) { cgErr('인원을 1명 이상 입력해 주세요.'); return; }
    if (!CG.month) { cgErr('출발 희망월을 선택해 주세요.'); return; }
    if (!CG.name) { cgErr('담당자 이름을 입력해 주세요.'); return; }
    if (!CG.contact) { cgErr('연락처를 입력해 주세요.'); return; }
    if (CG.ch === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(CG.contact)) { cgErr('사내 이메일 주소를 확인해 주세요.'); return; }
    if (CG.ch === 'phone' && !/^[0-9+\-\s()]{8,20}$/.test(CG.contact)) { cgErr('전화번호를 확인해 주세요.'); return; }
    if (CG.ch === 'kakao' && CG.contact.length < 2) { cgErr('카카오톡 ID를 확인해 주세요.'); return; }
    var agc = document.querySelector('#cgfFormHost #cgfAgree');
    if (!agc || !agc.checked) { cgErr(tl('개인정보 수집·이용 동의를 확인해 주세요.')); if (agc) try { agc.focus(); } catch (e0) { } return; }
    var typeKo = cgTypeLabel(CG.type), regKo = cgRegLabel(CG.region), chKo = cgChLabel(CG.ch);
    var monthKo = CG.month === 'asap' ? '빠른 시일 내 (1개월 이내)' : CG.month;
    var dp = new Date(), p2 = function (n) { return String(n).padStart(2, '0'); };
    var s4 = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', r4 = '';
    for (var i = 0; i < 4; i++) r4 += s4[Math.floor(Math.random() * 18)];
    var ref = 'CGQ-' + String(dp.getFullYear()).slice(2) + p2(dp.getMonth() + 1) + p2(dp.getDate()) + '-' + r4;
    var meta = { corp_code: cfg.corp_code, company_name: cfg.company_name, dept: CG.dept, requester: CG.name, email: CG.ch === 'email' ? CG.contact : '',
      kind: 'corp_golf_quote', mode: CG.region === 'ovs' ? 'out' : 'in', quote_type: typeKo, dest: regKo === '아직 미정' ? '' : regKo, date: '', dur: '일정 협의', pax: paxNum,
      budget: '', pay: 'corp', golf_event: typeKo, source: 'corp_golf_1min', ref: ref, at: new Date().toISOString() };
    var lines = [];
    lines.push('[기업 골프 1분 간편 견적] ' + ref);
    lines.push('회사: ' + cfg.company_name + ' (' + cfg.corp_code + ')');
    lines.push('유형: ' + typeKo + ' · 희망 지역: ' + regKo);
    lines.push('인원: ' + paxNum + '명 · 출발 희망월: ' + monthKo);
    lines.push('부서: ' + (CG.dept || '-') + ' · 담당자: ' + CG.name + ' · 연락처(' + chKo + '): ' + CG.contact);
    if (CG.memo) lines.push('요청 메모: ' + CG.memo);
    lines.push('[개인정보 수집·이용 동의] 예');
    lines.push('[CORP_META] ' + JSON.stringify(meta));
    lines.push('[기업: ' + cfg.corp_code + ' · ' + cfg.company_name + ']');
    var payload = { kind: 'general', name: CG.name, phone: CG.ch === 'email' ? '' : (CG.ch === 'kakao' ? ('카톡 ' + CG.contact) : CG.contact),
      email: CG.ch === 'email' ? CG.contact : '', message: lines.join('\n'), lang: 'ko', status: 'new', site: 'mantoman', agent_code: cfg.corp_code };
    if (typeof window.sbFetch !== 'function' || typeof window.sbOn !== 'function' || !window.sbOn()) { cgErr('지금 접수 연결이 지연되고 있어요. 잠시 후 다시 시도해 주세요.'); return; }
    cgBusy(true);
    window.sbFetch('inquiries', { method: 'POST', body: payload, headers: { 'Prefer': 'return=minimal' } })
      .then(function () {
        cgBusy(false);
        CG.done = { ref: ref, type: typeKo, reg: regKo, pax: paxNum, month: monthKo, ch: chKo };
        cgRefreshForm();
        var dEl = document.getElementById('cgfDone'); if (dEl) { try { dEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { } }
      })
      .catch(function () {
        cgBusy(false);
        cgErr('접수 연결이 잠시 지연되고 있어요. 잠시 후 다시 시도하거나 070-7547-5947 · 카카오톡 채널로 문의해 주세요.');
      });
  }
  function golfSheet() {
    var cfg = CORP.cfg; if (!cfg) return;
    if (window.MM_NAV && MM_NAV.enter) MM_NAV.enter({ k: 'corp-golf' });
    cgReset();
    if (typeof window.showSheet === 'function') window.showSheet(cgSheetHTML());
    if (window.__MM_CORP_GOLF_BOUND__) return;
    window.__MM_CORP_GOLF_BOUND__ = true;
    function inSheet(t) { return !!(t && t.closest && t.closest('.cgf-sheet')); }
    document.addEventListener('click', function (e) {
      var t = e.target; if (!t || !t.closest || !inSheet(t) || !CORP.cfg) return;
      var sheet = document.getElementById('sheet'); if (!sheet || !sheet.classList.contains('open')) return;
      var b = t.closest('[data-cg-channel],[data-cg-opt],[data-cgf-ben],[data-cgf-region],[data-cgf-ch],[data-cgf-go],[data-cgf-reset]');
      if (!b) return;
      if (b.hasAttribute('data-cg-channel')) {
        var ck = b.getAttribute('data-cg-channel') === 'parkgolf' ? 'parkgolf' : 'golf';
        if (typeof window.closeSheet === 'function') window.closeSheet();
        setTimeout(function () { if (window.MM_GOLF && window.MM_GOLF.open) window.MM_GOLF.open(ck, { scope: 'all' }); }, 80);
        return;
      }
      if (b.hasAttribute('data-cg-opt')) {
        cgReadDom();
        var k = b.getAttribute('data-cg-opt'), o = null;
        for (var i = 0; i < CORP_GOLF_OPTS.length; i++) if (CORP_GOLF_OPTS[i].k === k) o = CORP_GOLF_OPTS[i];
        if (!o) return;
        CG.type = o.type; CG.region = o.region; CG.pax = String(o.pax); CG.paxAuto = true;
        if (!CG.memo) { CG.memo = o.memo; var mEl = document.querySelector('#cgfFormHost #cgfMemo'); if (mEl) mEl.value = o.memo; }
        cgSync();
        cgScrollForm(document.querySelector('#cgfFormHost #cgfPax'));
        return;
      }
      if (b.hasAttribute('data-cgf-ben')) {
        cgReadDom();
        var ben = b.getAttribute('data-cgf-ben');
        if (ben === 'exec') { CG.type = 'exec'; CG.region = 'any'; CG.pax = '4'; CG.paxAuto = true; cgSync(); cgScrollForm(document.querySelector('#cgfFormHost #cgfPax')); }
        else if (ben === 'group') { CG.type = 'group'; CG.region = 'any'; CG.pax = '8'; CG.paxAuto = true; cgSync(); cgScrollForm(document.querySelector('#cgfFormHost #cgfPax')); }
        else {
          var me = document.querySelector('#cgfFormHost #cgfMemo');
          if (me && !me.value) { me.value = '법인 월말 통합 정산·세금계산서 발행 상담을 함께 요청합니다.'; CG.memo = me.value; }
          cgScrollForm(me || document.querySelector('#cgfFormHost #cgfName'));
        }
        return;
      }
      if (b.hasAttribute('data-cgf-region')) { cgReadDom(); CG.region = b.getAttribute('data-cgf-region') || 'any'; cgSync(); return; }
      if (b.hasAttribute('data-cgf-ch')) {
        cgReadDom();
        CG.ch = b.getAttribute('data-cgf-ch') === 'email' ? 'email' : (b.getAttribute('data-cgf-ch') === 'kakao' ? 'kakao' : 'phone');
        CG.contact = ''; var ci = document.querySelector('#cgfFormHost #cgfContact'); if (ci) ci.value = '';
        cgSync(); return;
      }
      if (b.hasAttribute('data-cgf-go')) { cgScrollForm(document.querySelector('#cgfFormHost #cgfPax')); return; }
      if (b.hasAttribute('data-cgf-reset')) { cgReset(); cgRefreshForm(); cgScrollForm(document.querySelector('#cgfFormHost #cgfPax')); return; }
    });
    document.addEventListener('input', function (e) {
      var t = e.target; if (!t || !t.id || !inSheet(t)) return;
      if (t.id === 'cgfPax') { CG.pax = t.value; CG.paxAuto = false; }
      else if (t.id === 'cgfName') CG.name = t.value;
      else if (t.id === 'cgfContact') CG.contact = t.value;
      else if (t.id === 'cgfMemo') CG.memo = t.value;
      else if (t.id === 'cgfDept') CG.dept = t.value;
    });
    document.addEventListener('change', function (e) {
      var t = e.target; if (!t || !t.id || !inSheet(t)) return;
      if (t.id === 'cgfType') CG.type = t.value;
      else if (t.id === 'cgfMonth') CG.month = t.value;
      else if (t.id === 'cgfDept') CG.dept = t.value;
    });
    document.addEventListener('submit', function (e) {
      var f = e.target; if (f && f.id === 'cgfForm') { e.preventDefault(); cgSubmit(); }
    });
  }


  /* ============================================================================
     🏛️ 2026-12-24 — M·I·C·E 4축 + 30초 맞춤 견적(RFP) + 파트너 포트폴리오
       「고정 상품가 없이, 목적(M·I·C·E) · 인원 · 시기 · 지역 · 예산대에 맞춘 RFP」
     ========================================================================== */
  var MICE_AXES = [
    { k: 'M', en: 'Meeting', t: '워크숍 · 세미나 · 임원 전략회의',
      d: '회의실 · 숙소 · 식사 · 이동을 한 동선으로 묶어, 회의에 집중할 수 있는 기업 워크숍과 세미나를 설계합니다.',
      chips: ['워크숍', '세미나', '임원 전략회의', '교육 · 연수', '회의실 · 장비'] },
    { k: 'I', en: 'Incentive', t: '해외 포상여행 · 우수사원 연수',
      d: '우수사원 포상 · 팀빌딩 · 시상 만찬까지, 인원과 시즌에 맞는 인센티브 연수를 제안합니다.',
      chips: ['해외 포상여행', '우수사원 연수', '팀빌딩', '시상 만찬'] },
    { k: 'C', en: 'Conference', t: '국제학회 · 심포지엄 · 총회 · 전시/박람회',
      d: '국제학회 · 심포지엄 · 총회 · 전시 참가부터 현장 운영 · 의전 · 차량까지 전문 파트너가 함께합니다.',
      chips: ['국제학회', '심포지엄', '총회', '전시 · 박람회', '바이어 의전'] },
    { k: 'E', en: 'Event', t: '사내행사 · 창립기념식 · 갈라디너 · 연출',
      d: '창립기념식 · 갈라디너 · 사내 행사까지, 기획 · 무대 연출 · 식사 · 진행을 한 팀처럼 준비합니다.',
      chips: ['창립기념식', '갈라디너', '사내행사', '시상식', '무대 연출'] }
  ];
  var MICE_PAX = ['10~30', '30~100', '100+'];
  var MICE_PAX_LABEL = { '10~30': '10~30명', '30~100': '30~100명', '100+': '100명+' };
  var MICE_REGIONS = [{ k: 'dom', t: '🇰🇷 국내', en: 'Domestic' }, { k: 'ovs', t: '✈️ 해외', en: 'Overseas' }, { k: 'any', t: '🗺️ 미정', en: 'Undecided' }];
  var MICE_BUDGETS = ['협의', '1인 100만 이하', '1인 100~200만', '1인 200만+'];
  var MICE_PORTFOLIO = [
    { axis: 'C', t: '제약사 해외 학회', pax: '120명', c: '미국 · 유럽', s: '국제학회 등록 · 항공 · 호텔 · 의전 차량 · 현장 운영' },
    { axis: 'I', t: 'IT기업 포상연수', pax: '80명', c: '동남아 · 일본', s: '우수사원 포상연수 · 팀빌딩 · 시상 만찬' },
    { axis: 'M', t: '금융사 워크숍', pax: '50명', c: '국내 · 제주', s: '2박 3일 워크숍 · 회의실 · 임원 전략회의' },
    { axis: 'E', t: '협회 창립기념 갈라', pax: '200명', c: '서울', s: '창립기념식 · 갈라디너 · 무대 연출 · 영상' }
  ];
  var MICE = { axis: 'M', purpose: 'M', pax: '', timing: '', region: 'any', budget: '협의', company: '', name: '', email: '', phone: '', memo: '', agree: false, busy: false, done: null, fail: null };

  function miceAxisOf(k) { for (var i = 0; i < MICE_AXES.length; i++) if (MICE_AXES[i].k === k) return MICE_AXES[i]; return MICE_AXES[0]; }
  function miceRegOf(k) { for (var i = 0; i < MICE_REGIONS.length; i++) if (MICE_REGIONS[i].k === k) return MICE_REGIONS[i]; return MICE_REGIONS[2]; }
  function miceMonthLabel(y, m) {
    if (langNow() === 'ko') return y + '년 ' + m + '월';
    var MN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return MN[m - 1] + ' ' + y;
  }
  function miceTimingText(v) {
    if (!v) return '';
    if (v === 'asap') return tl('빠른 시일 내 (1개월 이내)');
    if (v === '협의') return tl('일정 협의');
    var p = String(v).split('-');
    return miceMonthLabel(parseInt(p[0], 10), parseInt(p[1], 10));
  }
  function miceReset(keep) {
    var cfg = CORP.cfg || {};
    var sess = readJson(LS_SESSION) || {};
    var prev = keep ? MICE : null;
    MICE = {
      axis: prev ? prev.axis : 'M', purpose: prev ? prev.purpose : 'M', pax: prev ? prev.pax : '', timing: prev ? prev.timing : '',
      region: prev ? prev.region : 'any', budget: prev ? prev.budget : '협의',
      company: (prev && prev.company) || cfg.company_name || '',
      name: prev ? prev.name : '', email: (prev && prev.email) || sess.email || '', phone: prev ? prev.phone : '', memo: prev ? prev.memo : '', agree: prev ? !!prev.agree : false,
      busy: false, done: prev ? prev.done : null, fail: prev ? prev.fail : null
    };
  }
  function miceTabsHTML() {
    return MICE_AXES.map(function (a) {
      var on = a.k === MICE.axis;
      return '<button type="button" class="mc-tab' + (on ? ' on' : '') + '" data-mc-axis="' + a.k + '" role="tab" aria-selected="' + (on ? 'true' : 'false') + '">' +
        '<b>' + a.k + '</b><span>' + esc(a.en) + '</span><small>' + esc(a.t) + '</small></button>';
    }).join('');
  }
  function miceAxisHTML(k) {
    var a = miceAxisOf(k);
    var chips = a.chips.map(function (c) { return '<span class="mc-chip">' + esc(c) + '</span>'; }).join('');
    var links = '';
    if (a.k === 'I') {
      links = '<div class="mc-links">' +
        '<a class="mc-link" href="/news/#/article/kuching-famtour-2027-0222" target="_blank" rel="noopener">📰 쿠칭 4박 6일 법인·MICE 보기 ↗</a>' +
        '<button type="button" class="mc-link" data-corp-act="open-product" data-code="MTA-OB-BJRB-B">🤖 2027 베이징 로봇 위크 기업 기술 시찰 (Track B) →</button>' +
        '</div>';
    }
    return '<div class="mc-axis-h"><b>' + esc(a.k) + ' · ' + esc(a.en) + '</b><span>' + esc(a.t) + '</span></div>' +
      '<p class="mc-axis-d">' + esc(a.d) + '</p>' +
      '<div class="mc-chips2">' + chips + '</div>' + links +
      '<button type="button" class="mc-axis-cta" data-mc-axis-cta="' + a.k + '">🏛️ 이 목적으로 30초 RFP 보내기 →</button>';
  }
  function micePortfolioHTML() {
    return '<div class="mc-pf-grid">' + MICE_PORTFOLIO.map(function (p) {
      var ax = miceAxisOf(p.axis);
      return '<article class="mc-pf">' +
        '<div class="mc-pf-top"><span class="mc-pf-axis">' + esc(p.axis) + ' · ' + esc(ax.en) + '</span><span class="mc-pf-sample">샘플</span></div>' +
        '<h4>' + esc(p.t) + '</h4>' +
        '<div class="mc-pf-kv"><span>인원 <b>' + esc(p.pax) + '</b></span><span>강점 국가 <b>' + esc(p.c) + '</b></span></div>' +
        '<p>' + esc(p.s) + '</p>' +
        '</article>';
    }).join('') + '</div>';
  }
  function miceTimingOptions() {
    var out = '<option value="">' + esc(tl('선택해 주세요')) + '</option>' +
      '<option value="asap"' + (MICE.timing === 'asap' ? ' selected' : '') + '>' + esc(tl('빠른 시일 내 (1개월 이내)')) + '</option>';
    var d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + 1);
    for (var i = 0; i < 12; i++) {
      var y = d.getFullYear(), m = d.getMonth() + 1, val = y + '-' + ('0' + m).slice(-2);
      out += '<option value="' + val + '"' + (MICE.timing === val ? ' selected' : '') + '>' + esc(miceMonthLabel(y, m)) + '</option>';
      d.setMonth(d.getMonth() + 1);
    }
    out += '<option value="협의"' + (MICE.timing === '협의' ? ' selected' : '') + '>' + esc(tl('일정 협의')) + '</option>';
    return out;
  }
  function miceRfpFormHTML() {
    var cfg = CORP.cfg; if (!cfg) return '';
    var company = MICE.company || cfg.company_name;
    var purp = MICE.purpose || MICE.axis || 'M';
    var segP = MICE_AXES.map(function (a) {
      return '<button type="button" class="mc-seg-b' + (purp === a.k ? ' on' : '') + '" data-mc-purpose="' + a.k + '" aria-pressed="' + (purp === a.k ? 'true' : 'false') + '"><b>' + a.k + '</b> ' + esc(a.en) + '</button>';
    }).join('');
    var segPax = MICE_PAX.map(function (p) {
      return '<button type="button" class="mc-seg-b' + (MICE.pax === p ? ' on' : '') + '" data-mc-pax="' + p + '" aria-pressed="' + (MICE.pax === p ? 'true' : 'false') + '">' + esc(tl(MICE_PAX_LABEL[p])) + '</button>';
    }).join('');
    var segReg = MICE_REGIONS.map(function (r) {
      return '<button type="button" class="mc-seg-b' + (MICE.region === r.k ? ' on' : '') + '" data-mc-region="' + r.k + '" aria-pressed="' + (MICE.region === r.k ? 'true' : 'false') + '">' + esc(tl(r.t)) + '</button>';
    }).join('');
    var segBudget = MICE_BUDGETS.map(function (b) {
      return '<option value="' + esc(b) + '"' + (MICE.budget === b ? ' selected' : '') + '>' + esc(tl(b)) + '</option>';
    }).join('');
    return '<form id="mcRfpForm" class="mc-rfp-form" autocomplete="off" novalidate>' +
      '<div class="mc-auto"><span>🏢 <b>' + esc(company) + '</b></span><span>' + esc(tl('기업코드')) + ' <code>' + esc(dcode(cfg)) + '</code></span></div>' +
      '<div class="mc-row"><label>' + esc(tl('목적')) + ' <span class="opt">*</span></label>' +
        '<div class="mc-seg mc-seg4" role="group" aria-label="M·I·C·E 목적">' + segP + '</div></div>' +
      '<div class="mc-row"><label>' + esc(tl('예상 인원')) + ' <span class="opt">*</span></label>' +
        '<div class="mc-seg" role="group" aria-label="예상 인원">' + segPax + '</div></div>' +
      '<div class="mc-two">' +
        '<div class="mc-row"><label for="mcTiming">' + esc(tl('희망 시기')) + ' <span class="opt">*</span></label>' +
          '<select id="mcTiming" name="timing">' + miceTimingOptions() + '</select></div>' +
        '<div class="mc-row"><label>' + esc(tl('지역')) + ' <span class="opt">*</span></label>' +
          '<div class="mc-seg" role="group" aria-label="지역">' + segReg + '</div></div>' +
      '</div>' +
      '<div class="mc-row"><label for="mcBudget">' + esc(tl('예산대')) + '</label>' +
        '<select id="mcBudget" name="budget">' + segBudget + '</select></div>' +
      '<div class="mc-two">' +
        '<div class="mc-row"><label for="mcCompany">' + esc(tl('회사/기관명')) + ' <span class="opt">*</span></label>' +
          '<input id="mcCompany" name="company" maxlength="60" value="' + esc(company) + '" placeholder="' + esc(tl('예: (주)한빛제약')) + '"></div>' +
        '<div class="mc-row"><label for="mcName">' + esc(tl('담당자명')) + ' <span class="opt">*</span></label>' +
          '<input id="mcName" name="name" maxlength="40" value="' + esc(MICE.name) + '" placeholder="' + esc(tl('예: 김민수 과장')) + '"></div>' +
      '</div>' +
      '<div class="mc-two">' +
        '<div class="mc-row"><label for="mcEmail">' + esc(tl('이메일')) + '</label>' +
          '<input id="mcEmail" type="email" name="email" maxlength="80" value="' + esc(MICE.email) + '" placeholder="name@company.com"></div>' +
        '<div class="mc-row"><label for="mcPhone">' + esc(tl('연락처')) + '</label>' +
          '<input id="mcPhone" type="tel" name="phone" maxlength="30" value="' + esc(MICE.phone) + '" placeholder="010-0000-0000"></div>' +
      '</div>' +
      '<div class="mc-row"><label for="mcMemo">' + esc(tl('요청 메모')) + ' <span class="opt">(' + esc(tl('선택')) + ')</span></label>' +
        '<textarea id="mcMemo" name="memo" rows="3" maxlength="600" placeholder="' + esc(tl('예: 3월 해외 학회 100명, 학회 등록·항공·호텔·의전 차량 포함 견적 부탁드립니다.')) + '">' + esc(MICE.memo) + '</textarea></div>' +
      '<label class="ag-ck mc-agree"><input type="checkbox" id="mcAgree" name="privacy_agree"' + (MICE.agree ? ' checked' : '') + '><span class="ag-tx"><b>[필수] 개인정보 수집·이용에 동의합니다</b><a href="/privacy.html" target="_blank" rel="noopener">개인정보처리방침 보기 →</a></span></label>' +
      '<p class="mc-err" id="mcErr" role="alert"></p>' +
      '<button type="submit" class="btn btn-primary btn-full mc-sub" id="mcSubmit">' + (MICE.busy ? '⏳ ' + esc(tl('접수 중…')) : '🏛️ ' + esc(tl('30초 맞춤 견적(RFP) 접수하기'))) + '</button>' +
      '<p class="mc-foot">' + esc(tl('접수는')) + ' <b>' + esc(dcode(cfg)) + '</b> ' + esc(tl('코드로 멤버스 올인원에 등록되며, 담당자가 확인 후 맞춤 제안(RFP)을 회신합니다.')) + '</p>' +
      '</form>';
  }
  function miceRfpDoneHTML() {
    var cfg = CORP.cfg; var d = MICE.done || {};
    return '<div class="mc-done" id="mcRfpDone" role="status">' +
      '<div class="mc-done-badge">✅ ' + esc(tl('접수 완료')) + '</div>' +
      '<h4>' + esc(tl('MICE 맞춤 견적 요청(RFP)이 접수되었습니다')) + '</h4>' +
      '<p class="ref">' + esc(tl('접수번호')) + ' <b>' + esc(d.ref || '') + '</b> · ' + esc(tl('기업코드')) + ' <code>' + esc(dcode(cfg)) + '</code></p>' +
      '<div class="mc-recap">' + (d.recap || []).map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>' +
      '<p>' + esc(tl('담당자가 확인 후 맞춤 제안(RFP)으로 회신드립니다. 영업시간 30분 안에 연락드립니다.')) + '</p>' +
      '<div class="mc-done-acts">' +
        '<a href="tel:+827075475947">📞 070-7547-5947</a>' +
        '<a href="https://pf.kakao.com/_Uxjjen" target="_blank" rel="noopener">💬 ' + esc(tl('카카오톡 채널')) + '</a>' +
        '<button type="button" data-mc-reset>' + esc(tl('새 RFP 작성')) + '</button>' +
      '</div></div>';
  }
  function miceRfpFailHTML() {
    var f = MICE.fail || {};
    return '<div class="mc-fail" id="mcRfpFail" role="alert">' +
      '<b>⚠️ ' + esc(tl('접수 연결이 잠시 지연되고 있어요')) + '</b>' +
      '<p>' + esc(tl('적은 내용은 이 기기에 저장했습니다. 아래 메일 보내기를 누르면 같은 내용이 메일로 열립니다.')) + ' (<b>memberstour@kakao.com</b>)</p>' +
      '<div class="mc-fail-acts">' +
        '<a id="mcMailto" href="' + esc(f.mailto || 'mailto:memberstour@kakao.com') + '">✉️ ' + esc(tl('메일로 보내기')) + '</a>' +
        '<button type="button" data-mc-copy="1">📋 ' + esc(tl('요청 내용 복사')) + '</button>' +
        '<a href="tel:+827075475947">📞 070-7547-5947</a>' +
      '</div>' +
      '<p style="margin-top:8px">' + esc(tl('잠시 후 다시 접수하거나 위 메일·전화로 보내 주세요.')) + '</p>' +
      '</div>';
  }
  function miceRfpHostHTML() {
    if (MICE.done) return miceRfpDoneHTML();
    return (MICE.fail ? miceRfpFailHTML() : '') + miceRfpFormHTML();
  }
  function miceSheetHTML() {
    var cfg = CORP.cfg; if (!cfg) return '';
    return '<button class="close" data-act="close-sheet" aria-label="닫기">✕</button>' +
      '<div class="body cfl-sheet mice-sheet" style="padding-top:20px">' +
      '<div class="mc-hero">' +
        '<span class="mc-kick">🏛️ MICE · CORPORATE EVENTS · B2E</span>' +
        '<h3>🏛️ MICE · 기업행사 맞춤</h3>' +
        '<p><b>' + esc(cfg.company_name) + '</b> <code>' + esc(dcode(cfg)) + '</code> — ' + esc(tl('고정 상품가 대신 목적·인원·시기·예산에 맞춰 전문 파트너가 맞춤 제안(RFP)합니다.')) + '</p>' +
        '<div class="mc-hchips"><span>✓ M · I · C · E 4축 맞춤</span><span>✓ 30초 맞춤 견적(RFP)</span><span>✓ 파트너 포트폴리오</span><span>✓ 법인 후불 · 세금계산서</span></div>' +
        '<div class="mc-hero-acts">' +
          '<button type="button" class="mc-hcta" data-mc-go="rfp">🏛️ ' + esc(tl('30초 맞춤 견적(RFP) 시작')) + '</button>' +
          '<button type="button" class="mc-hghost" data-mc-go="portfolio">' + esc(tl('파트너 포트폴리오 보기 →')) + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="mc-sec-h">' + esc(tl('목적별 맞춤')) + ' <small>' + esc(tl('M · I · C · E — 누르면 목적에 맞는 제안 내용이 바뀝니다')) + '</small></div>' +
      '<div class="mc-tabs" role="tablist" aria-label="M·I·C·E 4축 목적">' + miceTabsHTML() + '</div>' +
      '<div class="mc-panel" id="mcAxisPanel">' + miceAxisHTML(MICE.axis) + '</div>' +
      '<div class="mc-rfp-wrap" id="mcRfpWrap">' +
        '<div class="mc-sec-h">' + esc(tl('30초 맞춤 견적(RFP) 접수')) + ' <small>' + esc(tl('고정 가격표 없이 · 선택만 하면 접수됩니다')) + '</small></div>' +
        '<div id="mcRfpHost">' + miceRfpHostHTML() + '</div>' +
      '</div>' +
      '<div class="mc-pf-wrap" id="mcPortWrap">' +
        '<div class="mc-sec-h">' + esc(tl('파트너 포트폴리오')) + ' <small>' + esc(tl('가격 대신 수행 분야 · 가능 인원 · 강점 국가 · 익명 실적')) + '</small></div>' +
        micePortfolioHTML() +
        '<p class="mc-note">' + esc(tl('※ 위 실적은 샘플이며, 입점 파트너가 등록하면 실제 수행 실적으로 교체됩니다. 금액·상품가는 표시하지 않습니다.')) + '</p>' +
        '<div class="mc-slot"><span class="mc-slot-tx"><b>🤝 ' + esc(tl('파트너 포트폴리오 슬롯')) + '</b>' + esc(tl('입점 파트너가 수행 분야(M/I/C/E) · 가능 인원 · 강점 국가 · 익명 실적 카드를 등록하는 자리입니다.')) + '</span>' +
          '<a class="mc-slot-a" href="mailto:memberstour@kakao.com?subject=' + encodeURIComponent('[MICE 파트너 입점 문의]') + '">' + esc(tl('파트너 입점 문의 ✉️')) + '</a></div>' +
      '</div>' +
      '<p class="mc-foot">' + esc(tl('※ 금액은 목적·인원·시기·지역·예산대에 따라 담당자가 맞춤 제안(RFP)으로 회신합니다 · 대표전화 070-7547-5947')) + '</p>' +
      '</div>';
  }
  function miceSheet(keepState) {
    var cfg = CORP.cfg; if (!cfg) return;
    if (!keepState || !MICE.company) miceReset(!!keepState);
    if (window.MM_NAV && MM_NAV.enter) MM_NAV.enter({ k: 'corp-mice' });
    if (typeof window.showSheet === 'function') window.showSheet(miceSheetHTML());
    miceBind();
  }
  function micePaintAxis() {
    var panel = document.getElementById('mcAxisPanel'); if (panel) panel.innerHTML = miceAxisHTML(MICE.axis);
    try { if (window.MM_I18N && typeof MM_I18N.apply === 'function' && MM_I18N.lang() !== 'ko') setTimeout(function () { try { MM_I18N.apply(); } catch (e) { } }, 30); } catch (e0) { }
    var tabs = document.querySelectorAll('.mice-sheet [data-mc-axis]');
    Array.prototype.forEach.call(tabs, function (b) {
      var on = b.getAttribute('data-mc-axis') === MICE.axis;
      b.classList.toggle('on', on); b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    var segs = document.querySelectorAll('#mcRfpForm [data-mc-purpose]');
    Array.prototype.forEach.call(segs, function (b) {
      var on = b.getAttribute('data-mc-purpose') === MICE.purpose;
      b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  function miceRefreshHost() {
    var host = document.getElementById('mcRfpHost'); if (host) host.innerHTML = miceRfpHostHTML();
    try { if (window.MM_I18N && typeof MM_I18N.apply === 'function' && MM_I18N.lang() !== 'ko') setTimeout(function () { try { MM_I18N.apply(); } catch (e) { } }, 40); } catch (e0) { }
  }
  function miceScrollTo(sel) {
    var el = document.querySelector(sel); if (!el) return;
    try { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { try { el.scrollIntoView(); } catch (e2) { } }
  }
  function miceFlashForm() {
    var f = document.querySelector('#mcRfpForm');
    if (f) { f.classList.remove('mc-flash'); void f.offsetWidth; f.classList.add('mc-flash'); }
  }
  function miceReadDom() {
    var v = function (id) { var el = document.getElementById(id); return el ? String(el.value || '').trim() : ''; };
    if (document.getElementById('mcCompany')) MICE.company = v('mcCompany');
    if (document.getElementById('mcName')) MICE.name = v('mcName');
    if (document.getElementById('mcEmail')) MICE.email = v('mcEmail');
    if (document.getElementById('mcPhone')) MICE.phone = v('mcPhone');
    if (document.getElementById('mcMemo')) MICE.memo = v('mcMemo');
    if (document.getElementById('mcTiming')) MICE.timing = v('mcTiming');
    if (document.getElementById('mcBudget')) MICE.budget = v('mcBudget');
    var agElM = document.getElementById('mcAgree'); if (agElM) MICE.agree = !!agElM.checked;
  }
  function miceErr(msg) {
    var e = document.getElementById('mcErr'); if (e) e.textContent = msg || '';
    try { if (msg && typeof window.toast === 'function') window.toast(msg); } catch (x) { }
  }
  function miceRfpCode() {
    var d = new Date(), p = function (n) { return String(n).padStart(2, '0'); };
    var s = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', r = '';
    for (var i = 0; i < 4; i++) r += s.charAt(Math.floor(Math.random() * s.length));
    return 'MR-' + String(d.getFullYear()).slice(2) + p(d.getMonth() + 1) + p(d.getDate()) + '-' + r;
  }
  function miceSubmit() {
    var cfg = CORP.cfg; if (!cfg || MICE.busy) return;
    miceReadDom();
    miceErr('');
    if (!MICE.pax) { miceErr(tl('예상 인원을 선택해 주세요.')); return; }
    if (!MICE.timing) { miceErr(tl('희망 시기를 선택해 주세요.')); return; }
    if (!MICE.company) { miceErr(tl('회사/기관명을 입력해 주세요.')); return; }
    if (!MICE.name) { miceErr(tl('담당자명을 입력해 주세요.')); return; }
    if (!MICE.email && !MICE.phone) { miceErr(tl('이메일 또는 연락처를 하나 이상 입력해 주세요.')); return; }
    if (MICE.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(MICE.email)) { miceErr(tl('이메일 주소를 확인해 주세요.')); return; }
    if (MICE.phone && !/^[0-9+\-\s()]{8,20}$/.test(MICE.phone)) { miceErr(tl('연락처 번호를 확인해 주세요.')); return; }
    if (!MICE.agree) { miceErr(tl('개인정보 수집·이용 동의를 확인해 주세요.')); var mag = document.getElementById('mcAgree'); if (mag) try { mag.focus(); } catch (e0) { } return; }
    var axis = miceAxisOf(MICE.purpose || MICE.axis);
    var paxLabel = MICE_PAX_LABEL[MICE.pax] || MICE.pax;
    var timText = miceTimingText(MICE.timing);
    var reg = miceRegOf(MICE.region);
    var regText = tl(reg.t);
    var ref = miceRfpCode();
    var crid = MICE.crid || (MICE.crid = (typeof window.MM_UUID === 'function' ? window.MM_UUID() : ('mice-' + Date.now() + '-' + Math.random().toString(16).slice(2, 10))));
    var meta = {
      inquiry_type: 'mice_rfp', kind: 'mice_rfp', corp_code: cfg.corp_code, company_name: cfg.company_name,
      purpose: axis.k, purpose_label: axis.k + ' · ' + axis.en, purpose_name: axis.t,
      pax_band: MICE.pax, pax_label: paxLabel, timing: MICE.timing, timing_label: timText,
      region: MICE.region, region_label: regText, budget_band: MICE.budget,
      requester: MICE.name, email: MICE.email, phone: MICE.phone, memo: MICE.memo,
      ref: ref, client_request_id: crid, source: 'corp_mice_rfp', at: new Date().toISOString()
    };
    var lines = [];
    lines.push('[MICE RFP] ' + ref);
    lines.push('회사: ' + MICE.company + ' (' + cfg.corp_code + ')');
    lines.push('목적: ' + axis.k + ' · ' + axis.en + ' — ' + axis.t);
    lines.push('예상 인원: ' + paxLabel);
    lines.push('희망 시기: ' + MICE.timing + ' (' + timText + ')');
    lines.push('지역: ' + regText);
    lines.push('예산대: ' + MICE.budget);
    lines.push('담당자: ' + MICE.name + (MICE.email ? ' · 이메일: ' + MICE.email : '') + (MICE.phone ? ' · 연락처: ' + MICE.phone : ''));
    if (MICE.memo) lines.push('요청 메모: ' + MICE.memo.replace(/\n/g, ' '));
    lines.push('[개인정보 수집·이용 동의] 예');
    lines.push('[요청ID] ' + crid);
    lines.push('[CORP_META] ' + JSON.stringify(meta));
    lines.push('[기업: ' + cfg.corp_code + ' · ' + cfg.company_name + ']');
    var message = lines.join('\n');
    var mailSubject = '[MICE RFP] ' + ref + ' · ' + MICE.company;
    var mailto = 'mailto:memberstour@kakao.com?subject=' + encodeURIComponent(mailSubject) + '&body=' + encodeURIComponent(message);
    var payload = {
      kind: 'mice_rfp', name: MICE.name, phone: MICE.phone, email: MICE.email, message: message,
      lang: 'ko', status: 'new', site: 'mantoman', agent_code: cfg.corp_code, corp_meta: meta
    };
    function localSave() {
      try {
        var arr = JSON.parse(localStorage.getItem('mm_mice_rfp_local') || '[]');
        arr.unshift({ ref: ref, payload: payload, at: new Date().toISOString() });
        localStorage.setItem('mm_mice_rfp_local', JSON.stringify(arr.slice(0, 20)));
      } catch (e) { }
    }
    var recap = [axis.k + ' · ' + axis.en, tl(paxLabel), timText, regText, tl(MICE.budget)].filter(Boolean);
    function ok() {
      MICE.busy = false; MICE.fail = null; MICE.crid = '';
      MICE.done = { ref: ref, recap: recap };
      localSave();
      miceRefreshHost();
      try { if (typeof window.toast === 'function') window.toast('✅ MICE RFP 접수 완료 · ' + ref); } catch (e) { }
      setTimeout(function () { try { var dEl = document.getElementById('mcRfpDone'); if (dEl) dEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e2) { } }, 60);
    }
    function fail(e) {
      MICE.busy = false;
      MICE.fail = { ref: ref, mailto: mailto, text: message };
      localSave();
      try { if (window.MM_LOG_ERROR) window.MM_LOG_ERROR('mice_rfp_submit_fail', { message: (e && e.message) || 'inquiries.insert failed', client_request_id: crid, ref: ref, corp_code: cfg.corp_code }); } catch (eL) { }
      miceRefreshHost();
      setTimeout(function () { miceScrollTo('#mcRfpFail'); }, 60);
    }
    if (typeof window.sbFetch !== 'function' || typeof window.sbOn !== 'function' || !window.sbOn()) { fail(); return; }
    MICE.busy = true;
    var btn = document.getElementById('mcSubmit');
    if (btn) { btn.disabled = true; btn.textContent = '⏳ ' + tl('접수 중…'); }
    function send(body) {
      return window.sbFetch('inquiries', { method: 'POST', body: body, headers: { 'Prefer': 'return=minimal' } });
    }
    send(payload).catch(function (e) {
      var m = String((e && e.message) || e || '');
      if (/corp_meta|PGRST204|column/i.test(m)) {
        var fb = JSON.parse(JSON.stringify(payload)); delete fb.corp_meta;
        return send(fb);
      }
      throw e;
    }).then(function () { ok(); }).catch(function (e) { fail(e); });
  }
  function miceBind() {
    if (window.__MM_CORP_MICE_BOUND__) return;
    window.__MM_CORP_MICE_BOUND__ = true;
    function inMice(t) { return !!(t && t.closest && t.closest('.mice-sheet')); }
    document.addEventListener('click', function (e) {
      var t = e.target; if (!t || !t.closest || !inMice(t) || !CORP.cfg) return;
      var sheet = document.getElementById('sheet'); if (!sheet || !sheet.classList.contains('open')) return;
      var b = t.closest('[data-mc-axis],[data-mc-purpose],[data-mc-pax],[data-mc-region],[data-mc-axis-cta],[data-mc-go],[data-mc-reset],[data-mc-copy]');
      if (!b) return;
      if (b.hasAttribute('data-mc-axis')) {
        MICE.axis = b.getAttribute('data-mc-axis') || 'M'; MICE.purpose = MICE.axis;
        micePaintAxis(); return;
      }
      if (b.hasAttribute('data-mc-purpose')) {
        MICE.purpose = b.getAttribute('data-mc-purpose') || 'M'; MICE.axis = MICE.purpose;
        micePaintAxis(); return;
      }
      if (b.hasAttribute('data-mc-pax')) { MICE.pax = b.getAttribute('data-mc-pax') || ''; miceReadDom(); miceRefreshHost(); return; }
      if (b.hasAttribute('data-mc-region')) { MICE.region = b.getAttribute('data-mc-region') || 'any'; miceReadDom(); miceRefreshHost(); return; }
      if (b.hasAttribute('data-mc-axis-cta')) {
        MICE.purpose = b.getAttribute('data-mc-axis-cta') || MICE.axis; MICE.axis = MICE.purpose;
        micePaintAxis(); miceScrollTo('#mcRfpWrap'); miceFlashForm();
        setTimeout(function () { var n = document.getElementById('mcName'); if (n && !MICE.name) { try { n.focus({ preventScroll: true }); } catch (er) { } } }, 360);
        return;
      }
      if (b.hasAttribute('data-mc-go')) {
        var g = b.getAttribute('data-mc-go');
        if (g === 'rfp') { miceScrollTo('#mcRfpWrap'); miceFlashForm(); }
        else if (g === 'portfolio') miceScrollTo('#mcPortWrap');
        return;
      }
      if (b.hasAttribute('data-mc-reset')) { MICE.done = null; MICE.fail = null; MICE.busy = false; miceRefreshHost(); miceScrollTo('#mcRfpWrap'); miceFlashForm(); return; }
      if (b.hasAttribute('data-mc-copy')) {
        var txt = (MICE.fail && MICE.fail.text) || '';
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { try { window.toast('📋 요청 내용을 복사했습니다'); } catch (e0) { } });
          else { window.toast('📋 길게 눌러 복사해 주세요'); }
        } catch (e1) { }
        return;
      }
    });
    document.addEventListener('input', function (e) {
      var t = e.target; if (!t || !t.closest || !inMice(t) || !t.id) return;
      if (t.id === 'mcCompany') MICE.company = t.value;
      else if (t.id === 'mcName') MICE.name = t.value;
      else if (t.id === 'mcEmail') MICE.email = t.value;
      else if (t.id === 'mcPhone') MICE.phone = t.value;
      else if (t.id === 'mcMemo') MICE.memo = t.value;
    });
    document.addEventListener('change', function (e) {
      var t = e.target; if (!t || !t.closest || !inMice(t) || !t.id) return;
      if (t.id === 'mcTiming') MICE.timing = t.value;
      else if (t.id === 'mcBudget') MICE.budget = t.value;
      else if (t.id === 'mcAgree') MICE.agree = !!t.checked;
    });
    document.addEventListener('submit', function (e) {
      var f = e.target; if (f && f.id === 'mcRfpForm') { e.preventDefault(); miceSubmit(); }
    });
  }


  /* ============================================================================
     🤝 2026-12-26 — 해외 바이어 매칭 · 해외 파트너 찾기 (Global Buyer Matching & Partner Finder)
       · 요청 폼: 대상 국가·지역 / 업종 / 목적 / 희망 시기·행사 / 필요 언어(복수) / 회사 소개 링크
                 / 간단 소개·요청 메모 / 담당자명 · 업무 이메일 · 연락처 / [필수] 개인정보 수집·이용 동의
       · 저장: 기존 inquiries 제출 흐름(sbFetch → POST inquiries · corp_meta) + client_request_id(재시도 같은 ID)
         서버 저장이 확인된 뒤에만 「접수 완료」를 표시합니다. 실패 시 성공 표시 금지 —
         입력값 유지 + 이 브라우저(sessionStorage)에만 임시 보관 + 메일·전화·다시 시도 안내.
       · 5단계 매칭 진행 트래커(샘플 진행 예시) — 실제 바이어·개인 연락처는 일절 공개하지 않습니다.
       · 기존 기업 역량(QR 동시 통역방 · 비자 대행 · Global Fare · MICE) 연계 밴드.
     ========================================================================== */
  var CSS8 = ''
    + '.corp-sheet.cx .cx-q.cx-q-wide{grid-column:1/-1;border-color:var(--cx-sky-line);background:linear-gradient(120deg,#EEF4FC 0%,#E7F4F1 100%)}'
    + '.corp-sheet.cx .cx-q.cx-q-wide .cx-q-ic{background:#fff}'
    + '.corp-sheet.cx .cx-q.cx-q-wide .cx-q-tx small{display:block;margin-top:2px;font-size:10.5px;font-weight:700;letter-spacing:-.01em;color:var(--cx-mut);line-height:1.3}'
    + '.corp-sheet.cx .cx-buyer .cx-sec-h h3{word-break:keep-all}'
    + '.corp-sheet.cx .cx-buyer .bm-sample{display:inline-flex;align-items:center;font-size:10.5px;font-weight:800;letter-spacing:.02em;color:#8A6A12;background:var(--cx-gold-soft);border:1px solid #EAD9A8;border-radius:999px;padding:3px 9px;white-space:nowrap}'
    + '.corp-sheet.cx .bm-steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}'
    + '.corp-sheet.cx .bm-step{position:relative;min-width:0;padding:14px 13px 13px;border-radius:16px;border:1px solid var(--cx-line);background:linear-gradient(180deg,#FFFFFF 0%,#F7FAFE 100%);box-shadow:0 14px 28px -26px rgba(30,90,168,.55);overflow:hidden}'
    + '.corp-sheet.cx .bm-step::before{content:"";position:absolute;left:0;right:0;top:0;height:3px;background:linear-gradient(90deg,#1E5AA8 0%,#5E95D8 60%,#019882 100%)}'
    + '.corp-sheet.cx .bm-step-n{display:inline-grid;place-items:center;min-width:30px;height:28px;padding:0 7px;border-radius:999px;background:var(--cx-sky);color:#fff;font-size:11.5px;font-weight:800;letter-spacing:.03em;font-variant-numeric:tabular-nums;box-shadow:0 6px 12px -8px rgba(30,90,168,.8)}'
    + '.corp-sheet.cx .bm-step-t{display:block;margin:9px 0 4px;font-size:13.5px;font-weight:800;letter-spacing:-.03em;color:var(--cx-ink);line-height:1.3;word-break:keep-all}'
    + '.corp-sheet.cx .bm-step-d{margin:0;font-size:11px;line-height:1.55;color:var(--cx-mut);font-weight:600;word-break:keep-all}'
    + '.corp-sheet.cx .bm-card{background:#fff;border-color:var(--cx-sky-line);scroll-margin-top:118px}'
    + '.corp-sheet.cx .bm-form{margin-top:12px;padding:14px 14px 12px;border:1px solid var(--cx-line);border-radius:16px;background:var(--cx-mist)}'
    + '.corp-sheet.cx .bm-auto{display:flex;flex-wrap:wrap;gap:5px 7px;align-items:center;margin:0 0 10px;font-size:11px;font-weight:700;color:#45605f}'
    + '.corp-sheet.cx .bm-auto span{display:inline-flex;align-items:center;gap:4px;background:#fff;border:1px solid var(--cx-sky-line);border-radius:999px;padding:4px 9px}'
    + '.corp-sheet.cx .bm-auto code{font-family:ui-monospace,Menlo,Consolas,monospace;font-weight:800;font-size:10.5px;color:var(--cx-sky-deep)}'
    + '.corp-sheet.cx .bm-row{margin:0 0 10px;min-width:0}'
    + '.corp-sheet.cx .bm-form label{display:block;font-size:11.5px;font-weight:800;color:#3E5674;margin:0 0 5px}'
    + '.corp-sheet.cx .bm-form .opt{font-weight:600;color:#8FA3BA}'
    + '.corp-sheet.cx .bm-form input,.corp-sheet.cx .bm-form select,.corp-sheet.cx .bm-form textarea{width:100%;box-sizing:border-box;height:44px;padding:0 11px;border:1.5px solid var(--cx-line);border-radius:12px;background:#fff;font:inherit;font-family:inherit;font-size:13.5px;color:var(--cx-ink)}'
    + '.corp-sheet.cx .bm-form textarea{height:auto;min-height:84px;padding:9px 11px;resize:vertical;line-height:1.5}'
    + '.corp-sheet.cx .bm-form input:focus,.corp-sheet.cx .bm-form select:focus,.corp-sheet.cx .bm-form textarea:focus{outline:none;border-color:var(--cx-sky);box-shadow:0 0 0 3px rgba(30,90,168,.14)}'
    + '.corp-sheet.cx .bm-chips{display:flex;flex-wrap:wrap;gap:6px}'
    + '.corp-sheet.cx .bm-chip{min-height:38px;padding:0 13px;border-radius:999px;border:1.5px solid var(--cx-sky-line);background:#fff;color:var(--cx-ink);font:inherit;font-family:inherit;font-size:12px;font-weight:800;cursor:pointer;white-space:nowrap}'
    + '.corp-sheet.cx .bm-chip:hover,.corp-sheet.cx .bm-chip:focus-visible{border-color:var(--cx-sky);outline:none}'
    + '.corp-sheet.cx .bm-chip.on{background:linear-gradient(135deg,#1E5AA8,#154785);border-color:transparent;color:#fff;box-shadow:0 8px 16px -12px rgba(30,90,168,.8)}'
    + '.corp-sheet.cx .bm-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}'
    + '.corp-sheet.cx .bm-agree{margin-top:4px;border-top:0;padding-top:0}'
    + '.corp-sheet.cx .bm-agree a{color:var(--cx-sky)}'
    + '.corp-sheet.cx .bm-err{color:#b4231f;font-size:11.5px;font-weight:800;min-height:16px;margin:4px 0 6px;line-height:1.45}'
    + '.corp-sheet.cx .bm-sub{width:100%;min-height:48px;font-size:14px;white-space:normal;line-height:1.3}'
    + '.corp-sheet.cx .bm-foot{margin:8px 0 0;font-size:10.5px;color:#67788C;line-height:1.5;text-align:center;font-weight:600}'
    + '.corp-sheet.cx .bm-done{margin-top:12px;background:#fff;border:1.5px solid #BFE8DC;border-radius:18px;padding:20px 14px;text-align:center;box-shadow:0 12px 28px -22px rgba(8,120,116,.65)}'
    + '.corp-sheet.cx .bm-done-badge{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:800;color:#0B7A47;background:#E7F8EF;border:1px solid #B9E8D0;border-radius:999px;padding:5px 12px;margin:0 0 8px}'
    + '.corp-sheet.cx .bm-done h4{margin:0 0 4px;font-size:17px;font-weight:800;letter-spacing:-.03em;color:var(--cx-ink)}'
    + '.corp-sheet.cx .bm-done p{margin:0;font-size:12px;color:var(--cx-mut);line-height:1.55}'
    + '.corp-sheet.cx .bm-done p.ref b{color:var(--cx-sky-deep)}'
    + '.corp-sheet.cx .bm-done p.ref code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:11px;font-weight:800;color:var(--cx-land);background:var(--cx-teal-soft);border:1px solid #BDE9E4;border-radius:6px;padding:1px 5px;margin-left:3px;white-space:nowrap}'
    + '.corp-sheet.cx .bm-recap{display:flex;flex-wrap:wrap;justify-content:center;gap:5px;margin:10px 0}'
    + '.corp-sheet.cx .bm-recap span{font-size:11px;font-weight:800;color:var(--cx-sky-deep);background:var(--cx-sky-soft);border:1px solid var(--cx-sky-line);border-radius:999px;padding:3px 9px}'
    + '.corp-sheet.cx .bm-done-acts{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:10px 0 0}'
    + '.corp-sheet.cx .bm-done-acts a,.corp-sheet.cx .bm-done-acts button{min-height:40px;padding:0 12px;border-radius:11px;font:inherit;font-family:inherit;font-size:12px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;gap:4px;text-decoration:none;cursor:pointer;white-space:nowrap}'
    + '.corp-sheet.cx .bm-done-acts a{border:1.5px solid var(--cx-sky-line);background:#fff;color:var(--cx-sky-deep)}'
    + '.corp-sheet.cx .bm-done-acts button{border:1.5px solid var(--cx-sky-line);background:var(--cx-sky-soft);color:var(--cx-sky-deep)}'
    + '.corp-sheet.cx .bm-fail{margin:12px 0 0;padding:12px;border-radius:14px;border:1.5px solid #F3D6A6;background:#FFF9EE}'
    + '.corp-sheet.cx .bm-fail b{display:block;font-size:13px;font-weight:800;color:#8A4B10;margin-bottom:4px;line-height:1.4}'
    + '.corp-sheet.cx .bm-fail p{margin:0 0 8px;font-size:11.5px;line-height:1.55;color:#6A4E20;word-break:keep-all}'
    + '.corp-sheet.cx .bm-fail-acts{display:flex;flex-wrap:wrap;gap:6px}'
    + '.corp-sheet.cx .bm-fail-acts a,.corp-sheet.cx .bm-fail-acts button{min-height:40px;padding:0 12px;border-radius:11px;font:inherit;font-family:inherit;font-size:12px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;gap:4px;text-decoration:none;cursor:pointer;white-space:nowrap;border:1.5px solid #E6CE9E;background:#fff;color:#6A4E0E}'
    + '.corp-sheet.cx .bm-fail-acts a:first-child{border:0;background:linear-gradient(135deg,#1E5AA8,#154785);color:#fff}'
    + '.corp-sheet.cx .bm-band{margin:14px 0 0;padding:16px 16px 14px;border-radius:20px;border:1px solid var(--cx-sky-line);background:linear-gradient(120deg,#F4F8FC 0%,#EAF2FB 55%,#E9F6F2 100%)}'
    + '.corp-sheet.cx .bm-band-h{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:0 0 10px}'
    + '.corp-sheet.cx .bm-band-h b{font-size:13px;font-weight:800;letter-spacing:-.02em;color:var(--cx-ink)}'
    + '.corp-sheet.cx .bm-band-h span{font-size:9.5px;font-weight:800;letter-spacing:.16em;color:#7C95B5}'
    + '.corp-sheet.cx .bm-band-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}'
    + '.corp-sheet.cx .bm-cap{display:flex;align-items:center;gap:8px;min-width:0;min-height:56px;padding:9px 11px;border-radius:14px;border:1px solid var(--cx-line);background:#fff;color:inherit;font:inherit;font-family:inherit;text-align:left;cursor:pointer;text-decoration:none;transition:border-color .15s,transform .15s}'
    + '.corp-sheet.cx .bm-cap:hover,.corp-sheet.cx .bm-cap:focus-visible{border-color:var(--cx-sky);outline:none;transform:translateY(-1px)}'
    + '.corp-sheet.cx .bm-cap-ic{flex:0 0 32px;width:32px;height:32px;border-radius:10px;display:grid;place-items:center;font-size:16px;line-height:1;background:var(--cx-sky-soft)}'
    + '.corp-sheet.cx .bm-cap-tx{min-width:0;display:flex;flex-direction:column;line-height:1.3}'
    + '.corp-sheet.cx .bm-cap-tx b{font-size:12px;font-weight:800;letter-spacing:-.02em;color:var(--cx-ink);word-break:keep-all}'
    + '.corp-sheet.cx .bm-cap-tx small{font-size:10px;font-weight:700;color:var(--cx-mut);line-height:1.35;margin-top:2px;word-break:keep-all}'
    + '.corp-sheet.cx .bm-cap-go{margin-left:auto;flex:none;color:var(--cx-sky);font-size:15px;font-weight:800;line-height:1}'
    + '@media (max-width:980px){.corp-sheet.cx .bm-steps{grid-template-columns:repeat(3,minmax(0,1fr))}.corp-sheet.cx .bm-band-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}'
    + '@media (max-width:760px){'
    + '.corp-sheet.cx .cx-q.cx-q-wide{flex-direction:row;min-height:56px;padding:8px 12px;gap:9px;text-align:left}'
    + '.corp-sheet.cx .cx-q.cx-q-wide .cx-q-tx{text-align:left}'
    + '.corp-sheet.cx .bm-steps{grid-template-columns:minmax(0,1fr);gap:8px}'
    + '.corp-sheet.cx .bm-step{display:grid;grid-template-columns:38px minmax(0,1fr);column-gap:10px;padding:12px 13px 12px 12px}'
    + '.corp-sheet.cx .bm-step-n{grid-row:1/3;align-self:start;margin-top:1px}'
    + '.corp-sheet.cx .bm-step-t{margin:0 0 3px}'
    + '.corp-sheet.cx .bm-two{grid-template-columns:minmax(0,1fr);gap:0}'
    + '.corp-sheet.cx .bm-form{padding:12px}'
    + '.corp-sheet.cx .bm-band{padding:14px 12px 12px;border-radius:18px}'
    + '}'
    + '@media (max-width:560px){.corp-sheet.cx .bm-band-grid{grid-template-columns:minmax(0,1fr)}}';

  var BM_REGIONS = ['일본', '중국', '동남아', '미주', '유럽', '중동', '기타'];
  var BM_INDUSTRIES = ['K-뷰티', '식품·F&B', '의료·헬스케어', 'IT·SaaS', '제조·소재', '패션·라이프스타일', '관광·호텔', '기타'];
  var BM_GOALS = ['수출 판로 개척', '수입·소싱', 'OEM/ODM', 'MOU·업무협약', '현지 법인·지사', '박람회 미팅'];
  var BM_LANGS = ['한국어', '영어', '일본어', '중국어', '기타'];
  var BM_STEPS = [
    { n: '01', t: '요청 접수', d: '국가·업종·목적·시기를 폼으로 접수하면 담당 매니저가 배정되고 접수번호가 발급됩니다.' },
    { n: '02', t: '후보 리스트업', d: '현지 네트워크와 공개 전시·협회 정보로 후보를 추리고, 업종·규모·거래 조건으로 비교표를 만듭니다.' },
    { n: '03', t: '1:1 미팅 확정', d: '일정·장소·통역 언어를 조율하고 미팅 어젠다를 사전에 공유합니다.' },
    { n: '04', t: '통역·차량·호텔 연결', d: 'QR 동시 통역방과 의전 차량·호텔·식사 동선을 한 번에 연결합니다.' },
    { n: '05', t: '미팅 후속 리포트', d: '미팅 요약과 후속 액션, 견적·계약 체크리스트를 정리해 드립니다.' }
  ];
  var BM = { region: '', industry: '', goal: '', timing: '', langs: [], profile: '', notes: '', name: '', email: '', phone: '', agree: false, busy: false, done: null, fail: null, crid: '' };

  function bmStepsHTML() {
    return '<ol class="bm-steps">' + BM_STEPS.map(function (s) {
      return '<li class="bm-step"><span class="bm-step-n" aria-hidden="true">' + esc(s.n) + '</span>' +
        '<b class="bm-step-t">' + esc(tl(s.t)) + '</b>' +
        '<p class="bm-step-d">' + esc(tl(s.d)) + '</p></li>';
    }).join('') + '</ol>';
  }
  function bmFormHTML() {
    var cfg = CORP.cfg; if (!cfg) return '';
    var regChips = BM_REGIONS.map(function (r) {
      var on = BM.region === r;
      return '<button type="button" class="bm-chip' + (on ? ' on' : '') + '" data-bm-region="' + esc(r) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + esc(tl(r)) + '</button>';
    }).join('');
    var langChips = BM_LANGS.map(function (l) {
      var on = BM.langs.indexOf(l) >= 0;
      return '<button type="button" class="bm-chip' + (on ? ' on' : '') + '" data-bm-lang="' + esc(l) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + esc(tl(l)) + '</button>';
    }).join('');
    var indOpts = '<option value="">' + esc(tl('선택해 주세요')) + '</option>' + BM_INDUSTRIES.map(function (x) {
      return '<option value="' + esc(x) + '"' + (BM.industry === x ? ' selected' : '') + '>' + esc(tl(x)) + '</option>';
    }).join('');
    var goalOpts = '<option value="">' + esc(tl('선택해 주세요')) + '</option>' + BM_GOALS.map(function (x) {
      return '<option value="' + esc(x) + '"' + (BM.goal === x ? ' selected' : '') + '>' + esc(tl(x)) + '</option>';
    }).join('');
    return '<form id="bmForm" class="bm-form" autocomplete="off" novalidate>' +
      '<div class="bm-auto"><span>🏢 <b>' + esc(cfg.company_name) + '</b></span><span>' + esc(tl('기업코드')) + ' <code>' + esc(dcode(cfg)) + '</code></span></div>' +
      '<div class="bm-row"><label id="bmRegionLb">' + esc(tl('대상 국가·지역')) + ' <span class="opt">*</span></label>' +
        '<div class="bm-chips" role="group" aria-labelledby="bmRegionLb">' + regChips + '</div></div>' +
      '<div class="bm-two">' +
        '<div class="bm-row"><label for="bmIndustry">' + esc(tl('업종')) + ' <span class="opt">*</span></label><select id="bmIndustry" name="industry">' + indOpts + '</select></div>' +
        '<div class="bm-row"><label for="bmGoal">' + esc(tl('목적')) + ' <span class="opt">*</span></label><select id="bmGoal" name="goal">' + goalOpts + '</select></div>' +
      '</div>' +
      '<div class="bm-row"><label for="bmTiming">' + esc(tl('희망 시기 · 행사')) + ' <span class="opt">' + esc(tl('(선택)')) + '</span></label>' +
        '<input id="bmTiming" name="timing" maxlength="60" value="' + esc(BM.timing) + '" placeholder="' + esc(tl('예: 2027-03 코엑스 / 2027-05 도쿄')) + '"></div>' +
      '<div class="bm-row"><label id="bmLangLb">' + esc(tl('필요 언어')) + ' <span class="opt">(' + esc(tl('복수 선택')) + ')</span></label>' +
        '<div class="bm-chips" role="group" aria-labelledby="bmLangLb">' + langChips + '</div></div>' +
      '<div class="bm-row"><label for="bmProfile">' + esc(tl('회사 소개 링크')) + ' <span class="opt">' + esc(tl('(선택)')) + '</span></label>' +
        '<input id="bmProfile" name="profile" type="url" inputmode="url" maxlength="200" value="' + esc(BM.profile) + '" placeholder="' + esc(tl('예: https://www.company.com/about')) + '"></div>' +
      '<div class="bm-row"><label for="bmNotes">' + esc(tl('간단 소개 · 요청 메모')) + '</label>' +
        '<textarea id="bmNotes" name="notes" rows="3" maxlength="600" placeholder="' + esc(tl('예: K-뷰티 브랜드로 일본 드럭스토어 입점 바이어 미팅을 찾고 있습니다. 샘플 테스트와 유통 조건 상담 희망.')) + '">' + esc(BM.notes) + '</textarea></div>' +
      '<div class="bm-two">' +
        '<div class="bm-row"><label for="bmName">' + esc(tl('담당자명')) + ' <span class="opt">*</span></label><input id="bmName" name="name" maxlength="40" value="' + esc(BM.name) + '" placeholder="' + esc(tl('예: 김민수 과장')) + '"></div>' +
        '<div class="bm-row"><label for="bmEmail">' + esc(tl('업무 이메일')) + '</label><input id="bmEmail" name="email" type="email" maxlength="80" value="' + esc(BM.email) + '" placeholder="name@company.com"></div>' +
      '</div>' +
      '<div class="bm-row"><label for="bmPhone">' + esc(tl('연락처')) + ' <span class="opt">(' + esc(tl('이메일 또는 연락처 중 하나')) + ')</span></label><input id="bmPhone" name="phone" type="tel" maxlength="30" value="' + esc(BM.phone) + '" placeholder="010-0000-0000"></div>' +
      '<label class="ag-ck bm-agree"><input type="checkbox" id="bmAgree" name="privacy_agree"' + (BM.agree ? ' checked' : '') + '><span class="ag-tx"><b>' + esc(tl('[필수] 개인정보 수집·이용에 동의합니다')) + '</b><a href="/privacy.html" target="_blank" rel="noopener">' + esc(tl('개인정보처리방침 보기 →')) + '</a></span></label>' +
      '<p class="bm-err" id="bmErr" role="alert"></p>' +
      '<button type="submit" class="cx-btn bm-sub" id="bmSubmit">' + (BM.busy ? '⏳ ' + esc(tl('접수 중…')) : '🤝 ' + esc(tl('매칭 요청 보내기'))) + '</button>' +
      '<p class="bm-foot">' + esc(tl('접수는')) + ' <b>' + esc(dcode(cfg)) + '</b> ' + esc(tl('코드로 멤버스 올인원에 등록되며, 담당자가 확인 후 후보 리스트와 미팅 가능 일정을 회신합니다.')) + '</p>' +
      '</form>';
  }
  function bmRecapOf(d) {
    if (!d) return [];
    var out = [];
    if (d.region) out.push(tl(d.region));
    if (d.industry) out.push(tl(d.industry));
    if (d.goal) out.push(tl(d.goal));
    if (d.timing) out.push(d.timing);
    if (d.langs && d.langs.length) out.push(d.langs.map(function (l) { return tl(l); }).join(' · '));
    return out;
  }
  function bmDoneHTML() {
    var cfg = CORP.cfg; if (!cfg) return '';
    var d = BM.done || {};
    return '<div class="bm-done" id="bmDone" role="status">' +
      '<div class="bm-done-badge">✅ ' + esc(tl('접수 완료')) + '</div>' +
      '<h4>' + esc(tl('해외 바이어 · 파트너 찾기 요청이 접수되었습니다')) + '</h4>' +
      '<p class="ref">' + esc(tl('접수번호')) + ' <b>' + esc(d.ref || '') + '</b> · ' + esc(tl('기업코드')) + ' <code>' + esc(dcode(cfg)) + '</code></p>' +
      '<div class="bm-recap">' + bmRecapOf(d).map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>' +
      '<p>' + esc(tl('담당자가 확인 후 후보 리스트와 미팅 가능 일정을 회신드립니다. 영업시간 30분 안에 연락드립니다.')) + '</p>' +
      '<div class="bm-done-acts">' +
        '<a href="tel:+827075475947">📞 070-7547-5947</a>' +
        '<a href="https://pf.kakao.com/_Uxjjen" target="_blank" rel="noopener">💬 ' + esc(tl('카카오톡 채널')) + '</a>' +
        '<button type="button" data-bm-reset>' + esc(tl('새 매칭 요청 작성')) + '</button>' +
      '</div></div>';
  }
  function bmFailHTML() {
    var f = BM.fail || {};
    return '<div class="bm-fail" id="bmFail" role="alert">' +
      '<b>⚠️ ' + esc(tl('접수 연결이 잠시 지연되고 있어요')) + ' · ' + esc(tl('서버에 저장되지 않았습니다')) + '</b>' +
      '<p>' + esc(tl('적은 내용은 이 브라우저에만 임시 보관했습니다. 아래 메일 보내기를 누르면 같은 내용이 메일로 열립니다.')) + ' (<b>memberstour@kakao.com</b>)</p>' +
      '<div class="bm-fail-acts">' +
        '<a id="bmMailto" href="' + esc(f.mailto || 'mailto:memberstour@kakao.com') + '">✉️ ' + esc(tl('메일로 보내기')) + '</a>' +
        '<button type="button" data-bm-copy="1">📋 ' + esc(tl('요청 내용 복사')) + '</button>' +
        '<button type="button" data-bm-retry="1">↻ ' + esc(tl('다시 시도')) + '</button>' +
        '<a href="tel:+827075475947">📞 070-7547-5947</a>' +
      '</div>' +
      '<p style="margin-top:8px">' + esc(tl('잠시 후 다시 접수하거나 위 메일·전화로 보내 주세요.')) + '</p>' +
      '</div>';
  }
  function bmHostHTML() {
    if (BM.done) return bmDoneHTML();
    return (BM.fail ? bmFailHTML() : '') + bmFormHTML();
  }
  function bmBandHTML() {
    var items = [
      { ic: '🗣️', t: '15개 국어 QR 동시 통역방', d: '미팅·세미나 현장에서 QR로 즉시 연결하는 실시간 통역', act: 'interp' },
      { ic: '🛂', t: '비자·전자입국 대행', d: 'K-ETA · ESTA · 중국·일본·동남아·유럽 비자', go: '#cxVisa' },
      { ic: '✈️', t: '해외 출발 항공권 (Global Fare)', d: '해외 지사·현장 근무자의 출발 도시 기준 항공 견적', go: '#cxGlobalFare' },
      { ic: '🏛️', t: 'COEX·KINTEX·BEXCO 박람회·MICE 연계', d: '전시·박람회 참관 · 부스 운영 · MICE 맞춤 RFP', go: '#corpSecMice' }
    ];
    var cards = items.map(function (x) {
      var inner = '<span class="bm-cap-ic" aria-hidden="true">' + x.ic + '</span>' +
        '<span class="bm-cap-tx"><b>' + esc(tl(x.t)) + '</b><small>' + esc(tl(x.d)) + '</small></span>' +
        '<span class="bm-cap-go" aria-hidden="true">›</span>';
      if (x.act) return '<button type="button" class="bm-cap" data-corp-act="' + esc(x.act) + '">' + inner + '</button>';
      return '<button type="button" class="bm-cap" data-cx-go="' + esc(x.go) + '">' + inner + '</button>';
    }).join('');
    return '<div class="bm-band" aria-label="' + esc(tl('함께 연결되는 기업 역량')) + '">' +
      '<div class="bm-band-h"><b>' + esc(tl('함께 연결되는 기업 역량')) + '</b><span>ONE-STOP CORPORATE</span></div>' +
      '<div class="bm-band-grid">' + cards + '</div></div>';
  }
  function cxBuyerSectionHTML() {
    var cfg = CORP.cfg; if (!cfg) return '';
    return '<section class="cx-sec cx-buyer" id="corpSecBuyer" aria-labelledby="cxHBuyer">' +
      '<div class="cx-sec-h"><span class="cx-sec-n" aria-hidden="true">06</span><div><h3 id="cxHBuyer">🤝 ' + esc(tl('해외 바이어 매칭 · 해외 파트너 찾기')) + '</h3>' +
        '<p>' + esc(tl('원하는 국가·업종·목적을 적으면 현지 바이어·파트너 후보를 찾아 1:1 미팅과 통역·차량·호텔, 미팅 후속 리포트까지 연결합니다.')) + '</p></div></div>' +
      '<div class="cx-sub-h">' + esc(tl('매칭 진행 5단계')) + ' <span class="bm-sample">' + esc(tl('샘플 진행 예시')) + '</span></div>' +
      bmStepsHTML() +
      '<p class="cx-note">' + esc(tl('※ 위 5단계는 샘플 진행 예시입니다. 실제 바이어·파트너의 실명과 연락처는 공개하지 않으며, 미팅이 확정된 뒤 담당자가 안전하게 안내합니다.')) + '</p>' +
      '<div class="cx-card bm-card" id="cxBuyer">' +
        '<div class="cx-card-h"><span class="cx-card-ic" aria-hidden="true">🤝</span><div><b>' + esc(tl('해외 바이어 · 파트너 찾기 요청')) + '</b>' +
          '<small>' + esc(tl('국가·업종·목적만 골라 주세요. 담당자가 후보 리스트와 미팅 일정을 회신드립니다.')) + '</small></div></div>' +
        '<div id="bmHost">' + bmHostHTML() + '</div>' +
      '</div>' +
      bmBandHTML() +
      '</section>';
  }
  /* ──────────────────────────────────────────────────────────────
     💍 2026-12-27 — /corp/ 07 임직원 허니문 · 결혼 축하 프라이빗 복지 구좌  [corp-honeymoon-20261227]
     · 기업 복리후생·경조사 담당자가 임직원 결혼 축하 허니문을
       법인 바우처·선택적 복지포인트 또는 맞춤 견적으로 한 번에 준비.
     · 인기 허니문 3코스 (발리 프라이빗 풀빌라 · 몰디브 올인클루시브 · 유럽 1~2도시 장기 체류)
       — 가격은 임의 확정가 없이 「상담 후 확정가 · 법인 복지 특가 문의」.
     · 스드메(K-웨딩) 결혼 준비 복지 연계 — 스드메 → 결혼 축하 바우처·복지포인트 → 프라이빗 허니문 → 24시간 AI/SOS 돌발케어.
     · 기업 HR 담당자가 좋아하는 포인트 4가지 · 맞춤 상담 CTA → 기존 견적 시트(quoteSheet) → inquiries 접수.
     ============================================================== */
  var HM_COURSES = [
    { k: 'bali', n: '01', ic: '🏝️', tag: '관광 + 휴양', t: '발리 프라이빗 풀빌라', dest: '발리',
      d: '한적한 프라이빗 풀빌라에서 플로팅 조식과 현지 스냅, 스파·마사지까지 — 관광과 휴양을 한 번에 누리는 허니문.',
      f: ['프라이빗 풀빌라', '플로팅 조식', '현지 스냅 촬영 옵션', '스파 · 마사지 옵션'] },
    { k: 'maldives', n: '02', ic: '🌊', tag: '올인클루시브', t: '몰디브 올인클루시브', dest: '몰디브',
      d: '수상 빌라에서 식사·주류까지 포함된 프라이빗 라군에서 깊이 쉬는 허니문.',
      f: ['수상 빌라', '식사 · 주류 포함 (올인클루시브)', '프라이빗 라군 휴양', '허니문 전용 리조트 옵션'] },
    { k: 'europe', n: '03', ic: '🏛️', tag: '장기 체류', t: '유럽 1~2도시 장기 체류', dest: '유럽 (이탈리아 · 스페인 · 그리스 등)',
      d: '이탈리아 · 스페인 · 그리스 등 한두 도시에서 천천히 깊이 쉬는 맞춤 프라이빗 동선.',
      f: ['이탈리아 · 스페인 · 그리스 등', '1~2도시 장기 체류', '맞춤 프라이빗 동선', '현지 통역 · 이동 지원 옵션'] }
  ];
  var HM_SDME = { k: 'sdme', n: '04', ic: '💐', t: '스드메(K-웨딩) 결혼 준비 복지 연계', dest: '스드메(K-웨딩)' };
  var HM_POINTS = [
    { ic: '🎁', t: '법인 바우처 · 선택적 복지포인트 연계 가능', d: '기업 바우처와 선택적 복지포인트로 임직원 결혼 축하 허니문을 지원할 수 있습니다.' },
    { ic: '💌', t: '결혼 축하 기프트카드 · 메시지 카드 옵션', d: '축하 메시지 카드와 기프트카드를 함께 발행해 임직원의 새 출발을 축하합니다.' },
    { ic: '🧭', t: '100% 자유 · 프라이빗 맞춤 설계', d: '단체 패키지 강요 없이 예비부부 취향대로 일정을 설계합니다.' },
    { ic: '❤️', t: '15개 국어 QR 통역방 + 24시간 지니 AI/SOS 돌발케어', d: '지연 · 날씨 · 병원 같은 돌발 상황까지 24시간 챙기는 허니문 전용 안전망.', hx: true }
  ];
  var HM_FLOW = ['스드메(K-웨딩)', '결혼 축하 바우처·복지포인트', '프라이빗 허니문', '24시간 AI/SOS 돌발케어'];

  function hmCourseCardHTML(c) {
    return '<article class="hm-card" data-hm-card="' + esc(c.k) + '">' +
      '<div class="hm-card-top"><span class="hm-n" aria-hidden="true">' + esc(c.n) + '</span>' +
        '<span class="hm-tag">' + esc(tl(c.tag)) + '</span>' +
        '<span class="hm-ic" aria-hidden="true">' + c.ic + '</span></div>' +
      '<h4>' + esc(tl(c.t)) + '</h4>' +
      '<p class="hm-desc">' + esc(tl(c.d)) + '</p>' +
      '<ul class="hm-feat">' + c.f.map(function (x) { return '<li>' + esc(tl(x)) + '</li>'; }).join('') + '</ul>' +
      '<div class="hm-price"><b>' + esc(tl('상담 후 확정가')) + '</b><span>' + esc(tl('법인 복지 특가 문의')) + '</span></div>' +
      '<button type="button" class="hm-cta" data-corp-act="quote-honey" data-hm-course="' + esc(c.k) + '" aria-label="' + esc(tl(c.t) + ' — ' + tl('이 코스로 상담 요청')) + '">' + esc(tl('이 코스로 상담 요청')) + '</button>' +
    '</article>';
  }
  function hmSdmeHTML() {
    var flow = HM_FLOW.map(function (x, i) {
      return '<li class="hm-flow-i"><span class="hm-flow-n" aria-hidden="true">' + (i + 1) + '</span><span>' + esc(tl(x)) + '</span></li>';
    }).join('');
    return '<div class="hm-sdme" id="cxHoneymoonSdme">' +
      '<div class="hm-sdme-hd">' +
        '<span class="hm-sdme-ic" aria-hidden="true">💐</span>' +
        '<div class="hm-sdme-tx"><span class="hm-sdme-k">K-WEDDING · SDEUME</span>' +
          '<h4>' + esc(tl(HM_SDME.t)) + '</h4>' +
          '<p>' + esc(tl('스튜디오 · 드레스 · 메이크업 결혼 준비를 기업 복지로 연결하고, 결혼 축하부터 허니문까지 한 장의 흐름으로 준비합니다.')) + '</p></div>' +
      '</div>' +
      '<ol class="hm-flow" aria-label="' + esc(tl('임직원 결혼 복지 한 장의 흐름')) + '">' + flow + '</ol>' +
      '<ul class="hm-feat hm-sdme-feat">' +
        '<li>' + esc(tl('스튜디오 · 드레스 · 메이크업 (K-웨딩)')) + '</li>' +
        '<li>' + esc(tl('결혼 준비 비용 복지포인트·바우처 연계 상담')) + '</li>' +
        '<li>' + esc(tl('허니문과 함께 한 번에 설계')) + '</li>' +
      '</ul>' +
      '<div class="hm-sdme-foot">' +
        '<div class="hm-price"><b>' + esc(tl('상담 후 확정가')) + '</b><span>' + esc(tl('법인 복지 특가 문의')) + '</span></div>' +
        '<button type="button" class="hm-cta" data-corp-act="quote-honey" data-hm-course="sdme">' + esc(tl('스드메 상담 요청')) + '</button>' +
      '</div>' +
    '</div>';
  }
  function cxHoneySectionHTML() {
    var cfg = CORP.cfg; if (!cfg) return '';
    var chips = '<span class="hm-chip heart">💍 ' + esc(tl('결혼 축하')) + '</span>' +
      '<span class="hm-chip gold">' + esc(tl('프라이빗 허니문')) + '</span>' +
      '<span class="hm-chip">' + esc(tl('법인 바우처')) + '</span>' +
      '<span class="hm-chip">' + esc(tl('선택적 복지포인트')) + '</span>';
    var points = HM_POINTS.map(function (p) {
      return '<div class="hm-hr' + (p.hx ? ' hm-hr-hx' : '') + '">' +
        '<span class="hm-hr-ic" aria-hidden="true">' + p.ic + '</span>' +
        '<div class="hm-hr-bd"><b>' + esc(tl(p.t)) + '</b><p>' + esc(tl(p.d)) + '</p></div></div>';
    }).join('');
    return '<section class="cx-sec cx-honey" id="corpSecHoneymoon" aria-labelledby="cxHHoney">' +
      '<div class="cx-sec-h"><span class="cx-sec-n" aria-hidden="true">07</span><div><h3 id="cxHHoney">💍 ' + esc(tl('임직원 허니문')) + '</h3>' +
        '<p>' + esc(tl('임직원 결혼 축하 허니문을 법인 바우처·복지포인트 또는 맞춤 견적으로 한 번에 준비하는 프라이빗 복지 구좌.')) + '</p></div></div>' +
      '<div class="hm-chips">' + chips + '</div>' +
      '<div class="cx-sub-h">' + esc(tl('인기 허니문 3코스')) + ' <span class="hm-note-chip">' + esc(tl('2026 여행 트렌드 기준')) + '</span></div>' +
      '<div class="hm-courses">' + HM_COURSES.map(hmCourseCardHTML).join('') + '</div>' +
      hmSdmeHTML() +
      '<div class="cx-sub-h">🎁 ' + esc(tl('기업 HR 담당자가 좋아하는 포인트')) + '</div>' +
      '<div class="hm-hrs">' + points + '</div>' +
      '<div class="hm-band" id="cxHoneymoon">' +
        '<div class="hm-band-l">' +
          '<b>' + esc(tl('우리 회사 임직원 허니문 맞춤 상담')) + '</b>' +
          '<p>' + esc(tl('법인 바우처 · 복지포인트 또는 맞춤 견적으로 한 번에 준비해 드립니다.')) + '</p>' +
          '<p class="hm-contact"><span class="hm-contact-k">' + esc(tl('공식 상담')) + '</span>' +
            '<a href="tel:+827075475947">📞 070-7547-5947</a>' +
            '<a href="mailto:memberstour@kakao.com">✉️ memberstour@kakao.com</a></p>' +
        '</div>' +
        '<div class="hm-band-r">' +
          '<button type="button" class="cx-btn" data-corp-act="quote-honey">💍 ' + esc(tl('맞춤 상담 요청')) + '</button>' +
        '</div>' +
      '</div>' +
      '<p class="cx-note">' + esc(tl('※ 가격은 상담 후 확정가이며, 실제 조건·정산은 상담 후 확정됩니다.')) + '</p>' +
    '</section>';
  }
  function bmReadDom() {
    var v = function (id) { var el = document.getElementById(id); return el ? String(el.value || '').trim() : ''; };
    if (document.getElementById('bmIndustry')) BM.industry = v('bmIndustry');
    if (document.getElementById('bmGoal')) BM.goal = v('bmGoal');
    if (document.getElementById('bmTiming')) BM.timing = v('bmTiming');
    if (document.getElementById('bmProfile')) BM.profile = v('bmProfile');
    if (document.getElementById('bmNotes')) BM.notes = v('bmNotes');
    if (document.getElementById('bmName')) BM.name = v('bmName');
    if (document.getElementById('bmEmail')) BM.email = v('bmEmail');
    if (document.getElementById('bmPhone')) BM.phone = v('bmPhone');
    var agEl = document.getElementById('bmAgree'); if (agEl) BM.agree = !!agEl.checked;
  }
  function bmErr(msg) {
    var e = document.getElementById('bmErr'); if (e) e.textContent = msg || '';
    try { if (msg && typeof window.toast === 'function') window.toast(msg); } catch (x) { }
  }
  function bmCode() {
    var d = new Date(), p = function (n) { return String(n).padStart(2, '0'); };
    var s = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', r = '';
    for (var i = 0; i < 4; i++) r += s.charAt(Math.floor(Math.random() * s.length));
    return 'BR-' + String(d.getFullYear()).slice(2) + p(d.getMonth() + 1) + p(d.getDate()) + '-' + r;
  }
  function bmRefreshHost() {
    var host = document.getElementById('bmHost'); if (host) host.innerHTML = bmHostHTML();
    try { if (window.MM_I18N && typeof MM_I18N.apply === 'function' && MM_I18N.lang() !== 'ko') setTimeout(function () { try { MM_I18N.apply(); } catch (e) { } }, 40); } catch (e0) { }
  }
  function bmScrollTo(sel) {
    var el = document.querySelector(sel); if (!el) return;
    try { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { try { el.scrollIntoView(); } catch (e2) { } }
  }
  function bmSubmit() {
    var cfg = CORP.cfg; if (!cfg || BM.busy) return;
    bmReadDom();
    bmErr('');
    if (!BM.region) { bmErr(tl('대상 국가·지역을 선택해 주세요.')); return; }
    if (!BM.industry) { bmErr(tl('업종을 선택해 주세요.')); return; }
    if (!BM.goal) { bmErr(tl('목적을 선택해 주세요.')); return; }
    if (!BM.name) { bmErr(tl('담당자명을 입력해 주세요.')); return; }
    if (!BM.email && !BM.phone) { bmErr(tl('이메일 또는 연락처를 하나 이상 입력해 주세요.')); return; }
    if (BM.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(BM.email)) { bmErr(tl('이메일 주소를 확인해 주세요.')); return; }
    if (BM.phone && !/^[0-9+\-\s()]{8,20}$/.test(BM.phone)) { bmErr(tl('연락처 번호를 확인해 주세요.')); return; }
    if (BM.profile && !/^https?:\/\/[^\s]+\.[^\s]+/i.test(BM.profile)) { bmErr(tl('회사 소개 링크는 http:// 또는 https:// 로 시작하는 주소를 적어 주세요.')); return; }
    if (!BM.agree) { bmErr(tl('개인정보 수집·이용 동의를 확인해 주세요.')); var mag = document.getElementById('bmAgree'); if (mag) try { mag.focus(); } catch (e0) { } return; }
    var ref = bmCode();
    var crid = BM.crid || (BM.crid = (typeof window.MM_UUID === 'function' ? window.MM_UUID() : ('bm-' + Date.now() + '-' + Math.random().toString(16).slice(2, 10))));
    var meta = {
      inquiry_type: 'buyer_match', kind: 'buyer_match', corp_code: cfg.corp_code, company_name: cfg.company_name,
      region: BM.region, industry: BM.industry, goal: BM.goal, timing: BM.timing,
      langs: BM.langs.slice(), profile_url: BM.profile, notes: BM.notes,
      requester: BM.name, email: BM.email, phone: BM.phone,
      ref: ref, client_request_id: crid, source: 'corp_buyer_match', at: new Date().toISOString()
    };
    var lines = [];
    lines.push('[해외 바이어 매칭 요청] ' + ref);
    lines.push('회사: ' + cfg.company_name + ' (' + cfg.corp_code + ')');
    lines.push('대상 국가·지역: ' + BM.region);
    lines.push('업종: ' + BM.industry);
    lines.push('목적: ' + BM.goal);
    if (BM.timing) lines.push('희망 시기·행사: ' + BM.timing);
    lines.push('필요 언어: ' + (BM.langs.length ? BM.langs.join(', ') : '협의'));
    if (BM.profile) lines.push('회사 소개 링크: ' + BM.profile);
    lines.push('담당자: ' + BM.name + (BM.email ? ' · 이메일: ' + BM.email : '') + (BM.phone ? ' · 연락처: ' + BM.phone : ''));
    if (BM.notes) lines.push('간단 소개·요청 메모: ' + BM.notes.replace(/\n/g, ' '));
    lines.push('[개인정보 수집·이용 동의] 예');
    lines.push('[요청ID] ' + crid);
    lines.push('[CORP_META] ' + JSON.stringify(meta));
    lines.push('[기업: ' + cfg.corp_code + ' · ' + cfg.company_name + ']');
    var message = lines.join('\n');
    var mailSubject = '[해외 바이어 매칭 요청] ' + ref + ' · ' + cfg.company_name;
    var mailto = 'mailto:memberstour@kakao.com?subject=' + encodeURIComponent(mailSubject) + '&body=' + encodeURIComponent(message);
    var payload = {
      kind: 'buyer_match', name: BM.name, phone: BM.phone, email: BM.email, message: message,
      lang: 'ko', status: 'new', site: 'mantoman', agent_code: cfg.corp_code, corp_meta: meta
    };
    function localSave(saved) {
      try {
        var arr = JSON.parse(sessionStorage.getItem('mm_bm_req_local_v1') || '[]');
        arr.unshift({ ref: ref, saved: !!saved, payload: payload, at: new Date().toISOString() });
        sessionStorage.setItem('mm_bm_req_local_v1', JSON.stringify(arr.slice(0, 10)));
      } catch (e0) { }
    }
    function ok() {
      BM.busy = false; BM.fail = null; BM.crid = '';
      BM.done = { ref: ref, region: BM.region, industry: BM.industry, goal: BM.goal, langs: BM.langs.slice(), timing: BM.timing };
      localSave(true);
      bmRefreshHost();
      try { if (typeof window.toast === 'function') window.toast('✅ ' + tl('접수 완료') + ' · ' + ref); } catch (e0) { }
      setTimeout(function () { var dEl = document.getElementById('bmDone'); if (dEl) { try { dEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e2) { } } }, 60);
    }
    function fail(e) {
      BM.busy = false;
      BM.fail = { ref: ref, mailto: mailto, text: message };
      localSave(false);
      try { if (window.MM_LOG_ERROR) window.MM_LOG_ERROR('buyer_match_submit_fail', { message: (e && e.message) || 'inquiries.insert failed', client_request_id: crid, ref: ref, corp_code: cfg.corp_code }); } catch (eL) { }
      bmRefreshHost();
      setTimeout(function () { var fEl = document.getElementById('bmFail'); if (fEl) { try { fEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e2) { } } }, 60);
    }
    if (typeof window.sbFetch !== 'function' || typeof window.sbOn !== 'function' || !window.sbOn()) { fail(new Error('supabase not configured')); return; }
    BM.busy = true;
    var btn = document.getElementById('bmSubmit');
    if (btn) { btn.disabled = true; btn.setAttribute('aria-busy', 'true'); btn.textContent = '⏳ ' + tl('접수 중…'); }
    function send(body) {
      return window.sbFetch('inquiries', { method: 'POST', body: body, headers: { 'Prefer': 'return=minimal' } });
    }
    send(payload).catch(function (e) {
      var m = String((e && e.message) || e || '');
      if (/corp_meta|PGRST204|column/i.test(m)) { var fb = JSON.parse(JSON.stringify(payload)); delete fb.corp_meta; return send(fb); }
      throw e;
    }).then(function () { ok(); }).catch(function (e) { fail(e); });
  }
  function bmBind() {
    if (window.__MM_CORP_BM_BOUND__) return;
    window.__MM_CORP_BM_BOUND__ = true;
    function inBm(t) { return !!(t && t.closest && t.closest('#corpSecBuyer')); }
    document.addEventListener('click', function (e) {
      var t = e.target; if (!t || !t.closest || !inBm(t) || !CORP.cfg) return;
      var b = t.closest('[data-bm-region],[data-bm-lang],[data-bm-reset],[data-bm-copy],[data-bm-retry]');
      if (!b) return;
      if (b.hasAttribute('data-bm-region')) { BM.region = b.getAttribute('data-bm-region') || ''; bmReadDom(); bmRefreshHost(); return; }
      if (b.hasAttribute('data-bm-lang')) {
        var lg = b.getAttribute('data-bm-lang') || '', i = BM.langs.indexOf(lg);
        if (i >= 0) BM.langs.splice(i, 1); else if (lg) BM.langs.push(lg);
        bmReadDom(); bmRefreshHost(); return;
      }
      if (b.hasAttribute('data-bm-reset')) { BM.done = null; BM.fail = null; BM.busy = false; bmRefreshHost(); bmScrollTo('#cxBuyer'); return; }
      if (b.hasAttribute('data-bm-retry')) { BM.fail = null; bmRefreshHost(); setTimeout(bmSubmit, 30); return; }
      if (b.hasAttribute('data-bm-copy')) {
        var txt = (BM.fail && BM.fail.text) || '';
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { try { window.toast('📋 ' + tl('요청 내용을 복사했습니다')); } catch (e0) { } });
          else { try { window.toast('📋 ' + tl('길게 눌러 복사해 주세요')); } catch (e1) { } }
        } catch (e2) { }
        return;
      }
    });
    document.addEventListener('input', function (e) {
      var t = e.target; if (!t || !inBm(t) || !t.id) return;
      if (t.id === 'bmTiming') BM.timing = t.value;
      else if (t.id === 'bmProfile') BM.profile = t.value;
      else if (t.id === 'bmNotes') BM.notes = t.value;
      else if (t.id === 'bmName') BM.name = t.value;
      else if (t.id === 'bmEmail') BM.email = t.value;
      else if (t.id === 'bmPhone') BM.phone = t.value;
    });
    document.addEventListener('change', function (e) {
      var t = e.target; if (!t || !inBm(t) || !t.id) return;
      if (t.id === 'bmIndustry') BM.industry = t.value;
      else if (t.id === 'bmGoal') BM.goal = t.value;
      else if (t.id === 'bmAgree') BM.agree = !!t.checked;
    });
    document.addEventListener('submit', function (e) {
      var f = e.target; if (f && f.id === 'bmForm') { e.preventDefault(); bmSubmit(); }
    });
  }

  /* ------------------------------------------------------------ boot */
  /* 언어가 바뀌면(mm-i18n → MM_I18N_RERENDER) 열려 있는 전용관 대시보드·MICE 시트를 그 언어로 다시 그립니다 */
  function hookI18nRerender() {
    if (window.__MM_CORP_I18N_HOOK__) return;
    window.__MM_CORP_I18N_HOOK__ = true;
    var prev = window.MM_I18N_RERENDER;
    window.MM_I18N_RERENDER = function () {
      try { if (typeof prev === 'function') prev.apply(this, arguments); } catch (e) { }
      try {
        if (!CORP.cfg) return;
        var sh = document.getElementById('sheet');
        if (!sh || !sh.classList.contains('open')) return;
        var k = (window.MM_NAV && MM_NAV.currentKind) ? MM_NAV.currentKind() : '';
        if (k === 'corp-dash') openCorpSheet();
        else if (k === 'corp-mice') miceSheet(true);
      } catch (e2) { }
    };
  }

  function boot() {
    var ag = window.__MM_AGENCY__;
    if (!isCorp(ag)) return;
    hookI18nRerender();

    var qc = qs('c').toUpperCase();
    var qd = qs('d');
    var dCfg = null;
    if (qd) { try { var j = JSON.parse(b64uDec(qd)); if (j && j.corp_code) dCfg = normCfg(Object.assign({}, j, { from: 'link' })); } catch (e) { dCfg = null; } }
    var agCfg = cfgFromAgency(ag);
    var sess = readJson(LS_SESSION);
    var de = document.documentElement;
    var firstCode = qc || (dCfg && dCfg.corp_code) || (sess && sess.corp_code) || agCfg.corp_code || ag.code;

    var cfg = null, src = '';
    if (dCfg && (!qc || dCfg.corp_code === qc)) { cfg = dCfg; src = 'link'; }
    if (!cfg && sess && (!qc || sess.corp_code === qc)) { cfg = normCfg(sess); src = 'session'; }
    if (!cfg && agCfg && (!qc || agCfg.corp_code === qc)) { cfg = agCfg; src = 'agency'; }
    if (!cfg) { cfg = agCfg; src = 'agency'; }

    injectCss();
    hookShowSheet();
    applyCorp(cfg, { source: src });
    hookFetch();
    hookBookingFns();
    try { bmBind(); } catch (eBm) { }

    /* 실DB(corp_clients_public)가 있으면 더 최신 설정으로 덮어씁니다 */
    dbLookupByCode(firstCode).then(function (row) {
      if (row) {
        CORP.extReady = Object.prototype.hasOwnProperty.call(row, 'corp_type');
        applyCorp(normCfg(Object.assign({}, row, { from: 'db' })), { source: 'db' });
      }
    }).catch(function () { });

    /* 화면이 다시 그려질 때마다 카드 배지 · 예약 폼 주입 */
    if (window.MutationObserver) {
      var raf = 0;
      var mo = new MutationObserver(function () {
        if (raf) return;
        raf = window.requestAnimationFrame(function () {
          raf = 0;
          try { decorate(); } catch (e) { }
          try { if (document.getElementById('bookForm')) injectForm(); } catch (e2) { }
        });
      });
      try { mo.observe(document.body, { childList: true, subtree: true }); } catch (e) { }
    }
    setTimeout(function () { try { decorate(); } catch (e) { } }, 600);
    setTimeout(function () { try { decorate(); } catch (e) { } }, 2000);

    /* /corp/ 로 들어오면 「🏢 기업 전용관」 대시보드 시트를 깔끔하게 열어 준다 (2026-12-21)
       — 다른 해시(#hotels · #products …)로 바로 들어온 경우나 ?corp=0 이면 열지 않는다 */
    setTimeout(function () {
      if (!CORP.cfg) return;
      var h = String(location.hash || '').toLowerCase();
      if (h && h !== '#corp' && h !== '#corp-room') return;
      if (qs('corp') === '0') return;
      var sh = document.getElementById('sheet');
      if (sh && sh.classList.contains('open')) return;
      openCorpSheet();
    }, 420);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.addEventListener('mm:whitelabel', function () { /* mm-whitelabel 이 먼저 시작된 경우 — 이미 boot 는 defer 순서로 실행됨 */ });

  window.MM_CORP = {
    isCorp: isCorp, evalPolicy: evalPolicy, badgeOf: badgeOf, computeMeta: computeMeta,
    applyCorp: applyCorp, login: loginSheet, cfg: function () { return CORP.cfg; },
    source: function () { return CORP.source; }, state: CORP,
    /* 2026-12-21 — 기업 전용관 확장 */
    interp: interpSheet, openRoom: openCorpRoom, quote: quoteSheet, products: productsSheet, golf: golfSheet,
    travel: travelShow, travelState: TR, dashboard: openCorpSheet, sheetHTML: corpSheetHTML,
    /* 2026-12-24 — 🏛️ M·I·C·E 4축 + 30초 맞춤 견적(RFP) + 파트너 포트폴리오 */
    mice: miceSheet, miceSheetHTML: miceSheetHTML, miceState: function () { return MICE; },
    /* 2026-12-26 — /corp/ 리디자인 검증용 */
    sheetHTML2: corpSheetHTML, cxGoTab: cxGoTab,
    /* 2026-12-26 — 🤝 해외 바이어 매칭 · 해외 파트너 찾기 */
    buyerState: function () { return BM; }, cxBuyerSectionHTML: cxBuyerSectionHTML,
    /* 2026-12-27 — 💍 07 임직원 허니문 · 스드메(K-웨딩) 결혼 준비 복지 연계 */
    cxHoneySectionHTML: cxHoneySectionHTML, honeyCourses: function () { return HM_COURSES; }, honeySdme: function () { return HM_SDME; }
  };
})();
