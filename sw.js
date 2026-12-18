/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: sw.js
  Origin: MTM-ORIGIN-20261209-CAB98972
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  Unauthorized reproduction, distribution or automated collection is prohibited.
  https://mantomankorea.com/rights.html
*/
/* 맨투맨코리아 PWA 서비스워커 — 셸은 캐시, HTML은 네트워크 우선 */
var CACHE = 'mantoman-v56';   /* 2026-12-18 v56 — [긴급] PC 화면 떨림·클릭 불가 수정: 번역 MutationObserver 가 여행 폴더·히어로·칩을 초당 12회 다시 그리던 무한 재렌더 루프 차단(mm-i18n.js 멱등화·재렌더는 언어 변경 시에만, index.html mmHTML 동일 HTML 스킵), 입장 코드 입력 뒤 마우스 휠·터치 스크롤이 막혀 있던 lock-gate.js 리스너 누수 수정 · 이전 v55 — /news/ 12/18 여행뉴스 2건 */
var SHELL = [
  './', './index.html', './zh.html', './lock-gate.js', './manifest.json',
  './images/logo-mark.png', './images/mantoman-logo.png', './images/logo-mark-96.png',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png',
  './images/hero-seoul.webp', './images/outbound-kyushu.webp', './images/outbound-danang.webp', './images/dom-jeju-signature.webp',
  './pass.css', './pass.js', './mm-pass-data.js', './mm-pass-i18n.js',
  './pp-tools.css', './pp-tools.js', './pp-tools-data.js',
  './mta-taxonomy.js', './grand-tours.js', './mm-detail-data.js', './mta-auth.js', './mta-reviews.js', './mta-seller.js'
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
