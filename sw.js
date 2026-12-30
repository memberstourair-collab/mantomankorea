/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: sw.js
  Origin: MTM-ORIGIN-20261209-CAB98972
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  Unauthorized reproduction, distribution or automated collection is prohibited.
  https://mantomankorea.com/rights.html
*/
/* 맨투맨코리아 PWA 서비스워커 — 셸은 캐시, HTML은 네트워크 우선 */
var CACHE = 'mantoman-v195';   /* 2026-12-30 v195 — 📰 SL 휴먼타임즈 /news/ — ① 하단 유관기관(#footOrgs)에 (사)서울특별시 중구상공회 카드(외부 이탈 0% · 외부 <a href> 없음 · 공식 홈페이지 주소 복사 토스트 + tel:02-752-0604 · KO/EN/JA/ZH) ② 중구상공회 특집 기사 1편(4개 국어 · 39→40편 · 2027 정미년 신년인사회 1/13 11:00 중구상공회 교육장 + 1~3월 무료 실무교육 6과정) · news/rss.xml 40편 · 뉴스 사진 1장(deoksugung_wall) · news.css?v=20261230f · news.js?v=20261230f · articles.js?v=20261230b */   /* 2026-12-30 v194 — 🎓 #teacher 「교직원 · 교육가족 전용관」 신설 — #bohun 아래 4탭(여행·연수 혜택 · 공제회·복지포털 · 직영·제휴 숙소 · 2026 주요 복지) · 외부 링크 0(텍스트 주소 복사 + tel: 전화만) · 한국교직원공제회(The-K) 비제휴 안내 배너 · 상담 CTA [교직원 · 교육가족 맞춤 상담] 프리필 · 푸터·전체 메뉴·통합 검색 진입 · index.html · mm-search.js?v=20261230teacher · mm-i18n-data.js?v=20261230teacher */   /* 2026-12-30 v193 — 💛 복지위기 알림(129) 공익 안내 추가 — 맨투맨 24시간 SOS 모달(pp-tools.js/css/data · #ptSosWelfare)에 행정안전부·보건복지부 「복지위기 알림」 따뜻한 compact 카드(tel:129 바로 전화 + 「복지위기 알림」 앱 이름 복사 토스트 · 외부 이동 링크 0) · SL 휴먼타임즈 /news/ 하단 #footOrgs 바로 위 슬림 공익 안내 바(#welfareBar · KO/EN/JA/ZH · 한글 누수 0 · 외부 링크 0 · tel:129 + 앱 이름 복사) · pp-tools.css?v=20261230a · pp-tools.js?v=20261230a · pp-tools-data.js?v=20261230a · news.css?v=20261230e · news.js?v=20261230e */   /* 2026-12-30 v192 — ✂️ SL 휴먼타임즈 /news/ 「매일 고정 코너」(오늘의 명언 한마디 · 오늘의 여행 회화 한마디) 슬림화 — 데스크톱 1440px 한 줄 2열 컴팩트 바(접힘·클릭 펼침, 359→≈50px) · 모바일 390px 초슬림 미니 스트립(항목당 1~2줄, 203→≈90px) · 해설·발음·4개 국어(KO/EN/JA/ZH)·언어 전환 유지 + 회화 문구 복사 버튼 · news.css?v=20261230d · news.js?v=20261230d */   /* 2026-12-30 v191 — 🛍️ 엠샵 (M-Shop) B2B→B2C 실연동 수정: 파트너 센터(memberstour) 등록 상품 site:'both' 저장 + 맨투맨 sbPull 이 both·mantoman·members(≠none) 허용 → 맨투맨 엠샵 실시간 노출 · DB 재조회 시 shipMode 를 delivery 문구에서 역추론(숙소→sukbak·공항→gonghang·직배송/EMS→jikgu·모바일→mobile·그 외→kuknae) + tracks 를 cat 에서 매핑 → 새 브라우저에서도 배지·특화관 유지 · 상품 등록 폼 「정가(선택)」 입력칸(list_price 저장) · 셀러 매뉴얼 하자·오배송 환불 문구 전자상거래법 제17조 기준(수령 후 3개월 이내 또는 사실을 안 날부터 30일 이내) · mkmart.js?v=20261230mshop2 */   /* 2026-12-30 v190 — 🛡️ 실시간 현지상황(현장 리포트) 1단계 — SL 휴먼타임즈 /news/ 「실시간 현지상황(현장 리포트)」 허브·메인 진입 밴드·1분 제보 폼(assets/field-reports.js — 1차 자동 예비 검수: 금지어·스팸·외부 URL·고위험 키워드·중복 의심 → risk_level high·precheck_flags) · 접수는 status='pending' 강제(자동 게시 없음) · 편집국 2차 사람 승인 후에만 공개(field_reports_public) · 신뢰 배지 3단계(편집국 확인·가이드 인증·여행자 제보) · 상황 태그 5종 · KO/EN/JA/ZH · 멤버스 올인원 승인센터 「🛡️ 현장 리포트 검수」(field_reports_admin_list·field_reports_admin_review RPC · 고위험 건 외교부 경보 확인 체크박스 없으면 승인 잠금) · news.css?v=20261230c · news.js?v=20261230c · field-reports.js?v=20261230a */   /* 2026-12-30 v189 — 📰 SL 휴먼타임즈 매일 고정 코너 2종(오늘의 명언 한마디 · 오늘의 여행 회화 한마디 — assets/daily-corners.js 데이터 · KO/EN/JA/ZH · 데스크톱 2열 카드/모바일 슬림 아코디언) · 유관기관 · 여행 전문지(#footOrgs) 가독성·대비 강화(WCAG AA 이상) + 모바일 전문지 4개 2×2 균일 정렬 + hubNav 「유관기관 · 전문지」 바로가기 칩 · news.css?v=20261230b · news.js?v=20261230b · daily-corners.js?v=20261230b · news hreflang(?lang=) · news/rss.xml · news JSON-LD(NewsMediaOrganization·WebSite) · 루트 /llms.txt · JSON-LD(TravelAgency·Organization·FAQPage) · canonical */   /* 2026-12-30 v188 — 🛍️ MK MART → 엠샵 (M-Shop · 멤버스샵) 전환: 6개 특화관(여행 기어 · K-뷰티·특산물 · 남대문·동대문 · 전통시장·도매시장 · 모바일 바우처·체험권 · 회원·기업(B2E) 특가관) · 배송 방식 배지(국내택배/숙소 배송/공항 수령/해외 직배송) · 엠샵 입점 · 상품 등록(사업자등록번호·통신판매업 신고번호 확인 · 배송 방식 선택 · 4개 국어 노출 안내) · 통신판매중개 고지 · #mshop/#mkmart 호환 · window.MSHOP 별칭 · mkmart.js?v=20261230mshop · mkmart.css?v=20261230mshop · mm-index.html 브랜드 전환 · mm-search.js · brand-i18n.js · mm-i18n-data.js · MEMBERS GOLD(#gold) 무수정 */   /* 2026-12-30 v187 — 📰 SL 휴먼타임즈 12/30 기사 2편 (2027 방한객 2,608만·해외여행 3,105만 '역대 최대' 전망·한·중 하늘길·지방공항·해외카드 결제 / 2027 화천산천어축제 1/9 개막·예약 얼음낚시 온라인 예매 12/31 15:00) · articles.js?v=20261230a · news.js?v=20261230a */   /* 2026-12-30 v186 — 🛒 #bohun 4번째 탭 「복지포털 · 군마트」 추가: 보훈·군 복지포털 6곳(주소 복사 + tel: 전화 · 외부 링크 없음) · 와몰(Wa-Mall) 이용 핵심 안내(회원가입은 국군복지포털 · 아이폰 이용 제한 공지 · 2028 신규 시스템 개편 예정 · 가족 신분확인 서류) · 전국 군 영외마트(PX) 122곳 검색(국군복지단 2026.11.01 운영현황 · data/military-marts.json?v=20261230 지연 로드 · 시/도·시/군/구·구분·검색어 필터 · 20건 더보기 · 신분별 분리운영 19곳 · 일요일 운영 콘도 3곳 · tel:) · 모바일 탭 2×2 그리드 · 외부 이탈 0 · index.html 인라인 스크립트 */   /* 2026-12-29 v185 — 🎖️ #bohun 국가유공자 채널 — 전국 보훈의료 위탁병원 찾기(국가보훈부 2026.12.01 명단 1,154곳 · data/bohun-hospitals.json?v=20261201 지연 로드 · 시/도·시/군/구·종별·검색어 필터 · 20건 더보기 · tel: 전화 · 외부 이탈 0) · 2027 보상금·혜택(2026.12.03 국회 확정: 총예산 7조 2,941억 · 보훈의료복지 1조 220억 · 7급 76.8만 · 참전명예수당 59만) · 보훈 탭 3개(여행 혜택 유지 · 위탁병원 리스트 · 2027 보상금) · index.html 인라인 스크립트 */   /* 2026-12-29 v184 — 📰 SL 휴먼타임즈(/news/) 스크롤 떨림 수정: 고정(fixed) 헤더 + 자리(.head-slot) 높이 고정 · is-compact 히스테리시스(96/48px) + rAF 스로틀 → 90px 경계 scrollY 왕복 진동 제거 · news.css?v=20261229b · news.js?v=20261229d */   /* 2026-12-29 v183 — 📰 SL 휴먼타임즈 12/29 기사 2편 (한국관광공사 2029 수도권·지역 5:5·양양~상하이 3년 7개월 만에 재개 88.5% / 2027 새해 여행 트렌드·1월 유류할증료 8단계 인하·진에어 인천~호찌민 취항) · articles.js?v=20261229a · news.js?v=20261229c */   /* 2026-12-29 v182 — 🏛️ /news/ 유관기관 · 여행 전문지에 기업마당(중소벤처기업부 · bizinfo.go.kr) 텍스트 링크 추가(총 10곳 · KO/EN/JA/ZH · EN/JA/ZH VISITKOREA 우선 유지) · 관광청·대사관 허브의 팸투어·단체 상담 CTA·버튼·프리필 제거(4개 국어) · news.js?v=20261229b */   /* 2026-12-29 v181 — 🧹 P2 잔여 정리 · SL 휴먼타임즈 유관기관/여행 전문지 9곳 텍스트 링크(로고·제휴 문구 없음 · EN/JA/ZH VISITKOREA 우선) · 인터넷신문 등록 진행 중·기사 배열 방침 자리 · 홈 CK36 내부 메모 제거 · 하드블록/소프트블럭→블록 · 패턴 중복 제거 · CK05 [마감] 제목 정리 · /corp/ keep-all·CORP-DEMO 문구 정리 · /map.html 쿠칭 팸투어 4박 6일 · news.css?v=20261229a · news.js?v=20261229a · map-i18n.js?v=20261229a · airblock-series.js?v=20261229a · mm-corp.js?v=20261229a */   /* 2026-12-28 v180 — 🛡️ 여행자보험 · 멤버스 케어 채널(#insurance) 신설: 대상별 4갈래 맞춤 안내(해외 출국·방한 외국인·단체·학생·학단·기업·관공서·출장 → 내부 상담 폼 프리필) · 멤버스 케어 6대 지원 · 간편 절차 3단계 · 파트너·기업 배너(보험사·GA·여행자보험 전문 파트너 입점 상담 → [보험사·GA 파트너 입점 문의] 프리필) · 채널 줄 칩·메뉴·지상 서비스 타일·글로벌 라이프관 블록·통합 검색 진입 · 외부 이탈 0 · 15개 국어 · mm-i18n-data.js?v=20261228d · mm-search.js?v=20261228b */   /* 2026-12-28 v179 — 💍 허니문 3갈래(해외·국내·방한) 나라·지역 라우팅 연결: 9개 허니문 코스(MTA-HM-*) 상담 시 상담 폼에 대표 region_routing v2 코드 프리셋(발리 sea/id/balidenpasar · 몰디브 sasia/mv · 유럽 eu · 제주/부산·강릉/남해·여수/서울·경주/제주/부산 neasia/kr/*) · message 첫 줄 [허니문 · 갈래] 코스 · [대상 지역/국가: …] · [HM_META] hm_scope·region_key·region_label·region_nodes·routing_policy=hq_plus_verified_partner·k_wedding_link(방한) */   /* 2026-12-28 v178 — 🗺️ /gov/ 상담·RFP 폼에 「대상 지역 / 국가」 필드(국내 시·도 17+전국/미정 · 해외 권역·국가 10 · 공통 → 국내·해외 공통) · 파트 탭 전환 시 옵션 즉시 교체 · message 첫 줄 [대상 지역/국가: …] · [GOV_META] region_scope·region_key·region_label·routing_policy=hq_plus_verified_partner · gov.css?v=20261228b · gov.js?v=20261228b */   /* 2026-12-28 v177 — 🏛️ 관공서·의전 전용창구(/gov/) 신설 · 홈 「채널」 줄 🏛️ 관공서·의전 칩 · 전체 메뉴·푸터·/corp/ 상단·푸터 링크 · KO/EN/JA/ZH 4개 국어 · mm-i18n-data.js?v=20261228c · mm-corp.js?v=20261228c */   /* 2026-12-28 v176 — 🤝 SL 휴먼타임즈 「파트너 네트워크」에 휴넷CEO 공식 홈페이지(ceo.hunet.co.kr) 배너 추가 · 행복한경영대학과 데스크톱 2열 / 모바일 2행 · 4개 국어(KO/EN/JA/ZH) · news.css?v=20261228b · news.js?v=20261228c */   /* 2026-12-28 v175 — 📰 SL 휴먼타임즈 12/28 기사 2편 (방한 중국인 657만·한·중 하늘길 좌석 30.1% / 부산·인천–요나고·청주–고베 지방 하늘길) · articles.js?v=20261228b · news.js?v=20261228b */   /* 2026-12-28 v174 — 오픈 전 점검 P0·P1 일괄 수정: 내부 요금규칙 메모 제거 · 배지·상담시간·언어수 통일(사이트 15개 국어 · AI 7개 국어 · 평일 09:00–18:00 전담 매니저 · 야간·주말 24시간 긴급 SOS) · 한글 keep-all 줄바꿈 · 항공 「블록」 라벨/마감 토글/패턴 중복 · 메뉴 순서(여행 상품·예약·서비스 최상단) · 호텔 직행 · 항공 실시간 검색 기본 · 호텔 아동·유아/정렬·필터 · 모바일 통합 바로가기 · /corp/ 체험용 미리보기·추가 복지 제휴·중복 버튼 정리 · /news/ 추천 배지·지역 칩 접기·ticker aria-hidden·사진 교체 */   /* 2026-12-28 v173 — 🎨 테마관 3개 정리(타임즈 · 기업 · 글로벌) · 나머지 여행·콘텐츠 채널은 국내·해외 아래 「채널」 줄로 재배치 · 상조·환율·주식은 기업 전용관(/corp/)으로 이동/복귀(상조관 → 기업관) · 환율·주식 섹션 뒤로가기 · 🎭 K-컬처 채널(#kculture) 추가 — 해외 패션쇼·문화 원정대 · 방한 K-패션·한복 체험 투어 · SL 휴먼타임즈 공식 취재·동행 · mm-corp.js?v=20261228a · mm-finance.js?v=20261228a · mm-i18n-data.js?v=20261228a */
var SHELL = [
  './', './index.html', './zh.html', './lock-gate.js', './manifest.json',
  './images/logo-mark.png', './images/mantoman-logo.png', './images/logo-mark-96.png',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png',
  './images/hero-seoul.webp', './images/outbound-kyushu.webp', './images/outbound-danang.webp', './images/dom-jeju-signature.webp',
  './pass.css', './pass.js', './mm-pass-data.js', './mm-pass-i18n.js',
  './pp-tools.css', './pp-tools.js', './pp-tools-data.js', './share-pack.js?v=20261227b',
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
