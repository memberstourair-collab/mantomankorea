/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: sw.js
  Origin: MTM-ORIGIN-20261209-CAB98972
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  Unauthorized reproduction, distribution or automated collection is prohibited.
  https://mantomankorea.com/rights.html
*/
/* 맨투맨코리아 PWA 서비스워커 — 셸은 캐시, HTML은 네트워크 우선 */
var CACHE = 'mantoman-v92';   /* 2026-12-21 v92 — 🆘 SOS 나라별 현지 긴급연락처 전용화 — 대표 휴대폰 번호 완전 삭제 · 현지 경찰·구급·대한민국 대사관/총영사관(외교부 0404.go.kr 현지연락처)·외교부 영사안전콜센터(+82-2-3210-0404) 원탭 연결 · 비긴급 문의는 카카오톡 채널(멤버스투어)·Mtalk 로 · 상품·문의 화면 연락처 톡/채널 전환 · pp-tools v20261221a · talk.js v20261221a · mta-book v20261221a · mm-corp v20261221b · 이전 v91 — 📰 히든로컬타임즈 12/21 여행뉴스 2편(양양공항 국제선 재개·파라타항공 양양–상하이, 외국인 배달 주문 200% 급증) · 속보 티커 · 이전 v90 — 🗺️ 지도 동선 — 상품 하단 「지도에서 동선 보기」가 그 상품 1개 동선(?tour=CODE)만 열도록 매칭 수정 · 메뉴/푸터 「여행 지도 · 동선」은 「올린 상품 지도 채널」(Supabase products 모아 고르기)로 분리 · map.js?v=20261221a · map.css?v=20261221a · mm-detail.js?v=20261221a · 이전 v89 — 🏢 기업 전용관(B2E) 동적 연동 — ?c=CORP-… 링크·기업 로그인(기업코드+인증코드·사내 이메일)으로 회사명·브랜드 컬러·부서·출장 규정 적용 · 상품 카드·예약 폼 ✓ 자동 승인 / ⚠️ 팀장 승인 필요 실시간 배지 · 부서·사번·결제수단(법인후불·복지포인트·법인카드)·항공 캐빈 입력 · 예약에 [CORP_META] 저장 · 이전 2026-12-20 v88 — 🆘 24시간 SOS 실시간 GPS 위치(watchPosition) · 무료 역지오코딩(국가·도시·도로명) · 현재 국가 자동 매칭 경찰·구급/응급실·영사콜센터 원탭 연결 · 위치기반서비스 이용동의(1회) · 내 위치 포함 본사 긴급 요청(genie-api /api/notify-booking)·문자·위치 복사 · 이전 v87 — 📰 히든로컬타임즈 12/20 여행뉴스 2편(부산 외국인 400만·서부산, 김해–하네다·인천–클라크 노선) · 속보 티커 · 이전 v86 — 🔔 실예약 알림(mta-notify.js · genie-api /api/notify-booking) · 내 예약 이메일 칸 · 화이트라벨 판매사 코드 일반 주소 정리 · 이전 v85 — /corp/ 해시 링크(#hotels)가 루트로 나가던 문제 수정 · 이전 v84 — 🏢 기업 전용(B2E) 샘플 링크 /corp/ (CORP-DEMO · (주)에이맨테크) · mm-corp.js 임직원 빠른 메뉴 · mm-whitelabel 기업 코드(CORP-) 태깅 · 이전 v83 — 단체·맞춤 문의 등 시트 터치 리셋 수정 · v82 — 📈 환율 · 주식 채널 · v81 — 단체·맞춤 문의 카드 */
var SHELL = [
  './', './index.html', './zh.html', './lock-gate.js', './manifest.json',
  './images/logo-mark.png', './images/mantoman-logo.png', './images/logo-mark-96.png',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png',
  './images/hero-seoul.webp', './images/outbound-kyushu.webp', './images/outbound-danang.webp', './images/dom-jeju-signature.webp',
  './pass.css', './pass.js', './mm-pass-data.js', './mm-pass-i18n.js',
  './pp-tools.css', './pp-tools.js', './pp-tools-data.js',
  './mta-taxonomy.js', './grand-tours.js', './mm-cruise.js', './mm-detail-data.js', './mta-auth.js', './mta-reviews.js', './mta-notify.js', './mta-seller.js', './mm-whitelabel.js', './mm-corp.js', './mm-live.js', './mm-spot-finder.js', './mm-finance.js',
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
