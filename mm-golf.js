/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: mm-golf.js
  Origin: MTM-ORIGIN-20261209-CAB98972
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  https://mantomankorea.com/rights.html

  ⛳ 골프 · 🏌️ 파크골프 채널 (2026-12-21 · 2026-12-22 깔끔 업그레이드)
  · 채널은 자체 화면 라우트(html.gft-on · #golf / #parkgolf)로 연다 — 메인 첫 화면(히어로 · 여행 폴더)에는
    상품 카드가 펼쳐지지 않고, 폴더(테마 채널 · ☰ 메뉴)를 눌렀을 때만 이 화면으로 바뀐다.
    화면 좌상단 「← 홈으로」([data-golf-back])로 직전 화면으로 돌아간다.
  · 골프 채널(2026-12-22 업그레이드):
      깔끔 히어로(국내·해외 분리 · 포함·불포함 투명 · 2인~동호회 맞춤 · 1분 간편 견적)
      → 채널 탭(⛳ 골프 / 🏌️ 파크골프) · 범위 탭(전체 · 🇰🇷 국내 / 🌏 해외) → 기존 골프 15종 카드(그대로!)
      → 대상별 전용 특전 3종(유튜버·인플루언서 / 동호회·단체 8인+ / 부부·아빠 모임 2~4인)
      → 1분 간편 견적 폼(Supabase inquiries · kind='golf_quote' 실DB 접수) → 자주 묻는 질문(FAQ) 아코디언.
    · 기존 골프 15종(국내 4 · 해외 11) 상품 데이터는 그대로 — Korea Pass GOLF 샘플 상품은 섞지 않는다.
    · 파크골프 채널은 기존 그대로(간단 헤더 + 탭 + 카드 10종 + CTA).
  · 카드: 사진 · 배지 · 지역 · 상품명 · 대표 스펙 해시태그 · 1인 기준 요금 · [상세 보기] · [견적 요청]
      - 상세 보기 → 기존 openProduct(code) 시트 (일정·포함사항·맞춤 견적·예약 문의)
      - 견적 요청 / 채널 하단 CTA → 기존 단체·맞춤 문의(openGroupInquiry)에 골프 조건을 채워 엽니다.
  · 라벨은 전부 mmDict() 로 그려 15개 국어(mm-i18n-data.js)로 바뀌며, 언어가 바뀌면 MM_I18N_RERENDER 로 다시 그립니다.
  · 2027-01-02 v208 — #golf 채널 최상단에 「국내 골프 티타임 · 조인 · 1박2일 전용 예약관」 배너(#golfResBanner · reserve link
    /golf/ + 링크 복사)를 보여 준다. 파크골프 채널에서는 숨김(paint 에서 hidden 토글). [data-golf-copy-link] →
    https://mantomankorea.com/golf/ 클립보드 복사 + 토스트.
