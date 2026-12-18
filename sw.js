/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: sw.js
  Origin: MTM-ORIGIN-20261209-CAB98972
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  Unauthorized reproduction, distribution or automated collection is prohibited.
  https://mantomankorea.com/rights.html
*/
/* 맨투맨코리아 PWA 서비스워커 — 셸은 캐시, HTML은 네트워크 우선 */
var CACHE = 'mantoman-v72';   /* 2026-12-18 v72 — 화이트라벨: 시트·안내문의 이메일까지 여행사 메일로 치환 · 이전 v71 — 🏢 화이트라벨(/amen/ 에이맨컴퍼니) · agencies.json 한 줄로 여행사 홈페이지 + 판매사 코드 AGT-XXX 예약·문의 자동 태깅 (mm-whitelabel.js) · 이전 v70 — 여행 지도 800km 넘는 구간 항공 기준 계산 */
var SHELL = [
  './', './index.html', './zh.html', './lock-gate.js', './manifest.json',
  './images/logo-mark.png', './images/mantoman-logo.png', './images/logo-mark-96.png',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png',
  './images/hero-seoul.webp', './images/outbound-kyushu.webp', './images/outbound-danang.webp', './images/dom-jeju-signature.webp',
  './pass.css', './pass.js', './mm-pass-data.js', './mm-pass-i18n.js',
  './pp-tools.css', './pp-tools.js', './pp-tools-data.js',
  './mta-taxonomy.js', './grand-tours.js', './mm-cruise.js', './mm-detail-data.js', './mta-auth.js', './mta-reviews.js', './mta-seller.js', './mm-whitelabel.js',
  './map.html', './map.css', './map.js', './map-data.js', './map-i18n.js', './map-parse.js'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL).catch(function () {}); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;             /* Supabase·제휴는 그대로 */
  if (req.mode === 'navigate' || /\.html$/.test(url.pathname)) {
    e.respondWith(fetch(req).then(function (r) {
      var copy = r.clone();
      caches.open(CACHE).then(function (c) { c.put(req, copy); });
      return r;
    }).catch(function () { return caches.match(req).then(function (m) { return m || caches.match('./index.html'); }); }));
    return;
  }
  e.respondWith(caches.match(req).then(function (hit) {
    return hit || fetch(req).then(function (r) {
      var copy = r.clone();
      caches.open(CACHE).then(function (c) { c.put(req, copy); });
      return r;
    });
  }));
});
