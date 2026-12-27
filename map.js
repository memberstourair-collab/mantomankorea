/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: map.js
  Origin: MTM-ORIGIN-20261209-CAB98972
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  Unauthorized reproduction, distribution or automated collection is prohibited.
  https://mantomankorea.com/rights.html
*/
/* ============================================================================
   🗺️ 여행 지도 · 동선 (/map.html) — 2026-12-18
   · 멤버스투어 루트가 「멤버스 올인원」 B2B 포털로 바뀌면서 사라진 #map 화면을
     맨투맨코리아(B2C) 안에 독립 페이지로 되살렸습니다.
   · 상품 동선(9종) · 구간 거리 · 집결·맛집 · 일정표 파일 업로드(엑셀·PDF·워드·PPT·CSV)
   · 지도는 자체 슬리피맵(OSM 타일) + OSRM 라우팅 · 네트워크 없으면 내장 좌표 추정
   ============================================================================ */
(function () {
  'use strict';

  var DATA = window.MAP_DATA || {};
  var I18N = window.MAP_I18N || {};
  var state = { lang: 'ko', tab: 'map' };
  (function () {
    var m = /[?&]lang=([A-Za-z-]+)/.exec(location.search);
    var l = m && m[1];
    if (!l) { try { l = localStorage.getItem('mm_lang'); } catch (e) { } }
    if (l && I18N['mp.title'] && I18N['mp.title'][l]) state.lang = l;
    else if (l === 'zh-TW' || l === 'zh' || l === 'ko' || l === 'en') state.lang = l;
    else state.lang = 'ko';
  })();
  var BRAND = { siteUrl: 'https://mantomankorea.com' };

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  function t(key, vars) {
    var row = I18N[key];
    var s = row ? (row[state.lang] || row.en || row.ko || key) : key;
    if (vars) for (var k in vars) s = s.split('{' + k + '}').join(vars[k]);
    return s;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function toast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._tm);
    var ms = String(msg == null ? '' : msg).length > 40 ? 4600 : 2600;
    toast._tm = setTimeout(function () { el.classList.remove('show'); }, ms);
  }
  function readStore(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      var v = JSON.parse(raw);
      return v == null ? fallback : v;
    } catch (e) { return fallback; }
  }
  function writeStore(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); return true; } catch (e) { return false; }
  }
  function go(h) {
    if (!h) return;
    if (h.charAt(0) === '#') location.hash = h;
    else location.href = h;
  }
  /* 단체 투표 카드(구 사이트 6대 기능) — 지도 페이지에서는 생략 */
  function x6VoteCard() { return ''; }

  /* ---------------------------------------------------------------- icons */
  var S = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
  var ic = {
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.2l2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.9-5.4 2.9 1-6L3.2 9.6l6.1-.9z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" ' + S + '><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>',
    clock: '<svg viewBox="0 0 24 24" ' + S + '><circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 1.8"/></svg>',
    users: '<svg viewBox="0 0 24 24" ' + S + '><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.6 6-5.6s6 2.3 6 5.6"/><path d="M16 4.5a3.2 3.2 0 0 1 0 7M18 19.5c0-2.4-.8-4-2-5"/></svg>',
    cal: '<svg viewBox="0 0 24 24" ' + S + '><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/></svg>',
    check: '<svg viewBox="0 0 24 24" ' + S + '><path d="M20 6.5 9.5 17 4 11.5"/></svg>',
    checkCircle: '<svg viewBox="0 0 24 24" ' + S + '><circle cx="12" cy="12" r="9"/><path d="M8 12.4l2.7 2.6L16 9.6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" ' + S + '><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    close: '<svg viewBox="0 0 24 24" ' + S + '><path d="M6 6l12 12M18 6L6 18"/></svg>',
    back: '<svg viewBox="0 0 24 24" ' + S + '><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    swap: '<svg viewBox="0 0 24 24" ' + S + '><path d="M7 4v14M7 18l-3-3M7 18l3-3"/><path d="M17 20V6M17 6l-3 3M17 6l3 3"/></svg>',
    bus: '<svg viewBox="0 0 24 24" ' + S + '><rect x="4" y="4" width="16" height="12" rx="2.5"/><path d="M4 10h16M8 16v3M16 16v3"/><circle cx="8" cy="13" r=".6"/><circle cx="16" cy="13" r=".6"/></svg>',
    train: '<svg viewBox="0 0 24 24" ' + S + '><rect x="5" y="3.5" width="14" height="13" rx="3"/><path d="M5 10h14M9 16.5L7 21M15 16.5L17 21"/><circle cx="9" cy="13" r=".6"/><circle cx="15" cy="13" r=".6"/></svg>',
    plane: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 15.5v-2l-8-5V3.6a1.6 1.6 0 0 0-3.2 0v4.9l-8 5v2l8-2.6v5.4l-2.2 1.6V21l3.8-1.1 3.8 1.1v-1.7L13.2 18v-5.4z"/></svg>',
    bed: '<svg viewBox="0 0 24 24" ' + S + '><path d="M3 18v-6.2c0-1 .8-1.8 1.8-1.8h11.4c2.1 0 3.8 1.7 3.8 3.8V18"/><path d="M3 18h18M3 18v2M21 18v2"/><path d="M7 10V8.4C7 7.6 7.6 7 8.4 7h3.1c.8 0 1.5.6 1.5 1.4V10"/></svg>',
    wifi: '<svg viewBox="0 0 24 24" ' + S + '><path d="M4 9.5a13 13 0 0 1 16 0M7 13a8.5 8.5 0 0 1 10 0M10 16.4a4 4 0 0 1 4 0"/><circle cx="12" cy="19.4" r=".8" fill="currentColor" stroke="none"/></svg>',
    coffee: '<svg viewBox="0 0 24 24" ' + S + '><path d="M4 8h12v6.5A4.5 4.5 0 0 1 11.5 19h-3A4.5 4.5 0 0 1 4 14.5z"/><path d="M16 9.5h1.8a2.5 2.5 0 0 1 0 5H16M4 21h12"/></svg>',
    breakfast: '<svg viewBox="0 0 24 24" ' + S + '><path d="M4 10h16a8 8 0 0 1-16 0z"/><path d="M3 19h18M8.5 6.5c0-1 1-1.5 1-2.5M13 6.5c0-1 1-1.5 1-2.5"/></svg>',
    ship: '<svg viewBox="0 0 24 24" ' + S + '><path d="M3 15l2-4h14l2 4"/><path d="M5 11V7h14v4M12 3v4M3 15c1.5 0 3 1 4.5 1s3-1 4.5-1 3 1 4.5 1 3-1 4.5-1M4 19c1.5 0 3 1 4.5 1s3-1 4.5-1 3 1 4.5 1 3-1 4.5-1"/></svg>',
    pool: '<svg viewBox="0 0 24 24" ' + S + '><path d="M3 16c1.6-1.4 3.2-1.4 4.8 0s3.2 1.4 4.8 0 3.2-1.4 4.8 0 3.2 1.4 4.8 0M3 20c1.6-1.4 3.2-1.4 4.8 0s3.2 1.4 4.8 0 3.2-1.4 4.8 0 3.2 1.4 4.8 0"/><path d="M8 13V6.5A2.5 2.5 0 0 1 10.5 4M13 13V6.5A2.5 2.5 0 0 1 15.5 4"/></svg>',
    gym: '<svg viewBox="0 0 24 24" ' + S + '><path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10"/></svg>',
    spa: '<svg viewBox="0 0 24 24" ' + S + '><path d="M12 21c0-5 3-8.5 8-9-1 5-3.5 8-8 9z"/><path d="M12 21c0-5-3-8.5-8-9 1 5 3.5 8 8 9z"/><path d="M12 12c2-2.5 2-5 0-8-2 3-2 5.5 0 8z"/></svg>',
    parking: '<svg viewBox="0 0 24 24" ' + S + '><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M9.5 17V7h3.2a3.4 3.4 0 0 1 0 6.8H9.5"/></svg>',
    shuttle: '<svg viewBox="0 0 24 24" ' + S + '><rect x="3" y="6" width="13" height="9" rx="2"/><path d="M16 9h2.6l2.4 3v3h-5"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/></svg>',
    kitchen: '<svg viewBox="0 0 24 24" ' + S + '><path d="M4 10.5h16v3.5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M2 10.5h20M9 7.5c0-1 .9-1.2.9-2.2M13.5 7.5c0-1 .9-1.2.9-2.2"/></svg>',
    laundry: '<svg viewBox="0 0 24 24" ' + S + '><rect x="4" y="3.5" width="16" height="17" rx="2.5"/><circle cx="12" cy="14" r="4"/><path d="M8 7h.01M11 7h.01"/></svg>',
    shield: '<svg viewBox="0 0 24 24" ' + S + '><path d="M12 3l7 3v5.5c0 4.8-3.2 7.8-7 9.5-3.8-1.7-7-4.7-7-9.5V6z"/><path d="M9 12l2.2 2.2L15.5 10"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6z"/></svg>',
    ticket: '<svg viewBox="0 0 24 24" ' + S + '><path d="M3.5 8.5A2 2 0 0 1 5.5 6.5h13a2 2 0 0 1 2 2V10a2.2 2.2 0 0 0 0 4v1.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V14a2.2 2.2 0 0 0 0-4z"/><path d="M9 10v4M15 10v4"/></svg>',
    compass: '<svg viewBox="0 0 24 24" ' + S + '><circle cx="12" cy="12" r="9"/><path d="M15.6 8.4l-2.1 5.1-5.1 2.1 2.1-5.1z"/></svg>',
    globe: '<svg viewBox="0 0 24 24" ' + S + '><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18"/></svg>',
    info: '<svg viewBox="0 0 24 24" ' + S + '><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.8v.4"/></svg>',
    plus: '<svg viewBox="0 0 24 24" ' + S + '><path d="M12 5v14M5 12h14"/></svg>',
    upload: '<svg viewBox="0 0 24 24" ' + S + '><path d="M12 16V4M7.5 8.5L12 4l4.5 4.5"/><path d="M4 15v3.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V15"/></svg>',
    file: '<svg viewBox="0 0 24 24" ' + S + '><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
    download: '<svg viewBox="0 0 24 24" ' + S + '><path d="M12 4v12M7.5 11.5L12 16l4.5-4.5"/><path d="M4 18v1.5A1.5 1.5 0 0 0 5.5 21h13a1.5 1.5 0 0 0 1.5-1.5V18"/></svg>',
    phone: '<svg viewBox="0 0 24 24" ' + S + '><path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5z"/></svg>',
    building: '<svg viewBox="0 0 24 24" ' + S + '><path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16"/><path d="M14 9h4a2 2 0 0 1 2 2v10M2 21h20M8 7h2M8 11h2M8 15h2"/></svg>',
    trash: '<svg viewBox="0 0 24 24" ' + S + '><path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13"/><path d="M10 11v6M14 11v6"/></svg>',
    user: '<svg viewBox="0 0 24 24" ' + S + '><circle cx="12" cy="8" r="3.4"/><path d="M4.6 20c0-3.9 3.3-6.4 7.4-6.4s7.4 2.5 7.4 6.4"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8.5 5.6v12.8L19 12z"/></svg>',
    tv: '<svg viewBox="0 0 24 24" ' + S + '><rect x="3" y="4.5" width="18" height="13" rx="3"/><path d="M8 20.5h8"/><path d="M10.5 8.6l4.2 2.4-4.2 2.4z" fill="currentColor" stroke="none"/></svg>',
    signal: '<svg viewBox="0 0 24 24" ' + S + '><circle cx="12" cy="12" r="2.4"/><path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M4.8 4.8a10.3 10.3 0 0 0 0 14.4M19.2 4.8a10.3 10.3 0 0 1 0 14.4"/></svg>',
    mail: '<svg viewBox="0 0 24 24" ' + S + '><rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M4 7.5l8 5.5 8-5.5"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.2S4 15.2 4 9.9A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.9c0 5.3-8 10.3-8 10.3z"/></svg>',
    search: '<svg viewBox="0 0 24 24" ' + S + '><circle cx="11" cy="11" r="6.4"/><path d="M15.8 15.8L20 20"/></svg>',
    sim: '<svg viewBox="0 0 24 24" ' + S + '><path d="M6.5 3h7L18 7.5V20a1 1 0 0 1-1 1H6.5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M9 12h6v5H9z"/><path d="M9 12v5M12 12v5M15 12v5"/></svg>',
    car: '<svg viewBox="0 0 24 24" ' + S + '><path d="M4 16v-3l1.8-4.2A2 2 0 0 1 7.6 7.5h8.8a2 2 0 0 1 1.8 1.3L20 13v3"/><path d="M3.5 16h17M6.5 19.5V16M17.5 19.5V16"/><circle cx="7.5" cy="13.2" r=".7"/><circle cx="16.5" cy="13.2" r=".7"/></svg>',
    mountain: '<svg viewBox="0 0 24 24" ' + S + '><path d="M2.4 19.6l6.5-9.8 4 5.7 2.6-3.5 6.1 7.6z"/><path d="M8.9 9.8l2.4 3.3"/><circle cx="17.4" cy="5.4" r="1.9"/></svg>',
    walk: '<svg viewBox="0 0 24 24" ' + S + '><circle cx="13.4" cy="4.4" r="1.8"/><path d="M10.4 21l2.2-5.4-2.6-2.4.9-4.6 3.4.7 2.1 2.9 2.8 1"/><path d="M8.2 13.6l-2 3.2"/></svg>',
    flag: '<svg viewBox="0 0 24 24" ' + S + '><path d="M6.6 21V3.8"/><path d="M6.6 4.4l9.2 2.6-9.2 2.6z"/><path d="M6.6 21h4.2"/></svg>',
    map: '<svg viewBox="0 0 24 24" ' + S + '><path d="M9 4.5 15 3l6 2.4v14L15 21l-6-1.5L3 21V7z"/><path d="M9 4.5V19M15 3v16"/></svg>',
    copy: '<svg viewBox="0 0 24 24" ' + S + '><rect x="8.5" y="8.5" width="12" height="12" rx="2.6"/><path d="M15.5 5.6h-9A1.9 1.9 0 0 0 4.6 7.5v9"/></svg>',
    golf: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 2.6a.9.9 0 0 1 1.4-.8l8.2 4.6a.9.9 0 0 1 0 1.6l-8.2 4.6a.9.9 0 0 1-1.4-.8zM15.2 12h1.2v6.4a2.2 2.2 0 0 1-2.2 2.2H6.6v-1.8h7.6a.6.6 0 0 0 .6-.6z"/></svg>',
    wallet: '<svg viewBox="0 0 24 24" ' + S + '><rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M16.5 14.5h1.5"/></svg>',
    qr: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 3h7v7H3zm2 2v3h3V5zM14 3h7v7h-7zm2 2v3h3V5zM3 14h7v7H3zm2 2v3h3v-3zM14 14h3v3h-3zM19 14h2v2h-2zM14 19h2v2h-2zM18 18h3v3h-3z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 4.5 13.2h5.3L9 22l8.6-11.4h-5.4z"/></svg>',    chat: '<svg viewBox="0 0 24 24" ' + S + '><path d="M4 5.5h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9l-5 3.5v-3.5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z"/><path d="M8 10h8M8 13h5"/></svg>'
  };

  /* ==========================================================================
     🗺️ MAP & ROUTES — 구 멤버스투어 #map 본문 (2026-12-06 최종본 그대로 이전)
     ========================================================================== */
