/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: unified-quote.js
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  https://mantomankorea.com/rights.html

  ⚡ 통합 30초 모듈형 견적 시트 (v20261231b · mantoman-v201) — 2026-12-31
  · 🔐 v201 — 입장 잠금(#mmGate · lock-gate.js) 중에는 ?quote= 자동 모달을 게이트 위에 띄우지 않고
      게이트를 통과한 뒤에 연다 (게이트가 body 자식에 inert 를 걸어 입력·버튼이 모두 막히던 버그 수정)
  · 🔐 v200 — 내 견적서 전용 링크(?quote=Q-XXXX-YYMMDD-XXXX) · 접수번호 + 연락처 끝 4자리로
      서버(Supabase RPC lookup_unified_quote)에서 최신 rev 견적을 불러와 ✏️ 수정하기 → v2/v3 재요청
      · 링크 자동 감지 → 인증 모달 · 「내 견적서」 상단 컴팩트 조회 카드 · 완료 카드/요약 복사/DB 메타에
        「내 예약에서 확인 · 수정하기: https://mantomankorea.com/?quote={quote_code}」 자동 포함
      · 조회 실패·RPC 미적용은 “일치하는 견적서를 찾지 못했거나 서버 조회 준비 중입니다” 한 문구로 통일
      · 교직원 「숙소 제외」 배지 겹침 수정(칩 안쪽 인라인 배지)
  · 「한 맥락 · 하나의 폼 · 선택형 모듈」 — 4개 채널 탭 × 6개 모듈 칩 × 공통 4칸
      1) ✈️ 기업·출장   (corp    · Q-CORP- · 기본: 항공 + 호텔)
      2) 🏛️ 관공서·의전 (gov     · Q-GOV-  · 기본: 차량 + 가이드)
      3) 🎓 교직원·학단 (teacher · Q-TCHR- · 기본: 차량 + 입장·체험 + 식사·연회 · 직영·자체 숙소 토글)
      4) 👥 일반·특수단체 (group  · Q-GRP-  · 기본: 항공 + 호텔 + 차량 + 가이드)
  · 진입: window.openUnifiedQuote({ channel, source, event_title, preset, lang }) 하나로 통일
      — 하단 탭 단체견적 · openGroupInquiry · /corp/ 출장 견적 · MICE RFP · Pass 단체 견적 타일
        · SL 휴먼타임즈 행사 카드 · #teacher 연수·워크숍/교직원 상담 · /gov/ 간편 견적
  · 저장: 기존 Supabase inquiries 그대로 (kind='general' · name · phone · email · message · lang · status · site)
      — 본문 첫 줄 「[통합견적 · 채널] 접수번호 · 목적지/행사」 + 항목 줄 + [UQ_META] JSON
        (quote_code · channel · modules[] · own_hotel · event_title · source · source_page)
  · 외부 링크 0건(내부 /privacy.html 만) · KO/EN/JA/ZH (그 외 언어 EN 폴백 · 한글 누수 0)
  ========================================================================== */
