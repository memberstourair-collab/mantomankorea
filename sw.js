/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: sw.js
  Origin: MTM-ORIGIN-20261209-CAB98972
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  Unauthorized reproduction, distribution or automated collection is prohibited.
  https://mantomankorea.com/rights.html
*/
/* 맨투맨코리아 PWA 서비스워커 — 셸은 캐시, HTML은 네트워크 우선 */
var CACHE = 'mantoman-v114';   /* 2026-12-23 v114 — 💬 QA 후속 — 요금 안내 「상담 후 확정가」 딥틸·골드 배지 + 카드·상세 1클릭 상담 버튼(상품명 프리필 문의 모달) · 15개 국어 · 상세 일정표·인쇄 라벨 동기화 · 외부 스크립트 제거 · 이전 v113 — 🛡️ 전수 QA 즉시 수정 — 폰 390 히어로 카드 CTA 가림 0(dst-cap 하단 여백) · PC 첫 화면 「내 예약」 알약 클릭 가능(숨김은 폰에서만 · z-index 94) · M-Live 바 중복 📺 제거 · EN 미번역 13줄 번역(mm-i18n-data) · #sellers · #partner 해시 → 멤버스투어(B2B) 연결 · 이전 v112 — 🕊️ 상조 · 라이프케어 제휴관 #sangjo 신설(제휴·검증 상조회사 연결 · 상담 접수 · 플랫폼 직접 선불 모집 없음) · 4대 서비스 카드 · 고객 제휴 상담(kind='sangjo_inquiry') / 상조회사 B2B 입점 문의(kind='sangjo_partner') 탭 실DB 저장 · 외국인 생활관 #living 13번째 카드 「상조 · 장례 · 본국 송환」→ #sangjo 연결 · ☰ 메뉴·초성 검색 채널 추가 · 상조 신규 문구 15개 국어(mm-i18n-data v20261223b) · 이전 v111 — 🏠 외국인 생활관 #living 12대 서비스 문구 보강 — 「교통 · 택시 · 공항픽업」 → 「교통 · 택시 · 렌터카」(설명·세부 항목에 공항픽업 · 단기 렌트 · 기사 포함 차량 · 장기 렌트 추가) · 「주거 · 단기/장기 임대」 → 「주거 · 숙소 · 이사」(원룸 · 단기/장기 임대 · 소형 이사 · 해외 화물 추가) · 12개 국어 번역(mm-i18n-data v20261223a) 동기화 · 12대 서비스 · living_inquiry 접수 유지 · 이전 v110 — 🔧 모바일 좌측 플로팅 버튼 겹침 수정(장바구니 mbkFab 44×44 원형 · bottom 64px, 통역·AI 맞춤 설계 pt-dock 그 위 8px 간격 · bottom 116px · 좌측 12px 정렬, 데스크톱 pt-dock bottom 60px 좌측 정렬) + 환율 표시 기준 통일(멤버스투어 ERP 와 같은 실시간 환율 소스 genie-api /api/rates · 실패 시 같은 폴백 상수 USD 1,380 · CNY 195 · JPY 9.3 · EUR 1,500 · mm-finance.js · pass.js REF · 안내 문구 「참고용 · 실제 정산은 정산일 고시환율 기준」) · pp-tools.css v20261223a · pass.js v20261223a · mm-finance.js v20261223a · 이전 v109 — 📰 히든로컬타임즈 12/23 여행뉴스 2편 — 2027 코리아그랜드세일 오늘 개막(1,800여 개사·할인권 35만 장·K-미식) · 에어로케이 청주~구마모토 취항·청주공항 이용객 첫 500만 돌파 · articles.js 19편 · news.js 속보 최신화 · 이전 v108 — 2026-12-23 v108 — 🧹 하단 저작권 문구 「무단 복제 금지 · 배포·크롤링 금지」(index · terms · privacy) · App Store 배너 → /app → App Store 실링크(https://apps.apple.com/kr/app/id6846962315) 확인 · 이전 v107 — 🌴 해구(하이커우) 3종 모바일 일정표 배포 — /itineraries/haikou-2n3d.html(2박3일 에어텔) · haikou-3n4d.html(3박4일 관광) · haikou-4n5d.html(4박5일 관광) · 금액 0건·판매가 빈 기입란·노쇼핑·노옵션·노팁(노노노) 강조·contenteditable · 상품 3종 신규 MTA-OB-HAK23E·HAK34·HAK45T (mm-china.js · mm-detail-data.js · mta-taxonomy v20261223a sub haikou) · 상품 카드 가격 「판매가 별도 기입 / 문의」(saleNote) · 상세 「📱 모바일 일정표 열기」 버튼(mm-detail v20261223a) · mm-china v20261223a · mm-detail-data v20261223a · 이전 v106 — 🧹 기업 전용 데모(CORP-DEMO) 표시 이름을 법인명과 헷갈리지 않는 「샘플기업 (데모)」(Sample Corp (Demo)) 로 교체 — /corp/ 상단·부트스트랩·manifest·대시보드·기업 실시간 통역관(?cn=) 전부 (사내 이메일 도메인 samplecorp.example · Supabase corp_clients 도 동일) + 🗣️ 동시통역방(/interpreter.html) 음성 입력 업그레이드 — 「🎙️ 한 번 눌러 말하기」·「⏹ 듣는 중 · 다시 눌러 멈춤」 라벨 + 🔁 연속 통역 토글(문장마다 자동 전송 후 300ms 재시작 가드 · 중복 전송 방지 · 오류 3회 시 자동 정지) + 세분화된 마이크 오류 안내(권한/미지원·인앱/네트워크/마이크 없음 · 16개 국어) + iOS Safari TTS 잠금 해제 · interpreter.js/css v20261223a · mm-corp v20261223a · 이전 v105 — 2026-12-22 v105 — 🚪 /corp/ 기업 전용관 「← 맨투맨코리아 홈」 나가기 버튼(#mmCorpExitBar · 상단 바 + 모든 시트 상단 고정 바 알약 버튼, 누르면 즉시 / 로) + (데모) 힌트(상단 힌트 · 시트 데모 배지 · 제목) + /corp/ 「← 뒤로가기」 history 맨 처음일 때도 / 로 폴백(MM_NAV.userBack) · mm-corp v20261222c · 이전 v104 — 🏨 호텔 전세계 권역(전체·한국·일본·중국·홍콩·대만·동남아·유럽·미주·중동·오세아니아) → 나라 → 도시 2단 선택 + 도시·나라 검색(한글 초성 ㅅㅇ→서울·ㄷㅋ→도쿄·ㅇㅅㅋ→오사카·ㄷㄴ→다낭·ㅎㅍ→하이퐁·ㅎㅋ→홍콩/하이커우·ㅊㄷ→청두·ㅍㄹ→파리) · 도시 선택 시 자동 실시간 조회 · ✈️ 항공 출발·도착 검색 3자리 IATA 코드(대소문자 무관)·공항 공식 한글명(인천국제공항·나리타·간사이·푸둥·노이바이…·한글 초성(ㅇㅊ·ㄱㅎ·ㅎㅍ·ㄴㄹㅌ·ㅎㄴㄷ·ㄱㅅㅇ·ㅍㄷ·ㅅㅇㄴㅍ) · 🧹 #hotels 제휴·수수료·트립닷컴·부킹닷컴 문구 전부 제거(호텔 폴더 시트·푸터 고지·항공 시트 링크 포함) · hotels-live v20261222b · 이전 v103 — 맨투맨코리아 한글 초성 통합 검색창 — 상품·골프(15종)·파크골프(10종)·채널/빠른 이동 메뉴·거래처(여행사) + 초성(ㅈㅈ 제주·ㅊㄷ 청두·ㄱㅍ 골프·ㅍㅋㄱㅍ 파크골프·ㅎㅋ 홍콩·해커우·ㄷㄴ 다낭·ㅂㅅ 부산) · 상품코드(CN11) · 결과 클릭→상품 상세/채널 이동 · MM_NAV 뒤로가기 연동 · 헤더 알약형 트리거(데스크톱)/돋보기(모바일) · 15개 국어 · mm-search.css/js · 이전 v101 — 📰 히든로컬타임즈 12/22 여행뉴스 2편 — 양양~상하이 첫 출국편 88.5% · 부산 외국인 444만·김해 하늘길 확대 · articles.js 17편 · news.js 속보 최신화 · 이전 v100 — ⛳ 골프 채널 깔끔 업그레이드(일반 #golf + /corp/ 기업 골프) — 깔끔 히어로 · 대상별 전용 특전 3종(청록·골드) · 1분 간편 견적(실DB inquiries: 일반 kind='golf_quote' · 기업 [CORP_META]/agent_code=CORP-DEMO) · FAQ 아코디언 · 기존 골프 15종(국내 4·해외 11) 유지 · mm-golf v20261222b · mm-corp v20261222b · mm-i18n-data v20261222b(골프 신규 문구 127개 15개 국어 보강) · 이전 v99 — 2026-12-22 v99 — 🇨🇳 중국 11일 상품 등록 — 청두·충칭·장가계·광저우 서남부·화남 핵심 일주(MTA-OB-CN11) · mm-china v20261222a · mm-detail-data v20261222a · mta-taxonomy v20261222a·southwest · 사진 cn11-a~j · 이전 v98 — 🔙 비즈니스 문구 전부 제거(비즈니스 골프·라운딩) + 전역 「← 뒤로가기」 버튼 · 화면 히스토리 스택(MM_NAV: history.pushState/popstate · 상품 상세→상품 목록 · 항공 결과→검색 · 호텔 상세→호텔 결과 · 골프 채널 · /corp/ 대시보드·서브시트 · 모든 시트 상단 고정 바 · 뒤로가기 15개 국어) · mm-golf v20261222a · mm-corp v20261222a · hotels-live v20261222a · mm-i18n-data v20261222a · 이전 v97 — 2026-12-21 v97 — 🧹 메인 첫 화면 정리 + 🏢 기업 전용관 폴더화 · ⛳🎾 골프·파크골프 채널을 자체 화면 라우트(html.gft-on · #golf/#parkgolf)로 옮겨 메인 첫 화면에는 상품 카드를 펼치지 않음(히어로 + 여행 폴더 + 테마/전용 폴더만) · 「← 홈으로」 버튼 · 메인/기업 전용관 「🏢 기업 전용관」 폴더 카드(#corpFolderBar, 엠라이브와 같은 .mlv-bar 스타일) · /corp/ 의 6타일 상단 바(#mmCorpBar)를 없애고 대시보드 시트(6대 기능 · 출장 규정 · 월말 통산)로 열음 · mm-golf v20261221b · mm-corp v20261221f · mm-i18n-data v20261221e(기업 전용관·전용관 열기·홈으로 el/he) · 이전 v96 — i18n 보강 블록 병합 방식 수정(기존 12개 국어 유지 + el·he 덧붙임 · mm-i18n-data v20261221d) · 이전 v95 — ⛳ 골프 · 🏌️ 파크골프 채널 라벨 15개 국어 보강(el·he) · 이전 v94 — ⛳ 골프 채널(전체·🇰🇷 국내 골프·🌏 해외 골프) + 🏌️ 파크골프 채널(전체·🇰🇷 국내 파크골프·🌏 해외 파크골프) · 테마 채널 바 · ☰ 메뉴 · 단체·맞춤 견적 프리필 · MM_GOLF_DATA(기존 4+11 · 신규 해외 골프 6종 MM_GF · 파크골프 데모 10종 MM_PG) + 신규 사진 11장 · 🏢 /corp/ 「⛳ 기업 골프 · 비즈니스 라운딩」 타일(6타일 3×2)+전용 시트(국내·해외 비즈니스·임원 라운딩·사내 대회·파크골프 → CORP_META 견적·채널 이동) · mm-golf v20261221a · mm-corp v20261221e · 이전 v93 — 🗣️ QR 실시간 동시 통역방(/interpreter.html · interpreter.css/js · qrcode.js) + 기업 전용관(/corp/) 🗣️ 기업 실시간 통역관 · ✈️🏨 항공·호텔 전용 폴더 · 📋 국내·해외 맞춤 견적 요청 · 🧳 전체 상품 고르기 · pp-tools v20261221b · mm-corp v20261221d · 이전 v92 — 🆘 SOS 나라별 현지 긴급연락처 전용화 · 이전 v91 — 📰 히든로컬타임즈 12/21 여행뉴스 2편 · 이전 v90 — 🗺️ 지도 동선 · 이전 v89 — 🏢 기업 전용관(B2E) 동적 연동 · 이전 v88 — 🆘 SOS 실시간 GPS 위치 · 이전 v87 — 📰 히든로컬타임즈 12/20 · 이전 v86 — 🔔 실예약 알림 · v83 — 단체·맞춤 문의 시트 터치 리셋 수정 · v82 — 📈 환율·주식 채널 · v81 — 단체·맞춤 문의 카드 */
var SHELL = [
  './', './index.html', './zh.html', './lock-gate.js', './manifest.json',
  './images/logo-mark.png', './images/mantoman-logo.png', './images/logo-mark-96.png',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png',
  './images/hero-seoul.webp', './images/outbound-kyushu.webp', './images/outbound-danang.webp', './images/dom-jeju-signature.webp',
  './pass.css', './pass.js', './mm-pass-data.js', './mm-pass-i18n.js',
  './pp-tools.css', './pp-tools.js', './pp-tools-data.js',
  './mta-taxonomy.js', './grand-tours.js', './mm-cruise.js', './mm-detail-data.js', './mta-auth.js', './mta-reviews.js', './mta-notify.js', './mta-seller.js', './mm-whitelabel.js', './mm-corp.js', './mm-live.js', './mm-spot-finder.js', './mm-finance.js', './mm-golf-data.js', './mm-golf.js', './mm-search.css', './mm-search.js',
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
