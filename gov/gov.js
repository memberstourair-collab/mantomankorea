/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: /gov/gov.js
  Origin: MTM-ORIGIN-20261209-CAB98972 — https://mantomankorea.com/rights.html
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  Unauthorized reproduction, distribution or automated collection is prohibited.

  🏛️ 관공서 · 의전 전용창구 (/gov/) — 2026-12-28
  1) KO / EN / JA / ZH 4개 국어 완전 번역 (data-i18n · data-i18n-aria · data-i18n-ph)
  2) 두 갈래 파트 탭 (국내·방한 ↔ 해외·출국) · 키보드 좌우 이동 지원
  3) 구분 선택 시 국내/해외 파트 자동 연결 (탭 전환 + 연결 파트 배지)
  4) RFP · 의전 요청 폼 검증 → Supabase inquiries 저장 (kind='gov_inquiry' · site='mantoman')
     — mm/index.html · /corp/ · /news/ 와 같은 공개 publishable key · 같은 payload 방식
     — 여권번호 · 신분증 원본 업로드 없음 · 개인정보 수집·이용 동의 필수
*/
(function () {
  'use strict';

  /* ------------------------------------------------------------ 사전 (KO/EN/JA/ZH) */
  var T = {
    metaTitle: {
      ko: "🏛️ 관공서·의전 전용창구 | 맨투맨코리아 · 멤버스투어",
      en: "🏛️ Public & Protocol Desk | MAN TO MAN Korea · MEMBERS Tour",
      ja: "🏛️ 官公庁・儀典専用窓口 | MAN TO MAN Korea · MEMBERS Tour",
      zh: "🏛️ 政府机关·礼宾专用窗口 | MAN TO MAN Korea · MEMBERS Tour"
    },
    metaDesc: {
      ko: "맨투맨코리아 · 멤버스투어 관공서·의전 전용창구 — 방한 VIP 의전, 해외 VIP 의전·수행, 공무국외출장·정책연수, 지자체 행사·팸투어, 수의계약·나라장터(G2B) 절차 상담, 구비서류 요청까지 한 창구에서 안내합니다.",
      en: "MAN TO MAN Korea · MEMBERS Tour Public & Protocol Desk — inbound VIP protocol, outbound VIP protocol and escort, official overseas travel and policy training, local government events and fam tours, private-contract and G2B procedure advice, and document requests in one place.",
      ja: "MAN TO MAN Korea・MEMBERS Tour 官公庁・儀典専用窓口 — 訪韓VIP儀典、海外VIP儀典・随行、公務海外出張・政策研修、自治体行事・ファムツアー、随意契約・G2B（韓国電子調達）手続き相談、必要書類の請求まで一つの窓口でご案内します。",
      zh: "MAN TO MAN Korea · MEMBERS Tour 政府机关·礼宾专用窗口 — 访韩VIP礼宾、海外VIP礼宾·随行、公务出国·政策研修、地方政府活动·考察团、随意契约·G2B（韩国电子采购）程序咨询及所需材料申请，一站式为您服务。"
    },
    skip: { ko: "본문으로 바로 가기", en: "Skip to content", ja: "本文へスキップ", zh: "跳至正文" },
    tTitle: { ko: "관공서·의전 전용창구", en: "Public & Protocol Desk", ja: "官公庁・儀典専用窓口", zh: "政府机关·礼宾专用窗口" },
    navAria: { ko: "주요 이동", en: "Main navigation", ja: "メインナビゲーション", zh: "主导航" },
    navHome: { ko: "홈", en: "Home", ja: "ホーム", zh: "首页" },
    navCorp: { ko: "기업 전용관", en: "Corporate Portal", ja: "企業専用ページ", zh: "企业专用馆" },
    navNews: { ko: "SL 휴먼타임즈", en: "SL Human Times", ja: "SL ヒューマンタイムズ", zh: "SL 人类时报" },
    langAria: { ko: "언어 선택", en: "Choose language", ja: "言語を選択", zh: "选择语言" },

    heroBadge: { ko: "공공 · 외교 · 의전 전문 데스크", en: "Public · Diplomatic · Protocol Desk", ja: "公共・外交・儀典 専門デスク", zh: "公共 · 外交 · 礼宾专业窗口" },
    heroTitleA: { ko: "관공서 · 의전", en: "Public & Protocol", ja: "官公庁・儀典", zh: "政府机关 · 礼宾" },
    heroTitleB: { ko: "전용창구", en: "Desk", ja: "専用窓口", zh: "专用窗口" },
    heroLead: {
      ko: "방한 귀빈 의전부터 공무국외출장·정책연수까지 — 공공기관의 공식 일정을 격조 있게 준비합니다. 국내·방한 파트와 해외·출국 파트로 나누어 전담 데스크가 처음부터 끝까지 함께합니다.",
      en: "From inbound VIP protocol to official overseas travel and policy training — we prepare public institutions' official schedules with dignity. Dedicated desks for the domestic/inbound part and the overseas/outbound part walk with you from start to finish.",
      ja: "訪韓VIPの儀典から公務海外出張・政策研修まで — 公共機関の公式日程を品格をもってお支度いたします。国内・訪韓パートと海外・出国パートに分かれ、専任デスクが最初から最後まで伴走します。",
      zh: "从访韩贵宾礼宾到公务出国·政策研修 — 以端庄得体的方式筹备公共机构的官方日程。分设国内·访韩与海外·出国两个团队，专职窗口全程陪同。"
    },
    heroNote: {
      ko: "모든 요금은 상담 후 확정가 · 외부 예약 사이트로 이동하지 않습니다.",
      en: "All rates are confirmed after consultation · You are never sent to an external booking site.",
      ja: "料金はすべてご相談後に確定 · 外部予約サイトへは移動しません。",
      zh: "所有费用均为咨询后确认价 · 不会跳转至外部预订网站。"
    },
    ctaRequest: { ko: "의전 · 상담 요청", en: "Request protocol · consultation", ja: "儀典・ご相談の申込", zh: "申请礼宾 · 咨询" },
    ctaDoc: { ko: "수의계약 · 서류 요청", en: "Private contract · Document request", ja: "随意契約・書類請求", zh: "随意契约 · 材料申请" },
    ctaCorp: { ko: "기업 전용관", en: "Corporate Portal", ja: "企業専用ページ", zh: "企业专用馆" },
    tr1b: { ko: "공식 관광사업자 등록", en: "Registered tourism operator", ja: "正式な観光事業者登録", zh: "正式旅游业登记" },
    tr1s: { ko: "제2024-000075호 · 제2019-000075호", en: "No. 2024-000075 · No. 2019-000075", ja: "第2024-000075号・第2019-000075号", zh: "第2024-000075号 · 第2019-000075号" },
    tr2b: { ko: "수의계약 · 나라장터 상담", en: "Private contract · G2B advice", ja: "随意契約・G2B調達の相談", zh: "随意契约 · G2B 采购咨询" },
    tr2s: { ko: "G2B 절차 · 비교견적 안내", en: "G2B procedures · comparison quotes", ja: "G2B手続き・比較見積りのご案内", zh: "G2B 程序 · 比较报价说明" },
    tr3b: { ko: "행정 서류 패키지", en: "Administrative documents package", ja: "行政書類パッケージ", zh: "行政材料套餐" },
    tr3s: {
      ko: "견적서 · 비교견적서 · 일정표 · 결과보고서 초안",
      en: "Quotation · comparison quote · itinerary · draft outcome report",
      ja: "見積書・比較見積書・日程表・結果報告書の草案",
      zh: "报价单 · 比较报价单 · 行程表 · 结果报告书草案"
    },
    tr4b: { ko: "4개 국어 대응", en: "4 languages supported", ja: "4言語対応", zh: "支持4种语言" },
    tr4s: { ko: "한국어 · English · 日本語 · 中文", en: "Korean · English · Japanese · Chinese", ja: "韓国語・English・日本語・中文", zh: "韩语 · English · 日本語 · 中文" },

    partsTitle: { ko: "두 갈래 의전 파트", en: "Two protocol parts", ja: "二つの儀典パート", zh: "两大礼宾板块" },
    partsSub: {
      ko: "해외에서 한국으로(방한) · 한국에서 해외로(출국) — 파트별 전담 데스크가 배정됩니다.",
      en: "From overseas to Korea (inbound) and from Korea to overseas (outbound) — a dedicated desk is assigned to each part.",
      ja: "海外から韓国へ（訪韓）・韓国から海外へ（出国）— パートごとに専任デスクが付きます。",
      zh: "海外至韩国（访韩）· 韩国至海外（出国）— 每个板块均配备专职窗口。"
    },
    tabsAria: { ko: "의전 파트 선택", en: "Choose protocol part", ja: "儀典パートの選択", zh: "选择礼宾板块" },
    tabInLabel: { ko: "국내 · 방한 파트", en: "Domestic · Inbound", ja: "国内・訪韓パート", zh: "国内 · 访韩板块" },
    tabInSub: { ko: "해외 → 한국 · 국내", en: "Overseas → Korea · Domestic", ja: "海外 → 韓国・国内", zh: "海外 → 韩国 · 国内" },
    tabOutLabel: { ko: "해외 · 출국 파트", en: "Overseas · Outbound", ja: "海外・出国パート", zh: "海外 · 出国板块" },
    tabOutSub: { ko: "한국 → 해외", en: "Korea → Overseas", ja: "韓国 → 海外", zh: "韩国 → 海外" },
    panelInLead: {
      ko: "해외 귀빈 · 자매도시 · 대사관 · 공공기관 방문단을 한국에서 격조 있게 맞이합니다.",
      en: "We welcome overseas dignitaries, sister-city delegations, embassies and public-institution visitors to Korea with full ceremony.",
      ja: "海外の貴賓・姉妹都市・大使館・公共機関の訪問団を韓国で礼を尽くしてお迎えします。",
      zh: "在韩国以最高礼遇迎接海外贵宾、姐妹城市、大使馆及公共机构访问团。"
    },
    panelOutLead: {
      ko: "공무국외출장 · 정책연수 · 자매도시 교류 일정을 출국부터 귀국까지 수행합니다.",
      en: "We accompany official overseas travel, policy training and sister-city exchange programs from departure to return.",
      ja: "公務海外出張・政策研修・姉妹都市交流の日程を出国から帰国まで随行します。",
      zh: "从出境到回国，全程陪同公务出国、政策研修与姐妹城市交流行程。"
    },
    price: { ko: "상담 후 확정가", en: "Rate confirmed after consultation", ja: "ご相談後に料金確定", zh: "咨询后确认价" },

    c1title: { ko: "방한 VIP 의전", en: "Inbound VIP Protocol", ja: "訪韓VIP儀典", zh: "访韩VIP礼宾" },
    c1desc: {
      ko: "공항 영접·영송부터 의전 차량, 수행 통역, 동선 조율까지 — 해외 귀빈과 방문단의 한국 일정을 빈틈없이 모십니다.",
      en: "From airport welcome and farewell to protocol vehicles, escort interpreters and route coordination — we host overseas dignitaries and delegations in Korea without a single gap.",
      ja: "空港の出迎え・見送りから儀典車両、随行通訳、動線調整まで — 海外の貴賓と訪問団の韓国日程を隙間なくお迎えします。",
      zh: "从机场迎送、礼宾车辆、随行翻译到路线协调 — 周到细致地款待海外贵宾与访问团的韩国行程。"
    },
    c1f1: { ko: "공항 영접 · 영송", en: "Airport welcome & farewell", ja: "空港の出迎え・見送り", zh: "机场迎接 · 送行" },
    c1f2: { ko: "의전 차량 · 수행 통역", en: "Protocol vehicles · escort interpreter", ja: "儀典車両・随行通訳", zh: "礼宾车辆 · 随行翻译" },
    c1f3: { ko: "동선 조율 · 예우 체크", en: "Route coordination · courtesy check", ja: "動線調整・礼遇チェック", zh: "路线协调 · 礼遇检查" },
    c1f4: {
      ko: "해외 귀빈 · 자매도시 · 대사관 · 공공기관 방문단",
      en: "Overseas dignitaries · sister cities · embassies · public-institution delegations",
      ja: "海外貴賓・姉妹都市・大使館・公共機関訪問団",
      zh: "海外贵宾 · 姐妹城市 · 大使馆 · 公共机构访问团"
    },
    c1cta: { ko: "방한 VIP 의전 상담", en: "Ask about inbound VIP protocol", ja: "訪韓VIP儀典のご相談", zh: "咨询访韩VIP礼宾" },

    c2title: { ko: "지자체 · 공공기관 행사 · 팸투어", en: "Local government & public events · Fam tours", ja: "自治体・公共機関の行事・ファムツアー", zh: "地方政府 · 公共机构活动 · 考察团" },
    c2desc: {
      ko: "국제회의·박람회·MICE 일정과 지자체 팸투어를 기획·운영합니다. SL 휴먼타임즈 공식 취재·홍보 연계까지 한 창구에서 진행합니다.",
      en: "We plan and operate international conferences, expos, MICE programs and local government fam tours — including official coverage and PR linkage with SL Human Times, all through one desk.",
      ja: "国際会議・見本市・MICEの日程と自治体ファムツアーを企画・運営します。SL ヒューマンタイムズの公式取材・広報連携まで一つの窓口で進めます。",
      zh: "策划并运营国际会议、博览会、MICE 行程及地方政府考察团 — 连 SL 人类时报官方采访与宣传联动，也在同一个窗口完成。"
    },
    c2f1: { ko: "국제회의 · 박람회 · MICE", en: "International conferences · expos · MICE", ja: "国際会議・見本市・MICE", zh: "国际会议 · 博览会 · MICE" },
    c2f2: { ko: "지자체 팸투어 기획·운영", en: "Local government fam tour planning & operation", ja: "自治体ファムツアーの企画・運営", zh: "地方政府考察团策划·运营" },
    c2f3: { ko: "SL 휴먼타임즈 공식 취재·홍보 연계", en: "Official coverage & PR with SL Human Times", ja: "SL ヒューマンタイムズ公式取材・広報連携", zh: "SL 人类时报官方采访·宣传联动" },
    c2news: { ko: "SL 휴먼타임즈 보기", en: "View SL Human Times", ja: "SL ヒューマンタイムズを見る", zh: "查看 SL 人类时报" },
    c2cta: { ko: "행사 · 팸투어 상담", en: "Ask about events · fam tours", ja: "行事・ファムツアーのご相談", zh: "咨询活动 · 考察团" },

    c3title: { ko: "공무원 · 공공기관 복지 여행 (국내)", en: "Civil servants & public-institution welfare travel (Korea)", ja: "公務員・公共機関の福利厚生旅行（国内）", zh: "公务员 · 公共机构福利旅行（国内）" },
    c3desc: {
      ko: "가족·동호회·힐링·허니문까지 — 재직·기관 확인을 거쳐 기관 맞춤 국내 복지 여행을 설계합니다.",
      en: "From family trips and clubs to healing retreats and honeymoons — tailored domestic welfare travel for institutions, after employment and organization verification.",
      ja: "家族・同好会・癒し・ハネムーンまで — 在職・機関確認を経て、機関に合わせた国内福利厚生旅行を設計します。",
      zh: "家庭游、社团、疗愈、蜜月 — 经在职及机构确认后，量身设计符合机构的国内福利旅行。"
    },
    c3f1: { ko: "가족 · 동호회 · 힐링", en: "Family · clubs · healing", ja: "家族・同好会・癒し", zh: "家庭 · 社团 · 疗愈" },
    c3f2: { ko: "허니문 · 워케이션", en: "Honeymoon · workation", ja: "ハネムーン・ワーケーション", zh: "蜜月 · 旅居办公" },
    c3f3: { ko: "재직 · 기관 확인 후 진행", en: "After employment & organization verification", ja: "在職・機関確認後に実施", zh: "经在职·机构确认后进行" },
    c3cta: { ko: "복지 여행 상담", en: "Ask about welfare travel", ja: "福利厚生旅行のご相談", zh: "咨询福利旅行" },

    c4title: { ko: "해외 VIP 의전 · 수행", en: "Outbound VIP Protocol & Escort", ja: "海外VIP儀典・随行", zh: "海外VIP礼宾 · 随行" },
    c4desc: {
      ko: "해외 공항 의전과 현지 전용차량, 전문 통역, 관공서·기관 공식 미팅 섭외, 비자·입국 수속 지원까지 수행합니다.",
      en: "We handle overseas airport protocol, local private vehicles, professional interpreters, official meeting arrangements with public offices and institutions, and visa and entry support.",
      ja: "海外空港の儀典、現地専用車、専門通訳、官公庁・機関との公式ミーティングの手配、ビザ・入国手続きの支援まで随行します。",
      zh: "负责海外机场礼宾、当地专车、专业翻译、政府机关·机构正式会面联络，以及签证·入境手续支持。"
    },
    c4f1: { ko: "해외 공항 의전 · 현지 전용차량", en: "Overseas airport protocol · local private vehicle", ja: "海外空港儀典・現地専用車", zh: "海外机场礼宾 · 当地专车" },
    c4f2: { ko: "전문 통역 · 공식 미팅 섭외", en: "Professional interpreter · official meetings", ja: "専門通訳・公式ミーティング手配", zh: "专业翻译 · 正式会面联络" },
    c4f3: { ko: "비자 · 입국 수속 지원", en: "Visa & entry procedure support", ja: "ビザ・入国手続き支援", zh: "签证 · 入境手续支持" },
    c4cta: { ko: "해외 VIP 의전 상담", en: "Ask about outbound VIP protocol", ja: "海外VIP儀典のご相談", zh: "咨询海外VIP礼宾" },

    c5title: { ko: "공무국외출장 · 정책연수 원스톱", en: "Official overseas travel & policy training — one-stop", ja: "公務海外出張・政策研修ワンストップ", zh: "公务出国 · 政策研修一站式" },
    c5desc: {
      ko: "견적서·비교견적서·일정표·결과보고서 초안까지 — 공무국외출장과 정책연수에 필요한 행정 서류 패키지를 함께 준비합니다.",
      en: "Quotation, comparison quote, itinerary and draft outcome report — we prepare the full administrative document package needed for official overseas travel and policy training.",
      ja: "見積書・比較見積書・日程表・結果報告書の草案まで — 公務海外出張と政策研修に必要な行政書類パッケージを一緒に整えます。",
      zh: "报价单、比较报价单、行程表、结果报告书草案 — 一并准备公务出国与政策研修所需的行政材料套餐。"
    },
    c5f1: { ko: "견적서 · 비교견적서", en: "Quotation · comparison quote", ja: "見積書・比較見積書", zh: "报价单 · 比较报价单" },
    c5f2: { ko: "일정표 · 결과보고서 초안", en: "Itinerary · draft outcome report", ja: "日程表・結果報告書の草案", zh: "行程表 · 结果报告书草案" },
    c5f3: { ko: "행정 서류 패키지", en: "Administrative documents package", ja: "行政書類パッケージ", zh: "行政材料套餐" },
    c5cta: { ko: "출장 · 연수 상담", en: "Ask about official travel · training", ja: "出張・研修のご相談", zh: "咨询出国 · 研修" },

    c6title: { ko: "해외 박람회 · 자매도시 교류 · 기관 단체", en: "Overseas expos · sister-city exchange · institutional groups", ja: "海外見本市・姉妹都市交流・機関団体", zh: "海外博览会 · 姐妹城市交流 · 机构团体" },
    c6desc: {
      ko: "해외 박람회 참가와 자매도시 교류, 기관 단체 출국 일정을 현지 네트워크와 함께 진행합니다.",
      en: "We run overseas expo participation, sister-city exchanges and institutional group departures together with our local network.",
      ja: "海外見本市への参加、姉妹都市交流、機関団体の出国日程を現地ネットワークと共に進めます。",
      zh: "依托当地网络，推进海外博览会参展、姐妹城市交流及机构团体出境行程。"
    },
    c6f1: { ko: "해외 박람회 · 전시회 참가", en: "Overseas expo · trade fair participation", ja: "海外見本市・展示会への参加", zh: "海外博览会 · 展会参展" },
    c6f2: { ko: "자매도시 교류 · 기관 단체", en: "Sister-city exchange · institutional groups", ja: "姉妹都市交流・機関団体", zh: "姐妹城市交流 · 机构团体" },
    c6f3: { ko: "현지 네트워크 · 수행 인솔", en: "Local network · escort & tour leading", ja: "現地ネットワーク・随行引率", zh: "当地网络 · 随行领队" },
    c6cta: { ko: "출국 단체 상담", en: "Ask about outbound groups", ja: "出国団体のご相談", zh: "咨询出境团体" },

    adminTitle: { ko: "공통 행정 · 계약 지원", en: "Administrative & contract support", ja: "共通の行政・契約サポート", zh: "共通行政 · 契约支持" },
    adminSub: {
      ko: "기관 계약과 행정 절차, 서류 준비를 전담 창구가 함께 챙깁니다.",
      en: "Our dedicated desk takes care of institutional contracting, administrative procedures and document preparation with you.",
      ja: "機関契約と行政手続き、書類の準備を専任窓口が一緒に取り組みます。",
      zh: "专职窗口与您一同处理机构契约、行政程序与材料准备。"
    },
    a1title: { ko: "수의계약 · 나라장터(G2B) 절차 상담", en: "Private contract · G2B (Korea ON-LINE E-Procurement) advice", ja: "随意契約・G2B（韓国電子調達）手続きの相談", zh: "随意契约 · G2B（韩国电子采购）程序咨询" },
    a1desc: {
      ko: "수의계약 가능 여부와 나라장터(G2B) 절차, 견적 비교 방법을 안내합니다.",
      en: "We advise on private-contract eligibility, G2B procedures and how to compare quotations.",
      ja: "随意契約の可否、G2B（韓国電子調達）手続き、見積り比較の方法をご案内します。",
      zh: "说明是否符合随意契约条件、G2B 程序及报价比较方法。"
    },
    a2title: { ko: "법인카드 · 세금계산서 안내", en: "Corporate card · tax invoice guidance", ja: "法人カード・税金計算書のご案内", zh: "法人卡 · 税务发票说明" },
    a2desc: {
      ko: "기관 예산 집행에 맞춘 법인카드 결제와 세금계산서 발행을 안내합니다.",
      en: "We guide corporate-card payment and tax invoicing aligned with institutional budget execution.",
      ja: "機関の予算執行に合わせた法人カード決済と税金計算書の発行をご案内します。",
      zh: "按照机构预算执行方式，说明法人卡结算与税务发票开具。"
    },
    a3title: { ko: "구비서류 요청", en: "Document requests", ja: "必要書類のご請求", zh: "所需材料申请" },
    a3desc: {
      ko: "사업자등록증 · 관광사업등록증 · 통장사본을 요청하실 수 있습니다.",
      en: "You may request our business registration certificate, tourism business registration certificate and bankbook copy.",
      ja: "事業者登録証・観光事業登録証・通帳のコピーをご請求いただけます。",
      zh: "可申请营业执照、旅游业登记证及银行存折复印件。"
    },
    a3btn: { ko: "서류 요청", en: "Request documents", ja: "書類を請求", zh: "申请材料" },

    bizTitle: { ko: "사업자 정보", en: "Business information", ja: "事業者情報", zh: "经营者信息" },
    bizOpK: { ko: "운영", en: "Operator", ja: "運営", zh: "运营" },
    bizOpV: {
      ko: "주식회사 에이맨컴퍼니 · 관광사업등록 제2024-000075호 (등록일 2024.7.24) · 사업자등록번호 890-86-03758",
      en: "AMEN COMPANY Co., Ltd. · Tourism business registration No. 2024-000075 (registered 2024.7.24) · Business registration No. 890-86-03758",
      ja: "AMEN COMPANY 株式会社 · 観光事業登録 第2024-000075号（登録日 2024.7.24）· 事業者登録番号 890-86-03758",
      zh: "AMEN COMPANY 有限责任公司 · 旅游业登记 第2024-000075号（登记日 2024.7.24）· 营业执照号 890-86-03758"
    },
    bizSellK: { ko: "여행 상품 판매·주최", en: "Travel sales & hosting", ja: "旅行商品の販売・主催", zh: "旅游产品销售·主办" },
    bizSellV: {
      ko: "멤버스투어 · 관광사업등록 제2019-000075호 (등록일 2023.7.26) · 사업자등록번호 209-06-64087",
      en: "MEMBERS Tour · Tourism business registration No. 2019-000075 (registered 2023.7.26) · Business registration No. 209-06-64087",
      ja: "MEMBERS Tour · 観光事業登録 第2019-000075号（登録日 2023.7.26）· 事業者登録番号 209-06-64087",
      zh: "MEMBERS Tour · 旅游业登记 第2019-000075号（登记日 2023.7.26）· 营业执照号 209-06-64087"
    },
    bizTelK: { ko: "공식 대표전화", en: "Official phone", ja: "公式代表電話", zh: "官方总机" },
    bizMailK: { ko: "공식 수신 이메일", en: "Official inbox", ja: "公式受信用メール", zh: "官方收件邮箱" },
    bizNote: {
      ko: "예약·확정 알림 발신 전용 주소는 고객 문의에 사용하지 않습니다 — 문의는 위 공식 수신 이메일로 주세요.",
      en: "The reservation and confirmation notification address is for outgoing mail only and is not used for customer inquiries — please write to the official inbox above.",
      ja: "予約・確定通知の発信用アドレスはお客様の問い合わせには使用しません — お問い合わせは上記の公式受信メールまでお願いします。",
      zh: "预订·确认通知发件专用地址不用于客户咨询 — 咨询请发送至上述官方收件邮箱。"
    },

    formTitle: { ko: "내부 맞춤 상담 · RFP · 의전 요청", en: "In-house consultation · RFP · Protocol request", ja: "社内カスタム相談・RFP・儀典のご依頼", zh: "内部定制咨询 · RFP · 礼宾申请" },
    formSub: {
      ko: "아래 내용을 남겨 주시면 담당자가 영업일 기준 1일 안에 연락드립니다. 접수 내용은 맨투맨·멤버스투어 상담 접수함으로 전달됩니다.",
      en: "Leave the details below and our staff will contact you within one business day. Your request goes to the MAN TO MAN · MEMBERS Tour consultation inbox.",
      ja: "以下をご記入いただければ、担当者より営業日基準1日以内にご連絡いたします。受付内容は MAN TO MAN・MEMBERS Tour の相談受付窓口へ届きます。",
      zh: "填写以下内容后，专员将在1个工作日内与您联系。受理内容将送达 MAN TO MAN · MEMBERS Tour 咨询收件箱。"
    },
    fPartLabel: { ko: "연결 파트", en: "Linked part", ja: "連携パート", zh: "关联板块" },
    partIn: { ko: "국내 · 방한 파트", en: "Domestic · Inbound part", ja: "国内・訪韓パート", zh: "国内 · 访韩板块" },
    partOut: { ko: "해외 · 출국 파트", en: "Overseas · Outbound part", ja: "海外・出国パート", zh: "海外 · 出国板块" },
    partCommon: { ko: "공통 지원 (수의계약 · 서류)", en: "Common support (contract · documents)", ja: "共通サポート（随意契約・書類）", zh: "共通支持（随意契约 · 材料）" },

    /* 🗺️ 2026-12-28 — 대상 지역 / 국가 선택 필드 */
    fRegion: { ko: "대상 지역 / 국가", en: "Target region / country", ja: "対象地域・国", zh: "目标地区 / 国家" },
    fRegionHint: {
      ko: "선택한 지역·국가에 맞는 전담 데스크가 배정됩니다.",
      en: "A dedicated desk for the selected region or country is assigned.",
      ja: "選択した地域・国に応じた専任デスクが配置されます。",
      zh: "将按所选地区 / 国家配置专职窗口。"
    },
    regionCommon: { ko: "국내·해외 공통", en: "Korea & overseas (common)", ja: "国内・海外共通", zh: "国内·海外通用" },

    fCat: { ko: "구분", en: "Category", ja: "区分", zh: "类别" },
    optInVip: { ko: "방한 VIP 의전", en: "Inbound VIP protocol", ja: "訪韓VIP儀典", zh: "访韩VIP礼宾" },
    optOutVip: { ko: "해외 VIP 의전", en: "Outbound VIP protocol", ja: "海外VIP儀典", zh: "海外VIP礼宾" },
    optOutTrip: { ko: "공무국외출장 · 정책연수", en: "Official overseas travel · policy training", ja: "公務海外出張・政策研修", zh: "公务出国 · 政策研修" },
    optInEvent: { ko: "지자체 행사 · 팸투어", en: "Local government events · fam tours", ja: "自治体行事・ファムツアー", zh: "地方政府活动 · 考察团" },
    optDoc: { ko: "수의계약 · 서류 요청", en: "Private contract · document request", ja: "随意契約・書類請求", zh: "随意契约 · 材料申请" },
    optInWelfare: { ko: "공무원 복지 여행", en: "Civil servant welfare travel", ja: "公務員福利厚生旅行", zh: "公务员福利旅行" },

    fOrg: { ko: "기관명", en: "Institution", ja: "機関名", zh: "机构名称" },
    phOrg: { ko: "예: 서울특별시 중구청", en: "e.g. Jung-gu District Office, Seoul", ja: "例：ソウル市中区庁", zh: "例：首尔市中区厅" },
    fDept: { ko: "부서", en: "Department", ja: "部署", zh: "部门" },
    phDept: { ko: "예: 관광진흥과", en: "e.g. Tourism Promotion Division", ja: "例：観光振興課", zh: "例：旅游振兴科" },
    fName: { ko: "담당자", en: "Contact person", ja: "担当者", zh: "负责人" },
    phName: { ko: "예: 김민수 주무관", en: "e.g. Minsu Kim, Officer", ja: "例：キム・ミンス主務官", zh: "例：金民洙 主务官" },
    fContact: { ko: "연락처", en: "Contact", ja: "連絡先", zh: "联系方式" },
    phContact: { ko: "전화번호 또는 이메일", en: "Phone number or email", ja: "電話番号またはメール", zh: "电话号码或邮箱" },
    fPax: { ko: "예상 인원", en: "Expected participants", ja: "予定人数", zh: "预计人数" },
    phPax: { ko: "예: 12명", en: "e.g. 12 pax", ja: "例：12名", zh: "例：12人" },
    fWhen: { ko: "희망 일정", en: "Preferred schedule", ja: "ご希望の日程", zh: "希望日程" },
    phWhen: { ko: "예: 2027년 4월 중 · 4박 5일", en: "e.g. April 2027 · 5 days / 4 nights", ja: "例：2027年4月頃・4泊5日", zh: "例：2027年4月期间 · 5天4夜" },
    fMsg: { ko: "요청 내용", en: "Request details", ja: "ご依頼内容", zh: "请求内容" },
    phMsg: {
      ko: "의전 일정, 방문단 구성, 연수 주제 등을 자유롭게 적어 주세요.",
      en: "Tell us about the protocol schedule, delegation composition, training topic, and so on.",
      ja: "儀典日程、訪問団の構成、研修テーマなどをご自由にお書きください。",
      zh: "请自由填写礼宾行程、访问团构成、研修主题等。"
    },
    fAgree: { ko: "[필수] 개인정보 수집·이용에 동의합니다", en: "[Required] I agree to the collection and use of personal information", ja: "【必須】個人情報の収集・利用に同意します", zh: "【必填】同意收集·使用个人信息" },
    fPrivacy: { ko: "개인정보처리방침 보기", en: "View privacy policy", ja: "個人情報の取扱いを見る", zh: "查看个人信息处理方针" },
    fPrivacyNote: {
      ko: "수집·이용 항목: 기관명 · 부서 · 담당자 · 연락처 · 대상 지역·국가 · 요청 내용 — 의전·견적 상담 및 회신 목적으로만 사용합니다.",
      en: "Collected & used: institution, department, contact person, contact, target region/country, request details — used only to consult and reply about protocol and quotations.",
      ja: "収集・利用項目：機関名・部署・担当者・連絡先・対象地域・国・ご依頼内容 — 儀典・見積りのご相談および返信の目的にのみ使用します。",
      zh: "收集·使用项目：机构名称 · 部门 · 负责人 · 联系方式 · 目标地区 / 国家 · 请求内容 — 仅用于礼宾·报价咨询及回复。"
    },
    fSafe: {
      ko: "여권번호·신분증 원본 등 민감한 개인정보는 이 양식에 적거나 업로드하지 마세요. 필요 서류는 담당자가 안내하는 별도 보안 경로로 전달합니다.",
      en: "Do not enter or upload sensitive personal information such as passport numbers or original ID documents in this form. Any documents needed will be sent via a separate secure channel guided by our staff.",
      ja: "パスポート番号・身分証の原本など機微な個人情報は、このフォームに記入・アップロードしないでください。必要な書類は担当者がご案内する別の安全な経路でお渡しください。",
      zh: "请不要在本表单中填写或上传护照号码、身份证原件等敏感个人信息。所需材料将通过专员引导的另行安全渠道传递。"
    },
    fSend: { ko: "의전 · 상담 요청 보내기", en: "Send protocol · consultation request", ja: "儀典・ご相談を送信", zh: "提交礼宾 · 咨询申请" },
    fSending: { ko: "접수 중…", en: "Sending…", ja: "送信中…", zh: "提交中…" },
    /* ⚡ 2026-12-31 v199 — 통합 30초 모듈형 견적(관공서·의전 채널) 바로가기 */
    quickTitle: { ko: "⚡ 30초 간편 견적", en: "⚡ 30-second quick quote", ja: "⚡ 30秒かんたん見積", zh: "⚡ 30秒便捷报价" },
    quickSub: { ko: "차량·가이드 등 필요한 모듈만 골라 빠르게 요청할 수 있어요. 접수는 관공서·의전 채널로 전달됩니다.", en: "Pick only the modules you need — vehicle, guide and more — and send a quick request. It goes to the public & protocol desk.", ja: "車両・ガイドなど必要なモジュールだけを選んで、すばやくご依頼いただけます。受付は官公庁・儀典チャンネルへ届きます。", zh: "只选车辆、导游等所需模块即可快速提交，受理后转入机关·礼宾渠道。" },
    quickBtn: { ko: "30초 간편 견적 열기", en: "Open 30-second quote", ja: "30秒見積を開く", zh: "打开30秒报价" },

    errOrg: { ko: "기관명을 입력해 주세요.", en: "Please enter the institution name.", ja: "機関名をご入力ください。", zh: "请输入机构名称。" },
    errName: { ko: "담당자 이름을 입력해 주세요.", en: "Please enter the contact person's name.", ja: "担当者のお名前をご入力ください。", zh: "请输入负责人姓名。" },
    errContact: { ko: "연락처(전화번호 또는 이메일)를 입력해 주세요.", en: "Please enter a contact (phone or email).", ja: "連絡先（電話番号またはメール）をご入力ください。", zh: "请输入联系方式（电话或邮箱）。" },
    errContactFmt: { ko: "연락처를 전화번호 또는 이메일 형식으로 다시 확인해 주세요.", en: "Please check that the contact is a valid phone number or email.", ja: "連絡先を電話番号またはメールの形式でご確認ください。", zh: "请确认联系方式为有效的电话号码或邮箱格式。" },
    errRegion: { ko: "대상 지역 / 국가를 선택해 주세요.", en: "Please choose the target region or country.", ja: "対象地域・国を選択してください。", zh: "请选择目标地区 / 国家。" },
    errAgree: { ko: "개인정보 수집·이용에 동의해 주세요.", en: "Please agree to the collection and use of personal information.", ja: "個人情報の収集・利用にご同意ください。", zh: "请同意收集·使用个人信息。" },
    errNet: {
      ko: "접수하지 못했습니다. 통신 상태를 확인하고 다시 시도해 주세요. 급하시면 070-7547-5947 · memberstour@kakao.com 으로 연락해 주세요.",
      en: "We could not receive your request. Please check your connection and try again. If urgent, call 070-7547-5947 or email memberstour@kakao.com.",
      ja: "受付できませんでした。通信状況をご確認のうえ再試行してください。お急ぎの場合は 070-7547-5947・memberstour@kakao.com までご連絡ください。",
      zh: "提交失败。请检查网络后重试。如需加急，请致电 070-7547-5947 或发送邮件至 memberstour@kakao.com。"
    },

    doneTitle: { ko: "접수되었습니다", en: "Request received", ja: "受け付けました", zh: "已受理" },
    doneBody: {
      ko: "담당자가 내용을 확인하고 영업일 기준 1일 안에 연락드립니다.",
      en: "Our staff will review your request and contact you within one business day.",
      ja: "担当者が内容を確認し、営業日基準1日以内にご連絡いたします。",
      zh: "专员将确认内容，并在1个工作日内与您联系。"
    },
    doneRef: { ko: "접수번호", en: "Reference No.", ja: "受付番号", zh: "受理编号" },
    doneMail: { ko: "이메일로도 보내기", en: "Also send by email", ja: "メールでも送る", zh: "也通过邮件发送" },
    doneReset: { ko: "다시 작성", en: "Write another", ja: "もう一度記入", zh: "重新填写" },
    doneHome: { ko: "홈으로", en: "Go to home", ja: "ホームへ", zh: "返回首页" },
    doneCall: { ko: "급하시면 070-7547-5947로 전화 주세요.", en: "If urgent, call 070-7547-5947.", ja: "お急ぎの場合は 070-7547-5947 までお電話ください。", zh: "如需加急，请致电 070-7547-5947。" },

    footNavAria: { ko: "바닥글 이동", en: "Footer navigation", ja: "フッターナビゲーション", zh: "页脚导航" },
    fHome: { ko: "← 맨투맨코리아 홈", en: "← MAN TO MAN Korea home", ja: "← MAN TO MAN Korea ホーム", zh: "← MAN TO MAN Korea 首页" },
    fCorp: { ko: "기업 전용관", en: "Corporate Portal", ja: "企業専用ページ", zh: "企业专馆" },
    fNews: { ko: "SL 휴먼타임즈", en: "SL Human Times", ja: "SL ヒューマンタイムズ", zh: "SL 人类时报" },
    fPrivacy: { ko: "개인정보처리방침", en: "Privacy policy", ja: "個人情報の取扱い", zh: "个人信息处理方针" },
    fTerms: { ko: "이용약관", en: "Terms of service", ja: "利用規約", zh: "使用条款" },
    footBiz: {
      ko: "주식회사 에이맨컴퍼니 · 관광사업등록 제2024-000075호 (2024.7.24 등록) / 멤버스투어 · 관광사업등록 제2019-000075호 (2023.7.26 등록) · 대표전화 070-7547-5947 · memberstour@kakao.com",
      en: "AMEN COMPANY Co., Ltd. · Tourism business registration No. 2024-000075 (registered 2024.7.24) / MEMBERS Tour · Tourism business registration No. 2019-000075 (registered 2023.7.26) · Phone 070-7547-5947 · memberstour@kakao.com",
      ja: "AMEN COMPANY 株式会社・観光事業登録 第2024-000075号（2024.7.24登録）/ MEMBERS Tour・観光事業登録 第2019-000075号（2023.7.26登録）・代表電話 070-7547-5947 · memberstour@kakao.com",
      zh: "AMEN COMPANY 有限责任公司 · 旅游业登记 第2024-000075号（2024.7.24登记）/ MEMBERS Tour · 旅游业登记 第2019-000075号（2023.7.26登记）· 总机 070-7547-5947 · memberstour@kakao.com"
    }
  };

  /* ------------------------------------------------------------ 상태 */
  var LANGS = ['ko', 'en', 'ja', 'zh'];
  var LANG_KEY = 'gov.lang';
  var SB = {
    url: 'https://bbrdnbmhdpkxvzoqtbjs.supabase.co',
    key: 'sb_publishable_KRQt77DpmURpjOVdbA8Qpg_plVaDsHT'
  };
  /* 구분 → 파트 (in 국내·방한 / out 해외·출국 / common 공통) */
  var CATS = {
    'in-vip': { part: 'in' },
    'out-vip': { part: 'out' },
    'out-trip': { part: 'out' },
    'in-event': { part: 'in' },
    'doc': { part: 'common' },
    'in-welfare': { part: 'in' }
  };
  /* 관리자 접수함(message)에 남길 한국어 구분명 */
  var CAT_KO = {
    'in-vip': '방한 VIP 의전',
    'out-vip': '해외 VIP 의전',
    'out-trip': '공무국외출장·정책연수',
    'in-event': '지자체 행사·팸투어',
    'doc': '수의계약·서류 요청',
    'in-welfare': '공무원 복지 여행'
  };
  var PART_KO = { in: '국내·방한', out: '해외·출국', common: '공통' };

  /* 🗺️ 2026-12-28 — 대상 지역 / 국가 (region_routing v2 코드 체계 호환)
     · key  : 표준 영문 키 (GOV_META.region_key) — 예: seoul · busan · jp · cn · sea
     · nodes: region_routing v2 노드 코드 (region_nodes) — 예: neasia/kr/seoul · neasia/jp · sea
     · 국내·방한 파트 → 국내 시·도 17 + 전국/미정 · 해외·출국 파트 → 해외 권역·국가 10 · 공통 행정 → 국내·해외 공통 */
  var REGIONS = {
    domestic: [
      { key: 'seoul',     nodes: ['neasia/kr/seoul'],   ko: '서울',     en: 'Seoul',                   ja: 'ソウル',           zh: '首尔' },
      { key: 'busan',     nodes: ['neasia/kr/busan'],   ko: '부산',     en: 'Busan',                   ja: '釜山',             zh: '釜山' },
      { key: 'daegu',     nodes: ['neasia/kr/daegu'],   ko: '대구',     en: 'Daegu',                   ja: '大邱',             zh: '大邱' },
      { key: 'incheon',   nodes: ['neasia/kr/incheon'], ko: '인천',     en: 'Incheon',                 ja: '仁川',             zh: '仁川' },
      { key: 'gwangju',   nodes: ['neasia/kr/gwangju'], ko: '광주',     en: 'Gwangju',                 ja: '光州',             zh: '光州' },
      { key: 'daejeon',   nodes: ['neasia/kr/daejeon'], ko: '대전',     en: 'Daejeon',                 ja: '大田',             zh: '大田' },
      { key: 'ulsan',     nodes: ['neasia/kr/ulsan'],   ko: '울산',     en: 'Ulsan',                   ja: '蔚山',             zh: '蔚山' },
      { key: 'sejong',    nodes: ['neasia/kr'],          ko: '세종',     en: 'Sejong',                  ja: '世宗',             zh: '世宗' },
      { key: 'gyeonggi',  nodes: ['neasia/kr'],          ko: '경기',     en: 'Gyeonggi',                ja: '京畿',             zh: '京畿' },
      { key: 'gangwon',   nodes: ['neasia/kr'],          ko: '강원',     en: 'Gangwon',                 ja: '江原',             zh: '江原' },
      { key: 'chungbuk',  nodes: ['neasia/kr'],          ko: '충북',     en: 'Chungbuk',                ja: '忠北',             zh: '忠北' },
      { key: 'chungnam',  nodes: ['neasia/kr'],          ko: '충남',     en: 'Chungnam',                ja: '忠南',             zh: '忠南' },
      { key: 'jeonbuk',   nodes: ['neasia/kr'],          ko: '전북',     en: 'Jeonbuk',                 ja: '全北',             zh: '全北' },
      { key: 'jeonnam',   nodes: ['neasia/kr'],          ko: '전남',     en: 'Jeonnam',                 ja: '全南',             zh: '全南' },
      { key: 'gyeongbuk', nodes: ['neasia/kr'],          ko: '경북',     en: 'Gyeongbuk',               ja: '慶北',             zh: '庆北' },
      { key: 'gyeongnam', nodes: ['neasia/kr'],          ko: '경남',     en: 'Gyeongnam',               ja: '慶南',             zh: '庆南' },
      { key: 'jeju',      nodes: ['neasia/kr/jeju'],    ko: '제주',     en: 'Jeju',                    ja: '済州',             zh: '济州' },
      { key: 'all',       nodes: ['neasia/kr'],          ko: '전국/미정', en: 'Nationwide / Undecided',  ja: '全国/未定',        zh: '全境/未定' }
    ],
    overseas: [
      { key: 'jp',       nodes: ['neasia/jp'],           ko: '일본',              en: 'Japan',                     ja: '日本',             zh: '日本' },
      { key: 'cn',       nodes: ['neasia/cn'],           ko: '중국',              en: 'China',                     ja: '中国',             zh: '中国' },
      { key: 'tw_hk_mo', nodes: ['neasia/tw', 'neasia/hk', 'neasia/mo'], ko: '대만 · 홍콩 · 마카오', en: 'Taiwan · Hong Kong · Macau', ja: '台湾・香港・マカオ', zh: '台湾 · 香港 · 澳门' },
      { key: 'sea',      nodes: ['sea'],                 ko: '동남아',            en: 'Southeast Asia',            ja: '東南アジア',        zh: '东南亚' },
      { key: 'america',  nodes: ['namerica', 'latam'],   ko: '미주',              en: 'Americas',                  ja: '米州',             zh: '美洲' },
      { key: 'europe',   nodes: ['eu'],                  ko: '유럽',              en: 'Europe',                    ja: 'ヨーロッパ',        zh: '欧洲' },
      { key: 'oceania',  nodes: ['oceania'],             ko: '대양주',            en: 'Oceania',                   ja: '大洋州',           zh: '大洋洲' },
      { key: 'me_af',    nodes: ['me', 'af'],            ko: '중동 · 아프리카',    en: 'Middle East · Africa',      ja: '中東・アフリカ',    zh: '中东 · 非洲' },
      { key: 'casia',    nodes: ['casia'],               ko: '중앙아시아',        en: 'Central Asia',              ja: '中央アジア',        zh: '中亚' },
      { key: 'other',    nodes: ['other'],               ko: '기타/미정',         en: 'Other / Undecided',         ja: 'その他/未定',       zh: '其他/未定' }
    ],
    common: [
      { key: 'common', nodes: [], ko: '국내·해외 공통', en: 'Korea & overseas (common)', ja: '国内・海外共通', zh: '国内·海外通用' }
    ]
  };
  /* 일반 판매사 자동 배정 제외 — ⭐ 본사 최우선 + 검증 전담 파트너 이중 배정 */
  var ROUTING_POLICY = 'hq_plus_verified_partner';
  var SCOPE_KO = { domestic: '국내', overseas: '해외', common: '공통' };

  var state = { lang: 'ko', tab: 'in', cat: 'in-vip', busy: false, done: null, regionByPart: { in: '', out: '', common: 'common' } };

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function t(key) {
    var row = T[key];
    if (!row) return key;
    return row[state.lang] || row.ko || '';
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ------------------------------------------------------------ 언어 */
  function langFromQuery() {
    try {
      var m = /[?&]lang=([^&#]+)/i.exec(location.search || '');
      if (!m) return null;
      var v = decodeURIComponent(String(m[1] || '').trim().toLowerCase());
      if (v.indexOf('zh') === 0 || v === 'cn' || v === 'chs') return 'zh';
      if (v.indexOf('ja') === 0 || v === 'jp') return 'ja';
      if (v.indexOf('en') === 0) return 'en';
      if (v.indexOf('ko') === 0 || v === 'kr') return 'ko';
    } catch (e) { }
    return null;
  }
  function mapLang(v) {
    v = String(v || '').trim().toLowerCase();
    if (!v) return null;
    if (v.indexOf('zh') === 0 || v === 'cn' || v === 'chs') return 'zh';
    if (v.indexOf('ja') === 0 || v === 'jp') return 'ja';
    if (v.indexOf('en') === 0) return 'en';
    if (v.indexOf('ko') === 0 || v === 'kr') return 'ko';
    return null;
  }
  function initLang() {
    var q = langFromQuery();
    if (q) return q;
    try { var s = localStorage.getItem(LANG_KEY); if (s && LANGS.indexOf(s) >= 0) return s; } catch (e) { }
    /* 맨투맨 본체에서 고른 언어(mm_lang)가 4개 국어(ko/en/ja/zh) 중 하나면 그대로 이어받는다 */
    try { var c = mapLang(localStorage.getItem('mm_lang')); if (c) return c; } catch (e2) { }
    return 'ko';
  }
  function applyLang(code) {
    if (LANGS.indexOf(code) < 0) code = 'ko';
    state.lang = code;
    document.documentElement.setAttribute('lang', code === 'zh' ? 'zh-CN' : (code === 'ja' ? 'ja' : (code === 'en' ? 'en' : 'ko')));
    document.title = t('metaTitle');
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', t('metaDesc'));
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    $$('[data-i18n-ph]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    $$('.gov-lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === code ? 'true' : 'false');
    });
    updatePartBadge();
    rebuildRegionOptions();
    updateSubmitLabel();
    if (state.done) renderDone();
    try { localStorage.setItem(LANG_KEY, code); } catch (e) { }
  }

  /* ------------------------------------------------------------ 탭 */
  function setTab(which, focus) {
    if (which !== 'in' && which !== 'out') return;
    state.tab = which;
    $$('.gov-tab').forEach(function (tab) {
      var on = tab.getAttribute('data-tab') === which;
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.setAttribute('tabindex', on ? '0' : '-1');
      if (on && focus) { try { tab.focus(); } catch (e) { } }
    });
    ['in', 'out'].forEach(function (k) {
      var p = document.getElementById('panel-' + k);
      if (p) p.hidden = k !== which;
    });
  }

  /* ------------------------------------------------------------ 파트 연결 배지 */
  function partOf(cat) { return (CATS[cat] && CATS[cat].part) || 'in'; }
  function updatePartBadge() {
    var badge = document.getElementById('govPartBadge');
    if (!badge) return;
    var part = partOf(state.cat);
    badge.setAttribute('data-part', part);
    badge.textContent = t(part === 'in' ? 'partIn' : (part === 'out' ? 'partOut' : 'partCommon'));
  }
  function onCategoryChange() {
    var sel = document.getElementById('govCat');
    if (!sel) return;
    state.cat = sel.value;
    var part = partOf(state.cat);
    if (part === 'in' || part === 'out') setTab(part);
    updatePartBadge();
    rebuildRegionOptions(part);
  }

  /* ------------------------------------------------------------ 🗺️ 대상 지역 / 국가 (2026-12-28) */
  function regionScopeOf(part) { return part === 'out' ? 'overseas' : (part === 'common' ? 'common' : 'domestic'); }
  function regionList(part) { return part === 'out' ? REGIONS.overseas : (part === 'common' ? REGIONS.common : REGIONS.domestic); }
  function regionText(r) { return r[state.lang] || r.ko || r.key; }
  function findRegion(part, key) {
    var list = regionList(part);
    for (var i = 0; i < list.length; i++) if (list[i].key === key) return list[i];
    return null;
  }
  /* 파트(in/out/common)에 맞는 지역·국가 옵션을 즉시 다시 채운다 — 언어 전환 때도 같은 함수로 라벨만 갈아 끼운다 */
  function rebuildRegionOptions(part, keepKey) {
    var sel = document.getElementById('govRegion');
    if (!sel) return;
    part = (part === 'in' || part === 'out' || part === 'common') ? part : partOf(state.cat);
    var list = regionList(part);
    var prev = keepKey != null ? keepKey : (state.regionByPart[part] || sel.value || list[0].key);
    if (!findRegion(part, prev)) prev = list[0].key;
    sel.innerHTML = list.map(function (r) {
      return '<option value="' + esc(r.key) + '">' + esc(regionText(r)) + '</option>';
    }).join('');
    sel.value = prev;
    state.regionByPart[part] = prev;
  }
  /* 두 갈래 파트 탭(국내·방한 ↔ 해외·출국)을 누르면 폼의 구분·지역/국가 옵션도 같은 파트로 맞춘다 */
  function syncPartToForm(which) {
    if (which !== 'in' && which !== 'out') return;
    if (partOf(state.cat) !== which) {
      var order = ['in-vip', 'in-event', 'in-welfare', 'out-vip', 'out-trip'];
      for (var i = 0; i < order.length; i++) {
        if (partOf(order[i]) === which) {
          state.cat = order[i];
          var sel = document.getElementById('govCat');
          if (sel) sel.value = state.cat;
          break;
        }
      }
    }
    updatePartBadge();
    rebuildRegionOptions(which);
  }
  function scrollToForm() {
    var sec = document.getElementById('request');
    if (!sec) return;
    try { sec.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { sec.scrollIntoView(); }
  }
  function pickCategory(cat) {
    if (!CATS[cat]) return;
    var sel = document.getElementById('govCat');
    if (sel) sel.value = cat;
    state.cat = cat;
    var part = partOf(cat);
    if (part === 'in' || part === 'out') setTab(part);
    updatePartBadge();
    rebuildRegionOptions(part);
    /* 성공 화면이 떠 있으면 폼으로 되돌린다 */
    if (state.done) resetForm();
    scrollToForm();
  }

  /* ------------------------------------------------------------ 폼 */
  function showErr(key) {
    var box = document.getElementById('govErr');
    if (!box) return;
    box.textContent = t(key);
    box.hidden = false;
  }
  function hideErr() {
    var box = document.getElementById('govErr');
    if (box) { box.hidden = true; box.textContent = ''; }
  }
  function clearInvalid() {
    $$('#govForm .gov-invalid').forEach(function (el) { el.classList.remove('gov-invalid'); });
  }
  function updateSubmitLabel() {
    var btn = document.getElementById('govSubmit');
    if (!btn) return;
    btn.textContent = state.busy ? t('fSending') : t('fSend');
  }
  function setBusy(on) {
    state.busy = on;
    var btn = document.getElementById('govSubmit');
    if (btn) {
      btn.disabled = on;
      btn.setAttribute('aria-busy', on ? 'true' : 'false');
    }
    updateSubmitLabel();
  }
  function val(id) { var el = document.getElementById(id); return el ? String(el.value || '').trim() : ''; }
  function makeRef() {
    var d = new Date();
    var ymd = '' + d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2);
    var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var tail = '';
    for (var i = 0; i < 4; i++) {
      var r = (window.crypto && window.crypto.getRandomValues) ? window.crypto.getRandomValues(new Uint8Array(1))[0] : Math.floor(Math.random() * 256);
      tail += chars.charAt(r % chars.length);
    }
    return 'GOV-' + ymd + '-' + tail;
  }
  function validate() {
    clearInvalid();
    var org = val('govOrg'), name = val('govName'), contact = val('govContact');
    var agree = document.getElementById('govAgree');
    var reg = document.getElementById('govRegion');
    if (!reg || !reg.value) return { id: 'govRegion', err: 'errRegion' };
    if (!org) return { id: 'govOrg', err: 'errOrg' };
    if (!name) return { id: 'govName', err: 'errName' };
    if (!contact) return { id: 'govContact', err: 'errContact' };
    var isEmail = contact.indexOf('@') > 0;
    var okFmt = isEmail ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) : (contact.replace(/\D/g, '').length >= 7);
    if (!okFmt) return { id: 'govContact', err: 'errContactFmt' };
    if (!agree || !agree.checked) return { id: 'govAgree', err: 'errAgree' };
    return null;
  }
  function buildMessage(d, ref) {
    var partKo = PART_KO[d.part] || '국내·방한';
    var regionTag = '[대상 지역/국가: ' + d.region_label + ']';
    var lines = [];
    lines.push('[관공서·의전 전용창구] ' + ref + ' · ' + CAT_KO[d.cat] + ' · ' + partKo + ' · ' + regionTag);
    lines.push('구분: ' + CAT_KO[d.cat] + ' (' + partKo + ' 파트)');
    lines.push('대상 지역/국가: ' + d.region_label + ' (' + (SCOPE_KO[d.region_scope] || '국내') + ' · ' + d.region_key + ')');
    lines.push('기관: ' + d.org);
    if (d.dept) lines.push('부서: ' + d.dept);
    lines.push('담당자: ' + d.name);
    lines.push('연락처: ' + d.contact);
    if (d.pax) lines.push('예상 인원: ' + d.pax);
    if (d.when) lines.push('희망 일정: ' + d.when);
    lines.push('접수 언어: ' + d.lang);
    lines.push('[개인정보 수집·이용 동의] 예');
    if (d.msg) lines.push('요청 내용:\n' + d.msg);
    lines.push('[GOV_META] ' + JSON.stringify({
      kind: 'gov_inquiry', ref: ref, cat: d.cat, part: d.part,
      region_scope: d.region_scope, region_key: d.region_key, region_label: d.region_label,
      region_nodes: d.region_nodes || [], routing_policy: d.routing_policy || ROUTING_POLICY,
      org: d.org, dept: d.dept, requester: d.name, pax: d.pax, when: d.when,
      lang: d.lang, at: d.at
    }));
    return lines.join('\n');
  }
  function renderDone() {
    var d = state.done;
    if (!d) return;
    var setTxt = function (id, key) { var el = document.getElementById(id); if (el) el.textContent = t(key); };
    setTxt('govDoneTitle', 'doneTitle');
    setTxt('govDoneBody', 'doneBody');
    setTxt('govDoneRefK', 'doneRef');
    setTxt('govDoneReset', 'doneReset');
    setTxt('govDoneHome', 'doneHome');
    setTxt('govDoneCall', 'doneCall');
    var ref = document.getElementById('govDoneRef');
    if (ref) ref.textContent = d.ref;
    var mail = document.getElementById('govDoneMail');
    if (mail) {
      mail.textContent = t('doneMail');
      mail.setAttribute('href', d.mailto);
    }
  }
  function showDone(d) {
    state.done = d;
    var form = document.getElementById('govForm');
    var done = document.getElementById('govDone');
    if (form) form.hidden = true;
    if (done) done.hidden = false;
    renderDone();
    var card = document.querySelector('.gov-form-card');
    if (card && card.scrollIntoView) { try { card.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { } }
  }
  function resetForm() {
    state.done = null;
    var form = document.getElementById('govForm');
    var done = document.getElementById('govDone');
    if (form) {
      form.reset();
      form.hidden = false;
    }
    if (done) done.hidden = true;
    var sel = document.getElementById('govCat');
    if (sel) sel.value = state.cat;
    hideErr();
    clearInvalid();
    updatePartBadge();
    var rp = partOf(state.cat);
    rebuildRegionOptions(rp, state.regionByPart[rp]);
  }
  function submitForm(e) {
    if (e) e.preventDefault();
    if (state.busy) return;
    var v = validate();
    if (v) {
      var f = document.getElementById(v.id);
      if (f) {
        try { f.classList.add('gov-invalid'); } catch (e0) { }
        try { f.focus(); } catch (e1) { }
      }
      showErr(v.err);
      return;
    }
    hideErr();
    var cat = val('govCat') || state.cat;
    state.cat = cat;
    var part = partOf(cat);
    var reg = findRegion(part, val('govRegion')) || regionList(part)[0];
    var d = {
      cat: cat, part: part,
      region_scope: regionScopeOf(part), region_key: reg.key, region_label: reg.ko,
      region_nodes: reg.nodes || [], routing_policy: ROUTING_POLICY,
      org: val('govOrg'), dept: val('govDept'), name: val('govName'),
      contact: val('govContact'), pax: val('govPax'), when: val('govWhen'),
      msg: val('govMsg'), lang: state.lang, at: new Date().toISOString()
    };
    d.ref = makeRef();
    var isEmail = d.contact.indexOf('@') > 0;
    var message = buildMessage(d, d.ref);
    var payload = {
      kind: 'gov_inquiry',
      site: 'mantoman',
      name: d.name,
      phone: isEmail ? '' : d.contact,
      email: isEmail ? d.contact : '',
      message: message,
      status: 'new',
      lang: state.lang,
      created_at: d.at
    };
    var mailto = 'mailto:memberstour@kakao.com?subject=' + encodeURIComponent('[관공서·의전 전용창구] ' + CAT_KO[d.cat] + ' · ' + d.region_label + ' · ' + d.ref) +
      '&body=' + encodeURIComponent(message + '\n\nRef: ' + d.ref);
    setBusy(true);
    function ok() {
      setBusy(false);
      window.__GOV_LAST = {
        ok: true, status: 201, ref: d.ref, cat: d.cat, part: d.part,
        region_scope: d.region_scope, region_key: d.region_key, region_label: d.region_label,
        routing_policy: d.routing_policy, at: new Date().toISOString()
      };
      showDone({ ref: d.ref, cat: d.cat, mailto: mailto, payload: payload });
    }
    function fail(err) {
      setBusy(false);
      window.__GOV_LAST = { ok: false, error: String((err && err.message) || err || 'network'), ref: d.ref, at: new Date().toISOString() };
      showErr('errNet');
      try {
        localStorage.setItem('gov_last_draft', JSON.stringify(payload));
      } catch (e2) { }
    }
    try {
      fetch(SB.url + '/rest/v1/inquiries', {
        method: 'POST',
        headers: {
          'apikey': SB.key,
          'Authorization': 'Bearer ' + SB.key,
          'Content-Type': 'application/json',
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify(payload)
      }).then(function (r) {
        if (!r.ok) throw new Error('supabase ' + r.status);
        ok();
      }).catch(fail);
    } catch (e3) { fail(e3); }
  }

  /* ------------------------------------------------------------ 초기화 */
  function init() {
    applyLang(initLang());

    $$('.gov-lang button').forEach(function (b) {
      b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); });
    });

    var tabs = $$('.gov-tab');
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () {
        var w = tab.getAttribute('data-tab');
        setTab(w); syncPartToForm(w);
      });
      tab.addEventListener('keydown', function (ev) {
        if (ev.key !== 'ArrowLeft' && ev.key !== 'ArrowRight') return;
        ev.preventDefault();
        var next = tabs[(i + (ev.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        if (next) { var w2 = next.getAttribute('data-tab'); setTab(w2, true); syncPartToForm(w2); }
      });
    });
    setTab('in');
    rebuildRegionOptions(partOf(state.cat));

    var sel = document.getElementById('govCat');
    if (sel) sel.addEventListener('change', onCategoryChange);

    var rsel = document.getElementById('govRegion');
    if (rsel) rsel.addEventListener('change', function () {
      var rp = partOf(state.cat);
      state.regionByPart[rp] = rsel.value;
    });

    $$('[data-cat]').forEach(function (b) {
      b.addEventListener('click', function () { pickCategory(b.getAttribute('data-cat')); });
    });

    var form = document.getElementById('govForm');
    if (form) form.addEventListener('submit', submitForm);
    $$('#govForm input, #govForm select, #govForm textarea').forEach(function (el) {
      el.addEventListener('input', function () { try { el.classList.remove('gov-invalid'); } catch (e) { } });
      el.addEventListener('change', function () { try { el.classList.remove('gov-invalid'); } catch (e) { } });
    });
    var reset = document.getElementById('govDoneReset');
    if (reset) reset.addEventListener('click', resetForm);

    /* ⚡ 2026-12-31 v199 — 「30초 간편 견적」 → 통합 30초 모듈형 견적 시트(관공서·의전 채널 · 현재 언어 물려줌) */
    var qb = document.getElementById('govQuickBtn');
    if (qb) qb.addEventListener('click', function () {
      if (window.openUnifiedQuote) window.openUnifiedQuote({ channel: 'gov', source: 'gov', lang: state.lang });
      else { var sec = document.getElementById('request'); if (sec) sec.scrollIntoView(); }
    });

    /* 해시 #request 로 들어오면 요청 폼으로 */
    if (location.hash === '#request') {
      setTimeout(function () { var sec = document.getElementById('request'); if (sec) sec.scrollIntoView(); }, 60);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
