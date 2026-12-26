/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: sw.js
  Origin: MTM-ORIGIN-20261209-CAB98972
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  Unauthorized reproduction, distribution or automated collection is prohibited.
  https://mantomankorea.com/rights.html
*/
/* 맨투맨코리아 PWA 서비스워커 — 셸은 캐시, HTML은 네트워크 우선 */
var CACHE = 'mantoman-v159';   /* 2026-12-26 v159 — 🧹 홈 og:site_name 중복(2개 → 1개) 정리 · /news/ 우측 배너 kicker `Korea Pass · World Pass` → `맨투맨코리아 · SL 글로벌 타임즈 코리아`(4개 국어) · news.css?v=20261226b · news.js?v=20261226c */
var SHELL = [
  './', './index.html', './zh.html', './lock-gate.js', './manifest.json',
  './images/logo-mark.png', './images/mantoman-logo.png', './images/logo-mark-96.png',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png',
  './images/hero-seoul.webp', './images/outbound-kyushu.webp', './images/outbound-danang.webp', './images/dom-jeju-signature.webp',
  './pass.css', './pass.js', './mm-pass-data.js', './mm-pass-i18n.js',
  './pp-tools.css', './pp-tools.js', './pp-tools-data.js',
  './mta-taxonomy.js', './region-routing-v2.js', './grand-tours.js', './mm-cruise.js', './mm-detail-data.js', './mta-auth.js', './mta-reviews.js', './mta-notify.js', './mta-seller.js', './mm-whitelabel.js', './mm-corp.js', './mm-live.js', './mm-spot-finder.js', './mm-finance.js', './mm-golf-data.js', './mm-golf.js', './mm-search.css', './mm-search.js',
  './map.html', './map.css', './map.js', './map-data.js', './map-i18n.js', './map-parse.js',
  './confirm.html', './confirm.css?v=20261225a', './confirm.js?v=20261225a',
  './interpreter.html', './interpreter.css', './interpreter.js', './qrcode.js'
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
