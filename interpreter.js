/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: interpreter.js
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  https://mantomankorea.com/rights.html

  🗣️ 실시간 동시 통역방 (QR Live Interpretation Room) — 2026-12-21
  ----------------------------------------------------------------------------
  · 호스트: mantomankorea.com AI 통역 시트의 「📱 QR 실시간 동시 통역방 열기」
            또는 기업 전용관(/corp/) 「🗣️ 기업 실시간 통역관」
  · 게스트: /interpreter.html?room=MT-XXXX  (입장 코드·설치·로그인 없음)
  · 실시간: Supabase Realtime Broadcast + Presence (테이블 불필요 · publishable 키)
  · 번역  : genie-api POST /api/translate (16개 국어 · 1초 내외) → 실패 시 /api/chat 폴백
  · 음성  : Web Speech API(음성 인식) + speechSynthesis(TTS 듣기)
  · 호스트 화면: 방 코드·QR(확대/복사/공유/저장/새 방) · 호스트 언어 · 접속 인원 ·
                자주 쓰는 문장 · 회의록 .txt 저장/복사
  · 게스트 화면: 언어 선택(16개 국어) · 실시간 번역 자막 + 원문 병기 + 🔊 듣기 ·
                마이크/키보드 답장 · 하단 「맨투맨코리아 · 24시간 SOS · 여행 지도」 배너
  · 기업 전용관(B2E): ?b2e=CORP-… &cn=회사명 &co=회의명 &bc=브랜드색 — 상단에 회사명,
                게스트 화면에 「회사명 · 회의명 · Powered by MANTOMAN B2E」 표시
  · 2026-12-23 — 🎙️ 마이크 「한 번 눌러 말하기」 라벨 · 🔁 연속 통역 토글(문장마다 자동 재전송 없이
                이어 듣기 · 300ms 재시작 가드 · 오류 무한루프 방지) · 오류 안내 세분화(권한/미지원·인앱/네트워크/마이크 없음)
                · iOS Safari TTS 잠금 해제(첫 탭에서 무음 발화) · 중복 전송 방지
