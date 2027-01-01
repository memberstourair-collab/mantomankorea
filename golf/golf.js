/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: golf/golf.js
  Origin: MTM-ORIGIN-20261209-CAB98972
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  https://mantomankorea.com/rights.html

  ⛳ /golf/ 국내 골프 전용 예약관 — 독립 번들 (2027-01-02 · v20270102c · v208)
  · 1단계 : 티타임 예약(지역·날짜·인원·시간대·정렬 · 예약 요청 모달 · 접수번호 GOLF-YYMMDD-XXXX)
            라운드 조인(모집 목록 · 조인 신청 · 조인 모집 글쓰기)
            1박2일·단체(패키지 4종 · 기업 접대/외국인 인바운드 결합 상담)
  · 3단계 : 파트너(구장) 관리 — 티타임 직접 등록(예약 탭 즉시 반영) · 판매중↔마감 토글 ·
            가격·잔여 팀 인라인 수정 · 삭제 · 신규 예약 요청 확정/보류 · 시연 초기화
  · v208 : 헤더 「공유」 (Web Share API → 미지원 시 클립보드 복사 + 토스트) · 파트너 관리 「손님용 예약 링크 복사」
           공유 주소 https://mantomankorea.com/golf/
  · 저장 : 브라우저 localStorage 시연 (mm_golf_* v1)
           실제 실시간 재고 API 연결 전이므로 「예시 티타임 · 예약 접수 후 담당자 확정」 을 명시하고
           가짜 결제 완료·즉시 확정처럼 보이는 문구를 쓰지 않는다.
  · 추후 실연동 자리 (코드 내 [연동 자리] 주석):
      Supabase — golf_teetimes / golf_requests / golf_joins / golf_join_requests / golf_packages
      솔라피(Solapi) 알림톡 — 예약 접수·확정·조인 신청 안내
      파트너 계정 권한 — 구장별 담당자 로그인(현재 프로토타입에는 관리자 비밀번호 없음)
  · 외부 이탈 0% · 외부 링크 없음 · 개인 휴대폰/입장코드/비밀값 하드코딩 없음
