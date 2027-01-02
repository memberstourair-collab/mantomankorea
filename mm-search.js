/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: mm-search.js
  Origin: MTM-ORIGIN-20261209-CAB98972
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  Unauthorized reproduction, distribution or automated collection is prohibited.
  https://mantomankorea.com/rights.html

  🔎 통합 검색 (2026-12-22) — 한글 초성 지원
  · 메인 첫 화면은 그대로(상품 카드 0개) — 상단 헤더의 검색 트리거를 눌렀을 때만 오버레이/드롭다운 시트가 열립니다.
  · 검색 대상: 국내·해외 전체 여행 상품(중국 11일 MTA-OB-CN11 포함) · 골프 15종 · 파크골프 10종
                + 채널/빠른 이동 메뉴(항공·호텔·기업 전용관·QR 동시 통역방·로컬 매거진·SOS …) + 거래처(여행사)
                + 태그 · 국가명 · 도시명 · 상품코드(MTA-, GF-, CN11 …)
  · 한글 초성 추출: ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ
      ㅈㅈ → 제주 · 장자제 / ㅊㄷ → 청두 / ㄱㅍ → 골프 / ㅍㅋㄱㅍ → 파크골프 / ㅎㅋ → 홍콩·해커우(해구) / ㄷㄴ → 다낭 / ㅂㅅ → 부산
    (한국어 IME 로 ㅈㅈ 을 치면 ㅉ 으로 합쳐질 때도 있어 ㅉ → ㅈㅈ 로 펼쳐서도 찾습니다)
  · 결과 클릭 → 상품 상세 시트(openProduct) 또는 해당 채널로 이동. MM_NAV 화면 히스토리 연동:
      검색 열기(시트 뷰) → 상품 상세 → ← 뒤로가기 → 검색 결과로 복귀 → 다시 뒤로 → 원래 화면.
