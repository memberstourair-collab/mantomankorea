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
    legalPublisher: { ko: '발행·운영', en: 'Publisher', ja: '発行・運営', zh: '发行·运营' },
    legalPublisherV: { ko: '멤버스투어 (MEMBERS Tour)', en: 'MEMBERS Tour', ja: 'MEMBERS Tour', zh: 'MEMBERS Tour' },
    legalEditor: { ko: '대표 · 편집', en: 'Editor-in-chief', ja: '代表・編集', zh: '代表·编辑' },
    legalEditorV: { ko: '이승우', en: 'Lee Seung-woo', ja: 'イ・スンウ', zh: '李承佑' },
    legalOffice: { ko: '발행소', en: 'Address', ja: '発行所', zh: '报社地址' },
    legalOfficeV: {
      ko: '서울특별시 중구 세종대로21길 49, 오양수산빌딩 별관 317호',
      en: '317, Oyang Fisheries Bldg. Annex, 49 Sejong-daero 21-gil, Jung-gu, Seoul, Republic of Korea',
      ja: 'ソウル特別市 中区 世宗大路21ギル 49 オヤン水産ビル別館 317号',
      zh: '大韩民国 首尔特别市中区 世宗大路21街 49号 317室'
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
    footNet: { ko: '파트너 · 네트워크', en: 'Partners · Network', ja: 'パートナー・ネットワーク', zh: '合作伙伴 · 网络' },
    searchLabel: { ko: '기사 검색', en: 'Search stories', ja: '記事検索', zh: '搜索报道' },
    searchPh: { ko: '기사 검색', en: 'Search stories', ja: '記事検索', zh: '搜索报道' },
    submitBtn: { ko: '기사 송고', en: 'Submit a story', ja: '記事投稿', zh: '投稿' },
    breaking: { ko: '속보', en: 'BREAKING', ja: '速報', zh: '快讯' },
    latest: { ko: '최신 기사', en: 'Latest stories', ja: '最新記事', zh: '最新报道' },
    leadLabel: { ko: '주요 기사', en: 'Top stories', ja: '主要記事', zh: '头条' },
    railRank: { ko: '많이 읽은 기사', en: 'Most read', ja: 'よく読まれた記事', zh: '最多阅读' },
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
      ko: '태백산 눈축제 1월 30일 개막·화천 산천어축제 1월 9일 — 2027 강원 겨울축제 일정 … 2027년 1월 코엑스·킨텍스·벡스코·세텍 박람회 8대 일정',
      en: 'Taebaeksan snow festival opens 30 January, Hwacheon ice festival 9 January — Gangwon winter festivals 2027 … eight January 2027 exhibitions at COEX, KINTEX, BEXCO and SETEC',
      ja: '太白山雪祭りは1月30日開幕、華川氷祭りは1月9日——2027年江原の冬祭り日程 … 2027年1月のCOEX・KINTEX・BEXCO・SETECの展示会8選',
      zh: '太白山雪节1月30日开幕、华川冰节1月9日——2027江原冬季节庆日程……2027年1月COEX·KINTEX·BEXCO·SETEC八大展会'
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
      ko: '각국 관광청과 지자체·공공 관광기관의 공식 창구를 한곳에 모았습니다. 대륙·국가 칩과 유형 배지로 골라 보고, 공식 사이트에서 보도자료·팸투어·지원사업 정보를 확인한 뒤 맨투맨으로 팸투어·단체 상품 상담까지 이어 가세요.',
      en: 'Official channels of national tourism boards, cities and public tourism bodies in one place. Filter by region and type badge, check press, fam tour and support information on each official site, then continue to a MAN TO MAN fam tour or group inquiry.',
      ja: '各国の観光局・自治体・公共観光機関の公式窓口を一か所に集めました。大陸・国のチップと種類バッジで絞り込み、公式サイトで報道資料・ファムツアー・支援事業の情報を確認したあと、マントゥマン（MAN TO MAN）でファムツアー・団体商品の相談へ進んでください。',
      zh: '汇集各国旅游局、地方政府与公共旅游机构的官方窗口。可用大洲·国家标签与类型徽章筛选，在官方网站查看新闻资料、考察团、支援项目信息后，再到 MAN TO MAN 进行考察团·团体产品咨询。'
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
    hubAskAgency: { ko: '팸투어·단체 상담', en: 'Fam tour · group inquiry', ja: 'ファムツアー・団体相談', zh: '考察团·团体咨询' },
    hubNoteOfficialTitle: { ko: '공식 기관 링크 안내', en: 'About official links', ja: '公式機関リンクについて', zh: '关于官方机构链接' },
    hubNoteOfficialBody: {
      ko: '공식 기관 링크는 각 기관의 공식 홈페이지로 새 창에서 열립니다. 맨투맨코리아와 상업적 제휴 관계가 없는 공식 정보 확인용 링크이며, 예약·결제를 유도하지 않습니다.',
      en: 'Official links open each organisation\u2019s own website in a new window. They are provided to verify official information and are not commercial partnerships; we do not route you to booking or payment there.',
      ja: '公式機関のリンクは各機関の公式サイトとして新しいウィンドウで開きます。マントゥマンコリアとの商業提携関係はない公式情報確認用のリンクで、予約・決済へ誘導するものではありません。',
      zh: '官方机构链接将在新窗口打开各机构的官方网站。这些链接与 MAN TO MAN Korea 没有商业合作关系，仅用于核对官方信息，不会引导您前往预订或支付。'
    },
    hubAgCtaTitle: { ko: '팸투어·단체 상품이 필요하신가요?', en: 'Need a fam tour or group programme?', ja: 'ファムツアー・団体商品をお探しですか？', zh: '需要考察团或团体产品吗？' },
    hubAgCtaDesc: {
      ko: '기관·지자체 소식과 함께 팸투어 답사, 단체·기업 맞춤 일정까지 맨투맨·멤버스투어가 함께 준비합니다. 조건을 남겨 주시면 담당자가 견적을 드립니다.',
      en: 'Alongside agency news, MAN TO MAN and MEMBERS Tour prepare fam tour visits and custom group and corporate itineraries. Leave your conditions and our team will send a quote.',
      ja: '機関・自治体のニュースとあわせて、ファムツアー視察や団体・企業向けのカスタム日程までマントゥマン・メンバースツアーが一緒に準備します。条件をお書きいただければ担当者が見積りをご案内します。',
      zh: '除了机构、地方政府消息，MAN TO MAN 与 MEMBERS Tour 还为您安排考察团踩线、团体与企业定制行程。留下条件，负责人将为您报价。'
    },
    hubAgCtaBtn: { ko: '맨투맨 팸투어·단체 상품 상담', en: 'MAN TO MAN fam tour · group inquiry', ja: 'マントゥマン ファムツアー・団体相談', zh: 'MAN TO MAN 考察团·团体咨询' },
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
    inqAlt: { ko: '또는 070-7547-5947 · booking@memberstourkorea.com', en: 'Or 070-7547-5947 · booking@memberstourkorea.com', ja: 'または 070-7547-5947 · booking@memberstourkorea.com', zh: '或 070-7547-5947 · booking@memberstourkorea.com' },
    inqErrName: { ko: '이름을 입력해 주세요.', en: 'Please enter your name.', ja: 'お名前を入力してください。', zh: '请输入姓名。' },
    inqErrMsg: { ko: '요청 내용을 5자 이상 입력해 주세요.', en: 'Please enter at least 5 characters for your request.', ja: 'ご要望を5文字以上入力してください。', zh: '需求内容请至少输入5个字。' },
    inqErrAgree: { ko: '개인정보 수집·이용 동의를 확인해 주세요.', en: 'Please tick the consent for personal data collection and use.', ja: '個人情報の収集・利用への同意にチェックを入れてください。', zh: '请勾选同意收集与使用个人信息。' },
    inqErrNet: { ko: '접수하지 못했습니다. 잠시 후 다시 시도하시거나 070-7547-5947로 연락해 주세요.', en: 'Could not send your inquiry. Please try again shortly or call 070-7547-5947.', ja: '受け付けできませんでした。しばらくして再度お試しいただくか、070-7547-5947までご連絡ください。', zh: '未能提交。请稍后重试，或致电 070-7547-5947。' },
    inqDoneTitle: { ko: '문의가 접수되었습니다', en: 'Your inquiry has been received', ja: 'お問い合わせを受け付けました', zh: '咨询已提交' },
    inqDoneBody: { ko: '담당자가 영업시간 30분 안에 연락드립니다. 급한 문의는 070-7547-5947로 전화해 주세요.', en: 'Our team will contact you within 30 minutes during business hours. For urgent matters call 070-7547-5947.', ja: '営業時間内に30分以内に担当者よりご連絡します。お急ぎの場合は070-7547-5947までお電話ください。', zh: '负责人将在营业时间30分钟内与您联系。紧急咨询请致电 070-7547-5947。' },
    inqDoneMail: { ko: '메일로도 보내기', en: 'Send by email too', ja: 'メールでも送る', zh: '也可发送邮件' },
    inqTplAgency: {
      ko: '{name} 관련 팸투어·단체 상품 견적을 문의드립니다.\n인원: \n출발일: \n기간: \n요청 사항: ',
      en: 'I would like a quote for a fam tour or group programme connected with {name}.\nParticipants: \nDeparture date: \nDuration: \nDetails: ',
      ja: '{name}に関連するファムツアー・団体商品の見積りを希望します。\n人数: \n出発日: \n期間: \nご要望: ',
      zh: '想咨询与{name}相关的考察团·团体产品报价。\n人数：\n出发日期：\n期间：\n具体要求：'
    },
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
    inqTplAgencyAll: {
      ko: '맨투맨 팸투어·단체 상품 상담을 신청합니다.\n인원: \n희망 지역: \n출발일: \n요청 사항: ',
      en: 'I would like a MAN TO MAN fam tour or group programme inquiry.\nParticipants: \nDestination: \nDeparture date: \nDetails: ',
      ja: 'マントゥマンのファムツアー・団体商品の相談を希望します。\n人数: \n希望地域: \n出発日: \nご要望: ',
      zh: '想咨询 MAN TO MAN 考察团·团体产品。\n人数：\n希望地区：\n出发日期：\n具体要求：'
    },
    inqTplEntryAll: {
      ko: '비자 대행·맞춤 상담을 신청합니다.\n국가: \n비자 종류: \n출발일: \n요청 사항: ',
      en: 'I would like a visa handling or custom entry consultation.\nCountry: \nVisa type: \nDeparture date: \nDetails: ',
      ja: 'ビザ代行・カスタム相談を希望します。\n国: \nビザの種類: \n出発日: \nご要望: ',
      zh: '想申请签证代办·定制咨询。\n国家：\n签证类型：\n出发日期：\n具体要求：'
    }
  };
  Object.keys(T_HUB).forEach(function (k) { T[k] = T_HUB[k]; });

  var INFO = {
    youth: {
      title: { ko: '청소년보호정책', en: 'Youth protection policy', ja: '青少年保護方針', zh: '青少年保护政策' },
      body: {
        ko: ['SL 휴먼타임즈는 청소년이 유해한 정보에 노출되지 않도록 다음과 같이 운영합니다.', '청소년 유해 매체물은 게재하지 않으며, 제보·송고된 기사도 게재 전 같은 기준으로 확인합니다.', '청소년보호책임자는 이승우이며, 관련 신고는 편집국 메일로 접수합니다.'],
        en: ['SL Human Times operates so that young readers are not exposed to harmful material.', 'We publish no material harmful to youth, and stories submitted through the desk are checked against the same standard before publication.', 'The youth protection officer is Lee Seung-woo; reports go to the newsroom mailbox.'],
        ja: ['SL ヒューマンタイムズは青少年が有害情報に触れないよう運営します。', '青少年に有害な資料は掲載せず、投稿記事も掲載前に同じ基準で確認します。', '青少年保護責任者はイ・スンウで、通報は編集局のメールで受け付けます。'],
        zh: ['SL 人类时报确保青少年不接触有害信息。', '不刊载对青少年有害的内容，投稿也会按同一标准在刊发前审核。', '青少年保护负责人为李承佑，举报请发送至编辑部邮箱。']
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
        ko: ['이 사이트의 편집국 데모는 입력한 기사 내용을 이용자의 브라우저(localStorage)에만 저장하며 서버로 전송하지 않습니다.', '검색어와 언어 설정도 화면 표시 목적으로만 사용됩니다.', '문의는 편집국 메일로 받습니다.'],
        en: ['The newsroom demo on this site stores what you type only in your browser (localStorage); nothing is sent to a server.', 'Search terms and language choice are used only to render the screen.', 'Enquiries go to the newsroom mailbox.'],
        ja: ['このサイトの編集局デモは、入力内容を利用者のブラウザ（localStorage）にのみ保存し、サーバーへ送信しません。', '検索語と言語設定も画面表示の目的にのみ使います。', 'お問い合わせは編集局のメールで受け付けます。'],
        zh: ['本站编辑部演示仅将输入内容保存在用户浏览器（localStorage），不发送到服务器。', '搜索词与语言设置仅用于画面显示。', '咨询请发送至编辑部邮箱。']
      }
    }
  };

  var STORE_KEY = 'hlt.savedArticles.v1';
  var LANG_KEY = 'hlt.lang';
  var VIEWS = [14820, 11260, 9840, 8420, 7910, 6450, 5980, 5230, 4810];

  /* 2026-12-27 — 허브 상담·견적 문의 → Supabase inquiries (mm/index.html 과 같은 공개 publishable key · 같은 테이블·같은 payload)
     · kind='general' · site='mantoman' · 첫 줄 「[지역] 단체·맞춤 문의」 → 멤버스 올인원 오더·알림 목록에 그대로 표시
     · 여권번호·승인 QR 원본은 받지 않는다 (입력칸 없음). */
  var SB = {
    url: 'https://bbrdnbmhdpkxvzoqtbjs.supabase.co',
    key: 'sb_publishable_KRQt77DpmURpjOVdbA8Qpg_plVaDsHT'
  };

  var state = { lang: 'ko', cat: 'all', place: null, query: '', saved: [], hub: null };
  var HUB_IDS = ['agencies', 'entry', 'calendar'];
  var HUB_F = { reg: 'all', type: 'all', ent: 'all', month: 'all', field: 'all' };
  var HUB_ACTIVE = null;   /* renderHub 가 채우는 현재 허브 id (이벤트 위임용) */
  var INQ = { ctx: null, busy: false };
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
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
    var saved = state.saved.slice();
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
    var l = null;
    try { l = localStorage.getItem(LANG_KEY); } catch (e) { /* ignore */ }
    if (!l) {
      var nav = (navigator.language || 'ko').slice(0, 2).toLowerCase();
      l = ['ko', 'en', 'ja', 'zh'].indexOf(nav) >= 0 ? nav : 'ko';
    }
    return ['ko', 'en', 'ja', 'zh'].indexOf(l) >= 0 ? l : 'ko';
  }

  /* ------------------------------------------------------------ rendering */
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
    var mastName = $('#mastName'); if (mastName) mastName.textContent = BRAND[lang].name;
    var mastLogo = $('#mastLogo'); if (mastLogo) mastLogo.alt = BRAND[lang].alt;
    var footBrand = $('#footBrand'); if (footBrand) footBrand.textContent = BRAND[lang].name;
    var mastHead = $('.masthead'); if (mastHead) mastHead.setAttribute('aria-label', BRAND[lang].name);
    $('#issueDate').textContent = todayLine();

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
      items.push('<span class="ticker-item"><b>' + esc(catLabel(articleCat(a))) + '</b>' + esc(pick(a.title, state.lang)) + '</span>');
    });
    var html = items.join('');
    var track = $('#tickerTrack');
    track.innerHTML = html + html;
    track.style.animationDuration = Math.max(40, items.length * 9) + 's';
  }

  function thumbHTML(a, cls) {
    var thumb = a.img && a.img.src;
    if (thumb) {
      return '<span class="story-thumb ' + (cls || '') + '"><img src="' + esc(thumb) + '" alt="' + esc(pick(a.title, state.lang)) + '" width="880" height="550" decoding="async"></span>';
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
      '<h2>' + esc(pick(a.title, state.lang)) + '</h2>' +
      '<p class="story-dek">' + esc(pick(a.dek, state.lang)) + '</p>' +
      metaHTML(a, true) +
      '</div></a></article>';
  }

  function sideHTML(a) {
    return '<article class="story story--side">' +
      '<a href="#/article/' + esc(a.id) + '" data-open="' + esc(a.id) + '">' +
      thumbHTML(a) +
      '<div class="story-body">' + kickerHTML(a) +
      '<h3>' + esc(pick(a.title, state.lang)) + '</h3>' +
      '<p class="story-dek">' + esc(pick(a.dek, state.lang)) + '</p>' +
      metaHTML(a, false) +
      '</div></a></article>';
  }

  function cardHTML(a) {
    return '<article class="card' + (a.isUser ? ' card--desk' : '') + '">' +
      '<a href="#/article/' + esc(a.id) + '" data-open="' + esc(a.id) + '">' +
      thumbHTML(a) + kickerHTML(a) +
      '<h3>' + esc(pick(a.title, state.lang)) + '</h3>' +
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
    $('#rankList').innerHTML = list.map(function (a, i) {
      var v = VIEWS[i] || 4000;
      return '<li><a href="#/article/' + esc(a.id) + '" data-open="' + esc(a.id) + '">' +
        esc(pick(a.title, state.lang)) +
        '<span class="rank-place">' + esc(pick(a.place, state.lang)) + ' · ' + v.toLocaleString(LOCALE[state.lang]) + '</span></a></li>';
    }).join('');
  }

  function renderChips() {
    var places = [];
    allArticles().forEach(function (a) {
      var p = pick(a.place, state.lang);
      if (p && places.indexOf(p) < 0) places.push(p);
    });
    $('#regionChips').innerHTML = places.map(function (p) {
      return '<button type="button" data-place="' + esc(p) + '" aria-pressed="' + (state.place === p ? 'true' : 'false') + '">' + esc(p) + '</button>';
    }).join('');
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
      { id: 'calendar', k: 'hubTabCalendar' }
    ];
    nav.innerHTML = items.map(function (it) {
      var on = (state.hub || '') === it.id;
      return '<button type="button" data-hub="' + it.id + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + esc(t(it.k)) + '</button>';
    }).join('');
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
    else panel.innerHTML = calendarHTML();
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
      '<div class="hcard-actions">' + officialLink(a.url, t('hubOpenOfficial')) +
      '<button type="button" class="hcard-ask" data-ask="agency" data-id="' + esc(a.id) + '">' + esc(t('hubAskAgency')) + '</button></div>' +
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
      '<div class="hub-note"><b>' + esc(t('hubNoteOfficialTitle')) + '</b> ' + esc(t('hubNoteOfficialBody')) + '</div>' +
      '<div class="hub-cta"><div class="hub-cta-tx"><strong>' + esc(t('hubAgCtaTitle')) + '</strong><p>' + esc(t('hubAgCtaDesc')) + '</p></div>' +
      '<button type="button" class="btn-gold" data-ask="agencyAll">' + esc(t('hubAgCtaBtn')) + '</button></div>';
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
    var badges = (ev.fields || []).map(function (f) {
      return '<span class="hb hb--f-' + esc(f) + '">' + esc(t('hubField_' + f)) + '</span>';
    }).join('') +
      '<span class="hb hb--st hb--st-' + esc(ev.status) + '">' + esc(t('hubStatus_' + ev.status)) + '</span>' +
      (ev.ours ? '<span class="hb hb--ours">' + esc(t('hubEventOurs')) + '</span>' : '');
    var actions = '<button type="button" class="hcard-ask" data-ask="event" data-id="' + esc(ev.id) + '">' + esc(t('hubEventAsk')) + '</button>';
    if (ev.link && ev.link.url) actions += officialLink(ev.link.url, loc(ev.link.label));
    if (ev.articleId) actions += '<a class="hcard-art" href="#/article/' + esc(ev.articleId) + '" data-open="' + esc(ev.articleId) + '">' + esc(t('hubEventArticle')) + ' →</a>';
    return '<article class="ccard">' +
      '<div class="ccard-date"><b>' + esc(t('hubMonth_' + mm)) + '</b></div>' +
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

  /* ---------------------------------------------------------- 허브 → 상담·견적 문의 시트 */
  var REG_KO = { korea: '한국', asia: '아시아', europe: '유럽', americas: '미주', oceania: '대양주' };
  var FIELD_KO = { mice: 'MICE', expo: '전시회', golf: '골프·파크골프', intl: '국제대회', winter: '겨울축제' };
  var PLACE_REG = { '강원': '강원', '서울': '서울', '경기': '경기', '부산': '부산', '인천': '인천', '전국': '전국', '스페인': '스페인', '미국': '미국', '중국': '중국', '말레이시아': '말레이시아' };
  function byId(arr, id) {
    for (var i = 0; i < (arr || []).length; i++) if (arr[i].id === id) return arr[i];
    return null;
  }
  function inquiryContext(kind, id) {
    if (kind === 'agency') {
      var a = byId(HUBS.agencies, id); if (!a) return null;
      return {
        tagKo: a.country.ko, regionKo: REG_KO[a.region] || '', subKo: a.country.ko, typeKo: '팸투어·단체 상품 상담', periodKo: '',
        srcKo: '관광청·대사관 허브 · ' + a.name.ko,
        ctxLabel: loc(a.name) + ' · ' + loc(a.country),
        prefill: t('inqTplAgency', { name: loc(a.name) })
      };
    }
    if (kind === 'agencyAll') {
      return { tagKo: 'SL 휴먼타임즈', regionKo: '', subKo: '', typeKo: '팸투어·단체 상품 상담', periodKo: '', srcKo: '관광청·대사관 허브 · 전체 상담', ctxLabel: t('hubAgCtaBtn'), prefill: t('inqTplAgencyAll') };
    }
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
          '<a class="btn-ghost inq-mail" href="mailto:booking@memberstourkorea.com">' + esc(t('inqDoneMail')) + '</a>';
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
      '<h2 class="art-title" id="aTitle">' + esc(pick(a.title, lang)) + '</h2>' +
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
          '<strong>' + esc(pick(x.title, lang)) + '</strong><small>' + esc(fmtDate(x.date)) + '</small></a>';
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
  function renderDeskList() {
    var list = $('#edList');
    var empty = $('#edListEmpty');
    var count = $('#edListCount');
    if (!list) return;
    list.innerHTML = state.saved.map(function (a) {
      return '<li data-id="' + esc(a.id) + '"><span class="ed-li-txt"><b>' + esc(pick(a.title, 'ko')) + '</b>' +
        '<small>' + esc(catLabel(a.cat)) + ' · ' + esc(a.author || '') + ' · ' + esc(fmtDate(a.date, true)) + '</small></span>' +
        '<button type="button" class="ed-del" data-del="' + esc(a.id) + '">' + (state.lang === 'ko' ? '삭제' : 'Delete') + '</button></li>';
    }).join('');
    empty.hidden = state.saved.length > 0;
    count.textContent = state.saved.length ? state.saved.length + (state.lang === 'ko' ? '건' : '') : '';
  }

  function fileStory(e) {
    e.preventDefault();
    var headline = $('#edHeadline').value.trim();
    var cat = $('#edCat').value || 'korea';
    var author = $('#edAuthor').value.trim();
    var dek = $('#edDek').value.trim();
    var body = $('#edBody').value.trim();
    var err = $('#edError');
    var msg = '';
    if (headline.length < 2) msg = t('edErrTitle');
    else if (!author) msg = t('edErrAuthor');
    else if (dek.length < 5) msg = t('edErrDek');
    else if (body.length < 10) msg = t('edErrBody');
    if (msg) {
      err.textContent = msg;
      err.hidden = false;
      ($('#edHeadline').value.trim().length < 2 ? $('#edHeadline') : $('#edBody')).focus();
      return;
    }
    err.hidden = true;
    var paras = body.split(/\n{2,}/).map(function (s) { return s.replace(/\s+$/gm, '').trim(); }).filter(Boolean);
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
    state.saved.unshift(article);
    persistSaved();
    renderDeskList();
    renderTicker();
    renderLead();
    renderCards();
    renderRank();
    renderChips();
    $('#submitForm').reset();
    $('#edAuthor').value = author;
    toast(t('toastFiled'));
    var first = $('#edList li');
    if (first) first.scrollIntoView({ block: 'nearest' });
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
          delBtn.textContent = state.lang === 'ko' ? '삭제 확인' : 'Confirm';
          return;
        }
        state.saved = state.saved.filter(function (a) { return a.id !== id; });
        persistSaved();
        renderDeskList(); renderCards(); renderLead(); renderTicker(); renderChips();
        toast(t('toastDeleted'));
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

    $('#openEditor').addEventListener('click', function () { openSheet('editor'); });
    $('#openEditor2').addEventListener('click', function () { openSheet('editor'); });
    $('#submitForm').addEventListener('submit', fileStory);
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

    var head = $('#siteHead');
    var onScroll = function () {
      head.classList.toggle('is-compact', window.scrollY > 90);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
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
  window.HLT = { state: state, setLang: setLang, openArticle: openArticle, articles: allArticles };
})();
