/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: mm-spot-finder.js
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  Unauthorized reproduction, distribution or automated collection is prohibited.
  https://mantomankorea.com/rights.html

  📍 여긴 어디지? — 영상·사진 속 여행지 찾기 (2026-12-19)
  · 고객이 영상(.mp4/.mov)·사진·링크/메모를 올리면 genie-api /api/spot 으로
    국가·도시·장소명(한국어 + 현지명)·확신도·단서·가는 방법·추천 일정을 받아 보여 줍니다.
  · 영상 파일은 브라우저(HTML5 <video> + <canvas>)에서 핵심 장면 1~3장만 뽑아
    한 장(가로 스트립)으로 합쳐 보냅니다 — 원본 영상은 서버로 보내지 않습니다.
  · 결과 카드에서
      - 우리 DB 상품(PRODUCTS) 중 국가·지역·도시·장소가 맞는 추천 상품 카드(최대 3개)
      - 「이 지역 맞춤 견적 요청」 → 단체·맞춤 문의 시트(openGroupInquiry)에 지역·장소 프리필
      - 「지도에서 보기」 → map.html?meet=위도,경도,장소명 (핀 표시)
    으로 이어집니다.
  · 13개 국어: 이 파일이 MM_I18N_DATA 에 문구를 보태고 mm-i18n.js 가 화면 언어에 맞춰 바꿉니다.
    AI 응답은 lang 을 함께 보내 그 언어로 받습니다.
  · mm-live.js 와 분리된 별도 모듈 — mmHTML 멱등성 유지, 다른 스크립트를 건드리지 않습니다.
