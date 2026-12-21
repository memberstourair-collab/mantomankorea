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
        demo: !!ag.corp && !!ag.corp.demo, adminUrl: (ag.corp && ag.corp.adminUrl) || 'https://memberstourkorea.com/#corp', sos: (ag.corp && ag.corp.sos) || '',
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
    + '.cs-admin{margin:14px 0 0;padding:10px 12px;border:1px dashed #BDE9E4;border-radius:13px;background:#F7FCFB;font-size:11.5px;line-height:1.55;color:#4a5a66}'
    + '.cs-admin code{font-family:ui-monospace,Menlo,Consolas,monospace;font-weight:800;color:#0B6B67}'
    + '.cs-admin-acts{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;margin-top:6px}'
    + '.cs-admin-acts button,.cs-admin-acts a{font:inherit;font-weight:800;color:#0B6B67;text-decoration:none;white-space:nowrap;background:none;border:0;padding:0;cursor:pointer}'
    + '.cs-admin-acts button:hover,.cs-admin-acts a:hover{text-decoration:underline}'
    + '.cs-foot{margin:12px 0 2px;font-size:11px;color:#6b7f7d;line-height:1.55;font-weight:600}'
    + '@media (min-width:700px){.cs-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}'
    + '@media (max-width:360px){.cs-grid{grid-template-columns:minmax(0,1fr)}}';

  function injectCss() {
    if (document.getElementById('mmCorpCss')) return;
    var st = document.createElement('style');
    st.id = 'mmCorpCss';
    st.textContent = CSS + CSS2 + CSS3;
    (document.head || document.documentElement).appendChild(st);
  }

  /* ------------------------------------------------------------ 🏢 기업 전용관 폴더 · 대시보드 시트 (2026-12-21)
     사용자 지시: 「기업전용관을 엠라이브처럼 하나의 폴더를 만들어줘」
     · 메인(/) 에는 엠라이브(.mlv-bar)와 같은 「🏢 기업 전용관」 폴더 카드 하나만 보입니다(index.html #corpFolderBar).
     · /corp/ 로 들어오면 그 카드를 기업용으로 바꾸고, 첫 화면을 덮던 6타일 바(#mmCorpBar) 대신
       「🏢 기업 전용관」 대시보드 시트를 깔끔하게 열어 줍니다 — 6대 기능 · 출장 규정 · 월말 정산.
     · 시트를 닫아도 메인 화면은 깨끗하고, 폴더 카드를 다시 누르면 대시보드가 열립니다. */
  var CORP_TILES = [
    { act: 'travel',   ic: '✈️', t: '항공 · 호텔 조회',      s: '실시간 항공·호텔 · 출장 규정·한도 확인' },
    { act: 'interp',   ic: '🗣️', t: '기업 실시간 통역관',    s: 'QR 동시 통역방 · 회의록 내보내기' },
    { act: 'quote',    ic: '📋', t: '국내 · 해외 맞춤 견적',  s: '출장 · 워크숍 · 바이어 의전 견적' },
    { act: 'products', ic: '🧳', t: '전체 상품 고르기',      s: '국내·해외 상품 → 기업 코드 신청' },
    { act: 'golf',     ic: '⛳', t: '기업 골프 · 비즈니스 라운딩', s: '비즈니스 · 임원 라운딩 · 사내 대회', cls: 'golf' },
    { act: 'sos',      ic: '🆘', t: '24시간 SOS',            s: '현지 경찰 · 구급 · 대사관', cls: 'sos', actAttr: 'data-act="sos-out"' }
  ];

  function corpSheetHTML() {
    var cfg = CORP.cfg; if (!cfg) return '';
    var ag = window.__MM_AGENCY__;
    var code = cfg.corp_code;
    var pol = cfg.policy || normPolicy({});
    var adminUrl = (ag && ag.corp && ag.corp.adminUrl) || 'https://memberstourkorea.com/#corp';
    var cabinTxt = (pol.cabins || ['economy']).map(function (c) { return CABIN_KO[c] || c; }).join('·');
    var polChips = ''
      + '<span>✈️ 허용 캐빈 ' + esc(cabinTxt) + (pol.businessExecOnly ? ' · 비즈니스는 임원실만' : '') + '</span>'
      + (pol.hotelCap ? '<span>🏨 1박 상한 ' + won(pol.hotelCap) + '원</span>' : '')
      + (pol.approvalThreshold ? '<span>🧾 ' + won(pol.approvalThreshold) + '원 초과 시 팀장 승인</span>' : '')
      + '<span>💳 법인 후불 · 복지포인트 ' + esc(pol.welfarePct) + '%</span>'
      + '<span>📅 매월 ' + esc(pol.settleDay) + '일 월말 통합 정산</span>';
    var tiles = CORP_TILES.map(function (x) {
      var attr = x.actAttr ? x.actAttr : ('data-corp-act="' + x.act + '"');
      return '<button type="button" class="cs-tile' + (x.cls ? ' ' + x.cls : '') + '" ' + attr + '>' +
        '<span class="cs-ic" aria-hidden="true">' + x.ic + '</span>' +
        '<span class="cs-tx"><b>' + esc(x.t) + '</b><small>' + esc(x.s) + '</small></span>' +
        '<span class="cs-go" aria-hidden="true">›</span></button>';
    }).join('');
    return '<button class="close" data-act="close-sheet" aria-label="닫기">✕</button>' +
      '<div class="body corp-sheet">' +
        '<div class="cs-hero">' +
          '<span class="cs-hero-ic" aria-hidden="true">🏢</span>' +
          '<div class="cs-hero-tx">' +
            '<span class="cs-kick">기업 전용관 · B2E CORPORATE</span>' +
            '<h3>' + esc(cfg.company_name) + ' <em>임직원 전용관</em></h3>' +
            '<p>기업 코드 <code>' + esc(code) + '</code> — 출장·복지 여행을 한 곳에서</p>' +
          '</div>' +
        '</div>' +
        '<div class="cs-sec-h">📌 우리 회사 출장 규정</div>' +
        '<div class="cs-pol">' + polChips + '</div>' +
        '<div class="cs-sec-h">🧭 기업 전용관 메뉴 <small>누르면 바로 열립니다</small></div>' +
        '<div class="cs-grid">' + tiles + '</div>' +
        '<div class="cs-admin">' +
          '<div>📊 <b>월말 통합 정산</b> — <code>' + esc(code) + '</code> 코드로 접수된 예약·문의는 멤버스투어 <b>기업 전용관(B2E)</b> 승인 큐 · 매월 ' + esc(pol.settleDay) + '일 월말 통합 정산에 자동으로 모입니다.</div>' +
          '<div class="cs-admin-acts">' +
            '<button type="button" data-corp-act="login">🔐 기업 로그인</button>' +
            (CORP.source !== 'agency' ? '<button type="button" data-corp-act="logout">↩ 기본 기업관으로</button>' : '') +
            '<a href="' + esc(adminUrl) + '" target="_blank" rel="noopener">기업 정산 리포트 열기 ↗</a>' +
          '</div>' +
        '</div>' +
        '<p class="cs-foot">💡 이 전용관은 <b>' + esc(cfg.company_name) + '</b> 임직원만을 위한 페이지입니다 · 다른 회사는 <b>기업 로그인</b>에서 기업 코드로 입장하세요.</p>' +
      '</div>';
  }

  function openCorpSheet() {
    if (!CORP.cfg) return;
    if (window.MM_NAV && MM_NAV.enter) MM_NAV.enter({ k: 'corp-dash' });
    if (typeof window.showSheet !== 'function') return;
    window.showSheet(corpSheetHTML());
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
      else if (a === 'quote') { e.preventDefault(); quoteSheet(); }
      else if (a === 'products') { e.preventDefault(); productsSheet(); }
      else if (a === 'golf') { e.preventDefault(); golfSheet(); }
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
    if (window.MM_NAV && MM_NAV.enter) MM_NAV.enter({ k: 'corp-login' });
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
    flBusy: false, flErr: '', flList: [], flSum: null, flUrl: '', flQ: null, flFrom: '', flTo: '', flDate: '', flRet: '', flAd: 1, flCab: '',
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
      '<p class="note" style="margin:2px 0 0"><b>' + esc(cfg.company_name) + '</b> · <code>' + esc(cfg.corp_code) + '</code> 전용 — 회사명이 상단에 표시되는 QR 동시 통역방</p></div></div>' +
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
      '<li>16개 국어 실시간 번역 자막 + 🔊 음성 듣기 · 손님도 마이크·키보드로 답장</li>' +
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
      (TR.flUrl ? '<p class="cft-more"><a href="' + esc(TR.flUrl) + '" target="_blank" rel="noopener">구글 플라이트에서 전체 결과 보기 ↗</a></p>' : '');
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
        (TR.flUrl ? '<a class="cft-a" href="' + esc(TR.flUrl) + '" target="_blank" rel="noopener">구글 플라이트에서 보기 ↗</a>' : '') +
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
    TR.flBusy = true; TR.flErr = ''; TR.flList = []; TR.flUrl = ''; TR.flSum = null;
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
        TR.flUrl = d.google_flights_url || '';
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
    var kinds = ['출장 (비즈니스 출장)', '워크숍 · 연수', '바이어 의전 · 방문', '인센티브 · 포상', '단체 교육 · 견학', '골프 · 레저', '기타'];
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
      '<p class="note" style="margin:2px 0 0"><b>' + esc(cfg.company_name) + '</b> · <code>' + esc(cfg.corp_code) + '</code> — 출장·워크숍·바이어 의전 등 기업 맞춤 견적을 받아 보세요</p>' +
      (opt.event ? '<div class="cfq-ev">⛳ ' + esc(opt.event) + '</div>' : '') + '</div></div>' +
      '<form id="cfqForm" autocomplete="off">' +
      '<input type="hidden" name="mode" id="cfqModeV" value="' + mode + '">' +
      '<input type="hidden" name="event" id="cfqEvent" value="' + esc(opt.event || '') + '">' +
      '<div class="cfq-seg" role="group" aria-label="국내 · 해외">' +
        '<button type="button" class="cfq-seg-b' + (mode === 'in' ? ' on' : '') + '" data-cfq-mode="in">🇰🇷 국내 (인바운드)</button>' +
        '<button type="button" class="cfq-seg-b' + (mode === 'out' ? ' on' : '') + '" data-cfq-mode="out">✈️ 해외 (아웃바운드)</button>' +
      '</div>' +
      '<div class="cfl-row"><label for="cfqKind">견적 유형</label><select id="cfqKind" name="kind">' + kinds.map(function (k) { return '<option value="' + esc(k) + '"' + (k === kind ? ' selected' : '') + '>' + esc(k) + '</option>'; }).join('') + '</select></div>' +
      '<div class="cfl-row"><label for="cfqDest">여행지 · 도시</label><input id="cfqDest" name="dest" maxlength="60" placeholder="예: 서울 · 제주 / 다낭 · 도쿄" value="' + esc(opt.dest || '') + '"></div>' +
      '<div class="cfl-chips" id="cfqDestChips">' + chips(mode === 'in' ? domChips : ovsChips) + '</div>' +
      '<div class="cf-two">' +
        '<div class="cfl-row"><label for="cfqDate">출발일 <span class="opt">(선택)</span></label><input id="cfqDate" name="date" type="date" min="' + cfToday(0) + '"></div>' +
        '<div class="cfl-row"><label for="cfqDur">기간</label><select id="cfqDur" name="dur">' + ['당일', '1박 2일', '2박 3일', '3박 4일', '4박 5일', '5박 이상', '일정 협의'].map(function (d) { return '<option' + (opt.dur && d === opt.dur ? ' selected' : '') + '>' + d + '</option>'; }).join('') + '</select></div>' +
      '</div>' +
      '<div class="cf-two">' +
        '<div class="cfl-row"><label for="cfqPax">인원</label><input id="cfqPax" name="pax" type="number" inputmode="numeric" min="1" max="2000" value="' + esc(String(opt.pax || 10)) + '"></div>' +
        '<div class="cfl-row"><label for="cfqBudget">1인 예산 <span class="opt">(선택)</span></label><input id="cfqBudget" name="budget" maxlength="30" placeholder="예: 1인 150만원"></div>' +
      '</div>' +
      '<div class="cfl-row"><label for="cfqMsg">요청 내용</label><textarea id="cfqMsg" name="msg" rows="3" maxlength="900" placeholder="예: 3월 워크숍 40명, 5성급 2박 3일, 회의실·골프 포함 견적 부탁드립니다.">' + esc(opt.msg || '') + '</textarea></div>' +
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
      '<p class="cfl-err" id="cfqErr" role="alert"></p>' +
      '<button class="btn btn-primary btn-full" type="submit">📋 견적 요청 보내기</button>' +
      '<p class="note" style="margin-top:6px">접수된 요청은 <b>' + esc(cfg.corp_code) + '</b> 코드로 멤버스투어 담당자에게 전달되고, 법인 후불은 월말 통합 정산에 합산됩니다.</p>' +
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
    f.addEventListener('submit', function (e) { e.preventDefault(); submitQuote(f); });
  }

  function submitQuote(f) {
    var cfg = CORP.cfg; if (!cfg) return;
    var err = document.getElementById('cfqErr'); if (err) err.textContent = '';
    var g = function (id) { var el = document.getElementById(id); return el ? String(el.value || '').trim() : ''; };
    var mode = g('cfqModeV') === 'out' ? 'out' : 'in';
    var kind = g('cfqKind'), dest = g('cfqDest'), date = g('cfqDate'), dur = g('cfqDur') || '일정 협의', pax = g('cfqPax') || '1', budget = g('cfqBudget'), msg = g('cfqMsg');
    var dept = g('cfqDept'), name = g('cfqName'), phone = g('cfqPhone'), email = g('cfqEmail'), pay = g('cfqPay') || 'corp', evt = g('cfqEvent');
    if (!name) { if (err) err.textContent = '담당자 이름을 입력해 주세요.'; return; }
    if (!dest && !msg) { if (err) err.textContent = '여행지나 요청 내용을 적어 주세요.'; return; }
    var pol = cfPolicy();
    var payLabel = pay === 'corp' ? ('법인 후불 (매월 ' + pol.settleDay + '일 월말 통합 정산)') : pay === 'points' ? ('임직원 복지포인트 (회사 ' + pol.welfarePct + '% 지원)') : pay === 'card' ? '법인카드' : '협의';
    var meta = {
      corp_code: cfg.corp_code, company_name: cfg.company_name, dept: dept, requester: name, email: email,
      kind: 'corp_quote', mode: mode, quote_type: kind, dest: dest, date: date, dur: dur, pax: Number(pax) || 1,
      budget: budget, pay: pay, golf_event: evt || '', at: new Date().toISOString()
    };
    var lines = [];
    lines.push('[' + (mode === 'in' ? '국내' : '해외') + ' 기업 맞춤 견적] ' + kind);
    lines.push('회사: ' + cfg.company_name + ' (' + cfg.corp_code + ')');
    lines.push('구분: ' + (mode === 'in' ? '국내(인바운드)' : '해외(아웃바운드)') + ' · 유형: ' + kind + (evt ? ' · 행사: ' + evt : ''));
    if (dest) lines.push('여행지: ' + dest);
    if (date) lines.push('출발일: ' + date);
    lines.push('기간: ' + dur + ' · 인원: ' + (Number(pax) || 1) + '명' + (budget ? ' · 1인 예산: ' + budget : ''));
    lines.push('결제 희망: ' + payLabel);
    if (dept) lines.push('부서: ' + dept + ' · 담당자: ' + name + (phone ? ' · ' + phone : '') + (email ? ' · ' + email : ''));
    if (msg) lines.push('요청 내용:\n' + msg);
    lines.push('[CORP_META] ' + JSON.stringify(meta));
    var message = lines.join('\n');
    var payload = { kind: 'general', name: name, phone: phone, email: email, message: message, lang: 'ko', status: 'new', site: 'mantoman' };
    function localSave() {
      try {
        var arr = JSON.parse(localStorage.getItem('mm_inquiries_local') || '[]');
        arr.unshift(payload); localStorage.setItem('mm_inquiries_local', JSON.stringify(arr.slice(0, 30)));
      } catch (e) { }
    }
    function done(ok) {
      var html = '<button class="close" data-act="close-sheet" aria-label="닫기">✕</button>' +
        '<div class="body" style="padding-top:22px">' +
        '<div class="ok-box"><b>📋 기업 맞춤 견적 요청이 접수되었습니다</b><p class="note" style="color:var(--ink2);margin-top:6px">' + esc(cfg.company_name) + ' · ' + esc(cfg.corp_code) + ' 코드로 담당자에게 전달됩니다. 영업시간 30분 안에 연락드립니다.' + (ok ? '' : ' (서버 연결 지연 — 기기에 먼저 저장했습니다)') + '</p></div>' +
        '<div class="cf-recap"><small>' + esc((mode === 'in' ? '🇰🇷 국내' : '✈️ 해외') + ' · ' + kind + ' · ' + (dest || '여행지 미정') + ' · ' + dur + ' · ' + (Number(pax) || 1) + '명') + '</small>' +
        '<small>💳 ' + esc(payLabel) + (pay === 'corp' ? ' — 담당자 확정 후 월말 통합 정산에 자동 합산됩니다.' : '') + '</small></div>' +
        '<a class="btn btn-line btn-full" href="/talk.html">💬 Mtalk으로 상담</a>' +
        '<a class="btn btn-line btn-full" href="https://pf.kakao.com/_Uxjjen" target="_blank" rel="noopener">💛 카카오톡 채널로 상담</a></div>';
      if (typeof window.showSheet === 'function') window.showSheet(html);
    }
    try {
      if (typeof window.sbFetch === 'function' && typeof window.sbOn === 'function' && window.sbOn()) {
        window.sbFetch('inquiries', { method: 'POST', body: payload, headers: { 'Prefer': 'return=minimal' } })
          .then(function () { try { if (window.MTA_NOTIFY && window.MTA_NOTIFY.send) window.MTA_NOTIFY.send('inquiry', payload, { site: 'mantoman' }); } catch (e2) { } done(true); })
          .catch(function () { localSave(); done(false); });
      } else { localSave(); done(false); }
    } catch (e) { localSave(); done(false); }
  }

  /* ------------------------------------------------------------ ④ 🧳 전체 상품 고르기 */
  function productsSheet() {
    var cfg = CORP.cfg; if (!cfg) return;
    if (window.MM_NAV && MM_NAV.enter) MM_NAV.enter({ k: 'corp-products' });
    var html = '<button class="close" data-act="close-sheet" aria-label="닫기">✕</button>' +
      '<div class="body cfl-sheet" style="padding-top:20px">' +
      '<div class="cf-interp-hd"><span class="cf-interp-ic" aria-hidden="true">🧳</span><div>' +
      '<h3 style="margin:0">전체 상품 고르기</h3>' +
      '<p class="note" style="margin:2px 0 0"><b>' + esc(cfg.company_name) + '</b> 이 원하는 맨투맨 국내·해외 상품을 골라 <code>' + esc(cfg.corp_code) + '</code> 코드로 신청·정산까지 연결합니다.</p></div></div>' +
      '<div class="cfp-btns">' +
        '<button type="button" class="btn btn-primary btn-full" data-cfp="in">🇰🇷 국내(인바운드) 상품 보기</button>' +
        '<button type="button" class="btn btn-primary btn-full" data-cfp="out">✈️ 해외(아웃바운드) 상품 보기</button>' +
        '<button type="button" class="btn btn-line btn-full" data-cfp="travel">✈️🏨 출장 항공 · 호텔 조회 바로가기</button>' +
      '</div>' +
      '<ul class="cf-guide">' +
      '<li>상품 카드에 <b>✓ 출장 규정 이내 · 자동 승인 / ⚠️ 팀장 승인 필요</b> 배지가 함께 표시됩니다</li>' +
      '<li>상품을 누르면 상세 → 예약 폼에 <b>부서 · 사번 · 결제수단(법인 후불 · 복지포인트 · 법인카드) · 항공 캐빈</b>이 자동으로 붙습니다</li>' +
      '<li>예약은 <b>' + esc(cfg.corp_code) + '</b> 코드와 <code>[CORP_META]</code>로 저장되어 기업 승인 큐 · <b>월말 통합 정산</b>에 자동 합산됩니다</li>' +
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

  /* ------------------------------------------------------------ ⛳ 기업 골프 · 비즈니스 라운딩 (2026-12-21)
     기업 담당자가 비즈니스 라운딩·임원 라운딩·사내 골프대회를 바로 견적 요청하거나
     골프·파크골프 채널(#golf)로 이동합니다. 견적은 기존 quoteSheet(CORP_META 포함)로 이어집니다. */
  var CORP_GOLF_OPTS = [
    { k: 'dom', ic: '🇰🇷', t: '국내 비즈니스 골프', s: '제주·평창·태안·여수 — 국내 명문 코스 비즈니스 라운딩', mode: 'in', kind: '골프', dest: '제주', dur: '1박 2일', pax: 4,
      msg: '국내 비즈니스 골프 라운딩 견적 문의입니다. 인원·코스·출발일을 조정해 주세요.' },
    { k: 'ovs', ic: '🌏', t: '해외 비즈니스 골프', s: '해구·방콕·호치민·다낭·가고시마·하문·괌', mode: 'out', kind: '골프', dest: '해구', dur: '3박 4일', pax: 4,
      msg: '해외 비즈니스 골프 라운딩 견적 문의입니다. 인원·코스·출발일을 조정해 주세요.' },
    { k: 'exec', ic: '👔', t: '임원 라운딩', s: '임원·VIP 동반 — 조용한 명문 코스 · 전용 차량 · 식사', mode: 'in', kind: '골프', dest: '', dur: '일정 협의', pax: 4,
      msg: '임원 라운딩 견적 문의입니다. 조용한 명문 코스와 전용 차량·식사 포함으로 부탁드립니다.' },
    { k: 'event', ic: '🏆', t: '사내 골프대회', s: '전사·부서 골프대회 — 시상 · 식사 · 차량 · 기념품', mode: 'in', kind: '골프', dest: '', dur: '1박 2일', pax: 40,
      msg: '사내 골프대회 견적 문의입니다. 인원·코스·식사·시상·차량을 함께 구성해 주세요.' },
    { k: 'park', ic: '🏌️', t: '파크골프 단체·사내 대회', s: '동호회·시니어·사내 파크골프 대회', mode: 'in', kind: '골프', dest: '화천', dur: '1박 2일', pax: 20,
      msg: '파크골프 단체·사내 대회 견적 문의입니다. 인원·코스·식사·차량을 함께 구성해 주세요.' }
  ];
  function golfSheet() {
    var cfg = CORP.cfg; if (!cfg) return;
    if (window.MM_NAV && MM_NAV.enter) MM_NAV.enter({ k: 'corp-golf' });
    var html = '<button class="close" data-act="close-sheet" aria-label="닫기">✕</button>' +
      '<div class="body cfl-sheet" style="padding-top:20px">' +
      '<div class="cf-interp-hd"><span class="cf-interp-ic" aria-hidden="true">⛳</span><div>' +
      '<h3 style="margin:0">⛳ 기업 골프 · 비즈니스 라운딩</h3>' +
      '<p class="note" style="margin:2px 0 0"><b>' + esc(cfg.company_name) + '</b> · <code>' + esc(cfg.corp_code) + '</code> — ' + esc('국내·해외 비즈니스 골프 · 임원 라운딩 · 사내 골프대회 · 파크골프 대회 견적을 한 번에 요청합니다.') + '</p></div></div>' +
      '<div class="cfg-opt">' + CORP_GOLF_OPTS.map(function (o) {
        return '<button type="button" class="cfg-b" data-cg-opt="' + o.k + '"><span class="ic" aria-hidden="true">' + o.ic + '</span>' +
          '<span class="tx"><b>' + esc(o.t) + '</b><small>' + esc(o.s) + '</small></span><span class="go" aria-hidden="true">견적 ›</span></button>';
      }).join('') + '</div>' +
      '<div class="cfg-ch">' +
        '<button type="button" class="btn btn-line btn-full" data-cg-channel="golf">⛳ 골프 · 파크골프 채널 보기</button>' +
        '<p class="note" style="margin:6px 0 0">국내·해외 골프 상품과 파크골프 라인업을 먼저 둘러보고 싶으면 채널로 이동합니다. 상품을 누르면 <b>' + esc(cfg.corp_code) + '</b> 코드로 견적·문의까지 연결됩니다.</p>' +
      '</div></div>';
    if (typeof window.showSheet === 'function') window.showSheet(html);
    if (window.__MM_CORP_GOLF_BOUND__) return;
    window.__MM_CORP_GOLF_BOUND__ = true;
    document.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('[data-cg-opt],[data-cg-channel]') : null;
      if (!b || !CORP.cfg) return;
      var sheet = document.getElementById('sheet');
      if (!sheet || !sheet.classList.contains('open')) return;
      if (b.hasAttribute('data-cg-channel')) {
        var ck = b.getAttribute('data-cg-channel') === 'parkgolf' ? 'parkgolf' : 'golf';
        if (typeof window.closeSheet === 'function') window.closeSheet();
        setTimeout(function () { if (window.MM_GOLF && window.MM_GOLF.open) window.MM_GOLF.open(ck, { scope: 'all' }); }, 80);
        return;
      }
      var k = b.getAttribute('data-cg-opt'), o = null;
      for (var i = 0; i < CORP_GOLF_OPTS.length; i++) if (CORP_GOLF_OPTS[i].k === k) o = CORP_GOLF_OPTS[i];
      if (!o) return;
      quoteSheet({ mode: o.mode, kind: o.kind, dest: o.dest, dur: o.dur, pax: o.pax, msg: o.msg, event: o.t });
    });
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
    travel: travelShow, travelState: TR, dashboard: openCorpSheet, sheetHTML: corpSheetHTML
  };
})();