*/
(function () {
  'use strict';
  var V = '20261228a';
  if (window.MM_SRCH && window.MM_SRCH.v === V) return;

  var CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  var TENSE = { 'ㄲ': 'ㄱㄱ', 'ㄸ': 'ㄷㄷ', 'ㅃ': 'ㅂㅂ', 'ㅆ': 'ㅅㅅ', 'ㅉ': 'ㅈㅈ' };
  var LANG_FIELDS = ['ko', 'en', 'zh', 'zh-TW', 'zhTw', 'ja', 'ru', 'es', 'vi', 'th', 'id', 'fr', 'ar', 'hi', 'titleZh', 'titleRu', 'titleEn'];

  /* 별칭 그룹 — 상품의 한국어 문구에 한 단어라도 있으면 같은 그룹의 다른 이름도 함께 검색됩니다 */
  var ALIAS_GROUPS = [
    ['하이커우', '해구', '해커우', '하이난'],
    ['장가계', '장자제'],
    ['충칭', '중경'],
    ['청두', '성도'],
    ['장시성', '장시', '강서'],
    ['구이저우', '귀주', '귀양'],
    ['양저우', '양주'],
    ['무이산', '무이'],
    ['홍콩', '향항'],
    ['마카오', '마카우'],
    ['선전', '심천'],
    ['상해', '상하이'],
    ['북경', '베이징'],
    ['파크골프', '파크 골프'],
    ['골프', '그린피', '라운딩']
  ];

  var POPULAR = ['ㅈㅈ', 'ㅊㄷ', 'ㄱㅍ', 'ㅍㅋㄱㅍ', 'ㅎㅋ', 'ㄷㄴ', 'ㅂㅅ', 'CN11', '제주', '골프', '호텔', '항공'];
  var KIND_ORD = { product: 0, channel: 1, agency: 2 };
  var MAX_SHOW = 80;

  var S = { open: false, q: '', items: null, sig: '', ags: null, shown: [], lastFocus: null, total: 0, inited: false };

  /* ------------------------------------------------------------------ utils */
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function curLang() {
    try { if (window.MM_I18N && MM_I18N.lang) return MM_I18N.lang() || 'ko'; } catch (e) { }
    return (typeof window.lang === 'string' && window.lang) ? window.lang : 'ko';
  }
  /* 한국어 원문 → 현재 언어 (mm-i18n-data 사전) */
  function T(ko) {
    var l = curLang();
    if (l === 'ko') return ko;
    try {
      var D = window.MM_I18N_DATA || {};
      var row = D[ko];
      if (row && (row[l] || row.en)) return row[l] || row.en;
    } catch (e) { }
    return ko;
  }
  function isChosungToken(s) { return s.length > 0 && /^[ㄱ-ㅎ]+$/.test(s); }
  function chosungOf(str) {
    var out = '';
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      if (c >= 0xAC00 && c <= 0xD7A3) out += CHO.charAt(Math.floor((c - 0xAC00) / 588));
    }
    return out;
  }
  function expandTense(k) {
    var out = '';
    for (var i = 0; i < k.length; i++) out += (TENSE[k.charAt(i)] || k.charAt(i));
    return out;
  }
  function squash(s) {
    return String(s == null ? '' : s).toLowerCase().normalize('NFKC')
      .replace(/[\s\u00a0·•‧,.\-_/\\()[\]{}'"“”‘’!?~|:;]+/g, '');
  }

  /* --------------------------------------------------------------- data --- */
  function pickTitle(p) {
    var l = curLang(), keys;
    if (l === 'zh-TW') keys = ['zh-TW', 'zhTw', 'zh'];
    else if (l === 'zh') keys = ['zh', 'titleZh'];
    else if (l === 'ru') keys = ['ru', 'titleRu', 'titleEn'];
    else if (l === 'en') keys = ['en', 'titleEn'];
    else keys = [l];
    for (var i = 0; i < keys.length; i++) {
      var v = p[keys[i]];
      if (typeof v === 'string' && v) return v;
    }
    return p.en || p.ko || p.code || '';
  }
  function regionOf(p, lang) {
    var reg = '', g = '';
    try {
      if (window.MTA_TAX) {
        g = MTA_TAX.groupOf(p);
        if (g && g !== 'korea') reg = MTA_TAX.groupLabel(g, lang);
      }
    } catch (e) { }
    if (g === 'korea') {
      var rl = '';
      try { rl = (typeof window.regionLabel === 'function') ? window.regionLabel(p.region) : ''; } catch (e1) { }
      if (lang === 'ko') reg = (rl && rl !== 'korea' && rl !== '인바운드') ? rl : '국내';
      else reg = T('국내(인바운드)');
      return reg;
    }
    if (!reg || reg === g) {
      try { reg = (typeof window.regionLabel === 'function') ? window.regionLabel(p.region) : (p.region || ''); } catch (e2) { }
    }
    if (reg === 'korea') reg = (lang === 'ko') ? '국내' : T('국내(인바운드)');
    return reg;
  }
  function durOf(p, lang) {
    if (!p.days && !p.nights && !p.hours) return '';
    if (lang === 'ko' || lang === 'en') {
      try { if (typeof window.durLabel === 'function') return window.durLabel(p); } catch (e) { }
    }
    var d = p.days || (p.nights ? p.nights + 2 : 0), n = p.nights || 0;
    return d ? (d + (lang === 'ko' ? '일' : 'D') + (n ? ' · ' + n + (lang === 'ko' ? '박' : 'N') : '')) : '';
  }

  var CHANNELS = [
    { id: 'flights', ic: '✈️', t: '실시간 항공권 검색', te: 'Live flight search', d: '구글 플라이트 실시간 최저가 · 왕복·편도·다구간', kw: '항공 비행기 티켓 flight airfare', run: function () { if (typeof window.mmFlightsSheet === 'function') window.mmFlightsSheet(); } },
    { id: 'hotels', ic: '🏨', t: '실시간 호텔 검색', te: 'Live hotel search', d: '서울·도쿄·방콕 … 원화 요금 실시간 비교', kw: '호텔 숙소 hotel accommodation', run: function () { goReveal('#hotels'); } },
    { id: 'scope-in', ic: '🇰🇷', t: '국내(인바운드) 여행 상품', te: 'Korea (Inbound) tours', d: '방한 시장 · 제주 · 도시 · 미식 · 골프 · 스키', kw: '국내 인바운드 inbound korea', run: function () { if (typeof window.setScope === 'function') window.setScope('in'); setTimeout(function () { if (typeof window.mmGoProducts === 'function') window.mmGoProducts(); }, 30); } },
    { id: 'scope-out', ic: '✈️', t: '해외(아웃바운드) 여행 상품', te: 'Overseas (Outbound) tours', d: '중국 · 일본 · 동남아 · 유럽 · 미주 · 대양주 · 아프리카', kw: '해외 아웃바운드 outbound overseas', run: function () { if (typeof window.setScope === 'function') window.setScope('out'); setTimeout(function () { if (typeof window.mmGoProducts === 'function') window.mmGoProducts(); }, 30); } },
    { id: 'golf', ic: '⛳', t: '골프 채널', te: 'Golf channel', d: '국내·해외 골프 — 그린피 · 카트 · 캐디 · 15종', kw: '골프 golf 그린피 라운딩', run: function () { if (window.MM_GOLF && MM_GOLF.open) MM_GOLF.open('golf'); else goReveal('#golf'); } },
    { id: 'golfres', ic: '⛳', t: '국내 골프 예약관', te: 'Korea golf booking desk', d: '티타임 · 조인 · 1박2일 · 파트너 등록', kw: '국내 골프 예약관 골프 예약 티타임 조인 1박2일 파트너 등록 golfres golf reservation /golf/', url: '/golf/' },
    { id: 'parkgolf', ic: '🏌️', t: '파크골프 채널', te: 'Park golf channel', d: '국내·해외 파크골프 — 동호회·시니어 · 10종', kw: '파크골프 parkgolf park golf', run: function () { if (window.MM_GOLF && MM_GOLF.open) MM_GOLF.open('parkgolf'); else goReveal('#parkgolf'); } },
    { id: 'corp', ic: '🏢', t: '기업 전용관 (B2E)', te: 'Corporate portal (B2E)', d: '출장 항공·호텔 · 기업 실시간 통역 · 비즈니스 골프 · 월말 정산', kw: '기업 법인 출장 B2E corp 전용관', url: '/corp/' },
    { id: 'interp', ic: '🗣️', t: 'QR 실시간 동시 통역방', te: 'QR live interpretation room', d: 'QR 코드로 함께 들어와 15개 국어 실시간 통역', kw: '통역 번역 interpreter QR 동시통역', url: '/interpreter.html' },
    { id: 'guide', ic: '🎧', t: '엠톡 가이드 (송수신기)', te: 'M-Talk Guide · live tour transmitter & receiver', d: '가이드 음성·문자 실시간 자막 · 손님 QR 1탭 입장 · 15개 국어', kw: '엠톡 가이드 송수신기 실시간 자막 동시통역 가이드 QR mtalk guide transmitter receiver', url: '/guide/' },
    { id: 'news', ic: '📰', t: 'SL 휴먼타임즈', te: 'SL Human Times', d: '매일 아침 08:30 발행 · 글로벌 여행 뉴스 4개 국어', kw: '휴먼타임즈 뉴스 sl 휴먼타임즈 human times sky land magazine news', url: '/news/' },
    { id: 'sos', ic: '🆘', t: '24시간 긴급 SOS', te: '24h emergency SOS', d: '해외 현지 경찰·구급·대사관 · 국내 112·119·1330', kw: '긴급 응급 사고 대사관 sos emergency', run: function () { if (window.PPTOOLS && PPTOOLS.sos) PPTOOLS.sos({ mode: 'out' }); } },
    { id: 'spot', ic: '📍', t: '여긴 어디지?', te: 'Where is this?', d: '영상·사진 올리면 여행지 바로 찾기', kw: '여행지 사진 영상 찾기 spot', run: function () { var b = document.querySelector('[data-spot-open]'); if (b) b.click(); } },
    { id: 'mlive', ic: '📺', t: '엠라이브 (M-Live) · 엠튜브', te: 'M-Live · M-Tube', d: '라이브쇼핑 영상 보고 그 자리에서 바로 예약 · 장바구니', kw: '라이브 쇼핑 영상 엠튜브 mlive live', run: function () { goReveal('#mlive'); } },
    { id: 'living', ic: '🏠', t: '글로벌 라이프관', te: 'Global Life Hub for foreigners in Korea', d: '주거·통신·교육·쇼핑·의료·문화·일자리·창업·법률·뷰티·교통·면세·상조 13대 서비스', kw: '글로벌 라이프 외국인 생활 정착 living', run: function () {
        try { if (typeof window.lvhShow === 'function') window.lvhShow(); } catch (e) { }
        if (window.MM_NAV && MM_NAV.enter) MM_NAV.enter({ k: 'sec', id: 'living' });
      } },
    { id: 'insurance', ic: '🛡️', t: '여행자보험 · 멤버스 케어', te: 'Travel insurance · Members Care', d: '해외 출국·방한·단체·기업 맞춤 상담 — 보험사·GA 파트너 입점', kw: '여행자보험 보험 insurance 멤버스케어 members care 보험사 GA', run: function () { goReveal('#insurance'); } },
    { id: 'sangjo', ic: '🕊️', t: '상조 · 라이프케어 제휴관', te: 'Sangjo · Life Care partner channel', d: '장례·후불제 상조 · 본국 송환·유해 운구 · 크루즈 전환 · 상조회사 입점', kw: '상조 장례 라이프케어 후불제 본국송환 유해운구 상조회사 sangjo funeral', run: function () {
        if (location.hash !== '#sangjo') location.hash = '#sangjo';
        else { try { if (typeof window.sjShow === 'function') window.sjShow(); } catch (e) { } }
        if (window.MM_NAV && MM_NAV.enter) MM_NAV.enter({ k: 'sec', id: 'sangjo' });
      } },
    { id: 'talk', ic: '💬', t: 'Mtalk (엠톡) — 여행 전용 메신저', te: 'Mtalk travel messenger', d: '투어 단체방 · 1:1 상담 · 글로벌 라이프관 · 코드로 입장', kw: '메신저 채팅 mtalk talk', url: '/talk.html' },
    { id: 'mkmart', ic: '🛍️', t: '엠샵 (M-Shop)', te: 'M-Shop', d: '멤버스샵 · 여행 기어·K-뷰티·특산물·남대문·동대문·전통시장·바우처·B2E', kw: '쇼핑 마트 쇼핑몰 엠샵 mshop m-shop mk mart mkmart 엠케이마트 멤버스샵 멤버스코리아', run: function () { if (window.MSHOP && MSHOP.open) MSHOP.open(); else if (window.MKMART && MKMART.open) MKMART.open(); } },
    { id: 'kfood', ic: '🍜', t: 'K-FOOD MALL', te: 'K-FOOD MALL', d: '라면·김치·김·홍삼·장류·전통차 — 국내 배달 · 해외 직구 EMS', kw: '한국음식 식품 라면 김치 kfood 엠샵 mshop', run: function () { if (window.MSHOP && MSHOP.kfood) MSHOP.kfood(); else if (window.MKMART && MKMART.open) MKMART.open('kfood'); } },
    { id: 'fare', ic: '🔔', t: '항공 특가 알림', te: 'Fare alert', d: '관심 노선 가격이 떨어지면 알려드려요', kw: '특가 알림 fare alert 가격', run: function () { if (typeof window.faOpen === 'function') window.faOpen({}); } },
    { id: 'mybook', ic: '🎫', t: '내 예약', te: 'My bookings', d: '예약·견적 진행 상황', kw: '예약 조회 my booking', run: function () { if (typeof window.openMyBookings === 'function') window.openMyBookings(); } },
    { id: 'wfx', ic: '🌤️', t: '오늘 날씨 · 환율', te: 'Weather & exchange rates', d: '현지 날씨 · 주요 통화 환율 · 계산기', kw: '날씨 환율 weather fx', run: function () { if (window.WFX && WFX.open) WFX.open(); } },
    { id: 'map', ic: '🗺️', t: '일정표 올려 동선 보기', te: 'Itinerary map', d: '여행 지도 · 동선 · 길찾기 · 관광지 정보', kw: '지도 동선 일정 map', url: '/map.html' },
    { id: 'finance', ic: '📈', t: '환율 · 주식', te: 'Exchange rates & stocks', d: '실시간 환율과 세계 주식 지수', kw: '환율 주식 finance 증시', run: function () { goReveal('#finance'); } },
    { id: 'group', ic: '📋', t: '단체 · 맞춤 견적', te: 'Group & custom quote', d: '기업 · 골프 · 성지순례 · 학생단체', kw: '단체 견적 문의 quote group', run: function () { if (typeof window.openGroupInquiry === 'function') window.openGroupInquiry({}); } },
    { id: 'ai-trans', ic: '🌐', t: 'AI 통역', te: 'AI interpreter', d: '15개 국어 실시간 AI 통역', kw: '통역 번역 AI interpreter', run: function () { if (window.PPTOOLS && PPTOOLS.translator) PPTOOLS.translator({ mode: 'out' }); } },
    { id: 'tax', ic: '🧾', t: '택스리펀드 계산기', te: 'Tax refund calculator', d: '부가세 환급액 미리 계산', kw: '택스리펀드 부가세 환급 tax refund', run: function () { if (window.PPTOOLS && PPTOOLS.tax) PPTOOLS.tax(); } },
    { id: 'inquiry', ic: '💌', t: '문의하기', te: 'Contact us', d: '카톡 · 메일 · 전화 상담', kw: '문의 상담 카톡 inquiry contact', run: function () { if (typeof window.openInquiry === 'function') window.openInquiry('general'); } },
    { id: 'genie', ic: '✨', t: '지니 AI 상담', te: 'Genie AI chat', d: '상품 추천 · 일정 상담', kw: 'AI 상담 챗봇 지니 genie', run: function () { var b = document.getElementById('genieFab'); if (b) b.click(); } },
    { id: 'bohun', ic: '🎖️', t: '국가유공자 · 보훈 우대', te: 'Veterans benefits', d: 'KTX·철도 · 고궁·입장권 우대 · 보훈단체 맞춤', kw: '보훈 국가유공자 우대 bohun', run: function () { goReveal('#bohun'); } },
    { id: 'teacher', ic: '🎓', t: '교직원 · 교육가족 전용관', te: 'Teachers & education families', d: '방학 맞춤 · 연수·학단 · 복지포털 안내', kw: '교직원 교육가족 교원공제 더케이 학단 수학여행 방학여행 교직원연수 teacher', run: function () { goReveal('#teacher'); } },
    { id: 'brand', ic: '🏛️', t: 'MEMBERS TOUR GROUP', te: 'MEMBERS TOUR GROUP', d: '모체 + 5개 브랜드 · 브랜드 섹션', kw: '브랜드 그룹 brand members', run: function () { goReveal('#brand'); } },
    { id: 'about', ic: '📘', t: '브랜드 스토리', te: 'Brand story', d: 'About · 모체 정의 · 슬로건 · 그룹 구조', kw: '브랜드 스토리 소개 about', run: function () { goReveal('#about'); } },
    { id: 'members', ic: '🤝', t: '멤버스투어 B2B', te: 'MEMBERS TOUR B2B', d: 'memberstourkorea.com · 인바운드 여행 DMC · B2B', kw: '멤버스투어 b2b memberstour', url: 'https://memberstourkorea.com' },
    { id: 'gold', ic: '💛', t: '멤버스 골드 · MEMBERS GOLD', te: 'MEMBERS GOLD', d: '금 도소매 쥬얼리 24K·18K·14K · 종로 쇼룸', kw: '금 쥬얼리 골드 jewel gold members', url: 'https://memberstourkorea.com/jewelry/' },
    { id: 'partner', ic: '🤝', t: '파트너·판매사 등록', te: 'Partner & seller sign-up', d: '나두 여행사다 · 내 로고로 여행사 열기 — 멤버스투어로 이동', kw: '파트너 판매사 여행사 등록 partner seller', url: 'https://memberstourkorea.com/#partner' },
    { id: 'privacy', ic: '🔒', t: '개인정보처리방침', te: 'Privacy policy', d: 'Privacy policy', kw: '개인정보 privacy', url: '/privacy.html' },
    { id: 'terms', ic: '📄', t: '이용약관', te: 'Terms of service', d: '취소·환불 기준 포함', kw: '약관 이용약관 terms', url: '/terms.html' },
    { id: 'tel', ic: '📞', t: '고객센터 전화', te: 'Customer centre', d: '070-7547-5947 · 평일 09:00–18:00 (KST)', kw: '전화 고객센터 상담 tel phone', url: 'tel:+827075475947' }
  ];

  function makeItem(o) {
    var hc = squash(o.hay.join(' '));
    var koOnly = o.hay.filter(function (s) { return /[가-힣]/.test(s); }).join(' ');
    var cho = chosungOf(koOnly);
    var choWords = [];
    koOnly.split(/[^가-힣]+/).forEach(function (w) { if (w) { var c = chosungOf(w); if (c) choWords.push(c); } });
    o.hayCompact = hc; o.cho = cho; o.choWords = choWords;
    o.titleNorm = squash(o.title);
    o.titleEnNorm = squash(o.titleEn || '');
    o.codeNorm = squash(o.code || '');
    var tc = '';
    for (var i = 0; i < o.title.length; i++) {
      var cc = o.title.charCodeAt(i);
      if (cc >= 0xAC00 && cc <= 0xD7A3) tc += CHO.charAt(Math.floor((cc - 0xAC00) / 588));
    }
    o.titleCho = tc;
    o.titleChoWords = [];
    o.title.split(/[^가-힣]+/).forEach(function (w) {
      if (!w) return;
      var c2 = chosungOf(w);
      if (c2) o.titleChoWords.push(c2);
    });
    return o;
  }

  function buildItems() {
    var list = window.PRODUCTS || [];
    var sig = list.length + '|' + curLang() + '|' + ((S.ags && S.ags.length) || 0);
    if (S.items && S.sig === sig) return S.items;

    var out = [], gmeta = {};
    try {
      var gd = window.MM_GOLF_DATA || {};
      ['golf', 'parkgolf'].forEach(function (ch) {
        ['domestic', 'overseas'].forEach(function (sc) {
          ((gd[ch] && gd[ch][sc]) || []).forEach(function (e) {
            if (e && e.code) gmeta[e.code] = { ch: ch, place: e.place || '', specs: (e.specs || []).slice(0, 8), sc: sc };
          });
        });
      });
    } catch (e0) { }

    for (var i = 0; i < list.length; i++) {
      var p = list[i]; if (!p || !p.code) continue;
      var gm = gmeta[p.code] || null;
      var titleKo = p.ko || p.title || p.en || p.code;
      var hay = [];
      LANG_FIELDS.forEach(function (f) { if (typeof p[f] === 'string' && p[f]) hay.push(p[f]); });
      if (p.city) { if (p.city.ko) hay.push(p.city.ko); if (p.city.en) hay.push(p.city.en); }
      if (p.tags && p.tags.length) hay.push(p.tags.join(' '));
      if (p.badge) hay.push(p.badge);
      hay.push(p.code);
      try { var rn = (typeof window.regionName === 'function') ? window.regionName(p.region) : ''; if (rn) hay.push(rn); } catch (e1) { }
      try {
        if (window.MTA_TAX) {
          var g = MTA_TAX.groupOf(p);
          if (g) {
            hay.push(MTA_TAX.groupLabel(g, 'ko'), MTA_TAX.groupLabel(g, 'en'));
            var gs = MTA_TAX.productSubs ? (MTA_TAX.productSubs(p) || []) : [];
            for (var k = 0; k < gs.length && k < 4; k++) hay.push(MTA_TAX.subLabel(g, gs[k], 'ko'));
          }
        }
      } catch (e2) { }
      if (gm) {
        if (gm.place) hay.push(gm.place);
        if (gm.specs && gm.specs.length) hay.push(gm.specs.join(' '));
        hay.push(gm.ch === 'parkgolf' ? '파크골프 파크 골프 parkgolf' : '골프 golf 그린피 라운딩');
      }
      var koAll = hay.join(' ');
      for (var a = 0; a < ALIAS_GROUPS.length; a++) {
        var grp = ALIAS_GROUPS[a], hit = false;
        for (var b = 0; b < grp.length; b++) if (koAll.indexOf(grp[b]) >= 0) { hit = true; break; }
        if (hit) hay.push(grp.join(' '));
      }
      out.push(makeItem({
        kind: 'product', id: p.code, code: p.code, p: p, gm: gm,
        title: titleKo, titleEn: p.en || p.titleEn || '',
        photo: p.photo || '', ic: '✈️', hay: hay
      }));
    }

    CHANNELS.forEach(function (c) {
      out.push(makeItem({
        kind: 'channel', id: 'ch:' + c.id, code: c.id, title: c.t, titleEn: c.te || '',
        rawSub: c.d, ic: c.ic, hay: [c.t, c.te || '', c.d, c.kw || ''], run: c.run, url: c.url
      }));
    });
    (S.ags || []).forEach(function (ag) {
      out.push(makeItem({
        kind: 'agency', id: ag.id, code: ag.code, title: ag.title, titleEn: ag.titleEn || '',
        rawSub: ag.sub, ic: ag.ic || '🏢', hay: [ag.title, ag.titleEn || '', ag.sub, ag.code, '여행사 거래처 agency partner'], run: ag.run, url: ag.url
      }));
    });

    S.items = out;
    S.sig = sig;
    return out;
  }

  function loadAgencies() {
    if (S.ags) return;
    S.ags = [];
    try {
      fetch('agencies.json', { cache: 'no-cache' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          var arr = (j && j.agencies) || [];
          S.ags = arr.filter(function (a) { return a && a.active !== false && (a.name || a.nameEn); }).map(function (a) {
            var home = a.home || ('/' + (a.slug || '') + '/');
            return {
              id: 'ag:' + (a.code || a.slug), code: a.code || '', title: a.name || a.nameEn, titleEn: a.nameEn || '',
              sub: (a.legal || a.nameEn || '') + (a.code ? ' · ' + a.code : ''), ic: '🏢', url: home,
              run: function () { goUrl(home); }
            };
          });
          S.items = null;
          if (S.open) render();
        })
        .catch(function () { });
    } catch (e) { }
  }

  /* -------------------------------------------------------------- scoring - */
  function scoreItem(it, tokens, q) {
    var total = 0;
    for (var i = 0; i < tokens.length; i++) {
      var tk = tokens[i];
      if (isChosungToken(tk)) {
        var pos = it.cho.indexOf(tk);
        if (pos < 0) {
          var ex = expandTense(tk);
          if (ex !== tk) { pos = it.cho.indexOf(ex); if (pos < 0) return -1; tk = ex; }
          else return -1;
        }
        /* 제목 안에서 맞으면 더 위로 — 제목 첫 글자 > 제목 단어 첫 글자 > 제목 중간 > 설명에서만 */
        var tp = it.titleCho.indexOf(tk);
        if (tp === 0) total += 70;
        else if (tp > 0) total += 46;
        else {
          var wHit = false;
          for (var tw = 0; tw < it.titleChoWords.length; tw++) { if (it.titleChoWords[tw].indexOf(tk) === 0) { wHit = true; break; } }
          total += wHit ? 48 : 18;
        }
        if (tp >= 0) {
          for (var w = 0; w < it.titleChoWords.length; w++) {
            if (it.titleChoWords[w].indexOf(tk) === 0) { total += 8; break; }
          }
        }
      } else {
        var nk = squash(tk);
        if (!nk) continue;
        if (it.hayCompact.indexOf(nk) < 0) return -1;
        if (it.codeNorm && it.codeNorm === nk) total += 110;
        else if (it.codeNorm && it.codeNorm.indexOf(nk) >= 0) total += 50;
        else if (it.titleNorm.indexOf(nk) === 0) total += 50;
        else if (it.titleNorm.indexOf(nk) >= 0) total += 34;
        else if (it.titleEnNorm.indexOf(nk) >= 0) total += 22;
        else total += 12;
      }
    }
    var qn = squash(q);
    if (it.codeNorm && it.codeNorm === qn) total += 90;
    else if (it.codeNorm && qn && it.codeNorm.indexOf(qn) >= 0) total += 60;
    if (it.titleNorm === qn) total += 60;
    else if (it.titleNorm.indexOf(qn) === 0) total += 26;
    if (it.kind === 'channel') total += 6;
    total -= Math.min(12, Math.floor(it.titleNorm.length / 10));
    return total;
  }

  /* --------------------------------------------------------------- render - */
  function rowHTML(it, i) {
    var lang = curLang(), title, sub, tag = '', th;
    if (it.kind === 'product') {
      var p = it.p;
      title = pickTitle(p) || it.title;
      sub = [regionOf(p, lang), durOf(p, lang), p.code].filter(Boolean).join(' · ');
      if (it.gm) tag += '<em class="mms-kind ' + (it.gm.ch === 'parkgolf' ? 'pg' : 'gf') + '">' + esc(it.gm.ch === 'parkgolf' ? T('파크골프') : T('골프')) + '</em>';
      if (p.demo) tag += '<em class="mms-kind">' + esc(T('데모')) + '</em>';
      th = it.photo
        ? '<img class="mms-th" src="' + esc(it.photo) + '" alt="" loading="lazy" decoding="async" onerror="this.onerror=null;this.style.visibility=\'hidden\'">'
        : '<span class="mms-th mms-ic" aria-hidden="true">' + it.ic + '</span>';
    } else {
      title = it.kind === 'channel' ? T(it.title) : (it.title || '');
      sub = T(it.rawSub || '');
      tag = '<em class="mms-kind ' + (it.kind === 'channel' ? 'ch' : 'ag') + '">' + esc(it.kind === 'channel' ? T('채널') : T('여행사')) + '</em>';
      th = '<span class="mms-th mms-ic" aria-hidden="true">' + it.ic + '</span>';
    }
    return '<button type="button" class="mms-row" role="option" data-mms-i="' + i + '">' + th +
      '<span class="mms-tx"><b>' + esc(title) + '</b><small>' + esc(sub) + '</small></span>' + tag +
      '<span class="mms-go" aria-hidden="true">›</span></button>';
  }

  function renderIdle(res) {
    var html = '<div class="mms-pop-h">' + esc(T('인기 검색어')) + '</div><div class="mms-pop">';
    POPULAR.forEach(function (w) {
      html += '<button type="button" class="mms-chip" data-mms-q="' + esc(w) + '">' + esc(w) + '</button>';
    });
    html += '</div>';
    res.innerHTML = html;
    S.shown = [];
    S.total = 0;
  }

  function render() {
    var res = $('mmSearchRes'); if (!res) return;
    var inp = $('mmSearchInput'); var clr = $('mmSearchClear');
    var q = String(S.q == null ? '' : S.q).trim();
    if (clr) clr.hidden = !q;
    if (!q) { renderIdle(res); return; }

    var items = buildItems();
    var tokens = q.split(/\s+/).filter(Boolean);
    var hits = [];
    for (var i = 0; i < items.length; i++) {
      var sc = scoreItem(items[i], tokens, q);
      if (sc >= 0) hits.push([sc, items[i]]);
    }
    hits.sort(function (a, b) {
      if (b[0] !== a[0]) return b[0] - a[0];
      var ka = KIND_ORD[a[1].kind] == null ? 9 : KIND_ORD[a[1].kind], kb = KIND_ORD[b[1].kind] == null ? 9 : KIND_ORD[b[1].kind];
      if (ka !== kb) return ka - kb;
      return a[1].title.length - b[1].title.length;
    });
    S.total = hits.length;
    S.shown = hits.slice(0, MAX_SHOW).map(function (x) { return x[1]; });

    var lang = curLang();
    var html = '<div class="mms-count">' + esc(T('검색 결과')) + ' · ' + hits.length + (lang === 'ko' ? '개' : '') + '</div>';
    if (!hits.length) {
      html += '<div class="mms-empty"><b>' + esc(T('검색 결과가 없어요')) + '</b>' + esc(T('다른 초성이나 단어로 찾아보세요')) + '</div>';
      res.innerHTML = html;
      return;
    }
    for (i = 0; i < S.shown.length; i++) html += rowHTML(S.shown[i], i);
    res.innerHTML = html;
    try { res.scrollTop = 0; } catch (e) { }
  }

  /* ----------------------------------------------------------- open/close - */
  function show(q, focus) {
    var root = $('mmSearch'); if (!root) return;
    if (!S.open) { try { S.lastFocus = document.activeElement; } catch (e) { } }
    S.open = true;
    root.hidden = false;
    document.documentElement.classList.add('mm-srch-lock');
    requestAnimationFrame(function () { root.classList.add('on'); });
    var inp = $('mmSearchInput');
    if (typeof q === 'string') S.q = q;
    if (inp && inp.value !== S.q) inp.value = S.q;
    render();
    if (focus !== false) {
      setTimeout(function () {
        try { inp.focus({ preventScroll: true }); if (inp.select && S.q) inp.select(); } catch (e) { try { inp.focus(); } catch (e1) { } }
      }, 60);
    }
  }
  function close(opts) {
    if (!S.open) return;
    S.open = false;
    var root = $('mmSearch');
    if (root) { root.classList.remove('on'); root.hidden = true; }
    document.documentElement.classList.remove('mm-srch-lock');
    if (!opts || opts.restoreFocus !== false) {
      try { if (S.lastFocus && S.lastFocus.focus) S.lastFocus.focus({ preventScroll: true }); } catch (e) { }
    }
  }
  function closeSilent() { close({ restoreFocus: false }); }
  function requestClose() {
    if (window.MM_NAV && MM_NAV.currentKind && MM_NAV.currentKind() === 'sheet' && MM_NAV.userClose) {
      try { MM_NAV.userClose(); return; } catch (e) { }
    }
    close();
  }
  /* 헤더 트리거 */
  function trigger() {
    if (S.open) { var inp = $('mmSearchInput'); if (inp) inp.focus(); return; }
    if (window.MM_NAV && MM_NAV.enter) MM_NAV.enter({ k: 'sheet', fn: 'mmSearchOpen', args: [S.q || ''] });
    window.mmSearchOpen(S.q || '');
  }
  /* MM_NAV.restoreSheet 이 호출 — 뒤로가기로 검색 화면을 되살릴 때 */
  window.mmSearchOpen = function (q) {
    /* 뒤로가기로 되살릴 때는 직전에 입력하던 검색어(S.q)를 그대로 보존한다 — 비어 있을 때만 저장된 인자를 씁니다 */
    if (!S.q && typeof q === 'string' && q) S.q = q;
    try { if (typeof window.closeSheet === 'function') window.closeSheet(); } catch (e) { }
    show(S.q);
  };

  function goReveal(hash) {
    var el = null;
    try { el = (window.MM_REVEAL && window.MM_REVEAL(hash)) || document.querySelector(hash); } catch (e) { el = null; }
    if (!el) return;
    try { history.replaceState(history.state || null, '', hash); } catch (e1) { }
    setTimeout(function () { try { el.scrollIntoView({ behavior: 'auto', block: 'start' }); } catch (e2) { el.scrollIntoView(); } }, 40);
  }
  function goUrl(url) {
    if (!url) return;
    if (/^https?:/i.test(url)) { try { window.open(url, '_blank', 'noopener'); } catch (e) { location.href = url; } }
    else location.href = url;
  }

  function runItem(it) {
    if (!it) return;
    closeSilent();
    if (it.kind === 'product') {
      if (typeof window.openProduct === 'function') window.openProduct(it.code);
      return;
    }
    if (it.url) { setTimeout(function () { goUrl(it.url); }, 10); return; }
    if (typeof it.run === 'function') {
      setTimeout(function () { try { it.run(); } catch (e) { try { console.warn('[mm-search] run', e); } catch (e1) { } } }, 30);
    }
  }

  /* ---------------------------------------------------------------- events */
  function bind() {
    if (S.inited) return; S.inited = true;
    var btn = $('mmSearchBtn');
    if (btn) btn.addEventListener('click', function (e) { e.preventDefault(); trigger(); });
    var root = $('mmSearch'); if (!root) return;
    var inp = $('mmSearchInput');

    root.addEventListener('click', function (e) {
      if (e.target === root) { requestClose(); return; }
      var chip = e.target.closest ? e.target.closest('[data-mms-q]') : null;
      if (chip) {
        e.preventDefault();
        var w = chip.getAttribute('data-mms-q') || '';
        S.q = w; if (inp) { inp.value = w; try { inp.focus(); } catch (er) { } }
        render();
        return;
      }
      var row = e.target.closest ? e.target.closest('[data-mms-i]') : null;
      if (row) {
        e.preventDefault();
        var idx = parseInt(row.getAttribute('data-mms-i'), 10);
        runItem(S.shown[idx]);
        return;
      }
    });
    var closeBtn = $('mmSearchClose'); if (closeBtn) closeBtn.addEventListener('click', function (e) { e.preventDefault(); requestClose(); });
    var backBtn = $('mmSearchBack'); if (backBtn) backBtn.addEventListener('click', function (e) { e.preventDefault(); requestClose(); });
    var clr = $('mmSearchClear');
    if (clr) clr.addEventListener('click', function (e) {
      e.preventDefault(); S.q = ''; if (inp) { inp.value = ''; try { inp.focus(); } catch (er) { } } render();
    });
    if (inp) {
      inp.addEventListener('input', function () { S.q = inp.value || ''; render(); });
      inp.addEventListener('compositionend', function () { S.q = inp.value || ''; render(); });
      inp.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          if (S.shown && S.shown.length) runItem(S.shown[0]);
        } else if (e.key === 'ArrowDown') {
          var first = root.querySelector('.mms-row');
          if (first) { e.preventDefault(); try { first.focus(); } catch (er) { } }
        }
      });
    }
    root.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); e.stopPropagation(); requestClose(); return; }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        var rows = Array.prototype.slice.call(root.querySelectorAll('.mms-row'));
        if (!rows.length) return;
        var cur = document.activeElement, idx = rows.indexOf(cur);
        if (idx < 0) return;
        e.preventDefault();
        var next = rows[idx + (e.key === 'ArrowDown' ? 1 : -1)];
        if (next) next.focus(); else if (inp) inp.focus();
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
      if (S.open) return;
      var t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
      if (document.querySelector('#sheet.open')) return;
      if (document.documentElement.classList.contains('mmmn-lock')) return;
      if (document.documentElement.classList.contains('mm-locked')) return;
      e.preventDefault();
      trigger();
    });
  }

  /* 언어가 바뀌면 검색 결과도 그 언어로 다시 그린다 */
  try {
    var prevRe = window.MM_I18N_RERENDER;
    window.MM_I18N_RERENDER = function () {
      try { if (typeof prevRe === 'function') prevRe(); } catch (e) { }
      S.items = null;
      if (S.open) render();
    };
  } catch (e0) { }

  function init() {
    bind();
    loadAgencies();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.MM_SRCH = {
    v: V,
    open: trigger,
    close: close,
    closeSilent: closeSilent,
    state: function () { return { open: S.open, q: S.q, total: S.total }; }
  };
})();
