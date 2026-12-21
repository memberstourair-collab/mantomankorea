/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: sw.js
  Origin: MTM-ORIGIN-20261209-CAB98972
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  Unauthorized reproduction, distribution or automated collection is prohibited.
  https://mantomankorea.com/rights.html
*/
/* 맨투맨코리아 PWA 서비스워커 — 셸은 캐시, HTML은 네트워크 우선 */
var CACHE = 'mantoman-v93';   /* 2026-12-21 v93 — 🗣️ QR 실시간 동시 통역방(/interpreter.html · interpreter.css/js · qrcode.js) + 기업 전용관(/corp/) 🗣️ 기업 실시간 통역관(회의명·회사명·회의록 .txt/복사) · ✈️🏨 항공·호텔 전용 폴더(출장 규정·한도 배지·예약 문의·월말 정산 안내) · 📋 국내·해외 맞춤 견적 요청 · 🧳 전체 상품 고르기 + AI 통역 시트 「📱 QR 실시간 동시 통역방 열기」 · pp-tools v20261221b · mm-corp v20261221c · 이전 v92 — 🆘 SOS 나라별 현지 긴급연락처 전용화 · 대표 휴대폰(010) 삭제 · 대사관/총영사관(외교부 0404)·영사안전콜센터 원탭 연결 · 비긴급 문의 카카오톡 채널·Mtalk · 이전 v91 — 📰 히든로컬타임즈 12/21 여행뉴스 2편 · 속보 티커 · 이전 v90 — 🗺️ 지도 동선 — 상품 1개 동선(?tour=CODE) 매칭 · map.js v20261221a · 이전 v89 — 🏢 기업 전용관(B2E) 동적 연동 · 이전 v88 — 🆘 SOS 실시간 GPS 위치 · 이전 v87 — 📰 히든로컬타임즈 12/20 · 이전 v86 — 🔔 실예약 알림 · 이전 v83 — 단체·맞춤 문의 시트 터치 리셋 수정 · v82 — 📈 환율·주식 채널 · v81 — 단체·맞춤 문의 카드 */
var SHELL = [
  './', './index.html', './zh.html', './lock-gate.js', './manifest.json',
  './images/logo-mark.png', './images/mantoman-logo.png', './images/logo-mark-96.png',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png',
  './images/hero-seoul.webp', './images/outbound-kyushu.webp', './images/outbound-danang.webp', './images/dom-jeju-signature.webp',
  './pass.css', './pass.js', './mm-pass-data.js', './mm-pass-i18n.js',
  './pp-tools.css', './pp-tools.js', './pp-tools-data.js',
  './mta-taxonomy.js', './grand-tours.js', './mm-cruise.js', './mm-detail-data.js', './mta-auth.js', './mta-reviews.js', './mta-notify.js', './mta-seller.js', './mm-whitelabel.js', './mm-corp.js', './mm-live.js', './mm-spot-finder.js', './mm-finance.js',
  './map.html', './map.css', './map.js', './map-data.js', './map-i18n.js', './map-parse.js',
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
