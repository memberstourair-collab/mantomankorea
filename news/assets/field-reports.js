/* =========================================================================
   SL 휴먼타임즈 — 실시간 현지상황(현장 리포트) 1단계 (2026-12-30)
   · 1차 자동 예비 검수(클라이언트): 금지어(욕설) · 광고/스팸 · 외부 URL · 고위험 키워드 · 중복 의심
   · 2차 사람 최종 승인(편집국, memberstourkorea.com 승인센터): 승인 전에는 절대 게시되지 않음
     → 접수 시 status='pending' 고정, 공개 SELECT 는 field_reports_public(status='approved' 만, contact_private 제외)
   · Supabase project bbrdnbmhdpkxvzoqtbjs (publishable 키만 사용)
   · 4개 국어(KO/EN/JA/ZH) UI — 한글 누수 0
   · 샘플/가짜 재난·전쟁 데이터 없음. 테이블 미연결 시에도 정직한 "검수 준비 중" 안내만 표시.
   ========================================================================= */
(function () {
  'use strict';

  var SB = {
    url: 'https://bbrdnbmhdpkxvzoqtbjs.supabase.co',
    key: 'sb_publishable_KRQt77DpmURpjOVdbA8Qpg_plVaDsHT'
  };
  var TABLE = 'field_reports';
  var VIEW = 'field_reports_public';
  var RECENT_KEY = 'hlt.fieldReports.recent.v1';
  var LOCALE = { ko: 'ko-KR', en: 'en-GB', ja: 'ja-JP', zh: 'zh-CN' };
  var CATS = ['flight', 'weather', 'safety', 'crowd', 'tip'];
  var TYPES = ['traveler', 'guide', 'desk'];

  var D = {
    /* ------------------------------------------------ 공통 / 허브 */
    kicker: { ko: 'SL 휴먼타임즈 허브 · 7 · 실시간 현지상황', en: 'SL Human Times Hub · 7 · Live local conditions', ja: 'SL ヒューマンタイムズ ハブ・7・リアルタイム現地状況', zh: 'SL 人类时报 中心 · 7 · 实时当地状况' },
    title: { ko: '실시간 현지상황 — 현장 리포트', en: 'Live local conditions — Field reports', ja: 'リアルタイム現地状況 — 現地レポート', zh: '实时当地状况 —— 现场报告' },
    sub: {
      ko: '여행지에서 직접 보고 겪은 현지 상황을 1분 만에 제보해 주세요. 모든 제보는 ① 1차 자동 예비 검수(금지어·스팸·외부 링크·고위험 키워드·중복)를 거친 뒤 ② 편집국 사람이 최종 승인해야만 게시됩니다. 승인 전에는 어떤 제보도 공개되지 않으며, 자동 게시는 없습니다.',
      en: 'Tell us in one minute what you have seen or experienced on the ground. Every report goes through (1) first-stage automatic pre-checks (abuse, spam, external links, high-risk keywords, duplicates) and (2) a final approval by a human editor. Nothing is published before that approval — there is no automatic publishing.',
      ja: '旅先で直接見た・体験した現地の状況を1分でお寄せください。すべての投稿は①自動による一次予備チェック（禁止語・スパム・外部リンク・高リスクキーワード・重複）を通ったうえで、②編集局の担当者が最終承認して初めて掲載されます。承認前の投稿は一切公開されず、自動掲載はありません。',
      zh: '请用1分钟告诉我们您在旅途中亲眼所见、亲身经历的当地情况。所有爆料都要经过①第一道自动预检（违禁词·垃圾信息·外部链接·高风险关键词·重复）和②编辑部人工最终批准后才会发布。批准前任何爆料都不会公开，绝无自动发布。'
    },
    step1T: { ko: '① 1차 자동 예비 검수', en: '① First-stage automatic pre-check', ja: '① 自動による一次予備チェック', zh: '① 第一道自动预检' },
    step1B: {
      ko: '제출 즉시 금지어·스팸·광고, 외부 링크(URL), 고위험 키워드, 같은 내용의 중복 제보를 자동으로 점검합니다.',
      en: 'On submission we automatically check for abusive words, spam and ads, external links (URLs), high-risk keywords and duplicate reports of the same content.',
      ja: '送信と同時に、禁止語・スパム・広告、外部リンク（URL）、高リスクキーワード、同じ内容の重複投稿を自動で点検します。',
      zh: '提交时自动检查违禁词·垃圾信息·广告、外部链接（URL）、高风险关键词以及同内容的重复爆料。'
    },
    step2T: { ko: '② 2차 사람 최종 승인 (편집국)', en: '② Final human approval (newsroom)', ja: '② 担当者による最終承認（編集局）', zh: '② 人工最终批准（编辑部）' },
    step2B: {
      ko: '편집국이 사실을 확인하고 승인 버튼을 누르기 전에는 공개 화면에 게시되지 않습니다. 고위험 제보는 외교부 해외안전여행 경보·공식 발표를 직접 확인한 뒤 승인합니다.',
      en: 'Nothing is published until the newsroom verifies the facts and presses Approve. High-risk reports are approved only after checking official advisories such as the Ministry of Foreign Affairs travel alerts and official announcements.',
      ja: '編集局が事実を確認し承認ボタンを押すまで、公開画面には掲載されません。高リスクの投稿は、外交部の海外安全旅行警報や公式発表を直接確認したうえで承認します。',
      zh: '在编辑部核实事实并按下批准按钮之前，不会发布到公开页面。高风险爆料须先直接核实外交部海外安全旅行警报及官方发布后才会批准。'
    },
    trustH: { ko: '신뢰 배지 3단계', en: 'Three trust badges', ja: '信頼バッジ3段階', zh: '信任徽章3级' },
    trust_desk: { ko: '편집국 확인', en: 'Newsroom verified', ja: '編集局確認', zh: '编辑部核实' },
    trust_guide: { ko: '가이드 인증', en: 'Verified guide', ja: 'ガイド認証', zh: '导游认证' },
    trust_traveler: { ko: '여행자 제보', en: 'Traveler report', ja: '旅行者投稿', zh: '旅行者报告' },
    trustNote: {
      ko: '배지는 편집국이 자격·사실을 확인한 뒤에만 붙습니다. 접수 시 선택한 구분은 참고 표시이며, 최종 배지는 편집국이 정합니다.',
      en: 'Badges are granted only after the newsroom verifies qualifications and facts. The type chosen on submission is for reference; the final badge is set by the newsroom.',
      ja: 'バッジは編集局が資格・事実を確認した後にのみ付与されます。送信時に選んだ区分は参考表示で、最終的なバッジは編集局が決めます。',
      zh: '徽章只在编辑部核实资格与事实后授予。提交时所选的类别仅供参考，最终徽章由编辑部决定。'
    },
    catH: { ko: '상황 태그 5종', en: 'Five situation tags', ja: '状況タグ5種', zh: '状况标签5种' },
    cat_flight: { ko: '항공·공항', en: 'Flights & airports', ja: '航空・空港', zh: '航空·机场' },
    cat_weather: { ko: '날씨·결빙', en: 'Weather & ice', ja: '天気・凍結', zh: '天气·结冰' },
    cat_safety: { ko: '치안·분쟁·통제', en: 'Safety, conflict & closures', ja: '治安・紛争・規制', zh: '治安·冲突·管制' },
    cat_crowd: { ko: '혼잡·축제', en: 'Crowds & festivals', ja: '混雑・祭り', zh: '拥挤·庆典' },
    cat_tip: { ko: '현지 꿀팁', en: 'Local tips', ja: '現地のヒント', zh: '当地贴士' },

    /* ------------------------------------------------ 승인된 현장 리포트 */
    liveT: { ko: '승인된 현장 리포트', en: 'Approved field reports', ja: '承認済みの現地レポート', zh: '已批准的现场报告' },
    liveCount: { ko: '게시 {n}건', en: '{n} published', ja: '掲載 {n}件', zh: '已发布 {n}条' },
    liveLoading: { ko: '불러오는 중…', en: 'Loading…', ja: '読み込み中…', zh: '加载中…' },
    liveEmpty: {
      ko: '현재 공개된 현장 리포트가 없습니다. 모든 제보는 편집국 2차 사람 승인 후에만 게시됩니다 — 지금은 검수 준비 중입니다.',
      en: 'There are no public field reports yet. Reports are published only after a human editor at the newsroom approves them — review is being prepared.',
      ja: '現在公開されている現地レポートはありません。投稿は編集局の担当者が承認して初めて掲載されます — 現在、確認の準備中です。',
      zh: '目前没有已公开的现场报告。所有爆料都须经编辑部人工批准后才会发布——目前正在准备审核。'
    },
    liveOffline: {
      ko: '검수·게시 서버가 준비 중입니다. 승인된 현장 리포트는 서버 연결 후 이곳에 표시됩니다. (지금은 접수·게시가 열리지 않았습니다.)',
      en: 'The review and publishing server is being prepared. Approved field reports will appear here once it is connected. (Submission and publishing are not open yet.)',
      ja: '確認・掲載サーバーを準備中です。承認済みの現地レポートはサーバー接続後にここへ表示されます。（現在は投稿・掲載は開いていません。）',
      zh: '审核与发布服务器正在准备中。已批准的现场报告将在服务器连接后显示于此。（目前尚未开放提交与发布。）'
    },
    liveRefresh: { ko: '새로고침', en: 'Refresh', ja: '更新', zh: '刷新' },
    liveRefreshAria: { ko: '승인된 현장 리포트 새로고침', en: 'Refresh approved field reports', ja: '承認済みの現地レポートを更新', zh: '刷新已批准的现场报告' },

    /* ------------------------------------------------ 1분 제보 폼 */
    formT: { ko: '1분 현장 제보', en: 'One-minute field report', ja: '1分で現地レポート', zh: '1分钟现场报告' },
    formSub: {
      ko: '현장에서 직접 본 사실만 적어 주세요. 확인되지 않은 소문·추측은 게시되지 않으며, 편집국이 확인할 수 있도록 연락처를 남겨 주세요.',
      en: 'Write only what you directly saw on the ground. Unverified rumours and guesses are not published; leave a contact so the newsroom can verify.',
      ja: '現場で直接見た事実だけをお書きください。確認できない噂・推測は掲載されません。編集局が確認できるよう連絡先をご記入ください。',
      zh: '请只写您在现场亲眼所见的事实。未经核实的传闻与推测不会发布；请留下联系方式以便编辑部核实。'
    },
    autoBadge: { ko: '자동 게시 없음 · 편집국 2차 사람 승인 후 게시', en: 'No auto-publishing · published only after human newsroom approval', ja: '自動掲載なし・編集局の担当者承認後に掲載', zh: '无自动发布 · 编辑部人工批准后发布' },
    fType: { ko: '신뢰 구분', en: 'Reporter type', ja: '信頼区分', zh: '身份类别' },
    type_traveler: { ko: '여행자 제보', en: 'Traveler report', ja: '旅行者投稿', zh: '旅行者报告' },
    type_guide: { ko: '가이드 인증 (편집국 확인 후 배지)', en: 'Verified guide (badge after newsroom check)', ja: 'ガイド認証（編集局確認後にバッジ）', zh: '导游认证（编辑部核实后授予徽章）' },
    typeNote: {
      ko: '가이드 인증·편집국 확인 배지는 편집국이 자격과 사실을 확인한 뒤에만 부여합니다.',
      en: 'Verified-guide and newsroom-verified badges are granted only after the newsroom checks qualifications and facts.',
      ja: 'ガイド認証・編集局確認のバッジは、編集局が資格と事実を確認した後にのみ付与します。',
      zh: '导游认证·编辑部核实徽章只在编辑部核实资格与事实后授予。'
    },
    fRegion: { ko: '지역 (국가 · 도시)', en: 'Region (country · city)', ja: '地域（国・都市）', zh: '地区（国家·城市）' },
    phRegion: { ko: '예: 일본 오사카 / 강원 평창', en: 'e.g. Osaka, Japan / Pyeongchang, Korea', ja: '例：日本・大阪／江原・平昌', zh: '例如：日本大阪／江原平昌' },
    fCat: { ko: '상황 태그', en: 'Situation tag', ja: '状況タグ', zh: '状况标签' },
    fTitle: { ko: '제목', en: 'Headline', ja: '見出し', zh: '标题' },
    phTitle: { ko: '예: 간사이공항 입국심사 대기 약 40분', en: 'e.g. About 40 minutes queuing at Kansai Airport immigration', ja: '例：関西空港の入国審査待ち約40分', zh: '例如：关西机场入境审查排队约40分钟' },
    fBody: { ko: '내용', en: 'Details', ja: '内容', zh: '内容' },
    phBody: {
      ko: '언제, 어디서, 무엇을 직접 보았는지 사실만 적어 주세요. 확인한 공식 발표가 있으면 함께 적어 주세요.',
      en: 'Tell us when, where and exactly what you saw. If you checked an official announcement, mention it too.',
      ja: 'いつ・どこで・何を直接見たのか、事実だけをお書きください。確認した公式発表があれば併せてご記入ください。',
      zh: '请写明何时、何地、亲眼看到了什么。若已查看官方发布，请一并注明。'
    },
    fName: { ko: '표시 이름 · 소속 (공개 표시용)', en: 'Display name · affiliation (shown publicly)', ja: '表示名・所属（公開表示用）', zh: '显示名称·所属（公开展示用）' },
    phName: { ko: '예: 여행자 김 / 현지 가이드 이', en: 'e.g. Kim, traveler / Lee, local guide', ja: '例：旅行者キム／現地ガイドイ', zh: '例如：旅行者金／当地导游李' },
    fContact: { ko: '연락처 (내부 확인용 · 비공개)', en: 'Contact (internal verification · never public)', ja: '連絡先（社内確認用・非公開）', zh: '联系方式（内部核实用·不公开）' },
    phContact: {
      ko: '이메일 또는 메신저 ID — 편집국 확인용이며 절대 공개되지 않습니다',
      en: 'Email or messenger ID — for newsroom verification only, never made public',
      ja: 'メールまたはメッセンジャーID — 編集局の確認用で、決して公開されません',
      zh: '电子邮箱或即时通讯ID——仅供编辑部核实，绝不公开'
    },
    privacy: {
      ko: '연락처는 편집국 내부 확인용으로만 저장되며 공개 화면에 노출되지 않습니다. 여권번호·승인 QR 원본 등 민감한 개인정보는 적지 마세요.',
      en: 'Your contact is stored only for internal newsroom verification and is never shown publicly. Do not include sensitive personal data such as passport numbers or original approval QR codes.',
      ja: '連絡先は編集局の内部確認用にのみ保存され、公開画面には表示されません。パスポート番号・承認QRの原本など機密性の高い個人情報は書かないでください。',
      zh: '联系方式仅保存用于编辑部内部核实，不会出现在公开页面。请勿填写护照号码、批准二维码原件等敏感个人信息。'
    },

    /* ------------------------------------------------ 1차 자동 예비 검수 */
    preTitle: { ko: '1차 자동 예비 검수', en: 'First-stage automatic pre-check', ja: '一次自動予備チェック', zh: '第一道自动预检' },
    preStateSpam: { ko: '광고·스팸 의심', en: 'Possible spam/ad', ja: '広告・スパムの疑い', zh: '疑似广告·垃圾信息' },
    preIdle: { ko: '입력하면 1차 자동 예비 검수가 실시간으로 실행됩니다. (금지어·스팸·외부 링크·고위험 키워드·중복)', en: 'Start typing and the first-stage automatic pre-check runs in real time. (abuse, spam, external links, high-risk keywords, duplicates)', ja: '入力すると一次自動予備チェックがリアルタイムで実行されます。（禁止語・スパム・外部リンク・高リスクキーワード・重複）', zh: '输入后第一道自动预检将实时运行。（违禁词·垃圾信息·外部链接·高风险关键词·重复）' },
    prePass: { ko: '✅ 1차 자동 예비 검수 통과 — 정상. 접수 후에도 편집국 2차 사람 승인이 있어야 게시됩니다.', en: '✅ First-stage automatic pre-check passed — normal. Even after submission, a human editor must approve before it is published.', ja: '✅ 一次自動予備チェック通過 — 正常。送信後も編集局の担当者による承認が必要です。', zh: '✅ 第一道自动预检通过——正常。提交后仍须编辑部人工批准才会发布。' },
    preHigh: { ko: '🔴 고위험 키워드 감지 — 편집국이 외교부 해외안전여행 경보 및 공식 발표를 직접 확인한 뒤 승인합니다', en: '🔴 High-risk keyword detected — the newsroom will verify official advisories such as the Ministry of Foreign Affairs travel alerts and official announcements before approving', ja: '🔴 高リスクキーワードを検知 — 編集局が外交部の海外安全旅行警報および公式発表を直接確認したうえで承認します', zh: '🔴 检测到高风险关键词——编辑部将直接核实外交部海外安全旅行警报及官方发布后再批准' },
    preHighTerms: { ko: '감지 키워드: {terms}', en: 'Detected keywords: {terms}', ja: '検知キーワード：{terms}', zh: '检测到的关键词：{terms}' },
    preDup: { ko: '🟡 중복 의심 — 비슷한 내용의 최근 제보가 있습니다. 같은 내용이면 새로 보내지 않아도 됩니다.', en: '🟡 Possible duplicate — a recent report has similar content. If it is the same, you do not need to resend it.', ja: '🟡 重複の疑い — 似た内容の最近の投稿があります。同じ内容なら再送不要です。', zh: '🟡 疑似重复——最近有内容相近的爆料。若内容相同，无需再次发送。' },
    preUrl: { ko: '⛔ 외부 링크(URL) 감지 — 외부 링크는 제보에 넣을 수 없습니다 (외부 이탈 0%). 출처는 기관명·발표명으로 적어 주세요.', en: '⛔ External link (URL) detected — links cannot be included in a report (zero external redirects). Name the organisation or announcement instead.', ja: '⛔ 外部リンク（URL）を検知 — 外部リンクは投稿に含められません（外部離脱0%）。出典は機関名・発表名でお書きください。', zh: '⛔ 检测到外部链接（URL）——爆料中不能包含外部链接（外部跳转0%）。请用机构名·发布名称写出来源。' },
    preProfanity: { ko: '⛔ 금지어(욕설) 감지 — 표현을 정리해 주세요.', en: '⛔ Abusive language detected — please rephrase.', ja: '⛔ 禁止語（暴言）を検知 — 表現を整えてください。', zh: '⛔ 检测到违禁词（辱骂）——请调整措辞。' },
    preSpam: { ko: '🟡 광고·스팸 의심 표현이 있습니다. 편집국이 확인합니다.', en: '🟡 Appears to contain advertising or spam. The newsroom will check it.', ja: '🟡 広告・スパムの疑いがある表現があります。編集局が確認します。', zh: '🟡 含有疑似广告·垃圾信息，编辑部会核实。' },
    preFooter: { ko: '1차 자동 예비 검수 결과 · 자동 게시 없음 (편집국 2차 사람 승인 후 게시)', en: 'First-stage automatic pre-check · no auto-publishing (published only after human newsroom approval)', ja: '一次自動予備チェック結果・自動掲載なし（編集局の担当者承認後に掲載）', zh: '第一道自动预检结果 · 无自动发布（编辑部人工批准后发布）' },
    preStateOk: { ko: '정상', en: 'Normal', ja: '正常', zh: '正常' },
    preStateHigh: { ko: '🔴 고위험 확인 필요', en: '🔴 High-risk check needed', ja: '🔴 高リスク確認が必要', zh: '🔴 需核实高风险' },
    preStateDup: { ko: '중복 의심', en: 'Possible duplicate', ja: '重複の疑い', zh: '疑似重复' },
    preStateUrl: { ko: '외부 URL 감지', en: 'External URL detected', ja: '外部URL検知', zh: '检测到外部URL' },
    preStateBlock: { ko: '⛔ 제출 불가', en: '⛔ Cannot submit', ja: '⛔ 送信不可', zh: '⛔ 无法提交' },

    agree: { ko: '[필수] 직접 확인한 사실만 제보하며, 편집국 2차 사람 승인 후에만 게시되는 것에 동의합니다', en: '[Required] I confirm this is what I directly verified, and I agree it is published only after a human newsroom approval', ja: '［必須］直接確認した事実のみを投稿し、編集局の担当者による承認後にのみ掲載されることに同意します', zh: '[必需] 我确认只提交亲自核实的事实，并同意仅在编辑部人工批准后才发布' },
    submit: { ko: '현장 리포트 제보하기', en: 'Submit field report', ja: '現地レポートを投稿する', zh: '提交现场报告' },
    sending: { ko: '접수 중…', en: 'Sending…', ja: '送信中…', zh: '提交中…' },
    reset: { ko: '입력 지우기', en: 'Clear', ja: '入力クリア', zh: '清空' },

    errRegion: { ko: '지역(국가·도시)을 2자 이상 입력해 주세요.', en: 'Enter a region (country · city) of at least 2 characters.', ja: '地域（国・都市）を2文字以上入力してください。', zh: '地区（国家·城市）请至少输入2个字。' },
    errTitle: { ko: '제목을 2자 이상 입력해 주세요.', en: 'Enter a headline of at least 2 characters.', ja: '見出しを2文字以上入力してください。', zh: '标题请至少输入2个字。' },
    errBody: { ko: '내용을 10자 이상 입력해 주세요.', en: 'Enter details of at least 10 characters.', ja: '内容を10文字以上入力してください。', zh: '内容请至少输入10个字。' },
    errName: { ko: '표시 이름을 입력해 주세요.', en: 'Enter a display name.', ja: '表示名を入力してください。', zh: '请输入显示名称。' },
    errContact: { ko: '연락처를 2자 이상 입력해 주세요.', en: 'Enter a contact of at least 2 characters.', ja: '連絡先を2文字以上入力してください。', zh: '请至少输入2个字的联系方式。' },
    errAgree: { ko: '사실 확인·2차 승인 안내 동의에 체크해 주세요.', en: 'Please tick the confirmation and approval consent.', ja: '事実確認・承認に関する同意にチェックを入れてください。', zh: '请勾选事实确认与批准同意。' },
    errUrl: { ko: '외부 링크(URL)가 있어 제출할 수 없습니다. 링크를 지우고 기관명·발표명으로 적어 주세요.', en: 'Cannot submit: the report contains an external link (URL). Remove it and name the organisation or announcement instead.', ja: '外部リンク（URL）があるため送信できません。リンクを消して機関名・発表名でお書きください。', zh: '含有外部链接（URL），无法提交。请删除链接并用机构名·发布名称写明。' },
    errProfanity: { ko: '금지어(욕설)가 있어 제출할 수 없습니다. 표현을 정리해 주세요.', en: 'Cannot submit: abusive language was detected. Please rephrase.', ja: '禁止語（暴言）があるため送信できません。表現を整えてください。', zh: '含有违禁词（辱骂），无法提交。请调整措辞。' },
    errSubmit: { ko: '접수하지 못했습니다. 잠시 후 다시 시도해 주세요. (문의 070-7547-5947)', en: 'Could not submit. Please try again shortly. (Enquiries 070-7547-5947)', ja: '受け付けできませんでした。しばらくして再度お試しください。（お問い合わせ 070-7547-5947）', zh: '未能提交。请稍后重试。（咨询 070-7547-5947）' },
    errNotReady: { ko: '지금은 제보 접수 서버가 준비 중입니다 — 접수되지 않았습니다. 입력하신 내용은 전송되지 않았습니다. 잠시 후 다시 시도해 주세요.', en: 'The report submission server is being prepared — your report was NOT received and nothing was sent. Please try again shortly.', ja: '現在、投稿受付サーバーを準備中です — 受け付けられていません。入力内容は送信されていません。しばらくして再度お試しください。', zh: '目前爆料接收服务器正在准备中——未收到提交，您输入的内容没有被发送。请稍后重试。' },

    doneT: { ko: '접수 완료 — 편집국 2차 사람 검수·승인 후 게시됩니다', en: 'Received — published only after the newsroom\'s human review and approval', ja: '受付完了 — 編集局の担当者による確認・承認後に掲載されます', zh: '已接收——编辑部人工审核并批准后才会发布' },
    doneB: {
      ko: '자동 게시되지 않음 — 편집국 사람이 승인 버튼을 누르기 전에는 공개 화면(/news/)에 노출되지 않습니다. 확인이 필요하면 편집국에서 연락드립니다.',
      en: 'Not auto-published — nothing appears on the public page (/news/) until a human editor presses Approve. The newsroom will contact you if verification is needed.',
      ja: '自動掲載されません — 編集局の担当者が承認ボタンを押すまで、公開画面（/news/）には表示されません。確認が必要な場合は編集局よりご連絡します。',
      zh: '不会自动发布——在编辑部人员按下批准按钮之前，不会出现在公开页面（/news/）。如需核实，编辑部会与您联系。'
    },
    doneAgain: { ko: '다른 제보 보내기', en: 'Send another report', ja: '別の投稿を送る', zh: '再发一条爆料' },
    donePre: { ko: '1차 자동 예비 검수 결과', en: 'First-stage automatic pre-check result', ja: '一次自動予備チェック結果', zh: '第一道自动预检结果' },

    note: {
      ko: '※ 모든 제보는 접수 상태(pending)로 저장되며, 편집국 2차 사람 승인(approved) 전에는 공개되지 않습니다. 고위험 키워드 감지 건은 외교부 해외안전여행 경보·공식 발표를 확인한 뒤 승인합니다. 가짜·미확인 정보는 게시되지 않습니다.',
      en: 'Note: every report is stored as pending and is not public until a human editor approves it (approved). High-risk reports are approved only after official advisories such as the Ministry of Foreign Affairs travel alerts and official announcements are checked. False or unverified information is not published.',
      ja: '※ すべての投稿は受付状態（pending）で保存され、編集局の担当者が承認（approved）するまで公開されません。高リスクキーワードを検知した投稿は、外交部の海外安全旅行警報・公式発表を確認したうえで承認します。虚偽・未確認の情報は掲載されません。',
      zh: '※ 所有爆料均以待审状态（pending）保存，在编辑部人员批准（approved）前不会公开。检测到高风险关键词的爆料，须核实外交部海外安全旅行警报及官方发布后再批准。虚假·未经核实的信息不会发布。'
    },

    /* ------------------------------------------------ 메인 페이지 진입 밴드 */
    bandKick: { ko: '실시간 현지상황', en: 'Live local conditions', ja: 'リアルタイム現地状況', zh: '实时当地状况' },
    bandTitle: { ko: '현장 리포트 — 1분 제보', en: 'Field reports — one-minute tip', ja: '現地レポート — 1分投稿', zh: '现场报告 —— 1分钟爆料' },
    bandSub: {
      ko: '여행지의 항공·날씨·치안·혼잡 소식을 1분 제보. 1차 자동 예비 검수 + 편집국 2차 사람 승인 후에만 게시 (자동 게시 없음).',
      en: 'Share airport, weather, safety or crowd news from the ground in one minute. Published only after an automatic pre-check plus human newsroom approval (no auto-publishing).',
      ja: '旅先の航空・天気・治安・混雑の情報を1分で投稿。自動の一次予備チェックと編集局の担当者承認後にのみ掲載（自動掲載なし）。',
      zh: '用1分钟分享旅行地的航空·天气·治安·拥挤消息。仅在自动预检与编辑部人工批准后才发布（无自动发布）。'
    },
    bandBtn: { ko: '현장 리포트 보기 · 제보하기', en: 'View · send a field report', ja: '現地レポートを見る・投稿する', zh: '查看·提交现场报告' }
  };

  function pickLang(o, lang) {
    if (!o) return '';
    return o[lang] || o.ko || o.en || '';
  }
  function L(key, vars, lang) {
    var o = D[key];
    var s = o ? (o[lang] || o.ko || '') : key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(vars[k]); });
    return s;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function catLabel(cat, lang) {
    var k = 'cat_' + cat;
    return D[k] ? pickLang(D[k], lang) : cat;
  }
  function trustLabel(type, lang) {
    var k = 'trust_' + type;
    return D[k] ? pickLang(D[k], lang) : type;
  }
  function fmtDate(iso, lang) {
    var d = new Date(iso);
    if (isNaN(d)) return '';
    try {
      return new Intl.DateTimeFormat(LOCALE[lang] || 'ko-KR', { year: 'numeric', month: 'short', day: 'numeric' }).format(d);
    } catch (e) {
      var p = function (n) { return (n < 10 ? '0' : '') + n; };
      return d.getFullYear() + '.' + p(d.getMonth() + 1) + '.' + p(d.getDate());
    }
  }

  /* =========================================================================
     1차 자동 예비 검수 (클라이언트) — 순수 함수 (테스트용으로 window 에도 공개)
     ========================================================================= */
  var HIGH_TERMS = ['전쟁', '폭격', '테러', '지진', '사망', '폭동', '계엄', '통제', '폭발', '참사', '대피', '해일', '쓰나미', '전염병',
    'war', 'bomb', 'terror', 'earthquake', 'tsunami', 'riot', 'martial law', 'evacuat'];
  var PROF_KO = ['씨발', '시발', 'ㅅㅂ', '개새끼', '병신', '좆', '엿먹어', '꺼져', '미친놈', '미친년', '썅'];
  var PROF_EN_RE = /\b(fuck|fucking|shit|bitch|asshole|bastard|dickhead)\b/i;
  var SPAM_KO = ['텔레그램', '수익 보장', '고수익', '대출 상담', '도박', '카지노', '비아그라', '광고 문의', '제휴 문의', '선착순 모집', '유료 광고', '입금 후'];
  var URL_RE = /(https?:\/\/|www\.|\b[a-z0-9][a-z0-9-]*\.(?:com|net|org|co|kr|io|me|ly|gl|app|shop|info|biz|xyz|ru|cn|jp|tw|uk|de|fr|vn|th|id|my|ph)\b)/i;

  function normText(s) {
    return String(s || '').toLowerCase().replace(/[\s.,!?~'"“”‘’()\[\]{}<>\/\\:;\-_·•…|]/g, '');
  }
  function bigrams(s) {
    var m = {}, n = 0, i;
    for (i = 0; i < s.length - 1; i++) {
      var g = s.substr(i, 2);
      m[g] = (m[g] || 0) + 1; n++;
    }
    return { m: m, n: n };
  }
  function dice(a, b) {
    if (!a || !b) return 0;
    if (a === b) return 1;
    var A = bigrams(a), B = bigrams(b), inter = 0, k;
    for (k in A.m) if (B.m[k]) inter += Math.min(A.m[k], B.m[k]);
    var total = A.n + B.n;
    return total ? (2 * inter / total) : 0;
  }
  function loadRecent() {
    try {
      var a = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
      return Array.isArray(a) ? a : [];
    } catch (e) { return []; }
  }
  function saveRecent(title, body) {
    try {
      var a = loadRecent();
      a.unshift({ t: String(title || '').slice(0, 140), b: String(body || '').slice(0, 600), at: Date.now() });
      localStorage.setItem(RECENT_KEY, JSON.stringify(a.slice(0, 20)));
    } catch (e) { /* private mode */ }
  }

  var liveCache = { status: 'idle', items: [], at: 0, error: '' };
  var activeLang = 'ko';

  function findDuplicate(title, body) {
    var nt = normText(title), nb = normText(body);
    if (nt.length < 2 && nb.length < 10) return { dup: false, of: null };
    var rows = [];
    loadRecent().forEach(function (r) { rows.push({ t: r.t, b: r.b, src: 'recent' }); });
    (liveCache.items || []).forEach(function (r) { rows.push({ t: r.title, b: r.body, src: 'approved:' + r.id }); });
    for (var i = 0; i < rows.length; i++) {
      var ct = normText(rows[i].t), cb = normText(rows[i].b);
      if (nt.length >= 2 && ct && ct === nt) return { dup: true, of: rows[i].src };
      if (nb.length >= 16 && cb && cb === nb) return { dup: true, of: rows[i].src };
      if (nb.length >= 24 && cb && dice(nb, cb) >= 0.72) return { dup: true, of: rows[i].src };
    }
    return { dup: false, of: null };
  }

  function precheck(input) {
    var title = String(input && input.title || ''), body = String(input && input.body || '');
    var region = String(input && input.region || ''), name = String(input && input.name || '');
    var text = [title, body, region, name].join('\n');
    var low = text.toLowerCase();
    var compact = low.replace(/\s+/g, '');

    var external_url = URL_RE.test(text) || text.indexOf('://') >= 0;
    var profanity = PROF_EN_RE.test(text) || PROF_KO.some(function (w) { return compact.indexOf(w) >= 0 || low.indexOf(w) >= 0; });
    var spam = SPAM_KO.some(function (w) { return low.indexOf(w) >= 0; }) ||
      /(?:^|\D)01[016789][-.\s]?\d{3,4}[-.\s]?\d{4}(?:\D|$)/.test(text) ||
      /(.)\1{9,}/.test(text);
    var terms = [];
    HIGH_TERMS.forEach(function (w) { if (low.indexOf(w) >= 0) terms.push(w); });
    var high_risk = terms.length > 0;
    var dup = findDuplicate(title, body);

    var flags = {
      v: 1,
      profanity: profanity,
      spam: spam,
      external_url: external_url,
      high_risk: high_risk,
      high_risk_terms: terms,
      duplicate: dup.dup,
      duplicate_of: dup.of,
      checked_at: new Date().toISOString()
    };
    return {
      flags: flags,
      risk_level: high_risk ? 'high' : 'normal',
      blocking: external_url || profanity,
      block: external_url ? 'url' : (profanity ? 'profanity' : ''),
      high_risk: high_risk,
      duplicate: dup.dup,
      spam: spam
    };
  }

  function stateOf(res) {
    if (!res || res.idle) return 'idle';
    if (res.blocking) return 'block';
    if (res.high_risk) return 'high';
    if (res.duplicate) return 'dup';
    if (res.spam) return 'spam';
    return 'pass';
  }

  function precheckBoxHTML(res, lang) {
    var st = stateOf(res);
    var rows = [];
    if (st === 'idle') {
      rows.push('<p class="fr-pre-msg">' + esc(L('preIdle', null, lang)) + '</p>');
    } else {
      if (res.flags.external_url) rows.push('<p class="fr-pre-msg fr-pre-msg--bad">' + esc(L('preUrl', null, lang)) + '</p>');
      if (res.flags.profanity) rows.push('<p class="fr-pre-msg fr-pre-msg--bad">' + esc(L('preProfanity', null, lang)) + '</p>');
      if (res.high_risk) {
        rows.push('<p class="fr-pre-msg fr-pre-msg--high"><b>' + esc(L('preHigh', null, lang)) + '</b></p>');
        rows.push('<p class="fr-pre-terms">' + esc(L('preHighTerms', { terms: res.flags.high_risk_terms.join(', ') }, lang)) + '</p>');
      }
      if (res.duplicate) rows.push('<p class="fr-pre-msg fr-pre-msg--warn">' + esc(L('preDup', null, lang)) + '</p>');
      if (res.spam) rows.push('<p class="fr-pre-msg fr-pre-msg--warn">' + esc(L('preSpam', null, lang)) + '</p>');
      if (st === 'pass') rows.push('<p class="fr-pre-msg fr-pre-msg--ok">' + esc(L('prePass', null, lang)) + '</p>');
    }
    return '<div class="fr-pre-hd"><span class="fr-pre-title">' + esc(L('preTitle', null, lang)) + '</span>' + badgeHTML(st, res, lang) + '</div>' +
      rows.join('') +
      '<p class="fr-pre-foot">' + esc(L('preFooter', null, lang)) + '</p>';
  }

  function badgeHTML(st, res, lang) {
    if (st === 'idle') return '';
    if (st === 'block') return '<span class="fr-badge fr-badge--danger">' + esc(L('preStateBlock', null, lang)) + '</span>';
    if (st === 'high') return '<span class="fr-badge fr-badge--high">' + esc(L('preStateHigh', null, lang)) + '</span>';
    if (st === 'dup') return '<span class="fr-badge fr-badge--warn">' + esc(L('preStateDup', null, lang)) + '</span>';
    if (st === 'spam') return '<span class="fr-badge fr-badge--warn">' + esc(L('preStateSpam', null, lang)) + '</span>';
    return '<span class="fr-badge fr-badge--ok">' + esc(L('preStateOk', null, lang)) + '</span>';
  }

  /* =========================================================================
     마크업
     ========================================================================= */
  function bandHTML(lang) {
    lang = lang || 'ko';
    return '<div class="fr-band-in">' +
      '<div class="fr-band-tx">' +
        '<span class="fr-band-kick">' + esc(L('bandKick', null, lang)) + '</span>' +
        '<strong>' + esc(L('bandTitle', null, lang)) + '</strong>' +
        '<p>' + esc(L('bandSub', null, lang)) + '</p>' +
      '</div>' +
      '<button type="button" class="fr-band-btn" data-hub="reports">' + esc(L('bandBtn', null, lang)) + ' <span aria-hidden="true">→</span></button>' +
      '</div>';
  }

  function html(lang) {
    lang = lang || 'ko';
    var cats = CATS.map(function (c, i) {
      return '<button type="button" class="fr-cat' + (i === 0 ? ' on' : '') + '" data-fr-cat="' + c + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '">' + esc(catLabel(c, lang)) + '</button>';
    }).join('');
    var legend = [
      ['desk', 'trust_desk'], ['guide', 'trust_guide'], ['traveler', 'trust_traveler']
    ].map(function (x) { return '<span class="hb hb--trust hb--trust-' + x[0] + '">' + esc(L(x[1], null, lang)) + '</span>'; }).join('');
    var catBadges = CATS.map(function (c) { return '<span class="hb hb--fr-cat hb--fr-' + c + '">' + esc(catLabel(c, lang)) + '</span>'; }).join('');

    return '' +
      '<section class="fr-wrap" id="fieldReports">' +
        '<div class="hub-head">' +
          '<span class="hub-kicker">' + esc(L('kicker', null, lang)) + '</span>' +
          '<h2 class="hub-title">' + esc(L('title', null, lang)) + '</h2>' +
          '<p class="hub-sub">' + esc(L('sub', null, lang)) + '</p>' +
        '</div>' +

        '<div class="fr-steps" role="note">' +
          '<div class="fr-step">' +
            '<span class="fr-step-n" aria-hidden="true">1</span>' +
            '<div><b>' + esc(L('step1T', null, lang)) + '</b><p>' + esc(L('step1B', null, lang)) + '</p></div>' +
          '</div>' +
          '<div class="fr-step fr-step--safe">' +
            '<span class="fr-step-n" aria-hidden="true">2</span>' +
            '<div><b>' + esc(L('step2T', null, lang)) + '</b><p>' + esc(L('step2B', null, lang)) + '</p></div>' +
          '</div>' +
        '</div>' +

        '<div class="fr-legend">' +
          '<div class="fr-legend-row"><span class="fr-legend-h">' + esc(L('trustH', null, lang)) + '</span><span class="fr-legend-badges">' + legend + '</span></div>' +
          '<p class="fr-legend-note">' + esc(L('trustNote', null, lang)) + '</p>' +
          '<div class="fr-legend-row"><span class="fr-legend-h">' + esc(L('catH', null, lang)) + '</span><span class="fr-legend-badges">' + catBadges + '</span></div>' +
        '</div>' +

        '<section class="fr-live" aria-labelledby="frLiveTitle">' +
          '<div class="fr-sec-hd">' +
            '<h3 class="hu-sec-h" id="frLiveTitle">' + esc(L('liveT', null, lang)) + '</h3>' +
            '<span class="fr-live-count" id="frLiveCount"></span>' +
            '<button type="button" class="fr-refresh" id="frRefresh" aria-label="' + esc(L('liveRefreshAria', null, lang)) + '">↻ ' + esc(L('liveRefresh', null, lang)) + '</button>' +
          '</div>' +
          '<div class="fr-live-list" id="frLive" aria-live="polite"><p class="fr-live-msg">' + esc(L('liveLoading', null, lang)) + '</p></div>' +
        '</section>' +

        '<section class="fr-form-wrap" aria-labelledby="frFormTitle">' +
          '<div class="fr-form-hd">' +
            '<h3 class="hu-sec-h" id="frFormTitle">' + esc(L('formT', null, lang)) + '</h3>' +
            '<span class="fr-auto-badge">' + esc(L('autoBadge', null, lang)) + '</span>' +
          '</div>' +
          '<p class="fr-form-sub">' + esc(L('formSub', null, lang)) + '</p>' +
          '<div class="fr-done" id="frDone" hidden></div>' +
          '<form class="ed-form fr-form" id="frForm" novalidate>' +
            '<div class="field-row">' +
              '<div class="field"><label for="frType">' + esc(L('fType', null, lang)) + '</label>' +
                '<select id="frType" name="reporter_type">' +
                  '<option value="traveler">' + esc(L('type_traveler', null, lang)) + '</option>' +
                  '<option value="guide">' + esc(L('type_guide', null, lang)) + '</option>' +
                '</select>' +
                '<p class="fr-hint">' + esc(L('typeNote', null, lang)) + '</p>' +
              '</div>' +
              '<div class="field"><label for="frRegion">' + esc(L('fRegion', null, lang)) + '</label>' +
                '<input id="frRegion" name="region" type="text" maxlength="80" autocomplete="off" placeholder="' + esc(L('phRegion', null, lang)) + '">' +
              '</div>' +
            '</div>' +
            '<div class="field">' +
              '<label id="frCatLbl">' + esc(L('fCat', null, lang)) + '</label>' +
              '<div class="fr-cats" role="group" aria-labelledby="frCatLbl">' + cats + '</div>' +
              '<input type="hidden" id="frCategory" name="category" value="flight">' +
            '</div>' +
            '<div class="field"><label for="frTitle">' + esc(L('fTitle', null, lang)) + '</label>' +
              '<input id="frTitle" name="title" type="text" maxlength="120" autocomplete="off" placeholder="' + esc(L('phTitle', null, lang)) + '">' +
            '</div>' +
            '<div class="field"><label for="frBody">' + esc(L('fBody', null, lang)) + '</label>' +
              '<textarea id="frBody" name="body" rows="5" maxlength="2000" placeholder="' + esc(L('phBody', null, lang)) + '"></textarea>' +
            '</div>' +
            '<div class="field-row">' +
              '<div class="field"><label for="frName">' + esc(L('fName', null, lang)) + '</label>' +
                '<input id="frName" name="reporter_name" type="text" maxlength="40" autocomplete="off" placeholder="' + esc(L('phName', null, lang)) + '">' +
              '</div>' +
              '<div class="field"><label for="frContact">' + esc(L('fContact', null, lang)) + '</label>' +
                '<input id="frContact" name="contact_private" type="text" maxlength="200" autocomplete="off" placeholder="' + esc(L('phContact', null, lang)) + '">' +
              '</div>' +
            '</div>' +
            '<p class="fr-privacy">' + esc(L('privacy', null, lang)) + '</p>' +
            '<div class="fr-precheck" id="frPrecheck" role="status" aria-live="polite" data-fr-precheck-state="idle">' + precheckBoxHTML({ idle: true }, lang) + '</div>' +
            '<label class="ag-ck fr-agree" for="frAgree"><input type="checkbox" id="frAgree" name="agree"><span class="ag-tx">' + esc(L('agree', null, lang)) + '</span></label>' +
            '<p class="ed-error" id="frError" role="alert" hidden></p>' +
            '<div class="ed-actions fr-actions">' +
              '<button type="submit" class="btn-primary" id="frSubmit">' + esc(L('submit', null, lang)) + '</button>' +
              '<button type="button" class="btn-ghost" id="frReset">' + esc(L('reset', null, lang)) + '</button>' +
            '</div>' +
          '</form>' +
        '</section>' +

        '<div class="hub-note">' + esc(L('note', null, lang)) + '</div>' +
      '</section>';
  }

  function liveCardHTML(r, lang) {
    var cat = CATS.indexOf(r.category) >= 0 ? r.category : 'tip';
    var type = TYPES.indexOf(r.reporter_type) >= 0 ? r.reporter_type : 'traveler';
    var d = fmtDate(r.approved_at || r.created_at, lang);
    var body = esc(r.body || '').replace(/\n/g, '<br>');
    return '<article class="fr-item">' +
      '<div class="fr-item-top">' +
        '<span class="hb hb--fr-cat hb--fr-' + cat + '">' + esc(catLabel(cat, lang)) + '</span>' +
        '<span class="hb hb--trust hb--trust-' + type + '">' + esc(trustLabel(type, lang)) + '</span>' +
        '<span class="fr-item-region">' + esc(r.region || '') + '</span>' +
        '<time class="fr-item-date" datetime="' + esc(r.approved_at || r.created_at || '') + '">' + esc(d) + '</time>' +
      '</div>' +
      '<h4 class="fr-item-title">' + esc(r.title || '') + '</h4>' +
      '<p class="fr-item-body">' + body + '</p>' +
      '<p class="fr-item-by">' + esc(r.reporter_name || '') + '</p>' +
      '</article>';
  }

  function paintLive(lang) {
    var box = document.getElementById('frLive');
    if (!box) return;
    lang = lang || activeLang || 'ko';
    var cnt = document.getElementById('frLiveCount');
    if (liveCache.status === 'idle' || liveCache.status === 'loading') {
      box.innerHTML = '<p class="fr-live-msg">' + esc(L('liveLoading', null, lang)) + '</p>';
      if (cnt) cnt.textContent = '';
      return;
    }
    if (liveCache.status === 'error') {
      box.innerHTML = '<p class="fr-live-msg fr-live-msg--off">' + esc(L('liveOffline', null, lang)) + '</p>';
      if (cnt) cnt.textContent = '';
      return;
    }
    var items = liveCache.items || [];
    if (!items.length) {
      box.innerHTML = '<p class="fr-live-msg fr-live-msg--empty">' + esc(L('liveEmpty', null, lang)) + '</p>';
      if (cnt) cnt.textContent = L('liveCount', { n: 0 }, lang);
      return;
    }
    box.innerHTML = items.map(function (r) { return liveCardHTML(r, lang); }).join('');
    if (cnt) cnt.textContent = L('liveCount', { n: items.length }, lang);
  }

  /* Supabase REST 요청 — Web Worker 로 보내 준비 상태(미생성 테이블)에서도 페이지 콘솔에
     네트워크 404 가 오류로 찍히지 않게 합니다. Worker/Blob 불가 환경은 일반 fetch 로 폴백. */
  var SB_WORKER_SRC = "onmessage=function(e){var d=e.data||{};var init={method:d.method||'GET',headers:d.headers||{}};if(d.body!=null)init.body=d.body;fetch(d.url,init).then(function(r){return r.text().then(function(t){postMessage({ok:r.ok,status:r.status,text:t});});}).catch(function(err){postMessage({ok:false,status:0,text:'',error:String(err&&err.message||err)});});};";
  function sbRequest(path, opt) {
    opt = opt || {};
    var url = SB.url + '/rest/v1/' + path;
    var headers = { 'apikey': SB.key, 'Authorization': 'Bearer ' + SB.key };
    if (opt.body != null) headers['Content-Type'] = 'application/json';
    if (opt.prefer) headers['Prefer'] = opt.prefer;
    var method = opt.method || 'GET';
    var body = opt.body != null ? JSON.stringify(opt.body) : null;
    function viaFetch() {
      var init = { method: method, headers: headers, cache: 'no-store' };
      if (body != null) init.body = body;
      return fetch(url, init).then(function (r) {
        return r.text().then(function (tx) { return { ok: r.ok, status: r.status, text: tx }; });
      });
    }
    if (typeof Worker === 'function' && typeof Blob === 'function' && window.URL && URL.createObjectURL) {
      return new Promise(function (resolve) {
        var w = null, done = false;
        function finish(res) { if (done) return; done = true; try { if (w) w.terminate(); } catch (e) {} resolve(res); }
        try {
          w = new Worker(URL.createObjectURL(new Blob([SB_WORKER_SRC], { type: 'text/javascript' })));
          w.onmessage = function (ev) {
            var d = ev.data || {};
            if (d.error) { finish({ ok: false, status: 0, text: '', error: d.error }); return; }
            finish(d);
          };
          w.onerror = function () {
            viaFetch().then(finish, function (er) { finish({ ok: false, status: 0, text: '', error: String(er && er.message || er) }); });
          };
          w.postMessage({ url: url, method: method, headers: headers, body: body });
          setTimeout(function () { if (!done) finish({ ok: false, status: 0, text: '', error: 'timeout' }); }, 12000);
        } catch (e) {
          viaFetch().then(finish, function (er) { finish({ ok: false, status: 0, text: '', error: String(er && er.message || er) }); });
        }
      });
    }
    return viaFetch();
  }

  function fetchLive(lang) {
    liveCache.status = 'loading';
    paintLive(lang);
    var path = VIEW +
      '?select=id,created_at,approved_at,region,category,title,body,reporter_name,reporter_type,risk_level' +
      '&status=eq.approved&order=approved_at.desc&limit=30';
    try {
      sbRequest(path, { method: 'GET' })
        .then(function (res) {
          if (!res.ok) { var e1 = new Error('http ' + res.status); e1.status = res.status; e1.body = res.text; throw e1; }
          var rows = [];
          try { rows = res.text ? JSON.parse(res.text) : []; } catch (eP) { rows = []; }
          liveCache.items = Array.isArray(rows) ? rows : [];
          liveCache.status = 'ok'; liveCache.at = Date.now(); liveCache.error = '';
          paintLive(activeLang);
        })
        .catch(function (e) {
          liveCache.status = 'error'; liveCache.error = String(e && e.message || e); liveCache.at = Date.now();
          paintLive(activeLang);
        });
    } catch (e) {
      liveCache.status = 'error'; liveCache.error = String(e && e.message || e); liveCache.at = Date.now();
      paintLive(lang);
    }
  }

  /* =========================================================================
     mount — 폼 이벤트 · 실시간 1차 예비 검수 · 접수
     ========================================================================= */
  function mount(root, lang) {
    root = root || document;
    lang = lang || 'ko';
    activeLang = lang;
    var form = root.querySelector('#frForm');
    if (!form) return;

    var elType = form.querySelector('#frType');
    var elRegion = form.querySelector('#frRegion');
    var elTitle = form.querySelector('#frTitle');
    var elBody = form.querySelector('#frBody');
    var elName = form.querySelector('#frName');
    var elContact = form.querySelector('#frContact');
    var elAgree = form.querySelector('#frAgree');
    var elCat = form.querySelector('#frCategory');
    var elError = form.querySelector('#frError');
    var elPre = form.querySelector('#frPrecheck');
    var btnSubmit = form.querySelector('#frSubmit');
    var btnReset = form.querySelector('#frReset');
    var elDone = root.querySelector('#frDone');
    var btnRefresh = root.querySelector('#frRefresh');
    var curCat = 'flight';
    var busy = false;
    var preTimer = null;
    var lastPre = { idle: true };

    function curInput() {
      return {
        title: elTitle ? elTitle.value : '',
        body: elBody ? elBody.value : '',
        region: elRegion ? elRegion.value : '',
        name: elName ? elName.value : ''
      };
    }
    function paintPre(res) {
      lastPre = res;
      if (!elPre) return;
      elPre.innerHTML = precheckBoxHTML(res, lang);
      elPre.setAttribute('data-fr-precheck-state', stateOf(res));
      if (btnSubmit) {
        var blk = !!(res && res.blocking);
        btnSubmit.disabled = blk || busy;
        btnSubmit.setAttribute('aria-disabled', (blk || busy) ? 'true' : 'false');
      }
    }
    function runPre() {
      var inp = curInput();
      if (!String(inp.title || '').trim() && !String(inp.body || '').trim()) {
        paintPre({ idle: true });
        return lastPre;
      }
      var res = precheck(inp);
      paintPre(res);
      return res;
    }
    function schedulePre() {
      clearTimeout(preTimer);
      preTimer = setTimeout(runPre, 140);
    }
    function showErr(msg) {
      if (!elError) return;
      elError.textContent = msg;
      elError.hidden = !msg;
    }
    function resetForm(keepDone) {
      try { form.reset(); } catch (e) { /* ignore */ }
      curCat = 'flight';
      Array.prototype.forEach.call(form.querySelectorAll('[data-fr-cat]'), function (b) {
        var on = b.getAttribute('data-fr-cat') === curCat;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      if (elCat) elCat.value = curCat;
      paintPre({ idle: true });
      showErr('');
      if (!keepDone && elDone) { elDone.hidden = true; elDone.innerHTML = ''; }
      form.hidden = false;
      if (btnSubmit) { btnSubmit.textContent = L('submit', null, lang); }
    }

    /* 승인된 현장 리포트 — 캐시가 없거나 오래됐으면 불러오기 */
    paintLive(lang);
    if (liveCache.status === 'idle' || (Date.now() - liveCache.at > 60000)) fetchLive(lang);

    if (btnRefresh) btnRefresh.addEventListener('click', function () { fetchLive(lang); });

    form.addEventListener('click', function (e) {
      var cb = e.target.closest ? e.target.closest('[data-fr-cat]') : null;
      if (cb) {
        curCat = cb.getAttribute('data-fr-cat');
        if (CATS.indexOf(curCat) < 0) curCat = 'tip';
        if (elCat) elCat.value = curCat;
        Array.prototype.forEach.call(form.querySelectorAll('[data-fr-cat]'), function (b) {
          var on = b.getAttribute('data-fr-cat') === curCat;
          b.classList.toggle('on', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
      }
    });
    [elTitle, elBody, elRegion, elName].forEach(function (el) {
      if (el) el.addEventListener('input', schedulePre);
    });
    if (btnReset) btnReset.addEventListener('click', function () { resetForm(false); });

    if (elDone) {
      elDone.addEventListener('click', function (e) {
        var again = e.target.closest ? e.target.closest('[data-fr-again]') : null;
        if (again) resetForm(false);
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (busy) return;
      var region = String(elRegion.value || '').trim();
      var title = String(elTitle.value || '').trim();
      var body = String(elBody.value || '').trim();
      var name = String(elName.value || '').trim();
      var contact = String(elContact.value || '').trim();
      var type = elType.value === 'guide' ? 'guide' : 'traveler';
      var msg = '', focusEl = elRegion;
      if (region.length < 2) { msg = L('errRegion', null, lang); focusEl = elRegion; }
      else if (title.length < 2) { msg = L('errTitle', null, lang); focusEl = elTitle; }
      else if (body.length < 10) { msg = L('errBody', null, lang); focusEl = elBody; }
      else if (name.length < 1) { msg = L('errName', null, lang); focusEl = elName; }
      else if (contact.length < 2) { msg = L('errContact', null, lang); focusEl = elContact; }
      else if (!elAgree || !elAgree.checked) { msg = L('errAgree', null, lang); focusEl = elAgree; }
      if (msg) {
        showErr(msg);
        if (focusEl && focusEl.focus) focusEl.focus();
        return;
      }
      var res = runPre();
      if (res && res.blocking) {
        showErr(res.block === 'url' ? L('errUrl', null, lang) : L('errProfanity', null, lang));
        if (elTitle && elTitle.focus) elTitle.focus();
        return;
      }
      showErr('');
      busy = true;
      var oldLabel = btnSubmit ? btnSubmit.textContent : '';
      if (btnSubmit) { btnSubmit.disabled = true; btnSubmit.textContent = L('sending', null, lang); }

      var payload = {
        region: region,
        category: curCat,
        title: title,
        body: body,
        reporter_name: name,
        reporter_type: type,
        contact_private: contact,
        precheck_flags: res.flags,
        risk_level: res.risk_level,
        status: 'pending'
      };

      function fail(err) {
        busy = false;
        if (btnSubmit) { btnSubmit.disabled = false; btnSubmit.textContent = oldLabel || L('submit', null, lang); }
        var st = err && err.status;
        var raw = String(err && err.body || '');
        var notReady = st === 404 || st === 403 || /PGRST205|field_reports|permission denied/i.test(raw);
        showErr(L(notReady ? 'errNotReady' : 'errSubmit', null, lang));
      }

      try {
        sbRequest(TABLE, { method: 'POST', body: payload, prefer: 'return=minimal' }).then(function (r) {
          if (!r.ok) {
            var er = new Error('http ' + r.status);
            er.status = r.status; er.body = r.text;
            throw er;
          }
          /* 접수 성공 — status='pending' 으로만 저장되며 편집국 2차 사람 승인 전에는 게시되지 않음 */
          busy = false;
          saveRecent(title, body);
          form.hidden = true;
          if (elDone) {
            elDone.innerHTML = '<div class="ok-box">' +
                '<b>' + esc(L('doneT', null, lang)) + '</b>' +
                '<p>' + esc(L('doneB', null, lang)) + '</p>' +
                '<div class="fr-done-pre"><span>' + esc(L('donePre', null, lang)) + '</span>' +
                  '<span class="fr-badge ' + (res.high_risk ? 'fr-badge--high' : 'fr-badge--ok') + '">' + esc(res.high_risk ? L('preStateHigh', null, lang) : L('preStateOk', null, lang)) + '</span>' +
                  (res.duplicate ? '<span class="fr-badge fr-badge--warn">' + esc(L('preStateDup', null, lang)) + '</span>' : '') +
                  (res.spam ? '<span class="fr-badge fr-badge--warn">' + esc(L('preStateSpam', null, lang)) + '</span>' : '') +
                '</div>' +
              '</div>' +
              '<div class="ed-actions"><button type="button" class="btn-primary" data-fr-again="1">' + esc(L('doneAgain', null, lang)) + '</button></div>';
            elDone.hidden = false;
          }
          paintPre({ idle: true });
          resetForm(true);
          if (elDone) {
            form.hidden = true;
            try { elDone.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e2) { /* ignore */ }
          }
        }).catch(fail);
      } catch (e3) { fail(e3); }
    });
  }

  window.HLT_FIELD_REPORTS = {
    html: html,
    mount: mount,
    bandHTML: bandHTML,
    precheck: precheck,
    fetchLive: fetchLive,
    cache: liveCache,
    D: D
  };
})();