*/
(function () {
  'use strict';

  var D = window.PP_TOOLS_DATA || {};
  var LANGS = (D.LANGS && D.LANGS.length ? D.LANGS : ['ko', 'en', 'ja', 'zh', 'zh-TW', 'ru', 'es', 'vi', 'th', 'id', 'fr', 'de', 'ar', 'hi', 'el', 'he']).slice();
  var LNAME = D.LNAME || {};
  var LFLAG = D.LFLAG || {};
  var TTS = D.TTS || {};
  var ENNAME = {
    ko: 'Korean', en: 'English', zh: 'Simplified Chinese', 'zh-TW': 'Traditional Chinese', ja: 'Japanese',
    ru: 'Russian', es: 'Spanish', vi: 'Vietnamese', th: 'Thai', id: 'Indonesian', fr: 'French', de: 'German',
    ar: 'Arabic', hi: 'Hindi', el: 'Greek', he: 'Hebrew'
  };

  var WORKER = 'https://genie-api.memberstourair.workers.dev';
  var SB_KEY = 'sb_publishable_KRQt77DpmURpjOVdbA8Qpg_plVaDsHT';
  var SB_WS = 'wss://bbrdnbmhdpkxvzoqtbjs.supabase.co/realtime/v1/websocket?apikey=' + encodeURIComponent(SB_KEY) + '&vsn=1.0.0';
  var SITE_URL = 'https://mantomankorea.com/interpreter.html';

  var LS_ROOM = 'mm_interp_room_v1';      /* 비기업 호스트 최근 방 {code,key,hl,at} */
  var LS_CORP = 'mm_interp_corp_';        /* 기업별 최근 방 mm_interp_corp_CORP-DEMO */
  var LS_LANG = 'mm_interp_lang_v1';      /* 게스트가 마지막 고른 언어 */
  var LS_UID = 'mm_interp_uid_v1';
  var LS_TR = 'mm_interp_tr_v1';          /* 번역 캐시 */
  var LS_AUTO = 'mm_interp_auto_v1';
  var LS_CONT = 'mm_interp_cont_v1';      /* 🔁 연속 통역 모드 (기본 ON · '0' 이면 OFF) */
  var LS_LOG = 'mm_interp_log_v1_';       /* 방별 대화 기록 */

  /* ============================================================ 문구(16개 국어) */
  var UI = {
    appTitle: { ko: '실시간 동시 통역방', en: 'Live Interpretation Room', zh: '实时同声传译室', 'zh-TW': '即時同步口譯室', ja: 'リアルタイム同時通訳ルーム', ru: 'Комната синхронного перевода', es: 'Sala de interpretación simultánea', vi: 'Phòng phiên dịch đồng thời', th: 'ห้องล่ามแบบเรียลไทม์', id: 'Ruang Penerjemahan Langsung', fr: "Salle d’interprétation en direct", de: 'Live-Dolmetscherraum', ar: 'غرفة الترجمة الفورية', hi: 'लाइव इंटरप्रेटेशन रूम', el: 'Αίθουσα ταυτόχρονης διερμηνείας', he: 'חדר תרגום סימולטני' },
    connOn: { ko: '실시간 연결', en: 'Live', zh: '实时连接', 'zh-TW': '即時連線', ja: '接続中', ru: 'Подключено', es: 'En vivo', vi: 'Trực tiếp', th: 'เรียลไทม์', id: 'Langsung', fr: 'En direct', de: 'Live', ar: 'مباشر', hi: 'लाइव', el: 'Σε ζωντάνια', he: 'מחובר' },
    connMid: { ko: '연결 중…', en: 'Connecting…', zh: '连接中…', 'zh-TW': '連線中…', ja: '接続中…', ru: 'Подключение…', es: 'Conectando…', vi: 'Đang kết nối…', th: 'กำลังเชื่อมต่อ…', id: 'Menghubungkan…', fr: 'Connexion…', de: 'Verbinden…', ar: 'جارٍ الاتصال…', hi: 'कनेक्ट हो रहा है…', el: 'Σύνδεση…', he: 'מתחבר…' },
    connOff: { ko: '연결 끊김 · 재연결 중', en: 'Reconnecting…', zh: '已断开 · 重连中', 'zh-TW': '已中斷 · 重新連線中', ja: '切断 · 再接続中', ru: 'Переподключение…', es: 'Reconectando…', vi: 'Đang kết nối lại…', th: 'กำลังเชื่อมต่อใหม่…', id: 'Menyambung ulang…', fr: 'Reconnexion…', de: 'Verbinde neu…', ar: 'إعادة الاتصال…', hi: 'फिर से जुड़ रहे हैं…', el: 'Επανασύνδεση…', he: 'מתחבר מחדש…' },
    pickTitle: { ko: '언어를 선택하세요', en: 'Choose your language', zh: '请选择语言', 'zh-TW': '請選擇語言', ja: '言語を選んでください', ru: 'Выберите язык', es: 'Elige tu idioma', vi: 'Chọn ngôn ngữ của bạn', th: 'เลือกภาษาของคุณ', id: 'Pilih bahasa Anda', fr: 'Choisissez votre langue', de: 'Wählen Sie Ihre Sprache', ar: 'اختر لغتك', hi: 'अपनी भाषा चुनें', el: 'Επιλέξτε γλώσσα', he: 'בחרו שפה' },
    pickSub: { ko: '탭하면 바로 입장합니다', en: 'Tap your language to join', zh: '点击即可进入', 'zh-TW': '點一下即可進入', ja: 'タップするとすぐに入室します', ru: 'Нажмите, чтобы войти', es: 'Toca para entrar', vi: 'Chạm để vào ngay', th: 'แตะเพื่อเข้าร่วมทันที', id: 'Ketuk untuk langsung masuk', fr: 'Touchez pour entrer', de: 'Tippen zum Beitreten', ar: 'اضغط للانضمام فورًا', hi: 'जुड़ने के लिए टैप करें', el: 'Πατήστε για είσοδο', he: 'הקישו כדי להצטרף' },
    pickLine: { ko: '설치·가입·입장 코드가 필요 없습니다', en: 'No install, sign-up or access code', zh: '无需安装、注册或入场码', 'zh-TW': '免安裝、註冊、入場碼', ja: 'インストール・登録・入室コード不要', ru: 'Без установки, регистрации и кода', es: 'Sin instalar, registrarse ni código', vi: 'Không cần cài đặt, đăng ký hay mã', th: 'ไม่ต้องติดตั้ง สมัคร หรือรหัสเข้า', id: 'Tanpa instal, daftar, atau kode masuk', fr: 'Sans installation, inscription ni code', de: 'Keine Installation, Anmeldung oder Code', ar: 'بدون تثبيت أو تسجيل أو رمز دخول', hi: 'इंस्टॉल, साइन-अप या कोड की ज़रूरत नहीं', el: 'Χωρίς εγκατάσταση, εγγραφή ή κωδικό', he: 'בלי התקנה, הרשמה או קוד כניסה' },
    namePh: { ko: '이름 (선택)', en: 'Name (optional)', zh: '姓名（选填）', 'zh-TW': '姓名（選填）', ja: 'お名前（任意）', ru: 'Имя (необязательно)', es: 'Nombre (opcional)', vi: 'Tên (không bắt buộc)', th: 'ชื่อ (ไม่บังคับ)', id: 'Nama (opsional)', fr: 'Nom (facultatif)', de: 'Name (optional)', ar: 'الاسم (اختياري)', hi: 'नाम (वैकल्पिक)', el: 'Όνομα (προαιρετικό)', he: 'שם (לא חובה)' },
    host: { ko: '호스트', en: 'Host', zh: '主持人', 'zh-TW': '主持人', ja: 'ホスト', ru: 'Организатор', es: 'Anfitrión', vi: 'Chủ phòng', th: 'โฮสต์', id: 'Tuan rumah', fr: 'Hôte', de: 'Host', ar: 'المضيف', hi: 'होस्ट', el: 'Οικοδεσπότης', he: 'מארח' },
    guest: { ko: '손님', en: 'Guest', zh: '访客', 'zh-TW': '訪客', ja: 'ゲスト', ru: 'Гость', es: 'Invitado', vi: 'Khách', th: 'แขก', id: 'Tamu', fr: 'Invité', de: 'Gast', ar: 'ضيف', hi: 'अतिथि', el: 'Φιλοξενούμενος', he: 'אורח' },
    you: { ko: '나', en: 'You', zh: '我', 'zh-TW': '我', ja: '自分', ru: 'Вы', es: 'Tú', vi: 'Bạn', th: 'คุณ', id: 'Anda', fr: 'Vous', de: 'Sie', ar: 'أنت', hi: 'आप', el: 'Εσείς', he: 'אתם' },
    guestsTag: { ko: '손님', en: 'Guests', zh: '访客', 'zh-TW': '訪客', ja: 'ゲスト', ru: 'Гости', es: 'Invitados', vi: 'Khách', th: 'แขก', id: 'Tamu', fr: 'Invités', de: 'Gäste', ar: 'الضيوف', hi: 'अतिथि', el: 'Φιλοξενούμενοι', he: 'אורחים' },
    people: { ko: '{n}명 접속', en: '{n} connected', zh: '{n} 人在线', 'zh-TW': '{n} 人在線', ja: '{n}人が参加中', ru: 'На связи: {n}', es: '{n} conectados', vi: '{n} người đang kết nối', th: '{n} คนออนไลน์', id: '{n} terhubung', fr: '{n} connectés', de: '{n} verbunden', ar: '{n} متصل', hi: '{n} जुड़े हुए', el: '{n} συνδεδεμένοι', he: '{n} מחוברים' },
    peopleHost: { ko: '접속 {n}명 · 손님 {g}명', en: '{n} here · {g} guests' },
    peopleTitle: { ko: '접속 현황', en: 'Participants' },
    myLang: { ko: '내 언어', en: 'My language', zh: '我的语言', 'zh-TW': '我的語言', ja: '自分の言語', ru: 'Мой язык', es: 'Mi idioma', vi: 'Ngôn ngữ của tôi', th: 'ภาษาของฉัน', id: 'Bahasa saya', fr: 'Ma langue', de: 'Meine Sprache', ar: 'لغتي', hi: 'मेरी भाषा', el: 'Η γλώσσα μου', he: 'השפה שלי' },
    hostLang: { ko: '호스트 언어', en: 'Host language' },
    translating: { ko: '번역 중…', en: 'Translating…', zh: '翻译中…', 'zh-TW': '翻譯中…', ja: '翻訳中…', ru: 'Перевод…', es: 'Traduciendo…', vi: 'Đang dịch…', th: 'กำลังแปล…', id: 'Menerjemahkan…', fr: 'Traduction…', de: 'Übersetze…', ar: 'جارٍ الترجمة…', hi: 'अनुवाद हो रहा है…', el: 'Μετάφραση…', he: 'מתרגם…' },
    trFail: { ko: '번역을 불러오지 못했습니다', en: 'Translation unavailable', zh: '翻译失败', 'zh-TW': '翻譯失敗', ja: '翻訳できませんでした', ru: 'Перевод недоступен', es: 'Traducción no disponible', vi: 'Không dịch được', th: 'แปลไม่สำเร็จ', id: 'Terjemahan gagal', fr: 'Traduction indisponible', de: 'Übersetzung nicht verfügbar', ar: 'الترجمة غير متاحة', hi: 'अनुवाद उपलब्ध नहीं', el: 'Η μετάφραση δεν είναι διαθέσιμη', he: 'התרגום לא זמין' },
    original: { ko: '원문', en: 'Original', zh: '原文', 'zh-TW': '原文', ja: '原文', ru: 'Оригинал', es: 'Original', vi: 'Nguyên văn', th: 'ต้นฉบับ', id: 'Asli', fr: 'Original', de: 'Original', ar: 'الأصل', hi: 'मूल', el: 'Πρωτότυπο', he: 'מקור' },
    listen: { ko: '음성 듣기', en: 'Listen' },
    mic: { ko: '마이크', en: 'Microphone' },
    listening: { ko: '듣는 중… 다시 누르면 전송', en: 'Listening… tap again to send', zh: '正在听… 再点发送', 'zh-TW': '正在聆聽… 再點傳送', ja: '聞き取り中… もう一度で送信', ru: 'Слушаю… нажмите ещё раз для отправки', es: 'Escuchando… toca de nuevo para enviar', vi: 'Đang nghe… chạm lần nữa để gửi', th: 'กำลังฟัง… แตะอีกครั้งเพื่อส่ง', id: 'Mendengarkan… ketuk lagi untuk kirim', fr: 'Écoute… touchez encore pour envoyer', de: 'Hört zu… erneut tippen zum Senden', ar: 'جارٍ الاستماع… اضغط مرة أخرى للإرسال', hi: 'सुन रहे हैं… भेजने के लिए फिर टैप करें', el: 'Ακούει… πατήστε ξανά για αποστολή', he: 'מקשיב… הקישו שוב לשליחה' },
    micNo: { ko: '이 브라우저는 음성 인식을 지원하지 않습니다 — 키보드로 입력해 주세요', en: 'Voice recognition is not supported in this browser — please type', zh: '此浏览器不支持语音识别 — 请用键盘输入', 'zh-TW': '此瀏覽器不支援語音辨識 — 請用鍵盤輸入', ja: 'このブラウザは音声認識に対応していません — キーボードで入力してください', ru: 'Этот браузер не поддерживает распознавание речи — введите текстом', es: 'Este navegador no admite reconocimiento de voz: escribe el texto', vi: 'Trình duyệt này không hỗ trợ nhận diện giọng nói — hãy nhập văn bản', th: 'เบราว์เซอร์นี้ไม่รองรับการรู้จำเสียง — พิมพ์ข้อความแทน', id: 'Browser ini tidak mendukung pengenalan suara — ketik saja', fr: 'Ce navigateur ne prend pas en charge la reconnaissance vocale — saisissez le texte', de: 'Dieser Browser unterstützt keine Spracherkennung — bitte tippen', ar: 'هذا المتصفح لا يدعم التعرف على الصوت — اكتب النص', hi: 'यह ब्राउज़र वॉइस पहचान नहीं करता — टाइप करें', el: 'Αυτό το πρόγραμμα δεν υποστηρίζει αναγνώριση φωνής — πληκτρολογήστε', he: 'הדפדפן לא תומך בזיהוי דיבור — הקלידו טקסט' },
    /* --- 2026-12-23 · 마이크 한 번 탭 · 연속 통역 · 오류 안내 (16개 국어) --- */
    micIdle: { ko: '🎙️ 한 번 눌러 말하기', en: '🎙️ Tap once to speak', zh: '🎙️ 点一下开始说话', 'zh-TW': '🎙️ 點一下開始說話', ja: '🎙️ タップして話す', ru: '🎙️ Нажмите, чтобы говорить', es: '🎙️ Toca una vez para hablar', vi: '🎙️ Nhấn một lần để nói', th: '🎙️ แตะครั้งเดียวเพื่อพูด', id: '🎙️ Ketuk sekali untuk bicara', fr: '🎙️ Touchez une fois pour parler', de: '🎙️ Einmal tippen zum Sprechen', ar: '🎙️ اضغط مرة واحدة للتحدث', hi: '🎙️ बोलने के लिए एक बार टैप करें', el: '🎙️ Πατήστε μία φορά για να μιλήσετε', he: '🎙️ הקישו פעם אחת כדי לדבר' },
    micTapHint: { ko: '꾹 누르지 말고 한 번만 탭하세요', en: 'Don’t hold — just tap once', zh: '不要长按，只需点一下', 'zh-TW': '不要長按，只需點一下', ja: '長押しせず、1回タップだけしてください', ru: 'Не удерживайте — просто нажмите один раз', es: 'No mantengas pulsado: solo toca una vez', vi: 'Đừng giữ — chỉ chạm một lần', th: 'อย่ากดค้าง แค่แตะครั้งเดียว', id: 'Jangan tahan — cukup ketuk sekali', fr: 'N’appuyez pas longuement — touchez une fois', de: 'Nicht gedrückt halten — nur einmal tippen', ar: 'لا تضغط مطولاً — اضغط مرة واحدة فقط', hi: 'दबाकर न रखें — बस एक बार टैप करें', el: 'Μην κρατάτε πατημένο — απλά πατήστε μία φορά', he: 'אל תלחצו לחיצה ארוכה — הקישו פעם אחת' },
    micListening: { ko: '⏹ 듣는 중 · 다시 눌러 멈춤', en: '⏹ Listening · tap again to stop', zh: '⏹ 正在听 · 再点一下停止', 'zh-TW': '⏹ 正在聆聽 · 再點一下停止', ja: '⏹ 聞き取り中 · もう一度タップで停止', ru: '⏹ Слушаю · нажмите ещё раз, чтобы остановить', es: '⏹ Escuchando · toca de nuevo para detener', vi: '⏹ Đang nghe · nhấn lại để dừng', th: '⏹ กำลังฟัง · แตะอีกครั้งเพื่อหยุด', id: '⏹ Mendengarkan · ketuk lagi untuk berhenti', fr: '⏹ Écoute en cours · touchez encore pour arrêter', de: '⏹ Hört zu · erneut tippen zum Stoppen', ar: '⏹ جارٍ الاستماع · اضغط مرة أخرى للإيقاف', hi: '⏹ सुन रहे हैं · रोकने के लिए फिर टैप करें', el: '⏹ Ακούει · πατήστε ξανά για διακοπή', he: '⏹ מקשיב · הקישו שוב לעצור' },
    micCont: { ko: '연속 통역', en: 'Continuous', zh: '连续翻译', 'zh-TW': '連續翻譯', ja: '連続通訳', ru: 'Непрерывный перевод', es: 'Interpretación continua', vi: 'Dịch liên tục', th: 'แปลต่อเนื่อง', id: 'Terjemahan berkelanjutan', fr: 'Traduction continue', de: 'Durchgehend dolmetschen', ar: 'ترجمة مستمرة', hi: 'लगातार अनुवाद', el: 'Συνεχής διερμηνεία', he: 'תרגום רציף' },
    micHintCont: { ko: '문장마다 자동 전송 · 계속 듣습니다', en: 'Sends each sentence automatically · keeps listening', zh: '每句自动发送 · 持续聆听', 'zh-TW': '每句自動傳送 · 持續聆聽', ja: '文ごとに自動送信 · 聞き続けます', ru: 'Каждая фраза отправляется автоматически · слушает дальше', es: 'Envía cada frase automáticamente · sigue escuchando', vi: 'Tự động gửi từng câu · tiếp tục nghe', th: 'ส่งทุกประโยคอัตโนมัติ · ฟังต่อเนื่อง', id: 'Kirim tiap kalimat otomatis · terus mendengarkan', fr: 'Envoie chaque phrase automatiquement · écoute en continu', de: 'Sendet jeden Satz automatisch · hört weiter zu', ar: 'يرسل كل جملة تلقائيًا · يستمر في الاستماع', hi: 'हर वाक्य अपने आप भेजें · सुनते रहें', el: 'Στέλνει κάθε πρόταση αυτόματα · συνεχίζει να ακούει', he: 'שולח כל משפט אוטומטית · ממשיך להקשיב' },
    micHintIdle: { ko: '한 문장만 듣고 멈춥니다', en: 'Listens for one sentence, then stops', zh: '只聆听一句后停止', 'zh-TW': '只聆聽一句後停止', ja: '一文だけ聞いて停止します', ru: 'Слушает одну фразу и останавливается', es: 'Escucha una frase y se detiene', vi: 'Nghe một câu rồi dừng', th: 'ฟังหนึ่งประโยคแล้วหยุด', id: 'Mendengarkan satu kalimat lalu berhenti', fr: 'Écoute une phrase puis s’arrête', de: 'Hört einen Satz und stoppt dann', ar: 'يستمع إلى جملة واحدة ثم يتوقف', hi: 'एक वाक्य सुनकर रुक जाता है', el: 'Ακούει μία πρόταση και σταματά', he: 'מקשיב למשפט אחד ואז עוצר' },
    errPerm: { ko: '마이크 권한이 필요합니다 — 주소창의 마이크/사이트 설정에서 마이크를 「허용」으로 바꿔 주세요', en: 'Microphone permission needed — allow the microphone in your browser’s site settings', zh: '需要麦克风权限 — 请在浏览器地址栏/网站设置中允许使用麦克风', 'zh-TW': '需要麥克風權限 — 請在瀏覽器網址列/網站設定中允許使用麥克風', ja: 'マイクの許可が必要です — ブラウザのアドレスバー/サイト設定でマイクを「許可」にしてください', ru: 'Нужен доступ к микрофону — разрешите микрофон в настройках сайта в браузере', es: 'Se necesita permiso de micrófono — permite el micrófono en los ajustes del sitio de tu navegador', vi: 'Cần quyền truy cập micrô — hãy cho phép micrô trong cài đặt trang web của trình duyệt', th: 'ต้องอนุญาตไมโครโฟน — โปรดอนุญาตไมโครโฟนในการตั้งค่าเว็บไซต์ของเบราว์เซอร์', id: 'Perlu izin mikrofon — izinkan mikrofon di pengaturan situs browser Anda', fr: 'Autorisation du micro requise — autorisez le micro dans les paramètres du site de votre navigateur', de: 'Mikrofonberechtigung erforderlich — erlauben Sie das Mikrofon in den Website-Einstellungen des Browsers', ar: 'يلزم إذن الميكروفون — اسمح بالميكروفون من إعدادات الموقع في المتصفح', hi: 'माइक्रोफ़ोन की अनुमति चाहिए — ब्राउज़र की साइट सेटिंग्स में माइक्रोफ़ोन को अनुमति दें', el: 'Απαιτείται άδεια μικροφώνου — επιτρέψτε το μικρόφωνο στις ρυθμίσεις ιστότοπου του προγράμματος περιήγησης', he: 'נדרש אישור למיקרופון — אפשרו את המיקרופון בהגדרות האתר בדפדפן' },
    errBlocked: { ko: '이 브라우저/인앱 화면에서는 마이크 인식이 제한됩니다 — Safari/Chrome에서 열거나 키보드 마이크(받아쓰기)·직접 입력을 이용해 주세요', en: 'Voice input is limited in this browser/in-app view — open in Safari/Chrome, or use the keyboard microphone (dictation) or type your message', zh: '此浏览器/应用内页面限制了语音识别 — 请在 Safari/Chrome 中打开，或使用键盘麦克风（听写）·直接输入', 'zh-TW': '此瀏覽器/應用程式內頁面限制了語音辨識 — 請在 Safari/Chrome 中開啟，或使用鍵盤麥克風（聽寫）·直接輸入', ja: 'このブラウザ/アプリ内画面では音声認識が制限されます — Safari/Chrome で開くか、キーボードのマイク（音声入力）・直接入力をご利用ください', ru: 'В этом браузере или встроенном окне распознавание речи ограничено — откройте в Safari/Chrome либо используйте микрофон клавиатуры (диктовку) или введите текст', es: 'El reconocimiento de voz está limitado en este navegador/vista integrada — ábrelo en Safari/Chrome o usa el micrófono del teclado (dictado) o escribe el mensaje', vi: 'Nhận diện giọng nói bị hạn chế trong trình duyệt/khung ứng dụng này — hãy mở bằng Safari/Chrome hoặc dùng micrô bàn phím (đọc chính tả) hoặc nhập trực tiếp', th: 'การรู้จำเสียงถูกจำกัดในเบราว์เซอร์/หน้าจอในแอปนี้ — โปรดเปิดใน Safari/Chrome หรือใช้ไมโครโฟนของแป้นพิมพ์ (การเขียนตามคำบอก) หรือพิมพ์ข้อความเอง', id: 'Pengenalan suara terbatas di browser/tampilan dalam aplikasi ini — buka di Safari/Chrome, atau gunakan mikrofon keyboard (dikte) atau ketik pesan', fr: 'La reconnaissance vocale est limitée dans ce navigateur/cette vue intégrée — ouvrez dans Safari/Chrome, ou utilisez le micro du clavier (dictée) ou saisissez le texte', de: 'Die Spracherkennung ist in diesem Browser/In-App-Fenster eingeschränkt — in Safari/Chrome öffnen oder das Tastaturmikrofon (Diktat) bzw. die Tastatur nutzen', ar: 'التعرّف على الصوت محدود في هذا المتصفح/العرض داخل التطبيق — افتح الصفحة في Safari/Chrome أو استخدم ميكروفون لوحة المفاتيح (الإملاء) أو اكتب رسالتك', hi: 'इस ब्राउज़र/इन-ऐप स्क्रीन में वॉइस पहचान सीमित है — इसे Safari/Chrome में खोलें या कीबोर्ड माइक्रोफ़ोन (डिक्टेशन)·सीधे टाइपिंग का उपयोग करें', el: 'Η αναγνώριση ομιλίας είναι περιορισμένη σε αυτό το πρόγραμμα περιήγησης/ενσωματωμένη προβολή — ανοίξτε στο Safari/Chrome ή χρησιμοποιήστε το μικρόφωνο του πληκτρολογίου (υπαγόρευση) ή πληκτρολογήστε', he: 'זיהוי דיבור מוגבל בדפדפן/בתצוגה בתוך האפליקציה — פתחו ב-Safari/Chrome או השתמשו במיקרופון המקלדת (הכתבה) או הקלידו הודעה' },
    errNet: { ko: '네트워크 상태가 불안정해 음성 인식을 할 수 없습니다 — 연결을 확인한 뒤 다시 시도해 주세요', en: 'Network problem — check your connection and try voice input again', zh: '网络不稳定，无法进行语音识别 — 请检查网络后重试', 'zh-TW': '網路不穩定，無法進行語音辨識 — 請檢查網路後重試', ja: 'ネットワークが不安定で音声認識ができません — 接続を確認して再度お試しください', ru: 'Нестабильная сеть — распознавание речи невозможно. Проверьте подключение и повторите', es: 'Problema de red: no se puede usar el reconocimiento de voz. Comprueba la conexión y vuelve a intentarlo', vi: 'Mạng không ổn định nên không thể nhận diện giọng nói — kiểm tra kết nối rồi thử lại', th: 'เครือข่ายไม่เสถียร จึงไม่สามารถรู้จำเสียงได้ — ตรวจสอบการเชื่อมต่อแล้วลองอีกครั้ง', id: 'Jaringan bermasalah sehingga pengenalan suara tidak bisa — periksa koneksi lalu coba lagi', fr: 'Problème de réseau — la reconnaissance vocale est indisponible. Vérifiez votre connexion et réessayez', de: 'Netzwerkproblem — Spracherkennung nicht möglich. Verbindung prüfen und erneut versuchen', ar: 'مشكلة في الشبكة — تعذّر التعرف على الصوت. تحقق من الاتصال وأعد المحاولة', hi: 'नेटवर्क समस्या — वॉइस पहचान उपलब्ध नहीं। कनेक्शन जाँचें और फिर कोशिश करें', el: 'Πρόβλημα δικτύου — δεν είναι δυνατή η αναγνώριση ομιλίας. Ελέγξτε τη σύνδεση και δοκιμάστε ξανά', he: 'בעיית רשת — זיהוי דיבור אינו זמין. בדקו את החיבור ונסו שוב' },
    errAudio: { ko: '마이크를 찾을 수 없습니다 — 마이크가 연결되어 있는지 확인해 주세요', en: 'No microphone found — check that a microphone is connected', zh: '未找到麦克风 — 请检查麦克风是否已连接', 'zh-TW': '找不到麥克風 — 請檢查麥克風是否已連接', ja: 'マイクが見つかりません — マイクが接続されているか確認してください', ru: 'Микрофон не найден — проверьте, подключён ли микрофон', es: 'No se encontró micrófono — comprueba que haya uno conectado', vi: 'Không tìm thấy micrô — kiểm tra xem micrô đã được kết nối chưa', th: 'ไม่พบไมโครโฟน — โปรดตรวจสอบว่าเชื่อมต่อไมโครโฟนแล้วหรือไม่', id: 'Mikrofon tidak ditemukan — periksa apakah mikrofon terhubung', fr: 'Aucun microphone trouvé — vérifiez qu’un micro est connecté', de: 'Kein Mikrofon gefunden — prüfen Sie, ob ein Mikrofon angeschlossen ist', ar: 'لم يتم العثور على ميكروفون — تحقق من توصيل الميكروفون', hi: 'माइक्रोफ़ोन नहीं मिला — जाँचें कि माइक्रोफ़ोन कनेक्ट है या नहीं', el: 'Δεν βρέθηκε μικρόφωνο — ελέγξτε αν είναι συνδεδεμένο μικρόφωνο', he: 'לא נמצא מיקרופון — בדקו שהמיקרופון מחובר' },
    errUnknown: { ko: '음성 인식 중 오류가 났습니다 — 다시 시도하거나 직접 입력해 주세요', en: 'Voice recognition error — please try again or type your message', zh: '语音识别出错 — 请重试或直接输入', 'zh-TW': '語音辨識發生錯誤 — 請重試或直接輸入', ja: '音声認識でエラーが発生しました — もう一度試すか、直接入力してください', ru: 'Ошибка распознавания речи — повторите попытку или введите текст', es: 'Error de reconocimiento de voz — vuelve a intentarlo o escribe el mensaje', vi: 'Lỗi nhận diện giọng nói — hãy thử lại hoặc nhập trực tiếp', th: 'เกิดข้อผิดพลาดในการรู้จำเสียง — โปรดลองอีกครั้งหรือพิมพ์ข้อความ', id: 'Terjadi kesalahan pengenalan suara — coba lagi atau ketik pesan', fr: 'Erreur de reconnaissance vocale — réessayez ou saisissez le texte', de: 'Spracherkennungsfehler — bitte erneut versuchen oder tippen', ar: 'حدث خطأ في التعرف على الصوت — أعد المحاولة أو اكتب رسالتك', hi: 'वॉइस पहचान में त्रुटि — फिर कोशिश करें या संदेश टाइप करें', el: 'Σφάλμα αναγνώρισης ομιλίας — δοκιμάστε ξανά ή πληκτρολογήστε', he: 'שגיאת זיהוי דיבור — נסו שוב או הקלידו הודעה' },
    errLoop: { ko: '오류가 반복되어 마이크를 꺼 두었습니다 — 다시 시도하거나 직접 입력해 주세요', en: 'Microphone stopped after repeated errors — try again or type your message', zh: '由于错误反复发生，已关闭麦克风 — 请重试或直接输入', 'zh-TW': '因錯誤反覆發生，已關閉麥克風 — 請重試或直接輸入', ja: 'エラーが続いたためマイクをオフにしました — もう一度試すか、直接入力してください', ru: 'Микрофон отключён из-за повторяющихся ошибок — повторите попытку или введите текст', es: 'Micrófono detenido tras errores repetidos — vuelve a intentarlo o escribe', vi: 'Đã tắt micrô do lỗi lặp lại — hãy thử lại hoặc nhập trực tiếp', th: 'ปิดไมโครโฟนเพราะเกิดข้อผิดพลาดซ้ำ — โปรดลองอีกครั้งหรือพิมพ์ข้อความ', id: 'Mikrofon dihentikan karena kesalahan berulang — coba lagi atau ketik pesan', fr: 'Micro arrêté après des erreurs répétées — réessayez ou saisissez le texte', de: 'Mikrofon nach wiederholten Fehlern gestoppt — erneut versuchen oder tippen', ar: 'تم إيقاف الميكروفون بسبب تكرار الأخطاء — أعد المحاولة أو اكتب رسالتك', hi: 'बार-बार त्रुटि होने पर माइक्रोफ़ोन बंद कर दिया गया — फिर कोशिश करें या टाइप करें', el: 'Το μικρόφωνο σταμάτησε μετά από επαναλαμβανόμενα σφάλματα — δοκιμάστε ξανά ή πληκτρολογήστε', he: 'המיקרופון הופסק לאחר שגיאות חוזרות — נסו שוב או הקלידו הודעה' },
    placeholder: { ko: '말하거나 입력하세요', en: 'Speak or type a message', zh: '说话或输入消息', 'zh-TW': '說話或輸入訊息', ja: '話すか、入力してください', ru: 'Говорите или введите текст', es: 'Habla o escribe un mensaje', vi: 'Nói hoặc nhập tin nhắn', th: 'พูดหรือพิมพ์ข้อความ', id: 'Bicara atau ketik pesan', fr: 'Parlez ou écrivez un message', de: 'Sprechen oder schreiben', ar: 'تحدث أو اكتب رسالة', hi: 'बोलें या संदेश लिखें', el: 'Μιλήστε ή γράψτε μήνυμα', he: 'דברו או הקלידו הודעה' },
    send: { ko: '전송', en: 'Send', zh: '发送', 'zh-TW': '傳送', ja: '送信', ru: 'Отправить', es: 'Enviar', vi: 'Gửi', th: 'ส่ง', id: 'Kirim', fr: 'Envoyer', de: 'Senden', ar: 'إرسال', hi: 'भेजें', el: 'Αποστολή', he: 'שלח' },
    empty: { ko: '아직 대화가 없습니다. 첫 문장을 보내 보세요.', en: 'No messages yet. Say something first.', zh: '还没有对话，发送第一句吧', 'zh-TW': '還沒有對話，傳送第一句吧', ja: 'まだ会話がありません。最初の一言を送ってみましょう', ru: 'Сообщений пока нет. Начните первым.', es: 'Aún no hay mensajes. Envía el primero.', vi: 'Chưa có tin nhắn. Hãy gửi câu đầu tiên.', th: 'ยังไม่มีข้อความ เริ่มส่งประโยคแรกได้เลย', id: 'Belum ada pesan. Kirim kalimat pertama.', fr: 'Aucun message. Envoyez le premier.', de: 'Noch keine Nachrichten.', ar: 'لا توجد رسائل بعد. أرسل أول جملة.', hi: 'अभी कोई संदेश नहीं। पहला वाक्य भेजें।', el: 'Δεν υπάρχουν μηνύματα. Στείλτε το πρώτο.', he: 'אין הודעות עדיין. שלחו את המשפט הראשון.' },
    autoSpeak: { ko: '자동 듣기', en: 'Auto-listen', zh: '自动播放', 'zh-TW': '自動播放', ja: '自動再生', ru: 'Автоповтор', es: 'Escucha automática', vi: 'Tự động đọc', th: 'อ่านอัตโนมัติ', id: 'Putar otomatis', fr: 'Lecture auto', de: 'Automatisch vorlesen', ar: 'استماع تلقائي', hi: 'ऑटो सुनें', el: 'Αυτόματη ανάγνωση', he: 'השמעה אוטומטית' },
    wait: { ko: '연결 중입니다. 잠시만 기다려 주세요.', en: 'Connecting. Please wait a moment.', zh: '正在连接，请稍候。', 'zh-TW': '正在連線，請稍候。', ja: '接続中です。少々お待ちください。', ru: 'Подключение. Подождите немного.', es: 'Conectando. Espera un momento.', vi: 'Đang kết nối. Vui lòng chờ.', th: 'กำลังเชื่อมต่อ โปรดรอสักครู่', id: 'Menghubungkan. Mohon tunggu.', fr: 'Connexion. Patientez un instant.', de: 'Verbindung wird hergestellt.', ar: 'جارٍ الاتصال. انتظر لحظة.', hi: 'कनेक्ट हो रहा है। कृपया प्रतीक्षा करें।', el: 'Σύνδεση. Περιμένετε λίγο.', he: 'מתחבר. המתינו רגע.' },
    offline: { ko: '연결이 끊겨 전송할 수 없습니다. 잠시 후 다시 시도해 주세요.', en: 'Disconnected — cannot send. Please try again shortly.', zh: '连接中断，无法发送，请稍后再试', 'zh-TW': '連線中斷，無法傳送，請稍後再試', ja: '接続が切れたため送信できません。少し後でもう一度お試しください。', ru: 'Нет связи — не удаётся отправить. Повторите позже.', es: 'Sin conexión: no se puede enviar. Inténtalo de nuevo.', vi: 'Mất kết nối — không thể gửi. Thử lại sau.', th: 'หลุดการเชื่อมต่อ — ส่งไม่ได้ โปรดลองใหม่', id: 'Terputus — tidak bisa mengirim. Coba lagi.', fr: 'Déconnecté — impossible d’envoyer. Réessayez.', de: 'Getrennt — Senden nicht möglich.', ar: 'انقطع الاتصال — لا يمكن الإرسال.', hi: 'कनेक्शन टूटा — भेज नहीं सकते। फिर कोशिश करें।', el: 'Αποσυνδέθηκε — δεν μπορεί να σταλεί.', he: 'מנותק — לא ניתן לשלוח. נסו שוב.' },
    noRoom: { ko: '방 코드가 없습니다. QR을 다시 찍어 주세요.', en: 'No room code. Please scan the QR again.', zh: '没有房间代码，请重新扫码', 'zh-TW': '沒有房間代碼，請重新掃描', ja: 'ルームコードがありません。QRを再度スキャンしてください', ru: 'Нет кода комнаты. Отсканируйте QR снова.', es: 'No hay código de sala. Vuelve a escanear el QR.', vi: 'Thiếu mã phòng. Hãy quét lại QR.', th: 'ไม่พบรหัสห้อง กรุณาสแกน QR อีกครั้ง', id: 'Tidak ada kode ruang. Pindai QR lagi.', fr: 'Pas de code de salle. Scannez à nouveau le QR.', de: 'Kein Raumcode. Bitte QR erneut scannen.', ar: 'لا يوجد رمز غرفة. امسح رمز QR مرة أخرى.', hi: 'रूम कोड नहीं है। QR फिर से स्कैन करें।', el: 'Δεν υπάρχει κωδικός αιθούσης. Σαρώστε ξανά το QR.', he: 'אין קוד חדר. סרקו שוב את ה-QR.' },
    failTitle: { ko: '방을 찾을 수 없습니다', en: 'Room not found', zh: '找不到房间', 'zh-TW': '找不到房間', ja: 'ルームが見つかりません', ru: 'Комната не найдена', es: 'Sala no encontrada', vi: 'Không tìm thấy phòng', th: 'ไม่พบห้อง', id: 'Ruang tidak ditemukan', fr: 'Salle introuvable', de: 'Raum nicht gefunden', ar: 'لم يتم العثور على الغرفة', hi: 'रूम नहीं मिला', el: 'Η αίθουσα δεν βρέθηκε', he: 'החדר לא נמצא' },
    bannerHome: { ko: '맨투맨코리아', en: 'MAN TO MAN Korea', zh: 'MAN TO MAN Korea', 'zh-TW': 'MAN TO MAN Korea', ja: 'MAN TO MAN Korea', ru: 'MAN TO MAN Korea', es: 'MAN TO MAN Korea', vi: 'MAN TO MAN Korea', th: 'MAN TO MAN Korea', id: 'MAN TO MAN Korea', fr: 'MAN TO MAN Korea', de: 'MAN TO MAN Korea', ar: 'MAN TO MAN Korea', hi: 'MAN TO MAN Korea', el: 'MAN TO MAN Korea', he: 'MAN TO MAN Korea' },
    bannerSos: { ko: '24시간 SOS', en: '24h SOS', zh: '24小时 SOS', 'zh-TW': '24小時 SOS', ja: '24時間SOS', ru: 'SOS 24/7', es: 'SOS 24h', vi: 'SOS 24/7', th: 'SOS 24 ชม.', id: 'SOS 24 jam', fr: 'SOS 24h', de: '24h-SOS', ar: 'SOS 24 ساعة', hi: '24घंटे SOS', el: 'SOS 24ωρου', he: 'SOS 24 שעות' },
    bannerMap: { ko: '여행 지도', en: 'Travel map', zh: '旅行地图', 'zh-TW': '旅遊地圖', ja: '旅マップ', ru: 'Карта путешествий', es: 'Mapa de viaje', vi: 'Bản đồ du lịch', th: 'แผนที่ท่องเที่ยว', id: 'Peta perjalanan', fr: 'Carte voyage', de: 'Reisekarte', ar: 'خريطة السفر', hi: 'ट्रैवल मैप', el: 'Ταξιδιωτικός χάρτης', he: 'מפת טיולים' },
    poweredBy: { ko: 'Powered by MANTOMAN B2E', en: 'Powered by MANTOMAN B2E', zh: 'Powered by MANTOMAN B2E', 'zh-TW': 'Powered by MANTOMAN B2E', ja: 'Powered by MANTOMAN B2E', ru: 'Powered by MANTOMAN B2E', es: 'Powered by MANTOMAN B2E', vi: 'Powered by MANTOMAN B2E', th: 'Powered by MANTOMAN B2E', id: 'Powered by MANTOMAN B2E', fr: 'Powered by MANTOMAN B2E', de: 'Powered by MANTOMAN B2E', ar: 'Powered by MANTOMAN B2E', hi: 'Powered by MANTOMAN B2E', el: 'Powered by MANTOMAN B2E', he: 'Powered by MANTOMAN B2E' },
    corpTag: { ko: '기업 전용 통역관', en: 'Corporate interpreter room' },
    corpBadge: { ko: '기업 전용', en: 'B2E' },
    /* --- 호스트 화면 전용 (한국어 · 영어) --- */
    back: { ko: '돌아가기', en: 'Back' },
    qrTitle: { ko: '손님에게 이 QR을 보여 주세요', en: 'Show this QR to your guests' },
    qrSub: { ko: '스캔하면 설치·입장 코드 없이 바로 들어옵니다', en: 'Scan to join instantly — no install, no access code' },
    qrBig: { ko: 'QR 크게 보기', en: 'Enlarge QR' },
    copy: { ko: 'URL 복사', en: 'Copy URL' },
    copied: { ko: 'URL을 복사했습니다', en: 'URL copied' },
    share: { ko: '공유', en: 'Share' },
    shareMsg: { ko: 'QR을 스캔하면 실시간 동시 통역방으로 바로 들어옵니다', en: 'Scan to join the live interpretation room' },
    save: { ko: 'QR 저장', en: 'Save QR' },
    saved: { ko: 'QR 이미지를 저장했습니다', en: 'QR image saved' },
    newRoom: { ko: '새 방', en: 'New room' },
    newRoomConfirm: { ko: '새 방을 만들면 지금 QR로는 들어올 수 없습니다. 새 방을 만들까요?', en: 'A new room means the current QR will stop working. Create a new room?' },
    clear: { ko: '대화 지우기', en: 'Clear chat' },
    clearConfirm: { ko: '이 방의 대화 기록을 모두 지울까요?', en: 'Clear all messages in this room?' },
    cleared: { ko: '대화 기록을 지웠습니다', en: 'Chat cleared' },
    close: { ko: '닫기', en: 'Close' },
    quickTitle: { ko: '자주 쓰는 문장', en: 'Quick phrases' },
    exportTitle: { ko: '회의록 · 통역 기록', en: 'Transcript' },
    exportTxt: { ko: '📄 회의록 .txt 저장', en: '📄 Save .txt' },
    exportCopy: { ko: '📋 회의록 복사', en: '📋 Copy transcript' },
    exportCopied: { ko: '회의록을 복사했습니다', en: 'Transcript copied' },
    exportNote: { ko: '원문과 언어별 번역을 시간·발화자와 함께 저장합니다 — 기업 회의·바이어 미팅 후 바로 보관하세요.', en: 'Saves each message with time, speaker, original and translations.' },
    noGuests: { ko: '아직 입장한 손님이 없습니다 — QR을 보여 주세요.', en: 'No guests yet — show the QR.' },
    ttsNo: { ko: '이 기기에서는 소리가 나오지 않습니다 — 화면으로 보여 주세요', en: 'No sound on this device — show the screen instead' },
    settings: { ko: '방 설정', en: 'Room settings' },
    hostName: { ko: '호스트', en: 'Host' },
    youSaid: { ko: '보냄', en: 'Sent' }
  };

  function t(k, vars) {
    var lang = MY_LANG || P.uiLang || 'ko';
    var row = UI[k];
    var s = row ? (row[lang] || row.en || row.ko || k) : k;
    if (vars) {
      Object.keys(vars).forEach(function (key) { s = s.split('{' + key + '}').join(String(vars[key])); });
    }
    return s;
  }

  /* ============================================================ 상태 */
  var P = {
    room: '', hostKey: '', isHost: false,
    b2e: '', cn: '', co: '', bc: '', hn: '',
    uid: '', myName: '', uiLang: '', hl: 'ko'
  };
  var MY_LANG = '';

  var ST = {
    msgs: [], people: {}, conn: 'mid',
    autoSpeak: false, booted: false
  };

  var RT = { ws: null, n: 0, joinRef: '', joined: false, hb: null, retry: 0, timer: null, topic: '' };
  var qJobs = [], qRun = 0, QMAX = 2;
  var trCache = {};
  var trackTimer = null, lastTrack = 0;

  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function uid() {
    try { if (window.crypto && crypto.randomUUID) return crypto.randomUUID(); } catch (e) { }
    return 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
  }
  function genCode() {
    var s = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', r = '';
    for (var i = 0; i < 4; i++) r += s.charAt(Math.floor(Math.random() * s.length));
    return 'MT-' + r;
  }
  function genKey() {
    var s = 'abcdef0123456789', r = '';
    for (var i = 0; i < 12; i++) r += s.charAt(Math.floor(Math.random() * s.length));
    return r;
  }
  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
  function lsJson(k, d) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function hhmm(ms) { var d = new Date(ms || Date.now()); return pad2(d.getHours()) + ':' + pad2(d.getMinutes()); }
  function stamp(ms) {
    var d = new Date(ms || Date.now());
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' +
      pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds());
  }
  function ymd(ms) { var d = new Date(ms || Date.now()); return '' + d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate()); }

  var toastT = 0;
  function toast(msg) {
    var el = document.getElementById('ipToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(function () { el.classList.remove('on'); }, 2400);
  }

  /* ------------------------------------------------------------- 브랜드 색 */
  function applyBrand(hex) {
    if (!/^#[0-9a-fA-F]{6}$/.test(hex || '')) return;
    function rgb(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
    function mix(a, b, w) {
      var x = rgb(a), y = rgb(b), o = '#';
      for (var i = 0; i < 3; i++) {
        var v = Math.round(x[i] + (y[i] - x[i]) * w);
        o += (v < 16 ? '0' : '') + v.toString(16);
      }
      return o;
    }
    try {
      var de = document.documentElement.style;
      de.setProperty('--ip-brand', hex);
      de.setProperty('--ip-brand-d', mix(hex, '#0B2228', 0.3));
      de.setProperty('--ip-brand-l', mix(hex, '#FFFFFF', 0.91));
      de.setProperty('--ip-brand-line', mix(hex, '#FFFFFF', 0.7));
      var tm = document.querySelector('meta[name="theme-color"]'); if (tm) tm.setAttribute('content', hex);
    } catch (e) { }
  }

  /* ------------------------------------------------------------- 파라미터 */
  function getQ(name) {
    try { return String(new URLSearchParams(location.search).get(name) || '').trim(); } catch (e) { return ''; }
  }
  function parseParams() {
    P.room = (getQ('room') || getQ('interp') || '').toUpperCase();
    P.hostKey = getQ('host');
    P.isHost = !!P.hostKey;
    P.b2e = getQ('b2e').toUpperCase();
    P.cn = getQ('cn');
    P.co = getQ('co');
    P.bc = getQ('bc');
    P.hn = getQ('hn');
    P.uid = lsGet(LS_UID, '') || uid();
    lsSet(LS_UID, P.uid);
    ST.autoSpeak = lsGet(LS_AUTO, '') === '1';
    try { trCache = JSON.parse(localStorage.getItem(LS_TR) || '{}') || {}; } catch (e) { trCache = {}; }
    if (P.b2e) applyBrand(P.bc);
    if (P.isHost) {
      var hl = getQ('hl');
      if (LANGS.indexOf(hl) < 0) hl = 'ko';
      MY_LANG = hl;
      P.myName = (P.hn || '').slice(0, 20) || (P.b2e ? (P.cn || t('host')) : '');
      if (!P.myName) P.myName = t('host');
    } else {
      var guess = (function () {
        var lg = String(navigator.language || 'en').replace('_', '-');
        var low = lg.toLowerCase();
        if (low === 'zh-tw' || low === 'zh-hk' || low === 'zh-mo' || low === 'zh-hant') return 'zh-TW';
        if (low.indexOf('zh') === 0) return 'zh';
        var base = low.split('-')[0];
        return LANGS.indexOf(base) >= 0 ? base : 'en';
      })();
      var saved = lsGet(LS_LANG, '');
      P.uiLang = LANGS.indexOf(saved) >= 0 ? saved : guess;
      P._guess = guess;
      P._saved = LANGS.indexOf(saved) >= 0 ? saved : '';
    }
  }

  /* ============================================================ 언어 선택 (게스트) */
  function langOptions(sel) {
    return LANGS.map(function (l) {
      return '<option value="' + l + '"' + (l === sel ? ' selected' : '') + '>' + esc((LFLAG[l] || '') + ' ' + (LNAME[l] || l)) + '</option>';
    }).join('');
  }

  function renderPick() {
    var sec = document.getElementById('ipPick');
    var grid = document.getElementById('ipLangGrid');
    sec.hidden = false;
    document.getElementById('ipPickCode').textContent = P.room;
    document.getElementById('ipPickTitle').textContent = t('pickTitle');
    document.getElementById('ipPickLine').textContent = t('pickLine');
    var nameInp = document.getElementById('ipName');
    nameInp.setAttribute('placeholder', t('namePh'));
    nameInp.setAttribute('aria-label', t('namePh'));
    var foot = document.getElementById('ipPickFoot');
    foot.textContent = P.b2e
      ? ((P.cn || P.b2e) + (P.co ? ' · ' + P.co : '') + ' · ' + t('poweredBy'))
      : (t('bannerHome') + ' · ' + t('bannerSos') + ' · ' + t('bannerMap'));
    var co = document.getElementById('ipPickCo');
    if (P.b2e) {
      co.hidden = false;
      co.innerHTML = '<b>' + esc(P.cn || P.b2e) + '</b>' + (P.co ? '<span>🗣️ ' + esc(P.co) + '</span>' : '') + '<small>Powered by MANTOMAN B2E</small>';
    } else {
      co.hidden = true;
    }
    var order = LANGS.slice();
    var sug = P._saved || P._guess;
    if (order.indexOf(sug) > 0) { order.splice(order.indexOf(sug), 1); order.unshift(sug); }
    grid.innerHTML = order.map(function (l) {
      return '<button type="button" class="ip-langbtn' + (l === sug ? ' sug' : '') + '" data-ip="lang" data-lang="' + l + '">' +
        '<span class="fl" aria-hidden="true">' + (LFLAG[l] || '🌐') + '</span>' +
        '<span class="tx"><b>' + esc(LNAME[l] || l) + '</b><small>' + esc(ENNAME[l] || l) + '</small></span></button>';
    }).join('');
    try { window.scrollTo(0, 0); } catch (e) { }
  }

  function pickLanguage(lang) {
    if (LANGS.indexOf(lang) < 0) return;
    unlockTts();
    MY_LANG = lang;
    lsSet(LS_LANG, lang);
    var nm = (document.getElementById('ipName') && document.getElementById('ipName').value || '').trim().slice(0, 20);
    P.myName = nm || t('guest');
    document.getElementById('ipPick').hidden = true;
    startRoom();
  }

  /* ============================================================ QR */
  function guestUrl() {
    var u = SITE_URL + '?room=' + encodeURIComponent(P.room);
    if (P.b2e) {
      u += '&b2e=' + encodeURIComponent(P.b2e);
      if (P.cn) u += '&cn=' + encodeURIComponent(P.cn);
      if (P.co) u += '&co=' + encodeURIComponent(P.co);
      if (P.bc) u += '&bc=' + encodeURIComponent(P.bc);
    }
    return u;
  }
  function drawQR(cv, text, px) {
    if (!cv || typeof window.qrcode !== 'function') return false;
    try {
      var qr = window.qrcode(0, 'M');
      qr.addData(text);
      qr.make();
      var n = qr.getModuleCount(), margin = 4;
      var cell = Math.max(2, Math.floor((px || 360) / (n + margin * 2)));
      var full = cell * (n + margin * 2);
      cv.width = full; cv.height = full;
      var ctx = cv.getContext('2d');
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, full, full);
      var col = /^#[0-9a-fA-F]{6}$/.test(P.bc || '') ? P.bc : '#0F2B46';
      ctx.fillStyle = /^#[0-9a-fA-F]{6}$/.test(col) ? col : '#0F2B46';
      for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) {
        if (qr.isDark(r, c)) ctx.fillRect((c + margin) * cell, (r + margin) * cell, cell, cell);
      }
      return true;
    } catch (e) { return false; }
  }
  function copyText(txt) {
    txt = String(txt == null ? '' : txt);
    function fb() {
      try {
        var ta = document.createElement('textarea');
        ta.value = txt; ta.style.position = 'fixed'; ta.style.left = '-9999px';
        document.body.appendChild(ta); ta.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        toast(ok ? t('copied') : t('copied'));
      } catch (e) { }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { toast(t('copied')); }, fb);
    } else fb();
  }
  function shareRoom() {
    var url = guestUrl();
    var title = (P.b2e && P.cn ? P.cn + ' · ' : '') + t('appTitle');
    if (navigator.share) {
      try {
        navigator.share({ title: title, text: t('shareMsg'), url: url }).catch(function () { });
        return;
      } catch (e) { }
    }
    copyText(url);
  }
  function saveQR() {
    var url = guestUrl();
    var cv = document.createElement('canvas');
    if (!drawQR(cv, url, 900)) { toast(t('qrSub')); return; }
    function dl(blob) {
      try {
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'MANTOMAN_interpreter_QR_' + P.room + '.png';
        document.body.appendChild(a); a.click();
        setTimeout(function () { try { URL.revokeObjectURL(a.href); a.remove(); } catch (e) { } }, 1500);
        toast(t('saved'));
      } catch (e) { }
    }
    if (cv.toBlob) cv.toBlob(function (b) { if (b) dl(b); }, 'image/png');
    else {
      try { var a = document.createElement('a'); a.href = cv.toDataURL('image/png'); a.download = 'MANTOMAN_interpreter_QR_' + P.room + '.png'; a.click(); toast(t('saved')); } catch (e) { }
    }
  }
  function openQrModal() {
    var m = document.getElementById('ipModal');
    if (!m) return;
    var url = guestUrl();
    m.innerHTML = '<div class="ip-modal-card" role="dialog" aria-modal="true" aria-label="' + esc(t('qrTitle')) + '">' +
      (P.b2e ? '<div class="ip-modal-co">🏢 ' + esc(P.cn || P.b2e) + (P.co ? ' · ' + esc(P.co) : '') + '</div>' : '') +
      '<h2>📱 ' + esc(t('qrTitle')) + '</h2>' +
      '<p class="sub">' + esc(t('qrSub')) + '</p>' +
      '<canvas id="ipModalQR" aria-label="QR"></canvas>' +
      '<div class="ip-modal-code">' + esc(P.room) + '</div>' +
      '<p class="ip-modal-url">' + esc(url) + '</p>' +
      '<div class="ip-modal-btns">' +
      '<button type="button" class="ip-btn primary" data-ip="modal-copy">🔗 ' + esc(t('copy')) + '</button>' +
      '<button type="button" class="ip-btn" data-ip="modal-share">📤 ' + esc(t('share')) + '</button>' +
      '<button type="button" class="ip-btn" data-ip="modal-save">🖼 ' + esc(t('save')) + '</button>' +
      '<button type="button" class="ip-btn ghost" data-ip="modal-close">' + esc(t('close')) + '</button>' +
      '</div></div>';
    m.hidden = false;
    drawQR(document.getElementById('ipModalQR'), url, 660);
  }
  function closeModal() {
    var m = document.getElementById('ipModal');
    if (m) { m.hidden = true; m.innerHTML = ''; }
  }

  /* ============================================================ 방 화면 */
  var QUICK = [
    { ko: '오늘 저녁 7시에 호텔 로비에서 만나요.', en: "Let's meet in the hotel lobby at 7 tonight." },
    { ko: '버스는 정시에 출발합니다.', en: 'The bus departs on time.' },
    { ko: '여기에 앉아 주세요.', en: 'Please sit here.' },
    { ko: '잠시만 기다려 주세요.', en: 'Please wait a moment.' },
    { ko: '사진 찍어 드릴게요.', en: 'Let me take a photo for you.' },
    { ko: '화장실은 저쪽에 있습니다.', en: 'The restroom is over there.' },
    { ko: '이쪽으로 오세요.', en: 'Please come this way.' },
    { ko: '물 좀 드릴까요?', en: 'Would you like some water?' },
    { ko: '오늘 일정을 안내해 드리겠습니다.', en: "Let me walk you through today's schedule." },
    { ko: '궁금하신 점이 있으면 말씀해 주세요.', en: 'Please let me know if you have any questions.' },
    { ko: '카드 결제 가능합니다.', en: 'We accept card payment.' },
    { ko: '영수증 필요하세요?', en: 'Do you need a receipt?' },
    { ko: '짐을 여기에 맡겨 주세요.', en: 'Please leave your luggage here.' },
    { ko: '감사합니다. 좋은 여행 되세요!', en: 'Thank you. Have a wonderful trip!' }
  ];
  function quickText(q) { return MY_LANG === 'en' ? q.en : q.ko; }

  function composeHTML() {
    var cont = !!MIC.cont;
    /* 🎙️ 한 번 탭 안내 · 상태 라벨 · 🔁 연속 통역 토글 (2026-12-23) */
    return '<div class="ip-voicebar" id="ipVoiceBar">' +
        '<button type="button" class="ip-mic" id="ipMic" data-ip="mic" aria-label="' + esc(t('micIdle')) + '" aria-pressed="false" title="' + esc(t('micTapHint')) + '">' +
          '<span class="ip-mic-tx" id="ipMicLabel">' + esc(t('micIdle')) + '</span></button>' +
        '<button type="button" class="ip-contbtn' + (cont ? ' on' : '') + '" id="ipContBtn" data-ip="cont" role="switch" aria-checked="' + (cont ? 'true' : 'false') + '" aria-label="🔁 ' + esc(t('micCont')) + '" title="' + esc(t('micCont')) + '">' +
          '<span aria-hidden="true">🔁</span> <span>' + esc(t('micCont')) + '</span> <b id="ipContState">' + (cont ? 'ON' : 'OFF') + '</b></button>' +
      '</div>' +
      '<div class="ip-michint" id="ipMicHint">' + esc(t('micTapHint') + ' · ' + t(cont ? 'micHintCont' : 'micHintIdle')) + '</div>' +
      '<div class="ip-micstate" id="ipMicState" role="status" aria-live="polite" hidden></div>' +
      '<form class="ip-compose" id="ipCompose" autocomplete="off">' +
      '<input class="ip-input" id="ipInput" type="text" maxlength="600" autocomplete="off" enterkeyhint="send" placeholder="' + esc(t('placeholder')) + '" aria-label="' + esc(t('placeholder')) + '">' +
      '<button type="submit" class="ip-send" id="ipSend">' + esc(t('send')) + '</button>' +
      '</form>';
  }

  function qrCardHTML() {
    return '<div class="ip-card ip-qr" id="ipQrCard">' +
      '<div class="ip-qr-head"><span aria-hidden="true">📱</span> ' + esc(t('qrTitle')) + '<span class="ip-code" id="ipRoomCode">' + esc(P.room) + '</span></div>' +
      '<div class="ip-qr-body">' +
        '<canvas class="ip-qr-cv" id="ipQR" aria-label="QR"></canvas>' +
        '<div class="ip-qr-info">' +
          '<div>' + esc(t('qrSub')) + '</div>' +
          '<div class="ip-qr-url" id="ipGuestUrl">' + esc(guestUrl()) + '</div>' +
          '<div class="ip-qr-btns">' +
            '<button type="button" class="ip-btn primary" data-ip="qr-big">🔍 ' + esc(t('qrBig')) + '</button>' +
            '<button type="button" class="ip-btn" data-ip="copy">🔗 ' + esc(t('copy')) + '</button>' +
            '<button type="button" class="ip-btn" data-ip="share">📤 ' + esc(t('share')) + '</button>' +
            '<button type="button" class="ip-btn ghost" data-ip="saveqr">🖼 ' + esc(t('save')) + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function hostSideHTML() {
    var q = QUICK.map(function (x, i) {
      return '<button type="button" class="ip-qchip" data-ip="quick" data-i="' + i + '" data-qk="' + i + '">' + esc(quickText(x)) + '</button>';
    }).join('');
    return '<aside class="ip-side" id="ipSide">' +
      qrCardHTML() +
      '<div class="ip-card"><h3>👥 ' + esc(t('peopleTitle')) + ' <small id="ipPeopleSum"></small></h3>' +
        '<div class="ip-people-chips" id="ipPeopleChips"></div></div>' +
      '<div class="ip-card"><h3>📝 ' + esc(t('exportTitle')) + '</h3>' +
        '<div class="ip-qbtns" style="grid-template-columns:1fr 1fr">' +
          '<button type="button" class="ip-btn" data-ip="export-txt">' + esc(t('exportTxt')) + '</button>' +
          '<button type="button" class="ip-btn" data-ip="export-copy">' + esc(t('exportCopy')) + '</button>' +
        '</div>' +
        '<p class="ip-export-note">' + esc(t('exportNote')) + '</p></div>' +
      '<div class="ip-card"><h3>⚙️ ' + esc(t('settings')) + '</h3>' +
        '<div class="ip-setrow"><span>' + esc(t('hostLang')) + '</span>' +
          '<select id="ipHostLang" aria-label="' + esc(t('hostLang')) + '">' + langOptions(MY_LANG) + '</select></div>' +
        '<div class="ip-setrow"><label><input type="checkbox" id="ipAuto"' + (ST.autoSpeak ? ' checked' : '') + '> 🔊 ' + esc(t('autoSpeak')) + '</label></div>' +
        '<div class="ip-qbtns">' +
          '<button type="button" class="ip-btn ghost" data-ip="newroom">♻️ ' + esc(t('newRoom')) + '</button>' +
          '<button type="button" class="ip-btn warn" data-ip="clear">🧹 ' + esc(t('clear')) + '</button>' +
        '</div></div>' +
      '<div class="ip-card"><h3>💬 ' + esc(t('quickTitle')) + '</h3><div class="ip-quick-row" id="ipQuickRow">' + q + '</div></div>' +
    '</aside>' +
    '<main class="ip-main">' +
      '<div class="ip-log" id="ipLog" role="log" aria-live="polite"></div>' +
      composeHTML() +
    '</main>';
  }

  function guestRoomHTML() {
    return '<div class="ip-guestbar">' +
        '<span class="ip-gb-host" id="ipHostInfo">' + esc(t('host')) + '</span>' +
        '<label class="ip-gb-lang"><span>' + esc(t('myLang')) + '</span>' +
          '<select id="ipMyLang" aria-label="' + esc(t('myLang')) + '">' + langOptions(MY_LANG) + '</select></label>' +
        '<label class="ip-auto"><input type="checkbox" id="ipAuto"' + (ST.autoSpeak ? ' checked' : '') + '> 🔊 ' + esc(t('autoSpeak')) + '</label>' +
      '</div>' +
      '<div class="ip-log" id="ipLog" role="log" aria-live="polite"></div>' +
      composeHTML() +
      '<nav class="ip-banner" aria-label="MAN TO MAN Korea">' +
        '<a href="/">🏠 ' + esc(t('bannerHome')) + '</a><span>·</span>' +
        '<a href="/#sos">🆘 ' + esc(t('bannerSos')) + '</a><span>·</span>' +
        '<a href="/map.html">🗺 ' + esc(t('bannerMap')) + '</a>' +
      '</nav>';
  }

  function updateHeader() {
    var title = document.getElementById('ipTitle');
    var sub = document.getElementById('ipSub');
    var mark = document.getElementById('ipMark');
    if (P.b2e) {
      mark.textContent = '🏢';
      title.textContent = P.co || t('corpTag');
      sub.textContent = (P.cn || P.b2e) + ' · ' + t('corpTag') + ' · ' + t('poweredBy');
    } else {
      mark.textContent = '🗣';
      title.textContent = t('appTitle');
      sub.textContent = 'MAN TO MAN Korea · ' + (P.isHost ? t('host') : t('guest')) + ' · ' + P.room;
    }
    document.title = (P.co ? P.co + ' · ' : '') + t('appTitle') + (P.cn ? ' · ' + P.cn : '') + ' · MAN TO MAN Korea';
    var back = document.getElementById('ipBack');
    if (back) back.setAttribute('aria-label', t('back'));
  }

  function buildRoom() {
    var room = document.getElementById('ipRoom');
    room.classList.add(P.isHost ? 'host' : 'guest');
    room.innerHTML = P.isHost ? hostSideHTML() : guestRoomHTML();
    room.hidden = false;
    updateHeader();
    if (P.isHost) {
      drawQR(document.getElementById('ipQR'), guestUrl(), 360);
      var urlEl = document.getElementById('ipGuestUrl');
      if (urlEl) urlEl.textContent = guestUrl();
    }
    paintLog(true);
    updatePeopleUI();
    setConn(ST.conn);
    setCont(MIC.cont);
    setMic(false);
    setMicMsg('', false);
  }

  /* ============================================================ 로그(대화 기록) */
  function logKey() { return LS_LOG + P.room; }
  function loadLog() {
    try {
      var a = JSON.parse(localStorage.getItem(logKey()) || '[]');
      ST.msgs = (Array.isArray(a) ? a : []).filter(function (m) { return m && m.id && m.text; }).map(function (m) {
        delete m._trq; delete m._trfail; delete m._want;
        return m;
      }).slice(-120);
    } catch (e) { ST.msgs = []; }
  }
  function saveLog() {
    try { localStorage.setItem(logKey(), JSON.stringify(ST.msgs.slice(-120))); } catch (e) { }
  }
  function findMsg(id) { for (var i = 0; i < ST.msgs.length; i++) if (ST.msgs[i].id === id) return ST.msgs[i]; return null; }

  function msgHTML(m) {
    var mine = m.from === P.uid;
    var L = MY_LANG || 'ko';
    var flag = LFLAG[m.lang] || '🌐';
    var nm = mine ? t('you') : (m.name || (m.role === 'host' ? t('host') : t('guest')));
    var roleTxt = m.role === 'host' ? t('host') : t('guest');
    var main, orig = '', pend = '', pendErr = false;
    if (m.lang === L) { main = m.text; }
    else if (m.tr && m.tr[L]) { main = m.tr[L]; orig = m.text; }
    else {
      main = m.text;
      if (m._trfail && m._trfail[L]) { pend = t('trFail'); pendErr = true; }
      else pend = t('translating');
    }
    var trLines = '';
    if (mine) {
      var want = m._want || Object.keys(m.tr || {});
      var rows = '';
      want.forEach(function (lg) {
        if (lg === m.lang) return;
        var line;
        if (m.tr && m.tr[lg]) line = esc(m.tr[lg]);
        else if (m._trfail && m._trfail[lg]) line = '<span class="pend">' + esc(t('trFail')) + '</span>';
        else line = '<span class="pend">⏳ ' + esc(t('translating')) + '</span>';
        rows += '<div><b>' + (LFLAG[lg] || '') + ' ' + esc(LNAME[lg] || lg) + '</b>' + line + '</div>';
      });
      if (rows) trLines = '<div class="ip-m-tr">' + rows + '</div>';
    }
    var dir = (m.lang === 'ar' || m.lang === 'he') ? ' dir="rtl"' : '';
    return '<div class="ip-m' + (mine ? ' mine' : '') + '" data-mid="' + esc(m.id) + '">' +
      '<div class="ip-m-head"><span class="ip-av" aria-hidden="true">' + flag + '</span>' +
        '<b>' + esc(nm) + '</b>' +
        '<span class="ip-m-role">' + esc(roleTxt) + ' · ' + esc(LNAME[m.lang] || m.lang || '') + '</span>' +
        '<time>' + hhmm(m.at) + '</time>' +
        '<button type="button" class="ip-speak" data-ip="speak" data-id="' + esc(m.id) + '" aria-label="' + esc(t('listen')) + '" title="' + esc(t('listen')) + '">🔊</button>' +
      '</div>' +
      '<div class="ip-m-main"' + dir + '>' + esc(main) + '</div>' +
      (orig ? '<div class="ip-m-orig"' + dir + '><b>' + esc(t('original')) + '</b>' + esc(orig) + '</div>' : '') +
      (pend ? '<div class="ip-m-pend' + (pendErr ? ' err' : '') + '">' + (pendErr ? '⚠️ ' : '⏳ ') + esc(pend) + '</div>' : '') +
      trLines +
    '</div>';
  }

  function paintLog(force) {
    var log = document.getElementById('ipLog');
    if (!log) return;
    var nearBottom = (log.scrollHeight - log.scrollTop - log.clientHeight) < 150;
    var prevTop = log.scrollTop;
    if (!ST.msgs.length) {
      log.innerHTML = '<p class="ip-empty">' + esc(t('empty')) + '</p>';
      return;
    }
    log.innerHTML = ST.msgs.map(msgHTML).join('');
    if (nearBottom || force) {
      log.scrollTop = log.scrollHeight;
    } else {
      log.scrollTop = prevTop;
    }
  }

  /* ============================================================ 번역 */
  function trKey(from, to, text) { return (from || '') + '|' + to + '|' + text; }
  function trCacheGet(from, to, text) { return trCache[trKey(from, to, text)] || null; }
  function trCacheSet(from, to, text, val) {
    trCache[trKey(from, to, text)] = val;
    var ks = Object.keys(trCache);
    if (ks.length > 400) {
      for (var i = 0; i < 120; i++) delete trCache[ks[i]];
    }
    try { localStorage.setItem(LS_TR, JSON.stringify(trCache)); } catch (e) { }
  }

  function translateApi(text, from, to) {
    var body = JSON.stringify({ text: text, from: from || '', to: to, site: 'mantoman' });
    return fetch(WORKER + '/api/translate', {
      method: 'POST', cache: 'no-store',
      headers: { 'Content-Type': 'application/json' },
      body: body
    }).then(function (r) {
      return r.json().catch(function () { return null; }).then(function (j) {
        if (!r.ok || !j || !j.ok || !j.text) throw new Error('translate failed');
        return String(j.text).trim();
      });
    }).catch(function () {
      return translateViaChat(text, from, to);
    });
  }
  function translateViaChat(text, from, to) {
    var target = ENNAME[to] || to;
    var chatLang = ['ko', 'en', 'ja', 'zh', 'ru', 'es', 'vi'].indexOf(to) >= 0 ? to : 'en';
    var prompt = 'Translate the message below into ' + target + '. Output only the translation, with no explanation and no quotes.\n\n' + text;
    return fetch(WORKER + '/api/chat', {
      method: 'POST', cache: 'no-store',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lang: chatLang, site: 'mantoman', messages: [{ role: 'user', content: prompt }] })
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j || !j.ok || !j.reply) throw new Error('chat translate failed');
      return String(j.reply).trim();
    });
  }

  function enqueueTr(m, lang) {
    if (!m || !lang || lang === m.lang) return;
    if (lanIfInvalid(lang)) return;
    if (m.tr && m.tr[lang]) return;
    if (m._trq && m._trq[lang]) return;
    if (m._trfail && m._trfail[lang]) return;
    m._want = m._want || [];
    if (m._want.indexOf(lang) < 0) m._want.push(lang);
    var cached = trCacheGet(m.lang, lang, m.text);
    if (cached) { setTr(m, lang, cached, null); return; }
    m._trq = m._trq || {};
    m._trq[lang] = 1;
    qJobs.push({ m: m, lang: lang });
    pumpTr();
  }
  function lanIfInvalid(lang) { return LANGS.indexOf(lang) < 0; }

  function pumpTr() {
    if (qRun >= QMAX || !qJobs.length) return;
    var job = qJobs.shift();
    qRun++;
    translateApi(job.m.text, job.m.lang, job.lang).then(function (txt) {
      setTr(job.m, job.lang, txt, { broadcast: true });
    }).catch(function () {
      job.m._trfail = job.m._trfail || {};
      job.m._trfail[job.lang] = 1;
    }).then(function () {
      if (job.m._trq) delete job.m._trq[job.lang];
      qRun--;
      paintLog();
      pumpTr();
    });
  }

  function setTr(m, lang, text, opt) {
    if (!m || !text) return;
    if (m.tr && m.tr[lang]) return;
    m.tr = m.tr || {};
    m.tr[lang] = text;
    if (m._trfail) delete m._trfail[lang];
    trCacheSet(m.lang, lang, m.text, text);
    saveLog();
    paintLog();
    if (opt && opt.broadcast) broadcast('tr', { id: m.id, lang: lang, text: text });
    if (lang === MY_LANG && m.from !== P.uid) maybeAutoSpeak(m, text, lang);
  }

  function retranslateExisting() {
    if (!MY_LANG) return;
    var list = ST.msgs.slice(-40);
    for (var i = list.length - 1; i >= 0; i--) {
      var m = list[i];
      if (m.lang !== MY_LANG && !(m.tr && m.tr[MY_LANG])) {
        if (m._trfail && m._trfail[MY_LANG]) delete m._trfail[MY_LANG];
        enqueueTr(m, MY_LANG);
      }
    }
  }

  function scheduleFallback(m) {
    var wantLang = MY_LANG;
    setTimeout(function () {
      if (!wantLang || MY_LANG !== wantLang) return;
      if (!findMsg(m.id)) return;
      if (m.tr && m.tr[wantLang]) return;
      enqueueTr(m, wantLang);
    }, 2800);
  }

  function speakView(m) {
    if (!m) return;
    var L = MY_LANG || 'ko';
    if (m.lang === L) speak(m.text, m.lang);
    else if (m.tr && m.tr[L]) speak(m.tr[L], L);
    else speak(m.text, m.lang);
  }

  /* ============================================================ TTS · 음성 인식 */
  var voiceCache = null;
  var TTS_UNLOCKED = false;
  /* iOS Safari — 사용자 제스처(첫 탭) 안에서 무음 빈 발화를 한 번 재생해 두면, 이후 번역이 도착했을 때
     제스처 없이도 자동 듣기(TTS)가 재생될 확률이 크게 높아집니다 (2026-12-23) */
  function unlockTts() {
    if (TTS_UNLOCKED) return;
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance !== 'function') return;
    TTS_UNLOCKED = true;
    try {
      var u = new SpeechSynthesisUtterance(' ');
      u.volume = 0; u.rate = 1;
      u.lang = TTS[MY_LANG] || 'en-US';
      window.speechSynthesis.speak(u);
    } catch (e) { TTS_UNLOCKED = false; }
  }
  try {
    if ('speechSynthesis' in window && typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', function () {
        try { voiceCache = window.speechSynthesis.getVoices() || []; } catch (e) { }
      });
    }
  } catch (e) { }
  function speak(text, lang) {
    text = String(text || '').trim();
    if (!text) return;
    if (!('speechSynthesis' in window)) { toast(t('ttsNo')); return; }
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = TTS[lang] || 'en-US';
      u.rate = lang === 'ko' ? 0.96 : 0.94;
      if (!voiceCache || !voiceCache.length) voiceCache = window.speechSynthesis.getVoices() || [];
      var list = voiceCache, hit = null, base = u.lang.split('-')[0].toLowerCase();
      for (var i = 0; i < list.length; i++) {
        var vl = String(list[i].lang || '').replace('_', '-').toLowerCase();
        if (vl === u.lang.toLowerCase()) { hit = list[i]; break; }
        if (!hit && vl.split('-')[0] === base) hit = list[i];
      }
      if (hit) u.voice = hit;
      u.onerror = function () { };
      window.speechSynthesis.speak(u);
    } catch (e) { toast(t('ttsNo')); }
  }
  function maybeAutoSpeak(m, txt, lang) {
    if (!ST.autoSpeak) return;
    if (!lang || lang !== MY_LANG) return;
    if (m && m.from === P.uid) return;
    speak(txt || (m && m.tr && m.tr[lang]) || (m && m.text), lang);
  }

  /* ------------------------------------------------------------ 음성 입력 — 「한 번 눌러 말하기」 · 🔁 연속 통역 (2026-12-23)
     · 대기: 「🎙️ 한 번 눌러 말하기」 (툴팁·보조문구 「꾹 누르지 말고 한 번만 탭하세요」)
       듣는 중: 빨간 펄스 + 「⏹ 듣는 중 · 다시 눌러 멈춤」
     · 🔁 연속 통역 ON(기본): 한 문장을 인식·전송한 뒤 300ms 가드 후 자동으로 다시 듣습니다.
       사용자가 다시 눌러 멈추거나 연속 통역을 끌 때까지 계속. OFF: 한 문장만 듣고 멈춤.
     · 중복 전송 방지(같은 문장 2.5초) · onend 1회만 처리 · 오류 3회 반복 시 자동 정지(무한 루프 방지)
     · 오류 안내: not-allowed/permission-denied → 권한 · service-not-allowed/미지원 → Safari/Chrome 안내
                 network → 네트워크 · audio-capture → 마이크 없음 · 그 밖 → 일반 오류 */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var REC = null;
  var MIC = {
    active: false,
    cont: lsGet(LS_CONT, '1') !== '0',
    timer: null,
    session: null,
    errStreak: 0,
    emptyStreak: 0,
    lastSent: '', lastSentAt: 0
  };
  function micErrKey(code) {
    code = String(code || '').toLowerCase();
    if (code === 'not-allowed' || code === 'permission-denied') return 'errPerm';
    if (code === 'service-not-allowed' || code === 'unsupported') return 'errBlocked';
    if (code === 'network') return 'errNet';
    if (code === 'audio-capture') return 'errAudio';
    if (code === 'loop') return 'errLoop';
    return 'errUnknown';
  }
  function setMicMsg(msg, isErr) {
    var st = document.getElementById('ipMicState');
    if (!st) return;
    if (!msg) { st.hidden = true; st.textContent = ''; st.className = 'ip-micstate'; return; }
    st.hidden = false; st.textContent = msg;
    st.className = 'ip-micstate' + (isErr ? ' err' : '');
  }
  function showMicErr(code) {
    var msg = t(micErrKey(code));
    setMicMsg(msg, true);
    toast(msg);
  }
  function setMic(on) {
    var b = document.getElementById('ipMic');
    if (b) {
      b.classList.toggle('on', !!on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.setAttribute('aria-label', on ? t('micListening') : t('micIdle'));
      b.setAttribute('title', on ? t('micListening') : t('micTapHint'));
      var lb = document.getElementById('ipMicLabel');
      if (lb) lb.textContent = on ? t('micListening') : t('micIdle');
    }
    var hint = document.getElementById('ipMicHint');
    if (hint) hint.textContent = micHintText();
  }
  function micHintText() {
    if (MIC.active) return t(MIC.cont ? 'micHintCont' : 'micHintIdle');
    return t('micTapHint') + ' · ' + t(MIC.cont ? 'micHintCont' : 'micHintIdle');
  }
  function setCont(on) {
    MIC.cont = !!on;
    lsSet(LS_CONT, MIC.cont ? '1' : '0');
    var b = document.getElementById('ipContBtn');
    if (b) {
      b.classList.toggle('on', MIC.cont);
      b.setAttribute('aria-checked', MIC.cont ? 'true' : 'false');
      var cs = document.getElementById('ipContState');
      if (cs) cs.textContent = MIC.cont ? 'ON' : 'OFF';
    }
    var hint = document.getElementById('ipMicHint');
    if (hint) hint.textContent = micHintText();
  }
  function clearMicRestart() { if (MIC.timer) { clearTimeout(MIC.timer); MIC.timer = null; } }
  function stopMic() {
    MIC.active = false;
    clearMicRestart();
    var r = REC;
    if (r) {
      try { r.stop(); } catch (e) { }
      /* onend 가 오지 않는 환경 대비 — 800ms 뒤에도 정리되지 않으면 강제 종료 */
      setTimeout(function () {
        if (REC === r) { REC = null; MIC.session = null; try { r.abort && r.abort(); } catch (e) { } setMic(false); }
      }, 800);
    } else {
      MIC.session = null;
      setMic(false);
    }
  }
  function toggleMic() {
    unlockTts();
    if (MIC.active || REC) { stopMic(); return; }
    MIC.errStreak = 0; MIC.emptyStreak = 0;
    startMic();
  }
  function toggleCont() {
    unlockTts();
    setCont(!MIC.cont);
    if (!MIC.cont && (MIC.active || REC)) stopMic();   /* 연속 통역을 끄면 지금 듣던 것도 멈춤 */
  }
  function startMic() {
    if (!SR) { MIC.active = false; setMic(false); showMicErr('unsupported'); return; }
    if (REC) return;
    clearMicRestart();
    var input = document.getElementById('ipInput');
    try {
      var r = new SR();
      r.lang = TTS[MY_LANG] || 'en-US';
      r.interimResults = true;
      r.continuous = false;      /* 한 문장씩 — 연속 통역은 onend 뒤 300ms 가드로 안전하게 다시 start() */
      r.maxAlternatives = 1;
      var sess = { handled: 0, text: '', heard: false, ended: false, fatal: false, err: '', startedAt: Date.now(), base: input ? input.value.trim() : '' };
      REC = r;
      MIC.session = sess;
      MIC.active = true;
      r.onstart = function () {
        if (REC !== r) return;
        sess.startedAt = Date.now();
        setMic(true);
        setMicMsg('', false);
      };
      r.onresult = function (ev) {
        if (REC !== r) return;
        var res = (ev && ev.results) || [], fin = '', interim = '';
        for (var i = sess.handled; i < res.length; i++) {
          var row = res[i];
          var tr = (row && row[0] && row[0].transcript || '').trim();
          if (!tr) continue;
          if (row.isFinal) { fin += (fin ? ' ' : '') + tr; sess.handled = i + 1; }
          else interim += (interim ? ' ' : '') + tr;
        }
        if (fin) sess.text = (sess.text ? sess.text + ' ' : '') + fin;
        var show = (sess.text + (interim ? (sess.text ? ' ' : '') + interim : '')).trim();
        if (show) {
          sess.heard = true;
          if (input) input.value = ((sess.base ? sess.base + ' ' : '') + show).slice(0, 600);
        }
      };
      r.onerror = function (ev) {
        if (REC !== r) return;
        var code = String(ev && ev.error || '');
        sess.err = code;
        if (code === 'no-speech' || code === 'aborted') return;   /* 조용했거나 사용자가 멈춤 — 오류 아님 */
        MIC.errStreak++;
        showMicErr(code);
        if (code === 'not-allowed' || code === 'service-not-allowed' || code === 'network' || code === 'audio-capture') sess.fatal = true;
      };
      r.onend = function () {
        if (REC === r) REC = null;
        if (sess.ended) return;
        sess.ended = true;
        onRecEnd(sess);
      };
      r.start();
    } catch (e) {
      REC = null; MIC.session = null;
      MIC.errStreak++;
      if (MIC.errStreak >= 3 || !MIC.cont) { MIC.active = false; setMic(false); showMicErr(MIC.errStreak >= 3 ? 'loop' : 'unknown'); }
      else {
        showMicErr('unknown');
        setMic(true);
        clearMicRestart();
        MIC.timer = setTimeout(function () { MIC.timer = null; if (MIC.active && MIC.cont) startMic(); }, 400);
      }
    }
  }
  function onRecEnd(sess) {
    var input = document.getElementById('ipInput');
    var now = Date.now();
    /* ① 인식된 말이 있으면 한 번만 전송 — 직전과 같은 문장이 2.5초 안에 또 들어오면 중복으로 보고 건너뜀 */
    if (sess && sess.heard && input) {
      var text = input.value.replace(/\s+/g, ' ').trim().slice(0, 600);
      if (text && !(text === MIC.lastSent && now - MIC.lastSentAt < 2500)) {
        if (sendUtter(text)) { MIC.lastSent = text; MIC.lastSentAt = now; input.value = ''; }
      } else if (text) {
        input.value = '';
      }
    }
    if (sess && sess.heard) { MIC.errStreak = 0; MIC.emptyStreak = 0; }
    /* ② 다시 들을지 결정 */
    var keep = MIC.active && MIC.cont && !(sess && sess.fatal);
    if (keep) {
      if (MIC.errStreak >= 3) { MIC.active = false; MIC.session = null; setMic(false); showMicErr('loop'); return; }
      if (sess && !sess.heard && (now - (sess.startedAt || now)) < 500) MIC.emptyStreak++;
      if (MIC.emptyStreak >= 10) { MIC.active = false; MIC.session = null; setMic(false); showMicErr('loop'); return; }
      var wait = MIC.emptyStreak >= 4 ? 400 : 300;      /* 200~400ms 재시작 가드 */
      setMic(true);
      clearMicRestart();
      MIC.timer = setTimeout(function () {
        MIC.timer = null;
        if (MIC.active && MIC.cont) startMic();
      }, wait);
    } else {
      MIC.active = false;
      MIC.session = null;
      setMic(false);
    }
  }

  /* ============================================================ 실시간 (Supabase Realtime) */
  function sendRaw(obj) {
    try { if (RT.ws && RT.ws.readyState === 1) { RT.ws.send(JSON.stringify(obj)); return true; } } catch (e) { }
    return false;
  }
  function broadcast(ev, payload) {
    if (!RT.joined) return false;
    /* Supabase Realtime 은 join config 의 broadcast.ack 가 true 여야 publish 를 처리합니다(ack:false 면 전송되지 않음) */
    return sendRaw({ topic: RT.topic, event: 'broadcast', ref: String(++RT.n), payload: { type: 'broadcast', event: ev, payload: payload } });
  }

  function setConn(state) {
    ST.conn = state;
    var el = document.getElementById('ipConn');
    if (!el) return;
    el.classList.toggle('on', state === 'on');
    el.classList.toggle('off', state === 'off');
    var b = el.querySelector('b');
    if (b) b.textContent = state === 'on' ? t('connOn') : (state === 'off' ? t('connOff') : t('connMid'));
  }

  function rtConnect() {
    if (RT.ws && (RT.ws.readyState === 0 || RT.ws.readyState === 1)) return;
    RT.topic = 'realtime:interp:' + P.room;
    setConn('mid');
    var ws;
    try { ws = new WebSocket(SB_WS); } catch (e) { setConn('off'); rtRetry(); return; }
    RT.ws = ws;
    ws.onopen = function () {
      RT.joinRef = String(++RT.n);
      sendRaw({
        topic: RT.topic, event: 'phx_join', ref: RT.joinRef,
        payload: { config: { broadcast: { ack: true, self: false }, presence: { key: P.uid } } }
      });
    };
    ws.onmessage = function (ev) {
      var msg; try { msg = JSON.parse(ev.data); } catch (e) { return; }
      if (msg.event === 'phx_reply') {
        if (msg.ref === RT.joinRef && msg.payload && msg.payload.status === 'ok') {
          RT.joined = true;
          RT.retry = 0;
          setConn('on');
          startHb();
          trackPresenceSoon(true);
        }
        return;
      }
      if (msg.event === 'presence_state') { applyPresenceState(msg.payload || {}); return; }
      if (msg.event === 'presence_diff') { applyPresenceDiff(msg.payload || {}); return; }
      if (msg.event === 'broadcast' && msg.payload) {
        var evn = msg.payload.event, pl = msg.payload.payload || {};
        if (evn === 'utter') onUtter(pl);
        else if (evn === 'tr') onTr(pl);
        else if (evn === 'cmd') onCmd(pl);
        return;
      }
    };
    ws.onclose = function () {
      if (RT.ws !== ws) return;
      RT.ws = null; RT.joined = false;
      stopHb();
      setConn('off');
      rtRetry();
    };
    ws.onerror = function () { try { ws.close(); } catch (e) { } };
  }
  function rtRetry() {
    if (RT.timer) clearTimeout(RT.timer);
    RT.retry = Math.min(RT.retry + 1, 6);
    var waits = [1200, 2200, 3500, 5000, 8000, 12000];
    var wait = waits[Math.min(RT.retry - 1, waits.length - 1)];
    RT.timer = setTimeout(rtConnect, wait);
  }
  function startHb() {
    stopHb();
    RT.hb = setInterval(function () {
      sendRaw({ topic: 'phoenix', event: 'heartbeat', payload: {}, ref: String(++RT.n) });
    }, 25000);
  }
  function stopHb() { if (RT.hb) { clearInterval(RT.hb); RT.hb = null; } }

  function trackPresenceSoon(force) {
    if (!RT.joined) return;
    if (trackTimer) return;
    var wait = force ? 0 : Math.max(0, 1500 - (Date.now() - lastTrack));
    trackTimer = setTimeout(function () {
      trackTimer = null;
      if (!RT.joined) return;
      lastTrack = Date.now();
      sendRaw({
        topic: RT.topic, event: 'presence', ref: String(++RT.n),
        payload: { type: 'presence', event: 'track', payload: { role: P.isHost ? 'host' : 'guest', lang: MY_LANG, name: P.myName || '' } }
      });
    }, wait);
  }

  function applyPresenceState(state) {
    ST.people = {};
    Object.keys(state || {}).forEach(function (k) {
      var metas = (state[k] && state[k].metas) || [];
      if (metas.length) ST.people[k] = metas[0];
    });
    updatePeopleUI();
  }
  function applyPresenceDiff(diff) {
    var j = (diff && diff.joins) || {}, l = (diff && diff.leaves) || {};
    /* 같은 키가 leaves(예전 메타)와 joins(새 메타)에 함께 오는 언어 변경 diff —
       leaves 를 먼저 지운 뒤 joins 를 적용해야 손님이 접속 현황에서 사라지지 않습니다 (2026-12-23)
       (사라지면 targetLangs 가 손님 언어 대신 기본 en 으로만 번역합니다) */
    Object.keys(l).forEach(function (k) { delete ST.people[k]; });
    Object.keys(j).forEach(function (k) {
      var metas = (j[k] && j[k].metas) || [];
      if (metas.length) ST.people[k] = metas[0];
    });
    updatePeopleUI();
  }

  function hostMeta() {
    var keys = Object.keys(ST.people);
    for (var i = 0; i < keys.length; i++) {
      var mt = ST.people[keys[i]];
      if (mt && mt.role === 'host') return mt;
    }
    return null;
  }
  function hostLangFromPresence() {
    var h = hostMeta();
    return (h && h.lang && LANGS.indexOf(h.lang) >= 0) ? h.lang : '';
  }

  function updatePeopleUI() {
    var keys = Object.keys(ST.people);
    var total = Math.max(1, keys.length);
    var guests = keys.filter(function (k) { return k !== P.uid && ST.people[k] && ST.people[k].role !== 'host'; }).length;
    var cnt = document.getElementById('ipCount');
    if (cnt) { cnt.hidden = false; var b = cnt.querySelector('b'); if (b) b.textContent = String(total); cnt.title = t('people', { n: total }); }
    if (P.isHost) {
      var sum = document.getElementById('ipPeopleSum');
      if (sum) sum.textContent = t('peopleHost', { n: total, g: guests });
      var box = document.getElementById('ipPeopleChips');
      if (box) {
        var others = keys.filter(function (k) { return k !== P.uid; }).map(function (k) { return ST.people[k]; }).filter(Boolean);
        if (!others.length) box.innerHTML = '<p class="ip-chips-empty">' + esc(t('noGuests')) + '</p>';
        else box.innerHTML = others.map(function (mt) {
          var lg = LANGS.indexOf(mt.lang) >= 0 ? mt.lang : 'en';
          return '<span class="ip-chip">' + (LFLAG[lg] || '🌐') + ' <b>' + esc(LNAME[lg] || lg) + '</b> · ' + esc(mt.name || t('guest')) + '</span>';
        }).join('');
      }
    } else {
      var hi = document.getElementById('ipHostInfo');
      if (hi) {
        var hm = hostMeta();
        if (hm) {
          var hl = LANGS.indexOf(hm.lang) >= 0 ? hm.lang : 'ko';
          hi.innerHTML = (LFLAG[hl] || '🇰🇷') + ' <b>' + esc(t('host')) + '</b> <small>' + esc(LNAME[hl] || hl) + ' · ' + esc(hm.name || '') + '</small>';
        }
      }
    }
  }

  /* ============================================================ 송신 · 수신 */
  function targetLangs() {
    var seen = {}, out = [];
    function add(l) {
      if (l && l !== MY_LANG && LANGS.indexOf(l) >= 0 && !seen[l]) { seen[l] = 1; out.push(l); }
    }
    Object.keys(ST.people).forEach(function (k) {
      if (k === P.uid) return;
      var mt = ST.people[k];
      if (mt && mt.lang) add(mt.lang);
    });
    if (!P.isHost) add(hostLangFromPresence() || 'ko');
    if (!out.length) add('en');
    return out;
  }

  function sendUtter(text) {
    text = String(text || '').replace(/\s+/g, ' ').trim().slice(0, 600);
    if (!text) return false;
    if (!RT.joined) { toast(t('wait')); return false; }
    var m = {
      id: uid(), from: P.uid, name: P.myName, role: P.isHost ? 'host' : 'guest',
      lang: MY_LANG, text: text, at: Date.now(), tr: {}
    };
    ST.msgs.push(m);
    if (MIC.session) MIC.session.base = '';
    saveLog();
    paintLog(true);
    broadcast('utter', m);
    var targets = targetLangs();
    m._want = targets.slice();
    targets.forEach(function (lg) { enqueueTr(m, lg); });
    paintLog();
    return true;
  }

  function submitInput() {
    var inp = document.getElementById('ipInput');
    if (!inp) return;
    var v = inp.value.trim();
    if (!v) { try { inp.focus(); } catch (e) { } return; }
    if (sendUtter(v)) { inp.value = ''; try { inp.focus(); } catch (e) { } }
  }

  function onUtter(m) {
    if (!m || !m.id || !m.text) return;
    if (m.from === P.uid) return;
    if (findMsg(m.id)) return;
    m.tr = (m.tr && typeof m.tr === 'object') ? m.tr : {};
    ST.msgs.push(m);
    saveLog();
    paintLog(true);
    if (m.lang === MY_LANG) {
      maybeAutoSpeak(m, m.text, MY_LANG);
    } else if (m.tr && m.tr[MY_LANG]) {
      maybeAutoSpeak(m, m.tr[MY_LANG], MY_LANG);
    } else {
      scheduleFallback(m);
    }
  }
  function onTr(p) {
    if (!p || !p.id || !p.lang || !p.text) return;
    var m = findMsg(p.id);
    if (!m) return;
    if (LANGS.indexOf(p.lang) < 0) return;
    if (m.tr && m.tr[p.lang]) return;
    setTr(m, p.lang, String(p.text), null);
  }
  function onCmd(p) {
    if (!p) return;
    if (p.type === 'clear') {
      ST.msgs = [];
      saveLog();
      paintLog(true);
      toast(t('cleared'));
    }
  }

  /* ============================================================ 호스트 동작 */
  function saveHostRoom(code, key) {
    var obj;
    if (P.b2e) {
      var prev = lsJson(LS_CORP + P.b2e, null);
      obj = {
        code: code, key: key, hl: MY_LANG, b2e: P.b2e, cn: P.cn || '', co: P.co || '', bc: P.bc || '', hn: P.hn || '',
        at: (prev && prev.code === code && prev.at) ? prev.at : Date.now()
      };
      try { localStorage.setItem(LS_CORP + P.b2e, JSON.stringify(obj)); } catch (e) { }
    } else {
      var prev2 = lsJson(LS_ROOM, null);
      obj = { code: code, key: key, hl: MY_LANG, at: (prev2 && prev2.code === code && prev2.at) ? prev2.at : Date.now() };
      try { localStorage.setItem(LS_ROOM, JSON.stringify(obj)); } catch (e) { }
    }
  }

  function changeHostLang(v) {
    if (LANGS.indexOf(v) < 0) return;
    MY_LANG = v; P.hl = v;
    saveHostRoom(P.room, P.hostKey);
    trackPresenceSoon();
    var room = document.getElementById('ipRoom');
    if (room) {
      Array.prototype.forEach.call(room.querySelectorAll('[data-qk]'), function (b) {
        var i = Number(b.getAttribute('data-qk')) || 0;
        if (QUICK[i]) b.textContent = quickText(QUICK[i]);
      });
    }
    paintLog();
    retranslateExisting();
    toast(t('hostLang') + ' · ' + (LNAME[MY_LANG] || MY_LANG));
  }

  function changeMyLang(v) {
    if (LANGS.indexOf(v) < 0) return;
    MY_LANG = v;
    lsSet(LS_LANG, v);
    trackPresenceSoon();
    paintLog();
    retranslateExisting();
  }

  function newRoom() {
    if (!window.confirm(t('newRoomConfirm'))) return;
    var code = genCode(), key = genKey();
    var ps = new URLSearchParams();
    ps.set('room', code); ps.set('host', key); ps.set('hl', MY_LANG);
    if (P.b2e) {
      ps.set('b2e', P.b2e);
      if (P.cn) ps.set('cn', P.cn);
      if (P.co) ps.set('co', P.co);
      if (P.bc) ps.set('bc', P.bc);
      if (P.hn) ps.set('hn', P.hn);
    }
    saveHostRoom(code, key);
    location.href = '/interpreter.html?' + ps.toString();
  }

  function clearRoom() {
    if (!window.confirm(t('clearConfirm'))) return;
    ST.msgs = [];
    saveLog();
    paintLog(true);
    broadcast('cmd', { type: 'clear' });
    toast(t('cleared'));
  }

  function transcriptText() {
    var lines = [];
    var title = P.b2e ? ((P.co || '기업 실시간 통역') + ' — 회의록') : '실시간 동시 통역 회의록';
    lines.push('🗣 ' + title);
    if (P.b2e) lines.push('회사: ' + (P.cn || P.b2e) + ' (' + P.b2e + ') · Powered by MANTOMAN B2E');
    if (P.co && !P.b2e) lines.push('회의명: ' + P.co);
    lines.push('방 코드: ' + P.room);
    lines.push('저장 일시: ' + stamp(Date.now()));
    lines.push('호스트: ' + (P.myName || t('host')) + ' (' + (LNAME[MY_LANG] || MY_LANG) + ')');
    var names = {}, order = [];
    Object.keys(ST.people).forEach(function (k) {
      var mt = ST.people[k]; if (!mt) return;
      var s = (mt.role === 'host' ? '호스트' : '손님') + ' ' + (mt.name || '') + ' (' + (LNAME[mt.lang] || mt.lang) + ')';
      if (!names[s]) { names[s] = 1; order.push(s); }
    });
    ST.msgs.forEach(function (m) {
      var s = (m.role === 'host' ? '호스트' : '손님') + ' ' + (m.name || '') + ' (' + (LNAME[m.lang] || m.lang) + ')';
      if (!names[s]) { names[s] = 1; order.push(s); }
    });
    if (order.length) lines.push('참석자: ' + order.join(' / '));
    lines.push('메시지: ' + ST.msgs.length + '건');
    lines.push('');
    lines.push('────────────────────────────────────────────────────────────');
    ST.msgs.forEach(function (m) {
      var role = m.role === 'host' ? '호스트' : '손님';
      lines.push('[' + hhmm(m.at) + '] ' + role + ' · ' + (m.name || '') + ' · ' + (LNAME[m.lang] || m.lang));
      lines.push(m.text);
      Object.keys(m.tr || {}).forEach(function (lg) {
        if (!m.tr[lg] || lg === m.lang) return;
        lines.push('   ↳ ' + (LFLAG[lg] || '') + ' ' + (LNAME[lg] || lg) + ': ' + m.tr[lg]);
      });
      lines.push('');
    });
    lines.push('© 2026 MAN TO MAN Korea' + (P.b2e ? ' · Powered by MANTOMAN B2E' : ''));
    return lines.join('\n');
  }

  function exportTxt() {
    try {
      var text = transcriptText();
      var blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = '통역회의록_' + P.room + '_' + ymd(Date.now()) + '.txt';
      document.body.appendChild(a); a.click();
      setTimeout(function () { try { URL.revokeObjectURL(a.href); a.remove(); } catch (e) { } }, 1500);
      toast(t('saved'));
    } catch (e) { }
  }
  function exportCopy() {
    var text = transcriptText();
    function fb() {
      try {
        var ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.left = '-9999px';
        document.body.appendChild(ta); ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        toast(t('exportCopied'));
      } catch (e) { }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast(t('exportCopied')); }, fb);
    } else fb();
  }

  /* ============================================================ 시작 */
  function startRoom() {
    loadLog();
    buildRoom();
    if (P.isHost) {
      saveHostRoom(P.room, P.hostKey);
    }
    rtConnect();
  }

  function bindEvents() {
    document.addEventListener('click', function (e) {
      unlockTts();   /* iOS Safari — 첫 사용자 탭에서 TTS 잠금 해제 */
      var el = e.target && e.target.closest ? e.target.closest('[data-ip]') : null;
      if (!el) {
        if (e.target && e.target.id === 'ipModal') closeModal();
        return;
      }
      var act = el.getAttribute('data-ip');
      if (act === 'lang') { e.preventDefault(); pickLanguage(el.getAttribute('data-lang')); return; }
      if (act === 'speak') { e.preventDefault(); speakView(findMsg(el.getAttribute('data-id'))); return; }
      if (act === 'qr-big') { e.preventDefault(); openQrModal(); return; }
      if (act === 'copy') { e.preventDefault(); copyText(guestUrl()); return; }
      if (act === 'share') { e.preventDefault(); shareRoom(); return; }
      if (act === 'saveqr') { e.preventDefault(); saveQR(); return; }
      if (act === 'newroom') { e.preventDefault(); newRoom(); return; }
      if (act === 'clear') { e.preventDefault(); clearRoom(); return; }
      if (act === 'mic') { e.preventDefault(); toggleMic(); return; }
      if (act === 'cont') { e.preventDefault(); toggleCont(); return; }
      if (act === 'quick') {
        e.preventDefault();
        var qi = Number(el.getAttribute('data-i')) || 0;
        if (QUICK[qi]) sendUtter(quickText(QUICK[qi]));
        return;
      }
      if (act === 'export-txt') { e.preventDefault(); exportTxt(); return; }
      if (act === 'export-copy') { e.preventDefault(); exportCopy(); return; }
      if (act === 'modal-copy') { e.preventDefault(); copyText(guestUrl()); return; }
      if (act === 'modal-share') { e.preventDefault(); shareRoom(); return; }
      if (act === 'modal-save') { e.preventDefault(); saveQR(); return; }
      if (act === 'modal-close') { e.preventDefault(); closeModal(); return; }
    });
    document.addEventListener('submit', function (e) {
      if (e.target && e.target.id === 'ipCompose') { e.preventDefault(); unlockTts(); submitInput(); }
    });
    document.addEventListener('change', function (e) {
      var el = e.target;
      if (!el || !el.id) return;
      if (el.id === 'ipMyLang') changeMyLang(el.value);
      else if (el.id === 'ipHostLang') changeHostLang(el.value);
      else if (el.id === 'ipAuto') { ST.autoSpeak = !!el.checked; lsSet(LS_AUTO, ST.autoSpeak ? '1' : '0'); if (ST.autoSpeak) unlockTts(); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal();
    });
    window.addEventListener('pagehide', function () {
      try { if (RT.ws) RT.ws.close(); } catch (e) { }
    });
  }

  function showFail(msg) {
    var sec = document.getElementById('ipFail');
    document.getElementById('ipPick').hidden = true;
    document.getElementById('ipRoom').hidden = true;
    sec.hidden = false;
    document.getElementById('ipFailTitle').textContent = t('failTitle');
    document.getElementById('ipFailMsg').textContent = msg || t('noRoom');
    updateHeader();
  }

  function boot() {
    parseParams();
    bindEvents();
    if (!P.room || !/^MT-[A-Z0-9]{4,8}$/.test(P.room)) {
      showFail(t('noRoom'));
      return;
    }
    if (P.isHost) {
      startRoom();
    } else {
      updateHeader();
      renderPick();
    }
    ST.booted = true;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  /* 검증 · 디버그용 (읽기 전용에 가깝게) */
  window.IP_INTERP = {
    v: '20261223a',
    room: function () { return P.room; },
    isHost: function () { return P.isHost; },
    myLang: function () { return MY_LANG; },
    guestUrl: guestUrl,
    state: ST,
    mic: function () { return { active: MIC.active, cont: MIC.cont, errStreak: MIC.errStreak, hasSR: !!SR, ready: !!REC }; },
    transcript: function () { return transcriptText(); }
  };
})();
