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
*/
(function () {
  'use strict';

  var DB_URL = 'https://bbrdnbmhdpkxvzoqtbjs.supabase.co';
  var DB_KEY = 'sb_publishable_KRQt77DpmURpjOVdbA8Qpg_plVaDsHT';
  var LS_AGENT = 'mta_agent_v1';
  var LS_SESSION = 'mm_corp_session_v1';
  var LS_REG = 'mm_corp_reg_v1';
  var SS_DB = 'mm_corp_db_v1';           /* 이 탭에서 corp_clients_public 이 있는지 확인한 결과 (ok/down) */

  var CABIN_KO = { economy: '이코노미', business: '비즈니스', first: '퍼스트' };
  var PAY = [
    { id: 'corp', label: '법인 후불 (월말 통합 정산)', short: '법인후불' },
    { id: 'points', label: '임직원 복지포인트', short: '복지포인트' },
    { id: 'card', label: '법인카드', short: '법인카드' }
  ];
  var PAY_KO = { corp: '법인 후불 (월말 통합 정산)', points: '임직원 복지포인트', card: '법인카드' };
  var PAY_SHORT = { corp: '법인후불', points: '복지포인트', card: '법인카드' };
  var DEFAULT_POLICY = { cabins: ['economy'], hotelCap: 200000, approvalThreshold: 500000, welfarePct: 50, settleDay: 25, businessExecOnly: true };
  var DEFAULT_DEPTS = ['임원실', '경영지원팀', '영업팀', '기술팀'];

  var CORP = { cfg: null, source: '', dbReady: false, pending: null, bar: null, sheets: {} };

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
      company_name: String(row.company_name || row.name || '').trim() || '우리 회사',
      brand_color: normColor(row.brand_color || row.brandColor || '#0F5B5A'),
      email_domain: String(row.email_domain || row.emailDomain || '').replace(/^@/, '').trim().toLowerCase(),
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
    return { v: 1, corp_code: c.corp_code, company_name: c.company_name, brand_color: c.brand_color, email_domain: c.email_domain, departments: c.departments, policy: c.policy };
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
      ag.title = c.company_name + ' 임직원 전용 | 출장·복지 여행 서비스';
      ag.kicker = '임직원 출장·복지 여행을 한 곳에서';
      ag.corp = {
        demo: !!ag.corp && !!ag.corp.demo, adminUrl: (ag.corp && ag.corp.adminUrl) || 'https://memberstourkorea.com/#corp', sos: (ag.corp && ag.corp.sos) || '010-6321-5945',
        brandColor: c.brand_color, departments: c.departments, policy: c.policy, emailDomain: c.email_domain
      };
      try { window.__MM_AGENCY__ = ag; } catch (e) { }
    }
    if (document.title !== (c.company_name + ' 임직원 전용 | 출장·복지 여행 서비스')) document.title = c.company_name + ' 임직원 전용 | 출장·복지 여행 서비스';
    try { if (window.MM_WHITELABEL && typeof window.MM_WHITELABEL.apply === 'function') window.MM_WHITELABEL.apply(); } catch (e) { }

    /* 판매사·기업 코드 자동 저장 (예약 태깅용) */
    try {
      localStorage.setItem(LS_AGENT, JSON.stringify({ code: c.corp_code, at: new Date().toISOString(), site: 'mm', agency: (ag && ag.slug) || 'corp', name: c.company_name }));
      window.dispatchEvent(new CustomEvent('mta:agent', { detail: { code: c.corp_code } }));
    } catch (e) { }
    remember(c);
    buildBar();
    decorate();
  }

  /* ------------------------------------------------------------ CSS */
  var CSS = ''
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
    + '.mmcorp .mmcorp-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}'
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
    + '.mmcorp .mmcorp-admin{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px 12px;margin-top:9px;padding:8px 12px;border:1px dashed var(--corp-line,#BDE9E4);border-radius:11px;background:#fff;font-size:11.5px;line-height:1.5;color:#4a5a66}'
    + '.mmcorp .mmcorp-admin code{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-weight:800;color:var(--corp-deep,#0B6B67)}'
    + '.mmcorp .mmcorp-admin .mmcorp-acts{display:flex;align-items:center;gap:6px;flex-wrap:wrap}'
    + '.mmcorp .mmcorp-admin a,.mmcorp .mmcorp-admin button{font:inherit;font-weight:800;color:var(--corp-deep,#0D6E6B);text-decoration:none;white-space:nowrap;background:none;border:0;padding:0;cursor:pointer}'
    + '.mmcorp .mmcorp-admin a:hover,.mmcorp .mmcorp-admin button:hover{text-decoration:underline}'
    + '.cf-cardbadge{display:inline-flex;align-items:center;gap:4px;margin:5px 0 2px;padding:4px 8px;border-radius:8px;font-size:10.5px;font-weight:800;line-height:1.25;letter-spacing:-.01em}'
    + '.cf-cardbadge.ok{background:#E7F8EF;color:#0B7A47;border:1px solid #B9E8D0}'
    + '.cf-cardbadge.warn{background:#FFF4E5;color:#A4530B;border:1px solid #F3D6A6}'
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
    + '@media (max-width:860px){.mmcorp .mmcorp-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.mmcorp .mmcorp-note{display:none}}'
    + '@media (max-width:560px){.mmcorp{padding:11px 0 10px}.mmcorp .mmcorp-id b{font-size:15px}.mmcorp .mmcorp-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.mmcorp .mmcorp-i{padding:9px 9px;gap:7px;border-radius:12px}.mmcorp .mmcorp-i .ic{flex-basis:28px;width:28px;height:28px;font-size:15px;border-radius:9px}.mmcorp .mmcorp-i .tx b{font-size:12.5px}.mmcorp .mmcorp-i .tx small{font-size:10px}.mmcorp .mmcorp-i .go{display:none}.mmcorp .mmcorp-i.mmcorp-sos{grid-column:1/-1}.mmcorp .mmcorp-admin{font-size:11px;padding:7px 10px}.cf-box .cf-two{grid-template-columns:1fr}}';

  function injectCss() {
    if (document.getElementById('mmCorpCss')) return;
    var st = document.createElement('style');
    st.id = 'mmCorpCss';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  /* ------------------------------------------------------------ 기업 전용관 바 (빠른 메뉴 + 규정 요약) */
  function buildBar() {
    var cfg = CORP.cfg;
    var ag = window.__MM_AGENCY__;
    if (!cfg || !isCorp(ag)) return;
    var main = document.querySelector('main');
    if (!main) return;
    injectCss();
    try { document.documentElement.classList.add('mm-corp-on'); } catch (e) { }
    var old = document.getElementById('mmCorpBar');
    if (old) old.parentNode.removeChild(old);

    var name = cfg.company_name;
    var legal = name;
    var code = cfg.corp_code;
    var pol = cfg.policy;
    var adminUrl = (ag && ag.corp && ag.corp.adminUrl) || 'https://memberstourkorea.com/#corp';
    var cabinTxt = (pol.cabins || ['economy']).map(function (c) { return CABIN_KO[c] || c; }).join('·');
    var polChips = ''
      + '<span>✈️ 허용 캐빈 ' + esc(cabinTxt) + (pol.businessExecOnly ? ' · 비즈니스는 임원실만' : '') + '</span>'
      + (pol.hotelCap ? '<span>🏨 1박 상한 ' + won(pol.hotelCap) + '원</span>' : '')
      + (pol.approvalThreshold ? '<span>🧾 ' + won(pol.approvalThreshold) + '원 초과 시 팀장 승인</span>' : '')
      + '<span>💳 법인 후불 · 복지포인트 ' + esc(pol.welfarePct) + '%</span>'
      + '<span>📅 매월 ' + esc(pol.settleDay) + '일 월말 통합 정산</span>';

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
        '<div class="mmcorp-pol" aria-label="우리 회사 출장 규정">' + polChips + '</div>' +
        '<div class="mmcorp-grid">' +
          '<a class="mmcorp-i" href="#hotels" data-corp-act="hotels"><span class="ic" aria-hidden="true">🏨</span><span class="tx"><b>출장 호텔</b><small>실시간 최저가 검색</small></span><span class="go" aria-hidden="true">›</span></a>' +
          '<button type="button" class="mmcorp-i" data-act="flights"><span class="ic" aria-hidden="true">✈️</span><span class="tx"><b>출장 항공</b><small>실시간 항공권 조회</small></span><span class="go" aria-hidden="true">›</span></button>' +
          '<button type="button" class="mmcorp-i" data-corp-act="group"><span class="ic" aria-hidden="true">🧭</span><span class="tx"><b>단체·출장 문의</b><small>AI 맞춤 견적</small></span><span class="go" aria-hidden="true">›</span></button>' +
          '<button type="button" class="mmcorp-i" data-act="ai-tr-out"><span class="ic" aria-hidden="true">🗣</span><span class="tx"><b>AI 통역</b><small>15개 국어 · 듣기</small></span><span class="go" aria-hidden="true">›</span></button>' +
          '<button type="button" class="mmcorp-i mmcorp-sos" data-act="sos-out"><span class="ic" aria-hidden="true">🆘</span><span class="tx"><b>24시간 SOS</b><small>긴급 연락 010-6321-5945</small></span><span class="go" aria-hidden="true">›</span></button>' +
        '</div>' +
        '<div class="mmcorp-admin">' +
          '<span>📊 <b>기업 관리자</b> — <code>' + esc(code) + '</code> 코드로 접수된 예약·문의는 멤버스투어 <b>기업 전용관(B2E)</b> 승인 큐 · 월말 통합 정산에 자동으로 모입니다.</span>' +
          '<span class="mmcorp-acts">' +
            '<button type="button" data-corp-act="login">🔐 기업 로그인</button>' +
            (CORP.source !== 'agency' ? '<button type="button" data-corp-act="logout">↩ 기본 기업관으로</button>' : '') +
            '<a href="' + esc(adminUrl) + '" target="_blank" rel="noopener">기업 정산 리포트 열기 ↗</a>' +
          '</span>' +
        '</div>' +
      '</div>';
    main.insertBefore(sec, main.firstChild);
    CORP.bar = sec;

    if (sec.querySelector('[data-corp-act="group"]')) {
      sec.querySelector('[data-corp-act="group"]').addEventListener('click', function (e) {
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
          var tmp = document.createElement('button');
          tmp.type = 'button'; tmp.setAttribute('data-act', 'group-inquiry'); tmp.setAttribute('data-gq-label', '기업 출장 · 복지');
          tmp.style.display = 'none'; document.body.appendChild(tmp); tmp.click(); tmp.remove();
        }
      });
    }
    sec.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('[data-corp-act]') : null;
      if (!b) return;
      var a = b.getAttribute('data-corp-act');
      if (a === 'login') { e.preventDefault(); loginSheet(); }
      else if (a === 'logout') { e.preventDefault(); logoutCorp(); }
      else if (a === 'hotels') { /* 해시 링크 — 아래 공통 처리 */ }
    }, true);
    hookHashLinks(sec);
    try { window.dispatchEvent(new CustomEvent('mm:corp', { detail: { agency: ag, config: cfg } })); } catch (e) { }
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
    if (id === 'points') return '임직원 복지포인트 (회사 ' + pol.welfarePct + '% 지원)';
    return PAY_KO[id] || PAY_KO.corp;
  }
  function injectForm() {
    var form = document.getElementById('bookForm');
    if (!form || form.querySelector('#bookCorpBox')) return;
    var cfg = CORP.cfg; if (!cfg) return;
    var code = form.getAttribute('data-code') || '';
    var p = window.findProduct ? window.findProduct(code) : null;
    if (!p) return;
    var depsOpts = (cfg.departments || []).map(function (d) { return '<option value="' + esc(d) + '">' + esc(d) + '</option>'; }).join('');
    var box = document.createElement('div');
    box.className = 'cf-box';
    box.id = 'bookCorpBox';
    box.innerHTML =
      '<div class="cf-h">🏢 ' + esc(cfg.company_name) + ' 출장·복지 예약 정보</div>' +
      '<div class="cf-two">' +
        '<label>부서<select name="corp_dept" aria-label="부서">' + depsOpts + '</select></label>' +
        '<label>사번<input name="corp_empno" maxlength="20" placeholder="예: A-1024" aria-label="사번"></label>' +
      '</div>' +
      '<div class="cf-two">' +
        '<label>직원명<input name="corp_emp" maxlength="40" placeholder="예약자와 같으면 비워 두세요" aria-label="직원명"></label>' +
        '<label>결제수단<select name="corp_pay" aria-label="결제수단">' +
          PAY.map(function (x) { return '<option value="' + x.id + '">' + esc(payLabel(x.id)) + '</option>'; }).join('') +
        '</select></label>' +
      '</div>' +
      '<label style="display:flex;flex-direction:column;gap:3px;font-size:11px;font-weight:800;color:#45605f">항공 캐빈 (출장 항공)<select name="corp_cabin" aria-label="항공 캐빈">' +
        '<option value="economy">이코노미 (기본)</option><option value="business">비즈니스</option><option value="first">퍼스트</option>' +
      '</select></label>' +
      '<div class="cf-live ok" id="bookCorpBadge" role="status" aria-live="polite"></div>' +
      '<ul class="cf-flags" id="bookCorpFlags"></ul>' +
      '<div class="cf-wel" id="bookCorpWel"></div>';
    var first = form.firstChild;
    form.insertBefore(box, first);
    form.addEventListener('change', paintLive);
    form.addEventListener('input', paintLive);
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
        bdg.innerHTML = '✓ 출장 규정 이내 · 자동 승인<small>' + esc(meta.dept) + ' · 합계 ' + won(meta.total) + '원 · ' + esc(PAY_SHORT[meta.payment] || meta.payment) + '</small>';
      } else {
        bdg.innerHTML = '⚠️ ' + esc(meta.flags[0].short) + '<small>' + esc(meta.dept) + ' · 합계 ' + won(meta.total) + '원 · 승인 전에는 확정·후불 정산에 반영되지 않습니다</small>';
      }
    }
    if (fl) fl.innerHTML = meta.policy_ok ? '' : meta.flags.map(function (f) { return '<li>' + esc(f.msg) + '</li>'; }).join('');
    if (wel) {
      if (meta.payment === 'points') {
        wel.textContent = '임직원 복지포인트 — 회사 지원 ' + meta.welfare_pct + '% (' + won(meta.welfare_amount) + '원) · 본인 부담 ' + won(Math.max(0, meta.total - meta.welfare_amount)) + '원';
      } else if (meta.payment === 'corp') {
        wel.textContent = '법인 후불 — ' + meta.month.replace('-', '년 ') + '월 월말 통합 정산(매월 ' + ((CORP.cfg.policy || {}).settleDay || 25) + '일)에 자동 합산됩니다.';
      } else { wel.textContent = '법인카드 — 결제 후 법인카드 전표로 정산합니다.'; }
    }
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
    var html = '<button class="close" data-act="close-sheet" aria-label="닫기">✕</button>' +
      '<div class="body cfl-sheet" style="padding-top:20px">' +
      '<h3 style="margin:0 0 4px">🔐 기업 임직원 로그인</h3>' +
      '<p class="note" style="margin-top:0">기업 코드와 인증코드, 또는 <b>사내 이메일</b>로 우리 회사 전용관을 엽니다.</p>' +
      '<form id="cflForm" autocomplete="off">' +
      '<div class="cfl-row"><label>기업 코드</label><input name="code" placeholder="예: CORP-DEMO" maxlength="24" autocomplete="off" spellcheck="false"></div>' +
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
    writeJson(LS_SESSION, payloadCfg(cfg));
    applyCorp(cfg, { source: row.auth_ok != null || row.email_ok != null ? 'db' : 'session' });
    if (typeof window.closeSheet === 'function') window.closeSheet();
    try { if (typeof window.toast === 'function') window.toast('🏢 ' + cfg.company_name + ' 임직원 전용관으로 입장했습니다'); } catch (e) { }
  }
  function logoutCorp() {
    writeJson(LS_SESSION, null);
    /* 링크에 담긴 기업 코드(?c=·&d=)를 떼고 기본 기업관(/corp/ · CORP-DEMO)으로 */
    location.href = location.pathname;
  }

  /* ------------------------------------------------------------ boot */
  function boot() {
    var ag = window.__MM_AGENCY__;
    if (!isCorp(ag)) return;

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
    applyCorp(cfg, { source: src });
    hookFetch();
    hookBookingFns();

    /* 실DB(corp_clients_public)가 있으면 더 최신 설정으로 덮어씁니다 */
    dbLookupByCode(firstCode).then(function (row) {
      if (row) applyCorp(normCfg(Object.assign({}, row, { from: 'db' })), { source: 'db' });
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
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.addEventListener('mm:whitelabel', function () { /* mm-whitelabel 이 먼저 시작된 경우 — 이미 boot 는 defer 순서로 실행됨 */ });

  window.MM_CORP = {
    isCorp: isCorp, evalPolicy: evalPolicy, badgeOf: badgeOf, computeMeta: computeMeta,
    applyCorp: applyCorp, login: loginSheet, cfg: function () { return CORP.cfg; },
    source: function () { return CORP.source; }, state: CORP
  };
})();