(function () {
  'use strict';
  if (window.UQ && window.UQ.v === '20261231b') return;

  var VERSION = '20261231b';
  var DB = {
    url: 'https://bbrdnbmhdpkxvzoqtbjs.supabase.co',
    key: 'sb_publishable_KRQt77DpmURpjOVdbA8Qpg_plVaDsHT'
  };

  /* ------------------------------------------------------------ helpers */
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function trim(s) { return String(s == null ? '' : s).replace(/^\s+|\s+$/g, ''); }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function hasHangul(s) { return /[가-힣]/.test(String(s || '')); }

  /* ------------------------------------------------------------ 4개 국어 */
  function tr(o) { if (!o) return ''; var l = S.lang || 'ko'; return o[l] || o.en || o.ko || ''; }

  function rawSiteLang() {
    try { if (window.MM_I18N && typeof window.MM_I18N.lang === 'function') { var l = window.MM_I18N.lang(); if (l) return String(l).toLowerCase(); } } catch (e1) { }
    try { var s = localStorage.getItem('mm_lang'); if (s) return String(s).toLowerCase(); } catch (e2) { }
    try { return (document.documentElement.getAttribute('lang') || 'ko').toLowerCase(); } catch (e3) { return 'ko'; }
  }
  function normLang(l) {
    l = String(l || '').toLowerCase();
    if (l.indexOf('ko') === 0) return 'ko';
    if (l.indexOf('ja') === 0) return 'ja';
    if (l.indexOf('zh') === 0) return 'zh';
    return 'en';
  }
  function detectLang() { return normLang(rawSiteLang()); }

  var T = {
    brand: { ko: '통합 30초 견적', en: 'Unified 30-second quote', ja: '統合30秒見積', zh: '综合30秒报价' },
    kicker: { ko: 'MEMBERS TOUR · ONE FORM · EVERY CHANNEL', en: 'MEMBERS TOUR · ONE FORM · EVERY CHANNEL', ja: 'MEMBERS TOUR · ONE FORM · EVERY CHANNEL', zh: 'MEMBERS TOUR · ONE FORM · EVERY CHANNEL' },
    h1: { ko: '30초면 끝나는 통합 견적', en: 'One form, a quote in 30 seconds', ja: '1つのフォームで30秒の統合見積', zh: '一个表单，30秒完成综合报价' },
    lead: {
      ko: '채널을 고르고 필요한 모듈만 누르세요. 기업·관공서·교직원·단체 견적을 하나의 폼으로 한 번에 받습니다.',
      en: 'Pick a channel and tap the modules you need. Corporate, public, teacher and group quotes — all in one form.',
      ja: 'チャンネルを選び、必要なモジュールを押すだけ。企業・官公庁・教職員・団体の見積を1つのフォームで受け付けます。',
      zh: '选择渠道并点选所需模块。企业、机关、教职工与团体报价，一个表单全部搞定。'
    },
    tabsAria: { ko: '견적 채널 선택', en: 'Choose a quote channel', ja: '見積チャンネルの選択', zh: '选择报价渠道' },
    ch_corp: { ko: '기업·출장', en: 'Corporate', ja: '企業・出張', zh: '企业·出差' },
    ch_gov: { ko: '관공서·의전', en: 'Public & protocol', ja: '官公庁・儀典', zh: '机关·礼宾' },
    ch_teacher: { ko: '교직원·학단', en: 'Teachers & school', ja: '教職員・学団', zh: '教职工·学生团' },
    ch_group: { ko: '일반·특수단체', en: 'Groups', ja: '一般・特別団体', zh: '普通·特殊团体' },

    modsTitle: { ko: '필요한 모듈만 고르세요', en: 'Choose the modules you need', ja: '必要なモジュールだけ選んでください', zh: '选择需要的模块' },
    modsSub: { ko: '여러 개를 자유롭게 켜고 끌 수 있어요', en: 'Toggle as many as you like', ja: 'いくつでも自由に切り替えできます', zh: '可随意多选切换' },
    mod_air: { ko: '항공', en: 'Flights', ja: '航空', zh: '机票' },
    mod_hotel: { ko: '호텔', en: 'Hotel', ja: 'ホテル', zh: '酒店' },
    mod_car: { ko: '차량', en: 'Vehicle', ja: '車両', zh: '车辆' },
    mod_guide: { ko: '가이드', en: 'Guide', ja: 'ガイド', zh: '导游' },
    mod_ticket: { ko: '입장·체험', en: 'Tickets & activities', ja: '入場・体験', zh: '门票·体验' },
    mod_meal: { ko: '식사·연회', en: 'Meals & banquets', ja: '食事・宴会', zh: '餐饮·宴会' },
    ownBadge: {
      ko: '직영·자체 숙소 사용 중 — 호텔 모듈이 자동으로 빠졌어요',
      en: 'Using your own hotel — the hotel module was removed automatically',
      ja: '直営・自前の宿泊施設を使用中 — ホテルモジュールを自動で外しました',
      zh: '正在使用自有住宿 — 已自动移除酒店模块'
    },
    ownChip: { ko: '숙소 제외', en: 'Hotel excluded', ja: '宿泊除外', zh: '不含住宿' },

    extraTitle: { ko: '채널에 맞는 추가 정보', en: 'Details for this channel', ja: 'チャンネルに合わせた追加情報', zh: '该渠道的补充信息' },
    f_company: { ko: '회사명', en: 'Company', ja: '会社名', zh: '公司名称' },
    ph_company: { ko: '예: 주식회사 한빛', en: 'e.g. Hanbit Co., Ltd.', ja: '例：株式会社ハンビッ', zh: '例：韩光股份有限公司' },
    c_card: { ko: '법인카드 · 세금계산서 필요', en: 'Corporate card / tax invoice needed', ja: '法人カード・請求書が必要', zh: '需要公司卡·税务发票' },
    f_org: { ko: '기관·부서명', en: 'Organisation / department', ja: '機関・部署名', zh: '机关·部门名称' },
    ph_org: { ko: '예: 서울특별시 중구청 관광진흥과', en: 'e.g. Tourism Division, District Office', ja: '例：ソウル特別市 中区庁 観光振興課', zh: '例：首尔特别市中区厅 观光振兴课' },
    f_level: { ko: '의전 · 보안 등급', en: 'Protocol / security level', ja: '儀典・警備レベル', zh: '礼宾·安保级别' },
    lv_normal: { ko: '일반', en: 'Standard', ja: '一般', zh: '一般' },
    lv_proto: { ko: '의전', en: 'Protocol', ja: '儀典', zh: '礼宾' },
    lv_vip: { ko: 'VIP · 비공개', en: 'VIP · private', ja: 'VIP・非公開', zh: 'VIP·非公开' },
    f_school: { ko: '학교·기관명', en: 'School / organisation', ja: '学校・機関名', zh: '学校·机构名称' },
    ph_school: { ko: '예: 서울중앙고등학교', en: 'e.g. Seoul Central High School', ja: '例：ソウル中央高等学校', zh: '例：首尔中央高中' },
    c_own: { ko: '직영·자체 숙소 보유 (숙소 제외)', en: 'Own / partner hotel available (exclude hotel)', ja: '直営・自前の宿泊施設あり（宿泊除外）', zh: '拥有自有住宿（不含酒店）' },
    ownHint: { ko: '체크하면 호텔 모듈이 자동으로 해제됩니다.', en: 'Tick this and the hotel module turns off automatically.', ja: 'チェックするとホテルモジュールが自動で解除されます。', zh: '勾选后自动取消酒店模块。' },
    f_gtype: { ko: '단체 유형', en: 'Group type', ja: '団体の種類', zh: '团体类型' },
    gt_none: { ko: '선택 (상담 시 안내)', en: 'Select (we can help)', ja: '選択（ご相談で案内）', zh: '选择（咨询时告知）' },
    gt_gen: { ko: '일반 단체', en: 'General group', ja: '一般団体', zh: '普通团体' },
    gt_run: { ko: '런트립 · 마라톤', en: 'Run trip · marathon', ja: 'ランツアー・マラソン', zh: '跑步旅行·马拉松' },
    gt_hike: { ko: '산행', en: 'Hiking', ja: '山行', zh: '登山' },
    gt_show: { ko: '공연 · 합창', en: 'Performance · choir', ja: '公演・合唱', zh: '演出·合唱' },
    gt_trot: { ko: '트로트 · 노래교실', en: 'Trot · singing class', ja: 'トロット・歌教室', zh: '演歌·歌唱教室' },
    gt_pil: { ko: '성지순례', en: 'Pilgrimage', ja: '聖地巡礼', zh: '圣地巡礼' },
    gt_golf: { ko: '골프', en: 'Golf', ja: 'ゴルフ', zh: '高尔夫' },
    gt_etc: { ko: '기타', en: 'Other', ja: 'その他', zh: '其他' },
    f_hgrade: { ko: '희망 호텔급', en: 'Preferred hotel class', ja: '希望ホテルクラス', zh: '希望酒店等级' },
    hg_none: { ko: '무관 (상담)', en: 'No preference', ja: 'こだわらない（相談）', zh: '不限（咨询）' },
    hg_3: { ko: '3성급', en: '3-star', ja: '3つ星', zh: '三星级' },
    hg_4: { ko: '4성급', en: '4-star', ja: '4つ星', zh: '四星级' },
    hg_5: { ko: '5성급', en: '5-star', ja: '5つ星', zh: '五星级' },
    hg_resort: { ko: '리조트 · 콘도', en: 'Resort · condo', ja: 'リゾート・コンド', zh: '度假村·公寓' },

    commonTitle: { ko: '어디로 · 언제 · 몇 명', en: 'Where · when · how many', ja: 'どこへ・いつ・何人', zh: '去哪·何时·几人' },
    f_dest: { ko: '어디로 가시나요?', en: 'Where are you going?', ja: 'どこへ行きますか？', zh: '想去哪里？' },
    ph_dest: { ko: '예: 제주, 다낭, 오사카', en: 'e.g. Jeju, Da Nang, Osaka', ja: '例：済州、ダナン、大阪', zh: '例：济州、岘港、大阪' },
    f_when: { ko: '언제 · 며칠?', en: 'When · how long?', ja: 'いつ・何日？', zh: '何时·几天？' },
    f_date: { ko: '출발일', en: 'Departure', ja: '出発日', zh: '出发日期' },
    f_nights: { ko: '박', en: 'nights', ja: '泊', zh: '晚' },
    f_days: { ko: '일', en: 'days', ja: '日', zh: '天' },
    ph_nights: { ko: '예: 2', en: 'e.g. 2', ja: '例：2', zh: '例：2' },
    ph_days: { ko: '예: 3', en: 'e.g. 3', ja: '例：3', zh: '例：3' },
    f_pax: { ko: '몇 명?', en: 'How many people?', ja: '何名様？', zh: '几位？' },
    ph_pax: { ko: '예: 20', en: 'e.g. 20', ja: '例：20', zh: '例：20' },
    paxUnit: { ko: '{n}명', en: '{n}', ja: '{n}名', zh: '{n}人' },

    contactTitle: { ko: '연락처 · 요청사항', en: 'Contact & requests', ja: '連絡先・ご要望', zh: '联系方式·要求事项' },
    f_name: { ko: '성함 / 담당자', en: 'Name / contact person', ja: '氏名・担当者', zh: '姓名·负责人' },
    ph_name: { ko: '예: 홍길동', en: 'e.g. J. Kim', ja: '例：キム・ミンス', zh: '例：金敏秀' },
    f_phone: { ko: '연락처', en: 'Phone', ja: '電話番号', zh: '联系电话' },
    f_email: { ko: '이메일', en: 'Email', ja: 'メール', zh: '电子邮箱' },
    f_memo: { ko: '요청사항 (선택)', en: 'Requests (optional)', ja: 'ご要望（任意）', zh: '要求事项（可选）' },
    ph_memo: { ko: '예: 3월 중 출발 희망 · 4성급 선호', en: 'e.g. hoping to depart in March · prefer 4-star', ja: '例：3月出発希望・4つ星希望', zh: '例：希望3月出发·偏好四星级' },
    agree: { ko: '[필수] 개인정보 수집·이용에 동의합니다', en: '[Required] I agree to the collection and use of my personal data', ja: '［必須］個人情報の収集・利用に同意します', zh: '[必需] 同意收集与使用个人信息' },
    privacy: { ko: '개인정보처리방침 보기 →', en: 'Privacy policy →', ja: '個人情報の取扱いを見る →', zh: '查看个人信息处理方针 →' },
    submit: { ko: '견적 접수하기', en: 'Send quote request', ja: '見積りを送る', zh: '提交报价请求' },
    sending: { ko: '접수 중…', en: 'Sending…', ja: '送信中…', zh: '提交中…' },

    needMod: { ko: '필요한 모듈을 하나 이상 골라 주세요.', en: 'Please pick at least one module.', ja: 'モジュールを1つ以上選んでください。', zh: '请至少选择一个模块。' },
    needDest: { ko: '어디로 가는지 적어 주세요.', en: 'Please tell us where you are going.', ja: '行き先を入力してください。', zh: '请填写目的地。' },
    needName: { ko: '성함/담당자를 적어 주세요.', en: 'Please enter a name / contact person.', ja: '氏名・担当者を入力してください。', zh: '请填写姓名·负责人。' },
    needContact: { ko: '연락처 또는 이메일을 하나 이상 적어 주세요.', en: 'Please enter a phone number or email.', ja: '電話番号またはメールを1つ以上入力してください。', zh: '请至少填写电话或邮箱。' },
    badEmail: { ko: '이메일 주소를 확인해 주세요.', en: 'Please check the email address.', ja: 'メールアドレスを確認してください。', zh: '请检查邮箱地址。' },
    needAgree: { ko: '개인정보 수집·이용 동의를 확인해 주세요.', en: 'Please tick the consent for personal data collection and use.', ja: '個人情報の収集・利用への同意にチェックを入れてください。', zh: '请勾选同意收集与使用个人信息。' },
    failTitle: { ko: '접수하지 못했습니다', en: 'Could not send your request', ja: '受付できませんでした', zh: '未能提交' },
    failSub: { ko: '통신 상태를 확인하고 다시 시도해 주세요. 적은 내용은 그대로 남아 있습니다.', en: 'Please check your connection and try again. Your entries are kept as they are.', ja: '通信状況を確認して再度お試しください。入力内容はそのまま残っています。', zh: '请检查网络后重试。填写的内容仍保留。' },

    doneTitle: { ko: '견적 요청이 접수되었습니다', en: 'Your quote request has been received', ja: '見積りのご依頼を受け付けました', zh: '报价请求已提交' },
    doneSub: { ko: '담당자가 영업시간 30분 안에 연락드립니다. 급한 문의는 070-7547-5947로 전화해 주세요.', en: 'Our team will contact you within 30 minutes during business hours. For urgent matters call 070-7547-5947.', ja: '営業時間内に30分以内に担当者よりご連絡します。お急ぎの場合は070-7547-5947までお電話ください。', zh: '负责人将在营业时间30分钟内与您联系。紧急咨询请致电 070-7547-5947。' },
    doneRef: { ko: '접수번호', en: 'Quote no.', ja: '受付番号', zh: '受理编号' },
    sumTitle: { ko: '선택 채널 · 모듈 요약', en: 'Channel & module summary', ja: 'チャンネル・モジュールの要約', zh: '渠道·模块摘要' },
    sumChannel: { ko: '채널', en: 'Channel', ja: 'チャンネル', zh: '渠道' },
    sumMods: { ko: '모듈', en: 'Modules', ja: 'モジュール', zh: '模块' },
    sumOwn: { ko: '자체 숙소', en: 'Own hotel', ja: '自前宿泊', zh: '自有住宿' },
    sumEvent: { ko: '행사', en: 'Event', ja: 'イベント', zh: '活动' },
    sumDest: { ko: '목적지', en: 'Destination', ja: '目的地', zh: '目的地' },
    sumWhen: { ko: '일정', en: 'Schedule', ja: '日程', zh: '行程' },
    sumPax: { ko: '인원', en: 'People', ja: '人数', zh: '人数' },
    sumExtra: { ko: '추가 정보', en: 'Details', ja: '追加情報', zh: '补充信息' },
    yes: { ko: '예', en: 'Yes', ja: 'はい', zh: '是' },
    no: { ko: '아니오', en: 'No', ja: 'いいえ', zh: '否' },
    routeLabel: { ko: '담당 파트 라우팅', en: 'Routing to the right desk', ja: '担当パートへのルーティング', zh: '转交负责团队' },
    route_corp: { ko: '기업·출장 전담 데스크로 전달됩니다 — 항공·호텔·법인 정산 담당자가 확인합니다.', en: 'Routed to the corporate travel desk — flights, hotel and corporate billing specialists review it.', ja: '企業・出張専任デスクへ送られます — 航空・ホテル・法人精算の担当者が確認します。', zh: '已转交企业·出差专职窗口 — 机票、酒店与法人结算负责人将审阅。' },
    route_gov: { ko: '관공서·의전 데스크로 전달됩니다 — 의전 등급에 맞는 담당 파트가 확인합니다.', en: 'Routed to the public & protocol desk — the team for your protocol level reviews it.', ja: '官公庁・儀典デスクへ送られます — 儀典レベルに合う担当パートが確認します。', zh: '已转交机关·礼宾窗口 — 与礼宾级别相符的负责团队将审阅。' },
    route_teacher: { ko: '교직원·학단 전담 매니저에게 전달됩니다 — 연수·학단 담당자가 확인합니다.', en: 'Routed to the teacher & school desk — the training and school-trip manager reviews it.', ja: '教職員・学団専任マネージャーへ送られます — 研修・学団の担当者が確認します。', zh: '已转交教职工·学生团专职经理 — 研修·学生团负责人将审阅。' },
    route_group: { ko: '단체·특수단체 전담 매니저에게 전달됩니다 — 선택한 모듈 파트가 확인합니다.', en: 'Routed to the group travel desk — the team for your chosen modules reviews it.', ja: '団体・特別団体専任マネージャーへ送られます — 選択したモジュールの担当パートが確認します。', zh: '已转交团体·特殊团体专职经理 — 所选模块的负责团队将审阅。' },
    copyBtn: { ko: '요약 복사', en: 'Copy summary', ja: '要約をコピー', zh: '复制摘要' },
    copied: { ko: '요약을 복사했어요', en: 'Summary copied', ja: '要約をコピーしました', zh: '已复制摘要' },
    newBtn: { ko: '새 견적 작성', en: 'New quote', ja: '新しく見積もる', zh: '重新填写' },
    closeBtn: { ko: '닫기', en: 'Close', ja: '閉じる', zh: '关闭' },
    est: { ko: '30초', en: '30 sec', ja: '30秒', zh: '30秒' },

    /* ✨ AI 자동 채우기 + 파일 올리기 (기존 단체·맞춤 문의 알짜 기능 이관) */
    aiTitle: { ko: 'AI로 단체 견적·요청사항 자동 채우기', en: 'Fill the group quote with AI', ja: 'AIで団体見積・ご要望を自動入力', zh: '用AI自动填写团体报价与要求' },
    aiSub: { ko: '짧은 메모나 카톡 문구를 넣고 눌러 보세요 — 아래 칸을 자동으로 채워 드려요.', en: 'Paste a short note or Kakao message and tap — the fields below are filled in for you.', ja: '短いメモやカカオトークの文面を入れて押してください — 下の項目を自動で入力します。', zh: '贴一段简短备忘或Kakao消息再点击 — 自动填好下方各项。' },
    aiPh: { ko: '예: 내년 3월 회사 워크숍 40명 다낭 3박4일 5성급 골프 포함', en: 'e.g. Mar 2027 company workshop, 40 people, Da Nang 3 nights 4 days, 5-star, golf included', ja: '例：来年3月 会社研修 40名 ダナン3泊4日 5つ星 ゴルフ付き', zh: '例：明年3月公司研讨会40人 岘港3晚4天 五星级 含高尔夫' },
    aiGo: { ko: '✨ AI로 자동 채우기', en: '✨ Fill with AI', ja: '✨ AIで自動入力', zh: '✨ 用AI自动填写' },
    aiBusy: { ko: 'AI가 조건을 정리하고 있어요…', en: 'AI is organising your details…', ja: 'AIが条件を整理しています…', zh: 'AI正在整理条件…' },
    aiEmpty: { ko: '메모를 먼저 적어 주세요. 예: 5월 가족모임 12명 제주 2박3일 4성급', en: 'Please write a memo first. e.g. May family trip, 12 people, Jeju 2 nights 3 days, 4-star', ja: '先にメモを入力してください。例：5月 家族旅行 12名 済州2泊3日 4つ星', zh: '请先写一段备忘。例：5月家庭旅行12人 济州2晚3天 四星级' },
    aiDone: { ko: '칸을 채웠어요. 내용을 확인하고 필요한 부분만 고쳐 주세요.', en: 'Fields filled. Check them and edit anything you need.', ja: '項目を入力しました。内容を確認し、必要な部分だけ直してください。', zh: '已填好各项。请核对并按需修改。' },
    aiFail: { ko: 'AI 연결이 잠시 지연되어 내장 분석으로 채웠어요.', en: 'AI was slow to respond, so we filled it with the built-in parser.', ja: 'AIの応答が遅れたため、内蔵の解析で入力しました。', zh: 'AI响应较慢，已用内置解析填写。' },
    aiBadge: { ko: 'AI 분석', en: 'AI analysis', ja: 'AI分析', zh: 'AI分析' },
    aiLocalBadge: { ko: '간편 분석', en: 'Quick parse', ja: '簡易解析', zh: '简易解析' },
    fileBtn: { ko: '📎 일정표·견적 파일 올리기', en: '📎 Attach itinerary / quote file', ja: '📎 日程表・見積ファイルを添付', zh: '📎 上传日程表·报价文件' },
    fileSub: { ko: 'PDF · 엑셀 · 워드 · 이미지 · TXT', en: 'PDF · Excel · Word · image · TXT', ja: 'PDF・Excel・Word・画像・TXT', zh: 'PDF·Excel·Word·图片·TXT' },
    fileHint: { ko: '파일을 올리면 내용을 읽어 위 메모를 채우고 ✨ AI 자동 채우기를 바로 실행해요. 문의에는 파일 이름과 요약만 기록돼요.', en: 'When you attach a file we read it, fill the memo above and run ✨ AI fill straight away. Only the file name and a summary are recorded on the inquiry.', ja: 'ファイルを添付すると内容を読んで上のメモに入力し、✨ AI自動入力をすぐ実行します。問い合わせにはファイル名と要約だけが記録されます。', zh: '上传文件后会读取内容填入上方备忘，并立即执行✨AI自动填写。咨询中仅记录文件名和摘要。' },
    fileReading: { ko: '파일을 읽는 중…', en: 'Reading the file…', ja: 'ファイルを読み込み中…', zh: '正在读取文件…' },
    fileDone: { ko: '{n}자 추출 완료 — AI 자동 채우기를 시작합니다…', en: '{n} characters extracted — starting AI fill…', ja: '{n}字を抽出しました — AI自動入力を開始します…', zh: '已提取{n}字 — 开始AI自动填写…' },
    fileErr: { ko: '파일에서 글자를 찾지 못했어요 — 내용을 위 메모에 직접 적어 주세요.', en: 'No text found in the file — please type the details in the memo above.', ja: 'ファイルから文字を 찾れませんでした — 内容を上のメモに直接入力してください。', zh: '未在文件中找到文字 — 请将内容直接填在上方备忘中。' },
    fileBig: { ko: '파일이 너무 커요({n}MB) — 20MB 이하 파일로 올려 주세요.', en: 'The file is too large ({n}MB) — please attach one under 20MB.', ja: 'ファイルが大きすぎます（{n}MB）— 20MB以下のファイルを添付してください。', zh: '文件过大（{n}MB）— 请上传20MB以下的文件。' },
    fileNoText: { ko: '본문 미추출', en: 'no text', ja: '本文未抽出', zh: '未提取正文' },
    fileBadExt: { ko: '이 파일 형식은 자동으로 읽을 수 없어요 — PDF·Excel·Word(.docx)·텍스트·이미지를 올려 주세요.', en: 'This file type cannot be read automatically — attach PDF, Excel, Word (.docx), text or an image.', ja: 'この形式は自動で読めません — PDF・Excel・Word(.docx)・テキスト・画像を添付してください。', zh: '无法自动读取此格式 — 请上传PDF、Excel、Word(.docx)、文本或图片。' },

    /* 🗺 지역 칩 · 접수 안내 미리보기 · 추천 상품 */
    rrOpen: { ko: '지역·도시 칩으로 고르기', en: 'Pick by region / city chips', ja: '地域・都市のチップで選ぶ', zh: '用地区·城市标签选择' },
    rrChange: { ko: '지역 변경', en: 'Change region', ja: '地域を変更', zh: '更换地区' },
    rrRemark: { ko: '접수 안내 미리보기 — 현지 시각 · 예상 첫 견적 · 최대 24시간 마감', en: 'Preview — local time · first quote estimate · max 24h deadline', ja: '受付案内プレビュー — 現地時刻・初回見積予定・最大24時間期限', zh: '受理提示预览 — 当地时间·预计首次报价·最长24小时截止' },
    recTitle: { ko: '이 지역 추천 상품', en: 'Recommended tours for this area', ja: 'この地域のおすすめ商品', zh: '该地区推荐商品' },
    recSub: { ko: '담기를 누르면 조건에 들어가요', en: 'Tap Add to put it in your conditions', ja: '「追加」を押すと条件に入ります', zh: '点“加入”即可加入条件' },
    recPick: { ko: '담기', en: 'Add', ja: '追加', zh: '加入' },
    recPicked: { ko: '담김 ✓', en: 'Added ✓', ja: '追加済み ✓', zh: '已加入 ✓' },
    recNone: { ko: '이 지역에 등록된 상품이 아직 없어요. 문의를 남기면 담당자가 맞춰 드려요.', en: 'No tour is listed for this area yet. Leave an inquiry and our team will tailor one.', ja: 'この地域に登録された商品はまだありません。お問い合わせをいただければ担当者が組み立てます。', zh: '该地区暂时没有已上架商品。留下咨询后，负责人会为您定制。' },
    pickedToast: { ko: '조건에 담았어요', en: 'Added to your conditions', ja: '条件に追加しました', zh: '已加入条件' },
    sumPicked: { ko: '관심 상품', en: 'Interested tour', ja: '関心商品', zh: '意向商品' },
    sumType: { ko: '행사 유형', en: 'Event type', ja: 'イベント種別', zh: '活动类型' },
    sumRegion: { ko: '지역', en: 'Region', ja: '地域', zh: '地区' },
    t_workshop: { ko: '워크숍·기업 연수', en: 'Workshop', ja: '研修・ワークショップ', zh: '研讨会·培训' },
    t_incentive: { ko: '인센티브·포상여행', en: 'Incentive trip', ja: 'インセンティブ旅行', zh: '奖励旅游' },
    t_golf: { ko: '골프 투어', en: 'Golf tour', ja: 'ゴルフツアー', zh: '高尔夫旅行' },
    t_family: { ko: '가족·소그룹', en: 'Family · small group', ja: '家族・小グループ', zh: '家庭·小团体' },
    t_student: { ko: '학생단체·수학여행', en: 'Student group', ja: '学生団体・修学旅行', zh: '学生团体·修学旅行' },
    t_school: { ko: '학단·교육여행', en: 'School & study trip', ja: '修学・教育旅行', zh: '学生团·教育旅行' },
    t_honeymoon: { ko: '허니문', en: 'Honeymoon', ja: 'ハネムーン', zh: '蜜月旅行' },
    t_pilgrimage: { ko: '성지순례·종교단체', en: 'Pilgrimage', ja: '巡礼・宗教団体', zh: '朝圣·宗教团体' },
    t_corporate: { ko: '법인·단체 행사', en: 'Corporate · group event', ja: '法人・団体行事', zh: '法人·团体活动' },
    t_other: { ko: '기타', en: 'Other', ja: 'その他', zh: '其他' },
    x_golf: { ko: '골프', en: 'Golf', ja: 'ゴルフ', zh: '高尔夫' },
    x_bus: { ko: '전세버스·차량', en: 'Coach', ja: '貸切バス・車両', zh: '包车·车辆' },
    x_meeting: { ko: '회의실·연회장', en: 'Meeting room', ja: '会議室・宴会場', zh: '会议室·宴会厅' },
    x_meal: { ko: '식사·연회', en: 'Meals · banquet', ja: '食事・宴会', zh: '餐饮·宴会' },
    x_noshop: { ko: '노쇼핑', en: 'No shopping', ja: 'ショッピングなし', zh: '无购物' },
    x_guide: { ko: '한국어 가이드', en: 'Korean-speaking guide', ja: '韓国語ガイド', zh: '韩语导游' },
    x_pickup: { ko: '공항 픽업', en: 'Airport pickup', ja: '空港送迎', zh: '机场接送' },
    x_spa: { ko: '스파·마사지', en: 'Spa · massage', ja: 'スパ・マッサージ', zh: '水疗·按摩' },
    x_show: { ko: '공연·체험', en: 'Show · experience', ja: '公演・体験', zh: '演出·体验' },
    x_ski: { ko: '스키', en: 'Ski', ja: 'スキー', zh: '滑雪' },
    x_insurance: { ko: '여행자보험', en: 'Travel insurance', ja: '旅行保険', zh: '旅行保险' },
    budgetLb: { ko: '예산', en: 'Budget', ja: '予算', zh: '预算' },
    hotelLb: { ko: '숙소 등급', en: 'Hotel class', ja: '宿泊クラス', zh: '住宿等级' },
    requestLb: { ko: '요청', en: 'Requests', ja: 'ご要望', zh: '要求' },
    aiSummaryLb: { ko: 'AI 정리', en: 'AI summary', ja: 'AI要約', zh: 'AI整理' },

    /* 📋 내 견적서 · 수정·재요청 루프 (v1 → v2 → v3) */
    myQuotes: { ko: '내 견적서', en: 'My quotes', ja: 'マイ見積書', zh: '我的报价单' },
    myTitle: { ko: '내 견적서', en: 'My quotes', ja: 'マイ見積書', zh: '我的报价单' },
    mySub: { ko: '보낸 견적을 다시 보고, 고쳐서 다시 요청할 수 있어요.', en: 'Review what you sent, edit it and request again.', ja: '送った見積を確認し、直して再度依頼できます。', zh: '可以查看已提交的报价，修改后再次请求。' },
    myEmpty: { ko: '아직 보낸 견적이 없어요. 견적을 접수하면 여기에 보관됩니다.', en: 'No quotes sent yet. Once you send one it will be kept here.', ja: 'まだ送った見積はありません。受付するとここに保存されます。', zh: '还没有提交过报价。提交后会保存在这里。' },
    myEdit: { ko: '✏️ 수정하기', en: '✏️ Edit', ja: '✏️ 修正', zh: '✏️ 修改' },
    myView: { ko: '견적 다시 보기', en: 'View quote', ja: '見積をもう一度見る', zh: '再次查看报价' },
    myBack: { ko: '← 돌아가기', en: '← Back', ja: '← 戻る', zh: '← 返回' },
    editBanner: { ko: '수정 중', en: 'Editing', ja: '修正中', zh: '修改中' },
    editSave: { ko: '수정 저장 · 재요청하기', en: 'Save changes · request again', ja: '修正保存・再依頼', zh: '保存修改·再次请求' },
    editSaving: { ko: '재요청 중…', en: 'Re-sending…', ja: '再送信中…', zh: '重新提交中…' },
    diffTitle: { ko: '변경 내역 요약', en: 'What changed', ja: '変更内容の要約', zh: '变更内容摘要' },
    diffNone: { ko: '변경 없음 — 같은 조건으로 다시 요청했습니다.', en: 'No changes — requested again with the same conditions.', ja: '変更なし — 同じ条件で再依頼しました。', zh: '无变更 — 已以相同条件再次请求。' },
    diffChannel: { ko: '채널', en: 'Channel', ja: 'チャンネル', zh: '渠道' },
    diffAdd: { ko: '모듈 추가', en: 'Modules added', ja: 'モジュール追加', zh: '添加模块' },
    diffRemove: { ko: '모듈 제외', en: 'Modules removed', ja: 'モジュール除外', zh: '移除模块' },
    diffChanged: { ko: '변경', en: 'changed', ja: '変更', zh: '已修改' },
    diffFromTo: { ko: '→', en: '→', ja: '→', zh: '→' },
    diffRev: { ko: '수정 버전', en: 'Revision', ja: '修正版', zh: '修改版本' },
    vWord: { ko: '버전', en: 'version', ja: '版', zh: '版本' },
    resendLabel: { ko: '재요청', en: 'Re-request', ja: '再依頼', zh: '再次请求' },
    reqLine: { ko: '수정 요청 사유', en: 'Reason for change', ja: '修正依頼の理由', zh: '修改原因' },

    /* 🔐 내 견적서 전용 링크 · 접수번호 + 연락처 끝 4자리 조회 (v200) */
    lkTitle: { ko: '내 견적서 불러오기', en: 'Load my quote', ja: 'マイ見積書を読み込む', zh: '加载我的报价单' },
    lkKick: { ko: 'MEMBERS TOUR · MY QUOTE', en: 'MEMBERS TOUR · MY QUOTE', ja: 'MEMBERS TOUR · MY QUOTE', zh: 'MEMBERS TOUR · MY QUOTE' },
    lkSub: { ko: '접수번호와 연락처 끝 4자리를 넣으면 다른 기기에서도 내 견적서를 불러와 ✏️ 수정하고 다시 요청할 수 있어요.', en: 'Enter your quote no. and the last 4 digits of your phone to load your quote on another device, edit it and request again.', ja: '受付番号と電話番号の下4桁を入力すると、ほかの端末でもマイ見積書を読み込んで編集・再依頼できます。', zh: '输入受理编号和联系电话后4位，即可在其他设备加载您的报价单，修改后再次提交。' },
    lkCardTitle: { ko: '다른 기기에서 접수번호로 불러오기', en: 'Load by quote no. from another device', ja: '別の端末で受付番号から読み込む', zh: '在其他设备用受理编号加载' },
    lkCardSub: { ko: '카톡·메일로 받은 접수번호와 연락처 끝 4자리를 넣어 주세요.', en: 'Enter the quote no. you received and the last 4 digits of your phone.', ja: 'カカオ・メールで受け取った受付番号と電話番号の下4桁を入力してください。', zh: '请输入收到的受理编号与联系电话后4位。' },
    lkCode: { ko: '접수번호', en: 'Quote no.', ja: '受付番号', zh: '受理编号' },
    lkCodePh: { ko: 'Q-TCHR-261231-XXXX', en: 'Q-TCHR-261231-XXXX', ja: 'Q-TCHR-261231-XXXX', zh: 'Q-TCHR-261231-XXXX' },
    lkLast4: { ko: '연락처 끝 4자리', en: 'Last 4 digits of phone', ja: '電話番号の下4桁', zh: '联系电话后4位' },
    lkLast4Ph: { ko: '예: 1234', en: 'e.g. 1234', ja: '例：1234', zh: '例：1234' },
    lkGo: { ko: '불러오기', en: 'Load', ja: '読み込む', zh: '加载' },
    lkBusy: { ko: '불러오는 중…', en: 'Loading…', ja: '読み込み中…', zh: '加载中…' },
    lkBadInput: { ko: '접수번호와 연락처 끝 4자리를 확인해 주세요.', en: 'Please check the quote no. and the last 4 digits.', ja: '受付番号と電話番号の下4桁を確認してください。', zh: '请检查受理编号和联系电话后4位。' },
    lkNotFound: { ko: '일치하는 견적서를 찾지 못했거나 서버 조회 준비 중입니다.', en: 'We could not find a matching quote, or quote lookup is being prepared on the server.', ja: '一致する見積書が見つからないか、サーバーの照会準備中です。', zh: '未找到匹配的报价单，或服务器查询功能正在准备中。' },
    lkOk: { ko: '견적서를 불러왔어요.', en: 'Quote loaded.', ja: '見積書を読み込みました。', zh: '已加载报价单。' },
    lkDetailTitle: { ko: '불러온 내 견적서', en: 'My loaded quote', ja: '読み込んだマイ見積書', zh: '已加载的我的报价单' },
    lkDetailSub: { ko: '최신 수정본을 불러왔어요. ✏️ 수정하기를 누르면 같은 접수번호로 다음 버전을 요청합니다.', en: 'The latest revision is loaded. Tap ✏️ Edit to request the next version with the same quote no.', ja: '最新の修正版を読み込みました。✏️ 修正を押すと同じ受付番号で次の版を依頼します。', zh: '已加载最新修订版。点 ✏️ 修改即可用同一受理编号提交下一版本。' },
    lkAnother: { ko: '다른 접수번호로 불러오기', en: 'Load another quote no.', ja: '別の受付番号で読み込む', zh: '用其他受理编号加载' },
    lkLoadOk: { ko: '불러온 견적', en: 'Loaded quote', ja: '読み込んだ見積', zh: '已加载的报价单' },
    lkLinkLb: { ko: '내 예약에서 확인 · 수정하기', en: 'View & edit in My bookings', ja: 'マイ予約で確認・修正', zh: '在我的预约中查看·修改' },
    lkCopyLink: { ko: '🔗 전용 링크 복사', en: '🔗 Copy link', ja: '🔗 専用リンクをコピー', zh: '🔗 复制专属链接' },
    lkLinkCopied: { ko: '전용 링크를 복사했어요', en: 'Link copied', ja: '専用リンクをコピーしました', zh: '已复制专属链接' },
    lkLinkNote: { ko: '링크를 받은 사람은 접수번호와 연락처 끝 4자리를 넣어야 열립니다.', en: 'Whoever opens the link must enter the quote no. and the last 4 digits of the phone.', ja: 'リンクを開いた人は受付番号と電話番号の下4桁を入力する必要があります。', zh: '打开链接的人须输入受理编号与联系电话后4位。' },
    lkNote: { ko: '접수번호와 연락처 끝 4자리가 모두 맞아야 열립니다. 다른 사람의 견적서는 보이지 않아요.', en: 'Both the quote no. and the last 4 digits must match. Other people’s quotes are never shown.', ja: '受付番号と下4桁の両方が一致した場合のみ開きます。他人の見積書は表示されません。', zh: '受理编号与后4位都一致才能打开，不会显示他人的报价单。' },
    sumAttach: { ko: '첨부 파일', en: 'Attachment', ja: '添付ファイル', zh: '附件' },

    d_jeju: { ko: '제주', en: 'Jeju', ja: '済州', zh: '济州' },
    d_busan: { ko: '부산', en: 'Busan', ja: '釜山', zh: '釜山' },
    d_japan: { ko: '일본', en: 'Japan', ja: '日本', zh: '日本' },
    d_vietnam: { ko: '베트남', en: 'Vietnam', ja: 'ベトナム', zh: '越南' },
    d_thai: { ko: '태국', en: 'Thailand', ja: 'タイ', zh: '泰国' },
    d_china: { ko: '중국', en: 'China', ja: '中国', zh: '中国' },
    d_europe: { ko: '유럽', en: 'Europe', ja: 'ヨーロッパ', zh: '欧洲' },
    d_guam: { ko: '괌·사이판', en: 'Guam · Saipan', ja: 'グアム・サイパン', zh: '关岛·塞班' }
  };
  function t(k) { var v = T[k]; return v ? tr(v) : k; }

  /* ------------------------------------------------------------ 데이터 모델 */
  var CH_ORDER = ['corp', 'gov', 'teacher', 'group'];
  var CH = {
    corp: { prefix: 'Q-CORP', def: ['air', 'hotel'], emo: '✈️', tab: 'ch_corp', route: 'route_corp' },
    gov: { prefix: 'Q-GOV', def: ['car', 'guide'], emo: '🏛️', tab: 'ch_gov', route: 'route_gov' },
    teacher: { prefix: 'Q-TCHR', def: ['car', 'ticket', 'meal'], emo: '🎓', tab: 'ch_teacher', route: 'route_teacher' },
    group: { prefix: 'Q-GRP', def: ['air', 'hotel', 'car', 'guide'], emo: '👥', tab: 'ch_group', route: 'route_group' }
  };
  var MODS = ['air', 'hotel', 'car', 'guide', 'ticket', 'meal'];
  var MOD_EMO = { air: '✈️', hotel: '🏨', car: '🚐', guide: '🧭', ticket: '🎟️', meal: '🍽️' };
  var DEST_CHIPS = ['d_jeju', 'd_busan', 'd_japan', 'd_vietnam', 'd_thai', 'd_china', 'd_europe', 'd_guam'];
  var PAX_CHIPS = [4, 10, 20, 40, 100];
  var LEVEL_KEYS = [['normal', 'lv_normal'], ['proto', 'lv_proto'], ['vip', 'lv_vip']];
  var GTYPE_KEYS = [['', 'gt_none'], ['gen', 'gt_gen'], ['run', 'gt_run'], ['hike', 'gt_hike'], ['show', 'gt_show'], ['trot', 'gt_trot'], ['pil', 'gt_pil'], ['golf', 'gt_golf'], ['etc', 'gt_etc']];
  var HGRADE_KEYS = [['', 'hg_none'], ['3', 'hg_3'], ['4', 'hg_4'], ['5', 'hg_5'], ['resort', 'hg_resort']];

  function blankF() {
    return { dest: '', date: '', nights: '', days: '', pax: '', name: '', phone: '', email: '', memo: '', company: '', card: false, org: '', level: 'normal', school: '', gtype: '', hgrade: '' };
  }

  var S = {
    v: VERSION, open: false, busy: false, lang: 'ko', builtLang: '',
    channel: 'group', mods: {}, f: blankF(), ownHotel: false, forcedLang: false,
    source: 'tab', sourcePage: '', eventTitle: '', corpCode: '', code: '', crid: '',
    done: null, fail: null, lastPayload: null,
    view: 'form',           /* form | done | list | lookup | detail */
    lookup: { code: '', last4: '', busy: false, error: '', from: '' },
    detailCode: '',
    myQuotes: [],           /* localStorage mm_my_quotes */
    editCode: '', editRev: 0,  /* 수정 중인 기존 견적 */
    regionCode: '', rrOpen: false, rrPicker: null,
    aiBusy: false, aiType: '', aiExtras: [], aiBudget: '', aiHotel: '', attach: null,
    pick: null, _destT: 0
  };

  function defaultMods(ch) { return CH[ch].def.slice(); }
  function modsOf(ch) {
    if (!S.mods[ch]) S.mods[ch] = defaultMods(ch);
    return S.mods[ch];
  }
  function orderedMods(ch) {
    var cur = modsOf(ch);
    return MODS.filter(function (m) { return cur.indexOf(m) >= 0; });
  }
  function modLabels(ch) {
    return orderedMods(ch).map(function (m) { return t('mod_' + m); });
  }
  function chLabel(ch) { return t(CH[ch].tab); }
  function srcLabel(src) {
    var map = {
      tab: { ko: '하단 탭 · 단체견적', en: 'bottom tab · group quote', ja: '下部タブ・団体見積', zh: '底部标签·团体报价' },
      pass: { ko: 'Korea · World Pass 단체 견적 타일', en: 'Korea · World Pass group quote tile', ja: 'Korea・World Pass 団体見積タイル', zh: 'Korea·World Pass 团体报价磁贴' },
      corp: { ko: '/corp/ 기업 전용관', en: '/corp/ corporate portal', ja: '/corp/ 企業専用ページ', zh: '/corp/ 企业专用馆' },
      news: { ko: 'SL 휴먼타임즈 행사 카드', en: 'SL Human Times event card', ja: 'SL ヒューマンタイムズ イベントカード', zh: 'SL 人类时报 活动卡片' },
      teacher: { ko: '#teacher 교직원 전용관', en: '#teacher teacher portal', ja: '#teacher 教職員専用ページ', zh: '#teacher 教职工专用馆' },
      gov: { ko: '/gov/ 관공서·의전 전용창구', en: '/gov/ public & protocol desk', ja: '/gov/ 官公庁・儀典専用窓口', zh: '/gov/ 机关·礼宾专用窗口' },
      inquiry: { ko: '문의하기', en: 'inquiry form', ja: 'お問い合わせ', zh: '咨询' },
      group: { ko: '단체·맞춤 문의', en: 'group & custom inquiry', ja: '団体・カスタム相談', zh: '团体·定制咨询' }
    };
    var v = map[src] || map.group;
    return tr(v);
  }

  /* ------------------------------------------------------------ 오버레이 생성 */
  function ensureOverlay() {
    var ov = $('uqOverlay');
    if (ov) return ov;
    ov = document.createElement('div');
    ov.id = 'uqOverlay';
    ov.className = 'uq-overlay';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.setAttribute('aria-labelledby', 'uqH1');
    ov.setAttribute('aria-hidden', 'true');
    ov.innerHTML =
      '<div class="uq-top">' +
        '<div class="uq-top-l"><span class="uq-top-star" aria-hidden="true">✦</span><b data-uq-t="brand"></b><small>MEMBERS TOUR</small></div>' +
        '<div class="uq-top-r">' +
          '<button type="button" class="uq-mybtn" data-uq-my><span aria-hidden="true">📋</span> <span data-uq-t="myQuotes"></span><em id="uqMyCnt" hidden>0</em></button>' +
          '<button type="button" class="uq-close" data-uq-close aria-label="Close"><span aria-hidden="true">✕</span></button>' +
        '</div>' +
      '</div>' +
      '<div class="uq-scroll" id="uqScroll"><div class="uq-wrap" id="uqContent"></div></div>' +
      '<div class="uq-toast" id="uqToast" role="status" aria-live="polite"></div>';
    document.body.appendChild(ov);
    ov.addEventListener('click', onClick);
    ov.addEventListener('input', onInput);
    ov.addEventListener('change', onChange);
    ov.addEventListener('submit', onSubmit);
    ov.addEventListener('toggle', function (e) { if (e.target && e.target.id === 'uqAi') S.aiOpen = !!e.target.open; }, true);
    document.addEventListener('keydown', function (e) {
      if (!S.open) return;
      if (e.key === 'Escape' || e.key === 'Esc' || e.keyCode === 27) {
        try { e.preventDefault(); e.stopPropagation(); } catch (e0) { }
        close();
      }
    }, true);
    return ov;
  }

  /* ------------------------------------------------------------ 아트 */
  function tabHTML() {
    return CH_ORDER.map(function (ch) {
      var on = S.channel === ch;
      return '<button type="button" class="uq-tab' + (on ? ' on' : '') + '" role="tab" aria-selected="' + (on ? 'true' : 'false') + '" data-uq-tab="' + ch + '">' +
        '<span class="uq-tab-e" aria-hidden="true">' + CH[ch].emo + '</span><span class="uq-tab-t">' + esc(chLabel(ch)) + '</span></button>';
    }).join('');
  }
  function modsHTML() {
    var cur = orderedMods(S.channel), own = (S.channel === 'teacher' && S.ownHotel);
    return MODS.map(function (m) {
      var on = cur.indexOf(m) >= 0;
      var blocked = own && m === 'hotel';
      if (blocked) on = false;
      return '<button type="button" class="uq-chip' + (on ? ' on' : '') + (blocked ? ' off' : '') + '" role="button" aria-pressed="' + (on ? 'true' : 'false') + '"' +
        (blocked ? ' aria-disabled="true"' : '') + ' data-uq-mod="' + m + '">' +
        '<span class="uq-chip-e" aria-hidden="true">' + MOD_EMO[m] + '</span>' +
        '<span class="uq-chip-t">' + esc(t('mod_' + m)) + '</span>' +
        (blocked ? '<em class="uq-chip-sub">' + esc(t('ownChip')) + '</em>' : '<span class="uq-chip-ck" aria-hidden="true">✓</span>') + '</button>';
    }).join('');
  }
  function ownBadgeHTML() {
    if (!(S.channel === 'teacher' && S.ownHotel)) return '';
    return '🏨 ' + esc(t('ownBadge'));
  }
  function extraHTML() {
    var f = S.f, ch = S.channel;
    if (ch === 'corp') {
      return '<label class="uq-fld"><span>' + esc(t('f_company')) + '</span>' +
        '<input class="uq-input" type="text" maxlength="60" data-uq-f="company" value="' + esc(f.company) + '" placeholder="' + esc(t('ph_company')) + '"></label>' +
        '<label class="uq-ck uq-ck-card"><input type="checkbox" data-uq-f="card"' + (f.card ? ' checked' : '') + '><span class="uq-ck-box" aria-hidden="true"></span>' +
        '<span class="uq-ck-tx">💳 ' + esc(t('c_card')) + '</span></label>';
    }
    if (ch === 'gov') {
      var opts = LEVEL_KEYS.map(function (x) {
        return '<option value="' + x[0] + '"' + (f.level === x[0] ? ' selected' : '') + '>' + esc(t(x[1])) + '</option>';
      }).join('');
      return '<label class="uq-fld"><span>' + esc(t('f_org')) + '</span>' +
        '<input class="uq-input" type="text" maxlength="80" data-uq-f="org" value="' + esc(f.org) + '" placeholder="' + esc(t('ph_org')) + '"></label>' +
        '<label class="uq-fld"><span>' + esc(t('f_level')) + '</span>' +
        '<select class="uq-input uq-select" data-uq-f="level">' + opts + '</select></label>';
    }
    if (ch === 'teacher') {
      return '<label class="uq-fld"><span>' + esc(t('f_school')) + '</span>' +
        '<input class="uq-input" type="text" maxlength="80" data-uq-f="school" value="' + esc(f.school) + '" placeholder="' + esc(t('ph_school')) + '"></label>' +
        '<label class="uq-ck uq-ck-own"><input type="checkbox" data-uq-own' + (S.ownHotel ? ' checked' : '') + '><span class="uq-ck-box" aria-hidden="true"></span>' +
        '<span class="uq-ck-tx"><b>🏨 ' + esc(t('c_own')) + '</b><small>' + esc(t('ownHint')) + '</small></span></label>';
    }
    var gt = GTYPE_KEYS.map(function (x) {
      return '<option value="' + x[0] + '"' + (f.gtype === x[0] ? ' selected' : '') + '>' + esc(t(x[1])) + '</option>';
    }).join('');
    var hg = HGRADE_KEYS.map(function (x) {
      return '<option value="' + x[0] + '"' + (f.hgrade === x[0] ? ' selected' : '') + '>' + esc(t(x[1])) + '</option>';
    }).join('');
    return '<label class="uq-fld"><span>' + esc(t('f_gtype')) + '</span>' +
      '<select class="uq-input uq-select" data-uq-f="gtype">' + gt + '</select></label>' +
      '<label class="uq-fld"><span>' + esc(t('f_hgrade')) + '</span>' +
      '<select class="uq-input uq-select" data-uq-f="hgrade">' + hg + '</select></label>';
  }

  /* ================================================================
     🗺 지역 별칭(한자음·옛지명) · RRV2 연동 · 접수 안내 미리보기 · 추천 상품
     ✨ AI 자동 채우기 + 파일 추출(기존 단체·맞춤 문의의 알짜 기능 이관)
     📋 내 견적서(localStorage mm_my_quotes) · 수정·재요청(v1→v2→v3)
     ================================================================ */
  var UQ_ALIAS = [
    ['칭다오', 'neasia/cn/qingdao'], ['청도', 'neasia/cn/qingdao'], ['칭다오시', 'neasia/cn/qingdao'],
    ['베이징', 'neasia/cn/beijing'], ['북경', 'neasia/cn/beijing'], ['peking', 'neasia/cn/beijing'],
    ['상하이', 'neasia/cn/shanghai'], ['상해', 'neasia/cn/shanghai'],
    ['다롄', 'neasia/cn/dalian'], ['대련', 'neasia/cn/dalian'],
    ['샤먼', 'neasia/cn/xiamen'], ['하문', 'neasia/cn/xiamen'],
    ['시안', 'neasia/cn/xian'], ['서안', 'neasia/cn/xian'],
    ['청두', 'neasia/cn/chengdu'], ['성도', 'neasia/cn/chengdu'],
    ['충칭', 'neasia/cn/chongqing'], ['중경', 'neasia/cn/chongqing'],
    ['항저우', 'neasia/cn/hangzhou'], ['항주', 'neasia/cn/hangzhou'],
    ['쑤저우', 'neasia/cn/suzhou'], ['소주', 'neasia/cn/suzhou'], ['수주', 'neasia/cn/suzhou'],
    ['난징', 'neasia/cn/nanjing'], ['남경', 'neasia/cn/nanjing'],
    ['톈진', 'neasia/cn/tianjin'], ['천진', 'neasia/cn/tianjin'],
    ['장자제', 'neasia/cn/zhangjiajie'], ['장가계', 'neasia/cn/zhangjiajie'],
    ['하이커우', 'neasia/cn/haikou'], ['해구', 'neasia/cn/haikou'],
    ['싼야', 'neasia/cn/sanya'], ['삼아', 'neasia/cn/sanya'],
    ['구이린', 'neasia/cn/guilin'], ['계림', 'neasia/cn/guilin'],
    ['구이저우', 'neasia/cn/guizhou'], ['구이양', 'neasia/cn/guizhou'], ['귀양', 'neasia/cn/guizhou'], ['귀주', 'neasia/cn/guizhou'],
    ['광저우', 'neasia/cn/guangzhou'], ['광주', 'neasia/cn/guangzhou'],
    ['선전', 'neasia/cn/shenzhen'], ['하얼빈', 'neasia/cn/harbin'],
    ['쿤밍', 'neasia/cn/kunming'], ['곤명', 'neasia/cn/kunming'],
    ['리장', 'neasia/cn/lijiang'], ['여강', 'neasia/cn/lijiang'],
    ['우이산', 'neasia/cn/wuyishan'], ['무이산', 'neasia/cn/wuyishan'],
    ['정저우', 'neasia/cn/zhengzhou'], ['정주', 'neasia/cn/zhengzhou'],
    ['우한', 'neasia/cn/wuhan'], ['무한', 'neasia/cn/wuhan'],
    ['창사', 'neasia/cn/changsha'], ['장사', 'neasia/cn/changsha'],
    ['푸저우', 'neasia/cn/fuzhou'], ['복주', 'neasia/cn/fuzhou'],
    ['선양', 'neasia/cn/shenyang'], ['심양', 'neasia/cn/shenyang'],
    ['지난', 'neasia/cn/jinan'], ['제남', 'neasia/cn/jinan'],
    ['양저우', 'neasia/cn/yangzhou'], ['양주', 'neasia/cn/yangzhou'],
    ['징더전', 'neasia/cn/jingdezhen'], ['경덕진', 'neasia/cn/jingdezhen'],
    ['황산시', 'neasia/cn/huangshan'], ['황산', 'neasia/cn/huangshan']
  ];
  var UQ_TYPES = ['workshop', 'incentive', 'golf', 'family', 'student', 'school', 'honeymoon', 'pilgrimage', 'corporate', 'other'];
  var UQ_EXTRAS = ['golf', 'bus', 'meeting', 'meal', 'noshop', 'guide', 'pickup', 'spa', 'show', 'ski', 'insurance'];
  var UQ_GW = 'https://genie-api.memberstourair.workers.dev';
  var UQ_LIB = {
    pdf: '/vendor/pdf.min.js?v=20261219a', pdfWorker: '/vendor/pdf.worker.min.js?v=20261219a',
    xlsx: '/vendor/xlsx.full.min.js?v=20261219a', mammoth: '/vendor/mammoth.browser.min.js?v=20261219a'
  };
  var UQ_LIB_P = {};
  var UQ_REGION_PRODUCTS = {
    'neasia/kr': ['korea', 'jeju'], 'neasia/jp': ['japan'], 'neasia/cn': ['china'], 'neasia/tw': ['taiwan'],
    'neasia/hk': ['china', 'hongkong'], 'neasia/mo': ['china', 'macau'], 'sea/vn': ['vietnam'], 'sea/th': ['thailand'],
    'sea/ph': ['philippines'], 'sea/my': ['malaysia'], 'sea/id': ['indonesia'], 'sea/sg': ['singapore'], 'sea/kh': ['cambodia'],
    'eu': ['europe'], 'namerica': ['america', 'usa'], 'latam': ['america', 'latam'], 'oceania': ['oceania'], 'af': ['africa']
  };

  /* ---------------------------------------------------------------- 지역 코드 해석 */
  function uqRR() { return window.RRV2 || null; }
  function uqRRNode(code) { var R = uqRR(); return (R && R.BY && R.BY[code]) || null; }
  function rrvLang() { return (S.lang === 'ja' || S.lang === 'zh') ? S.lang : (S.lang === 'en' ? 'en' : 'ko'); }
  function rrTypeForRemark() { var ty = S.aiType || ''; return (ty === 'workshop' || ty === 'incentive' || ty === 'corporate') ? 'incentive' : 'package'; }
  function uqCodeCanon(code) { var R = uqRR(); try { return (R && R.label) ? R.label(code, S.lang) : ''; } catch (e) { return ''; } }
  function uqCodePath(code) { var R = uqRR(); try { return (R && R.pathLabel) ? R.pathLabel(code, S.lang) : ''; } catch (e) { return ''; } }
  function uqCodePathKo(code) { var R = uqRR(); try { return (R && R.pathLabel) ? R.pathLabel(code, 'ko') : ''; } catch (e) { return ''; } }
  function uqAliasTokenMatch(text) {
    var toks = String(text || '').split(/[\s,·\/()~\-]+/).filter(Boolean);
    for (var i = 0; i < toks.length; i++) {
      var tk = toks[i].toLowerCase(); if (tk.length < 2) continue;
      for (var j = 0; j < UQ_ALIAS.length; j++) {
        var a = UQ_ALIAS[j][0].toLowerCase();
        if (tk === a || tk.indexOf(a) === 0) return UQ_ALIAS[j][1];
      }
    }
    return '';
  }
  function uqAliasExact(text) {
    var tk = String(text || '').trim().toLowerCase(); if (!tk) return '';
    var hit = '';
    for (var i = 0; i < UQ_ALIAS.length; i++) if (UQ_ALIAS[i][0].toLowerCase() === tk) hit = UQ_ALIAS[i][1];
    return hit;
  }
  /* 텍스트에서 지역 코드 찾기 — ① 별칭 표(한자음·옛지명) ② RRV2 검색(이름·키워드·영문·초성)
     strict: 검색 결과의 정식 이름이 글자에 들어 있을 때만 채택 (긴 자유문장 오매칭 방지) */
  function uqResolveCode(text, strict) {
    var s = String(text || '').trim();
    if (!s) return '';
    var aCode = uqAliasTokenMatch(s);
    if (aCode && uqRRNode(aCode)) return aCode;
    var aExact = uqAliasExact(s);
    if (aExact && uqRRNode(aExact)) return aExact;
    var R = uqRR(); if (!R || !R.search) return '';
    var list = [];
    try { list = R.search(s, 10) || []; } catch (e0) { list = []; }
    var city = '', country = '', any = '';
    for (var i = 0; i < list.length; i++) {
      var n = list[i]; var nk = String(n.name_ko || ''), ne = String(n.name_en || '');
      var ok = !strict || (nk && s.indexOf(nk) >= 0) || (ne && s.toLowerCase().indexOf(ne.toLowerCase()) >= 0);
      if (!ok) continue;
      if (!any) any = n.code;
      if (n.level === 3 && !city) city = n.code;
      if (n.level === 2 && !country) country = n.code;
    }
    return city || country || any || '';
  }
  /* 목적지 입력값 → 지역 코드 반영 (한자음 등 별칭이면 정식 이름으로 정규화) */
  function uqOnDestText(text) {
    text = trim(text);
    if (!text) { if (S.regionCode) { S.regionCode = ''; paintRegion(); } return; }
    var code = uqResolveCode(text, true);
    if (!code) { if (S.regionCode) { S.regionCode = ''; paintRegion(); } return; }
    S.regionCode = code;
    var canon = uqCodeCanon(code);
    if (canon && uqAliasExact(text) && text !== canon) {
      S.f.dest = canon;
      var el = document.querySelector('#uqOverlay [data-uq-f="dest"]');
      if (el) el.value = canon;
    }
    paintRegion();
  }
  function uqSetRegionCode(code, setDest) {
    S.regionCode = code || '';
    if (code && setDest !== false) {
      var canon = uqCodeCanon(code);
      if (canon) { S.f.dest = canon; var el = document.querySelector('#uqOverlay [data-uq-f="dest"]'); if (el) el.value = canon; }
    }
    if (code) S.rrOpen = false;
    paintRegion();
  }

  /* ---------------------------------------------------------------- RRV2 3단 피커 (접기/펼치기) */
  function mountRRV() {
    var host = $('uqRR');
    if (!host || !window.RRV2 || S.rrPicker) return;
    try {
      S.rrPicker = window.RRV2.mount(host, {
        lang: rrvLang(), showTiming: false, type: rrTypeForRemark(),
        onChange: function (node) {
          var code = node ? node.code : '';
          if (!code) { S.regionCode = ''; S.rrOpen = true; paintRegion(); return; }
          S.regionCode = code;
          /* 1·2단계(대륙·국가)를 누르면 피커를 열어 둔 채로 하위 칩을 계속 고를 수 있게, 도시(3단계)를 고르면 접는다 */
          var lvl = node.level || String(code).split('/').length;
          S.rrOpen = lvl < 3;
          var lb = uqCodeCanon(code);
          if (lb) { S.f.dest = lb; var el = document.querySelector('#uqOverlay [data-uq-f="dest"]'); if (el) el.value = lb; }
          paintRegion();
        }
      });
    } catch (e0) { S.rrPicker = null; }
  }
  function paintRegion() {
    var sel = $('uqRrSel'), path = $('uqRrPath'), op = $('uqRrOpen'), wrap = $('uqRrWrap'), rem = $('uqRemark');
    if (!sel) { paintRecs(); return; }
    var code = S.regionCode || '';
    sel.hidden = !code;
    if (path) path.textContent = code ? uqCodePath(code) : '';
    if (op) op.hidden = !!code || !!S.rrOpen;
    if (wrap) wrap.hidden = !S.rrOpen;
    if (S.rrOpen) {
      mountRRV();
      if (S.rrPicker) { try { S.rrPicker.setLang(rrvLang()); S.rrPicker.setCode(code); } catch (e0) { } }
    } else if (S.rrPicker) {
      try { S.rrPicker.setCode(code); } catch (e1) { }
    }
    if (rem) {
      var r = null;
      if (code && window.RRV2 && window.RRV2.remark) { try { r = window.RRV2.remark({ code: code, type: rrTypeForRemark(), lang: rrvLang() }); } catch (e2) { r = null; } }
      if (r) {
        rem.hidden = false;
        rem.innerHTML = '<span class="uq-remark-h">🔔 ' + esc(t('rrRemark')) + '</span><p>' + esc(r.main) + '</p>' + (r.notice ? '<p class="nt">' + esc(r.notice) + '</p>' : '');
      } else { rem.hidden = true; rem.innerHTML = ''; }
    }
    paintRecs();
  }

  /* ---------------------------------------------------------------- 이 지역 추천 상품 [담기] */
  function uqRecList() {
    var PR = window.PRODUCTS; if (!PR || !PR.length || !S.regionCode) return [];
    var parts = String(S.regionCode).split('/');
    var l2 = parts.length >= 2 ? parts[0] + '/' + parts[1] : parts[0];
    var keys = (UQ_REGION_PRODUCTS[l2] || UQ_REGION_PRODUCTS[parts[0]] || []).slice();
    if (!keys.length) return [];
    var word = String(S.f.dest || '').replace(/\s+/g, '');
    var out = [], seen = {};
    for (var i = 0; i < PR.length && out.length < 3; i++) {
      var p = PR[i]; if (!p) continue;
      var rg = String(p.region || '');
      var hit = keys.indexOf(rg) >= 0;
      if (!hit && word && word.length >= 2) {
        var nm = String((p.ko || '') + ' ' + ((p.city && p.city.ko) || '') + ' ' + (p.sum || ''));
        if (nm.indexOf(word) >= 0) hit = true;
      }
      if (!hit) continue;
      var code = p.code || ('P' + i); if (seen[code]) continue; seen[code] = 1;
      out.push(p);
    }
    return out;
  }
  function paintRecs() {
    var box = $('uqRecs'); if (!box) return;
    if (!S.regionCode || !window.PRODUCTS || !window.PRODUCTS.length) { box.hidden = true; box.innerHTML = ''; return; }
    var list = uqRecList();
    var body = list.length ? list.map(function (p) {
      var nm = (typeof window.pName === 'function') ? window.pName(p) : (p.ko || p.en || p.code);
      var pr = (Number(p.price) > 0 && typeof window.money === 'function') ? (window.money(p.price) + '원~') : '';
      var picked = S.pick && S.pick.code === p.code;
      return '<div class="uq-rec">' +
        (p.photo ? '<img class="uq-rec-th" src="' + esc(p.photo) + '" alt="" loading="lazy" onerror="this.style.display=\'none\'">' : '') +
        '<span class="uq-rec-tx"><b>' + esc(nm) + '</b><i>' + esc([p.code, pr].filter(Boolean).join(' · ')) + '</i></span>' +
        '<button type="button" class="uq-rec-b' + (picked ? ' on' : '') + '" data-uq-rec="' + esc(p.code) + '">' + esc(picked ? t('recPicked') : t('recPick')) + '</button></div>';
    }).join('') : '<p class="uq-recnone">' + esc(t('recNone')) + '</p>';
    box.hidden = false;
    box.innerHTML = '<div class="uq-rechd"><b>🎁 ' + esc(t('recTitle')) + '</b><small>' + esc(t('recSub')) + '</small></div>' + body;
  }

  /* ---------------------------------------------------------------- ✨ AI 자동 채우기 (내장 파서 + genie-api) */
  function uqTodayISO() { var d = new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function uqTypeFromText(s) {
    s = String(s || '');
    if (/워크숍|워크샵|workshop|연수|研修|研讨会|研討會|会议|會議/.test(s)) return 'workshop';
    if (/인센티브|포상|incentive/i.test(s)) return 'incentive';
    if (/허니문|신혼|honeymoon|ハネムーン|蜜月/i.test(s)) return 'honeymoon';
    if (/학단|교육\s*여행|수학여행|국제교류|체험학습|현장학습|school\s*(trip|tour)|study\s*tour|exchange/i.test(s)) return 'school';
    if (/학생|학교|student|修学旅行|学生|學生|研学/.test(s)) return 'student';
    if (/성지|순례|pilgrim|朝聖|朝圣|巡礼|巡禮/i.test(s)) return 'pilgrimage';
    if (/가족|소그룹|소모임|family|small\s*group|家族|家庭/i.test(s)) return 'family';
    if (/골프|golf|ゴルフ|高尔夫|高爾夫/i.test(s)) return 'golf';
    if (/법인|기업|회사|직원|야유회|단체|company|corporate|団体|公司/i.test(s)) return 'corporate';
    return '';
  }
  function uqExtrasFromText(s) {
    s = String(s || ''); var out = [];
    var add = function (k, re) { if (re.test(s) && out.indexOf(k) < 0) out.push(k); };
    add('golf', /골프|golf|ゴルフ|高尔夫|高爾夫/i);
    add('bus', /전세버스|버스|차량|코치|bus|coach|貸切|包车|大巴/i);
    add('meeting', /회의실|연회장|컨퍼런스|세미나|meeting|conference|会議室|会议室/i);
    add('meal', /식사|연회|만찬|조식|중식|석식|한식|뷔페|meal|dinner|banquet|食事|餐饮/i);
    add('noshop', /노쇼핑|무쇼핑|쇼핑\s*없|쇼핑\s*제외|no\s*shopping|ショッピングなし|无购物|無購物/i);
    add('guide', /가이드|guide|ガイド|导游|導遊/i);
    add('pickup', /픽업|샌딩|pickup|pick-up|送迎|接送/i);
    add('spa', /스파|마사지|spa|massage|スパ|按摩/i);
    add('show', /공연|체험|show|performance|公演|演出|体验/i);
    add('ski', /스키|ski|スキー|滑雪/i);
    add('insurance', /보험|insurance|保険|保险/i);
    return out;
  }
  function uqBudgetFromText(s) {
    s = String(s || '');
    var m = s.match(/(?:1\s*인|인당|per\s*person)[^\d]{0,6}([\d,]+)\s*(만\s*원|만|원)?(?!\s*(?:박|일|명|인|실|개|회|식|엔))/i);
    if (!m) m = s.match(/예산[^\d]{0,8}([\d,]+)\s*(만\s*원|만|원)?/);
    if (!m) m = s.match(/([\d,]+)\s*만\s*원\s*(?:이내|내|정도|선|대|~|-)/);
    if (!m) return '';
    var num = m[1].replace(/,/g, ''), unit = (m[2] || '').replace(/\s+/g, '');
    if (!unit && num.length <= 4) unit = '만원';
    if (unit === '만원' || unit === '만') return num + '만원';
    if (unit === '원') return Number(num).toLocaleString('ko-KR') + '원';
    return num + '만원';
  }
  function uqDateFromText(s) {
    s = String(s || ''); var now = new Date(), y = now.getFullYear();
    var m = s.match(/(\d{4})\s*년\s*(\d{1,2})\s*월(?:\s*(\d{1,2})\s*일)?/);
    if (m) { var yy = +m[1], mm = +m[2], dd = m[3] ? +m[3] : 0; if (mm >= 1 && mm <= 12) return { date: yy + '-' + pad2(mm) + '-' + pad2(dd || 1), dateText: trim(m[0]), flex: !dd }; }
    m = s.match(/(?:내년\s*)?(\d{1,2})\s*월(?:\s*(\d{1,2})\s*일)?/);
    if (m) {
      var mm2 = +m[1]; if (mm2 < 1 || mm2 > 12) return null;
      var dd2 = m[2] ? +m[2] : 0;
      var yy2 = /내년|next\s*year|来年|明年/i.test(s) ? y + 1 : y;
      var probe = new Date(yy2, mm2 - 1, dd2 || 1);
      if (probe.getTime() < new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()) { yy2 += 1; }
      return { date: yy2 + '-' + pad2(mm2) + '-' + pad2(dd2 || 1), dateText: trim(m[0]), flex: !dd2 };
    }
    return null;
  }
  function uqLocalParse(memo) {
    var s = String(memo || '');
    var o = { dest: '', country: '', type: '', pax: 0, date: '', dateText: '', dateFlex: false, nights: 0, days: 0, hotel: '', budget: '', extras: [], summary: '' };
    var code = uqResolveCode(s, false);
    if (code) { o.dest = uqCodeCanon(code); var n = uqRRNode(code); if (n) { var an = uqRR() && uqRR().ancestors ? uqRR().ancestors(code) : []; if (an.length >= 2) o.country = an[1].name_ko || ''; } }
    var pm = s.match(/(\d{1,4})\s*(?:명|인\b|people|persons?|pax|名|人)/i); if (pm) o.pax = parseInt(pm[1], 10) || 0;
    var nd = s.match(/(\d{1,2})\s*박\s*(\d{1,2})\s*일/);
    if (nd) { o.nights = parseInt(nd[1], 10); o.days = parseInt(nd[2], 10); }
    else {
      var n1 = s.match(/(\d{1,2})\s*박/); if (n1) { o.nights = parseInt(n1[1], 10); o.days = o.nights + 1; }
      var d1 = s.match(/(\d{1,2})\s*일/); if (!o.nights && d1) { o.days = parseInt(d1[1], 10); o.nights = Math.max(0, o.days - 1); }
    }
    if (/5\s*성|★★★★★|five[\s-]*star|5つ星|5星/i.test(s)) o.hotel = '5';
    else if (/4\s*성|★★★★|four[\s-]*star|4つ星|4星/i.test(s)) o.hotel = '4';
    else if (/3\s*성|★★★|three[\s-]*star|3つ星|3星/i.test(s)) o.hotel = '3';
    else if (/리조트|풀빌라|resort|villa|リゾート|度假村/i.test(s)) o.hotel = 'resort';
    o.type = uqTypeFromText(s);
    o.extras = uqExtrasFromText(s);
    var dt = uqDateFromText(s);
    if (dt) { o.date = dt.date; o.dateText = dt.dateText; o.dateFlex = !!dt.flex; }
    o.budget = uqBudgetFromText(s);
    o.summary = s.slice(0, 80);
    return o;
  }
  function uqExtractJson(txt) {
    var s = String(txt || '').replace(/```(?:json)?/gi, '').trim();
    var a = s.indexOf('{'), b = s.lastIndexOf('}');
    if (a < 0 || b <= a) return null;
    var body = s.slice(a, b + 1);
    try { return JSON.parse(body); } catch (e) { try { return JSON.parse(body.replace(/,\s*([}\]])/g, '$1')); } catch (e2) { return null; } }
  }
  function uqPrompt(memo, fileMode) {
    var m = String(memo || '').replace(/\s+/g, ' ').trim();
    if (fileMode) {
      m = m.slice(0, 560);
      return '첨부 파일 글이다. JSON 하나로만 답해라.\n' +
        '오늘 ' + uqTodayISO() + ' (내년 ' + (Number(uqTodayISO().slice(0, 4)) + 1) + ').\n' +
        '내용: "' + m + '"\n' +
        '형식: {"dest":"목적지 한국어(다낭)","country":"국가·권역 한국어(베트남, 제주)","group":"korea|japan|china|sea|taiwan|europe|america|oceania|russia_ca|africa|cruise|other","type":"workshop|incentive|golf|family|student|school|honeymoon|pilgrimage|corporate|other","pax":0,"date":"YYYY-MM-DD|null","dateText":"","nights":0,"days":0,"hotel":"3|4|5|resort|","budget":"","extras":["golf","bus","meeting","meal","noshop","guide","pickup","spa","show","ski","insurance"],"summary":"한 줄 요약"}\n' +
        '규칙: 40명→pax=40, 3박4일→nights=3,days=4. 없으면 ""·0·null. 연도 없으면 가장 가까운 미래 날짜. budget은 파일에 적힌 1인 예산 그대로(계산 금지). 인원은 「총 N명」 우선.';
    }
    m = m.slice(0, 400);
    return '단체 여행 문의 메모를 아래 JSON 하나로만 정리해라. 설명·마크다운·코드펜스 없이 JSON 객체만 출력.\n' +
      '오늘 날짜: ' + uqTodayISO() + ' (' + uqTodayISO().slice(0, 4) + '년 — 내년은 ' + (Number(uqTodayISO().slice(0, 4)) + 1) + '년)\n' +
      '메모: "' + m + '"\n' +
      '형식: {"dest":"목적지 한국어 지명(예: 다낭)","country":"국가·권역 한국어(예: 베트남, 제주)","group":"korea|japan|china|sea|taiwan|europe|america|oceania|russia_ca|africa|cruise|other 중 하나","type":"workshop|incentive|golf|family|student|school|honeymoon|pilgrimage|corporate|other 중 하나","pax":숫자,"date":"YYYY-MM-DD 또는 null","dateText":"원문 시기 표현(예: 내년 3월)","nights":숫자,"days":숫자,"hotel":"3|4|5|resort 또는 빈문자열","budget":"문자열 또는 빈문자열","extras":["golf","bus","meeting","meal","noshop","guide","pickup","spa","show","ski","insurance"] 중 해당 항목만,"summary":"한국어 한 줄 요약"}\n' +
      '규칙: "40명"이면 pax=40, "3박4일"이면 nights=3,days=4. 모르는 값은 빈 문자열·0·null. 연도가 없으면 오늘 이후 가장 가까운 날짜. 월만 알면 그 달 1일로 하고 dateText에 원문을 적어라.';
  }
  function uqAskAI(memo, fileMode) {
    if (typeof window.gaiAskAI === 'function') { try { return window.gaiAskAI(memo, fileMode); } catch (e0) { } }
    var prompt = uqPrompt(memo, fileMode);
    return new Promise(function (resolve, reject) {
      var done = false;
      var tm = setTimeout(function () { if (!done) { done = true; reject(new Error('timeout')); } }, 27000);
      try {
        fetch(UQ_GW + '/api/chat', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: [{ role: 'user', content: prompt }],
            lang: 'ko', currency: 'KRW', site: 'MAN TO MAN', catalogSummary: '',
            scope: '단체·맞춤 여행 문의 메모에서 조건(목적지·인원·일정·숙소·예산·요청)만 뽑아 JSON 하나로 답한다. 메모에 없는 값은 지어내지 않는다. 여행과 무관하면 {"error":"out_of_scope"}만 답한다.'
          })
        }).then(function (r) { return r.json(); }).then(function (d) {
          if (done) return; done = true; clearTimeout(tm);
          var obj = uqExtractJson(d && d.reply);
          if (!obj || obj.error) { reject(new Error('bad json')); return; }
          resolve(obj);
        }).catch(function (e) { if (done) return; done = true; clearTimeout(tm); reject(e); });
      } catch (e2) { if (!done) { done = true; clearTimeout(tm); reject(e2); } }
    });
  }
  function uqNormalize(o, memo) {
    o = o || {};
    var out = { dest: '', country: '', type: '', pax: 0, date: '', dateText: '', dateFlex: false, nights: 0, days: 0, hotel: '', budget: '', extras: [], summary: '' };
    out.dest = trim(o.dest).slice(0, 60);
    out.country = trim(o.country).slice(0, 40);
    out.type = String(o.type || '').toLowerCase(); if (UQ_TYPES.indexOf(out.type) < 0) out.type = uqTypeFromText(memo + ' ' + out.dest + ' ' + out.country) || '';
    var int = function (v, mx) { var n = parseInt(String(v == null ? '' : v).replace(/[^\d]/g, ''), 10); if (isNaN(n) || n < 0) n = 0; return Math.min(n, mx || 9999); };
    out.pax = int(o.pax, 2000); out.nights = int(o.nights, 90); out.days = int(o.days, 120);
    if (out.nights && !out.days) out.days = out.nights + 1;
    if (out.days && !out.nights) out.nights = Math.max(0, out.days - 1);
    var ds = String(o.date || ''); if (/^\d{4}-\d{2}-\d{2}$/.test(ds)) out.date = ds;
    out.dateText = trim(o.dateText).slice(0, 40);
    if (!out.date) { var d2 = uqDateFromText((out.dateText || '') + ' ' + memo); if (d2) { out.date = d2.date; out.dateFlex = !!d2.flex; } }
    if (out.date && out.date < uqTodayISO()) out.date = '';
    if (out.date) out.dateFlex = /-01$/.test(out.date) && !/\d{1,2}\s*일/.test(out.dateText || '');
    var h = String(o.hotel == null ? '' : o.hotel).trim().toLowerCase();
    if (/5/.test(h)) out.hotel = '5'; else if (/4/.test(h)) out.hotel = '4'; else if (/3/.test(h)) out.hotel = '3'; else if (/resort|리조트|풀빌라|villa|リゾート|度假/.test(h)) out.hotel = 'resort';
    if (!out.hotel) { if (/5\s*성|★★★★★|five[\s-]*star/i.test(memo)) out.hotel = '5'; else if (/4\s*성|★★★★/i.test(memo)) out.hotel = '4'; else if (/3\s*성|★★★/i.test(memo)) out.hotel = '3'; else if (/리조트|풀빌라/i.test(memo)) out.hotel = 'resort'; }
    var ex = Array.isArray(o.extras) ? o.extras : [];
    ex.forEach(function (x) { x = String(x || '').toLowerCase(); if (UQ_EXTRAS.indexOf(x) >= 0 && out.extras.indexOf(x) < 0) out.extras.push(x); });
    uqExtrasFromText(memo).forEach(function (x) { if (out.extras.indexOf(x) < 0) out.extras.push(x); });
    out.budget = trim(o.budget).slice(0, 40); if (!out.budget) out.budget = uqBudgetFromText(memo);
    out.summary = trim(o.summary).slice(0, 120);
    return out;
  }
  function uqApplyAI(o, src) {
    o = o || {}; var f = S.f, ch = S.channel;
    var destText = trim(o.dest) || '';
    var code = '';
    if (destText) code = uqResolveCode(destText, true);
    if (!code && o.country) code = uqResolveCode(o.country, true);
    if (!code && o.summary) code = uqResolveCode(o.summary, false);
    var destEl = document.querySelector('#uqOverlay [data-uq-f="dest"]');
    if (code) {
      S.regionCode = code; S.rrOpen = false;
      var canon = uqCodeCanon(code);
      if (canon) { f.dest = canon; if (destEl) destEl.value = canon; }
    } else if (destText) { f.dest = destText; if (destEl) destEl.value = destText; }
    function setF(k, v) { f[k] = String(v); var el = document.querySelector('#uqOverlay [data-uq-f="' + k + '"]'); if (el) el.value = String(v); }
    if (o.pax) setF('pax', o.pax);
    if (o.date) setF('date', o.date);
    if (o.nights) setF('nights', o.nights);
    if (o.days) setF('days', o.days);
    if (o.hotel) setF('hgrade', o.hotel === 'resort' ? 'resort' : o.hotel);
    if (o.type === 'golf') { try { var gsel = document.querySelector('#uqOverlay [data-uq-f="gtype"]'); if (gsel) { gsel.value = 'golf'; f.gtype = 'golf'; } } catch (eG) { } }
    if (o.type === 'pilgrimage') { try { var psel = document.querySelector('#uqOverlay [data-uq-f="gtype"]'); if (psel) { psel.value = 'pil'; f.gtype = 'pil'; } } catch (eP) { } }
    S.aiType = o.type || S.aiType || '';
    S.aiExtras = (o.extras || []).slice();
    S.aiBudget = o.budget || '';
    S.aiHotel = o.hotel || '';
    /* 모듈 자동 켜기 (기존 선택은 유지 · 추가만) */
    var cur = modsOf(ch).slice();
    var addM = function (m) { if (cur.indexOf(m) < 0) cur.push(m); };
    var ex = o.extras || [];
    if (o.hotel && !(ch === 'teacher' && S.ownHotel)) addM('hotel');
    if (ex.indexOf('bus') >= 0 || ex.indexOf('pickup') >= 0) addM('car');
    if (ex.indexOf('guide') >= 0) addM('guide');
    if (ex.indexOf('meal') >= 0 || ex.indexOf('meeting') >= 0) addM('meal');
    if (ex.indexOf('show') >= 0 || ex.indexOf('spa') >= 0 || ex.indexOf('ski') >= 0) addM('ticket');
    S.mods[ch] = cur;
    /* 메모 — 요약·예산·숙소·요청을 이미 없는 줄만 덧붙임 */
    var memos = [];
    if (o.summary && String(f.memo).indexOf(o.summary) < 0) memos.push(o.summary);
    if (o.budget) memos.push(t('budgetLb') + ': ' + o.budget);
    if (o.hotel) memos.push(t('hotelLb') + ': ' + t('hg_' + (o.hotel === 'resort' ? 'resort' : o.hotel)));
    if (ex.length) memos.push(t('requestLb') + ': ' + ex.map(function (x) { return t('x_' + x); }).join(', '));
    var curMemo = trim(f.memo);
    var addLines = memos.filter(function (l) { return curMemo.indexOf(l) < 0; });
    if (addLines.length) {
      f.memo = (curMemo ? curMemo + '\n' : '') + addLines.join('\n');
      var mEl = document.querySelector('#uqOverlay [data-uq-f="memo"]'); if (mEl) mEl.value = f.memo;
    }
    var st = $('uqAiStatus');
    if (st) {
      st.className = 'uq-ai-status on';
      var bits = [];
      bits.push(src === 'local' ? t('aiLocalBadge') : '✨ ' + t('aiBadge'));
      if (f.dest) bits.push('📍 ' + f.dest);
      if (o.pax) bits.push('👥 ' + t('paxUnit').replace('{n}', o.pax));
      if (o.nights || o.days) bits.push('🗓 ' + [o.nights ? o.nights + t('f_nights') : '', o.days ? o.days + t('f_days') : ''].filter(Boolean).join(' '));
      if (o.date) bits.push('📅 ' + o.date);
      if (o.type) bits.push('🏷 ' + t('t_' + o.type));
      st.innerHTML = bits.map(function (b) { return '<span class="uq-ai-chip">' + esc(b) + '</span>'; }).join('') + '<span class="uq-ai-msg">' + esc(src === 'local' ? t('aiFail') : t('aiDone')) + '</span>';
    }
    paintMods(); paintRegion();
  }
  function uqAiRun() {
    if (S.aiBusy) return;
    var ta = $('uqAiText'); var memo = ta ? trim(ta.value) : '';
    var fileMode = !!(S.attach && S.attach.status === 'ok' && S.attach.digest && memo.indexOf('📎') === 0);
    if (!memo) { toast(t('aiEmpty')); if (ta) { try { ta.focus(); } catch (e) { } } return; }
    S.aiBusy = true;
    var btn = $('uqAiGo'); if (btn) { btn.disabled = true; btn.textContent = t('aiBusy'); }
    var st = $('uqAiStatus'); if (st) { st.className = 'uq-ai-status on'; st.textContent = t('aiBusy'); }
    uqAskAI(memo, fileMode).then(function (o) {
      uqApplyAI(uqNormalize(o, memo), 'ai');
    }).catch(function () {
      uqApplyAI(uqNormalize(uqLocalParse(memo), memo), 'local');
    }).then(function () {
      S.aiBusy = false;
      var b2 = $('uqAiGo'); if (b2) { b2.disabled = false; b2.textContent = t('aiGo'); }
    });
  }

  /* ---------------------------------------------------------------- 📎 파일 읽기 (PDF·엑셀·워드·이미지·TXT) */
  function uqLib(key) {
    if (UQ_LIB_P[key]) return UQ_LIB_P[key];
    UQ_LIB_P[key] = new Promise(function (resolve, reject) {
      var s = document.createElement('script'); s.src = UQ_LIB[key]; s.async = true;
      s.onload = function () { resolve(); };
      s.onerror = function () { delete UQ_LIB_P[key]; reject(new Error('lib')); };
      document.head.appendChild(s);
    });
    return UQ_LIB_P[key];
  }
  function uqReadBuf(file) {
    if (file && file.arrayBuffer) return file.arrayBuffer();
    return new Promise(function (resolve, reject) {
      var r = new FileReader(); r.onload = function () { resolve(r.result); }; r.onerror = function () { reject(r.error || new Error('read')); }; r.readAsArrayBuffer(file);
    });
  }
  function uqDecode(buf) {
    var u8 = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
    try { return new TextDecoder('utf-8', { fatal: true }).decode(u8).replace(/^\uFEFF/, ''); }
    catch (e) { try { return new TextDecoder('euc-kr').decode(u8); } catch (e2) { return new TextDecoder('utf-8').decode(u8); } }
  }
  function uqOcr(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file); var img = new Image();
      img.onload = function () {
        try {
          var W = img.naturalWidth || img.width, H = img.naturalHeight || img.height, maxW = 1280, sc = W > maxW ? maxW / W : 1;
          var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(W * sc)); c.height = Math.max(1, Math.round(H * sc));
          var ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); ctx.drawImage(img, 0, 0, c.width, c.height);
          var data = c.toDataURL('image/jpeg', 0.82); URL.revokeObjectURL(url); resolve(data);
        } catch (e) { reject(e); }
      };
      img.onerror = function () { try { URL.revokeObjectURL(url); } catch (e) { } reject(new Error('img')); };
      img.src = url;
    }).then(function (data) {
      return fetch(UQ_GW + '/api/ocr', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ image: data, mode: 'auto', lang: 'ko' }) })
        .then(function (r) { return r.json(); }).then(function (d) { var tx = String((d && d.translation) || '').trim(); if (!tx) throw new Error('ocr'); return { kind: '이미지', text: tx }; });
    });
  }
  function uqExtractFile(file) {
    var name = String(file && file.name || '');
    var ext = (name.match(/\.([A-Za-z0-9]+)\s*$/) || [])[1]; ext = ext ? ext.toLowerCase() : '';
    var mime = String(file && file.type || '').toLowerCase();
    var isImg = mime.indexOf('image/') === 0 || /^(jpg|jpeg|png|gif|webp|bmp|heic|heif)$/.test(ext);
    /* 맨투맨 본체(index.html)에는 이미 검증된 추출기(gaif*)가 있다 — 그대로 사용 */
    if (window.gaifExtractFile) {
      if (isImg && window.gaifExtractImage) return window.gaifExtractImage(file);
      return window.gaifExtractFile(file, null);
    }
    if (isImg) return uqOcr(file);
    if (ext === 'txt' || ext === 'md' || ext === 'csv' || ext === 'tsv' || ext === 'json' || mime.indexOf('text/') === 0) {
      return uqReadBuf(file).then(function (buf) { return { kind: '텍스트', text: uqDecode(buf) }; });
    }
    if (ext === 'pdf' || mime === 'application/pdf') {
      return uqReadBuf(file).then(function (buf) {
        return uqLib('pdf').then(function () {
          var lib = window.pdfjsLib; if (!lib || !lib.getDocument) throw new Error('lib');
          if (!lib.__mmWorker) { try { lib.GlobalWorkerOptions.workerSrc = UQ_LIB.pdfWorker; lib.__mmWorker = 1; } catch (e) { } }
          return lib.getDocument({ data: new Uint8Array(buf), isEvalSupported: false, disableFontFace: true }).promise;
        }).then(function (doc) {
          var total = doc.numPages || 0, pages = Math.min(total, 20), out = [], chain = Promise.resolve();
          for (var i = 1; i <= pages; i++) (function (pn) {
            chain = chain.then(function () { return doc.getPage(pn); }).then(function (p) { return p.getTextContent({ normalizeWhitespace: false }); }).then(function (tc) {
              out.push((tc.items || []).map(function (it) { return it.str || ''; }).filter(Boolean).join(' '));
            });
          })(i);
          return chain.then(function () { return { kind: 'PDF', text: out.join('\n') }; });
        });
      });
    }
    if (ext === 'xlsx' || ext === 'xls' || ext === 'xlsm' || ext === 'xlsb' || ext === 'ods') {
      return uqReadBuf(file).then(function (buf) {
        return uqLib('xlsx').then(function () {
          var X = window.XLSX; if (!X || !X.read) throw new Error('lib');
          var wb = X.read(new Uint8Array(buf), { type: 'array' }); var outs = [];
          (wb.SheetNames || []).forEach(function (sn) {
            var ws = wb.Sheets[sn]; if (!ws) return; var rows = [];
            try { rows = X.utils.sheet_to_json(ws, { header: 1, raw: false, defval: '', blankrows: false }); } catch (e) { rows = []; }
            var lines = [];
            (rows || []).forEach(function (r) {
              var cells = (r || []).map(function (c) { return String(c == null ? '' : c).replace(/\s+/g, ' ').trim(); });
              while (cells.length && !cells[cells.length - 1]) cells.pop();
              if (cells.some(function (x) { return !!x; })) lines.push(cells.join('\t'));
            });
            if (lines.length) outs.push(lines.join('\n'));
          });
          return { kind: 'Excel', text: outs.join('\n\n') };
        });
      });
    }
    if (ext === 'docx') {
      return uqReadBuf(file).then(function (buf) {
        return uqLib('mammoth').then(function () {
          if (!window.mammoth || !window.mammoth.convertToHtml) throw new Error('lib');
          return window.mammoth.convertToHtml({ arrayBuffer: buf });
        }).then(function (res) {
          var div = document.createElement('div'); div.innerHTML = res.value || '';
          return { kind: 'Word', text: String(div.innerText || div.textContent || '').slice(0, 60000) };
        });
      });
    }
    return Promise.reject(new Error('unsupported'));
  }
  function uqDigest(text, name) {
    if (typeof window.gaifDigest === 'function') { try { return window.gaifDigest(text, name, 600); } catch (e) { } }
    var lines = String(text || '').replace(/\r/g, '').split('\n').map(function (l) { return l.replace(/\t+/g, ' · ').replace(/\s+/g, ' ').trim(); }).filter(function (l) { return l.length >= 2; });
    var out = ['📎 ' + String(name || '').slice(0, 40)], used = 0;
    for (var i = 0; i < lines.length && used < 520; i++) { var l = lines[i].slice(0, 120); out.push(l); used += l.length + 1; }
    return out.join('\n').slice(0, 600);
  }
  function uqAiFileChange(file) {
    if (!file) return;
    var MAX = 20 * 1024 * 1024;
    if (file.size > MAX) { toast(t('fileBig').replace('{n}', Math.round(file.size / 1024 / 1024 * 10) / 10)); return; }
    var name = String(file.name || 'file');
    S.attach = { name: name, size: file.size, kind: '', chars: 0, text: '', digest: '', summary: '', status: 'reading' };
    var box = $('uqAiFiles'); if (box) { box.hidden = false; box.innerHTML = '<span class="uq-fchip">📄 <b>' + esc(name) + '</b> <i>' + esc(t('fileReading')) + '</i></span>'; }
    var st = $('uqAiStatus'); if (st) { st.className = 'uq-ai-status on'; st.textContent = t('fileReading'); }
    uqExtractFile(file).then(function (r) {
      var text = String(r && r.text || '').replace(/\r/g, '').replace(/\u00a0/g, ' ').trim();
      if (text.replace(/\s/g, '').length < 10) throw new Error('empty');
      var digest = uqDigest(text, name);
      S.attach.kind = r.kind || ''; S.attach.chars = text.replace(/\s/g, '').length; S.attach.text = text.slice(0, 20000);
      S.attach.digest = digest; S.attach.summary = digest.replace(/^📎[^\n]*\n?/, '').replace(/\s+/g, ' ').trim().slice(0, 160);
      S.attach.status = 'ok';
      var ta = $('uqAiText'); if (ta) { var cur = trim(ta.value); ta.value = (digest + (cur ? '\n' + cur : '')).slice(0, 1500); }
      var bx = $('uqAiFiles'); if (bx) bx.innerHTML = '<span class="uq-fchip ok">📄 <b>' + esc(name) + '</b> <i>(' + esc([S.attach.kind, S.attach.chars.toLocaleString('ko-KR') + '자'].filter(Boolean).join(' · ')) + ')</i></span>';
      if (st) { st.className = 'uq-ai-status on'; st.textContent = t('fileDone').replace('{n}', S.attach.chars.toLocaleString('ko-KR')); }
      setTimeout(function () { try { uqAiRun(); } catch (e) { } }, 80);
    }).catch(function (err) {
      S.attach.status = 'err';
      var bx2 = $('uqAiFiles'); if (bx2) bx2.innerHTML = '<span class="uq-fchip err">📄 <b>' + esc(name) + '</b> <i>' + esc(t('fileNoText')) + '</i></span>';
      var msg = (/unsupported/.test(String(err && err.message)) ? t('fileBadExt') : t('fileErr'));
      if (st) { st.className = 'uq-ai-status err'; st.textContent = msg; }
      toast(msg);
    });
  }

  /* ---------------------------------------------------------------- 📋 내 견적서 (localStorage mm_my_quotes) · 수정·재요청 */
  var MY_KEY = 'mm_my_quotes';
  function loadMyQuotes() {
    try { var raw = localStorage.getItem(MY_KEY); var arr = raw ? JSON.parse(raw) : []; S.myQuotes = Array.isArray(arr) ? arr.filter(function (x) { return x && x.code; }) : []; }
    catch (e) { S.myQuotes = []; }
    return S.myQuotes;
  }
  function storeMyQuotes() { try { localStorage.setItem(MY_KEY, JSON.stringify((S.myQuotes || []).slice(0, 20))); } catch (e) { } refreshMyBtn(); }
  function refreshMyBtn() { var c = $('uqMyCnt'); if (!c) return; var n = (S.myQuotes || []).length; c.textContent = String(n); c.hidden = !n; }
  function myQuoteSnapshot() {
    return {
      channel: S.channel, modules: orderedMods(S.channel), own_hotel: (S.channel === 'teacher' ? !!S.ownHotel : false),
      event_title: S.eventTitle || '', region_code: S.regionCode || '', region_path: S.regionCode ? uqCodePath(S.regionCode) : '',
      f: JSON.parse(JSON.stringify(S.f)), ai_type: S.aiType || '', ai_extras: (S.aiExtras || []).slice(), ai_budget: S.aiBudget || '', ai_hotel: S.aiHotel || '',      pick: S.pick ? { code: S.pick.code, name: S.pick.name } : null,
      attach: S.attach && S.attach.status === 'ok' ? { name: S.attach.name, kind: S.attach.kind, chars: S.attach.chars, summary: S.attach.summary } : null
    }
  }
  function applySnapshot(it) {
    if (!it) return;
    S.channel = CH[it.channel] ? it.channel : 'group';
    S.mods = {}; S.mods[S.channel] = (it.modules || defaultMods(S.channel)).slice();
    S.ownHotel = !!it.own_hotel;
    if (S.ownHotel && S.channel === 'teacher') S.mods['teacher'] = modsOf('teacher').filter(function (m) { return m !== 'hotel'; });
    S.eventTitle = it.event_title || '';
    S.regionCode = it.region_code || ''; S.rrOpen = false; S.rrPicker = null;
    S.f = blankF(); var src = it.f || {}; Object.keys(S.f).forEach(function (k) { if (src[k] != null) S.f[k] = src[k]; });
    S.f.agree = !!src.agree; S.f.card = !!src.card;
    S.aiType = it.ai_type || ''; S.aiExtras = (it.ai_extras || []).slice(); S.aiBudget = it.ai_budget || ''; S.aiHotel = it.ai_hotel || '';
    S.pick = it.pick ? { code: it.pick.code, name: it.pick.name } : null;
    S.attach = it.attach ? { name: it.attach.name, kind: it.attach.kind, chars: it.attach.chars, summary: it.attach.summary, status: 'ok', digest: '', text: '' } : null;
  }
  function quoteDiffLines(prev, cur) {
    var out = [];
    if (!prev) return out;
    if (prev.channel !== cur.channel) out.push(t('diffChannel') + ': ' + chLabel(prev.channel) + ' → ' + chLabel(cur.channel));
    var added = cur.modules.filter(function (m) { return prev.modules.indexOf(m) < 0; }).map(function (m) { return t('mod_' + m); });
    var removed = prev.modules.filter(function (m) { return cur.modules.indexOf(m) < 0; }).map(function (m) { return t('mod_' + m); });
    if (added.length) out.push(t('diffAdd') + ': ' + added.join(', '));
    if (removed.length) out.push(t('diffRemove') + ': ' + removed.join(', '));
    if (!!prev.own_hotel !== !!cur.own_hotel) out.push(t('sumOwn') + ': ' + (prev.own_hotel ? t('yes') : t('no')) + ' → ' + (cur.own_hotel ? t('yes') : t('no')));
    var pf = prev.f || {}, cf = cur.f || {};
    if (String(pf.pax) !== String(cf.pax)) out.push(t('sumPax') + ': ' + (pf.pax ? t('paxUnit').replace('{n}', pf.pax) : '-') + ' → ' + (cf.pax ? t('paxUnit').replace('{n}', cf.pax) : '-'));
    if (String(pf.dest) !== String(cf.dest)) out.push(t('sumDest') + ': ' + (pf.dest || '-') + ' → ' + (cf.dest || '-'));
    if (String(pf.date) !== String(cf.date)) out.push(t('f_date') + ': ' + (pf.date || '-') + ' → ' + (cf.date || '-'));
    if (String(pf.nights) !== String(cf.nights)) out.push(t('f_nights') + ': ' + (pf.nights || '-') + ' → ' + (cf.nights || '-'));
    if (String(pf.days) !== String(cf.days)) out.push(t('f_days') + ': ' + (pf.days || '-') + ' → ' + (cf.days || '-'));
    [['name', 'f_name'], ['phone', 'f_phone'], ['email', 'f_email'], ['memo', 'f_memo'], ['company', 'f_company'], ['org', 'f_org'], ['school', 'f_school']].forEach(function (p) {
      if (String(pf[p[0]] || '') !== String(cf[p[0]] || '')) out.push(t(p[1]) + ' ' + t('diffChanged'));
    });
    if (String(prev.event_title || '') !== String(cur.event_title || '')) out.push(t('sumEvent') + ': ' + (cur.event_title || '-'));
    if (String(prev.region_code || '') !== String(cur.region_code || '') && cur.region_path) out.push(t('sumRegion') + ': ' + cur.region_path);
    if (String(prev.ai_type || '') !== String(cur.ai_type || '') && cur.ai_type) out.push(t('sumType') + ': ' + t('t_' + cur.ai_type));
    return out;
  }
  function myQuoteCardHTML(it) {
    var ch = CH[it.channel] ? it.channel : 'group';
    var mods = (it.modules || []).map(function (m) { return '<span class="uq-mchip">' + MOD_EMO[m] + ' ' + esc(t('mod_' + m)) + '</span>'; }).join('');
    var f = it.f || {};
    var when = [f.date || '', [f.nights ? f.nights + t('f_nights') : '', f.days ? f.days + t('f_days') : ''].filter(Boolean).join(' ')].filter(Boolean).join(' · ');
    var lines = [];
    if (f.dest) lines.push('📍 ' + f.dest);
    if (when) lines.push('🗓 ' + when);
    if (f.pax) lines.push('👥 ' + t('paxUnit').replace('{n}', f.pax));
    return '<article class="uq-mycard" data-uq-mycode="' + esc(it.code) + '">' +
      '<div class="uq-mycard-hd"><b>' + esc(it.code) + '</b><span class="uq-vbadge">v' + esc(String(it.rev || 1)) + '</span></div>' +
      '<div class="uq-mycard-ch">' + CH[ch].emo + ' ' + esc(chLabel(ch)) + (it.own_hotel ? ' · ' + esc(t('ownChip')) : '') + '</div>' +
      '<div class="uq-sum-mods">' + mods + '</div>' +
      (lines.length ? '<p class="uq-mycard-meta">' + esc(lines.join(' · ')) + '</p>' : '') +
      '<button type="button" class="uq-btn uq-btn-primary uq-myedit" data-uq-edit="' + esc(it.code) + '">' + esc(t('myEdit')) + '</button>' +
      '</article>';
  }
  /* ---------------------------------------------------------------- 🔐 접수번호 + 연락처 끝 4자리로 내 견적서 불러오기 (v200) */
  var UQ_CODE_RE = /^Q-(CORP|GOV|TCHR|GRP)-[0-9]{6}-[A-Z0-9]{4}$/;
  function quoteLink(code) { return 'https://mantomankorea.com/?quote=' + encodeURIComponent(String(code || '')); }
  function quoteLinkLine(code) { return t('lkLinkLb') + ': ' + quoteLink(code); }
  function normQuoteCode(v) { return String(v == null ? '' : v).toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 24); }

  function uqPickName(code) {
    var PR = window.PRODUCTS || [];
    for (var i = 0; i < PR.length; i++) {
      if (PR[i] && PR[i].code === code) return (typeof window.pName === 'function') ? window.pName(PR[i]) : (PR[i].ko || PR[i].en || code);
    }
    return code;
  }

  /* RPC lookup_unified_quote 가 돌려준 견적 요약 1건 → mm_my_quotes 저장 모양으로 변환 */
  function itemFromQuote(q) {
    q = q || {};
    var ch = CH[q.channel] ? q.channel : 'group';
    var mods = [];
    (Array.isArray(q.modules) ? q.modules : []).forEach(function (m) { if (MODS.indexOf(m) >= 0 && mods.indexOf(m) < 0) mods.push(m); });
    if (!mods.length) mods = defaultMods(ch);
    var f = blankF(); var src = q.f || {};
    Object.keys(f).forEach(function (k) {
      if (src[k] == null) return;
      if (k === 'card') f.card = !!src[k]; else f[k] = String(src[k]);
    });
    if (q.dest && !f.dest) f.dest = String(q.dest);
    if (q.date && !f.date) f.date = String(q.date);
    if (q.nights != null && q.nights !== '' && !f.nights) f.nights = String(q.nights);
    if (q.days != null && q.days !== '' && !f.days) f.days = String(q.days);
    if (q.pax != null && q.pax !== '' && !f.pax) f.pax = String(q.pax);
    if (f.level && ['normal', 'proto', 'vip'].indexOf(f.level) < 0) f.level = 'normal';
    f.agree = true;
    var pick = null;
    if (q.pick) {
      if (typeof q.pick === 'string') pick = { code: q.pick, name: uqPickName(q.pick) };
      else if (q.pick.code) pick = { code: String(q.pick.code), name: q.pick.name || uqPickName(q.pick.code) };
    }
    var att = (q.attach && q.attach.name) ? { name: String(q.attach.name), kind: String(q.attach.kind || ''), chars: Number(q.attach.chars) || 0, summary: String(q.attach.summary || '') } : null;
    return {
      code: String(q.code || q.quote_code || ''), rev: Number(q.rev) > 0 ? Number(q.rev) : 1, channel: ch, modules: mods, own_hotel: !!q.own_hotel,
      event_title: String(q.event_title || ''), region_code: String(q.region_code || ''), region_path: String(q.region_path || ''),
      f: f, ai_type: String(q.event_type || q.ai_type || ''), ai_extras: (Array.isArray(q.extras) ? q.extras : []).slice(),
      ai_budget: String(q.budget || ''), ai_hotel: String(q.hotel || ''), pick: pick, attach: att, ai_memo: '',
      created_at: String(q.created_at || q.at || ''), updated_at: String(q.updated_at || q.at || new Date().toISOString()),
      source: String(q.source || 'lookup'), last_diff: Array.isArray(q.diff) ? q.diff.slice(0, 12) : [], loaded_from: 'server'
    };
  }

  function findMyQuote(code) {
    for (var i = 0; i < (S.myQuotes || []).length; i++) if (S.myQuotes[i] && S.myQuotes[i].code === code) return S.myQuotes[i];
    return null;
  }
  function mergeMyQuote(item) {
    loadMyQuotes();
    var idx = -1;
    for (var i = 0; i < S.myQuotes.length; i++) if (S.myQuotes[i].code === item.code) { idx = i; break; }
    var prev = idx >= 0 ? S.myQuotes[idx] : null;
    item.created_at = (prev && prev.created_at) ? prev.created_at : (item.created_at || new Date().toISOString());
    if (!item.updated_at) item.updated_at = new Date().toISOString();
    if (idx >= 0) S.myQuotes.splice(idx, 1);
    S.myQuotes.unshift(item);
    storeMyQuotes();
  }

  /* 서버(Supabase RPC) 조회 — 실패·미적용·불일치는 모두 {ok:false} (존재 여부 비노출) */
  function lookupQuoteRemote(code, last4) {
    var url = DB.url.replace(/\/+$/, '') + '/rest/v1/rpc/lookup_unified_quote';
    return fetch(url, {
      method: 'POST',
      headers: { 'apikey': DB.key, 'Authorization': 'Bearer ' + DB.key, 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ p_quote_code: code, p_phone_last4: last4 })
    }).then(function (r) {
      if (!r.ok) return { ok: false, status: r.status };
      return r.json().then(function (d) {
        if (d && d.ok === true && d.quote && d.quote.code) return { ok: true, quote: d.quote };
        return { ok: false, status: r.status };
      }, function () { return { ok: false, status: r.status }; });
    }).catch(function () { return { ok: false, status: 0 }; });
  }

  function runLookup() {
    if (!S.lookup) S.lookup = { code: '', last4: '', busy: false, error: '', from: '' };
    var L = S.lookup;
    if (L.busy) return;
    var cEl = $('uqLkCode'), lEl = $('uqLkLast');
    if (cEl) L.code = normQuoteCode(cEl.value);
    if (lEl) L.last4 = String(lEl.value || '').replace(/[^0-9]/g, '').slice(0, 4);
    if (!UQ_CODE_RE.test(L.code) || !/^[0-9]{4}$/.test(L.last4)) {
      L.error = 'bad'; paintAll(); return;
    }
    L.busy = true; L.error = '';
    paintAll();
    lookupQuoteRemote(L.code, L.last4).then(function (res) {
      L.busy = false;
      if (res && res.ok && res.quote) {
        var item = itemFromQuote(res.quote);
        mergeMyQuote(item);
        S.detailCode = item.code;
        S.done = null;
        S.view = 'detail';
        L.error = '';
        paintAll();
        toast(t('lkOk'));
        try { window.dispatchEvent(new CustomEvent('uq:lookup', { detail: { code: item.code, rev: item.rev } })); } catch (e0) { }
      } else {
        L.error = 'notfound';
        paintAll();
      }
    });
  }

  function lookupFormHTML(mini) {
    var L = S.lookup || {};
    var err = L.error ? (L.error === 'bad' ? t('lkBadInput') : t('lkNotFound')) : '';
    return '<form id="uqLkForm" class="uq-lkform' + (mini ? ' uq-lkform-mini' : '') + '" novalidate autocomplete="off">' +
      '<div class="uq-lkfields">' +
        '<label class="uq-fld uq-lkf-code"><span>' + esc(t('lkCode')) + '</span>' +
          '<input class="uq-input uq-input-lg" id="uqLkCode" data-uq-lk="code" type="text" inputmode="text" autocapitalize="characters" autocorrect="off" spellcheck="false" maxlength="24" value="' + esc(L.code || '') + '" placeholder="' + esc(t('lkCodePh')) + '"></label>' +
        '<label class="uq-fld uq-lkf-last"><span>' + esc(t('lkLast4')) + '</span>' +
          '<input class="uq-input uq-input-lg" id="uqLkLast" data-uq-lk="last4" type="tel" inputmode="numeric" maxlength="4" value="' + esc(L.last4 || '') + '" placeholder="' + esc(t('lkLast4Ph')) + '"></label>' +
        '<button type="submit" class="uq-btn uq-btn-primary uq-lkgo" id="uqLkGo" data-uq-lk-go' + (L.busy ? ' disabled aria-busy="true"' : '') + '>' + (L.busy ? '<span class="uq-spin" aria-hidden="true"></span> ' + esc(t('lkBusy')) : '🔓 ' + esc(t('lkGo'))) + '</button>' +
      '</div>' +
      '<div class="uq-lk-err" id="uqLkErr" role="alert"' + (err ? '' : ' hidden') + '>⚠️ ' + esc(err) + '</div>' +
    '</form>';
  }

  function lookupHTML() {
    var L = S.lookup || {};
    return '<div class="uq-myview uq-lkview">' +
      '<div class="uq-hero"><span class="uq-kicker">' + esc(t('lkKick')) + '</span><h1 id="uqH1">🔐 ' + esc(t('lkTitle')) + '</h1><p>' + esc(t('lkSub')) + '</p></div>' +
      '<div class="uq-card uq-lkcard">' +
        lookupFormHTML(false) +
        '<p class="uq-lk-note">🔒 ' + esc(t('lkNote')) + '</p>' +
      '</div>' +
      '<div class="uq-done-acts">' +
        '<button type="button" class="uq-btn" data-uq-my>📋 ' + esc(t('myQuotes')) + '</button>' +
        '<button type="button" class="uq-btn uq-btn-ghost" data-uq-close>' + esc(t('closeBtn')) + '</button>' +
      '</div>' +
    '</div>';
  }

  function detailRows(it) {
    var ch = CH[it.channel] ? it.channel : 'group';
    var f = it.f || {};
    var rows = [];
    rows.push([t('sumChannel'), CH[ch].emo + ' ' + chLabel(ch)]);
    if (it.modules && it.modules.length) rows.push([t('sumMods'), modLabelsOf(it.modules).join(' · ')]);
    if (ch === 'teacher') rows.push([t('sumOwn'), it.own_hotel ? t('yes') : t('no')]);
    if (it.event_title) rows.push([t('sumEvent'), it.event_title]);
    var rp = it.region_path || (it.region_code ? uqCodePath(it.region_code) : '');
    if (rp) rows.push([t('sumRegion'), rp]);
    if (f.dest) rows.push([t('sumDest'), f.dest]);
    if (f.date || f.nights || f.days) rows.push([t('sumWhen'), whenText(f)]);
    if (f.pax) rows.push([t('sumPax'), t('paxUnit').replace('{n}', f.pax)]);
    if (it.ai_type) rows.push([t('sumType'), t('t_' + it.ai_type)]);
    if (it.ai_extras && it.ai_extras.length) rows.push([t('requestLb'), it.ai_extras.map(function (x) { return t('x_' + x); }).join(', ')]);
    if (it.ai_budget) rows.push([t('budgetLb'), it.ai_budget]);
    if (ch === 'corp' && f.company) rows.push([t('f_company'), f.company]);
    if (ch === 'corp' && f.card) rows.push([t('c_card'), t('yes')]);
    if (ch === 'gov' && f.org) rows.push([t('f_org'), f.org]);
    if (ch === 'gov') {
      var lv = t('lv_normal');
      for (var i = 0; i < LEVEL_KEYS.length; i++) if (LEVEL_KEYS[i][0] === f.level) lv = t(LEVEL_KEYS[i][1]);
      rows.push([t('f_level'), lv]);
    }
    if (ch === 'teacher' && f.school) rows.push([t('f_school'), f.school]);
    if (ch === 'group') {
      if (f.gtype) { var gt = f.gtype; for (var j = 0; j < GTYPE_KEYS.length; j++) if (GTYPE_KEYS[j][0] === f.gtype) gt = t(GTYPE_KEYS[j][1]); rows.push([t('f_gtype'), gt]); }
      if (f.hgrade) { var hg = f.hgrade; for (var k = 0; k < HGRADE_KEYS.length; k++) if (HGRADE_KEYS[k][0] === f.hgrade) hg = t(HGRADE_KEYS[k][1]); rows.push([t('f_hgrade'), hg]); }
    }
    if (it.pick && it.pick.code) rows.push([t('sumPicked'), it.pick.name + ' (' + it.pick.code + ')']);
    if (it.attach && it.attach.name) rows.push([t('sumAttach'), it.attach.name]);
    if (it.last_diff && it.last_diff.length && Number(it.rev) > 1) rows.push([t('diffTitle'), it.last_diff.join(' / ')]);
    if (f.name) rows.push([t('f_name'), f.name]);
    if (f.phone) rows.push([t('f_phone'), f.phone]);
    if (f.email) rows.push([t('f_email'), f.email]);
    return rows;
  }

  function detailHTML() {
    loadMyQuotes();
    var it = findMyQuote(S.detailCode) || (S.myQuotes || [])[0];
    if (!it) return lookupHTML();
    var ch = CH[it.channel] ? it.channel : 'group';
    var rev = Number(it.rev) || 1;
    var mods = (it.modules || []).map(function (m) { return '<span class="uq-mchip">' + MOD_EMO[m] + ' ' + esc(t('mod_' + m)) + '</span>'; }).join('');
    var rows = detailRows(it);
    var f = it.f || {};
    var memoLb = t('f_memo').replace(/\s*[\(（].*[\)）]\s*$/, '');
    return '<div class="uq-myview uq-detailview">' +
      '<div class="uq-hero"><span class="uq-kicker">' + esc(t('lkKick')) + '</span><h1 id="uqH1">🗂️ ' + esc(t('lkDetailTitle')) + '</h1><p>' + esc(t('lkDetailSub')) + '</p></div>' +
      '<article class="uq-mycard uq-detailcard" id="uqDetailCard" data-uq-mycode="' + esc(it.code) + '">' +
        '<div class="uq-mycard-hd"><b>' + esc(it.code) + '</b><span class="uq-vbadge on">v' + esc(String(rev)) + '</span></div>' +
        '<div class="uq-mycard-ch">' + CH[ch].emo + ' ' + esc(chLabel(ch)) + (it.own_hotel ? ' · ' + esc(t('ownChip')) : '') +
          (it.loaded_from === 'server' ? ' <span class="uq-vbadge">☁ ' + esc(t('lkLoadOk')) + '</span>' : '') + '</div>' +
        '<div class="uq-sum-mods">' + mods + '</div>' +
        '<dl class="uq-sum-dl">' + rows.map(function (r) {
          return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>';
        }).join('') + '</dl>' +
        (f.memo ? '<div class="uq-detail-memo"><b>' + esc(memoLb) + '</b><p>' + esc(f.memo) + '</p></div>' : '') +
        '<button type="button" class="uq-btn uq-btn-primary uq-myedit" data-uq-edit="' + esc(it.code) + '">' + esc(t('myEdit')) + '</button>' +
      '</article>' +
      '<div class="uq-done-acts">' +
        '<button type="button" class="uq-btn" data-uq-my>📋 ' + esc(t('myQuotes')) + '</button>' +
        '<button type="button" class="uq-btn" data-uq-open-lookup>🔐 ' + esc(t('lkAnother')) + '</button>' +
        '<button type="button" class="uq-btn uq-btn-ghost" data-uq-close>' + esc(t('closeBtn')) + '</button>' +
      '</div>' +
    '</div>';
  }

  function listHTML() {
    loadMyQuotes();
    var list = S.myQuotes || [];
    return '<div class="uq-myview">' +
      '<div class="uq-hero"><span class="uq-kicker">' + esc(t('kicker')) + '</span><h1 id="uqH1">📋 ' + esc(t('myTitle')) + '</h1><p>' + esc(t('mySub')) + '</p></div>' +
      '<section class="uq-card uq-lkcard uq-lkcard-mini" id="uqLkCard">' +
        '<div class="uq-card-hd"><b>🔐 ' + esc(t('lkCardTitle')) + '</b><small>' + esc(t('lkCardSub')) + '</small></div>' +
        lookupFormHTML(true) +
        '<p class="uq-lk-note">🔒 ' + esc(t('lkNote')) + '</p>' +
      '</section>' +
      (list.length
        ? '<div class="uq-mylist">' + list.map(myQuoteCardHTML).join('') + '</div>'
        : '<div class="uq-emptymy">📭 ' + esc(t('myEmpty')) + '</div>') +
      '<div class="uq-done-acts">' +
        '<button type="button" class="uq-btn" data-uq-myback>' + esc(t('myBack')) + '</button>' +
        '<button type="button" class="uq-btn" data-uq-new>＋ ' + esc(t('newBtn')) + '</button>' +
        '<button type="button" class="uq-btn uq-btn-ghost" data-uq-close>' + esc(t('closeBtn')) + '</button>' +
      '</div></div>';
  }

  function formHTML() {
    var f = S.f;
    var destChips = DEST_CHIPS.map(function (k) {
      var lab = t(k);
      return '<button type="button" class="uq-qchip" data-uq-dest="' + esc(lab) + '">' + esc(lab) + '</button>';
    }).join('');
    var paxChips = PAX_CHIPS.map(function (n) {
      return '<button type="button" class="uq-qchip" data-uq-pax="' + n + '">' + esc(t('paxUnit').replace('{n}', n)) + '</button>';
    }).join('');
    return '' +
      '<form id="uqForm" class="uq-form" novalidate autocomplete="off">' +
      '<div class="uq-hero">' +
        '<span class="uq-kicker">' + esc(t('kicker')) + '</span>' +
        '<h1 id="uqH1">' + esc(t('h1')) + '</h1>' +
        '<p>' + esc(t('lead')) + '</p>' +
      '</div>' +
      (S.editCode ? '<div class="uq-editbar" id="uqEditBar"><span class="uq-vbadge">v' + esc(String(S.editRev || 1)) + '</span> <b>' + esc(t('editBanner')) + '</b> · <code>' + esc(S.editCode) + '</code></div>' : '') +
      /* ✨ AI 자동 채우기 + 파일 올리기 (기존 단체·맞춤 문의 알짜 기능) */
      '<details class="uq-ai" id="uqAi"' + (S.aiOpen ? ' open' : '') + '>' +
        '<summary class="uq-ai-sum"><span class="uq-ai-ic" aria-hidden="true">✨</span><span class="uq-ai-t"><b>' + esc(t('aiTitle')) + '</b><small>' + esc(t('aiSub')) + '</small></span></summary>' +
        '<div class="uq-ai-body">' +
          '<textarea class="uq-input uq-ta" id="uqAiText" rows="2" maxlength="1500" placeholder="' + esc(t('aiPh')) + '">' + esc(S.aiMemo || '') + '</textarea>' +
          '<div class="uq-ai-row">' +
            '<label class="uq-ai-file" for="uqAiFile"><span aria-hidden="true">📎</span><span class="uq-ai-file-t">' + esc(t('fileBtn')) + '<small>' + esc(t('fileSub')) + '</small></span></label>' +
            '<input id="uqAiFile" type="file" accept=".pdf,.xlsx,.xls,.docx,.txt,.csv,image/*" hidden>' +
            '<button type="button" class="uq-btn uq-btn-primary uq-ai-go" id="uqAiGo">' + esc(t('aiGo')) + '</button>' +
          '</div>' +
          '<div class="uq-ai-files" id="uqAiFiles"' + (S.attach && S.attach.name ? '' : ' hidden') + '>' + (S.attach && S.attach.name ? '<span class="uq-fchip' + (S.attach.status === 'err' ? ' err' : ' ok') + '">📄 <b>' + esc(S.attach.name) + '</b> <i>' + esc(S.attach.status === 'ok' ? ('(' + [S.attach.kind, (S.attach.chars || 0).toLocaleString('ko-KR') + '자'].filter(Boolean).join(' · ') + ')') : t(S.attach.status === 'err' ? 'fileNoText' : 'fileReading')) + '</i></span>' : '') + '</div>' +
          '<p class="uq-ai-hint">' + esc(t('fileHint')) + '</p>' +
          '<div class="uq-ai-status" id="uqAiStatus" role="status" aria-live="polite"></div>' +
        '</div>' +
      '</details>' +
      '<div class="uq-tabs" id="uqTabs" role="tablist" aria-label="' + esc(t('tabsAria')) + '">' + tabHTML() + '</div>' +
      '<div class="uq-eventbar" id="uqEventBar"' + (S.eventTitle ? '' : ' hidden') + '>' +
        '<span aria-hidden="true">📌</span><b>' + esc(S.eventTitle) + '</b></div>' +
      '<section class="uq-card">' +
        '<div class="uq-card-hd"><b><span class="uq-num" aria-hidden="true">1</span>' + esc(t('modsTitle')) + '</b><small>' + esc(t('modsSub')) + '</small></div>' +
        '<div class="uq-mods" id="uqMods">' + modsHTML() + '</div>' +
        '<div class="uq-ownbadge" id="uqOwnBadge"' + (ownBadgeHTML() ? '' : ' hidden') + '>' + ownBadgeHTML() + '</div>' +
      '</section>' +
      '<section class="uq-card">' +
        '<div class="uq-card-hd"><b><span class="uq-num" aria-hidden="true">2</span>' + esc(t('extraTitle')) + '</b></div>' +
        '<div class="uq-extra" id="uqExtra">' + extraHTML() + '</div>' +
      '</section>' +
      '<section class="uq-card">' +
        '<div class="uq-card-hd"><b><span class="uq-num" aria-hidden="true">3</span>' + esc(t('commonTitle')) + '</b></div>' +
        '<div class="uq-grp">' +
          '<label class="uq-fld uq-fld-dest"><span>' + esc(t('f_dest')) + '</span>' +
            '<input class="uq-input uq-input-lg" type="text" maxlength="60" data-uq-f="dest" id="uqDest" value="' + esc(f.dest) + '" placeholder="' + esc(t('ph_dest')) + '"></label>' +
          '<div class="uq-rrsel" id="uqRrSel"' + (S.regionCode ? '' : ' hidden') + '>' +
            '<span class="uq-rrpath" id="uqRrPath"></span>' +
            '<button type="button" class="uq-rrchg" data-uq-rr-toggle>' + esc(t('rrChange')) + '</button>' +
          '</div>' +
          '<button type="button" class="uq-rropen" id="uqRrOpen" data-uq-rr-toggle' + (S.regionCode ? ' hidden' : '') + '>🗺️ ' + esc(t('rrOpen')) + '</button>' +
          '<div class="uq-rrwrap" id="uqRrWrap"' + (S.rrOpen ? '' : ' hidden') + '><div id="uqRR"></div></div>' +
          '<div class="uq-qchips" role="group" aria-label="' + esc(t('f_dest')) + '">' + destChips + '</div>' +
          '<div class="uq-remark" id="uqRemark" hidden></div>' +
          '<div class="uq-recs" id="uqRecs" hidden></div>' +
        '</div>' +
        '<div class="uq-grp">' +
          '<div class="uq-glb">' + esc(t('f_when')) + '</div>' +
          '<div class="uq-when">' +
            '<label class="uq-fld"><span>' + esc(t('f_date')) + '</span>' +
              '<input class="uq-input" type="date" data-uq-f="date" value="' + esc(f.date) + '"></label>' +
            '<label class="uq-fld uq-fld-num"><span>' + esc(t('f_nights')) + '</span>' +
              '<input class="uq-input" type="number" inputmode="numeric" min="0" max="60" data-uq-f="nights" value="' + esc(f.nights) + '" placeholder="' + esc(t('ph_nights')) + '"></label>' +
            '<label class="uq-fld uq-fld-num"><span>' + esc(t('f_days')) + '</span>' +
              '<input class="uq-input" type="number" inputmode="numeric" min="1" max="90" data-uq-f="days" value="' + esc(f.days) + '" placeholder="' + esc(t('ph_days')) + '"></label>' +
          '</div>' +
        '</div>' +
        '<div class="uq-grp">' +
          '<div class="uq-glb">' + esc(t('f_pax')) + '</div>' +
          '<div class="uq-paxrow">' +
            '<label class="uq-fld uq-fld-pax"><span class="uq-sr">' + esc(t('f_pax')) + '</span>' +
              '<input class="uq-input uq-input-lg" type="number" inputmode="numeric" min="1" max="2000" data-uq-f="pax" id="uqPax" value="' + esc(f.pax) + '" placeholder="' + esc(t('ph_pax')) + '"></label>' +
            '<div class="uq-qchips uq-qchips-pax" role="group" aria-label="' + esc(t('f_pax')) + '">' + paxChips + '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +
      '<section class="uq-card">' +
        '<div class="uq-card-hd"><b><span class="uq-num" aria-hidden="true">4</span>' + esc(t('contactTitle')) + '</b></div>' +
        '<div class="uq-two">' +
          '<label class="uq-fld"><span>' + esc(t('f_name')) + '</span>' +
            '<input class="uq-input" type="text" maxlength="40" autocomplete="name" data-uq-f="name" value="' + esc(f.name) + '" placeholder="' + esc(t('ph_name')) + '"></label>' +
          '<label class="uq-fld"><span>' + esc(t('f_phone')) + '</span>' +
            '<input class="uq-input" type="tel" maxlength="30" inputmode="tel" autocomplete="tel" data-uq-f="phone" value="' + esc(f.phone) + '" placeholder="010-0000-0000"></label>' +
        '</div>' +
        '<label class="uq-fld"><span>' + esc(t('f_email')) + '</span>' +
          '<input class="uq-input" type="email" maxlength="80" autocomplete="email" data-uq-f="email" value="' + esc(f.email) + '" placeholder="you@example.com"></label>' +
        '<label class="uq-fld"><span>' + esc(t('f_memo')) + '</span>' +
          '<textarea class="uq-input uq-ta" rows="2" maxlength="800" data-uq-f="memo" placeholder="' + esc(t('ph_memo')) + '">' + esc(f.memo) + '</textarea></label>' +
        '<label class="uq-ck uq-ck-agree"><input type="checkbox" data-uq-f="agree"' + (f.agree ? ' checked' : '') + '><span class="uq-ck-box" aria-hidden="true"></span>' +
          '<span class="uq-ck-tx">' + esc(t('agree')) + ' <a href="/privacy.html" target="_blank" rel="noopener">' + esc(t('privacy')) + '</a></span></label>' +
        '<div class="uq-err" id="uqErr" role="alert"' + (S.fail ? '' : ' hidden') + '>' + (S.fail ? '<b>⚠️ ' + esc(t('failTitle')) + '</b><span>' + esc(t('failSub')) + '</span>' : '') + '</div>' +
        '<button type="submit" class="uq-btn uq-btn-primary uq-submit" id="uqSubmit"' + (S.busy ? ' disabled aria-busy="true"' : '') + '>' +
          (S.busy ? '<span class="uq-spin" aria-hidden="true"></span> ' + esc(t('sending')) : (S.editCode ? '✏️ ' + esc(t('editSave')) + ' (v' + ((Number(S.editRev) || 1) + 1) + ')' : '⚡ ' + esc(t('submit')))) + '</button>' +
        '<p class="uq-fine">🔒 ' + esc(t('est')) + ' · ' + esc(t('doneSub')) + '</p>' +
      '</section>' +
      '</form>';
  }

  function doneHTML() {
    var d = S.done || {};
    var ch = d.channel || S.channel;
    var rev = Number(d.rev || 1) || 1;
    var mods = (d.modules || []).map(function (m) { return '<span class="uq-mchip">' + MOD_EMO[m] + ' ' + esc(t('mod_' + m)) + '</span>'; }).join('');
    var rows = [];
    rows.push([t('sumChannel'), CH[ch].emo + ' ' + chLabel(ch)]);
    if (d.modules && d.modules.length) rows.push([t('sumMods'), modLabelsOf(d.modules).join(' · ')]);
    if (ch === 'teacher') rows.push([t('sumOwn'), d.own_hotel ? t('yes') : t('no')]);
    if (d.event_title) rows.push([t('sumEvent'), d.event_title]);
    if (d.region_path) rows.push([t('sumRegion'), d.region_path]);
    if (d.dest) rows.push([t('sumDest'), d.dest]);
    if (d.date || d.nights || d.days) rows.push([t('sumWhen'), whenText(d)]);
    if (d.pax) rows.push([t('sumPax'), t('paxUnit').replace('{n}', d.pax)]);
    if (d.ai_type) rows.push([t('sumType'), t('t_' + d.ai_type)]);
    if (d.pick) rows.push([t('sumPicked'), d.pick.name + ' (' + d.pick.code + ')']);
    if (d.extra) rows.push([t('sumExtra'), d.extra]);
    var diffBox = '';
    if (rev > 1) {
      var dl = (d.diff && d.diff.length) ? ('<ul>' + d.diff.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>') : '<p class="nt">' + esc(t('diffNone')) + '</p>';
      diffBox = '<div class="uq-diff"><b>🔄 ' + esc(t('diffTitle')) + ' · v' + esc(String(rev)) + '</b>' + dl + '</div>';
    }
    return '' +
      '<div class="uq-done">' +
        '<div class="uq-done-ic" aria-hidden="true">✓</div>' +
        '<p class="uq-done-kick">MEMBERS TOUR · QUOTE RECEIVED' + (rev > 1 ? ' · <span class="uq-vbadge on">v' + esc(String(rev)) + '</span>' : ' · <span class="uq-vbadge">v1</span>') + '</p>' +
        '<h2 id="uqH1">' + esc(t('doneTitle')) + '</h2>' +
        '<p class="uq-done-sub">' + esc(t('doneSub')) + '</p>' +
        '<div class="uq-code"><span>' + esc(t('doneRef')) + '</span><b id="uqCode">' + esc(d.code || '') + '</b><span class="uq-vbadge on" id="uqRevBadge">v' + esc(String(rev)) + '</span></div>' +
        diffBox +
        '<div class="uq-sum">' +
          '<div class="uq-sum-hd"><b>' + esc(t('sumTitle')) + '</b></div>' +
          '<div class="uq-sum-mods">' + mods + '</div>' +
          '<dl class="uq-sum-dl">' + rows.map(function (r) {
            return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>';
          }).join('') + '</dl>' +
        '</div>' +
        '<div class="uq-route"><b>🧭 ' + esc(t('routeLabel')) + '</b><p>' + esc(t(CH[ch].route)) + '</p></div>' +
        '<div class="uq-linkbox" id="uqLinkBox">' +
          '<p class="uq-linkline" id="uqLinkLine">🔗 ' + esc(quoteLinkLine(d.code || '')) + '</p>' +
          '<div class="uq-linkacts"><button type="button" class="uq-btn" data-uq-copy-link>' + esc(t('lkCopyLink')) + '</button></div>' +
          '<p class="uq-linknote">🔒 ' + esc(t('lkLinkNote')) + '</p>' +
        '</div>' +
        '<div class="uq-done-acts">' +
          '<button type="button" class="uq-btn uq-btn-primary" data-uq-copy>📋 ' + esc(t('copyBtn')) + '</button>' +
          '<button type="button" class="uq-btn" data-uq-my>📋 ' + esc(t('myQuotes')) + '</button>' +
          '<button type="button" class="uq-btn" data-uq-new>＋ ' + esc(t('newBtn')) + '</button>' +
          '<button type="button" class="uq-btn uq-btn-ghost" data-uq-close>' + esc(t('closeBtn')) + '</button>' +
        '</div>' +
      '</div>';
  }
  function modLabelsOf(list) {
    return MODS.filter(function (m) { return list.indexOf(m) >= 0; }).map(function (m) { return t('mod_' + m); });
  }
  function whenText(d) {
    var parts = [];
    if (d.date) parts.push(d.date);
    var dur = [];
    if (d.nights) dur.push(d.nights + t('f_nights'));
    if (d.days) dur.push(d.days + t('f_days'));
    if (dur.length) parts.push(dur.join(' '));
    return parts.join(' · ');
  }

  /* ------------------------------------------------------------ 동적 그리기 (탭 · 칩) */
  function paintMods() {
    var tabs = $('uqTabs'); if (tabs) tabs.innerHTML = tabHTML();
    var mods = $('uqMods'); if (mods) mods.innerHTML = modsHTML();
    var badge = $('uqOwnBadge'); if (badge) { var b = ownBadgeHTML(); badge.hidden = !b; badge.innerHTML = b; }
  }
  function paintExtra() {
    var extra = $('uqExtra'); if (extra) extra.innerHTML = extraHTML();
  }
  function paintDyn() { paintMods(); paintExtra(); }

  function paintLabels() {
    var ov = $('uqOverlay'); if (!ov) return;
    ov.setAttribute('data-uq-lang', S.lang);
    Array.prototype.forEach.call(ov.querySelectorAll('[data-uq-t]'), function (el) {
      el.textContent = t(el.getAttribute('data-uq-t'));
    });
    var cl = ov.querySelector('[data-uq-close]');
    if (cl) cl.setAttribute('aria-label', S.lang === 'ko' ? '닫기' : S.lang === 'ja' ? '閉じる' : S.lang === 'zh' ? '关闭' : 'Close');
  }

  function paintAll() {
    var ov = ensureOverlay();
    S.builtLang = S.lang;
    ov.setAttribute('data-uq-lang', S.lang);
    paintLabels();
    refreshMyBtn();
    var host = $('uqContent'); if (!host) return;
    S.rrPicker = null;
    if (S.view === 'list') host.innerHTML = listHTML();
    else if (S.view === 'lookup') host.innerHTML = lookupHTML();
    else if (S.view === 'detail') host.innerHTML = detailHTML();
    else if (S.done) host.innerHTML = doneHTML();
    else host.innerHTML = formHTML();
    if (S.view === 'form' && !S.done) { try { paintRegion(); } catch (e0) { } }
    var sc = $('uqScroll'); if (sc) sc.scrollTop = 0;
  }

  /* ------------------------------------------------------------ 열기 / 닫기 */
  function resetState() {
    S.f = blankF(); S.mods = {}; S.ownHotel = false; S.eventTitle = ''; S.corpCode = '';
    S.code = ''; S.crid = ''; S.done = null; S.fail = null; S.busy = false; S.lastPayload = null;
    S.view = 'form'; S.editCode = ''; S.editRev = 0;
    S.regionCode = ''; S.rrOpen = false; S.rrPicker = null;
    S.aiBusy = false; S.aiType = ''; S.aiExtras = []; S.aiBudget = ''; S.aiHotel = ''; S.attach = null;
    S.aiOpen = false; S.aiMemo = '';
    S.pick = null;
    S.lookup = { code: '', last4: '', busy: false, error: '', from: '' };
    S.detailCode = '';
  }

  function mapRegionText(preset) {
    if (!preset) return '';
    if (preset.dest) return String(preset.dest);
    var r = preset.region ? String(preset.region) : '';
    if (!r) return '';
    try {
      if (typeof window.gaiRegionByKey === 'function' && typeof window.gaiRegionLabel === 'function') {
        var reg = window.gaiRegionByKey(r);
        if (reg) return String(window.gaiRegionLabel(reg) || r);
      }
    } catch (e0) { }
    var map = { korea: '한국', japan: '일본', china: '중국', taiwan: '대만', thailand: '태국', vietnam: '베트남', sea: '동남아', sea_other: '동남아', europe: '유럽', america: '미주', oceania: '대양주', russia_ca: '러시아·중앙아', africa: '아프리카' };
    return map[r] || r;
  }

  function applyPreset(preset) {
    preset = preset || {};
    var f = S.f;
    /* 채널 매핑 — 학단(school)은 교직원·학단 채널로 */
    if ((preset.etype && String(preset.etype).toLowerCase() === 'school') || preset.school) {
      S.channel = 'teacher';
      if (preset.school) { f.school = String(preset.school); if (!S.eventTitle) S.eventTitle = String(preset.school) + ' · ' + t('ch_teacher'); }
    }
    var reg = mapRegionText(preset);
    if (reg) f.dest = reg;
    if (preset.date) f.date = String(preset.date);
    if (preset.nights) f.nights = String(preset.nights);
    if (preset.days) f.days = String(preset.days);
    if (preset.pax) f.pax = String(preset.pax);
    if (preset.name) f.name = String(preset.name);
    if (preset.phone) f.phone = String(preset.phone);
    if (preset.email) f.email = String(preset.email);
    if (preset.company) f.company = String(preset.company);
    if (preset.org) f.org = String(preset.org);
    if (preset.gtype) f.gtype = String(preset.gtype);
    if (preset.hgrade) f.hgrade = String(preset.hgrade);
    if (preset.ownHotel) S.ownHotel = true;

    /* 메모 조립 — 기존 openGroupInquiry 프리셋(상품·허니문·텍스트·교직원 등)을 그대로 살린다 */
    var memos = [];
    if (preset.memo) memos.push(String(preset.memo));
    if (preset.text) memos.push(String(preset.text));
    if (preset.product || preset.code) {
      var pt = '「' + String(preset.product || '') + '」' + (preset.code ? ' (' + preset.code + ')' : '') + ' 상품 상담 문의';
      memos.push(pt);
    }
    if (preset.honey) memos.push('허니문 갈래: ' + String(preset.honey) + (preset.honeyKey ? ' (' + preset.honeyKey + ')' : ''));
    if (preset.religion) memos.push('성지순례: ' + String(preset.religion));
    if (preset.label && !S.eventTitle) S.eventTitle = String(preset.label);
    if (memos.length) f.memo = (f.memo ? f.memo + '\n' : '') + memos.join('\n');
    if (preset.event_title || preset.eventTitle) S.eventTitle = String(preset.event_title || preset.eventTitle);
    if (S.eventTitle) {
      /* 행사명만 따로 온 경우에도 메모 첫 줄에 남겨 손님이 맥락을 확인할 수 있게 */
      if (f.memo.indexOf(S.eventTitle) < 0 && preset.eventMemo) f.memo = (f.memo ? f.memo + '\n' : '') + preset.eventMemo;
    }
  }

  function open(opts) {
    opts = opts || {};
    resetState();
    S.lang = opts.lang ? normLang(opts.lang) : detectLang();
    S.channel = CH[opts.channel] ? opts.channel : 'group';
    S.source = opts.source ? String(opts.source) : 'tab';
    try { S.sourcePage = (location.pathname || '/') + (location.hash || ''); } catch (e0) { S.sourcePage = '/'; }
    if (opts.event_title || opts.eventTitle) S.eventTitle = String(opts.event_title || opts.eventTitle);
    if (opts.corpCode) S.corpCode = String(opts.corpCode);
    applyPreset(opts.preset || {});
    if (opts.event_title || opts.eventTitle) S.eventTitle = String(opts.event_title || opts.eventTitle);
    if (opts.corpCode) S.corpCode = String(opts.corpCode);
    S.forcedLang = !!opts.lang;
    /* 🗺 프리셋 지역(legacy region → RRV2 코드) · 목적지 글자에서 지역 코드 자동 선택 */
    var preObj = opts.preset || {};
    if (preObj.region && window.RRV2 && window.RRV2.codeForLegacy) {
      try { var cLeg = window.RRV2.codeForLegacy(String(preObj.region), preObj.sub ? String(preObj.sub) : ''); if (cLeg && uqRRNode(cLeg)) S.regionCode = cLeg; } catch (eLg) { }
    }
    if (!S.regionCode && S.f.dest) { var cDest = uqResolveCode(S.f.dest, true); if (cDest) S.regionCode = cDest; }
    loadMyQuotes();
    /* 자체 숙소 토글이 켜진 교직원 채널이면 호텔 모듈 제거 */
    if (S.ownHotel && S.channel === 'teacher') {
      var cur = modsOf('teacher');
      S.mods['teacher'] = cur.filter(function (m) { return m !== 'hotel'; });
    }
    /* 기존 시트·모달은 그대로 두고 그 위에 연다 — 닫으면 보던 화면(상품 상세 · /corp/ 전용관 · 뉴스 허브)으로 그대로 복귀.
       (통합 견적 오버레이 z-index 2147483100 > sheet 60 · news modal 80 · pptools 2147482950) */
    try {
      var dr = document.getElementById('mmMenuDrawer');
      if (dr && dr.classList.contains('on')) { var mc = document.getElementById('mmMenuClose'); if (mc) mc.click(); }
    } catch (e3) { }

    var ov = ensureOverlay();
    S.open = true;
    paintAll();
    ov.classList.add('on');
    ov.removeAttribute('aria-hidden');
    document.documentElement.classList.add('uq-lock');
    try { var f = ov.querySelector('[data-uq-f="dest"]'); if (f && !f.value) { /* no autofocus on mobile keyboard */ } } catch (e5) { }
    try { var sc = $('uqScroll'); if (sc) sc.scrollTop = 0; } catch (e6) { }
    return ov;
  }

  function close() {
    var ov = $('uqOverlay'); if (!ov || !ov.classList.contains('on')) return;
    ov.classList.remove('on');
    ov.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('uq-lock');
    S.open = false;
  }

  /* 🔐 v200 — 전용 링크(?quote=CODE) 자동 감지 · 「내 예약 › 내 견적서」 진입 */
  function openLookupView(code, from) {
    resetState();
    S.lang = detectLang();
    loadMyQuotes();
    S.view = 'lookup';
    S.source = 'lookup'; S.sourcePage = (location.pathname || '/') + (location.search || '');
    S.lookup = { code: normQuoteCode(code || ''), last4: '', busy: false, error: '', from: from || 'link' };
    try {
      var dr = document.getElementById('mmMenuDrawer');
      if (dr && dr.classList.contains('on')) { var mc = document.getElementById('mmMenuClose'); if (mc) mc.click(); }
    } catch (e3) { }
    var ov = ensureOverlay();
    S.open = true;
    paintAll();
    ov.classList.add('on');
    ov.removeAttribute('aria-hidden');
    document.documentElement.classList.add('uq-lock');
    var sc = $('uqScroll'); if (sc) sc.scrollTop = 0;
    return ov;
  }
  function openMyView(opts) {
    opts = opts || {};
    resetState();
    S.lang = opts.lang ? normLang(opts.lang) : detectLang();
    S.channel = CH[opts.channel] ? opts.channel : 'group';
    S.source = opts.source ? String(opts.source) : 'mybookings';
    try { S.sourcePage = (location.pathname || '/') + (location.hash || ''); } catch (e0) { S.sourcePage = '/'; }
    loadMyQuotes();
    S.view = 'list';
    S.lookup = { code: '', last4: '', busy: false, error: '', from: 'mybookings' };
    try {
      var dr = document.getElementById('mmMenuDrawer');
      if (dr && dr.classList.contains('on')) { var mc = document.getElementById('mmMenuClose'); if (mc) mc.click(); }
    } catch (e3) { }
    var ov = ensureOverlay();
    S.open = true;
    paintAll();
    ov.classList.add('on');
    ov.removeAttribute('aria-hidden');
    document.documentElement.classList.add('uq-lock');
    var sc = $('uqScroll'); if (sc) sc.scrollTop = 0;
    return ov;
  }
  function quoteFromUrl() {
    try {
      var m = String(location.search || '').match(/[?&]quote=([^&#]*)/i);
      if (!m) return '';
      return normQuoteCode(trim(decodeURIComponent(m[1].replace(/\+/g, ' '))));
    } catch (e) { return ''; }
  }
  var LINK_OPENED = false;
  function maybeOpenQuoteLink() {
    if (LINK_OPENED) return; LINK_OPENED = true;
    var q = quoteFromUrl();
    if (!q) return;
    openLookupView(q, 'link');
  }
  /* 🔐 v201 — 정식 오픈 전 입장 잠금(#mmGate · lock-gate.js)이 켜져 있는 동안에는
     lock-gate.js 가 body 의 다른 자식(견적 모달 포함)에 inert 를 걸어 입력·버튼이 모두 막힌다.
     게이트 위에 떠 있는 '죽은 모달'(z-index 2147483100 > 게이트 2147483000)이 되지 않도록,
     잠금 중이면 게이트를 통과한 뒤에 연다. */
  function gateLocked() {
    return !!(document.getElementById('mmGate') || document.documentElement.classList.contains('mm-locked'));
  }
  function openQuoteLinkWhenUnlocked() {
    if (!quoteFromUrl()) return;
    if (!gateLocked()) { maybeOpenQuoteLink(); return; }
    var started = false;
    var mo = null, tm = 0;
    function finish() {
      if (started || gateLocked()) return;
      started = true;
      try { if (mo) mo.disconnect(); } catch (e0) { }
      try { if (tm) clearInterval(tm); } catch (e1) { }
      try { document.removeEventListener('visibilitychange', finish); } catch (e2) { }
      try { window.removeEventListener('pageshow', finish); } catch (e3) { }
      maybeOpenQuoteLink();
    }
    try {
      mo = new MutationObserver(finish);
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
      mo.observe(document.body, { childList: true });
    } catch (e4) { mo = null; }
    tm = setInterval(finish, 300);
    document.addEventListener('visibilitychange', finish);
    window.addEventListener('pageshow', finish);
  }

  /* ------------------------------------------------------------ 입력 처리 */
  function onInput(e) {
    var el = e.target; if (!el || !el.getAttribute) return;
    if (el.getAttribute('data-uq-lk')) {
      var lk = el.getAttribute('data-uq-lk');
      if (!S.lookup) S.lookup = { code: '', last4: '', busy: false, error: '', from: '' };
      if (lk === 'last4') {
        var d4 = String(el.value || '').replace(/[^0-9]/g, '').slice(0, 4);
        if (el.value !== d4) el.value = d4;
        S.lookup.last4 = d4;
      } else { S.lookup.code = normQuoteCode(el.value); }
      if (S.lookup.error) { S.lookup.error = ''; var eb = $('uqLkErr'); if (eb) eb.hidden = true; }
      return;
    }
    if (el.id === 'uqAiText') { S.aiMemo = el.value; return; }
    var k = el.getAttribute('data-uq-f'); if (!k) return;
    if (el.type === 'checkbox') return;
    var v = el.value;
    if (k === 'nights' || k === 'days' || k === 'pax') v = String(v || '').replace(/[^\d]/g, '').slice(0, 4);
    S.f[k] = v;
    if (k === 'dest') {
      clearTimeout(S._destT);
      S._destT = setTimeout(function () { try { uqOnDestText(String(S.f.dest || '')); } catch (e0) { } }, 450);
    }
  }
  function onChange(e) {
    var el = e.target; if (!el) return;
    if (el.id === 'uqAiFile') { var fl = el.files && el.files[0]; try { el.value = ''; } catch (eF) { } if (fl) uqAiFileChange(fl); return; }
    if (el.hasAttribute && el.hasAttribute('data-uq-own')) {
      S.ownHotel = !!el.checked;
      if (S.ownHotel) {
        S.mods['teacher'] = modsOf('teacher').filter(function (m) { return m !== 'hotel'; });
      }
      paintMods();
      return;
    }
    var k = el.getAttribute && el.getAttribute('data-uq-f'); if (!k) return;
    if (el.type === 'checkbox') S.f[k] = !!el.checked;
    else S.f[k] = el.value;
    if (k === 'date' || k === 'nights' || k === 'days' || k === 'pax') { /* keep */ }
  }

  function toast(msg) {
    var el = $('uqToast'); if (!el) return;
    el.textContent = msg || '';
    el.classList.add('on');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove('on'); }, 2000);
  }

  function onClick(e) {
    var tEl = e.target && e.target.closest ? e.target.closest('[data-uq-close],[data-uq-tab],[data-uq-mod],[data-uq-dest],[data-uq-pax],[data-uq-copy],[data-uq-copy-link],[data-uq-open-lookup],[data-uq-new],[data-uq-rr-toggle],[data-uq-rec],[data-uq-my],[data-uq-myback],[data-uq-edit],#uqAiGo') : null;
    if (!tEl) return;
    if (tEl.id === 'uqAiGo') { e.preventDefault(); try { uqAiRun(); } catch (eA) { } return; }
    if (tEl.hasAttribute('data-uq-close')) { e.preventDefault(); close(); return; }
    if (tEl.hasAttribute('data-uq-new')) { e.preventDefault(); var ch = S.channel, src = S.source, sp = S.sourcePage; var lg = S.lang; resetState(); S.channel = ch; S.source = src; S.sourcePage = sp; S.lang = lg; paintAll(); return; }
    if (tEl.hasAttribute('data-uq-copy')) { e.preventDefault(); copySummary(); return; }
    if (tEl.hasAttribute('data-uq-copy-link')) {
      e.preventDefault();
      var lcCode = (S.done && S.done.code) || S.detailCode || '';
      copyText(quoteLink(lcCode), function () { toast(t('lkLinkCopied')); });
      return;
    }
    if (tEl.hasAttribute('data-uq-open-lookup')) {
      e.preventDefault();
      S.lookup = { code: '', last4: '', busy: false, error: '', from: 'detail' };
      S.view = 'lookup'; paintAll(); return;
    }
    /* 📋 내 견적서 목록 ↔ 폼/완료 */
    if (tEl.hasAttribute('data-uq-my')) {
      e.preventDefault();
      loadMyQuotes();
      if (S.view === 'list') { S.view = S.done ? 'done' : 'form'; } else { S.view = 'list'; }
      paintAll(); return;
    }
    if (tEl.hasAttribute('data-uq-myback')) { e.preventDefault(); S.view = S.done ? 'done' : 'form'; paintAll(); return; }
    if (tEl.hasAttribute('data-uq-rr-toggle')) {
      e.preventDefault();
      S.rrOpen = !S.rrOpen;
      paintRegion();
      if (S.rrOpen) { var rr = $('uqRR'); if (rr && rr.scrollIntoView) { try { rr.scrollIntoView({ block: 'center' }); } catch (e1) { } } }
      return;
    }
    if (tEl.hasAttribute('data-uq-rec')) {
      e.preventDefault();
      var rc = tEl.getAttribute('data-uq-rec');
      var PR = window.PRODUCTS || [], pp = null;
      for (var pi = 0; pi < PR.length; pi++) if (PR[pi] && PR[pi].code === rc) { pp = PR[pi]; break; }
      if (pp) {
        var nm = (typeof window.pName === 'function') ? window.pName(pp) : (pp.ko || pp.en || rc);
        if (S.pick && S.pick.code === rc) S.pick = null;
        else { S.pick = { code: rc, name: nm }; toast(t('pickedToast')); }
        paintRecs();
      }
      return;
    }
    if (tEl.hasAttribute('data-uq-edit')) {
      e.preventDefault();
      var ec = tEl.getAttribute('data-uq-edit');
      var lit = null; for (var mi = 0; mi < (S.myQuotes || []).length; mi++) if (S.myQuotes[mi].code === ec) { lit = S.myQuotes[mi]; break; }
      if (!lit) return;
      applySnapshot(lit);
      S.editCode = lit.code; S.editRev = Number(lit.rev || 1) || 1;
      S.code = lit.code; S.crid = '';
      S.done = null; S.fail = null; S.view = 'form';
      S.aiMemo = (lit.ai_memo || '');
      paintAll();
      var h1 = $('uqH1'); if (h1 && h1.scrollIntoView) { try { h1.scrollIntoView({ block: 'start' }); } catch (e2) { } }
      return;
    }
    if ((function () { var v = tEl.getAttribute('data-uq-tab'); if (!v) return false; e.preventDefault(); switchChannel(v); return true; })()) return;
    var m = tEl.getAttribute('data-uq-mod');
    if (m) {
      e.preventDefault();
      if (S.channel === 'teacher' && S.ownHotel && m === 'hotel') { toast(t('ownBadge')); return; }
      var cur = modsOf(S.channel).slice();
      var i = cur.indexOf(m);
      if (i >= 0) cur.splice(i, 1); else cur.push(m);
      S.mods[S.channel] = cur;
      paintMods();
      return;
    }
    var dc = tEl.getAttribute('data-uq-dest');
    if (dc != null) {
      e.preventDefault();
      S.f.dest = dc;
      var inp = document.querySelector('#uqOverlay [data-uq-f="dest"]'); if (inp) inp.value = dc;
      try { uqOnDestText(dc); } catch (e3) { }
      return;
    }
    var pc = tEl.getAttribute('data-uq-pax');
    if (pc != null) {
      e.preventDefault();
      S.f.pax = String(pc);
      var pin = document.querySelector('#uqOverlay [data-uq-f="pax"]'); if (pin) pin.value = String(pc);
      return;
    }
  }

  function switchChannel(ch) {
    if (!CH[ch] || S.channel === ch) return;
    S.channel = ch;
    if (ch === 'teacher' && S.ownHotel) {
      S.mods['teacher'] = modsOf('teacher').filter(function (m) { return m !== 'hotel'; });
    }
    paintDyn();
    var eb = $('uqEventBar'); if (eb) { eb.hidden = !S.eventTitle; }
  }

  /* ------------------------------------------------------------ 코드 / 메시지 */
  function genCode(ch) {
    var d = new Date();
    var s = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', r = '';
    try {
      if (window.crypto && window.crypto.getRandomValues) {
        var b = window.crypto.getRandomValues(new Uint8Array(4));
        for (var i = 0; i < 4; i++) r += s.charAt(b[i] % s.length);
      }
    } catch (e0) { r = ''; }
    while (r.length < 4) r += s.charAt(Math.floor(Math.random() * s.length));
    return CH[ch].prefix + '-' + String(d.getFullYear()).slice(2) + pad2(d.getMonth() + 1) + pad2(d.getDate()) + '-' + r;
  }
  function uuid() {
    try { if (window.crypto && typeof crypto.randomUUID === 'function') return crypto.randomUUID(); } catch (e0) { }
    var b = new Uint8Array(16), h = '0123456789abcdef', s = '', i;
    try { crypto.getRandomValues(b); } catch (e2) { for (i = 0; i < 16; i++) b[i] = Math.floor(Math.random() * 256); }
    b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80;
    for (i = 0; i < 16; i++) { s += h.charAt(b[i] >> 4) + h.charAt(b[i] & 15); if (i === 3 || i === 5 || i === 7 || i === 9) s += '-'; }
    return s;
  }

  function extraLine(ch) {
    var f = S.f;
    if (ch === 'corp') {
      var a = [];
      if (f.company) a.push(t('f_company') + ': ' + f.company);
      if (f.card) a.push(t('c_card'));
      return a.join(' · ');
    }
    if (ch === 'gov') {
      var b = [];
      if (f.org) b.push(t('f_org') + ': ' + f.org);
      for (var i = 0; i < LEVEL_KEYS.length; i++) if (LEVEL_KEYS[i][0] === f.level) b.push(t('f_level') + ': ' + t(LEVEL_KEYS[i][1]));
      return b.join(' · ');
    }
    if (ch === 'teacher') return f.school ? (t('f_school') + ': ' + f.school) : '';
    var c = [];
    for (var j = 0; j < GTYPE_KEYS.length; j++) if (GTYPE_KEYS[j][0] === f.gtype && f.gtype) c.push(t('f_gtype') + ': ' + t(GTYPE_KEYS[j][1]));
    for (var k = 0; k < HGRADE_KEYS.length; k++) if (HGRADE_KEYS[k][0] === f.hgrade && f.hgrade) c.push(t('f_hgrade') + ': ' + t(HGRADE_KEYS[k][1]));
    return c.join(' · ');
  }

  function rrAncNames(code) {
    var R = uqRR(); if (!R || !R.ancestors || !code) return [];
    try { return (R.ancestors(code) || []).map(function (n) { return n.name_ko || ''; }).filter(Boolean); } catch (e) { return []; }
  }

  function buildMessage(code, crid, rev, diff) {
    var ch = S.channel, f = S.f;
    var mods = orderedMods(ch);
    var modLabels = modLabelsOf(mods);
    var chL = chLabel(ch);
    var anchor = trim(f.dest) || trim(S.eventTitle);
    var at = new Date().toISOString();
    rev = Number(rev || 1) || 1;
    var meta = {
      kind: 'unified_quote', v: VERSION, quote_code: code, rev: rev, channel: ch, channel_label: chL,
      modules: mods, own_hotel: ch === 'teacher' ? !!S.ownHotel : false,
      event_title: S.eventTitle || '', source: S.source, source_page: S.sourcePage,
      dest: trim(f.dest), date: trim(f.date), nights: f.nights ? Number(f.nights) : null, days: f.days ? Number(f.days) : null,
      pax: f.pax ? Number(f.pax) : null, lang: S.lang, at: at,
      link: quoteLink(code)
    };
    if (S.corpCode) meta.corp_code = S.corpCode;
    if (S.regionCode) { meta.region_code = S.regionCode; meta.region_path = uqCodePathKo(S.regionCode); }
    if (S.aiType) meta.event_type = S.aiType;
    if (S.aiExtras && S.aiExtras.length) meta.extras = S.aiExtras.slice();
    if (S.aiBudget) meta.budget = S.aiBudget;
    if (S.pick) meta.pick = S.pick.code;
    if (S.attach && S.attach.status === 'ok') meta.attach = { name: S.attach.name, kind: S.attach.kind, chars: S.attach.chars };
    if (rev > 1 && diff && diff.length) meta.diff = diff.slice();
    /* 🔐 v200 — 다른 기기에서 접수번호 + 연락처 끝 4자리로 불러올 때 입력값을 그대로 복원할 스냅샷 */
    meta.snap = {
      memo: trim(f.memo).slice(0, 800), company: trim(f.company).slice(0, 60), card: !!f.card,
      org: trim(f.org).slice(0, 80), level: f.level || 'normal', school: trim(f.school).slice(0, 80),
      gtype: f.gtype || '', hgrade: f.hgrade || ''
    };

    var L = [];
    L.push('[통합견적 · ' + chL + (rev > 1 ? ' · 수정 v' + rev : '') + '] ' + code + (anchor ? ' · ' + anchor : ''));
    L.push('접수번호: ' + code);
    L.push(quoteLinkLine(code));
    if (rev > 1) L.push('수정 버전: v' + rev + ' (같은 접수번호로 재요청)');
    L.push('채널: ' + chL + ' (' + ch + ')');
    L.push('선택 모듈: ' + (modLabels.length ? modLabels.join(', ') : '-'));
    if (ch === 'teacher') L.push('자체 숙소: ' + (S.ownHotel ? '예 (숙소 제외)' : '아니오'));
    if (S.eventTitle) L.push('행사명: ' + S.eventTitle);
    if (S.regionCode) {
      var anc = rrAncNames(S.regionCode);
      if (anc.length >= 2) L.push('지역: ' + anc[1]);
      if (anc.length >= 3) L.push('세부 지역: ' + anc[2]);
      L.push('지역 코드: ' + S.regionCode);
      L.push('지역 경로: ' + uqCodePathKo(S.regionCode));
    }
    if (trim(f.dest)) L.push('목적지: ' + trim(f.dest));
    if (trim(f.date)) L.push('출발일: ' + trim(f.date));
    if (f.nights || f.days) L.push('기간: ' + [f.nights ? f.nights + '박' : '', f.days ? f.days + '일' : ''].filter(Boolean).join(' '));
    if (f.pax) L.push('인원: ' + f.pax + '명');
    if (S.aiType) L.push('행사 유형: ' + t('t_' + S.aiType));
    if (S.aiExtras && S.aiExtras.length) L.push('요청 옵션: ' + S.aiExtras.map(function (x) { return t('x_' + x); }).join(', '));
    if (S.aiBudget) L.push('예산: ' + S.aiBudget);
    if (ch === 'corp' && f.company) L.push('회사명: ' + trim(f.company));
    if (ch === 'corp' && f.card) L.push('법인카드·세금계산서: 필요');
    if (ch === 'gov' && f.org) L.push('기관·부서명: ' + trim(f.org));
    if (ch === 'gov') {
      var lv = t('lv_normal');
      for (var i = 0; i < LEVEL_KEYS.length; i++) if (LEVEL_KEYS[i][0] === f.level) lv = t(LEVEL_KEYS[i][1]);
      L.push('의전·보안 등급: ' + lv);
    }
    if (ch === 'teacher' && f.school) L.push('학교·기관명: ' + trim(f.school));
    if (ch === 'group') {
      if (f.gtype) { var gt = f.gtype; for (var j = 0; j < GTYPE_KEYS.length; j++) if (GTYPE_KEYS[j][0] === f.gtype) gt = t(GTYPE_KEYS[j][1]); L.push('단체 유형: ' + gt); }
      if (f.hgrade) { var hg = f.hgrade; for (var k = 0; k < HGRADE_KEYS.length; k++) if (HGRADE_KEYS[k][0] === f.hgrade) hg = t(HGRADE_KEYS[k][1]); L.push('희망 호텔급: ' + hg); }
    }
    if (S.pick) L.push('관심 상품: ' + S.pick.name + ' (' + S.pick.code + ')');
    if (S.attach && S.attach.status === 'ok') {
      L.push('첨부 파일: ' + S.attach.name + ' (' + [S.attach.kind, (S.attach.chars || 0).toLocaleString('ko-KR') + '자 추출'].filter(Boolean).join(' · ') + ')');
      if (S.attach.summary) L.push('첨부 요약: ' + String(S.attach.summary).slice(0, 300));
    }
    L.push('담당자: ' + trim(f.name) + (trim(f.phone) ? ' · 연락처: ' + trim(f.phone) : '') + (trim(f.email) ? ' · 이메일: ' + trim(f.email) : ''));
    if (trim(f.memo)) { L.push('요청 내용:'); L.push(trim(f.memo)); }
    if (rev > 1) L.push('변경 내역: ' + ((diff && diff.length) ? diff.join(' / ') : '변경 없음'));
    if (S.source) L.push('진입 경로: ' + srcLabel(S.source) + ' · ' + S.sourcePage);
    L.push('[개인정보 수집·이용 동의] 예');
    L.push('[요청ID] ' + crid);
    L.push('[UQ_META] ' + JSON.stringify(meta));
    return L.join('\n');
  }

  function summarize() {
    var d = S.done || {};
    var ch = d.channel || S.channel;
    var L = [];
    L.push('[통합견적] ' + (d.code || '') + ' · v' + (d.rev || 1));
    if (d.code) L.push(quoteLinkLine(d.code));
    L.push('채널: ' + chLabel(ch));
    if (d.modules && d.modules.length) L.push('모듈: ' + modLabelsOf(d.modules).join(' + '));
    if (ch === 'teacher') L.push('자체 숙소: ' + (d.own_hotel ? t('yes') : t('no')));
    if (d.event_title) L.push('행사: ' + d.event_title);
    if (d.region_path) L.push('지역: ' + d.region_path);
    if (d.dest) L.push('목적지: ' + d.dest);
    if (d.date || d.nights || d.days) L.push('일정: ' + whenText(d));
    if (d.pax) L.push('인원: ' + d.pax + '명');
    if (d.extra) L.push('추가 정보: ' + d.extra);
    if (d.diff && d.diff.length) L.push('변경 내역: ' + d.diff.join(' / '));
    return L.join('\n');
  }
  function copyText(txt, okFn) {
    function fallback() {
      try {
        var ta = document.createElement('textarea');
        ta.value = txt; ta.style.position = 'fixed'; ta.style.left = '-9999px';
        document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
      } catch (e0) { }
      if (okFn) okFn();
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { if (okFn) okFn(); }).catch(fallback);
      } else fallback();
    } catch (e1) { fallback(); }
  }
  function copySummary() {
    copyText(summarize(), function () { toast(t('copied')); });
  }

  /* ------------------------------------------------------------ 제출 */
  function fail(msg) {
    S.busy = false;
    S.fail = msg || 'network';
    var btn = $('uqSubmit'); if (btn) { btn.disabled = false; btn.removeAttribute('aria-busy'); btn.innerHTML = S.editCode ? ('✏️ ' + esc(t('editSave')) + ' (v' + ((Number(S.editRev) || 1) + 1) + ')') : ('⚡ ' + esc(t('submit'))); }
    var box = $('uqErr');
    if (box) { box.hidden = false; box.innerHTML = '<b>⚠️ ' + esc(t('failTitle')) + '</b><span>' + esc(t('failSub')) + '</span>'; }
    try { if (box && box.scrollIntoView) box.scrollIntoView({ block: 'center' }); } catch (e0) { }
    try { if (window.MM_LOG_ERROR) window.MM_LOG_ERROR('unified_quote_submit_fail', { message: String(msg || 'network'), client_request_id: S.crid, step: 'inquiries.insert' }); } catch (e1) { }
  }

  function onSubmit(e) {
    if (e.target && e.target.id === 'uqLkForm') { e.preventDefault(); try { runLookup(); } catch (eL) { } return; }
    if (!e.target || e.target.id !== 'uqForm') return;
    e.preventDefault();
    if (S.busy) return;
    var f = S.f, ch = S.channel;
    var mods = orderedMods(ch);
    if (!mods.length) { toast(t('needMod')); return; }
    if (!trim(f.dest) && !S.eventTitle) { toast(t('needDest')); var dEl = document.querySelector('#uqOverlay [data-uq-f="dest"]'); if (dEl) try { dEl.focus(); } catch (e0) { } return; }
    if (!trim(f.name)) { toast(t('needName')); var nEl = document.querySelector('#uqOverlay [data-uq-f="name"]'); if (nEl) try { nEl.focus(); } catch (e1) { } return; }
    if (!trim(f.phone) && !trim(f.email)) { toast(t('needContact')); var pEl = document.querySelector('#uqOverlay [data-uq-f="phone"]'); if (pEl) try { pEl.focus(); } catch (e2) { } return; }
    if (trim(f.email) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trim(f.email))) { toast(t('badEmail')); return; }
    if (!f.agree) { toast(t('needAgree')); return; }

    if (!S.code) S.code = genCode(ch);
    if (!S.crid) S.crid = uuid();
    var code = S.code, crid = S.crid;
    /* 📋 수정·재요청(v1→v2→v3) — 같은 접수번호로 rev 를 올리고 변경 내역을 계산 */
    loadMyQuotes();
    var prevItem = null;
    for (var qi = 0; qi < S.myQuotes.length; qi++) if (S.myQuotes[qi].code === code) { prevItem = S.myQuotes[qi]; break; }
    var isEdit = !!S.editCode;
    var rev = isEdit ? ((Number(S.editRev) || (prevItem && prevItem.rev) || 1) + 1) : (prevItem ? ((Number(prevItem.rev) || 1) + 1) : 1);
    var curSnap = myQuoteSnapshot();
    var diff = prevItem ? quoteDiffLines(prevItem, curSnap) : [];
    var message = buildMessage(code, crid, rev, diff);
    var payload = {
      kind: 'general', name: trim(f.name), phone: trim(f.phone), email: trim(f.email),
      message: message, lang: S.lang, status: 'new', site: 'mantoman'
    };
    if (S.corpCode) payload.agent_code = S.corpCode;
    var errBox = $('uqErr'); if (errBox) { errBox.hidden = true; errBox.textContent = ''; }
    S.busy = true; S.fail = null;
    var btn = $('uqSubmit');
    if (btn) { btn.disabled = true; btn.setAttribute('aria-busy', 'true'); btn.innerHTML = '<span class="uq-spin" aria-hidden="true"></span> ' + esc(t('sending')); }

    var ENDPOINT = DB.url.replace(/\/+$/, '') + '/rest/v1/inquiries';
    function post(body) {
      return fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'apikey': DB.key, 'Authorization': 'Bearer ' + DB.key, 'Content-Type': 'application/json', 'Prefer': 'return=minimal' },
        body: JSON.stringify(body)
      }).then(function (r) {
        if (r.ok) return { ok: true, status: r.status };
        return r.text().then(function (x) { var er = new Error('supabase ' + r.status + ' ' + String(x || '').slice(0, 200)); er.status = r.status; er.body = x; throw er; });
      });
    }

    post(payload).catch(function (err) {
      /* agent_code 열이 없다는 오류면 그 칸을 빼고 한 번 더 */
      if (payload.agent_code && /agent_code|PGRST204|column/i.test(String(err.body || err.message || ''))) {
        var fb = JSON.parse(JSON.stringify(payload)); delete fb.agent_code;
        return post(fb);
      }
      throw err;
    }).then(function (res) {
      S.busy = false;
      S.lastPayload = payload;
      /* 이 기기에 요약 보관 (다음 방문 시 확인용 · 서버 저장과 별개) */
      try {
        var arr = JSON.parse(localStorage.getItem('mm_inquiries') || '[]');
        if (!Array.isArray(arr)) arr = [];
        arr.unshift(payload); localStorage.setItem('mm_inquiries', JSON.stringify(arr.slice(0, 30)));
      } catch (eL) { }
      var nowIso = new Date().toISOString();
      /* 📋 내 견적서(mm_my_quotes) — 접수번호·버전·모든 선택값 저장 */
      try {
        var idxQ = -1;
        for (var q2 = 0; q2 < S.myQuotes.length; q2++) if (S.myQuotes[q2].code === code) { idxQ = q2; break; }
        var itemQ = {
          code: code, rev: rev, channel: curSnap.channel, modules: curSnap.modules, own_hotel: curSnap.own_hotel,
          event_title: curSnap.event_title, region_code: curSnap.region_code,
          f: curSnap.f, ai_type: curSnap.ai_type, ai_extras: curSnap.ai_extras, ai_budget: curSnap.ai_budget, ai_hotel: curSnap.ai_hotel,
          pick: curSnap.pick, attach: curSnap.attach, ai_memo: S.aiMemo || '',
          created_at: (idxQ >= 0 && S.myQuotes[idxQ].created_at) ? S.myQuotes[idxQ].created_at : nowIso,
          updated_at: nowIso, source: S.source, last_diff: diff
        };
        if (idxQ >= 0) S.myQuotes.splice(idxQ, 1);
        S.myQuotes.unshift(itemQ);
        storeMyQuotes();
      } catch (eMy) { }
      S.done = {
        code: code, rev: rev, diff: diff, channel: ch, modules: mods,
        own_hotel: ch === 'teacher' ? !!S.ownHotel : false,
        event_title: S.eventTitle || '', region_path: S.regionCode ? uqCodePath(S.regionCode) : '',
        dest: trim(f.dest), date: trim(f.date),
        nights: f.nights || '', days: f.days || '', pax: f.pax || '', extra: extraLine(ch),
        ai_type: S.aiType || '', pick: S.pick ? { code: S.pick.code, name: S.pick.name } : null,
        at: nowIso, status: res && res.status
      };
      S.editCode = ''; S.editRev = 0; S.view = 'done';
      try { if (window.MTA_NOTIFY && MTA_NOTIFY.send) MTA_NOTIFY.send('inquiry', payload, { site: 'mantoman' }); } catch (eN) { }
      /* 🗺 지역 라우팅 v2 — 지역 코드가 있으면 기존 경로(notify_routing_v2)로 알림 라우팅 */
      try {
        if (S.regionCode && typeof window.sbFetch === 'function' && typeof window.sbOn === 'function' && window.sbOn()) {
          window.sbFetch('rpc/notify_routing_v2', { method: 'POST', body: { p_inquiry: {
            inquiry_id: null, site: 'mantoman', kind: 'general', region_code: S.regionCode, request_type: rrTypeForRemark(),
            themes: [], pax: f.pax ? Number(f.pax) : null, travel_date: f.date || null, budget: S.aiBudget || '',
            summary: message.slice(0, 500), note: trim(f.memo).slice(0, 1200), inquiry_message: message.slice(0, 200),
            customer_name: payload.name, customer_phone: payload.phone, customer_email: payload.email, rev: rev
          } } }).catch(function () { });
        }
      } catch (eRpc) { }
      try { window.dispatchEvent(new CustomEvent('uq:submitted', { detail: { code: code, rev: rev, payload: payload } })); } catch (eE) { }
      paintAll();
    }).catch(function (err) {
      fail(err && err.message ? err.message : String(err || 'network'));
    });
  }

  /* ------------------------------------------------------------ 공개 API */
  window.openUnifiedQuote = function (opts) { return open(opts); };
  window.UQ = {
    v: VERSION,
    open: open,
    close: close,
    openMyQuotes: openMyView,
    openLookup: function (code) { return openLookupView(code || '', 'link'); },
    link: quoteLink,
    state: S,
    lang: function () { return S.lang; },
    t: t
  };

  function boot() {
    /* 다른 화면과의 언어 변화 동기화 — 열려 있으면 다시 그린다 (opts.lang 로 강제한 경우 제외) */
    setInterval(function () {
      if (!S.open || S.forcedLang || S.done) return;
      var lg = detectLang();
      if (lg !== S.lang) { S.lang = lg; paintAll(); }
    }, 900);
    /* 🔐 v200 — 전용 링크 ?quote=Q-XXXX-YYMMDD-XXXX 로 들어오면 인증 모달 자동 열기
       🔐 v201 — 입장 잠금(#mmGate) 중이면 게이트 통과 후에 연다 */
    setTimeout(function () { try { openQuoteLinkWhenUnlocked(); } catch (eQ) { } }, 50);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
