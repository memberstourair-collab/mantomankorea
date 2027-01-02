/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: guide/guide.js
  Origin: MTM-ORIGIN-20261209-CAB98972 — https://mantomankorea.com/rights.html
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  Unauthorized reproduction, distribution or automated collection is prohibited.

  🎧 엠톡 가이드 — 실시간 투어 송수신기 (/guide/) · 2027-01-02 v210
  ----------------------------------------------------------------------------
  · 가이드 송신기 : 방(투어) 이름 · 지정/랜덤 방 코드(MTG-XXXX) · 새 방 만들기
                  · 로컬 SVG QR(https://mantomankorea.com/guide/?room=코드) · 링크 복사 · 공유 · 새 탭 수신기 테스트
                  · 🎤 마이크 방송(Web Speech Recognition ko-KR) · 빠른 멘트 4종 · 직접 입력 송출
                  · 🚨 긴급 집결 공지 송출/해제 · 최근 송출 기록 · 손님 긴급 SOS 수신
  · 손님 수신기   : ?room=코드 → 비회원 1탭 입장 · 15개 국어(아랍어 RTL) · 보통/크게/특대 · 기본/고대비
                  · 🎧 이어폰 무료 듣기(speechSynthesis) On/Off + 다시 듣기 · 하단 3시트(오늘 일정·집결지 지도·24시간 SOS)
  · 실시간        : Supabase Realtime Broadcast + Presence (기존 mantomankorea 프로젝트 publishable 키)
                  · 채널 mtalk-guide:${roomCode} (topic realtime:mtalk-guide:${roomCode})
                  · Broadcast 이벤트 caption · urgent · clear (+ hello 재동기화 · sos 손님 긴급 요청)
                  · Presence 로 실제 접속 손님 기기 수 실시간 카운트 · 연결 배지(실시간 연결됨/연결 중…/재연결 시도 중)
                  · DB 테이블 생성·쓰기 0건
  · 번역          : 기존 genie-api POST /api/translate (실패·미지원 언어는 /api/chat 폴백) — 손님 선택 언어만 캐시 번역
                  · 빠른 멘트 4종 · 기본 긴급 공지(오후 3시 정각, 정문 앞 집결입니다.) = 15개 국어 내장 번역(즉시)
                  · 직접 입력 문장은 번역 전까지 원문(한국어)을 먼저 표시하고, 번역 도착 시 자동 교체(가짜 번역 없음)
  · 금지 문구·개인 전화번호·입장/관리자 코드 없음 · 외부 이동 링크 없음(홈은 내부 / · tel:119/1330 공공 번호만)
*/
(function () {
  'use strict';

  /* ============================================================ 상수 */
  var SB_KEY = 'sb_publishable_KRQt77DpmURpjOVdbA8Qpg_plVaDsHT';
  var SB_WS = 'wss://bbrdnbmhdpkxvzoqtbjs.supabase.co/realtime/v1/websocket?apikey=' + encodeURIComponent(SB_KEY) + '&vsn=1.0.0';
  var WORKER = 'https://genie-api.memberstourair.workers.dev';
  var SITE_BASE = 'https://mantomankorea.com/guide/';
  var CH_PREFIX = 'mtalk-guide:';
  var LS_ROOM = 'mtalk_guide_room_v1';
  var LS_LOG = 'mtalk_guide_log_v1';
  var LS_PREF = 'mtalk_guide_pref_v1';
  var LS_TR = 'mtalk_guide_tr_v1';
  var DEFAULT_TOUR = '경복궁 · 북촌 오전 투어';

  /* ============================================================ 언어 · 멘트 데이터 (15개 국어) */
  var LANGS = [
  { code:'ko',    name:'한국어',          bcp:'ko-KR' },
  { code:'en',    name:'English',         bcp:'en-US' },
  { code:'ja',    name:'日本語',          bcp:'ja-JP' },
  { code:'zh-CN', name:'简体中文',        bcp:'zh-CN' },
  { code:'zh-TW', name:'繁體中文',        bcp:'zh-TW' },
  { code:'vi',    name:'Tiếng Việt',      bcp:'vi-VN' },
  { code:'th',    name:'ไทย',             bcp:'th-TH' },
  { code:'id',    name:'Bahasa Indonesia',bcp:'id-ID' },
  { code:'es',    name:'Español',         bcp:'es-ES' },
  { code:'fr',    name:'Français',        bcp:'fr-FR' },
  { code:'de',    name:'Deutsch',         bcp:'de-DE' },
  { code:'ru',    name:'Русский',         bcp:'ru-RU' },
  { code:'ar',    name:'العربية',         bcp:'ar-SA', rtl:true },
  { code:'pt',    name:'Português',       bcp:'pt-BR' },
  { code:'mn',    name:'Монгол',          bcp:'mn-MN' }
];
var VERIFIED = { 'ko':1, 'en':1, 'ja':1, 'zh-CN':1, 'vi':1, 'th':1, 'es':1, 'fr':1 };
var LANG_BY = {};
LANGS.forEach(function(l){ LANG_BY[l.code] = l; });

/* 시연 멘트 4종 — ko/en/ja/zh-CN/vi/th/es/fr 는 실제 번역, 나머지 7개 국어는 [데모 번역] 표시 */
var PHRASES = [
  {
    ko: '안녕하세요, 오늘 투어 안내드립니다.',
    tr: {
      ko: '안녕하세요, 오늘 투어 안내드립니다.',
      en: "Hello, welcome to today's tour. I'll be your guide.",
      ja: 'こんにちは、本日のツアーのご案内をいたします。',
      'zh-CN': '大家好，欢迎参加今天的游览，现在为您讲解。',
      'zh-TW': '大家好，歡迎參加今天的導覽，現在為您解說。',
      vi: 'Xin chào, hôm nay tôi sẽ hướng dẫn quý khách tham quan.',
      th: 'สวัสดี ยินดีต้อนรับสู่ทัวร์วันนี้',
      id: 'Halo, selamat datang di tur hari ini. Saya akan memandu perjalanan Anda.',
      es: 'Hola, bienvenidos al tour de hoy. Les acompañaré durante el recorrido.',
      fr: "Bonjour, bienvenue à la visite d'aujourd'hui. Je vais vous accompagner.",
      de: 'Hallo und willkommen zu unserer heutigen Tour.',
      ru: 'Здравствуйте, добро пожаловать на сегодняшнюю экскурсию.',
      ar: 'مرحبًا، أهلاً بكم في جولة اليوم.',
      pt: 'Olá, bem-vindos ao passeio de hoje.',
      mn: 'Сайн байна уу, өнөөдрийн аялалд тавтай морилно уу.'
    }
  },
  {
    ko: '오른쪽에 보이는 곳이 근정전입니다.',
    tr: {
      ko: '오른쪽에 보이는 곳이 근정전입니다.',
      en: 'The building you see on your right is Geunjeongjeon, the main throne hall.',
      ja: '右手に見えますのが勤政殿（クンジョンジョン）です。',
      'zh-CN': '您右边看到的建筑就是勤政殿。',
      'zh-TW': '您右邊看到的建築就是勤政殿。',
      vi: 'Tòa nhà quý khách thấy bên phải là điện Geunjeongjeon.',
      th: 'อาคารที่ท่านเห็นทางขวามือคือพระที่นั่งคึนจองจอน',
      id: 'Bangunan yang terlihat di sebelah kanan Anda adalah Aula Geunjeongjeon.',
      es: 'El edificio que ven a la derecha es el salón del trono Geunjeongjeon.',
      fr: 'Le bâtiment que vous voyez à droite est le pavillon Geunjeongjeon.',
      de: 'Das Gebäude rechts von Ihnen ist die Geunjeongjeon-Halle.',
      ru: 'Здание справа от вас — это тронный зал Кынджонджон.',
      ar: 'المبنى الذي ترونه على يمينكم هو قاعة غيونجونغجون.',
      pt: 'O edifício que veem à direita é o salão Geunjeongjeon.',
      mn: 'Таны баруун талд харагдаж буй барилга бол Гыньжонжон ордон юм.'
    }
  },
  {
    ko: '화장실은 출구 왼쪽에 있습니다.',
    tr: {
      ko: '화장실은 출구 왼쪽에 있습니다.',
      en: 'The restroom is on the left side of the exit.',
      ja: 'お手洗いは出口の左側にございます。',
      'zh-CN': '洗手间在出口左侧。',
      'zh-TW': '洗手間在出口左側。',
      vi: 'Nhà vệ sinh nằm ở bên trái lối ra.',
      th: 'ห้องน้ำอยู่ทางซ้ายของทางออก',
      id: 'Toilet berada di sebelah kiri pintu keluar.',
      es: 'El baño está a la izquierda de la salida.',
      fr: 'Les toilettes se trouvent à gauche de la sortie.',
      de: 'Die Toilette befindet sich links vom Ausgang.',
      ru: 'Туалет находится слева от выхода.',
      ar: 'دورة المياه تقع على يسار المخرج.',
      pt: 'O banheiro fica à esquerda da saída.',
      mn: 'Ариун цэврийн өрөө гарах хаалганы зүүн талд байрладаг.'
    }
  },
  {
    ko: '오후 3시 정각, 정문 앞 집결입니다.',
    tr: {
      ko: '오후 3시 정각, 정문 앞 집결입니다.',
      en: 'We will meet in front of the main gate at 3:00 p.m. sharp.',
      ja: '午後3時ちょうどに正門前にお集まりください。',
      'zh-CN': '下午3点整在主门前集合。',
      'zh-TW': '下午3點整在正門前集合。',
      vi: 'Đúng 15 giờ chiều, tập trung trước cổng chính.',
      th: 'เวลา 15.00 น. ตรง รวมพลหน้าประตูใหญ่',
      id: 'Kumpul tepat pukul 15.00 di depan gerbang utama.',
      es: 'Nos reuniremos en punto a las 3:00 p. m. frente a la puerta principal.',
      fr: 'Rendez-vous à 15 h précises devant la porte principale.',
      de: 'Treffpunkt ist pünktlich um 15:00 Uhr vor dem Haupttor.',
      ru: 'Сбор ровно в 15:00 перед главными воротами.',
      ar: 'التجمع تمام الساعة 3:00 مساءً أمام البوابة الرئيسية.',
      pt: 'Encontro às 15h em ponto, em frente ao portão principal.',
      mn: 'Өдрийн 15:00 цагт гол хаалганы өмнө цуглана.'
    }
  }
];

var EMERGENCY = {
  ko: '오후 3시 정각, 정문 앞 집결입니다.',
  label: {
    ko: '긴급 집결 공지', en: 'URGENT MEETING NOTICE', ja: '緊急集合のお知らせ',
    'zh-CN': '紧急集合通知', vi: 'THÔNG BÁO TẬP TRUNG KHẨN', th: 'ประกาศรวมพลด่วน',
    es: 'AVISO URGENTE DE REUNIÓN', fr: 'AVIS DE RASSEMBLEMENT URGENT'
  },
  tr: {
    ko: '오후 3시 정각, 정문 앞 집결입니다.',
    en: 'Gather in front of the main gate at 3:00 p.m. sharp.',
    ja: '午後3時ちょうどに正門前へ集合してください。',
    'zh-CN': '请于下午3点整在主门前集合。',
    'zh-TW': '請於下午3點整在正門前集合。',
    vi: 'Đúng 15 giờ chiều, tập trung trước cổng chính.',
    th: 'เวลา 15.00 น. ตรง รวมพลหน้าประตูใหญ่',
    id: 'Kumpul tepat pukul 15.00 di depan gerbang utama.',
    es: 'Nos reuniremos en punto a las 3:00 p. m. frente a la puerta principal.',
    fr: 'Rendez-vous à 15 h précises devant la porte principale.',
    de: 'Treffpunkt pünktlich um 15:00 Uhr vor dem Haupttor.',
    ru: 'Сбор ровно в 15:00 перед главными воротами.',
    ar: 'التجمع تمام الساعة 3:00 مساءً أمام البوابة الرئيسية.',
    pt: 'Encontro às 15h em ponto, em frente ao portão principal.',
    mn: 'Өдрийн 15:00 цагт гол хаалганы өмнө цуглана.'
  }
};

var EMPTY_MSG = {
  ko: '가이드가 방송을 시작하면 이곳에 실시간 자막이 표시됩니다.',
  en: 'Live subtitles will appear here when your guide starts broadcasting.',
  ja: 'ガイドが配信を開始すると、ここにリアルタイム字幕が表示されます。',
  'zh-CN': '导游开始广播后，实时字幕将显示在这里。',
  vi: 'Phụ đề trực tiếp sẽ hiển thị ở đây khi hướng dẫn viên bắt đầu phát.',
  th: 'คำบรรยายสดจะปรากฏที่นี่เมื่อไกด์เริ่มออกอากาศ',
  es: 'Los subtítulos en vivo aparecerán aquí cuando el guía empiece a transmitir.',
  fr: 'Les sous-titres en direct s’afficheront ici dès que le guide commencera la diffusion.'
};

  /* ============================================================ 손님 화면 UI 문구 (15개 국어) */
  var GUEST_UI = {
    connOn: { ko: '실시간 연결됨', en: 'Live · connected', ja: '接続済み', 'zh-CN': '已实时连接', 'zh-TW': '已即時連線', vi: 'Đã kết nối trực tiếp', th: 'เชื่อมต่อสดแล้ว', id: 'Terhubung langsung', es: 'Conectado en vivo', fr: 'Connecté en direct', de: 'Live verbunden', ru: 'Подключено', ar: 'متصل مباشرة', pt: 'Conectado ao vivo', mn: 'Шууд холбогдсон' },
    connMid: { ko: '연결 중…', en: 'Connecting…', ja: '接続中…', 'zh-CN': '连接中…', 'zh-TW': '連線中…', vi: 'Đang kết nối…', th: 'กำลังเชื่อมต่อ…', id: 'Menghubungkan…', es: 'Conectando…', fr: 'Connexion…', de: 'Verbinden…', ru: 'Подключение…', ar: 'جارٍ الاتصال…', pt: 'Conectando…', mn: 'Холбогдож байна…' },
    connOff: { ko: '재연결 시도 중', en: 'Reconnecting…', ja: '再接続中…', 'zh-CN': '正在重连…', 'zh-TW': '重新連線中…', vi: 'Đang kết nối lại…', th: 'กำลังเชื่อมต่อใหม่…', id: 'Menyambung ulang…', es: 'Reconectando…', fr: 'Reconnexion…', de: 'Verbinde neu…', ru: 'Переподключение…', ar: 'إعادة الاتصال…', pt: 'Reconectando…', mn: 'Дахин холбогдож байна…' },
    rxLabel: { ko: '손님 수신기', en: 'Guest receiver', ja: 'ゲスト受信機', 'zh-CN': '游客接收器', 'zh-TW': '旅客接收器', vi: 'Máy thu khách', th: 'เครื่องรับแขก', id: 'Penerima tamu', es: 'Receptor del huésped', fr: 'Récepteur invité', de: 'Gäste-Empfänger', ru: 'Приёмник гостя', ar: 'مستقبل الضيف', pt: 'Receptor do hóspede', mn: 'Зочны хүлээн авагч' },
    guestSub: { ko: '비회원 1탭 입장 · 로그인·설치 없음', en: 'Instant guest access · No login or install', ja: 'ゲストは1タップで入場・ログイン・インストール不要', 'zh-CN': '免登录免安装 · 一键进入', 'zh-TW': '免登入免安裝 · 一鍵進入', vi: 'Vào ngay 1 chạm · Không cần đăng nhập, cài đặt', th: 'เข้าดูทันทีใน 1 แตะ · ไม่ต้องล็อกอินหรือติดตั้ง', id: 'Masuk sekali ketuk · Tanpa login atau instal', es: 'Acceso en 1 toque · Sin registro ni instalación', fr: 'Accès en 1 toucher · Sans connexion ni installation', de: 'Sofort-Zugang per Tippen · Ohne Anmeldung oder Installation', ru: 'Вход в одно касание · Без входа и установки', ar: 'دخول فوري بلمسة · بدون تسجيل أو تثبيت', pt: 'Acesso em 1 toque · Sem login ou instalação', mn: 'Нэвтрэлтгүй 1 товшлоор · Суулгах шаардлагагүй' },
    roomCap: { ko: '방 코드', en: 'Room code', ja: 'ルームコード', 'zh-CN': '房间代码', 'zh-TW': '房間代碼', vi: 'Mã phòng', th: 'รหัสห้อง', id: 'Kode ruang', es: 'Código de sala', fr: 'Code de salle', de: 'Raumcode', ru: 'Код комнаты', ar: 'رمز الغرفة', pt: 'Código da sala', mn: 'Өрөөний код' },
    langCap: { ko: '🌐 자막 언어 선택 · 15개 국어', en: '🌐 Subtitle language · 15 languages', ja: '🌐 字幕の言語 · 15言語', 'zh-CN': '🌐 字幕语言 · 15种语言', 'zh-TW': '🌐 字幕語言 · 15種語言', vi: '🌐 Ngôn ngữ phụ đề · 15 ngôn ngữ', th: '🌐 ภาษาคำบรรยาย · 15 ภาษา', id: '🌐 Bahasa subtitle · 15 bahasa', es: '🌐 Idioma de subtítulos · 15 idiomas', fr: '🌐 Langue des sous-titres · 15 langues', de: '🌐 Untertitelsprache · 15 Sprachen', ru: '🌐 Язык субтитров · 15 языков', ar: '🌐 لغة الترجمة · 15 لغة', pt: '🌐 Idioma das legendas · 15 idiomas', mn: '🌐 Хадмалын хэл · 15 хэл' },
    now: { ko: '현재', en: 'Now', ja: '現在', 'zh-CN': '当前', 'zh-TW': '目前', vi: 'Hiện tại', th: 'ปัจจุบัน', id: 'Saat ini', es: 'Ahora', fr: 'Actuel', de: 'Aktuell', ru: 'Сейчас', ar: 'الآن', pt: 'Atual', mn: 'Одоо' },
    subLive: { ko: '실시간 자막', en: 'Live subtitles', ja: 'リアルタイム字幕', 'zh-CN': '实时字幕', 'zh-TW': '即時字幕', vi: 'Phụ đề trực tiếp', th: 'คำบรรยายสด', id: 'Subtitle langsung', es: 'Subtítulos en vivo', fr: 'Sous-titres en direct', de: 'Live-Untertitel', ru: 'Субтитры в реальном времени', ar: 'ترجمة فورية', pt: 'Legendas ao vivo', mn: 'Шууд хадмал' },
    badgeBuiltin: { ko: '내장 번역', en: 'Built-in', ja: '内蔵翻訳', 'zh-CN': '内置翻译', 'zh-TW': '內建翻譯', vi: 'Bản dịch sẵn có', th: 'แปลในตัว', id: 'Terjemahan bawaan', es: 'Traducción integrada', fr: 'Traduction intégrée', de: 'Integriert', ru: 'Встроенный перевод', ar: 'ترجمة مدمجة', pt: 'Tradução integrada', mn: 'Суурилагдсан орчуулга' },
    badgeAuto: { ko: '자동 번역', en: 'Auto-translated', ja: '自動翻訳', 'zh-CN': '自动翻译', 'zh-TW': '自動翻譯', vi: 'Dịch tự động', th: 'แปลอัตโนมัติ', id: 'Terjemahan otomatis', es: 'Traducción automática', fr: 'Traduction auto', de: 'Automatisch übersetzt', ru: 'Автоперевод', ar: 'ترجمة تلقائية', pt: 'Tradução automática', mn: 'Автомат орчуулга' },
    badgeTr: { ko: '번역 중…', en: 'Translating…', ja: '翻訳中…', 'zh-CN': '翻译中…', 'zh-TW': '翻譯中…', vi: 'Đang dịch…', th: 'กำลังแปล…', id: 'Menerjemahkan…', es: 'Traduciendo…', fr: 'Traduction…', de: 'Übersetze…', ru: 'Перевод…', ar: 'جارٍ الترجمة…', pt: 'Traduzindo…', mn: 'Орчуулж байна…' },
    badgeOrig: { ko: '원문 표시', en: 'Original text', ja: '原文表示', 'zh-CN': '显示原文', 'zh-TW': '顯示原文', vi: 'Hiển thị nguyên văn', th: 'แสดงต้นฉบับ', id: 'Teks asli', es: 'Texto original', fr: 'Texte original', de: 'Originaltext', ru: 'Оригинал', ar: 'النص الأصلي', pt: 'Texto original', mn: 'Эх бичвэр' },
    replay: { ko: '🔊 다시 듣기', en: '🔊 Listen again', ja: '🔊 もう一度聞く', 'zh-CN': '🔊 再听一遍', 'zh-TW': '🔊 再聽一次', vi: '🔊 Nghe lại', th: '🔊 ฟังอีกครั้ง', id: '🔊 Dengarkan lagi', es: '🔊 Escuchar de nuevo', fr: '🔊 Réécouter', de: '🔊 Erneut anhören', ru: '🔊 Повторить', ar: '🔊 استمع مرة أخرى', pt: '🔊 Ouvir novamente', mn: '🔊 Дахин сонсох' },
    fromGuide: { ko: '🎙 가이드 원문 · 한국어', en: '🎙 Guide original · Korean', ja: '🎙 ガイド原文・韓国語', 'zh-CN': '🎙 导游原文 · 韩语', 'zh-TW': '🎙 導覽原文 · 韓語', vi: '🎙 Nguyên văn · Tiếng Hàn', th: '🎙 ต้นฉบับไกด์ · ภาษาเกาหลี', id: '🎙 Asli pemandu · Korea', es: '🎙 Original del guía · Coreano', fr: '🎙 Original du guide · Coréen', de: '🎙 Original des Guides · Koreanisch', ru: '🎙 Оригинал гида · Корейский', ar: '🎙 نص المرشد الأصلي · الكورية', pt: '🎙 Original do guia · Coreano', mn: '🎙 Хөтөчийн эх бичвэр · Солонгос' },
    fromTr: { ko: '🎙 한국어 원문 → {lang}', en: '🎙 Korean original → {lang}', ja: '🎙 韓国語原文 → {lang}', 'zh-CN': '🎙 韩语原文 → {lang}', 'zh-TW': '🎙 韓語原文 → {lang}', vi: '🎙 Nguyên văn tiếng Hàn → {lang}', th: '🎙 ต้นฉบับภาษาเกาหลี → {lang}', id: '🎙 Asli Korea → {lang}', es: '🎙 Original en coreano → {lang}', fr: '🎙 Original coréen → {lang}', de: '🎙 Koreanisches Original → {lang}', ru: '🎙 Корейский оригинал → {lang}', ar: '🎙 الأصل الكوري → {lang}', pt: '🎙 Original em coreano → {lang}', mn: '🎙 Солонгос эх → {lang}' },
    fromTrBusy: { ko: '🎙 한국어 원문 · 번역 중…', en: '🎙 Korean original · translating…', ja: '🎙 韓国語原文・翻訳中…', 'zh-CN': '🎙 韩语原文 · 翻译中…', 'zh-TW': '🎙 韓語原文 · 翻譯中…', vi: '🎙 Nguyên văn tiếng Hàn · đang dịch…', th: '🎙 ต้นฉบับภาษาเกาหลี · กำลังแปล…', id: '🎙 Asli Korea · menerjemahkan…', es: '🎙 Original en coreano · traduciendo…', fr: '🎙 Original coréen · traduction…', de: '🎙 Koreanisches Original · übersetze…', ru: '🎙 Корейский оригинал · перевод…', ar: '🎙 الأصل الكوري · جارٍ الترجمة…', pt: '🎙 Original em coreano · traduzindo…', mn: '🎙 Солонгос эх · орчуулж байна…' },
    fromTrFail: { ko: '🎙 한국어 원문 · 번역 연결 지연', en: '🎙 Korean original · translation delayed', ja: '🎙 韓国語原文・翻訳が遅延', 'zh-CN': '🎙 韩语原文 · 翻译延迟', 'zh-TW': '🎙 韓語原文 · 翻譯延遲', vi: '🎙 Nguyên văn tiếng Hàn · dịch bị chậm', th: '🎙 ต้นฉบับภาษาเกาหลี · การแปลล่าช้า', id: '🎙 Asli Korea · terjemahan tertunda', es: '🎙 Original en coreano · traducción demorada', fr: '🎙 Original coréen · traduction retardée', de: '🎙 Koreanisches Original · Übersetzung verzögert', ru: '🎙 Корейский оригинал · перевод задержан', ar: '🎙 الأصل الكوري · تأخرت الترجمة', pt: '🎙 Original em coreano · tradução atrasada', mn: '🎙 Солонгос эх · орчуулга хоцорлоо' },
    sizeLabel: { ko: '글씨 크기', en: 'Text size', ja: '文字サイズ', 'zh-CN': '字体大小', 'zh-TW': '字體大小', vi: 'Cỡ chữ', th: 'ขนาดตัวอักษร', id: 'Ukuran teks', es: 'Tamaño del texto', fr: 'Taille du texte', de: 'Textgröße', ru: 'Размер текста', ar: 'حجم الخط', pt: 'Tamanho do texto', mn: 'Үсгийн хэмжээ' },
    sm: { ko: '보통', en: 'Normal', ja: '標準', 'zh-CN': '标准', 'zh-TW': '標準', vi: 'Vừa', th: 'ปกติ', id: 'Normal', es: 'Normal', fr: 'Normal', de: 'Normal', ru: 'Обычный', ar: 'عادي', pt: 'Normal', mn: 'Энгийн' },
    md: { ko: '크게', en: 'Large', ja: '大きめ', 'zh-CN': '大', 'zh-TW': '大', vi: 'Lớn', th: 'ใหญ่', id: 'Besar', es: 'Grande', fr: 'Grand', de: 'Groß', ru: 'Крупный', ar: 'كبير', pt: 'Grande', mn: 'Том' },
    lg: { ko: '특대', en: 'Extra large', ja: '特大', 'zh-CN': '特大', 'zh-TW': '特大', vi: 'Rất lớn', th: 'ใหญ่มาก', id: 'Sangat besar', es: 'Muy grande', fr: 'Très grand', de: 'Sehr groß', ru: 'Очень крупный', ar: 'كبير جدًا', pt: 'Muito grande', mn: 'Маш том' },
    themeLabel: { ko: '화면 대비', en: 'Contrast', ja: '画面コントラスト', 'zh-CN': '屏幕对比度', 'zh-TW': '畫面對比', vi: 'Độ tương phản', th: 'ความคมชัด', id: 'Kontras layar', es: 'Contraste', fr: 'Contraste', de: 'Kontrast', ru: 'Контраст', ar: 'تباين الشاشة', pt: 'Contraste', mn: 'Дэлгэцийн тодрол' },
    std: { ko: '기본', en: 'Default', ja: '標準', 'zh-CN': '默认', 'zh-TW': '預設', vi: 'Mặc định', th: 'ค่าเริ่มต้น', id: 'Standar', es: 'Estándar', fr: 'Standard', de: 'Standard', ru: 'Обычный', ar: 'افتراضي', pt: 'Padrão', mn: 'Анхдагч' },
    hc: { ko: '고대비', en: 'High contrast', ja: 'ハイコントラスト', 'zh-CN': '高对比度', 'zh-TW': '高對比', vi: 'Tương phản cao', th: 'คอนทราสต์สูง', id: 'Kontras tinggi', es: 'Alto contraste', fr: 'Contraste élevé', de: 'Hoher Kontrast', ru: 'Высокий контраст', ar: 'تباين عالٍ', pt: 'Alto contraste', mn: 'Өндөр тодрол' },
    ttsLabel: { ko: '🎧 이어폰 무료 듣기', en: '🎧 Free listening with earphones', ja: '🎧 イヤホンで無料リスニング', 'zh-CN': '🎧 耳机免费收听', 'zh-TW': '🎧 耳機免費聆聽', vi: '🎧 Nghe miễn phí qua tai nghe', th: '🎧 ฟังฟรีผ่านหูฟัง', id: '🎧 Dengar gratis dengan earphone', es: '🎧 Escucha gratis con auriculares', fr: '🎧 Écoute gratuite au casque', de: '🎧 Kostenlos über Kopfhörer hören', ru: '🎧 Бесплатное прослушивание в наушниках', ar: '🎧 استماع مجاني بالسماعات', pt: '🎧 Ouça grátis com fones', mn: '🎧 Чихэвчлээр үнэгүй сонсох' },
    ttsOff: { ko: '브라우저 내장 음성으로 읽어 드립니다 · 별도 앱·요금 없음', en: "Read aloud with your browser's built-in voice · No app or fee", ja: 'ブラウザ内蔵の音声で読み上げます · アプリ・料金なし', 'zh-CN': '使用浏览器内置语音朗读 · 无需额外应用或费用', 'zh-TW': '使用瀏覽器內建語音朗讀 · 無需額外應用或費用', vi: 'Đọc bằng giọng nói sẵn có của trình duyệt · Không cần ứng dụng hay phí', th: 'อ่านออกเสียงด้วยเสียงในเบราว์เซอร์ · ไม่มีแอปหรือค่าใช้จ่าย', id: 'Dibacakan dengan suara bawaan browser · Tanpa aplikasi atau biaya', es: 'Lectura con la voz integrada del navegador · Sin apps ni costes', fr: 'Lecture avec la voix intégrée du navigateur · Sans appli ni frais', de: 'Vorlesen mit der Browserstimme · Keine App, keine Kosten', ru: 'Чтение встроенным голосом браузера · Без приложений и платы', ar: 'القراءة بصوت المتصفح المدمج · بدون تطبيق أو رسوم', pt: 'Leitura com a voz nativa do navegador · Sem app ou taxa', mn: 'Хөтчийн дуугаар уншина · Нэмэлт апп, төлбөргүй' },
    ttsOn: { ko: '🎧 무료 듣기 켜짐 · 새 자막이 오면 자동으로 읽어 드립니다', en: '🎧 Listening on · New subtitles are read aloud automatically', ja: '🎧 無料リスニングON · 新しい字幕が届くと自動で読み上げます', 'zh-CN': '🎧 已开启免费收听 · 新字幕到达后自动朗读', 'zh-TW': '🎧 已開啟免費聆聽 · 新字幕到達後自動朗讀', vi: '🎧 Đang bật nghe miễn phí · Phụ đề mới sẽ được đọc tự động', th: '🎧 เปิดฟังฟรีอยู่ · คำบรรยายใหม่จะถูกอ่านอัตโนมัติ', id: '🎧 Dengar gratis aktif · Subtitle baru dibacakan otomatis', es: '🎧 Escucha gratis activada · Los nuevos subtítulos se leen solos', fr: '🎧 Écoute gratuite activée · Les nouveaux sous-titres sont lus automatiquement', de: '🎧 Kostenlos hören aktiv · Neue Untertitel werden automatisch vorgelesen', ru: '🎧 Прослушивание включено · Новые субтитры читаются автоматически', ar: '🎧 الاستماع المجاني مفعّل · تُقرأ الترجمات الجديدة تلقائيًا', pt: '🎧 Escuta grátis ativada · Novas legendas são lidas automaticamente', mn: '🎧 Үнэгүй сонсголт идэвхтэй · Шинэ хадмалыг автоматаар уншина' },
    barSchedule: { ko: '오늘 일정', en: "Today's schedule", ja: '今日の日程', 'zh-CN': '今日行程', 'zh-TW': '今日行程', vi: 'Lịch trình hôm nay', th: 'กำหนดการวันนี้', id: 'Jadwal hari ini', es: 'Itinerario de hoy', fr: 'Programme du jour', de: 'Heutiger Ablauf', ru: 'Программа на сегодня', ar: 'برنامج اليوم', pt: 'Roteiro de hoje', mn: 'Өнөөдрийн хөтөлбөр' },
    barMap: { ko: '집결지 지도', en: 'Meeting point map', ja: '集合場所マップ', 'zh-CN': '集合地点地图', 'zh-TW': '集合地點地圖', vi: 'Bản đồ điểm tập trung', th: 'แผนที่จุดรวมพล', id: 'Peta titik kumpul', es: 'Mapa del punto de encuentro', fr: 'Carte du point de rendez-vous', de: 'Treffpunkt-Karte', ru: 'Карта места сбора', ar: 'خريطة نقطة التجمع', pt: 'Mapa do ponto de encontro', mn: 'Цуглах цэгийн зураг' },
    barSos: { ko: '24시간 SOS', en: '24h SOS', ja: '24時間SOS', 'zh-CN': '24小时 SOS', 'zh-TW': '24小時 SOS', vi: 'SOS 24/7', th: 'SOS 24 ชม.', id: 'SOS 24 jam', es: 'SOS 24 h', fr: 'SOS 24h', de: '24h-SOS', ru: 'SOS 24/7', ar: 'SOS 24 ساعة', pt: 'SOS 24h', mn: '24 цагийн SOS' },
    close: { ko: '닫기', en: 'Close', ja: '閉じる', 'zh-CN': '关闭', 'zh-TW': '關閉', vi: 'Đóng', th: 'ปิด', id: 'Tutup', es: 'Cerrar', fr: 'Fermer', de: 'Schließen', ru: 'Закрыть', ar: 'إغلاق', pt: 'Fechar', mn: 'Хаах' },
    emgLabel: { ko: '긴급 집결 공지', en: 'URGENT MEETING NOTICE', ja: '緊急集合のお知らせ', 'zh-CN': '紧急集合通知', 'zh-TW': '緊急集合通知', vi: 'THÔNG BÁO TẬP TRUNG KHẨN', th: 'ประกาศรวมพลด่วน', id: 'PEMBERITAHUAN DARURAT BERKUMPUL', es: 'AVISO URGENTE DE REUNIÓN', fr: 'AVIS DE RASSEMBLEMENT URGENT', de: 'DRINGENDE SAMMELNACHRICHT', ru: 'СРОЧНОЕ УВЕДОМЛЕНИЕ О СБОРЕ', ar: 'إعلان تجمّع عاجل', pt: 'AVISO URGENTE DE REUNIÃO', mn: 'ЯАРАЛТАЙ ЦУГЛАХ МЭДЭГДЭЛ' },
    empty: { ko: '가이드가 방송을 시작하면 이곳에 실시간 자막이 표시됩니다.', en: 'Live subtitles will appear here when your guide starts broadcasting.', ja: 'ガイドが配信を開始すると、ここにリアルタイム字幕が表示されます。', 'zh-CN': '导游开始广播后，实时字幕将显示在这里。', 'zh-TW': '導覽開始廣播後，即時字幕將顯示在這裡。', vi: 'Phụ đề trực tiếp sẽ hiển thị ở đây khi hướng dẫn viên bắt đầu phát.', th: 'คำบรรยายสดจะปรากฏที่นี่เมื่อไกด์เริ่มออกอากาศ', id: 'Subtitle langsung akan muncul di sini saat pemandu mulai bersiaran.', es: 'Los subtítulos en vivo aparecerán aquí cuando el guía empiece a transmitir.', fr: 'Les sous-titres en direct s’afficheront ici dès que le guide commencera la diffusion.', de: 'Live-Untertitel erscheinen hier, sobald Ihr Guide zu senden beginnt.', ru: 'Субтитры в реальном времени появятся здесь, когда гид начнёт вещание.', ar: 'ستظهر الترجمة الفورية هنا عندما يبدأ المرشد بالبث.', pt: 'As legendas ao vivo aparecerão aqui quando o guia começar a transmitir.', mn: 'Хөтөч нэвтрүүлэг эхлэхэд шууд хадмал энд харагдана.' },
    tourDefault: { ko: '엠톡 가이드', en: 'M-Talk Guide', ja: 'エムトークガイド', 'zh-CN': 'M-Talk 导游', 'zh-TW': 'M-Talk 導覽', vi: 'Hướng dẫn viên M-Talk', th: 'ไกด์ M-Talk', id: 'Pemandu M-Talk', es: 'Guía M-Talk', fr: 'Guide M-Talk', de: 'M-Talk-Guide', ru: 'Гид M-Talk', ar: 'مرشد M-Talk', pt: 'Guia M-Talk', mn: 'M-Talk хөтөч' },
    noSub: { ko: '아직 읽어 드릴 자막이 없습니다', en: 'Nothing to read yet', ja: 'まだ読み上げる字幕がありません', 'zh-CN': '还没有可朗读的字幕', 'zh-TW': '還沒有可朗讀的字幕', vi: 'Chưa có phụ đề để đọc', th: 'ยังไม่มีคำบรรยายให้อ่าน', id: 'Belum ada subtitle untuk dibacakan', es: 'Aún no hay subtítulos para leer', fr: 'Aucun sous-titre à lire', de: 'Noch keine Untertitel zum Vorlesen', ru: 'Пока нечего читать', ar: 'لا توجد ترجمة لقراءتها بعد', pt: 'Ainda não há legendas para ler', mn: 'Унших хадмал хараахан алга' },
    sosSent: { ko: '🆘 SOS 요청을 보냈습니다. 가이드 화면에 표시됩니다.', en: "🆘 SOS sent. It appears on your guide's screen.", ja: '🆘 SOSを送信しました。ガイドの画面に表示されます。', 'zh-CN': '🆘 已发送SOS，将显示在导游屏幕上。', 'zh-TW': '🆘 已傳送SOS，將顯示在導覽螢幕上。', vi: '🆘 Đã gửi SOS. Yêu cầu hiện trên màn hình hướng dẫn viên.', th: '🆘 ส่ง SOS แล้ว จะแสดงบนหน้าจอไกด์', id: '🆘 SOS terkirim. Muncul di layar pemandu.', es: '🆘 SOS enviado. Aparece en la pantalla del guía.', fr: "🆘 SOS envoyé. Il s'affiche sur l'écran du guide.", de: '🆘 SOS gesendet. Erscheint auf dem Bildschirm des Guides.', ru: '🆘 SOS отправлен. Он появится на экране гида.', ar: '🆘 تم إرسال نداء SOS. سيظهر على شاشة المرشد.', pt: '🆘 SOS enviado. Aparece na tela do guia.', mn: '🆘 SOS илгээгдлээ. Хөтчийн дэлгэц дээр харагдана.' }
  };

  /* ============================================================ 로컬 QR 인코더 (외부 호출 0) */
  var QRCodeLite = (function(){
  var EXP = new Array(256), LOG = new Array(256);
  (function(){
    var x = 1;
    for(var i=0;i<255;i++){ EXP[i] = x; LOG[x] = i; x <<= 1; if(x & 0x100) x ^= 0x11d; }
    EXP[255] = EXP[0];
  })();
  function gmul(a,b){ if(a===0 || b===0) return 0; return EXP[(LOG[a] + LOG[b]) % 255]; }
  function rsEncode(data, ecLen){
    var gen = [1];
    for(var i=0;i<ecLen;i++) gen = polyMul(gen, [1, EXP[i]]);
    var res = data.concat(new Array(ecLen).fill(0));
    for(var k=0;k<data.length;k++){
      var f = res[k];
      if(f !== 0){
        var lf = LOG[f];
        for(var j=0;j<gen.length;j++) res[k+j] ^= EXP[(lf + LOG[gen[j]]) % 255];
      }
    }
    return res.slice(data.length);
  }
  function polyMul(a,b){
    var r = new Array(a.length + b.length - 1).fill(0);
    for(var i=0;i<a.length;i++) for(var j=0;j<b.length;j++) r[i+j] ^= gmul(a[i], b[j]);
    return r;
  }
  // [blocks, totalCodewordsPerBlock, dataCodewordsPerBlock] for EC level M
  var EC_M = {
    1:[[1,26,16]], 2:[[1,44,28]], 3:[[1,70,44]], 4:[[2,50,32]], 5:[[2,67,43]],
    6:[[4,43,27]], 7:[[4,49,31]], 8:[[2,60,38],[2,61,39]], 9:[[3,58,36],[2,59,37]], 10:[[4,69,43],[2,70,44]]
  };
  var ALIGN = {1:[], 2:[6,18], 3:[6,22], 4:[6,26], 5:[6,30], 6:[6,34], 7:[6,22,38], 8:[6,24,42], 9:[6,26,46], 10:[6,28,50]};
  var FORMAT_M = [0x5412, 0x5125, 0x5e7c, 0x5b4b, 0x45f9, 0x40ce, 0x4f97, 0x4aa0];

  function toBytes(str){
    if(typeof TextEncoder !== 'undefined') return Array.prototype.slice.call(new TextEncoder().encode(str));
    var u = unescape(encodeURIComponent(str)), out = [];
    for(var i=0;i<u.length;i++) out.push(u.charCodeAt(i));
    return out;
  }

  function build(text){
    var bytes = toBytes(text);
    var version = 0, groups = null, totalData = 0;
    for(var v=1; v<=10; v++){
      var g = EC_M[v], dc = 0;
      g.forEach(function(b){ dc += b[0]*b[2]; });
      if(4 + 8 + bytes.length*8 <= dc*8){ version = v; groups = g; totalData = dc; break; }
    }
    if(!version) throw new Error('QR data too long');

    // --- 데이터 비트 스트림 ---
    var bits = [];
    function push(val, len){ for(var i=len-1;i>=0;i--) bits.push((val >> i) & 1); }
    push(4, 4);          // byte mode
    push(bytes.length, 8);
    bytes.forEach(function(b){ push(b, 8); });
    var capBits = totalData * 8;
    for(var t=0; t<4 && bits.length < capBits; t++) bits.push(0);
    while(bits.length % 8 !== 0) bits.push(0);
    var dataCw = [];
    for(var i=0;i<bits.length;i+=8){
      var b = 0;
      for(var j=0;j<8;j++) b = (b << 1) | bits[i+j];
      dataCw.push(b);
    }
    var pad = [0xEC, 0x11], pi = 0;
    while(dataCw.length < totalData){ dataCw.push(pad[pi & 1]); pi++; }

    // --- RS 블록 분할 + 인터리브 ---
    var blocks = [], offset = 0;
    groups.forEach(function(grp){
      for(var n=0;n<grp[0];n++){
        blocks.push({ data: dataCw.slice(offset, offset + grp[2]), ecLen: grp[1] - grp[2] });
        offset += grp[2];
      }
    });
    var ecBlocks = blocks.map(function(bl){ return rsEncode(bl.data, bl.ecLen); });
    var out = [];
    var maxData = Math.max.apply(null, blocks.map(function(bl){ return bl.data.length; }));
    for(var d=0; d<maxData; d++) blocks.forEach(function(bl){ if(d < bl.data.length) out.push(bl.data[d]); });
    var maxEc = Math.max.apply(null, ecBlocks.map(function(e){ return e.length; }));
    for(var e=0; e<maxEc; e++) ecBlocks.forEach(function(ec){ if(e < ec.length) out.push(ec[e]); });

    // --- 매트릭스 ---
    var size = 17 + 4*version;
    var m = [];
    for(var r=0;r<size;r++) m.push(new Array(size).fill(null));

    function finder(r0, c0){
      for(var rr=-1; rr<=7; rr++) for(var cc=-1; cc<=7; cc++){
        var R = r0+rr, C = c0+cc;
        if(R<0 || C<0 || R>=size || C>=size) continue;
        var dark = false;
        if(rr>=0 && rr<=6 && cc>=0 && cc<=6){
          var edge = (rr===0 || rr===6 || cc===0 || cc===6);
          var core = (rr>=2 && rr<=4 && cc>=2 && cc<=4);
          dark = edge || core;
        }
        m[R][C] = dark;
      }
    }
    finder(0,0); finder(0,size-7); finder(size-7,0);

    // 정렬 패턴 (파인더와 겹치는 자리는 건너뜀)
    var pos = ALIGN[version] || [];
    pos.forEach(function(ar){
      pos.forEach(function(ac){
        var hitFinder = (ar<=7 && ac<=7) || (ar<=7 && ac>=size-8) || (ar>=size-8 && ac<=7);
        if(hitFinder) return;
        for(var dr=-2; dr<=2; dr++) for(var dc=-2; dc<=2; dc++){
          m[ar+dr][ac+dc] = (Math.abs(dr)===2 || Math.abs(dc)===2 || (dr===0 && dc===0));
        }
      });
    });

    // 타이밍 패턴
    for(var k=8; k<size-8; k++){
      if(m[6][k] === null) m[6][k] = (k % 2 === 0);
      if(m[k][6] === null) m[k][6] = (k % 2 === 0);
    }

    // 포맷 정보 + 다크 모듈 (mask 0)
    var mask = 0;
    var fmt = FORMAT_M[mask];
    for(var f=0; f<15; f++){
      var bit = ((fmt >> f) & 1) === 1;
      // 세로
      if(f < 6) m[f][8] = bit;
      else if(f < 8) m[f+1][8] = bit;
      else m[size-15+f][8] = bit;
      // 가로
      if(f < 8) m[8][size-f-1] = bit;
      else if(f === 8) m[8][7] = bit;
      else m[8][15-f-1] = bit;
    }
    m[size-8][8] = true;

    // 데이터 배치 + 마스크
    function maskBit(r, c){
      switch(mask){
        case 0: return (r + c) % 2 === 0;
        case 1: return r % 2 === 0;
        case 2: return c % 3 === 0;
        case 3: return (r + c) % 3 === 0;
        case 4: return (Math.floor(r/2) + Math.floor(c/3)) % 2 === 0;
        case 5: return ((r*c) % 2) + ((r*c) % 3) === 0;
        case 6: return (((r*c) % 2) + ((r*c) % 3)) % 2 === 0;
        default: return (((r*c) % 3) + ((r + c) % 2)) % 2 === 0;
      }
    }
    var inc = -1, row = size - 1, bitIndex = 7, byteIndex = 0;
    for(var col = size-1; col > 0; col -= 2){
      if(col === 6) col--;
      for(;;){
        for(var c2=0; c2<2; c2++){
          var cc2 = col - c2;
          if(m[row][cc2] === null){
            var darkBit = false;
            if(byteIndex < out.length) darkBit = ((out[byteIndex] >>> bitIndex) & 1) === 1;
            if(maskBit(row, cc2)) darkBit = !darkBit;
            m[row][cc2] = darkBit;
            bitIndex--;
            if(bitIndex === -1){ byteIndex++; bitIndex = 7; }
          }
        }
        row += inc;
        if(row < 0 || row >= size){ row -= inc; inc = -inc; break; }
      }
    }
    return { matrix: m, version: version, size: size };
  }

  function toSvg(text, opts){
    opts = opts || {};
    var q = 4;
    var res = build(text);
    var m = res.matrix, n = res.size, dim = n + q*2;
    var d = '';
    for(var r=0; r<n; r++) for(var c=0; c<n; c++){
      if(m[r][c]) d += 'M' + (c+q) + ' ' + (r+q) + 'h1v1h-1z';
    }
    var fg = opts.dark || '#052b29';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + dim + ' ' + dim + '" role="img" aria-label="' + (opts.label || 'QR 코드') + '">' +
      '<rect width="100%" height="100%" fill="#ffffff"/>' +
      '<path d="' + d + '" fill="' + fg + '" shape-rendering="crispEdges"/></svg>';
  }

  return { build: build, toSvg: toSvg };
})();

  /* ============================================================ 유틸 */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch];
    });
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function hhmmss(ts) {
    var d = new Date(ts || Date.now());
    return pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds());
  }
  function uid(p) { return p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

  var CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  function genRoomCode() {
    var s = '';
    for (var i = 0; i < 4; i++) s += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
    return 'MTG-' + s;
  }
  function normalizeRoom(s) {
    return String(s == null ? '' : s).toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 16);
  }
  function roomLink(code) { return SITE_BASE + '?room=' + encodeURIComponent(code || S.roomCode); }

  var toastTimer = null;
  function toast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2300);
  }
  function fallbackCopy(txt) {
    try {
      var ta = document.createElement('textarea');
      ta.value = txt; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.top = '-1000px'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }
  function copyText(txt, okMsg) {
    function done() { toast(okMsg); }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(done, function () {
          if (fallbackCopy(txt)) done(); else toast('복사할 수 없습니다. 길게 눌러 복사해 주세요.');
        });
        return;
      }
    } catch (e) { }
    if (fallbackCopy(txt)) done(); else toast('복사할 수 없습니다. 길게 눌러 복사해 주세요.');
  }

  /* ============================================================ 상태 */
  var S = {
    role: 'guide', fromQr: false, roomCode: '',
    tour: DEFAULT_TOUR, guideName: '',
    lang: 'ko', fontSize: 'md', theme: 'std', ttsOn: false,
    onAir: false,
    latest: null, lastSent: null, urgent: null, urgentActive: false,
    log: [], guests: {}, conn: 'mid', dismissedEmg: null, sos: null,
    gTour: '', gGuide: ''
  };

  function UT(k) {
    var row = GUEST_UI[k];
    if (!row) return k;
    return row[S.lang] || row.en || row.ko || k;
  }

  function loadPref() {
    try {
      var o = JSON.parse(localStorage.getItem(LS_PREF) || '{}') || {};
      if (o.lang && LANG_BY[o.lang]) S.lang = o.lang;
      if (['sm', 'md', 'lg'].indexOf(o.size) >= 0) S.fontSize = o.size;
      if (['std', 'hc'].indexOf(o.theme) >= 0) S.theme = o.theme;
      if (o.tts) S.ttsOn = true;
    } catch (e) { }
  }
  function savePref() {
    try { localStorage.setItem(LS_PREF, JSON.stringify({ lang: S.lang, size: S.fontSize, theme: S.theme, tts: !!S.ttsOn })); } catch (e) { }
  }
  function loadGuideState() {
    try {
      var o = JSON.parse(localStorage.getItem(LS_ROOM) || '{}') || {};
      if (o.code) S.roomCode = normalizeRoom(o.code);
      if (typeof o.tour === 'string' && o.tour) S.tour = o.tour;
      if (typeof o.name === 'string') S.guideName = o.name;
    } catch (e) { }
  }
  function saveGuideState() {
    try { localStorage.setItem(LS_ROOM, JSON.stringify({ code: S.roomCode, tour: S.tour, name: S.guideName })); } catch (e) { }
  }
  function savedRoomCode() {
    try { var o = JSON.parse(localStorage.getItem(LS_ROOM) || '{}') || {}; return o.code ? normalizeRoom(o.code) : ''; } catch (e) { return ''; }
  }
  function logKey() { return LS_LOG + ':' + S.roomCode; }
  function loadLog() {
    try { var o = JSON.parse(localStorage.getItem(logKey()) || '[]'); S.log = Array.isArray(o) ? o.slice(0, 30) : []; } catch (e) { S.log = []; }
  }
  function saveLog() {
    try { localStorage.setItem(logKey(), JSON.stringify((S.log || []).slice(0, 30))); } catch (e) { }
  }
  function pushLog(entry) {
    S.log.unshift(entry);
    S.log = S.log.slice(0, 30);
    saveLog();
  }
  function phraseIndexFor(text) {
    for (var i = 0; i < PHRASES.length; i++) { if (PHRASES[i].ko === text) return i; }
    return -1;
  }

  function detectRole() {
    var hash = String(location.hash || '').toLowerCase();
    var p = null;
    try { p = new URLSearchParams(location.search || ''); } catch (e) { p = null; }
    var get = function (k) { return p ? (p.get(k) || '') : ''; };
    var room = normalizeRoom(get('room'));
    var role = String(get('role') || '').toLowerCase();
    if (role === 'guide') return { role: 'guide', room: room, fromQr: false };
    if (room) return { role: 'guest', room: room, fromQr: true };
    if (role === 'guest' || hash === '#guest') return { role: 'guest', room: '', fromQr: false };
    return { role: 'guide', room: '', fromQr: false };
  }

  /* ============================================================ 실시간 (Supabase Realtime raw WS) */
  var RT = { ws: null, topic: '', n: 0, joined: false, joinRef: '', retry: 0, timer: null, hb: null, gen: 0, trackTimer: null, lastTrack: 0, key: uid('u') };

  function sendRaw(o) {
    try { if (RT.ws && RT.ws.readyState === 1) { RT.ws.send(JSON.stringify(o)); return true; } } catch (e) { }
    return false;
  }
  function broadcast(ev, payload) {
    if (!RT.joined) return false;
    /* Supabase Realtime 은 join config 의 broadcast.ack 가 true 여야 publish 를 처리합니다 */
    return sendRaw({ topic: RT.topic, event: 'broadcast', ref: String(++RT.n), payload: { type: 'broadcast', event: ev, payload: payload } });
  }

  function rtOpen(code) {
    rtStop();
    RT.topic = 'realtime:' + CH_PREFIX + code;
    RT.retry = 0;
    RT.joined = false;
    connect(RT.gen);
  }
  function rtStop() {
    RT.gen++;
    if (RT.timer) { clearTimeout(RT.timer); RT.timer = null; }
    if (RT.trackTimer) { clearTimeout(RT.trackTimer); RT.trackTimer = null; }
    stopHb();
    if (RT.ws) {
      var w = RT.ws; RT.ws = null;
      try { w.onopen = w.onmessage = w.onclose = w.onerror = null; w.close(); } catch (e) { }
    }
    RT.joined = false;
  }
  function connect(gen) {
    if (gen !== RT.gen) return;
    setConn('mid');
    var ws;
    try { ws = new WebSocket(SB_WS); } catch (e) { setConn('off'); retryLater(gen); return; }
    RT.ws = ws;
    ws.onopen = function () {
      if (gen !== RT.gen) return;
      RT.joinRef = String(++RT.n);
      sendRaw({ topic: RT.topic, event: 'phx_join', ref: RT.joinRef, payload: { config: { broadcast: { ack: true, self: false }, presence: { key: RT.key } } } });
    };
    ws.onmessage = function (ev) {
      if (gen !== RT.gen) return;
      var msg;
      try { msg = JSON.parse(ev.data); } catch (e) { return; }
      handleMsg(msg);
    };
    ws.onclose = function () {
      if (gen !== RT.gen) return;
      RT.ws = null; RT.joined = false;
      stopHb(); setConn('off'); retryLater(gen);
    };
    ws.onerror = function () { try { ws.close(); } catch (e) { } };
  }
  function retryLater(gen) {
    if (gen !== RT.gen) return;
    if (RT.timer) clearTimeout(RT.timer);
    RT.retry = Math.min(RT.retry + 1, 6);
    var waits = [1200, 2200, 3500, 5000, 8000, 12000];
    var wait = waits[Math.min(RT.retry - 1, waits.length - 1)];
    RT.timer = setTimeout(function () { RT.timer = null; connect(gen); }, wait);
  }
  function startHb() {
    stopHb();
    RT.hb = setInterval(function () {
      sendRaw({ topic: 'phoenix', event: 'heartbeat', payload: {}, ref: String(++RT.n) });
    }, 25000);
  }
  function stopHb() { if (RT.hb) { clearInterval(RT.hb); RT.hb = null; } }

  function presenceMeta() {
    if (S.role === 'guide') return { role: 'guide', name: S.guideName || '', tour: S.tour || '', at: Date.now() };
    return { role: 'guest', lang: S.lang, at: Date.now() };
  }
  function trackPresence(force) {
    if (!RT.joined) return;
    if (RT.trackTimer) clearTimeout(RT.trackTimer);
    RT.trackTimer = setTimeout(function () {
      RT.trackTimer = null;
      if (!RT.joined) return;
      RT.lastTrack = Date.now();
      sendRaw({ topic: RT.topic, event: 'presence', ref: String(++RT.n), payload: { type: 'presence', event: 'track', payload: presenceMeta() } });
    }, force ? 0 : 350);
  }

  function handleMsg(msg) {
    var ev = msg && msg.event;
    if (ev === 'phx_reply') {
      if (msg.ref === RT.joinRef) {
        if (msg.payload && msg.payload.status === 'ok') {
          RT.joined = true; RT.retry = 0; setConn('on'); startHb(); trackPresence(true); onJoined();
        } else {
          setConn('off');
        }
      }
      return;
    }
    if (ev === 'presence_state') { applyPresenceState(msg.payload || {}); return; }
    if (ev === 'presence_diff') { applyPresenceDiff(msg.payload || {}); return; }
    if (ev === 'broadcast' && msg.payload) {
      var evn = msg.payload.event, pl = msg.payload.payload || {};
      if (evn === 'caption') onCaption(pl);
      else if (evn === 'urgent') onUrgent(pl);
      else if (evn === 'clear') onClear(pl);
      else if (evn === 'hello') onHello(pl);
      else if (evn === 'sos') onSos(pl);
      return;
    }
  }
  function onJoined() {
    if (S.role === 'guest') broadcast('hello', { role: 'guest', at: Date.now() });
  }
  var lastHelloResync = 0;
  function onHello(pl) {
    if (S.role !== 'guide') return;
    if (pl && pl.role === 'guide') return;
    var now = Date.now();
    if (now - lastHelloResync < 500) return;
    lastHelloResync = now;
    if (S.lastSent) broadcast('caption', S.lastSent);
    if (S.urgentActive && S.urgent) broadcast('urgent', S.urgent);
  }

  function applyPresenceState(state) {
    S.guests = {};
    Object.keys(state || {}).forEach(function (k) {
      var metas = (state[k] && state[k].metas) || [];
      if (metas.length) S.guests[k] = metas[metas.length - 1];
    });
    onPresence();
  }
  function applyPresenceDiff(diff) {
    var j = (diff && diff.joins) || {}, l = (diff && diff.leaves) || {};
    Object.keys(l).forEach(function (k) { delete S.guests[k]; });
    Object.keys(j).forEach(function (k) {
      var metas = (j[k] && j[k].metas) || [];
      if (metas.length) S.guests[k] = metas[metas.length - 1];
    });
    onPresence();
  }
  function guestCount() {
    var n = 0;
    Object.keys(S.guests || {}).forEach(function (k) { var m = S.guests[k]; if (m && m.role === 'guest') n++; });
    return n;
  }
  function onPresence() {
    if (S.role === 'guide') {
      var n = guestCount();
      var el = $('#guestCount'); if (el) el.textContent = String(n);
      var dot = $('#guestsDot'); if (dot) dot.dataset.zero = n ? 'false' : 'true';
    } else {
      var t = '', g = '';
      Object.keys(S.guests || {}).forEach(function (k) {
        var m = S.guests[k];
        if (m && m.role === 'guide') { if (m.tour) t = m.tour; if (m.name) g = m.name; }
      });
      if (t !== S.gTour || g !== S.gGuide) { S.gTour = t; S.gGuide = g; renderGuestHeader(); }
    }
  }

  function connLabel(state) {
    if (S.role === 'guest') return UT(state === 'on' ? 'connOn' : (state === 'mid' ? 'connMid' : 'connOff'));
    return state === 'on' ? '실시간 연결됨' : (state === 'mid' ? '연결 중…' : '재연결 시도 중');
  }
  function setConn(state) {
    S.conn = state;
    var b = $('#connBadge'); if (!b) return;
    b.dataset.state = state;
    var t = $('#connText'); if (t) t.textContent = connLabel(state);
  }

  /* ---- 방송 이벤트 수신 ---- */
  function onCaption(pl) {
    if (S.role !== 'guest') return;
    if (!pl || !pl.text) return;
    S.latest = {
      id: pl.id || uid('c'), text: String(pl.text), srcLang: pl.srcLang || 'ko', ts: pl.ts || Date.now(),
      guideName: pl.guideName || '', tour: pl.tour || '',
      phraseIdx: (typeof pl.phraseIdx === 'number') ? pl.phraseIdx : -1
    };
    if (pl.tour) S.gTour = pl.tour;
    if (pl.guideName) S.gGuide = pl.guideName;
    renderGuestHeader();
    renderSubtitle();
  }
  function onUrgent(pl) {
    if (S.role !== 'guest') return;
    if (pl && pl.active) {
      S.urgent = { id: pl.id || ('u' + (pl.ts || Date.now())), active: true, text: pl.text || '', ts: pl.ts || Date.now(), phraseIdx: (typeof pl.phraseIdx === 'number') ? pl.phraseIdx : -1 };
      S.dismissedEmg = null;
    } else {
      S.urgent = null;
    }
    renderEmergencyBanner();
  }
  function onClear() {
    if (S.role !== 'guest') return;
    S.latest = null;
    renderSubtitle();
  }
  function onSos(pl) {
    if (S.role !== 'guide') return;
    S.sos = { ts: (pl && pl.ts) || Date.now(), lang: (pl && pl.lang) || '', text: (pl && pl.text) || '' };
    pushLog({ kind: 'sos', ts: S.sos.ts, text: '손님 긴급 SOS 요청' });
    renderGuideSos();
    renderLog();
    toast('🆘 손님 긴급 SOS 요청이 도착했습니다');
  }

  /* ============================================================ 번역 (기존 genie-api 재사용) */
  var TR_ONLY_CHAT = { pt: 1, mn: 1 };
  var CHAT_LANG_NAME = { en: 'English', ja: 'Japanese', 'zh-CN': 'Simplified Chinese', 'zh-TW': 'Traditional Chinese', vi: 'Vietnamese', th: 'Thai', id: 'Indonesian', es: 'Spanish', fr: 'French', de: 'German', ru: 'Russian', ar: 'Arabic', pt: 'Portuguese', mn: 'Mongolian' };
  var trMem = null, trSaveT = null, trBusy = {}, trFail = {};

  function trLoad() {
    if (trMem) return trMem;
    try { trMem = JSON.parse(localStorage.getItem(LS_TR) || '{}') || {}; } catch (e) { trMem = {}; }
    return trMem;
  }
  function trSaveSoon() {
    if (trSaveT) return;
    trSaveT = setTimeout(function () {
      trSaveT = null;
      try {
        var mem = trLoad(); var keys = Object.keys(mem);
        if (keys.length > 240) keys.slice(0, keys.length - 240).forEach(function (k) { delete mem[k]; });
        localStorage.setItem(LS_TR, JSON.stringify(mem));
      } catch (e) { }
    }, 400);
  }
  function trKey(lang, text) { return lang + '|' + text; }
  function trCacheGet(k) { return trLoad()[k] || null; }
  function trCacheSet(k, v) { var m = trLoad(); m[k] = v; trSaveSoon(); }
  function trFailHas(k) { return !!trFail[k] && (Date.now() - trFail[k] < 60000); }

  function callTranslate(text, to) {
    return fetch(WORKER + '/api/translate', {
      method: 'POST', cache: 'no-store',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: text, from: 'ko', to: to, site: 'mantoman' })
    }).then(function (r) {
      return r.json().catch(function () { return null; }).then(function (j) {
        if (!r.ok || !j || !j.ok || !j.text) throw new Error('translate failed');
        return String(j.text).trim();
      });
    });
  }
  function callChatTranslate(text, to) {
    var target = CHAT_LANG_NAME[to] || 'English';
    var prompt = 'Translate the message below into ' + target + '. Output only the translation, with no explanation and no quotes.\n\n' + text;
    return fetch(WORKER + '/api/chat', {
      method: 'POST', cache: 'no-store',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lang: 'en', site: 'mantoman', messages: [{ role: 'user', content: prompt }] })
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j || !j.ok || !j.reply) throw new Error('chat translate failed');
      return String(j.reply).trim();
    });
  }
  function requestTr(text, lang) {
    if (!text || !lang || lang === 'ko') return;
    var k = trKey(lang, text);
    if (trBusy[k] || trCacheGet(k)) return;
    trBusy[k] = true;
    delete trFail[k];
    var p;
    if (TR_ONLY_CHAT[lang]) p = callChatTranslate(text, lang).catch(function () { return callTranslate(text, lang); });
    else p = callTranslate(text, lang).catch(function () { return callChatTranslate(text, lang); });
    p.then(function (out) {
      trBusy[k] = false;
      if (out) trCacheSet(k, out);
      if (S.role === 'guest' && S.lang === lang) { renderEmergencyBanner(); renderSubtitle(); }
    }).catch(function () {
      trBusy[k] = false;
      trFail[k] = Date.now();
      if (S.role === 'guest' && S.lang === lang) { renderEmergencyBanner(); renderSubtitle(); }
    });
  }

  function builtinFor(e, lang) {
    if (!e) return null;
    if (typeof e.phraseIdx === 'number' && e.phraseIdx >= 0 && e.phraseIdx < PHRASES.length) {
      var t = PHRASES[e.phraseIdx].tr[lang];
      return t || null;
    }
    return null;
  }
  function subView(e, lang) {
    var L = LANG_BY[lang] || LANG_BY.en;
    if (lang === 'ko') return { text: e.text, badge: '', ready: true, speak: e.text, bcp: 'ko-KR', from: UT('fromGuide') };
    var bi = builtinFor(e, lang);
    if (bi) return { text: bi, badge: 'badgeBuiltin', ready: true, speak: bi, bcp: L.bcp, from: UT('fromTr').replace('{lang}', L.name) };
    var k = trKey(lang, e.text);
    var c = trCacheGet(k);
    if (c) return { text: c, badge: 'badgeAuto', ready: true, speak: c, bcp: L.bcp, from: UT('fromTr').replace('{lang}', L.name) };
    if (trFailHas(k)) return { text: e.text, badge: 'badgeOrig', ready: false, speak: e.text, bcp: 'ko-KR', from: UT('fromTrFail') };
    requestTr(e.text, lang);
    return { text: e.text, badge: 'badgeTr', ready: false, speak: e.text, bcp: 'ko-KR', from: UT('fromTrBusy') };
  }
  function urgentView(e, lang) {
    var L = LANG_BY[lang] || LANG_BY.en;
    if (lang === 'ko') return { text: e.text, ready: true, speak: e.text, bcp: 'ko-KR' };
    var bi = builtinFor(e, lang);
    if (bi) return { text: bi, ready: true, speak: bi, bcp: L.bcp };
    var k = trKey(lang, e.text);
    var c = trCacheGet(k);
    if (c) return { text: c, ready: true, speak: c, bcp: L.bcp };
    if (trFailHas(k)) return { text: e.text, ready: false, speak: e.text, bcp: 'ko-KR' };
    requestTr(e.text, lang);
    return { text: e.text, ready: false, speak: e.text, bcp: 'ko-KR' };
  }

  /* ============================================================ 무료 듣기 (speechSynthesis) */
  function speakRaw(text, bcp) {
    if (!text) return false;
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      toast('이 브라우저는 무료 듣기(음성 합성)를 지원하지 않습니다');
      return false;
    }
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = bcp || 'ko-KR';
      u.rate = 0.92;
      u.pitch = 1;
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }
  function stopSpeak() { try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) { } }

  var lastSpokenKey = '', lastEmgSpokenKey = '';
  function speakCurrent() {
    if (!S.latest) { toast(UT('noSub')); return; }
    var v = subView(S.latest, S.lang);
    if (v.ready) { lastSpokenKey = S.latest.id + '|' + S.lang + '|1'; speakRaw(v.speak, v.bcp); }
    else { speakRaw(S.latest.text, 'ko-KR'); }
  }

  /* ============================================================ 가이드 송신 동작 */
  var MIC_NOTE = {
    idle: '탭하면 브라우저 음성인식으로 한국어 자막을 실시간 송출합니다. 미지원·권한 거부 시 빠른 멘트·직접 입력을 쓰세요.',
    live: '🎙 음성인식 중 — 한국어로 말하면 문장이 끝날 때마다 자동 송출됩니다.',
    noSupport: '이 브라우저는 음성 인식을 지원하지 않습니다 — 아래 빠른 멘트·직접 입력으로 송출하세요.',
    denied: '마이크 권한이 거부되었습니다 — 주소창의 사이트 설정에서 마이크를 허용하거나, 아래 빠른 멘트·직접 입력을 사용하세요.',
    network: '음성인식 서버에 연결할 수 없습니다 — 아래 빠른 멘트·직접 입력으로 송출하세요.',
    noMic: '마이크를 찾을 수 없습니다 — 연결을 확인하거나 아래 빠른 멘트·직접 입력을 사용하세요.',
    generic: '음성 인식 오류가 났습니다 — 다시 시도하거나 빠른 멘트·직접 입력을 사용하세요.'
  };
  var MIC = { active: false, rec: null, wanted: false, restartT: null, lastSent: '', lastSentAt: 0 };

  function setMicNote(msg, warn) {
    var n = $('#micNote');
    if (n) { n.textContent = msg; n.classList.toggle('warn', !!warn); }
  }
  function setMicUI(on, note, warn) {
    MIC.active = !!on;
    S.onAir = !!on;
    var btn = $('#micBtn'); if (btn) btn.classList.toggle('live', !!on);
    var lbl = $('#micLabel'); if (lbl) lbl.textContent = on ? '마이크 방송 일시정지' : '마이크 방송 시작';
    var pill = $('#onairPill'); if (pill) pill.dataset.on = on ? 'true' : 'false';
    var ot = $('#onairText'); if (ot) ot.textContent = on ? 'ON AIR' : '대기 중';
    if (note) setMicNote(note, warn);
  }
  function startMic() {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { setMicUI(false, MIC_NOTE.noSupport, true); toast('이 브라우저는 음성 인식을 지원하지 않습니다 — 빠른 멘트·직접 입력을 사용하세요'); return; }
    if (MIC.rec) { try { MIC.rec.abort(); } catch (e) { } MIC.rec = null; }
    try {
      var rec = new SR();
      rec.lang = 'ko-KR';
      rec.continuous = true;
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      MIC.wanted = true;
      rec.onstart = function () { if (MIC.wanted) setMicUI(true, MIC_NOTE.live); };
      rec.onresult = function (ev) {
        if (!MIC.wanted) return;
        var interim = '';
        for (var i = ev.resultIndex; i < ev.results.length; i++) {
          var r = ev.results[i];
          var t = (r[0] && r[0].transcript ? r[0].transcript : '').trim();
          if (r.isFinal) {
            if (t && !(t === MIC.lastSent && Date.now() - MIC.lastSentAt < 2500)) {
              MIC.lastSent = t; MIC.lastSentAt = Date.now();
              sendCaption(t, -1);
            }
          } else if (t) { interim += t; }
        }
        if (interim && MIC.wanted) setMicNote('🎙 듣는 중… ' + interim.slice(-60));
      };
      rec.onerror = function (ev) {
        var err = ev && ev.error;
        if (err === 'no-speech' || err === 'aborted') return;
        MIC.wanted = false;
        try { rec.abort(); } catch (e) { }
        if (MIC.rec === rec) MIC.rec = null;
        var msg = MIC_NOTE.generic;
        if (err === 'not-allowed' || err === 'service-not-allowed') msg = MIC_NOTE.denied;
        else if (err === 'network') msg = MIC_NOTE.network;
        else if (err === 'audio-capture') msg = MIC_NOTE.noMic;
        else if (err === 'language-not-supported') msg = MIC_NOTE.noSupport;
        setMicUI(false, msg, true);
        toast('음성 인식을 시작하지 못했습니다 — 직접 입력·빠른 멘트를 사용하세요');
      };
      rec.onend = function () {
        if (MIC.rec !== rec) return;
        if (MIC.wanted && MIC.active) {
          MIC.restartT = setTimeout(function () {
            MIC.restartT = null;
            if (MIC.wanted && MIC.active) { try { rec.start(); } catch (e) { } }
          }, 300);
        } else if (!MIC.wanted) { MIC.rec = null; }
      };
      MIC.rec = rec;
      setMicUI(true, MIC_NOTE.live);
      rec.start();
    } catch (e) {
      MIC.wanted = false; MIC.rec = null;
      setMicUI(false, MIC_NOTE.noSupport, true);
      toast('음성 인식을 시작하지 못했습니다 — 직접 입력·빠른 멘트를 사용하세요');
    }
  }
  function stopMic() {
    MIC.wanted = false;
    if (MIC.restartT) { clearTimeout(MIC.restartT); MIC.restartT = null; }
    if (MIC.rec) {
      var r = MIC.rec; MIC.rec = null;
      try { r.onend = null; r.onerror = null; r.onresult = null; r.abort(); } catch (e) { }
    }
    setMicUI(false, MIC_NOTE.idle);
  }
  function toggleMic() { if (MIC.active) stopMic(); else startMic(); }

  function sendCaption(text, phraseIdx) {
    text = String(text == null ? '' : text).replace(/\s+/g, ' ').trim();
    if (!text) return false;
    if (!RT.joined) { toast('실시간 연결이 끊겨 송출하지 못했습니다 — 재연결을 기다려 주세요'); return false; }
    if (typeof phraseIdx !== 'number') phraseIdx = phraseIndexFor(text);
    var e = { id: uid('c'), text: text, srcLang: 'ko', ts: Date.now(), guideName: S.guideName || '', tour: S.tour || '', phraseIdx: phraseIdx };
    S.lastSent = e;
    S.latest = e;
    pushLog({ id: e.id, kind: 'caption', ts: e.ts, text: text, phraseIdx: phraseIdx });
    renderLog();
    var ok = broadcast('caption', e);
    if (!ok) toast('송출하지 못했습니다 — 연결을 확인해 주세요');
    return ok;
  }
  function sendUrgent() {
    if (!RT.joined) { toast('실시간 연결이 끊겨 송출하지 못했습니다 — 재연결을 기다려 주세요'); return false; }
    var inp = $('#urgentInput');
    var text = String((inp && inp.value) || '').replace(/\s+/g, ' ').trim() || PHRASES[3].ko;
    var idx = phraseIndexFor(text);
    var e = { id: uid('e'), active: true, text: text, ts: Date.now(), phraseIdx: idx };
    S.urgent = e;
    S.urgentActive = true;
    pushLog({ id: e.id, kind: 'urgent', ts: e.ts, text: text, phraseIdx: idx });
    broadcast('urgent', e);
    renderUrgentUI();
    renderLog();
    toast('🚨 긴급 집결 공지를 송출했습니다');
    return true;
  }
  function clearUrgent() {
    if (!S.urgentActive) return;
    S.urgent = null;
    S.urgentActive = false;
    broadcast('urgent', { active: false, ts: Date.now() });
    renderUrgentUI();
    toast('긴급 공지를 해제했습니다');
  }
  function clearLog() {
    S.log = [];
    saveLog();
    S.lastSent = null;
    S.latest = null;
    broadcast('clear', { ts: Date.now() });
    renderLog();
    toast('기록을 비웠습니다 — 손님 화면 자막도 지워집니다');
  }

  /* ---- 방 코드 · 새 방 ---- */
  function activeActivity() { return guestCount() > 0 || (S.log && S.log.length > 0); }
  function switchRoom(code) {
    S.roomCode = code;
    S.latest = null; S.lastSent = null; S.urgent = null; S.urgentActive = false; S.dismissedEmg = null;
    S.gTour = ''; S.gGuide = ''; S.sos = null;
    if (S.role === 'guide') { saveGuideState(); loadLog(); }
    renderGuideSos();
    renderRoomUI();
    renderLog();
    renderSubtitle();
    renderEmergencyBanner();
    renderGuestHeader();
    rtOpen(code);
  }
  function applyCodeFromInput() {
    var inp = $('#roomCode');
    if (!inp) return;
    var code = normalizeRoom(inp.value);
    if (!code) { inp.value = S.roomCode; toast('방 코드를 입력해 주세요 (영문·숫자·하이픈)'); return; }
    inp.value = code;
    if (code !== S.roomCode) {
      if (activeActivity() && !window.confirm('방 코드를 ' + code + ' 로 바꾸면 지금 손님 연결이 새 방으로 이동합니다. 바꿀까요?')) {
        inp.value = S.roomCode; return;
      }
      switchRoom(code);
      toast('방 코드를 ' + code + ' 로 바꿨습니다');
    }
  }
  function rollCode() {
    var code = genRoomCode();
    if (activeActivity() && !window.confirm('새 방 코드 ' + code + ' 로 바꾸면 지금 손님 연결이 새 방으로 이동합니다. 바꿀까요?')) return;
    var inp = $('#roomCode'); if (inp) inp.value = code;
    switchRoom(code);
    toast('새 방 코드 ' + code);
  }
  function newRoom() {
    var code = genRoomCode();
    if (activeActivity() && !window.confirm('새 방을 만들면 지금 QR 링크와 손님 연결이 새 방으로 바뀝니다. 새 방을 만들까요?')) return;
    var inp = $('#roomCode'); if (inp) inp.value = code;
    switchRoom(code);
    toast('새 방을 만들었습니다 · 방 코드 ' + code);
  }
  function shareLink() {
    var url = roomLink();
    var title = '엠톡 가이드 — ' + (S.tour || '실시간 투어 자막');
    if (navigator.share) {
      try { navigator.share({ title: title, text: 'QR·링크로 1탭 입장 — 실시간 가이드 자막 (방 코드 ' + S.roomCode + ')', url: url }).catch(function () { }); return; } catch (e) { }
    }
    copyText(url, '손님 접속 링크를 복사했습니다');
  }
  function openGuestTab() { try { window.open(roomLink(), '_blank'); } catch (e) { location.href = roomLink(); } }

  /* ============================================================ 렌더링 */
  function renderQR() {
    var url = roomLink();
    var box = $('#qrBox');
    if (box) {
      try { box.innerHTML = QRCodeLite.toSvg(url, { dark: '#052b29', label: '손님 접속용 QR 코드 · 방 코드 ' + S.roomCode }); }
      catch (e) { box.textContent = 'QR 생성 실패'; }
    }
    var lk = $('#qrLink'); if (lk) lk.textContent = url.replace(/^https?:\/\//, '');
  }
  function renderPhraseButtons() {
    var html = PHRASES.map(function (p, i) {
      return '<button type="button" class="phrase-btn" data-idx="' + i + '"><span class="num">' + (i + 1) + '</span><span>' + esc(p.ko) + '</span></button>';
    }).join('');
    $('#phraseGrid').innerHTML = html;
    $$('#phraseGrid .phrase-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var i = Number(btn.dataset.idx);
        sendCaption(PHRASES[i].ko, i);
      });
    });
  }
  function renderLangChips() {
    var html = LANGS.map(function (l) {
      var on = (l.code === S.lang);
      return '<button type="button" class="lang-chip' + (on ? ' on' : '') + '" role="tab" aria-selected="' + (on ? 'true' : 'false') + '" data-code="' + esc(l.code) + '">' + esc(l.name) + '</button>';
    }).join('');
    $('#langRow').innerHTML = html;
    $$('#langRow .lang-chip').forEach(function (chip) {
      chip.addEventListener('click', function () { setLang(chip.dataset.code); });
    });
  }
  function setLang(code) {
    if (!LANG_BY[code] || code === S.lang) return;
    S.lang = code;
    savePref();
    Object.keys(trFail).forEach(function (k) { if (k.indexOf(code + '|') === 0) delete trFail[k]; });
    $$('#langRow .lang-chip').forEach(function (chip) {
      var on = chip.dataset.code === code;
      chip.classList.toggle('on', on);
      chip.setAttribute('aria-selected', on ? 'true' : 'false');
      if (on) {
        var row = $('#langRow');
        var target = chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2;
        try { row.scrollTo({ left: Math.max(0, target), behavior: 'smooth' }); } catch (e) { row.scrollLeft = Math.max(0, target); }
      }
    });
    trackPresence(false);
    applyGuestLang();
  }
  function renderGuestHeader() {
    var gt = $('#guestTour'); if (gt) gt.textContent = (S.role === 'guest' && S.gTour) ? S.gTour : UT('tourDefault');
    var gr = $('#guestRoomCap'); if (gr) gr.textContent = UT('roomCap') + ' ' + S.roomCode;
    var gs = $('#guestSub'); if (gs) gs.textContent = UT('guestSub');
  }
  function renderUrgentUI() {
    var b = $('#clearEmergencyBtn'); if (b) b.hidden = !S.urgentActive;
  }
  function renderGuideSos() {
    var el = $('#guideSosAlert'); if (!el) return;
    if (!S.sos) { el.hidden = true; return; }
    el.hidden = false;
    var t = $('#guideSosText');
    if (t) t.textContent = '방 코드 ' + S.roomCode + ' · ' + hhmmss(S.sos.ts) + ' · 손님이 긴급 도움을 요청했습니다. 바로 확인해 주세요.';
  }
  function renderLog() {
    var list = $('#logList'); if (!list) return;
    var log = S.log || [];
    var c = $('#logCount'); if (c) c.textContent = log.length + '건';
    if (!log.length) { list.innerHTML = '<li class="log-empty">아직 송출한 안내문이 없습니다. 빠른 멘트를 누르거나 직접 입력해 보세요.</li>'; return; }
    list.innerHTML = log.map(function (e) {
      var tag = e.kind === 'urgent' ? '<span class="tag">긴급</span>' : (e.kind === 'sos' ? '<span class="tag sos">SOS</span>' : '');
      return '<li class="log-item' + (e.kind === 'urgent' ? ' emg' : '') + '"><span class="t">' + hhmmss(e.ts) + '</span>' + tag + '<span class="txt">' + esc(e.text) + '</span></li>';
    }).join('');
  }
  function renderRoomUI() {
    var inp = $('#roomCode'); if (inp && document.activeElement !== inp) inp.value = S.roomCode;
    var tn = $('#tourName'); if (tn && document.activeElement !== tn) tn.value = S.tour;
    var gn = $('#guideName'); if (gn && document.activeElement !== gn) gn.value = S.guideName;
    renderQR();
    renderUrgentUI();
    renderGuestHeader();
    if (S.role === 'guide') {
      var el = $('#guestCount'); if (el) el.textContent = String(guestCount());
      var dot = $('#guestsDot'); if (dot) dot.dataset.zero = guestCount() ? 'false' : 'true';
    }
  }

  function renderSubtitle() {
    if (S.role !== 'guest') return;
    var e = S.latest;
    var L = LANG_BY[S.lang] || LANG_BY.en;
    var subText = $('#subText'); if (!subText) return;
    var subLang = $('#subLang'); if (subLang) subLang.textContent = L.name;
    var badge = $('#subBadge');
    if (!e) {
      subText.classList.add('placeholder');
      subText.textContent = UT('empty');
      subText.setAttribute('lang', L.code === 'ko' ? 'ko' : L.code);
      if (L.rtl) subText.setAttribute('dir', 'rtl'); else subText.removeAttribute('dir');
      if (badge) badge.hidden = true;
      var tm = $('#subTime'); if (tm) tm.textContent = '';
      var fr = $('#subFrom'); if (fr) fr.textContent = UT('fromGuide');
      lastSpokenKey = '';
      return;
    }
    var v = subView(e, S.lang);
    subText.classList.remove('placeholder');
    subText.textContent = v.text;
    subText.setAttribute('lang', L.code === 'ko' ? 'ko' : L.code);
    if (L.rtl) subText.setAttribute('dir', 'rtl'); else subText.removeAttribute('dir');
    if (badge) {
      if (v.badge) { badge.hidden = false; badge.textContent = UT(v.badge); badge.dataset.b = v.badge; }
      else { badge.hidden = true; }
    }
    var tm2 = $('#subTime'); if (tm2) tm2.textContent = hhmmss(e.ts);
    var fr2 = $('#subFrom'); if (fr2) fr2.textContent = v.from;
    var sig = e.id + '|' + S.lang + '|' + (v.ready ? 1 : 0);
    if (v.ready && S.ttsOn && sig !== lastSpokenKey) { lastSpokenKey = sig; speakRaw(v.speak, v.bcp); }
    if (!v.ready) lastSpokenKey = '';
  }

  function renderEmergencyBanner() {
    if (S.role !== 'guest') { var b0 = $('#emgBanner'); if (b0) b0.hidden = true; return; }
    var emg = S.urgent;
    var banner = $('#emgBanner'); if (!banner) return;
    var show = !!emg && emg.id !== S.dismissedEmg;
    banner.hidden = !show;
    if (!show) { lastEmgSpokenKey = ''; return; }
    var L = LANG_BY[S.lang] || LANG_BY.en;
    var tag = $('#emgTag'); if (tag) tag.textContent = UT('emgLabel');
    var v = urgentView(emg, S.lang);
    var t = $('#emgText');
    if (t) {
      t.textContent = v.text;
      if (L.rtl) t.setAttribute('dir', 'rtl'); else t.removeAttribute('dir');
    }
    var sig = 'emg|' + emg.id + '|' + S.lang + '|' + (v.ready ? 1 : 0);
    if (v.ready && S.ttsOn && sig !== lastEmgSpokenKey) { lastEmgSpokenKey = sig; speakRaw(v.speak, v.bcp); }
  }

  function applyGuestLang() {
    if (S.role !== 'guest') { setConn(S.conn); return; }
    var L = LANG_BY[S.lang] || LANG_BY.en;
    var v = $('#view-guest');
    if (v) { v.setAttribute('lang', L.code === 'ko' ? 'ko' : L.code); v.setAttribute('dir', L.rtl ? 'rtl' : 'ltr'); }
    $$('[data-gk]').forEach(function (el) { el.textContent = UT(el.dataset.gk); });
    var now = $('#langNow'); if (now) now.textContent = L.name;
    var subLang = $('#subLang'); if (subLang) subLang.textContent = L.name;
    var card = $('#subtitleCard'); if (card) { card.dataset.size = S.fontSize; card.dataset.theme = S.theme; }
    $$('#sizeSeg button').forEach(function (b) { b.classList.toggle('on', b.dataset.size === S.fontSize); });
    $$('#themeSeg button').forEach(function (b) { b.classList.toggle('on', b.dataset.theme === S.theme); });
    var tt = $('#ttsToggle'); if (tt) tt.setAttribute('aria-checked', S.ttsOn ? 'true' : 'false');
    var note = $('#ttsNote');
    if (note) { note.dataset.gk = S.ttsOn ? 'ttsOn' : 'ttsOff'; note.textContent = UT(note.dataset.gk); }
    setConn(S.conn);
    renderGuestHeader();
    renderSubtitle();
    renderEmergencyBanner();
  }

  function renderRole() {
    var isGuest = S.role === 'guest';
    document.body.dataset.role = S.role;
    var vg = $('#view-guide'), vguest = $('#view-guest');
    if (vg) vg.hidden = isGuest;
    if (vguest) vguest.hidden = !isGuest;
    var bb = $('#bottombar'); if (bb) bb.hidden = !isGuest;
    var sw = $('#roleSwitchWrap'); if (sw) sw.hidden = isGuest && S.fromQr;
    $$('#roleSwitch button').forEach(function (b) {
      var on = b.dataset.role === S.role;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    var bs = $('#brandSub'); if (bs) bs.textContent = isGuest ? UT('rxLabel') : '실시간 송수신기';
  }

  function setRole(next) {
    if (next !== 'guide' && next !== 'guest') return;
    if (next === S.role) return;
    S.role = next;
    if (next === 'guest') {
      if (!S.latest && S.lastSent) S.latest = S.lastSent;
    }
    try {
      var u = new URL(location.href);
      if (next === 'guest') { u.searchParams.delete('room'); u.searchParams.set('role', 'guest'); }
      else { u.searchParams.delete('role'); u.searchParams.delete('room'); }
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    } catch (e) { }
    renderRole();
    if (next === 'guide') {
      renderRoomUI(); renderLog(); renderGuideSos();
      setConn(S.conn);
    } else {
      applyGuestLang();
      renderGuestHeader();
    }
    renderUrgentUI();
    rtOpen(S.roomCode);
    var sc = $('#screen'); if (sc) sc.scrollTop = 0;
    try { window.scrollTo(0, 0); } catch (e) { }
  }

  /* ============================================================ 시트 (오늘 일정 · 집결지 지도 · 24시간 SOS) */
  var SHEETS = {
    schedule: {
      titleKey: 'barSchedule',
      html: [
        '<div class="tl-item now"><div class="tl-time">09:30</div><div class="tl-body"><b>경복궁 정문 앞 집결</b><p>가이드 확인 후 입장</p></div></div>',
        '<div class="tl-item"><div class="tl-time">09:40</div><div class="tl-body"><b>근정전 · 사정전 관람</b><p>실시간 자막으로 해설을 들으며 이동</p></div></div>',
        '<div class="tl-item"><div class="tl-time">10:40</div><div class="tl-body"><b>국립민속박물관 앞 이동</b><p>도보 5분 · 화장실 안내</p></div></div>',
        '<div class="tl-item"><div class="tl-time">11:20</div><div class="tl-body"><b>북촌 한옥마을 산책</b><p>자유 촬영 15분 · 골목에서는 가이드를 따라 주세요</p></div></div>',
        '<div class="tl-item"><div class="tl-time">12:00</div><div class="tl-body"><b>투어 종료</b><p>정문 앞 해산 · 종료 후 자유 일정</p></div></div>',
        '<p class="sheet-note">※ 예시 일정입니다. 현장 상황에 따라 시간이 달라질 수 있습니다.</p>'
      ].join('')
    },
    map: {
      titleKey: 'barMap',
      html: [
        '<svg class="map-svg" viewBox="0 0 320 200" role="img" aria-label="경복궁 정문 앞 집결지 약도">',
        '<defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8f7f4"/><stop offset="1" stop-color="#d6efeb"/></linearGradient></defs>',
        '<rect width="320" height="200" rx="16" fill="url(#mg)"/>',
        '<path d="M0 152 H320" stroke="#ffffff" stroke-width="18"/>',
        '<path d="M0 152 H320" stroke="#bfe3de" stroke-width="1.5" stroke-dasharray="6 6"/>',
        '<path d="M52 0 V200" stroke="#ffffff" stroke-width="10"/>',
        '<path d="M262 34 V152" stroke="#ffffff" stroke-width="8"/>',
        '<rect x="30" y="24" width="212" height="106" rx="12" fill="#f7fdfc" stroke="#0d9488" stroke-width="2" stroke-dasharray="5 4"/>',
        '<rect x="118" y="58" width="56" height="34" rx="4" fill="#0d9488" opacity=".16" stroke="#0a7c7a" stroke-width="1.5"/>',
        '<text x="146" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="#0a5c59">근정전</text>',
        '<text x="46" y="44" font-size="11" font-weight="800" fill="#0a7c7a">경복궁</text>',
        '<rect x="128" y="139" width="36" height="22" rx="4" fill="#08302e"/>',
        '<circle cx="146" cy="150" r="19" fill="#ea580c" opacity=".18"/>',
        '<circle cx="146" cy="150" r="10" fill="#ea580c" stroke="#ffffff" stroke-width="2.5"/>',
        '<circle cx="146" cy="150" r="3.4" fill="#ffffff"/>',
        '<text x="146" y="190" text-anchor="middle" font-size="11.5" font-weight="800" fill="#c2410c">집결지 · 정문 앞 · 오후 3시</text>',
        '<text x="190" y="176" font-size="10" fill="#37706b">사직로</text>',
        '</svg>',
        '<div class="map-meta"><span class="map-chip">📍 서울 종로구 사직로 161 · 경복궁 정문(광화문) 앞</span><span class="map-chip">⏰ 집결 오후 3시 정각</span></div>',
        '<p class="sheet-note">※ 예시 약도입니다. 외부 지도 앱으로 이동하지 않고 이 화면 안에서만 안내합니다.</p>'
      ].join('')
    },
    sos: {
      titleKey: 'barSos',
      html: [
        '<div class="sos-hero"><div class="sos-ring" aria-hidden="true">🆘</div><div><b>가이드에게 긴급 SOS 보내기</b><p>길을 잃었거나 긴급 상황이면 버튼을 누르세요. 지금 접속해 있는 가이드 화면에 바로 표시됩니다.</p></div></div>',
        '<button type="button" class="big-call-btn" id="sosSendBtn">🆘 가이드에게 긴급 SOS 보내기</button>',
        '<div class="sos-grid"><a class="sos-item" href="tel:119"><span>응급 구조</span><b>📞 119</b></a><a class="sos-item" href="tel:1330"><span>관광통역안내</span><b>📞 1330</b></a></div>',
        '<p class="sheet-note">※ 119·1330은 공공 긴급·관광안내 번호입니다. 가이드에게 보내는 SOS는 가이드가 접속 중일 때 즉시 표시됩니다.</p>'
      ].join('')
    }
  };

  var lastFocus = null;
  function openSheet(key) {
    var s = SHEETS[key];
    if (!s) return;
    $('#sheetTitle').textContent = UT(s.titleKey);
    var body = $('#sheetBody');
    body.innerHTML = s.html;
    var ov = $('#overlay');
    ov.hidden = false;
    ov.dataset.sheet = key;
    document.documentElement.classList.add('no-scroll');
    lastFocus = document.activeElement;
    try { $('#sheetClose').focus(); } catch (e) { }
    if (key === 'sos') {
      var b = $('#sosSendBtn');
      if (b) b.addEventListener('click', function () { sendSos(); });
    }
  }
  function closeSheet() {
    var ov = $('#overlay');
    if (!ov || ov.hidden) return;
    ov.hidden = true;
    delete ov.dataset.sheet;
    document.documentElement.classList.remove('no-scroll');
    if (lastFocus && typeof lastFocus.focus === 'function') { try { lastFocus.focus(); } catch (e) { } }
  }
  function sendSos() {
    if (S.role !== 'guest') return;
    var ok = broadcast('sos', { ts: Date.now(), lang: S.lang, text: 'SOS' });
    if (ok) { toast(UT('sosSent')); closeSheet(); }
    else toast('연결이 끊겨 SOS를 보내지 못했습니다 — 119로 전화해 주세요');
  }

  /* ============================================================ 이벤트 바인딩 */
  function bindEvents() {
    $$('#roleSwitch button').forEach(function (b) {
      b.addEventListener('click', function () { setRole(b.dataset.role); });
    });

    // 가이드: 투어 이름 · 가이드 이름 · 방 코드
    $('#tourName').addEventListener('input', function () {
      S.tour = this.value.trim();
      saveGuideState();
      trackPresence(false);
    });
    $('#guideName').addEventListener('input', function () {
      S.guideName = this.value.trim();
      saveGuideState();
      trackPresence(false);
    });
    var rc = $('#roomCode');
    rc.addEventListener('input', function () {
      var v = normalizeRoom(this.value);
      if (v !== this.value) this.value = v;
    });
    rc.addEventListener('change', applyCodeFromInput);
    rc.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); this.blur(); } });
    $('#rollCodeBtn').addEventListener('click', rollCode);
    $('#copyCodeBtn').addEventListener('click', function () { copyText(S.roomCode, '방 코드 ' + S.roomCode + ' 복사됨'); });
    $('#newRoomBtn').addEventListener('click', newRoom);

    // 가이드: QR 링크 · 공유 · 새 탭
    $('#copyLinkBtn').addEventListener('click', function () { copyText(roomLink(), '손님 접속 링크를 복사했습니다'); });
    var sideCopy = $('#sideCopyLink');
    if (sideCopy) sideCopy.addEventListener('click', function () { copyText(roomLink(), '손님 접속 링크를 복사했습니다'); });
    $('#shareBtn').addEventListener('click', shareLink);
    $('#openGuestTabBtn').addEventListener('click', openGuestTab);
    var sideOpen = $('#sideOpenGuest');
    if (sideOpen) sideOpen.addEventListener('click', openGuestTab);

    // 가이드: 마이크
    $('#micBtn').addEventListener('click', toggleMic);

    // 가이드: 직접 입력 송출
    function manualSend() {
      var input = $('#manualInput');
      var v = input.value.trim();
      if (!v) { toast('보낼 문장을 입력해 주세요'); input.focus(); return; }
      if (sendCaption(v, -1)) input.value = '';
    }
    $('#sendBtn').addEventListener('click', manualSend);
    $('#manualInput').addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); manualSend(); } });

    // 가이드: 긴급 공지 · 기록 비우기 · SOS 확인
    $('#emergencyBtn').addEventListener('click', sendUrgent);
    $('#clearEmergencyBtn').addEventListener('click', clearUrgent);
    $('#clearLogBtn').addEventListener('click', clearLog);
    $('#guideSosDismiss').addEventListener('click', function () { S.sos = null; renderGuideSos(); });

    // 손님: 글씨 크기
    $$('#sizeSeg button').forEach(function (b) {
      b.addEventListener('click', function () {
        S.fontSize = b.dataset.size;
        savePref();
        $('#subtitleCard').dataset.size = S.fontSize;
        $$('#sizeSeg button').forEach(function (x) { x.classList.toggle('on', x === b); });
      });
    });
    // 손님: 대비 테마
    $$('#themeSeg button').forEach(function (b) {
      b.addEventListener('click', function () {
        S.theme = b.dataset.theme;
        savePref();
        $('#subtitleCard').dataset.theme = S.theme;
        $$('#themeSeg button').forEach(function (x) { x.classList.toggle('on', x === b); });
      });
    });
    // 손님: 무료 듣기
    $('#ttsToggle').addEventListener('click', function () {
      S.ttsOn = !S.ttsOn;
      savePref();
      this.setAttribute('aria-checked', S.ttsOn ? 'true' : 'false');
      var note = $('#ttsNote');
      if (note) { note.dataset.gk = S.ttsOn ? 'ttsOn' : 'ttsOff'; note.textContent = UT(note.dataset.gk); }
      if (S.ttsOn) speakCurrent(); else stopSpeak();
    });
    $('#replayBtn').addEventListener('click', speakCurrent);

    // 손님: 긴급 배너 닫기(로컬)
    $('#emgDismiss').addEventListener('click', function () {
      if (S.urgent) { S.dismissedEmg = S.urgent.id; renderEmergencyBanner(); }
    });

    // 손님: 하단 3버튼
    $$('#bottombar button').forEach(function (b) {
      b.addEventListener('click', function () { openSheet(b.dataset.sheet); });
    });

    // 시트 닫기
    $('#sheetClose').addEventListener('click', closeSheet);
    $('#overlay').addEventListener('click', function (ev) { if (ev.target === $('#overlay')) closeSheet(); });
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' || ev.key === 'Esc') closeSheet(); });
  }

  /* ============================================================ 초기화 */
  function initState() {
    loadPref();
    var d = detectRole();
    S.role = d.role;
    S.fromQr = !!d.fromQr;
    if (S.role === 'guide') {
      loadGuideState();
      if (d.room) S.roomCode = d.room;
      if (!S.roomCode) S.roomCode = genRoomCode();
      if (!S.tour) S.tour = DEFAULT_TOUR;
      loadLog();
    } else {
      S.roomCode = d.room || savedRoomCode() || genRoomCode();
    }
    document.body.dataset.role = S.role;
  }

  function syncAppbarH() {
    var ab = $('.appbar');
    if (!ab) return;
    var h = Math.round(ab.getBoundingClientRect().height);
    if (h > 0) document.documentElement.style.setProperty('--appbar-h', h + 'px');
  }

  function init() {
    initState();
    renderPhraseButtons();
    renderLangChips();
    bindEvents();
    renderRole();
    renderRoomUI();
    renderLog();
    renderGuideSos();
    if (S.role === 'guest') applyGuestLang(); else setConn(S.conn);
    rtOpen(S.roomCode);
    syncAppbarH();
    window.addEventListener('resize', syncAppbarH);

    // 테스트·검증용 읽기 핸들
    window.__mtalk = {
      get role() { return S.role; },
      get roomCode() { return S.roomCode; },
      get lang() { return S.lang; },
      get onAir() { return S.onAir; },
      get conn() { return S.conn; },
      get ttsOn() { return S.ttsOn; },
      get latest() { return S.latest; },
      get urgent() { return S.urgent; },
      get guestCount() { return guestCount(); },
      get log() { return S.log; },
      qr: function () {
        var b = QRCodeLite.build(roomLink());
        return { text: roomLink(), version: b.version, size: b.size, matrix: b.matrix };
      },
      LANGS: LANGS.map(function (l) { return l.code; })
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