*/
(function () {
  'use strict';

  var VERSION = '20270102c';
  var SHARE_URL = 'https://mantomankorea.com/golf/';
  var SHARE_TITLE = '⛳ 국내 골프 전용 예약관 | 맨투맨코리아 · 멤버스투어';
  var K = {
    tt: 'mm_golf_teetimes_v1',
    jn: 'mm_golf_joins_v1',
    rq: 'mm_golf_requests_v1',
    jr: 'mm_golf_jreqs_v1',
    pk: 'mm_golf_pkgs_v1',
    meta: 'mm_golf_meta_v1'
  };
  var REGIONS = ['경기·수도권', '강원', '충청', '전라', '경상', '제주'];
  var TABS = ['tee', 'join', 'pkg', 'partner'];
  var WD = ['일', '월', '화', '수', '목', '금', '토'];

  /* 1박2일 패키지 예시 4종 (제주 · 강원 · 남해/여수 · 충청) */
  var PKGS = [
    {
      id: 'jeju', region: '제주', badge: '인기', title: '제주 1박2일 골프 패키지', sub: '한라숲CC · 오름길GC 36홀',
      days: ['1일차 — 한라숲CC 18홀 · 리조트 체크인 · 석식', '2일차 — 오름길GC 18홀 · 공항 이동'],
      inc: ['그린피 36홀', '리조트 1박(2인 1실)', '조식 1회', '카트 2회', '캐디피'],
      price: 389000, note: '주중·비수기 기준 예시가'
    },
    {
      id: 'gangwon', region: '강원', badge: '온천', title: '강원 1박2일 골프 패키지', sub: '설봉CC · 소금산CC 36홀',
      days: ['1일차 — 설봉CC 18홀 · 리조트 체크인 · 온천', '2일차 — 소금산CC 18홀 · 서울 이동'],
      inc: ['그린피 36홀', '리조트 1박(2인 1실)', '조식 1회', '카트 2회', '캐디피'],
      price: 289000, note: '주중·비수기 기준 예시가'
    },
    {
      id: 'namhae', region: '전라', badge: '남해·여수', title: '남해 · 여수 1박2일 골프 패키지', sub: '다도해CC · 남도CC 36홀',
      days: ['1일차 — 다도해CC 18홀 · 여수 숙소 체크인', '2일차 — 남도CC 18홀 · 나주 이동'],
      inc: ['그린피 36홀', '호텔 1박(2인 1실)', '조식 1회', '카트 2회', '캐디피'],
      price: 319000, note: '주중·비수기 기준 예시가'
    },
    {
      id: 'chungcheong', region: '충청', badge: '충청', title: '충청 1박2일 골프 패키지', sub: '온천향CC · 도담CC 36홀',
      days: ['1일차 — 온천향CC 18홀 · 리조트 체크인', '2일차 — 도담CC 18홀 · 서울 이동'],
      inc: ['그린피 36홀', '리조트 1박(2인 1실)', '조식 1회', '카트 2회', '캐디피'],
      price: 259000, note: '주중·비수기 기준 예시가'
    }
  ];

  var S = {
    tab: 'tee',
    region: '전체', date: '', pax: 2, tod: 'all', sort: 'price',
    pFilter: 'all', ttmLimit: 5, editing: null,
    tt: [], jn: [], rq: [], jr: [], pk: [], meta: {},
    newIds: {}, confirmCb: null
  };

  /* ---------- 저장 (localStorage · 실패해도 화면은 동작) ---------- */
  function safeGet(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (e) { return fallback; }
  }
  function safeSet(key, val) {
    try { window.localStorage.setItem(key, JSON.stringify(val)); return true; }
    catch (e) { return false; }
  }
  function asArr(v) { return Array.isArray(v) ? v : []; }

  /* ---------- 날짜·시간 도우미 ---------- */
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function todayYmd() { return ymd(new Date()); }
  function parseYmd(s) {
    var p = String(s || '').split('-');
    return new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10));
  }
  function isYmd(s) { return /^\d{4}-\d{2}-\d{2}$/.test(String(s || '')); }
  function addDays(base, n) {
    var d = parseYmd(base);
    d.setDate(d.getDate() + n);
    return ymd(d);
  }
  function fmtDate(s) {
    if (!isYmd(s)) return '';
    var d = parseYmd(s);
    return (d.getMonth() + 1) + '월 ' + d.getDate() + '일 (' + WD[d.getDay()] + ')';
  }
  function fmtDateShort(s) {
    if (!isYmd(s)) return '';
    var d = parseYmd(s);
    return (d.getMonth() + 1) + '/' + d.getDate() + ' (' + WD[d.getDay()] + ')';
  }
  function fmtWhen(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ' 접수';
  }
  function todOf(time) {
    var h = parseInt(String(time || '0').split(':')[0], 10) || 0;
    if (h < 12) return 'am';
    if (h < 18) return 'pm';
    return 'ng';
  }
  function timeLabel(time) {
    var p = String(time || '').split(':');
    var h = parseInt(p[0], 10) || 0;
    var m = p[1] || '00';
    var k = todOf(time);
    if (k === 'ng') return '야간 ' + pad(h) + ':' + m;
    var h12 = h % 12; if (h12 === 0) h12 = 12;
    return (k === 'am' ? '오전 ' : '오후 ') + h12 + ':' + m;
  }

  /* ---------- 표시 도우미 ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function money(n) { return Number(n || 0).toLocaleString('ko-KR'); }
  function validPhone(v) {
    var d = String(v || '').replace(/\D/g, '');
    return d.length >= 9 && d.length <= 12;
  }
  function makeCode(prefix, existing) {
    var t = parseYmd(todayYmd());
    var stamp = String(t.getFullYear()).slice(2) + pad(t.getMonth() + 1) + pad(t.getDate());
    var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var code = '';
    var guard = 0;
    do {
      var s = '';
      for (var i = 0; i < 4; i++) s += chars.charAt(Math.floor(Math.random() * chars.length));
      code = prefix + '-' + stamp + '-' + s;
      guard++;
    } while (existing && guard < 30 && existing.some(function (r) { return r.code === code; }));
    return code;
  }
  function uid(prefix) {
    return prefix + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
  }

  /* ---------- 초기 예시 데이터 ---------- */
  function buildSeedTee(base) {
    /* [일수뒤, 지역, 구장, 코스/홀, 시간, 그린피, 카트, 캐디, 잔여팀, 최대인원, 메모, 마감여부] */
    var rows = [
      [1, '경기·수도권', '청록CC', '18홀 · 동코스', '08:10', 89000, true, '별도', 3, 4, '', 0],
      [1, '경기·수도권', '솔내음GC', '18홀 · 남코스', '11:20', 99000, true, '별도', 2, 4, '', 0],
      [1, '강원', '설봉CC', '18홀 · 북코스', '07:40', 79000, true, '별도', 3, 4, '', 0],
      [1, '충청', '온천향CC', '18홀 · 동코스', '08:30', 69000, true, '별도', 3, 4, '', 0],
      [1, '경상', '낙동강CC', '18홀 · 서코스', '07:30', 70000, true, '별도', 3, 4, '', 0],
      [1, '제주', '한라숲CC', '18홀 · 한라', '08:00', 98000, true, '포함', 2, 4, '', 0],
      [2, '경기·수도권', '하늘정원CC', '18홀 · A코스', '06:30', 109000, true, '포함', 1, 4, '', 0],
      [2, '경기·수도권', '물안개CC', '18홀 · 서코스', '18:40', 59000, true, '노캐디', 4, 4, '야간 라운드', 0],
      [2, '강원', '소금산CC', '18홀 · 1코스', '12:30', 69000, true, '노캐디', 2, 4, '', 0],
      [2, '충청', '도담CC', '18홀 · 남코스', '10:50', 64000, true, '노캐디', 2, 4, '', 0],
      [2, '전라', '남도CC', '18홀 · 1코스', '08:50', 66000, true, '별도', 3, 4, '', 0],
      [2, '경상', '경주천년CC', '18홀 · A코스', '09:40', 88000, true, '포함', 2, 4, '', 0],
      [2, '제주', '오름길GC', '18홀 · 오름', '10:30', 89000, true, '별도', 3, 4, '', 0],
      [3, '경기·수도권', '청록CC', '18홀 · 동코스', '13:00', 79000, true, '별도', 2, 2, '2인 한정 특가', 0],
      [3, '강원', '백두대간GC', '18홀 · 레이크', '09:00', 95000, true, '포함', 1, 4, '', 0],
      [3, '충청', '백제CC', '18홀 · A코스', '13:20', 72000, true, '별도', 4, 4, '', 0],
      [3, '전라', '다도해CC', '18홀 · 오션', '11:40', 83000, true, '포함', 2, 4, '', 0],
      [3, '경상', '주왕산CC', '18홀 · 동코스', '13:40', 65000, true, '노캐디', 4, 4, '', 0],
      [3, '제주', '바다마라GC', '18홀 · 오션', '12:50', 95000, true, '별도', 2, 4, '', 0],
      [4, '경기·수도권', '솔내음GC', '18홀 · 남코스', '14:20', 84000, true, '별도', 2, 4, '', 0],
      [4, '강원', '동해바람CC', '18홀 · 오션', '14:10', 74000, false, '별도', 0, 4, '카트 별도 운영', 1],
      [4, '충청', '속리산CC', '18홀 · 서코스', '07:10', 68000, true, '포함', 1, 4, '', 0],
      [4, '전라', '옥빛CC', '18홀 · 동코스', '18:20', 49000, true, '노캐디', 3, 4, '야간 라운드', 0],
      [4, '경상', '동백섬CC', '18홀 · 오션', '15:00', 96000, true, '별도', 1, 4, '', 0],
      [4, '제주', '한라숲CC', '18홀 · 한라', '06:50', 79000, true, '별도', 1, 4, '', 0],
      [5, '전라', '산들바람CC', '18홀 · 남코스', '12:00', 61000, true, '별도', 2, 2, '2인 한정 특가', 0],
      [5, '경상', '낙동강CC', '18홀 · 서코스', '19:10', 52000, true, '노캐디', 3, 4, '야간 라운드', 0],
      [6, '경기·수도권', '청록CC', '18홀 · 동코스', '09:20', 91000, true, '별도', 3, 4, '', 0],
      [6, '강원', '설봉CC', '18홀 · 북코스', '12:40', 76000, true, '별도', 2, 4, '', 0],
      [7, '제주', '한라숲CC', '18홀 · 한라', '08:20', 105000, true, '포함', 2, 4, '', 0],
      [7, '전라', '다도해CC', '18홀 · 오션', '10:10', 86000, true, '포함', 1, 4, '', 0]
    ];
    return rows.map(function (r, i) {
      var closed = !!r[11];
      return {
        id: 's' + pad(i + 1), source: 'seed', example: true,
        date: addDays(base, r[0]), region: r[1], course: r[2], info: r[3], time: r[4],
        price: r[5], cart: r[6], caddie: r[7], slots: closed ? 0 : r[8], maxPax: r[9],
        memo: r[10] || '', status: closed ? 'closed' : 'open'
      };
    });
  }

  function buildSeedJoin(base) {
    /* [일수뒤, 지역, 구장, 참여, 총원, 성별, 실력, 분위기, 1인 예상가, 닉네임, 소개] */
    var rows = [
      [1, '제주', '한라숲CC', 2, 4, '무관', '상급', '조용한 라운드', 98000, '제주바람', '제주 여행 중 합류하실 분. 오전 라운드입니다.'],
      [2, '경기·수도권', '솔내음GC', 2, 4, '무관', '중급', '담소 환영', 99000, '그린러버', '주말 오전 라운드 함께하실 분! 초보 환영입니다.'],
      [2, '경상', '낙동강CC', 3, 4, '무관', '중급', '담소 환영', 70000, '부산원앤온리', '편하게 치고 점심 맛집도 가요.'],
      [3, '강원', '설봉CC', 1, 3, '남성', '중급', '빠른 라운드', 79000, '홍천갈매기', '3인 모임에 1분 모십니다. 카트 포함.'],
      [4, '충청', '백제CC', 1, 2, '여성', '초급', '초보 환영', 72000, '골린이탈출', '처음 라운드 같이 가실 분 환영해요!'],
      [5, '전라', '다도해CC', 2, 4, '무관', '중급', '초보 환영', 83000, '여수밤바다', '여수 여행 겸 라운드하실 분 모십니다.']
    ];
    return rows.map(function (r, i) {
      return {
        id: 'j' + pad(i + 1), source: 'seed', date: addDays(base, r[0]), region: r[1], course: r[2],
        filled: r[3], total: r[4], gender: r[5], level: r[6], manner: r[7], price: r[8],
        nick: r[9], memo: r[10], created: Date.now() - (6 - i) * 3600000
      };
    });
  }

  function initData() {
    var today = todayYmd();
    var meta = safeGet(K.meta, null) || {};
    var fresh = meta.seeded === today;
    var tt = safeGet(K.tt, null);
    var jn = safeGet(K.jn, null);
    S.rq = asArr(safeGet(K.rq, []));
    S.jr = asArr(safeGet(K.jr, []));
    S.pk = asArr(safeGet(K.pk, []));

    if (!fresh) {
      /* 첫 방문이거나 날짜가 바뀐 경우 — 예시 티타임·조인은 오늘 기준으로 다시 만들고,
         파트너가 등록한 티타임과 사용자가 쓴 조인 글은 그대로 보존합니다. */
      var prevPartner = asArr(tt).filter(function (x) { return x && x.source === 'partner'; });
      var prevUserJoin = asArr(jn).filter(function (x) { return x && x.source === 'user'; });
      S.tt = buildSeedTee(today).concat(prevPartner);
      S.jn = buildSeedJoin(today).concat(prevUserJoin);
      S.meta = { seeded: today };
      safeSet(K.tt, S.tt); safeSet(K.jn, S.jn); safeSet(K.meta, S.meta);
    } else {
      S.tt = asArr(tt).length ? tt : buildSeedTee(today);
      S.jn = asArr(jn).length ? jn : buildSeedJoin(today);
    }
    /* 상태 일관성 보정 */
    S.tt.forEach(function (x) {
      if (x.slots == null) x.slots = 0;
      if (x.maxPax == null) x.maxPax = 4;
      if (!x.status) x.status = x.slots > 0 ? 'open' : 'closed';
      if (x.status === 'open' && x.slots <= 0) x.status = 'closed';
    });
  }
  function findTee(id) { for (var i = 0; i < S.tt.length; i++) if (S.tt[i].id === id) return S.tt[i]; return null; }
  function findJoin(id) { for (var i = 0; i < S.jn.length; i++) if (S.jn[i].id === id) return S.jn[i]; return null; }
  function isClosedTee(x) { return x.status === 'closed' || x.slots <= 0; }

  /* ---------- 탭 ---------- */
  function renderTabs() {
    TABS.forEach(function (t) {
      var on = t === S.tab;
      var tb = document.getElementById('tab-' + t);
      if (tb) { tb.classList.toggle('is-on', on); tb.setAttribute('aria-selected', on ? 'true' : 'false'); }
      var panel = document.querySelector('.g-panel[data-panel="' + t + '"]');
      if (panel) panel.hidden = !on;
      var arr = document.querySelectorAll('.g-bn[data-tab="' + t + '"]');
      for (var i = 0; i < arr.length; i++) {
        arr[i].classList.toggle('is-on', on);
        arr[i].setAttribute('aria-pressed', on ? 'true' : 'false');
      }
    });
  }
  function switchTab(tab, fromUser) {
    if (TABS.indexOf(tab) < 0) return;
    var changed = S.tab !== tab;
    S.tab = tab;
    renderTabs();
    if (changed) {
      if (fromUser) {
        /* v207 — 사용자가 탭을 옮기면 history 에 쌓아 브라우저 뒤로가기로 이전 탭 복귀 */
        try { window.history.pushState({ golfTab: tab }, '', '#' + tab); } catch (e) { }
        try { window.scrollTo(0, 0); } catch (e) { }
      }
    }
  }

  /* ---------- 필터 UI ---------- */
  function chipBtn(act, v, label, on) {
    return '<button type="button" class="g-chip' + (on ? ' is-on' : '') + '" data-act="' + act + '" data-v="' + esc(v) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + esc(label) + '</button>';
  }
  function segBtn(act, v, label, on) {
    return '<button type="button" data-act="' + act + '" data-v="' + esc(v) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + esc(label) + '</button>';
  }

  function renderRegionChips() {
    var html = chipBtn('set-region', '전체', '전체', S.region === '전체');
    REGIONS.forEach(function (r) { html += chipBtn('set-region', r, r, S.region === r); });
    document.getElementById('regionChips').innerHTML = html;
  }
  function availableDates() {
    var dates = [];
    S.tt.forEach(function (x) { if (dates.indexOf(x.date) < 0) dates.push(x.date); });
    dates.sort();
    return dates;
  }
  function renderDateChips() {
    var dates = availableDates();
    var html = chipBtn('set-date', '', '전체 날짜', S.date === '');
    dates.forEach(function (d) { html += chipBtn('set-date', d, fmtDateShort(d), S.date === d); });
    document.getElementById('dateChips').innerHTML = html;
  }
  function renderSegs() {
    var paxHtml = '';
    [2, 3, 4].forEach(function (n) { paxHtml += segBtn('set-pax', String(n), n + '인', S.pax === n); });
    document.getElementById('paxSeg').innerHTML = paxHtml;
    var todHtml = '';
    [['all', '전체'], ['am', '오전'], ['pm', '오후'], ['ng', '야간']].forEach(function (t) {
      todHtml += segBtn('set-tod', t[0], t[1], S.tod === t[0]);
    });
    document.getElementById('todSeg').innerHTML = todHtml;
    var sortHtml = '';
    [['price', '최저가순'], ['time', '이른시간순']].forEach(function (t) {
      sortHtml += segBtn('set-sort', t[0], t[1], S.sort === t[0]);
    });
    document.getElementById('sortSeg').innerHTML = sortHtml;
  }

  /* ---------- 1. 티타임 목록 ---------- */
  function filteredTee() {
    var list = S.tt.filter(function (x) {
      if (S.region !== '전체' && x.region !== S.region) return false;
      if (S.date && x.date !== S.date) return false;
      if ((x.maxPax || 4) < S.pax) return false;
      if (S.tod !== 'all' && todOf(x.time) !== S.tod) return false;
      return true;
    });
    list.sort(function (a, b) {
      var ac = isClosedTee(a) ? 1 : 0, bc = isClosedTee(b) ? 1 : 0;
      if (ac !== bc) return ac - bc;
      if (S.sort === 'price') {
        if (a.price !== b.price) return a.price - b.price;
        var c1 = String(a.date).localeCompare(String(b.date)); if (c1) return c1;
        return String(a.time).localeCompare(String(b.time));
      }
      var c2 = String(a.date).localeCompare(String(b.date)); if (c2) return c2;
      var c3 = String(a.time).localeCompare(String(b.time)); if (c3) return c3;
      return a.price - b.price;
    });
    return list;
  }

  function teeCard(x) {
    var tod = todOf(x.time);
    var closed = isClosedTee(x);
    var isNew = !!S.newIds[x.id];
    var chips = [];
    chips.push(x.cart ? '카트 포함' : '카트 별도');
    chips.push(x.caddie === '포함' ? '캐디 포함' : (x.caddie === '노캐디' ? '노캐디' : '캐디 별도'));
    chips.push(closed ? '예약 마감' : ('잔여 ' + x.slots + '팀'));
    chips.push(x.maxPax >= 4 ? '4인 가능' : (x.maxPax === 3 ? '3인까지' : '2인 한정'));
    return '<article class="g-card g-tt-card' + (closed ? ' is-closed' : '') + (isNew ? ' is-new' : '') + '" data-tt="' + esc(x.id) + '">' +
      '<div class="g-tt-top">' +
        '<span class="g-region">' + esc(x.region) + '</span>' +
        (x.source === 'partner' ? '<span class="g-tag g-tag-teal">파트너 등록</span>' : '<span class="g-tag g-tag-gold">예시</span>') +
        (isNew ? '<span class="g-tag g-tag-teal">방금 등록</span>' : '') +
        '<span class="g-sp"></span>' +
        (closed ? '<span class="g-tag g-tag-red">마감</span>' : '') +
      '</div>' +
      '<div class="g-tt-main">' +
        '<div class="g-tt-info">' +
          '<h3 class="g-course">' + esc(x.course) + '</h3>' +
          (x.info ? '<p class="g-cinfo">' + esc(x.info) + '</p>' : '') +
          '<p class="g-when"><b>' + fmtDate(x.date) + '</b><span class="g-time t-' + tod + '">' + timeLabel(x.time) + '</span></p>' +
        '</div>' +
        '<div class="g-tt-price"><small>' + (x.source === 'partner' ? '1인 그린피' : '1인 그린피(예시)') + '</small><strong>' + money(x.price) + '<span>원~</span></strong></div>' +
      '</div>' +
      '<div class="g-chiplist">' + chips.map(function (c) { return '<span class="g-tag">' + esc(c) + '</span>'; }).join('') + '</div>' +
      (x.memo ? '<p class="g-tt-note">📝 ' + esc(x.memo) + '</p>' : '') +
      '<div class="g-tt-foot">' +
        '<span class="g-tt-note">요청 접수 → 담당자 확인 → 확정 안내</span>' +
        (closed
          ? '<button type="button" class="g-btn g-btn-line" disabled>예약 마감</button>'
          : '<button type="button" class="g-btn g-btn-primary" data-act="open-tee" data-id="' + esc(x.id) + '">예약 요청</button>') +
      '</div>' +
    '</article>';
  }

  function renderTeeList() {
    var list = filteredTee();
    var countEl = document.getElementById('teeCount');
    countEl.innerHTML = '<b>' + list.length + '</b>개 티타임 · 전체 ' + S.tt.length + '개 · ' + esc(S.region === '전체' ? '전국' : S.region);
    var el = document.getElementById('teeList');
    if (!list.length) {
      el.innerHTML = '<div class="g-empty"><b>조건에 맞는 티타임이 없습니다</b>지역 · 날짜 · 인원 · 시간대 필터를 바꾸거나 초기화해 보세요.<br><button type="button" class="g-btn g-btn-soft g-btn-sm" data-act="reset-filters">필터 초기화</button></div>';
      return;
    }
    el.innerHTML = list.map(teeCard).join('');
  }

  /* ---------- 2. 라운드 조인 ---------- */
  function appCount(postId) {
    return S.jr.filter(function (r) { return r.postId === postId; }).length;
  }
  function joinCard(p) {
    var full = p.filled >= p.total;
    var dots = '';
    for (var i = 0; i < p.total; i++) dots += '<i class="' + (i < p.filled ? 'on' : '') + '"></i>';
    return '<article class="g-card g-jn-card" data-join="' + esc(p.id) + '">' +
      '<div class="g-jn-head">' +
        '<span class="g-region">' + esc(p.region) + '</span>' +
        (p.source === 'user' ? '<span class="g-tag g-tag-teal">내가 올린 모집</span>' : '<span class="g-tag g-tag-gold">시연 모집</span>') +
        (full ? '<span class="g-tag g-tag-red">모집 마감</span>' : '') +
      '</div>' +
      '<p class="g-jn-when">' + fmtDate(p.date) + '</p>' +
      '<div class="g-jn-title"><h3>' + esc(p.course) + '</h3><span class="g-jn-price"><small>1인 예상</small>' + money(p.price) + '원</span></div>' +
      '<div class="g-jn-meta">' +
        '<span class="g-slots"><span class="g-dots" aria-hidden="true">' + dots + '</span> 모집 <b>' + p.filled + '/' + p.total + '명</b></span>' +
        '<span class="g-tag">' + esc(p.gender) + '</span>' +
        '<span class="g-tag">' + esc(p.level) + '</span>' +
        '<span class="g-tag g-tag-teal">' + esc(p.manner) + '</span>' +
      '</div>' +
      (p.memo ? '<p class="g-jn-memo">' + esc(p.memo) + '</p>' : '') +
      '<div class="g-jn-foot">' +
        '<span class="g-jn-nick">✍️ ' + esc(p.nick) + ' · 신청 ' + appCount(p.id) + '명</span>' +
        (full
          ? '<button type="button" class="g-btn g-btn-line" disabled>모집 마감</button>'
          : '<button type="button" class="g-btn g-btn-primary" data-act="open-join" data-id="' + esc(p.id) + '">조인 신청</button>') +
      '</div>' +
    '</article>';
  }
  function renderJoinList() {
    var list = S.jn.slice().sort(function (a, b) {
      var af = a.filled >= a.total ? 1 : 0, bf = b.filled >= b.total ? 1 : 0;
      if (af !== bf) return af - bf;
      var c = String(a.date).localeCompare(String(b.date)); if (c) return c;
      return (b.created || 0) - (a.created || 0);
    });
    var open = list.filter(function (p) { return p.filled < p.total; }).length;
    document.getElementById('joinCount').innerHTML = '모집 중 <b>' + open + '</b>개 · 전체 ' + list.length + '개';
    var el = document.getElementById('joinList');
    el.innerHTML = list.length
      ? list.map(joinCard).join('')
      : '<div class="g-empty"><b>모집 중인 조인이 없습니다</b>첫 조인 모집 글을 올려 보세요.<br><button type="button" class="g-btn g-btn-primary g-btn-sm" data-act="open-joinwrite">✍️ 조인 모집 글쓰기</button></div>';
  }

  /* ---------- 3. 1박2일·단체 ---------- */
  function pkgCard(p) {
    return '<article class="g-card g-pkg-card">' +
      '<div class="g-pkg-band">' +
        '<div class="g-pkg-top"><span class="g-region">' + esc(p.region) + '</span><span class="g-tag">' + esc(p.badge) + '</span></div>' +
        '<h3 class="g-pkg-title">' + esc(p.title) + '</h3>' +
        '<p class="g-pkg-sub">' + esc(p.sub) + '</p>' +
      '</div>' +
      '<div class="g-pkg-body">' +
        '<ul class="g-pkg-days">' + p.days.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ul>' +
        '<div class="g-pkg-inc">' + p.inc.map(function (i) { return '<span class="g-tag g-tag-teal">' + esc(i) + '</span>'; }).join('') + '</div>' +
        '<div class="g-pkg-foot">' +
          '<div class="g-pkg-price"><small>' + esc(p.note) + ' · 2인 1실</small><strong>' + money(p.price) + '<span>원~</span></strong></div>' +
          '<button type="button" class="g-btn g-btn-primary" data-act="open-pkg" data-pkg="' + esc(p.id) + '">상담 요청</button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }
  function renderPkgList() {
    document.getElementById('pkgCount').innerHTML = '1박2일 골프 패키지 <b>' + PKGS.length + '</b>종 · 예시';
    document.getElementById('pkgList').innerHTML = PKGS.map(pkgCard).join('');
  }

  /* ---------- 4. 파트너 관리 ---------- */
  function statusLabel(st) { return st === 'confirmed' ? '확정' : (st === 'hold' ? '보류' : '신규 접수'); }
  function statusClass(st) { return st === 'confirmed' ? 'g-st-confirmed' : (st === 'hold' ? 'g-st-hold' : 'g-st-new'); }
  function savedStatus(st) { return st === 'confirmed' ? '확정' : (st === 'hold' ? '보류' : '접수 대기'); }

  function teeReqCard(r) {
    var opts = [];
    if (r.options && r.options.cartAdd) opts.push('카트 추가');
    if (r.options && r.options.van) opts.push('전용차량 픽업');
    var act = '<button type="button" class="g-btn ' + (r.status === 'confirmed' ? 'g-btn-on' : 'g-btn-line') + '" data-act="req-status" data-kind="tee" data-code="' + esc(r.code) + '" data-status="confirmed" aria-pressed="' + (r.status === 'confirmed' ? 'true' : 'false') + '">' + (r.status === 'confirmed' ? '확정 ✓' : '확정') + '</button>' +
      '<button type="button" class="g-btn ' + (r.status === 'hold' ? 'g-btn-on-amber' : 'g-btn-line') + '" data-act="req-status" data-kind="tee" data-code="' + esc(r.code) + '" data-status="hold" aria-pressed="' + (r.status === 'hold' ? 'true' : 'false') + '">' + (r.status === 'hold' ? '보류 ✓' : '보류') + '</button>';
    return '<div class="g-req' + (r.status === 'new' ? ' st-new' : '') + '">' +
      '<div class="g-req-top"><span class="g-req-code">' + esc(r.code) + '</span><span class="g-st ' + statusClass(r.status) + '">' + statusLabel(r.status) + '</span><span class="g-sp"></span><span class="g-req-line">' + fmtWhen(r.createdAt) + '</span></div>' +
      '<p class="g-req-title">' + esc(r.course) + ' · ' + fmtDateShort(r.date) + ' ' + timeLabel(r.time) + (r.info ? ' · ' + esc(r.info) : '') + '</p>' +
      '<p class="g-req-line">' + esc(r.name) + ' · ' + esc(r.phone) + ' · ' + r.pax + '인 · 1인 ' + money(r.price) + '원' + (r.region ? ' · ' + esc(r.region) : '') + (opts.length ? ' · ' + esc(opts.join(' / ')) : '') + '</p>' +
      (r.memo ? '<p class="g-req-memo">요청사항: ' + esc(r.memo) + '</p>' : '') +
      '<div class="g-req-acts">' + act + '</div>' +
    '</div>';
  }

  function pkgReqCard(r) {
    var opts = [];
    if (r.options) {
      if (r.options.van) opts.push('전용차량');
      if (r.options.interp) opts.push('통역' + (r.options.interpLang && r.options.interpLang !== '선택 안 함' ? ' (' + r.options.interpLang + ')' : ''));
      if (r.options.hotel) opts.push('호텔');
      if (r.options.ins) opts.push('여행자보험');
      if (r.options.meal) opts.push('식사·관광');
    }
    var act = '<button type="button" class="g-btn ' + (r.status === 'confirmed' ? 'g-btn-on' : 'g-btn-line') + '" data-act="req-status" data-kind="pkg" data-code="' + esc(r.code) + '" data-status="confirmed" aria-pressed="' + (r.status === 'confirmed' ? 'true' : 'false') + '">' + (r.status === 'confirmed' ? '확정 ✓' : '확정') + '</button>' +
      '<button type="button" class="g-btn ' + (r.status === 'hold' ? 'g-btn-on-amber' : 'g-btn-line') + '" data-act="req-status" data-kind="pkg" data-code="' + esc(r.code) + '" data-status="hold" aria-pressed="' + (r.status === 'hold' ? 'true' : 'false') + '">' + (r.status === 'hold' ? '보류 ✓' : '보류') + '</button>';
    return '<div class="g-req' + (r.status === 'new' ? ' st-new' : '') + '">' +
      '<div class="g-req-top"><span class="g-req-code">' + esc(r.code) + '</span><span class="g-st ' + statusClass(r.status) + '">' + statusLabel(r.status) + '</span><span class="g-sp"></span><span class="g-req-line">' + fmtWhen(r.createdAt) + '</span></div>' +
      '<p class="g-req-title">' + esc(r.topic) + '</p>' +
      '<p class="g-req-line">' + esc(r.name) + ' · ' + esc(r.phone) + ' · ' + esc(r.date ? fmtDateShort(r.date) : '일정 협의') + ' · ' + r.pax + '인</p>' +
      (opts.length ? '<p class="g-req-line">결합 옵션: ' + esc(opts.join(' / ')) + '</p>' : '') +
      (r.memo ? '<p class="g-req-memo">요청사항: ' + esc(r.memo) + '</p>' : '') +
      '<div class="g-req-acts">' + act + '</div>' +
    '</div>';
  }

  function ttmRow(x) {
    var closed = isClosedTee(x);
    var editing = S.editing === x.id;
    var caddieTx = x.caddie === '포함' ? '캐디 포함' : (x.caddie === '노캐디' ? '노캐디' : '캐디 별도');
    var body = editing
      ? '<div class="g-prow-edit">' +
          '<label>그린피(1인·원)<input type="number" inputmode="numeric" min="0" step="1000" data-edit-price value="' + esc(x.price) + '" aria-label="그린피 수정"></label>' +
          '<label>잔여 팀<input type="number" inputmode="numeric" min="0" max="20" data-edit-slots value="' + esc(x.slots) + '" aria-label="잔여 팀 수정"></label>' +
          '<div class="g-prow-edit-acts">' +
            '<button type="button" class="g-btn g-btn-primary" data-act="save-tt" data-id="' + esc(x.id) + '">저장</button>' +
            '<button type="button" class="g-btn g-btn-line" data-act="cancel-tt">취소</button>' +
          '</div>' +
        '</div>'
      : '<div class="g-prow-acts">' +
          '<button type="button" class="g-btn ' + (closed ? 'g-btn-soft' : 'g-btn-line') + '" data-act="toggle-tt" data-id="' + esc(x.id) + '">' + (closed ? '판매중으로 열기' : '마감하기') + '</button>' +
          '<button type="button" class="g-btn g-btn-line" data-act="edit-tt" data-id="' + esc(x.id) + '">가격·잔여 수정</button>' +
          '<button type="button" class="g-btn g-btn-danger" data-act="del-tt" data-id="' + esc(x.id) + '">삭제</button>' +
        '</div>';
    return '<div class="g-prow' + (closed ? ' is-closed' : '') + '" data-ttm="' + esc(x.id) + '">' +
      '<div class="g-prow-top">' +
        '<span class="g-region">' + esc(x.region) + '</span>' +
        '<span class="g-prow-date">' + fmtDateShort(x.date) + ' ' + timeLabel(x.time) + '</span>' +
        (S.newIds[x.id] ? '<span class="g-tag g-tag-teal">방금 등록</span>' : '') +
        '<span class="g-sp"></span>' +
        '<span class="g-st ' + (closed ? 'g-st-hold g-pill-off' : 'g-st-confirmed') + '">' + (closed ? '마감' : '판매중') + '</span>' +
      '</div>' +
      '<div class="g-prow-mid">' +
        '<div class="g-prow-main">' +
          '<b class="g-prow-course">' + esc(x.course) + '</b>' +
          '<div class="g-prow-sub">' + esc(x.info || '18홀') + ' · 잔여 ' + x.slots + '팀 · ' + (x.cart ? '카트 포함' : '카트 별도') + ' · ' + caddieTx + ' · ' + (x.source === 'partner' ? '파트너 등록' : '예시') + '</div>' +
        '</div>' +
        '<span class="g-prow-price">' + money(x.price) + '<span>원</span></span>' +
      '</div>' +
      body +
    '</div>';
  }

  function renderTtm() {
    document.getElementById('ttmN').textContent = S.tt.length;
    var filters = [['all', '전체'], ['open', '판매중'], ['closed', '마감']];
    document.getElementById('pFilterChips').innerHTML = filters.map(function (f) {
      return chipBtn('set-pfilter', f[0], f[1], S.pFilter === f[0]);
    }).join('');
    var list = S.tt.slice();
    if (S.pFilter === 'open') list = list.filter(function (x) { return !isClosedTee(x); });
    if (S.pFilter === 'closed') list = list.filter(function (x) { return isClosedTee(x); });
    list.sort(function (a, b) {
      var an = S.newIds[a.id] ? 0 : 1, bn = S.newIds[b.id] ? 0 : 1;
      if (an !== bn) return an - bn;
      var c = String(a.date).localeCompare(String(b.date)); if (c) return c;
      return String(a.time).localeCompare(String(b.time));
    });
    var shown = list.slice(0, S.ttmLimit);
    var html = shown.map(ttmRow).join('');
    if (!shown.length) html = '<div class="g-empty"><b>해당 상태의 티타임이 없습니다</b>다른 상태 필터를 골라 보세요.</div>';
    if (list.length > shown.length) {
      html += '<button type="button" class="g-btn g-btn-line g-morebtn" data-act="more-tt">더 보기 (' + (list.length - shown.length) + '개)</button>';
    }
    document.getElementById('ttmList').innerHTML = html;
  }

  function renderPartner() {
    document.getElementById('reqN').textContent = S.rq.length;
    document.getElementById('reqList').innerHTML = S.rq.length
      ? S.rq.map(teeReqCard).join('')
      : '<div class="g-empty"><b>아직 접수된 예약 요청이 없습니다</b>「⛳ 티타임 예약」 탭에서 예약 요청을 접수하면 여기에 표시됩니다.</div>';
    document.getElementById('pkgReqN').textContent = S.pk.length;
    document.getElementById('pkgReqList').innerHTML = S.pk.length
      ? S.pk.map(pkgReqCard).join('')
      : '<div class="g-empty">아직 패키지·단체 상담 접수가 없습니다.</div>';
    renderTtm();
  }

  function renderMyReqCount() {
    var n = S.rq.length + S.jr.length + S.pk.length;
    document.getElementById('myReqN').textContent = n;
  }

  function renderAll() {
    renderTabs();
    renderRegionChips();
    renderDateChips();
    renderSegs();
    renderTeeList();
    renderJoinList();
    renderPkgList();
    renderPartner();
    renderMyReqCount();
  }

  /* ---------- 토스트 ---------- */
  var toastTimer = null;
  function toast(msg) {
    var el = document.getElementById('gToast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.hidden = true; }, 3000);
  }

  /* ---------- 모달 ---------- */
  var mo, moBody, moTitle, lastFocus = null, moPushed = false, moSkipPop = 0;
  function openModal(title, html) {
    if (mo.hidden) {
      try { lastFocus = document.activeElement; } catch (e) { lastFocus = null; }
      /* v207 — 모달을 history 항목으로 올려 휴대폰·브라우저 뒤로가기로 닫히게 함 */
      moPushed = false;
      try { window.history.pushState({ golfModal: 1 }, '', window.location.href); moPushed = true; } catch (e) { moPushed = false; }
    }
    moTitle.textContent = title;
    moBody.innerHTML = html;
    mo.hidden = false;
    document.body.classList.add('g-lock');
    moBody.scrollTop = 0;
    window.setTimeout(function () {
      if (mo.hidden) return;
      var f = moBody.querySelector('input:not([type="hidden"]):not([type="checkbox"]), select, textarea');
      if (!f) f = moBody.querySelector('button, a');
      if (f && f.focus) { try { f.focus({ preventScroll: true }); } catch (e) { try { f.focus(); } catch (e2) { } } }
    }, 40);
  }
  function closeModal(fromPop) {
    if (!mo || mo.hidden) return;
    mo.hidden = true;
    document.body.classList.remove('g-lock');
    moBody.innerHTML = '';
    moBody.scrollTop = 0;
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) { } }
    lastFocus = null;
    if (fromPop) {
      moPushed = false;
    } else if (moPushed) {
      moPushed = false;
      moSkipPop++;
      try { window.history.back(); } catch (e) { moSkipPop = Math.max(0, moSkipPop - 1); }
    }
  }

  function showErr(form, msg) {
    var el = form.querySelector('[data-err]');
    if (el) {
      el.textContent = msg;
      el.hidden = false;
      try { el.scrollIntoView({ block: 'nearest' }); } catch (e) { }
    }
    return false;
  }
  function clearErr(form) {
    var el = form.querySelector('[data-err]');
    if (el) { el.hidden = true; el.textContent = ''; }
  }

  /* ---------- 완료 화면 ---------- */
  function showDone(o) {
    var lines = (o.lines || []).map(function (l) { return '<p>' + l + '</p>'; }).join('');
    var html = '<div class="g-done">' +
      '<div class="g-done-ic" aria-hidden="true">✓</div>' +
      '<h3>' + esc(o.title) + '</h3>' +
      (o.code ? '<div class="g-done-ref"><span>접수번호</span><b>' + esc(o.code) + '</b></div>' : '') +
      lines +
      (o.note ? '<small>' + o.note + '</small>' : '') +
      '<div class="g-mo-actions">' +
        (o.showMy ? '<button type="button" class="g-btn g-btn-soft" data-act="open-myreq">내 접수 내역</button>' : '') +
        '<button type="button" class="g-btn g-btn-primary" data-close="1">확인</button>' +
      '</div>' +
    '</div>';
    openModal(o.modalTitle || '접수 완료', html);
  }

  function openConfirm(title, msg, okLabel, cb) {
    S.confirmCb = cb;
    var html = '<div class="g-mo-sec">' +
      '<p style="font-size:13.5px;color:#475569;line-height:1.65">' + msg + '</p>' +
      '<div class="g-mo-actions">' +
        '<button type="button" class="g-btn g-btn-line" data-close="1">취소</button>' +
        '<button type="button" class="g-btn g-btn-danger" data-act="confirm-ok">' + esc(okLabel) + '</button>' +
      '</div>' +
    '</div>';
    openModal(title, html);
  }

  /* ---------- 1) 티타임 예약 요청 ---------- */
  function openTeeReq(id) {
    var x = findTee(id);
    if (!x) return;
    if (isClosedTee(x)) { toast('마감된 티타임입니다.'); return; }
    var maxP = x.maxPax || 4;
    var defPax = Math.min(Math.max(2, S.pax), maxP);
    var paxOpts = '';
    for (var p = 2; p <= maxP; p++) {
      paxOpts += '<option value="' + p + '"' + (p === defPax ? ' selected' : '') + '>' + p + '인</option>';
    }
    var caddieTx = x.caddie === '포함' ? '캐디 포함' : (x.caddie === '노캐디' ? '노캐디' : '캐디 별도');
    var html = '<form class="g-mo-sec" data-form="tee" novalidate autocomplete="off">' +
      '<input type="hidden" name="ttid" value="' + esc(x.id) + '">' +
      '<div class="g-mo-sum">' +
        '<b>' + esc(x.course) + ' · ' + esc(x.region) + '</b>' +
        '<span>' + fmtDate(x.date) + ' ' + timeLabel(x.time) + (x.info ? ' · ' + esc(x.info) : '') + '</span>' +
        '<span class="g-mo-sum-price">1인 ' + money(x.price) + '원~ · ' + (x.cart ? '카트 포함' : '카트 별도') + ' · ' + caddieTx + ' · 잔여 ' + x.slots + '팀</span>' +
        '<span class="g-mo-note">예시 티타임입니다. 접수 후 담당자가 실제 재고·요금을 확인해 확정합니다.</span>' +
      '</div>' +
      '<div class="g-fgrid">' +
        '<label class="g-f"><span>성함 <em>*</em></span><input type="text" name="name" maxlength="20" placeholder="예: 홍길동" required></label>' +
        '<label class="g-f"><span>연락처 <em>*</em></span><input type="tel" name="phone" inputmode="tel" maxlength="20" placeholder="010-0000-0000" required></label>' +
        '<label class="g-f"><span>희망 인원 <em>*</em></span><select name="pax" required>' + paxOpts + '</select></label>' +
      '</div>' +
      '<div class="g-ckboxes">' +
        '<label class="g-ck"><input type="checkbox" name="cartAdd"><span>카트 추가 (카트 별도인 경우)</span></label>' +
        '<label class="g-ck"><input type="checkbox" name="van"><span>전용차량 왕복 픽업 추가 (요금 상담)</span></label>' +
      '</div>' +
      '<label class="g-f"><span>요청사항</span><textarea name="memo" maxlength="200" placeholder="예: 4인으로 부탁드립니다 · 오전 시간대 희망 · 조인 2명 합류 예정"></textarea></label>' +
      '<label class="g-ck"><input type="checkbox" name="agree" required><span>[필수] 개인정보 수집·이용 동의 <a href="/privacy.html" target="_blank" rel="noopener">방침 보기</a></span></label>' +
      '<p class="g-mo-note">입력하신 정보는 예약 요청 접수 및 회신 목적으로만 사용합니다. 지금은 프로토타입이라 <b>이 브라우저에만 저장</b>되며, 실제 오픈 시 <b>Supabase 저장 + 알림톡</b>으로 연결됩니다.</p>' +
      '<p class="g-err" role="alert" data-err hidden></p>' +
      '<div class="g-mo-actions"><button type="button" class="g-btn g-btn-line" data-close="1">취소</button><button type="submit" class="g-btn g-btn-primary">예약 요청 접수</button></div>' +
    '</form>';
    openModal('⛳ 티타임 예약 요청', html);
  }

  /* 추후 솔라피 알림톡 / Supabase 자동 연동 자리 — 현재는 안내 객체만 반환 (실제 발송 없음) */
  function notifyPlaceholder(req) {
    try { if (window.console && console.info) console.info('[golf] 알림톡·DB 연동 자리(프로토타입 localStorage 저장) — ' + req.code); } catch (e) { }
    return { provider: 'solapi', template: 'golf_request_received', queued: false, reason: 'prototype-localStorage' };
  }

  function submitTee(form) {
    clearErr(form);
    var fd = new FormData(form);
    var name = String(fd.get('name') || '').trim();
    var phone = String(fd.get('phone') || '').trim();
    var memo = String(fd.get('memo') || '').trim();
    var x = findTee(String(fd.get('ttid') || ''));
    if (!x) return showErr(form, '티타임 정보를 찾을 수 없습니다. 목록에서 다시 선택해 주세요.');
    if (isClosedTee(x)) return showErr(form, '방금 마감된 티타임입니다. 다른 티타임을 선택해 주세요.');
    if (name.length < 2) return showErr(form, '성함을 2자 이상 입력해 주세요.');
    if (!validPhone(phone)) return showErr(form, '연락처를 정확히 입력해 주세요. (예: 010-1234-5678)');
    if (!fd.get('agree')) return showErr(form, '개인정보 수집·이용에 동의해 주세요.');

    var pax = parseInt(fd.get('pax'), 10) || 2;
    var opt = { cartAdd: !!fd.get('cartAdd'), van: !!fd.get('van') };
    var req = {
      code: makeCode('GOLF', S.rq), kind: 'tee', site: 'mantoman', channel: 'golf',
      ttId: x.id, course: x.course, region: x.region, date: x.date, time: x.time, info: x.info || '',
      price: x.price, pax: pax, options: opt, memo: memo, name: name, phone: phone,
      status: 'new', createdAt: new Date().toISOString()
    };
    S.rq.unshift(req);
    safeSet(K.rq, S.rq);

    /* [연동 자리] 실제 오픈 시 — Supabase + 솔라피 알림톡
       await supabase.from('golf_requests').insert({ code:req.code, tt_id:req.ttId, course:req.course, date:req.date,
         time:req.time, price:req.price, pax:req.pax, options:req.options, memo:req.memo, name:req.name, phone:req.phone, status:'new' });
       await fetch('/api/notify', { method:'POST', body: JSON.stringify({ template:'golf_request_received', to:req.phone, code:req.code }) });
       (현재는 localStorage 시연 — 실제 DB 저장·알림톡 발송 없음) */
    notifyPlaceholder(req);

    renderMyReqCount();
    renderPartner();

    var optTx = [];
    if (opt.cartAdd) optTx.push('카트 추가');
    if (opt.van) optTx.push('전용차량 픽업');
    showDone({
      modalTitle: '접수 완료',
      title: '예약 요청이 접수되었습니다',
      code: req.code,
      lines: [
        '<b>' + esc(req.course) + '</b> · ' + fmtDate(req.date) + ' ' + timeLabel(req.time),
        req.pax + '인 · 1인 ' + money(req.price) + '원~' + (optTx.length ? ' · ' + esc(optTx.join(' / ')) : '')
      ],
      note: '예시 티타임입니다. 담당자가 실제 재고·요금을 확인한 뒤 영업일 기준 1일 이내 연락드려 확정합니다. 지금은 프로토타입이라 <b>이 브라우저에만 저장</b>되었습니다.',
      showMy: true
    });
  }

  /* 내 접수 내역 */
  function openMyReq() {
    var items = [];
    S.rq.forEach(function (r) {
      items.push({ at: r.createdAt, code: r.code, type: '⛳ 티타임 예약', title: r.course + ' · ' + fmtDateShort(r.date) + ' ' + timeLabel(r.time), sub: r.name + ' · ' + r.pax + '인 · 1인 ' + money(r.price) + '원', status: r.status });
    });
    S.jr.forEach(function (r) {
      items.push({ at: r.createdAt, code: r.code, type: '🤝 조인 신청', title: r.course + ' · ' + fmtDateShort(r.date), sub: r.name + ' · ' + (r.level || '') + (r.memo ? ' · ' + r.memo : ''), status: r.status });
    });
    S.pk.forEach(function (r) {
      items.push({ at: r.createdAt, code: r.code, type: '🏨 패키지·단체 상담', title: r.topic, sub: r.name + ' · ' + r.pax + '인 · ' + (r.date ? fmtDateShort(r.date) : '일정 협의'), status: r.status });
    });
    items.sort(function (a, b) { return String(b.at).localeCompare(String(a.at)); });
    var html = '<div class="g-myreq">' +
      (items.length ? items.map(function (it) {
        return '<div class="g-req">' +
          '<div class="g-req-top"><span class="g-req-code">' + esc(it.code) + '</span><span class="g-st ' + statusClass(it.status) + '">' + savedStatus(it.status) + '</span><span class="g-sp"></span><span class="g-req-line">' + fmtWhen(it.at) + '</span></div>' +
          '<p class="g-req-title">' + it.type + ' · ' + esc(it.title) + '</p>' +
          '<p class="g-req-line">' + esc(it.sub) + '</p>' +
        '</div>';
      }).join('') : '<div class="g-empty"><b>아직 접수 내역이 없습니다</b>티타임 예약 요청 · 조인 신청 · 패키지 상담을 접수하면 여기에 표시됩니다.</div>') +
      '<p class="g-mo-note">접수 내역은 이 브라우저(localStorage)에만 저장됩니다. 실제 오픈 시 접수번호·연락처 끝 4자리로 어디서나 조회할 수 있게 Supabase와 연결합니다.</p>' +
      '<div class="g-mo-actions"><button type="button" class="g-btn g-btn-primary" data-close="1">닫기</button></div>' +
    '</div>';
    openModal('📋 내 접수 내역', html);
  }

  /* ---------- 2) 라운드 조인 ---------- */
  function openJoinWrite() {
    var tmr = addDays(todayYmd(), 1);
    var regionOpts = REGIONS.map(function (r) { return '<option value="' + esc(r) + '">' + esc(r) + '</option>'; }).join('');
    var html = '<form class="g-mo-sec" data-form="joinwrite" novalidate autocomplete="off">' +
      '<div class="g-fgrid">' +
        '<label class="g-f"><span>닉네임 <em>*</em></span><input type="text" name="nick" maxlength="14" placeholder="예: 그린러버" required></label>' +
        '<label class="g-f"><span>라운드 날짜 <em>*</em></span><input type="date" name="date" min="' + todayYmd() + '" value="' + tmr + '" required></label>' +
        '<label class="g-f"><span>지역 <em>*</em></span><select name="region" required>' + regionOpts + '</select></label>' +
        '<label class="g-f g-span2"><span>구장명 <em>*</em></span><input type="text" name="course" maxlength="24" placeholder="예: 솔내음GC" required></label>' +
        '<label class="g-f"><span>모집 총 인원 <em>*</em></span><select name="total" required><option value="4" selected>4명</option><option value="3">3명</option><option value="2">2명</option></select></label>' +
        '<label class="g-f"><span>현재 참여 인원 <em>*</em></span><input type="number" name="filled" inputmode="numeric" min="1" max="3" value="2" required></label>' +
        '<label class="g-f"><span>1인 예상 그린피(원)</span><input type="number" name="price" inputmode="numeric" min="0" step="1000" placeholder="예: 89000"></label>' +
        '<label class="g-f"><span>성별 조건</span><select name="gender"><option>무관</option><option>남성</option><option>여성</option></select></label>' +
        '<label class="g-f"><span>실력</span><select name="level"><option>무관</option><option>초급</option><option>중급</option><option>상급</option></select></label>' +
        '<label class="g-f"><span>라운드 분위기</span><select name="manner"><option>초보 환영</option><option>담소 환영</option><option>조용한 라운드</option><option>빠른 라운드</option></select></label>' +
      '</div>' +
      '<label class="g-f"><span>한 줄 소개</span><textarea name="memo" maxlength="80" placeholder="예: 주말 오전 라운드 함께하실 분! 초보 환영입니다."></textarea></label>' +
      '<p class="g-mo-note">등록한 모집 글은 <b>이 브라우저에 저장</b>되며, 실제 오픈 시 Supabase <code>golf_joins</code>에 저장됩니다.</p>' +
      '<p class="g-err" role="alert" data-err hidden></p>' +
      '<div class="g-mo-actions"><button type="button" class="g-btn g-btn-line" data-close="1">취소</button><button type="submit" class="g-btn g-btn-primary">조인 모집 글 등록</button></div>' +
    '</form>';
    openModal('✍️ 조인 모집 글쓰기', html);
  }
  function submitJoinWrite(form) {
    clearErr(form);
    var fd = new FormData(form);
    var nick = String(fd.get('nick') || '').trim();
    var date = String(fd.get('date') || '');
    var region = String(fd.get('region') || '');
    var course = String(fd.get('course') || '').trim();
    var total = parseInt(fd.get('total'), 10) || 4;
    var filled = parseInt(fd.get('filled'), 10);
    var price = parseInt(fd.get('price'), 10);
    var memo = String(fd.get('memo') || '').trim();
    if (nick.length < 2) return showErr(form, '닉네임을 2자 이상 입력해 주세요.');
    if (!isYmd(date) || date < todayYmd()) return showErr(form, '오늘 이후 날짜를 선택해 주세요.');
    if (REGIONS.indexOf(region) < 0) return showErr(form, '지역을 선택해 주세요.');
    if (course.length < 2) return showErr(form, '구장명을 2자 이상 입력해 주세요.');
    if (!(total >= 2 && total <= 4)) return showErr(form, '모집 총 인원은 2~4명으로 선택해 주세요.');
    if (!isFinite(filled) || filled < 1 || filled >= total) return showErr(form, '현재 참여 인원은 1명 이상, 모집 총 인원보다 작아야 합니다.');
    if (!isFinite(price) || price < 0) price = 0;
    var post = {
      id: uid('u'), source: 'user', date: date, region: region, course: course,
      filled: filled, total: total,
      gender: String(fd.get('gender') || '무관'), level: String(fd.get('level') || '무관'),
      manner: String(fd.get('manner') || '담소 환영'),
      price: price, nick: nick, memo: memo, created: Date.now()
    };
    S.jn.unshift(post);
    safeSet(K.jn, S.jn);
    /* [연동 자리] 실제 오픈 시 — supabase.from('golf_joins').insert(post) */
    closeModal();
    renderJoinList();
    renderPartner();
    toast('조인 모집 글이 등록되어 목록에 반영되었습니다.');
  }

  function openJoinApply(id) {
    var p = findJoin(id);
    if (!p) return;
    if (p.filled >= p.total) { toast('모집이 마감된 글입니다.'); return; }
    var html = '<form class="g-mo-sec" data-form="joinapply" novalidate autocomplete="off">' +
      '<input type="hidden" name="pid" value="' + esc(p.id) + '">' +
      '<div class="g-mo-sum">' +
        '<b>' + esc(p.course) + ' · ' + esc(p.region) + '</b>' +
        '<span>' + fmtDate(p.date) + ' · 모집 ' + p.filled + '/' + p.total + '명 · ' + esc(p.gender) + ' · ' + esc(p.level) + ' · ' + esc(p.manner) + '</span>' +
        '<span class="g-mo-sum-price">1인 예상 ' + money(p.price) + '원 · 작성자 ' + esc(p.nick) + '</span>' +
        (p.memo ? '<span class="g-mo-note">“' + esc(p.memo) + '”</span>' : '') +
      '</div>' +
      '<div class="g-fgrid">' +
        '<label class="g-f"><span>성함 <em>*</em></span><input type="text" name="name" maxlength="20" placeholder="예: 홍길동" required></label>' +
        '<label class="g-f"><span>연락처 <em>*</em></span><input type="tel" name="phone" inputmode="tel" maxlength="20" placeholder="010-0000-0000" required></label>' +
        '<label class="g-f"><span>실력</span><select name="level"><option>초급</option><option selected>중급</option><option>상급</option></select></label>' +
      '</div>' +
      '<label class="g-f"><span>한마디(선택)</span><input type="text" name="memo" maxlength="60" placeholder="예: 중급이고 차분하게 칩니다."></label>' +
      '<label class="g-ck"><input type="checkbox" name="agree" required><span>[필수] 개인정보 수집·이용 동의 <a href="/privacy.html" target="_blank" rel="noopener">방침 보기</a></span></label>' +
      '<p class="g-err" role="alert" data-err hidden></p>' +
      '<div class="g-mo-actions"><button type="button" class="g-btn g-btn-line" data-close="1">취소</button><button type="submit" class="g-btn g-btn-primary">조인 신청 접수</button></div>' +
    '</form>';
    openModal('🤝 조인 신청', html);
  }
  function submitJoinApply(form) {
    clearErr(form);
    var fd = new FormData(form);
    var p = findJoin(String(fd.get('pid') || ''));
    if (!p) return showErr(form, '모집 글을 찾을 수 없습니다.');
    if (p.filled >= p.total) return showErr(form, '방금 모집이 마감되었습니다. 다른 모집 글을 확인해 주세요.');
    var name = String(fd.get('name') || '').trim();
    var phone = String(fd.get('phone') || '').trim();
    if (name.length < 2) return showErr(form, '성함을 2자 이상 입력해 주세요.');
    if (!validPhone(phone)) return showErr(form, '연락처를 정확히 입력해 주세요. (예: 010-1234-5678)');
    if (!fd.get('agree')) return showErr(form, '개인정보 수집·이용에 동의해 주세요.');
    var req = {
      code: makeCode('JOIN', S.jr), kind: 'join', site: 'mantoman', channel: 'golf',
      postId: p.id, course: p.course, region: p.region, date: p.date,
      name: name, phone: phone, level: String(fd.get('level') || '중급'), memo: String(fd.get('memo') || '').trim(),
      status: 'new', createdAt: new Date().toISOString()
    };
    S.jr.unshift(req);
    p.filled = Math.min(p.total, p.filled + 1);
    safeSet(K.jr, S.jr); safeSet(K.jn, S.jn);
    /* [연동 자리] 실제 오픈 시 — supabase.from('golf_join_requests').insert(req) + 작성자 알림톡 */
    renderMyReqCount(); renderJoinList(); renderPartner();
    showDone({
      modalTitle: '접수 완료',
      title: '조인 신청이 접수되었습니다',
      code: req.code,
      lines: [
        '<b>' + esc(p.course) + '</b> · ' + fmtDate(p.date) + ' · ' + esc(p.region),
        '신청자 ' + esc(name) + ' · ' + esc(req.level) + ' · 현재 ' + p.filled + '/' + p.total + '명'
      ],
      note: '작성자(' + esc(p.nick) + ')가 확인한 뒤 확정 안내가 나갑니다. 지금은 프로토타입이라 이 브라우저에만 저장되었습니다.',
      showMy: true
    });
  }

  /* ---------- 3) 1박2일 패키지 · 기업/인바운드 상담 ---------- */
  function pkgTopic(pkgId) {
    if (pkgId === 'corp') return '기업 접대 · 외국인 인바운드 결합 상담';
    if (pkgId === 'custom') return '기타 맞춤 골프 여행 상담';
    for (var i = 0; i < PKGS.length; i++) if (PKGS[i].id === pkgId) return PKGS[i].title;
    return '맞춤 골프 여행 상담';
  }
  function openPkgReq(pkgId) {
    if (!pkgId) pkgId = 'corp';
    var opts = '';
    PKGS.forEach(function (p) {
      opts += '<option value="' + esc(p.id) + '"' + (p.id === pkgId ? ' selected' : '') + '>' + esc(p.title) + ' (' + esc(p.region) + ')</option>';
    });
    opts += '<option value="corp"' + (pkgId === 'corp' ? ' selected' : '') + '>기업 접대 · 외국인 인바운드 결합 상담</option>';
    opts += '<option value="custom"' + (pkgId === 'custom' ? ' selected' : '') + '>기타 맞춤 골프 여행</option>';
    var isCorp = pkgId === 'corp';
    var defDate = addDays(todayYmd(), 14);
    var html = '<form class="g-mo-sec" data-form="pkg" novalidate autocomplete="off">' +
      '<div class="g-mo-sum"><b>🏨 1박2일 · 단체 · 기업 접대 상담</b><span>요금은 예시가이며 출발일·인원·호텔 등급에 맞춰 담당자가 견적을 안내합니다.</span></div>' +
      '<div class="g-fgrid">' +
        '<label class="g-f g-span2"><span>관심 상품 <em>*</em></span><select name="pkg" required>' + opts + '</select></label>' +
        '<label class="g-f"><span>성함 <em>*</em></span><input type="text" name="name" maxlength="20" placeholder="예: 홍길동" required></label>' +
        '<label class="g-f"><span>연락처 <em>*</em></span><input type="tel" name="phone" inputmode="tel" maxlength="20" placeholder="010-0000-0000" required></label>' +
        '<label class="g-f"><span>희망 출발일</span><input type="date" name="date" min="' + todayYmd() + '" value="' + defDate + '"></label>' +
        '<label class="g-f"><span>인원 <em>*</em></span><input type="number" name="pax" inputmode="numeric" min="1" max="200" value="' + (isCorp ? 8 : 4) + '" required></label>' +
      '</div>' +
      '<div class="g-ckboxes">' +
        '<label class="g-ck"><input type="checkbox" name="van"' + (isCorp ? ' checked' : '') + '><span>전용차량 (공항 · 숙소 · 구장)</span></label>' +
        '<label class="g-ck"><input type="checkbox" name="interp"><span>통역</span></label>' +
        '<label class="g-f"><span>통역 언어(선택)</span><select name="interpLang"><option>선택 안 함</option><option>영어</option><option>일본어</option><option>중국어</option><option>기타</option></select></label>' +
        '<label class="g-ck"><input type="checkbox" name="hotel"' + (isCorp ? ' checked' : '') + '><span>호텔 (숙소 등급 협의)</span></label>' +
        '<label class="g-ck"><input type="checkbox" name="ins"><span>여행자보험</span></label>' +
        '<label class="g-ck"><input type="checkbox" name="meal"><span>식사 · 관광 연계</span></label>' +
      '</div>' +
      '<label class="g-f"><span>요청사항</span><textarea name="memo" maxlength="200" placeholder="예: 기업 VIP 접대 8인 · 인천공항 픽업 · 영어 통역 희망"></textarea></label>' +
      '<label class="g-ck"><input type="checkbox" name="agree" required><span>[필수] 개인정보 수집·이용 동의 <a href="/privacy.html" target="_blank" rel="noopener">방침 보기</a></span></label>' +
      '<p class="g-err" role="alert" data-err hidden></p>' +
      '<div class="g-mo-actions"><button type="button" class="g-btn g-btn-line" data-close="1">취소</button><button type="submit" class="g-btn g-btn-primary">상담 요청 접수</button></div>' +
    '</form>';
    openModal('🏨 1박2일 · 단체 상담 요청', html);
  }
  function submitPkg(form) {
    clearErr(form);
    var fd = new FormData(form);
    var pkgId = String(fd.get('pkg') || 'custom');
    var name = String(fd.get('name') || '').trim();
    var phone = String(fd.get('phone') || '').trim();
    var date = String(fd.get('date') || '');
    var pax = parseInt(fd.get('pax'), 10);
    if (name.length < 2) return showErr(form, '성함을 2자 이상 입력해 주세요.');
    if (!validPhone(phone)) return showErr(form, '연락처를 정확히 입력해 주세요. (예: 010-1234-5678)');
    if (!isFinite(pax) || pax < 1 || pax > 200) return showErr(form, '인원을 1~200명 사이로 입력해 주세요.');
    if (date && !isYmd(date)) return showErr(form, '희망 출발일을 다시 선택해 주세요.');
    if (!fd.get('agree')) return showErr(form, '개인정보 수집·이용에 동의해 주세요.');
    var options = {
      van: !!fd.get('van'), interp: !!fd.get('interp'), interpLang: String(fd.get('interpLang') || '선택 안 함'),
      hotel: !!fd.get('hotel'), ins: !!fd.get('ins'), meal: !!fd.get('meal')
    };
    var topic = pkgTopic(pkgId);
    var req = {
      code: makeCode('PKG', S.pk), kind: 'pkg', site: 'mantoman', channel: 'golf',
      pkgId: pkgId, topic: topic, date: date, pax: pax, options: options,
      memo: String(fd.get('memo') || '').trim(), name: name, phone: phone,
      status: 'new', createdAt: new Date().toISOString()
    };
    S.pk.unshift(req);
    safeSet(K.pk, S.pk);
    /* [연동 자리] 실제 오픈 시 — supabase.from('golf_packages').insert(req) + 담당자 알림톡 */
    renderMyReqCount(); renderPartner();
    var optTx = [];
    if (options.van) optTx.push('전용차량');
    if (options.interp) optTx.push('통역' + (options.interpLang !== '선택 안 함' ? '(' + options.interpLang + ')' : ''));
    if (options.hotel) optTx.push('호텔');
    if (options.ins) optTx.push('여행자보험');
    if (options.meal) optTx.push('식사·관광');
    showDone({
      modalTitle: '접수 완료',
      title: '상담 요청이 접수되었습니다',
      code: req.code,
      lines: [
        '<b>' + esc(topic) + '</b>',
        (date ? fmtDate(date) + ' · ' : '일정 협의 · ') + pax + '인' + (optTx.length ? ' · ' + esc(optTx.join(' / ')) : '')
      ],
      note: '담당자가 일정과 인원을 확인한 뒤 맞춤 견적을 안내합니다. 지금은 프로토타입이라 이 브라우저에만 저장되었습니다.',
      showMy: true
    });
  }

  /* ---------- 4) 파트너 관리 동작 ---------- */
  function submitAddTt(form) {
    clearErr(form);
    var fd = new FormData(form);
    var course = String(fd.get('course') || '').trim();
    var region = String(fd.get('region') || '');
    var date = String(fd.get('date') || '');
    var time = String(fd.get('time') || '');
    var price = parseInt(fd.get('price'), 10);
    var slots = parseInt(fd.get('slots'), 10);
    var info = String(fd.get('info') || '').trim();
    var caddie = String(fd.get('caddie') || '별도');
    var maxPax = parseInt(fd.get('maxPax'), 10) || 4;
    var memo = String(fd.get('memo') || '').trim();
    var cart = !!fd.get('cart');

    if (course.length < 2) return showErr(form, '구장명을 2자 이상 입력해 주세요.');
    if (REGIONS.indexOf(region) < 0) return showErr(form, '지역을 선택해 주세요.');
    if (!isYmd(date)) return showErr(form, '날짜를 선택해 주세요.');
    if (!/^\d{2}:\d{2}$/.test(time)) return showErr(form, '티오프 시간을 입력해 주세요.');
    if (!isFinite(price) || price < 0) return showErr(form, '그린피를 0원 이상 숫자로 입력해 주세요.');
    if (!isFinite(slots) || slots < 0 || slots > 20) return showErr(form, '잔여 팀은 0~20 사이로 입력해 주세요.');

    var item = {
      id: uid('p'), source: 'partner', example: false,
      date: date, region: region, course: course, info: info, time: time,
      price: price, cart: cart, caddie: caddie, slots: slots, maxPax: maxPax,
      memo: memo, status: slots > 0 ? 'open' : 'closed', createdAt: new Date().toISOString()
    };
    S.tt.push(item);
    S.newIds[item.id] = true;
    safeSet(K.tt, S.tt);

    /* 등록 직후 예약 탭에서 바로 보이도록 날짜 필터를 새 티타임 날짜로 맞춤 */
    S.region = '전체'; S.date = item.date; S.tod = 'all'; S.pax = 2;
    S.pFilter = 'all'; S.editing = null;

    form.reset();
    var df = form.querySelector('input[name="date"]');
    if (df) df.value = addDays(todayYmd(), 1);
    var tf = form.querySelector('input[name="time"]');
    if (tf) tf.value = '08:00';
    var sf = form.querySelector('input[name="slots"]');
    if (sf) sf.value = '2';
    var cf = form.querySelector('input[name="cart"]');
    if (cf) cf.checked = true;

    /* [연동 자리] 실제 오픈 시 — supabase.from('golf_teetimes').insert(item) (파트너 계정 권한 필요) */
    renderRegionChips(); renderDateChips(); renderSegs(); renderTeeList();
    renderPartner(); renderMyReqCount();
    toast('티타임이 등록되어 [티타임 예약] 탭에 즉시 반영되었습니다.');
  }

  function toggleTt(id) {
    var x = findTee(id);
    if (!x) return;
    if (isClosedTee(x)) {
      x.status = 'open';
      if (x.slots <= 0) x.slots = 1;
      toast(x.course + ' · ' + fmtDateShort(x.date) + ' 티타임을 판매중으로 열었습니다.');
    } else {
      x.status = 'closed';
      toast(x.course + ' · ' + fmtDateShort(x.date) + ' 티타임을 마감했습니다.');
    }
    safeSet(K.tt, S.tt);
    renderDateChips(); renderTeeList(); renderTtm();
  }

  function saveTtEdit(id) {
    var x = findTee(id);
    if (!x) return;
    var priceEl = document.querySelector('[data-edit-price]');
    var slotsEl = document.querySelector('[data-edit-slots]');
    if (!priceEl || !slotsEl) return;
    var price = parseInt(priceEl.value, 10);
    var slots = parseInt(slotsEl.value, 10);
    if (!isFinite(price) || price < 0) { toast('그린피를 0원 이상 숫자로 입력해 주세요.'); try { priceEl.focus(); } catch (e) { } return; }
    if (!isFinite(slots) || slots < 0 || slots > 20) { toast('잔여 팀은 0~20 사이로 입력해 주세요.'); try { slotsEl.focus(); } catch (e) { } return; }
    x.price = price;
    x.slots = slots;
    x.status = slots > 0 ? 'open' : 'closed';
    S.editing = null;
    safeSet(K.tt, S.tt);
    renderDateChips(); renderTeeList(); renderTtm();
    toast('가격·잔여 팀을 수정했습니다.');
  }

  function askDeleteTt(id) {
    var x = findTee(id);
    if (!x) return;
    openConfirm('티타임 삭제',
      '<b>' + esc(x.course) + ' · ' + fmtDate(x.date) + ' ' + timeLabel(x.time) + '</b> 티타임을 삭제할까요?<br>이미 접수된 예약 요청 내역은 그대로 유지됩니다.',
      '삭제', function () {
        S.tt = S.tt.filter(function (t) { return t.id !== id; });
        delete S.newIds[id];
        if (S.editing === id) S.editing = null;
        safeSet(K.tt, S.tt);
        renderDateChips(); renderTeeList(); renderTtm();
        toast('티타임을 삭제했습니다.');
      });
  }

  function setReqStatus(kind, code, status) {
    var arr = kind === 'pkg' ? S.pk : S.rq;
    var item = null;
    arr.forEach(function (r) { if (r.code === code) item = r; });
    if (!item) return;
    var reverted = item.status === status;
    item.status = reverted ? 'new' : status;
    safeSet(kind === 'pkg' ? K.pk : K.rq, arr);
    renderPartner();
    toast(reverted ? '[' + code + '] 접수 대기 상태로 되돌렸습니다.' : '[' + code + '] ' + statusLabel(item.status) + ' 처리했습니다.');
  }

  function resetAll() {
    Object.keys(K).forEach(function (k) { try { window.localStorage.removeItem(K[k]); } catch (e) { } });
    S.tt = []; S.jn = []; S.rq = []; S.jr = []; S.pk = []; S.meta = {};
    S.newIds = {}; S.editing = null; S.ttmLimit = 5; S.pFilter = 'all';
    S.region = '전체'; S.date = ''; S.pax = 2; S.tod = 'all'; S.sort = 'price';
    initData();
    renderAll();
    var df = document.querySelector('form[data-form="addtt"] input[name="date"]');
    if (df) df.value = addDays(todayYmd(), 1);
    toast('시연 데이터를 초기 상태로 되돌렸습니다.');
  }

  /* ---------- v208 — 공유 · 링크 복사 ---------- */
  function legacyCopyLink() {
    var ok = false;
    try {
      var ta = document.createElement('textarea');
      ta.value = SHARE_URL; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '-1000px'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { ta.setSelectionRange(0, SHARE_URL.length); } catch (e0) { }
      try { ok = document.execCommand('copy'); } catch (e1) { ok = false; }
      document.body.removeChild(ta);
    } catch (e2) { ok = false; }
    return ok;
  }
  function copyLinkMsg(msg) {
    var done = function (ok) {
      if (ok) toast(msg || '🔗 국내 골프 예약관 링크를 복사했습니다.');
      else toast('링크를 복사하지 못했습니다. 주소창의 주소를 복사해 주세요.');
    };
    var fb = function () { done(legacyCopyLink()); };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(SHARE_URL).then(function () { done(true); }, fb);
        return;
      }
    } catch (e) { }
    fb();
  }
  function shareGolf() {
    /* Web Share API 지원 시 공유 시트, 미지원 시 링크 복사 + 토스트 */
    if (navigator.share) {
      try {
        var p = navigator.share({
          title: SHARE_TITLE,
          text: '국내 골프 티타임 · 조인 · 1박2일 전용 예약관',
          url: SHARE_URL
        });
        if (p && p.then) {
          p.then(function () { toast('공유했습니다.'); }, function (err) {
            if (err && err.name === 'AbortError') return;   /* 공유 시트 닫기만 함 */
            copyLinkMsg('공유 시트를 열 수 없어 링크를 복사했습니다.');
          });
        }
        return;
      } catch (e) { /* 아래 링크 복사로 */ }
    }
    copyLinkMsg('🔗 국내 골프 예약관 링크를 복사했습니다.');
  }

  /* ---------- 이벤트 처리 (위임) ---------- */
  function handleAct(el) {
    var act = el.getAttribute('data-act');
    var id = el.getAttribute('data-id');
    var v = el.getAttribute('data-v');
    switch (act) {
      case 'share': shareGolf(); break;
      case 'copy-link': copyLinkMsg('🔗 손님용 예약 링크를 복사했습니다.'); break;
      case 'open-tee': openTeeReq(id); break;
      case 'open-myreq': openMyReq(); break;
      case 'open-joinwrite': openJoinWrite(); break;
      case 'open-join': openJoinApply(id); break;
      case 'open-pkg': openPkgReq(el.getAttribute('data-pkg')); break;
      case 'set-region': S.region = v || '전체'; renderRegionChips(); renderTeeList(); break;
      case 'set-date': S.date = v || ''; renderDateChips(); renderTeeList(); break;
      case 'set-pax': S.pax = parseInt(v, 10) || 2; renderSegs(); renderTeeList(); break;
      case 'set-tod': S.tod = v || 'all'; renderSegs(); renderTeeList(); break;
      case 'set-sort': S.sort = v === 'time' ? 'time' : 'price'; renderSegs(); renderTeeList(); break;
      case 'reset-filters':
        S.region = '전체'; S.date = ''; S.pax = 2; S.tod = 'all';
        renderRegionChips(); renderDateChips(); renderSegs(); renderTeeList();
        break;
      case 'set-pfilter': S.pFilter = v || 'all'; S.ttmLimit = 5; renderTtm(); break;
      case 'more-tt': S.ttmLimit += 5; renderTtm(); break;
      case 'toggle-tt': toggleTt(id); break;
      case 'edit-tt': S.editing = id; renderTtm(); break;
      case 'cancel-tt': S.editing = null; renderTtm(); break;
      case 'save-tt': saveTtEdit(id); break;
      case 'del-tt': askDeleteTt(id); break;
      case 'req-status': setReqStatus(el.getAttribute('data-kind'), el.getAttribute('data-code'), el.getAttribute('data-status')); break;
      case 'reset-all':
        openConfirm('시연 초기화', '등록한 티타임 · 예약/조인/상담 접수 · 내가 쓴 조인 모집 글을 모두 지우고 <b>예시 데이터 초기 상태</b>로 되돌립니다.', '초기화', resetAll);
        break;
      case 'confirm-ok':
        var cb = S.confirmCb; S.confirmCb = null;
        closeModal();
        if (typeof cb === 'function') cb();
        break;
      default: break;
    }
  }

  function bind() {
    mo = document.getElementById('gMo');
    moBody = document.getElementById('gMoBody');
    moTitle = document.getElementById('gMoTitle');

    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      /* 모달 닫기 (배경 · X · 확인 버튼) */
      var closer = t.closest('[data-close]');
      if (closer) { e.preventDefault(); closeModal(); return; }
      /* 탭 전환 (데스크톱 탭 · 모바일 하단 탭) */
      var tb = t.closest('[data-tab]');
      if (tb) { switchTab(tb.getAttribute('data-tab'), true); return; }
      /* 동작 버튼 */
      var actEl = t.closest('[data-act]');
      if (actEl) { e.preventDefault(); handleAct(actEl); return; }
    });

    document.addEventListener('submit', function (e) {
      var f = e.target;
      if (!f || !f.getAttribute) return;
      var kind = f.getAttribute('data-form');
      if (!kind) return;
      e.preventDefault();
      if (kind === 'tee') submitTee(f);
      else if (kind === 'joinwrite') submitJoinWrite(f);
      else if (kind === 'joinapply') submitJoinApply(f);
      else if (kind === 'pkg') submitPkg(f);
      else if (kind === 'addtt') submitAddTt(f);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mo && !mo.hidden) { closeModal(); }
    });

    /* v207 — 브라우저·휴대폰 뒤로가기: 열린 모달은 닫고, 해시(#tab)에 맞는 탭으로 복귀 */
    function syncFromHistory() {
      if (mo && !mo.hidden) closeModal(true);
      var h = String(window.location.hash || '').replace('#', '');
      var tab = TABS.indexOf(h) >= 0 ? h : 'tee';
      if (tab !== S.tab) switchTab(tab, false);
    }
    window.addEventListener('popstate', function () {
      if (moSkipPop > 0) { moSkipPop--; return; }
      syncFromHistory();
    });
    window.addEventListener('hashchange', syncFromHistory);

    /* 입력 중 에러 문구 자동 숨김 */
    document.addEventListener('input', function (e) {
      var f = e.target && e.target.closest ? e.target.closest('form[data-form]') : null;
      if (f) clearErr(f);
    });
  }

  function init() {
    bind();
    initData();
    var h = String(window.location.hash || '').replace('#', '');
    if (TABS.indexOf(h) >= 0) S.tab = h;
    try { window.history.replaceState({ golfTab: S.tab }, '', '#' + S.tab); } catch (e) { }
    var df = document.querySelector('form[data-form="addtt"] input[name="date"]');
    if (df && !df.value) df.value = addDays(todayYmd(), 1);
    renderAll();
  }

  /* 디버그·점검용 읽기 전용 핸들 (개인정보·비밀값 없음) */
  window.MM_GOLF = {
    version: VERSION,
    shareUrl: SHARE_URL,
    share: shareGolf,
    copyLink: copyLinkMsg,
    keys: K,
    seededOn: function () { return S.meta && S.meta.seeded; },
    counts: function () { return { teetimes: S.tt.length, joins: S.jn.length, requests: S.rq.length, joinReqs: S.jr.length, pkgs: S.pk.length }; }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
