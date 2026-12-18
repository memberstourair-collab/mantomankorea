/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: sw.js
  Origin: MTM-ORIGIN-20261209-CAB98972
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  Unauthorized reproduction, distribution or automated collection is prohibited.
  https://mantomankorea.com/rights.html
*/
/* 맨투맨코리아 PWA 서비스워커 — 셸은 캐시, HTML은 네트워크 우선 */
var CACHE = 'mantoman-v66';   /* 2026-12-18 v66 — ✨ 단체·맞춤 문의 AI 자동 채우기 + 상세 조건(지역·국가·행사유형·출발일·인원·숙소·예산·요청) · 첫 줄 [지역] 태그로 inquiries 저장 · 이전 v65 — 크루즈 상품 파일에서 공급사명 제거 · 이전 v64 — 크루즈 라인업 34종(mta-taxonomy cruise · mm-cruise.js · mm-detail-data) · mm-detail.js 선박·선실 표기 · 이전 v63 — 세부지역 — 중국 '계림' 칩 추가 · 광저우·계림처럼 두 도시 상품이 두 칩에 모두 표시 · 세부지역 미분류 상품은 '기타'로 노출 · 이전 v62 — 「21:40 호텔 체크인」을 숙소명으로 읽던 문제 정리 · 이전 v61 — 상세일정 식사 칸·숙소 줄 정리 보완 · 이전 v60 — 상품 상세 mm-detail.js: 표로 올린 상품(칸이 「/」로 붙은 원문)도 4탭 일정(시간·관광·식사·숙소)으로 자동 정리 · 이전 v59 — 멤버스 골드 ☰ 메뉴 추가 + 여행 지도·동선(/map.html) 복구(구 멤버스투어 #map 이전) + 브랜드·생활관 파트너 링크 수정 + 지상 서비스(픽업·여행자보험) 상담 연결 · 이전 v58 — 나라별 전국일주 카드 지역 라벨 보완 */
var SHELL = [
  './', './index.html', './zh.html', './lock-gate.js', './manifest.json',
  './images/logo-mark.png', './images/mantoman-logo.png', './images/logo-mark-96.png',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png',
  './images/hero-seoul.webp', './images/outbound-kyushu.webp', './images/outbound-danang.webp', './images/dom-jeju-signature.webp',
  './pass.css', './pass.js', './mm-pass-data.js', './mm-pass-i18n.js',
  './pp-tools.css', './pp-tools.js', './pp-tools-data.js',
  './mta-taxonomy.js', './grand-tours.js', './mm-cruise.js', './mm-detail-data.js', './mta-auth.js', './mta-reviews.js', './mta-seller.js',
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