*/
(function () {
  'use strict';

  var G = {
    ch: 'golf', scope: 'all', open: false, painted: false,
    /* 1분 간편 견적 폼 상태 (언어를 바꾸거나 다시 그려도 입력값 유지) */
    qType: 'couple', qRegion: '', qPax: '2', qPaxAuto: true, qMonth: '', qName: '',
    qCh: 'phone', qContact: '', qCode: '', qAgree: false, qErr: '', qBusy: false, qDone: null
  };
  var Q_TYPE_KO = { couple: '부부·개인 (2~4인)', club: '동호회·단체 (8인 이상)', creator: '유튜버·인플루언서' };
  var Q_REG_KO = { dom: '국내 골프', ovs: '해외 골프', any: '아직 미정 (추천 상담)' };
  var Q_CH_KO = { phone: '전화', kakao: '카톡', email: '이메일' };

  function D() {
    var d = window.MM_GOLF_DATA;
    if (!d || !d.golf) d = { golf: { domestic: [], overseas: [] }, parkgolf: { domestic: [], overseas: [] } };
    return d;
  }
  function curLang() {
    try { if (window.MM_I18N && window.MM_I18N.lang) return window.MM_I18N.lang() || 'ko'; } catch (e) { }
    return (typeof window.lang === 'string' && window.lang) ? window.lang : 'ko';
  }
  function T(ko) {
    try { if (typeof window.mmDict === 'function') return window.mmDict(ko); } catch (e) { }
    return ko;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function money(n) {
    try { if (typeof window.money === 'function') return window.money(n); } catch (e) { }
    return Number(n || 0).toLocaleString('ko-KR');
  }
  function prod(code) {
    if (!code) return null;
    try { if (typeof window.findProduct === 'function') { var p = window.findProduct(code); if (p) return p; } } catch (e) { }
    var list = window.PRODUCTS || [];
    for (var i = 0; i < list.length; i++) if (list[i] && list[i].code === code) return list[i];
    return null;
  }
  function pName(p) {
    if (!p) return '';
    var l = curLang();
    if (l === 'ko') return p.ko || p.en || '';
    return p[l] || p.en || p.ko || '';
  }
  function pSum(p) {
    if (!p) return '';
    if (curLang() === 'ko') return p.sum || '';
    return p.sumEn || p.sum || '';
  }
  function durLabel(p) {
    if (!p) return '';
    if (typeof window.durLabel === 'function') { try { return window.durLabel(p); } catch (e) { } }
    return (p.days ? p.days + '일' : '') + (p.nights ? ' · ' + p.nights + '박' : '');
  }
  function entryList(ch, scope) {
    var c = D()[ch] || {};
    var dom = c.domestic || [], ovs = c.overseas || [];
    if (scope === 'dom') return dom;
    if (scope === 'ovs') return ovs;
    return dom.concat(ovs);
  }
  function findEntry(code) {
    if (!code) return null;
    var d = D(), chs = ['golf', 'parkgolf'];
    for (var c = 0; c < chs.length; c++) {
      var g = d[chs[c]] || {};
      var lists = [g.domestic || [], g.overseas || []];
      for (var k = 0; k < lists.length; k++)
        for (var i = 0; i < lists[k].length; i++) if (lists[k][i].code === code) return lists[k][i];
    }
    return null;
  }
  function isParkGolf(p) {
    return !!(p && (p.theme === 'parkgolf' || /^MTA-PG(-|$)/.test(String(p.code || ''))));
  }
  function isGolf(p) {
    if (!p) return false;
    if (isParkGolf(p)) return true;
    if (p.theme === 'golf' || /^MTA-GF(-|$|\d)/.test(String(p.code || ''))) return true;
    if (p.style && p.style.indexOf && p.style.indexOf('golf') >= 0) return true;
    return !!findEntry(p.code);
  }
  function counts() {
    var d = D();
    var f = function (x) { x = x || {}; return { dom: (x.domestic || []).length, ovs: (x.overseas || []).length }; };
    return { golf: f(d.golf), parkgolf: f(d.parkgolf) };
  }

  /* ---------------------------------------------------------------- 렌더: 상단 */
  function scopeBtnHTML(k, em, lab, n, on) {
    return '<button type="button" role="tab" class="gft-sc-b' + (on ? ' on' : '') + '" data-golf-scope="' + k + '" aria-selected="' + (on ? 'true' : 'false') + '">' +
      (em ? '<span class="gft-sc-em" aria-hidden="true">' + em + '</span>' : '') +
      '<b>' + esc(lab) + '</b><em>' + n + '</em></button>';
  }
  function channelBtnHTML(ch, b, sub, n, on) {
    return '<button type="button" role="tab" class="gft-ch-b' + (ch === 'golf' ? ' golf' : ' pg') + (on ? ' on' : '') + '"' +
      ' data-golf-ch="' + ch + '" aria-selected="' + (on ? 'true' : 'false') + '">' +
      '<span class="gft-ch-ic" aria-hidden="true">' + (ch === 'golf' ? '⛳' : '🏌️') + '</span>' +
      '<span class="gft-ch-tx"><b>' + esc(b) + '</b><small>' + esc(sub) + '</small></span>' +
      '<span class="gft-ch-n">' + n + '</span></button>';
  }
  function heroHTML(nDom, nOvs) {
    return '<div class="gft-hero" data-golf-hero="golf">' +
      '<div class="gft-hero-in">' +
        '<span class="gft-hero-kick">⛳ MEMBERS GOLF · ' + esc(T('국내 · 해외 골프')) + '</span>' +
        '<h2 id="golfHubTitle">' + esc(T('골프는 즐기고, 나머지는 맡기세요')) + '<br><em>' + esc(T('1분이면 맞춤 견적')) + '</em></h2>' +
        '<p class="gft-hero-sub">' + esc(T('그린피 · 카트 · 캐디 · 숙소 · 차량까지 한 번에. 국내·해외 골프 라인업을 포함·불포함 비용까지 투명하게 안내합니다.')) + '</p>' +
        '<div class="gft-hero-vals">' +
          '<span><i aria-hidden="true">✓</i>' + esc(T('국내·해외 분리 안내')) + '</span>' +
          '<span><i aria-hidden="true">✓</i>' + esc(T('포함·불포함 투명 안내')) + '</span>' +
          '<span><i aria-hidden="true">✓</i>' + esc(T('2인~동호회 맞춤')) + '</span>' +
          '<span><i aria-hidden="true">✓</i>' + esc(T('1분 간편 견적')) + '</span>' +
        '</div>' +
        '<div class="gft-hero-acts">' +
          '<button type="button" class="gft-hero-cta" data-golf-go-quote><span aria-hidden="true">⛳</span> ' + esc(T('1분 간편 견적 받기')) + '</button>' +
          '<button type="button" class="gft-hero-ghost" data-golf-go-list>' + esc(T('골프 상품 보기')) + ' ↓</button>' +
        '</div>' +
      '</div>' +
      '<div class="gft-hero-stats">' +
        '<div><b>' + nDom + '</b><small>' + esc(T('국내 골프')) + '</small></div>' +
        '<div><b>' + nOvs + '</b><small>' + esc(T('해외 골프')) + '</small></div>' +
        '<div><b>2' + esc(T('인~')) + '</b><small>' + esc(T('동호회·단체 맞춤')) + '</small></div>' +
        '<div><b>1' + esc(T('분')) + '</b><small>' + esc(T('간편 견적')) + '</small></div>' +
      '</div>' +
    '</div>';
  }
  function pgHeadHTML() {
    return '<div class="golf-hd">' +
      '<h2 id="golfHubTitle">' + esc(T('파크골프 채널')) + '</h2>' +
      '<p>' + esc(T('동호회·시니어·사내 대회를 위한 파크골프 예시 라인업 — 지역 탭을 고르고, 카드를 누르면 상세와 견적까지 한 번에.')) + '</p>' +
    '</div>';
  }
  function listHeadHTML(ch, nAll) {
    var isPg = ch === 'parkgolf';
    return '<span class="gft-kick">' + (isPg ? '🏌️ PARK GOLF LINEUP' : '⛳ GOLF LINEUP') + '</span>' +
      '<h3>' + esc(T(isPg ? '파크골프 라인업' : '골프 라인업')) + ' <em>' + nAll + esc(T('종')) + '</em></h3>' +
      (isPg ? '' : '<p>' + esc(T('국내·해외 골프 15종 — 카드를 누르면 상세 일정과 포함 사항을 확인하고, 견적 요청은 골프 조건을 채워 드립니다.')) + '</p>');
  }

  /* ---------------------------------------------------------------- 렌더: 카드 */
  function cardHTML(ch, e) {
    var p = prod(e.code);
    if (!p) return '';
    var name = pName(p), place = T(e.place || ''), sum = pSum(p);
    var isPg = ch === 'parkgolf';
    var badge = isPg ? ('🏌️ ' + T('파크골프 데모')) : ('⛳ ' + T('골프'));
    var tags = (e.specs || []).map(function (s) { return '<span>#' + esc(T(s)) + '</span>'; }).join('');
    var price = Number(p.price) > 0
      ? '<small>' + esc(T('1인 기준')) + '</small><b>' + money(p.price) + '</b><small>' + esc(T('원~')) + '</small>'
      : '<b style="font-size:12.5px;color:var(--muted,#6b7f7d)">' + esc(T('견적 후 안내')) + '</b>';
    return '<article class="gft-card' + (isPg ? ' pg' : '') + '" data-golf-code="' + esc(p.code) + '" tabindex="0" role="button" aria-label="' + esc(name + ' · ' + T('상세 보기')) + '">' +
      '<div class="gft-ph">' +
        '<img loading="lazy" decoding="async" src="' + esc(p.photo || 'images/hero-seoul.webp') + '" alt="' + esc(name) + '" onerror="this.onerror=null;this.src=\'images/hero-seoul.webp\'">' +
        '<span class="gft-badge">' + esc(badge) + '</span>' +
        '<span class="gft-code">' + esc(p.code) + '</span>' +
      '</div>' +
      '<div class="gft-bd">' +
        '<span class="gft-place"><i aria-hidden="true">📍</i> ' + esc(place) + '</span>' +
        '<h3>' + esc(name) + '</h3>' +
        (sum ? '<p class="gft-sum">' + esc(sum) + '</p>' : '') +
        (tags ? '<div class="gft-tags">' + tags + '</div>' : '') +
        '<div class="gft-foot"><div class="gft-pr">' + price + '</div><span class="gft-dur">' + esc(durLabel(p)) + '</span></div>' +
        '<div class="gft-act">' +
          '<button type="button" class="gft-btn gft-detail" data-golf-detail="' + esc(p.code) + '">' + esc(T('상세 보기')) + '</button>' +
          '<button type="button" class="gft-btn gft-quote" data-golf-quote="' + esc(p.code) + '" data-golf-qch="' + ch + '"><span aria-hidden="true">' + (isPg ? '🏌️' : '⛳') + '</span> ' + esc(T('견적 요청')) + '</button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }
  function ctaHTML(ch) {
    var isPg = ch === 'parkgolf';
    var title = isPg ? T('파크골프 단체·맞춤 견적 요청') : T('골프 단체·맞춤 견적 요청');
    return '<div class="gft-cta-in">' +
      '<div class="gft-cta-tx">' +
        '<b><span class="ic" aria-hidden="true">' + (isPg ? '🏌️' : '⛳') + '</span>' + esc(title) + '</b>' +
        '<p>' + esc(T('라운딩 인원·그린피·카트·캐디·숙소 조건을 적어 주시면 담당자가 견적을 드립니다.')) + '</p>' +
      '</div>' +
      '<button type="button" class="gft-cta-btn" data-golf-quote-all="' + ch + '">' +
        '<span aria-hidden="true">' + (isPg ? '🏌️' : '⛳') + '</span> ' + esc(title) + '</button>' +
    '</div>';
  }

  /* ---------------------------------------------------------------- 렌더: 대상별 전용 특전 3종 */
  function benefitsHTML() {
    var card = function (kind, cls, ic, tag, title, desc, items, btn) {
      return '<article class="gft-ben' + (cls ? ' ' + cls : '') + '" data-golf-benefit="' + kind + '">' +
        '<div class="gft-ben-top"><span class="gft-ben-ic" aria-hidden="true">' + ic + '</span><span class="gft-ben-tag">' + esc(tag) + '</span></div>' +
        '<h4>' + esc(T(title)) + '</h4>' +
        '<p class="d">' + esc(T(desc)) + '</p>' +
        '<ul>' + items.map(function (s) { return '<li>' + esc(T(s)) + '</li>'; }).join('') + '</ul>' +
        '<button type="button" class="gft-ben-btn" data-golf-benefit-btn="' + kind + '">' + esc(T(btn)) + ' →</button>' +
      '</article>';
    };
    return '<section class="gft-ben-sec" id="golfBenefitSec" aria-labelledby="gftBenTitle">' +
      '<div class="gft-ben-hd">' +
        '<span class="gft-kick">CREATOR · CLUB · COUPLE</span>' +
        '<h3 id="gftBenTitle">' + esc(T('대상별 전용 특전')) + '</h3>' +
        '<p>' + esc(T('골프 채널·동호회·아빠 모임을 통해 오시면, 인원과 일정에 맞춘 별도 혜택을 드립니다.')) + '</p>' +
      '</div>' +
      '<div class="gft-bens">' +
        card('creator', '', '🎬', 'CREATOR', '유튜버 · 인플루언서',
          '골프 채널로 유입된 구독자에게 전용 코드 혜택, 운영자에게는 제휴 조건을 협의합니다.',
          ['전용 예약 코드·링크 발급 (유입 성과 확인)', '구독자 특가 (예시: 1인 2만 원 상당)', '팸투어·촬영 협업 (구독자·평균 조회수 기준 협의)', '유입 실적에 따른 제휴 수수료 별도 협의'],
          '유튜버·인플루언서 상담 신청') +
        card('club', 'gold', '🤝', 'CLUB · GROUP', '동호회 · 단체 (8인 이상)',
          '회장·총무님이 일일이 알아보지 않아도 되게, 일정·차량·코스를 단체에 맞춰 통으로 잡아 드립니다.',
          ['단체 할인 (예시: 8인 이상 1인 3만 원 상당)', '회장·총무 1:1 담당자 배정', '단체 전용 차량 · 조인 라운드 방지', '출발일·코스·식사·관광 일정 자유 설계, 인솔·경품 옵션 상담'],
          '동호회·단체 상담 신청') +
        card('couple', '', '👫', 'COUPLE · FRIENDS', '부부 · 아빠 모임 (2~4인)',
          '2인만 가도 부담 없는 일정부터 비수기 특가까지 — 적은 인원도 세심하게 챙깁니다.',
          ['2인 출발 가능 일정 상담 (조인 라운드 여부 사전 확인)', '부부 1실 · 트윈룸 선택 상담', '평일·비수기 특가 출발 알림 신청', '골프백 수하물·좌석·보험까지 체크리스트 제공'],
          '2~4인 견적 상담 신청') +
      '</div>' +
      '<p class="gft-ben-note">' + esc(T('※ 표시된 혜택 금액과 조건은 예시이며, 실제 혜택·제휴 조건은 상담 후 확정됩니다.')) + '</p>' +
    '</section>';
  }

  /* ---------------------------------------------------------------- 렌더: 1분 간편 견적 */
  function monthOptionsHTML() {
    var out = '<option value="">' + esc(T('선택해 주세요')) + '</option>' +
      '<option value="asap"' + (G.qMonth === 'asap' ? ' selected' : '') + '>' + esc(T('빠른 시일 내 (1개월 이내)')) + '</option>';
    var d = new Date();
    d.setDate(1);
    for (var i = 0; i < 12; i++) {
      var y = d.getFullYear(), m = d.getMonth() + 1;
      var val = y + '-' + ('0' + m).slice(-2);
      var lab = (curLang() === 'ko') ? (y + '년 ' + m + '월') : val;
      out += '<option value="' + val + '"' + (G.qMonth === val ? ' selected' : '') + '>' + esc(lab) + '</option>';
      d.setMonth(d.getMonth() + 1);
    }
    return out;
  }
  function quickTipText() {
    if (G.qType === 'creator') return T('유튜버·인플루언서 상담으로 선택했습니다 — 유입 채널·전용 코드를 적어 주세요.');
    if (G.qType === 'club') return T('동호회·단체 상담으로 선택했습니다 — 인원과 출발월을 확인해 주세요.');
    return T('부부·개인 상담으로 선택했습니다 — 인원과 출발월을 확인해 주세요.');
  }
  function quickFormHTML() {
    var segT = function (kind, lab, ic) {
      return '<button type="button" class="gft-seg-b' + (G.qType === kind ? ' on' : '') + '" data-gq-type="' + kind + '" aria-pressed="' + (G.qType === kind ? 'true' : 'false') + '">' + ic + ' ' + esc(T(lab)) + '</button>';
    };
    var segR = function (kind, lab, ic) {
      return '<button type="button" class="gft-seg-b' + (G.qRegion === kind ? ' on' : '') + '" data-gq-region="' + kind + '" aria-pressed="' + (G.qRegion === kind ? 'true' : 'false') + '">' + ic + ' ' + esc(T(lab)) + '</button>';
    };
    var segC = function (kind, lab, ic) {
      return '<button type="button" class="gft-seg-b' + (G.qCh === kind ? ' on' : '') + '" data-gq-ch="' + kind + '" aria-pressed="' + (G.qCh === kind ? 'true' : 'false') + '">' + ic + ' ' + esc(T(lab)) + '</button>';
    };
    var ph = G.qCh === 'email' ? 'name@example.com' : (G.qCh === 'kakao' ? T('예: 카카오톡 ID') : '010-0000-0000');
    return '<form id="gqForm" class="gft-qf" autocomplete="off" novalidate>' +
      '<div class="gft-qf-tip' + (G.qType === 'club' ? ' gold' : '') + ' on" id="gqTip">✓ ' + esc(quickTipText()) + '</div>' +
      '<div class="gft-qf-row">' +
        '<label>' + esc(T('문의 유형')) + ' <span class="opt">(' + esc(T('선택')) + ')</span></label>' +
        '<div class="gft-seg" id="gqType" role="group" aria-label="' + esc(T('문의 유형')) + '">' +
          segT('couple', '부부·개인', '👫') + segT('club', '동호회·단체', '🤝') + segT('creator', '유튜버·인플루언서', '🎬') +
        '</div>' +
      '</div>' +
      '<div class="gft-qf-row">' +
        '<label>' + esc(T('희망 지역')) + ' <span class="opt">*</span></label>' +
        '<div class="gft-seg" id="gqRegion" role="group" aria-label="' + esc(T('희망 지역')) + '">' +
          segR('dom', '국내', '🇰🇷') + segR('ovs', '해외', '🌏') + segR('any', '아직 미정', '🗺️') +
        '</div>' +
      '</div>' +
      '<div class="gft-qf-two">' +
        '<div><label for="gqPax">' + esc(T('인원')) + ' <span class="opt">*</span></label>' +
          '<input id="gqPax" name="pax" type="number" inputmode="numeric" min="1" max="500" value="' + esc(G.qPax) + '" placeholder="' + esc(T('예: 4')) + '"></div>' +
        '<div><label for="gqMonth">' + esc(T('출발 희망월')) + ' <span class="opt">*</span></label>' +
          '<select id="gqMonth" name="month">' + monthOptionsHTML() + '</select></div>' +
      '</div>' +
      '<div class="gft-qf-two">' +
        '<div><label for="gqName">' + esc(T('이름 / 닉네임')) + ' <span class="opt">(' + esc(T('선택')) + ')</span></label>' +
          '<input id="gqName" name="name" type="text" maxlength="40" value="' + esc(G.qName) + '" placeholder="' + esc(T('예: 김골프')) + '"></div>' +
        '<div><label for="gqCode">' + esc(T('유입 채널 · 전용 코드')) + ' <span class="opt">(' + esc(T('선택')) + ')</span></label>' +
          '<input id="gqCode" name="code" type="text" maxlength="60" value="' + esc(G.qCode) + '" placeholder="' + esc(T('예: 유튜브 @채널명 · AGT-0000')) + '"></div>' +
      '</div>' +
      '<div class="gft-qf-row">' +
        '<label for="gqContact">' + esc(T('연락처')) + ' <span class="opt">* · ' + esc(T('전화·카톡·이메일 중 선택')) + '</span></label>' +
        '<div class="gft-qf-crow">' +
          '<div class="gft-seg" id="gqCh" role="group" aria-label="' + esc(T('연락처')) + '">' +
            segC('phone', '전화', '📞') + segC('kakao', '카톡', '💬') + segC('email', '이메일', '✉️') +
          '</div>' +
          '<input id="gqContact" name="contact" type="' + (G.qCh === 'email' ? 'email' : (G.qCh === 'phone' ? 'tel' : 'text')) + '" maxlength="80" value="' + esc(G.qContact) + '" placeholder="' + esc(ph) + '" inputmode="' + (G.qCh === 'phone' ? 'tel' : (G.qCh === 'email' ? 'email' : 'text')) + '">' +
        '</div>' +
      '</div>' +
      '<label class="gft-qf-agree"><input type="checkbox" id="gqAgree"' + (G.qAgree ? ' checked' : '') + '><span>' + esc(T('견적 상담을 위해 입력한 연락처를 담당자가 확인하는 것에 동의합니다.')) +
        '<small>' + esc(T('입력 내용은 접수 후 상담 목적으로만 사용됩니다.')) + '</small></span></label>' +
      '<p class="gft-qf-err" id="gqErr" role="alert"></p>' +
      '<button type="submit" class="gft-qf-sub" id="gqSubmit"><span aria-hidden="true">⛳</span> ' + esc(T('1분 간편 견적 받기')) + '</button>' +
      '<p class="gft-qf-foot">' + esc(T('접수 후 담당자가 확인해 연락드립니다')) + ' · ' + esc(T('공식 전화')) + ' <a href="tel:+827075475947" style="color:#0A7D78;font-weight:800;text-decoration:none">070-7547-5947</a> · ' + esc(T('카카오톡 채널')) + '</p>' +
    '</form>';
  }
  function quickSideHTML() {
    return '<aside class="gft-qs">' +
      '<div class="gft-qs-card">' +
        '<h4>' + esc(T('3단계면 끝나요')) + '</h4>' +
        '<ol class="gft-qs-ol">' +
          '<li><i>1</i><div><b>' + esc(T('1분 견적 신청')) + '</b><small>' + esc(T('지역·인원·출발월·연락처')) + '</small></div></li>' +
          '<li><i>2</i><div><b>' + esc(T('맞춤 견적 안내')) + '</b><small>' + esc(T('항공·시즌·객실 확인 후 연락')) + '</small></div></li>' +
          '<li><i>3</i><div><b>' + esc(T('예약 · 출발')) + '</b><small>' + esc(T('포함·불포함 서면 확인')) + '</small></div></li>' +
        '</ol>' +
      '</div>' +
      '<div class="gft-qs-card gold">' +
        '<h4>' + esc(T('공식 문의 채널')) + '</h4>' +
        '<div class="gft-qs-line"><span>' + esc(T('전화 상담')) + '</span><a href="tel:+827075475947">070-7547-5947</a></div>' +
        '<div class="gft-qs-line"><span>' + esc(T('카카오톡 채널')) + '</span><a href="https://pf.kakao.com/_Uxjjen" target="_blank" rel="noopener">' + esc(T('상담 열기')) + ' ↗</a></div>' +
        '<div class="gft-qs-line"><span>' + esc(T('상담 시간')) + '</span><span>' + esc(T('평일 09:00~18:00')) + '</span></div>' +
      '</div>' +
    '</aside>';
  }
  function quickDoneHTML() {
    var d = G.qDone || {};
    return '<div class="gft-qdone" id="gqDone" role="status">' +
      '<div class="gft-qdone-ic" aria-hidden="true">✅</div>' +
      '<h4>' + esc(T('견적 요청이 접수되었습니다')) + '</h4>' +
      '<p>' + esc(T('접수번호')) + ' <b>' + esc(d.ref || '') + '</b><br>' + esc(T('담당자가 확인 후 순차적으로 연락드립니다.')) + '</p>' +
      '<div class="gft-qdone-sum">' +
        '<span>' + esc(T(d.typeKo || '')) + '</span>' +
        '<span>' + esc(T(d.regKo || '')) + '</span>' +
        '<span>' + esc(String(d.pax || '')) + esc(T('명')) + '</span>' +
        '<span>' + esc(d.monthKo || '') + '</span>' +
      '</div>' +
      '<div class="gft-qdone-act">' +
        '<a href="tel:+827075475947"><span aria-hidden="true">📞</span> 070-7547-5947</a>' +
        '<a href="https://pf.kakao.com/_Uxjjen" target="_blank" rel="noopener"><span aria-hidden="true">💬</span> ' + esc(T('카카오톡 채널')) + '</a>' +
        '<button type="button" data-gq-reset>' + esc(T('새 견적 작성')) + '</button>' +
      '</div>' +
      '<p>' + esc(T('접수 내용은 담당자에게 전달되며, 영업 목적 외에는 사용하지 않습니다.')) + '</p>' +
    '</div>';
  }
  function quickHTML() {
    return '<section class="gft-qq-sec" id="golfQuickSec" aria-labelledby="gqTitle">' +
      '<div class="gft-qq-hd">' +
        '<span class="gft-kick">1-MINUTE QUOTE</span>' +
        '<h3 id="gqTitle">' + esc(T('1분 간편 견적')) + '</h3>' +
        '<p>' + esc(T('지역·인원·출발 희망월·연락처만 남기면 담당자가 항공과 시즌을 확인해 맞춤 견적을 드립니다.')) + '</p>' +
      '</div>' +
      '<div class="gft-qq-grid">' + (G.qDone ? quickDoneHTML() : quickFormHTML()) + quickSideHTML() + '</div>' +
    '</section>';
  }
  function quickReset() {
    G.qDone = null; G.qErr = ''; G.qBusy = false;
    G.qContact = ''; G.qCode = ''; G.qName = ''; G.qAgree = false; G.qMonth = '';
    G.qPax = '2'; G.qPaxAuto = true;
  }

  /* ---------------------------------------------------------------- 렌더: FAQ */
  function faqHTML() {
    var items = [
      ['2명만 가도 되나요?', '네. 2인 출발 가능 여부와 조인 라운드(다른 팀과 같은 조) 여부를 상담 시 확인해 안내합니다. 8인 이상 단체는 전용 차량과 조인 라운드 방지로 맞춰 드립니다.'],
      ['초보 골퍼도 괜찮나요?', '네. 코스 난이도와 티타임을 상담으로 조정할 수 있고, 상품별 카트·캐디 포함 여부를 상세에서 확인할 수 있습니다.'],
      ['표시 가격에 포함되지 않은 비용은 무엇인가요?', '상품마다 다르지만 보통 중식, 캐디팁, 미팅·샌딩비, 싱글룸 추가 요금, 개인 경비는 불포함입니다. 각 상품 상세의 「불포함」 항목을 확인해 주세요.'],
      ['유튜버·인플루언서·동호회 특전은 어떻게 받나요?', '견적 폼에서 문의 유형을 고르고 유입 채널·전용 코드를 적어 주세요. 특전 카드의 상담 버튼을 누르면 해당 유형이 자동으로 선택됩니다.'],
      ['취소·환불 규정은 어떻게 되나요?', '항공·시즌·골프장 규정에 따라 상품별로 다릅니다. 예약 전에 취소·환불 규정과 우천 시 그린피 환불 기준을 안내합니다.']
    ];
    return '<section class="gft-faq-sec" id="golfFaqSec" aria-labelledby="gftFaqTitle">' +
      '<div class="gft-faq-hd"><span class="gft-kick">FAQ</span><h3 id="gftFaqTitle">' + esc(T('자주 묻는 질문')) + '</h3></div>' +
      '<div class="gft-faq-list">' + items.map(function (q) {
        return '<details class="gft-faq-i"><summary><span class="q" aria-hidden="true">Q</span><span class="tx">' + esc(T(q[0])) + '</span><span class="ar" aria-hidden="true">+</span></summary>' +
          '<div class="a"><p>' + esc(T(q[1])) + '</p></div></details>';
      }).join('') + '</div>' +
    '</section>';
  }

  /* ---------------------------------------------------------------- 렌더: 전체 */
  function paint() {
    var sec = document.getElementById('golf');
    if (!sec) return;
    var chHost = document.getElementById('golfChannelTabs');
    var scHost = document.getElementById('golfScopeTabs');
    var noteHost = document.getElementById('golfNote');
    var gridHost = document.getElementById('golfGrid');
    var ctaHost = document.getElementById('golfCta');
    if (!chHost || !scHost || !gridHost) return;
    if (G.ch !== 'parkgolf') G.ch = 'golf';

    var headHost = document.getElementById('golfHead');
    var listHeadHost = document.getElementById('golfListHead');
    var benHost = document.getElementById('golfBenefits');
    var quickHost = document.getElementById('golfQuick');
    var faqHost = document.getElementById('golfFaq');
    var crumb = sec.querySelector('[data-golf-crumb]');

    var cn = counts();
    var d = D()[G.ch] || { domestic: [], overseas: [] };
    var nDom = (d.domestic || []).length, nOvs = (d.overseas || []).length, nAll = nDom + nOvs;
    var nG = cn.golf.dom + cn.golf.ovs, nP = cn.parkgolf.dom + cn.parkgolf.ovs;

    if (crumb) crumb.textContent = G.ch === 'parkgolf' ? '🏌️ PARK GOLF CHANNEL' : '⛳ GOLF CHANNEL';
    /* v208 — 상단 「국내 골프 전용 예약관」 배너는 골프 채널에서만 (파크골프 채널에서는 숨김) */
    var resBanner = document.getElementById('golfResBanner');
    if (resBanner) resBanner.hidden = (G.ch !== 'golf');
    if (headHost) headHost.innerHTML = G.ch === 'golf' ? heroHTML(cn.golf.dom, cn.golf.ovs) : pgHeadHTML();
    if (listHeadHost) listHeadHost.innerHTML = listHeadHTML(G.ch, nAll);

    chHost.innerHTML =
      channelBtnHTML('golf', T('골프'), T('그린피 · 카트 · 캐디 · 2인/4인 라운딩'), nG, G.ch === 'golf') +
      channelBtnHTML('parkgolf', T('파크골프'), T('동호회 · 시니어 · 사내 대회'), nP, G.ch === 'parkgolf');

    var labDom = G.ch === 'parkgolf' ? '국내 파크골프' : '국내 골프';
    var labOvs = G.ch === 'parkgolf' ? '해외 파크골프' : '해외 골프';
    scHost.innerHTML =
      scopeBtnHTML('all', '', T('전체'), nAll, G.scope === 'all') +
      scopeBtnHTML('dom', '🇰🇷', T(labDom), nDom, G.scope === 'dom') +
      scopeBtnHTML('ovs', '🌏', T(labOvs), nOvs, G.scope === 'ovs');

    if (noteHost) {
      noteHost.textContent = G.ch === 'parkgolf'
        ? T('예시 라인업입니다 — 마음에 드는 코스를 고르면 담당자가 실제 코스·요금으로 맞춰 드립니다.')
        : T('카드를 누르면 상세 일정·예약 문의로 이어지고, 견적 요청은 단체·맞춤 문의 폼에 골프 조건을 채워 드립니다.');
    }
    var list = entryList(G.ch, G.scope);
    var html = list.map(function (e) { return cardHTML(G.ch, e); }).join('');
    gridHost.innerHTML = html || ('<div class="gft-empty">' + esc(T('해당 지역 상품이 곧 올라옵니다. 문의 주시면 맞춰 드려요.')) + '</div>');
    if (ctaHost) ctaHost.innerHTML = ctaHTML(G.ch);

    /* 골프 채널 전용 — 대상별 특전 3종 · 1분 간편 견적 · FAQ (파크골프 채널에서는 숨김) */
    var isGolf = G.ch === 'golf';
    if (benHost) { benHost.innerHTML = isGolf ? benefitsHTML() : ''; benHost.hidden = !isGolf; }
    if (quickHost) { quickHost.innerHTML = isGolf ? quickHTML() : ''; quickHost.hidden = !isGolf; }
    if (faqHost) { faqHost.innerHTML = isGolf ? faqHTML() : ''; faqHost.hidden = !isGolf; }

    G.painted = true;
  }

  function scrollToEl(el, focus) {
    if (!el) return;
    try { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { try { el.scrollIntoView(); } catch (e2) { } }
    if (focus && focus.focus) { try { setTimeout(function () { focus.focus({ preventScroll: true }); }, 420); } catch (e3) { } }
  }
  function scrollToQuick(type) {
    if (type) selectBenefit(type, true);
    var host = document.getElementById('golfQuick');
    if (!host) return;
    var el = host.querySelector('.gft-qf') || host.querySelector('.gft-qdone') || host;
    scrollToEl(el, host.querySelector('#gqPax') || null);
  }
  function selectBenefit(type, noScroll) {
    if (G.qType === type) { if (!noScroll) scrollToQuick(); syncQuickUI(); return; }
    G.qType = (type === 'club' || type === 'creator') ? type : 'couple';
    if (G.qPaxAuto) G.qPax = G.qType === 'club' ? '8' : '2';
    syncQuickUI(true);
    if (!noScroll) scrollToQuick();
  }
  function clearQuickErr() {
    if (!G.qErr) return;
    G.qErr = '';
    var e = document.getElementById('gqErr'); if (e) e.textContent = '';
  }
  function syncQuickUI(flash) {
    var host = document.getElementById('golfQuick');
    if (!host) return;
    var q = host;
    Array.prototype.forEach.call(q.querySelectorAll('[data-gq-type]'), function (b) {
      var on = b.getAttribute('data-gq-type') === G.qType; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    Array.prototype.forEach.call(q.querySelectorAll('[data-gq-region]'), function (b) {
      var on = b.getAttribute('data-gq-region') === G.qRegion; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    Array.prototype.forEach.call(q.querySelectorAll('[data-gq-ch]'), function (b) {
      var on = b.getAttribute('data-gq-ch') === G.qCh; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var tip = q.querySelector('#gqTip');
    if (tip) { tip.className = 'gft-qf-tip on' + (G.qType === 'club' ? ' gold' : ''); tip.textContent = '✓ ' + quickTipText(); }
    var pax = q.querySelector('#gqPax'); if (pax && String(pax.value) !== String(G.qPax)) pax.value = G.qPax;
    var ci = q.querySelector('#gqContact');
    if (ci) {
      ci.type = G.qCh === 'email' ? 'email' : (G.qCh === 'phone' ? 'tel' : 'text');
      ci.setAttribute('inputmode', G.qCh === 'phone' ? 'tel' : (G.qCh === 'email' ? 'email' : 'text'));
      ci.placeholder = G.qCh === 'email' ? 'name@example.com' : (G.qCh === 'kakao' ? T('예: 카카오톡 ID') : '010-0000-0000');
    }
    var err = q.querySelector('#gqErr'); if (err && G.qErr) err.textContent = G.qErr;
    if (flash) {
      var f = q.querySelector('.gft-qf');
      if (f) { f.classList.remove('gft-flash'); void f.offsetWidth; f.classList.add('gft-flash'); }
    }
  }

  /* ---------------------------------------------------------------- 1분 견적 접수 (Supabase inquiries) */
  function genRef(prefix) {
    var d = new Date(), p = function (n) { return String(n).padStart(2, '0'); };
    var s = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', r = '';
    for (var i = 0; i < 4; i++) r += s[Math.floor(Math.random() * 18)];
    return prefix + '-' + String(d.getFullYear()).slice(2) + p(d.getMonth() + 1) + p(d.getDate()) + '-' + r;
  }
  function quickErr(msg) {
    G.qErr = msg;
    var e = document.getElementById('gqErr'); if (e) e.textContent = msg;
    try { if (typeof window.toast === 'function') window.toast(msg); } catch (x) { }
  }
  function quickBusy(on) {
    G.qBusy = on;
    var b = document.getElementById('gqSubmit');
    if (b) { b.disabled = on; b.innerHTML = on ? '⏳ ' + esc(T('접수 중…')) : '<span aria-hidden="true">⛳</span> ' + esc(T('1분 간편 견적 받기')); }
  }
  function readQuickFromDom() {
    var g = function (id) { var el = document.getElementById(id); return el ? el.value : ''; };
    var pax = document.getElementById('gqPax'); if (pax) G.qPax = String(pax.value || '').trim();
    G.qMonth = g('gqMonth'); G.qName = g('gqName'); G.qContact = String(g('gqContact') || '').trim(); G.qCode = String(g('gqCode') || '').trim();
    var ag = document.getElementById('gqAgree'); if (ag) G.qAgree = !!ag.checked;
  }
  function submitQuick(e) {
    if (e && e.preventDefault) e.preventDefault();
    if (G.qBusy) return;
    readQuickFromDom();
    G.qErr = '';
    var paxNum = parseInt(G.qPax, 10);
    if (!(G.qRegion === 'dom' || G.qRegion === 'ovs' || G.qRegion === 'any')) { quickErr(T('희망 지역을 선택해 주세요.')); return; }
    if (!(paxNum >= 1 && paxNum <= 500)) { quickErr(T('인원을 1명 이상 입력해 주세요.')); return; }
    if (!G.qMonth) { quickErr(T('출발 희망월을 선택해 주세요.')); return; }
    if (!G.qContact) { quickErr(T('연락처를 입력해 주세요.')); return; }
    if (G.qCh === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(G.qContact)) { quickErr(T('이메일 주소를 확인해 주세요.')); return; }
    if (G.qCh === 'phone' && !/^[0-9+\-\s()]{8,20}$/.test(G.qContact)) { quickErr(T('전화번호를 확인해 주세요.')); return; }
    if (G.qCh === 'kakao' && G.qContact.length < 2) { quickErr(T('카카오톡 ID를 확인해 주세요.')); return; }
    if (!G.qAgree) { quickErr(T('개인정보 수집·이용 동의에 체크해 주세요.')); return; }

    var typeKo = Q_TYPE_KO[G.qType] || Q_TYPE_KO.couple;
    var regKo = Q_REG_KO[G.qRegion] || Q_REG_KO.any;
    var chKo = Q_CH_KO[G.qCh] || '전화';
    var monthKo = G.qMonth === 'asap' ? '빠른 시일 내 (1개월 이내)' : G.qMonth;
    var codeRaw = G.qCode;
    var mCode = /(AGT-[A-Za-z0-9-]+)/.exec(codeRaw);
    var ref = genRef('GQ');
    var crid = G.qCrid || (G.qCrid = (window.MM_UUID ? window.MM_UUID() : ('gq-' + Date.now() + '-' + Math.random().toString(16).slice(2, 10))));
    var name = G.qName || ('골프 1분 견적 · ' + typeKo);
    var lines = [];
    lines.push('[골프 1분 간편 견적] ' + ref);
    lines.push('유형: ' + typeKo);
    lines.push('희망 지역: ' + regKo);
    lines.push('인원: ' + paxNum + '명 · 출발 희망월: ' + monthKo);
    lines.push('연락처: ' + G.qContact + ' (' + chKo + ')');
    if (codeRaw) lines.push('유입 채널·전용 코드: ' + codeRaw);
    lines.push('접수: ' + new Date().toISOString() + ' · 화면언어: ' + curLang());
    lines.push('[요청ID] ' + crid);
    var payload = {
      kind: 'golf_quote', site: 'mantoman', name: name,
      phone: G.qCh === 'phone' ? G.qContact : (G.qCh === 'kakao' ? ('카톡 ' + G.qContact) : ''),
      email: G.qCh === 'email' ? G.qContact : '',
      message: lines.join('\n'), lang: curLang(), status: 'new'
    };
    if (mCode) payload.agent_code = mCode[1].toUpperCase();

    var post = (typeof window.sbFetch === 'function')
      ? window.sbFetch('inquiries', { method: 'POST', body: payload, headers: { 'Prefer': 'return=minimal' } })
      : fetch(String(window.DB && window.DB.url || '').replace(/\/+$/, '') + '/rest/v1/inquiries', {
        method: 'POST',
        headers: { 'apikey': (window.DB || {}).key || '', 'Authorization': 'Bearer ' + ((window.DB || {}).key || ''), 'Content-Type': 'application/json', 'Prefer': 'return=minimal' },
        body: JSON.stringify(payload)
      }).then(function (r) { if (!r.ok) return r.text().then(function (t) { throw new Error('supabase ' + r.status + ' ' + String(t).slice(0, 100)); }); return null; });

    quickBusy(true);
    post.then(function () {
      quickBusy(false);
      G.qDone = { ref: ref, typeKo: typeKo, regKo: regKo, pax: paxNum, monthKo: monthKo, chKo: chKo };
      G.qErr = ''; G.qCrid = '';
      var host = document.getElementById('golfQuick');
      if (host) host.innerHTML = quickHTML();
      var doneEl = document.getElementById('gqDone');
      if (doneEl) scrollToEl(doneEl);
    }).catch(function () {
      quickBusy(false);
      quickErr(T('접수 연결이 잠시 지연되고 있어요. 잠시 후 다시 시도하거나 070-7547-5947 · 카카오톡 채널로 문의해 주세요.'));
      try { if (window.MM_LOG_ERROR) window.MM_LOG_ERROR('golf_quick_submit_fail', { message: 'inquiries.insert failed', client_request_id: crid, ref: ref }); } catch (eL) { }
    });
  }

  /* ---------------------------------------------------------------- 열기 */
  function open(ch, opt) {
    opt = opt || {};
    G.ch = (ch === 'parkgolf') ? 'parkgolf' : 'golf';
    G.scope = (opt.scope === 'dom' || opt.scope === 'ovs') ? opt.scope : 'all';
    var sec = document.getElementById('golf');
    if (!sec) return null;
    /* 2026-12-22 — 🔙 전역 뒤로가기(MM_NAV): 채널을 열기 전 화면을 기억한다 (복원 호출 opt.restore 는 기록하지 않음) */
    if (window.MM_NAV && MM_NAV.enter && !opt.restore) MM_NAV.enter({ k: 'golf', ch: G.ch, scope: G.scope });
    /* 2026-12-21 — 채널은 메인 위에 펼쳐지는 상품 목록이 아니라 자체 화면(html.gft-on)이다.
       메인 첫 화면(히어로 · 여행 폴더)은 그대로 두고, 폴더를 눌렀을 때만 이 화면으로 바뀐다. */
    try {
      if (typeof window.setScope === 'function' && window.state && window.state.scope !== 'home') {
        window.setScope('home');
      }
    } catch (e) { }
    document.documentElement.classList.add('gft-on');
    G.open = true;
    paint();
    try { history.replaceState(history.state || null, '', location.pathname + location.search + (G.ch === 'parkgolf' ? '#parkgolf' : '#golf')); } catch (e) { }
    try { window.scrollTo({ top: (opt.y || 0), behavior: 'auto' }); } catch (e2) { }
    return sec;
  }
  function close(opt) {
    var on = document.documentElement.classList.contains('gft-on');
    document.documentElement.classList.remove('gft-on');
    G.open = false;
    if (on) {
      try {
        var hNow = String(location.hash || '').toLowerCase();
        if (hNow === '#golf' || hNow === '#parkgolf') history.replaceState(history.state || null, '', location.pathname + location.search);
        else history.replaceState(history.state || null, '', location.pathname + location.search + (location.hash || ''));
      } catch (e) { }
    }
  }

  /* ---------------------------------------------------------------- 견적 프리필 (기존 단체·맞춤 문의) */
  function applyQuoteForm(ch, p, e) {
    var form = document.getElementById('inqForm');
    if (!form) return;
    var isPg = ch === 'parkgolf';
    var setv = function (id, v) { var el = document.getElementById(id); if (el != null && el !== undefined) el.value = v; };
    var typeEl = document.getElementById('gaiType');
    if (typeEl) typeEl.value = 'golf';
    if (!isPg) {
      var cb = document.querySelector('#gaiExtras input[name="extras"][value="golf"]');
      if (cb) {
        cb.checked = true;
        var lab = cb.closest ? cb.closest('.gai-chip-l') : null;
        if (lab && lab.classList) lab.classList.add('on');
      }
    }
    var destEl = document.getElementById('gaiDest');
    if (destEl && p) destEl.value = pName(p);
    var paxEl = document.getElementById('gaiPax');
    if (paxEl && !paxEl.value) paxEl.value = isPg ? '8' : '4';
    if (p) {
      var nEl = document.getElementById('gaiNights'), dEl = document.getElementById('gaiDays');
      if (nEl && !nEl.value && p.nights) nEl.value = p.nights;
      if (dEl && !dEl.value && p.days) dEl.value = p.days;
    }
    var mEl = document.getElementById('gaiMsg');
    if (mEl && !mEl.value) {
      var msg = [];
      msg.push((isPg ? '🏌️ 파크골프' : '⛳ 골프') + ' 단체·맞춤 견적 요청');
      if (p) msg.push('· 상품: ' + pName(p) + ' (' + p.code + ')');
      else msg.push('· 희망: ' + (isPg ? '국내·해외 파크골프 동호회·시니어 단체' : '국내·해외 골프 라운딩·동호회·기업 단체'));
      if (e && e.place) msg.push('· 지역: ' + T(e.place));
      if (e && e.specs && e.specs.length) msg.push('· 스펙: ' + e.specs.map(function (s) { return '#' + T(s); }).join(' '));
      msg.push('· 희망 인원: ' + (isPg ? '8' : '4') + '명 (라운딩·단체 인원 조정 가능)');
      msg.push('· 그린피·카트·캐디·숙소·출발일을 일정에 맞게 조정해 주세요.');
      mEl.value = msg.join('\n');
    }
    try { if (window.GAI_STATE && p) window.GAI_STATE.pick = p.code; } catch (err) { }
    try {
      if (typeof window.gaiStatus === 'function') {
        window.gaiStatus(T(isPg ? '파크골프 견적 요청으로 열었습니다 — 인원·일정만 확인해 주세요.' : '골프 견적 요청으로 열었습니다 — 인원·일정만 확인해 주세요.'), 'on');
      }
    } catch (err2) { }
    try { if (typeof window.gaiRefreshRecs === 'function') window.gaiRefreshRecs(); } catch (err3) { }
  }

  function quote(opt) {
    opt = opt || {};
    var ch = opt.channel === 'parkgolf' ? 'parkgolf' : 'golf';
    var code = opt.code || '';
    var p = code ? prod(code) : null;
    var e = code ? findEntry(code) : null;
    var isPg = ch === 'parkgolf';
    var preset = { label: T(isPg ? '파크골프 단체·맞춤 견적' : '골프 단체·맞춤 견적') };
    if (e && e.gai && e.gai[0]) { preset.region = e.gai[0]; preset.sub = e.gai[1] || ''; }
    else if ((opt.scope || G.scope) === 'dom') { preset.region = 'korea'; preset.sub = ''; }
    if (typeof window.openGroupInquiry !== 'function') { location.hash = '#golf'; return; }
    /* 이미 같은 단체·맞춤 문의 시트가 열려 있으면 새 프리필로 다시 그립니다 */
    var cur = document.getElementById('inqForm');
    if (cur && cur.getAttribute('data-kind') === 'general') { try { window.closeSheet(); } catch (err) { } }
    window.openGroupInquiry(preset);
    setTimeout(function () { applyQuoteForm(ch, p, e); }, 30);
    setTimeout(function () { applyQuoteForm(ch, p, e); }, 160);
  }

  function sheetQuoteHTML(p) {
    if (!isGolf(p)) return '';
    var isPg = isParkGolf(p);
    var label = T(isPg ? '파크골프 단체·맞춤 견적 요청' : '골프 단체·맞춤 견적 요청');
    return '<div class="cq-cta gft-sheet-cta">' +
      '<button type="button" class="btn btn-primary btn-full" data-golf-quote="' + esc(p.code) + '" data-golf-qch="' + (isPg ? 'parkgolf' : 'golf') + '">' +
      (isPg ? '🏌️' : '⛳') + ' ' + esc(label) + '</button>' +
      '<p class="note" style="margin-top:6px">' + esc(T(isPg ? '파크골프 단체·맞춤 견적' : '골프 단체·맞춤 견적')) + ' · ' + esc(T('라운딩 인원·그린피·카트·캐디·숙소 조건을 적어 주시면 담당자가 견적을 드립니다.')) + '</p>' +
    '</div>';
  }

  /* ---------------------------------------------------------------- v208 — /golf/ 예약관 링크 복사 */
  var GOLF_RES_URL = 'https://mantomankorea.com/golf/';
  function copyGolfResLink() {
    var done = function (ok) {
      var msg = ok ? '🔗 국내 골프 예약관 링크를 복사했습니다.' : '링크를 복사하지 못했습니다. 주소창의 주소를 복사해 주세요.';
      try { if (typeof window.toast === 'function') window.toast(msg); else window.alert(msg); } catch (e0) { }
    };
    var fb = function () {
      var ok = false;
      try {
        var ta = document.createElement('textarea');
        ta.value = GOLF_RES_URL; ta.setAttribute('readonly', '');
        ta.style.position = 'fixed'; ta.style.top = '-1000px'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { ta.setSelectionRange(0, GOLF_RES_URL.length); } catch (e1) { }
        try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
        document.body.removeChild(ta);
      } catch (e3) { ok = false; }
      done(ok);
    };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(GOLF_RES_URL).then(function () { done(true); }, fb);
        return;
      }
    } catch (e4) { }
    fb();
  }

  /* ---------------------------------------------------------------- 이벤트 */
  function onOpenProduct(code) {
    if (!code) return;
    try { if (typeof window.openProduct === 'function') window.openProduct(code); } catch (e) { }
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var el;
    if ((el = t.closest('[data-golf-copy-link]'))) {
      e.preventDefault();
      copyGolfResLink();
      return;
    }
    if ((el = t.closest('[data-golf-back]'))) {
      e.preventDefault();
      /* 2026-12-22 — 🔙 뒤로가기: 직전 화면(메인 · 기업 전용관 등)으로 한 단계 복귀 */
      if (window.MM_NAV && MM_NAV.userBack) { try { MM_NAV.userBack(); return; } catch (err0) { } }
      close();
      try { window.scrollTo({ top: 0, behavior: 'auto' }); } catch (err) { }
      return;
    }
    if ((el = t.closest('[data-golf-open]'))) {
      e.preventDefault();
      open(el.getAttribute('data-golf-open') || 'golf');
      return;
    }
    if ((el = t.closest('[data-golf-ch]'))) {
      e.preventDefault();
      G.ch = el.getAttribute('data-golf-ch') === 'parkgolf' ? 'parkgolf' : 'golf';
      G.scope = 'all';
      paint();
      try { if (G.open) history.replaceState(history.state || null, '', location.pathname + location.search + (G.ch === 'parkgolf' ? '#parkgolf' : '#golf')); } catch (e2) { }
      return;
    }
    if ((el = t.closest('[data-golf-scope]'))) {
      e.preventDefault();
      var s = el.getAttribute('data-golf-scope');
      G.scope = (s === 'dom' || s === 'ovs') ? s : 'all';
      paint();
      return;
    }
    if ((el = t.closest('[data-golf-go-quote]'))) {
      e.preventDefault();
      scrollToQuick();
      return;
    }
    if ((el = t.closest('[data-golf-go-list]'))) {
      e.preventDefault();
      scrollToEl(document.getElementById('golfList'));
      return;
    }
    if ((el = t.closest('[data-golf-benefit-btn]'))) {
      e.preventDefault();
      selectBenefit(el.getAttribute('data-golf-benefit-btn') || 'couple');
      return;
    }
    if ((el = t.closest('[data-gq-type]'))) {
      e.preventDefault();
      G.qType = el.getAttribute('data-gq-type') === 'club' ? 'club' : (el.getAttribute('data-gq-type') === 'creator' ? 'creator' : 'couple');
      clearQuickErr(); syncQuickUI();
      return;
    }
    if ((el = t.closest('[data-gq-region]'))) {
      e.preventDefault();
      G.qRegion = el.getAttribute('data-gq-region') || '';
      clearQuickErr(); syncQuickUI();
      return;
    }
    if ((el = t.closest('[data-gq-ch]'))) {
      e.preventDefault();
      G.qCh = el.getAttribute('data-gq-ch') === 'email' ? 'email' : (el.getAttribute('data-gq-ch') === 'kakao' ? 'kakao' : 'phone');
      G.qContact = '';
      var ci = document.getElementById('gqContact'); if (ci) ci.value = '';
      clearQuickErr(); syncQuickUI();
      return;
    }
    if ((el = t.closest('[data-gq-reset]'))) {
      e.preventDefault();
      quickReset();
      var host = document.getElementById('golfQuick');
      if (host) host.innerHTML = quickHTML();
      var f = document.getElementById('gqForm'); if (f) scrollToEl(f, f.querySelector('#gqRegion button') || null);
      return;
    }
    if ((el = t.closest('[data-golf-quote-all]'))) {
      e.preventDefault();
      quote({ channel: el.getAttribute('data-golf-quote-all'), scope: G.scope });
      return;
    }
    if ((el = t.closest('[data-golf-quote]'))) {
      e.preventDefault();
      e.stopPropagation();
      quote({ channel: el.getAttribute('data-golf-qch') || G.ch, code: el.getAttribute('data-golf-quote') });
      return;
    }
    if ((el = t.closest('[data-golf-detail]'))) {
      e.preventDefault();
      onOpenProduct(el.getAttribute('data-golf-detail'));
      return;
    }
    if ((el = t.closest('.gft-card'))) {
      onOpenProduct(el.getAttribute('data-golf-code'));
      return;
    }
  });

  /* 1분 간편 견적 — 입력값을 G 에 동기화 (다시 그려도 유지) */
  document.addEventListener('input', function (e) {
    var t = e.target; if (!t || !t.id) return;
    if (t.id === 'gqPax') { G.qPax = String(t.value || ''); G.qPaxAuto = false; clearQuickErr(); }
    else if (t.id === 'gqName') G.qName = t.value;
    else if (t.id === 'gqContact') { G.qContact = t.value; clearQuickErr(); }
    else if (t.id === 'gqCode') G.qCode = t.value;
  });
  document.addEventListener('change', function (e) {
    var t = e.target; if (!t || !t.id) return;
    if (t.id === 'gqMonth') { G.qMonth = t.value; clearQuickErr(); }
    else if (t.id === 'gqAgree') G.qAgree = !!t.checked;
  });
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (f && f.id === 'gqForm') submitQuick(e);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var c = e.target && e.target.closest ? e.target.closest('.gft-card') : null;
    if (!c || e.target !== c) return;
    e.preventDefault();
    onOpenProduct(c.getAttribute('data-golf-code'));
  });

  /* ---------------------------------------------------------------- 언어 변경 */
  (function hookRerender() {
    var prev = window.MM_I18N_RERENDER;
    window.MM_I18N_RERENDER = function () {
      try { if (typeof prev === 'function') prev(); } catch (e) { }
      try { paint(); } catch (e2) { }
    };
  })();

  function boot() {
    paint();
    try {
      var h = String(location.hash || '').toLowerCase();
      if (h === '#golf' || h === '#parkgolf') open(h === '#parkgolf' ? 'parkgolf' : 'golf');
    } catch (e) { }
    window.addEventListener('hashchange', function () {
      if (window.MM_NAV && MM_NAV.justRestored && MM_NAV.justRestored()) return;   /* 🔙 popstate 복원으로 인한 해시 변화는 건너뛴다 */
      var h2 = String(location.hash || '').toLowerCase();
      if (h2 === '#golf' || h2 === '#parkgolf') open(h2 === '#parkgolf' ? 'parkgolf' : 'golf');
      else if (G.open) close();   /* 다른 해시(#hotels · #products · #living …)로 이동하면 채널 화면을 닫는다 */
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.MM_GOLF = {
    v: '20270102a',
    open: open,
    close: close,
    paint: paint,
    quote: quote,
    scrollToQuick: scrollToQuick,
    selectBenefit: selectBenefit,
    isGolf: isGolf,
    isParkGolf: isParkGolf,
    sheetQuoteHTML: sheetQuoteHTML,
    state: function () { return { ch: G.ch, scope: G.scope, open: G.open, qType: G.qType, qDone: G.qDone ? G.qDone.ref : '' }; },
    counts: counts
  };
})();