var MP_PLACES = DATA.mapPlaces || {};
  var MP_ITINS = DATA.mapItin || [];
  var MP_LINKS = DATA.mapLinks || {};
  var MP_FOOD = DATA.mapFood || {};
  var MP_CHIPS = DATA.mapChips || [];
  var MP_COLS = ['#2A8C82', '#E8826B', '#1B5E96', '#B4762A', '#7A4E9E'];
  var MP_TILE = 256;
  var MP_OSRM = 'https://router.project-osrm.org/route/v1/driving/';
  var MP_FOOT = 'https://routing.openstreetmap.de/routed-foot/route/v1/foot/';
  var MP_TILEURL = 'https://tile.openstreetmap.org/';

  var MP = {
    tab: 'itin', itin: (MP_ITINS[0] || {}).id || '', day: 0, mode: 'car',
    from: '', to: '', viaOn: false, via: '',
    gps: null, meet: null, food: 'myeongdong', foodAll: false,
    meetPick: '', meetTime: '14:30', meetNote: '',
    gmap: false, chips: false, steps: false, guest: false,
    src: 'est', total: { m: 0, s: 0 }
  };
  var MP_CACHE = {};      /* pair / day routing cache */
  var MP_PATHS = {};      /* day geometry: [[lat,lng],…] */
  var MP_VIEW = null;     /* {z, lat, lon} */
  var MP_PINS = [];
  var MP_LINES = [];
  var MP_LEGS = [];       /* the cards currently on screen */
  var MP_TOKEN = 0;
  var MP_ROUTEHASH = '';
  var MP_SEG = null;      /* single-leg result for the segment tab */

  /* 일정 시각 (2026-12-09) — 하루 출발 시각과 지점 체류 시간을 기억하고,
     구간마다 '출발 시각 → 도착 시각'을 계산해 보여 준다. */
  var MP_TM = { stay: 60, days: {} };
  var MP_TKEY = 'mta.mp.clock';
  var MP_TDEF = 540;                    /* 09:00 — 하루 출발 시각 기본값 */
  try {
    var mpTload = JSON.parse(localStorage.getItem(MP_TKEY) || '{}');
    if (mpTload && typeof mpTload === 'object') {
      if (typeof mpTload.stay === 'number') MP_TM.stay = Math.max(5, Math.min(600, Math.round(mpTload.stay)));
      if (mpTload.days && typeof mpTload.days === 'object') {
        Object.keys(mpTload.days).forEach(function (k) {
          if (mpParseHM(mpTload.days[k]) != null) MP_TM.days[k] = mpTload.days[k];
        });
      }
    }
  } catch (e) { /* private mode · storage off — defaults stand */ }

  /* ------------------------------------------------------------ helpers */
  function mpPlace(id) { return MP_PLACES[id] || null; }
  function mpNm(p) { return p ? (p.n[state.lang] || p.n.en) : ''; }
  function mpItinOf(id) {
    for (var i = 0; i < MP_ITINS.length; i++) if (MP_ITINS[i].id === id) return MP_ITINS[i];
    return MP_ITINS[0] || { days: [] };
  }
  function mpDays(itin) {
    if (!itin || !itin.days) return [];
    if (MP.day > 0) {
      for (var i = 0; i < itin.days.length; i++) if (itin.days[i].d === MP.day) return [itin.days[i]];
    }
    return itin.days;
  }
  function mpStops(day) {
    var out = [];
    (day.stops || []).forEach(function (s) { var p = mpPlace(s.p); if (p) out.push({ p: p, t: s.t || '' }); });
    return out;
  }
  function mpKm(m) {
    var d = (Number(m) || 0) / 1000;
    return t('mp.km', { d: d >= 10 ? String(Math.round(d)) : (Math.round(d * 10) / 10).toFixed(1) });
  }
  function mpDist(m) {
    if (m < 950) return t('mp.m', { d: Math.round(m / 10) * 10 });
    return mpKm(m);
  }
  function mpDur(s) {
    var mins = Math.max(1, Math.round((Number(s) || 0) / 60));
    if (mins < 60) return t('mp.min', { m: mins });
    return t('mp.hour', { h: Math.floor(mins / 60), m: mins % 60 });
  }
  function mpHav(a, b) {
    var R = 6371;
    var dLa = (b.lat - a.lat) * Math.PI / 180, dLo = (b.lon - a.lon) * Math.PI / 180;
    var la1 = a.lat * Math.PI / 180, la2 = b.lat * Math.PI / 180;
    var h = Math.sin(dLa / 2) * Math.sin(dLa / 2) +
      Math.cos(la1) * Math.cos(la2) * Math.sin(dLo / 2) * Math.sin(dLo / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
  }
  function mpType(a, b) {
    var ka = a.k, kb = b.k;
    if (ka === 'airport' && kb === 'airport') return 'flight';
    if (ka === 'port' || kb === 'port') return 'port';
    if (ka === 'golf' || kb === 'golf') return 'golf';
    if (ka === 'airport') return kb === 'hotel' ? 'ah' : 'aa';
    if (kb === 'airport') return ka === 'hotel' ? 'ta' : 'aa';
    if (kb === 'hotel') return 'th';
    if (ka === 'hotel') return 'ht';
    return 'aa2';
  }
  function mpEstimate(a, b) {
    var d = mpHav(a, b);
    if (a.k === 'airport' && b.k === 'airport') {
      return { m: Math.round(d * 1000), s: Math.round((d / 720 + 0.7) * 3600) };
    }
    /* 800km가 넘는 구간은 도로가 아닙입니다 — 항공 기준으로 계산(합계가 90시간처럼 부풀지 않게) */
    if (d > 800) {
      return { m: Math.round(d * 1000), s: Math.round((d / 700 + 1) * 3600) };
    }
    var road = d < 2 ? d * 1.38 : d * 1.27;
    var sp = MP.mode === 'walk' ? 4.6 : MP.mode === 'transit' ? 26 : (d < 12 ? 42 : 58);
    return { m: Math.round(road * 1000), s: Math.round(road / sp * 3600) };
  }
  function mpPairKey(a, b) { return MP.mode + '|' + a.id + '>' + b.id; }
  function mpDayKey(day) {
    return 'd|' + MP.mode + '|' + day.d + '|' + (day.stops || []).map(function (s) { return s.p; }).join('>');
  }

  /* ------------------------------------------------------ 일정 시각 계산
     · 첫 지점에 적힌 시각이 있으면 그 시각이 그날의 출발 시각
     · 다음 지점에 적힌 시각이 있으면 그 시각을 도착 시각으로 삼는다(앵커)
     · 없으면 '이전 도착 + 체류 시간 = 다음 출발', '+ 실제 도로 소요 = 도착'
     · 자정을 넘기면 +1 표기 */
  function mpParseHM(v) {
    var m = /^\s*(\d{1,2}):(\d{2})\s*$/.exec(String(v == null ? '' : v));
    if (!m) return null;
    var h = parseInt(m[1], 10), mi = parseInt(m[2], 10);
    if (h > 47 || mi > 59) return null;
    return h * 60 + mi;
  }
  function mpHM(mins) {
    var d = Math.floor(mins / 1440), r = mins - d * 1440;
    var h = Math.floor(r / 60), m = r % 60;
    return { s: (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m, d: d };
  }
  /* a clock time as HTML — the +1 mark rides along when the leg passes midnight */
  function mpHMs(mins) {
    var x = mpHM(Math.round(Number(mins) || 0));
    return '<span class="mp-tr" dir="ltr">' + x.s + '</span>' +
      (x.d > 0 ? '<sup class="mp-tnext" aria-label="' + esc('+' + x.d + ' ' + t('mp.time.next')) +
        '">+' + x.d + '</sup>' : '');
  }
  /* a day's stored start belongs to that itinerary: "kyushu3|1" */
  function mpTKeyOf(day) { return mpItinOf(MP.itin).id + '|' + day.d; }
  /* the day's own start: a time the user set, else the first stop's printed time,
     else 09:00 */
  function mpDayStartM(day, firstStopTime) {
    var set = mpParseHM(MP_TM.days[mpTKeyOf(day)]);
    if (set != null) return set;
    var own = mpParseHM(firstStopTime);
    return own == null ? MP_TDEF : own;
  }
  function mpStayM() { return Math.max(0, Math.round(Number(MP_TM.stay) || 0)); }
  /* 한 구간에 쓸 값 — 800km가 넘는 구간은 지도 서버가 낸 도로 값이 아니라
     항공 기준으로 계산합니다(바다를 가로지르는 구간을 도로로 돌려 주는 문제) */
  function mpLegVal(a, b) {
    if (a && b && mpHav(a, b) > 800) return mpEstimate(a, b);
    var r = MP_CACHE[mpPairKey(a, b)];
    return (r && r !== 'busy' && r !== 'fail') ? r : mpEstimate(a, b);
  }
  function mpLegTimes(day) {
    var ss = mpStops(day), rows = [];
    if (!ss.length) return { rows: rows, from: null, to: null };
    var dep = mpDayStartM(day, ss[0].t);
    var from = dep;
    for (var i = 1; i < ss.length; i++) {
      var a = ss[i - 1], b = ss[i];
      var r = mpHav(a.p, b.p) > 800 ? null : MP_CACHE[mpPairKey(a.p, b.p)];
      var real = !!(r && r !== 'busy' && r !== 'fail');
      var e = real ? r : mpEstimate(a.p, b.p);
      var dur = Math.max(1, Math.round((Number(e.s) || 0) / 60));
      var arr = dep + dur;
      var anch = mpParseHM(b.t);
      /* an anchor only wins when it does not put the arrival before the departure */
      if (anch != null && anch > dep) arr = anch;
      rows.push({ dep: dep, arr: arr, m: e.m, s: e.s, real: real,
                  type: mpType(a.p, b.p), a: a, b: b });
      dep = arr + mpStayM();
    }
    return { rows: rows, from: from, to: rows.length ? rows[rows.length - 1].arr : from };
  }

  /* ------------------------------------------------------------ routing */
  function mpFetchDay(day, itinId) {
    var stops = mpStops(day).map(function (s) { return s.p; });
    if (stops.length < 2) return null;
    var key = mpDayKey(day);
    if (MP_CACHE[key]) return null;
    MP_CACHE[key] = 'busy';
    var base = MP.mode === 'walk' ? MP_FOOT : MP_OSRM;
    var coords = stops.map(function (p) { return p.lon + ',' + p.lat; }).join(';');
    var url = base + coords + '?overview=full&geometries=geojson&steps=true&alternatives=false';
    var token = MP_TOKEN;
    return fetch(url, { method: 'GET', mode: 'cors' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (!j || !j.routes || !j.routes.length) { MP_CACHE[key] = 'fail'; return false; }
        var route = j.routes[0];
        (route.legs || []).forEach(function (leg, i) {
          var a = stops[i], b = stops[i + 1];
          if (!a || !b) return;
          var steps = (leg.steps || []).map(function (st) {
            return { mv: (st.maneuver && st.maneuver.type) || 'other',
                     mod: (st.maneuver && st.maneuver.modifier) || '',
                     road: st.name || '', m: st.distance || 0 };
          });
          MP_CACHE[mpPairKey(a, b)] = { m: leg.distance, s: leg.duration, steps: steps };
        });
        var path = [];
        if (route.geometry && route.geometry.coordinates) {
          route.geometry.coordinates.forEach(function (c) { path.push([c[1], c[0]]); });
        }
        MP_PATHS[itinId + '|' + MP.mode + '|' + day.d] = path;
        MP_CACHE[key] = 'ok';
        return token === MP_TOKEN;
      })
      .catch(function () { MP_CACHE[key] = 'fail'; return false; });
  }

  function mpPlan() {
    MP_TOKEN += 1;
    var itin = mpItinOf(MP.itin);
    var days = mpDays(itin);
    MP.total = { m: 0, s: 0 };
    var pending = [];
    days.forEach(function (day) {
      var stops = mpStops(day).map(function (s) { return s.p; });
      for (var i = 1; i < stops.length; i++) {
        var e = mpLegVal(stops[i - 1], stops[i]);
        MP.total.m += e.m; MP.total.s += e.s;
      }
      if (MP.mode !== 'transit' && !MP_PATHS[itin.id + '|' + MP.mode + '|' + day.d]) pending.push(day);
    });
    mpDraw();
    /* one request per day, in sequence — the public router asks for gentle use */
    var chain = Promise.resolve();
    pending.forEach(function (day) {
      chain = chain.then(function () {
        var pr = mpFetchDay(day, itin.id);
        if (!pr) return null;
        return pr.then(function (ok) { if (ok) { mpRhythm(); } });
      });
    });
    chain.then(function () { mpRhythm(); mpDraw(); });
  }
  function mpRhythm() {
    /* repaint the numbers as each day's real route lands */
    if (MP.tab !== 'itin') return;
    mpPaintSums();
    mpPaintLegs();
    mpGeo();
    mpPaint();
  }

  /* -------------------------------------------------------- geometry */
  var MP_SIG = '';
  function mpSig() {
    return [MP.tab, MP.itin, MP.day, MP.mode, MP.from, MP.to,
            MP.meet ? MP.meet.lat + ',' + MP.meet.lng : '', MP.food].join('|');
  }
  function mpDraw() {
    var sig = mpSig();
    if (sig !== MP_SIG) { MP_SIG = sig; MP_VIEW = null; }
    mpGeo();
    mpPaint();
  }
  /* the distance tab always starts with a real pair: a sight of the current
     product and the hotel it sleeps in */
  function mpSegDefault() {
    if (MP.from && MP.to) return;
    var itin = mpItinOf(MP.itin), firstAtt = null, hotel = null;
    (itin.days || []).forEach(function (d) {
      (d.stops || []).forEach(function (s) {
        var p = mpPlace(s.p);
        if (!p) return;
        if (p.k === 'hotel' && !hotel) hotel = p;
        else if (p.k !== 'hotel' && p.k !== 'airport' && !firstAtt) firstAtt = p;
      });
    });
    if (!MP.from) MP.from = firstAtt ? firstAtt.id : '';
    if (!MP.to) MP.to = hotel ? hotel.id : (firstAtt ? firstAtt.id : '');
  }
  function mpSegResult() {
    var a = mpFromPlace(), b = mpToPlace();
    if (!a || !b) return null;
    var key = mpPairKey(a, b);
    var r = MP_CACHE[key];
    var real = r && r !== 'busy' && r !== 'fail';
    var res = real ? { m: r.m, s: r.s, steps: r.steps || [], src: 'osrm' }
      : (function () { var e = mpEstimate(a, b); return { m: e.m, s: e.s, steps: [], src: 'est' }; })();
    res.a = a; res.b = b;
    return res;
  }
  function mpFromPlace() {
    if (MP.from === 'gps') return MP.gps;
    return mpPlace(MP.from) || null;
  }
  function mpToPlace() {
    if (MP.to === 'gps') return MP.gps;
    return mpPlace(MP.to) || null;
  }
  function mpRouteSeg() {
    MP_TOKEN += 1;
    MP.steps = false;
    MP_SEG = mpSegResult();
    mpDraw();
    var a = mpFromPlace(), b = mpToPlace();
    if (!a || !b) return;
    var key = mpPairKey(a, b);
    var r = MP_CACHE[key];
    if (r && r !== 'busy' && r !== 'fail') return;
    MP_CACHE[key] = 'busy';
    var base = MP.mode === 'walk' ? MP_FOOT : MP_OSRM;
    var url = base + a.lon + ',' + a.lat + ';' + b.lon + ',' + b.lat +
      '?overview=full&geometries=geojson&steps=true&alternatives=false';
    if (MP.mode === 'transit') { MP_CACHE[key] = 'fail'; return; }
    var token = MP_TOKEN;
    fetch(url, { method: 'GET', mode: 'cors' })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (j) {
        if (token !== MP_TOKEN) return;
        if (!j || !j.routes || !j.routes.length) { MP_CACHE[key] = 'fail'; mpSegRepaint(); return; }
        var route = j.routes[0], leg = (route.legs || [])[0] || {};
        MP_CACHE[key] = {
          m: leg.distance || 0, s: leg.duration || 0,
          steps: (leg.steps || []).map(function (st) {
            return { mv: (st.maneuver && st.maneuver.type) || 'other',
                     mod: (st.maneuver && st.maneuver.modifier) || '',
                     road: st.name || '', m: st.distance || 0 };
          })
        };
        if (route.geometry && route.geometry.coordinates) {
          var path = [];
          route.geometry.coordinates.forEach(function (c) { path.push([c[1], c[0]]); });
          MP_PATHS['seg|' + key] = path;
        }
        mpSegRepaint();
      })
      .catch(function () { if (token === MP_TOKEN) { MP_CACHE[key] = 'fail'; mpSegRepaint(); } });
  }
  function mpSegRepaint() {
    MP_SEG = mpSegResult();
    mpPaintSide();
    mpGeo();
    mpPaint();
  }

  function mpGeo() {
    MP_PINS = [];
    MP_LINES = [];
    if (MP.tab === 'nav') {
      var na = mpnA(), nb = mpnB();
      if (na) MP_PINS.push({ lat: na.lat, lng: na.lon, n: 1, name: mpnLabel(na), sub: '', col: MP_COLS[0], kc: mpKCol(na.k), kd: na.k, pid: na.id });
      if (nb) MP_PINS.push({ lat: nb.lat, lng: nb.lon, n: 2, name: mpnLabel(nb), sub: '', col: MP_COLS[1], kc: mpKCol(nb.k), kd: nb.k, pid: nb.id });
      if (na && nb) {
        if (MPN.path && MPN.path.length) MP_LINES.push({ pts: MPN.path, col: MP_COLS[0], w: 5 });
        else MP_LINES.push({ pts: [[na.lat, na.lon], [nb.lat, nb.lon]], col: MP_COLS[0], dash: true, w: 3.5 });
      }
      return;
    }
    if (MP.tab === 'meet') {
      if (MP.meet) {
        MP_PINS.push({ lat: MP.meet.lat, lng: MP.meet.lng, flag: true,
                       name: MP.meet.name, sub: MP.meet.time, col: '#C2542B' });
      }
      if (!MP.meet) {
        var fh = mpPlace(MP.food);
        if (fh) MP_PINS.push({ lat: fh.lat, lng: fh.lon, food: true, name: mpNm(fh), sub: '', col: '#1E7C74' });
      }
      return;
    }
    if (MP.tab === 'seg') {
      var a = mpFromPlace(), b = mpToPlace();
      if (a) MP_PINS.push({ lat: a.lat, lng: a.lon, n: 1, name: mpNm(a), sub: '', col: MP_COLS[0], kc: mpKCol(a.k), kd: a.k, pid: a.id });
      if (b) MP_PINS.push({ lat: b.lat, lng: b.lon, n: 2, name: mpNm(b), sub: '', col: MP_COLS[1], kc: mpKCol(b.k), kd: b.k, pid: b.id });
      var key = 'seg|' + (a && b ? mpPairKey(a, b) : '');
      var path = MP_PATHS[key];
      if (path && path.length) MP_LINES.push({ pts: path, col: MP_COLS[0], w: 5 });
      else if (a && b) MP_LINES.push({ pts: [[a.lat, a.lon], [b.lat, b.lon]], col: MP_COLS[0], dash: true, w: 3.5 });
      return;
    }
    var itin = mpItinOf(MP.itin);
    var days = mpDays(itin);
    var single = days.length === 1;
    days.forEach(function (day, di) {
      var col = single ? MP_COLS[0] : MP_COLS[di % MP_COLS.length];
      var ss = mpStops(day);
      var path = MP_PATHS[itin.id + '|' + MP.mode + '|' + day.d];
      if (path && path.length) {
        MP_LINES.push({ pts: path, col: col, w: 4.6 });
      } else if (ss.length > 1) {
        MP_LINES.push({ pts: ss.map(function (s) { return [s.p.lat, s.p.lon]; }), col: col, dash: true, w: 3.4 });
      }
      ss.forEach(function (s, i) {
        MP_PINS.push({ lat: s.p.lat, lng: s.p.lon, n: i + 1, name: mpNm(s.p), sub: s.t, col: col, day: day.d,
                       kc: mpKCol(s.p.k), kd: s.p.k, pid: s.p.id, approx: !!s.p.approx });
      });
    });
  }

  /* --------------------------------------------------------- projection */
  function mpWorld(lat, lon, z) {
    var s = MP_TILE * Math.pow(2, z);
    var x = (lon + 180) / 360 * s;
    var la = Math.max(-85.05, Math.min(85.05, lat)) * Math.PI / 180;
    var y = (1 - Math.log(Math.tan(la) + 1 / Math.cos(la)) / Math.PI) / 2 * s;
    return { x: x, y: y, s: s };
  }
  function mpUnworld(x, y, z) {
    var s = MP_TILE * Math.pow(2, z);
    var lon = x / s * 360 - 180;
    var n = Math.PI - 2 * Math.PI * y / s;
    return { lat: 180 / Math.PI * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n))), lon: lon };
  }
  function mpFitView() {
    var pts = MP_PINS.map(function (p) { return [p.lat, p.lng]; });
    if (!pts.length) { MP_VIEW = { z: 11, lat: 37.56, lon: 126.98 }; return; }
    var mnLat = pts[0][0], mxLat = pts[0][0], mnLon = pts[0][1], mxLon = pts[0][1];
    pts.forEach(function (p) {
      if (p[0] < mnLat) mnLat = p[0];
      if (p[0] > mxLat) mxLat = p[0];
      if (p[1] < mnLon) mnLon = p[1];
      if (p[1] > mxLon) mxLon = p[1];
    });
    MP_LINES.forEach(function (l) {
      l.pts.forEach(function (p) {
        if (p[0] < mnLat) mnLat = p[0];
        if (p[0] > mxLat) mxLat = p[0];
        if (p[1] < mnLon) mnLon = p[1];
        if (p[1] > mxLon) mxLon = p[1];
      });
    });
    var st = $('#mpStage');
    var w = st ? st.clientWidth : 360, h = st ? st.clientHeight : 300;
    var lat = (mnLat + mxLat) / 2, lon = (mnLon + mxLon) / 2;
    var z = 15;
    for (; z >= 3; z--) {
      var a = mpWorld(mxLat, mnLon, z), b = mpWorld(mnLat, mxLon, z);
      if (Math.abs(b.y - a.y) < h * 0.62 && Math.abs(b.x - a.x) < w * 0.7) break;
    }
    MP_VIEW = { z: Math.max(3, Math.min(15, z)), lat: lat, lon: lon };
  }

  function mpPaint() {
    var st = $('#mpStage');
    if (!st) return;
    var w = st.clientWidth || 360, h = st.clientHeight || 300;
    if (!MP_VIEW) mpFitView();
    var z = Math.round(MP_VIEW.z);
    var c = mpWorld(MP_VIEW.lat, MP_VIEW.lon, z);
    var ox = c.x - w / 2, oy = c.y - h / 2;
    var n = Math.pow(2, z);
    var t0x = Math.floor(ox / MP_TILE), t1x = Math.floor((ox + w) / MP_TILE);
    var t0y = Math.floor(oy / MP_TILE), t1y = Math.floor((oy + h) / MP_TILE);
    var html = '';
    for (var tx = t0x; tx <= t1x; tx++) {
      for (var ty = t0y; ty <= t1y; ty++) {
        if (ty < 0 || ty >= n) continue;
        var wx = ((tx % n) + n) % n;
        html += '<img src="' + MP_TILEURL + z + '/' + wx + '/' + ty + '.png" alt="" ' +
          'style="left:' + (tx * MP_TILE - ox) + 'px;top:' + (ty * MP_TILE - oy) + 'px">';
      }
    }
    var tiles = $('#mpTiles');
    if (tiles) {
      tiles.style.transform = '';
      tiles.innerHTML = html;
      var imgs = tiles.querySelectorAll('img'), bad = 0;
      Array.prototype.forEach.call(imgs, function (im) {
        im.addEventListener('error', function () {
          im.style.visibility = 'hidden';
          bad += 1;
          var note = $('#mpTileNote');
          if (note && bad >= Math.max(2, Math.floor(imgs.length / 2))) note.hidden = false;
        });
      });
      var note0 = $('#mpTileNote');
      if (note0) note0.hidden = true;
    }
    var ov = $('#mpOv');
    if (!ov) return;
    ov.style.transform = '';
    ov.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    ov.setAttribute('width', w);
    ov.setAttribute('height', h);
    var out = [];
    MP_LINES.forEach(function (line) {
      if (!line.pts || line.pts.length < 2) return;
      var d = '';
      line.pts.forEach(function (pt, i) {
        var wp = mpWorld(pt[0], pt[1], z);
        d += (i ? 'L' : 'M') + ' ' + (wp.x - ox).toFixed(1) + ' ' + (wp.y - oy).toFixed(1) + ' ';
      });
      out.push('<path d="' + d + '" fill="none" stroke="#ffffff" stroke-width="' + (line.w + 2.6) +
        '" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>');
      out.push('<path d="' + d + '" fill="none" stroke="' + line.col + '" stroke-width="' + line.w +
        '" stroke-linecap="round" stroke-linejoin="round"' + (line.dash ? ' stroke-dasharray="7 8"' : '') + '/>');
    });
    var labels = w >= 520;
    var used = [];
    MP_PINS.forEach(function (p) {
      var wp = mpWorld(p.lat, p.lng, z);
      var x = wp.x - ox, y = wp.y - oy;
      if (x < -30 || y < -30 || x > w + 30 || y > h + 30) return;
      var pinFill = p.kc || p.col;
      var pinIdx = MP_PINS.indexOf(p);
      var pinAttr = ' data-i="' + pinIdx + '"' + (p.pid ? ' data-p="' + esc(p.pid) + '"' : '');
      /* 도시 자리에만 찍힌 '근사 핀'은 점선 테두리로 구분합니다(숙소·공항 포함) */
      if (p.approx) {
        out.push('<circle cx="' + x + '" cy="' + y + '" r="17.5" fill="none" stroke="' + pinFill +
          '" stroke-width="1.6" stroke-dasharray="3 4" opacity=".85"/>');
      }
      if (p.flag) {
        out.push('<g class="mp-pin"' + pinAttr + '><circle cx="' + x + '" cy="' + y + '" r="16" fill="' + p.col +
          '" opacity=".18"/><circle cx="' + x + '" cy="' + y + '" r="10" fill="' + p.col +
          '" stroke="#fff" stroke-width="2.6"/><path d="M' + (x + 1) + ' ' + (y - 4) +
          'v9M' + (x + 1) + ' ' + (y - 5) + 'l5 2-5 2z" stroke="#fff" stroke-width="1.6" fill="#fff"/></g>');
      } else if (MP_PINS.some(function (q) {
        if (q === p) return false;
        var wq = mpWorld(q.lat, q.lng, z);
        return Math.abs(wq.x - ox - x) < 23 && Math.abs(wq.y - oy - y) < 21;
      })) {
        /* a neighbour is too close for a readable number: keep the category shape */
        if (p.kd === 'hotel') {
          out.push('<g class="mp-pin"' + pinAttr + '><rect x="' + (x - 7.5) + '" y="' + (y - 7.5) + '" width="15" height="15" rx="4" fill="' + pinFill +
            '" stroke="#fff" stroke-width="2"/></g>');
        } else {
          out.push('<g class="mp-pin"' + pinAttr + '><circle cx="' + x + '" cy="' + y + '" r="7.5" fill="' + pinFill +
            '" stroke="#fff" stroke-width="2"/></g>');
        }
      } else if (p.kd === 'hotel') {
        out.push('<g class="mp-pin' + (p.approx ? ' mp-pin--approx' : '') + '"' + pinAttr + '><rect x="' + (x - 12) + '" y="' + (y - 12) + '" width="24" height="24" rx="7" fill="' + pinFill +
          '" stroke="#fff" stroke-width="2.6"' + (p.approx ? ' fill-opacity=".55"' : '') + '/><text x="' + x + '" y="' + (y + 4.5) + '" text-anchor="middle">H</text></g>');
      } else if (p.kd === 'airport') {
        out.push('<g class="mp-pin"' + pinAttr + '><circle cx="' + x + '" cy="' + y + '" r="12.5" fill="' + pinFill +
          '" stroke="#fff" stroke-width="2.6"/><text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle">\u2708</text></g>');
      } else {
        out.push('<g class="mp-pin' + (p.approx ? ' mp-pin--approx' : '') + '"' + pinAttr + '>' +
          '<circle cx="' + x + '" cy="' + y + '" r="13" fill="' + pinFill +
          '" stroke="#fff" stroke-width="2.6"' + (p.approx ? ' fill-opacity=".55"' : '') + '/>' +
          '<text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle">' + ((p.kd === 'food' || p.food) ? '\u25CE' : p.n) + '</text></g>');
      }
      if (labels && p.name) {
        var tw = Math.min(168, String(p.name).length * 7.4 + 14);
        var ly = y - 34 < 4 ? y + 15 : y - 34;
        var box = { x0: x - tw / 2, y0: ly, x1: x + tw / 2, y1: ly + 19 };
        var clash = used.some(function (b) {
          return !(box.x1 < b.x0 - 2 || box.x0 > b.x1 + 2 || box.y1 < b.y0 - 2 || box.y0 > b.y1 + 2);
        }) || MP_PINS.some(function (q) {
          if (q === p) return false;
          var wq = mpWorld(q.lat, q.lng, z);
          return Math.abs(wq.x - ox - x) < 30 && Math.abs(wq.y - oy - y) < 24;
        });
        if (!clash) {
          used.push(box);
          out.push('<g><rect class="mp-pinlab-bg" x="' + (x - tw / 2) + '" y="' + ly + '" rx="7" width="' + tw +
            '" height="19"/><text class="mp-pinlab" x="' + x + '" y="' + (ly + 13.5) + '" text-anchor="middle">' +
            esc(String(p.name).length * 7.4 > 150 ? String(p.name).slice(0, 20) + '…' : p.name) + '</text></g>');
        }
      }
    });
    ov.innerHTML = out.join('');
    var leg = $('#mpLegend');
    if (leg) {
      var itin = mpItinOf(MP.itin);
      var days = mpDays(itin);
      if (MP.tab === 'itin' && days.length > 1) {
        leg.innerHTML = days.map(function (d, i) {
          return '<i><b style="background:' + MP_COLS[i % MP_COLS.length] + '"></b>' +
            t('mp.day', { n: d.d }) + '</i>';
        }).join('');
      } else if (MP.tab === 'meet' && MP.meet) {
        leg.innerHTML = '<i><b style="background:#C2542B"></b>' + t('mp.meet.title') + '</i>';
      } else if (MP.tab === 'nav' && mpnA() && mpnB()) {
        leg.innerHTML = '<i><b style="background:' + MP_COLS[0] + '"></b>' + esc(mpnLabel(mpnA())) + '</i>' +
          '<i><b style="background:' + MP_COLS[1] + '"></b>' + esc(mpnLabel(mpnB())) + '</i>';
      } else {
        leg.innerHTML = '';
      }
    }
  }

  /* ------------------------------------------------------------- panels */
  function viewMap() {
    return '<div class="container mp-page">' +
      '<div class="section-head"><div><h2>' + t('mp.title') + '</h2><p>' + t('mp.sub') + '</p></div></div>' +
      mpTabs() +
      '<div class="mp-wrap">' +
      '<div class="mp-side" id="mpSide">' + mpSideHTML() + '</div>' +
      '<div class="mp-mapcol">' + mpMapBar() +
      '<div class="mp-stage" id="mpStage">' +
      '<div class="mp-graticule"></div><div class="mp-tiles" id="mpTiles"></div>' +
      '<svg class="mp-ov" id="mpOv" aria-hidden="true"></svg>' +
      '<div class="mp-tilenote" id="mpTileNote" hidden>' + t('mp.tile.none') + '</div>' +
      '<div class="mp-legend" id="mpLegend"></div>' +
      '<div class="mp-ctl">' +
      '<button type="button" data-act="mp-zoom" data-v="1" aria-label="' + t('mp.zoom.in') + '">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button>' +
      '<button type="button" data-act="mp-zoom" data-v="-1" aria-label="' + t('mp.zoom.out') + '">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 12h14"/></svg></button>' +
      '<button type="button" data-act="mp-fit" aria-label="' + t('mp.fit') + '">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>' +
      '</div></div>' +
      mpKindLegend() +
      '<div class="mp-gframe" id="mpGFrame" hidden></div>' +
      '<p class="mp-attr-line">' + t('mp.attrib') + '</p>' +
      '<p class="mp-note">' + t('mp.demo.note') + '</p>' +
      '</div></div>' + mpInfoSheetHTML() + '</div>';
  }

  function mpTabs() {
    var rows = [['itin', 'mp.tab.itin', ic.map], ['seg', 'mp.tab.seg', ic.pin],
                ['nav', 'mp.tab.nav', ic.compass], ['meet', 'mp.tab.combo', ic.flag]];
    return '<div class="mp-tabs" role="tablist">' + rows.map(function (r) {
      return '<button type="button" role="tab" class="mp-tab' + (MP.tab === r[0] ? ' on' : '') +
        '" aria-selected="' + (MP.tab === r[0]) + '" data-act="mp-tab" data-t="' + r[0] + '">' +
        r[2] + '<span>' + t(r[1]) + '</span></button>';
    }).join('') + '</div>';
  }

  function mpMapBar() {
    return '<div class="mp-mapbar">' +
      '<span class="mp-seg">' +
      '<button type="button" data-act="mp-view" data-v="vec" class="' + (MP.gmap ? '' : 'on') + '">' + t('mp.map.vector') + '</button>' +
      '<button type="button" data-act="mp-view" data-v="gmap" class="' + (MP.gmap ? 'on' : '') + '">' + t('mp.map.gmap') + '</button>' +
      '</span>' +
      multiChips() +
      '</div>';
  }
  function multiChips() {
    var rows = [['car', 'mp.mode.car'], ['transit', 'mp.mode.transit'], ['walk', 'mp.mode.walk']];
    return '<span class="mp-seg">' + rows.map(function (r) {
      return '<button type="button" data-act="mp-mode" data-v="' + r[0] + '" class="' +
        (MP.mode === r[0] ? 'on' : '') + '">' + t(r[1]) + '</button>';
    }).join('') + '</span>';
  }

  function mpSideHTML() {
    if (MP.tab === 'seg') return mpSegHTML();
    if (MP.tab === 'nav') return mpNavHTML();
    if (MP.tab === 'meet') return mpMeetHTML() + '<div class="mp-vote" id="x6VtBox">' + x6VoteCard() + '</div>' + mpFoodHTML();
    return mpItinHTML();
  }
  function mpPaintSide() {
    var side = $('#mpSide');
    if (side) side.innerHTML = mpSideHTML();
    var bar = $('.mp-mapbar');
    if (bar && bar.parentNode) {
      var fresh = document.createElement('div');
      fresh.innerHTML = mpMapBar();
      bar.parentNode.replaceChild(fresh.firstChild, bar);
    }
  }

  /* ------------------------------------------------------- itinerary tab */
  function mpItinOptions() {
    return MP_ITINS.map(function (it) {
      var label = t('mp.it.' + it.id);
      if (it.prod) label = '\uD83D\uDCCD ' + (it.loading ? '상품 동선 불러오는 중…' : (it.name || it.code || it.id));
      else if (it.up) label = '\uD83D\uDCC4 ' + t('up.mine') + ' \u00b7 ' + (it.name || '');
      return '<option value="' + it.id + '"' + (it.id === MP.itin ? ' selected' : '') + '>' +
        esc(label) + '</option>';
    }).join('');
  }
  function mpDayChips(itin) {
    var out = '<button type="button" class="mp-chip' + (MP.day === 0 ? ' on' : '') +
      '" data-act="mp-day" data-d="0">' + t('mp.day.all') + '</button>';
    (itin.days || []).forEach(function (d) {
      out += '<button type="button" class="mp-chip' + (MP.day === d.d ? ' on' : '') +
        '" data-act="mp-day" data-d="' + d.d + '">' + t('mp.day', { n: d.d }) + '</button>';
    });
    return '<div class="mp-chips">' + out + '</div>';
  }
  function mpItinHTML() {
    var itin = mpItinOf(MP.itin);
    var pick = (MP_PROD.mode === 'tour')
      ? '<div class="mp-panel mp-panel--pick">' + mpItinSub(itin) + mpDayChips(itin) + '</div>'
      : '<div class="mp-panel mp-panel--pick">' +
        '<select id="mpItin" class="mp-select" data-act="mp-itin" aria-label="' + t('mp.pick') + '">' +
        mpItinOptions() + '</select>' +
        mpItinSub(itin) +
        mpDayChips(itin) + '</div>';
    return mpProdPanelHTML(itin) + mpUpCard() + pick +
      '<div class="mp-panel mp-panel--pick mp-clock" id="mpTBox">' + mpClockInner() + '</div>' +
      '<div class="mp-sums" id="mpSums">' + mpSumsHTML() + '</div>' +
      '<p class="mp-caption" id="mpCap">' + mpCapText() + '</p>' +
      '<div class="mp-legs" id="mpLegs">' + mpLegsHTML() + '</div>' +
      '<div id="mpMiss">' + mpMissHTML(itin) + '</div>' +
      mpNavRow.apply(null, mpEnds()) +
      '<p class="mp-note">' + t('mp.osrm.note') + '</p>';
  }
  /* ------------------------------------------------------- 일정 시각 패널 */
  function mpClockDays() { return mpDays(mpItinOf(MP.itin)); }
  function mpClockTarget() {
    var days = mpClockDays();
    if (MP.day > 0) return MP.day;
    return days.length ? days[0].d : 1;
  }
  function mpClockDay() {
    var days = mpClockDays(), want = mpClockTarget();
    for (var i = 0; i < days.length; i++) if (days[i].d === want) return days[i];
    return days[0] || null;
  }
  function mpClockValue() {
    var day = mpClockDay();
    var v = day ? MP_TM.days[mpTKeyOf(day)] : null;
    if (mpParseHM(v) != null) return v;
    var ss = day ? mpStops(day) : [];
    return ss.length && mpParseHM(ss[0].t) != null ? ss[0].t : '09:00';
  }
  function mpClockInner() {
    var days = mpClockDays();
    var lbl = MP.day > 0 ? t('mp.time.startDay', { n: MP.day })
      : (days.length > 1 ? t('mp.time.startAll') : t('mp.time.start'));
    var stays = [30, 60, 90];
    return '<h4>' + ic.clock + t('mp.time.title') + '</h4>' +
      '<div class="mp-two mp-two--3">' +
      '<div class="mp-field"><label for="mpStart">' + esc(lbl) + '</label>' +
      '<input id="mpStart" class="mp-select" type="time" value="' + esc(mpClockValue()) +
      '" data-act="mp-start" aria-label="' + esc(lbl) + '"></div>' +
      '<div class="mp-field"><label id="mpStayLbl">' + esc(t('mp.time.stay')) + '</label>' +
      '<div class="mp-stayrow" role="group" aria-labelledby="mpStayLbl">' +
      '<span class="mp-chips">' + stays.map(function (v) {
        return '<button type="button" class="mp-chip' + (mpStayM() === v ? ' on' : '') +
          '" data-act="mp-stay" data-v="' + v + '" aria-pressed="' + (mpStayM() === v) + '">' +
          t('mp.min', { m: v }) + '</button>';
      }).join('') + '</span>' +
      '<input id="mpStayIn" class="mp-stayin" type="number" inputmode="numeric" min="5" max="600" step="5"' +
      ' value="' + mpStayM() + '" data-act="mp-stay-in" aria-label="' + esc(t('mp.time.custom')) + '">' +
      '<span class="mp-stayu" aria-hidden="true">' + esc(t('mp.min', { m: '' }).replace(/\s+/g, ' ').trim()) + '</span>' +
      '</div></div></div>' +
      (MP.day === 0 && days.length > 1 ? '<p class="mp-clockdays">' + days.map(function (d) {
        var ss = mpStops(d);
        return '<span>' + t('mp.day', { n: d.d }) + ' <b>' +
          mpHM(mpDayStartM(d, ss.length ? ss[0].t : '')).s + '</b></span>';
      }).join('') + '</p>' : '') +
      '<p class="mp-clocknote">' + t('mp.time.note') + '</p>';
  }
  function mpClockSave() {
    try { localStorage.setItem(MP_TKEY, JSON.stringify(MP_TM)); } catch (e) { /* storage off */ }
  }
  function mpSetStart(v) {
    if (mpParseHM(v) == null) return;
    var d0 = mpClockDay();
    if (MP.day > 0 && d0) MP_TM.days[mpTKeyOf(d0)] = v;
    else mpClockDays().forEach(function (d) { MP_TM.days[mpTKeyOf(d)] = v; });
    mpClockSave();
    mpClockSync(true);
  }
  function mpSetStay(m) {
    m = Math.round(Number(m) || 0);
    if (m < 5 || m > 600) {
      var inp = $('#mpStayIn');
      if (inp) inp.value = mpStayM();
      return;
    }
    MP_TM.stay = m;
    mpClockSave();
    mpClockSync(false);
  }
  /* after a change: repaint the leg list; rebuild the panel when asked */
  function mpClockSync(rebuild) {
    var box = $('#mpTBox');
    if (box) {
      if (rebuild) box.innerHTML = mpClockInner();
      else {
        Array.prototype.forEach.call(box.querySelectorAll('[data-act="mp-stay"]'), function (btn) {
          var on = Number(btn.getAttribute('data-v')) === mpStayM();
          btn.classList.toggle('on', on);
          btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        var inp = $('#mpStayIn');
        if (inp && document.activeElement !== inp) inp.value = mpStayM();
      }
    }
    mpPaintLegs();
  }

  function mpCapText() {
    var itin = mpItinOf(MP.itin);
    var days = mpDays(itin);
    var n = 0, real = 0, total = 0;
    days.forEach(function (day) {
      var ss = mpStops(day).map(function (x) { return x.p; });
      for (var i = 1; i < ss.length; i++) {
        var r = mpHav(ss[i - 1], ss[i]) > 800 ? null : MP_CACHE[mpPairKey(ss[i - 1], ss[i])];
        n += 1; total += 1;
        if (r && r !== 'busy' && r !== 'fail') real += 1;
      }
    });
    return t('mp.legs', { n: n }) + ' · ' +
      (real === total && total ? t('mp.real') : real ? t('mp.real') + ' ' + real + '/' + total : t('mp.est'));
  }
  function mpSumsHTML() {
    var itin = mpItinOf(MP.itin);
    var m = 0, s = 0;
    mpDays(itin).forEach(function (day) {
      var ss = mpStops(day).map(function (x) { return x.p; });
      for (var i = 1; i < ss.length; i++) {
        var e = mpLegVal(ss[i - 1], ss[i]);
        m += e.m; s += e.s;
      }
    });
    MP.total = { m: m, s: s };
    return '<div class="mp-sum"><small>' + t('mp.total') + '</small><b>' + mpKm(m) + '</b></div>' +
      '<div class="mp-sum"><small>' + t('mp.total.time') + '</small><b>' + mpDur(s) + '</b></div>';
  }
  function mpPaintSums() {
    var box = $('#mpSums');
    if (box) box.innerHTML = mpSumsHTML();
    var cap = $('#mpCap');
    if (cap) cap.innerHTML = mpCapText();
  }
  function mpPaintLegs() {
    var box = $('#mpLegs');
    if (box) box.innerHTML = mpLegsHTML();
  }
  /* first and last stop of whatever is on screen — the two ends the nav buttons get */
  function mpEnds() {
    if (MP.tab === 'seg') return [mpFromPlace(), mpToPlace()];
    if (MP.tab === 'meet') {
      var m = MP.meet ? { lat: MP.meet.lat, lng: MP.meet.lng, name: MP.meet.name } : null;
      return [m, MP.gps && m ? MP.gps : null];
    }
    var itin = mpItinOf(MP.itin), days = mpDays(itin), first = null, last = null;
    days.forEach(function (day) {
      var ss = mpStops(day);
      if (!ss.length) return;
      if (!first) first = ss[0].p;
      last = ss[ss.length - 1].p;
    });
    return [first, last];
  }

  function mpLegsHTML() {
    var itin = mpItinOf(MP.itin);
    var days = mpDays(itin);
    var html = '';
    days.forEach(function (day, di) {
      var ss = mpStops(day);
      if (!ss.length) return;
      var tm = mpLegTimes(day);
      var col = days.length === 1 ? MP_COLS[0] : MP_COLS[di % MP_COLS.length];
      html += '<div class="mp-dayhd"><span>' + t('mp.day', { n: day.d }) + '</span><i>' +
        (day.date ? esc(day.date) + ' · ' : '') +
        (tm.rows.length ? mpRange(tm.from, tm.to) : mpHMs(tm.from || 0)) + '</i></div>';
      tm.rows.forEach(function (row, k) {
        html += mpLegRow({
          n: k + 1, from: row.a.p, to: row.b.p, dep: row.dep, arr: row.arr,
          m: row.m, s: row.s, real: row.real, type: row.type, col: col
        });
      });
    });
    return html;
  }
  /* the day's first departure – last arrival, for the day header.
     One LTR island so Arabic keeps 05:20–18:10 in that order */
  function mpRange(fromM, toM) {
    if (fromM == null || toM == null) return '';
    var a = mpHM(fromM), b = mpHM(toM);
    return '<span class="mp-tr" dir="ltr">' + a.s + '<i class="mp-dash">–</i>' + b.s +
      (b.d > 0 ? '<sup class="mp-tnext">+' + b.d + '</sup>' : '') + '</span>';
  }
  function mpLegRow(o) {
    var flight = o.type === 'flight';
    var meta = flight ? t('mp.seg.flight') : mpKm(o.m) + ' · ' + mpDur(o.s);
    var na = mpPlaceBtn(o.from), nb2 = mpPlaceBtn(o.to);
    return '<div class="mp-leg">' +
      '<span class="mp-legnum" style="background:' + o.col + '">' + o.n + '</span>' +
      '<span class="mp-legtext">' + (o.dep != null ? tp('mp.time.dep', o.dep) : '') + na +
      ' <i aria-hidden="true">→</i> ' + (o.arr != null ? tp('mp.time.arr', o.arr) : '') + nb2 + '</span>' +
      '<span class="mp-legmeta">' + meta + '</span>' +
      '<button type="button" class="mp-legnavbtn" data-act="mp-leg-nav" data-f="' + o.from.id +
      '" data-t="' + o.to.id + '" aria-label="' + t('mp.nav.title') + '">' + ic.compass + '</button>' +
      '</div>';
  }
  /* a clock time with its spoken role (departure / arrival) */
  function tp(labelKey, mins) {
    return '<em aria-label="' + esc(t(labelKey) + ' ' + mpHM(Math.round(Number(mins) || 0)).s) + '">' +
      mpHMs(mins) + '</em> ';
  }
  function mpPlaceBtn(p) {
    if (!p) return '';
    return '<button type="button" class="mp-pl k-' + esc(p.k || 'attraction') + '" data-act="mp-info" data-p="' +
      esc(p.id) + '">' + esc(mpNm(p)) + '</button>';
  }
  function mpNavRow(a, b) {
    if (!a || !b) return '';
    return '<div class="mp-navrow">' + mpNavBtns(a.lat, a.lng, mpNm(a), b.lat, b.lng, mpNm(b)) + '</div>';
  }
  function mpNavBtns(alat, alng, aname, blat, blng, bname) {
    var mode = MP.mode === 'walk' ? 'walking' : MP.mode === 'transit' ? 'transit' : 'driving';
    var flag = MP.mode === 'walk' ? 'w' : MP.mode === 'transit' ? 'r' : 'd';
    var g = 'https://www.google.com/maps/dir/?api=1&origin=' + alat + ',' + alng +
      '&destination=' + blat + ',' + blng + '&travelmode=' + mode;
    var nv = 'https://map.naver.com/index.nhn?slng=' + alng + '&slat=' + alat + '&sname=' +
      encodeURIComponent(aname) + '&elng=' + blng + '&elat=' + blat + '&ename=' +
      encodeURIComponent(bname) + '&menu=route';
    var kk = 'https://map.kakao.com/link/from/' + encodeURIComponent(aname) + ',' + alat + ',' + alng +
      '/to/' + encodeURIComponent(bname) + ',' + blat + ',' + blng;
    var ap = 'https://maps.apple.com/?saddr=' + alat + ',' + alng + '&daddr=' + blat + ',' + blng +
      '&dirflg=' + (flag === 'd' ? 'd' : flag);
    return '<a class="mp-navbtn g" href="' + esc(g) + '" target="_blank" rel="noopener">' + ic.compass + '<span>' + t('mp.nav.gmap') + '</span></a>' +
      '<a class="mp-navbtn n" href="' + esc(nv) + '" target="_blank" rel="noopener">' + ic.pin + '<span>' + t('mp.nav.naver') + '</span></a>' +
      '<a class="mp-navbtn k" href="' + esc(kk) + '" target="_blank" rel="noopener">' + ic.pin + '<span>' + t('mp.nav.kakao') + '</span></a>' +
      '<a class="mp-navbtn a" href="' + esc(ap) + '" target="_blank" rel="noopener">' + ic.compass + '<span>' + t('mp.nav.apple') + '</span></a>';
  }

  /* ----------------------------------------------------------- seg tab */
  function mpPlaceOptions(sel, markFood) {
    var groups = {}, used = {};
    var order = ['kr', 'jp', 'vn', 'cn', 'my', 'th', 'sg', 'es', 'us', 'fr', 'np'];
    Object.keys(MP_PLACES).forEach(function (id) {
      var p = MP_PLACES[id];
      if (!groups[p.c]) groups[p.c] = [];
      groups[p.c].push(p);
    });
    var out = MP.gps ? '<option value="gps"' + (sel === 'gps' ? ' selected' : '') + '>' + t('mp.gps') + '</option>' : '';
    order.forEach(function (c) {
      if (!groups[c]) return;
      out += '<optgroup label="' + esc(t('mp.c.' + c)) + '">';
      groups[c].sort(function (a, b) { return mpNm(a).localeCompare(mpNm(b)); }).forEach(function (p) {
        out += '<option value="' + p.id + '"' + (sel === p.id ? ' selected' : '') + '>' + esc(mpNm(p)) +
          (markFood && MP_FOOD[p.id] ? ' ★' : '') + '</option>';
      });
      out += '</optgroup>';
      used[c] = 1;
    });
    Object.keys(groups).forEach(function (c) {
      if (used[c]) return;
      out += '<optgroup label="' + esc(t('mp.c.' + c)) + '">';
      groups[c].sort(function (a, b) { return mpNm(a).localeCompare(mpNm(b)); }).forEach(function (p) {
        out += '<option value="' + p.id + '"' + (sel === p.id ? ' selected' : '') + '>' + esc(mpNm(p)) +
          (markFood && MP_FOOD[p.id] ? ' ★' : '') + '</option>';
      });
      out += '</optgroup>';
    });
    return out;
  }
  function mpItinPlaceOptions(sel) {
    var itin = mpItinOf(MP.itin);
    var seen = {}, out = '<option value="">—</option>';
    (itin.days || []).forEach(function (day) {
      (day.stops || []).forEach(function (s) {
        if (seen[s.p]) return;
        seen[s.p] = 1;
        var p = mpPlace(s.p);
        if (!p) return;
        out += '<option value="' + p.id + '"' + (sel === p.id ? ' selected' : '') + '>' +
          esc(mpNm(p)) + ' · ' + t('mp.k.' + p.k) + '</option>';
      });
    });
    return out;
  }
  function mpSegHTML() {
    var a = mpFromPlace(), b = mpToPlace();
    return '<div class="mp-panel">' +
      '<div class="mp-chips">' +
      '<button type="button" class="mp-chip" data-act="mp-quick" data-v="ah">' + t('mp.quick.ah') + '</button>' +
      '<button type="button" class="mp-chip" data-act="mp-quick" data-v="airh">' + t('mp.quick.airh') + '</button>' +
      '<button type="button" class="mp-chip" data-act="mp-quick" data-v="aa">' + t('mp.quick.aa') + '</button>' +
      '</div>' +
      '<div class="mp-two">' +
      '<div class="mp-field"><label for="mpFrom">' + t('mp.from') + '</label>' +
      '<select id="mpFrom" class="mp-select" data-act="mp-set-from">' + mpPlaceOptions(MP.from) + '</select></div>' +
      '<div class="mp-field"><label for="mpTo">' + t('mp.to') + '</label>' +
      '<select id="mpTo" class="mp-select" data-act="mp-set-to">' + mpPlaceOptions(MP.to) + '</select></div>' +
      '</div>' +
      '<div class="mp-rowbtns">' +
      '<button type="button" class="mp-chip" data-act="mp-swap">' + ic.swap + ' ' + t('mp.swap') + '</button>' +
      '<button type="button" class="mp-chip" data-act="mp-gps">' + ic.compass + ' ' + t('mp.gps') + '</button>' +
      '<button type="button" class="mp-chip" data-act="mp-go">' + ic.search + ' ' + t('mp.go') + '</button>' +
      '</div></div>' +
      mpSegResultHTML(a, b);
  }
  function mpSegResultHTML(a, b) {
    if (!a || !b) {
      return '<div class="mp-panel"><p class="mp-note" style="margin:0">' + t('mp.need') + '</p></div>';
    }
    var res = MP_SEG || mpSegResult();
    if (!res) return '';
    var type = mpType(a, b);
    var flight = type === 'flight';
    var steps = res.steps || [];
    return '<div class="mp-panel">' +
      '<p class="mp-legtype">' + esc(mpNm(a)) + ' → ' + esc(mpNm(b)) + '</p>' +
      '<div class="mp-sums" style="margin-top:6px">' +
      '<div class="mp-sum"><small>' + t('mp.total') + '</small><b>' + mpKm(res.m) + '</b></div>' +
      '<div class="mp-sum"><small>' + t('mp.total.time') + '</small><b>' + (flight ? '—' : mpDur(res.s)) + '</b></div>' +
      '</div>' +
      '<p class="mp-caption">' + t('mp.seg.' + type) + ' · ' +
      (flight ? t('mp.seg.flight') : res.src === 'osrm' ? t('mp.real') : t('mp.est')) + '</p>' +
      mpNavRow(a, b) +
      (steps.length ? '<button type="button" class="mp-linkbtn" data-act="mp-steps">' +
        (MP.steps ? t('mp.steps.hide') : t('mp.steps.show') + ' (' + steps.length + ')') + ic.arrow + '</button>' +
        (MP.steps ? '<div class="mp-steps">' + steps.slice(0, 24).map(function (st, i) {
          return '<div class="mp-step"><i>' + (i + 1) + '</i><span><b>' + mpMv(st) + '</b> ' +
            (st.road ? esc(st.road) + ' · ' : '') + mpDist(st.m + '') + '</span></div>';
        }).join('') + '</div>' : '') : '') +
      '<p class="mp-note">' + (MP.mode === 'transit' ? t('mp.est.note') : t('mp.osrm.note')) + '</p>' +
      '</div>';
  }
  function mpMv(st) {
    var k = 'mp.mv.' + st.mv;
    if (st.mv === 'turn' || st.mv === 'new name' || st.mv === 'continue') {
      if (/left/.test(st.mod)) return t(/slight/.test(st.mod) ? 'mp.mv.slight_left' : 'mp.mv.left');
      if (/right/.test(st.mod)) return t(/slight/.test(st.mod) ? 'mp.mv.slight_right' : 'mp.mv.right');
      if (/uturn/.test(st.mod)) return t('mp.mv.uturn');
      return t('mp.mv.straight');
    }
    if (st.mv === 'fork') return /left/.test(st.mod) ? t('mp.mv.slight_left') : /right/.test(st.mod) ? t('mp.mv.slight_right') : t('mp.mv.fork');
    if (!I18N[k]) return t('mp.mv.other');
    return t(k);
  }

  /* ---------------------------------------------------------- meet tab */
  function mpMeetHTML() {
    var m = MP.meet;
    var time = m && m.time ? m.time : (MP.meetTime || '14:30');
    var note = m && m.note ? m.note : (MP.meetNote || '');
    var placeId = m && m.id ? m.id : (MP.meetPick || '');
    return '<div class="mp-panel">' +
      '<h4>' + ic.flag + t('mp.meet.title') + '</h4>' +
      '<div class="mp-two mp-two--3">' +
      '<div class="mp-field"><label for="mpMeetPlace">' + t('mp.meet.place') + '</label>' +
      '<select id="mpMeetPlace" class="mp-select" data-act="mp-meet-place">' + mpPlaceOptions(placeId) + '</select></div>' +
      '<div class="mp-field"><label for="mpMeetTime">' + t('mp.meet.time') + '</label>' +
      '<input id="mpMeetTime" class="mp-select" type="time" value="' + esc(time) + '"></div>' +
      '</div>' +
      '<div class="mp-field"><label for="mpMeetNote">' + t('mp.meet.note') + '</label>' +
      '<input id="mpMeetNote" class="mp-select" type="text" value="' + esc(note) + '" placeholder="' +
      esc(t('mp.meet.ph')) + '"></div>' +
      '<div class="mp-rowbtns" style="margin-top:8px">' +
      '<button type="button" class="mp-btn" data-act="mp-meet-set">' + ic.flag + t('mp.meet.set') + '</button>' +
      '<button type="button" class="mp-chip" data-act="mp-meet-gps">' + ic.compass + ' GPS</button>' +
      '</div>' +
      (m ? mpMeetCard(m) : '<p class="mp-note">' + t('mp.meet.need') + '</p>') +
      '</div>';
  }
  function mpMeetLink(m) {
    var base = (BRAND.siteUrl || 'https://mantomankorea.com').replace(/\/+$/, '');
    return base + '/map.html?meet=' + m.lat + ',' + m.lng + ',' + encodeURIComponent(m.name) +
      ',' + encodeURIComponent(m.time || '') + ',' + encodeURIComponent(m.note || '');
  }
  function mpMeetText(m) {
    return t('mp.meet.ttl') + '\n' +
      '· ' + t('mp.meet.twhen') + ': ' + (m.time || '') + '\n' +
      '· ' + t('mp.meet.tplace') + ': ' + m.name + '\n' +
      (m.note ? '· ' + t('mp.meet.note') + ': ' + m.note + '\n' : '') +
      '· ' + t('mp.meet.tmap') + ': ' + mpMeetLink(m);
  }
  function mpMeetCard(m) {
    var link = mpMeetLink(m);
    return '<div class="mp-meetcard" style="margin-top:10px">' +
      '<h5>' + ic.flag + t('mp.meet.guest') + '</h5>' +
      '<p class="mp-time">' + esc(m.time || '') + ' · ' + esc(m.name) + '</p>' +
      (m.note ? '<p>' + esc(m.note) + '</p>' : '') +
      '<div class="mp-share"><input type="text" readonly id="mpMeetLink" value="' + esc(link) + '">' +
      '<button type="button" class="mp-mini-btn" data-act="mp-copy-link" aria-label="' +
      esc(t('mp.meet.link')) + '">' + ic.copy + '</button></div>' +
      '</div>' +
      '<div class="mp-rowbtns" style="margin-top:8px">' +
      '<button type="button" class="mp-chip" data-act="mp-copy-kakao">' + ic.chat + ' ' + t('mp.meet.kakao') + '</button>' +
      '<button type="button" class="mp-chip" data-act="mp-meet-dist">' + ic.compass + ' ' + t('mp.meet.distBtn') + '</button>' +
      '</div>' +
      '<p class="mp-note">' + t('mp.meet.realtime') + '</p>';
  }

  /* ---------------------------------------------------------- food tab */
  function mpFoodHTML() {
    var opts = mpPlaceOptions(MP.food, true);
    var list = MP_FOOD[MP.food] || [];
    var hub = mpPlace(MP.food);
    var cards = list.map(function (it) {
      var mins = Math.max(1, Math.round(it[4] / 78));
      return '<div class="mp-food">' +
        '<span class="mp-foodico">' + (it[1] === 'cafe' ? ic.coffee : it[1] === 'street' ? ic.map : ic.flag) + '</span>' +
        '<div class="mp-foodb"><div class="mp-foodn">' + esc(it[0]) + '</div>' +
        '<div class="mp-foodm">' + t('mp.d.' + it[2]) + ' · ' + t('mp.f.' + it[3]) + '</div>' +
        '<div class="mp-foodd">' + t('mp.food.walk', { m: mins }) + '</div></div></div>';
    }).join('');
    return '<div class="mp-panel">' +
      '<h4>' + ic.coffee + t('mp.food.title') + '</h4>' +
      '<select id="mpFoodPick" class="mp-select" data-act="mp-food-pick" aria-label="' + t('mp.food.pick') + '">' +
      opts + '</select>' +
      (cards ? '<div class="mp-foodgrid" style="margin-top:9px">' + cards + '</div>'
        : '<p class="mp-note">' + t('mp.food.none') + '</p>') +
      mpFoodSearch(hub) +
      '</div>';
  }
  function mpFoodSearch(hub) {
    if (!hub) return '';
    var q = function (term) {
      return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(term) +
        '&center=' + hub.lat + ',' + hub.lng;
    };
    var nv = 'https://map.naver.com/p/search/' + encodeURIComponent(mpNm(hub) + ' 맛집');
    var kk = 'https://map.kakao.com/?q=' + encodeURIComponent(mpNm(hub) + ' 맛집');
    return '<div class="mp-navrow" style="margin-top:9px">' +
      '<a class="mp-navbtn g" href="' + esc(q('restaurant ' + hub.lat + ',' + hub.lng)) + '" target="_blank" rel="noopener">' + ic.flag + '<span>' + t('mp.food.g.restaurant') + '</span></a>' +
      '<a class="mp-navbtn g" href="' + esc(q('cafe ' + hub.lat + ',' + hub.lng)) + '" target="_blank" rel="noopener">' + ic.coffee + '<span>' + t('mp.food.g.cafe') + '</span></a>' +
      '<a class="mp-navbtn g" href="' + esc(q('convenience store ' + hub.lat + ',' + hub.lng)) + '" target="_blank" rel="noopener">' + ic.building + '<span>' + t('mp.food.g.store') + '</span></a>' +
      '<a class="mp-navbtn g" href="' + esc(q('pharmacy ' + hub.lat + ',' + hub.lng)) + '" target="_blank" rel="noopener">' + ic.shield + '<span>' + t('mp.food.g.pharmacy') + '</span></a>' +
      '</div>' +
      '<p class="mp-note" style="display:flex;gap:14px;justify-content:center">' +
      '<a href="' + esc(nv) + '" target="_blank" rel="noopener" style="color:#0C7A46;font-weight:800">' + t('mp.food.n.naver') + '</a>' +
      '<a href="' + esc(kk) + '" target="_blank" rel="noopener" style="color:#8A6A00;font-weight:800">' + t('mp.food.n.kakao') + '</a></p>';
  }

  function mpGoogleStops() {
    if (MP.tab === 'seg') {
      var a = mpFromPlace(), b = mpToPlace();
      return a && b ? [a, b] : [];
    }
    if (MP.tab === 'meet') {
      if (MP.meet) return [{ lat: MP.meet.lat, lon: MP.meet.lng }];
      var hub0 = mpPlace(MP.food);
      return hub0 ? [hub0] : [];
    }
    var itin = mpItinOf(MP.itin);
    var days = mpDays(itin);
    var out = [];
    days.forEach(function (day) {
      mpStops(day).forEach(function (s) { out.push(s.p); });
    });
    return out;
  }
  function mpGoogleUrl() {
    var pts = mpGoogleStops();
    if (!pts.length) return '';
    var flag = MP.mode === 'walk' ? 'w' : MP.mode === 'transit' ? 'r' : 'd';
    if (pts.length === 1) {
      return 'https://maps.google.com/maps?q=' + pts[0].lat + ',' + pts[0].lon + '&z=15&output=embed';
    }
    var dest = pts.slice(1).map(function (p) { return p.lat + ',' + p.lon; }).join('+to:');
    return 'https://maps.google.com/maps?saddr=' + pts[0].lat + ',' + pts[0].lon +
      '&daddr=' + dest + '&dirflg=' + flag + '&output=embed';
  }
  function mpGmapMount() {
    var box = $('#mpGFrame'), stage = $('#mpStage');
    if (!box || !stage) return;
    if (!MP.gmap) { box.hidden = true; box.innerHTML = ''; stage.hidden = false; return; }
    stage.hidden = true;
    box.hidden = false;
    var url = mpGoogleUrl();
    if (!url) { box.innerHTML = '<p class="mp-note" style="padding:12px">' + t('mp.map.empty') + '</p>'; return; }
    box.innerHTML = '<iframe src="' + esc(url) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="' + esc(t('mp.map.gmap')) + '"></iframe>';
  }

  /* ------------------------------------------------------------ mounting */
  function mpMount() {
    var stage = $('#mpStage');
    if (!stage) return;
    mpUpBindDnD();
    mpUpToastSt();
    if (MP.tab === 'seg') mpSegDefault();
    mpBindOnce();
    mpGeo();
    if (!MP_VIEW) mpFitView();
    mpPaint();
    mpGmapMount();
    mpBindStage(stage);
    if (MP.tab === 'itin') mpPlan();
    if (MP.tab === 'seg' && mpFromPlace() && mpToPlace()) {
      MP_SEG = mpSegResult();
      if (!MP_PATHS['seg|' + mpPairKey(mpFromPlace(), mpToPlace())]) mpRouteSeg();
    }
  }
  function mpBindOnce() {
    if (MP.bound) return;
    MP.bound = true;
    document.addEventListener('change', function (e) {
      var el = e.target.closest ? e.target.closest('[data-act]') : null;
      if (!el) return;
      var act = el.getAttribute('data-act');
      if (act.indexOf('mpn-') === 0 || act.indexOf('mp-up-') === 0 || act.indexOf('mpinfo') === 0) { mpUpAct(act, el); return; }
      if (act === 'mp-itin') { MP.itin = el.value; MP.day = 0; MP_VIEW = null; mpRepaintAll(); return; }
      if (act === 'mp-prod-sel') { if (el.value) mpTourSelect(el.value, { channel: true }); return; }
      if (act === 'mp-start') { mpSetStart(el.value); return; }
      if (act === 'mp-stay-in') { mpSetStay(el.value); return; }
      if (act === 'mp-set-from') { MP.from = el.value; MP_SEG = null; MP_VIEW = null; mpRepaintAll(); return; }
      if (act === 'mp-set-to') { MP.to = el.value; MP_SEG = null; MP_VIEW = null; mpRepaintAll(); return; }
      if (act === 'mp-set-via') { MP.via = el.value; return; }
      if (act === 'mp-meet-place') { MP.meetPick = el.value; return; }
      if (el.id === 'mpMeetTime') { MP.meetTime = el.value; return; }
      if (el.id === 'mpMeetNote') { MP.meetNote = el.value; return; }
      if (act === 'mp-food-pick') { MP.food = el.value; MP_VIEW = null; mpRepaintAll(); return; }
    });
    document.addEventListener('input', function (e) {
      var el = e.target;
      if (!el || !el.id) return;
      if (el.id === 'mpMeetNote') MP.meetNote = el.value;
      else if (el.id === 'mpMeetTime') MP.meetTime = el.value;
    });
    var fitBar = function () {
      var bar = $('#channelBar');
      var h = bar && window.innerWidth >= 900 ? bar.offsetHeight : 0;
      document.documentElement.style.setProperty('--mp-bar', h + 'px');
    };
    fitBar();
    window.addEventListener('resize', function () {
      fitBar();
      if (state.tab === 'map' && $('#mpStage')) mpPaint();
    });
  }
  function mpBindStage(stage) {
    var drag = null;
    stage.onpointerdown = function (e) {
      if (e.target.closest && e.target.closest('.mp-ctl, .mp-legend, .mp-attr, .mp-tilenote')) return;
      drag = { x: e.clientX, y: e.clientY, lx: 0, ly: 0, on: true };
      stage.classList.add('drag');
      try { stage.setPointerCapture(e.pointerId); } catch (err) { /* older Safari */ }
    };
    stage.onpointermove = function (e) {
      if (!drag || !drag.on) return;
      drag.lx = e.clientX - drag.x;
      drag.ly = e.clientY - drag.y;
      var t1 = $('#mpTiles'), ov = $('#mpOv');
      var tr = 'translate(' + drag.lx + 'px,' + drag.ly + 'px)';
      if (t1) t1.style.transform = tr;
      if (ov) ov.style.transform = tr;
    };
    stage.onpointerup = function (ev) {
      if (!drag || !drag.on) return;
      drag.on = false;
      stage.classList.remove('drag');
      if (Math.abs(drag.lx) <= 3 && Math.abs(drag.ly) <= 3) {
        var pinEl = (ev && ev.target && ev.target.closest) ? ev.target.closest('.mp-pin') : null;
        var pid2 = pinEl ? (pinEl.getAttribute('data-p') || '') : '';
        drag = null;
        if (pid2 && mpPlace(pid2)) { mpInfoOpen(pid2); return; }
        mpPaint();
        return;
      }
      if (MP_VIEW && (Math.abs(drag.lx) > 3 || Math.abs(drag.ly) > 3)) {
        var c = mpWorld(MP_VIEW.lat, MP_VIEW.lon, Math.round(MP_VIEW.z));
        var nc = mpUnworld(c.x - drag.lx, c.y - drag.ly, Math.round(MP_VIEW.z));
        MP_VIEW.lat = Math.max(-84, Math.min(84, nc.lat));
        MP_VIEW.lon = ((nc.lon + 540) % 360) - 180;
      }
      drag = null;
      mpPaint();
    };
    stage.onpointercancel = function () { drag = null; stage.classList.remove('drag'); };
  }

  /* ---------------------------------------------------- deep link parsing */
  function mpParseQs(qs) {
    var out = {};
    if (!qs) return out;
    qs.split('&').forEach(function (kv) {
      var i = kv.indexOf('=');
      if (i < 0) { out[kv] = ''; return; }
      out[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, ' '));
    });
    return out;
  }
  function mpNearest(kind, p, pool) {
    var best = null, bd = 1e9;
    Object.keys(MP_PLACES).forEach(function (id) {
      var q = MP_PLACES[id];
      if (q.k !== kind) return;
      if (pool && pool.indexOf(q.c) < 0) return;
      var d = mpHav(p, q);
      if (d < bd) { bd = d; best = q; }
    });
    return best;
  }
  function mpApplyQuery(qs) {
    var q = mpParseQs(qs);
    MP.guest = false;
    if (!qs) { MP.tab = 'itin'; MP_VIEW = null; }
    if (q.meet) {
      var parts = q.meet.split(',');
      if (parts.length >= 2) {
        MP.tab = 'meet';
        MP.meet = {
          lat: Number(parts[0]) || 0, lng: Number(parts[1]) || 0,
          name: parts[2] ? decodeURIComponent(parts[2]) : t('mp.meet.title'),
          time: parts[3] ? decodeURIComponent(parts[3]) : '',
          note: parts[4] ? decodeURIComponent(parts[4]) : '',
          id: ''
        };
        MP.guest = true;
        MP.gmap = false;
        MP_VIEW = null;
        return;
      }
    }
    if (q.tour || q.product) {
      /* ① 상품 하단 「지도에서 동선 보기」 — 그 상품 1개의 동선만 연다.
         채널 저장소(mta_map_channel_v1)는 건드리지 않는다. */
      var tcode = String(q.tour || q.product).trim();
      MP.tab = 'itin';
      MP.day = q.day ? parseInt(q.day, 10) || 0 : 0;
      MP_VIEW = null;
      MP_PROD.mode = 'tour';
      MP_PROD.code = tcode;
      MP_PROD.cur = null;
      var ph = 'tour-' + tcode, pex = null;
      for (var pi2 = 0; pi2 < MP_ITINS.length; pi2++) if (MP_ITINS[pi2].id === ph) pex = MP_ITINS[pi2];
      if (!pex) MP_ITINS.unshift({ id: ph, prod: true, code: tcode, name: tcode, region: '', days: [], loading: true });
      else pex.loading = true;
      MP.itin = ph;
      return;
    }
    if (q.itin) {
      MP.tab = 'itin';
      MP.itin = mpItinOf(q.itin).id;
      MP.day = q.day ? parseInt(q.day, 10) || 0 : 0;
      MP_VIEW = null;
      return;
    }
    if (q.seg) {
      MP.tab = 'seg';
      mpSetSeg(q.seg, q.from || '', q.to || '');
      MP_VIEW = null;
      return;
    }
    if (q.near || q.food) {
      MP.tab = 'meet';
      MP.food = q.near || q.food;
      MP_VIEW = null;
      return;
    }
    if (q.tab === 'seg' || q.tab === 'meet' || q.tab === 'food') {
      MP.tab = q.tab === 'food' ? 'meet' : q.tab;
      MP_VIEW = null;
    }
  }
  function mpSetSeg(placeId, fromId, toId) {
    var p = mpPlace(placeId);
    MP.viaOn = false;
    if (toId) { MP.from = fromId || ''; MP.to = toId; return; }
    if (!p) { MP.from = fromId || ''; MP.to = ''; return; }
    if (p.k === 'airport') {
      var hotel = mpNearest('hotel', p);
      MP.from = p.id; MP.to = hotel ? hotel.id : '';
    } else if (p.k === 'hotel') {
      var ap = mpNearest('airport', p, [p.c]);
      MP.from = ap ? ap.id : ''; MP.to = p.id;
    } else {
      var hotel2 = mpNearest('hotel', p, [p.c]);
      MP.from = fromId || p.id;
      MP.to = hotel2 ? hotel2.id : '';
    }
  }

  /* -------------------------------------------------------------- actions */
  function mapAct(act, el) {
    var v = el.getAttribute('data-v');
    if (act.indexOf('mp-up-') === 0 || act.indexOf('mp-info') === 0 || act.indexOf('mpn-') === 0) { mpUpAct(act, el); return; }
    if (act === 'mp-prod-channel') { mpProdOpenChannel(); return; }
    if (act === 'mp-tab') {
      MP.tab = el.getAttribute('data-t');
      MP.steps = false;
      MP_VIEW = null;
      if (MP.tab === 'seg') mpSegDefault();
      mpRepaintAll();
      return;
    }
    if (act === 'mp-view') {
      MP.gmap = v === 'gmap';
      mpPaintSide();
      mpGmapMount();
      if (!MP.gmap) { mpGeo(); mpPaint(); }
      return;
    }
    if (act === 'mp-mode') {
      MP.mode = v;
      MP_PATHS = {};
      MP_VIEW = null;
      mpRepaintAll();
      return;
    }
    if (act === 'mp-day') { MP.day = parseInt(el.getAttribute('data-d'), 10) || 0; MP_VIEW = null; mpRepaintAll(); return; }
    if (act === 'mp-stay') { mpSetStay(v); return; }
    if (act === 'mp-itin') return;
    if (act === 'mp-zoom') {
      if (!MP_VIEW) mpFitView();
      MP_VIEW.z = Math.max(2, Math.min(18, Math.round(MP_VIEW.z) + (v === '1' ? 1 : -1)));
      mpPaint();
      return;
    }
    if (act === 'mp-fit') { mpFitView(); mpPaint(); return; }
    if (act === 'mp-swap') {
      var f = MP.from, t2 = MP.to;
      MP.from = t2; MP.to = f; MP_SEG = null; MP_VIEW = null;
      mpRepaintAll();
      return;
    }
    if (act === 'mp-gps') { mpAskGps(); return; }
    if (act === 'mp-via') { MP.viaOn = !MP.viaOn; mpRepaintAll(); return; }
    if (act === 'mp-quick') { mpQuick(v); return; }
    if (act === 'mp-go') { MP_SEG = null; mpGeo(); mpPaint(); mpRouteSeg(); return; }
    if (act === 'mp-steps') { MP.steps = !MP.steps; mpPaintSide(); return; }
    if (act === 'mp-leg-nav') {
      var a = mpPlace(el.getAttribute('data-f')), b = mpPlace(el.getAttribute('data-t'));
      if (a && b) mpOpenNav(a, b);
      return;
    }
    if (act === 'mp-itin-pick') {
      var pid = el.value;
      if (!pid) return;
      var pp = mpPlace(pid);
      if (!pp) return;
      if (pp.k === 'hotel') { MP.to = pp.id; MP.from = MP.from && mpFromPlace() && mpFromPlace().k !== 'hotel' ? MP.from : (function () {
        var h = mpNearest('attraction', pp, [pp.c]);
        return h ? h.id : '';
      })(); }
      else { MP.from = pp.id; }
      MP_SEG = null; MP_VIEW = null;
      mpRepaintAll();
      return;
    }
    if (act === 'mp-meet-place' || act === 'mp-set-from' || act === 'mp-set-to' || act === 'mp-set-via') return;
    if (act === 'mp-meet-gps') { mpAskGps('meet'); return; }
    if (act === 'mp-meet-set') { mpMeetSet(); return; }
    if (act === 'mp-copy-link') { mpCopy(mpMeetLink(MP.meet).replace(/\u2014/g, ''), '#mpMeetLink'); return; }
    if (act === 'mp-copy-kakao') { mpCopy(mpMeetText(MP.meet), '#mpMeetLink'); return; }
    if (act === 'mp-meet-dist') {
      if (!MP.meet) return;
      if (MP.gps) { mpMeetDist(MP.gps); return; }
      mpAskGps('dist');
      return;
    }
    if (act === 'mp-food-pick') { MP.food = el.value; MP_VIEW = null; mpRepaintAll(); return; }
    if (act === 'map-go') { go(el.getAttribute('data-h')); return; }
  }

  function mpRepaintAll() {
    var view = $('#view-map');
    if (view) view.innerHTML = viewMap();
    setTimeout(mpMount, 0);
  }

  function mpQuick(kind) {
    var itin = mpItinOf(MP.itin);
    var days = itin.days || [];
    var firstAtt = null, secondAtt = null, hotel = null, airport = null;
    days.forEach(function (d) {
      (d.stops || []).forEach(function (s) {
        var p = mpPlace(s.p);
        if (!p) return;
        if (p.k === 'hotel' && !hotel) hotel = p;
        else if (p.k !== 'hotel' && p.k !== 'airport' && !firstAtt) firstAtt = p;
        else if (p.k !== 'hotel' && p.k !== 'airport' && !secondAtt && p.id !== (firstAtt || {}).id) secondAtt = p;
      });
    });
    if (kind === 'ah') { MP.from = firstAtt ? firstAtt.id : MP.from; MP.to = hotel ? hotel.id : MP.to; }
    if (kind === 'airh') {
      var ap = hotel ? mpNearest('airport', hotel, [hotel.c]) : null;
      MP.from = ap ? ap.id : MP.from;
      MP.to = hotel ? hotel.id : MP.to;
    }
    if (kind === 'aa') { MP.from = firstAtt ? firstAtt.id : MP.from; MP.to = secondAtt ? secondAtt.id : MP.to; }
    MP.tab = 'seg';
    MP_SEG = null;
    MP_VIEW = null;
    mpRepaintAll();
    mpRouteSeg();
  }

  function mpAskGps(then) {
    if (!navigator.geolocation) { toast(t('mp.gps.fail')); return; }
    navigator.geolocation.getCurrentPosition(function (pos) {
      MP.gps = {
        id: 'gps', k: 'city', lat: Number(pos.coords.latitude.toFixed(5)),
        lon: Number(pos.coords.longitude.toFixed(5)),
        n: { ko: t('mp.gps'), en: t('mp.gps'), zh: t('mp.gps'), ja: t('mp.gps'),
             ru: t('mp.gps'), es: t('mp.gps'), vi: t('mp.gps') }
      };
      if (then === 'meet') {
        var sel = $('#mpMeetPlace');
        MP.meet = { lat: MP.gps.lat, lng: MP.gps.lon, name: t('mp.gps'), id: '',
                    time: $('#mpMeetTime') ? $('#mpMeetTime').value : '', note: $('#mpMeetNote') ? $('#mpMeetNote').value : '' };
        mpRepaintAll();
        toast(t('mp.meet.saved'));
        return;
      }
      if (then === 'dist') { mpMeetDist(MP.gps); return; }
      MP.from = 'gps';
      MP_VIEW = null;
      mpRepaintAll();
      toast(t('mp.gps.set'));
    }, function () { toast(t('mp.gps.fail')); }, { enableHighAccuracy: true, timeout: 9000, maximumAge: 60000 });
  }

  function mpMeetDist(from) {
    if (!MP.meet || !from) return;
    var e = mpEstimate({ lat: from.lat, lon: from.lon, k: 'city' }, { lat: MP.meet.lat, lon: MP.meet.lon, k: 'city' });
    toast(t('mp.meet.dist', { d: mpKm(e.m), t: mpDur(e.s) }));
  }

  function mpMeetSet() {
    var sel = $('#mpMeetPlace');
    var time = $('#mpMeetTime') ? $('#mpMeetTime').value : '';
    var note = $('#mpMeetNote') ? $('#mpMeetNote').value : '';
    var pid = sel ? sel.value : (MP.meetPick || '');
    var place = pid === 'gps' ? MP.gps : mpPlace(pid);
    if (!place) { toast(t('mp.meet.need')); return; }
    MP.meetPick = place.id || '';
    /* the food panel follows the meeting point to the nearest curated hub */
    var bestHub = '', bestD = 1e9;
    Object.keys(MP_FOOD).forEach(function (id) {
      var q = mpPlace(id);
      if (!q) return;
      var d = mpHav({ lat: place.lat, lon: place.lon }, q);
      if (d < bestD) { bestD = d; bestHub = id; }
    });
    if (bestHub && bestD < 60) MP.food = bestHub;
    MP.meetTime = time;
    MP.meetNote = note;
    MP.meet = { lat: place.lat, lng: place.lon, name: mpNm(place), id: place.id || '', time: time, note: note };
    MP.guest = false;
    MP_VIEW = null;
    mpRepaintAll();
    toast(t('mp.meet.saved'));
  }

  function mpCopy(text, boxSel) {
    var box = boxSel ? $(boxSel) : null;
    var done = function () { toast(t('mp.meet.copied')); };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { mpCopyFallback(text, done); });
        return;
      }
    } catch (e) { /* fall through */ }
    mpCopyFallback(text, done);
  }
  function mpCopyFallback(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', 'readonly');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { /* ignored */ }
    document.body.removeChild(ta);
  }

  function mpOpenNav(a, b) {
    window.open('https://www.google.com/maps/dir/?api=1&origin=' + a.lat + ',' + a.lon +
      '&destination=' + b.lat + ',' + b.lon +
      '&travelmode=' + (MP.mode === 'walk' ? 'walking' : MP.mode === 'transit' ? 'transit' : 'driving'),
      '_blank', 'noopener');
  }

  /* ------------------------------------------- links used by other views */
  function mpLinkOf(key) { return MP_LINKS[key] || null; }
  function mpHashOf(key) {
    if (key.indexOf('region:') === 0) {
      var rid = (DATA.mapRegions || {})[key.slice(7)];
      return rid ? '#map?seg=' + rid : '';
    }
    var l = mpLinkOf(key);
    if (!l) return '';
    return l.itin ? '#map?itin=' + l.itin : '#map?seg=' + l.place;
  }
  function mpCta(key, cls) {
    var h = mpHashOf(key);
    if (!h) return '';
    return '<button type="button" class="mp-cta' + (cls ? ' ' + cls : '') + '" data-act="map-go" data-h="' + h + '">' +
      ic.map + t('mp.btn.view') + '</button>';
  }
  /* a compact pill that sits on a card's photograph (the card itself is a
     <button>, so this is a span the click handler picks up first) */
  function mpMini(key) {
    var h = mpHashOf(key);
    if (!h) return '';
    return '<span class="mp-coverbtn" data-act="map-go" data-h="' + h + '" role="button" tabindex="0" aria-label="' +
      esc(t('mp.btn.view')) + '">' + ic.map + '<em>' + t('mp.btn.short') + '</em></span>';
  }
  function mpCardSpan(key) {
    var h = mpHashOf(key);
    if (!h) return '';
    return '<span class="mp-cardbtn" data-act="map-go" data-h="' + h + '">' + ic.map + t('mp.btn.view') + '</span>';
  }

  /* =====================================================================
     📄 일정표 업로드 · 관광지 카드 · 길찾기 (2026-12-06)
     ---------------------------------------------------------------------
     A. #map 맨 위 카드에서 엑셀·PDF·워드·PPT·CSV·TXT 일정표를 올리면
        MTA_PARSE가 브라우저 안에서 글자를 읽고, 일차별 장소(관광지·숙소·
        공항·식당)를 뽑아 좌표를 붙여 기존 동선 지도에 그대로 얹습니다.
        좌표는 ① 내장 장소 사전 → ② OpenStreetMap Nominatim(초당 1건,
        결과 캐시 mta_geo_v1) 순서로 찾고, 못 찾은 곳은 가짜 좌표를 만들지
        않고 "위치를 찾지 못한 장소"로 따로 보여 줍니다.
        올린 일정은 localStorage(mta_map_upload_v1)에 남아 새로고침해도
        상품 일정 드롭다운에 "내가 올린 일정"으로 다시 나타납니다.
     B. 관광지 이름은 분류 색(관광지=teal·식당=orange·숙소=navy·공항=slate)과
        분류 마커(원/사각 H/원 ✈)로 구분하고, 이름을 누르면 위키백과 요약
        카드(사진·좌표·거리·길찾기)가 열립니다.
     C. 길찾기 탭: 일정 장소·현재 위치·직접 입력 주소로 차·도보는 OSRM 실제
        경로, 대중교통은 직선 기준 예상값임을 밝히고 카카오내비·네이버지도·
        구글맵으로 넘깁니다.
     ===================================================================== */

  /* ---- 15개 국어 UI 문구 (기존 I18N에 합칩니다) ---- */
  var MP_UP_I18N = {
    'up.title': {
      ko: '일정표 파일을 올려 동선 보기', en: 'Upload an itinerary to draw the route',
      zh: '上传行程表，自动绘制路线', ja: '旅程表をアップしてルート表示',
      ru: 'Загрузите программу тура — маршрут построится сам',
      es: 'Sube el itinerario y traza la ruta', vi: 'Tải lịch trình lên để vẽ tuyến đường'
    },
    'up.sub': {
      ko: '엑셀·PDF·워드·PPT·CSV·TXT — 일차별 관광지·숙소·공항을 지도에 그립니다',
      en: 'Excel · PDF · Word · PPT · CSV · TXT — sights, hotels and airports by day',
      zh: 'Excel · PDF · Word · PPT · CSV · TXT — 按天绘制景点、酒店、机场',
      ja: 'Excel · PDF · Word · PPT · CSV · TXT — 日別に観光地・宿・空港を地図に',
      ru: 'Excel · PDF · Word · PPT · CSV · TXT — достопримечательности, отели и аэропорты по дням',
      es: 'Excel · PDF · Word · PPT · CSV · TXT — sitios, hoteles y aeropuertos por día',
      vi: 'Excel · PDF · Word · PPT · CSV · TXT — điểm đến, khách sạn, sân bay theo ngày'
    },
    'up.drop': {
      ko: '일정표 파일을 여기에 끌어다 놓기', en: 'Drop an itinerary file here',
      zh: '将行程表文件拖到此处', ja: '旅程表ファイルをここにドロップ',
      ru: 'Перетащите файл программы сюда', es: 'Suelta aquí el archivo del itinerario',
      vi: 'Kéo tệp lịch trình vào đây'
    },
    'up.pick': {
      ko: '첨부파일 선택하기', en: 'Choose a file', zh: '选择附件文件', ja: 'ファイルを選択',
      ru: 'Выбрать файл', es: 'Seleccionar archivo', vi: 'Chọn tệp đính kèm'
    },
    'up.types': {
      ko: 'xlsx · xls · docx · doc · pptx · ppt · pdf · csv · txt',
      en: 'xlsx · xls · docx · doc · pptx · ppt · pdf · csv · txt',
      zh: 'xlsx · xls · docx · doc · pptx · ppt · pdf · csv · txt',
      ja: 'xlsx · xls · docx · doc · pptx · ppt · pdf · csv · txt',
      ru: 'xlsx · xls · docx · doc · pptx · ppt · pdf · csv · txt',
      es: 'xlsx · xls · docx · doc · pptx · ppt · pdf · csv · txt',
      vi: 'xlsx · xls · docx · doc · pptx · ppt · pdf · csv · txt'
    },
    'up.legacy': {
      ko: '구형 .xls·.doc·.ppt 파일은 .xlsx·.docx·.pptx로 저장한 뒤 올려 주세요',
      en: 'Save old .xls/.doc/.ppt files as .xlsx/.docx/.pptx and try again',
      zh: '请先将旧版 .xls/.doc/.ppt 另存为 .xlsx/.docx/.pptx',
      ja: '旧形式の .xls/.doc/.ppt は .xlsx/.docx/.pptx で保存し直してください',
      ru: 'Сохраните .xls/.doc/.ppt как .xlsx/.docx/.pptx',
      es: 'Guarda los .xls/.doc/.ppt como .xlsx/.docx/.pptx',
      vi: 'Hãy lưu .xls/.doc/.ppt thành .xlsx/.docx/.pptx'
    },
    'up.limit': {
      ko: '최대 10MB · 파일은 브라우저 안에서만 읽습니다', en: 'Up to 10MB · read inside your browser only',
      zh: '最大 10MB · 只在浏览器内读取', ja: '最大10MB · ブラウザ内だけで読み込みます',
      ru: 'До 10MB · файл читается только в браузере', es: 'Hasta 10MB · se lee solo en el navegador',
      vi: 'Tối đa 10MB · chỉ đọc trong trình duyệt'
    },
    'up.reading': {
      ko: '{name} 읽는 중…', en: 'Reading {name}…', zh: '正在读取 {name}…', ja: '{name} を読み込み中…',
      ru: 'Читаем {name}…', es: 'Leyendo {name}…', vi: 'Đang đọc {name}…'
    },
    'up.ok': {
      ko: '{name} · {d}일 일정, 장소 {n}곳을 지도에 그렸습니다',
      en: '{name} · {d} days, {n} places drawn on the map',
      zh: '{name} · {d}天，已在地图上标注{n}处',
      ja: '{name} · {d}日間・{n}か所を地図に表示しました',
      ru: '{name} · {d} дн., на карте {n} мест',
      es: '{name} · {d} días, {n} lugares en el mapa',
      vi: '{name} · {d} ngày, đã vẽ {n} địa điểm'
    },
    'up.geo': {
      ko: '위치 확인 중 {i}/{n}', en: 'Locating places {i}/{n}', zh: '正在定位 {i}/{n}',
      ja: '位置を確認中 {i}/{n}', ru: 'Определяем координаты {i}/{n}', es: 'Ubicando lugares {i}/{n}',
      vi: 'Đang xác định vị trí {i}/{n}'
    },
    'up.fail': {
      ko: '일정을 읽지 못했습니다. 다른 파일이나 다른 형식으로 시도해 주세요',
      en: 'Could not read the itinerary. Try another file or format',
      zh: '无法读取行程表，请换一个文件或格式', ja: '旅程表を読み取れませんでした。別のファイルをお試しください',
      ru: 'Не удалось прочитать файл. Попробуйте другой файл или формат',
      es: 'No se pudo leer el itinerario. Prueba otro archivo o formato',
      vi: 'Không đọc được lịch trình. Hãy thử tệp hoặc định dạng khác'
    },
    'up.type': {
      ko: '지원하지 않는 형식입니다 — xlsx · csv · docx · pptx · pdf · txt',
      en: 'Unsupported format — xlsx · csv · docx · pptx · pdf · txt',
      zh: '不支持的格式 — xlsx · csv · docx · pptx · pdf · txt',
      ja: '対応していない形式です — xlsx · csv · docx · pptx · pdf · txt',
      ru: 'Формат не поддерживается — xlsx · csv · docx · pptx · pdf · txt',
      es: 'Formato no compatible — xlsx · csv · docx · pptx · pdf · txt',
      vi: 'Định dạng không hỗ trợ — xlsx · csv · docx · pptx · pdf · txt'
    },
    'up.big': {
      ko: '10MB보다 큰 파일은 올릴 수 없습니다', en: 'Files over 10MB cannot be used',
      zh: '无法上传超过 10MB 的文件', ja: '10MBを超えるファイルは使えません',
      ru: 'Файл больше 10MB не поддерживается', es: 'No se pueden usar archivos de más de 10MB',
      vi: 'Không dùng được tệp lớn hơn 10MB'
    },
    'up.xls': {
      ko: '구형 .xls는 .xlsx로 저장한 뒤 올려 주세요', en: 'Save old .xls files as .xlsx first',
      zh: '请先将旧版 .xls 另存为 .xlsx', ja: '旧形式の .xls は .xlsx で保存し直してください',
      ru: 'Сохраните старый .xls как .xlsx', es: 'Guarda los .xls antiguos como .xlsx',
      vi: 'Hãy lưu tệp .xls cũ thành .xlsx'
    },
    'up.sample': {
      ko: '샘플로 보기', en: 'Try a sample', zh: '查看示例', ja: 'サンプルで見る',
      ru: 'Посмотреть пример', es: 'Ver un ejemplo', vi: 'Xem mẫu'
    },
    'up.mine': {
      ko: '내가 올린 일정', en: 'My uploaded itinerary', zh: '我上传的行程', ja: 'アップロードした旅程',
      ru: 'Моя программа', es: 'Mi itinerario', vi: 'Lịch trình của tôi'
    },
    'up.del': {
      ko: '삭제', en: 'Delete', zh: '删除', ja: '削除', ru: 'Удалить', es: 'Eliminar', vi: 'Xóa'
    },
    'up.delOk': {
      ko: '올린 일정을 지웠습니다', en: 'Uploaded itinerary removed', zh: '已删除上传的行程',
      ja: 'アップロードした旅程を削除しました', ru: 'Программа удалена', es: 'Itinerario eliminado',
      vi: 'Đã xóa lịch trình'
    },
    'up.missing': {
      ko: '위치를 찾지 못한 장소 {n}곳', en: '{n} places not found', zh: '{n}处未能定位',
      ja: '位置が見つからない場所 {n}件', ru: 'Не найдено мест: {n}', es: '{n} lugares sin ubicar',
      vi: '{n} địa điểm chưa tìm thấy vị trí'
    },
    'up.missingHint': {
      ko: '이름을 누르면 지도에서 직접 검색합니다. 일정에는 그대로 남아 있습니다',
      en: 'Tap a name to search it on the map — it stays in the itinerary',
      zh: '点击名称可在图中搜索，行程中仍然保留', ja: '名前をタップすると地図で検索します（旅程には残ります）',
      ru: 'Нажмите на название, чтобы найти в карте — в программе оно остаётся',
      es: 'Toca un nombre para buscarlo en el mapa; sigue en el itinerario',
      vi: 'Chạm tên để tìm trên bản đồ — vẫn giữ trong lịch trình'
    },
    'up.approx': {
      ko: '이름만으로 정확한 위치를 찾지 못한 {n}곳은 그 날 도시 자리에 옅은 점선 핀으로 표시했습니다',
      en: '{n} stops are shown as faint dashed pins at that day’s city until an exact spot is found',
      zh: '有 {n} 处只标在该日城市位置的淡色虚线圈上',
      ja: '{n} か所はその日の都市位置に淡い点線ピンで表示しています',
      ru: '{n} точек показаны бледными пунктирными метками в городе этого дня',
      es: '{n} paradas se muestran con pin punteado tenue en la ciudad del día',
      vi: '{n} điểm được đánh dấu mờ tại thành phố của ngày đó'
    },
    'up.noPlace': {
      ko: '일정은 읽었지만 지도에 그릴 장소가 없습니다', en: 'The file was read, but no place could be mapped',
      zh: '已读取行程，但没有可标注的地点', ja: '旅程は読めましたが地図に出す場所がありません',
      ru: 'Файл прочитан, но мест для карты нет', es: 'Se leyó el archivo, pero no hay lugares para el mapa',
      vi: 'Đã đọc tệp nhưng không có địa điểm để vẽ'
    },
    'up.geoDown': {
      ko: '지도 서버에 연결하지 못해 일부 장소의 위치를 확인하지 못했습니다. 잠시 뒤 "위치 다시 찾기"를 눌러 주세요',
      en: 'The map server could not be reached, so some places have no position. Try "Retry locations" in a moment',
      zh: '未能连接地图服务，部分地点没有定位。请稍后点击"重新定位"',
      ja: '地図サーバーに接続できず一部の場所の位置を確認できませんでした。しばらくして「位置を再検索」を押してください',
      ru: 'Сервер карт недоступен — у части мест нет координат. Нажмите «Искать координаты снова» позже',
      es: 'No se pudo conectar con el servidor de mapas; algunos lugares no tienen posición. Prueba "Reintentar ubicaciones" en un momento',
      vi: 'Không kết nối được máy chủ bản đồ nên một số địa điểm chưa có vị trí. Hãy thử "Tìm vị trí lại" sau ít phút'
    },
    'up.retry': {
      ko: '위치 다시 찾기', en: 'Retry locations', zh: '重新定位', ja: '位置を再検索',
      ru: 'Искать координаты снова', es: 'Reintentar ubicaciones', vi: 'Tìm vị trí lại'
    },
    'up.days': {
      ko: '{n}일 일정', en: '{n} days', zh: '{n}天行程', ja: '{n}日間', ru: '{n} дн.', es: '{n} días', vi: '{n} ngày'
    },
    'up.places': {
      ko: '장소 {n}곳', en: '{n} places', zh: '{n}处', ja: '{n}か所', ru: 'мест: {n}', es: '{n} lugares', vi: '{n} địa điểm'
    },
    'up.searchMap': {
      ko: '지도에서 검색', en: 'Search on map', zh: '在地图中搜索', ja: '地図で検索',
      ru: 'Искать на карте', es: 'Buscar en el mapa', vi: 'Tìm trên bản đồ'
    },
    'info.title': {
      ko: '관광지 정보', en: 'Place details', zh: '景点信息', ja: '観光地情報',
      ru: 'О месте', es: 'Información del lugar', vi: 'Thông tin địa điểm'
    },
    'info.loading': {
      ko: '소개를 불러오는 중…', en: 'Loading the introduction…', zh: '正在加载介绍…',
      ja: '紹介を読み込み中…', ru: 'Загружаем описание…', es: 'Cargando la descripción…',
      vi: 'Đang tải giới thiệu…'
    },
    'info.none': {
      ko: '소개 정보가 없습니다 — 지도 위치만 보여 드립니다', en: 'No introduction found — showing its location only',
      zh: '没有介绍信息 — 只显示地图位置', ja: '紹介情報がありません — 地図の位置のみ表示します',
      ru: 'Описания нет — показываем только место на карте', es: 'Sin descripción: solo mostramos su ubicación',
      vi: 'Không có giới thiệu — chỉ hiển thị vị trí'
    },
    'info.more': {
      ko: '위키에서 더 보기', en: 'More on Wikipedia', zh: '在维基百科查看更多', ja: 'ウィキペディアで見る',
      ru: 'Подробнее в Википедии', es: 'Más en Wikipedia', vi: 'Xem thêm trên Wikipedia'
    },
    'info.show': {
      ko: '지도에서 보기', en: 'Show on map', zh: '在地图上查看', ja: '地図で見る',
      ru: 'Показать на карте', es: 'Ver en el mapa', vi: 'Xem trên bản đồ'
    },
    'info.nav': {
      ko: '길찾기', en: 'Directions', zh: '路线', ja: 'ルート', ru: 'Маршрут', es: 'Ruta', vi: 'Chỉ đường'
    },
    'info.close': {
      ko: '닫기', en: 'Close', zh: '关闭', ja: '閉じる', ru: 'Закрыть', es: 'Cerrar', vi: 'Đóng'
    },
    'info.fromHere': {
      ko: '현재 위치에서 {d}', en: '{d} from here', zh: '距当前位置 {d}', ja: '現在地から {d}',
      ru: '{d} от вас', es: '{d} desde aquí', vi: '{d} từ vị trí hiện tại'
    },
    'nav.title': {
      ko: '길찾기', en: 'Directions', zh: '路线查询', ja: 'ルート検索',
      ru: 'Маршрут', es: 'Cómo llegar', vi: 'Chỉ đường'
    },
    'nav.sub': {
      ko: '일정의 장소·현재 위치·직접 입력한 주소로 차·도보·대중교통 경로를 확인합니다',
      en: 'Pick a stop, your location or a typed address — car, walk or transit',
      zh: '用行程地点、当前位置或输入地址查看驾车·步行·公交路线',
      ja: '旅程の場所・現在地・入力した住所で車・徒歩・公共交通のルートを確認',
      ru: 'Точка маршрута, ваше местоположение или адрес — авто, пешком, транспорт',
      es: 'Un punto del itinerario, tu ubicación o una dirección: coche, a pie o transporte',
      vi: 'Điểm trong lịch trình, vị trí hiện tại hoặc địa chỉ — xe, đi bộ, công cộng'
    },
    'nav.free': {
      ko: '직접 입력', en: 'Type an address', zh: '直接输入', ja: '住所を入力',
      ru: 'Ввести адрес', es: 'Escribir dirección', vi: 'Nhập địa chỉ'
    },
    'nav.freePh': {
      ko: '주소나 장소 이름 (예: 남해 아난티)', en: 'Address or place (e.g. Ananti Namhae)',
      zh: '地址或地点名称', ja: '住所や場所名', ru: 'Адрес или название места',
      es: 'Dirección o lugar', vi: 'Địa chỉ hoặc tên địa điểm'
    },
    'nav.find': {
      ko: '위치 찾기', en: 'Find place', zh: '查找位置', ja: '位置を検索',
      ru: 'Найти место', es: 'Buscar lugar', vi: 'Tìm vị trí'
    },
    'nav.notFound': {
      ko: '위치를 찾지 못했습니다 — 더 자세한 주소로 시도해 주세요', en: 'Place not found — try a more specific address',
      zh: '未能定位 — 请试试更详细的地址', ja: '位置が見つかりません — より詳しい住所でお試しください',
      ru: 'Место не найдено — укажите адрес точнее', es: 'No se encontró el lugar: prueba una dirección más concreta',
      vi: 'Không tìm thấy vị trí — hãy thử địa chỉ chi tiết hơn'
    },
    'nav.transit': {
      ko: '대중교통은 무료 실시간 경로가 없어 직선거리 기준 예상값입니다. 실제 노선·환승은 카카오맵·네이버지도에서 확인하세요',
      en: 'Transit has no free live routing, so this is a straight-line estimate. Check real lines in Kakao Map or Naver Map',
      zh: '公共交通暂无免费实时路线，此处为直线估算。实际线路请在 Kakao 地图·Naver 地图确认',
      ja: '公共交通は無料のリアルタイム経路がないため直線距離からの概算です。実際の路線は Kakaoマップ・Naverマップでご確認ください',
      ru: 'Для общественного транспорта нет бесплатной маршрутизации — это оценка по прямой. Реальные линии смотрите в Kakao Map или Naver Map',
      es: 'El transporte público no tiene rutas gratuitas en vivo: es una estimación en línea recta. Consulta líneas reales en Kakao Map o Naver Map',
      vi: 'Giao thông công cộng không có lộ trình miễn phí — đây là ước tính theo đường thẳng. Xem tuyến thật trên Kakao Map hoặc Naver Map'
    },
    'nav.appTitle': {
      ko: '내비게이션 앱으로 열기', en: 'Open in a navigation app', zh: '用导航应用打开', ja: 'ナビアプリで開く',
      ru: 'Открыть в навигаторе', es: 'Abrir en una app de navegación', vi: 'Mở bằng ứng dụng chỉ đường'
    },
    'nav.same': {
      ko: '출발지와 도착지가 같습니다', en: 'Origin and destination are the same', zh: '出发地与目的地相同',
      ja: '出発地と目的地が同じです', ru: 'Начало и конец совпадают', es: 'Origen y destino son el mismo',
      vi: 'Điểm đi và điểm đến giống nhau'
    },
    'nav.dist': {
      ko: '거리', en: 'Distance', zh: '距离', ja: '距離', ru: 'Расстояние', es: 'Distancia', vi: 'Khoảng cách'
    },
    'nav.time': {
      ko: '예상 시간', en: 'Est. time', zh: '预计时间', ja: '所要時間', ru: 'Время', es: 'Tiempo est.', vi: 'Thời gian dự kiến'
    },
    'nav.here': {
      ko: '현재 위치', en: 'My location', zh: '当前位置', ja: '現在地', ru: 'Моё местоположение',
      es: 'Mi ubicación', vi: 'Vị trí hiện tại'
    },
    'nav.pick': {
      ko: '출발지와 도착지를 골라 주세요', en: 'Choose an origin and a destination', zh: '请选择出发地和目的地',
      ja: '出発地と目的地を選んでください', ru: 'Выберите начало и конец', es: 'Elige origen y destino',
      vi: 'Chọn điểm đi và điểm đến'
    },
    'nav.typed': {
      ko: '{name} (직접 입력)', en: '{name} (typed)', zh: '{name}（输入）', ja: '{name}（入力）',
      ru: '{name} (введено)', es: '{name} (escrito)', vi: '{name} (nhập tay)'
    },
    'mp.tab.nav': {
      ko: '길찾기', en: 'Directions', zh: '路线', ja: 'ルート',
      ru: 'Маршрут', es: 'Ruta', vi: 'Chỉ đường'
    },
    'mp.k.food': {
      ko: '식당', en: 'Food', zh: '餐厅', ja: '食事', ru: 'Еда', es: 'Comida', vi: 'Ăn uống'
    }
  };
  for (var _mk in MP_UP_I18N) {
    if (Object.prototype.hasOwnProperty.call(MP_UP_I18N, _mk)) I18N[_mk] = MP_UP_I18N[_mk];
  }

  /* ------------------------------------------------------- 기초 자료 */
  var MP_UP_KEY = 'mta_map_upload_v1';
  var MP_GEO_KEY = 'mta_geo_v1';
  var MP_WIKI_KEY = 'mta_wiki_v1';
  var MP_OEM = 'memberstour0202@nate.com';
  var MP_KCOL = { airport: '#5B6B7C', station: '#5B6B7C', port: '#4E6E8E', hotel: '#4B3E9E', food: '#E07B4F' };
  function mpKCol(k) { return MP_KCOL[k] || '#2A8C82'; }
  var MPN = { from: '', to: '', ftxt: '', ttxt: '', fromP: null, toP: null, res: null, path: null, busy: false };
  var MP_UP_ST = { msg: '', kind: '', file: '', busy: false, i: 0, n: 0 };

  /* 선택한 파일명과 진행 상태를 한 칸에 — 파일을 고르면 이름이 먼저 보입니다 */
  function mpUpStInner() {
    var fn = MP_UP_ST.file ? '<b class="mp-up-fn"><span aria-hidden="true">📎</span> ' + esc(MP_UP_ST.file) + '</b>' : '';
    var msg = MP_UP_ST.msg ? '<span class="mp-up-msg">' + esc(MP_UP_ST.msg) + '</span>' : '';
    return fn + msg;
  }
  function mpUpToastSt() {
    var el = $('#mpUpSt');
    if (!el) return;
    if (!MP_UP_ST.msg && !MP_UP_ST.file) { el.className = 'mp-up-st'; el.innerHTML = ''; return; }
    el.className = 'mp-up-st show ' + (MP_UP_ST.kind || 'run');
    el.innerHTML = mpUpStInner();
  }
  function mpUpSetSt(msg, kind) {
    MP_UP_ST.msg = msg || '';
    MP_UP_ST.kind = kind || '';
    mpUpToastSt();
  }
  /* 파일 선택창 열기 — 버튼(클릭·터치)과 드롭존 라벨 양쪽에서 같은 입력을 씁니다 */
  function mpUpPick() {
    var f = $('#mpUpFile');
    if (!f) return;
    try { f.value = ''; } catch (err) { /* 구형 브라우저는 무시 */ }
    if (f.click) f.click();
  }

  /* ---- 저장소 ---- */
  function mpUpList() {
    var v = readStore(MP_UP_KEY, []);
    return Object.prototype.toString.call(v) === '[object Array]' ? v : [];
  }
  function mpUpWrite(list) { writeStore(MP_UP_KEY, list); }
  function mpUpGet(id) {
    var list = mpUpList();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function mpGeoCache() {
    var v = readStore(MP_GEO_KEY, {});
    return (v && typeof v === 'object') ? v : {};
  }
  function mpGeoPut(key, val) {
    var c = mpGeoCache();
    c[key] = val;
    var keys = Object.keys(c);
    if (keys.length > 400) {
      for (var i = 0; i < keys.length - 320; i++) delete c[keys[i]];
    }
    writeStore(MP_GEO_KEY, c);
  }
  function mpFetchJson(url, ms) {
    var ctl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    var tm = setTimeout(function () { try { if (ctl) ctl.abort(); } catch (e) { } }, ms || 6000);
    var opt = { mode: 'cors' };
    if (ctl) opt.signal = ctl.signal;
    return fetch(url, opt).then(function (r) {
      clearTimeout(tm);
      return r && r.ok ? r.json() : null;
    }).catch(function () { clearTimeout(tm); return null; });
  }

  /* ---- 장소 이름 다듬기 ---- */
  var MP_UP_SUF = /(역|공항|터미널|정류장|항구|여객터미널|마을|정원|비치|해수욕장|해변|산|성|사|암|궁|시장|호텔|리조트|콘도|펜션|공원|수목원|박물관|미술관|기념관|전시관|전망대|거리|폭포|계곡|섬|대교|다리|유원지|랜드|월드|타워|몰|아울렛|식당|뷔페|카페|광장|항|교)$/;
  var MP_UP_VERB = /^(하산|상산|등산|도착|출발|이동|휴식|점심|저녁|아침|식사|집결|해산|체크인|체크아웃|관광|쇼핑|자유시간|워크숍|친목|석식|중식|조식|후|전)$/;
  var MP_UP_SKIP = /(이동\s*$|휴게소|고속도로|점호|생수\s*배부|체크인|체크아웃|객실\s*배정|자유시간|해산\s*$|조식|중식|석식|식사\s*$|준비물|유의사항|문의|취소\s*규정|요금|포함\s*사항|불포함|쇼핑센터|인솔|가이드\s*동행|해당\s*없음|워크숍|친목|레크리에이션|시상|코스\s*$|객실\s*$)/;

  function mpUpScorePart(s) {
    var sc = 0;
    if (MP_UP_SUF.test(s)) sc += 3;
    if (MP_UP_VERB.test(s)) sc -= 4;
    if (/^\d/.test(s)) sc -= 3;
    if (s.length <= 14 && s.length >= 2) sc += 1;
    if (s.length > 22) sc -= 1;
    return sc;
  }
  function mpUpBestPart(parts) {
    var best = parts[0], bs = -99;
    parts.forEach(function (p) {
      var s = mpUpScorePart(p);
      if (s > bs) { bs = s; best = p; }
    });
    return best;
  }
  function mpUpTail(s) {
    var toks = String(s).split(' ').filter(Boolean);
    for (var i = toks.length - 1; i >= 0; i--) {
      if (MP_UP_SUF.test(toks[i]) && toks[i].length >= 2) {
        var from = i;
        if (i > 0 && /^[가-힣]{2,3}$/.test(toks[i - 1]) && !MP_UP_SUF.test(toks[i - 1])) from = i - 1;
        return toks.slice(from).join(' ');
      }
    }
    return '';
  }
  function mpUpClean(raw) {
    var s = String(raw || '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
    s = s.replace(/^[▶►▷•·○●◆◇■□▲△※＊*\-–—\s]+/, '');
    s = s.replace(/^(\d{1,2}\s*[:시]\s*\d{0,2}\s*분?)\s*/, '');
    /* 「KE867 인천」·「CZ 3284 게림」처럼 편명이 앞에 붙은 줄은 편명을 떼고 도시만 남깁니다 */
    s = s.replace(/^(?:[A-Z]{2}|[A-Z][A-Z0-9])\s?-?\s?\d{2,4}\s+/, '');
    s = s.replace(/(\([^()]*\)|（[^（）]*）)\s*$/, '');
    s = s.replace(/[（(][^（()）]*$/, '').trim();       /* 짝이 안 맞는 열린 괄호 뒤는 버림 */
    s = s.split(/\s+[—–]\s+|\s+-\s+/)[0];
    if (s.indexOf('·') >= 0) s = mpUpBestPart(s.split(/\s*·\s*/).filter(Boolean));
    if (/[,，]/.test(s)) s = s.split(/\s*[,，]\s*/).pop();
    s = s.split(/\s*\+\s*/)[0];
    /* 비고 칸이 뒤에 붙은 줄 — 「약 4시간 10분」 같은 메모는 장소 이름이 아닙니다 */
    s = s.split(/\s+약\s*\d/)[0].trim();
    var toks = s.split(' ').filter(Boolean);
    var DESC = /(의|에서|부터|까지|속|전|후|위|아래|옆|근처|인근|안)$/;
    while (toks.length > 1 && (DESC.test(toks[0]) ||
      /^(?:랜드마크|대표|명소|최고|유명한|아름다운|거대한|독특한|작은|큰|옛|전통|현지|호텔식)$/.test(toks[0]))) toks.shift();
    /* 표에서 섞인 비고 열 — 「도시 야경」「배 위에서」·편명·메모를 싹댑니다 */
    for (var bi = toks.length - 1; bi >= 1; bi--) {
      var tk = toks[bi];
      if (/^(?:약|소요|이동|주의|참고|메모|비고)$/.test(tk) || /^(?:KE|OZ|CZ|MU|CA|7C|TW|LJ|BX|RS|BX)\d{2,4}$/i.test(tk)) { toks = toks.slice(0, bi); continue; }
      if (/^\d{1,3}(?:\s*[mMkmKM]|\s*(?:분|시간|명|인|원|시|미터))$/.test(tk) || /^[·•]$/.test(tk)) { toks = toks.slice(0, bi); continue; }
      if (/(야경|전망|뷰|소요|메모|참고|위에서|옆에서)$/.test(tk) && bi >= 2) { toks = toks.slice(0, bi); continue; }
    }
    if (!toks.length) return '';
    /* 이름이 길게 늘어지면 처음 나오는 장소 접미사(공원·타워·사…)까지를 이름으로 */
    if (toks.length > 4) {
      var cut = -1;
      for (var ci = 1; ci < toks.length && ci <= 3; ci++) {
        if (MP_UP_SUF.test(toks[ci]) && !MP_UP_VERB.test(toks[ci])) { cut = ci + 1; break; }
      }
      if (cut > 0 && cut < toks.length) toks = toks.slice(0, cut);
    }
    var lastMod = -1;
    for (var i = 0; i < toks.length - 1; i++) {
      if (/(던|한|하는|있는|없는|되는|시키는|어진|이어진|담은|품은|만든|세운|이어지는|어우러진|비치는|이어져|내려다보는)$/.test(toks[i])) lastMod = i;
    }
    if (lastMod >= 0) toks = toks.slice(lastMod + 1);
    s = toks.join(' ');
    for (var g = 0; g < 3; g++) {
      s = s.replace(/(?:으로|로)?\s*(?:이동|출발|도착|관광|체험|탑승|방문|투숙|휴식|미팅|집결|해산|통과|관람|산책|조망|촬영|구경|이용|배정|점호|식사|체크인|체크아웃|아침|점심|저녁|새벽|오전|오후)$/, '').trim();
      s = s.replace(/(으로|로)$/, '').trim();
    }
    return s.replace(/[.。]\s*$/, '').trim();
  }
  function mpUpKind(name, tags) {
    var tg = (tags || []).join(' ').toLowerCase();
    if (/숙소|호텔|숙박|리조트|hotel/.test(tg)) return 'hotel';
    if (/중식|석식|조식|식사|맛집|카페|food|lunch|dinner|breakfast/.test(tg)) return 'food';
    if (/(호텔|리조트|콘도|펜션|숙소|hotel|resort|hostel|스테이)/i.test(name)) return 'hotel';
    if (/공항|airport/i.test(name)) return 'airport';
    if (/(역|터미널|정류장|항구|여객터미널|station|terminal)$/i.test(name)) return 'station';
    if (/(식당|맛집|뷔페|카페|한정식|레스토랑|restaurant|cafe|쌈밥|국밥|갈비|횟집)/i.test(name)) return 'food';
    return 'attraction';
  }
  /* 한 줄 → {name, t, k} — 장소가 아니면 null */
  function mpUpItem(raw) {
    var s = String(raw || '').replace(/\s+/g, ' ').trim();
    if (!s) return null;
    var bullet = /^[\u25B6\u25BA\u25B7\u2022\u00b7\u25cb\u25cf\u25c6\u25c7\u25a0\u25a1\u2714\u2705\-]/.test(s);
    /* a moving header ("서울 → 하동 → 남해") is not a stop; the detail lines are */
    if (s.indexOf('\u2192') >= 0 || s.indexOf('->') >= 0) return null;
    if (/^\s*(\u203b|\u25a0)/.test(s)) return null;
    if (/^(이동|상세|일정|여행|포함|불포함|준비|숙소 소개|관광지 소개|취소|예약|문의|식사|일자별|총 |집결 안내|안내)/.test(s)) return null;
    /* 수속·집결처럼 장소가 아닌 진행 줄 */
    var sNT = s.replace(/^\d{1,2}:\d{2}\s+/, '');
    if (/^(?:입국|출입국|탑승|수속|수하물|면세|환전|세관|보안|검색|체크인|체크아웃|휴식|자유시간|집결|해산|호텔 체크인|호텔 체크아웃)(?:\s|$)/.test(sNT) && !(MP_UP_SUF.test(sNT.split(' ').pop()) && sNT.split(' ').length > 1)) return null;
    /* 항공사·단체 수속·차량처럼 장소가 아닌 줄 */
    if (/^(?:대한항공|아시아나|티웨이|제주항공|진에어|에어부산|에어서울|에어프레미아|중국동방|중국남방|남방항공|춘추항공|하이난항공|산동항공|유나이티드|peach|tigerair)/i.test(sNT)) return null;
    if (/^(?:전용차량|전용\s*버스|고속철도|고속\s*철도|기차|샌들버스|셔틀버스|전세버스|렌터카)(?:\s|$)/.test(sNT)) return null;
    if (/\d+\s*(?:km|KM|킬로)/.test(s)) return null;
    if (/(전용버스|셔틀버스|인승|휴게소|기사\s*식대|가이드\s*동행|점호|배부)/.test(s)) return null;
    if (/^\d{1,2}\s*[\/\.]\s*\d{1,2}/.test(s)) return null;
    var tm2 = '';
    var m = /^(\d{1,2}:\d{2})\s+/.exec(s);
    if (m) { tm2 = m[1]; s = s.slice(m[0].length); }
    var tags = [];
    var lead = /^(?:\[|\u3010|\uFF3B)\s*([^\]\u3011\uFF3D]{1,10})\s*(?:\]|\u3011|\uFF3D)\s*/.exec(s);
    if (lead) { tags.push(lead[1]); s = s.slice(lead[0].length); }
    var lead2 = /^(숙소|호텔|객실|식당|맛집)\s+/.exec(s);
    if (lead2) { tags.push(lead2[1]); s = s.slice(lead2[0].length); }
    /* 「호텔 체크인 — 화이트스완호텔」: 앞은 동작, 뒤가 숙소 이름인 줄 */
    var dparts = s.split(/\s+[—–]\s+|\s+-\s+/);
    if (dparts.length >= 2 && /(호텔|숙소|숙박|체크인|리조트)/.test(dparts[0]) &&
      /(호텔|리조트|빈관|호탤|스테이|스완|하얀)/.test(dparts[1])) {
      tags.push('hotel');
      s = dparts[1];
    }
    var name = mpUpClean(s);
    if (!name) return null;
    if (name.replace(/[^0-9A-Za-z가-힣]/g, '').length < 2) return null;
    /* keep a line only when it looks like a place: a time, a [관광] tag, a
       place suffix, or a short bulleted POI name */
    var placeish = !!tm2 || tags.length > 0 || MP_UP_SUF.test(name) ||
      (bullet && name.length <= 12 && !MP_UP_VERB.test(name));
    if (!placeish) return null;
    if (MP_UP_SKIP.test(name) && !MP_UP_SUF.test(name)) {
      var sTail = mpUpTail(name);
      if (sTail && sTail.length >= 2 && sTail.length < name.length) name = sTail;
      else return null;
    }
    if (MP_UP_SKIP.test(name) && !MP_UP_SUF.test(name)) return null;
    if (/^(마을|관광|이동|숙소|호텔|식당|해변|정원|공원|역|공항|복귀|휴식|자유시간|상해|서울)$/.test(name)) return null;
    if (/(습니다|합니다|입니다|됩니다|이다|였다|한다|보입니다|있습니다|없습니다|어우러진|이어집니다)/.test(name)) return null;
    if (/^(낮에는|밤에는|아침에는|오전에는|오후에는|이후|그\s*후|다음\s*날|마지막\s*날)/.test(name)) return null;
    if (name.length > 26 || name.split(' ').length > 4) {
      var tail0 = mpUpTail(name);
      if (tail0 && tail0.length >= 2) name = tail0;
      else if (name.length > 26) return null;
    }
    if (name.length > 24) {
      var tail = mpUpTail(name);
      if (tail && tail.length >= 2) name = tail;
    }
    var k = mpUpKind(name, tags);
    if (k === 'food' && MP_UP_SKIP.test(name)) return null;
    return { name: name, t: tm2, k: k };
  }

  /* 한 줄에 여러 곳이 묶여 있을 때(「월수공원 · 오양석상 · 진해루」,
     「상비산, 복파산」) 첫 곳 외의 이름은 시각이 없어 느슨하게
     장소로 인정합니다. 다만 짧은 이름·장소 접미사·사전에 있는 이름만 —
     「조계지 건축」 같은 설명은 버립니다. */
  function mpUpLoosePart(raw, cc) {
    var it = mpUpItem(raw);
    if (it) return it;
    var s2 = mpUpClean(String(raw || '').replace(/\([^()]*\)|（[^（）]*）/g, ' ').trim());
    if (!s2) return null;
    if (s2.replace(/[^0-9A-Za-z가-힣]/g, '').length < 2) return null;
    if (s2.length > 20 || s2.split(' ').length > 4) return null;
    if (MP_UP_VERB.test(s2) || MP_UP_SKIP.test(s2)) return null;
    if (/^(?:전용\s*차량|전용\s*버스|고속\s*철도|셔틀버스|전세버스|기차|버스|차량|가이드|미팅|안내|집결|해산|수속|탑승|호텔|식당|관광|쇼핑|자유|휴식|숙박|식사)(?:\s|$)/.test(s2)) return null;
    if (/^[0-9]+\s*(?:박|일|회|인|성급|원|명)?$/.test(s2)) return null;   /* 「3박」·「2인」 같은 숫자만 */
    if (/^(산책|관람|조망|체험|이동|출발|도착|관광|쇼핑|자유시간|중식|석식|조식|식사|휴식|시내|이동)/.test(s2)) return null;
    var look = (s2.indexOf(' ') < 0 && s2.length <= 9) || MP_UP_SUF.test(s2) || !!mpKnowFind(s2, cc);
    if (!look) return null;
    return { name: s2, t: '', k: mpUpKind(s2, []) };
  }
  /* 한 줄 → 여러 장소. 괄호 안 설명(「사면도(沙面島)」)은 나누기 전에 벌입니다. */
  function mpUpItems(raw, cc) {
    var sNoParen = String(raw || '').replace(/\([^()]*\)|（[^（）]*）/g, ' ').replace(/\s+/g, ' ').trim();
    var one = mpUpItem(sNoParen) || mpUpItem(raw);
    var s = sNoParen || String(raw || '');
    var hasSep = /[·•、]/.test(s) || /,\s*\S/.test(s) || /\s\+\s/.test(s);
    if (!hasSep) return one ? [one] : [];
    var tm = /^(\d{1,2}:\d{2})\s+/.exec(s);
    var time = tm ? tm[1] : '';
    var parts = s.split(/\s*[·•、]\s*|\s*,\s*|\s*\/\s*|\s+\+\s+/).map(function (x) { return x.trim(); }).filter(Boolean);
    if (parts.length < 2) return one ? [one] : [];
    var out = [], seen = {};
    parts.slice(0, 5).forEach(function (p, i) {
      var it = i === 0 ? (mpUpItem((time ? time + ' ' : '') + p) || mpUpLoosePart(p, cc)) : mpUpLoosePart(p, cc);
      if (!it) return;
      var key = mpUpNorm(it.name);
      if (key.length < 2 || seen[key]) return;
      seen[key] = 1;
      if (i > 0) it.t = '';             /* 시각은 줄의 첫 장소에만 */
      out.push(it);
    });
    if (out.length) return out;
    return one ? [one] : [];
  }

  /* ---- 도시 좌표(일차 도시) — 세부 장소를 못 찾을 때의 기준점 ---- */
  var MP_UP_CITY = [
    ['광저우', 23.1288, 113.2590, 'cn', ['광주', 'guangzhou', '广州']],
    ['계림', 25.2780, 110.2910, 'cn', ['구이린', 'guilin', '桂林']],
    ['양삭', 24.7780, 110.4920, 'cn', ['양숴', '양사', '양삭현', 'yangshuo', '阳朔']],
    ['상해', 31.2304, 121.4737, 'cn', ['상하이', 'shanghai', '上海']],
    ['북경', 39.9042, 116.4074, 'cn', ['베이징', 'beijing', '北京']],
    ['항주', 30.2741, 120.1551, 'cn', ['항저우', 'hangzhou', '杭州']],
    ['삼아', 18.2528, 109.5119, 'cn', ['싼야', 'sanya', '三亚']],
    ['하이커우', 20.0440, 110.1999, 'cn', ['haikou', '海口']],
    ['청도', 36.0671, 120.3826, 'cn', ['칭다오', 'qingdao', '青岛']],
    ['성도', 30.5728, 104.0668, 'cn', ['청두', 'chengdu', '成都']],
    ['중경', 29.5630, 106.5516, 'cn', ['충칭', 'chongqing', '重庆']],
    ['장가계', 29.1171, 110.4790, 'cn', ['장자제', 'zhangjiajie', '张家界']],
    ['서안', 34.3416, 108.9398, 'cn', ['시안', "xi'an", '西安']],
    ['타이베이', 25.0330, 121.5654, 'tw', ['대만', '타이페이', 'taipei', '台北']],
    ['도쿄', 35.6812, 139.7671, 'jp', ['동경', 'tokyo', '东京']],
    ['오사카', 34.6937, 135.5023, 'jp', ['osaka', '大阪']],
    ['후쿠오카', 33.5904, 130.4017, 'jp', ['fukuoka', '福冈']],
    ['하노이', 21.0278, 105.8342, 'vn', ['hanoi', '河内']],
    ['다낭', 16.0544, 108.2022, 'vn', ['danang', '岘港']]
  ];
  function mpUpCityOf(txt, cc) {    var low = String(txt || '').toLowerCase();
    if (!low.trim()) return null;
    var best = null, bs = 0;
    for (var i = 0; i < MP_UP_CITY.length; i++) {
      var row = MP_UP_CITY[i];
      if (cc && row[3] && cc !== row[3]) continue;
      var sc = 0;
      var toks = [row[0]].concat(row[4] || []);
      for (var j = 0; j < toks.length; j++) {
        var tk = String(toks[j] || '').toLowerCase();
        if (tk.length < 2) continue;
        var at = low.indexOf(tk), hits = 0;
        while (at >= 0 && hits < 5) { hits += 1; at = low.indexOf(tk, at + tk.length); }
        if (hits) sc += hits * (j === 0 ? 2 : 1);
      }
      if (sc > bs) { bs = sc; best = { n: row[0], lat: row[1], lon: row[2], c: row[3] }; }
    }
    return best;
  }
  /* 장소 이름 안에 들어 있는 도시 — 「게림 라마다호텔」은 게림 근처여야 합니다 */
  function mpUpCityIn(name, cc) {
    var low = String(name || '').toLowerCase();
    if (!low.trim()) return null;
    var best = null, bl = 0;
    for (var i = 0; i < MP_UP_CITY.length; i++) {
      var row = MP_UP_CITY[i];
      if (cc && row[3] && cc !== row[3]) continue;
      var toks = [row[0]].concat(row[4] || []);
      for (var j = 0; j < toks.length; j++) {
        var tk = String(toks[j] || '').toLowerCase();
        if (tk.length < 2 || low.indexOf(tk) < 0) continue;
        if (tk.length > bl) { bl = tk.length; best = { n: row[0], lat: row[1], lon: row[2], c: row[3] }; }
      }
    }
    return best;
  }

  /* ---- 내장 장소 사전에서 찾기 ----
     DATA.mapPlaces(108곳) + 아래 확인된 좌표(2026-12-06 OpenStreetMap/Nominatim
     조회값) + 항공 데이터의 공항 좌표를 차례로 봅니다. 여기 있는 값만 '확인된
     좌표'이고, 없는 곳은 지오코딩에 맡깁니다. */
  var MP_UP_SEED = [
    ['남해대교', 34.9442859, 127.8719606, 'attraction', 'kr'],
    ['남해각', 34.9407625, 127.8724192, 'attraction', 'kr'],
    ['보리암', 34.7521584, 127.9829959, 'attraction', 'kr'],
    ['아난티 남해', 34.7725958, 127.8546889, 'hotel', 'kr'],
    ['아난티', 34.7725958, 127.8546889, 'hotel', 'kr'],
    ['가천 다랭이마을', 34.7278191, 127.8949541, 'attraction', 'kr'],
    ['다랭이마을', 34.7278191, 127.8949541, 'attraction', 'kr'],
    ['남해 독일마을', 34.7992332, 128.0401294, 'attraction', 'kr'],
    ['독일마을', 34.7992332, 128.0401294, 'attraction', 'kr'],
    ['원예예술촌', 34.8027137, 128.0379463, 'attraction', 'kr'],
    ['지족해협 죽방렴', 34.8306737, 127.9956776, 'attraction', 'kr'],
    ['죽방렴', 34.8306737, 127.9956776, 'attraction', 'kr'],
    ['잠실역', 37.5127453, 127.0973401, 'station', 'kr'],
    ['남해읍', 34.8385470, 127.8936556, 'city', 'kr'],
    ['예원', 31.2289274, 121.4879752, 'attraction', 'cn'],
    ['동방명주', 31.2419464, 121.4952604, 'attraction', 'cn'],
    ['신천지', 31.2219311, 121.4704371, 'attraction', 'cn']
  ];
  function mpUpNorm(s) {
    return String(s || '').toLowerCase()
      .replace(/\([^)]*\)/g, ' ').replace(/[^0-9a-z가-힣]/g, '');
  }
  /* 중국어·일본어처럼 한자 이름도 사전에서 찾을 수 있게 — 한자는 남깁니다 */
  function mpUpNormCJK(s) {
    return String(s || '').toLowerCase()
      .replace(/\([^)]*\)/g, ' ').replace(/[^0-9a-z가-힣\u3040-\u30ff\u4e00-\u9fff]/g, '');
  }
  /* 이름의 군살(국제·공항·호텔 같은 일반어)을 빼고 몸통만 남깁니다 */
  function mpUpCore(s) {
    return mpUpNorm(s).replace(/(국제|공항|여객터미널|터미널|호텔|리조트|빈관|대주점|기념관|박물관|전망대|국제공항)/g, '');
  }
  function mpAirportFind(name, cc) {
    var key = mpUpNorm(name);
    if (!/\uacf5\ud56d|airport|^[a-z]{3}$/i.test(key)) return null;
    var list = DATA.airports || [], best = null, bestLen = 0, bestCC = 0;
    for (var i = 0; i < list.length; i++) {
      var a = list[i];
      if (!a) continue;
      var lat = (a.lat != null) ? Number(a.lat) : Number(a[6]);
      var lon = (a.lon != null) ? Number(a.lon) : Number(a[7]);
      if (!lat || !lon) continue;
      var acc = String(a.cc || a[4] || '').toLowerCase();
      var kws = String(a.kw || a[8] || '').split(' ').filter(function (x) { return x.length >= 2; });
      if (a[2]) kws.push(String(a[2]));
      if (a[3]) kws.push(String(a[3]));
      kws.push(a.code || a[0]);
      if (a.ap) kws.push(a.ap);
      for (var j = 0; j < kws.length; j++) {
        var kw = mpUpNorm(kws[j]);
        if (kw.length < 2 || key.indexOf(kw) < 0) continue;
        var sameCC = (cc && acc === cc) ? 1 : 0;
        if (kw.length > bestLen || (kw.length === bestLen && sameCC > bestCC)) {
          best = { lat: lat, lon: lon, k: 'airport', c: acc, n: a.name || a[1] || name };
          bestLen = kw.length;
          bestCC = sameCC;
        }
      }
    }
    return best;
  }
  function mpKnowFind(name, cc) {
    var key = mpUpNorm(name);
    if (key.length < 2) return null;
    var seeds = MP_UP_SEED, bi = -1, bl = 0;
    for (var si = 0; si < seeds.length; si++) {
      var sd = seeds[si];
      if (cc && sd[4] && sd[4] !== cc) continue;
      var sn = mpUpNorm(sd[0]);
      if (key === sn || (sn.length >= 4 && key.indexOf(sn) >= 0)) {
        if (sn.length > bl) { bl = sn.length; bi = si; }
      }
    }
    if (bi >= 0) {
      var s0 = seeds[bi];
      return { lat: s0[1], lon: s0[2], k: s0[3], c: s0[4], n: s0[0] };
    }
    var ap = mpAirportFind(name, cc);
    if (ap) return ap;
    /* 장소 사전 — 별칭(a)과 중국어·영문 이름까지 보고, 일정 국가(cc)와
       같은 나라의 곳을 고릅니다. 「광주」가 광저우인지 광주인지는 cc가 가립니다. */
    var ids = Object.keys(MP_PLACES), best = null, bestSc = 0;
    var q2 = mpUpNormCJK(name);
    for (var i = 0; i < ids.length; i++) {
      var p = MP_PLACES[ids[i]];
      if (!p || !p.n || p.custom || !p.lat) continue;
      var names = [], lg;
      for (lg in p.n) {
        if (Object.prototype.hasOwnProperty.call(p.n, lg) && p.n[lg]) names.push(p.n[lg]);
      }
      if (p.a && p.a.length) names = names.concat(p.a);
      for (var ni = 0; ni < names.length; ni++) {
        var kn = mpUpNorm(names[ni]);
        var kc = mpUpNormCJK(names[ni]);
        var sc = 0;
        if (kn.length >= 2) {
          if (key === kn) sc = 120 + kn.length;
          else if (kn.length >= 4 && (key.indexOf(kn) >= 0 || kn.indexOf(key) >= 0)) sc = 60 + kn.length;
        }
        if (!sc) {
          /* 「광저우 바이윈 국제공항」 ↔ 「광저우 바이윈공항」 — 국제·공항 같은 군살을 뺀 몸통으로 비교 */
          var core = mpUpCore(names[ni]), qcore = mpUpCore(name);
          if (core.length >= 3 && qcore.length >= 3 &&
            (qcore.indexOf(core) >= 0 || core.indexOf(qcore) >= 0)) sc = 45 + Math.min(core.length, qcore.length);
        }
        if (!sc && kc.length >= 2 && kc !== kn) {
          if (q2 === kc) sc = 100 + kc.length;
          else if (kc.length >= 3 && q2.length >= 2 && (q2.indexOf(kc) >= 0 || kc.indexOf(q2) >= 0)) sc = 50 + kc.length;
        }
        if (!sc) continue;
        if (cc && p.c) sc += (p.c === cc) ? 40 : -45;     /* 다른 나라의 동명 장소는 뒤로 */
        if (sc > bestSc) { bestSc = sc; best = p; }
      }
    }
    if (best && bestSc > 0) return best;
    return null;
  }

  /* ---- 지오코딩 (초당 1건·캐시 mta_geo_v1) --------------------------------
     Photon(OpenStreetMap 기반, CORS 허용)을 먼저 쓰고, 답이 없으면 Nominatim을
     한 번 더 시도합니다. 국가 코드가 다르면(예: 상해 일정인데 서울의 '예원')
     엉뚱한 좌표를 쓰지 않고 버립니다. */
  var MP_CCWORD = { kr: '대한민국', jp: '일본', cn: '중국', vn: '베트남', th: '태국', tw: '대만', ph: '필리핀', my: '말레이시아', sg: '싱가포르', es: '스페인', us: '미국', fr: '프랑스' };
  function mpPhoton(q, cc) {
    var url = 'https://photon.komoot.io/api/?limit=3&q=' + encodeURIComponent(q);
    return mpFetchJson(url, 3500).then(function (j) {
      if (j === null) {
        MP_GEO_FAIL += 1;
        if (MP_GEO_FAIL >= 3) MP_PHOTON_DOWN = true;   /* Photon만 잠시 건너뜁니다 */
        return { hit: null, net: false };
      }
      MP_GEO_FAIL = 0;
      var fs = (j && j.features) || [];
      if (!fs.length) return { hit: null, net: true };   /* 빈 응답 — 바로 다음 경로(Nominatim·위키)로 */
      var pick = null, any = null;
      for (var i = 0; i < fs.length; i++) {
        var f = fs[i], pr = f.properties || {}, g = f.geometry || {};
        if (!g.coordinates) continue;
        var cand = {
          lat: Number(g.coordinates[1]), lon: Number(g.coordinates[0]),
          name: pr.name || q, cc: String(pr.countrycode || '').toLowerCase(),
          display: [pr.name, pr.street, pr.city, pr.state, pr.country].filter(Boolean).join(', ')
        };
        if (!any) any = cand;
        if (!cc || cand.cc === cc) { pick = cand; break; }
      }
      return { hit: pick || null, net: true };
    });
  }
  function mpNominatim(q, cc) {
    var url = 'https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&addressdetails=1&accept-language=' +
      encodeURIComponent(state.lang || 'ko') + '&email=' + encodeURIComponent(MP_OEM) +
      '&q=' + encodeURIComponent(cc && MP_CCWORD[cc] ? q + ' ' + MP_CCWORD[cc] : q) +
      (cc ? '&countrycodes=' + encodeURIComponent(cc) : '');
    return mpFetchJson(url, 4000).then(function (j) {
      var r = (j && j[0]) ? j[0] : null;
      if (!r) return null;
      var got = (r.address && r.address.country_code) ? String(r.address.country_code).toLowerCase() : '';
      if (cc && got && got !== cc) return null;
      return { lat: Number(r.lat), lon: Number(r.lon), name: r.name || q, cc: got, display: r.display_name || '' };
    });
  }
  /* 세 번째 길: 위키백과 문서의 좌표(관광지 문서에 좌표가 붙어 있는 경우가 많습니다) */
  function mpWikiGeo(q, cc) {
    var lgs = (state.lang === 'ko') ? ['ko', 'en'] : [String(state.lang || 'en'), 'ko'];
    var i = 0;
    function next() {
      if (i >= lgs.length) return Promise.resolve(null);
      var lg = lgs[i++];
      return mpFetchJson('https://' + lg + '.wikipedia.org/w/api.php?action=query&list=search&srlimit=1&format=json&origin=*&srsearch=' +
        encodeURIComponent(q), 3000).then(function (j) {
          if (j === null) {
            MP_WIKI_FAIL += 1;
            if (MP_WIKI_FAIL >= 3) MP_GEO_DOWN = true;   /* 위키까지 막히면 정말 오프라인 */
            return null;
          }
          MP_WIKI_FAIL = 0;
          var hit = j && j.query && j.query.search && j.query.search[0];
          if (!hit) return next();
          return mpFetchJson('https://' + lg + '.wikipedia.org/w/api.php?action=query&prop=coordinates&redirects=1&format=json&origin=*&titles=' +
            encodeURIComponent(hit.title), 3000).then(function (c) {
              var pages = (c && c.query && c.query.pages) || {}, k;
              for (k in pages) {
                if (!Object.prototype.hasOwnProperty.call(pages, k)) continue;
                var v = pages[k];
                if (v && v.coordinates && v.coordinates[0]) {
                  return { lat: Number(v.coordinates[0].lat), lon: Number(v.coordinates[0].lon), name: hit.title, cc: '', display: hit.title };
                }
              }
              return next();
            });
        });
    }
    return next();
  }
  function mpGeoSearch(q, cc) {
    var key = (cc || '') + '|' + q;
    var hit = mpGeoCache()[key];
    if (hit) return Promise.resolve(hit.no ? null : hit);
    if (MP_GEO_DOWN) return Promise.resolve(null);
    var first;
    if (MP_PHOTON_DOWN) {
      first = mpWikiGeo(q, cc);              /* Photon이 막히면 위키 좌표부터 */
    } else {
      first = mpPhoton(q, cc).then(function (r) {
        if (r && r.hit) return r.hit;
        if (!r || !r.net) return mpWikiGeo(q, cc);
        return mpNominatim(q, cc).then(function (v) { return v || mpWikiGeo(q, cc); });
      });
    }
    return first.then(function (v) {
      if (!v) { mpGeoPut(key, { no: 1 }); return null; }
      mpGeoPut(key, v);
      return v;
    });
  }
  var MP_UP_Q = [];
  var MP_UP_TM = null;
  var MP_UP_DONE = null;
  var MP_GEO_FAIL = 0;      /* Photon 연속 실패 */
  var MP_WIKI_FAIL = 0;     /* 위키백과 연속 실패 */
  var MP_PHOTON_DOWN = false;
  var MP_GEO_DOWN = false;  /* 지도 서버가 막혔을 때: 남은 장소는 조용히 건너뜁니다 */
  function mpUpQueue(job) { MP_UP_Q.push(job); mpUpPump(); }
  function mpUpPump() {
    if (MP_UP_TM || !MP_UP_Q.length) {
      if (!MP_UP_Q.length && MP_UP_DONE) { var f = MP_UP_DONE; MP_UP_DONE = null; f(); }
      return;
    }
    var job = MP_UP_Q.shift();
    job.run().then(function () {
      MP_UP_TM = setTimeout(function () { MP_UP_TM = null; mpUpPump(); }, MP_GEO_DOWN ? 15 : 1100);
    }, function () {
      MP_UP_TM = setTimeout(function () { MP_UP_TM = null; mpUpPump(); }, MP_GEO_DOWN ? 15 : 1100);
    });
  }

  /* ---- 올린 일정 등록·해제 ---- */
  function mpUpRegister(rec) {
    if (!rec || !rec.places) return;
    Object.keys(rec.places).forEach(function (id) {
      var pl = rec.places[id];
      if (!pl || !pl.lat) return;              /* no coordinates yet — never invent one */
      if (!MP_PLACES[id]) MP_PLACES[id] = pl;
    });
    var it = null;
    for (var i = 0; i < MP_ITINS.length; i++) if (MP_ITINS[i].id === rec.id) it = MP_ITINS[i];
    if (!it) { it = { id: rec.id, up: true, name: rec.name, file: rec.file, days: rec.days }; MP_ITINS.push(it); }
    else { it.days = rec.days; it.name = rec.name; it.file = rec.file; }
  }
  function mpUpUnregister(rec) {
    if (!rec) return;
    Object.keys(rec.places || {}).forEach(function (id) { delete MP_PLACES[id]; });
    MP_ITINS = MP_ITINS.filter(function (x) { return x.id !== rec.id; });
  }
  function mpUpBoot() {
    mpUpWrite(mpUpList());
    mpUpList().forEach(mpUpRegister);
    if (!MP.itin && MP_ITINS.length) MP.itin = MP_ITINS[0].id;
  }

  /* ---- 일정표 글 → 일차 블록 -------------------------------------------
     같은 문서에 "DAY 1" 요약과 "DAY 1" 상세가 두 번 나오는 큐시트가 많아
     일차 번호별로 가장 알찬 블록(장소가 많은 쪽)을 고릅니다. 시간만 적힌
     줄은 다음 줄에 붙여 "06:30 잠실역 …" 한 줄로 만듭니다. */
  var MP_UP_DAYRE = /^(?:(?:DAY|Day|day)\s*[-\u2013:.]?\s*(\d{1,2})\b|(?:제\s*)?(\d{1,2})\s*일차|제\s*(\d{1,2})\s*일\b|D\s?-?(\d{1,2})\b)/;
  function mpUpBlocks(text) {
    var lines = String(text || '').split('\n').map(function (l) { return l.replace(/\s+/g, ' ').trim(); });
    var blocks = [], cur = null, pend = '';
    for (var i = 0; i < lines.length; i++) {
      var l = lines[i];
      if (!l) continue;
      var m = MP_UP_DAYRE.exec(l);
      if (m) {
        var n = parseInt(m[1] || m[2] || m[3] || m[4], 10);
        if (n >= 1 && n <= 25) {
          /* 표 모양 일정표는 줄마다 「1일차」 열이 붙습니다 — 같은 날이 잇떠르면
             같은 블록에 이어 붙이고, 다른 날부터 새 블록 */
          if (!cur || cur.n !== n) {
            cur = { n: n, items: [], date: '' };
            blocks.push(cur);
          }
          var dm = /(\d{1,2})\s*[\/\.]\s*(\d{1,2})/.exec(l);
          if (dm && !cur.date) cur.date = ('0' + dm[1]).slice(-2) + '/' + ('0' + dm[2]).slice(-2);
          pend = '';
          /* 날짜 뒤에 붙은 나머지(시간·장소)는 그날 일정으로 씁니다.
             「3일차 계림 · 양사」처럼 도시 이름만 있는 머리말은 장소가 아니라 건너뜁니다 */
          var rest = l.slice(m[0].length).replace(/^[\s:：\-–|·]+/, '').replace(/\s+/g, ' ').trim();
          if (!rest) continue;
          if (!/\d{1,2}:\d{2}/.test(rest)) {
            var rNoParen = rest.replace(/\([^()]*\)|（[^（）]*）/g, ' ').replace(/\s+/g, ' ').trim();
            var rToks = rNoParen.split(/\s*[·,\/]\s*|\s+/).filter(Boolean);
            var allCity = rToks.length > 0 && rToks.every(function (tk) {
              return MP_UP_CITY.some(function (r) { return r[0] === tk || (r[4] || []).indexOf(tk) >= 0; });
            });
            if (allCity) continue;
            if (rNoParen) rest = rNoParen;
          }
          l = rest;
        }
      }
      if (!cur) continue;
      if (cur.items.length >= 60) continue;
      /* 포함·불포함·유의사항 같은 안내 문단이 시작되면 일정 수집을 멈춥니다 */
      if (/^(?:포함\s*사항|불포함|포함|유의\s*사항|준비물|문의|취소\s*규정|여행\s*요금|상품\s*가|판매가)/.test(l)) { cur = null; continue; }
      if (/^\d{1,2}:\d{2}$/.test(l)) { pend = l; continue; }
      var l2 = l;
      var tmx = /^(\d{1,2}:\d{2})\s+/.exec(l);
      if (tmx) { pend = tmx[1]; l2 = l.slice(tmx[0].length); }
      if (pend) { l2 = pend + ' ' + l2; pend = ''; }
      cur.items.push(l2);
    }
    return blocks;
  }
  function mpUpDays(text, ex) {
    var blocks = mpUpBlocks(text);
    var byDay = {}, dates = {};
    blocks.forEach(function (b) {
      if (b.date && !dates[b.n]) dates[b.n] = b.date;
      var sc = 0;
      b.items.forEach(function (it) {
        var pi2 = mpUpItem(it);
        if (!pi2) return;
        sc += 1;
        if (pi2.t) sc += 3;
      });
      if (!byDay[b.n] || sc > byDay[b.n].score) byDay[b.n] = { n: b.n, date: b.date, items: b.items, score: sc };
    });
    Object.keys(byDay).forEach(function (k) { if (dates[k]) byDay[k].date = dates[k]; });
    var days = Object.keys(byDay).map(function (k) { return byDay[k]; }).sort(function (a, b) { return a.n - b.n; });
    days = days.filter(function (d) { return d.score > 0; });
    if (!days.length && ex && ex.itinerary && ex.itinerary.length) {
      days = ex.itinerary.map(function (d) { return { n: d.n, date: '', items: d.items || [], score: 0 }; });
    }
    return days;
  }

  /* ---- 일정표 → 일차·장소 ---- */
  function mpUpBuild(ex, res) {
    var fileName = String(res && res.name || 'itinerary');
    var base = fileName.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
    var rec = {
      v: 1, id: 'up' + Date.now().toString(36), name: base.slice(0, 60), file: fileName,
      at: new Date().toISOString(), scope: ex.scope || '', cc: 'kr',
      days: [], places: {}, miss: [], done: false
    };
    var CC = { japan: 'jp', china: 'cn', vietnam: 'vn', thailand: 'th', taiwan: 'tw', philippines: 'ph', malaysia: 'my', other: '' };
    if (ex.scope === 'outbound' && CC[ex.region] !== undefined) rec.cc = CC[ex.region] || '';
    var nameMap = {};      /* 다듬은 이름 → 장소 id */
    var pi = 0;
    var dayList = mpUpDays(res && res.text, ex);
    var itinCity = mpUpCityOf(((ex && ex.title) || '') + ' ' + ((res && res.text) || '').slice(0, 400),
      (rec.cc && rec.cc !== 'kr') ? rec.cc : '');
    if (itinCity && itinCity.c && rec.cc === 'kr' && ex.scope === 'outbound') rec.cc = itinCity.c;
    dayList.forEach(function (d, di) {
      var day = { d: d.n || (di + 1), date: d.date || '', stops: [] };
      var items = d.items || [];
      /* 이 날의 도시 — 제목과 그 날 줄에서 가장 많이 나오는 도시 */
      var dayCity = mpUpCityOf(((d.title || '') + ' ' + items.join(' ')),
        (rec.cc && rec.cc !== 'kr') ? rec.cc : '') || itinCity;
      if (dayCity) day.city = { n: dayCity.n, lat: dayCity.lat, lon: dayCity.lon };
      for (var i = 0; i < items.length; i++) {
        var its = mpUpItems(items[i], rec.cc);
        for (var ii = 0; ii < its.length; ii++) {
        var it = its[ii];
        if (!it) continue;
        var key = mpUpNorm(it.name) + '|' + it.k;
        var prev = day.stops.length ? day.stops[day.stops.length - 1] : null;
        if (prev && prev.name === it.name) { if (!prev.t && it.t) prev.t = it.t; continue; }
        if (prev && mpUpNorm(prev.name) === mpUpNorm(it.name)) { if (!prev.t && it.t) prev.t = it.t; continue; }
        var known = mpKnowFind(it.name, rec.cc);
        var dkey = (known && known.id) ? '@dict|' + known.id : '';
        var pid = nameMap[mpUpNorm(it.name)] || (dkey ? nameMap[dkey] : '');
        if (!pid) {
          pid = rec.id + '-' + (++pi);
          nameMap[mpUpNorm(it.name)] = pid;
          if (dkey) nameMap[dkey] = pid;    /* 사전에서 같은 곳으로 풀린 다른 이름은 한 핀 */
          var pl = {
            id: pid, q: it.name, k: it.k, c: rec.cc || 'kr', lat: 0, lon: 0, custom: true,
            n: { ko: it.name, en: it.name, zh: it.name, ja: it.name, ru: it.name, es: it.name, vi: it.name }
          };
          if (dayCity) pl.anc = [dayCity.lat, dayCity.lon];       /* 못 찾으면 이 도시 위치로(근사) */
          if (known) {
            pl.lat = known.lat; pl.lon = known.lon; pl.k = it.k === 'attraction' ? (known.k || it.k) : it.k;
            pl.src = 'dict';
            if (known.n && typeof known.n === 'object') pl.n = known.n;
            else if (known.n || known.name) {
              var nmv = String(known.n || known.name);
              pl.n = { ko: it.name, en: nmv, zh: it.name, ja: it.name, ru: it.name, es: it.name, vi: it.name };
            }
          } else {
            pl.src = 'pend';
            rec.miss.push({ id: pid, name: it.name, k: it.k, d: day.d, tries: [it.name] });
          }
          rec.places[pid] = pl;
        }
        if (!rec.places[pid].lat) {
          rec.places[pid].src = rec.places[pid].src || 'pend';
          if (dayCity && !rec.places[pid].anc) rec.places[pid].anc = [dayCity.lat, dayCity.lon];
        }
        if (prev && prev.p === pid) { if (!prev.t && it.t) prev.t = it.t; continue; }
        day.stops.push({ p: pid, t: it.t, name: it.name });
        }
      }
      day.stops = mpUpDedupe(day.stops);
      /* 같은 자리(0.4km 이내)에 연달아 붙은 정류장은 하나로 — 공항 T1/T2나
         한 건물을 다르게 부른 두 이름이 두 핀이 되지 않게 */
      (function () {
        var kept = [];
        day.stops.forEach(function (st) {
          var pl = rec.places[st.p], pv = kept.length ? rec.places[kept[kept.length - 1].p] : null;
          if (pl && pv && pl.lat && pv.lat && pl.k === pv.k && mpHav(pl, pv) < 0.4) {
            if (!kept[kept.length - 1].t && st.t) kept[kept.length - 1].t = st.t;
            return;
          }
          kept.push(st);
        });
        day.stops = kept;
      })();
      if (day.stops.length) rec.days.push(day);
    });
    /* 다른 도시 좌표가 붙은 곳은 걷어냅니다 — 「광저우 일정」에 계림 좌표가 붙어
       구간 거리가 수천 km로 부풀던 문제(2026-12-18) */
    rec.days.forEach(function (day) {
      if (!day.city) return;
      var anchor = { lat: day.city.lat, lon: day.city.lon };
      day.stops.forEach(function (st) {
        var pl = rec.places[st.p];
        if (!pl || !pl.lat) return;
        if (pl.src === 'dict') return;    /* 사전에서 온 좌표는 믿습니다 */
        /* 이름에 도시가 있으면 그 도시를 기준으로(「게림 라마다호텔」), 없으면 그날 도시 */
        var own = mpUpCityIn(pl.q, rec.cc);
        var ref = own ? { lat: own.lat, lon: own.lon } : anchor;
        var lim = own ? 220 : 500;
        if (mpHav(ref, pl) <= lim) return;
        pl.lat = 0; pl.lon = 0; pl.src = 'pend'; pl.far = 1;
        pl.anc = [ref.lat, ref.lon];
        if (!rec.miss.some(function (m) { return m.id === pl.id; })) {
          rec.miss.push({ id: pl.id, name: pl.q, k: pl.k, d: day.d, tries: [pl.q] });
        }
      });
    });
    /* 숙소가 다음 날 출발점이 되도록: 앞 날의 마지막 숙소를 다음 날 첫 정류장으로 */
    for (var dj = 1; dj < rec.days.length; dj++) {
      var prevD = rec.days[dj - 1], curD = rec.days[dj], hStop = null;
      for (var sj = prevD.stops.length - 1; sj >= 0; sj--) {
        var hp = rec.places[prevD.stops[sj].p];
        if (hp && hp.k === 'hotel') { hStop = prevD.stops[sj]; break; }
      }
      if (!hStop) continue;
      if (curD.stops[0] && curD.stops[0].p === hStop.p) continue;
      curD.stops.unshift({ p: hStop.p, t: '', name: hStop.name });
    }
    return rec;
  }
  function mpUpDedupe(stops) {
    var out = [];
    stops.forEach(function (s) {
      var k = mpUpNorm(s.name), at = -1;
      for (var i = 0; i < out.length; i++) {
        var o = mpUpNorm(out[i].name);
        if (o === k || (Math.min(o.length, k.length) >= 3 && (o.indexOf(k) >= 0 || k.indexOf(o) >= 0))) { at = i; break; }
      }
      if (at < 0) { out.push(s); return; }
      if (s.k === 'hotel' && at < out.length - 1) { out.splice(at, 1); out.push(s); }
      else if (out[at].name.length < s.name.length) out[at] = s;   /* keep the fuller name */
    });
    return out;
  }
  function mpUpCount(rec) {
    var n = 0;
    Object.keys(rec.places || {}).forEach(function (id) { if (rec.places[id].lat) n++; });
    return n;
  }
  function mpUpResolve(rec, miss, place) {
    var p = rec.places[miss.id];
    if (!p || !place) return false;
    /* 네트워크에서 온 좌표도 이름 속 도시·그날 도시에서 너무 멀면 버립니다 */
    var own = mpUpCityIn(p.q, rec.cc);
    var ref = own ? { lat: own.lat, lon: own.lon } : (p.anc ? { lat: p.anc[0], lon: p.anc[1] } : null);
    if (ref && mpHav(ref, { lat: place.lat, lon: place.lon }) > (own ? 220 : 500)) return false;
    p.lat = place.lat; p.lon = place.lon; p.src = 'osm';
    mpUpRegister(rec);
    return true;
  }
  function mpUpGeoRun(rec) {
    var pend = (rec.miss || []).filter(function (m) { return rec.places[m.id] && !rec.places[m.id].lat; });
    if (!pend.length) { rec.done = true; mpUpPersist(rec); return; }
    MP_UP_ST.n = pend.length; MP_UP_ST.i = 0;
    var left = pend.length, t0 = Date.now(), netFail = 0;
    rec.geoDown = false;
    /* 마무리: 네트워크로 실패한 곳이 많으면 '지도 서버 연결 실패' 안내를 남깁니다 */
    function upFinish() {
      if (netFail >= 2 || MP_GEO_DOWN) rec.geoDown = true;
      mpUpCityAnchor(rec);          /* 끝까지 못 찾은 곳은 그 날 도시 자리(근사)로 */
      rec.done = true;
      mpUpPersist(rec);
      mpUpStOk(rec);
    }
    pend.forEach(function (m) {
      mpUpQueue({
        run: function () {
          if (MP_GEO_DOWN || Date.now() - t0 > 35000) {
            /* 서버가 막혔거나 45초를 넘기면 기다리게 하지 않고 나머지를 건너뜁니다 */
            rec.geoDown = true;
            left -= 1;
            MP_UP_ST.i = MP_UP_ST.n - left + 1;
            if (!left) upFinish();
            return Promise.resolve();
          }
          MP_UP_ST.i = MP_UP_ST.n - left + 1;
          mpUpSetSt(t('up.geo', { i: MP_UP_ST.i, n: MP_UP_ST.n }), 'run');
          var tries = [m.name];
          var toks = m.name.split(' ').filter(Boolean);
          if (toks.length > 1) tries.push(toks[toks.length - 1]);
          var tl = mpUpTail(m.name);
          if (tl && tries.indexOf(tl) < 0) tries.push(tl);
          tries = tries.slice(0, 2);
          var idx = 0;
          function att() {
            if (idx >= tries.length) {
              left--; mpUpPersist(rec); mpUpRepaint(rec);
              if (!left) upFinish();
              return Promise.resolve();
            }
            var q = tries[idx++];
            return mpGeoSearch(q, rec.cc).then(function (hit) {
              if (hit && mpUpResolve(rec, m, hit)) {
                left--; mpUpPersist(rec); mpUpRepaint(rec);
                if (!left) upFinish();
                return null;
              }
              if (hit) return att();      /* 엉뚱한 곳이면 다른 이름으로 한 번 더 */
              if (MP_GEO_FAIL > 0) netFail += 1;
              return att();
            });
          }
          return att();
        }
      });
    });
  }
  function mpUpStOk(rec) {
    var n = mpUpCount(rec);
    mpUpSetSt(t('up.ok', { name: rec.file, d: rec.days.length, n: n }), n ? 'ok' : 'err');
    if (!n) mpUpSetSt(t('up.noPlace'), 'err');
    mpUpRepaint(rec);
  }
  /* 지오코딩까지 실패한 곳 — 그 날 도시 위치에 옅은 '근사 핀'으로만 표시합니다.
     좌표를 지어내지 않으려고 한 곳에 몰지 않고 조금씩 엇갈려 놓습니다. */
  function mpUpCityAnchor(rec) {
    var n = 0;
    Object.keys(rec.places || {}).forEach(function (id) {
      var pl = rec.places[id];
      if (!pl || pl.lat || !pl.anc) return;
      pl.lat = pl.anc[0] + ((n % 5) - 2) * 0.0022;
      pl.lon = pl.anc[1] + ((n % 3) - 1) * 0.0022;
      pl.src = 'city'; pl.approx = true;
      n += 1;
    });
    return n;
  }
  function mpUpPersist(rec) {
    var list = mpUpList(), found = false;
    /* 같은 파일을 다시 올리면 예전 기록을 지우고 새로 남깁니다 */
    for (var k = list.length - 1; k >= 0; k--) {
      if (list[k].id !== rec.id && rec.file && list[k].file === rec.file) {
        mpUpUnregister(list[k]);
        list.splice(k, 1);
      }
    }
    for (var i = 0; i < list.length; i++) if (list[i].id === rec.id) { list[i] = rec; found = true; }
    if (!found) list.unshift(rec);
    while (list.length > 6) list.pop();
    mpUpWrite(list);
    mpUpRegister(rec);
  }
  function mpUpRepaint(rec) {
    mpUpToastSt();
    if (MP.itin !== rec.id) return;
    var legs = $('#mpLegs'), sums = $('#mpSums'), cap = $('#mpCap'), miss = $('#mpMiss');
    if (legs) legs.innerHTML = mpLegsHTML();
    if (sums) sums.innerHTML = mpSumsHTML();
    if (cap) cap.innerHTML = mpCapText();
    if (miss) miss.innerHTML = mpMissHTML(mpItinOf(MP.itin));
    MP_VIEW = null;              /* 새로 찾은 장소까지 보이도록 지도를 다시 맞춥니다 */
    mpGeo(); mpPaint();
  }

  /* ---- 파일 읽기 ---- */
  function mpUpFile(file) {
    if (!file) return;
    var nm = file.name || 'itinerary';
    MP_UP_ST.file = nm;                       /* 고른 파일명을 먼저 보여 줍니다 */
    if (!window.MTA_PARSE) { mpUpSetSt(t('up.fail'), 'err'); return; }
    var ext = (nm.split('.').pop() || '').toLowerCase();
    if (ext === 'xls' || ext === 'doc' || ext === 'ppt') { mpUpSetSt(t('up.legacy'), 'err'); return; }
    if (file.size > 10 * 1024 * 1024) { mpUpSetSt(t('up.big'), 'err'); return; }
    MP_UP_ST.busy = true;
    mpUpSetSt(t('up.reading', { name: nm }), 'run');
    window.MTA_PARSE.readFile(file).then(function (res) {
      var ex;
      try { ex = window.MTA_PARSE.extract(res.text); }
      catch (e) { MP_UP_ST.busy = false; mpUpSetSt(t('up.fail'), 'err'); return; }
      var rec = mpUpBuild(ex, res);
      if (!rec.days.length) {
        MP_UP_ST.busy = false;
        mpUpSetSt(t('up.fail'), 'err');
        return;
      }
      mpUpPersist(rec);
      MP_UP_ST.busy = false;
      MP.itin = rec.id; MP.day = 0; MP_VIEW = null;
      mpRepaintAll();
      mpUpSetSt(t('up.ok', { name: nm, d: rec.days.length, n: mpUpCount(rec) }), 'ok');
      mpUpGeoRun(rec);
    }).catch(function (err) {
      MP_UP_ST.busy = false;
      var code = (err && err.code) || '';
      mpUpSetSt(code === 'tooBig' ? t('up.big') : code === 'xls' ? t('up.xls')
        : code === 'type' ? t('up.type') : t('up.fail'), 'err');
    });
  }
  function mpUpSample() {
    var list = DATA.samples || [], best = null, bestN = -1;
    if (!window.MTA_PARSE) return;
    /* 장소가 가장 많이 잡히는 샘플을 씁니다 */
    for (var i = 0; i < list.length; i++) {
      var ex0 = window.MTA_PARSE.extract(list[i].text);
      var r0 = mpUpBuild(ex0, { name: (list[i].id || 'sample') + '.txt' });
      var n2 = 0, kor = 0;
      r0.days.forEach(function (d) {
        d.stops.forEach(function (st2) {
          if (/[가-힣]/.test(st2.name)) kor += 1;
          n2 += 1;
        });
      });
      var sc2 = kor * 10 + n2;      /* 한국어 장소가 많은 샘플을 먼저 */
      if (sc2 > bestN) { bestN = sc2; best = r0; }
    }
    if (!best) return;
    var rec = best;
    rec.name = t('up.sample');
    rec.file = t('up.sample');
    if (!rec.days.length) { mpUpSetSt(t('up.fail'), 'err'); return; }
    mpUpPersist(rec);
    MP.itin = rec.id; MP.day = 0; MP_VIEW = null;
    mpRepaintAll();
    mpUpStOk(rec);
    mpUpGeoRun(rec);
  }
  function mpUpDelete(id) {
    var rec = mpUpGet(id);
    mpUpUnregister(rec);
    var list = mpUpList().filter(function (x) { return x.id !== id; });
    mpUpWrite(list);
    if (MP.itin === id) { MP.itin = MP_ITINS.length ? MP_ITINS[0].id : ''; MP.day = 0; MP_VIEW = null; }
    mpRepaintAll();
    toast(t('up.delOk'));
  }
  function mpUpRetry(id) {
    var rec = mpUpGet(id);
    if (!rec) return;
    rec.done = false;
    mpUpGeoRun(rec);
  }

  /* =====================================================================
     🗂 올린 상품 지도 (2026-12-21)
     ---------------------------------------------------------------------
     ① 상품 상세 하단 「지도에서 동선 보기」 → /map.html?tour=CODE
        방금 보던 그 상품 1개의 동선만 연다. (기본 상품으로 바뀌지 않음)
     ② 메뉴·푸터 「여행 지도 · 동선」 → /map.html (쿼리 없음)
        「올린 상품 지도 채널」 — Supabase products 에 올린 상품을 모아
        지도 위에서 고르고 본다.
     두 경로의 상태는 분리한다. 채널에서 고른 상품은 mta_map_channel_v1
     에만 저장하고, ?tour= 딥링크는 그 저장소를 읽지도 쓰지도 않는다.
     ===================================================================== */
  var MP_SB = {
    url: 'https://bbrdnbmhdpkxvzoqtbjs.supabase.co',
    key: 'sb_publishable_KRQt77DpmURpjOVdbA8Qpg_plVaDsHT'
  };
  var MP_CH_KEY = 'mta_map_channel_v1';
  var MP_TOUR_PAY = 'mta_map_tour_payload_v1:';
  var MP_PROD = { mode: 'channel', code: '', list: null, busy: false, cbs: [], err: '', cur: null, recs: {} };
  var MP_REGION_KO = {
    china: '중국', japan: '일본', vietnam: '베트남', thailand: '태국', taiwan: '대만', philippines: '필리핀',
    indonesia: '인도네시아', malaysia: '말레이시아·싱가포르', europe: '유럽', america: '미주', oceania: '대양주',
    africa: '아프리카', kenya: '케냐·탄자니아', cruise: '크루즈', world: '세계일주', russia: '러시아',
    centralasia: '중앙아시아', inbound: '인바운드', korea: '국내', jeju: '제주', seoul: '서울',
    busan: '부산', jeonju: '전주', gangwon: '강원', golf: '골프'
  };
  var MP_REGION_CC = {
    china: 'cn', japan: 'jp', vietnam: 'vn', thailand: 'th', taiwan: 'tw', philippines: 'ph',
    indonesia: 'id', malaysia: 'my', russia: 'ru', korea: 'kr', jeju: 'kr', seoul: 'kr',
    busan: 'kr', jeonju: 'kr', gangwon: 'kr', inbound: 'kr', golf: 'kr'
  };
  var MP_KR_REGIONS = { korea: 1, jeju: 1, seoul: 1, busan: 1, jeonju: 1, gangwon: 1, inbound: 1, golf: 1 };

  /* 도시 좌표 사전 — 일차 도시를 찾고, 세부 장소 좌표를 못 찾을 때 기준점으로 씁니다 */
  var MP_TOUR_CITY = [
    /* 한국 */
    ['서울', 37.5665, 126.9780, 'kr', ['서울특별시', 'seoul']],
    ['인천', 37.4563, 126.7052, 'kr', ['인천광역시', 'incheon']],
    ['김포', 37.6153, 126.7159, 'kr', ['김포시']],
    ['제주', 33.4996, 126.5312, 'kr', ['제주도', 'jeju']],
    ['서귀포', 33.2541, 126.5601, 'kr', ['서귀포시']],
    ['부산', 35.1796, 129.0756, 'kr', ['부산광역시', 'busan']],
    ['경주', 35.8562, 129.2247, 'kr', ['gyeongju']],
    ['포항', 36.0190, 129.3435, 'kr', ['pohang']],
    ['안동', 36.5684, 128.7294, 'kr', ['andong']],
    ['강릉', 37.7519, 128.8761, 'kr', ['gangneung']],
    ['속초', 38.2070, 128.5918, 'kr', ['sokcho']],
    ['설악', 38.1197, 128.4655, 'kr', ['설악산', 'seorak']],
    ['양양', 38.0754, 128.6190, 'kr', ['yangyang']],
    ['여수', 34.7604, 127.6622, 'kr', ['yeosu']],
    ['순천', 34.9506, 127.4872, 'kr', ['순천만']],
    ['전주', 35.8242, 127.1480, 'kr', ['jeonju']],
    ['담양', 35.3214, 126.9882, 'kr', ['damyang']],
    ['남원', 35.4138, 127.3855, 'kr', ['namwon']],
    ['울릉도', 37.4844, 130.9057, 'kr', ['울릉']],
    ['독도', 37.2427, 131.8689, 'kr', []],
    ['묵호', 37.5580, 129.1160, 'kr', ['묵호항']],
    ['평창', 37.3705, 128.3904, 'kr', ['용평']],
    ['원주', 37.3422, 127.9202, 'kr', ['wonju']],
    ['정선', 37.3806, 128.6608, 'kr', ['하이원']],
    ['태안', 36.7456, 126.2980, 'kr', ['taean']],
    ['통영', 34.8544, 128.4331, 'kr', ['tongyeong']],
    ['남해', 34.8376, 127.8924, 'kr', ['namhae']],
    ['군산', 35.9676, 126.7369, 'kr', ['gunsan']],
    ['광주', 35.1595, 126.8526, 'kr', ['광주광역시']],
    ['대구', 35.8714, 128.6014, 'kr', ['daegu']],
    ['대전', 36.3504, 127.3845, 'kr', ['daejeon']],
    /* 일본 */
    ['도쿄', 35.6762, 139.6503, 'jp', ['동경', 'tokyo']],
    ['하코네', 35.2324, 139.1069, 'jp', ['hakone']],
    ['교토', 35.0116, 135.7681, 'jp', ['kyoto']],
    ['오사카', 34.6937, 135.5023, 'jp', ['osaka']],
    ['나라', 34.6851, 135.8048, 'jp', ['nara']],
    ['히로시마', 34.3853, 132.4553, 'jp', ['hiroshima']],
    ['미야지마', 34.2960, 132.3197, 'jp', ['miyajima']],
    ['벳푸', 33.2846, 131.4910, 'jp', ['beppu']],
    ['후쿠오카', 33.5902, 130.4017, 'jp', ['fukuoka']],
    ['유후인', 33.2635, 131.3500, 'jp', ['yufuin']],
    ['구마모토', 32.8031, 130.7079, 'jp', ['kumamoto']],
    ['가고시마', 31.5966, 130.5571, 'jp', ['kagoshima']],
    ['삿포로', 43.0618, 141.3545, 'jp', ['sapporo']],
    ['홋카이도', 43.2203, 142.8635, 'jp', ['hokkaido']],
    ['오키나와', 26.3344, 127.8056, 'jp', ['okinawa', '나하']],
    ['나가사키', 32.7503, 129.8777, 'jp', ['nagasaki']],
    ['사세보', 33.1586, 129.7221, 'jp', ['sasebo']],
    ['마쓰야마', 33.8391, 132.7657, 'jp', ['matsuyama']],
    /* 중국 */
    ['귀양', 26.6470, 106.6302, 'cn', ['구이양', 'guiyang', '贵阳']],
    ['리보', 25.4118, 107.8745, 'cn', ['리보현', 'libo', '荔波']],
    ['천호묘채', 26.4955, 108.1702, 'cn', ['서강천호묘채', '천호묘', '西江千户苗寨', 'xijiang']],
    ['칭옌고진', 26.3315, 106.6860, 'cn', ['칭옌', '青岩', '청암고진']],
    ['우루무치', 43.8256, 87.6168, 'cn', ['위구르', 'urumqi', '乌鲁木齐']],
    ['투루판', 42.9513, 89.1895, 'cn', ['turpan', '吐鲁番']],
    ['돈황', 40.1421, 94.6619, 'cn', ['둔황', 'dunhuang', '敦煌']],
    ['류위안', 40.5260, 95.8000, 'cn', ['유원', 'liuyuan']],
    ['청두', 30.5728, 104.0668, 'cn', ['성도', 'chengdu', '成都']],
    ['충칭', 29.5630, 106.5516, 'cn', ['중경', 'chongqing', '重庆']],
    ['베이징', 39.9042, 116.4074, 'cn', ['북경', 'beijing', '北京']],
    ['상하이', 31.2304, 121.4737, 'cn', ['상해', 'shanghai', '上海']],
    ['장가계', 29.1171, 110.4790, 'cn', ['장자제', 'zhangjiajie', '张家界']],
    ['서안', 34.3416, 108.9398, 'cn', ['시안', "xi'an", '西安']],
    ['광저우', 23.1288, 113.2590, 'cn', ['광주', 'guangzhou', '广州']],
    ['계림', 25.2780, 110.2910, 'cn', ['구이린', 'guilin', '桂林']],
    ['양삭', 24.7780, 110.4920, 'cn', ['양숴', 'yangshuo', '阳朔']],
    ['하이커우', 20.0440, 110.1999, 'cn', ['haikou', '海口']],
    ['삼아', 18.2528, 109.5119, 'cn', ['싼야', 'sanya', '三亚']],
    ['항주', 30.2741, 120.1551, 'cn', ['항저우', 'hangzhou', '杭州']],
    ['소주', 31.2989, 120.5853, 'cn', ['쑤저우', 'suzhou', '苏州']],
    ['남경', 32.0603, 118.7969, 'cn', ['난징', 'nanjing', '南京']],
    ['청도', 36.0671, 120.3826, 'cn', ['칭다오', 'qingdao', '青岛']],
    ['위해', 37.5131, 122.1204, 'cn', ['웨이하이', 'weihai', '威海']],
    ['연태', 37.4638, 121.4479, 'cn', ['옌타이', 'yantai', '烟台']],
    ['봉래', 37.8114, 120.7590, 'cn', ['펑라이', 'penglai', '蓬莱']],
    ['대련', 38.9140, 121.6147, 'cn', ['다롄', 'dalian', '大连']],
    ['석도', 36.8700, 122.4300, 'cn', ['스다오', 'shidao']],
    ['산동', 36.3000, 120.0000, 'cn', ['산둥', 'shandong', '山东']],
    ['천목온천', 37.3200, 122.0900, 'cn', ['톈무', '산동 온천']],
    ['신호산', 37.4200, 122.1000, 'cn', ['신호산 관광지']],
    ['화하성', 37.4000, 122.0500, 'cn', ['화하성 풍경구']],
    ['선고정', 37.3600, 122.0000, 'cn', ['선고정 마을']],
    /* 대만 */
    ['타이베이', 25.0330, 121.5654, 'tw', ['타이페이', '대만', 'taipei', '台北']],
    ['지우펀', 25.1096, 121.8450, 'tw', ['주펀', 'jiufen']],
    ['화롄', 23.9910, 121.6110, 'tw', ['화련', 'hualien']],
    ['가오슝', 22.6273, 120.3014, 'tw', ['까오슝', 'kaohsiung']],
    ['타이난', 22.9999, 120.2270, 'tw', ['tainan']],
    ['일월담', 23.8580, 120.9160, 'tw', ['선일월담', '썬문']],
    /* 동남아 */
    ['방콕', 13.7563, 100.5018, 'th', ['bangkok', '방꼭']],
    ['아유타야', 14.3532, 100.5689, 'th', ['ayutthaya']],
    ['치앙마이', 18.7883, 98.9853, 'th', ['chiang mai']],
    ['치앙라이', 19.9105, 99.8406, 'th', ['chiang rai']],
    ['푸켓', 7.8804, 98.3923, 'th', ['phuket']],
    ['피피섬', 7.7407, 98.7784, 'th', ['피피']],
    ['마닐라', 14.5995, 120.9842, 'ph', ['manila']],
    ['보홀', 9.8500, 124.1435, 'ph', ['bohol']],
    ['세부', 10.3157, 123.8854, 'ph', ['cebu']],
    ['팔라완', 9.8349, 118.7384, 'ph', ['palawan']],
    ['엘니도', 11.2027, 119.3957, 'ph', ['elnido']],
    ['자카르타', -6.2088, 106.8456, 'id', ['jakarta']],
    ['족자카르타', -7.7956, 110.3695, 'id', ['족자', 'jogja', 'yogyakarta']],
    ['보로부두르', -7.6079, 110.2038, 'id', ['borobudur']],
    ['프람바난', -7.7520, 110.4914, 'id', ['prambanan']],
    ['발리', -8.3405, 115.0920, 'id', ['bali']],
    ['롬복', -8.6500, 116.3249, 'id', ['lombok']],
    ['쿠알라룸푸르', 3.1390, 101.6869, 'my', ['KL', 'kuala lumpur']],
    ['말라카', 2.1896, 102.2501, 'my', ['melaka', 'malacca']],
    ['페낭', 5.4141, 100.3288, 'my', ['penang']],
    ['싱가포르', 1.3521, 103.8198, 'sg', ['singapore', '창이']],
    ['하노이', 21.0278, 105.8342, 'vn', ['hanoi']],
    ['하롱베이', 20.9101, 107.1839, 'vn', ['하롱', 'halong']],
    ['다낭', 16.0544, 108.2022, 'vn', ['danang']],
    ['호이안', 15.8801, 108.3380, 'vn', ['hoian']],
    ['달랏', 11.9404, 108.4583, 'vn', ['달랏', 'dalat']],
    ['호치민', 10.8231, 106.6297, 'vn', ['사이공', 'ho chi minh', '호찌민']],
    ['나트랑', 12.2388, 109.1967, 'vn', ['냐짱', 'nhatrang']],
    ['사파', 22.3364, 103.8438, 'vn', ['sapa']],
    ['푸꾸옥', 10.2899, 103.9840, 'vn', ['phuquoc']],
    /* 유럽 */
    ['파리', 48.8566, 2.3522, 'fr', ['paris', '샤를드골']],
    ['니스', 43.7102, 7.2620, 'fr', ['nice']],
    ['프로방스', 43.5000, 5.4000, 'fr', ['provence']],
    ['마르세유', 43.2965, 5.3698, 'fr', ['marseille']],
    ['루체른', 47.0502, 8.3093, 'ch', ['luzern', 'lucerne']],
    ['인터라켄', 46.6863, 7.8632, 'ch', ['interlaken']],
    ['베네치아', 45.4408, 12.3155, 'it', ['베니스', 'venice']],
    ['피렌체', 43.7696, 11.2558, 'it', ['피렌쩨', 'florence']],
    ['로마', 41.9028, 12.4964, 'it', ['rome']],
    ['밀라노', 45.4642, 9.1900, 'it', ['milan']],
    ['사보나', 44.3075, 8.4810, 'it', ['savona']],
    ['제노아', 44.4056, 8.9463, 'it', ['제노바', 'genoa']],
    ['나폴리', 40.8518, 14.2681, 'it', ['napoli', 'naples']],
    ['소렌토', 40.6263, 14.3758, 'it', ['sorrento']],
    ['타오르미나', 37.8516, 15.2853, 'it', ['taormina']],
    ['팔레르모', 38.1157, 13.3615, 'it', ['palermo']],
    ['메시나', 38.1938, 15.5540, 'it', ['messina']],
    ['라스페치아', 44.1025, 9.8241, 'it', ['la spezia']],
    ['리보르노', 43.5485, 10.3106, 'it', ['livorno']],
    ['라클레트', 42.9760, 10.5520, 'it', ['라굴레티', '라굴레티']],
    ['리스본', 38.7223, -9.1393, 'pt', ['lisbon', '리스보아']],
    ['신트라', 38.8029, -9.3942, 'pt', ['sintra']],
    ['포르투', 41.1579, -8.6291, 'pt', ['porto']],
    ['세비야', 37.3891, -5.9845, 'es', ['seville']],
    ['그라나다', 37.1773, -3.5986, 'es', ['granada']],
    ['마드리드', 40.4168, -3.7038, 'es', ['madrid']],
    ['바르셀로나', 41.3874, 2.1686, 'es', ['barcelona']],
    ['마요르카', 39.5696, 2.6502, 'es', ['팔마', 'mallorca']],
    ['이비자', 38.9067, 1.4206, 'es', ['ibiza']],
    ['프라하', 50.0755, 14.4378, 'cz', ['prague']],
    ['빈', 48.2082, 16.3738, 'at', ['비엔나', '비엔', 'vienna']],
    ['할슈타트', 47.5622, 13.6493, 'at', ['hallstatt']],
    ['부다페스트', 47.4979, 19.0402, 'hu', ['budapest']],
    ['자그레브', 45.8150, 15.9819, 'hr', ['zagreb']],
    ['플리트비체', 44.8654, 15.5820, 'hr', ['plitvice']],
    ['두브로브니크', 42.6507, 18.0944, 'hr', ['dubrovnik']],
    ['코펜하겐', 55.6761, 12.5683, 'dk', ['copenhagen']],
    ['오슬로', 59.9139, 10.7522, 'no', ['oslo']],
    ['베르겐', 60.3913, 5.3221, 'no', ['bergen']],
    ['스톡홀름', 59.3293, 18.0686, 'se', ['stockholm']],
    ['헬싱키', 60.1699, 24.9384, 'fi', ['helsinki']],
    ['이스탄불', 41.0082, 28.9784, 'tr', ['istanbul']],
    ['카파도키아', 38.6431, 34.8289, 'tr', ['카파도키아', 'cappadocia']],
    ['콘야', 37.8747, 32.4932, 'tr', ['konya']],
    ['파묵칼레', 37.9204, 29.1206, 'tr', ['pamukkale']],
    ['에페소', 37.9395, 27.3410, 'tr', ['ephesus']],
    ['안탈리아', 36.8969, 30.7133, 'tr', ['antalya']],
    ['함부르크', 53.5511, 9.9937, 'de', ['hamburg']],
    ['킬', 54.3233, 10.1228, 'de', ['kiel']],
    ['해레쉴트', 62.1000, 6.8000, 'no', ['hellesylt']],
    ['게이랑에르', 62.1000, 7.2060, 'no', ['geiranger']],
    ['알레순드', 62.4722, 6.1495, 'no', ['alesund']],
    ['플롬', 61.3000, 7.0900, 'no', ['flam']],
    ['미코노스', 37.4467, 25.3289, 'gr', ['mykonos']],
    ['산토리니', 36.3932, 25.4615, 'gr', ['santorini']],
    ['마르마리스', 36.8550, 28.2740, 'tr', ['marmaris']],
    ['발레타', 35.8989, 14.5146, 'mt', ['valletta']],
    /* 미주·중동 */
    ['뉴욕', 40.7128, -74.0060, 'us', ['new york', 'JFK']],
    ['워싱턴', 38.9072, -77.0369, 'us', ['washington']],
    ['라스베이거스', 36.1699, -115.1398, 'us', ['라스', 'las vegas']],
    ['그랜드캐년', 36.1069, -112.1129, 'us', ['그랜드캐니언']],
    ['로스앤젤레스', 34.0522, -118.2437, 'us', ['LA', 'los angeles']],
    ['샌프란시스코', 37.7749, -122.4194, 'us', ['san francisco']],
    ['시애틀', 47.6062, -122.3321, 'us', ['seattle']],
    ['주노', 58.3019, -134.4197, 'us', ['juneau']],
    ['스캐그웨이', 59.4583, -135.3139, 'us', ['skagway']],
    ['캐치칸', 55.3422, -131.6461, 'us', ['ketchikan']],
    ['빅토리아', 48.4284, -123.3656, 'ca', ['victoria']],
    ['싯카', 57.0531, -135.3300, 'us', ['sitka']],
    ['엔디콧 암', 57.0500, -135.3300, 'us', ['endicott']],
    ['페이지', 36.9147, -111.4558, 'us', ['page']],
    ['카탈리나', 33.3879, -118.4158, 'us', ['catalina']],
    ['엔세나다', 31.8667, -116.6000, 'mx', ['ensenada']],
    ['마이애미', 25.7617, -80.1918, 'us', ['miami']],
    ['밴쿠버', 49.2827, -123.1207, 'ca', ['vancouver']],
    ['밴프', 51.1784, -115.5708, 'ca', ['banff']],
    ['토론토', 43.6532, -79.3832, 'ca', ['toronto']],
    ['나이아가라', 43.0896, -79.0849, 'ca', ['niagara']],
    ['몬트리올', 45.5017, -73.5673, 'ca', ['montreal']],
    ['퀘벡시티', 46.8139, -71.2080, 'ca', ['퀘벡', 'quebec']],
    ['두바이', 25.2048, 55.2708, 'ae', ['dubai']],
    /* 오세아니아 */
    ['시드니', -33.8688, 151.2093, 'au', ['sydney']],
    ['블루마운틴', -33.7120, 150.3120, 'au', ['blue mountains']],
    ['케언즈', -16.9186, 145.7781, 'au', ['cairns']],
    ['그레이트배리어리프', -18.2871, 147.6992, 'au', ['대보초']],
    ['울루루', -25.3444, 131.0369, 'au', ['uluru']],
    ['멜버른', -37.8136, 144.9631, 'au', ['melbourne']],
    ['그레이트오션로드', -38.6800, 143.4000, 'au', ['great ocean road']],
    ['오클랜드', -36.8485, 174.7633, 'nz', ['auckland']],
    ['로토루아', -38.1368, 176.2497, 'nz', ['rotorua']],
    ['퀸스타운', -45.0312, 168.6626, 'nz', ['queenstown']],
    ['밀포드사운드', -44.6414, 167.8974, 'nz', ['milford sound']],
    ['크라이스트처치', -43.5321, 172.6362, 'nz', ['christchurch']],
    ['웰링턴', -41.2865, 174.7762, 'nz', ['wellington']],
    /* 러시아·중앙아시아 */
    ['블라디보스토크', 43.1155, 131.8855, 'ru', ['vladivostok']],
    ['모스크바', 55.7558, 37.6173, 'ru', ['moscow']],
    ['상트페테르부르크', 59.9343, 30.3351, 'ru', ['상트페테르부르그', 'st petersburg']],
    ['타슈켄트', 41.2995, 69.2401, 'uz', ['tashkent']],
    ['사마르칸트', 39.6270, 66.9750, 'uz', ['samarkand']],
    ['부하라', 39.7747, 64.4286, 'uz', ['bukhara']],
    ['알마티', 43.2389, 76.8897, 'kz', ['almaty']],
    ['차른 캐년', 43.3500, 79.0700, 'kz', ['차른협곡']],
    /* 아프리카 */
    ['카이로', 30.0444, 31.2357, 'eg', ['cairo']],
    ['기자', 30.0131, 31.2089, 'eg', ['giza', '피라미드']],
    ['알렉산드리아', 31.2001, 29.9187, 'eg', ['알렉산드리아', 'alexandria']],
    ['룩소르', 25.6872, 32.6396, 'eg', ['luxor']],
    ['아스완', 24.0889, 32.8998, 'eg', ['aswan']],
    ['후르가다', 27.2579, 33.8116, 'eg', ['hurghada', '홍해']],
    ['카사블랑카', 33.5731, -7.5898, 'ma', ['casablanca']],
    ['라바트', 34.0209, -6.8416, 'ma', ['rabat']],
    ['페스', 34.0331, -5.0003, 'ma', ['fez']],
    ['메르주가', 31.1000, -4.0100, 'ma', ['merzouga', '사하라']],
    ['토드라', 31.4500, -5.8000, 'ma', ['토드라 협곡']],
    ['마라케시', 31.6295, -7.9811, 'ma', ['marrakech']],
    ['나이로비', -1.2921, 36.8219, 'ke', ['nairobi']],
    ['마사이마라', -1.5000, 35.1500, 'ke', ['masai mara']],
    ['세렝게티', -2.3333, 34.8333, 'tz', ['serengeti']],
    ['응고롱고로', -3.2000, 35.5000, 'tz', ['ngorongoro']],
    ['잔지바르', -6.1659, 39.2026, 'tz', ['zanzibar']],
    ['킬리만자로', -3.0674, 37.3556, 'tz', ['kilimanjaro']],
    ['마랑구', -3.0667, 37.3500, 'tz', ['marangu']],
    ['케이프타운', -33.9249, 18.4241, 'za', ['cape town']],
    ['희망봉', -34.3568, 18.4740, 'za', ['케이프포인트']],
    ['케이프 반도', -34.2500, 18.4500, 'za', ['케이프반도']],
    ['빅토리아 폭포', -17.9243, 25.8572, 'zw', ['빅토리아폴스', 'victoria falls']],
    ['초베', -17.8320, 25.1660, 'bw', ['chobe']],
    ['빈트후크', -22.5609, 17.0658, 'na', ['windhoek']],
    ['세스리엠', -24.5200, 15.9400, 'na', ['sesriem', '소수스블레이']],
    ['요하네스버그', -26.2041, 28.0473, 'za', ['johannesburg']],
    ['하바로네', -24.6282, 25.9231, 'bw', ['gaborone']],
    ['크루거', -23.9884, 31.5547, 'za', ['kruger']],
    ['안타나나리보', -18.8792, 47.5079, 'mg', ['마다가스카르', 'antananarivo']],
    ['트롬베', -23.3500, 43.6700, 'mg', ['tulear']],
    ['모론다바', -20.2847, 44.3176, 'mg', ['morondava']]
  ];
  /* 세부 관광지 좌표 — 도시 기준점보다 정확한 곳은 먼저 이 사전에서 찾습니다 */
  var MP_TOUR_SPOT = [
    ['인천공항', 37.4602, 126.4407, 'airport', 'kr', ['인천국제공항', '인천공항 제1여객터미널', '인천공항 제2여객터미널', '인천']],
    ['김포공항', 37.5583, 126.7906, 'airport', 'kr', ['김포국제공항', '김포']],
    ['제주공항', 33.5104, 126.4914, 'airport', 'kr', ['제주국제공항']],
    ['광장시장', 37.5700, 126.9999, 'market', 'kr', ['광장시장 먹거리']],
    ['남대문시장', 37.5591, 126.9774, 'market', 'kr', ['남대문 시장']],
    ['동대문시장', 37.5714, 127.0098, 'market', 'kr', ['동대문', '동대문 시장']],
    ['평화시장', 37.5700, 127.0100, 'market', 'kr', []],
    ['DDP', 37.5665, 127.0092, 'attraction', 'kr', ['동대문디자인플라자']],
    ['통인시장', 37.5794, 126.9707, 'market', 'kr', []],
    ['서촌', 37.5788, 126.9715, 'attraction', 'kr', ['서촌 한옥']],
    ['망원시장', 37.5561, 126.9037, 'market', 'kr', []],
    ['한강', 37.5285, 126.9320, 'attraction', 'kr', ['한강공원']],
    ['자갈치시장', 35.0967, 129.0304, 'market', 'kr', ['자갈치']],
    ['국제시장', 35.1010, 129.0286, 'market', 'kr', []],
    ['부평깡통야시장', 35.1015, 129.0265, 'market', 'kr', ['부평야시장']],
    ['전주 남부시장', 35.8136, 127.1452, 'market', 'kr', ['남부시장', '전주 남부시장 야시장']],
    ['전주한옥마을', 35.8154, 127.1530, 'attraction', 'kr', ['한옥마을']],
    ['경기전', 35.8150, 127.1500, 'attraction', 'kr', []],
    ['속초 중앙시장', 38.2046, 128.5900, 'market', 'kr', ['속초관광수산시장', '속초 중앙시장']],
    ['아바이마을', 38.1930, 128.5960, 'attraction', 'kr', []],
    ['협재 해변', 33.3940, 126.2390, 'beach', 'kr', ['협재해변', '협재']],
    ['오설록 티뮤지엄', 33.3059, 126.2890, 'attraction', 'kr', ['오설록']],
    ['한라산', 33.3617, 126.5292, 'mountain', 'kr', []],
    ['우도', 33.5020, 126.9530, 'attraction', 'kr', ['우도 자전거']],
    ['감천문화마을', 35.0975, 129.0106, 'attraction', 'kr', ['감천마을']],
    ['송도 해상케이블카', 35.0780, 129.0230, 'attraction', 'kr', ['송도해상케이블카']],
    ['광안리', 35.1532, 129.1186, 'beach', 'kr', ['광안대교']],
    ['석굴암', 35.7950, 129.3490, 'attraction', 'kr', []],
    ['첨성대', 35.8340, 129.2170, 'attraction', 'kr', []],
    ['동궁과 월지', 35.8345, 129.2265, 'attraction', 'kr', ['동궁과월지']],
    ['부용대', 36.5350, 128.5130, 'attraction', 'kr', []],
    ['도산서원', 36.7270, 128.8420, 'attraction', 'kr', []],
    ['안목해변', 37.7710, 128.9480, 'beach', 'kr', ['안목 커피거리', '안목해변 커피거리']],
    ['경포대', 37.8020, 128.9080, 'attraction', 'kr', []],
    ['국립고궁박물관', 37.5765, 126.9750, 'attraction', 'kr', []],
    ['남산N서울타워', 37.5512, 126.9882, 'attraction', 'kr', ['남산 서울타워', 'N서울타워']],
    ['한강 유람선', 37.5330, 126.9300, 'attraction', 'kr', ['한강유람선']],
    ['여수 해상케이블카', 34.7330, 127.7480, 'attraction', 'kr', []],
    ['밤바다 낭만포차', 34.7370, 127.7510, 'attraction', 'kr', ['낭만포차']],
    ['울릉도', 37.4844, 130.9057, 'port', 'kr', []],
    ['저동 촛대바위', 37.5150, 130.9140, 'attraction', 'kr', ['촛대바위']],
    /* 중국 */
    /* 구이저우(귀양 · 리보 · 서강천호묘채) — 2026-12-27 실제 좌표로 보정 + 지명 추가.
       화과원 백궁이 OSM 검색에서 서울권으로 잘못 잡히던 문제(2,252km 선)를 사전 좌표로 막습니다. */
    ['쌍룡 삼림공원', 26.5314, 106.7718, 'park', 'cn', ['쌍룡삼림공원', '쌍룡', '双龙生态公园', '双龙森林公园', '双龙镇']],
    ['화과원 백궁', 26.5692, 106.6850, 'attraction', 'cn', ['화과원백궁', '화과원', '화과원 백궁 야경', '花果园白宫', '花果园湿地公园', 'huaguoyuan white house']],
    ['갑수루', 26.5749, 106.7160, 'attraction', 'cn', ['갑수루 야경', '甲秀楼', 'jiaxiu tower']],
    ['요산고채', 25.2300, 107.7720, 'attraction', 'cn', ['요산고채 공연', '瑶山古寨', 'libo yaoshan']],
    ['쿠완삼림', 25.5480, 107.7450, 'attraction', 'cn', ['쿠완삼림 지저', '쿠완삼림 지저 어드벤처', '酷玩森林', '荔波酷玩森林']],
    ['은공예 거리', 26.4915, 108.1755, 'attraction', 'cn', ['은공예거리', '은공예', '银饰街', '嘎歌古巷']],
    ['서강천호묘채', 26.4955, 108.1702, 'attraction', 'cn', ['천호묘채', '묘채', '西江千户苗寨', 'xijiang']],
    ['소칠공', 25.2590, 107.7370, 'attraction', 'cn', ['소칠공(와룡담·68급 낙차폭포)', '소치쿵']],
    ['천산천지', 43.8880, 88.1300, 'attraction', 'cn', ['천산천지 국립공원']],
    ['화염산', 42.9500, 89.1800, 'mountain', 'cn', []],
    ['가오창고성', 42.8500, 89.5300, 'attraction', 'cn', []],
    ['포도골', 42.9500, 89.2400, 'attraction', 'cn', []],
    ['명사산', 40.0900, 94.6800, 'mountain', 'cn', ['명사산 낙타']],
    ['월아천', 40.0870, 94.6700, 'attraction', 'cn', []],
    ['막고굴', 40.0420, 94.8040, 'attraction', 'cn', []],
    ['병마용', 34.3853, 109.2785, 'attraction', 'cn', []],
    ['대안탑', 34.2186, 108.9640, 'attraction', 'cn', []],
    ['자금성', 39.9163, 116.3972, 'attraction', 'cn', ['고궁']],
    ['천안문', 39.9087, 116.3975, 'attraction', 'cn', []],
    ['만리장성', 40.4319, 116.5704, 'attraction', 'cn', []],
    ['이화원', 39.9999, 116.2755, 'attraction', 'cn', []],
    ['왕푸징', 39.9145, 116.4104, 'attraction', 'cn', []],
    ['둥화먼', 39.9130, 116.4160, 'attraction', 'cn', []],
    ['외탄', 31.2397, 121.4900, 'attraction', 'cn', []],
    ['예원', 31.2270, 121.4920, 'attraction', 'cn', []],
    ['동방명주', 31.2397, 121.4998, 'attraction', 'cn', []],
    ['난징루', 31.2350, 121.4750, 'attraction', 'cn', []],
    ['진리거리', 30.6440, 104.0480, 'attraction', 'cn', []],
    ['콴자이샹쯔', 30.6690, 104.0570, 'attraction', 'cn', []],
    ['우허사', 30.6650, 104.0500, 'attraction', 'cn', []],
    ['두장옌', 31.0020, 103.6170, 'attraction', 'cn', []],
    ['칭청산', 30.9000, 103.5600, 'mountain', 'cn', []],
    ['자이언트판다 번식연구기지', 30.7350, 104.1450, 'attraction', 'cn', ['판다기지', '자이언트판다']],
    ['홍야동', 29.5630, 106.5780, 'attraction', 'cn', []],
    ['츠치커우', 29.5860, 106.4500, 'attraction', 'cn', []],
    ['어링공원', 29.5450, 106.5200, 'park', 'cn', []],
    ['장가계국립공원', 29.3450, 110.4340, 'park', 'cn', ['장가계']],
    ['천문산', 29.0500, 110.4750, 'mountain', 'cn', []],
    ['원가계', 29.3890, 110.6970, 'attraction', 'cn', []],
    ['기루노가', 20.0443, 110.3406, 'attraction', 'cn', ['치러우 옛거리', '치러우 샤오츠지에']],
    ['펑샤오강 영화공사', 20.0210, 110.3420, 'attraction', 'cn', ['펑샤오강']],
    ['만록원', 20.0060, 110.3490, 'park', 'cn', []],
    ['오공사', 20.0100, 110.3600, 'attraction', 'cn', ['우공사']],
    ['하이뎬 해변', 20.0500, 110.3650, 'beach', 'cn', ['하이뎬 해변 홀리데이비치', '홀리데이비치']],
    /* 일본 */
    ['아사쿠사', 35.7148, 139.7967, 'attraction', 'jp', []],
    ['도쿄타워', 35.6586, 139.7454, 'attraction', 'jp', []],
    ['시부야', 35.6580, 139.7016, 'attraction', 'jp', []],
    ['신주쿠', 35.6896, 139.7006, 'attraction', 'jp', []],
    ['후시미이나리', 34.9671, 135.7727, 'attraction', 'jp', ['후시미 이나리']],
    ['기요미즈데라', 34.9949, 135.7850, 'attraction', 'jp', ['청수사']],
    ['아라시야마', 35.0094, 135.6668, 'attraction', 'jp', []],
    ['도톤보리', 34.6687, 135.5013, 'attraction', 'jp', []],
    ['오사카성', 34.6873, 135.5259, 'attraction', 'jp', []],
    ['나라공원', 34.6851, 135.8430, 'park', 'jp', []],
    ['이쓰쿠시마 신사', 34.2960, 132.3197, 'attraction', 'jp', ['이쓰쿠시마']],
    ['히로시마 평화기념공원', 34.3955, 132.4536, 'park', 'jp', []],
    ['구마노 혼구타이샤', 33.8404, 135.7736, 'attraction', 'jp', ['구마노']],
    ['긴린코 호수', 33.2667, 131.3690, 'attraction', 'jp', ['긴린코']],
    ['가마도지옥', 33.3164, 131.4725, 'attraction', 'jp', []],
    ['스기노이 호텔', 33.2837, 131.4900, 'hotel', 'jp', ['스기노이']],
    /* 대만·동남아 */
    ['타이베이 101', 25.0339, 121.5645, 'attraction', 'tw', ['101']],
    ['지우펀', 25.1096, 121.8450, 'attraction', 'tw', ['주펀']],
    ['타로코 협곡', 24.1730, 121.6100, 'attraction', 'tw', ['타로코']],
    ['스톤 스카이 스케일', 25.0530, 121.5250, 'attraction', 'tw', []],
    ['보로부두르', -7.6079, 110.2038, 'attraction', 'id', []],
    ['프람바난', -7.7520, 110.4914, 'attraction', 'id', []],
    ['마사이마라', -1.5000, 35.1500, 'park', 'ke', []]
  ];
  var MP_TSPOT_IDX = null;
  (function () {
    var all = MP_UP_CITY.concat(MP_TOUR_CITY);
    MP_UP_CITY = all;
  })();

  function mpTourMiName(s) {
    return mpUpNormCJK(s);
  }
  function mpTourSpotFind(name, cc) {
    if (!MP_TSPOT_IDX) {
      MP_TSPOT_IDX = [];
      MP_TOUR_SPOT.forEach(function (row) {
        var names = [row[0]].concat(row[5] || []);
        names.forEach(function (nm) {
          MP_TSPOT_IDX.push({ k: mpTourMiName(nm), k2: mpUpNorm(nm), n: nm, lat: row[1], lon: row[2], kind: row[3], c: row[4], label: row[0] });
        });
      });
    }
    var q = mpTourMiName(name), q2 = mpUpNorm(name);
    if (!q) return null;
    var best = null, bs = 0;
    for (var i = 0; i < MP_TSPOT_IDX.length; i++) {
      var it = MP_TSPOT_IDX[i];
      var sc = 0;
      if (q === it.k || q2 === it.k2) sc = 120 + it.k.length;
      else if (it.k.length >= 3 && (q.indexOf(it.k) >= 0 || it.k.indexOf(q) >= 0)) sc = 60 + Math.min(it.k.length, q.length);
      if (!sc) continue;
      if (cc && it.c) sc += (it.c === cc) ? 30 : -40;
      if (sc > bs) { bs = sc; best = it; }
    }
    if (!best || bs <= 0) return null;
    return { lat: best.lat, lon: best.lon, k: best.kind, c: best.c, n: best.label };
  }
  function mpTourCityIn(name, cc) {
    var hit = mpUpCityIn(name, cc);
    if (hit) return hit;
    if (cc && cc !== 'kr') return mpUpCityIn(name, 'kr');
    return null;
  }
  function mpTourCitiesIn(text, cc) {
    var low = String(text || '').toLowerCase(), out = [], seen = {};
    if (!low.trim()) return out;
    for (var i = 0; i < MP_UP_CITY.length; i++) {
      var row = MP_UP_CITY[i];
      if (cc && row[3] && row[3] !== cc && row[3] !== 'kr') continue;
      if (seen[row[0]]) continue;
      var toks = [row[0]].concat(row[4] || []);
      var at = -1;
      for (var j = 0; j < toks.length; j++) {
        var tk = String(toks[j] || '').toLowerCase();
        if (tk.length < 2) continue;
        var p = low.indexOf(tk);
        if (p >= 0 && (at < 0 || p < at)) at = p;
      }
      if (at >= 0) { seen[row[0]] = 1; out.push({ n: row[0], lat: row[1], lon: row[2], c: row[3], pos: at }); }
    }
    out.sort(function (a, b) { return a.pos - b.pos; });
    return out;
  }
  function mpTourCC(p) {
    return MP_REGION_CC[String((p && p.region) || '').toLowerCase()] || '';
  }
  function mpTourRegion(p) {
    var r = String((p && p.region) || '').toLowerCase();
    return MP_REGION_KO[r] || (p && p.region) || '';
  }
  function mpTourTitleOf(p) {
    if (!p) return '';
    return p.title_ko || p.ko || p.title || p.title_en || p.en || p.code || '';
  }
  function mpTourHasRows(p) {
    var it = p && (p.itinerary != null ? p.itinerary : p.it);
    if (typeof it === 'string') { try { it = JSON.parse(it); } catch (e) { return it.trim().length > 0; } }
    return Array.isArray(it) && it.length > 0;
  }
  function mpTourDaysCount(p) {
    if (!p) return 0;
    var n = Number(p.days) || 0;
    if (n) return n;
    return mpTourRows(p).length;
  }
  /* 상품의 itinerary(문자열 배열·JSON 문자열·객체 배열) → 일차 문장 배열 */
  function mpTourRows(p) {
    var it = p && p.itinerary;
    if (it == null && p) it = p.it;
    if (typeof it === 'string') {
      var s0 = it.trim();
      if (!s0) return [];
      try { it = JSON.parse(s0); } catch (e) { it = s0.split(/\n+/); }
    }
    if (!it) return [];
    if (!Array.isArray(it)) it = [it];
    var out = [];
    it.forEach(function (row) {
      if (row == null) return;
      if (typeof row === 'string') {
        var s = row.replace(/\s+/g, ' ').trim();
        if (s) out.push(s);
        return;
      }
      if (typeof row === 'object') {
        var txt = row.text || row.desc || row.itinerary || row.summary || '';
        if (!txt && Array.isArray(row.items)) txt = row.items.join(' · ');
        if (!txt) {
          var bits = [];
          if (row.title) bits.push(row.title);
          if (row.sub) bits.push(row.sub);
          if (row.stops && Array.isArray(row.stops)) bits.push(row.stops.join(' · '));
          txt = bits.join(' — ');
        }
        if (txt) out.push(('' + txt).replace(/\s+/g, ' ').trim());
      }
    });
    if (!out.length) {
      var ttl = mpTourTitleOf(p);
      if (ttl) out.push('1일차 ' + ttl);
    }
    return out;
  }
  var MP_TDAYRE = /^\s*(?:(?:DAY|Day|day)\s*[-–:.]?\s*(\d{1,2})\b|(?:제\s*)?(\d{1,2})\s*일차|(\d{1,2})\s*일\b|D\s?-?(\d{1,2})\b)[\s.:：\-–—]*/;
  function mpTourParseRow(row, fallbackN) {
    var s = String(row || '').replace(/\s+/g, ' ').trim();
    var m = MP_TDAYRE.exec(s);
    var n = fallbackN || 1, rest = s;
    if (m) {
      n = parseInt(m[1] || m[2] || m[3] || m[4], 10) || n;
      rest = s.slice(m[0].length).trim();
    }
    return { n: n, text: rest || s };
  }
  function mpTourSplit(text) {
    return String(text || '')
      .replace(/\([^()]*\)/g, ' ').replace(/（[^（）]*）/g, ' ')
      .replace(/\s*[·•、]\s*/g, '|')
      .replace(/\s*(?:→|->|⇒|➡)\s*/g, '|')
      .replace(/\s+[—–]\s+|\s+-\s+/g, '|')
      .replace(/\s*[,，]\s*/g, '|')
      .replace(/\s+\+\s+/g, '|')
      .replace(/\s*\/\s*/g, '|')
      .replace(/~|\s+또는\s+|\s+혹은\s+/g, '|')
      .split('|')
      .map(function (x) { return x.trim(); })
      .filter(Boolean);
  }
  var MP_TSTOP_PREFIX = /^(?:전용\s*차량|전용차량|전용\s*버스|전용버스|셔틀버스|고속철도?|고속\s*열차|고속\s*철도|기차|열차|버스|차량|가이드|기사|인솔|시내|공항|조식|중식|석식|기내식|호텔식|현지식|특식|아침|점심|저녁|오전|오후|출발|도착|이동|복귀|귀국|해산|집결|미팅|샌딩|픽업|수속|탑승|승선|하선|체크인|체크아웃|일정|관광|쇼핑|휴식|선택|투어|유람선|케이블카|트레킹|산책|관람|체험|전망|야경|일몰|일출|석양|선셋|노을|전일|단체|국내선|국제선|기항지|자유)(?:으로|로|에서|에|의|와|과|의)?(?:\s|$)/;
  var MP_TSTOP_EXACT = /^(?:호텔|리조트|숙소|객실|식당|레스토랑|카페|뷔페|공항|시내|시내투어|전일|온천|해변|단체|안내|마무리|기항|출항|입항|종일|항해|선내|기항지|자유|자유시간|선박\s*\d+박|호텔\s*\d+박|심야편|카약|태극권|선상|크루즈|공항\s*이동|당일|헬기|선셋|일몰|노을)$/;
  var MP_TSTOP_SKIP2 = /(이야기|역사\s*이야기|소요\s*\d|약\s*\d|호텔\s*1박|\d+성급|성급|선택\s*관람|자유\s*일정|전일\s*자유|자유시간|미제공|해당\s*없음|무료\s*시간|레크|워크숍|친목|시상|점호|배부|휴게소|고속도로|승무원|면세점|면세|수속|탑승권|게이트|기내|입국\s*수속|출입국|세관|수하물|보안\s*검색|환전)/;
  var MP_TSUF = /(?:역|공항|터미널|정류장|항구|여객터미널|부두|마을|정원|비치|해수욕장|해변|산|성|사|암|궁|시장|야시장|호텔|리조트|롯지|빌라|콘도|펜션|스테이|캠프|공원|수목원|박물관|미술관|기념관|전시관|전망대|거리|폭포|계곡|섬|대교|다리|유원지|랜드|월드|타워|몰|아울렛|식당|뷔페|카페|광장|항|교|기지|유적|유적지|고성|고진|고택|사원|신사|성당|대성당|쾌|성벽|문|루|각|정|대|채|관|원|호수|강|천|언덕|봉|능|릉|묘|동굴|해수욕장|유람선|케이블카|스키장|온천|리조트|비치|리버|크루즈|선착장|전망|휴양림)$/;
  function mpTourClean(raw) {
    var s = String(raw || '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
    s = s.replace(/^\(?\s*\d{1,2}:\d{2}(?:\s*[~\-]\s*\d{1,2}:\d{2})?\s*\)?\s*/, '');
    s = s.replace(/^[▶►▷•·○●◆◇■□▲△※＊*\-–—\s]+/, '');
    s = s.replace(/\(\s*[+＋]?\d+(?:\s*일)?\s*\)/g, ' ');
    s = s.replace(/\([^()]*\)/g, ' ').replace(/（[^（）]*）/g, ' ');
    s = s.replace(/\s+/g, ' ').trim();
    s = s.replace(/^(?:호텔\s*)?(?:조식|중식|석식|기내식|호텔식|현지식|특식|아침|점심|저녁|오전|오후|밤|새벽|낮|늦게|이른)\s+/, '');
    s = s.replace(/^(?:조식|중식|석식|기내식|호텔식|현지식|특식|밤|새벽|늦게|이른)\s*/, '');
    for (var i = 0; i < 3; i++) {
      var before = s;
      s = s.replace(/\s+(?:집결|도착|출발|이동|복귀|관광|관람|산책|트레킹|체험|탑승|수속|해산|미팅|샌딩|픽업|체크인|체크아웃|전망|야경|일몰|일출|석양|선셋|노을|투어|선택|왕복|승선|하선|구경|촬영|조망|휴식|식사|입장|개장|방문|투숙|승차|하차|환승|인근|근처|호텔|리조트|자유|자유시간|배정|준비|낙타|유람|영접|환영|미식|공예|어드벤처|전망대|야시장|관광지|풍경구|등반|탐방|산책로|일주|종단|횡단|점심|저녁|아침|조식|중식|석식|시내|예약|출항|입항|기항|집합|자전거|유적지?|외관|마무리|계단|하산|등산|산행|물놀이|쇼핑|상륙|환대)\s*$/, '');
      s = s.replace(/\s+(?:KTX|SRT|고속철|고속철도|고속열차|버스|셔틀버스|전용차량|전용\s*차량|기차|열차|비행기)$/i, '');
      s = s.replace(/\s*\d+번\s*출구$/, '');
      s = s.replace(/\s*\d+층$/, '');
      if (s === before) break;
    }
    s = s.split(/\s+[—–]\s+|\s+-\s+/)[0].trim();
    return s.replace(/[.。]\s*$/, '').trim();
  }
  function mpTourKindOf(name) {
    if (/(호텔|리조트|롯지|빌라|콘도|펜션|스테이|캠프|게스트하우스)/i.test(name)) return 'hotel';
    if (/(공항|airport)/i.test(name)) return 'airport';
    if (/(부두|항구|여객터미널|크루즈터미널|선착장|항$)/.test(name)) return 'port';
    if (/(기차역|역$|KTX|SRT)/.test(name)) return 'station';
    if (/(식당|맛집|레스토랑|뷔페|카페|시장|야시장)/.test(name)) return 'food';
    if (/(해변|해수욕장|비치)/.test(name)) return 'beach';
    if (/(산$|봉$|설악|한라산)/.test(name)) return 'mountain';
    if (/(공원|정원|수목원|국립공원)/.test(name)) return 'park';
    return 'attraction';
  }
  function mpTourStop(raw, cc) {
    if (!raw) return null;
    var tm = /^\(?\s*(\d{1,2}:\d{2})(?:\s*[~\-]\s*\d{1,2}:\d{2})?\s*\)?\s*/.exec(raw);
    var time = tm ? tm[1] : '';
    var s = mpTourClean(raw);
    if (!s) return null;
    /* 「G8501 청두동」·「G6151 장자제서」 — 차량·열차 편번을 떼고 역 이름만 */
    s = s.replace(/^(?:[A-Z]{1,2}\s?\d{2,4}|\d{2,4}\s?[A-Z])\s+/, '').trim();
    if (!s) return null;
    if (s.length < 2) return null;
    if (/^[\d\s.\-~()]+$/.test(s)) return null;
    if (MP_TSTOP_EXACT.test(s)) return null;
    if (MP_TSTOP_PREFIX.test(s)) return null;
    if (MP_TSTOP_SKIP2.test(s)) return null;
    if (TSTOP_drop(s, cc)) return null;
    if (/\b[A-Z]{2}\s?\d{2,4}\b/.test(s) || /(?:항공|에어라인|Airlines|Airways)/i.test(s)) return null;
    if (/^\d{1,2}:\d{2}/.test(s)) return null;
    if (s.replace(/[^0-9A-Za-z가-힣\u4e00-\u9fff]/g, '').length < 2) return null;
    if (s.length > 30) {
      var tail = mpUpTail(s);
      if (tail && tail.length >= 2) s = tail;
      else return null;
    }
    var known = mpTourSpotFind(s, cc) || mpKnowFind(s, cc) || (function () { var c = mpTourCityIn(s, cc); return c ? { lat: c.lat, lon: c.lon, c: c.c, n: c.n } : null; })();
    if (!known) {
      if (!(MP_TSUF.test(s.split(' ').pop()) || /^[\u4e00-\u9fff]{2,8}$/.test(s) || (s.indexOf(' ') < 0 && s.length <= 9) || (s.indexOf(' ') > 0 && s.split(' ').length <= 3 && s.length <= 16))) return null;
    }
    return { name: s, t: time, k: mpTourKindOf(s) };
  }
  function TSTOP_drop(s, cc) {
    /* 음식·연회 이름은 장소가 아닙니다 */
    if (/(요리|만찬|뷔페|정식|특식|향토식|현지식|호텔식|기내식|훠궈|샤오몐|국수|비빔밥|칼국수|갈치조림|족발|치킨|삼겹살|흑돼지|딤섬|마라탕|양꼬치|라그만|꼬치구이|꽃게|게장|해산물|대게|점심|저녁|아침|석식|중식|조식|얌차|우육면|비앙비앙면|로스트구스|반점|국밥|설렁탕|만두|교자|덮밥|카레|스테이크|뷔페식|양고기|삼계탕|불고기|김치찌개|된장찌개)$/.test(s)) {
      var fspot = false;
      for (var fi = 0; fi < MP_TOUR_SPOT.length; fi++) {
        if (MP_TOUR_SPOT[fi][0] === s) { fspot = true; break; }
        var fal = MP_TOUR_SPOT[fi][5] || [];
        for (var fj = 0; fj < fal.length; fj++) if (fal[fj] === s) { fspot = true; break; }
        if (fspot) break;
      }
      if (!fspot) return true;
    }
    if (/(?:연|식)$/.test(s) && s.length <= 5 && !MP_TSUF.test(s)) {
      /* 「천호묘연·요왕연」 같은 연회 이름 — 정확히 같은 관광지 이름일 때만 남깁니다 */
      var exact = false;
      for (var xi = 0; xi < MP_TOUR_SPOT.length; xi++) {
        if (MP_TOUR_SPOT[xi][0] === s) { exact = true; break; }
      }
      if (!exact) {
        for (var ci = 0; ci < MP_UP_CITY.length; ci++) {
          var crow = MP_UP_CITY[ci];
          if (crow[0] === s) { exact = true; break; }
          var cal = crow[4] || [];
          for (var ai = 0; ai < cal.length; ai++) if (cal[ai] === s) { exact = true; break; }
          if (exact) break;
        }
      }
      if (!exact) return true;
    }
    return false;
  }
  /* 도시 이름과 정확히 같은지(별칭 포함) — 「광저우타워」 같은 관광지 이름과 구분 */
  function mpTourCityExact(name, cc) {
    var q = String(name || '').trim().toLowerCase();
    if (!q) return null;
    for (var i = 0; i < MP_UP_CITY.length; i++) {
      var row = MP_UP_CITY[i];
      if (row[0].toLowerCase() === q) return { n: row[0], lat: row[1], lon: row[2], c: row[3] };
      var al = row[4] || [];
      for (var k = 0; k < al.length; k++) if (String(al[k]).toLowerCase() === q) return { n: row[0], lat: row[1], lon: row[2], c: row[3] };
    }
    return null;
  }
  function mpTourIsHub(n) {
    return /^(?:인천|김포|서울|부산|제주|대구|청주|무안|양양)$/.test(String(n || ''));
  }
  /* 상품 → 지도 일정 레코드 (일차·정류장·장소 좌표) */
  function mpTourBuild(p) {
    var code = String(p.code || '');
    var title = mpTourTitleOf(p);
    var cc = mpTourCC(p);
    var rec = { id: 'tour-' + code, prod: true, code: code, name: title, region: p.region || '', cc: cc, days: [], places: {}, miss: [], pend: [], approx: 0, done: false };
    var rows = mpTourRows(p);
    var nameMap = {}, pi = 0;
    var titleCities = mpTourCitiesIn(title, cc);
    var prevDayCity = titleCities.length ? titleCities[0] : null;

    function placeForCity(city, dayNum) {
      var key = '#city|' + city.n;
      if (nameMap[key]) return nameMap[key];
      var pid = rec.id + '-c' + (++pi);
      nameMap[key] = pid;
      rec.places[pid] = {
        id: pid, q: city.n, k: 'city', c: city.c || cc || 'kr', lat: city.lat, lon: city.lon, src: 'dict', custom: true,
        n: { ko: city.n, en: city.n, zh: city.n, ja: city.n, ru: city.n, es: city.n, vi: city.n }
      };
      return pid;
    }

    rows.forEach(function (row, idx) {
      var pr = mpTourParseRow(row, idx + 1);
      var text = pr.text;
      var headText = text.split(/\s+[—–]\s+|\s+-\s+/)[0] || text;
      var headCities = mpTourCitiesIn(headText, cc);
      var allCities = mpTourCitiesIn(text, cc);
      var initCity = null;
      if (headCities.length) {
        initCity = headCities.length > 1 ? headCities[headCities.length - 1] : headCities[0];
      } else if (allCities.length) initCity = allCities[allCities.length - 1];
      else initCity = prevDayCity || (titleCities[0] || null);
      if (initCity) prevDayCity = initCity;

      var toks = mpTourSplit(text);
      var day = { d: pr.n, date: '', title: '', stops: [] };
      if (initCity) day.city = { n: initCity.n, lat: initCity.lat, lon: initCity.lon };
      var seen = {};
      var prevAnchor = initCity ? { n: initCity.n, lat: initCity.lat, lon: initCity.lon, c: initCity.c } : null;
      var routeDone = false;     /* 「A → B」 머리말의 도시를 다 지나갔는지 */
      var cityNames = allCities.map(function (c) { return { n: c.n, lat: c.lat, lon: c.lon }; });

      for (var i = 0; i < toks.length && day.stops.length < 9; i++) {
        var st = mpTourStop(toks[i], cc);
        if (!st) continue;
        var key = mpUpNorm(st.name);
        if (key.length < 2 || seen[key]) continue;
        var cityExact = mpTourCityExact(st.name, cc);
        var cityHit = cityExact || mpTourCityIn(st.name, cc);
        var isCity = !!cityExact;
        var known = isCity ? cityExact : (mpTourSpotFind(st.name, cc) || mpKnowFind(st.name, cc) || cityExact);
        /* 같은 자리(0.6km 안)에 이미 핀이 있으면 새로 만들지 않고 넘어갑니다 */
        if (known && known.lat) {
          var dup = false;
          for (var ds = 0; ds < day.stops.length; ds++) {
            var dp = rec.places[day.stops[ds].p];
            if (dp && dp.lat && dp.src === 'dict' && mpHav(dp, known) < 0.6) { dup = true; break; }
          }
          if (dup) { seen[key] = 1; continue; }
        }
        seen[key] = 1;
        var pid = nameMap[key];
        if (!pid) {
          var anchorCity = cityHit || prevAnchor || initCity;
          if (!known && !anchorCity) continue;   /* 기준 도시를 전혀 알 수 없으면 좌표를 지어내지 않습니다 */
          pid = rec.id + '-' + (++pi);
          nameMap[key] = pid;
          var pl = {
            id: pid, q: st.name, k: isCity ? 'city' : st.k, c: (known && known.c) || (anchorCity && anchorCity.c) || cc || 'kr',
            lat: 0, lon: 0, custom: true,
            n: { ko: st.name, en: st.name, zh: st.name, ja: st.name, ru: st.name, es: st.name, vi: st.name }
          };
          if (known && known.lat) {
            pl.lat = known.lat; pl.lon = known.lon;
            if (known.k) pl.k = (st.k === 'attraction') ? known.k : st.k;
            pl.src = 'dict';
            if (known.n && typeof known.n === 'object') pl.n = known.n;
          } else {
            var j = rec.approx++;
            pl.lat = anchorCity.lat + ((j % 5) - 2) * 0.0045;
            pl.lon = anchorCity.lon + ((j % 3) - 1) * 0.0045;
            pl.anc = [anchorCity.lat, anchorCity.lon];
            pl.src = 'city'; pl.approx = true; pl.pend = true;
            rec.pend.push({
              id: pid, q: st.name, city: anchorCity.n, anc: [anchorCity.lat, anchorCity.lon],
              cc: pl.c || cc, k: st.k, alts: cityNames
            });
          }
          rec.places[pid] = pl;
        }
        if (day.stops.length && day.stops[day.stops.length - 1].p === pid) continue;
        day.stops.push({ p: pid, t: st.t || '', name: st.name });
        /* 다음에 나올 이름 모르는 장소의 기준점 — 방금 나온 장소 쪽으로 옮깁니다 */
        if (!isCity) {
          routeDone = true;
          var pcur = rec.places[pid] || pl || {};
          if (known && known.lat) prevAnchor = { n: st.name, lat: known.lat, lon: known.lon, c: pcur.c || (anchorCity && anchorCity.c) };
          else if (cityHit) prevAnchor = cityHit;
        } else if (routeDone && cityHit) {
          prevAnchor = cityHit;
        }
      }
      /* 자유 일정처럼 장소가 하나도 없는 날 — 그 날 도시 이름으로 핀 하나 */
      if (!day.stops.length && initCity) {
        var cpid = placeForCity(initCity, pr.n);
        day.stops.push({ p: cpid, t: '', name: initCity.n });
      }
      if (day.stops.length) rec.days.push(day);
    });
    if (rec.pend.length > 80) rec.pend = rec.pend.slice(0, 80);
    /* 2026-12-27 — 상품 중심 앵커: 사전 좌표로 확인된 같은 나라 장소들의 중앙값.
       (예: 구이저우 상품 ≈ 26.49°N, 107.74°E) 지오코딩 결과가 이선상에서 250km 넘게 떨어지면 버립니다. */
    var clat = [], clon = [];
    Object.keys(rec.places).forEach(function (id) {
      var pp = rec.places[id];
      if (!pp || !pp.lat || !pp.lon || pp.src !== 'dict') return;
      if (pp.k === 'city' && mpTourIsHub(pp.q)) return;
      if (cc && pp.c && pp.c !== cc) return;
      clat.push(pp.lat); clon.push(pp.lon);
    });
    if (clat.length) {
      clat.sort(function (a, b) { return a - b; }); clon.sort(function (a, b) { return a - b; });
      rec.center = { lat: clat[Math.floor(clat.length / 2)], lon: clon[Math.floor(clon.length / 2)] };
    }
    rec.overseas = cc ? (cc !== 'kr') : !MP_KR_REGIONS[String(p.region || '').toLowerCase()];
    return rec;
  }
  function mpTourRegister(rec) {
    Object.keys(rec.places || {}).forEach(function (id) {
      var pl = rec.places[id];
      if (pl && pl.lat) MP_PLACES[id] = pl;
    });
    var it = null;
    for (var i = 0; i < MP_ITINS.length; i++) if (MP_ITINS[i].id === rec.id) { it = MP_ITINS[i]; break; }
    if (!it) { it = { id: rec.id, prod: true, code: rec.code, name: rec.name, region: rec.region, days: rec.days }; MP_ITINS.push(it); }
    else { it.days = rec.days; it.name = rec.name; it.code = rec.code; it.region = rec.region; it.loading = false; }
    it.rec = rec;
    MP_PROD.recs[rec.id] = rec;
    return it;
  }
  function mpTourGeoNote(rec) {
    if (!rec) return '';
    var pend = 0, approx = 0;
    (rec.pend || []).forEach(function (j) {
      var pl = rec.places[j.id];
      if (!pl) return;
      if (pl.pend) pend += 1;
      if (pl.approx) approx += 1;
    });
    if (pend) return '📍 장소 위치 확인 중… 남은 ' + pend + '곳 (일단 도시 위치에 옅은 점선 핀)';
    if (approx) return '📍 이름만으로 위치를 찾지 못한 ' + approx + '곳은 도시 위치에 옅은 점선 핀으로 표시했습니다';
    return '📍 지도에 ' + Object.keys(rec.places || {}).length + '곳을 표시했습니다';
  }
  /* 2026-12-27 — 지오코딩 이상치 방어 가드
     · 해외 상품에서는 출발·도착 관문 도시(인천·서울 등 허브)를 기준점으로 쓰지 않습니다.
       (예: 구이저우 일정의 '화과원 백궁'이 인천 근처라는 이유로 서울 좌표를 받아들이던 문제)
     · 상품 국가(cc)와 다른 나라 좌표는 버립니다.
     · 같은 날 도시 앵커 · 직전 장소 · 상품 중심 앵커에서 250km 이상 떨어진 결과는 버립니다.
     버려진 곳은 도시 위치의 옅은 점선 핀(폴백)으로 남고, 상태 문구도 바로 끝납니다. */
  function mpTourGeoAccept(job, hit) {
    if (!hit || !isFinite(hit.lat) || !isFinite(hit.lon)) return false;
    var overseas = (job.overseas != null) ? !!job.overseas : !!(job.cc && job.cc !== 'kr');
    if (overseas && hit.cc && job.cc && hit.cc !== job.cc) return false;
    var cands = [];
    if (job.anc) cands.push({ lat: job.anc[0], lon: job.anc[1] });
    (job.alts || []).forEach(function (c) {
      if (!c || !isFinite(c.lat) || !isFinite(c.lon)) return;
      if (overseas && c.n && mpTourIsHub(c.n)) return;
      cands.push(c);
    });
    if (job.center) cands.push(job.center);
    if (!cands.length) return true;
    var best = 1e9;
    for (var i = 0; i < cands.length; i++) {
      var d = mpHav(cands[i], hit);
      if (d < best) best = d;
    }
    return best <= 250;
  }
  function mpTourGeoRun(rec) {
    if (!rec || rec.geoStarted) return;
    rec.geoStarted = true;
    var jobs = (rec.pend || []).slice(0, 30);
    if (!jobs.length) { rec.done = true; return; }
    jobs.forEach(function (job) { var pl = rec.places[job.id]; if (pl) pl.pend = true; if (rec.center) job.center = rec.center; job.overseas = !!rec.overseas; });
    var left = jobs.length, t0 = Date.now(), netFail = 0, finished = false;
    function finishAll() {
      if (finished) return;
      finished = true; rec.done = true;
      jobs.forEach(function (job) { var pl = rec.places[job.id]; if (pl && pl.pend) pl.pend = false; });
      mpTourRepaint(rec);
    }
    function doneOne() { left -= 1; if (left <= 0) finishAll(); }
    /* 안전장치 — 외부 지오코더가 막혀도 20초 안에 '장소 위치 확인 중…' 상태를 반드시 끝냅니다 */
    setTimeout(finishAll, 20000);
    jobs.forEach(function (job) {
      mpUpQueue({
        run: function () {
          var pl = rec.places[job.id];
          if (!pl || pl.src === 'osm' || !pl.pend) { doneOne(); return Promise.resolve(); }
          if (MP_GEO_DOWN || finished || Date.now() - t0 > 16000) { pl.pend = false; doneOne(); return Promise.resolve(); }
          var tries = [];
          var cityList = [];
          if (job.city) cityList.push(job.city);
          (job.alts || []).forEach(function (c) { if (c.n && cityList.indexOf(c.n) < 0) cityList.push(c.n); });
          cityList.forEach(function (cn) {
            if (job.q.toLowerCase().indexOf(String(cn).toLowerCase()) < 0 && tries.length < 3) tries.push(job.q + ' ' + cn);
          });
          tries.push(job.q);
          var idx = 0;
          function att() {
            if (idx >= tries.length || finished || Date.now() - t0 > 16000) { pl.pend = false; doneOne(); return Promise.resolve(); }
            var q = tries[idx++];
            return mpGeoSearch(q, job.cc).then(function (hit) {
              if (hit && mpTourGeoAccept(job, hit)) {
                pl.lat = hit.lat; pl.lon = hit.lon; pl.src = 'osm'; pl.approx = false; pl.pend = false;
                delete pl.anc;
                MP_ITINS_SYNC_PLACES(rec);
                mpTourRepaint(rec);
                doneOne();
                return null;
              }
              if (hit) return att();
              if (MP_GEO_FAIL > 0) netFail += 1;
              return att();
            });
          }
          return att();
        }
      });
    });
  }
  function MP_ITINS_SYNC_PLACES(rec) {
    Object.keys(rec.places || {}).forEach(function (id) {
      var pl = rec.places[id];
      if (pl && pl.lat && MP_PLACES[id]) { MP_PLACES[id].lat = pl.lat; MP_PLACES[id].lon = pl.lon; MP_PLACES[id].src = pl.src; MP_PLACES[id].approx = pl.approx; MP_PLACES[id].pend = pl.pend; }
    });
  }
  function mpTourRepaint(rec) {
    if (MP.itin !== rec.id) return;
    var legs = $('#mpLegs'), sums = $('#mpSums'), cap = $('#mpCap');
    if (legs) legs.innerHTML = mpLegsHTML();
    if (sums) sums.innerHTML = mpSumsHTML();
    if (cap) cap.innerHTML = mpCapText();
    var geo = $('#mpProdGeo');
    if (geo) geo.textContent = mpTourGeoNote(rec);
    /* 2026-12-27 — 기본 진입(올린 상품 지도 채널)의 상태 문구도 같이 갱신 (전에는 '확인 중…'에서 멈췄음) */
    var chSub = $('#mpProdChSub');
    if (chSub && MP_PROD.mode === 'channel') {
      var cur = mpTourFind(MP_PROD.code);
      if (cur) chSub.textContent = [cur.code, mpTourRegion(cur), mpTourDaysCount(cur) ? mpTourDaysCount(cur) + '일' : ''].filter(Boolean).join(' · ') + ' · ' + mpTourGeoNote(rec);
    }
    mpGeo(); mpPaint();
  }

  /* ---- Supabase 상품 읽기 ---- */
  function mpSbGet(path) {
    return fetch(MP_SB.url + '/rest/v1/' + path, {
      headers: { apikey: MP_SB.key, Authorization: 'Bearer ' + MP_SB.key, Accept: 'application/json' }
    }).then(function (r) {
      if (!r.ok) return r.text().then(function (x) { throw new Error('supabase ' + r.status); });
      return r.json();
    });
  }
  function mpTourSelectFields() {
    return 'code,title_ko,title_en,region,days,nights,itinerary,summary_ko,sort';
  }
  function mpTourFind(code) {
    if (!code || !MP_PROD.list) return null;
    for (var i = 0; i < MP_PROD.list.length; i++) if (MP_PROD.list[i].code === code) return MP_PROD.list[i];
    return null;
  }
  function mpTourPayload(code) {
    try {
      var raw = localStorage.getItem(MP_TOUR_PAY + code);
      if (!raw) return null;
      var p = JSON.parse(raw);
      if (p && p.code === code && Array.isArray(p.itinerary) && p.itinerary.length) return p;
    } catch (e) { }
    return null;
  }
  function mpTourLoadAll(then) {
    if (MP_PROD.list) { then(MP_PROD.list); return; }
    MP_PROD.cbs.push(then);
    if (MP_PROD.busy) return;
    MP_PROD.busy = true;
    mpSbGet('products?select=' + mpTourSelectFields() + '&is_active=eq.true&is_hidden=eq.false&site=in.(both,mantoman)&order=sort.asc')
      .then(function (rows) {
        MP_PROD.list = (Array.isArray(rows) ? rows : []).filter(function (r) { return r && r.code; });
        MP_PROD.busy = false; MP_PROD.err = '';
        var cbs = MP_PROD.cbs; MP_PROD.cbs = [];
        cbs.forEach(function (f) { try { f(MP_PROD.list); } catch (e) { } });
      })
      .catch(function (e) {
        MP_PROD.busy = false; MP_PROD.err = (e && e.message) || 'fetch';
        MP_PROD.list = [];
        var cbs = MP_PROD.cbs; MP_PROD.cbs = [];
        cbs.forEach(function (f) { try { f(MP_PROD.list); } catch (e2) { } });
      });
  }
  function mpTourLoadOne(code, then) {
    var pay = mpTourPayload(code);
    if (pay) {
      var it0 = pay.itinerary;
      then({
        code: pay.code, title_ko: pay.title || pay.code, title_en: pay.titleEn || '',
        region: pay.region || '', days: pay.days || 0, nights: pay.nights || 0,
        itinerary: typeof it0 === 'string' ? it0 : (Array.isArray(it0) ? it0 : []), _payload: true
      });
      return;
    }
    var hit = mpTourFind(code);
    if (hit) { then(hit); return; }
    mpSbGet('products?select=' + mpTourSelectFields() + '&code=eq.' + encodeURIComponent(code) + '&limit=1')
      .then(function (rows) {
        var r = (rows && rows[0]) || null;
        then(r);
      })
      .catch(function (e) {
        MP_PROD.err = (e && e.message) || 'fetch';
        then(null);
      });
  }
  function mpTourSelect(code, opt) {
    opt = opt || {};
    var p = mpTourFind(code);
    if (!p) return;
    MP_PROD.code = code; MP_PROD.cur = p;
    var rec = mpTourBuild(p);
    mpTourRegister(rec);
    MP.itin = rec.id; MP.day = 0; MP_VIEW = null;
    if (opt.channel && !opt.keepStore) writeStore(MP_CH_KEY, { code: code });
    mpRepaintAll();
    mpHeadSync();
    mpTourGeoRun(rec);
  }
  function mpTourBootOne(code) {
    mpTourLoadOne(code, function (p) {
      if (MP_PROD.mode !== 'tour' || MP_PROD.code !== code) return;
      if (!p) {
        for (var i = 0; i < MP_ITINS.length; i++) if (MP_ITINS[i].id === 'tour-' + code) MP_ITINS[i].loading = false;
        mpRepaintAll(); mpHeadSync();
        return;
      }
      MP_PROD.cur = p;
      var rec = mpTourBuild(p);
      mpTourRegister(rec);
      MP.itin = rec.id;
      MP_VIEW = null;          /* 상품 핀 전체가 보이도록 지도 시야를 다시 맞춥니다 */
      mpRepaintAll();
      mpHeadSync();
      mpTourGeoRun(rec);
    });
  }
  function mpTourChannelBoot() {
    mpTourLoadAll(function (list) {
      if (MP_PROD.mode !== 'channel') return;
      var st = readStore(MP_CH_KEY, null);
      var code = (st && st.code && mpTourFind(st.code)) ? st.code : '';
      if (!code && list.length) {
        for (var i = 0; i < list.length; i++) { if (mpTourHasRows(list[i])) { code = list[i].code; break; } }
        if (!code) code = list[0].code;
      }
      if (code) mpTourSelect(code, { channel: true, keepStore: true });
      else mpRepaintAll();
    });
  }
  function mpProdOpenChannel() {
    MP_PROD.mode = 'channel'; MP_PROD.code = ''; MP_PROD.cur = null;
    MP.day = 0; MP_VIEW = null;
    try { history.pushState(null, '', location.pathname); } catch (e) { }
    mpHeadSync();
    mpRepaintAll();
    mpTourChannelBoot();
  }
  function mpHeadSync() {
    var ttl = document.querySelector('.mm-map-title b'), sub = document.querySelector('.mm-map-title small');
    if (MP_PROD.mode === 'tour') {
      var p = MP_PROD.cur;
      var name = p ? mpTourTitleOf(p) : MP_PROD.code;
      if (ttl) ttl.textContent = name || '여행 지도 · 동선';
      if (sub) sub.textContent = MP_PROD.code + (p ? ' · ' + mpTourRegion(p) : '') + ' · 상품 전용 동선';
      document.title = (name ? name + ' · ' : '') + '여행 지도 · 동선 | 맨투맨코리아';
    } else {
      if (ttl) ttl.textContent = '여행 지도 · 동선';
      if (sub) sub.textContent = '올린 상품 지도 채널 · 맨투맨코리아';
      document.title = '여행 지도 · 동선 | 맨투맨코리아';
    }
  }
  /* ---- 화면: ① 상품 1개 동선 카드 / ② 올린 상품 지도 채널 카드 ---- */
  function mpProdPanelHTML(itin) {
    if (MP_PROD.mode === 'tour') {
      var p = MP_PROD.cur;
      var loading = !p && !!(itin && itin.loading);
      var title = p ? mpTourTitleOf(p) : (loading ? '상품 동선을 불러오는 중…' : '상품을 찾지 못했습니다');
      var sub = '';
      if (p) sub = [mpTourDaysCount(p) ? mpTourDaysCount(p) + '일' : '', (p.days ? '' : ''), mpTourRegion(p), '상품 하단 「지도에서 동선 보기」에서 연결'].filter(Boolean).join(' · ');
      return '<div class="mp-prod mp-prod--one" id="mpProdPanel" data-mode="tour" data-code="' + esc(MP_PROD.code) + '">' +
        '<div class="mp-prod-h"><span class="mp-prod-ico">📍</span><div><b>지금 보는 상품 · 1개 동선</b>' +
        '<small>' + esc(MP_PROD.code) + (p ? ' · ' + esc(mpTourRegion(p)) : '') + '</small></div></div>' +
        '<h3 class="mp-prod-t" id="mpProdTitle">' + esc(title) + '</h3>' +
        (p ? '<p class="mp-prod-s">' + esc(sub) + '</p>' : '') +
        (p && itin && itin.rec ? '<p class="mp-prod-geo" id="mpProdGeo">' + esc(mpTourGeoNote(itin.rec)) + '</p>' : '') +
        (!p && !loading ? '<p class="mp-prod-s">상품 정보를 불러오지 못했습니다. 잠시 뒤 다시 열어 주세요.</p>' : '') +
        (!MP_PROD.cur && loading ? '<p class="mp-prod-geo">상품 일정을 불러와 동선을 그리는 중…</p>' : '') +
        '<button type="button" class="mp-prod-all" data-act="mp-prod-channel">🗂 올린 상품 지도 채널에서 전체 보기 →</button>' +
        '</div>';
    }
    var list = MP_PROD.list || [];
    var sel = MP_PROD.code;
    var dom = [], out = [];
    list.forEach(function (x) {
      var rg = String(x.region || '').toLowerCase();
      (MP_KR_REGIONS[rg] ? dom : out).push(x);
    });
    function optGroup(arr, label) {
      if (!arr.length) return '';
      return '<optgroup label="' + esc(label) + '">' + arr.map(function (x) {
        var nm = mpTourTitleOf(x);
        return '<option value="' + esc(x.code) + '"' + (x.code === sel ? ' selected' : '') + '>' + esc(nm) + '</option>';
      }).join('') + '</optgroup>';
    }
    var opts = optGroup(dom, '🇰🇷 국내 올린 상품') + optGroup(out, '✈️ 해외 올린 상품');
    if (!opts) opts = '<option value="">' + (MP_PROD.busy ? '올린 상품을 불러오는 중…' : '올린 상품이 없습니다') + '</option>';
    var cur = sel ? mpTourFind(sel) : null;
    var meta = '';
    if (cur) {
      meta = [cur.code, mpTourRegion(cur), mpTourDaysCount(cur) ? mpTourDaysCount(cur) + '일' : ''].filter(Boolean).join(' · ');
      if (itin && itin.rec) meta += ' · ' + mpTourGeoNote(itin.rec);
    } else if (MP_PROD.err) meta = '올린 상품 목록을 불러오지 못했습니다 (' + MP_PROD.err + ')';
    else meta = '내가 올린 상품 ' + list.length + '개 — 고르면 그 상품의 동선을 지도에 그립니다';
    return '<div class="mp-prod mp-prod--ch" id="mpProdPanel" data-mode="channel">' +
      '<div class="mp-prod-h"><span class="mp-prod-ico">🗂</span><div><b>올린 상품 지도 채널</b>' +
      '<small>' + (MP_PROD.busy ? '올린 상품 목록을 불러오는 중…' : ('Supabase에 올린 상품 ' + list.length + '개 · 상품 하단 버튼과 별도 채널')) + '</small></div></div>' +
      '<select id="mpProdSel" class="mp-select" data-act="mp-prod-sel" aria-label="올린 상품 선택">' + opts + '</select>' +
      '<p class="mp-prod-s" id="mpProdChSub">' + esc(meta) + '</p>' +
      '</div>';
  }

  /* ---- 이 일정 한 줄 소개(파일명·일수·장소 수) ---- */
  function mpItinSub(itin) {
    if (itin && itin.prod) {
      var bits0 = [itin.code, mpTourRegion(itin), (itin.days || []).length ? t('up.days', { n: itin.days.length }) : ''].filter(Boolean);
      return '<p class="mp-sub1">' + esc(bits0.join(' · ')) + '</p>';
    }
    if (!itin || !itin.up) return '<p class="mp-sub1">' + esc(t('mp.is.' + itin.id)) + '</p>';
    var rec = mpUpGet(itin.id);
    var bits = [];
    if (rec) {
      bits.push(rec.file);
      bits.push(t('up.days', { n: rec.days.length }));
      bits.push(t('up.places', { n: mpUpCount(rec) }));
    }
    return '<p class="mp-sub1">' + esc(bits.join(' · ')) + '</p>' + (rec ? mpUpTools(rec) : '');
  }

  /* ---- 업로드 카드 ---- */
  function mpUpCard() {
    var n = mpUpList().length;
    return '<div class="mp-up" id="mpUpCard">' +
      '<div class="mp-up-h"><span class="mp-up-ico">📄</span><div>' +
      '<b>' + esc(t('up.title')) + '</b><small>' + esc(t('up.sub')) + '</small></div></div>' +
      /* 끌어 놓기 — 드롭존(라벨)은 눌러도 파일 선택창이 열립니다 */
      '<label class="mp-up-drop" id="mpUpDrop" for="mpUpFile">' + ic.upload +
      '<span>' + esc(t('up.drop')) + '</span></label>' +
      /* 클릭·터치용 — 누구나 한눈에 보는 첨부파일 선택 버튼 */
      '<div class="mp-up-pickrow">' +
      '<button type="button" class="mp-up-pick" id="mpUpPick" data-act="mp-up-pick">' +
      '<span class="mp-up-pickico" aria-hidden="true">📎</span>' +
      '<span>' + esc(t('up.pick')) + '</span></button>' +
      '<span class="mp-up-types">' + esc(t('up.types')) + '</span></div>' +
      '<input type="file" id="mpUpFile" class="mp-up-input" accept=".xlsx,.xls,.docx,.doc,.pptx,.ppt,.pdf,.csv,.txt" data-act="mp-up-file">' +
      '<div class="mp-up-st' + (MP_UP_ST.msg || MP_UP_ST.file ? ' show ' + (MP_UP_ST.kind || 'run') : '') + '" id="mpUpSt">' +
      mpUpStInner() + '</div>' +
      '<div class="mp-up-f"><button type="button" class="mp-chip" data-act="mp-up-sample">' + ic.file +
      '<span>' + esc(t('up.sample')) + '</span></button>' +
      '<span class="mp-up-note">' + esc(t('up.limit')) + '</span></div>' +
      '</div>';
  }
  function mpUpTools(rec) {
    return '<div class="mp-up-tools">' +
      '<button type="button" class="mp-chip" data-act="mp-up-retry" data-id="' + esc(rec.id) + '">' +
      ic.compass + '<span>' + esc(t('up.retry')) + '</span></button>' +
      '<button type="button" class="mp-chip" data-act="mp-up-del" data-id="' + esc(rec.id) + '">' +
      ic.trash + '<span>' + esc(t('up.del')) + '</span></button></div>';
  }
  function mpMissHTML(itin) {
    if (!itin || !itin.up) return '';
    var rec = mpUpGet(itin.id);
    if (!rec) return '';
    var miss = (rec.miss || []).filter(function (m) { return rec.places[m.id] && !rec.places[m.id].lat; });
    var nPlace = mpUpCount(rec);
    var approx = Object.keys(rec.places || {}).filter(function (id) { return rec.places[id] && rec.places[id].approx; }).length;
    var approxNote = approx ? '<p class="mp-note mp-note--approx">' + esc(t('up.approx', { n: approx })) + '</p>' : '';
    var html = '';
    if (!nPlace) html += '<p class="mp-note" style="margin:0 0 6px;color:#A2452A;font-weight:800">' + esc(t('up.noPlace')) + '</p>';
    if (!miss.length) return html + approxNote;
    html += '<div class="mp-miss"><h5>' + esc(t('up.missing', { n: miss.length })) + '</h5>' +
      miss.map(function (m) {
        return '<a href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(m.name) +
          '" target="_blank" rel="noopener">📍 ' + esc(m.name) + '</a>';
      }).join('') +
      '<p class="mp-note" style="margin:6px 0 0">' + esc(t('up.missingHint')) + '</p>' +
      (rec.geoDown ? '<p class="mp-note" style="margin:6px 0 0;color:#A2452A;font-weight:800">' + esc(t('up.geoDown')) + '</p>' : '') +
      '</div>';
    return html + approxNote;
  }

  /* ---- 관광지 정보 카드 (위키백과) ---- */
  var MP_INFO = { id: '', busy: false, data: null };
  function mpWiki(name, cb) {
    var key = 'w|' + (state.lang || 'ko') + '|' + name;
    var cache = readStore(MP_WIKI_KEY, {});
    if (cache && cache[key]) { cb(cache[key]); return; }
    var langs = [];
    if (state.lang === 'ko' || state.lang === 'zh' || state.lang === 'ja' || state.lang === 'ru') langs.push(state.lang);
    if (langs.indexOf('ko') < 0) langs.push('ko');
    if (langs.indexOf('en') < 0) langs.push('en');
    var i = 0, done = false, netFail = 0, t0 = Date.now();
    function finish(v) {
      if (done) return;
      done = true;
      var c2 = readStore(MP_WIKI_KEY, {});
      c2[key] = v;
      var ks = Object.keys(c2);
      if (ks.length > 200) { for (var j = 0; j < ks.length - 160; j++) delete c2[ks[j]]; }
      writeStore(MP_WIKI_KEY, c2);
      cb(v);
    }
    function next() {
      if (done) return;
      if (i >= langs.length) { finish({ none: 1 }); return; }
      var lg = langs[i++];
      mpFetchJson('https://' + lg + '.wikipedia.org/w/api.php?action=query&list=search&srlimit=1&format=json&origin=*&srsearch=' +
        encodeURIComponent(name), 6000).then(function (j) {
          if (j === null) {
            netFail += 1;
            /* 두 번 막히면(약 12초) 더 기다리지 않고 "소개 없음"으로 정리합니다 */
            if (netFail >= 2 || Date.now() - t0 > 12000) { finish({ none: 1 }); return; }
            return next();
          }
          var hit = j && j.query && j.query.search && j.query.search[0];
          if (!hit) return next();
          var title = hit.title;
          return mpFetchJson('https://' + lg + '.wikipedia.org/api/rest_v1/page/summary/' +
            encodeURIComponent(String(title).replace(/ /g, '_')), 6000).then(function (s2) {
              if (s2 === null) {
                netFail += 1;
                if (netFail >= 2 || Date.now() - t0 > 12000) { finish({ none: 1 }); return; }
                return next();
              }
              if (!s2 || !s2.extract) return next();
              finish({
                title: s2.title || title, extract: s2.extract, lang: lg,
                thumb: (s2.thumbnail && s2.thumbnail.source) || '',
                url: (s2.content_urls && s2.content_urls.desktop && s2.content_urls.desktop.page) ||
                  ('https://' + lg + '.wikipedia.org/wiki/' + encodeURIComponent(title))
              });
            });
        });
    }
    next();
  }
  function mpInfoOpen(pid) {
    var p = mpPlace(pid);
    if (!p) return;
    MP_INFO = { id: pid, busy: true, data: null };
    var sheet = $('#mpSheet');
    if (sheet) { sheet.hidden = false; }
    mpSheetPaint();
    mpWiki(p.q || mpNm(p), function (w) {
      if (MP_INFO.id !== pid) return;
      MP_INFO.busy = false;
      MP_INFO.data = w;
      mpSheetPaint();
    });
  }
  function mpInfoClose() {
    MP_INFO = { id: '', busy: false, data: null };
    var sheet = $('#mpSheet');
    if (sheet) sheet.hidden = true;
  }
  function mpSheetPaint() {
    var box = $('#mpSheetBody');
    if (!box) return;
    var p = mpPlace(MP_INFO.id);
    if (!p) { box.innerHTML = ''; return; }
    var w = MP_INFO.data;
    var dist = '';
    var from = null;
    if (MP.gps) from = MP.gps;
    else {
      var itin = mpItinOf(MP.itin);
      var d0 = (itin.days || [])[0];
      if (d0 && d0.stops && d0.stops.length) from = mpPlace(d0.stops[0].p);
    }
    if (from && p.lat) {
      var km = mpHav({ lat: from.lat, lon: from.lon }, { lat: p.lat, lon: p.lon });
      dist = t('info.fromHere', { d: km >= 1 ? (Math.round(km * 10) / 10).toFixed(1) + ' km' : Math.round(km * 1000) + ' m' });
    }
    var html = '<div class="mp-sh-top"><span class="mp-sh-k" style="background:' + mpKCol(p.k) + '">' +
      esc(t('mp.k.' + p.k) || '') + '</span></div>' +
      '<h3 class="mp-sh-t">' + esc(mpNm(p) || p.q || '') + '</h3>';
    if (!p.lat) {
      html += '<p class="mp-sh-b">' + esc(t('info.none')) + '</p>';
    } else if (MP_INFO.busy) {
      html += '<p class="mp-sh-b mp-sh-load">' + esc(t('info.loading')) + '</p>';
    } else if (!w || w.none) {
      html += '<p class="mp-sh-b">' + esc(t('info.none')) + '</p>';
    } else {
      if (w.thumb) html += '<img class="mp-sh-img" src="' + esc(w.thumb) + '" alt="" loading="lazy" referrerpolicy="no-referrer">';
      html += '<p class="mp-sh-b">' + esc(w.extract) + '</p>';
    }
    html += '<p class="mp-sh-m">' + (p.lat ? esc(p.lat.toFixed(4) + ', ' + p.lon.toFixed(4)) : '') +
      (dist ? ' · ' + esc(dist) : '') + '</p>' +
      '<div class="mp-sh-btns">' +
      (p.lat ? '<button type="button" class="mp-chip" data-act="mp-info-show" data-id="' + esc(p.id) + '">' + ic.map + '<span>' + esc(t('info.show')) + '</span></button>' : '') +
      (p.lat ? '<button type="button" class="mp-chip" data-act="mp-info-nav" data-id="' + esc(p.id) + '">' + ic.compass + '<span>' + esc(t('info.nav')) + '</span></button>' : '') +
      (w && w.url ? '<a class="mp-chip" href="' + esc(w.url) + '" target="_blank" rel="noopener">' + ic.info + '<span>' + esc(t('info.more')) + '</span></a>' : '') +
      (p.lat ? '<a class="mp-chip" href="https://www.google.com/maps/search/?api=1&query=' + p.lat + ',' + p.lon + '" target="_blank" rel="noopener">' + ic.pin + '<span>Google</span></a>' : '') +
      '</div>' +
      '<p class="mp-note">' + esc(t('mp.attrib')) + ' · Wikipedia</p>';
    box.innerHTML = html;
  }

  /* ---- 길찾기 ---- */
  function mpnLabel(p) {
    if (!p) return '';
    return mpNm(p) || p.name || p.q || '';
  }
  function mpnA() {
    if (MPN.from === 'gps') return MP.gps || null;
    if (MPN.from === 'free') return MPN.fromP;
    return mpPlace(MPN.from) || null;
  }
  function mpnB() {
    if (MPN.to === 'gps') return MP.gps || null;
    if (MPN.to === 'free') return MPN.toP;
    return mpPlace(MPN.to) || null;
  }
  function mpnOpts(sel) {
    var itin = mpItinOf(MP.itin);
    var seen = {}, out = '<option value="">—</option>';
    out += '<option value="gps"' + (sel === 'gps' ? ' selected' : '') + '>' + esc(t('mp.gps')) + '</option>';
    out += '<option value="free"' + (sel === 'free' ? ' selected' : '') + '>' + esc(t('nav.free')) + '</option>';
    (itin.days || []).forEach(function (d) {
      (d.stops || []).forEach(function (s) {
        if (seen[s.p]) return;
        seen[s.p] = 1;
        var p = mpPlace(s.p);
        if (!p) return;
        out += '<option value="' + esc(p.id) + '"' + (sel === p.id ? ' selected' : '') + '>' +
          esc(mpNm(p)) + ' · ' + esc(t('mp.k.' + p.k)) + '</option>';
      });
    });
    return out;
  }
  function mpNavHTML() {
    var a = mpnA(), b = mpnB();
    return '<div class="mp-panel">' +
      '<h4>' + ic.compass + esc(t('nav.title')) + '</h4>' +
      '<p class="mp-sub1">' + esc(t('nav.sub')) + '</p>' +
      '<div class="mp-two">' +
      '<div class="mp-field"><label for="mpnFrom">' + esc(t('mp.from')) + '</label>' +
      '<select id="mpnFrom" class="mp-select" data-act="mpn-from">' + mpnOpts(MPN.from) + '</select>' +
      (MPN.from === 'free' ? '<div class="mp-freerow"><input id="mpnFromTxt" class="mp-select" type="text" value="' +
        esc(MPN.ftxt) + '" placeholder="' + esc(t('nav.freePh')) + '"><button type="button" class="mp-chip" data-act="mpn-find" data-w="from">' +
        esc(t('nav.find')) + '</button></div>' : '') + '</div>' +
      '<div class="mp-field"><label for="mpnTo">' + esc(t('mp.to')) + '</label>' +
      '<select id="mpnTo" class="mp-select" data-act="mpn-to">' + mpnOpts(MPN.to) + '</select>' +
      (MPN.to === 'free' ? '<div class="mp-freerow"><input id="mpnToTxt" class="mp-select" type="text" value="' +
        esc(MPN.ttxt) + '" placeholder="' + esc(t('nav.freePh')) + '"><button type="button" class="mp-chip" data-act="mpn-find" data-w="to">' +
        esc(t('nav.find')) + '</button></div>' : '') + '</div>' +
      '</div>' +
      '<div class="mp-rowbtns" style="margin-top:8px">' +
      '<button type="button" class="mp-btn" data-act="mpn-go">' + ic.search + '<span>' + esc(t('mp.go')) + '</span></button>' +
      '<button type="button" class="mp-chip" data-act="mpn-swap">' + ic.swap + '<span>' + esc(t('mp.swap')) + '</span></button>' +
      '</div></div>' + mpnResultHTML(a, b);
  }
  function mpnResultHTML(a, b) {
    if (!a || !b) return '<div class="mp-panel"><p class="mp-note" style="margin:0">' + esc(t('nav.pick')) + '</p></div>';
    var res = MPN.res;
    if (!res) {
      var e = mpEstimate(a, b);
      res = { m: e.m, s: e.s, est: true };
    }
    var transit = MP.mode === 'transit';
    var links = mpnLinks(a, b);
    var html = '<div class="mp-panel">' +
      '<p class="mp-legtype">' + esc(mpnLabel(a)) + ' → ' + esc(mpnLabel(b)) + '</p>' +
      '<div class="mp-sums" style="margin-top:6px">' +
      '<div class="mp-sum"><small>' + esc(t('nav.dist')) + '</small><b>' + mpKm(res.m) + '</b></div>' +
      '<div class="mp-sum"><small>' + esc(t('nav.time')) + '</small><b>' + (transit ? '≈ ' + mpDur(res.s) : mpDur(res.s)) + '</b></div>' +
      '</div>' +
      '<p class="mp-caption">' + (transit ? t('mp.mode.transit') + ' · ' + t('mp.est') :
        (res.est ? t('mp.est') + ' · ' + t('mp.est.note') : t('mp.real'))) + '</p>' +
      (transit ? '<p class="mp-transit">' + esc(t('nav.transit')) + '</p>' : '') +
      '<h5 class="mp-navh">' + esc(t('nav.appTitle')) + '</h5>' +
      '<div class="mp-navrow">' +
      '<a class="mp-navbtn k" href="' + esc(links.kakao.web) + '" data-act="mpn-app" data-app="kakao" data-scheme="' +
      esc(links.kakao.scheme) + '" data-web="' + esc(links.kakao.web) + '">' + ic.pin + '<span>카카오내비</span></a>' +
      '<a class="mp-navbtn n" href="' + esc(links.naver.web) + '" data-act="mpn-app" data-app="naver" data-scheme="' +
      esc(links.naver.scheme) + '" data-web="' + esc(links.naver.web) + '">' + ic.pin + '<span>네이버지도</span></a>' +
      '<a class="mp-navbtn g" href="' + esc(links.google.web) + '" data-act="mpn-app" data-app="google" data-scheme="' +
      esc(links.google.web) + '" data-web="' + esc(links.google.web) + '">' + ic.compass + '<span>구글맵</span></a>' +
      '</div>' +
      '<p class="mp-note">' + esc(t('mp.osrm.note')) + '</p></div>';
    return html;
  }
  function mpnLinks(a, b) {
    var an = mpnLabel(a), bn = mpnLabel(b);
    var md = MP.mode === 'walk' ? 'walk' : MP.mode === 'transit' ? 'transit' : 'car';
    var naverMode = MP.mode === 'walk' ? 'walk' : MP.mode === 'transit' ? 'public' : 'car';
    return {
      kakao: {
        scheme: 'kakaonavi://navigate?name=' + encodeURIComponent(bn) + '&x=' + b.lon + '&y=' + b.lat,
        web: 'https://map.kakao.com/link/to/' + encodeURIComponent(bn) + ',' + b.lat + ',' + b.lon
      },
      naver: {
        scheme: 'nmap://route/' + naverMode + '?slat=' + a.lat + '&slng=' + a.lon + '&sname=' + encodeURIComponent(an) +
          '&dlat=' + b.lat + '&dlng=' + b.lon + '&dname=' + encodeURIComponent(bn) + '&appname=com.memberstour.map',
        web: 'https://map.naver.com/p/directions/' + a.lon + ',' + a.lat + ',' + encodeURIComponent(an) + '/' +
          b.lon + ',' + b.lat + ',' + encodeURIComponent(bn) + '/-/' + naverMode
      },
      google: {
        scheme: 'https://www.google.com/maps/dir/?api=1&origin=' + a.lat + ',' + a.lon + '&destination=' + b.lat + ',' + b.lon +
          '&travelmode=' + (md === 'walk' ? 'walking' : md === 'transit' ? 'transit' : 'driving'),
        web: 'https://www.google.com/maps/dir/?api=1&origin=' + a.lat + ',' + a.lon + '&destination=' + b.lat + ',' + b.lon +
          '&travelmode=' + (md === 'walk' ? 'walking' : md === 'transit' ? 'transit' : 'driving')
      }
    };
  }
  function mpnOpen(el) {
    var app = el.getAttribute('data-app');
    var web = el.getAttribute('data-web') || '';
    var scheme = el.getAttribute('data-scheme') || web;
    if (app === 'google') { window.open(web, '_blank', 'noopener'); return; }
    var hid = false;
    var onHide = function () { hid = true; };
    document.addEventListener('visibilitychange', onHide);
    try { window.location.href = scheme; } catch (e) { }
    setTimeout(function () {
      document.removeEventListener('visibilitychange', onHide);
      if (!hid && !document.hidden) window.open(web, '_blank', 'noopener');
    }, 1000);
  }
  function mpnGo() {
    var a = mpnA(), b = mpnB();
    if (!a || !b) { toast(t('nav.pick')); return; }
    if (a.lat === b.lat && a.lon === b.lon) { toast(t('nav.same')); return; }
    MPN.res = null; MPN.path = null;
    MP_VIEW = null;
    if (MP.mode === 'transit') {
      var e = mpEstimate(a, b);
      MPN.res = { m: e.m, s: e.s, est: true };
      mpPaintSide(); mpGeo(); mpPaint();
      return;
    }
    var base = MP.mode === 'walk' ? MP_FOOT : MP_OSRM;
    var url = base + a.lon + ',' + a.lat + ';' + b.lon + ',' + b.lat + '?overview=full&geometries=geojson&alternatives=false';
    MPN.busy = true;
    mpFetchJson(url, 8000).then(function (j) {
      MPN.busy = false;
      var r = j && j.routes && j.routes[0];
      if (r) {
        MPN.res = { m: r.distance, s: r.duration, est: false };
        var path = [];
        ((r.geometry && r.geometry.coordinates) || []).forEach(function (c) { path.push([c[1], c[0]]); });
        MPN.path = path;
      } else {
        var e2 = mpEstimate(a, b);
        MPN.res = { m: e2.m, s: e2.s, est: true };
      }
      mpPaintSide(); mpGeo(); mpPaint();
    });
  }
  function mpnFind(which) {
    var txt = which === 'from' ? ($('#mpnFromTxt') ? $('#mpnFromTxt').value : MPN.ftxt)
      : ($('#mpnToTxt') ? $('#mpnToTxt').value : MPN.ttxt);
    txt = String(txt || '').trim();
    if (!txt) return;
    if (which === 'from') MPN.ftxt = txt; else MPN.ttxt = txt;
    var hit = mpKnowFind(txt);
    var done = function (p) {
      if (!p) { toast(t('nav.notFound')); return; }
      var obj = {
        id: 'nav-' + which, k: p.k || 'city', c: p.c || 'kr', lat: p.lat, lon: p.lon,
        n: { ko: p.name || txt, en: p.name || txt, zh: p.name || txt, ja: p.name || txt,
             ru: p.name || txt, es: p.name || txt, vi: p.name || txt }, custom: true
      };
      if (which === 'from') MPN.fromP = obj; else MPN.toP = obj;
      MPN.res = null; MPN.path = null; MP_VIEW = null;
      mpPaintSide(); mpGeo(); mpPaint();
    };
    if (hit) { done({ lat: hit.lat, lon: hit.lon, k: hit.k, c: hit.c, name: mpNm(hit) }); return; }
    mpGeoSearch(txt, '').then(function (r) {
      if (!r) { toast(t('nav.notFound')); return; }
      done({ lat: r.lat, lon: r.lon, k: 'city', c: r.cc || 'kr', name: r.name || txt });
    });
  }

  /* ---- 화면 조각 ---- */
  function mpInfoSheetHTML() {
    return '<div class="mp-sheet" id="mpSheet" hidden>' +
      '<div class="mp-sheet-bg" data-act="mp-info-close"></div>' +
      '<div class="mp-sheet-c" role="dialog" aria-modal="true">' +
      '<button type="button" class="mp-sheet-x" data-act="mp-info-close" aria-label="' + esc(t('info.close')) + '">' + ic.close + '</button>' +
      '<div id="mpSheetBody"></div></div></div>';
  }
  function mpKindLegend() {
    var rows = [['attraction', t('mp.k.attraction')], ['food', t('mp.k.food')], ['hotel', t('mp.k.hotel')], ['airport', t('mp.k.airport')]];
    return '<div class="mp-klegend">' + rows.map(function (r) {
      return '<i><b style="background:' + mpKCol(r[0]) + '"></b>' + esc(r[1]) + '</i>';
    }).join('') + '</div>';
  }

  /* ---- 액션 ---- */
  function mpUpAct(act, el) {
    if (act === 'mp-up-file') {
      var f = el.files && el.files[0];
      if (f) mpUpFile(f);
      try { el.value = ''; } catch (err) { /* 같은 파일을 다시 골라도 다시 읽도록 */ }
      return;
    }
    if (act === 'mp-up-pick') { mpUpPick(); return; }
    if (act === 'mp-up-sample') { mpUpSample(); return; }
    if (act === 'mp-up-del') { mpUpDelete(el.getAttribute('data-id')); return; }
    if (act === 'mp-up-retry') { mpUpRetry(el.getAttribute('data-id')); return; }
    if (act === 'mp-info' || act === 'mp-pin-info') { mpInfoOpen(el.getAttribute('data-p') || el.getAttribute('data-id')); return; }
    if (act === 'mp-info-close') { mpInfoClose(); return; }
    if (act === 'mp-info-show') {
      var p = mpPlace(el.getAttribute('data-id'));
      if (p && p.lat) { MP_VIEW = { z: 14, lat: p.lat, lon: p.lon }; mpInfoClose(); mpPaint(); }
      return;
    }
    if (act === 'mp-info-nav') {
      var p2 = mpPlace(el.getAttribute('data-id'));
      if (!p2) return;
      MPN.to = p2.id;
      MP.tab = 'nav';
      MPN.res = null; MPN.path = null;
      MP_VIEW = null;
      mpInfoClose();
      mpRepaintAll();
      return;
    }
    if (act === 'mpn-from') { MPN.from = el.value; MPN.res = null; MPN.path = null; MP_VIEW = null; mpPaintSide(); mpGeo(); mpPaint(); return; }
    if (act === 'mpn-to') { MPN.to = el.value; MPN.res = null; MPN.path = null; MP_VIEW = null; mpPaintSide(); mpGeo(); mpPaint(); return; }
    if (act === 'mpn-find') { mpnFind(el.getAttribute('data-w') || 'to'); return; }
    if (act === 'mpn-go') { mpnGo(); return; }
    if (act === 'mpn-app') { mpnOpen(el); return; }
    if (act === 'mpn-swap') {
      var f2 = MPN.from, t3 = MPN.to, fa = MPN.fromP, fb = MPN.toP, ft = MPN.ftxt, tt = MPN.ttxt;
      MPN.from = t3; MPN.to = f2; MPN.fromP = fb; MPN.toP = fa; MPN.ftxt = tt; MPN.ttxt = ft;
      MPN.res = null; MPN.path = null;
      mpPaintSide(); mpGeo(); mpPaint();
      return;
    }
  }
  function mpUpBindDnD() {
    var card = $('#mpUpCard');
    if (!card || card._bound) return;
    card._bound = true;
    var zone = $('#mpUpDrop') || card;
    ['dragenter', 'dragover'].forEach(function (ev) {
      card.addEventListener(ev, function (e) {
        if (!e.dataTransfer || (e.dataTransfer.types || []).indexOf('Files') < 0) return;
        e.preventDefault();
        zone.classList.add('on');
      });
    });
    ['dragleave', 'dragend'].forEach(function (ev) {
      card.addEventListener(ev, function (e) {
        if (e.target !== card && card.contains(e.target)) return;   /* 카드 안에서 움직일 때는 유지 */
        zone.classList.remove('on');
      });
    });
    card.addEventListener('drop', function (e) {
      e.preventDefault();
      zone.classList.remove('on');
      var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (f) mpUpFile(f);
    });
  }

  mpUpBoot();

  /* smoke-test hook (same idea as window.__MK): no data leaves the page */
  window.__MKMAP = {
    know: mpKnowFind, airport: mpAirportFind, item: mpUpItem, items: mpUpItems,
    days: function (t) { return mpUpDays(t, null); },
    places: function () { return MP_PLACES; }, itins: function () { return MP_ITINS; },
    samples: function () { return (DATA.samples || []).map(function (x) { return { id: x.id, text: x.text }; }); },
    state: function () { return { tab: MP.tab, itin: MP.itin, day: MP.day, mode: MP.mode, from: MPN.from, to: MPN.to, prodMode: MP_PROD.mode, prodCode: MP_PROD.code }; },
    prod: function () { return MP_PROD; }, tour: function (code) { return MP_PROD.recs['tour-' + code] || null; },
    stop: mpTourStop, split: mpTourSplit, spot: mpTourSpotFind,
    flags: function () { return { geoFail: MP_GEO_FAIL, geoDown: MP_GEO_DOWN, queue: MP_UP_Q.length }; }
  };

  /* ------------------------------------------------------- click dispatch */
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!el || !el.closest('#view-map')) return;
    var act = el.getAttribute('data-act');
    if (act === 'mp-up-file') return;   /* 파일 입력은 브라우저 기본 동작(선택창)을 그대로 둡니다 */
    if (act.indexOf('mp-') === 0 || act.indexOf('mpn-') === 0 || act === 'map-go') {
      e.preventDefault();
      mapAct(act, el);
    }
  });

  /* --------------------------------------------------------------- boot ---- */
  function queryOf() {
    var qs = location.search.replace(/^\?/, '');
    if (location.hash && location.hash.indexOf('#map') === 0) {
      var hq = location.hash.split('?')[1] || '';
      if (hq) qs = hq;
    }
    return qs;
  }
  function render() {
    var view = document.getElementById('view-map');
    if (!view) return;
    mpHeadSync();
    view.innerHTML = viewMap();
    setTimeout(function () { try { mpMount(); } catch (err) { console.error('[map] mount', err); } }, 0);
  }
  function mpBootMode() {
    /* ?tour=CODE → 그 상품 1개 동선 / 없음 → 올린 상품 지도 채널 */
    if (MP_PROD.mode === 'tour' && MP_PROD.code) mpTourBootOne(MP_PROD.code);
    else mpTourChannelBoot();
  }
  function boot() {
    MP_PROD.mode = 'channel';
    try {
      var qs = queryOf();
      if (qs) mpApplyQuery(qs);
    } catch (err) { console.error('[map] query', err); }
    render();
    mpBootMode();
    window.addEventListener('hashchange', function () {
      var qs = queryOf();
      if (qs) { try { mpApplyQuery(qs); } catch (err) { } }
      render();
      mpBootMode();
    });
    window.addEventListener('popstate', function () {
      MP_PROD.mode = 'channel'; MP_PROD.code = ''; MP_PROD.cur = null;
      try { var q2 = queryOf(); if (q2) mpApplyQuery(q2); } catch (err2) { }
      render();
      mpBootMode();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.MM_MAP = { boot: boot, render: render, state: function () { return MP; }, applyQuery: mpApplyQuery };
})();
