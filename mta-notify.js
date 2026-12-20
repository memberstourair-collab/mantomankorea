/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: mta-notify.js
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  https://memberstourkorea.com/rights.html · https://mantomankorea.com/rights.html

  실예약 알림 호출 도우미 (2026-12-20)
  · 예약(bookings)·문의(inquiries)가 Supabase에 저장되면 genie-api 의 POST /api/notify-booking 을 불러
      고객(입력한 이메일 · 한국 휴대폰이면 문자/알림톡) · 지역 파트너(region_routing) · 판매사(AGT-)·기업(CORP-) · 본사
    에게 알림이 가게 합니다. 응답을 기다리지 않아도 예약 화면에는 영향이 없습니다(실패는 조용히 무시).
  · 글로벌 기준 — 현재 사이트 언어(lang)와 판매사·기업 코드(agent_code)를 함께 보냅니다.
      · 이메일이 1차 채널(외국인 고객은 영문·해당 언어, 해외 파트너는 영문+한글 병기)
      · 문자·알림톡은 서버가 한국 휴대폰(010…)일 때만 발송합니다.
  · mta_agent_v1 — /amen/ · /corp/ 같은 화이트라벨 주소에서 저장된 코드(agency 가 붙은 값)는
    그 주소 안에서만 유효합니다. 일반 주소(/)로 돌아오면 남아 있던 값을 지우고 무시합니다.
    ( ?agent=AGT-XXXX 판매사 링크로 저장한 코드는 agency 가 없으므로 그대로 유지됩니다 )