*/
(function () {
  'use strict';
  var V = '20261219b';
  if (window.MM_SPOT && window.MM_SPOT.v === V) return;

  /* ------------------------------------------------------------ i18n 사전 보태기 */
  var D = window.MM_I18N_DATA = window.MM_I18N_DATA || {};
  function addI18n(ko, o) { if (!D[ko]) D[ko] = o; }

  addI18n('여긴 어디지?', {
    en: 'Where is this?', zh: '这是哪里？', 'zh-TW': '這是哪裡？', ja: 'ここはどこ？',
    ru: 'Где это?', es: '¿Dónde es esto?', vi: 'Đây là đâu?', th: 'ที่นี่ที่ไหน?',
    id: 'Di mana ini?', fr: 'Où est-ce ?', ar: 'أين هذا؟', hi: 'यह कहाँ है?'
  });
  addI18n('📍 여긴 어디지?', {
    en: '📍 Where is this?', zh: '📍 这是哪里？', 'zh-TW': '📍 這是哪裡？', ja: '📍 ここはどこ？',
    ru: '📍 Где это?', es: '📍 ¿Dónde es esto?', vi: '📍 Đây là đâu?', th: '📍 ที่นี่ที่ไหน?',
    id: '📍 Di mana ini?', fr: '📍 Où est-ce ?', ar: '📍 أين هذا؟', hi: '📍 यह कहाँ है?'
  });
  addI18n('영상·사진 올리면 여행지 바로 찾기', {
    en: 'Upload a video or photo — we find the destination', zh: '上传视频或照片，立刻找到旅行地',
    'zh-TW': '上傳影片或照片，立刻找到旅遊地', ja: '動画・写真を上げると旅先がすぐわかる',
    ru: 'Загрузите видео или фото — сразу узнаем место', es: 'Sube un vídeo o foto y descubre el destino',
    vi: 'Tải video hoặc ảnh lên — tìm ngay điểm đến', th: 'อัปโหลดวิดีโอหรือภาพ แล้วรู้จักจุดหมายทันที',
    id: 'Unggah video atau foto — langsung ketahuan tempatnya', fr: 'Envoyez une vidéo ou photo — on trouve la destination',
    ar: 'ارفع فيديو أو صورة — وسنجد الوجهة فوراً', hi: 'वीडियो या फ़ोटो डालें — गंतव्य तुरंत पता करें'
  });
  addI18n('여긴 어디지? — 영상·사진 올리면 여행지 바로 찾기', {
    en: 'Where is this? — upload a video or photo and find the destination',
    zh: '这是哪里？— 上传视频或照片，立刻找到旅行地', 'zh-TW': '這是哪裡？— 上傳影片或照片，立刻找到旅遊地',
    ja: 'ここはどこ？— 動画・写真を上げると旅先がすぐわかる', ru: 'Где это? — загрузите видео или фото и узнайте место',
    es: '¿Dónde es esto? — sube un vídeo o foto y descubre el destino', vi: 'Đây là đâu? — tải video hoặc ảnh để tìm điểm đến',
    th: 'ที่นี่ที่ไหน? — อัปโหลดวิดีโอหรือภาพเพื่อค้นหาจุดหมาย', id: 'Di mana ini? — unggah video atau foto untuk menemukan tempatnya',
    fr: 'Où est-ce ? — envoyez une vidéo ou photo et trouvez la destination', ar: 'أين هذا؟ — ارفع فيديو أو صورة لمعرفة الوجهة',
    hi: 'यह कहाँ है? — वीडियो या फ़ोटो डालकर गंतव्य खोजें'
  });
  addI18n('영상 파일', { en: 'Video file', zh: '视频文件', 'zh-TW': '影片檔', ja: '動画ファイル', ru: 'Видеофайл', es: 'Archivo de vídeo', vi: 'Tệp video', th: 'ไฟล์วิดีโอ', id: 'Berkas video', fr: 'Fichier vidéo', ar: 'ملف فيديو', hi: 'वीडियो फ़ाइल' });
  addI18n('사진', { en: 'Photo', zh: '照片', 'zh-TW': '照片', ja: '写真', ru: 'Фото', es: 'Foto', vi: 'Ảnh', th: 'ภาพถ่าย', id: 'Foto', fr: 'Photo', ar: 'صورة', hi: 'फ़ोटो' });
  addI18n('링크·메모', { en: 'Link · note', zh: '链接·备注', 'zh-TW': '連結·備註', ja: 'リンク・メモ', ru: 'Ссылка · заметка', es: 'Enlace · nota', vi: 'Liên kết · ghi chú', th: 'ลิงก์·บันทึก', id: 'Tautan · catatan', fr: 'Lien · note', ar: 'رابط · ملاحظة', hi: 'लिंक · नोट' });
  addI18n('🎬 영상 파일 불러오기 (.mp4 · .mov)', {
    en: '🎬 Load a video file (.mp4 · .mov)', zh: '🎬 载入视频文件（.mp4 · .mov）', 'zh-TW': '🎬 載入影片檔（.mp4 · .mov）',
    ja: '🎬 動画ファイルを読み込む（.mp4 · .mov）', ru: '🎬 Загрузить видеофайл (.mp4 · .mov)', es: '🎬 Cargar un archivo de vídeo (.mp4 · .mov)',
    vi: '🎬 Chọn tệp video (.mp4 · .mov)', th: '🎬 เลือกไฟล์วิดีโอ (.mp4 · .mov)', id: '🎬 Pilih berkas video (.mp4 · .mov)',
    fr: '🎬 Charger un fichier vidéo (.mp4 · .mov)', ar: '🎬 اختر ملف فيديو (.mp4 · .mov)', hi: '🎬 वीडियो फ़ाइल चुनें (.mp4 · .mov)'
  });
  addI18n('브라우저에서 핵심 장면 1~3장을 뽑아 AI가 분석합니다. 원본 영상은 서버로 보내지 않아요.', {
    en: 'Your browser picks 1–3 key frames for the AI. The original video is never uploaded.',
    zh: '浏览器只抽取 1~3 张关键画面交给 AI 分析，原始视频不会上传到服务器。',
    'zh-TW': '瀏覽器只擷取 1~3 張關鍵畫面交給 AI 分析，原始影片不會上傳到伺服器。',
    ja: 'ブラウザでキーシーンを1〜3枚だけ取り出してAIが分析します。元の動画はサーバーに送信しません。',
    ru: 'Браузер сам выберет 1–3 ключевых кадра для ИИ. Исходное видео никуда не загружается.',
    es: 'El navegador extrae 1–3 fotogramas clave para la IA. El vídeo original no se sube.',
    vi: 'Trình duyệt trích 1–3 khung hình chính cho AI. Video gốc không được gửi lên máy chủ.',
    th: 'เบราว์เซอร์จะดึงภาพสำคัญ 1–3 ภาพให้ AI วิเคราะห์ ไฟล์วิดีโอต้นฉบับไม่ถูกอัปโหลด',
    id: 'Browser mengambil 1–3 bingkai utama untuk dianalisis AI. Video asli tidak diunggah.',
    fr: 'Votre navigateur extrait 1–3 images clés pour l’IA. La vidéo d’origine n’est jamais envoyée.',
    ar: 'يختار المتصفح 1–3 لقطات رئيسية لتحليلها بالذكاء الاصطناعي، ولا يُرفع الفيديو الأصلي.',
    hi: 'ब्राउज़र 1–3 मुख्य फ़्रेम निकालकर AI को देता है। मूल वीडियो सर्वर पर नहीं भेजा जाता।'
  });
  addI18n('🖼️ 사진 불러오기 · 영상 캡처 화면', {
    en: '🖼️ Load a photo or video screenshot', zh: '🖼️ 载入照片或视频截图', 'zh-TW': '🖼️ 載入照片或影片截圖',
    ja: '🖼️ 写真・動画キャプチャを読み込む', ru: '🖼️ Загрузить фото или скриншот видео', es: '🖼️ Cargar foto o captura de vídeo',
    vi: '🖼️ Chọn ảnh hoặc ảnh chụp màn hình video', th: '🖼️ เลือกภาพถ่ายหรือภาพแคปจากวิดีโอ', id: '🖼️ Pilih foto atau tangkapan layar video',
    fr: '🖼️ Charger une photo ou une capture vidéo', ar: '🖼️ اختر صورة أو لقطة من فيديو', hi: '🖼️ फ़ोटो या वीडियो स्क्रीनशॉट चुनें'
  });
  addI18n('영상 캡처 화면이나 여행 사진 1장을 올려 주세요.', {
    en: 'Upload one video screenshot or travel photo.', zh: '请上传一张视频截图或旅行照片。',
    'zh-TW': '請上傳一張影片截圖或旅遊照片。', ja: '動画のキャプチャ画面か旅行写真を1枚上げてください。',
    ru: 'Загрузите один скриншот из видео или фото из поездки.', es: 'Sube una captura del vídeo o una foto de viaje.',
    vi: 'Hãy tải lên một ảnh chụp màn hình video hoặc ảnh du lịch.', th: 'อัปโหลดภาพแคปจากวิดีโอหรือภาพท่องเที่ยว 1 ภาพ',
    id: 'Unggah satu tangkapan layar video atau foto perjalanan.', fr: 'Envoyez une capture vidéo ou une photo de voyage.',
    ar: 'ارفع لقطة شاشة من الفيديو أو صورة سفر واحدة.', hi: 'वीडियो स्क्रीनशॉट या यात्रा फ़ोटो 1张 अपलोड करें।'
  });
  addI18n('영상 링크 (유튜브 · 인스타 · 틱톡)', {
    en: 'Video link (YouTube · Instagram · TikTok)', zh: '视频链接（YouTube·Instagram·TikTok）',
    'zh-TW': '影片連結（YouTube·Instagram·TikTok）', ja: '動画リンク（YouTube・Instagram・TikTok）',
    ru: 'Ссылка на видео (YouTube · Instagram · TikTok)', es: 'Enlace del vídeo (YouTube · Instagram · TikTok)',
    vi: 'Liên kết video (YouTube · Instagram · TikTok)', th: 'ลิงก์วิดีโอ (YouTube · Instagram · TikTok)',
    id: 'Tautan video (YouTube · Instagram · TikTok)', fr: 'Lien de la vidéo (YouTube · Instagram · TikTok)',
    ar: 'رابط الفيديو (YouTube · Instagram · TikTok)', hi: 'वीडियो लिंक (YouTube · Instagram · TikTok)'
  });
  addI18n('영상 속 간판 · 자막 · 분위기 메모 (선택)', {
    en: 'Note about signs, captions or the mood in the video (optional)', zh: '视频中的招牌·字幕·氛围备注（可选）',
    'zh-TW': '影片中的招牌·字幕·氛圍備註（選填）', ja: '動画の看板・字幕・雰囲気メモ（任意）',
    ru: 'Заметка о вывесках, субтитрах или атмосфере (необязательно)', es: 'Nota sobre carteles, subtítulos o ambiente (opcional)',
    vi: 'Ghi chú về biển hiệu, phụ đề, không khí (tuỳ chọn)', th: 'บันทึกเกี่ยวกับป้าย ซับไตเติล หรือบรรยากาศ (ไม่บังคับ)',
    id: 'Catatan tentang papan nama, takarir, atau suasana (opsional)', fr: 'Note sur les enseignes, sous-titres ou l’ambiance (facultatif)',
    ar: 'ملاحظة عن اللافتات أو الترجمة أو الأجواء (اختياري)', hi: 'साइनबोर्ड, सबटाइटल या माहौल के बारे में नोट (वैकल्पिक)'
  });
  addI18n('간판 글자, 지명, 해시태그, 음식 이름 등 아는 단서를 적으면 더 정확해져요', {
    en: 'Sign text, place names, hashtags or dish names make the guess more accurate',
    zh: '写下招牌文字、地名、话题标签、菜名等线索，结果会更准确',
    'zh-TW': '寫下招牌文字、地名、主題標籤、菜名等線索，結果會更準確',
    ja: '看板の文字・地名・ハッシュタグ・料理名など、わかる手がかりを書くとより正確になります',
    ru: 'Текст вывесок, названия мест, хештеги или блюда сделают ответ точнее',
    es: 'Texto de carteles, lugares, hashtags o platos hacen la respuesta más precisa',
    vi: 'Chữ trên biển hiệu, địa danh, hashtag, tên món ăn… càng giúp AI chính xác hơn',
    th: 'เขียนข้อความบนป้าย ชื่อสถานที่ แฮชแท็ก ชื่ออาหาร จะช่วยให้แม่นยำขึ้น',
    id: 'Tulisan papan nama, nama tempat, tagar, atau nama makanan membuat hasil lebih akurat',
    fr: 'Texte des enseignes, noms de lieux, hashtags ou plats rendent la réponse plus précise',
    ar: 'نصوص اللافتات وأسماء الأماكن والهاشتاقات وأسماء الأطباق تجعل التخمين أدق',
    hi: 'साइनबोर्ड का पाठ, जगहों के नाम, हैशटैग या पकवान के नाम उत्तर को और सटीक बनाते हैं'
  });
  addI18n('📍 AI로 여행지 찾기', {
    en: '📍 Find the destination with AI', zh: '📍 用 AI 找旅行地', 'zh-TW': '📍 用 AI 找旅遊地', ja: '📍 AIで旅先を探す',
    ru: '📍 Найти место с помощью ИИ', es: '📍 Encontrar el destino con IA', vi: '📍 Tìm điểm đến bằng AI',
    th: '📍 ใช้ AI ค้นหาจุดหมาย', id: '📍 Cari tempat dengan AI', fr: '📍 Trouver la destination avec l’IA',
    ar: '📍 اعرف الوجهة بالذكاء الاصطناعي', hi: '📍 AI से गंतव्य खोजें'
  });
  addI18n('영상은 기기에서 핵심 장면 1~3장만 뽑아 보내고, 원본 영상 파일은 서버로 보내지 않습니다.', {
    en: 'For videos, only 1–3 key frames are extracted on your device; the original file is never uploaded.',
    zh: '视频只在您的设备上抽取 1~3 张关键画面发送，原视频文件不会上传。',
    'zh-TW': '影片只在您的裝置上擷取 1~3 張關鍵畫面傳送，原影片檔不會上傳。',
    ja: '動画は端末内でキーシーン1〜3枚だけを取り出して送信し、元の動画ファイルはサーバーに送りません。',
    ru: 'Из видео на устройстве извлекаются 1–3 кадра; исходный файл не загружается.',
    es: 'Del vídeo solo se extraen 1–3 fotogramas en tu dispositivo; el archivo original no se sube.',
    vi: 'Với video, chỉ 1–3 khung hình được trích trên thiết bị; tệp gốc không được tải lên.',
    th: 'สำหรับวิดีโอ จะดึงภาพสำคัญ 1–3 ภาพจากอุปกรณ์ของคุณเท่านั้น ไม่มีการอัปโหลดไฟล์ต้นฉบับ',
    id: 'Untuk video, hanya 1–3 bingkai yang diambil di perangkat Anda; berkas asli tidak diunggah.',
    fr: 'Pour une vidéo, seules 1–3 images clés sont extraites sur votre appareil ; le fichier d’origine n’est pas envoyé.',
    ar: 'للفيديو: تُستخرج 1–3 لقطات على جهازك فقط، ولا يُرفع الملف الأصلي.',
    hi: 'वीडियो से आपके डिवाइस पर सिर्फ़ 1–3 फ़्रेम निकालकर भेजे जाते हैं; मूल फ़ाइल अपलोड नहीं होती।'
  });
  addI18n('영상을 불러오거나 사진·메모를 먼저 넣어 주세요.', {
    en: 'Load a video, or add a photo or note first.', zh: '请先载入视频，或输入照片·备注。', 'zh-TW': '請先載入影片，或輸入照片·備註。',
    ja: 'まず動画を読み込むか、写真・メモを入れてください。', ru: 'Сначала загрузите видео или добавьте фото/заметку.',
    es: 'Primero carga un vídeo o añade una foto o nota.', vi: 'Hãy tải video hoặc thêm ảnh/ghi chú trước.',
    th: 'กรุณาเลือกวิดีโอ หรือใส่ภาพ/บันทึกก่อน', id: 'Muat video, atau tambahkan foto/catatan dulu.',
    fr: 'Chargez d’abord une vidéo ou ajoutez une photo ou une note.', ar: 'حمّل فيديو أو أضف صورة أو ملاحظة أولاً.',
    hi: 'पहले वीडियो लोड करें या फ़ोटो/नोट जोड़ें।'
  });
  addI18n('AI가 영상을 살펴보고 있어요…', { en: 'AI is looking at your video…', zh: 'AI 正在查看您的视频…', 'zh-TW': 'AI 正在查看您的影片…', ja: 'AIが動画を見ています…', ru: 'ИИ изучает ваше видео…', es: 'La IA está mirando tu vídeo…', vi: 'AI đang xem video của bạn…', th: 'AI กำลังดูวิดีโอของคุณ…', id: 'AI sedang melihat video Anda…', fr: 'L’IA examine votre vidéo…', ar: 'الذكاء الاصطناعي يفحص الفيديو…', hi: 'AI आपका वीडियो देख रहा है…' });
  addI18n('AI가 사진을 살펴보고 있어요…', { en: 'AI is looking at your photo…', zh: 'AI 正在查看您的照片…', 'zh-TW': 'AI 正在查看您的照片…', ja: 'AIが写真を見ています…', ru: 'ИИ изучает ваше фото…', es: 'La IA está mirando tu foto…', vi: 'AI đang xem ảnh của bạn…', th: 'AI กำลังดูภาพของคุณ…', id: 'AI sedang melihat foto Anda…', fr: 'L’IA examine votre photo…', ar: 'الذكاء الاصطناعي يفحص الصورة…', hi: 'AI आपकी फ़ोटो देख रहा है…' });
  addI18n('AI가 메모를 살펴보고 있어요…', { en: 'AI is reading your note…', zh: 'AI 正在阅读您的备注…', 'zh-TW': 'AI 正在閱讀您的備註…', ja: 'AIがメモを読んでいます…', ru: 'ИИ читает вашу заметку…', es: 'La IA está leyendo tu nota…', vi: 'AI đang đọc ghi chú của bạn…', th: 'AI กำลังอ่านบันทึกของคุณ…', id: 'AI sedang membaca catatan Anda…', fr: 'L’IA lit votre note…', ar: 'الذكاء الاصطناعي يقرأ ملاحظتك…', hi: 'AI आपका नोट पढ़ रहा है…' });
  addI18n('AI 연결이 잠시 지연되고 있어요. 잠시 후 다시 시도해 주세요.', {
    en: 'The AI is slow to respond right now. Please try again in a moment.', zh: 'AI 连接暂时延迟，请稍后再试。',
    'zh-TW': 'AI 連線暫時延遲，請稍後再試。', ja: 'AIの接続が一時的に遅れています。しばらくしてからもう一度お試しください。',
    ru: 'ИИ отвечает медленно. Попробуйте ещё раз через минуту.', es: 'La IA tarda en responder. Inténtalo de nuevo en un momento.',
    vi: 'AI đang phản hồi chậm. Vui lòng thử lại sau giây lát.', th: 'AI ตอบสนองช้า กรุณาลองใหม่อีกครั้ง',
    id: 'AI sedang lambat merespons. Coba lagi sebentar lagi.', fr: 'L’IA met du temps à répondre. Réessayez dans un instant.',
    ar: 'استجابة الذكاء الاصطناعي بطيئة الآن. جرّب بعد قليل.', hi: 'AI अभी धीमा है। कृपया थोड़ी देर बाद फिर कोशिश करें।'
  });
  addI18n('이 영상 형식은 브라우저에서 읽을 수 없어요. 화면을 캡처해 사진으로 올려 주세요.', {
    en: 'This video format cannot be read by the browser. Take a screenshot and upload it as a photo.',
    zh: '浏览器无法读取此视频格式。请截图后以照片上传。', 'zh-TW': '瀏覽器無法讀取此影片格式。請截圖後以照片上傳。',
    ja: 'この動画形式はブラウザで読めません。画面をキャプチャして写真として上げてください。',
    ru: 'Браузер не может прочитать этот формат видео. Сделайте скриншот и загрузите как фото.',
    es: 'El navegador no puede leer este formato de vídeo. Haz una captura y súbela como foto.',
    vi: 'Trình duyệt không đọc được định dạng video này. Hãy chụp màn hình và tải lên dưới dạng ảnh.',
    th: 'เบราว์เซอร์อ่านไฟล์วิดีโอรูปแบบนี้ไม่ได้ กรุณาแคปหน้าจอแล้วอัปโหลดเป็นภาพ',
    id: 'Browser tidak dapat membaca format video ini. Ambil tangkapan layar lalu unggah sebagai foto.',
    fr: 'Le navigateur ne peut pas lire ce format vidéo. Faites une capture et envoyez-la comme photo.',
    ar: 'لا يستطيع المتصفح قراءة صيغة الفيديو هذه. خذ لقطة شاشة وارفعها كصورة.',
    hi: 'ब्राउज़र यह वीडियो फ़ॉर्मेट नहीं पढ़ सकता। स्क्रीनशॉट लेकर फ़ोटो के रूप में अपलोड करें।'
  });
  addI18n('이 사진 형식은 브라우저에서 열 수 없어요. JPG·PNG로 저장해 올려 주세요.', {
    en: 'This photo format cannot be opened in the browser. Save it as JPG or PNG and upload again.',
    zh: '浏览器无法打开此照片格式。请另存为 JPG 或 PNG 后上传。', 'zh-TW': '瀏覽器無法開啟此照片格式。請另存為 JPG 或 PNG 後上傳。',
    ja: 'この写真形式はブラウザで開けません。JPG・PNGで保存して上げてください。',
    ru: 'Браузер не открывает этот формат фото. Сохраните как JPG или PNG и загрузите снова.',
    es: 'El navegador no abre este formato de foto. Guárdala como JPG o PNG y vuelve a subirla.',
    vi: 'Trình duyệt không mở được định dạng ảnh này. Hãy lưu thành JPG hoặc PNG rồi tải lại.',
    th: 'เบราว์เซอร์เปิดไฟล์ภาพรูปแบบนี้ไม่ได้ กรุณาบันทึกเป็น JPG หรือ PNG แล้วอัปโหลดใหม่',
    id: 'Browser tidak dapat membuka format foto ini. Simpan sebagai JPG atau PNG lalu unggah lagi.',
    fr: 'Le navigateur ne peut pas ouvrir ce format photo. Enregistrez-la en JPG ou PNG puis renvoyez-la.',
    ar: 'لا يستطيع المتصفح فتح صيغة الصورة هذه. احفظها بصيغة JPG أو PNG ثم ارفعها مجدداً.',
    hi: 'ब्राउज़र यह फ़ोटो फ़ॉर्मेट नहीं खोल सकता। JPG या PNG में सेव करके दोबारा अपलोड करें।'
  });
  addI18n('영상 미리보기', { en: 'Video preview', zh: '视频预览', 'zh-TW': '影片預覽', ja: '動画プレビュー', ru: 'Просмотр видео', es: 'Vista previa del vídeo', vi: 'Xem trước video', th: 'ตัวอย่างวิดีโอ', id: 'Pratinjau video', fr: 'Aperçu de la vidéo', ar: 'معاينة الفيديو', hi: 'वीडियो पूर्वावलोकन' });
  addI18n('사진 미리보기', { en: 'Photo preview', zh: '照片预览', 'zh-TW': '照片預覽', ja: '写真プレビュー', ru: 'Просмотр фото', es: 'Vista previa de la foto', vi: 'Xem trước ảnh', th: 'ตัวอย่างภาพ', id: 'Pratinjau foto', fr: 'Aperçu de la photo', ar: 'معاينة الصورة', hi: 'फ़ोटो पूर्वावलोकन' });
  addI18n('다시 선택', { en: 'Choose again', zh: '重新选择', 'zh-TW': '重新選擇', ja: '選び直す', ru: 'Выбрать другое', es: 'Elegir otro', vi: 'Chọn lại', th: 'เลือกใหม่', id: 'Pilih ulang', fr: 'Choisir à nouveau', ar: 'اختر من جديد', hi: 'फिर से चुनें' });
  addI18n('장면 {n}장을 한 장으로 묶었어요', { en: '{n} video frames combined into one image', zh: '已将 {n} 个画面合成一张', 'zh-TW': '已將 {n} 個畫面合成一張', ja: '{n}シーンを1枚にまとめました', ru: '{n} кадра объединены в одно изображение', es: '{n} fotogramas combinados en una imagen', vi: 'Đã ghép {n} khung hình thành một ảnh', th: 'รวม {n} ภาพเป็นภาพเดียวแล้ว', id: '{n} bingkai digabung menjadi satu gambar', fr: '{n} images combinées en une seule', ar: 'تم دمج {n} لقطات في صورة واحدة', hi: '{n} फ़्रेम एक चित्र में जोड़ दिए गए' });
  addI18n('영상에서 장면을 뽑고 있어요…', { en: 'Extracting frames from your video…', zh: '正在从视频中提取画面…', 'zh-TW': '正在從影片中擷取畫面…', ja: '動画からシーンを取り出しています…', ru: 'Извлекаем кадры из видео…', es: 'Extrayendo fotogramas del vídeo…', vi: 'Đang trích khung hình từ video…', th: 'กำลังดึงภาพจากวิดีโอ…', id: 'Mengambil bingkai dari video…', fr: 'Extraction des images de la vidéo…', ar: 'جارٍ استخراج اللقطات من الفيديو…', hi: 'वीडियो से फ़्रेम निकाले जा रहे हैं…' });
  addI18n('영상 파일이 너무 커요. 400MB 이하 영상을 올려 주세요.', { en: 'The video file is too large. Please upload one under 400MB.', zh: '视频文件过大，请上传 400MB 以下的文件。', 'zh-TW': '影片檔太大，請上傳 400MB 以下的檔案。', ja: '動画ファイルが大きすぎます。400MB以下を上げてください。', ru: 'Видеофайл слишком большой. Загрузите файл до 400MB.', es: 'El vídeo es demasiado grande. Sube uno de menos de 400 MB.', vi: 'Tệp video quá lớn. Vui lòng tải lên tệp dưới 400MB.', th: 'ไฟล์วิดีโอใหญ่เกินไป กรุณาอัปโหลดไฟล์ไม่เกิน 400MB', id: 'Berkas video terlalu besar. Unggah berkas di bawah 400MB.', fr: 'Le fichier vidéo est trop lourd. Envoyez-en un de moins de 400 Mo.', ar: 'ملف الفيديو كبير جداً. ارفع ملفاً أقل من 400 ميغابايت.', hi: 'वीडियो फ़ाइल बहुत बड़ी है। 400MB से छोटी फ़ाइल अपलोड करें।' });

  /* 결과 카드 */
  addI18n('찾은 장소', { en: 'Destination found', zh: '找到的地方', 'zh-TW': '找到的地方', ja: '見つけた場所', ru: 'Найденное место', es: 'Lugar encontrado', vi: 'Địa điểm tìm thấy', th: 'สถานที่ที่พบ', id: 'Tempat ditemukan', fr: 'Lieu trouvé', ar: 'المكان الذي وُجد', hi: 'मिली जगह' });
  addI18n('확신도 높음', { en: 'High confidence', zh: '置信度高', 'zh-TW': '信心度高', ja: '確信度：高', ru: 'Высокая уверенность', es: 'Confianza alta', vi: 'Độ tin cậy cao', th: 'ความมั่นใจสูง', id: 'Keyakinan tinggi', fr: 'Confiance élevée', ar: 'ثقة عالية', hi: 'उच्च विश्वास' });
  addI18n('확신도 보통', { en: 'Medium confidence', zh: '置信度中等', 'zh-TW': '信心度中等', ja: '確信度：中', ru: 'Средняя уверенность', es: 'Confianza media', vi: 'Độ tin cậy trung bình', th: 'ความมั่นใจปานกลาง', id: 'Keyakinan sedang', fr: 'Confiance moyenne', ar: 'ثقة متوسطة', hi: 'मध्यम विश्वास' });
  addI18n('확신도 낮음', { en: 'Low confidence', zh: '置信度低', 'zh-TW': '信心度低', ja: '確信度：低', ru: 'Низкая уверенность', es: 'Confianza baja', vi: 'Độ tin cậy thấp', th: 'ความมั่นใจต่ำ', id: 'Keyakinan rendah', fr: 'Confiance faible', ar: 'ثقة منخفضة', hi: 'कम विश्वास' });
  addI18n('AI가 본 단서', { en: 'Clues the AI saw', zh: 'AI 看到的线索', 'zh-TW': 'AI 看到的線索', ja: 'AIが見た手がかり', ru: 'Что заметил ИИ', es: 'Pistas que vio la IA', vi: 'Manh mối AI nhận ra', th: 'เบาะแสที่ AI เห็น', id: 'Petunjuk yang dilihat AI', fr: 'Indices vus par l’IA', ar: 'القرائن التي رآها الذكاء الاصطناعي', hi: 'AI ने जो संकेत देखे' });
  addI18n('가는 방법', { en: 'How to get there', zh: '怎么去', 'zh-TW': '怎麼去', ja: '行き方', ru: 'Как добраться', es: 'Cómo llegar', vi: 'Cách đến nơi', th: 'วิธีเดินทาง', id: 'Cara ke sana', fr: 'Comment y aller', ar: 'كيف تصل', hi: 'कैसे पहुँचें' });
  addI18n('추천 일정', { en: 'Suggested trip length', zh: '推荐行程', 'zh-TW': '推薦行程', ja: 'おすすめ日程', ru: 'Рекомендуемая длительность', es: 'Duración recomendada', vi: 'Thời gian gợi ý', th: 'ระยะเวลาแนะนำ', id: 'Durasi yang disarankan', fr: 'Durée conseillée', ar: 'المدة المقترحة', hi: 'सुझाई अवधि' });
  addI18n('추천 계절', { en: 'Best season', zh: '最佳季节', 'zh-TW': '最佳季節', ja: 'おすすめの季節', ru: 'Лучший сезон', es: 'Mejor temporada', vi: 'Mùa đẹp nhất', th: 'ฤดูที่แนะนำ', id: 'Musim terbaik', fr: 'Meilleure saison', ar: 'أفضل موسم', hi: 'सबसे अच्छा मौसम' });
  addI18n('일정 예시', { en: 'Sample itinerary', zh: '行程示例', 'zh-TW': '行程範例', ja: '日程例', ru: 'Пример маршрута', es: 'Itinerario de ejemplo', vi: 'Lịch trình ví dụ', th: 'ตัวอย่างกำหนดการ', id: 'Contoh itinerarium', fr: 'Itinéraire d’exemple', ar: 'برنامج مقترح', hi: 'नमूना यात्रा-कार्यक्रम' });
  addI18n('이 지역 맞춤 견적 요청', { en: 'Request a custom quote for this area', zh: '申请该地区的定制报价', 'zh-TW': '申請該地區的客製報價', ja: 'この地域のオーダーメイド見積を依頼', ru: 'Запросить индивидуальный расчёт для этого места', es: 'Pedir presupuesto a medida para esta zona', vi: 'Yêu cầu báo giá riêng cho khu vực này', th: 'ขอใบเสนอราคาเฉพาะสำหรับพื้นที่นี้', id: 'Minta penawaran khusus untuk area ini', fr: 'Demander un devis personnalisé pour cette zone', ar: 'اطلب عرض سعر مخصص لهذه المنطقة', hi: 'इस क्षेत्र के लिए कस्टम कोटेशन माँगें' });
  addI18n('지도에서 보기', { en: 'View on the map', zh: '在地图上查看', 'zh-TW': '在地圖上查看', ja: '地図で見る', ru: 'Показать на карте', es: 'Ver en el mapa', vi: 'Xem trên bản đồ', th: 'ดูบนแผนที่', id: 'Lihat di peta', fr: 'Voir sur la carte', ar: 'عرض على الخريطة', hi: 'मानचित्र पर देखें' });
  addI18n('구글 지도에서 보기', { en: 'Open in Google Maps', zh: '在 Google 地图中查看', 'zh-TW': '在 Google 地圖中查看', ja: 'Google マップで見る', ru: 'Открыть в Google Картах', es: 'Abrir en Google Maps', vi: 'Mở trong Google Maps', th: 'เปิดใน Google Maps', id: 'Buka di Google Maps', fr: 'Ouvrir dans Google Maps', ar: 'افتح في خرائط Google', hi: 'Google Maps में खोलें' });
  addI18n('맨투맨 추천 상품', { en: 'Recommended MAN TO MAN tours', zh: 'MEN TO MAN 推荐商品', 'zh-TW': 'MAN TO MAN 推薦商品', ja: 'マントゥマンおすすめ商品', ru: 'Рекомендуемые туры MAN TO MAN', es: 'Tours recomendados de MAN TO MAN', vi: 'Tour gợi ý của MAN TO MAN', th: 'ทัวร์แนะนำของ MAN TO MAN', id: 'Tur rekomendasi MAN TO MAN', fr: 'Circuits recommandés MAN TO MAN', ar: 'جولات MAN TO MAN المقترحة', hi: 'MAN TO MAN सुझाए टूर' });
  addI18n('이 지역에 등록된 상품이 아직 없어요. 맞춤 견적을 요청해 보세요.', {
    en: 'No tour is listed for this area yet. Try requesting a custom quote.', zh: '该地区暂无已上架商品，试试申请定制报价。',
    'zh-TW': '該地區暫無已上架商品，試試申請客製報價。', ja: 'この地域の登録商品はまだありません。オーダーメイド見積をお試しください。',
    ru: 'Для этого места пока нет туров. Попробуйте запросить индивидуальный расчёт.',
    es: 'Aún no hay tours para esta zona. Prueba a pedir un presupuesto a medida.',
    vi: 'Khu vực này chưa có tour nào. Hãy thử yêu cầu báo giá riêng.',
    th: 'ยังไม่มีทัวร์ในพื้นที่นี้ ลองขอใบเสนอราคาเฉพาะดู',
    id: 'Belum ada tur untuk area ini. Coba minta penawaran khusus.',
    fr: 'Aucun circuit n’est encore proposé pour cette zone. Essayez un devis personnalisé.',
    ar: 'لا توجد جولات لهذه المنطقة بعد. جرّب طلب عرض سعر مخصص.',
    hi: 'इस क्षेत्र के लिए अभी कोई टूर नहीं है। कस्टम कोटेशन माँगकर देखें।'
  });
  addI18n('정확한 장소를 찾지 못했어요', { en: 'Could not identify the exact place', zh: '未能找到确切地点', 'zh-TW': '未能找到確切地點', ja: '正確な場所を特定できませんでした', ru: 'Не удалось определить точное место', es: 'No se pudo identificar el lugar exacto', vi: 'Không xác định được địa điểm chính xác', th: 'ไม่พบสถานที่ที่แน่ชัด', id: 'Tidak dapat menemukan tempat persisnya', fr: 'Lieu exact introuvable', ar: 'لم نتمكن من تحديد المكان بدقة', hi: 'सटीक जगह नहीं मिल सकी' });
  addI18n('다른 장면을 캡처하거나 간판·지명 메모를 더 적어 다시 시도해 주세요.', {
    en: 'Try another frame, or add a note with sign text or place names and try again.',
    zh: '请换一个画面截图，或补充招牌、地名备注后再试。', 'zh-TW': '請換一個畫面截圖，或補充招牌、地名備註後再試。',
    ja: '別のシーンを使うか、看板・地名のメモを足してもう一度お試しください。',
    ru: 'Попробуйте другой кадр или добавьте в заметку текст вывесок и названия мест.',
    es: 'Prueba con otro fotograma o añade una nota con carteles o lugares e inténtalo de nuevo.',
    vi: 'Hãy thử khung hình khác hoặc thêm ghi chú chữ biển hiệu, địa danh rồi thử lại.',
    th: 'ลองใช้ภาพอื่น หรือเพิ่มบันทึกข้อความบนป้าย/ชื่อสถานที่แล้วลองใหม่',
    id: 'Coba bingkai lain, atau tambahkan catatan tulisan papan nama/nama tempat lalu coba lagi.',
    fr: 'Essayez une autre image, ou ajoutez une note avec enseignes ou noms de lieux.',
    ar: 'جرّب لقطة أخرى، أو أضف ملاحظة بنصوص اللافتات أو أسماء الأماكن ثم حاول مجدداً.',
    hi: 'दूसरा फ़्रेम आज़माएँ, या साइनबोर्ड/जगह के नाम का नोट जोड़कर फिर कोशिश करें।'
  });
  addI18n('상품 보기 →', { en: 'View tour →', zh: '查看商品 →', 'zh-TW': '查看商品 →', ja: '商品を見る →', ru: 'Смотреть тур →', es: 'Ver tour →', vi: 'Xem tour →', th: 'ดูทัวร์ →', id: 'Lihat tur →', fr: 'Voir le circuit →', ar: 'عرض الجولة ←', hi: 'टूर देखें →' });
  addI18n('📍 여긴 어디지? — 영상 속 여행지 찾기', {
    en: '📍 Where is this? — find the place in your video', zh: '📍 这是哪里？— 找视频里的旅行地',
    'zh-TW': '📍 這是哪裡？— 找影片裡的旅遊地', ja: '📍 ここはどこ？— 動画の中の旅先を探す',
    ru: '📍 Где это? — найдите место из видео', es: '📍 ¿Dónde es esto? — encuentra el lugar de tu vídeo',
    vi: '📍 Đây là đâu? — tìm địa điểm trong video', th: '📍 ที่นี่ที่ไหน? — ค้นหาสถานที่ในวิดีโอ',
    id: '📍 Di mana ini? — temukan tempat di video', fr: '📍 Où est-ce ? — trouvez le lieu de votre vidéo',
    ar: '📍 أين هذا؟ — اعرف المكان في الفيديو', hi: '📍 यह कहाँ है? — वीडियो में जगह खोजें'
  });
  addI18n('찾아보기', {
    en: 'Try it', zh: '找找看', 'zh-TW': '找找看', ja: '探してみる', ru: 'Попробовать', es: 'Probar',
    vi: 'Thử ngay', th: 'ลองดู', id: 'Coba', fr: 'Essayer', ar: 'جرّب', hi: 'देखें'
  });

  /* --------------------------------------------------------------- 도우미 */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function curLang() {
    try { if (window.MM_I18N && window.MM_I18N.lang) { var l = window.MM_I18N.lang(); if (l) return l; } } catch (e) { }
    try { var s = localStorage.getItem('mm_lang'); if (s) return s; } catch (e) { }
    return 'ko';
  }
  function esc2(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; });
  }
  function tr(ko) {
    var l = curLang();
    if (l === 'ko') return ko;
    var d = (window.MM_I18N_DATA || {})[ko];
    if (!d) return ko;
    return d[l] || d.en || ko;
  }
  function tf(ko, vars) {
    var s = tr(ko);
    Object.keys(vars || {}).forEach(function (k) { s = s.replace(new RegExp('\\{' + k + '\\}', 'g'), vars[k]); });
    return s;
  }
  function repaintI18n() { try { if (window.MM_I18N && window.MM_I18N.apply) setTimeout(function () { try { window.MM_I18N.apply(); } catch (e) { } }, 30); } catch (e) { } }

  /* --------------------------------------------------------------- CSS */
  var CSS = ''
    + '.spf-bar{width:100%;font:inherit;cursor:pointer;text-align:start;border:1px solid rgba(255,255,255,.18);background:radial-gradient(480px 180px at 92% -30%,rgba(18,168,155,.5),transparent 70%),linear-gradient(105deg,#083A3A 0%,#0B5B60 50%,#0F7C7A 82%,#B98A2E 150%)}'
    + '.spf-entry{display:flex;align-items:center;gap:12px;width:100%;padding:12px 14px;margin:0 0 12px;border-radius:18px;text-align:start;border:1px solid #BFE6E1;background:linear-gradient(120deg,#F0FBF9 0%,#FFFFFF 60%,#FFF8E6 100%);box-shadow:0 14px 30px -24px rgba(8,54,52,.55);cursor:pointer;font:inherit;box-sizing:border-box}'
    + '.spf-entry-ic{width:42px;height:42px;flex:0 0 42px;display:grid;place-items:center;border-radius:14px;font-size:21px;background:#E2F5F2}'
    + '.spf-entry-tx{display:flex;flex-direction:column;min-width:0;line-height:1.3}'
    + '.spf-entry-tx b{font-size:14.5px;font-weight:800;color:#0B3B38;letter-spacing:-.02em;word-break:keep-all}'
    + '.spf-entry-tx small{font-size:11.5px;font-weight:700;color:#4E6C69;margin-top:3px;word-break:keep-all}'
    + '.spf-entry-go{margin-inline-start:auto;flex:0 0 auto;display:inline-flex;align-items:center;height:32px;padding:0 12px;border-radius:999px;background:linear-gradient(135deg,#12A89B,#0D9488);color:#fff;font-size:11.5px;font-weight:800;white-space:nowrap}'
    + '@media (min-width:900px){.spf-entry{padding:14px 18px;gap:15px}.spf-entry-ic{width:48px;height:48px;flex-basis:48px;font-size:24px}.spf-entry-tx b{font-size:16px}.spf-entry-tx small{font-size:12.5px}.spf-entry-go{height:36px;padding:0 16px;font-size:12.5px}}'
    + '.spf{position:fixed;inset:0;z-index:1200;display:flex;align-items:flex-end;justify-content:center;padding:0}'
    + '.spf[hidden]{display:none}'
    + '.spf-dim{position:absolute;inset:0;background:rgba(8,30,34,.55);backdrop-filter:blur(2px)}'
    + '.spf-panel{position:relative;width:min(680px,100%);max-height:92vh;display:flex;flex-direction:column;background:#fff;border-radius:22px 22px 0 0;box-shadow:0 -18px 50px -20px rgba(6,40,60,.6);overflow:hidden;box-sizing:border-box}'
    + '@media (min-width:720px){.spf{align-items:center;padding:18px}.spf-panel{border-radius:24px;max-height:90vh}}'
    + '.spf-hd{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding:16px 16px 10px;background:radial-gradient(420px 160px at 92% -20%,rgba(18,168,155,.22),transparent 70%),linear-gradient(115deg,#0B1F36 0%,#123D52 52%,#0F5C66 84%,#12808A 100%);color:#fff;flex:0 0 auto}'
    + '.spf-hd b{display:block;font-size:19px;font-weight:800;letter-spacing:-.03em;line-height:1.25;word-break:keep-all}'
    + '.spf-hd small{display:block;margin-top:4px;font-size:12px;font-weight:600;color:#E9D8A6;line-height:1.4;word-break:keep-all}'
    + '.spf-x{flex:0 0 auto;width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,.28);background:rgba(255,255,255,.14);color:#fff;font-size:16px;font-weight:800;cursor:pointer;line-height:1}'
    + '.spf-body{padding:14px 16px 22px;overflow-y:auto;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;gap:12px;min-height:0}'
    + '.spf-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;background:#F1F8F7;border:1px solid #DCEDEA;border-radius:14px;padding:4px}'
    + '.spf-tabs button{height:42px;border:0;border-radius:11px;background:transparent;color:#4C6A67;font:inherit;font-size:12.5px;font-weight:800;cursor:pointer;letter-spacing:-.02em;padding:0 4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '.spf-tabs button.on{background:#fff;color:#0A6F69;box-shadow:0 6px 14px -8px rgba(8,90,84,.55);border:1px solid #C8E8E3}'
    + '.spf-pane{display:flex;flex-direction:column;gap:8px}'
    + '.spf-pane[hidden]{display:none}'
    + '.spf-file{position:relative;display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:56px;padding:12px 14px;border-radius:16px;border:1.5px dashed #9ED8D1;background:#F5FBFA;color:#0A6F69;font:inherit;font-size:13.5px;font-weight:800;cursor:pointer;text-align:center;line-height:1.35;box-sizing:border-box;word-break:keep-all}'
    + '.spf-file input{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;height:100%}'
    + '.spf-file:active{transform:scale(.995)}'
    + '.spf-hint{margin:0;font-size:11.5px;line-height:1.55;color:#5D7875;word-break:keep-all}'
    + '.spf-inp,.spf-ta{width:100%;box-sizing:border-box;border:1.5px solid #CFE5E2;border-radius:13px;padding:11px 12px;font:inherit;font-size:13.5px;color:#12302E;background:#fff;outline:none}'
    + '.spf-inp:focus,.spf-ta:focus{border-color:#12A89B;box-shadow:0 0 0 3px rgba(18,168,155,.14)}'
    + '.spf-ta{resize:vertical;min-height:78px;line-height:1.5}'
    + '.spf-lbl{display:block;font-size:12px;font-weight:800;color:#3C5B58;margin:0 0 4px}'
    + '.spf-prev{border:1px solid #D9EEEA;border-radius:16px;background:#F6FBFA;padding:10px;display:flex;flex-direction:column;gap:8px}'
    + '.spf-prev[hidden]{display:none}'
    + '.spf-prev img{display:block;width:100%;max-height:230px;object-fit:contain;border-radius:10px;background:#0A2422}'
    + '.spf-prev-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11.5px;font-weight:700;color:#3E6A66}'
    + '.spf-prev-bar button{border:1px solid #BFE0DB;background:#fff;color:#0A6F69;border-radius:999px;padding:5px 10px;font:inherit;font-size:11px;font-weight:800;cursor:pointer}'
    + '.spf-go{height:52px;border:0;border-radius:16px;background:linear-gradient(135deg,#12A89B,#0B8B83);color:#fff;font:inherit;font-size:15px;font-weight:800;letter-spacing:-.02em;cursor:pointer;box-shadow:0 14px 26px -14px rgba(13,148,136,.95)}'
    + '.spf-go:disabled{opacity:.6;cursor:progress}'
    + '.spf-go:active{transform:scale(.995)}'
    + '.spf-st{margin:0;font-size:12.5px;font-weight:700;line-height:1.5;color:#0A6F69;min-height:18px;word-break:keep-all}'
    + '.spf-st.err{color:#B3261E}'
    + '.spf-note{margin:0;font-size:11px;line-height:1.5;color:#7A9390;word-break:keep-all}'
    + '.spf-result{display:flex;flex-direction:column;gap:12px}'
    + '.spf-result[hidden]{display:none}'
    + '.spf-card{border:1px solid #CBE9E4;border-radius:18px;background:linear-gradient(180deg,#F4FBF9 0%,#FFFFFF 34%);padding:14px;display:flex;flex-direction:column;gap:12px}'
    + '.spf-loc{display:flex;align-items:flex-start;gap:10px}'
    + '.spf-pin{font-size:22px;line-height:1.1;flex:0 0 auto}'
    + '.spf-loc-tx{min-width:0;flex:1}'
    + '.spf-loc-tx h3{margin:0;font-size:19px;font-weight:800;letter-spacing:-.03em;color:#0B3B38;line-height:1.3;word-break:keep-all}'
    + '.spf-loc-tx h3 small{display:inline-block;margin-inline-start:6px;font-size:13px;font-weight:700;color:#0A7F78;letter-spacing:0}'
    + '.spf-loc-tx p{margin:4px 0 0;font-size:12.5px;font-weight:700;color:#4E6C69;word-break:keep-all}'
    + '.spf-conf{flex:0 0 auto;display:inline-flex;align-items:center;padding:4px 9px;border-radius:999px;font-size:10.5px;font-weight:800;white-space:nowrap;border:1px solid}'
    + '.spf-conf.high{color:#0B6B3A;background:#E7F8EE;border-color:#A9E2C2}'
    + '.spf-conf.medium{color:#7A5600;background:#FFF4D2;border-color:#F0DA9C}'
    + '.spf-conf.low{color:#8A3A12;background:#FDEEE4;border-color:#F2C7AA}'
    + '.spf-clues{display:flex;flex-wrap:wrap;gap:6px;margin:0;padding:0;list-style:none}'
    + '.spf-clues li{font-size:11.5px;font-weight:700;color:#0B5B62;background:#EAF7F5;border:1px solid #C5E8E3;border-radius:999px;padding:4px 9px;line-height:1.3;word-break:keep-all}'
    + '.spf-info{display:grid;grid-template-columns:minmax(0,1fr);gap:8px}'
    + '@media (min-width:560px){.spf-info{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}'
    + '.spf-box{border:1px solid #E0EFED;border-radius:14px;padding:10px 12px;background:#fff}'
    + '.spf-box b{display:block;font-size:11px;font-weight:800;color:#0A7F78;letter-spacing:.02em;margin:0 0 3px}'
    + '.spf-box p{margin:0;font-size:12.8px;line-height:1.55;color:#284744;word-break:keep-all}'
    + '.spf-it{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px}'
    + '.spf-it li{position:relative;padding-inline-start:18px;font-size:12.8px;line-height:1.5;color:#284744;word-break:keep-all}'
    + '.spf-it li::before{content:"•";position:absolute;inset-inline-start:4px;color:#12A89B;font-weight:900}'
    + '.spf-acts{display:grid;grid-template-columns:minmax(0,1fr);gap:8px}'
    + '@media (min-width:520px){.spf-acts{grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) minmax(0,1fr)}}'
    + '.spf-btn{display:flex;align-items:center;justify-content:center;gap:5px;min-height:46px;padding:8px 10px;border-radius:13px;font:inherit;font-size:12.8px;font-weight:800;text-decoration:none;text-align:center;line-height:1.3;cursor:pointer;box-sizing:border-box;word-break:keep-all}'
    + '.spf-btn.primary{border:0;background:linear-gradient(135deg,#12A89B,#0D9488);color:#fff;box-shadow:0 10px 22px -12px rgba(13,148,136,.9)}'
    + '.spf-btn.line{background:#fff;border:1.5px solid #BFE0DB;color:#0A6F69}'
    + '.spf-btn.ghost{background:#F4FBF9;border:1.5px solid #DCEDEA;color:#3C5B58}'
    + '.spf-prods{display:flex;flex-direction:column;gap:8px}'
    + '.spf-prods h4{margin:2px 0 0;font-size:13px;font-weight:800;color:#0B3B38;letter-spacing:-.02em}'
    + '.spf-prod{display:flex;align-items:center;gap:10px;width:100%;padding:8px;border:1px solid #D9EEEA;border-radius:15px;background:#fff;text-align:start;cursor:pointer;font:inherit;box-sizing:border-box}'
    + '.spf-prod img{width:68px;height:68px;flex:0 0 68px;border-radius:11px;object-fit:cover;background:#E8F3F1}'
    + '.spf-prod-tx{min-width:0;flex:1;display:flex;flex-direction:column;gap:2px}'
    + '.spf-prod-tx b{font-size:13px;font-weight:800;color:#0D2E2C;line-height:1.32;word-break:keep-all;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'
    + '.spf-prod-tx small{font-size:11.5px;font-weight:700;color:#5D7875}'
    + '.spf-prod-go{flex:0 0 auto;font-size:11.5px;font-weight:800;color:#0A6F69;white-space:nowrap}'
    + '.spf-noprod{margin:0;font-size:12px;line-height:1.5;color:#5D7875;word-break:keep-all}'
    + 'html[dir="rtl"] .spf-it li{padding-inline-start:0;padding-inline-end:18px}'
    + 'html[dir="rtl"] .spf-it li::before{inset-inline-start:auto;inset-inline-end:4px}'
    + 'html[dir="rtl"] .spf-prod{text-align:end}'
    + 'html.spf-lock,html.spf-lock body{overflow:hidden}';

  /* --------------------------------------------------------------- 상태 */
  var ST = { open: false, tab: 'video', img: null, imgKind: '', imgNote: '', busy: false, last: null, lastMemo: '' };

  /* --------------------------------------------------------------- 모달 */
  function modalHTML() {
    return '<div class="spf" id="spotModal" role="dialog" aria-modal="true" aria-labelledby="spotTitle" hidden>'
      + '<div class="spf-dim" data-spot-close></div>'
      + '<section class="spf-panel">'
      + '<header class="spf-hd"><div><b id="spotTitle">📍 여긴 어디지?</b><small>영상·사진 올리면 여행지 바로 찾기</small></div>'
      + '<button type="button" class="spf-x" data-spot-close aria-label="닫기">✕</button></header>'
      + '<div class="spf-body">'
      + '<div class="spf-tabs" role="tablist">'
      + '<button type="button" data-spf-tab="video" class="on" role="tab" aria-selected="true">영상 파일</button>'
      + '<button type="button" data-spf-tab="photo" role="tab" aria-selected="false">사진</button>'
      + '<button type="button" data-spf-tab="note" role="tab" aria-selected="false">링크·메모</button>'
      + '</div>'
      + '<div class="spf-pane" data-spf-pane="video">'
      + '<label class="spf-file">🎬 영상 파일 불러오기 (.mp4 · .mov)<input type="file" id="spfVideoFile" accept="video/mp4,video/quicktime,video/webm,video/*,.mp4,.mov,.m4v,.webm"></label>'
      + '<p class="spf-hint">브라우저에서 핵심 장면 1~3장을 뽑아 AI가 분석합니다. 원본 영상은 서버로 보내지 않아요.</p>'
      + '</div>'
      + '<div class="spf-pane" data-spf-pane="photo" hidden>'
      + '<label class="spf-file">🖼️ 사진 불러오기 · 영상 캡처 화면<input type="file" id="spfPhotoFile" accept="image/*"></label>'
      + '<p class="spf-hint">영상 캡처 화면이나 여행 사진 1장을 올려 주세요.</p>'
      + '</div>'
      + '<div class="spf-pane" data-spf-pane="note" hidden>'
      + '<div><label class="spf-lbl" for="spfUrl">영상 링크 (유튜브 · 인스타 · 틱톡)</label><input class="spf-inp" id="spfUrl" type="url" inputmode="url" maxlength="300" placeholder="https://..." autocomplete="off"></div>'
      + '</div>'
      + '<div class="spf-prev" id="spfPrev" hidden>'
      + '<img id="spfPrevImg" alt="영상 미리보기">'
      + '<div class="spf-prev-bar"><span id="spfPrevTx"></span><button type="button" data-spot-clear>다시 선택</button></div>'
      + '</div>'
      + '<div><label class="spf-lbl" for="spfMemo">영상 속 간판 · 자막 · 분위기 메모 (선택)</label>'
      + '<textarea class="spf-ta" id="spfMemo" rows="2" maxlength="400" placeholder="간판 글자, 지명, 해시태그, 음식 이름 등 아는 단서를 적으면 더 정확해져요"></textarea></div>'
      + '<button type="button" class="spf-go" id="spfGo">📍 AI로 여행지 찾기</button>'
      + '<p class="spf-st" id="spfSt" role="status" aria-live="polite"></p>'
      + '<div class="spf-result" id="spfResult" hidden></div>'
      + '<p class="spf-note">영상은 기기에서 핵심 장면 1~3장만 뽑아 보내고, 원본 영상 파일은 서버로 보내지 않습니다.</p>'
      + '</div></section></div>';
  }

  function ensureModal() {
    if ($('#spotModal')) return;
    if (!$('#spfCss')) {
      var st = document.createElement('style'); st.id = 'spfCss'; st.textContent = CSS;
      document.head.appendChild(st);
    }
    var w = document.createElement('div');
    w.innerHTML = modalHTML();
    document.body.appendChild(w.firstChild);
    bindModal();
  }

  function openSpot(e) {
    if (e && e.preventDefault) e.preventDefault();
    ensureModal();
    ST.open = true;
    var m = $('#spotModal');
    if (m) m.hidden = false;
    document.documentElement.classList.add('spf-lock');
    /* ☰ 메뉴 드로어 · 지니 AI 패널이 열려 있으면 닫고 모달만 보이게 */
    try { var dr = document.getElementById('mmMenuDrawer'); if (dr && dr.classList.contains('on')) { var mc = document.getElementById('mmMenuClose'); if (mc) mc.click(); } } catch (x) { }
    try { if (typeof window.genieOpen === 'function' && window.GENIE && window.GENIE.open) window.genieOpen(false); } catch (x) { }
    repaintI18n();
    setTimeout(function () { var g = $('#spfGo'); if (g && window.innerWidth > 760) { /* no autofocus: keep mobile keyboard closed */ } }, 50);
  }
  function closeSpot() {
    ST.open = false;
    var m = $('#spotModal'); if (m) m.hidden = true;
    document.documentElement.classList.remove('spf-lock');
  }
  function setTab(k) {
    ST.tab = k;
    $$('#spotModal [data-spf-tab]').forEach(function (b) {
      var on = b.getAttribute('data-spf-tab') === k;
      b.classList.toggle('on', on); b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    $$('#spotModal [data-spf-pane]').forEach(function (p) { p.hidden = p.getAttribute('data-spf-pane') !== k; });
    if (k === 'note') { /* keep preview if any from earlier? note tab = no image sent */ }
    setStatus('');
  }
  function setStatus(msg, isErr) {
    var el = $('#spfSt'); if (!el) return;
    el.textContent = msg || '';
    el.className = 'spf-st' + (isErr ? ' err' : '');
  }
  function showPreview(dataUrl, kind, note) {
    ST.img = dataUrl; ST.imgKind = kind; ST.imgNote = note || '';
    var box = $('#spfPrev'), img = $('#spfPrevImg'), tx = $('#spfPrevTx');
    if (!box || !img) return;
    img.src = dataUrl; img.alt = tr(kind === 'video' ? '영상 미리보기' : '사진 미리보기');
    tx.textContent = note || '';
    box.hidden = false;
  }
  function clearPreview() {
    ST.img = null; ST.imgKind = ''; ST.imgNote = '';
    var box = $('#spfPrev'); if (box) box.hidden = true;
    var v = $('#spfVideoFile'); if (v) v.value = '';
    var p = $('#spfPhotoFile'); if (p) p.value = '';
  }

  /* --------------------------------------------------------------- 이미지/영상 처리 */
  function shrinkCanvas(c, maxW, q) {
    var w = c.width, h = c.height;
    if (!w || !h) return '';
    var out = c;
    if (w > maxW) {
      out = document.createElement('canvas');
      var s = maxW / w; out.width = Math.round(w * s); out.height = Math.round(h * s);
      out.getContext('2d').drawImage(c, 0, 0, out.width, out.height);
    }
    var url = out.toDataURL('image/jpeg', q || 0.82);
    /* 8MB 상한 밑으로: 너무 크면 화질을 낮춰 한 번 더 */
    if (url.length > 6.5 * 1024 * 1024) {
      url = out.toDataURL('image/jpeg', 0.68);
    }
    return url;
  }

  function readPhoto(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      var done = false;
      var timer = setTimeout(function () { if (done) return; done = true; try { URL.revokeObjectURL(url); } catch (e) { } reject(new Error('photo_timeout')); }, 15000);
      img.onload = function () {
        if (done) return; done = true; clearTimeout(timer);
        try {
          var W = img.naturalWidth || img.width, H = img.naturalHeight || img.height;
          if (!W || !H) throw new Error('empty');
          var maxW = 1280;
          var sc = W > maxW ? maxW / W : 1;
          var c = document.createElement('canvas');
          c.width = Math.round(W * sc); c.height = Math.round(H * sc);
          var ctx = c.getContext('2d');
          ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
          ctx.drawImage(img, 0, 0, c.width, c.height);
          resolve(shrinkCanvas(c, 1280, 0.82));
        } catch (e) { reject(e); }
        finally { try { URL.revokeObjectURL(url); } catch (e2) { } }
      };
      img.onerror = function () { if (done) return; done = true; clearTimeout(timer); try { URL.revokeObjectURL(url); } catch (e) { } reject(new Error('photo_error')); };
      img.src = url;
    });
  }

  function seekVideo(v, t, ms) {
    return new Promise(function (res) {
      var done = false;
      function fin() { if (done) return; done = true; v.removeEventListener('seeked', fin); res(); }
      v.addEventListener('seeked', fin);
      try { v.currentTime = t; } catch (e) { fin(); }
      setTimeout(fin, ms || 2600);
    });
  }

  function captureVideo(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var v = document.createElement('video');
      v.muted = true; v.defaultMuted = true; v.playsInline = true; v.setAttribute('playsinline', '');
      v.setAttribute('muted', ''); v.preload = 'auto';
      v.style.cssText = 'position:fixed;left:-9999px;top:0;width:320px;height:180px;opacity:0;pointer-events:none';
      document.body.appendChild(v);
      var done = false;
      function cleanup() { try { v.removeAttribute('src'); v.load(); } catch (e) { } try { URL.revokeObjectURL(url); } catch (e) { } try { v.remove(); } catch (e) { } }
      function fail() { if (done) return; done = true; reject(new Error('video_error')); cleanup(); }
      var timer = setTimeout(fail, 20000);
      v.onerror = fail;
      v.onloadedmetadata = function () {
        var dur = (isFinite(v.duration) && v.duration > 0) ? v.duration : 0;
        if (!v.videoWidth || !v.videoHeight) { clearTimeout(timer); fail(); return; }
        var fracs = dur > 1.2 ? [0.12, 0.5, 0.86] : [0.05, 0.5, 0.92];
        var times = [];
        fracs.forEach(function (f) {
          var t = Math.min(Math.max(0.02, dur * f), Math.max(0.02, dur - 0.06));
          if (dur <= 0) t = 0.02;
          if (!times.some(function (x) { return Math.abs(x - t) < 0.08; })) times.push(t);
        });
        (async function () {
          try {
            // make sure a first frame is decoded
            if (v.readyState < 2) { await new Promise(function (r) { v.addEventListener('loadeddata', r, { once: true }); setTimeout(r, 2500); }); }
            var H = 512;
            var frames = [];
            for (var i = 0; i < times.length; i++) {
              await seekVideo(v, times[i]);
              var w0 = v.videoWidth || 1280, h0 = v.videoHeight || 720;
              var cw = Math.max(2, Math.round(w0 * H / h0));
              var c = document.createElement('canvas'); c.width = cw; c.height = H;
              try { c.getContext('2d').drawImage(v, 0, 0, cw, H); frames.push(c); } catch (e) { }
            }
            if (!frames.length) throw new Error('no_frames');
            var gap = 6, totalW = frames.reduce(function (a, f) { return a + f.width; }, 0) + gap * (frames.length - 1);
            var g = document.createElement('canvas'); g.width = totalW; g.height = H;
            var gx = g.getContext('2d'); gx.fillStyle = '#ffffff'; gx.fillRect(0, 0, totalW, H);
            var x = 0;
            frames.forEach(function (f) { gx.drawImage(f, x, 0); x += f.width + gap; });
            var data = shrinkCanvas(g, 1280, 0.82);
            clearTimeout(timer);
            if (done) return; done = true;
            cleanup();
            resolve({ data: data, count: frames.length });
          } catch (e) {
            clearTimeout(timer); fail();
          }
        })();
      };
      v.src = url;
      try { v.load(); } catch (e) { fail(); }
    });
  }

  /* --------------------------------------------------------------- 상품 매칭 */
  function matchProducts(sp) {
    var P = window.PRODUCTS || [];
    var toks = [], seen = {};
    function add(s, w) {
      s = String(s == null ? '' : s).trim().toLowerCase();
      if (s.length < 2 || seen[s]) return; seen[s] = 1; toks.push({ s: s, w: w || 1 });
    }
    add(sp.city, 3); add(sp.city_local, 3); add(sp.place, 3); add(sp.place_local, 3); add(sp.place_en, 3); add(sp.area, 1); add(sp.country_en, 1); add(sp.country, 1);
    (sp.keywords || []).forEach(function (k) { add(k, 2); });
    var hit = null;
    try {
      if (typeof window.gaiResolve === 'function') hit = window.gaiResolve([sp.country, sp.country_en, sp.area, sp.city, sp.place, sp.place_en, sp.place_local].filter(Boolean).join(' '));
    } catch (e) { }
    var out = [];
    P.forEach(function (p) {
      if (!p || p.region === 'live' || p._liveSample) return;
      var hay = [p.ko, p.en, p.sum, p.sumEn, (p.it || []).join(' '), (p.inc || []).join(' ')].join(' ').toLowerCase();
      var score = 0;
      toks.forEach(function (t) { if (hay.indexOf(t.s) >= 0) score += t.w; });
      try {
        if (hit && hit.region && window.MTA_TAX && MTA_TAX.groupOf) {
          var g = MTA_TAX.groupOf(p);
          if (g && g === hit.region) score += 1;
        }
      } catch (e) { }
      if (score >= 3) out.push({ p: p, score: score });
    });
    out.sort(function (a, b) { return b.score - a.score; });
    return out.slice(0, 3).map(function (x) { return x.p; });
  }

  function prodName(p) {
    var l = curLang();
    if (p && p[l]) return p[l];
    try { if (typeof window.pName === 'function') return window.pName(p); } catch (e) { }
    return (p && (p.ko || p.en || p.code)) || '';
  }
  function prodDur(p) {
    try { if (typeof window.durLabel === 'function') return window.durLabel(p); } catch (e) { }
    return (p.days || '') ? (p.days + '일') : '';
  }
  function prodPrice(p) {
    var n = Number(p && p.price) || 0;
    if (!n) return '';
    try { if (typeof window.money === 'function') return window.money(n) + (curLang() === 'ko' ? '원~' : ''); } catch (e) { }
    return n.toLocaleString() + (curLang() === 'ko' ? '원~' : ' KRW~');
  }

  function parseDays(sp) {
    var s = String(sp.recommended_days || '') + ' ' + (sp.itinerary || []).length + ' ' + (sp.itinerary || []).join(' ');
    var n = s.match(/(\d+)\s*(?:박|泊|nights?|noches?|nuits?|noites?|notti|คืน|malam)/i);
    var d = s.match(/(\d+)\s*(?:일|日|days?|días?|jour|jours|hari|วัน)/i);
    var nights = n ? parseInt(n[1], 10) : 0, days = d ? parseInt(d[1], 10) : 0;
    if (!nights && days) nights = Math.max(0, days - 1);
    if (nights && !days) days = nights + 1;
    if (!days && (sp.itinerary || []).length) days = Math.min(14, (sp.itinerary || []).length);
    if (days && !nights) nights = Math.max(0, days - 1);
    return { nights: nights || 0, days: days || 0 };
  }

  function confLabel(c) {
    return c === 'high' ? tr('확신도 높음') : c === 'medium' ? tr('확신도 보통') : tr('확신도 낮음');
  }

  function resultHTML(sp) {
    if (!sp || !sp.found) {
      var clues = (sp && sp.clues) || [];
      return '<div class="spf-card"><div class="spf-loc"><span class="spf-pin">🧭</span><div class="spf-loc-tx"><h3>' + esc2(tr('정확한 장소를 찾지 못했어요')) + '</h3>'
        + '<p>' + esc2(tr('다른 장면을 캡처하거나 간판·지명 메모를 더 적어 다시 시도해 주세요.')) + '</p></div></div>'
        + (clues.length ? '<ul class="spf-clues">' + clues.map(function (c) { return '<li>' + esc2(c) + '</li>'; }).join('') + '</ul>' : '')
        + '</div>';
    }
    var name = sp.place || sp.city || sp.country || '';
    var local = (sp.place_local && sp.place_local !== name) ? sp.place_local : (sp.city_local && sp.city_local !== sp.city ? sp.city_local : '');
    var where = [sp.country, sp.area, sp.city].filter(function (x, i, a) { return x && a.indexOf(x) === i && x !== name; }).join(' · ');
    var enAlt = (sp.place_en && sp.place_en !== name && sp.place_en !== local) ? sp.place_en : '';
    var h = '<div class="spf-card">';
    h += '<div class="spf-loc"><span class="spf-pin">📍</span><div class="spf-loc-tx">'
      + '<h3>' + esc2(name) + (local ? '<small>' + esc2(local) + '</small>' : '') + '</h3>'
      + '<p>' + esc2(where) + (enAlt ? ' · ' + esc2(enAlt) : '') + '</p></div>'
      + '<span class="spf-conf ' + esc2(sp.confidence || 'low') + '">' + esc2(confLabel(sp.confidence)) + '</span></div>';
    if (sp.clues && sp.clues.length) h += '<ul class="spf-clues">' + sp.clues.map(function (c) { return '<li>' + esc2(c) + '</li>'; }).join('') + '</ul>';
    var info = '';
    if (sp.how_to_get_there) info += '<div class="spf-box"><b>' + esc2(tr('가는 방법')) + '</b><p>' + esc2(sp.how_to_get_there) + '</p></div>';
    if (sp.recommended_days || sp.best_season) {
      info += '<div class="spf-box"><b>' + esc2(tr('추천 일정')) + '</b><p>' + esc2(sp.recommended_days || '-')
        + (sp.best_season ? ' · ' + esc2(sp.best_season) : '') + '</p></div>';
    }
    if (info) h += '<div class="spf-info">' + info + '</div>';
    if (sp.itinerary && sp.itinerary.length) {
      h += '<div class="spf-box"><b>' + esc2(tr('일정 예시')) + '</b><ul class="spf-it">' + sp.itinerary.map(function (x) { return '<li>' + esc2(x) + '</li>'; }).join('') + '</ul></div>';
    }
    h += '<div class="spf-acts">'
      + '<button type="button" class="spf-btn primary" data-spot-quote>' + esc2(tr('이 지역 맞춤 견적 요청')) + '</button>';
    var hasGeo = (typeof sp.lat === 'number' && typeof sp.lng === 'number');
    if (hasGeo) {
      var ml = 'map.html?meet=' + sp.lat + ',' + sp.lng + ',' + encodeURIComponent((sp.place || sp.city || '') + '');
      h += '<a class="spf-btn line" href="' + esc2(ml) + '" data-spot-map>' + esc2(tr('지도에서 보기')) + '</a>';
      h += '<a class="spf-btn ghost" href="https://www.google.com/maps/search/?api=1&query=' + sp.lat + ',' + sp.lng + '" target="_blank" rel="noopener noreferrer">' + esc2(tr('구글 지도에서 보기')) + '</a>';
    } else {
      h += '<a class="spf-btn line" href="map.html" data-spot-map>' + esc2(tr('지도에서 보기')) + '</a>';
    }
    h += '</div>';
    var prods = matchProducts(sp);
    h += '<div class="spf-prods"><h4>' + esc2(tr('맨투맨 추천 상품')) + '</h4>';
    if (prods.length) {
      h += prods.map(function (p) {
        var nm = prodName(p), dur = prodDur(p), pr = prodPrice(p);
        return '<button type="button" class="spf-prod" data-spot-prod="' + esc2(p.code) + '">'
          + '<img src="' + esc2(p.photo || 'images/hero-seoul.webp') + '" alt="" loading="lazy" onerror="this.onerror=null;this.src=\'images/hero-seoul.webp\'">'
          + '<span class="spf-prod-tx"><b>' + esc2(nm) + '</b><small>' + esc2([dur, pr].filter(Boolean).join(' · ')) + '</small></span>'
          + '<span class="spf-prod-go">' + esc2(tr('상품 보기 →')) + '</span></button>';
      }).join('');
    } else {
      h += '<p class="spf-noprod">' + esc2(tr('이 지역에 등록된 상품이 아직 없어요. 맞춤 견적을 요청해 보세요.')) + '</p>';
    }
    h += '</div></div>';
    return h;
  }

  function renderResult(sp) {
    ST.last = sp;
    var box = $('#spfResult'); if (!box) return;
    box.innerHTML = resultHTML(sp);
    box.hidden = false;
    repaintI18n();
    try { box.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) { }
  }

  /* --------------------------------------------------------------- 견적 요청 프리필 */
  function quoteFromResult() {
    var sp = ST.last; if (!sp) return;
    var hit = null;
    try {
      if (typeof window.gaiResolve === 'function') hit = window.gaiResolve([sp.country, sp.country_en, sp.area, sp.city, sp.place, sp.place_en, sp.place_local, (sp.keywords || []).join(' ')].join(' '));
    } catch (e) { }
    var d = parseDays(sp);
    closeSpot();
    if (typeof window.openGroupInquiry !== 'function') { location.hash = '#channels'; return; }
    window.openGroupInquiry();
    setTimeout(function () {
      var bits = []; [sp.country, sp.area, sp.city, sp.place].forEach(function (x) { x = String(x || '').trim(); if (x && bits.indexOf(x) < 0) bits.push(x); });
      var memo = bits.join(' ') + (sp.recommended_days ? ' — ' + sp.recommended_days : '');
      var ta = $('#gaiText'); if (ta) ta.value = memo;
      var obj = {
        dest: [sp.place, sp.city].filter(function (x, i, a) { return x && a.indexOf(x) === i; }).join(' '),
        region: hit ? hit.region : '', sub: hit ? (hit.sub || '') : '',
        pax: 0, nights: d.nights, days: d.days, type: '', hotel: '', budget: '', extras: [],
        date: '', dateText: '', dateFlex: false, summary: memo
      };
      try { if (typeof window.gaiApply === 'function') window.gaiApply(obj, 'ai'); } catch (e) { }
      var box = $('#gaiBox'); if (box && box.scrollIntoView) { try { box.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { } }
    }, 120);
  }

  /* --------------------------------------------------------------- 분석 */
  function analyze() {
    if (ST.busy) return;
    var memo = ($('#spfMemo') && $('#spfMemo').value || '').trim();
    var url = ($('#spfUrl') && $('#spfUrl').value || '').trim();
    var useImg = (ST.tab !== 'note' && ST.img) ? ST.img : null;
    var link = ST.tab === 'note' ? url : '';
    var note = memo;
    if (ST.tab === 'note' && !note && !link) { setStatus(tr('영상을 불러오거나 사진·메모를 먼저 넣어 주세요.'), true); return; }
    if (!useImg && !note && !link) { setStatus(tr('영상을 불러오거나 사진·메모를 먼저 넣어 주세요.'), true); return; }

    ST.busy = true;
    var go = $('#spfGo');
    if (go) { go.disabled = true; }
    setStatus(tr(useImg ? (ST.tab === 'video' ? 'AI가 영상을 살펴보고 있어요…' : 'AI가 사진을 살펴보고 있어요…') : 'AI가 메모를 살펴보고 있어요…'), false);
    var box = $('#spfResult'); if (box) box.hidden = true;

    var payload = { lang: curLang(), note: note };
    if (useImg) payload.image = useImg;
    if (link) payload.link = link;
    var base = (window.GW && window.GW.url) ? String(window.GW.url).replace(/\/+$/, '') : 'https://genie-api.memberstourair.workers.dev';
    var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (e) { } }, 60000) : null;
    fetch(base + '/api/spot', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      if (timer) clearTimeout(timer);
      return r.text().then(function (t) {
        var d = null; try { d = JSON.parse(t); } catch (e) { }
        if ((!r.ok || !d || d.ok === false) && d && (d.code === 'no_input' || d.code === 'bad_image')) { throw new Error(d.error || ('HTTP ' + r.status)); }
        if (!d || d.ok === false) {
          var err = new Error((d && d.error) || ('HTTP ' + r.status)); err.code = d && d.code; err.status = r.status; throw err;
        }
        return d;
      });
    }).then(function (d) {
      if (timer) clearTimeout(timer);
      ST.busy = false; if (go) go.disabled = false;
      setStatus('');
      renderResult(d);
    }).catch(function (e) {
      if (timer) clearTimeout(timer);
      ST.busy = false; if (go) go.disabled = false;
      setStatus(tr('AI 연결이 잠시 지연되고 있어요. 잠시 후 다시 시도해 주세요.'), true);
      try { console.warn('[spot] analyze', e); } catch (x) { }
    });
  }

  /* --------------------------------------------------------------- 이벤트 */
  function bindModal() {
    var m = $('#spotModal'); if (!m) return;
    m.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      if (t.closest('[data-spot-close]')) { closeSpot(); return; }
      var tab = t.closest('[data-spf-tab]');
      if (tab) { setTab(tab.getAttribute('data-spf-tab')); return; }
      if (t.closest('[data-spot-clear]')) { clearPreview(); setStatus(''); return; }
      if (t.closest('#spfGo')) { analyze(); return; }
      if (t.closest('[data-spot-quote]')) { quoteFromResult(); return; }
      var pb = t.closest('[data-spot-prod]');
      if (pb) {
        var code = pb.getAttribute('data-spot-prod');
        closeSpot();
        setTimeout(function () { try { if (typeof window.openProduct === 'function') window.openProduct(code); } catch (e) { } }, 60);
        return;
      }
      var mp = t.closest('[data-spot-map]');
      if (mp) { closeSpot(); return; }
    });
    var vid = $('#spfVideoFile');
    if (vid) vid.addEventListener('change', function () {
      var f = vid.files && vid.files[0]; if (!f) return;
      if (f.size > 400 * 1024 * 1024) {
        clearPreview();
        setStatus(tr('영상 파일이 너무 커요. 400MB 이하 영상을 올려 주세요.'), true);
        return;
      }
      setStatus(tr('영상에서 장면을 뽑고 있어요…'), false);
      showBusyPreview();
      captureVideo(f).then(function (r) {
        showPreview(r.data, 'video', tf('장면 {n}장을 한 장으로 묶었어요', { n: r.count }));
        setStatus('');
      }).catch(function () {
        hideBusyPreview();
        setStatus(tr('이 영상 형식은 브라우저에서 읽을 수 없어요. 화면을 캡처해 사진으로 올려 주세요.'), true);
        clearPreview();
      });
    });
    var ph = $('#spfPhotoFile');
    if (ph) ph.addEventListener('change', function () {
      var f = ph.files && ph.files[0]; if (!f) return;
      setStatus('');
      readPhoto(f).then(function (data) {
        showPreview(data, 'photo', f.name ? String(f.name).slice(0, 40) : '');
        setStatus('');
      }).catch(function () {
        setStatus(tr('이 사진 형식은 브라우저에서 열 수 없어요. JPG·PNG로 저장해 올려 주세요.'), true);
        clearPreview();
      });
    });
  }
  function showBusyPreview() {
    var box = $('#spfPrev'), img = $('#spfPrevImg'), tx = $('#spfPrevTx');
    if (!box) return;
    box.hidden = false; if (img) img.removeAttribute('src'); if (tx) tx.textContent = '…';
  }
  function hideBusyPreview() { var box = $('#spfPrev'); if (box) box.hidden = true; }

  /* 전역 클릭 위임 — [data-spot-open] 어디서나 */
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-spot-open]') : null;
    if (!t) return;
    openSpot(e);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && ST.open) closeSpot();
  });

  /* 언어가 바뀌면 결과 카드도 다시 그립니다 */
  try {
    var prevRe = window.MM_I18N_RERENDER;
    window.MM_I18N_RERENDER = function () {
      try { if (typeof prevRe === 'function') prevRe(); } catch (e) { }
      try { if (ST.last && $('#spotModal') && !$('#spotModal').hidden) renderResult(ST.last); } catch (e) { }
    };
  } catch (e) { }

  window.MM_SPOT = {
    v: V,
    open: function () { openSpot(); },
    close: closeSpot,
    analyze: analyze,
    matchProducts: matchProducts,
    resultHTML: resultHTML
  };
})();
