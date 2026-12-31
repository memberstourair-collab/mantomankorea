/* =========================================================================
   SL 휴먼타임즈 · SL Human Times (SKY × LAND) — app logic
   2026-12-24 리브랜딩: 푸른 하늘(Sky) × 골드 땅(Land)
   2026-12-26 제호·마스터헤드 개편: 딥틸 #004D45 × 샴페인 골드 #C9A227
   2026-12-27 제호 전면 리브랜딩: SL 휴먼타임즈 (SL Human Times) — 새 가로·세로 마스터 로고 적용
   2026-12-27 부제 변경: SKY · ♥ · LAND — 하늘과 땅을 잇는 사람 중심의 트래블 타임즈 (KO/EN/JA/ZH)
   ========================================================================= */
(function () {
  'use strict';

  var BRAND = {
    ko: { name: 'SL 휴먼타임즈', alt: 'SL 휴먼타임즈 — SL Human Times' },
    en: { name: 'SL Human Times', alt: 'SL Human Times' },
    ja: { name: 'SL ヒューマンタイムズ', alt: 'SL ヒューマンタイムズ — SL Human Times' },
    zh: { name: 'SL 人类时报', alt: 'SL 人类时报 — SL Human Times' }
  };
  var LOCALE = { ko: 'ko-KR', en: 'en-GB', ja: 'ja-JP', zh: 'zh-CN' };

  var CATS = [
    { id: 'all', label: { ko: '전체', en: 'All', ja: 'すべて', zh: '全部' } },
    { id: 'korea', label: { ko: '한국 로컬', en: 'Korea Local', ja: '韓国ローカル', zh: '韩国本地' } },
    { id: 'global', label: { ko: '글로벌 로컬', en: 'Global Local', ja: 'グローバルローカル', zh: '全球本地' } },
    { id: 'food', label: { ko: '축제·미식', en: 'Festivals & Food', ja: '祭り・美食', zh: '庆典·美食' } },
    { id: 'industry', label: { ko: '관광 산업', en: 'Travel Industry', ja: '観光産業', zh: '旅游产业' } },
    { id: 'photo', label: { ko: '현장 포토·영상', en: 'Photo & Video', ja: '現場フォト・映像', zh: '现场图片·影像' } },
    { id: 'desk', label: { ko: '편집국 접수', en: 'From the Desk', ja: '編集局受付', zh: '编辑部来稿' } }
  ];

  var T = {
    skip: { ko: '본문으로 바로 가기', en: 'Skip to content', ja: '本文へ', zh: '跳到正文' },
    back: { ko: '← 뒤로', en: '← Back', ja: '← 戻る', zh: '← 返回' },
    backAria: { ko: '뒤로 가기', en: 'Go back', ja: '戻る', zh: '返回' },
    edition: { ko: '창간 준비호 · 글로벌 여행 신문', en: 'Launch edition · Global Travel Newspaper', ja: '創刊準備号 · グローバル旅行新聞', zh: '创刊准备号 · 全球旅行报' },
    tagline: {
      ko: 'SKY · ♥ · LAND — 하늘과 땅을 잇는 사람 중심의 트래블 타임즈',
      en: 'SKY · ♥ · LAND — Human-Centered Travel Times Connecting Sky and Land',
      ja: 'SKY · ♥ · LAND — 空と大地をつなぐ、人中心のトラベルタイムズ',
      zh: 'SKY · ♥ · LAND — 连接天与地、以人为本的旅行时报'
    },
    /* 2026-12-26 — 푸터 발행 정보·저작권·편집국 입력 예시 (EN/JA/ZH 한국어 누수 방지) */
    legalMasthead: { ko: '제호', en: 'Masthead', ja: '紙名', zh: '报头' },
    legalMastheadV: {
      ko: 'SL 휴먼타임즈 — 하늘과 땅을 잇는 사람 중심의 트래블 타임즈 (SL Human Times)',
      en: 'SL Human Times — Human-Centered Travel Times Connecting Sky and Land',
      ja: 'SL ヒューマンタイムズ — 空と大地をつなぐ、人中心のトラベルタイムズ',
      zh: 'SL 人类时报 — 连接天与地、以人为本的旅行时报'
    },
    /* 2026-12-31 v203 — 인터넷신문 등록 정보(서울특별시 등록번호 서울, 아56990 · 등록연월일 2026-12-29) · 신문법 시행령 필요적 게재사항 (KO/EN/JA/ZH)
       고유 제호·등록번호는 법정 표기 그대로 병기, 라벨·설명·주소·성명은 해당 언어로 표기 */
    legalNoticeTitle: { ko: '인터넷신문 등록 정보 · 법정 게재사항', en: 'Online newspaper registration · Statutory notice', ja: 'インターネット新聞 登録情報・法定記載事項', zh: '网络报纸登记信息 · 法定刊载事项' },
    legalNoticeNote: {
      ko: '「신문 등의 진흥에 관한 법률」 시행령에 따라 아래 사항을 게재합니다.',
      en: 'Published in accordance with the Enforcement Decree of the Act on the Promotion of Newspapers.',
      ja: '「新聞等の振興に関する法律」施行令に基づき、以下の事項を記載します。',
      zh: '依据《新闻等振兴法》施行令，刊载以下事项。'
    },
    legalRegNo: { ko: '등록번호', en: 'Registration No.', ja: '登録番号', zh: '登记编号' },
    legalRegNoV: { ko: '서울, 아56990', en: '서울, 아56990', ja: '서울, 아56990', zh: '서울, 아56990' },
    legalRegDate: { ko: '등록연월일', en: 'Registered on', ja: '登録年月日', zh: '登记年月日' },
    legalRegDateV: { ko: '2026-12-29', en: '2026-12-29', ja: '2026-12-29', zh: '2026-12-29' },
    legalPublisherName: { ko: '발행인', en: 'Publisher', ja: '発行人', zh: '发行人' },
    legalPublisherNameV: { ko: '이승우', en: 'Lee Seung-woo', ja: 'イ・スンウ', zh: '李承佑' },
    legalEditorName: { ko: '편집인', en: 'Editor', ja: '編集人', zh: '编辑人' },
    legalEditorNameV: { ko: '이승우', en: 'Lee Seung-woo', ja: 'イ・スンウ', zh: '李承佑' },
    legalYouth: { ko: '청소년보호책임자', en: 'Youth Protection Officer', ja: '青少年保護責任者', zh: '青少年保护负责人' },
    legalYouthV: {
      ko: '이승우 · 070-7547-5947 · memberstour@kakao.com',
      en: 'Lee Seung-woo · 070-7547-5947 · memberstour@kakao.com',
      ja: 'イ・スンウ · 070-7547-5947 · memberstour@kakao.com',
      zh: '李承佑 · 070-7547-5947 · memberstour@kakao.com'
    },
    legalUpdated: { ko: '발행일자 · 최종 갱신일', en: 'Published · Last updated', ja: '発行日・最終更新日', zh: '发行日期 · 最终更新日期' },
    legalPublisher: { ko: '발행·운영', en: 'Published by', ja: '発行・運営', zh: '发行·运营' },
    legalPublisherV: { ko: '멤버스투어 (MEMBERS Tour)', en: 'MEMBERS Tour', ja: 'MEMBERS Tour', zh: 'MEMBERS Tour' },
    legalOffice: { ko: '발행소', en: 'Address of publication', ja: '発行所', zh: '报社地址' },
    legalOfficeV: {
      ko: '(우)04519 서울 중구 세종대로21길 49, 3층 317호 (태평로1가, 오양수산빌딩)',
      en: '3F, 317, 49 Sejong-daero 21-gil, Jung-gu, Seoul 04519, Republic of Korea (Oyang Fisheries Bldg.)',
      ja: '（郵便番号04519）ソウル特別市 中区 世宗大路21キル 49 オヤン水産ビル 3階 317号（太平路1街）',
      zh: '（邮编04519）大韩民国 首尔特别市中区 世宗大路21街 49号 3层 317室（太平路1街，五洋水产大厦）'
    },
    legalContact: { ko: '문의 · 제보', en: 'Contact', ja: 'お問い合わせ・情報提供', zh: '咨询·爆料' },
    legalContactV: {
      ko: '070-7547-5947 · memberstour@kakao.com — 상단 ‘기사 송고(편집국)’에서도 보내실 수 있습니다',
      en: '070-7547-5947 · memberstour@kakao.com — or use “Submit a story” at the top',
      ja: '070-7547-5947 · memberstour@kakao.com — 上部の「記事投稿」からも送れます',
      zh: '070-7547-5947 · memberstour@kakao.com — 也可通过顶部“投稿”发送'
    },
    searchClearAria: { ko: '검색어 지우기', en: 'Clear search', ja: '検索語を消す', zh: '清除搜索词' },
    langGroupAria: { ko: '언어 전환 / Language', en: 'Language', ja: '言語切替 / Language', zh: '语言切换 / Language' },
    catNavAria: { ko: '기사 카테고리', en: 'Story categories', ja: '記事カテゴリ', zh: '报道分类' },
    tickerAria: { ko: '속보', en: 'Breaking news', ja: '速報', zh: '快讯' },
    tickerPauseAria: { ko: '속보 멈춤', en: 'Pause breaking news', ja: '速報を止める', zh: '暂停快讯' },
    leadAria: { ko: '주요 기사', en: 'Top stories', ja: '主要記事', zh: '头条' },
    railAria: { ko: '부가 정보', en: 'More information', ja: '関連情報', zh: '附加信息' },
    closeArticleAria: { ko: '기사 닫기', en: 'Close story', ja: '記事を閉じる', zh: '关闭报道' },
    closeEditorAria: { ko: '편집국 닫기', en: 'Close the newsroom desk', ja: '編集局を閉じる', zh: '关闭编辑部' },
    closeAria: { ko: '닫기', en: 'Close', ja: '閉じる', zh: '关闭' },
    footSub: { ko: 'SKY · LAND · SL Human Times', en: 'SKY · LAND · SL Human Times', ja: 'SKY · LAND · SL Human Times', zh: 'SKY · LAND · SL Human Times' },
    footCopy: {
      ko: '© 2026 SL 휴먼타임즈 · SL Human Times · SKY · LAND. Published by MEMBERS Tour. All rights reserved.',
      en: '© 2026 SL Human Times · SKY · LAND. Published by MEMBERS Tour. All rights reserved.',
      ja: '© 2026 SL ヒューマンタイムズ · SL Human Times · SKY · LAND. Published by MEMBERS Tour. All rights reserved.',
      zh: '© 2026 SL 人类时报 · SL Human Times · SKY · LAND. Published by MEMBERS Tour. All rights reserved.'
    },
    edPhHeadline: { ko: '예: 은평 골목의 40년 철물점', en: 'e.g. A 40-year hardware shop in an Eunpyeong alley', ja: '例：恩平（ウンピョン）の路地の40年の金物屋', zh: '例如：恩平小巷里经营40年的五金店' },
    edPhAuthor: { ko: '예: 이승우', en: 'e.g. Lee Seung-woo', ja: '例：イ・スンウ', zh: '例如：李承佑' },
    edPhDek: { ko: '한두 문장으로 요약', en: 'Summarise in one or two sentences', ja: '1〜2文で要約', zh: '用一两句话概括' },
    edPhBody: { ko: '현장에서 본 것, 들은 것을 그대로 적어 주세요. 문단은 빈 줄로 나눕니다.', en: 'Write what you saw and heard on the ground. Separate paragraphs with a blank line.', ja: '現場で見たこと、聞いたことをそのままお書きください。段落は空行で区切ります。', zh: '请把现场所见所闻原样写下来。段落之间空一行。' },
    /* 2026-12-24 — 파트너 네트워크: 행복한경영대학 공식 홈페이지 ↗ (새 탭) */
    partnerKicker: { ko: '파트너 네트워크', en: 'Partner network', ja: 'パートナーネットワーク', zh: '合作伙伴网络' },
    partnerName: { ko: '행복한경영대학', en: 'Happy CEO University', ja: '幸福な経営大学', zh: '幸福经营大学' },
    partnerSub: { ko: '공식 홈페이지', en: 'Official website', ja: '公式サイト', zh: '官方网站' },
    partnerGo: { ko: '구경하기', en: 'Visit', ja: '見に行く', zh: '去看看' },
    partnerFoot: { ko: '공식 홈페이지 ↗', en: 'Official website ↗', ja: '公式サイト ↗', zh: '官方网站 ↗' },
    /* 2026-12-28 — 파트너 네트워크 2번째 카드: 휴넷CEO 공식 홈페이지 ↗ (새 탭 · 행복한경영대학과 같은 휴넷 가족) */
    partnerHunetKicker: { ko: 'CEO 인사이트 · 파트너 네트워크', en: 'CEO insights · Partner network', ja: 'CEOインサイト・パートナーネットワーク', zh: 'CEO 洞察 · 合作伙伴网络' },
    partnerHunetName: { ko: '휴넷CEO', en: 'Hunet CEO', ja: 'Hunet CEO', zh: 'Hunet CEO' },
    partnerHunetSub: { ko: '공식 홈페이지', en: 'Official', ja: '公式', zh: '官网' },
    partnerHunetGo: { ko: '구경하기', en: 'Visit', ja: '見る', zh: '浏览' },
    partnerHunetFoot: { ko: '공식 홈페이지 ↗', en: 'Official ↗', ja: '公式 ↗', zh: '官网 ↗' },
    footNet: { ko: '파트너 · 네트워크', en: 'Partners · Network', ja: 'パートナー・ネットワーク', zh: '合作伙伴 · 网络' },
    /* 2026-12-29 — 유관기관 · 여행 전문지 링크 박스 (공공·협회·언론 공식 홈페이지 · 상업 제휴 아님) */
    orgsTitle: { ko: '유관기관 · 여행 전문지', en: 'Related Organizations · Travel Press', ja: '関連機関・旅行専門紙', zh: '相关机构 · 旅游专业媒体' },
    orgsNote: {
      ko: '공공기관·협회·여행 전문지의 공식 홈페이지로 이동하는 정보 참고 링크입니다. 상업 제휴·후원 관계가 아닙니다.',
      en: 'Reference links to the official websites of public bodies, associations and travel trade media. No commercial partnership or sponsorship.',
      ja: '公共機関・協会・旅行専門紙の公式サイトへ移動する参考リンクです。商業提携・後援関係ではありません。',
      zh: '通往公共机构、协会及旅游专业媒体官方网站的信息参考链接，非商业合作或赞助关系。'
    },
    orgsPublic: { ko: '공공 · 관광 협회', en: 'Public · Tourism Associations', ja: '公共・観光協会', zh: '公共 · 旅游协会' },
    orgsPress: { ko: '대표 여행 · 항공 전문지', en: 'Travel & Aviation Trade Press', ja: '主要旅行・航空専門紙', zh: '主要旅游 · 航空专业媒体' },
    orgGuguseokgu: { ko: '대한민국 구석구석 (한국관광공사)', en: 'VisitKorea Korea (KTO)', ja: '韓国観光公社 VisitKorea', zh: '韩国旅游发展局 VisitKorea' },
    orgVisitkorea: { ko: 'VISITKOREA (영문)', en: 'VISITKOREA (English)', ja: 'VISITKOREA（英語）', zh: 'VISITKOREA（英文）' },
    orgTouraz: { ko: '투어라즈 (한국관광산업포털)', en: 'Tourraz (Korea Tourism Portal)', ja: 'Tourraz（韓国観光産業ポータル）', zh: 'Tourraz（韩国旅游产业门户）' },
    orgKata: { ko: '한국여행업협회 (KATA)', en: 'KATA (Korea Travel Agents)', ja: '韓国旅行業協会 (KATA)', zh: '韩国旅行业协会 (KATA)' },
    orgKta: { ko: '한국관광협회중앙회 (KTA)', en: 'KTA (Korea Tourism Association)', ja: '韓国観光協会中央会 (KTA)', zh: '韩国观光协会中央会 (KTA)' },
    orgBizinfo: { ko: '기업마당 (지원사업 포털)', en: 'Bizinfo (SME Support)', ja: 'Bizinfo（中小企業支援事業）', zh: 'Bizinfo（中小企业扶持）' },
    /* 2026-12-30 v195 — 지역 상공회 카드: (사)서울특별시 중구상공회 (외부 링크 없음 · 공식 홈페이지 주소 복사 + tel: 사무국 전화) */
    orgsLocal: { ko: '지역 상공회', en: 'Local Chamber of Commerce', ja: '地域商工会', zh: '地方商工会议所' },
    orgJunggu: { ko: '(사)서울특별시 중구상공회', en: 'Jung-gu Chamber of Commerce, Seoul (Inc.)', ja: '（社）ソウル特別市中区商工会', zh: '（社）首尔特别市中区商工会议所' },
    orgJungguMeta: { ko: '중구구민회관 1층 · 동대문역사문화공원역 13·14번 출구', en: '1F Jung-gu Community Center · Dongdaemun History & Culture Park Stn. exits 13–14', ja: '中区民会館 1階 · 東大門歴史文化公園駅 13・14番出口', zh: '中区民会馆1层 · 东大门历史文化公园站13·14号出口' },
    orgJungguCopy: { ko: '공식 홈페이지 주소 복사', en: 'Copy website address', ja: '公式サイトの住所をコピー', zh: '复制官网地址' },
    orgJungguCopied: { ko: '중구상공회 공식 홈페이지 주소를 복사했습니다.', en: 'Jung-gu Chamber of Commerce website address copied.', ja: '中区商工会公式サイトの住所をコピーしました。', zh: '已复制中区商工会议所官网地址。' },
    orgJungguTel: { ko: '사무국 전화', en: 'Secretariat', ja: '事務局電話', zh: '事务局电话' },
    orgJungguUrlLbl: { ko: '공식 홈페이지', en: 'Official website', ja: '公式サイト', zh: '官网' },
    orgTraveltimes: { ko: '여행신문', en: 'Travel Times', ja: '旅行新聞 (Travel Times)', zh: '旅行新闻 (Travel Times)' },
    orgGtn: { ko: '세계여행신문', en: 'Global Travel News (GTN)', ja: '世界旅行新聞 (GTN)', zh: '世界旅行新闻 (GTN)' },
    orgTravelinfo: { ko: '여행정보신문', en: 'Travel Info News', ja: '旅行情報新聞', zh: '旅行信息新闻' },
    orgTraveldaily: { ko: '트래블데일리', en: 'Travel Daily', ja: 'トラベルデイリー', zh: 'Travel Daily' },
    orgsHelp: {
      ko: '관광통역·불편상담 1330 | 여행불편처리센터(KATA) 1588-8692',
      en: 'Tourism interpretation & complaints 1330 | Travel Inconvenience Center (KATA) 1588-8692',
      ja: '観光通訳・苦情相談 1330 | 旅行不便処理センター（KATA）1588-8692',
      zh: '旅游翻译·投诉咨询 1330 | 旅行不便处理中心（KATA）1588-8692'
    },
    legalLayout: { ko: '기사 배열 방침', en: 'Story arrangement policy', ja: '記事配置方針', zh: '报道编排方针' },
    legalLayoutV: {
      ko: '주요 기사 상단 우선 · 최신 기사 최신순 배열',
      en: 'Top stories first · latest stories in reverse chronological order',
      ja: '主要記事を上部に優先・最新記事は新しい順に配列',
      zh: '主要报道置顶优先 · 最新报道按时间倒序排列'
    },
    searchLabel: { ko: '기사 검색', en: 'Search stories', ja: '記事検索', zh: '搜索报道' },
    searchPh: { ko: '기사 검색', en: 'Search stories', ja: '記事検索', zh: '搜索报道' },
    submitBtn: { ko: '기사 송고', en: 'Submit a story', ja: '記事投稿', zh: '投稿' },
    breaking: { ko: '속보', en: 'BREAKING', ja: '速報', zh: '快讯' },
    latest: { ko: '최신 기사', en: 'Latest stories', ja: '最新記事', zh: '最新报道' },
    leadLabel: { ko: '주요 기사', en: 'Top stories', ja: '主要記事', zh: '头条' },
    railRank: { ko: '추천 기사', en: 'Editor’s picks', ja: '編集部のおすすめ', zh: '编辑推荐' },
    rankPick: { ko: '추천', en: 'Pick', ja: 'おすすめ', zh: '推荐' },
    chipsMore: { ko: '더보기', en: 'More', ja: 'もっと見る', zh: '更多' },
    chipsLess: { ko: '접기', en: 'Show less', ja: '閉じる', zh: '收起' },
    railRegion: { ko: '지역 특집', en: 'By place', ja: '地域特集', zh: '地方特辑' },
    railPassKicker: { ko: '맨투맨코리아 · SL 휴먼타임즈', en: 'MAN TO MAN Korea · SL Human Times', ja: 'MAN TO MANコリア · SL ヒューマンタイムズ', zh: 'MAN TO MAN 韩国 · SL 人类时报' },
    railPassTitle: { ko: '이 지역 여행, 한 번에 예약', en: 'Book the places you just read about', ja: 'この地域の旅をまとめて予約', zh: '把刚读到的旅行一次订好' },
    railPassDesc: { ko: '기사 속 골목과 시장을 일정으로 옮겨 드립니다.', en: 'We turn the alleys and markets in these stories into an itinerary.', ja: '記事の路地と市場を日程に組み替えます。', zh: '把文中的小巷与市集排成行程。' },
    railPassGo: { ko: '여행 상품 보기 →', en: 'See trips →', ja: '旅行商品を見る →', zh: '查看行程 →' },
    railDesk: { ko: '편집국 · 제보', en: 'Newsroom · Tips', ja: '編集局・情報提供', zh: '编辑部·爆料' },
    railDeskText: {
      ko: '현장에서 본 것을 보내 주세요. 접수된 기사는 뉴스 목록에 바로 노출됩니다.',
      en: 'Send us what you saw on the ground. Submitted pieces appear in the list right away.',
      ja: '現場で見たことをお送りください。投稿記事は一覧にすぐ表示されます。',
      zh: '把你现场看到的发给我们。投稿会立即出现在列表中。'
    },
    railDeskBtn: { ko: '기사 송고(편집국) 열기', en: 'Open the newsroom desk', ja: '記事投稿（編集局）を開く', zh: '打开编辑部投稿' },
    emptyTitle: { ko: '조건에 맞는 기사가 없습니다.', en: 'No stories match this filter.', ja: '条件に合う記事がありません。', zh: '没有符合条件的报道。' },
    emptyReset: { ko: '전체 기사 보기', en: 'Show all stories', ja: 'すべての記事を見る', zh: '查看全部报道' },
    footLaw: {
      ko: 'SL 휴먼타임즈(SL Human Times)는 멤버스투어(MEMBERS Tour)가 발행·운영하는 글로벌 여행 신문입니다. 푸른 하늘(Sky)과 골드 땅(Land)을 잇는 시선으로 취재와 제보로 만든 기사를 싣고, 창간 준비호에는 지역을 소개하는 샘플 콘텐츠와 자료사진이 함께 들어 있습니다.',
      en: 'SL Human Times is a global travel newspaper published and run by MEMBERS Tour, connecting Sky and Land. It runs stories made from reporting and reader tips; this launch edition also carries sample features and reference photographs.',
      ja: 'SL ヒューマンタイムズは、空と大地をつなぐ視点でメンバースツアー（MEMBERS Tour）が発行・運営するグローバル旅行新聞です。取材と情報提供から作った記事を掲載し、創刊準備号には地域紹介のサンプルと資料写真も含まれます。',
      zh: 'SL 人类时报是由 MEMBERS Tour（成员旅行社）发行运营的全球旅行报，连接天空与大地。刊登取材与读者提供的报道，创刊准备号还包含地区介绍的样例内容与资料照片。'
    },
    footYouth: { ko: '청소년보호정책', en: 'Youth protection policy', ja: '青少年保護方針', zh: '青少年保护政策' },
    footEthics: { ko: '기사 윤리·정정 보도', en: 'Ethics & corrections', ja: '記事倫理・訂正方針', zh: '报道伦理·更正' },
    footPrivacy: { ko: '개인정보 처리방침', en: 'Privacy policy', ja: '個人情報の取扱い', zh: '个人信息处理方针' },
    infoKicker: { ko: '안내', en: 'Policy', ja: 'ご案内', zh: '说明' },
    edDesk: { ko: '편집국', en: 'Newsroom', ja: '編集局', zh: '编辑部' },
    edTitle: { ko: '기사 송고', en: 'Submit a story', ja: '記事を投稿する', zh: '提交报道' },
    edSub: {
      ko: '제목과 본문을 입력하면 편집국 접수함에 등록되고 뉴스 목록에도 즉시 노출됩니다. 데모 데이터는 이 브라우저(localStorage)에만 저장됩니다.',
      en: 'Fill in the headline and body: the piece is filed in the desk and appears in the story list at once. Demo data stays in this browser only (localStorage).',
      ja: '見出しと本文を入れると編集局の受付に登録され、記事一覧にもすぐ表示されます。デモデータはこのブラウザ（localStorage）にのみ保存されます。',
      zh: '填写标题和正文后会登记到编辑部收件箱，并立即出现在报道列表中。演示数据仅保存在本浏览器（localStorage）。'
    },
    edHeadline: { ko: '제목', en: 'Headline', ja: '見出し', zh: '标题' },
    edCat: { ko: '카테고리', en: 'Category', ja: 'カテゴリ', zh: '分类' },
    edAuthor: { ko: '작성자', en: 'Byline', ja: '執筆者', zh: '作者' },
    edDek: { ko: '요약', en: 'Summary', ja: '要約', zh: '摘要' },
    edBody: { ko: '본문', en: 'Body', ja: '本文', zh: '正文' },
    edSubmit: { ko: '기사 송고', en: 'File the story', ja: '投稿する', zh: '提交' },
    edCancel: { ko: '닫기', en: 'Close', ja: '閉じる', zh: '关闭' },
    edListTitle: { ko: '편집국 접수함', en: 'Desk inbox', ja: '編集局の受付', zh: '编辑部收件箱' },
    edListEmpty: { ko: '아직 접수된 기사가 없습니다.', en: 'No stories filed yet.', ja: 'まだ投稿はありません。', zh: '还没有投稿。' },
    edErrTitle: { ko: '제목을 2자 이상 입력해 주세요.', en: 'Enter a headline of at least 2 characters.', ja: '見出しを2文字以上入力してください。', zh: '标题至少输入2个字。' },
    edErrAuthor: { ko: '작성자를 입력해 주세요.', en: 'Enter a byline.', ja: '執筆者を入力してください。', zh: '请填写作者。' },
    edErrDek: { ko: '요약을 5자 이상 입력해 주세요.', en: 'Enter a summary of at least 5 characters.', ja: '要約を5文字以上入力してください。', zh: '摘要至少5个字。' },
    edErrBody: { ko: '본문을 10자 이상 입력해 주세요.', en: 'Enter a body of at least 10 characters.', ja: '本文を10文字以上入力してください。', zh: '正文至少10个字。' },
    readMin: { ko: '{n}분 읽기', en: '{n} min read', ja: '{n}分で読める', zh: '{n}分钟阅读' },
    related: { ko: '관련 기사', en: 'Related stories', ja: '関連記事', zh: '相关报道' },
    share: { ko: '공유', en: 'Share', ja: '共有', zh: '分享' },
    copyLink: { ko: '링크 복사', en: 'Copy link', ja: 'リンクをコピー', zh: '复制链接' },
    nativeShare: { ko: '공유하기', en: 'Share', ja: '共有する', zh: '分享' },
    passBanner: { ko: 'Korea Pass에서 이 지역 여행 보기', en: 'See this region on Korea Pass', ja: 'Korea Passでこの地域の旅を見る', zh: '在Korea Pass查看该地区旅行' },
    passBannerWorld: { ko: 'World Pass에서 이 지역 여행 보기', en: 'See this region on World Pass', ja: 'World Passでこの地域の旅を見る', zh: '在World Pass查看该地区旅行' },
    passBannerSmall: { ko: '골목·시장·축제를 일정으로 묶어 예약까지 한 번에.', en: 'Alleys, markets and festivals bundled into one bookable itinerary.', ja: '路地・市場・祭りを日程にまとめ、予約まで一括で。', zh: '把小巷、市集与庆典排成可预订的行程。' },
    sampleNote: {
      ko: '※ 이 기사는 창간 준비호 샘플 콘텐츠입니다. 사진은 위키미디어 공용의 자유 라이선스 자료사진입니다.',
      en: 'Note: this story is sample content for the launch edition. Photographs are freely licensed files from Wikimedia Commons.',
      ja: '※ この記事は創刊準備号のサンプルです。写真はウィキメディア・コモンズのフリーライセンス資料です。',
      zh: '※ 本报道为创刊准备号样例内容，图片为维基共享资源的自由许可资料照片。'
    },
    toastCopy: { ko: '기사 링크를 복사했습니다.', en: 'Story link copied.', ja: '記事リンクをコピーしました。', zh: '已复制报道链接。' },
    toastShared: { ko: '공유 창을 열었습니다.', en: 'Share sheet opened.', ja: '共有画面を開きました。', zh: '已打开分享面板。' },
    toastFiled: { ko: '기사가 편집국 접수함에 등록되었습니다.', en: 'Story filed to the desk inbox.', ja: '記事を編集局の受付に登録しました。', zh: '报道已登记到编辑部收件箱。' },
    toastDeleted: { ko: '접수 기사를 삭제했습니다.', en: 'Filed story deleted.', ja: '投稿記事を削除しました。', zh: '已删除投稿。' },
    searchResult: { ko: '‘{q}’ 검색 결과 {n}건', en: '{n} result(s) for “{q}”', ja: '「{q}」の検索結果 {n}件', zh: '“{q}”的搜索结果 {n}条' },
    placeResult: { ko: '{p} 기사 {n}건', en: '{n} stories from {p}', ja: '{p}の記事 {n}件', zh: '{p}的报道 {n}条' },
    catResult: { ko: '{c} 기사 {n}건', en: '{c}: {n} stories', ja: '{c}の記事 {n}件', zh: '{c}：{n}条' },
    deskRead: { ko: '제보', en: 'Tip', ja: '投稿', zh: '来稿' },
    tickerTag: { ko: '현장', en: 'FIELD', ja: '現場', zh: '现场' },
    tickerNew: { ko: '오늘', en: 'TODAY', ja: '今日', zh: '今日' },
    tickerText: {
      ko: '2027년 1월 1일부터 보조배터리 100Wh·말레이시아 건강신고·싱가포르 SAF·K-ETA 면제 연장… 2027 런트립 가이드 — 대구 2/28·서울 3/21·도쿄 3/7, 골드코스트는 1월 8일 추첨 마감',
      en: 'From 1 January 2027: 100Wh power banks, Malaysia health declaration, Singapore SAF levy, K-ETA waiver extended … 2027 run-trip guide — Daegu Feb 28, Seoul Mar 21, Tokyo Mar 7; Gold Coast ballot closes Jan 8',
      ja: '2027年1月1日からモバイルバッテリー100Wh・マレーシア健康申告・シンガポールSAF・K-ETA免除延長… 2027ラン・トリップガイド——大邱2/28・ソウル3/21・東京3/7、ゴールドコーストは1月8日抽選締切',
      zh: '2027年1月1日起充电宝100Wh·马来西亚健康申报·新加坡SAF·K-ETA免签延长……2027跑步旅行指南——大邱2/28·首尔3/21·东京3/7，黄金海岸抽签1月8日截止'
    }
  };

  /* =========================================================================
     2026-12-27 — SL 휴먼타임즈 1차 3대 허브(관광청·대사관 / 입출국·경보 / 행사 캘린더)
     및 허브 상담·견적 문의 시트 문구 (KO/EN/JA/ZH — EN 화면 한글 누수 0)
     ========================================================================= */
  var T_HUB = {
    hubNavAria: { ko: 'SL 휴먼타임즈 허브 코너', en: 'SL Human Times hub sections', ja: 'SL ヒューマンタイムズ ハブ', zh: 'SL 人类时报 中心栏目' },
    hubTabStories: { ko: '기사', en: 'Stories', ja: '記事', zh: '报道' },
    hubTabAgencies: { ko: '관광청·대사관', en: 'Tourism boards', ja: '観光局・大使館', zh: '旅游局·大使馆' },
    hubTabEntry: { ko: '입출국·경보', en: 'Entry & alerts', ja: '入出国・警報', zh: '出入境·警报' },
    hubTabCalendar: { ko: '행사 캘린더', en: 'Events calendar', ja: 'イベント', zh: '活动日历' },

    hubKicker1: { ko: 'SL 휴먼타임즈 허브 · 1', en: 'SL Human Times Hub · 1', ja: 'SL ヒューマンタイムズ ハブ・1', zh: 'SL 人类时报 中心·1' },
    hubKicker2: { ko: 'SL 휴먼타임즈 허브 · 2', en: 'SL Human Times Hub · 2', ja: 'SL ヒューマンタイムズ ハブ・2', zh: 'SL 人类时报 中心·2' },
    hubKicker3: { ko: 'SL 휴먼타임즈 허브 · 3', en: 'SL Human Times Hub · 3', ja: 'SL ヒューマンタイムズ ハブ・3', zh: 'SL 人类时报 中心·3' },
    hubAgTitle: { ko: '각국 관광청·대사관·지자체 허브', en: 'Tourism boards, embassies & local government hub', ja: '各国観光局・大使館・自治体ハブ', zh: '各国旅游局·大使馆·地方政府中心' },
    hubAgSub: {
      ko: '각국 관광청과 지자체·공공 관광기관의 공식 창구를 한곳에 모았습니다. 대륙·국가 칩과 유형 배지로 골라 보고, 공식 사이트에서 보도자료·팸투어·지원사업 정보를 확인하세요.',
      en: 'Official channels of national tourism boards, cities and public tourism bodies in one place. Filter by region and type badge, and check press, fam tour and support information on each official site.',
      ja: '各国の観光局・自治体・公共観光機関の公式窓口を一か所に集めました。大陸・国のチップと種類バッジで絞り込み、公式サイトで報道資料・ファムツアー・支援事業の情報を確認できます。',
      zh: '汇集各国旅游局、地方政府与公共旅游机构的官方窗口。可用大洲·国家标签与类型徽章筛选，并在官方网站查看新闻资料、考察团、支援项目信息。'
    },
    hubFilterRegion: { ko: '대륙·국가', en: 'Region', ja: '大陸・国', zh: '大洲·国家' },
    hubFilterType: { ko: '유형', en: 'Type', ja: '種類', zh: '类型' },
    hubAll: { ko: '전체', en: 'All', ja: 'すべて', zh: '全部' },
    hubReg_korea: { ko: '한국/지자체', en: 'Korea & local', ja: '韓国・自治体', zh: '韩国/地方政府' },
    hubReg_asia: { ko: '아시아', en: 'Asia', ja: 'アジア', zh: '亚洲' },
    hubReg_europe: { ko: '유럽', en: 'Europe', ja: 'ヨーロッパ', zh: '欧洲' },
    hubReg_americas: { ko: '미주', en: 'Americas', ja: '米州', zh: '美洲' },
    hubReg_oceania: { ko: '대양주/기타', en: 'Oceania & other', ja: 'オセアニア・その他', zh: '大洋洲/其他' },
    hubEnReg_korea: { ko: '한국 입국', en: 'Entering Korea', ja: '韓国入国', zh: '入境韩国' },
    hubType_pr: { ko: '보도자료', en: 'Press & news', ja: '報道資料', zh: '新闻资料' },
    hubType_famtour: { ko: '팸투어', en: 'Fam tour', ja: 'ファムツアー', zh: '考察团' },
    hubType_support: { ko: '지원사업', en: 'Support', ja: '支援事業', zh: '支援项目' },
    hubAgCount: { ko: '공식 기관 {n}곳', en: '{n} official organisations', ja: '公式機関 {n}か所', zh: '{n}家官方机构' },
    hubOfficial: { ko: '공식 기관', en: 'Official', ja: '公式機関', zh: '官方机构' },
    hubOpenOfficial: { ko: '공식 사이트', en: 'Official site', ja: '公式サイト', zh: '官方网站' },
    hubNewWin: { ko: '새 창으로 공식 기관 사이트가 열립니다', en: 'Opens the official site in a new window', ja: '公式サイトが新しいウィンドウで開きます', zh: '将在新窗口打开官方机构网站' },
    hubNoteOfficialTitle: { ko: '공식 기관 링크 안내', en: 'About official links', ja: '公式機関リンクについて', zh: '关于官方机构链接' },
    hubNoteOfficialBody: {
      ko: '공식 기관 링크는 각 기관의 공식 홈페이지로 새 창에서 열립니다. 맨투맨코리아와 상업적 제휴 관계가 없는 공식 정보 확인용 링크이며, 예약·결제를 유도하지 않습니다.',
      en: 'Official links open each organisation\u2019s own website in a new window. They are provided to verify official information and are not commercial partnerships; we do not route you to booking or payment there.',
      ja: '公式機関のリンクは各機関の公式サイトとして新しいウィンドウで開きます。マントゥマンコリアとの商業提携関係はない公式情報確認用のリンクで、予約・決済へ誘導するものではありません。',
      zh: '官方机构链接将在新窗口打开各机构的官方网站。这些链接与 MAN TO MAN Korea 没有商业合作关系，仅用于核对官方信息，不会引导您前往预订或支付。'
    },
    hubEmpty: { ko: '조건에 맞는 기관이 없습니다.', en: 'No organisations match this filter.', ja: '条件に合う機関がありません。', zh: '没有符合条件的机构。' },

    hubEnTitle: { ko: '입출국·여행 경보 체크판', en: 'Entry & travel alert checklist', ja: '入出国・渡航警報チェックボード', zh: '出入境·旅行警报核对板' },
    hubEnSub: {
      ko: '출발 전에 꼭 확인할 입출국 제도와 외교부 여행경보를 한 장에 정리했습니다. 이 화면은 요약이며 최종 기준은 각 공식 기관 사이트입니다. 여권번호·승인 QR 원본 등 개인 정보는 입력·저장하지 않습니다.',
      en: 'Entry schemes and Korea\u2019s travel alert system on one page before you fly. This is a summary only; the official sites are authoritative. We never collect or store passport numbers or original QR codes here.',
      ja: '出発前に確認したい入出国制度と韓国外交部の渡航警報を一枚にまとめました。この画面は要約であり、最終的な基準は各公式機関のサイトです。パスポート番号や承認QRの原本などの個人情報は入力・保存しません。',
      zh: '把出发前须确认的出入境制度与韩国外交部旅行警报整理在一页。本页仅为摘要，最终以各官方机构网站为准。本页不输入、不保存护照号码与批准二维码原件等个人信息。'
    },
    hubEnNoticeTitle: { ko: '꼭 읽어 주세요', en: 'Please note', ja: '必ずお読みください', zh: '请务必阅读' },
    hubEnNoticeBody: {
      ko: '여행경보 단계·비자·전자입국 규정은 수시로 바뀝니다. 출발 전 반드시 공식 기관 사이트에서 최종 확인하세요. 이 체크판은 여권번호·승인 QR 원본을 저장하는 칸을 만들지 않습니다.',
      en: 'Alert levels, visa rules and e-entry schemes change often. Always confirm on the official sites before departure. This checklist has no field for passport numbers or QR originals.',
      ja: '渡航警報レベル・ビザ・電子入国の規定は随時変わります。出発前に必ず公式機関のサイトで最終確認してください。このチェックボードにはパスポート番号・承認QR原本を保存する欄はありません。',
      zh: '旅行警报等级、签证与电子入境规定随时可能变化。出发前务必在官方机构网站作最终确认。本核对板不设保存护照号码、批准二维码原件的输入框。'
    },
    hubEnSecAlert: { ko: '① 외교부 해외안전여행 · 여행경보 4단계', en: '① MOFA safe travel · four alert levels', ja: '① 外交部の海外安全旅行・渡航警報4段階', zh: '① 外交部海外安全旅行·旅行警报4级' },
    hubEnAlertLv: { ko: '단계', en: 'Level', ja: '段階', zh: '级别' },
    hubEnSecAlertSub: {
      ko: '외교부는 국가·지역별로 여행경보를 수시로 조정합니다. 이 페이지는 단계별 의미만 안내하며 특정 국가의 현재 단계는 표시하지 않습니다. 방문 전 공식 사이트에서 최신 단계를 확인하세요.',
      en: 'Korea\u2019s Ministry of Foreign Affairs adjusts alert levels for each country and region at any time. This page explains what the levels mean and does not show any country\u2019s current level — check the official site before you travel.',
      ja: '韓国外交部は国・地域ごとに渡航警報を随時調整しています。このページは各段階の意味だけを案内し、特定の国の現在の段階は表示しません。訪問前に公式サイトで最新の段階を確認してください。',
      zh: '韩国外交部会随时调整各国、各地区的旅行警报级别。本页仅说明各级别的含义，不显示任何国家的当前级别，出行前请在官方网站确认最新级别。'
    },
    hubEnAlertLink: { ko: '외교부 해외안전여행에서 국가별 여행경보 확인', en: 'Check country travel alerts on MOFA Safe Travel', ja: '外交部「海外安全旅行」で国別の渡航警報を確認', zh: '在外交部海外安全旅行官网查看各国旅行警报' },
    hubEnSecCheck: { ko: '② 출발 전 5분 체크리스트', en: '② Five-minute pre-departure checklist', ja: '② 出発前5分チェックリスト', zh: '② 出发前5分钟核对清单' },
    hubEnCheckNote: { ko: '체크 표시는 이 화면에서만 쓰이며 어디에도 저장·전송되지 않습니다.', en: 'Ticks are used on this screen only and are never saved or sent anywhere.', ja: 'チェックはこの画面でのみ使われ、どこにも保存・送信されません。', zh: '勾选仅在本画面使用，不会保存或传输到任何地方。' },
    hubEnSecEntry: { ko: '③ 전자입국·비자 요약', en: '③ E-entry & visa summary', ja: '③ 電子入国・ビザの要約', zh: '③ 电子入境·签证摘要' },
    hubEnSecEntrySub: {
      ko: '주요 국가의 전자입국·전자여행허가·비자 제도를 정리했습니다. 적용 대상·수수료·유효기간은 바뀔 수 있으니 반드시 공식 사이트에서 확인하세요.',
      en: 'E-entry, travel authorisation and visa schemes for key destinations. Eligibility, fees and validity can change — always check the official site.',
      ja: '主要国の電子入国・電子渡航認証・ビザ制度をまとめました。対象・手数料・有効期間は変わる場合があるため、必ず公式サイトで確認してください。',
      zh: '整理了主要国家的电子入境、电子旅行授权与签证制度。适用对象、费用与有效期可能变化，请务必在官方网站确认。'
    },
    hubEnOfficialLink: { ko: '공식 사이트에서 확인', en: 'Check on official site', ja: '公式サイトで確認', zh: '在官方网站确认' },
    hubEnCount: { ko: '요약 카드 {n}개국', en: '{n} destination cards', ja: '要約カード {n}か国', zh: '{n}个国家摘要卡' },
    hubEnAsk: { ko: '비자·입국 상담', en: 'Visa & entry inquiry', ja: 'ビザ・入国相談', zh: '签证·入境咨询' },
    hubEnCtaTitle: { ko: '비자·입국이 헷갈리시나요?', en: 'Not sure about visas or entry?', ja: 'ビザ・入国でお困りですか？', zh: '对签证·入境有疑问吗？' },
    hubEnCtaDesc: {
      ko: '국가·비자 종류에 따라 서류와 절차가 다릅니다. 대행 가능 여부는 상담 후 안내드리며, 여권 사본·QR 원본은 이 화면에 올리지 마세요.',
      en: 'Documents and procedures differ by country and visa type. Whether we can handle the application is confirmed after consultation; never upload passport copies or QR originals on this screen.',
      ja: '国・ビザの種類によって書類と手続きが異なります。代行の可否は相談後にご案内します。パスポートのコピー・QR原本はこの画面に載せないでください。',
      zh: '不同国家、不同签证类型的材料与流程各不相同，能否代办将在咨询后告知。请勿在本画面提供护照复印件、二维码原件。'
    },
    hubEnCtaBtn: { ko: '비자 대행·맞춤 상담', en: 'Visa handling · custom inquiry', ja: 'ビザ代行・カスタム相談', zh: '签证代办·定制咨询' },

    hubCalTitle: { ko: '글로벌 행사·박람회·축제 캘린더', en: 'Global events, expos & festival calendar', ja: 'グローバルイベント・博覧会・祭りカレンダー', zh: '全球活动·博览会·节庆日历' },
    hubCalSub: {
      ko: '2027년 1월 강원 겨울축제와 수도권·부산 전시장 일정, 상반기 국제대회까지 한눈에 봅니다. 월별·분야별 칩으로 골라 보고, 카드마다 있는 [이 행사 단체·출장 견적 문의] 버튼으로 바로 견적을 요청하세요.',
      en: 'Gangwon winter festivals and January 2027 exhibitions in Seoul and Busan, plus international conventions through August. Filter by month and field, then tap [Group · business trip quote for this event] on any card to request a quote.',
      ja: '2027年1月の江原冬祭り、首都圏・釜山の展示場日程、上半期の国際大会まで一覧できます。月別・分野別チップで絞り込み、各カードの［このイベントの団体・出張見積り相談］ボタンからすぐに見積りを依頼してください。',
      zh: '一览2027年1月江原冬季节庆、首都圈·釜山展馆日程以及上半年国际大会。可用月份·领域标签筛选，并点击每张卡片的［本活动团体·出差报价咨询］按钮直接询价。'
    },
    hubCalFilterMonth: { ko: '월별', en: 'Month', ja: '月別', zh: '按月' },
    hubCalFilterField: { ko: '분야별', en: 'Field', ja: '分野別', zh: '按领域' },
    hubMonth_1: { ko: '1월', en: 'Jan', ja: '1月', zh: '1月' },
    hubMonth_2: { ko: '2월', en: 'Feb', ja: '2月', zh: '2月' },
    hubMonth_6: { ko: '6월', en: 'Jun', ja: '6月', zh: '6月' },
    hubMonth_7: { ko: '7월', en: 'Jul', ja: '7月', zh: '7月' },
    hubMonth_8: { ko: '8월', en: 'Aug', ja: '8月', zh: '8月' },
    hubMonth_9: { ko: '9월', en: 'Sep', ja: '9月', zh: '9月' },
    /* 2026-12-27 — 2026년 12월에 시작해 1~2월로 이어지는 겨울 행사 월 배지(기간 표기) */
    hubMonthSpan_12_1: { ko: '12~1월', en: 'Dec–Jan', ja: '12–1月', zh: '12–1月' },
    hubMonthSpan_12_2: { ko: '12~2월', en: 'Dec–Feb', ja: '12–2月', zh: '12–2月' },
    hubField_mice: { ko: 'MICE', en: 'MICE', ja: 'MICE', zh: 'MICE' },
    hubField_expo: { ko: '전시회', en: 'Exhibitions', ja: '展示会', zh: '展会' },
    hubField_golf: { ko: '골프/파크골프', en: 'Golf & park golf', ja: 'ゴルフ・パークゴルフ', zh: '高尔夫·公园高尔夫' },
    hubField_intl: { ko: '국제대회', en: 'International conventions', ja: '国際大会', zh: '国际大会' },
    hubField_winter: { ko: '겨울축제', en: 'Winter festivals', ja: '冬祭り', zh: '冬季节庆' },
    hubCalCount: { ko: '일정 {n}건', en: '{n} events', ja: '日程 {n}件', zh: '日程 {n}条' },
    hubStatus_confirmed: { ko: '공식 발표', en: 'Announced', ja: '公式発表', zh: '官方发布' },
    hubStatus_scheduled: { ko: '예정', en: 'Scheduled', ja: '予定', zh: '预定' },
    hubStatus_tbd: { ko: '일정 미정', en: 'Dates TBA', ja: '日程未定', zh: '日程未定' },
    hubEventAsk: { ko: '이 행사 단체·출장 견적 문의', en: 'Group · business trip quote for this event', ja: 'このイベントの団体・出張見積り相談', zh: '本活动团体·出差报价咨询' },
    hubEventArticle: { ko: '관련 기사 보기', en: 'Read the story', ja: '関連記事を読む', zh: '查看相关报道' },
    hubEventOurs: { ko: '멤버스투어 진행', en: 'By MEMBERS Tour', ja: 'メンバースツアー実施', zh: 'MEMBERS Tour 主办' },
    hubCalNote: {
      ko: '행사 일정·장소·요금은 주최 측 사정으로 바뀔 수 있습니다. 공식 누리집 공지를 확인한 뒤 방문하세요. 공식 기관 링크는 새 창에서 열립니다.',
      en: 'Dates, venues and fees may change at the organiser\u2019s discretion. Check official notices before you go. Official links open in a new window.',
      ja: '日程・場所・料金は主催者の事情で変わる場合があります。公式サイトのお知らせを確認してから訪問してください。公式機関のリンクは新しいウィンドウで開きます。',
      zh: '活动日程、地点与费用可能因主办方安排而变化，请先查看官方网站公告再出行。官方机构链接将在新窗口打开。'
    },
    hubCalEmpty: { ko: '조건에 맞는 일정이 없습니다.', en: 'No events match this filter.', ja: '条件に合う日程がありません。', zh: '没有符合条件的日程。' },

    inqKicker: { ko: 'SL 휴먼타임즈 · 상담·견적 문의', en: 'SL Human Times · inquiry', ja: 'SL ヒューマンタイムズ・相談・見積り', zh: 'SL 人类时报·咨询·报价' },
    inqTitle: { ko: '단체·출장 견적 문의', en: 'Group & business trip inquiry', ja: '団体・出張の見積り相談', zh: '团体·出差报价咨询' },
    inqSub: {
      ko: '아래 내용을 남겨 주시면 담당자가 영업시간 30분 안에 연락드립니다. 접수 내용은 맨투맨·멤버스투어 상담 접수함으로 전달됩니다.',
      en: 'Leave your details and our team will contact you within 30 minutes during business hours. Your inquiry goes to the MAN TO MAN · MEMBERS Tour inquiry desk.',
      ja: '以下をご記入いただければ、営業時間内に30分以内に担当者よりご連絡します。内容はマントゥマン・メンバースツアーの相談窓口に届きます。',
      zh: '留下以下信息后，负责人将在营业时间30分钟内与您联系。内容会转达至 MAN TO MAN·MEMBERS Tour 咨询窗口。'
    },
    inqContextLabel: { ko: '문의 대상', en: 'About', ja: 'お問い合わせ対象', zh: '咨询对象' },
    inqName: { ko: '이름', en: 'Name', ja: 'お名前', zh: '姓名' },
    inqPhone: { ko: '연락처', en: 'Phone', ja: '連絡先', zh: '联系电话' },
    inqEmail: { ko: '이메일', en: 'Email', ja: 'メール', zh: '电子邮箱' },
    inqMsg: { ko: '요청 내용', en: 'Your request', ja: 'ご要望', zh: '需求内容' },
    inqAgree: { ko: '[필수] 개인정보 수집·이용에 동의합니다', en: '[Required] I agree to the collection and use of my personal data', ja: '［必須］個人情報の収集・利用に同意します', zh: '[必需] 同意收集与使用个人信息' },
    inqPrivacy: { ko: '개인정보처리방침 보기 →', en: 'Privacy policy →', ja: '個人情報の取扱いを見る →', zh: '查看个人信息处理方针 →' },
    inqSafe: {
      ko: '여권번호·승인 QR 원본 등 민감한 개인정보는 이 양식에 적지 마세요. 꼭 필요하면 담당자가 안내하는 별도 방법으로 전달해 주세요.',
      en: 'Do not enter sensitive data such as passport numbers or original approval QR codes here. If needed, share them only through a separate method our team provides.',
      ja: 'パスポート番号・承認QRの原本などの機密性の高い個人情報は、このフォームに書かないでください。必要な場合は担当者が案内する別の方法でお渡しください。',
      zh: '请勿在本表格中填写护照号码、批准二维码原件等敏感个人信息。确需提供时，请通过负责人另行告知的方式转交。'
    },
    inqSend: { ko: '견적 문의 보내기', en: 'Send inquiry', ja: '見積り相談を送る', zh: '发送报价咨询' },
    inqSending: { ko: '전송 중…', en: 'Sending…', ja: '送信中…', zh: '发送中…' },
    inqAlt: { ko: '또는 070-7547-5947 · memberstour@kakao.com', en: 'Or 070-7547-5947 · memberstour@kakao.com', ja: 'または 070-7547-5947 · memberstour@kakao.com', zh: '或 070-7547-5947 · memberstour@kakao.com' },
    inqErrName: { ko: '이름을 입력해 주세요.', en: 'Please enter your name.', ja: 'お名前を入力してください。', zh: '请输入姓名。' },
    inqErrMsg: { ko: '요청 내용을 5자 이상 입력해 주세요.', en: 'Please enter at least 5 characters for your request.', ja: 'ご要望を5文字以上入力してください。', zh: '需求内容请至少输入5个字。' },
    inqErrAgree: { ko: '개인정보 수집·이용 동의를 확인해 주세요.', en: 'Please tick the consent for personal data collection and use.', ja: '個人情報の収集・利用への同意にチェックを入れてください。', zh: '请勾选同意收集与使用个人信息。' },
    inqErrNet: { ko: '접수하지 못했습니다. 잠시 후 다시 시도하시거나 070-7547-5947로 연락해 주세요.', en: 'Could not send your inquiry. Please try again shortly or call 070-7547-5947.', ja: '受け付けできませんでした。しばらくして再度お試しいただくか、070-7547-5947までご連絡ください。', zh: '未能提交。请稍后重试，或致电 070-7547-5947。' },
    inqDoneTitle: { ko: '문의가 접수되었습니다', en: 'Your inquiry has been received', ja: 'お問い合わせを受け付けました', zh: '咨询已提交' },
    inqDoneBody: { ko: '담당자가 영업시간 30분 안에 연락드립니다. 급한 문의는 070-7547-5947로 전화해 주세요.', en: 'Our team will contact you within 30 minutes during business hours. For urgent matters call 070-7547-5947.', ja: '営業時間内に30分以内に担当者よりご連絡します。お急ぎの場合は070-7547-5947までお電話ください。', zh: '负责人将在营业时间30分钟内与您联系。紧急咨询请致电 070-7547-5947。' },
    inqDoneMail: { ko: '메일로도 보내기', en: 'Send by email too', ja: 'メールでも送る', zh: '也可发送邮件' },
    inqTplEntry: {
      ko: '{name} ({country}) 관련 비자·입국 상담을 문의드립니다.\n여행 목적: \n출발일: \n체류 기간: \n요청 사항: ',
      en: 'I would like advice on visas and entry for {name} ({country}).\nPurpose of travel: \nDeparture date: \nLength of stay: \nDetails: ',
      ja: '{name}（{country}）に関するビザ・入国の相談を希望します。\n渡航目的: \n出発日: \n滞在期間: \nご要望: ',
      zh: '想咨询{name}（{country}）相关的签证·入境事宜。\n出行目的：\n出发日期：\n停留时间：\n具体要求：'
    },
    inqTplEvent: {
      ko: '{title} ({period}) 단체·출장 견적을 문의드립니다.\n인원: \n일정: \n출장·단체 유형: \n요청 사항: ',
      en: 'I would like a group or business trip quote for {title} ({period}).\nParticipants: \nSchedule: \nTrip type: \nDetails: ',
      ja: '{title}（{period}）の団体・出張の見積りを希望します。\n人数: \n日程: \n出張・団体の種類: \nご要望: ',
      zh: '想咨询{title}（{period}）的团体·出差报价。\n人数：\n日程：\n出差·团体类型：\n具体要求：'
    },
    inqTplEntryAll: {
      ko: '비자 대행·맞춤 상담을 신청합니다.\n국가: \n비자 종류: \n출발일: \n요청 사항: ',
      en: 'I would like a visa handling or custom entry consultation.\nCountry: \nVisa type: \nDeparture date: \nDetails: ',
      ja: 'ビザ代行・カスタム相談を希望します。\n国: \nビザの種類: \n出発日: \nご要望: ',
      zh: '想申请签证代办·定制咨询。\n国家：\n签证类型：\n出发日期：\n具体要求：'
    }
  };
  Object.keys(T_HUB).forEach(function (k) { T[k] = T_HUB[k]; });

  /* =========================================================================
     2026-12-27 — SL 휴먼타임즈 2차 3대 허브(현지의 사람 / 신규 취항·지방공항 노선 보드 / 파트너 제보 창구)
     + 편집국 「현지 파트너 제보·현지의 사람 추천」 유형 확장 (KO/EN/JA/ZH — EN 화면 한글 누수 0)
     ========================================================================= */
  var T_HUB2 = {
    hubTabHuman: { ko: '현지의 사람', en: 'HX Interviews', ja: '現地の人', zh: '当地的人' },
    hubTabRoutes: { ko: '신규 취항', en: 'New routes', ja: '新規就航', zh: '新开航线' },
    hubTabTips: { ko: '파트너 제보', en: 'Partner tips', ja: 'パートナー投稿', zh: '伙伴爆料' },

    /* ------------------------------------------------ 4) 「현지의 사람」 HX 인터뷰 */
    hubKicker4: { ko: 'SL 휴먼타임즈 허브 · 4', en: 'SL Human Times Hub · 4', ja: 'SL ヒューマンタイムズ ハブ・4', zh: 'SL 人类时报 中心·4' },
    hubHumanTitle: { ko: '「현지의 사람」 — HX 인터뷰', en: '“People of the Field” — HX Interviews', ja: '「現地の人」— HXインタビュー', zh: '“当地的人”——HX访谈' },
    hubHumanSub: {
      ko: '하늘과 땅을 잇는 사람 중심의 트래블 타임즈 SL 휴먼타임즈는 AI가 아니라 사람이 만드는 현장 경험(HX, Human Experience)에 주목합니다. 로컬 호스트, 현지 가이드, 장인·셰프, 지자체 담당자 — 여행지를 진짜로 움직이는 사람들의 목소리를 Q&A로 전합니다.',
      en: 'SL Human Times, a human-centred travel newspaper connecting sky and land, looks at HX (Human Experience): what people, not AI, bring to the field. Local hosts, guides, artisans and chefs, and local government officials — the people who really make a destination move, in their own words, in Q&A.',
      ja: '空と大地をつなぐ人中心のトラベルタイムズ SL ヒューマンタイムズは、AIではなく人がつくる現場の経験（HX＝Human Experience）に注目します。ローカルホスト、現地ガイド、職人・シェフ、自治体担当者——旅先を本当に動かしている人々の声をQ&Aでお届けします。',
      zh: '连接天与地、以人为本的旅行时报 SL 人类时报，关注由人而非 AI 创造的现场体验（HX，Human Experience）。当地主人、当地导游、匠人·主厨、地方政府负责人——用问答听一听真正带动目的地的人们的声音。'
    },
    hubHumanQuote: {
      ko: '사람이 사람을 만든다 — AI가 귀찮은 일은 덜어 주고, 사람은 진짜 중요한 인맥과 진심에 집중한다.',
      en: 'People make people — AI takes the tedious work away, so people can focus on the relationships and sincerity that truly matter.',
      ja: '人が人をつくる——AIが面倒な仕事を引き受け、人は本当に大切なつながりと真心に集中する。',
      zh: '人成就人——AI 分担繁琐的事务，人则专注于真正重要的人脉与真心。'
    },
    hubHumanQuoteSrc: {
      ko: '「AX가 아니라 HX — 휴먼 융합 플랫폼 ‘맨투맨’」 중에서',
      en: 'From the column “Not AX but HX — MAN TO MAN, a human fusion platform”',
      ja: '「AXではなくHX——ヒューマン融合プラットフォーム『マントゥマン』」より',
      zh: '摘自「不是AX而是HX——人文融合平台“MAN TO MAN”」'
    },
    hubHumanColumnLink: { ko: 'HX 칼럼 읽기', en: 'Read the HX column', ja: 'HXコラムを読む', zh: '阅读HX专栏' },
    hubHumanStatusT: {
      ko: '창간 준비 · 첫 인터뷰·제보 모집 중',
      en: 'Launch preparation · first interviews and tips now open',
      ja: '創刊準備・最初のインタビューと情報提供を募集中',
      zh: '创刊准备中·首批访谈与线索征集中'
    },
    hubHumanStatusB: {
      ko: '아직 실명 인터뷰 원고가 쌓이기 전입니다. 확인되지 않은 인물이나 지어낸 이야기는 싣지 않습니다. 직접 만난 현지의 사람을 추천해 주시면 편집국이 섭외·취재를 거쳐 Q&A 기사로 전합니다.',
      en: 'We do not yet have a stack of named interviews, and we will not publish unverified people or invented stories. Recommend someone from the field you have met, and our newsroom will arrange the interview and report it as a Q&A.',
      ja: 'まだ実名インタビューの原稿は蓄積していません。確認できない人物や作り話は掲載しません。実際に会った現地の人をご推薦いただければ、編集局がアポイントと取材を経てQ&A記事でお伝えします。',
      zh: '目前尚未积累实名访谈稿件，也不刊登未经核实的人物或虚构的故事。欢迎推荐您亲身接触过的当地人，编辑部将安排邀约与采访，以问答报道呈现。'
    },
    hubHumanBadge: { ko: '현지의 사람', en: 'HX Interview', ja: '現地の人', zh: '当地的人' },
    hubHumanFieldBadge: { ko: '현장 취재', en: 'Field story', ja: '現場取材', zh: '现场采访' },
    hubHumanTypesH: { ko: '이런 분들을 만나고 싶습니다', en: 'The people we want to meet', ja: 'お会いしたい人たち', zh: '我们想采访的人' },
    hubHumanTypeBadge: { ko: '인터뷰 유형', en: 'Interview types', ja: 'インタビュー種別', zh: '访谈类型' },
    hubHumanType1T: { ko: '로컬 호스트', en: 'Local hosts', ja: 'ローカルホスト', zh: '当地主人' },
    hubHumanType1D: {
      ko: '그 동네를 가장 잘 아는 사람에게서만 나오는 이야기. 골목과 시장, 숙소와 식탁의 주인.',
      en: 'Stories only someone who knows the neighbourhood inside out can tell — the keepers of its alleys, markets and tables.',
      ja: 'その街を一番よく知る人にしか語れない話。路地、市場、宿、食卓の主人。',
      zh: '只有最懂这个街区的人才能讲出的故事——小巷、市集、住所与餐桌的主人。'
    },
    hubHumanType2T: { ko: '현지 가이드', en: 'Local guides', ja: '現地ガイド', zh: '当地导游' },
    hubHumanType2D: {
      ko: '공항에서 마지막 식탁까지, 손님을 가장 가까이에서 챙기는 사람.',
      en: 'From the airport to the last meal — the person who takes care of travellers closest of all.',
      ja: '空港から最後の食卓まで、旅人を一番近くで支える人。',
      zh: '从机场到最后一餐，离游客最近、照顾最多的人。'
    },
    hubHumanType3T: { ko: '장인·셰프', en: 'Artisans & chefs', ja: '職人・シェフ', zh: '匠人·主厨' },
    hubHumanType3D: {
      ko: '수십 년 같은 자리에서 손맛과 고집을 지켜 온 사람.',
      en: 'People who have kept the same craft, the same spot and the same stubbornness for decades.',
      ja: '数十年、同じ場所で技とこだわりを守り続ける人。',
      zh: '数十年如一日，守着同一门手艺与执念的人。'
    },
    hubHumanType4T: { ko: '지자체 담당자', en: 'Local government officials', ja: '自治体担当者', zh: '地方政府负责人' },
    hubHumanType4D: {
      ko: '지역 관광과 축제, 지원 사업의 창구를 여는 공무원·공공기관 담당자.',
      en: 'Public officials who open the door to regional tourism, festivals and support programmes.',
      ja: '地域観光や祭り、支援事業の窓口を開く公務員・公共機関の担当者。',
      zh: '为地区旅游、节庆与扶持项目打开窗口的公务员与公共机构负责人。'
    },
    hubHumanFieldH: { ko: '현장의 목소리를 담은 기존 기사', en: 'Field stories already published', ja: '現場の声を伝える既存記事', zh: '记录现场声音的已有报道' },
    hubHumanFieldNote: {
      ko: '※ 아래 기사는 창간 준비호에 실린 현장 취재 샘플 콘텐츠입니다. 인터뷰 확정 원고가 실리기 전까지 사람과 현장을 다룬 기존 기사를 먼저 소개합니다.',
      en: 'Note: the stories below are sample field reporting from the launch edition. Until the first interviews are confirmed, we present existing stories about people and places in the field.',
      ja: '※ 下記の記事は創刊準備号に掲載した現場取材のサンプルです。インタビュー原稿が揃うまで、人と現場を扱った既存記事を先にご紹介します。',
      zh: '※ 以下报道为创刊准备号刊载的现场采访样例。在访谈稿件确定之前，先介绍以人物与现场为题材的已有报道。'
    },
    hubHumanRecT: { ko: '현지의 사람을 추천해 주세요', en: 'Recommend someone from the field', ja: '現地の人をご推薦ください', zh: '请推荐一位当地人' },
    hubHumanRecD: {
      ko: '인터뷰에 응해 주실 분이나 현지 파트너를 편집국에 추천·참여 신청하시면 취재 일정을 조율해 연락드립니다.',
      en: 'Recommend someone for an interview or apply to take part. Our newsroom will arrange a reporting schedule and get in touch.',
      ja: 'インタビューに応じてくださる方や現地パートナーをご推薦・お申し込みいただければ、取材日程を調整してご連絡します。',
      zh: '欢迎推荐愿意接受访谈的人或当地合作伙伴，编辑部将协调采访日程并与您联系。'
    },
    hubHumanCtaRec: { ko: '인터뷰 추천·참여 신청', en: 'Recommend · apply for an interview', ja: 'インタビュー推薦・参加申し込み', zh: '推荐·申请访谈' },
    hubHumanCtaPartner: { ko: '현지 파트너 제보', en: 'Local partner tip', ja: '現地パートナーの投稿', zh: '当地伙伴爆料' },

    /* ------------------------------------------------ 5) 신규 취항·지방공항 노선 보드 */
    hubKicker5: { ko: 'SL 휴먼타임즈 허브 · 5', en: 'SL Human Times Hub · 5', ja: 'SL ヒューマンタイムズ ハブ・5', zh: 'SL 人类时报 中心·5' },
    hubRoutesTitle: { ko: '신규 취항·지방공항 노선 보드', en: 'New routes & regional airport board', ja: '新規就航・地方空港路線ボード', zh: '新开航线·地方机场航线板' },
    hubRoutesSub: {
      ko: '2026년 하반기부터 2027년 상반기까지 인천·김해(부산)·청주·양양 등 국내 공항과 해외 공항에서 새로 열리거나 곧 취항하는 직항·전세기 노선을 공식 발표와 보도로 확인해 정리했습니다. 출발 공항 칩으로 골라 보고, 카드의 [이 노선 단체·항공 문의] 버튼으로 단체 좌석·전세기 견적을 문의하세요.',
      en: 'Direct and charter routes opening or starting soon between Korea’s Incheon, Gimhae (Busan), Cheongju and Yangyang airports (and from overseas) from the second half of 2026 into the first half of 2027, verified against official announcements and press reports. Filter by departure airport, then tap [Group · air inquiry for this route] on any card for group seats or a charter quote.',
      ja: '2026年下半期から2027年上半期にかけて、仁川・金海（釜山）・清州・襄陽など韓国の空港、および海外の空港から新たに開設・就航予定の直行便・チャーター便を公式発表と報道で確認してまとめました。出発空港のチップで絞り込み、カードの［この路線の団体・航空相談］ボタンから団体座席・チャーターの見積りをご相談ください。',
      zh: '整理2026年下半年至2027年上半年在仁川·金海（釜山）·清州·襄阳等韩国机场及海外机场新开或即将开航的直航·包机航线，均经官方发布与报道核实。可用出发机场标签筛选，并点击卡片上的［本航线团体·航空咨询］按钮咨询团体座位·包机报价。'
    },
    hubRoutesFilterFrom: { ko: '출발 공항', en: 'Departure airport', ja: '出発空港', zh: '出发机场' },
    hubRoutesFrom_icn: { ko: '인천(ICN)', en: 'Incheon (ICN)', ja: '仁川(ICN)', zh: '仁川(ICN)' },
    hubRoutesFrom_pus: { ko: '김해/부산(PUS)', en: 'Gimhae/Busan (PUS)', ja: '金海・釜山(PUS)', zh: '金海/釜山(PUS)' },
    hubRoutesFrom_cjj: { ko: '청주(CJJ)', en: 'Cheongju (CJJ)', ja: '清州(CJJ)', zh: '清州(CJJ)' },
    hubRoutesFrom_yny: { ko: '양양(YNY)', en: 'Yangyang (YNY)', ja: '襄陽(YNY)', zh: '襄阳(YNY)' },
    hubRoutesFrom_other: { ko: '대구/제주/기타', en: 'Daegu/Jeju & other', ja: '大邱・済州など', zh: '大邱/济州等' },
    hubRoutesFrom_intl: { ko: '해외', en: 'Overseas', ja: '海外', zh: '海外' },
    hubRoutesGroup: { ko: '{name} 출발', en: 'From {name}', ja: '{name}発', zh: '{name}出发' },
    hubRoutesCount: { ko: '노선 {n}건', en: '{n} routes', ja: '路線 {n}件', zh: '航线 {n}条' },
    hubRoutesSt_operating: { ko: '운항 중', en: 'In service', ja: '運航中', zh: '运营中' },
    hubRoutesSt_scheduled: { ko: '운항 예정', en: 'Starting soon', ja: '運航予定', zh: '即将开航' },
    hubRoutesSt_announced: { ko: '공식 발표', en: 'Announced', ja: '公式発表', zh: '官方发布' },
    hubRoutesSt_charter: { ko: '전세기', en: 'Charter', ja: 'チャーター', zh: '包机' },
    hubRoutesAirlineLbl: { ko: '항공사', en: 'Airline', ja: '航空会社', zh: '航空公司' },
    hubRoutesWhen: { ko: '운항', en: 'Schedule', ja: '運航', zh: '班期' },
    hubRoutesTime: { ko: '시각', en: 'Times', ja: '時刻', zh: '时刻' },
    hubRoutesSrc: { ko: '출처', en: 'Source', ja: '出典', zh: '来源' },
    hubRoutesAsk: { ko: '이 노선 단체·항공 문의', en: 'Group · air inquiry for this route', ja: 'この路線の団体・航空相談', zh: '本航线团体·航空咨询' },
    hubRoutesNote: {
      ko: '※ 운항 일정·요금·기종은 항공사 사정과 정부 인가에 따라 바뀔 수 있습니다. 출발 전 항공사 공식 예매 화면에서 요일·시각을 다시 확인하세요. ‘공식 발표’ 배지의 노선은 운수권 배분·발표 단계로 실제 취항 일정이 확정되지 않았습니다.',
      en: 'Note: schedules, fares and aircraft may change with airline decisions and government approval. Recheck days and times on the airline’s official booking page before you fly. Routes marked “Announced” are at the traffic-rights or announcement stage, with no confirmed start date yet.',
      ja: '※ 運航日程・運賃・機材は航空会社の事情や政府の認可により変わる場合があります。出発前に航空会社の公式予約画面で曜日・時刻を再確認してください。「公式発表」バッジの路線は運航権配分・発表段階で、実際の就航日程は未確定です。',
      zh: '※ 班期、票价与机型可能因航司安排与政府批准而变化。出发前请再次在航司官方预订页面确认星期与时刻。标有“官方发布”的航线处于航权分配或发布阶段，实际开航日期尚未确定。'
    },
    hubRoutesEmpty: { ko: '조건에 맞는 노선이 없습니다.', en: 'No routes match this filter.', ja: '条件に合う路線がありません。', zh: '没有符合条件的航线。' },
    hubRoutesCtaTitle: { ko: '단체 좌석·전세기 견적이 필요하신가요?', en: 'Need group seats or a charter quote?', ja: '団体座席・チャーターの見積りが必要ですか？', zh: '需要团体座位·包机报价吗？' },
    hubRoutesCtaDesc: {
      ko: '20인 이상 단체, 기업 출장, 전세기(차터)가 필요하면 노선과 날짜를 알려 주세요. 멤버스투어·맨투맨이 항공사 좌석과 일정을 확인해 견적을 드립니다.',
      en: 'For groups of 20 or more, corporate travel or a charter, tell us the route and dates. MEMBERS Tour and MAN TO MAN will check airline seats and schedules and send a quote.',
      ja: '20名以上の団体、企業出張、チャーターが必要な場合は路線と日付をお知らせください。メンバースツアー・マントゥマンが航空会社の座席と日程を確認して見積りをご案内します。',
      zh: '20人以上团体、企业出差或包机需求，请告知航线与日期。MEMBERS Tour 与 MAN TO MAN 将核实航司座位与班期并为您报价。'
    },
    hubRoutesCtaBtn: { ko: '단체·항공 맞춤 상담', en: 'Group · air custom inquiry', ja: '団体・航空カスタム相談', zh: '团体·航空定制咨询' },
    inqTplRoute: {
      ko: '{airline} {from}~{to} 노선 단체·항공 문의를 드립니다.\n인원: \n출발일: \n왕복/편도: \n요청 사항: ',
      en: 'I would like a group or air inquiry for the {airline} {from}–{to} route.\nParticipants: \nDeparture date: \nReturn/one-way: \nDetails: ',
      ja: '{airline} {from}〜{to}線の団体・航空相談を希望します。\n人数: \n出発日: \n往復・片道: \nご要望: ',
      zh: '想咨询{airline} {from}—{to}航线的团体·航空事宜。\n人数：\n出发日期：\n往返/单程：\n具体要求：'
    },
    inqTplRouteAll: {
      ko: '신규 취항 노선 단체·항공 상담을 신청합니다.\n노선/지역: \n인원: \n출발일: \n요청 사항: ',
      en: 'I would like a group or air inquiry about a new route.\nRoute/destination: \nParticipants: \nDeparture date: \nDetails: ',
      ja: '新規就航路線の団体・航空相談を希望します。\n路線・地域: \n人数: \n出発日: \nご要望: ',
      zh: '想咨询新开航线的团体·航空事宜。\n航线/地区：\n人数：\n出发日期：\n具体要求：'
    },

    /* ------------------------------------------------ 6) 현지 파트너·특파원 제보 창구 */
    hubKicker6: { ko: 'SL 휴먼타임즈 허브 · 6', en: 'SL Human Times Hub · 6', ja: 'SL ヒューマンタイムズ ハブ・6', zh: 'SL 人类时报 中心·6' },
    hubTipsTitle: { ko: '현지 파트너·특파원 제보 창구', en: 'Local partner & correspondent tip desk', ja: '現地パートナー・特派員の投稿窓口', zh: '当地伙伴·特派员爆料窗口' },
    hubTipsSub: {
      ko: '현지 여행사·가이드·호스트·기업 담당자, 그리고 각 지역의 독자 특파원이 보내는 소식을 기다립니다. 지역·국가, 제목, 소식 내용, 연락처만 남겨 주시면 편집국이 검수해 기사로 전합니다. 채택된 제보는 기사화 후 멤버스투어 B2B 입점 안내와 연결됩니다.',
      en: 'We welcome news from local travel agencies, guides, hosts and company staff, and from reader correspondents in every region. Leave the region or country, a headline, the news itself and your contact, and our newsroom will review it and turn it into a story. Accepted tips are followed by guidance on MEMBERS Tour’s B2B partner programme.',
      ja: '現地の旅行会社・ガイド・ホスト・企業担当者、そして各地域の読者特派員からの情報をお待ちしています。地域・国、見出し、内容、連絡先をお寄せいただければ、編集局が確認して記事化します。採用された投稿には、メンバースツアーのB2B参入案内もご案内します。',
      zh: '欢迎当地旅行社、导游、主人、企业负责人以及各地读者特派员提供线索。只需留下地区·国家、标题、线索内容和联系方式，编辑部将审核并整理成报道。被采用的爆料在报道之后，还会为您对接 MEMBERS Tour 的B2B入驻说明。'
    },
    hubTipsType1T: { ko: '현지 파트너 제보', en: 'Local partner tip', ja: '現地パートナーの投稿', zh: '当地伙伴爆料' },
    hubTipsType1D: {
      ko: '현지 여행사·가이드·호스트·기업 담당자의 현장 소식. 새 노선·상품·행사·제휴 소식.',
      en: 'Field news from local travel agencies, guides, hosts and company staff — new routes, products, events and partnerships.',
      ja: '現地の旅行会社・ガイド・ホスト・企業担当者による現場のニュース。新路線・商品・イベント・提携の情報。',
      zh: '来自当地旅行社、导游、主人、企业负责人的现场消息——新航线、产品、活动与合作。'
    },
    hubTipsType2T: { ko: '현지의 사람 추천', en: 'Recommend a local person', ja: '現地の人の推薦', zh: '推荐当地人' },
    hubTipsType2D: {
      ko: '인터뷰에 응해 주실 로컬 호스트·현지 가이드·장인·셰프·지자체 담당자 추천.',
      en: 'Recommend a local host, guide, artisan, chef or local government official for an HX Interview.',
      ja: 'インタビューに応じてくださるローカルホスト・現地ガイド・職人・シェフ・自治体担当者の推薦。',
      zh: '推荐愿意接受HX访谈的当地主人、当地导游、匠人·主厨或地方政府负责人。'
    },
    hubTipsType3T: { ko: '일반 기사 송고', en: 'General story submission', ja: '一般記事の投稿', zh: '一般报道投稿' },
    hubTipsType3D: {
      ko: '현장에서 본 것, 들은 것을 그대로 보내는 독자·특파원 제보.',
      en: 'A reader or correspondent tip: what you saw and heard on the ground, in your own words.',
      ja: '現場で見たこと・聞いたことをそのまま送る読者・特派員の投稿。',
      zh: '把现场所见所闻原样寄来的读者·特派员爆料。'
    },
    hubTipsBtn: { ko: '이 유형으로 제보하기', en: 'Send a tip of this type', ja: 'この種別で投稿する', zh: '以此类型爆料' },
    hubTipsStepsTitle: { ko: '제보는 이렇게 처리됩니다', en: 'What happens to your tip', ja: '投稿の流れ', zh: '爆料处理流程' },
    hubTipsStep1: { ko: '① 접수 — 유형·지역·제목·소식 내용·연락처를 남깁니다', en: '① Received — you leave the type, region, headline, news and contact', ja: '① 受付——種別・地域・見出し・内容・連絡先を記入', zh: '① 接收——填写类型·地区·标题·线索内容·联系方式' },
    hubTipsStep2: { ko: '② 검수·취재 — 편집국이 사실 확인과 보완 취재를 합니다', en: '② Review — the newsroom verifies facts and fills the gaps', ja: '② 確認・取材——編集局が事実確認と補足取材を行う', zh: '② 审核·采访——编辑部核实事实并补充采访' },
    hubTipsStep3: { ko: '③ 기사화 — 채택된 제보는 SL 휴먼타임즈에 게재됩니다', en: '③ Published — accepted tips appear in SL Human Times', ja: '③ 記事化——採用された投稿はSL ヒューマンタイムズに掲載', zh: '③ 成稿——被采用的线索将在 SL 人类时报刊载' },
    hubTipsStep4: { ko: '④ B2B 입점 안내 — 희망자에게 멤버스투어 B2B 입점 안내를 연결합니다', en: '④ B2B guidance — interested partners are linked to MEMBERS Tour’s B2B partner programme', ja: '④ B2B参入案内——希望者にメンバースツアーのB2B参入案内をご案内', zh: '④ B2B入驻说明——为有意者对接 MEMBERS Tour 的B2B入驻说明' },
    hubTipsSafe: {
      ko: '여권번호·승인 QR 원본 등 민감한 개인정보는 제보에 적지 마세요. 연락처는 이메일 또는 메신저 ID만 적어 주세요.',
      en: 'Do not include sensitive personal data such as passport numbers or original approval QR codes. For contact details, give only an email address or messenger ID.',
      ja: 'パスポート番号・承認QRの原本など機密性の高い個人情報は投稿に書かないでください。連絡先はメールアドレスかメッセンジャーIDのみご記入ください。',
      zh: '请勿在爆料中填写护照号码、批准二维码原件等敏感个人信息。联系方式只需填写电子邮箱或即时通讯ID。'
    },
    hubTipsNote: {
      ko: '※ 제보가 채택을 보장하지 않으며, 기사화 여부와 시점은 편집국 검수 후 안내합니다. B2B 입점 관심은 선택이며, 입점 여부는 별도 심사를 거칩니다.',
      en: 'Note: sending a tip does not guarantee publication; the newsroom will confirm whether and when it runs. Interest in the B2B programme is optional and joining is subject to a separate review.',
      ja: '※ 投稿が採用を保証するものではなく、記事化の可否と時期は編集局の確認後にご案内します。B2B参入への関心は任意で、参入可否は別途審査を経ます。',
      zh: '※ 爆料不保证一定采用，是否成稿及刊发时间由编辑部审核后告知。B2B入驻意向为可选项，能否入驻须另行审核。'
    },
    hubTipsCtaTitle: { ko: '지금 바로 제보하기', en: 'Send your tip now', ja: '今すぐ投稿する', zh: '立即爆料' },
    hubTipsCtaDesc: {
      ko: '상단 ‘기사 송고’ 버튼이나 위 유형 카드에서 바로 편집국으로 보낼 수 있습니다.',
      en: 'Use the “Submit a story” button at the top or the type cards above to send it straight to the newsroom.',
      ja: '上部の「記事投稿」ボタン、または上の種別カードから編集局へ直接送れます。',
      zh: '可通过顶部“投稿”按钮或上方类型卡片直接发送到编辑部。'
    },
    hubTipsCtaBtn: { ko: '기사 송고 열기', en: 'Open the submission form', ja: '記事投稿を開く', zh: '打开投稿表单' },
    /* 2026-12-30 — 실시간 현지상황(현장 리포트) 허브로 바로가기 */
    hubTipsFieldLink: { ko: '🛡️ 실시간 현장 리포트 보기 · 1분 제보', en: '🛡️ View live field reports · one-minute tip', ja: '🛡️ リアルタイム現地レポートを見る・1分投稿', zh: '🛡️ 查看实时现场报告 · 1分钟爆料' },

    /* ------------------------------------------------ 편집국 모달 확장 (현지 파트너 제보·현지의 사람 추천) */
    edType: { ko: '송고 유형', en: 'Submission type', ja: '投稿種別', zh: '投稿类型' },
    edType_general: { ko: '일반 기사 송고', en: 'General story submission', ja: '一般記事の投稿', zh: '一般报道投稿' },
    edType_partner: { ko: '현지 파트너 제보', en: 'Local partner tip', ja: '現地パートナーの投稿', zh: '当地伙伴爆料' },
    edType_interview: { ko: '현지의 사람 추천', en: 'Recommend a local person', ja: '現地の人の推薦', zh: '推荐当地人' },
    edTypeHintGeneral: {
      ko: '제목과 본문을 입력하면 편집국 접수함과 뉴스 목록에 바로 등록되는 데모입니다(이 브라우저에만 저장).',
      en: 'Demo: enter a headline and body and the piece is filed in the desk inbox and story list at once (saved in this browser only).',
      ja: 'デモ：見出しと本文を入れると編集局受付と記事一覧にすぐ登録されます（このブラウザにのみ保存）。',
      zh: '演示：填写标题与正文后会立即登记到编辑部收件箱与报道列表（仅保存在本浏览器）。'
    },
    edTypeHintPartner: {
      ko: '현지 여행사·가이드·호스트·기업 담당자의 현장 소식을 보내 주세요. 편집국 검수 후 기사화하며, 희망자에게 멤버스투어 B2B 입점 안내를 연결합니다.',
      en: 'Send field news from local travel agencies, guides, hosts and company staff. The newsroom reviews and publishes it, then links interested senders to MEMBERS Tour’s B2B programme.',
      ja: '現地の旅行会社・ガイド・ホスト・企業担当者の現場ニュースをお送りください。編集局の確認後に記事化し、希望者にはメンバースツアーのB2B参入案内をご案内します。',
      zh: '欢迎发送当地旅行社、导游、主人、企业负责人的现场消息。编辑部审核后成稿，并为有意者对接 MEMBERS Tour 的B2B入驻说明。'
    },
    edTypeHintInterview: {
      ko: '인터뷰에 응해 주실 로컬 호스트·현지 가이드·장인·셰프·지자체 담당자를 추천해 주세요. 편집국이 섭외·취재해 Q&A 기사로 전합니다.',
      en: 'Recommend a local host, guide, artisan, chef or local government official for an interview. The newsroom arranges the interview and reports it as a Q&A.',
      ja: 'インタビューに応じてくださるローカルホスト・現地ガイド・職人・シェフ・自治体担当者をご推薦ください。編集局がアポイント・取材を行いQ&A記事にします。',
      zh: '请推荐愿意接受访谈的当地主人、当地导游、匠人·主厨或地方政府负责人。编辑部将安排邀约与采访并以问答报道呈现。'
    },
    edTipSub: {
      ko: '현지 파트너 제보·현지의 사람 추천은 편집국이 검수한 뒤 기사화하며, 희망자에게 멤버스투어 B2B 입점 안내를 연결합니다. 접수 내용은 편집국으로 전달됩니다.',
      en: 'Local partner tips and interview recommendations are reviewed by the newsroom before publication, and interested senders are linked to MEMBERS Tour’s B2B programme. Your tip is sent to the newsroom.',
      ja: '現地パートナーの投稿・現地の人の推薦は編集局が確認してから記事化し、希望者にはメンバースツアーのB2B参入案内をご案内します。内容は編集局に届きます。',
      zh: '当地伙伴爆料·当地人推荐由编辑部审核后成稿，并为有意者对接 MEMBERS Tour 的B2B入驻说明。所填内容将发送至编辑部。'
    },
    edRegion: { ko: '지역/국가', en: 'Region / country', ja: '地域・国', zh: '地区/国家' },
    edPhRegion: { ko: '예: 일본 규슈 / 부산 해운대', en: 'e.g. Kyushu, Japan / Haeundae, Busan', ja: '例：日本・九州／釜山・海雲台', zh: '例如：日本九州／釜山海云台' },
    edContact: { ko: '연락처 (이메일 또는 메신저 ID)', en: 'Contact (email or messenger ID)', ja: '連絡先（メールまたはメッセンジャーID）', zh: '联系方式（邮箱或即时通讯ID）' },
    edPhContact: { ko: '예: name@email.com · KakaoTalk ID', en: 'e.g. name@email.com · KakaoTalk ID', ja: '例：name@email.com・KakaoTalk ID', zh: '例如：name@email.com · KakaoTalk ID' },
    edB2b: { ko: 'B2B 입점 관심 (선택) — 멤버스투어 B2B 입점 안내를 받고 싶습니다', en: 'Interested in the B2B programme (optional) — send me MEMBERS Tour’s B2B partner guidance', ja: 'B2B参入に関心あり（任意）——メンバースツアーのB2B参入案内を受け取りたい', zh: '有意B2B入驻（可选）——希望收到 MEMBERS Tour 的B2B入驻说明' },
    edSafe: {
      ko: '여권번호·승인 QR 원본 등 민감한 개인정보는 적지 마세요. 연락처는 이메일 또는 메신저 ID만 적어 주세요.',
      en: 'Do not enter sensitive personal data such as passport numbers or original approval QR codes. For contact details, give only an email address or messenger ID.',
      ja: 'パスポート番号・承認QRの原本など機密性の高い個人情報は書かないでください。連絡先はメールアドレスかメッセンジャーIDのみご記入ください。',
      zh: '请勿填写护照号码、批准二维码原件等敏感个人信息。联系方式只需填写电子邮箱或即时通讯ID。'
    },
    edRegionLbl: { ko: '지역/국가', en: 'Region / country', ja: '地域・国', zh: '地区/国家' },
    edAuthorOpt: { ko: '작성자 · 이름 (선택)', en: 'Byline · name (optional)', ja: '執筆者・お名前（任意）', zh: '作者·姓名（可选）' },
    edDekOpt: { ko: '요약 (선택)', en: 'Summary (optional)', ja: '要約（任意）', zh: '摘要（可选）' },
    edBodyTip: { ko: '소식 내용', en: 'The news', ja: 'ニュースの内容', zh: '线索内容' },
    edPhBodyTip: {
      ko: '누가, 어디서, 언제, 무엇을 했는지 알려 주세요. 확인할 수 있는 사실과 출처를 함께 적으면 채택에 도움이 됩니다.',
      en: 'Tell us who, where, when and what happened. Facts and sources we can check help your tip get accepted.',
      ja: '誰が・どこで・いつ・何をしたのかをお書きください。確認できる事実と出典を添えると採用につながります。',
      zh: '请说明谁、在哪里、何时、做了什么。写明可核实的事实与来源更有助于采用。'
    },
    edErrRegion: { ko: '지역/국가를 2자 이상 입력해 주세요.', en: 'Enter a region or country (at least 2 characters).', ja: '地域・国を2文字以上入力してください。', zh: '地区/国家请至少输入2个字。' },
    edErrContact: { ko: '연락처(이메일 또는 메신저 ID)를 입력해 주세요.', en: 'Enter a contact (email or messenger ID).', ja: '連絡先（メールまたはメッセンジャーID）を入力してください。', zh: '请填写联系方式（邮箱或即时通讯ID）。' },
    edErrNet: {
      ko: '접수하지 못했습니다. 잠시 후 다시 시도하시거나 070-7547-5947로 연락해 주세요.',
      en: 'Could not send your tip. Please try again shortly or call 070-7547-5947.',
      ja: '受け付けできませんでした。しばらくして再度お試しいただくか、070-7547-5947までご連絡ください。',
      zh: '未能提交。请稍后重试，或致电 070-7547-5947。'
    },
    edSending: { ko: '전송 중…', en: 'Sending…', ja: '送信中…', zh: '发送中…' },
    edSubmitTip: { ko: '제보 보내기', en: 'Send the tip', ja: '投稿を送る', zh: '发送爆料' },
    edDoneTitle: { ko: '제보가 접수되었습니다', en: 'Your tip has been received', ja: '投稿を受け付けました', zh: '爆料已提交' },
    edDoneBody: {
      ko: '관리자 검수 후 기사화 + 멤버스투어 B2B 입점 안내 연계로 이어집니다. 확인이 필요하면 편집국에서 연락드립니다.',
      en: 'Our editors will review it for publication, followed by guidance on MEMBERS Tour’s B2B partner programme. The newsroom will contact you if we need to confirm anything.',
      ja: '管理者の確認後に記事化し、メンバースツアーのB2B参入案内へつなげます。確認が必要な場合は編集局よりご連絡します。',
      zh: '经管理员审核后将成稿，并对接 MEMBERS Tour 的B2B入驻说明。如需确认，编辑部会与您联系。'
    },
    edDoneAgain: { ko: '다른 제보 보내기', en: 'Send another tip', ja: '別の投稿を送る', zh: '再发一条爆料' },
    edPending: { ko: '검수 대기', en: 'Pending review', ja: '確認待ち', zh: '待审核' },
    toastTipFiled: {
      ko: '제보가 편집국에 접수되었습니다. 관리자 검수 후 기사화합니다.',
      en: 'Your tip has been received by the newsroom and will be reviewed for publication.',
      ja: '投稿を編集局で受け付けました。確認のうえ記事化します。',
      zh: '爆料已送达编辑部，审核后将成稿。'
    },
    edDel: { ko: '삭제', en: 'Delete', ja: '削除', zh: '删除' },
    edDelConfirm: { ko: '삭제 확인', en: 'Confirm', ja: '削除確認', zh: '确认删除' },
    edCount: { ko: '{n}건', en: '{n}', ja: '{n}件', zh: '{n}条' }
  };
  Object.keys(T_HUB2).forEach(function (k) { T[k] = T_HUB2[k]; });

  /* =========================================================================
     2026-12-30 — 매일 고정 코너(오늘의 명언 한마디 · 오늘의 여행 회화 한마디) +
     hubNav 「유관기관 · 전문지」 바로가기 칩 (KO/EN/JA/ZH — EN 화면 한글 누수 0)
     ========================================================================= */
  var T_DAILY = {
    hubTabReports: { ko: '현장 리포트', en: 'Field reports', ja: '現地レポート', zh: '现场报告' },
    hubTabOrgs: { ko: '유관기관 · 전문지', en: 'Related orgs · press', ja: '関連機関・専門紙', zh: '相关机构·专业媒体' },
    hubTabOrgsAria: { ko: '하단 유관기관 · 여행 전문지 바로가기', en: 'Jump to related organizations and travel press at the bottom', ja: '下部の関連機関・旅行専門紙へ移動', zh: '跳转到页面底部的相关机构与旅游专业媒体' },
    dcAria: { ko: '매일 고정 코너', en: 'Daily corners', ja: '毎日の定番コーナー', zh: '每日固定栏目' },
    dcPron: { ko: '발음', en: 'Say', ja: '発音', zh: '发音' },
    dcCopy: { ko: '문구 복사', en: 'Copy text', ja: '文句をコピー', zh: '复制句子' },
    dcCopied: { ko: '문구를 복사했습니다.', en: 'Text copied.', ja: '文句をコピーしました。', zh: '已复制句子。' }
  };
  Object.keys(T_DAILY).forEach(function (k) { T[k] = T_DAILY[k]; });

  /* =========================================================================
     2026-12-30 v193 — 복지위기 알림(129) 공익 안내 바 (행정안전부 · 보건복지부)
     · KO/EN/JA/ZH — EN/JA/ZH 화면 한글 누수 0 (복사되는 값만 공식 앱 이름 '복지위기 알림')
     · 외부 이동 링크 없음 — tel:129 바로 전화 + 앱 이름 복사(토스트)만
     ========================================================================= */
  var T_WELFARE = {
    wfBadge: { ko: '공익 안내', en: 'Public notice', ja: '公益のご案内', zh: '公益提示' },
    wfTitle: { ko: '도움이 필요한 순간', en: 'When you need help', ja: '助けが必要なとき', zh: '需要帮助的时候' },
    wfLead: {
      ko: '나와 이웃의 경제적 어려움, 건강 문제, 고립\u2060·\u2060고독 등 복지위기 상황을 알려주세요.',
      en: 'If you or a neighbour faces financial hardship, a health problem, or isolation and loneliness, please tell someone — welfare crisis support is here.',
      ja: '自分や隣人の経済的な困難、健康問題、孤立・孤独などの福祉危機の状況をお知らせください。',
      zh: '如您或邻里正面临经济困难、健康问题、孤立与孤独等福利危机，请告诉我们。'
    },
    wfCallSub: { ko: '보건복지상담 — 바로 전화', en: 'Welfare counselling — call now', ja: '保健福祉相談 — すぐに電話', zh: '保健福利咨询 — 立即致电' },
    wfCopy: { ko: '복지위기 알림 앱 이름 복사', en: 'Copy app name', ja: 'アプリ名をコピー', zh: '复制应用名称' },
    wfCopied: { ko: '앱 이름(복지위기 알림)을 복사했습니다.', en: 'App name copied.', ja: 'アプリ名をコピーしました。', zh: '已复制应用名称。' },
    wfHint: {
      ko: '복지위기 알림 앱 — 구글 플레이\u2060·\u2060앱스토어에서 앱 이름 검색 · 읍\u2060·\u2060면\u2060·\u2060동 행정복지센터 전화\u2060·\u2060방문',
      en: 'Welfare Crisis Notification app — search the copied name in Google Play / App Store · or call or visit your local administrative welfare centre (eup·myeon·dong)',
      ja: 'アプリ名をコピーして Google Play・App Store で検索 · 邑・面・洞の行政福祉センターへ電話・訪問',
      zh: '复制应用名称后在 Google Play·App Store 搜索 · 或致电、到访邑·面·洞行政福利中心'
    },
    wfOrg: { ko: '행정안전부 · 보건복지부', en: 'Ministry of the Interior and Safety · Ministry of Health and Welfare', ja: '行政安全部 · 保健福祉部', zh: '行政安全部 · 保健福祉部' }
  };
  Object.keys(T_WELFARE).forEach(function (k) { T[k] = T_WELFARE[k]; });

  var INFO = {
    youth: {
      title: { ko: '청소년보호정책', en: 'Youth protection policy', ja: '青少年保護方針', zh: '青少年保护政策' },
      body: {
        ko: ['SL 휴먼타임즈는 청소년이 유해한 정보에 노출되지 않도록 다음과 같이 운영합니다.', '청소년 유해 매체물은 게재하지 않으며, 제보·송고된 기사도 게재 전 같은 기준으로 확인합니다.', '청소년보호책임자는 이승우이며, 관련 신고는 편집국 메일(memberstour@kakao.com)과 대표전화(070-7547-5947)로 접수합니다.'],
        en: ['SL Human Times operates so that young readers are not exposed to harmful material.', 'We publish no material harmful to youth, and stories submitted through the desk are checked against the same standard before publication.', 'The youth protection officer is Lee Seung-woo; reports go to the newsroom mailbox (memberstour@kakao.com) or the main line (070-7547-5947).'],
        ja: ['SL ヒューマンタイムズは青少年が有害情報に触れないよう運営します。', '青少年に有害な資料は掲載せず、投稿記事も掲載前に同じ基準で確認します。', '青少年保護責任者はイ・スンウで、通報は編集局のメール（memberstour@kakao.com）または代表電話（070-7547-5947）で受け付けます。'],
        zh: ['SL 人类时报确保青少年不接触有害信息。', '不刊载对青少年有害的内容，投稿也会按同一标准在刊发前审核。', '青少年保护负责人为李承佑，举报请发送至编辑部邮箱（memberstour@kakao.com）或致电代表电话（070-7547-5947）。']
      }
    },
    ethics: {
      title: { ko: '기사 윤리·정정 보도', en: 'Ethics & corrections', ja: '記事倫理・訂正方針', zh: '报道伦理·更正' },
      body: {
        ko: ['SL 휴먼타임즈는 취재원 보호와 사실 확인을 우선합니다.', '오보가 확인되면 해당 기사에 정정 사실과 시각을 명시하고, 같은 내용을 다시 게재하지 않습니다.', '정정 요청은 편집국 메일로 보내 주시면 접수 순서대로 확인합니다.'],
        en: ['SL Human Times puts source protection and verification first.', 'When an error is confirmed, the correction and its time are marked on the story, and the same error is not repeated.', 'Correction requests go to the newsroom mailbox and are checked in order of receipt.'],
        ja: ['SL ヒューマンタイムズは取材源の保護と事実確認を優先します。', '誤報が確認された場合、該当記事に訂正内容と時刻を明記し、同じ内容を再掲しません。', '訂正の要請は編集局のメールで受け付け、順次確認します。'],
        zh: ['SL 人类时报以保护消息来源和核实事实为先。', '确认误报后，将在该报道中注明更正内容与时间，并不再重复同一错误。', '更正请求请发送至编辑部邮箱，按收到顺序核实。']
      }
    },
    privacy: {
      title: { ko: '개인정보 처리방침', en: 'Privacy policy', ja: '個人情報の取扱い', zh: '个人信息处理方针' },
      body: {
        ko: ['일반 기사 송고 데모는 이용자의 브라우저(localStorage)에만 저장되며 서버로 전송되지 않습니다.', '견적·노선 문의와 현지 파트너 제보·현지의 사람 추천 폼의 내용은 Supabase 서버(inquiries 테이블)에 저장됩니다.', '검색어와 언어 설정은 화면 표시 목적으로만 사용됩니다.', '문의는 편집국 메일로 받습니다.'],
        en: ['The general story-submission demo is stored only in your browser (localStorage) and is not sent to a server.', 'Quote and route enquiries, and the local partner tip or “People of the Field” recommendation forms, are stored on the Supabase server (inquiries table).', 'Search terms and language choice are used only to render the screen.', 'Enquiries go to the newsroom mailbox.'],
        ja: ['一般記事の投稿デモは利用者のブラウザ（localStorage）にのみ保存され、サーバーへ送信されません。', '見積り・路線のご相談、現地パートナーの投稿・「現地の人」推薦フォームの内容は Supabase サーバー（inquiries テーブル）に保存されます。', '検索語と言語設定は画面表示の目的にのみ使います。', 'お問い合わせは編集局のメールで受け付けます。'],
        zh: ['普通稿件提交演示仅保存在用户浏览器（localStorage），不发送到服务器。', '报价·航线咨询以及当地伙伴爆料·“当地的人”推荐表单的内容会保存到 Supabase 服务器（inquiries 表）。', '搜索词与语言设置仅用于画面显示。', '咨询请发送至编辑部邮箱。']
      }
    }
  };

  var STORE_KEY = 'hlt.savedArticles.v1';
  var LANG_KEY = 'hlt.lang';
  /* 2026-12-28 — 임의 조회수(VIEWS) 제거: 「많이 읽은 기사」는 숫자 대신 「추천」 배지로 표기 */
  var CHIPS_FIRST = 9;   /* 지역 칩은 대표 9개만 보이고 나머지는 「더보기」 */

  /* 2026-12-27 — 허브 상담·견적 문의 → Supabase inquiries (mm/index.html 과 같은 공개 publishable key · 같은 테이블·같은 payload)
     · kind='general' · site='mantoman' · 첫 줄 「[지역] 단체·맞춤 문의」 → 멤버스 올인원 오더·알림 목록에 그대로 표시
     · 여권번호·승인 QR 원본은 받지 않는다 (입력칸 없음). */
  var SB = {
    url: 'https://bbrdnbmhdpkxvzoqtbjs.supabase.co',
    key: 'sb_publishable_KRQt77DpmURpjOVdbA8Qpg_plVaDsHT'
  };

  var state = { lang: 'ko', cat: 'all', place: null, query: '', saved: [], hub: null, chipsOpen: false };
  var HUB_IDS = ['agencies', 'entry', 'calendar', 'human', 'routes', 'tips', 'reports'];
  var HUB_F = { reg: 'all', type: 'all', ent: 'all', month: 'all', field: 'all', rfrom: 'all' };
  var HUB_ACTIVE = null;   /* renderHub 가 채우는 현재 허브 id (이벤트 위임용) */
  var INQ = { ctx: null, busy: false };
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  /* 2026-12-31 v204 — 제목 안 날짜 토큰(2/28 · 12/31 등)이 "/" 뒤에서 줄바꿈되지 않도록 nowrap 스팬으로 감싼다 */
  function escTitle(s) {
    return esc(s).replace(/(\d{1,4}\s*\/\s*\d{1,2})/g, function (m) { return '<span class="nw">' + m + '</span>'; });
  }
  function t(key, vars) {
    var v = T[key];
    var s = v ? (v[state.lang] || v.ko) : key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(vars[k]); });
    return s;
  }
  function pick(obj, lang) {
    if (!obj) return '';
    return obj[lang] || obj.ko || obj.en || '';
  }
  function capText(cap, lang) {
    if (!cap) return '';
    return cap[lang] || cap.en || cap.ko || '';
  }

  /* ---------------------------------------------------------------- data */
  function baseArticles() {
    return (window.HLT_ARTICLES || []).slice();
  }
  function allArticles() {
    /* 2026-12-27 — 현지 파트너 제보·현지의 사람 추천(pending)은 검수 전까지 공개 목록에 노출하지 않는다 */
    var saved = state.saved.filter(function (a) { return !a.pending; }).slice();
    var list = saved.concat(baseArticles());
    return list.sort(function (a, b) { return new Date(b.date) - new Date(a.date); });
  }
  function findArticle(id) {
    var list = allArticles();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function catLabel(id) {
    for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return pick(CATS[i].label, state.lang);
    return id;
  }
  function articleCat(a) { return a.isUser ? 'desk' : a.cat; }

  function fmtDate(iso, withTime) {
    var d = new Date(iso);
    if (isNaN(d)) return '';
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    var s = d.getFullYear() + '.' + p(d.getMonth() + 1) + '.' + p(d.getDate());
    if (withTime) s += ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
    return s;
  }
  function todayLine() {
    var d = new Date();
    try {
      return new Intl.DateTimeFormat(LOCALE[state.lang], { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }).format(d);
    } catch (e) {
      return fmtDate(d.toISOString());
    }
  }
  /* 2026-12-31 v203 — 푸터 「발행일자 · 최종 갱신일」 표기 (YYYY-MM-DD · 모든 언어 공통) */
  function isoToday() {
    var d = new Date();
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }

  /* ------------------------------------------------------------- storage */
  function loadSaved() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      state.saved = Array.isArray(arr) ? arr.filter(function (a) { return a && a.id && a.title; }) : [];
    } catch (e) { state.saved = []; }
  }
  function persistSaved() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state.saved)); } catch (e) { /* quota / private mode */ }
  }
  function loadLang() {
    /* 2026-12-30 — ?lang=en|ja|zh (hreflang 대응): 쿼리의 언어를 우선 적용하고 저장한다 */
    try {
      var lm = /[?&]lang=([^&#]+)/.exec(location.search || '');
      if (lm) {
        var lv = decodeURIComponent(lm[1]).toLowerCase().replace(/_/g, '-');
        var lq = null;
        if (lv === 'ko' || lv.indexOf('ko-') === 0 || lv === 'kr') lq = 'ko';
        else if (lv.indexOf('en') === 0) lq = 'en';
        else if (lv.indexOf('ja') === 0 || lv === 'jp') lq = 'ja';
        else if (lv.indexOf('zh') === 0 || lv === 'cn') lq = 'zh';
        if (lq) { try { localStorage.setItem(LANG_KEY, lq); } catch (e0) { /* ignore */ } return lq; }
      }
    } catch (e1) { /* ignore */ }
    var l = null;
    try { l = localStorage.getItem(LANG_KEY); } catch (e) { /* ignore */ }
    if (!l) {
      var nav = (navigator.language || 'ko').slice(0, 2).toLowerCase();
      l = ['ko', 'en', 'ja', 'zh'].indexOf(nav) >= 0 ? nav : 'ko';
    }
    return ['ko', 'en', 'ja', 'zh'].indexOf(l) >= 0 ? l : 'ko';
  }

  /* ------------------------------------------------------------ rendering */
  /* 2026-12-29 — 유관기관 링크 순서: 국문은 대한민국 구석구석, EN·JA·ZH 는 VISITKOREA(영문) 를 먼저 */
  function reorderOrgs(lang) {
    var box = document.getElementById('footOrgsPublic');
    if (!box) return;
    var want = (lang === 'ko') ? 'ko' : 'intl';
    var first = box.querySelector('[data-org-first="' + want + '"]');
    if (first && box.firstElementChild !== first) box.insertBefore(first, box.firstElementChild);
  }
  function setLang(lang, silent) {
    state.lang = lang;
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang;
    /* 2026-12-27 — 제호(SL 휴먼타임즈) 마스터 로고 + 발행일 */
    var TITLES = {
      ko: 'SL 휴먼타임즈 · SL Human Times',
      en: 'SL Human Times · Global travel newspaper',
      ja: 'SL ヒューマンタイムズ · グローバル旅行新聞',
      zh: 'SL 人类时报 · 全球旅行报'
    };
    document.title = TITLES[lang] || TITLES.ko;

    $$('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var val = t(key);
      /* 2026-12-27 — 부제의 ♥ 를 브랜드 레드(#D62828)로 강조 (마스트헤드·푸터 공통) */
      if (key === 'tagline') el.innerHTML = esc(val).replace(/♥/g, '<span class="tag-heart">♥</span>');
      else el.textContent = val;
    });
    $$('[data-i18n-ph]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    $$('#headBack,#artBack').forEach(function (b) { b.setAttribute('aria-label', t('backAria')); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    reorderOrgs(lang);
    renderCorners();
    var mastName = $('#mastName'); if (mastName) mastName.textContent = BRAND[lang].name;
    var mastLogo = $('#mastLogo'); if (mastLogo) mastLogo.alt = BRAND[lang].alt;
    var footBrand = $('#footBrand'); if (footBrand) footBrand.textContent = BRAND[lang].name;
    var mastHead = $('.masthead'); if (mastHead) mastHead.setAttribute('aria-label', BRAND[lang].name);
    $('#issueDate').textContent = todayLine();
    /* 2026-12-31 v203 — 법정 게재사항 「발행일자 · 최종 갱신일」 */
    var legalUpd = $('#legalUpdatedV'); if (legalUpd) legalUpd.textContent = isoToday();

    $$('#langSwitch button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    var catSelect = $('#edCat');
    if (catSelect) {
      catSelect.innerHTML = CATS.filter(function (c) { return c.id !== 'all' && c.id !== 'desk'; })
        .map(function (c) { return '<option value="' + c.id + '">' + esc(pick(c.label, lang)) + '</option>'; }).join('');
    }
    renderNav();
    renderTicker();
    renderLead();
    renderCards();
    renderRank();
    renderChips();
    renderDeskList();
    syncEditorType();
    renderHubNav();
    renderHub();
    var openId = currentHashId();
    if (openId) openArticle(openId, true);
    if (!silent) {
      var scroll = $('#articleScroll');
      if (scroll) scroll.scrollTop = 0;
    }
  }

  function renderNav() {
    var nav = $('#catNav');
    nav.innerHTML = CATS.map(function (c) {
      return '<button type="button" data-cat="' + c.id + '" aria-pressed="' + (state.cat === c.id ? 'true' : 'false') + '">' + esc(pick(c.label, state.lang)) + '</button>';
    }).join('');
  }

  function renderTicker() {
    var items = [];
    items.push('<span class="ticker-item"><b>' + esc(t('tickerNew')) + '</b>' + esc(t('tickerText')) + '</span>');
    allArticles().slice(0, 6).forEach(function (a) {
      items.push('<span class="ticker-item"><b>' + esc(catLabel(articleCat(a))) + '</b>' + escTitle(pick(a.title, state.lang)) + '</span>');
    });
    var html = items.join('');
    /* 2026-12-28 — 끝없이 흐르는 속보를 위해 두 번째 사본은 스크린리더가 무시하도록 aria-hidden */
    var copy = items.map(function (s) { return s.replace('<span class="ticker-item">', '<span class="ticker-item" aria-hidden="true">'); }).join('');
    var track = $('#tickerTrack');
    track.innerHTML = html + copy;
    track.style.animationDuration = Math.max(40, items.length * 9) + 's';
  }

  function thumbHTML(a, cls, lazy) {
    var thumb = a.img && a.img.src;
    if (thumb) {
      return '<span class="story-thumb ' + (cls || '') + '"><img src="' + esc(thumb) + '" alt="' + esc(pick(a.title, state.lang)) + '" width="880" height="550" decoding="async"' + (lazy ? ' loading="lazy"' : '') + '></span>';
    }
    return '<span class="story-thumb story-thumb--text ' + (cls || '') + '"><span>SL</span></span>';
  }

  function metaHTML(a, withByline) {
    var bits = [];
    if (withByline) {
      bits.push('<span class="story-author">' + esc(a.isUser ? (t('deskRead') + ' · ' + (a.author || '')) : pick(a.byline, state.lang)) + '</span>');
    } else {
      bits.push('<span>' + esc(pick(a.place, state.lang)) + '</span>');
    }
    bits.push('<span>' + esc(fmtDate(a.date, true)) + '</span>');
    bits.push('<span>' + esc(t('readMin', { n: a.read || 4 })) + '</span>');
    return '<div class="story-meta">' + bits.join('<span class="dot" aria-hidden="true"></span>') + '</div>';
  }

  function kickerHTML(a) {
    var cat = articleCat(a);
    return '<span class="kicker" data-cat="' + cat + '">' + esc(catLabel(cat)) + '</span>';
  }

  function heroHTML(a) {
    return '<article class="story story--hero">' +
      '<a href="#/article/' + esc(a.id) + '" data-open="' + esc(a.id) + '">' +
      thumbHTML(a) +
      '<div class="story-body">' + kickerHTML(a) +
      '<h2>' + escTitle(pick(a.title, state.lang)) + '</h2>' +
      '<p class="story-dek">' + esc(pick(a.dek, state.lang)) + '</p>' +
      metaHTML(a, true) +
      '</div></a></article>';
  }

  function sideHTML(a) {
    return '<article class="story story--side">' +
      '<a href="#/article/' + esc(a.id) + '" data-open="' + esc(a.id) + '">' +
      thumbHTML(a) +
      '<div class="story-body">' + kickerHTML(a) +
      '<h3>' + escTitle(pick(a.title, state.lang)) + '</h3>' +
      '<p class="story-dek">' + esc(pick(a.dek, state.lang)) + '</p>' +
      metaHTML(a, false) +
      '</div></a></article>';
  }

  function cardHTML(a) {
    return '<article class="card' + (a.isUser ? ' card--desk' : '') + '">' +
      '<a href="#/article/' + esc(a.id) + '" data-open="' + esc(a.id) + '">' +
      thumbHTML(a, '', true) + kickerHTML(a) +
      '<h3>' + escTitle(pick(a.title, state.lang)) + '</h3>' +
      '<p class="card-dek">' + esc(pick(a.dek, state.lang)) + '</p>' +
      metaHTML(a, false) +
      '</a></article>';
  }

  function matches(a) {
    if (state.cat !== 'all' && articleCat(a) !== state.cat) return false;
    if (state.place && pick(a.place, state.lang) !== state.place) return false;
    if (state.query) {
      var hay = [
        pick(a.title, state.lang), pick(a.title, 'ko'), pick(a.dek, state.lang), pick(a.dek, 'ko'),
        pick(a.place, state.lang), pick(a.place, 'ko'), a.author || '', a.byline ? pick(a.byline, state.lang) : '',
        (a.body && (a.body[state.lang] || a.body.ko) || []).join(' ')
      ].join(' ').toLowerCase();
      var q = state.query.toLowerCase();
      if (hay.indexOf(q) < 0) return false;
    }
    return true;
  }

  function renderLead() {
    var lead = $('#lead');
    var dc = $('#dailyCorners');
    if (dc) dc.hidden = !!state.hub || !window.HLT_CORNERS;
    /* 2026-12-30 — 실시간 현지상황(현장 리포트) 진입 밴드 */
    var fb = $('#fieldReportsBand');
    if (fb) {
      fb.hidden = !!state.hub || !window.HLT_FIELD_REPORTS;
      if (!fb.hidden) {
        fb.innerHTML = window.HLT_FIELD_REPORTS.bandHTML(state.lang);
        fb.setAttribute('aria-label', t('hubTabReports'));
      }
    }
    if (state.hub) { lead.hidden = true; lead.innerHTML = ''; return; }
    var list = allArticles();
    var hero = null, tops = [];
    for (var i = 0; i < list.length; i++) if (list[i].featured === 'hero') { hero = list[i]; break; }
    for (var j = 0; j < list.length; j++) if (list[j].featured === 'top' && hero && list[j].id !== hero.id) tops.push(list[j]);
    if (!hero) { for (var k = 0; k < list.length; k++) if (!list[k].isUser) { hero = list[k]; break; } }
    if (!hero) { lead.hidden = true; lead.innerHTML = ''; return; }
    for (var m = 0; m < list.length && tops.length < 2; m++) {
      var c = list[m];
      if (c.id === hero.id || c.isUser) continue;
      var dup = false;
      for (var n = 0; n < tops.length; n++) if (tops[n].id === c.id) dup = true;
      if (!dup) tops.push(c);
    }
    tops = tops.slice(0, 2);
    if (state.cat !== 'all' || state.place || state.query || !hero) {
      lead.hidden = true;
      lead.innerHTML = '';
      return;
    }
    lead.hidden = false;
    lead.innerHTML = heroHTML(hero) + '<div class="lead-side">' + tops.map(sideHTML).join('') + '</div>';
  }

  function renderCards() {
    var row = $('.content-row'); if (row) row.hidden = !!state.hub;
    var list = allArticles().filter(matches);
    var grid = $('#cardGrid');
    var lead = $('#lead');
    var leadIds = [];
    if (!lead.hidden) leadIds = $$('[data-open]', lead).map(function (el) { return el.getAttribute('data-open'); });
    var show = list.filter(function (a) { return leadIds.indexOf(a.id) < 0; });
    grid.innerHTML = show.map(cardHTML).join('');
    $('#emptyState').hidden = show.length > 0;

    var n = list.length;
    var title = t('latest');
    var count = '';
    if (state.query) count = t('searchResult', { q: state.query, n: n });
    else if (state.place) count = t('placeResult', { p: state.place, n: n });
    else if (state.cat !== 'all') count = t('catResult', { c: catLabel(state.cat), n: n });
    else count = t('catResult', { c: catLabel('all'), n: n });
    $('#streamTitle').textContent = title;
    $('#streamCount').textContent = count;
    $('#searchClear').hidden = !state.query;
  }

  function renderRank() {
    var list = allArticles().slice(0, 5);
    $('#rankList').innerHTML = list.map(function (a) {
      return '<li><a href="#/article/' + esc(a.id) + '" data-open="' + esc(a.id) + '">' +
        escTitle(pick(a.title, state.lang)) +
        '<span class="rank-place">' + esc(pick(a.place, state.lang)) + ' · ' + esc(t('rankPick')) + '</span></a></li>';
    }).join('');
  }

  function renderChips() {
    var places = [];
    allArticles().forEach(function (a) {
      var p = pick(a.place, state.lang);
      if (p && places.indexOf(p) < 0) places.push(p);
    });
    /* 2026-12-28 — 지역 칩 31개 → 대표 9개 + 「더보기」 접기/펼치기 */
    var open = !!state.chipsOpen || (state.place ? places.indexOf(state.place) >= CHIPS_FIRST : false);
    var shown = open ? places : places.slice(0, CHIPS_FIRST);
    var html = shown.map(function (p) {
      return '<button type="button" data-place="' + esc(p) + '" aria-pressed="' + (state.place === p ? 'true' : 'false') + '">' + esc(p) + '</button>';
    }).join('');
    if (places.length > CHIPS_FIRST) {
      html += '<button type="button" class="chip-more" data-chips-toggle="1" aria-expanded="' + (open ? 'true' : 'false') + '">' +
        esc(open ? t('chipsLess') : (t('chipsMore') + ' (' + (places.length - CHIPS_FIRST) + ')')) + '</button>';
    }
    $('#regionChips').innerHTML = html;
  }

  /* =========================================================================
     2026-12-27 — SL 휴먼타임즈 1차 3대 허브
     허브 탭(기사 / 관광청·대사관 / 입출국·경보 / 행사 캘린더)은 기존 카테고리 탭 아래
     서브 칩 줄에만 있고, 상단·하단 메뉴는 그대로 둔다.
     ========================================================================= */
  var HUBS = window.HLT_HUBS || { agencies: [], entry: { alerts: [], checklist: [], countries: [] }, calendar: [] };

  function hubFromHash() {
    var m = /^#\/hub\/([a-z]+)$/.exec(location.hash || '');
    return m && HUB_IDS.indexOf(m[1]) >= 0 ? m[1] : null;
  }
  function syncHubHash() {
    try {
      if (state.hub) history.replaceState(null, '', location.pathname + location.search + '#/hub/' + state.hub);
      else if (/^#\/hub\//.test(location.hash || '')) history.replaceState(null, '', location.pathname + location.search);
    } catch (e) { /* file:// */ }
  }
  function setHub(id) {
    state.hub = (id && HUB_IDS.indexOf(id) >= 0) ? id : null;
    if (state.hub) {
      state.cat = 'all'; state.place = null; state.query = '';
      var si = $('#searchInput'); if (si) si.value = '';
    }
    syncHubHash();
    renderHubNav(); renderLead(); renderCards(); renderChips(); renderHub();
  }
  function exitHub() {
    if (!state.hub) return;
    state.hub = null;
    syncHubHash();
    renderHubNav(); renderHub();
  }
  function renderHubNav() {
    var nav = $('#hubNav');
    if (!nav) return;
    var items = [
      { id: '', k: 'hubTabStories' },
      { id: 'agencies', k: 'hubTabAgencies' },
      { id: 'entry', k: 'hubTabEntry' },
      { id: 'calendar', k: 'hubTabCalendar' },
      { id: 'human', k: 'hubTabHuman' },
      { id: 'routes', k: 'hubTabRoutes' },
      { id: 'tips', k: 'hubTabTips' },
      { id: 'reports', k: 'hubTabReports' }
    ];
    nav.innerHTML = items.map(function (it) {
      var on = (state.hub || '') === it.id;
      return '<button type="button" data-hub="' + it.id + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + esc(t(it.k)) + '</button>';
    }).join('') +
      /* 2026-12-30 — 노출 위치 상향: 첫 화면에서 하단 「유관기관 · 여행 전문지」(#footOrgs)로 바로 이동 */
      '<button type="button" class="hubnav-orgs" data-orgs-jump="1" aria-label="' + esc(t('hubTabOrgsAria')) + '">' + esc(t('hubTabOrgs')) + ' <span aria-hidden="true">↓</span></button>';
  }

  /* =========================================================================
     2026-12-30 — 매일 고정 코너 2종 (오늘의 명언 한마디 · 오늘의 여행 회화 한마디)
     데이터: assets/daily-corners.js (window.HLT_CORNERS) — 매일 이 데이터만 교체
     · 2026-12-30 v192 슬림화: 데스크톱 = 한 줄 2열 컴팩트 바 · 모바일 = 초슬림 미니 스트립
       (둘 다 기본 접힘 · 클릭/탭하면 해설·발음·4개 국어 펼침 · 펼침 상태는 언어 전환에도 유지)
     ========================================================================= */
  function renderCorners() {
    var host = $('#dailyCorners');
    if (!host) return;
    var C = window.HLT_CORNERS;
    if (!C) { host.hidden = true; host.innerHTML = ''; return; }
    var lang = state.lang;
    function L(o) { return o ? (o[lang] || o.ko || o.en || '') : ''; }
    var dateTxt = C.date || '';
    try {
      var dd = C.date ? new Date(C.date + 'T00:00:00') : new Date();
      dateTxt = new Intl.DateTimeFormat(LOCALE[lang], { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' }).format(dd);
    } catch (e) { /* date string as-is */ }
    var q = C.quote || {};
    var p = C.phrase || {};
    var lines = (p.lines || []).slice().sort(function (a, b) {
      return (a.code === lang ? 0 : 1) - (b.code === lang ? 0 : 1);
    });
    var lineHTML = lines.map(function (ln) {
      var isSelf = ln.code === lang;
      var pron = ln.pron && ln.pron[lang] ? ln.pron[lang] : '';
      var tx = ln.text || '';
      var txLang = ln.code || '';
      /* EN/JA/ZH 화면: 한국어 예문은 한글 대신 현지 표기의 발음으로 (한글 누수 0) */
      if (ln.code === 'ko' && lang !== 'ko' && pron) { tx = pron; pron = ''; txLang = lang; }
      return '<li class="dc-line' + (isSelf ? ' dc-line--self' : '') + '">' +
        '<span class="dc-lang" aria-hidden="true">' + esc(String(ln.code || '').toUpperCase()) + '</span>' +
        '<span class="dc-line-tx"><span class="dc-tx" lang="' + esc(txLang) + '">' + esc(tx) + '</span>' +
        (pron && !isSelf ? '<small class="dc-pron">' + esc(t('dcPron')) + ' ' + esc(pron) + '</small>' : '') +
        '</span></li>';
    }).join('');
    var selfLine = null;
    for (var i = 0; i < (p.lines || []).length; i++) if (p.lines[i].code === lang) { selfLine = p.lines[i]; break; }
    if (!selfLine) selfLine = (p.lines || [])[0] || {};
    /* 2026-12-30 v192 — 재렌더(언어 전환) 때 펼침 상태 유지 */
    var wasOpen = {};
    $$('.dc-card', host).forEach(function (el) {
      wasOpen[el.classList.contains('dc-card--phrase') ? 'phrase' : 'quote'] = el.open;
    });
    var copyTxt = selfLine.text || '';
    host.innerHTML =
      '<div class="daily-hd">' +
        '<h2 class="daily-title">' + esc(L(C.title)) + '</h2>' +
        '<span class="daily-date">' + esc(dateTxt) + '</span>' +
      '</div>' +
      '<div class="daily-grid">' +
        '<details class="dc-card dc-card--quote"' + (wasOpen.quote ? ' open' : '') + '>' +
          '<summary class="dc-sum">' +
            '<span class="dc-kick"><span class="dc-ic" aria-hidden="true">❝</span>' + esc(L(q.label)) + '</span>' +
            '<span class="dc-head">' + esc(L(q.head)) + '</span>' +
            '<span class="dc-sub">' + esc(L(q.sub)) + '</span>' +
            '<span class="dc-ar" aria-hidden="true"></span>' +
          '</summary>' +
          '<div class="dc-body"><p class="dc-quote-body">' + esc(L(q.body)) + '</p></div>' +
        '</details>' +
        '<details class="dc-card dc-card--phrase"' + (wasOpen.phrase ? ' open' : '') + '>' +
          '<summary class="dc-sum">' +
            '<span class="dc-kick"><span class="dc-ic" aria-hidden="true">🗣</span>' + esc(L(p.label)) + '</span>' +
            '<span class="dc-topic">' + esc(L(p.topic)) + '</span>' +
            '<span class="dc-head" lang="' + esc(selfLine.code || lang) + '">' + esc(selfLine.text || '') + '</span>' +
            '<span class="dc-ar" aria-hidden="true"></span>' +
          '</summary>' +
          '<div class="dc-body"><ul class="dc-lines">' + lineHTML + '</ul>' +
            '<div class="dc-foot"><button type="button" class="dc-copy" data-dc-copy="' + esc(copyTxt) + '">' + esc(t('dcCopy')) + '</button></div>' +
          '</div>' +
        '</details>' +
      '</div>';
    host.setAttribute('aria-label', t('dcAria'));
    host.hidden = !!state.hub;
  }

  function hubChips(labelKey, group, items, cur) {
    return '<div class="hub-filters"><span class="hub-flabel">' + esc(t(labelKey)) + '</span>' +
      '<div class="chips" role="group" aria-label="' + esc(t(labelKey)) + '">' +
      items.map(function (it) {
        return '<button type="button" data-hf="' + group + '" data-hv="' + esc(it[0]) + '" aria-pressed="' + (cur === it[0] ? 'true' : 'false') + '">' + esc(it[1]) + '</button>';
      }).join('') + '</div></div>';
  }

  /* 공식 기관 링크: 새 창(target=_blank rel=noopener noreferrer) + 「공식 기관」 배지 + 툴팁·안내문 */
  function officialLink(url, label, cls) {
    var tip = t('hubNewWin');
    return '<a class="' + (cls || 'hcard-link') + '" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer" title="' + esc(tip) + '" aria-label="' + esc(label + ' — ' + tip) + '">' +
      '<span class="hb hb--official">' + esc(t('hubOfficial')) + '</span>' + esc(label) + ' <span aria-hidden="true">↗</span></a>';
  }

  function loc(obj) {
    return obj ? (obj[state.lang] || obj.ko || obj.en || '') : '';
  }

  function renderHub() {
    var panel = $('#hubPanel');
    if (!panel) return;
    if (!state.hub) { panel.hidden = true; panel.innerHTML = ''; HUB_ACTIVE = null; return; }
    HUB_ACTIVE = state.hub;
    panel.hidden = false;
    if (state.hub === 'agencies') panel.innerHTML = agenciesHTML();
    else if (state.hub === 'entry') panel.innerHTML = entryHTML();
    else if (state.hub === 'calendar') panel.innerHTML = calendarHTML();
    else if (state.hub === 'human') panel.innerHTML = humanHTML();
    else if (state.hub === 'routes') panel.innerHTML = routesHTML();
    else if (state.hub === 'reports') {
      /* 2026-12-30 — 실시간 현지상황(현장 리포트): 1차 자동 예비 검수 + 편집국 2차 사람 승인 후 게시 */
      panel.innerHTML = window.HLT_FIELD_REPORTS ? window.HLT_FIELD_REPORTS.html(state.lang) : '<p class="empty">' + esc(t('hubTabReports')) + '</p>';
      if (window.HLT_FIELD_REPORTS) window.HLT_FIELD_REPORTS.mount(panel, state.lang);
    }
    else panel.innerHTML = tipsHTML();
  }

  /* ---------------------------------------------------------- 1) 관광청·대사관 허브 */
  function typeBadge(tp) {
    return '<span class="hb hb--' + esc(tp) + '">' + esc(t('hubType_' + tp)) + '</span>';
  }
  function agencyCard(a) {
    return '<article class="hcard">' +
      '<div class="hcard-top"><span class="hcard-country">' + esc(loc(a.country)) + '</span>' +
      '<span class="hcard-badges">' + (a.types || []).map(typeBadge).join('') + '</span></div>' +
      '<h3 class="hcard-name">' + esc(loc(a.name)) + '</h3>' +
      '<p class="hcard-desc">' + esc(loc(a.desc)) + '</p>' +
      '<div class="hcard-actions">' + officialLink(a.url, t('hubOpenOfficial')) + '</div>' +
      '<p class="hcard-warn">' + esc(t('hubNewWin')) + '</p>' +
      '</article>';
  }
  function agenciesHTML() {
    var list = HUBS.agencies || [];
    var out = list.filter(function (a) {
      if (HUB_F.reg !== 'all' && a.region !== HUB_F.reg) return false;
      if (HUB_F.type !== 'all' && (a.types || []).indexOf(HUB_F.type) < 0) return false;
      return true;
    });
    var regs = [['all', t('hubAll')], ['korea', t('hubReg_korea')], ['asia', t('hubReg_asia')], ['europe', t('hubReg_europe')], ['americas', t('hubReg_americas')], ['oceania', t('hubReg_oceania')]];
    var types = [['all', t('hubAll')], ['pr', t('hubType_pr')], ['famtour', t('hubType_famtour')], ['support', t('hubType_support')]];
    return '<div class="hub-head"><span class="hub-kicker">' + esc(t('hubKicker1')) + '</span>' +
        '<h2 class="hub-title">' + esc(t('hubAgTitle')) + '</h2>' +
        '<p class="hub-sub">' + esc(t('hubAgSub')) + '</p></div>' +
      hubChips('hubFilterRegion', 'reg', regs, HUB_F.reg) +
      hubChips('hubFilterType', 'type', types, HUB_F.type) +
      '<p class="hub-count">' + esc(t('hubAgCount', { n: out.length })) + '</p>' +
      (out.length ? '<div class="hub-grid">' + out.map(agencyCard).join('') + '</div>' : '<p class="empty">' + esc(t('hubEmpty')) + '</p>') +
      '<div class="hub-note"><b>' + esc(t('hubNoteOfficialTitle')) + '</b> ' + esc(t('hubNoteOfficialBody')) + '</div>';
  }

  /* ---------------------------------------------------------- 2) 입출국·여행 경보 체크판 */
  function entryCard(c) {
    var facts = c.facts || [];
    var rows = '';
    for (var i = 0; i + 1 < facts.length; i += 2) {
      rows += '<div><dt>' + esc(loc(facts[i])) + '</dt><dd>' + esc(loc(facts[i + 1])) + '</dd></div>';
    }
    var links = officialLink(c.url, t('hubEnOfficialLink')) + (c.url2 ? officialLink(c.url2, t('hubOpenOfficial')) : '');
    return '<article class="hcard ecard">' +
      '<div class="hcard-top"><span class="hcard-country">' + esc(loc(c.country)) + '</span>' +
      '<span class="hcard-badges"><span class="hb hb--entry">' + esc(loc(c.kind)) + '</span></span></div>' +
      '<h3 class="hcard-name">' + esc(loc(c.name)) + '</h3>' +
      '<p class="hcard-desc">' + esc(loc(c.desc)) + '</p>' +
      '<dl class="ecard-facts">' + rows + '</dl>' +
      '<div class="hcard-actions">' + links +
      '<button type="button" class="hcard-ask" data-ask="entry" data-id="' + esc(c.id) + '">' + esc(t('hubEnAsk')) + '</button></div>' +
      '<p class="hcard-warn">' + esc(t('hubNewWin')) + '</p>' +
      '</article>';
  }
  function entryHTML() {
    var E = HUBS.entry || {};
    var alerts = (E.alerts || []).map(function (al) {
      return '<div class="acard ' + esc(al.cls) + '"><span class="acard-lv">' + esc(t('hubEnAlertLv')) + ' ' + esc(al.level) + '</span>' +
        '<b>' + esc(loc(al.name)) + '</b><p>' + esc(loc(al.desc)) + '</p></div>';
    }).join('');
    var checks = (E.checklist || []).map(function (c, i) {
      var id = 'hubChk' + i;
      return '<li><label for="' + id + '"><input type="checkbox" id="' + id + '"><span>' + esc(loc(c)) + '</span></label></li>';
    }).join('');
    var regs = [['all', t('hubAll')], ['korea', t('hubEnReg_korea')], ['asia', t('hubReg_asia')], ['americas', t('hubReg_americas')], ['europe', t('hubReg_europe')], ['oceania', t('hubReg_oceania')]];
    var list = (E.countries || []).filter(function (c) { return HUB_F.ent === 'all' || c.region === HUB_F.ent; });
    return '<div class="hub-head"><span class="hub-kicker">' + esc(t('hubKicker2')) + '</span>' +
        '<h2 class="hub-title">' + esc(t('hubEnTitle')) + '</h2>' +
        '<p class="hub-sub">' + esc(t('hubEnSub')) + '</p></div>' +
      '<div class="entry-notice" role="note"><b>' + esc(t('hubEnNoticeTitle')) + '</b> ' + esc(t('hubEnNoticeBody')) + '</div>' +
      '<section class="entry-sec"><h3 class="entry-h">' + esc(t('hubEnSecAlert')) + '</h3>' +
        '<div class="alert-grid">' + alerts + '</div>' +
        '<p class="entry-foot">' + esc(t('hubEnSecAlertSub')) + '</p>' +
        '<div class="entry-official">' + officialLink(E.alertUrl || 'https://www.0404.go.kr/', t('hubEnAlertLink')) + '</div>' +
      '</section>' +
      '<section class="entry-sec"><h3 class="entry-h">' + esc(t('hubEnSecCheck')) + '</h3>' +
        '<ul class="entry-checks">' + checks + '</ul>' +
        '<p class="entry-foot">' + esc(t('hubEnCheckNote')) + '</p>' +
      '</section>' +
      '<section class="entry-sec"><h3 class="entry-h">' + esc(t('hubEnSecEntry')) + '</h3>' +
        '<p class="entry-foot">' + esc(t('hubEnSecEntrySub')) + '</p>' +
        hubChips('hubFilterRegion', 'ent', regs, HUB_F.ent) +
        '<p class="hub-count">' + esc(t('hubEnCount', { n: list.length })) + '</p>' +
        (list.length ? '<div class="hub-grid">' + list.map(entryCard).join('') + '</div>' : '<p class="empty">' + esc(t('hubEmpty')) + '</p>') +
      '</section>' +
      '<div class="hub-note"><b>' + esc(t('hubNoteOfficialTitle')) + '</b> ' + esc(t('hubNoteOfficialBody')) + '</div>' +
      '<div class="hub-cta"><div class="hub-cta-tx"><strong>' + esc(t('hubEnCtaTitle')) + '</strong><p>' + esc(t('hubEnCtaDesc')) + '</p></div>' +
      '<button type="button" class="btn-gold" data-ask="entryAll">' + esc(t('hubEnCtaBtn')) + '</button></div>';
  }

  /* ---------------------------------------------------------- 3) 글로벌 행사·박람회·축제 캘린더 */
  var CAL_MONTHS = ['1', '2', '6', '7', '8', '9'];
  function calendarCard(ev) {
    var mm = String((ev.months || [])[0] || '1');
    /* 2026-12-27 — 12월에 시작하는 겨울 행사(코리아그랜드세일 12/23~2/13 · 주문진 해맞이 12/31~1/1)는
       월 배지를 「12~2월」「12~1월」처럼 기간으로 보여 오해가 없게 합니다. */
    var _st = String(ev.start || '');
    var _ms = ev.months || [1];
    var _mk = 'hubMonth_' + mm;
    if (_st && _st < '2027-01-01') _mk = 'hubMonthSpan_12_' + String(_ms[_ms.length - 1] || mm || 1);
    var mLabel = t(_mk);
    if (mLabel === _mk) mLabel = t('hubMonth_' + mm);
    var badges = (ev.fields || []).map(function (f) {
      return '<span class="hb hb--f-' + esc(f) + '">' + esc(t('hubField_' + f)) + '</span>';
    }).join('') +
      '<span class="hb hb--st hb--st-' + esc(ev.status) + '">' + esc(t('hubStatus_' + ev.status)) + '</span>' +
      (ev.ours ? '<span class="hb hb--ours">' + esc(t('hubEventOurs')) + '</span>' : '');
    var actions = '<button type="button" class="hcard-ask" data-ask="event" data-id="' + esc(ev.id) + '">' + esc(t('hubEventAsk')) + '</button>';
    if (ev.link && ev.link.url) actions += officialLink(ev.link.url, loc(ev.link.label));
    if (ev.articleId) actions += '<a class="hcard-art" href="#/article/' + esc(ev.articleId) + '" data-open="' + esc(ev.articleId) + '">' + esc(t('hubEventArticle')) + ' →</a>';
    return '<article class="ccard">' +
      '<div class="ccard-date"><b>' + esc(mLabel) + '</b></div>' +
      '<div class="ccard-body">' +
        '<div class="ccard-badges">' + badges + '</div>' +
        '<h3 class="hcard-name">' + esc(loc(ev.title)) + '</h3>' +
        '<p class="ccard-when">' + esc(loc(ev.period)) + '</p>' +
        '<p class="ccard-meta">' + esc(loc(ev.place)) + '</p>' +
        '<p class="hcard-desc">' + esc(loc(ev.desc)) + '</p>' +
        '<div class="hcard-actions">' + actions + '</div>' +
      '</div></article>';
  }
  function calendarHTML() {
    var list = (HUBS.calendar || []).filter(function (ev) {
      if (HUB_F.month !== 'all' && (ev.months || []).indexOf(Number(HUB_F.month)) < 0) return false;
      if (HUB_F.field !== 'all' && (ev.fields || []).indexOf(HUB_F.field) < 0) return false;
      return true;
    });
    /* 2026-12-27 사용자 확인 — 전체 보기에서도 1월 → 2월 → … → 9월 시간순(월/날짜 순).
       start 가 2026년 12월인 겨울 행사(코리아그랜드세일·주문진 해맞이)는 1월 1일 기준으로 묶고,
       같은 날짜끼리는 실제 시작일 순으로 정렬한다. (start 없는 데이터는 맨 뒤) */
    var calSortKey = function (ev) { var s = String(ev.start || ''); return s && s < '2027-01-01' ? '2027-01-01' : (s || '9999-12-31'); };
    list = list.slice().sort(function (a, b) {
      var ka = calSortKey(a), kb = calSortKey(b);
      if (ka !== kb) return ka < kb ? -1 : 1;
      var sa = String(a.start || ''), sb = String(b.start || '');
      if (sa !== sb) return sa < sb ? -1 : 1;
      return 0;
    });
    var monthItems = [['all', t('hubAll')]].concat(CAL_MONTHS.map(function (m) { return [m, t('hubMonth_' + m)]; }));
    var fieldItems = [['all', t('hubAll')], ['mice', t('hubField_mice')], ['expo', t('hubField_expo')], ['golf', t('hubField_golf')], ['intl', t('hubField_intl')], ['winter', t('hubField_winter')]];
    return '<div class="hub-head"><span class="hub-kicker">' + esc(t('hubKicker3')) + '</span>' +
        '<h2 class="hub-title">' + esc(t('hubCalTitle')) + '</h2>' +
        '<p class="hub-sub">' + esc(t('hubCalSub')) + '</p></div>' +
      hubChips('hubCalFilterMonth', 'month', monthItems, HUB_F.month) +
      hubChips('hubCalFilterField', 'field', fieldItems, HUB_F.field) +
      '<p class="hub-count">' + esc(t('hubCalCount', { n: list.length })) + '</p>' +
      (list.length ? '<div class="cal-grid">' + list.map(calendarCard).join('') + '</div>' : '<p class="empty">' + esc(t('hubCalEmpty')) + '</p>') +
      '<div class="hub-note">' + esc(t('hubCalNote')) + '</div>';
  }


  /* ---------------------------------------------------------- 4) 「현지의 사람」 HX 인터뷰 */
  function humanHTML() {
    var H = HUBS.human || {};
    var fieldIds = H.fieldIds || [];
    var fieldCards = '';
    fieldIds.forEach(function (id) {
      var a = findArticle(id);
      if (!a) return;
      var th = a.img && a.img.src
        ? '<img src="' + esc(a.img.src) + '" alt="' + esc(pick(a.title, state.lang)) + '" width="300" height="188" decoding="async">'
        : '<span class="story-thumb story-thumb--text"><span>SL</span></span>';
      fieldCards += '<a class="hcard hucard" href="#/article/' + esc(a.id) + '" data-open="' + esc(a.id) + '">' + th +
        '<span class="hucard-body"><span class="hucard-badges"><span class="hb hb--human">' + esc(t('hubHumanBadge')) + '</span>' +
        '<span class="hb hb--field">' + esc(t('hubHumanFieldBadge')) + '</span></span>' +
        '<strong class="hucard-title">' + escTitle(pick(a.title, state.lang)) + '</strong>' +
        '<small class="hucard-meta">' + esc(pick(a.place, state.lang)) + ' · ' + esc(fmtDate(a.date)) + '</small></span></a>';
    });
    var types = [1, 2, 3, 4].map(function (n) {
      return '<div class="hu-type"><b>' + esc(t('hubHumanType' + n + 'T')) + '</b><p>' + esc(t('hubHumanType' + n + 'D')) + '</p></div>';
    }).join('');
    var col = H.columnId ? '<a class="hcard-art hu-col-link" href="#/article/' + esc(H.columnId) + '" data-open="' + esc(H.columnId) + '">' + esc(t('hubHumanColumnLink')) + ' →</a>' : '';
    return '<div class="hub-head"><span class="hub-kicker">' + esc(t('hubKicker4')) + '</span>' +
        '<h2 class="hub-title">' + esc(t('hubHumanTitle')) + '</h2>' +
        '<p class="hub-sub">' + esc(t('hubHumanSub')) + '</p></div>' +
      '<div class="hu-quote"><p>“' + esc(t('hubHumanQuote')) + '”</p><cite>' + esc(t('hubHumanQuoteSrc')) + '</cite>' + col + '</div>' +
      '<div class="hu-status" role="note"><b>' + esc(t('hubHumanStatusT')) + '</b><p>' + esc(t('hubHumanStatusB')) + '</p></div>' +
      '<section class="hu-sec"><h3 class="hu-sec-h"><span class="hb hb--human">' + esc(t('hubHumanBadge')) + '</span> ' + esc(t('hubHumanTypesH')) + '</h3>' +
        '<div class="hu-types">' + types + '</div></section>' +
      '<section class="hu-sec"><h3 class="hu-sec-h">' + esc(t('hubHumanFieldH')) + '</h3>' +
        '<p class="entry-foot">' + esc(t('hubHumanFieldNote')) + '</p>' +
        '<div class="hu-grid">' + fieldCards + '</div></section>' +
      '<div class="hub-cta"><div class="hub-cta-tx"><strong>' + esc(t('hubHumanRecT')) + '</strong><p>' + esc(t('hubHumanRecD')) + '</p></div>' +
        '<span class="hub-cta-btns"><button type="button" class="btn-gold" data-open-editor="interview">' + esc(t('hubHumanCtaRec')) + '</button>' +
        '<button type="button" class="btn-gold btn-gold--ghost" data-open-editor="partner">' + esc(t('hubHumanCtaPartner')) + '</button></span></div>';
  }

  /* ---------------------------------------------------------- 5) 신규 취항·지방공항 노선 보드 */
  var ROUTE_GROUPS = ['icn', 'pus', 'cjj', 'yny', 'other', 'intl'];
  function routeCard(r) {
    var st = r.status || 'operating';
    var facts = '<div><dt>' + esc(t('hubRoutesWhen')) + '</dt><dd>' + esc(loc(r.when)) + '</dd></div>' +
      (r.times ? '<div><dt>' + esc(t('hubRoutesTime')) + '</dt><dd>' + esc(loc(r.times)) + '</dd></div>' : '');
    var acts = '<button type="button" class="hcard-ask" data-ask="route" data-id="' + esc(r.id) + '">' + esc(t('hubRoutesAsk')) + '</button>';
    if (r.url) acts += officialLink(r.url, t('hubOpenOfficial'));
    return '<article class="rcard">' +
      '<div class="rcard-top"><span class="rcard-airline">' + esc(t('hubRoutesAirlineLbl')) + ' · ' + esc(loc(r.airline)) + '</span>' +
      '<span class="hcard-badges"><span class="hb hb--st hb--st-' + esc(st) + '">' + esc(t('hubRoutesSt_' + st)) + '</span></span></div>' +
      '<h3 class="rcard-route">' + esc(loc(r.fromName)) + ' <span class="rt-arrow" aria-hidden="true">→</span> ' + esc(loc(r.to)) + '</h3>' +
      '<dl class="rcard-facts">' + facts + '</dl>' +
      '<p class="hcard-desc">' + esc(loc(r.note)) + '</p>' +
      '<p class="rcard-src">' + esc(t('hubRoutesSrc')) + ' · ' + esc(loc(r.src)) + '</p>' +
      '<div class="hcard-actions">' + acts + '</div>' +
      '</article>';
  }
  function routesHTML() {
    var all = (HUBS.routes || []).slice();
    var list = all.filter(function (r) { return HUB_F.rfrom === 'all' || r.from === HUB_F.rfrom; });
    var fromItems = [['all', t('hubAll')], ['icn', t('hubRoutesFrom_icn')], ['pus', t('hubRoutesFrom_pus')], ['cjj', t('hubRoutesFrom_cjj')], ['yny', t('hubRoutesFrom_yny')], ['other', t('hubRoutesFrom_other')], ['intl', t('hubRoutesFrom_intl')]];
    /* 정렬: 출발 공항 묶음 → 운항 예정(시작일 빠른 순) → 공식 발표 → 운항 중(최근 취항 순) → 전세기 */
    var ST_RANK = { scheduled: 0, announced: 1, operating: 2, charter: 3 };
    var sortKey = function (r) { return r.start || '9999-12-31'; };
    list = list.slice().sort(function (a, b) {
      var ia = ROUTE_GROUPS.indexOf(a.from), ib = ROUTE_GROUPS.indexOf(b.from);
      if (ia !== ib) return ia - ib;
      var sa = ST_RANK[a.status], sb = ST_RANK[b.status];
      if (sa !== sb) return sa - sb;
      var ka = sortKey(a), kb = sortKey(b);
      if (ka !== kb) return (a.status === 'operating') ? (ka < kb ? 1 : -1) : (ka < kb ? -1 : 1);
      return 0;
    });
    var body = '';
    if (list.length) {
      ROUTE_GROUPS.forEach(function (g) {
        var items = list.filter(function (r) { return r.from === g; });
        if (!items.length) return;
        var gName = t('hubRoutesFrom_' + g);
        body += '<section class="rt-group"><h3 class="rt-group-h">' + esc(t('hubRoutesGroup', { name: gName })) +
          ' <span class="rt-group-n">' + esc(t('hubRoutesCount', { n: items.length })) + '</span></h3>' +
          '<div class="rt-grid">' + items.map(routeCard).join('') + '</div></section>';
      });
    } else {
      body = '<p class="empty">' + esc(t('hubRoutesEmpty')) + '</p>';
    }
    return '<div class="hub-head"><span class="hub-kicker">' + esc(t('hubKicker5')) + '</span>' +
        '<h2 class="hub-title">' + esc(t('hubRoutesTitle')) + '</h2>' +
        '<p class="hub-sub">' + esc(t('hubRoutesSub')) + '</p></div>' +
      hubChips('hubRoutesFilterFrom', 'rfrom', fromItems, HUB_F.rfrom) +
      '<p class="hub-count">' + esc(t('hubRoutesCount', { n: list.length })) + '</p>' +
      body +
      '<div class="hub-note">' + esc(t('hubRoutesNote')) + '</div>' +
      '<div class="hub-cta"><div class="hub-cta-tx"><strong>' + esc(t('hubRoutesCtaTitle')) + '</strong><p>' + esc(t('hubRoutesCtaDesc')) + '</p></div>' +
      '<button type="button" class="btn-gold" data-ask="routeAll">' + esc(t('hubRoutesCtaBtn')) + '</button></div>';
  }

  /* ---------------------------------------------------------- 6) 현지 파트너·특파원 제보 창구 */
  function tipsHTML() {
    var types = [
      { id: 'partner', n: 1 },
      { id: 'interview', n: 2 },
      { id: 'general', n: 3 }
    ].map(function (x) {
      return '<div class="tip-type">' +
        '<h3>' + esc(t('hubTipsType' + x.n + 'T')) + '</h3><p>' + esc(t('hubTipsType' + x.n + 'D')) + '</p>' +
        '<button type="button" class="hcard-ask" data-open-editor="' + x.id + '">' + esc(t('hubTipsBtn')) + '</button></div>';
    }).join('');
    var steps = [1, 2, 3, 4].map(function (n) { return '<li>' + esc(t('hubTipsStep' + n)) + '</li>'; }).join('');
    return '<div class="hub-head"><span class="hub-kicker">' + esc(t('hubKicker6')) + '</span>' +
        '<h2 class="hub-title">' + esc(t('hubTipsTitle')) + '</h2>' +
        '<p class="hub-sub">' + esc(t('hubTipsSub')) + '</p></div>' +
      '<div class="tip-types">' + types + '</div>' +
      '<div class="fr-tip-link"><button type="button" class="hcard-ask" data-hub="reports">' + esc(t('hubTipsFieldLink')) + '</button></div>' +
      '<section class="hu-sec"><h3 class="hu-sec-h">' + esc(t('hubTipsStepsTitle')) + '</h3><ol class="tip-steps">' + steps + '</ol></section>' +
      '<div class="hub-note"><b>' + esc(t('edSafe')) + '</b></div>' +
      '<div class="hub-note">' + esc(t('hubTipsNote')) + '</div>' +
      '<div class="hub-cta"><div class="hub-cta-tx"><strong>' + esc(t('hubTipsCtaTitle')) + '</strong><p>' + esc(t('hubTipsCtaDesc')) + '</p></div>' +
      '<button type="button" class="btn-gold" data-open-editor="general">' + esc(t('hubTipsCtaBtn')) + '</button></div>';
  }

  /* ---------------------------------------------------------- 허브 → 상담·견적 문의 시트 */
  var REG_KO = { korea: '한국', asia: '아시아', europe: '유럽', americas: '미주', oceania: '대양주' };
  var FIELD_KO = { mice: 'MICE', expo: '전시회', golf: '골프·파크골프', intl: '국제대회', winter: '겨울축제' };
  var PLACE_REG = { '강원': '강원', '서울': '서울', '경기': '경기', '부산': '부산', '인천': '인천', '전국': '전국', '스페인': '스페인', '미국': '미국', '중국': '중국', '말레이시아': '말레이시아' };
  function byId(arr, id) {
    for (var i = 0; i < (arr || []).length; i++) if (arr[i].id === id) return arr[i];
    return null;
  }
  function inquiryContext(kind, id) {
    if (kind === 'entry') {
      var c = byId(HUBS.entry.countries, id); if (!c) return null;
      return {
        tagKo: c.country.ko, regionKo: REG_KO[c.region] || '', subKo: c.country.ko, typeKo: '비자·입국 상담', periodKo: '',
        srcKo: '입출국·경보 체크판 · ' + c.name.ko,
        ctxLabel: loc(c.name) + ' · ' + loc(c.country),
        prefill: t('inqTplEntry', { name: loc(c.name), country: loc(c.country) })
      };
    }
    if (kind === 'entryAll') {
      return { tagKo: 'SL 휴먼타임즈', regionKo: '', subKo: '', typeKo: '비자·입국 상담', periodKo: '', srcKo: '입출국·경보 체크판 · 전체 상담', ctxLabel: t('hubEnCtaBtn'), prefill: t('inqTplEntryAll') };
    }
    if (kind === 'event') {
      var ev = byId(HUBS.calendar, id); if (!ev) return null;
      var first = String(ev.place.ko || '').split(' ')[0] || '';
      var flds = (ev.fields || []).map(function (f) { return FIELD_KO[f] || f; }).join(' · ');
      return {
        tagKo: PLACE_REG[first] || first, regionKo: PLACE_REG[first] || first, subKo: ev.place.ko, typeKo: flds || '단체·출장', periodKo: ev.period.ko,
        srcKo: '행사 캘린더 · ' + ev.title.ko,
        ctxLabel: loc(ev.title) + ' · ' + loc(ev.period),
        prefill: t('inqTplEvent', { title: loc(ev.title), period: loc(ev.period) })
      };
    }
    if (kind === 'route') {
      var rt = byId(HUBS.routes, id); if (!rt) return null;
      var tag = String(rt.fromName.ko || '').replace(/\(.*$/, '').replace(/\//g, '·') || 'SL 휴먼타임즈';
      return {
        tagKo: tag, regionKo: tag, subKo: rt.to.ko, typeKo: '단체 항공·전세기', periodKo: rt.start || rt.when.ko,
        srcKo: '신규 취항 노선 보드 · ' + rt.airline.ko + ' ' + rt.fromName.ko + '~' + rt.to.ko,
        ctxLabel: loc(rt.airline) + ' · ' + loc(rt.fromName) + ' → ' + loc(rt.to),
        prefill: t('inqTplRoute', { airline: loc(rt.airline), from: loc(rt.fromName), to: loc(rt.to) })
      };
    }
    if (kind === 'routeAll') {
      return { tagKo: 'SL 휴먼타임즈', regionKo: '', subKo: '', typeKo: '단체 항공·전세기', periodKo: '', srcKo: '신규 취항 노선 보드 · 전체 상담', ctxLabel: t('hubRoutesCtaBtn'), prefill: t('inqTplRouteAll') };
    }
    return null;
  }
  function buildInqMessage(ctx, text) {
    var arr = ['[' + (ctx.tagKo || 'SL 휴먼타임즈') + '] 단체·맞춤 문의'];
    if (ctx.regionKo) arr.push('지역: ' + ctx.regionKo);
    if (ctx.subKo) arr.push('세부 지역: ' + ctx.subKo);
    if (ctx.typeKo) arr.push('행사 유형: ' + ctx.typeKo);
    if (ctx.periodKo) arr.push('기간: ' + ctx.periodKo);
    arr.push('요청 내용:');
    arr.push(text);
    if (ctx.srcKo) arr.push('[SL 휴먼타임즈] ' + ctx.srcKo);
    arr.push('[개인정보 수집·이용 동의] 예');
    return arr.join('\n');
  }
  function showInquirySheet(ctx) {
    INQ.ctx = ctx;
    INQ.busy = false;
    var form = $('#inqForm'), done = $('#inqDone'), err = $('#inqError'), box = $('#inqContext');
    if (!form) return;
    form.hidden = false; form.reset();
    if (done) { done.hidden = true; done.innerHTML = ''; }
    if (err) { err.hidden = true; err.textContent = ''; }
    if (box) {
      box.hidden = !ctx.ctxLabel;
      box.innerHTML = ctx.ctxLabel ? '<span>' + esc(t('inqContextLabel')) + '</span><b>' + esc(ctx.ctxLabel) + '</b>' : '';
    }
    var msg = $('#inqMsg'); if (msg) msg.value = ctx.prefill || '';
    var btn = form.querySelector('button[type=submit]'); if (btn) { btn.disabled = false; btn.textContent = t('inqSend'); }
    var ttl = $('#inqTitle'); if (ttl) ttl.textContent = t('inqTitle');
    openSheet('inquiry');
  }
  function openInquiryFor(kind, id) {
    /* ⚡ 2026-12-31 v199 — 행사 캘린더 카드 「이 행사 단체·출장 견적 문의」 → 통합 30초 모듈형 견적
       (행사명 · 장소 · 날짜 프리필 · MICE 행사는 기업·출장 채널). 폴백은 기존 허브 문의 시트. */
    if (kind === 'event' && window.openUnifiedQuote) {
      var ev = byId(HUBS.calendar, id);
      if (ev) {
        var flds = ev.fields || [];
        var isCorp = flds.indexOf('mice') >= 0;
        var start = ev.start || '';
        try { if (start && start < new Date().toISOString().slice(0, 10)) start = ''; } catch (e0) { start = ''; }
        window.openUnifiedQuote({
          channel: isCorp ? 'corp' : 'group', source: 'news', lang: state.lang,
          event_title: loc(ev.title),
          preset: { dest: loc(ev.place), date: start, memo: loc(ev.title) + ' (' + loc(ev.period) + ')' }
        });
        return;
      }
    }
    var ctx = inquiryContext(kind, id);
    if (ctx) showInquirySheet(ctx);
  }
  function submitInquiry(e) {
    e.preventDefault();
    if (INQ.busy) return;
    var name = String($('#inqName').value || '').trim();
    var phone = String($('#inqPhone').value || '').trim();
    var email = String($('#inqEmail').value || '').trim();
    var msg = String($('#inqMsg').value || '').trim();
    var agreeEl = $('#inqAgree');
    var err = $('#inqError');
    var form = $('#inqForm');
    var em = '';
    if (!name) em = t('inqErrName');
    else if (msg.length < 5) em = t('inqErrMsg');
    else if (!agreeEl || !agreeEl.checked) em = t('inqErrAgree');
    if (em) {
      err.textContent = em; err.hidden = false;
      if (!name) $('#inqName').focus(); else if (msg.length < 5) $('#inqMsg').focus(); else if (agreeEl) agreeEl.focus();
      return;
    }
    err.hidden = true;
    var ctx = INQ.ctx || {};
    var payload = {
      kind: 'general', name: name, phone: phone, email: email,
      message: buildInqMessage(ctx, msg), lang: state.lang, status: 'new', site: 'mantoman'
    };
    INQ.busy = true;
    var btn = form.querySelector('button[type=submit]');
    if (btn) { btn.disabled = true; btn.textContent = t('inqSending'); }
    function done() { INQ.busy = false; }
    function fail() {
      done();
      if (btn) { btn.disabled = false; btn.textContent = t('inqSend'); }
      err.textContent = t('inqErrNet'); err.hidden = false;
    }
    function ok() {
      done();
      if (btn) { btn.disabled = false; btn.textContent = t('inqSend'); }
      form.hidden = true;
      var box = $('#inqDone');
      if (box) {
        box.innerHTML = '<div class="ok-box"><b>' + esc(t('inqDoneTitle')) + '</b><p>' + esc(t('inqDoneBody')) + '</p></div>' +
          '<p class="inq-alt">' + esc(t('inqAlt')) + '</p>' +
          '<a class="btn-ghost inq-mail" href="mailto:memberstour@kakao.com">' + esc(t('inqDoneMail')) + '</a>';
        box.hidden = false;
      }
      var sc = $('#inquirySheet .sheet-scroll'); if (sc) sc.scrollTop = 0;
    }
    try {
      fetch(SB.url + '/rest/v1/inquiries', {
        method: 'POST',
        headers: { 'apikey': SB.key, 'Authorization': 'Bearer ' + SB.key, 'Content-Type': 'application/json', 'Prefer': 'return=minimal' },
        body: JSON.stringify(payload)
      }).then(function (r) {
        if (!r.ok) throw new Error('supabase ' + r.status);
        ok();
      }).catch(fail);
    } catch (e2) { fail(); }
  }

  /* -------------------------------------------------------------- article */
  function currentHashId() {
    var m = /^#\/article\/(.+)$/.exec(location.hash || '');
    return m ? decodeURIComponent(m[1]) : null;
  }

  function articleHTML(a) {
    var lang = state.lang;
    var paras = (a.body && (a.body[lang] || a.body.ko)) || [];
    var related = allArticles().filter(function (x) { return x.id !== a.id; });
    var same = related.filter(function (x) { return articleCat(x) === articleCat(a); });
    var rel = same.concat(related.filter(function (x) { return articleCat(x) !== articleCat(a); })).slice(0, 3);

    var inline = a.inline ? '<figure class="art-figure"><img src="' + esc(a.inline.src) + '" alt="' + esc(capText(a.inline.cap, lang)) + '" width="880" height="550" decoding="async"><figcaption>' + esc(capText(a.inline.cap, lang)) + '</figcaption></figure>' : '';
    var chunks = [];
    paras.forEach(function (p, i) {
      var isUtil = /^(실용 정보|Practical notes|実用情報|实用信息)/.test(p);
      var cls = isUtil ? 'util' : (i === 0 ? 'lead-p' : '');
      chunks.push('<p' + (cls ? ' class="' + cls + '"' : '') + '>' + esc(p) + '</p>');
      if (inline && i === 1) chunks.push(inline);
    });
    if (inline && paras.length < 2) chunks.push(inline);
    var bodyHTML = chunks.join('');

    var tags = [pick(a.place, lang), catLabel(articleCat(a))].filter(Boolean);

    return '<div class="art-head">' +
      '<h2 class="art-title" id="aTitle">' + escTitle(pick(a.title, lang)) + '</h2>' +
      '<p class="art-dek">' + esc(pick(a.dek, lang)) + '</p>' +
      '<div class="art-byline">' +
      '<b>' + esc(a.isUser ? (a.author || t('deskRead')) : pick(a.byline, lang)) + '</b>' +
      '<span aria-hidden="true">·</span><span>' + esc(fmtDate(a.date, true)) + '</span>' +
      '<span aria-hidden="true">·</span><span>' + esc(pick(a.place, lang)) + '</span>' +
      '<span aria-hidden="true">·</span><span>' + esc(t('readMin', { n: a.read || 4 })) + '</span>' +
      '</div></div>' +
      (a.img && a.img.src ? '<figure class="art-figure"><img src="' + esc(a.img.src) + '" alt="' + esc(pick(a.title, lang)) + '" width="880" height="550" decoding="async"><figcaption>' + esc(capText(a.img.cap, lang)) + '</figcaption></figure>' : '') +
      '<div class="art-body">' + bodyHTML + '</div>' +
      '<div class="art-tags">' + tags.map(function (x) { return '<span>#' + esc(x) + '</span>'; }).join('') + '</div>' +
      passHTML(a) +
      '<p class="art-sample">' + esc(t('sampleNote')) + '</p>' +
      shareHTML(a) +
      '<div class="related"><h3>' + esc(t('related')) + '</h3><div class="related-grid">' +
      rel.map(function (x) {
        var th = x.img && x.img.src
          ? '<img src="' + esc(x.img.src) + '" alt="' + esc(pick(x.title, lang)) + '" width="300" height="188" decoding="async">'
          : '<span class="story-thumb story-thumb--text"><span>SL</span></span>';
        return '<a class="related-item" href="#/article/' + esc(x.id) + '" data-open="' + esc(x.id) + '">' + th +
          '<strong>' + escTitle(pick(x.title, lang)) + '</strong><small>' + esc(fmtDate(x.date)) + '</small></a>';
      }).join('') + '</div></div>';
  }

  /* 2026-12-25 — 기사 권역에 따라 Korea Pass(국내) / World Pass(해외) 를 동적으로 표시 */
  function passKind(a) {
    if (a && a.pass && a.pass.kind) return a.pass.kind === 'world' ? 'world' : 'korea';
    if (a && a.cat === 'korea') return 'korea';   /* 국내 중심 혼용 기사(청주~구마모토·양양~상하이 등)는 Korea Pass 배너 */
    var place = String((a && a.place && (a.place.ko || a.place.en)) || '');
    if (/중국|일본|말레이시아|베트남|대만|태국|필리핀|유럽|미국|캐나다|호주|뉴질랜드|도야마|달랏|상하이|구이저우|무이산|하이커우|쿠칭|베이징|하이난|장가계|황산/.test(place)) return 'world';
    if (/China|Japan|Malaysia|Vietnam|Taiwan|Thailand|Philippines|Europe|USA|United States|Canada|Australia|New Zealand|Toyama|Da Lat|Shanghai|Guizhou|Wuyishan|Haikou|Kuching|Beijing|Hainan/.test(place)) return 'world';
    return 'korea';
  }
  function passHTML(a) {
    var pass = a.pass || {};
    var city = pick(pass.city, state.lang) || pick(a.place, state.lang);
    var note = pick(pass.note, state.lang) || t('passBannerSmall');
    var isWorld = passKind(a) === 'world';
    return '<a class="pass" href="https://mantomankorea.com/" target="_blank" rel="noopener">' +
      '<span class="pass-txt"><span class="pass-kicker">' + (isWorld ? 'World Pass' : 'Korea Pass') + '</span>' +
      '<strong>' + esc(t(isWorld ? 'passBannerWorld' : 'passBanner')) + '</strong>' +
      '<small>' + esc(city) + ' · ' + esc(note) + '</small></span>' +
      '<span class="pass-go">' + esc(t('railPassGo').replace(' →', '')) +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span></a>';
  }

  function shareHTML(a) {
    var url = location.origin + location.pathname + '#/article/' + encodeURIComponent(a.id);
    var title = pick(a.title, state.lang);
    var x = 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(title) + '&url=' + encodeURIComponent(url);
    var fb = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
    return '<div class="share"><span class="share-label">' + esc(t('share')) + '</span>' +
      '<button type="button" data-share="native"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V4M8 8l4-4 4 4"/><path d="M5 14v5h14v-5"/></svg>' + esc(t('nativeShare')) + '</button>' +
      '<button type="button" data-share="copy"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M15 5H6a2 2 0 0 0-2 2v9"/></svg>' + esc(t('copyLink')) + '</button>' +
      '<a href="' + x + '" target="_blank" rel="noopener">X</a>' +
      '<a href="' + fb + '" target="_blank" rel="noopener">Facebook</a>' +
      '</div>';
  }

  function openArticle(id, keepScroll) {
    var a = findArticle(id);
    if (!a) { closeSheet('article'); return; }
    $('#aKicker').textContent = catLabel(articleCat(a)) + ' · ' + pick(a.place, state.lang);
    $('#articleScroll').innerHTML = articleHTML(a);
    if (!keepScroll) $('#articleScroll').scrollTop = 0;
    openSheet('article');
    if (location.hash !== '#/article/' + encodeURIComponent(a.id)) {
      try { history.replaceState(null, '', '#/article/' + encodeURIComponent(a.id)); } catch (e) { /* file:// */ }
    }
  }

  /* ---------------------------------------------------------------- sheets */
  var lastFocus = null;

  function openSheet(name) {
    var sheet = $('#' + name + 'Sheet');
    if (!sheet || !sheet.hidden) { return; }
    if ($$('.sheet:not([hidden])').length === 0) {
      lastFocus = document.activeElement;
      document.body.style.overflow = 'hidden';
    }
    sheet.hidden = false;
    var panel = $('.sheet-panel', sheet);
    if (panel) panel.focus({ preventScroll: true });
  }

  function closeSheet(name) {
    var sheet = $('#' + name + 'Sheet');
    if (!sheet || sheet.hidden) return;
    sheet.hidden = true;
    if ($$('.sheet:not([hidden])').length === 0) {
      document.body.style.overflow = '';
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
      if (name === 'article') {
        var back = location.pathname + location.search + (state.hub ? '#/hub/' + state.hub : '');
        try { history.replaceState(null, '', back); } catch (e) { /* ignore */ }
      }
    }
  }

  function trapFocus(e) {
    if (e.key !== 'Tab') return;
    var sheet = $$('.sheet:not([hidden])').pop();
    if (!sheet) return;
    var f = $$('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])', sheet)
      .filter(function (el) { return el.offsetParent !== null || el === document.activeElement; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ------------------------------------------------------------------ desk */
  /* 2026-12-27 — 편집국 모달 「송고 유형」 확장: 일반 기사 송고 / 현지 파트너 제보 / 현지의 사람 추천 */
  var ED_TYPES = ['general', 'partner', 'interview'];
  var ED_BUSY = false;

  function edType() {
    var el = $('#edType');
    var v = el ? el.value : 'general';
    return ED_TYPES.indexOf(v) >= 0 ? v : 'general';
  }
  function syncEditorType() {
    var type = edType();
    var isTip = type !== 'general';
    var typeSel = $('#edType');
    if (typeSel) {
      typeSel.innerHTML = ED_TYPES.map(function (k) {
        return '<option value="' + k + '">' + esc(t('edType_' + k)) + '</option>';
      }).join('');
      typeSel.value = type;
    }
    var hintKey = 'edTypeHint' + type.charAt(0).toUpperCase() + type.slice(1);
    var hint = $('#edTypeHint'); if (hint) hint.textContent = t(hintKey);
    var sub = $('#edSub'); if (sub) sub.textContent = isTip ? t('edTipSub') : t('edSub');
    var tf = $('#edTipFields'); if (tf) tf.hidden = !isTip;
    var b2b = $('#edB2bWrap'); if (b2b) b2b.hidden = !isTip;
    var safe = $('#edSafe'); if (safe) safe.hidden = !isTip;
    ['#edRegion', '#edContact', '#edB2b'].forEach(function (sel) { var el = $(sel); if (el) el.disabled = !isTip; });
    var aLbl = $('#edAuthorLbl'); if (aLbl) aLbl.textContent = isTip ? t('edAuthorOpt') : t('edAuthor');
    var dLbl = $('#edDekLbl'); if (dLbl) dLbl.textContent = isTip ? t('edDekOpt') : t('edDek');
    var bLbl = $('#edBodyLbl'); if (bLbl) bLbl.textContent = isTip ? t('edBodyTip') : t('edBody');
    var bEl = $('#edBody'); if (bEl) bEl.setAttribute('placeholder', isTip ? t('edPhBodyTip') : t('edPhBody'));
    var aEl = $('#edAuthor'); if (aEl) aEl.required = !isTip;
    var dEl = $('#edDek'); if (dEl) dEl.required = !isTip;
    var btn = $('#edSubmitBtn');
    if (btn && !ED_BUSY) btn.textContent = isTip ? t('edSubmitTip') : t('edSubmit');
  }
  function openEditorWith(type) {
    var sel = $('#edType');
    if (sel) sel.value = ED_TYPES.indexOf(type) >= 0 ? type : 'general';
    var done = $('#edDone'), form = $('#submitForm');
    if (done) { done.hidden = true; done.innerHTML = ''; }
    if (form) form.hidden = false;
    var err = $('#edError'); if (err) { err.hidden = true; err.textContent = ''; }
    ED_BUSY = false;
    syncEditorType();
    openSheet('editor');
    var sc = $('#editorSheet .sheet-scroll'); if (sc) sc.scrollTop = 0;
  }
  function saveArticle(a) {
    state.saved.unshift(a);
    persistSaved();
    renderDeskList();
    renderTicker();
    renderLead();
    renderCards();
    renderRank();
    renderChips();
  }

  function renderDeskList() {
    var list = $('#edList');
    var empty = $('#edListEmpty');
    var count = $('#edListCount');
    if (!list) return;
    list.innerHTML = state.saved.map(function (a) {
      var tag = a.pending
        ? '<span class="hb hb--st hb--st-scheduled ed-pending">' + esc(t('edPending')) + '</span> ' + esc(t('edType_' + (a.tipType || 'partner'))) + ' · '
        : '';
      return '<li data-id="' + esc(a.id) + '"><span class="ed-li-txt"><b>' + escTitle(pick(a.title, 'ko')) + '</b>' +
        '<small>' + tag + esc(catLabel(a.cat)) + ' · ' + esc(a.author || '') + ' · ' + esc(fmtDate(a.date, true)) + '</small></span>' +
        '<button type="button" class="ed-del" data-del="' + esc(a.id) + '">' + esc(t('edDel')) + '</button></li>';
    }).join('');
    empty.hidden = state.saved.length > 0;
    count.textContent = state.saved.length ? t('edCount', { n: state.saved.length }) : '';
  }

  function fileStory(e) {
    e.preventDefault();
    if (ED_BUSY) return;
    var type = edType();
    var isTip = type !== 'general';
    var headline = $('#edHeadline').value.trim();
    var cat = $('#edCat').value || 'korea';
    var author = $('#edAuthor').value.trim();
    var dek = $('#edDek').value.trim();
    var body = $('#edBody').value.trim();
    var region = isTip ? String($('#edRegion').value || '').trim() : '';
    var contact = isTip ? String($('#edContact').value || '').trim() : '';
    var b2bEl = $('#edB2b');
    var b2b = isTip && !!(b2bEl && b2bEl.checked);
    var err = $('#edError');
    var msg = '';
    var focusEl = $('#edHeadline');
    if (isTip) {
      if (region.length < 2) { msg = t('edErrRegion'); focusEl = $('#edRegion'); }
      else if (headline.length < 2) { msg = t('edErrTitle'); focusEl = $('#edHeadline'); }
      else if (body.length < 10) { msg = t('edErrBody'); focusEl = $('#edBody'); }
      else if (contact.length < 2) { msg = t('edErrContact'); focusEl = $('#edContact'); }
    } else {
      if (headline.length < 2) { msg = t('edErrTitle'); focusEl = $('#edHeadline'); }
      else if (!author) { msg = t('edErrAuthor'); focusEl = $('#edAuthor'); }
      else if (dek.length < 5) { msg = t('edErrDek'); focusEl = $('#edDek'); }
      else if (body.length < 10) { msg = t('edErrBody'); focusEl = $('#edBody'); }
    }
    if (msg) {
      err.textContent = msg;
      err.hidden = false;
      if (focusEl) focusEl.focus();
      return;
    }
    err.hidden = true;
    var paras = body.split(/\n{2,}/).map(function (s) { return s.replace(/\s+$/gm, '').trim(); }).filter(Boolean);

    if (!isTip) {
      /* 기존 일반 기사 송고(편집국 데모 · localStorage) — 동작 그대로 유지 */
      var article = {
        id: 'desk-' + Date.now().toString(36),
        isUser: true,
        cat: cat,
        author: author,
        date: new Date().toISOString(),
        read: Math.max(2, Math.round(body.length / 420)),
        place: { ko: '제보', en: 'Tip', ja: '投稿', zh: '来稿' },
        title: { ko: headline },
        dek: { ko: dek },
        body: { ko: paras }
      };
      saveArticle(article);
      $('#submitForm').reset();
      $('#edAuthor').value = author;
      syncEditorType();
      toast(t('toastFiled'));
      var first = $('#edList li');
      if (first) first.scrollIntoView({ block: 'nearest' });
      return;
    }

    /* 현지 파트너 제보 · 현지의 사람 추천 — 편집국 inquiries 로 접수 + 검수 대기로 접수함에 보관 */
    var useDek = dek.length >= 5 ? dek : body.replace(/\s+/g, ' ').slice(0, 140);
    var useAuthor = author || t('edType_' + type);
    var tipKo = type === 'partner' ? '현지 파트너 제보' : '현지의 사람 추천';
    var lines = [
      '[' + region + '] ' + tipKo,
      '유형: ' + tipKo,
      '지역/국가: ' + region,
      '제목: ' + headline,
      '연락처: ' + contact,
      'B2B 입점 관심: ' + (b2b ? '예 — 멤버스투어 B2B 입점 안내 연계 희망' : '아니오'),
      '소식 내용:',
      body,
      '[SL 휴먼타임즈] 기사 송고 · 현지 파트너·특파원 제보 창구',
      '[개인정보 수집·이용 동의] 예'
    ];
    var isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    var payload = {
      kind: 'general', name: (author || region || t('edType_' + type)).slice(0, 40), phone: '', email: isEmail ? contact.slice(0, 80) : '',
      message: lines.join('\n'), lang: state.lang, status: 'new', site: 'mantoman'
    };
    ED_BUSY = true;
    var btn = $('#edSubmitBtn');
    if (btn) { btn.disabled = true; btn.textContent = t('edSending'); }
    function fail() {
      ED_BUSY = false;
      if (btn) { btn.disabled = false; btn.textContent = t('edSubmitTip'); }
      err.textContent = t('edErrNet'); err.hidden = false;
    }
    function ok() {
      ED_BUSY = false;
      if (btn) { btn.disabled = false; btn.textContent = t('edSubmitTip'); }
      saveArticle({
        id: 'desk-' + Date.now().toString(36),
        isUser: true,
        pending: true,
        tipType: type,
        region: region,
        contact: contact,
        b2b: b2b,
        cat: cat,
        author: useAuthor,
        date: new Date().toISOString(),
        read: Math.max(2, Math.round(body.length / 420)),
        place: { ko: region, en: region, ja: region, zh: region },
        title: { ko: headline },
        dek: { ko: useDek },
        body: { ko: paras }
      });
      $('#submitForm').reset();
      var tsel = $('#edType'); if (tsel) tsel.value = type;
      syncEditorType();
      var form = $('#submitForm'), done = $('#edDone');
      if (form) form.hidden = true;
      if (done) {
        done.innerHTML = '<div class="ok-box"><b>' + esc(t('edDoneTitle')) + '</b><p>' + esc(t('edDoneBody')) + '</p></div>' +
          '<div class="ed-actions"><button type="button" class="btn-primary" data-ed-again="' + esc(type) + '">' + esc(t('edDoneAgain')) + '</button>' +
          '<button type="button" class="btn-ghost" data-close="editor">' + esc(t('edCancel')) + '</button></div>';
        done.hidden = false;
      }
      toast(t('toastTipFiled'));
      var sc = $('#editorSheet .sheet-scroll'); if (sc) sc.scrollTop = 0;
    }
    try {
      fetch(SB.url + '/rest/v1/inquiries', {
        method: 'POST',
        headers: { 'apikey': SB.key, 'Authorization': 'Bearer ' + SB.key, 'Content-Type': 'application/json', 'Prefer': 'return=minimal' },
        body: JSON.stringify(payload)
      }).then(function (r) {
        if (!r.ok) throw new Error('supabase ' + r.status);
        ok();
      }).catch(fail);
    } catch (e2) { fail(); }
  }

  /* ---------------------------------------------------------------- toast */
  var toastTimer = null;
  function toast(msg) {
    var el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2600);
  }

  /* ----------------------------------------------------------------- share */
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }
  function legacyCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }

  /* ---------------------------------------------------------------- events */
  /* 2026-12-24 — 「← 뒤로」: 기사 상세에서는 뉴스 홈으로(기사 시트 닫기),
     뉴스 홈에서는 맨투맨코리아에서 들어온 경우 history.back(), 아니면 맨투맨코리아 홈(/)으로 */
  function goBack() {
    var art = $('#articleSheet');
    if (art && !art.hidden) { closeSheet('article'); return; }
    if (window.history.length > 1 && String(document.referrer || '').indexOf('mantomankorea.com') >= 0) { window.history.back(); return; }
    window.location.href = '/';
  }
  function bind() {
    var hb = $('#headBack'); if (hb) hb.addEventListener('click', goBack);
    var ab = $('#artBack'); if (ab) ab.addEventListener('click', goBack);
    document.addEventListener('click', function (e) {
      var open = e.target.closest('[data-open]');
      if (open) {
        e.preventDefault();
        openArticle(open.getAttribute('data-open'));
        return;
      }
      var catBtn = e.target.closest('[data-cat]');
      if (catBtn) {
        state.cat = catBtn.getAttribute('data-cat');
        state.place = null;
        exitHub();
        renderNav(); renderLead(); renderCards(); renderChips();
        var stream = $('#stream');
        if (stream.getBoundingClientRect().top < 0) stream.scrollIntoView({ block: 'start' });
        return;
      }
      var chipsTog = e.target.closest('[data-chips-toggle]');
      if (chipsTog) {
        state.chipsOpen = !state.chipsOpen;
        renderChips();
        return;
      }
      var placeBtn = e.target.closest('[data-place]');
      if (placeBtn) {
        var p = placeBtn.getAttribute('data-place');
        state.place = state.place === p ? null : p;
        state.cat = 'all';
        exitHub();
        renderNav(); renderLead(); renderCards(); renderChips();
        return;
      }
      /* 2026-12-27 — 허브 탭·칩·상담 버튼 */
      /* 2026-12-30 — hubNav 「유관기관 · 전문지」 칩 → 하단 #footOrgs 로 부드럽게 이동
         (스크롤 후 컴팩트 헤더로 줄어든 높이를 다시 재어 정확히 맞춘다) */
      var orgJump = e.target.closest('[data-orgs-jump]');
      if (orgJump) {
        var fo = $('#footOrgs');
        if (fo) {
          var jumpGo = function (behavior) {
            var hdr = $('#siteHead');
            var hh = hdr ? hdr.getBoundingClientRect().height : 0;
            var foTop = fo.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0) - (hh + 12);
            window.scrollTo({ top: Math.max(0, foTop), behavior: behavior });
          };
          jumpGo('smooth');
          var jTries = 0, jLast = -1;
          var jTimer = setInterval(function () {
            jTries++;
            var y = Math.round(window.scrollY || 0);
            if ((y === jLast && jTries > 3) || jTries > 24) {
              clearInterval(jTimer);
              jumpGo('auto');
              return;
            }
            jLast = y;
          }, 80);
          fo.classList.remove('is-jump');
          void fo.offsetWidth;
          fo.classList.add('is-jump');
          setTimeout(function () { fo.classList.remove('is-jump'); }, 2000);
        }
        return;
      }
      var hubBtn = e.target.closest('[data-hub]');
      if (hubBtn) {
        setHub(hubBtn.getAttribute('data-hub') || null);
        var hp = $('#hubPanel');
        if (hp && state.hub) {
          var hd = $('#siteHead');
          var hTop = hp.getBoundingClientRect().top + window.scrollY - ((hd ? hd.offsetHeight : 0) + 10);
          if (window.scrollY > hTop) window.scrollTo({ top: hTop, behavior: 'smooth' });
        }
        return;
      }
      var hfBtn = e.target.closest('[data-hf]');
      if (hfBtn) { HUB_F[hfBtn.getAttribute('data-hf')] = hfBtn.getAttribute('data-hv'); renderHub(); return; }
      /* 2026-12-27 — 허브 CTA·유형 카드에서 편집국 모달을 유형 지정해 바로 열기 */
      var edOpen = e.target.closest('[data-open-editor]');
      if (edOpen) { openEditorWith(edOpen.getAttribute('data-open-editor')); return; }
      var edAgain = e.target.closest('[data-ed-again]');
      if (edAgain) { openEditorWith(edAgain.getAttribute('data-ed-again')); return; }
      var askBtn = e.target.closest('[data-ask]');
      if (askBtn) { openInquiryFor(askBtn.getAttribute('data-ask'), askBtn.getAttribute('data-id')); return; }
      var langBtn = e.target.closest('#langSwitch button');
      if (langBtn) { setLang(langBtn.getAttribute('data-lang')); return; }

      var closeBtn = e.target.closest('[data-close]');
      if (closeBtn) { closeSheet(closeBtn.getAttribute('data-close')); return; }

      var delBtn = e.target.closest('[data-del]');
      if (delBtn) {
        var id = delBtn.getAttribute('data-del');
        if (delBtn.getAttribute('data-armed') !== '1') {
          delBtn.setAttribute('data-armed', '1');
          delBtn.textContent = t('edDelConfirm');
          return;
        }
        state.saved = state.saved.filter(function (a) { return a.id !== id; });
        persistSaved();
        renderDeskList(); renderCards(); renderLead(); renderTicker(); renderChips();
        toast(t('toastDeleted'));
        return;
      }

      /* 2026-12-30 v192 — 매일 고정 코너: 오늘의 회화 문구 복사 */
      var dcCopyBtn = e.target.closest('[data-dc-copy]');
      if (dcCopyBtn) {
        var dcTxt = dcCopyBtn.getAttribute('data-dc-copy') || '';
        if (dcTxt) copyText(dcTxt).then(function (ok) { toast(ok ? t('dcCopied') : dcTxt); });
        return;
      }

      /* 2026-12-30 v193 — 복지위기 알림(129) 공익 안내: 앱 이름(공식 한국어 이름) 복사 */
      var wfCopyBtn = e.target.closest('[data-wf-copy]');
      if (wfCopyBtn) {
        copyText('복지위기 알림').then(function (ok) { toast(ok ? t('wfCopied') : '복지위기 알림'); });
        return;
      }

      /* 2026-12-30 v195 — (사)서울특별시 중구상공회 카드: 공식 홈페이지 주소 복사 (외부 링크 없음 · 주소 복사 + tel: 만) */
      var jgCopyBtn = e.target.closest('[data-org-copy]');
      if (jgCopyBtn) {
        var jgUrl = jgCopyBtn.getAttribute('data-org-copy') || '';
        if (jgUrl) copyText(jgUrl).then(function (ok) { toast(ok ? t('orgJungguCopied') : jgUrl); });
        return;
      }

      var shareBtn = e.target.closest('[data-share]');
      if (shareBtn) {
        var idFromHash = currentHashId();
        var url = location.origin + location.pathname + (idFromHash ? '#/article/' + encodeURIComponent(idFromHash) : '');
        var title = document.title;
        if (shareBtn.getAttribute('data-share') === 'native' && navigator.share) {
          navigator.share({ title: title, url: url }).then(function () { }).catch(function () { });
          toast(t('toastShared'));
        } else {
          copyText(url).then(function (ok) { toast(ok ? t('toastCopy') : url); });
        }
        return;
      }

      var infoBtn = e.target.closest('[data-info]');
      if (infoBtn) {
        var key = infoBtn.getAttribute('data-info');
        var info = INFO[key];
        if (!info) return;
        $('#infoTitle').textContent = pick(info.title, state.lang);
        $('#infoBody').innerHTML = (info.body[state.lang] || info.body.ko).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
        openSheet('info');
        return;
      }
    });

    $('#searchForm').addEventListener('submit', function (e) { e.preventDefault(); });
    var searchTimer = null;
    $('#searchInput').addEventListener('input', function (e) {
      var v = e.target.value.trim();
      clearTimeout(searchTimer);
      searchTimer = setTimeout(function () {
        state.query = v;
        state.place = null;
        if (v) exitHub();
        renderLead(); renderCards(); renderChips();
      }, 120);
    });
    $('#searchClear').addEventListener('click', function () {
      $('#searchInput').value = '';
      state.query = '';
      renderLead(); renderCards();
      $('#searchInput').focus();
    });
    $('#emptyReset').addEventListener('click', function () {
      state.cat = 'all'; state.place = null; state.query = '';
      exitHub();
      $('#searchInput').value = '';
      renderNav(); renderLead(); renderCards(); renderChips();
    });

    $('#openEditor').addEventListener('click', function () { openEditorWith('general'); });
    $('#openEditor2').addEventListener('click', function () { openEditorWith('general'); });
    $('#submitForm').addEventListener('submit', fileStory);
    var edTypeSel = $('#edType'); if (edTypeSel) edTypeSel.addEventListener('change', function () { var d = $('#edDone'); if (d) { d.hidden = true; d.innerHTML = ''; } var f = $('#submitForm'); if (f) f.hidden = false; syncEditorType(); });
    var iqf = $('#inqForm'); if (iqf) iqf.addEventListener('submit', submitInquiry);

    $('#tickerPause').addEventListener('click', function (e) {
      var btn = e.currentTarget;
      var paused = btn.getAttribute('aria-pressed') === 'true';
      btn.setAttribute('aria-pressed', paused ? 'false' : 'true');
      $('#tickerTrack').classList.toggle('paused', !paused);
    });

    $('#langSwitch').addEventListener('keydown', function (e) {
      var keys = ['ko', 'en', 'ja', 'zh'];
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var cur = keys.indexOf(state.lang);
      var next = keys[(cur + (e.key === 'ArrowRight' ? 1 : keys.length - 1)) % keys.length];
      setLang(next);
      $$('#langSwitch button').forEach(function (b) { if (b.getAttribute('data-lang') === next) b.focus(); });
      e.preventDefault();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        var open = $$('.sheet:not([hidden])').pop();
        if (open) { closeSheet(open.id.replace('Sheet', '')); }
      } else {
        trapFocus(e);
      }
    });

    window.addEventListener('hashchange', function () {
      var id = currentHashId();
      if (id) { openArticle(id); return; }
      closeSheet('article');
      var h = hubFromHash();
      if ((h || null) !== (state.hub || null)) {
        state.hub = h;
        renderHubNav(); renderLead(); renderCards(); renderHub();
      }
    });

  }

  /* ------------------------------------------------------------------ header
     2026-12-29 — 스크롤 떨림 수정.
     기존: sticky 헤더가 scrollY > 90 에서 .is-compact 로 높이 368→298(모바일)/346→202(PC) 로 변하며
     문서 scrollHeight 와 스크롤 앵커링이 매 프레임 보정 → 90px 경계에서 scrollY 105↔160 왕복 + 헤더 높이 연쇄 진동.
     이제: 헤더는 fixed(흐름 밖), 자리(.head-slot)는 펼친 높이 고정 → 컴팩트 전환이 문서 흐름에 영향 없음.
     + 히스테리시스(내릴 때 96px 초과 → 컴팩트 / 올릴 때 48px 미만 → 펼침) + rAF 스로틀. */
  var headRaf = false, headMeasureT = 0;
  function measureHead() {
    var head = $('#siteHead'), slot = $('#headSlot');
    if (!head || !slot) return;
    if (head.classList.contains('is-compact')) return;   /* 컴팩트로 줄어든 높이는 재지 않음 */
    var h = Math.ceil(head.getBoundingClientRect().height);
    if (h > 0) slot.style.height = h + 'px';
  }
  function scheduleMeasure() {
    clearTimeout(headMeasureT);
    headMeasureT = setTimeout(measureHead, 260);   /* .masthead/.mast-logo 0.2s 전환 종료 뒤 재측정 */
  }
  function syncHead() {
    headRaf = false;
    var head = $('#siteHead');
    if (!head) return;
    var y = window.scrollY || window.pageYOffset || 0;
    var on = head.classList.contains('is-compact');
    if (!on && y > 96) { head.classList.add('is-compact'); }
    else if (on && y < 48) { head.classList.remove('is-compact'); scheduleMeasure(); }
  }
  function onHeadScroll() {
    if (headRaf) return;
    headRaf = true;
    if (window.requestAnimationFrame) window.requestAnimationFrame(syncHead);
    else setTimeout(syncHead, 16);
  }
  function initHead() {
    var head = $('#siteHead');
    measureHead();
    window.addEventListener('scroll', onHeadScroll, { passive: true });
    window.addEventListener('resize', function () { measureHead(); onHeadScroll(); });
    window.addEventListener('load', measureHead);
    if (document.fonts && document.fonts.ready && document.fonts.ready.then) document.fonts.ready.then(measureHead);
    if (window.ResizeObserver && head) { new ResizeObserver(scheduleMeasure).observe(head); }
    syncHead();
  }

  /* ------------------------------------------------------------------ init */
  loadSaved();
  state.lang = loadLang();
  bind();
  setLang(state.lang, true);
  var hDeep = hubFromHash();
  if (hDeep) { state.hub = hDeep; renderHubNav(); renderLead(); renderCards(); renderHub(); }
  var deep = currentHashId();
  if (deep) openArticle(deep);
  initHead();
  window.HLT = { state: state, setLang: setLang, openArticle: openArticle, articles: allArticles };
})();
