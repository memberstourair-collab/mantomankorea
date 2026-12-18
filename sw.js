/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: sw.js
  Origin: MTM-ORIGIN-20261209-CAB98972
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  Unauthorized reproduction, distribution or automated collection is prohibited.
  https://mantomankorea.com/rights.html
*/
/* 맨투맨코리아 PWA 서비스워커 — 셸은 캐시, HTML은 네트워크 우선 */
var CACHE = 'mantoman-v77';   /* 2026-12-19 v77 — 📺 엠라이브 일반 영상 파일(.mp4·.mov·.webm) HTML5 <video> 재생 — 멤버스투어 영상 파일 직접 올리기(Supabase Storage 공개 버킷 mlive-videos) 대응 · 가로 16:9 / 세로 9:16 자동 · 이전 v76 — 📺 엠라이브 영상 URL 확장 — 인스타그램 릴스·틱톡 임베드(9:16 세로) + 카드 안 「인스타에서 보기」·「틱톡에서 보기」 새 탭 링크, 틱톡 단축 링크(vt/vm)는 사진+재생 배지+「틱톡에서 영상 보기」 폴백, 13개 국어 · 이전 v75 — 📺 엠라이브(M-Live) · 엠튜브 쇼핑관 — 라이브쇼핑 영상(youtube.com/embed) + 바로 예약 / 장바구니(mm-live.js), 승인된 live 상품 우선 · 샘플 백업, 13개 국어 · 이전 v74 — 앱 심사 기준으로 입장 잠금 원복: lock-gate.js 저장소 sessionStorage → localStorage, 입장 코드 mta0330 → MTA2027 복구, 캐시 버스터 상향(index v38·app/zh v37) · 이전 v72 — 화이트라벨: 시트·안내문의 이메일까지 여행사 메일로 치환 · v71 — 🏢 화이트라벨(/amen/ 에이맨컴퍼니) · 이전 v70 — 여행 지도 800km 넘는 구간 항공 기준 계산 */
var SHELL = [
  './', './index.html', './zh.html', './lock-gate.js', './manifest.json',
  './images/logo-mark.png', './images/mantoman-logo.png', './images/logo-mark-96.png',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png',
  './images/hero-seoul.webp', './images/outbound-kyushu.webp', './images/outbound-danang.webp', './images/dom-jeju-signature.webp',
  './pass.css', './pass.js', './mm-pass-data.js', './mm-pass-i18n.js',
  './pp-tools.css', './pp-tools.js', './pp-tools-data.js',
  './mta-taxonomy.js', './grand-tours.js', './mm-cruise.js', './mm-detail-data.js', './mta-auth.js', './mta-reviews.js', './mta-seller.js', './mm-whitelabel.js', './mm-live.js',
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