*/
(function () {
  'use strict';
  var V = '20261220a';
  if (window.MTA_NOTIFY && window.MTA_NOTIFY.v === V) return;

  var WORKER = 'https://genie-api.memberstourair.workers.dev';
  var LANGS = ['ko', 'en', 'zh', 'ja', 'ru', 'es', 'vi', 'th', 'id', 'zh-TW', 'fr', 'ar', 'hi'];
  var AGENT_RE = /^(?:AGT-[A-Z0-9]{4,10}|CORP-[A-Z0-9][A-Z0-9-]{1,14})$/;

  function normLang(v) {
    var l = String(v || '').replace('_', '-');
    if (/^zh-(tw|hant|hk)/i.test(l)) return 'zh-TW';
    var b = l.split('-')[0].toLowerCase();
    return LANGS.indexOf(b) >= 0 ? b : 'ko';
  }
  function siteLang() {
    try {
      if (window.MM_I18N && typeof window.MM_I18N.lang === 'function') {
        var l = window.MM_I18N.lang();
        if (l) return normLang(l);
      }
    } catch (e) { /* ignore */ }
    try {
      var l2 = localStorage.getItem('mm_lang') || localStorage.getItem('mta_lang') || localStorage.getItem('mta_mybook_lang_v1') || '';
      if (l2) return normLang(l2);
    } catch (e) { /* ignore */ }
    return normLang((document.documentElement && document.documentElement.getAttribute('lang')) || 'ko');
  }
  function pathAgency() {
    var m = /^\/([A-Za-z0-9_-]+)\//.exec(String(location.pathname || ''));
    return m ? m[1].toLowerCase() : '';
  }
  function queryAgency() {
    try {
      var mm = /[?&]agency=([^&]+)/.exec(String(location.search || ''));
      if (mm) return decodeURIComponent(mm[1]).toLowerCase();
    } catch (e) { /* ignore */ }
    return '';
  }
  /* mta_agent_v1 읽기 — 화이트라벨(agency) 코드는 해당 주소 안에서만 유효, 일반 주소에서는 정리 */
  function readAgent() {
    var raw = null;
    try { raw = JSON.parse(localStorage.getItem('mta_agent_v1') || 'null'); } catch (e) { raw = null; }
    if (!raw || !raw.code) return null;
    var code = String(raw.code || '').toUpperCase();
    if (!AGENT_RE.test(code)) return null;
    if (raw.agency) {
      var ag = String(raw.agency).toLowerCase();
      var here = pathAgency();
      var q = queryAgency();
      if (ag !== here && q !== ag && q !== code.toLowerCase()) {
        try { localStorage.removeItem('mta_agent_v1'); } catch (e) { /* ignore */ }
        try { window.dispatchEvent(new CustomEvent('mta:agent', { detail: { code: '', cleared: code } })); } catch (e) { /* ignore */ }
        return null;
      }
    }
    return { code: code, agency: raw.agency || '', name: raw.name || '' };
  }
  function agentCode() {
    var a = readAgent();
    return a ? a.code : '';
  }
  /* 호텔 국가코드(ISO 2자리) → region_routing 지역 키 */
  function regionFromCountry(cc) {
    var c = String(cc || '').toUpperCase();
    if (c === 'KR') return 'korea';
    if (c === 'JP') return 'japan';
    if (c === 'CN') return 'china';
    if (c === 'TW' || c === 'HK' || c === 'MO') return 'taiwan';
    if (c === 'TH' || c === 'VN' || c === 'SG' || c === 'ID' || c === 'MY' || c === 'PH' || c === 'KH' || c === 'LA' || c === 'MM') return 'sea';
    if (c === 'US' || c === 'CA') return 'america';
    if (c === 'AU' || c === 'NZ' || c === 'GU' || c === 'MP') return 'oceania';
    if (['FR', 'IT', 'ES', 'DE', 'GB', 'CH', 'AT', 'CZ', 'HU', 'NL', 'BE', 'PT', 'GR', 'TR', 'NO', 'SE', 'FI', 'DK', 'IS', 'PL'].indexOf(c) >= 0) return 'europe';
    if (['RU', 'KZ', 'UZ', 'AZ', 'GE', 'AM'].indexOf(c) >= 0) return 'russia_ca';
    if (['ZA', 'KE', 'TZ', 'NA', 'ZW', 'MG'].indexOf(c) >= 0) return 'africa';
    return '';
  }
  function ref() {
    return 'NTF-' + Date.now().toString(36).toUpperCase() + '-' + Math.floor(Math.random() * 46656).toString(36).toUpperCase();
  }
  /* type: 'booking' | 'inquiry', data: Supabase 저장 레코드(payload), extra: { code, ref, region, agent_code, lang, site } */
  function send(type, data, extra) {
    extra = extra || {};
    data = data || {};
    var host = '';
    try { host = String(location.hostname || ''); } catch (e) { host = ''; }
    var site = extra.site || data.site || (/mantoman|mm\./i.test(host) ? 'mantoman' : 'memberstour');
    var payload = {
      type: (type === 'booking') ? 'booking' : 'inquiry',
      ref: extra.ref || (data.code ? data.code : ref()),
      code: extra.code || data.code || '',
      lang: extra.lang || siteLang(),
      site: site,
      region: extra.region || data.region || '',
      agent_code: (extra.agent_code != null && extra.agent_code !== '') ? extra.agent_code : agentCode(),
      data: data
    };
    var out = { ok: false, sent: false };
    try {
      if (!window.fetch) return Promise.resolve(out);
      return fetch(WORKER + '/api/notify-booking', {
        method: 'POST',
        mode: 'cors',
        keepalive: true,
        cache: 'no-store',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (r) { return r.json().catch(function () { return null; }); })
        .then(function (j) {
          out.ok = !!(j && j.ok);
          out.sent = true;
          out.result = j;
          try { window.MTA_NOTIFY.last = j; } catch (e) { /* ignore */ }
          return out;
        })
        .catch(function (e) { out.error = String((e && e.message) || e); return out; });
    } catch (e) {
      out.error = String((e && e.message) || e);
      return Promise.resolve(out);
    }
  }

  window.MTA_NOTIFY = { v: V, send: send, lang: siteLang, agent: agentCode, readAgent: readAgent, regionFromCountry: regionFromCountry };
})();
