/*
  MEMBERS Tour / MAN TO MAN Korea — proprietary file: mta-book.js
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  Unauthorized reproduction, distribution or automated collection is prohibited.
  https://memberstourkorea.com/rights.html · https://mantomankorea.com/rights.html

  「내 예약」 통합 장바구니 — 두 사이트 공용 (2026-12-16)
  · 투어 · 항공 · 호텔 · K-FOOD · 글로벌 라이프관 · 지상(픽업/수배)을 한 바구니에
  · localStorage 공용 키(mta_mybook_v1) → 「내 예약」 한 화면에서 카테고리 배지와 함께
  · 「한꺼번에 예약·상담 확정하기」 → Supabase inquiries 접수 + Mtalk 방·메시지 자동 전달
  · 완료 시트에서 「💬 엠톡 대화방 바로 열기」 · 「💛 카카오톡으로 이 예약서 보내기」
  · 지니 AI 추천 카드(담기·상세보기·모아보기) 렌더러
  13개 국어 UI. 결제는 하지 않습니다 — 접수·상담까지입니다.
*/
(function () {
  'use strict';
  var V = '20261231a';
  if (window.MTA_BOOK && window.MTA_BOOK.v === V) return;

  var DS = document.documentElement.getAttribute('data-site') ||
    (document.body && document.body.getAttribute('data-site')) || '';
  var HN = String(location.hostname || '');
  var SITE = window.MTA_BOOK_SITE || DS ||
    (/mantoman|mm\./i.test(HN) ? 'mm' : (/memberstour|mt\./i.test(HN) ? 'mt' : '')) ||
    'mt';
  SITE = (SITE === 'mm') ? 'mm' : 'mt';
  var IS_MM = SITE === 'mm';

  var SB = {
    url: 'https://bbrdnbmhdpkxvzoqtbjs.supabase.co',
    key: 'sb_publishable_KRQt77DpmURpjOVdbA8Qpg_plVaDsHT'
  };
  var WORKER = 'https://genie-api.memberstourair.workers.dev';
  var TEL = '070-7547-5947';
  var KAKAO = 'https://pf.kakao.com/_Uxjjen';
  var MAIL = 'memberstour@kakao.com';

  /* ---------------------------------------------------------------- i18n */
  var LANGS = ['ko', 'en', 'zh', 'ja', 'ru', 'es', 'vi', 'th', 'id', 'zh-TW', 'fr', 'ar', 'hi'];
  var LNAME = {
    ko: '한국어', en: 'English', zh: '中文', ja: '日本語', ru: 'Русский', es: 'Español',
    vi: 'Tiếng Việt', th: 'ไทย', id: 'Bahasa Indonesia', 'zh-TW': '繁體中文',
    fr: 'Français', ar: 'العربية', hi: 'हिन्दी'
  };
  /* 13개 국어 — ko · en · zh · ja · ru · es · vi · th · id · zh-TW · fr · ar · hi */
  var STR = {
    myBook: ['내 예약', 'My bookings', '我的预订', '予約一覧', 'Мои брони', 'Mis reservas', 'Đặt chỗ của tôi', 'การจองของฉัน', 'Pesanan saya', '我的預訂', 'Mes réservations', 'حجوزاتي', 'मेरी बुकिंग'],
    cart: ['장바구니', 'Basket', '购物车', 'バスケット', 'Корзина', 'Cesta', 'Giỏ', 'ตะกร้า', 'Keranjang', '購物車', 'Panier', 'السلة', 'बास्केट'],
    cartEmpty: ['담은 상품이 없습니다', 'Nothing in your basket yet', '购物车是空的', 'バスケットは空です', 'Корзина пуста', 'Tu cesta está vacía', 'Giỏ đang trống', 'ยังไม่มีสินค้าในตะกร้า', 'Keranjang masih kosong', '購物車是空的', 'Votre panier est vide', 'سلتك فارغة', 'आपकी बास्केट खाली है'],
    cartEmptySub: ['투어·항공·호텔·K-FOOD·글로벌 라이프를 담아 한 번에 예약하세요.', 'Add tours, flights, hotels, K-FOOD or Global Life services and book them together.', '把旅游、机票、酒店、K-FOOD、全球生活馆一起加入，一次预订。', 'ツアー・航空券・ホテル・K-FOOD・グローバルライフ館をまとめて予約できます。', 'Добавьте туры, авиабилеты, отели, K-FOOD и услуги Глобального центра жизни и оформите всё сразу.', 'Añade tours, vuelos, hoteles, K-FOOD y el Centro de Vida Global y reserva todo junto.', 'Thêm tour, vé máy bay, khách sạn, K-FOOD và Trung tâm Cuộc sống Toàn cầu để đặt cùng lúc.', 'เพิ่มทัวร์ ตั๋วเครื่องบิน โรงแรม K-FOOD และศูนย์บริการชีวิตสากล แล้วจองพร้อมกัน', 'Tambahkan tur, penerbangan, hotel, K-FOOD dan Pusat Hidup Global lalu pesan sekaligus.', '把旅遊、機票、飯店、K-FOOD、全球生活館一起加入，一次預訂。', 'Ajoutez tours, vols, hôtels, K-FOOD et le Centre de vie global, puis réservez en une fois.', 'أضف الجولات والطيران والفنادق وK-FOOD ومركز الحياة العالمي واحجزها معاً.', 'टूर, फ़्लाइट, होटल, K-FOOD और सेवाएँ जोड़कर एक साथ बुक करें।'],
    clearAll: ['전체 비우기', 'Clear all', '全部清空', 'すべて削除', 'Очистить', 'Vaciar todo', 'Xóa tất cả', 'ล้างทั้งหมด', 'Kosongkan', '全部清空', 'Tout vider', 'إفراغ الكل', 'सब हटाएँ'],
    remove: ['삭제', 'Remove', '删除', '削除', 'Удалить', 'Quitar', 'Xóa', 'ลบ', 'Hapus', '刪除', 'Retirer', 'إزالة', 'हटाएँ'],
    pax: ['인원', 'Travelers', '人数', '人数', 'чел.', 'Personas', 'Khách', 'จำนวน', 'Orang', '人數', 'Voyageurs', 'مسافرون', 'यात्री'],
    qty: ['수량', 'Qty', '数量', '数量', 'Кол-во', 'Cant.', 'SL', 'จำนวน', 'Jml', '數量', 'Qté', 'الكمية', 'मात्रा'],
    priceTbd: ['가격 미정 · 상담 안내', 'Rate on request', '价格待定 · 咨询', '価格未定・要相談', 'Цена по запросу', 'Precio a consultar', 'Giá theo tư vấn', 'ราคารอสอบถาม', 'Harga menyusul', '價格待定 · 諮詢', 'Tarif sur demande', 'السعر عند الطلب', 'रेट सलाह पर'],
    bulk: ['한꺼번에 예약·상담 확정하기', 'Book everything in one go', '一次提交全部预订', 'まとめて予約・相談する', 'Оформить всё сразу', 'Reservar todo de una vez', 'Đặt tất cả một lần', 'จองทั้งหมดในครั้งเดียว', 'Pesan semua sekaligus', '一次提交全部預訂', 'Tout réserver en une fois', 'احجز الكل دفعة واحدة', 'सब एक साथ बुक करें'],
    name: ['이름', 'Name', '姓名', 'お名前', 'Имя', 'Nombre', 'Họ tên', 'ชื่อ', 'Nama', '姓名', 'Nom', 'الاسم', 'नाम'],
    phone: ['연락처', 'Phone', '联系电话', '連絡先', 'Телефон', 'Teléfono', 'Điện thoại', 'โทรศัพท์', 'Telepon', '聯絡電話', 'Téléphone', 'الهاتف', 'फ़ोन'],
    email: ['이메일', 'Email', '电子邮箱', 'メール', 'Эл. почта', 'Correo electrónico', 'Email', 'อีเมล', 'Email', '電子郵件', 'E-mail', 'البريد الإلكتروني', 'ईमेल'],
    emailHint: ['예약 확인 메일을 받을 이메일', 'We will send your confirmation to this email', '用于接收预订确认的电子邮箱', '予約確認メールを受け取るメールアドレス', 'На этот адрес придёт подтверждение', 'Aquí recibirás la confirmación', 'Email nhận xác nhận đặt chỗ', 'อีเมลสำหรับรับการยืนยันการจอง', 'Email untuk menerima konfirmasi', '用於接收預訂確認的電子郵件', 'E-mail pour recevoir la confirmation', 'البريد الذي تصلك عليه رسالة التأكيد', 'पुष्टि पाने का ईमेल'],
    needEmail: ['이메일 주소를 확인해 주세요.', 'Please check your email address.', '请检查电子邮箱地址。', 'メールアドレスをご確認ください。', 'Проверьте адрес эл. почты.', 'Revisa tu correo electrónico.', 'Vui lòng kiểm tra email.', 'กรุณาตรวจสอบอีเมล', 'Periksa alamat email Anda.', '請檢查電子郵件地址。', 'Vérifiez votre adresse e-mail.', 'يرجى التحقق من البريد الإلكتروني.', 'कृपया ईमेल जाँचें।'],
    date: ['희망일', 'Preferred date', '希望日期', '希望日', 'Желаемая дата', 'Fecha deseada', 'Ngày mong muốn', 'วันที่ต้องการ', 'Tanggal', '希望日期', 'Date souhaitée', 'التاريخ المطلوب', 'पसंदीदा तारीख़'],
    memo: ['메모 (선택)', 'Note (optional)', '备注（可选）', 'メモ（任意）', 'Заметка', 'Nota (opcional)', 'Ghi chú', 'หมายเหตุ', 'Catatan', '備註（選填）', 'Note (facultatif)', 'ملاحظة', 'नोट (वैकल्पिक)'],
    submit: ['접수하기', 'Send request', '提交', '送信する', 'Отправить', 'Enviar', 'Gửi', 'ส่ง', 'Kirim', '送出', 'Envoyer', 'إرسال', 'भेजें'],
    sent: ['접수가 완료되었습니다', 'Your request has been received', '已提交', '受け付けました', 'Заявка принята', 'Solicitud recibida', 'Đã tiếp nhận', 'รับคำขอแล้ว', 'Permintaan diterima', '已提交', 'Demande reçue', 'تم استلام طلبك', 'अनुरोध प्राप्त हुआ'],
    talkOpen: ['💬 엠톡 대화방 바로 열기', '💬 Open the Mtalk room', '💬 打开 Mtalk 对话', '💬 Mtalkルームを開く', '💬 Открыть чат Mtalk', '💬 Abrir la sala Mtalk', '💬 Mở phòng Mtalk', '💬 เปิดห้อง Mtalk', '💬 Buka ruang Mtalk', '💬 開啟 Mtalk 對話', '💬 Ouvrir la salle Mtalk', '💬 افتح غرفة Mtalk', '💬 Mtalk रूम खोलें'],
    kakao: ['💛 카카오톡으로 이 예약서 보내기', '💛 Send this booking to KakaoTalk', '💛 用KakaoTalk发送预订单', '💛 カカオトークで送る', '💛 Отправить в KakaoTalk', '💛 Enviar por KakaoTalk', '💛 Gửi qua KakaoTalk', '💛 ส่งผ่าน KakaoTalk', '💛 Kirim ke KakaoTalk', '💛 用KakaoTalk傳送預訂單', '💛 Envoyer sur KakaoTalk', '💛 أرسل إلى كاكاو توك', '💛 KakaoTalk पर भेजें'],
    kakaoDone: ['예약서를 복사했습니다. 카카오톡 대화방에 붙여 넣어 주세요.', 'Booking copied. Paste it into your KakaoTalk chat.', '已复制预订单，请粘贴到KakaoTalk对话框。', '予約票をコピーしました。カカオトークに貼り付けてください。', 'Текст скопирован. Вставьте его в чат KakaoTalk.', 'Reserva copiada. Pégala en tu chat de KakaoTalk.', 'Đã sao chép. Dán vào khung chat KakaoTalk.', 'คัดลอกแล้ว วางในแชท KakaoTalk', 'Sudah disalin. Tempel di chat KakaoTalk.', '已複製預訂單，請貼到KakaoTalk對話框。', 'Réservation copiée. Collez-la dans KakaoTalk.', 'تم نسخ الحجز. الصقه في محادثة كاكاو توك.', 'बुकिंग कॉपी हो गई। उसे KakaoTalk चैट में पेस्ट करें।'],
    kakaoOpen: ['카카오톡 열기', 'Open KakaoTalk', '打开KakaoTalk', 'カカオトークを開く', 'Открыть KakaoTalk', 'Abrir KakaoTalk', 'Mở KakaoTalk', 'เปิด KakaoTalk', 'Buka KakaoTalk', '開啟KakaoTalk', 'Ouvrir KakaoTalk', 'افتح كاكاو توك', 'KakaoTalk खोलें'],
    history: ['예약 이력', 'Request history', '预订记录', '予約履歴', 'История заявок', 'Historial', 'Lịch sử đặt chỗ', 'ประวัติการจอง', 'Riwayat pesanan', '預訂記錄', 'Historique', 'سجل الحجوزات', 'बुकिंग इतिहास'],
    noHistory: ['아직 접수된 예약이 없습니다', 'No requests yet', '暂无预订记录', 'まだ予約はありません', 'Заявок пока нет', 'Aún no hay solicitudes', 'Chưa có yêu cầu', 'ยังไม่มีคำขอ', 'Belum ada permintaan', '尚無預訂記錄', 'Aucune demande', 'لا توجد طلبات بعد', 'अभी कोई अनुरोध नहीं'],
    added: ['내 예약에 담았습니다', 'Added to My bookings', '已加入我的预订', '予約一覧に追加しました', 'Добавлено в брони', 'Añadido a Mis reservas', 'Đã thêm vào Đặt chỗ', 'เพิ่มในการจองแล้ว', 'Ditambahkan ke Pesanan', '已加入我的預訂', 'Ajouté à Mes réservations', 'أُضيف إلى حجوزاتي', 'मेरी बुकिंग में जोड़ा'],
    addedYes: ['✓ 담김', '✓ Added', '✓ 已加入', '✓ 追加済', '✓ Добавлено', '✓ Añadido', '✓ Đã thêm', '✓ เพิ่มแล้ว', '✓ Ditambahkan', '✓ 已加入', '✓ Ajouté', '✓ تمت الإضافة', '✓ जोड़ा'],
    addShort: ['담기', 'Add', '加入', '追加', 'Добавить', 'Añadir', 'Thêm', 'เพิ่ม', 'Tambah', '加入', 'Ajouter', 'أضف', 'जोड़ें'],
    addCart: ['🛒 내 예약에 담기', '🛒 Add to My bookings', '🛒 加入我的预订', '🛒 予約一覧に入れる', '🛒 В мои брони', '🛒 Añadir a Mis reservas', '🛒 Thêm vào Đặt chỗ', '🛒 เพิ่มในการจอง', '🛒 Tambah ke Pesanan', '🛒 加入我的預訂', '🛒 Ajouter à Mes réservations', '🛒 أضف إلى حجوزاتي', '🛒 मेरी बुकिंग में जोड़ें'],
    detail: ['📋 상세보기', '📋 Details', '📋 详情', '📋 詳細を見る', '📋 Подробнее', '📋 Ver detalle', '📋 Xem chi tiết', '📋 ดูรายละเอียด', '📋 Detail', '📋 詳情', '📋 Détails', '📋 التفاصيل', '📋 विवरण'],
    viewBook: ['📦 내 예약에서 모아보기', '📦 See them in My bookings', '📦 在我的预订中查看', '📦 予約一覧でまとめて見る', '📦 Смотреть в моих бронях', '📦 Ver en Mis reservas', '📦 Xem trong Đặt chỗ', '📦 ดูในการจอง', '📦 Lihat di Pesanan', '📦 在我的預訂中查看', '📦 Voir dans Mes réservations', '📦 اعرضها في حجوزاتي', '📦 मेरी बुकिंग में देखें'],
    total: ['합계', 'Total', '合计', '合計', 'Итого', 'Total', 'Tổng', 'รวม', 'Total', '合計', 'Total', 'الإجمالي', 'कुल'],
    reco: ['지니 추천 상품', 'Genie picks', '지니 추천 상품', 'ジニのおすすめ', 'Подборка Джини', 'Recomendado por Genie', 'Gợi ý của Genie', 'Genie แนะนำ', 'Pilihan Genie', '지니 추천 상품', 'Sélection de Genie', 'اختيارات جيني', 'जिनी की पसंद'],
    close: ['닫기', 'Close', '关闭', '閉じる', 'Закрыть', 'Cerrar', 'Đóng', 'ปิด', 'Tutup', '關閉', 'Fermer', 'إغلاق', 'बंद करें'],
    catTour: ['투어', 'Tour', '旅游', 'ツアー', 'Тур', 'Tour', 'Tour', 'ทัวร์', 'Tur', '行程', 'Tour', 'جولة', 'टूर'],
    catFlight: ['항공', 'Flight', '机票', '航空券', 'Авиа', 'Vuelo', 'Vé máy bay', 'ตั๋วเครื่องบิน', 'Penerbangan', '航班', 'Vol', 'طيران', 'फ़्लाइट'],
    catHotel: ['호텔', 'Hotel', '酒店', 'ホテル', 'Отель', 'Hotel', 'Khách sạn', 'โรงแรม', 'Hotel', '飯店', 'Hôtel', 'فندق', 'होटल'],
    catFood: ['K-FOOD', 'K-FOOD', 'K-FOOD', 'K-FOOD', 'K-FOOD', 'K-FOOD', 'K-FOOD', 'K-FOOD', 'K-FOOD', 'K-FOOD', 'K-FOOD', 'K-FOOD', 'K-FOOD'],
    catLiving: ['글로벌 라이프', 'Global Life', '全球生活馆', '全球生活館', 'Глобальный центр жизни', 'Vida Global', 'Cuộc sống Toàn cầu', 'ศูนย์บริการชีวิตสากล', 'Pusat Hidup Global', '全球生活館', 'Vie globale', 'الحياة العالمية', 'ग्लोबल लाइफ'],
    catGround: ['지상·픽업', 'Ground', '地面·接送', '現地・送迎', 'Наземка', 'Tierra', 'Mặt đất', 'ภาคพื้น', 'Darat', '地面·接送', 'Terrestre', 'بري', 'ग्राउंड'],
    needWho: ['이름과 연락처를 적어 주세요.', 'Please enter your name and phone.', '请填写姓名和联系电话。', 'お名前とご連絡先を入力してください。', 'Укажите имя и телефон.', 'Escribe tu nombre y teléfono.', 'Vui lòng nhập tên và số điện thoại.', 'กรุณากรอกชื่อและเบอร์โทร', 'Isi nama dan nomor telepon.', '請填寫姓名與聯絡電話。', 'Indiquez votre nom et téléphone.', 'أدخل اسمك وهاتفك.', 'कृपया नाम और फ़ोन लिखें।'],
    talkLine: ['담당자에게도 바로 전달해 두었습니다. 급하시면 070-7547-5947 · 카카오톡 채널 「멤버스투어」(pf.kakao.com/_Uxjjen)로 연락 주세요.',
      'Your request has reached our team as well. If it is urgent, call 070-7547-5947 or message our KakaoTalk channel “MEMBERS Tour” (pf.kakao.com/_Uxjjen).',
      '已同步转达给负责人。如需紧急联系，请拨打 070-7547-5947 或通过 KakaoTalk 频道「MEMBERS Tour」（pf.kakao.com/_Uxjjen）联系。',
      '担当者にもすぐ共有しました。お急ぎの場合は 070-7547-5947 · KakaoTalkチャンネル「MEMBERS Tour」（pf.kakao.com/_Uxjjen）へ。',
      'Заявка передана менеджеру. Срочно: 070-7547-5947 · канал KakaoTalk «MEMBERS Tour» (pf.kakao.com/_Uxjjen).',
      'También se ha enviado a nuestro equipo. Si es urgente, llama al 070-7547-5947 · canal de KakaoTalk «MEMBERS Tour» (pf.kakao.com/_Uxjjen).',
      'Đã chuyển ngay cho phụ trách. Nếu gấp, gọi 070-7547-5947 · kênh KakaoTalk «MEMBERS Tour» (pf.kakao.com/_Uxjjen).',
      'ส่งต่อให้เจ้าหน้าที่แล้ว หากเร่งด่วนโทร 070-7547-5947 · ช่อง KakaoTalk «MEMBERS Tour» (pf.kakao.com/_Uxjjen)',
      'Sudah diteruskan ke tim kami. Jika mendesak, hubungi 070-7547-5947 · channel KakaoTalk «MEMBERS Tour» (pf.kakao.com/_Uxjjen).',
      '已同步轉達給負責人。如需緊急聯絡，請撥 070-7547-5947 · KakaoTalk 頻道「MEMBERS Tour」（pf.kakao.com/_Uxjjen）。',
      'Transmis à notre équipe. Si urgent : 070-7547-5947 · chaîne KakaoTalk « MEMBERS Tour » (pf.kakao.com/_Uxjjen).',
      'أُرسل إلى فريقنا أيضاً. للعاجل: 070-7547-5947 · قناة KakaoTalk «MEMBERS Tour» (pf.kakao.com/_Uxjjen).',
      'आपका अनुरोध टीम को भी भेज दिया गया। ज़रूरी हो तो 070-7547-5947 · KakaoTalk चैनल «MEMBERS Tour» (pf.kakao.com/_Uxjjen) पर संपर्क करें।'],

    backCart: ['← 내 예약으로', '← Back to my bookings', '← 返回我的预订', '← 予約一覧へ', '← К моим броням', '← Volver', '← Quay lại', '← กลับ', '← Kembali', '← 返回我的預訂', '← Retour', '← رجوع', '← वापस'],
    statusNew: ['접수 완료 · 담당자 확인 중', 'Received · staff checking', '已受理 · 负责人确认中', '受付済 · 担当確認中', 'Принято · проверяем', 'Recibido · en revisión', 'Đã nhận · đang kiểm tra', 'รับแล้ว · กำลังตรวจสอบ', 'Diterima · ditinjau', '已受理 · 負責人確認中', 'Reçu · en cours', 'تم الاستلام · قيد المراجعة', 'प्राप्त · जाँच जारी'],
    langLabel: ['언어', 'Language', '语言', '言語', 'Язык', 'Idioma', 'Ngôn ngữ', 'ภาษา', 'Bahasa', '語言', 'Langue', 'اللغة', 'भाषा'],
    /* 💳 2026-12-25 Phase ② — 결제 예정 수단 · 현금영수증/세금계산서 · 개인정보 동의 (13개 국어) */
    payTitle: ['결제 예정 수단', 'Planned payment method', '预计支付方式', 'お支払い予定方法', 'Планируемый способ оплаты', 'Método de pago previsto', 'Phương thức thanh toán dự kiến', 'วิธีชำระเงินที่คาดไว้', 'Metode pembayaran yang direncanakan', '預計付款方式', 'Mode de paiement prévu', 'طريقة الدفع المخطط لها', 'भुगतान का नियोजित तरीका'],
    payCard: ['신용·체크카드', 'Credit / debit card', '信用卡·借记卡', 'クレジット・デビットカード', 'Кредитная / дебетовая карта', 'Tarjeta de crédito / débito', 'Thẻ tín dụng / ghi nợ', 'บัตรเครดิต·เดบิต', 'Kartu kredit / debit', '信用卡·簽帳金融卡', 'Carte de crédit / débit', 'بطاقة ائتمان / خصم', 'क्रेडिट / डेबिट कार्ड'],
    payCardSub: ['토스 PG 심사 승인 후 실결제 자동 연결 — 현재 접수 후 안내', 'Auto payment after Toss PG approval — guidance provided after booking for now', 'Toss PG审核通过后自动连接支付 — 目前接单后通知', 'Toss PG審査承認後に自動決済を連携 — 現在は受付後にご案内', 'Автоподключение оплаты после одобрения Toss PG — пока инструкция после заявки', 'Pago automático tras aprobar Toss PG — por ahora aviso tras la solicitud', 'Tự động kết nối thanh toán sau khi Toss PG duyệt — hiện hướng dẫn sau khi tiếp nhận', 'เชื่อมต่อชำระเงินอัตโนมัติหลังอนุมัติ Toss PG — ตอนนี้แจ้งหลังรับเรื่อง', 'Pembayaran otomatis setelah persetujuan Toss PG — untuk saat ini info setelah permintaan', 'Toss PG審核通過後自動連接付款 — 目前接單後通知', "Paiement automatique après validation Toss PG — actuellement info après la demande", 'ربط الدفع تلقائياً بعد اعتماد Toss PG — حالياً إرشاد بعد الطلب', 'Toss PG मंजूरी के बाद स्वतः भुगतान — अभी अनुरोध के बाद जानकारी'],
    payBank: ['계좌이체 / 현금', 'Bank transfer / cash', '银行转账 / 现金', '銀行振込 / 現金', 'Банковский перевод / наличные', 'Transferencia / efectivo', 'Chuyển khoản / tiền mặt', 'โอนธนาคาร / เงินสด', 'Transfer bank / tunai', '銀行轉帳 / 現金', 'Virement / espèces', 'تحويل بنكي / نقداً', 'बैंक ट्रांसफ़र / नकद'],
    payBankSub: ['현금영수증 · 지출증빙 발행 가능', 'Cash receipt / expense proof available', '可开现金收据·支出凭证', '現金領収書・経費証明の発行可', 'Кассовый чек / подтверждение расходов', 'Recibo de efectivo / comprobante de gasto', 'Biên lai tiền mặt / chứng từ chi phí', 'ออกใบเสร็จเงินสด·หลักฐานค่าใช้จ่าย', 'Kuitansi tunai / bukti pengeluaran', '可開現金收據·支出證明', 'Reçu espèces / justificatif de dépense', 'إيصال نقدي / إثبات مصروف', 'नकद रसीद / व्यय प्रमाण'],
    payTax: ['세금계산서 발행 요청', 'Request tax invoice', '申请开具发票', '税金計算書の発行依頼', 'Запрос счёта-фактуры', 'Solicitar factura fiscal', 'Yêu cầu xuất hóa đơn thuế', 'ขอออกใบกำกับภาษี', 'Minta faktur pajak', '申請開立發票', 'Demande de facture fiscale', 'طلب فاتورة ضريبية', 'टैक्स इनवॉइस अनुरोध'],
    payTaxSub: ['기업·단체 B2E/사업자용 — 사업자번호 · 상호 · 이메일', 'Companies & groups B2E/business — business no. · company · email', '企业·团体B2E/营业者用 — 执照号·商号·邮箱', '企業・団体B2E/事業者向け — 番号・商号・メール', 'Компании и группы B2E/бизнес — ИНН · название · email', 'Empresas y grupos B2E/negocio — n.º · razón social · email', 'Doanh nghiệp·đoàn thể B2E — MST · tên · email', 'องค์กร·กลุ่ม B2E — เลขทะเบียน·ชื่อ·อีเมล', 'Perusahaan & grup B2E — nomor · nama · email', '企業·團體B2E/營業人 — 統編·公司名·信箱', 'Entreprises & groupes B2E — n° · raison sociale · e-mail', 'شركات ومجموعات B2E — رقم · اسم · بريد', 'कंपनी·समूह B2E — नंबर · नाम · ईमेल'],
    payVoucher: ['멤버스 여행 바우처', 'MEMBERS Travel Voucher', 'MEMBERS 旅行代金券', 'MEMBERS 旅行バウチャー', 'Туристический ваучер MEMBERS', 'Bono de viaje MEMBERS', 'Phiếu quà tặng du lịch MEMBERS', 'บัตรกำนัลท่องเที่ยว MEMBERS', 'Voucher Perjalanan MEMBERS', 'MEMBERS 旅遊禮券', 'Bon voyage MEMBERS', 'قسيمة سفر MEMBERS', 'MEMBERS यात्रा वाउचर'],
    payVoucherSub: ['연동 예정', 'Coming soon', '即将接入', '連携予定', 'Скоро будет подключено', 'Próximamente', 'Sắp kết nối', 'เร็ว ๆ นี้', 'Segera terhubung', '即將串接', 'Bientôt disponible', 'قريباً', 'जल्द उपलब्ध'],
    paySoon: ['준비 중', 'Preparing', '准备中', '準備中', 'В разработке', 'En preparación', 'Đang chuẩn bị', 'กำลังเตรียม', 'Dalam persiapan', '準備中', 'En préparation', 'قيد الإعداد', 'तैयारी में'],
    receiptLb: ['현금영수증 신청', 'Cash receipt request', '申请现金收据', '現金領収書の申請', 'Запрос кассового чека', 'Solicitud de recibo', 'Yêu cầu biên lai tiền mặt', 'ขอใบเสร็จเงินสด', 'Permintaan kuitansi tunai', '申請現金收據', 'Demande de reçu espèces', 'طلب إيصال نقدي', 'नकद रसीद अनुरोध'],
    receiptNone: ['미신청', 'Not requested', '不申请', '申請しない', 'Не требуется', 'No solicitado', 'Không yêu cầu', 'ไม่ขอ', 'Tidak diminta', '不申請', 'Non demandé', 'بدون طلب', 'अनुरोध नहीं'],
    receiptPhone: ['소득공제 (휴대폰)', 'Income deduction (mobile)', '所得税扣除（手机号）', '所得控除（携帯）', 'Вычет (телефон)', 'Deducción (móvil)', 'Giảm trừ thuế (điện thoại)', 'ลดหย่อนภาษี (มือถือ)', 'Pengurangan pajak (ponsel)', '所得稅扣除（手機）', 'Déduction fiscale (mobile)', 'خصم ضريبي (جوال)', 'कर कटौती (मोबाइल)'],
    receiptBiz: ['지출증빙 (사업자번호)', 'Expense proof (business no.)', '支出凭证（执照号）', '経費証明（事業者番号）', 'Подтверждение расходов (ИНН)', 'Comprobante de gasto (n.º empresa)', 'Chứng từ chi phí (MST)', 'หลักฐานค่าใช้จ่าย (เลขทะเบียน)', 'Bukti pengeluaran (nomor usaha)', '支出證明（統編）', 'Justificatif de dépense (n° entreprise)', 'إثبات مصروف (الرقم الضريبي)', 'व्यय प्रमाण (व्यवसाय नंबर)'],
    receiptNoPh: ['휴대폰번호 또는 사업자번호', 'Mobile phone or business number', '手机号或执照号', '携帯番号または事業者番号', 'Телефон или ИНН', 'Teléfono móvil o n.º de empresa', 'Số điện thoại hoặc mã số thuế', 'เบอร์โทรหรือเลขทะเบียนธุรกิจ', 'Nomor ponsel atau nomor usaha', '手機號碼或統編', 'Téléphone ou n° entreprise', 'رقم الجوال أو الرقم الضريبي', 'मोबाइल नंबर या व्यवसाय नंबर'],
    taxInfo: ['세금계산서 정보', 'Tax invoice details', '发票信息', '税金計算書情報', 'Данные для счёта-фактуры', 'Datos de la factura fiscal', 'Thông tin hóa đơn thuế', 'ข้อมูลใบกำกับภาษี', 'Informasi faktur pajak', '發票資訊', 'Informations de facture fiscale', 'بيانات الفاتورة الضريبية', 'टैक्स इनवॉइस विवरण'],
    taxBizPh: ['사업자번호 (10자리)', 'Business number (10 digits)', '执照号（10位）', '事業者番号（10桁）', 'Номер бизнеса (10 цифр)', 'N.º de empresa (10 dígitos)', 'Mã số thuế (10 số)', 'เลขทะเบียนธุรกิจ (10 หลัก)', 'Nomor usaha (10 digit)', '統編（10碼）', 'N° entreprise (10 chiffres)', 'الرقم الضريبي (10 أرقام)', 'व्यवसाय नंबर (10 अंक)'],
    taxNamePh: ['상호 (법인명)', 'Company name', '商号（法人名）', '商号（法人名）', 'Название компании', 'Razón social', 'Tên công ty', 'ชื่อบริษัท (นิติบุคคล)', 'Nama perusahaan', '公司名稱（法人）', 'Raison sociale', 'اسم المنشأة (الشركة)', 'कंपनी का नाम'],
    taxEmailPh: ['세금계산서 받을 이메일', 'Email for tax invoice', '接收发票的邮箱', '税金計算書を受け取るメール', 'Email для счёта-фактуры', 'Email para la factura fiscal', 'Email nhận hóa đơn thuế', 'อีเมลรับใบกำกับภาษี', 'Email penerima faktur pajak', '接收發票的信箱', 'E-mail pour la facture fiscale', 'البريد الإلكتروني للفاتورة الضريبية', 'टैक्स इनवॉइस हेतु ईमेल'],
    payNote: ['결제는 접수 후 담당자 확인을 거쳐 확정되며, 토스 PG 심사 승인 후 자동 결제로 전환됩니다.', 'Payment is confirmed after our staff review. Once Toss PG review is approved, payment will switch to automatic checkout.', '付款在接单并经负责人确认后确定；Toss PG审核通过后转为自动支付。', 'お支払いは受付後、担当者の確認を経て確定します。Toss PG審査承認後、自動決済に切り替わります。', 'Оплата подтверждается после проверки менеджером. После одобрения Toss PG перейдёт на автосписание.', 'El pago se confirma tras la revisión de nuestro equipo. Tras aprobar Toss PG pasará a pago automático.', 'Thanh toán được xác nhận sau khi nhân viên kiểm tra. Sau khi Toss PG được duyệt sẽ chuyển sang thanh toán tự động.', 'การชำระเงินยืนยันหลังเจ้าหน้าที่ตรวจสอบ เมื่ออนุมัติ Toss PG จะเปลี่ยนเป็นการชำระอัตโนมัติ', 'Pembayaran dikonfirmasi setelah ditinjau staf. Setelah persetujuan Toss PG beralih ke pembayaran otomatis.', '付款在接單並經專員確認後確定；Toss PG審核通過後轉為自動付款。', 'Le paiement est confirmé après vérification. Après validation Toss PG, passage au paiement automatique.', 'يتم تأكيد الدفع بعد مراجعة فريقنا. بعد اعتماد Toss PG يتحول إلى دفع تلقائي.', 'भुगतान स्टाफ़ समीक्षा के बाद पुष्टि होता है। Toss PG मंजूरी के बाद स्वतः भुगतान हो जाएगा।'],
    fxNote: ['해외·외화 연동 상품은 적용 환율 기준 및 유류할증료·택스 변동 가능', 'For overseas / foreign-currency products, the applicable exchange rate, fuel surcharges and taxes may vary.', '海外·外币联动商品适用汇率基准，燃油附加费·税费可能变动。', '海外・外貨連動商品は適用為替基準および燃油サーチャージ・税が変動する場合があります。', 'Для зарубежных продуктов курс, топливные сборы и налоги могут меняться.', 'En productos internacionales, el tipo de cambio, recargos de combustible e impuestos pueden variar.', 'Sản phẩm quốc tế có thể thay đổi theo tỷ giá, phụ phí nhiên liệu và thuế.', 'สินค้าต่างประเทศอาจเปลี่ยนแปลงตามอัตราแลกเปลี่ยน ค่าน้ำมัน·ภาษี', 'Produk luar negeri dapat berubah sesuai kurs, biaya bahan bakar & pajak.', '海外·外幣聯動商品適用匯率基準，燃油附加費·稅費可能變動。', 'Produits internationaux : taux de change, surcharges carburant et taxes peuvent varier.', 'المنتجات الخارجية: سعر الصرف ورسوم الوقود والضرائب قد تتغير.', 'विदेशी उत्पादों में विनिमय दर, ईंधन अधिभार व कर बदल सकते हैं।'],
    agreeLb: ['[필수] 개인정보 수집·이용에 동의합니다', '[Required] I agree to the collection and use of personal information', '[必填] 我同意收集·使用个人信息', '[必須] 個人情報の収集・利用に同意します', '[Обязательно] Согласен на сбор и использование персональных данных', '[Obligatorio] Acepto la recogida y uso de datos personales', '[Bắt buộc] Tôi đồng ý thu thập·sử dụng thông tin cá nhân', '[จำเป็น] ยินยอมให้เก็บ·ใช้ข้อมูลส่วนบุคคล', '[Wajib] Saya setuju pengumpulan & penggunaan data pribadi', '[必填] 我同意蒐集·使用個人資料', "[Obligatoire] J'accepte la collecte et l'utilisation de mes données personnelles", '[إلزامي] أوافق على جمع واستخدام المعلومات الشخصية', '[आवश्यक] मैं व्यक्तिगत जानकारी के संग्रह·उपयोग से सहमत हूँ'],
    privacyLink: ['개인정보처리방침 보기 →', 'View Privacy Policy →', '查看隐私政策 →', 'プライバシーポリシーを見る →', 'Политика конфиденциальности →', 'Ver Política de privacidad →', 'Xem chính sách quyền riêng tư →', 'ดูนโยบายความเป็นส่วนตัว →', 'Lihat Kebijakan Privasi →', '查看隱私權政策 →', 'Voir la politique de confidentialité →', 'عرض سياسة الخصوصية →', 'गोपनीयता नीति देखें →'],
    needAgree: ['개인정보 수집·이용 동의를 확인해 주세요.', 'Please agree to the collection and use of personal information.', '请确认同意收集·使用个人信息。', '個人情報の収集・利用への同意をご確認ください。', 'Подтвердите согласие на сбор и использование персональных данных.', 'Confirma tu consentimiento para la recogida y uso de datos personales.', 'Vui lòng đồng ý thu thập & sử dụng thông tin cá nhân.', 'กรุณายินยอมให้เก็บ·ใช้ข้อมูลส่วนบุคคล', 'Mohon setujui pengumpulan & penggunaan data pribadi.', '請確認同意蒐集·使用個人資料。', "Veuillez accepter la collecte et l'utilisation de vos données personnelles.", 'يرجى الموافقة على جمع واستخدام المعلومات الشخصية.', 'कृपया व्यक्तिगत जानकारी के संग्रह·उपयोग से सहमति दें।'],
    needReceiptNo: ['휴대폰번호 또는 사업자번호를 입력해 주세요.', 'Please enter the mobile phone or business number.', '请输入手机号或执照号。', '携帯番号または事業者番号を入力してください。', 'Введите телефон или ИНН.', 'Introduce el teléfono móvil o n.º de empresa.', 'Vui lòng nhập số điện thoại hoặc mã số thuế.', 'กรุณากรอกเบอร์โทรหรือเลขทะเบียนธุรกิจ', 'Masukkan nomor ponsel atau nomor usaha.', '請輸入手機號碼或統編。', "Veuillez saisir le téléphone ou le n° d'entreprise.", 'يرجى إدخال رقم الجوال أو الرقم الضريبي.', 'कृपया मोबाइल नंबर या व्यवसाय नंबर दर्ज करें।'],
    needTaxBiz: ['사업자번호를 입력해 주세요.', 'Please enter the business number.', '请输入执照号。', '事業者番号を入力してください。', 'Введите номер бизнеса.', 'Introduce el n.º de empresa.', 'Vui lòng nhập mã số thuế.', 'กรุณากรอกเลขทะเบียนธุรกิจ', 'Masukkan nomor usaha.', '請輸入統編。', "Veuillez saisir le n° d'entreprise.", 'يرجى إدخال الرقم الضريبي.', 'कृपया व्यवसाय नंबर दर्ज करें।'],
    needTaxName: ['상호를 입력해 주세요.', 'Please enter the company name.', '请输入商号。', '商号を入力してください。', 'Введите название компании.', 'Introduce la razón social.', 'Vui lòng nhập tên công ty.', 'กรุณากรอกชื่อบริษัท', 'Masukkan nama perusahaan.', '請輸入公司名稱。', 'Veuillez saisir la raison sociale.', 'يرجى إدخال اسم المنشأة.', 'कृपया कंपनी का नाम दर्ज करें।'],
    needTaxEmail: ['세금계산서 받을 이메일을 확인해 주세요.', 'Please check the email for the tax invoice.', '请确认接收发票的邮箱。', '税金計算書を受け取るメールをご確認ください。', 'Проверьте email для счёта-фактуры.', 'Revisa el email para la factura fiscal.', 'Vui lòng kiểm tra email nhận hóa đơn thuế.', 'กรุณาตรวจสอบอีเมลรับใบกำกับภาษี', 'Periksa email penerima faktur pajak.', '請確認接收發票的信箱。', "Veuillez vérifier l'e-mail pour la facture fiscale.", 'يرجى التحقق من البريد الإلكتروني للفاتورة الضريبية.', 'कृपया टैक्स इनवॉइस हेतु ईमेल जाँचें।'],
    /* 🛡️ 2026-12-25 — 접수 실패를 숨김없이 알리고 다시 시도하게 합니다 */
    sending: ['전송 중…', 'Sending…', '发送中…', '送信中…', 'Отправка…', 'Enviando…', 'Đang gửi…', 'กำลังส่ง…', 'Mengirim…', '傳送中…', 'Envoi…', 'جارٍ الإرسال…', 'भेजा जा रहा है…'],
    sendFailT: ['접수하지 못했습니다', 'We could not send your request', '未能提交', '送信できませんでした', 'Не удалось отправить', 'No se pudo enviar', 'Không gửi được yêu cầu', 'ส่งคำขอไม่สำเร็จ', 'Gagal mengirim', '未能傳送', 'Envoi impossible', 'تعذّر الإرسال', 'अनुरोध नहीं भेजा जा सका'],
    sendFailB: ['통신 오류로 서버에 저장되지 않았습니다. 장바구니와 입력하신 내용은 그대로 남아 있으니 잠시 후 다시 시도해 주세요.', 'A network error stopped your request from reaching our server. Your basket and details are still here — please try again in a moment.', '网络错误，未能保存到服务器。购物车和填写的内容仍然保留，请稍后重试。', '通信エラーでサーバーに保存されませんでした。バスケットと入力内容はそのままです。しばらくしてからもう一度お試しください。', 'Ошибка сети — заявка не сохранена на сервере. Корзина и введённые данные остались. Попробуйте ещё раз чуть позже.', 'Error de red: no se guardó en el servidor. Tu cesta y tus datos siguen ahí; inténtalo de nuevo en unos momentos.', 'Lỗi mạng nên chưa lưu được lên máy chủ. Giỏ và thông tin bạn nhập vẫn còn — vui lòng thử lại sau giây lát.', 'เครือข่ายขัดข้องจึงยังบันทึกที่เซิร์ฟเวอร์ไม่ได้ ตะกร้าและข้อมูลยังอยู่ครบ โปรดลองอีกครั้งในภายหลัง', 'Kesalahan jaringan membuat permintaan belum tersimpan di server. Keranjang dan data Anda masih ada — coba lagi sebentar lagi.', '網路錯誤，未能儲存到伺服器。購物車和填寫的內容仍然保留，請稍後重試。', "Erreur réseau : la demande n'a pas été enregistrée sur le serveur. Panier et saisie conservés — réessayez dans un instant.", 'خطأ في الشبكة فلم يُحفظ الطلب على الخادم. سلتك وبياناتك ما زالت هنا — أعد المحاولة بعد قليل.', 'नेटवर्क गड़बड़ी से सर्वर पर सहेजा नहीं जा सका। बास्केट और भरी जानकारी वैसी ही है — कुछ पल बाद फिर कोशिश करें।'],
    sendFailC: ['계속 문제가 있으면 070-7547-5947 · memberstour@kakao.com 으로 연락해 주세요.', 'If it keeps failing, call 070-7547-5947 or email memberstour@kakao.com.', '如持续失败，请致电 070-7547-5947 或发邮件至 memberstour@kakao.com。', '解決しない場合は 070-7547-5947 または memberstour@kakao.com までご連絡ください。', 'Если не получается, позвоните 070-7547-5947 или напишите на memberstour@kakao.com.', 'Si sigue fallando, llama al 070-7547-5947 o escribe a memberstour@kakao.com.', 'Nếu vẫn lỗi, hãy gọi 070-7547-5947 hoặc email memberstour@kakao.com.', 'หากยังไม่สำเร็จ โทร 070-7547-5947 หรืออีเมล memberstour@kakao.com', 'Jika terus gagal, hubungi 070-7547-5947 atau email memberstour@kakao.com.', '如持續失敗，請致電 070-7547-5947 或寄信至 memberstour@kakao.com。', 'Si le problème persiste : 070-7547-5947 ou memberstour@kakao.com.', 'إن استمرت المشكلة: اتصل بـ 070-7547-5947 أو راسل memberstour@kakao.com.', 'बार-बार समस्या हो तो 070-7547-5947 पर कॉल करें या memberstour@kakao.com पर लिखें।']
  };
  var LANG = 'ko';
  function pickLang() {
    var own = '';
    try { own = localStorage.getItem('mta_mybook_lang_v1') || ''; } catch (e) { own = ''; }
    if (own && LANGS.indexOf(own) >= 0) return own;
    var l = '';
    try { l = localStorage.getItem(IS_MM ? 'mm_lang' : 'mta_lang') || ''; } catch (e) { /* private */ }
    if (!l) l = document.documentElement.getAttribute('lang') || 'ko';
    l = String(l).replace('_', '-');
    if (/^zh-(tw|hant)/i.test(l)) return 'zh-TW';
    if (/^zh/i.test(l)) return 'zh';
    var base = l.split('-')[0].toLowerCase();
    return LANGS.indexOf(base) >= 0 ? base : 'ko';
  }
  LANG = pickLang();
  function T(k) {
    var row = STR[k];
    if (!row) return k;
    var i = LANGS.indexOf(LANG);
    return row[i < 0 ? 1 : i] || row[1];
  }
  function setLang(l) {
    if (LANGS.indexOf(l) < 0) return;
    LANG = l;
    try { localStorage.setItem('mta_mybook_lang_v1', l); } catch (e) { /* ignore */ }
    render();
  }

  /* --------------------------------------------------------------- utils */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }
  function money(n) {
    n = Math.round(Number(n) || 0);
    return n.toLocaleString('ko-KR');
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function nowISO() { return new Date().toISOString(); }
  function dayCode() {
    var d = new Date();
    return String(d.getFullYear()).slice(2) + pad(d.getMonth() + 1) + pad(d.getDate());
  }
  function rand4() {
    var s = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', r = '';
    for (var i = 0; i < 4; i++) r += s.charAt(Math.floor(Math.random() * s.length));
    return r;
  }
  function lsGet(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  function toast(msg) {
    var el = document.getElementById('mbkToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('on');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove('on'); }, 2400);
  }
  function copyText(txt) {
    var done = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).catch(function () {});
        done = true;
      }
    } catch (e) { /* fall through */ }
    if (!done) {
      try {
        var ta = document.createElement('textarea');
        ta.value = txt;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      } catch (e2) { /* ignore */ }
    }
    return true;
  }
  function sbReq(method, path, body, prefer) {
    var hd = {
      'apikey': SB.key, 'Authorization': 'Bearer ' + SB.key,
      'Content-Type': 'application/json', 'Prefer': prefer || 'return=representation'
    };
    var opt = { method: method, headers: hd, cache: 'no-store' };
    if (body !== undefined) opt.body = JSON.stringify(body);
    return fetch(SB.url.replace(/\/+$/, '') + '/rest/v1/' + path, opt).then(function (res) {
      return res.text().then(function (txt) {
        var data = null;
        try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = txt; }
        if (!res.ok) {
          var err = new Error('sb ' + res.status);
          err.status = res.status; err.data = data;
          throw err;
        }
        return data;
      });
    });
  }

  /* --------------------------------------------------------------- store */
  var K = { cart: 'mta_mybook_v1', hist: 'mta_mybook_hist_v1', who: 'mta_mybook_who_v1' };
  var S = { cart: [], hist: [], who: {}, busy: false, view: 'cart', code: '', talkOk: false, lastText: '', err: '', pendCode: '', pendCrid: '' };

  function load() {
    var c = lsGet(K.cart, []);
    S.cart = Array.isArray(c) ? c.filter(function (x) { return x && x.id; }) : [];
    var h = lsGet(K.hist, []);
    S.hist = Array.isArray(h) ? h : [];
    S.who = lsGet(K.who, {}) || {};
    /* 로그인한 회원이면 이름·연락처가 비어 있을 때만 자동으로 채웁니다 (2026-12-16) */
    try {
      var ap = (window.MTA_ACCOUNT && window.MTA_ACCOUNT.profile) ? window.MTA_ACCOUNT.profile() : null;
      if (ap) {
        if (!S.who.name && ap.name) S.who.name = ap.name;
        if (!S.who.phone && ap.phone) S.who.phone = ap.phone;
        if (!S.who.email && ap.email) S.who.email = ap.email;
      }
    } catch (e) { /* ignore */ }
  }
  /* 로그인·회원 정보가 바뀌면 예약서 칸을 다시 채웁니다 */
  function refreshWho() {
    try {
      var ap = (window.MTA_ACCOUNT && window.MTA_ACCOUNT.profile) ? window.MTA_ACCOUNT.profile() : null;
      if (ap) {
        if (!S.who.name && ap.name) S.who.name = ap.name;
        if (!S.who.phone && ap.phone) S.who.phone = ap.phone;
      }
      saveWho();
      var n = document.getElementById('mbkName'), p = document.getElementById('mbkPhone'), em = document.getElementById('mbkEmail');
      if (n && !n.value && S.who.name) n.value = S.who.name;
      if (p && !p.value && S.who.phone) p.value = S.who.phone;
      if (em && !em.value && S.who.email) em.value = S.who.email;
    } catch (e) { /* ignore */ }
  }
  /* 회원 탈퇴 — 계정이 지워지면 예약서에 남은 이름·연락처도 같이 지웁니다 (2026-12-16, Apple 5.1.1(v)) */
  function clearWho() {
    S.who = {};
    try { localStorage.removeItem(K.who); } catch (e) { /* ignore */ }
    var n = document.getElementById('mbkName'), p = document.getElementById('mbkPhone'), em = document.getElementById('mbkEmail');
    if (n) n.value = '';
    if (p) p.value = '';
    if (em) em.value = '';
  }
  document.addEventListener('mta:account', function (e) {
    var d = e && e.detail;
    if (d && d.deleted) clearWho();
  });
  function saveCart() { lsSet(K.cart, S.cart); }
  function saveHist() { lsSet(K.hist, S.hist.slice(0, 40)); }
  function saveWho() { lsSet(K.who, S.who); }

  function count() { return S.cart.length; }
  function badge() {
    var n = count();
    var els = document.querySelectorAll('[data-mbk-badge]');
    for (var i = 0; i < els.length; i++) {
      els[i].textContent = n ? String(n) : '';
      els[i].setAttribute('data-n', String(n));
      els[i].style.display = n ? '' : 'none';
    }
    var head = document.getElementById('mbkFabN');
    if (head) { head.textContent = n ? String(n) : ''; head.style.display = n ? '' : 'none'; }
  }

  function add(it, silent) {
    if (!it || !it.cat || !it.title) return false;
    var id = it.id || (it.cat + ':' + (it.code || it.title) + (it.sub ? ':' + it.sub : ''));
    it.id = id;
    it.site = SITE;
    it.at = it.at || nowISO();
    if (it.price != null) it.price = Number(it.price) || 0;
    var hit = null;
    for (var i = 0; i < S.cart.length; i++) if (S.cart[i].id === id) hit = S.cart[i];
    if (hit) { hit.qty = (Number(hit.qty) || 1) + (Number(it.qty) || 1); }
    else S.cart.push(it);
    saveCart();
    badge();
    render();
    if (!silent) toast(T('added'));
    return true;
  }
  function remove(id) {
    S.cart = S.cart.filter(function (x) { return x.id !== id; });
    saveCart(); badge(); render();
  }
  function clearAll() {
    S.cart = []; saveCart(); badge(); render();
  }

  /* --------------------------------------------------------- text building */
  function catLabel(c) {
    return c === 'flight' ? T('catFlight') : c === 'hotel' ? T('catHotel') : c === 'food' ? T('catFood')
      : c === 'living' ? T('catLiving') : c === 'ground' ? T('catGround') : T('catTour');
  }
  function priceLine(it) {
    var q = Number(it.qty) || 1, p = Number(it.price) || 0;
    if (!p) return T('priceTbd');
    return money(p * q) + '원';
  }
  function itemMeta(it) {
    var parts = [];
    if (it.sub) parts.push(it.sub);
    if (it.pax) parts.push(T('pax') + ' ' + it.pax);
    if ((Number(it.qty) || 1) > 1) parts.push(T('qty') + ' ' + it.qty);
    if (it.date) parts.push(it.date);
    return parts.join(' · ');
  }
  /* ?agent=AGT-XXXXXX 로 들어온 손님 — 이 기기에 저장된 판매사·기업 코드 (2026-12-16 · 2026-12-20 CORP- 추가)
     화이트라벨(/amen/ · /corp/)에서 저장된 agency 코드는 그 주소 안에서만 유효 — 일반 주소(/)로 돌아오면 지우고 무시합니다. */
  function agentCode() {
    if (window.MTA_NOTIFY && typeof window.MTA_NOTIFY.agent === 'function') return window.MTA_NOTIFY.agent();
    try {
      var v = JSON.parse(localStorage.getItem('mta_agent_v1') || 'null');
      if (!v || !/^(?:AGT|CORP)-[A-Z0-9]{4,10}$/.test(String(v.code || '').toUpperCase())) return '';
      if (v.agency) {
        var here = (/^\/([A-Za-z0-9_-]+)\//.exec(String(location.pathname || '')) || [])[1] || '';
        if (String(v.agency).toLowerCase() !== here.toLowerCase()) {
          try { localStorage.removeItem('mta_agent_v1'); } catch (e2) { /* ignore */ }
          return '';
        }
      }
      return String(v.code).toUpperCase();
    } catch (e) { return ''; }
  }
  function summaryText(code, who, extra) {
    var lines = [];
    lines.push('[' + (IS_MM ? '맨투맨코리아' : '멤버스투어') + ' · ' + T('myBook') + '] ' + code);
    if (who.name || who.phone) lines.push(who.name + (who.phone ? ' · ' + who.phone : ''));
    if (who.email) lines.push(T('email') + ': ' + who.email);
    if (who.date) lines.push(T('date') + ': ' + who.date);
    lines.push('');
    S.cart.forEach(function (it, i) {
      lines.push((i + 1) + '. [' + catLabel(it.cat) + '] ' + it.title + (it.sub ? ' — ' + it.sub : ''));
      var meta = [];
      if (it.pax) meta.push(T('pax') + ' ' + it.pax);
      if ((Number(it.qty) || 1) > 1) meta.push(T('qty') + ' ' + it.qty);
      meta.push(priceLine(it));
      lines.push('   ' + meta.join(' · '));
    });
    var sum = total();
    if (sum > 0) lines.push('', T('total') + ': ' + money(sum) + '원');
    if (who.memo) lines.push('', T('memo') + ': ' + who.memo);
    if (extra) {
      if (extra.payLine) lines.push('', extra.payLine);
      if (extra.receiptLine) lines.push(extra.receiptLine);
      if (extra.agreeLine) lines.push(extra.agreeLine);
      if (extra.snapLine) lines.push(extra.snapLine);
      if (extra.fxLine) lines.push(extra.fxLine);
    }
    var ag = agentCode();
    if (ag) lines.push('', (/^CORP-/.test(ag) ? '기업 코드: ' : '판매사 코드: ') + ag + ' https://mantomankorea.com/?agent=' + ag);
    lines.push('', TEL + ' · ' + MAIL + ' · KakaoTalk ' + KAKAO);
    return lines.join('\n');
  }
  function total() {
    var n = 0;
    S.cart.forEach(function (it) { n += (Number(it.price) || 0) * (Number(it.qty) || 1); });
    return n;
  }
  /* 장바구니에 해외·외화 연동 상품(항공·호텔·해외 투어)이 하나라도 있으면 환율·유류세 안내를 붙입니다 (2026-12-25 Phase ②) */
  function cartHasOverseas() {
    for (var i = 0; i < S.cart.length; i++) {
      var it = S.cart[i];
      if (it.cat === 'flight' || it.cat === 'hotel') return true;
      if (/^MTA-OB/i.test(String(it.code || ''))) return true;
      var s = String((it.title || '') + ' ' + (it.sub || ''));
      if (/해외|일본|중국|베트남|태국|대만|홍콩|유럽|미국|미주|대양주|호주|괌|하와이|러시아|아프리카|크루즈|오사카|도쿄|교토|후쿠오카|다낭|하노이|방콕|파리|뉴욕|시드니|상하이|베이징|타이베이|오키나와|삿포로|Osaka|Tokyo|Kyoto|Fukuoka|Kyushu|Nara|Okinawa|Sapporo|Hokkaido|Da Nang|Hanoi|Bangkok|Chiang|Phuket|Paris|Prague|Rome|London|Barcelona|New York|Hawaii|Guam|Saipan|Sydney|Melbourne|Beijing|Shanghai|Taipei|Hong Kong|Taiwan|Japan|China|Vietnam|Thailand|Europe|America|Uzbek|Almaty|Africa|Cruise/i.test(s)) return true;
    }
    return false;
  }
  /* 💳 결제 예정 수단 — 계좌이체/현금(현금영수증) · 세금계산서 입력칸을 골라 보여 줍니다 */
  function syncPay() {
    var form = document.getElementById('mbkForm');
    if (!form) return;
    var sel = form.querySelector('input[name="mbkPayMethod"]:checked');
    var v = sel ? sel.value : 'card';
    var rb = document.getElementById('mbkReceiptBox'), tb = document.getElementById('mbkTaxBox');
    if (rb) rb.hidden = (v !== 'bank');
    if (tb) tb.hidden = (v !== 'tax');
    var los = form.querySelectorAll('.mbk-po');
    for (var i = 0; i < los.length; i++) {
      var inp = los[i].querySelector('input');
      if (inp) los[i].classList.toggle('on', !!inp.checked);
    }
    var rs = document.getElementById('mbkReceipt'), rn = document.getElementById('mbkReceiptNo');
    if (rs && rn) rn.hidden = !rs.value;
  }
  function payBoxHTML() {
    return '<div class="mbk-pay" id="mbkPay">' +
      '<div class="mbk-pay-h">' + esc(T('payTitle')) + '</div>' +
      '<label class="mbk-po on"><input type="radio" name="mbkPayMethod" value="card" checked><span><b>' + esc(T('payCard')) + '</b><small>' + esc(T('payCardSub')) + '</small></span></label>' +
      '<label class="mbk-po"><input type="radio" name="mbkPayMethod" value="bank"><span><b>' + esc(T('payBank')) + '</b><small>' + esc(T('payBankSub')) + '</small></span></label>' +
      '<div class="mbk-paysub" id="mbkReceiptBox" hidden>' +
        '<label><span>' + esc(T('receiptLb')) + '</span><select id="mbkReceipt"><option value="">' + esc(T('receiptNone')) + '</option><option value="phone">' + esc(T('receiptPhone')) + '</option><option value="biz">' + esc(T('receiptBiz')) + '</option></select></label>' +
        '<input id="mbkReceiptNo" maxlength="20" inputmode="numeric" placeholder="' + esc(T('receiptNoPh')) + '" hidden>' +
      '</div>' +
      '<label class="mbk-po"><input type="radio" name="mbkPayMethod" value="tax"><span><b>' + esc(T('payTax')) + '</b><small>' + esc(T('payTaxSub')) + '</small></span></label>' +
      '<div class="mbk-paysub" id="mbkTaxBox" hidden>' +
        '<div class="mbk-pay-lb">' + esc(T('taxInfo')) + '</div>' +
        '<input id="mbkTaxBiz" maxlength="12" inputmode="numeric" placeholder="' + esc(T('taxBizPh')) + '">' +
        '<input id="mbkTaxName" maxlength="60" placeholder="' + esc(T('taxNamePh')) + '">' +
        '<input id="mbkTaxEmail" type="email" maxlength="80" placeholder="' + esc(T('taxEmailPh')) + '">' +
      '</div>' +
      '<div class="mbk-po off" aria-disabled="true"><span><b>' + esc(T('payVoucher')) + '</b><small>' + esc(T('payVoucherSub')) + '</small></span><em class="mbk-badge">' + esc(T('paySoon')) + '</em></div>' +
      '<p class="mbk-pay-note">' + esc(T('payNote')) + '</p>' +
      '</div>' +
      '<label class="mbk-agree"><input type="checkbox" id="mbkAgree" name="mbk_agree"><span><b>' + esc(T('agreeLb')) + '</b><a href="/privacy.html" target="_blank" rel="noopener">' + esc(T('privacyLink')) + '</a></span></label>';
  }

  /* ------------------------------------------------------------- Mtalk 전달 */
  function talkRoomCode(code) { return code; }
  function ensureTalkRoom(code, who) {
    var rc = talkRoomCode(code);
    var title = T('myBook') + ' ' + code + (who.name ? ' · ' + who.name : '');
    return sbReq('GET', 'talk_rooms?select=*&room_code=eq.' + encodeURIComponent(rc) + '&limit=1')
      .then(function (rows) {
        if (Array.isArray(rows) && rows[0]) return rows[0];
        return sbReq('POST', 'talk_rooms', {
          site: SITE, room_code: rc, title: title, room_type: 'oneone',
          mask_contact: false, created_by: who.name || ''
        }).then(function (made) { return Array.isArray(made) && made[0] ? made[0] : null; });
      });
  }
  function postTalk(roomId, body, role, name, lang) {
    return sbReq('POST', 'talk_messages', {
      room_id: roomId,
      sender_name: name || '지니 AI',
      sender_role: role || 'ai',
      sender_lang: lang || 'ko',
      body: body,
      body_translated: null,
      attachment_json: null
    });
  }
  function deliverToTalk(code, who, text) {
    return ensureTalkRoom(code, who).then(function (room) {
      if (!room || !room.id) throw new Error('no room');
      var greet = (LANG === 'ko' ? '예약 요청이 접수되었습니다. 아래 내용으로 담당자에게 전달했습니다.\n\n'
        : 'Your request has been received. We have passed it to our team.\n\n') + text + '\n\n' + T('talkLine');
      return postTalk(room.id, greet, 'ai', '지니 AI', 'ko').then(function () {
        return postTalk(room.id, String(who.name || '') + ' · ' + String(who.phone || ''), 'guest', who.name || 'Guest', LANG)
          .catch(function () { return null; }).then(function () { return room; });
      });
    });
  }

  /* --------------------------------------------------------------- submit */
  function submit() {
    if (S.busy) return;
    var nameEl = document.getElementById('mbkName');
    var phoneEl = document.getElementById('mbkPhone');
    var emailEl = document.getElementById('mbkEmail');
    var dateEl = document.getElementById('mbkDate');
    var memoEl = document.getElementById('mbkMemo');
    var who = {
      name: String((nameEl && nameEl.value) || '').trim(),
      phone: String((phoneEl && phoneEl.value) || '').trim(),
      email: String((emailEl && emailEl.value) || '').trim(),
      date: String((dateEl && dateEl.value) || '').trim(),
      memo: String((memoEl && memoEl.value) || '').trim()
    };
    if (!who.name || !who.phone) { toast(T('needWho')); if (nameEl && !who.name) nameEl.focus(); else if (phoneEl) phoneEl.focus(); return; }
    if (who.email && !/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(who.email)) { toast(T('needEmail')); if (emailEl) emailEl.focus(); return; }
    /* [필수] 개인정보 수집·이용 동의 (2026-12-25 Phase ②) */
    var agEl = document.getElementById('mbkAgree');
    if (!agEl || !agEl.checked) { toast(T('needAgree')); if (agEl) agEl.focus(); return; }
    /* 💳 결제 예정 수단 · 증빙 (2026-12-25 Phase ②) — DB 새 열 없이도 안전하게 message 안에 구조화 */
    var paySel = document.querySelector('#mbkForm input[name="mbkPayMethod"]:checked');
    var payCode = paySel ? paySel.value : 'card';
    var payNames = { card: '신용·체크카드', bank: '계좌이체 / 현금', tax: '세금계산서 발행 요청' };
    var payLabel = payNames[payCode] || payNames.card;
    var rType = ''; var rNo = ''; var tBiz = ''; var tName = ''; var tEmail = '';
    if (payCode === 'bank') {
      var rEl = document.getElementById('mbkReceipt'); rType = rEl ? String(rEl.value || '') : '';
      var rnEl = document.getElementById('mbkReceiptNo'); rNo = rnEl ? String(rnEl.value || '').trim() : '';
      if ((rType === 'phone' || rType === 'biz') && !rNo) { toast(T('needReceiptNo')); if (rnEl) rnEl.focus(); return; }
    } else if (payCode === 'tax') {
      var tbEl = document.getElementById('mbkTaxBiz'), tnEl = document.getElementById('mbkTaxName'), teEl = document.getElementById('mbkTaxEmail');
      tBiz = tbEl ? String(tbEl.value || '').trim() : ''; tName = tnEl ? String(tnEl.value || '').trim() : ''; tEmail = teEl ? String(teEl.value || '').trim() : '';
      if (!tBiz) { toast(T('needTaxBiz')); if (tbEl) tbEl.focus(); return; }
      if (!tName) { toast(T('needTaxName')); if (tnEl) tnEl.focus(); return; }
      if (!tEmail || !/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(tEmail)) { toast(T('needTaxEmail')); if (teEl) teEl.focus(); return; }
    }
    var receiptLine = payCode === 'bank'
      ? (rType === 'phone' ? ('현금영수증 · 소득공제(휴대폰) · 번호 ' + rNo)
        : rType === 'biz' ? ('현금영수증 · 지출증빙(사업자번호) · 번호 ' + rNo)
        : '현금영수증 미신청')
      : payCode === 'tax'
        ? ('세금계산서 발행 요청 · 사업자번호 ' + tBiz + ' · 상호 ' + tName + ' · 이메일 ' + tEmail)
        : '카드 결제 예정 — 카드사 매출전표';
    var TERMS_VERSION = '2026-12-12';
    var sum = total();
    var hasFx = cartHasOverseas();
    var snapLine = '[스냅샷] 상품 ' + S.cart.length + '종 · 합계 ' + (sum > 0 ? money(sum) + '원' : '가격 미정·상담 안내') +
      ' · 약관버전 ' + TERMS_VERSION +
      ' · 환율기준 ' + (hasFx ? '적용 환율 기준(결제일 고시환율)' : '해당 없음') +
      ' · 유류세안내포함 ' + (hasFx ? '예' : '해당 없음') +
      ' · 스냅샷시각 ' + new Date().toISOString();
    if (!S.cart.length) return;
    S.who = { name: who.name, phone: who.phone, email: who.email };
    saveWho();
    /* 🛡️ 2026-12-25 — 재시도는 같은 예약번호·요청 ID (요청 본문 끝 [요청ID]) */
    var code = S.pendCode || (S.pendCode = 'MTA-' + dayCode() + '-' + rand4());
    var crid = S.pendCrid || (S.pendCrid = (function () {
      try { if (window.crypto && typeof crypto.randomUUID === 'function') return crypto.randomUUID(); } catch (eC) { }
      return 'crid-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 10);
    })());
    var text = summaryText(code, who, {
      payLine: '[결제수단] ' + payLabel + ' (' + payCode + ')',
      receiptLine: '[증빙] ' + receiptLine,
      agreeLine: '[개인정보 수집·이용 동의] 예',
      snapLine: snapLine,
      fxLine: hasFx ? ('[안내] ' + T('fxNote')) : ''
    }) + '\n[요청ID] ' + crid;
    S.busy = true;
    S.err = '';
    S.lastText = text;
    var btn = document.getElementById('mbkSubmit');
    var form = document.getElementById('mbkForm');
    var oldBox = form && form.querySelector('.mbk-fail'); if (oldBox) oldBox.hidden = true;
    if (btn) { btn.disabled = true; btn.setAttribute('aria-busy', 'true'); btn.innerHTML = '<span class="mbk-spin" aria-hidden="true"></span> ' + esc(T('sending')); }

    var payload = {
      kind: 'cart_booking', name: who.name, phone: who.phone, email: who.email || '',
      message: text, lang: LANG, status: 'new', site: IS_MM ? 'mantoman' : 'memberstour'
    };
    var ag = agentCode();
    if (ag) payload.agent_code = ag;
    var errMsg = '';
    var post = sbReq('POST', 'inquiries', payload, 'return=minimal')
      .then(function () { return true; })
      .catch(function (e1) {
        errMsg = (e1 && e1.message) || String(e1 || 'insert failed');
        /* agent_code 열이 아직 없으면(SQL 전) 코드 없이 다시 */
        if (!payload.agent_code) return false;
        delete payload.agent_code;
        return sbReq('POST', 'inquiries', payload, 'return=minimal')
          .then(function () { return true; })
          .catch(function (e2) { errMsg = (e2 && e2.message) || errMsg; return false; });
      });
    function fail() {
      S.busy = false;
      S.err = '1';
      if (btn) { btn.disabled = false; btn.removeAttribute('aria-busy'); btn.textContent = T('bulk'); }
      /* 입력값은 그대로 두고 실패 안내 + 대표 연락처를 폼 안에 보여 줍니다 (거짓 완료 화면 금지) */
      if (form) {
        var box = form.querySelector('.mbk-fail');
        if (!box) {
          box = document.createElement('div');
          box.className = 'mbk-fail'; box.setAttribute('role', 'alert');
          var sb = document.getElementById('mbkSubmit');
          if (sb && sb.parentNode === form) form.insertBefore(box, sb); else form.appendChild(box);
        }
        box.innerHTML = '<b>' + esc(T('sendFailT')) + '</b><p>' + esc(T('sendFailB')) + '</p><p>' + esc(T('sendFailC')) + '</p>';
        box.hidden = false;
        try { box.scrollIntoView({ block: 'nearest' }); } catch (eS) { }
      }
      toast(T('sendFailT'));
      try { if (window.MM_LOG_ERROR) window.MM_LOG_ERROR('cart_booking_submit_fail', { message: errMsg || 'inquiries.insert failed', client_request_id: crid, code: code, site: SITE }); } catch (eL) { }
    }
    function finish(saved) {
      if (!saved) { fail(); return; }
      /* 🔔 실예약 알림 — 고객 이메일·문자, 지역 파트너, 판매사·기업, 본사 (실패해도 예약 화면에는 영향 없음) */
      if (window.MTA_NOTIFY) {
        try { window.MTA_NOTIFY.send('inquiry', payload, { code: code, ref: code, agent_code: ag || '' }); } catch (e) { /* ignore */ }
      }
      deliverToTalk(code, who, text).catch(function () { return null; }).then(function () {
        var hist = {
          code: code, at: nowISO(), n: S.cart.length, total: total(),
          names: S.cart.map(function (x) { return x.title; }).slice(0, 6),
          status: T('statusNew'), text: text, site: SITE
        };
        S.hist.unshift(hist); saveHist();
        S.cart = []; saveCart(); badge();
        S.code = code; S.view = 'done'; S.busy = false; S.err = ''; S.pendCode = ''; S.pendCrid = '';
        render();
      });
    }
    post.then(function (saved) {
      /* 같은 요청 ID 가 이미 저장되어 있음(23505)이라 거절돼도 앞선 시도가 저장된 것 */
      if (!saved && /23505|duplicate key|client_request_id/i.test(errMsg)) saved = true;
      finish(saved);
    }).catch(function () { fail(); });
  }

  /* ----------------------------------------------------------------- render */
  function agentLine() {
    var ag = agentCode();
    if (!ag) return '';
    /* 2026-12-28 — 체험용 기업(CORP-DEMO)은 내부 코드를 숨기고 「체험용 미리보기」로 표기 */
    if (/^CORP-DEMO$/i.test(ag)) {
      return '<div class="mbk-agent" style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;background:#F5FAF9;border:1px solid #DDF0EC;border-radius:11px;padding:8px 10px;margin:0 0 8px;font-size:11.5px;font-weight:800;color:#0D6E6B">🔗 ' +
        (LANG === 'ko' ? '체험용 미리보기' : 'Preview mode') + '</div>';
    }
    return '<div class="mbk-agent" style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;background:#F5FAF9;border:1px solid #DDF0EC;border-radius:11px;padding:8px 10px;margin:0 0 8px;font-size:11.5px;font-weight:800;color:#0D6E6B">🔗 ' +
      (LANG === 'ko' ? (/^CORP-/.test(ag) ? '기업 코드' : '판매사 코드') : (/^CORP-/.test(ag) ? 'Corporate code' : 'Seller code')) + ' <b style="color:#0B8F8C">' + esc(ag) + '</b></div>';
  }
  /* 📋 v200 — 「내 예약」 상단 「내 견적서 (조회 · 수정하기)」 진입 카드 (mm_my_quotes 보관 건수 배지) */
  function mqCount() {
    try {
      var a = JSON.parse(localStorage.getItem('mm_my_quotes') || '[]');
      return Array.isArray(a) ? a.filter(function (x) { return x && x.code; }).length : 0;
    } catch (e) { return 0; }
  }
  function quoteEntryHTML() {
    var n = mqCount();
    var l = String(LANG || 'ko');
    var ko = l.indexOf('ko') === 0;
    var ja = l.indexOf('ja') === 0;
    var zh = l.indexOf('zh') === 0;
    var lb = ko ? '내 견적서' : (ja ? 'マイ見積書' : (zh ? '我的报价单' : 'My quotes'));
    var lb2 = ko ? '(조회 · 수정하기)' : (ja ? '（照会・修正）' : (zh ? '（查询·修改）' : '(view · edit)'));
    var sub = ko ? '접수번호 · 연락처 끝 4자리로 불러와 ✏️ 수정 · 재요청 (v2 · v3)'
      : (ja ? '受付番号と電話番号の下4桁で読み込み、修正・再依頼（v2・v3）'
      : (zh ? '用受理编号和联系电话后4位加载，修改并重新提交（v2·v3）'
      : 'Load with quote no. + last 4 digits of phone, then edit & request again (v2 · v3)'));
    return '<button type="button" class="mbk-mq" data-mbk-quotes>' +
      '<span class="mbk-mq-ic" aria-hidden="true">📋</span>' +
      '<span class="mbk-mq-tx"><b>' + esc(lb) + ' <em>' + esc(lb2) + '</em></b><small>' + esc(sub) + '</small></span>' +
      (n ? '<em class="mbk-mq-n" aria-label="' + n + '">' + n + '</em>' : '') +
      '<span class="mbk-mq-go" aria-hidden="true">›</span></button>';
  }

  function panelHTML() {
    if (S.view === 'done') return doneHTML();
    var h = '<div class="mbk-head"><div class="mbk-h-tx"><b>🧺 ' + esc(T('myBook')) +
      '</b><small>' + esc(T('cart')) + ' · ' + count() + '</small></div>' +
      '<select id="mbkLang" class="mbk-lang" aria-label="' + esc(T('langLabel')) + '">' +
      LANGS.map(function (l) { return '<option value="' + l + '"' + (l === LANG ? ' selected' : '') + '>' + esc(LNAME[l]) + '</option>'; }).join('') +
      '</select>' +
      '<button type="button" class="mbk-x" data-mbk-close aria-label="' + esc(T('close')) + '">✕</button></div>';
    h += agentLine();
    h += quoteEntryHTML();

    if (!S.cart.length) {
      h += '<div class="mbk-empty"><span>🧺</span><b>' + esc(T('cartEmpty')) + '</b><p>' + esc(T('cartEmptySub')) + '</p></div>';
    } else {
      h += '<div class="mbk-list">' + S.cart.map(function (it) {
        return '<div class="mbk-it" data-cat="' + esc(it.cat) + '">' +
          '<div class="mbk-it-h"><span class="mbk-bd">' + esc(catLabel(it.cat)) + '</span>' +
          '<b>' + esc(it.title) + '</b>' +
          '<button type="button" class="mbk-del" data-mbk-del="' + esc(it.id) + '" aria-label="' + esc(T('remove')) + '">✕</button></div>' +
          (itemMeta(it) ? '<div class="mbk-it-m">' + esc(itemMeta(it)) + '</div>' : '') +
          '<div class="mbk-it-p">' + esc(priceLine(it)) + '</div></div>';
      }).join('') + '</div>';
      var sum = total();
      h += '<div class="mbk-tot"><span>' + esc(T('total')) + '</span><b>' + (sum > 0 ? money(sum) + '원' : esc(T('priceTbd'))) + '</b></div>';
      h += '<form class="mbk-form" id="mbkForm" autocomplete="on">' +
        '<div class="mbk-two"><label><span>' + esc(T('name')) + '</span><input id="mbkName" name="name" maxlength="40" required value="' + esc(S.who.name || '') + '"></label>' +
        '<label><span>' + esc(T('phone')) + '</span><input id="mbkPhone" name="phone" inputmode="tel" maxlength="30" required value="' + esc(S.who.phone || '') + '"></label></div>' +
        '<label><span>' + esc(T('email')) + '</span><input id="mbkEmail" name="email" type="email" inputmode="email" autocomplete="email" maxlength="80" placeholder="' + esc(T('emailHint')) + '" value="' + esc(S.who.email || '') + '"></label>' +
        '<div class="mbk-two"><label><span>' + esc(T('date')) + '</span><input id="mbkDate" name="date" type="date"></label>' +
        '<label><span>' + esc(T('memo')) + '</span><input id="mbkMemo" name="memo" maxlength="120" placeholder=""></label></div>' +
        payBoxHTML() +
        (S.err ? '<div class="mbk-fail" role="alert"><b>' + esc(T('sendFailT')) + '</b><p>' + esc(T('sendFailB')) + '</p><p>' + esc(T('sendFailC')) + '</p></div>' : '') +
        '<button type="submit" class="mbk-go" id="mbkSubmit">' + esc(T('bulk')) + '</button>' +
        '<p class="mbk-note">' + esc(T('talkLine')) + '</p>' +
        '</form>' +
        '<div class="mbk-foot"><button type="button" class="mbk-clear" data-mbk-clear>' + esc(T('clearAll')) + '</button></div>';
    }
    h += historyHTML();
    return h;
  }
  function historyHTML() {
    if (!S.hist.length) return '<div class="mbk-his"><h4>' + esc(T('history')) + '</h4><p class="mbk-none">' + esc(T('noHistory')) + '</p></div>';
    return '<div class="mbk-his"><h4>' + esc(T('history')) + '</h4>' + S.hist.slice(0, 8).map(function (x) {
      return '<div class="mbk-hi"><div class="mbk-hi-h"><b>' + esc(x.code) + '</b><span>' + esc(String(x.at || '').slice(0, 10)) + '</span></div>' +
        '<div class="mbk-hi-m">' + esc(x.status || '') + (x.total ? ' · ' + money(x.total) + '원' : '') + ' · ' + (x.n || 0) + '</div>' +
        '<div class="mbk-hi-b"><button type="button" class="mbk-mini" data-mbk-talk="' + esc(x.code) + '">' + esc(T('talkOpen')) + '</button>' +
        '<button type="button" class="mbk-mini" data-mbk-kakao="' + esc(x.code) + '">' + esc(T('kakao')) + '</button></div></div>';
    }).join('') + '</div>';
  }
  function doneHTML() {
    return '<div class="mbk-head"><div class="mbk-h-tx"><b>🧺 ' + esc(T('myBook')) + '</b><small>' + esc(S.code) + '</small></div>' +
      '<button type="button" class="mbk-x" data-mbk-close aria-label="' + esc(T('close')) + '">✕</button></div>' +
      '<div class="mbk-done"><div class="mbk-ok">✅</div><b>' + esc(T('sent')) + '</b>' +
      '<div class="mbk-code">' + esc(S.code) + '</div>' +
      '<p>' + esc(T('talkLine')) + '</p>' +
      '<pre class="mbk-pre">' + esc(S.lastText || '') + '</pre>' +
      '<button type="button" class="mbk-go big" data-mbk-talk="' + esc(S.code) + '">' + esc(T('talkOpen')) + '</button>' +
      '<button type="button" class="mbk-go kakao" data-mbk-kakao="' + esc(S.code) + '">' + esc(T('kakao')) + '</button>' +
      '<button type="button" class="mbk-back" data-mbk-back>' + esc(T('backCart')) + '</button>' +
      '</div>';
  }

  function mount() {
    if (document.getElementById('mbkRoot')) return;
    var css = document.createElement('style');
    css.id = 'mbkCss';
    css.textContent = [
      '#mbkRoot{--mbk-teal:#0FA3A0;--mbk-deep:#077C79;--mbk-ink:#12232E;--mbk-line:#DCEAE8;--mbk-soft:#F2FBFA}',
      '#mbkRoot,#mbkRoot *{box-sizing:border-box}',
      '#mbkFab{position:fixed;left:12px;bottom:calc(64px + env(safe-area-inset-bottom));z-index:94;display:flex;align-items:center;gap:6px;border:1px solid var(--mbk-line);background:#fff;color:var(--mbk-deep);font:800 12px/1 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;padding:9px 12px;border-radius:999px;box-shadow:0 8px 20px rgba(7,124,121,.16);cursor:pointer}',
      '#mbkFab .n{min-width:18px;height:18px;border-radius:999px;background:var(--mbk-teal);color:#fff;font-size:11px;display:grid;place-items:center;padding:0 4px}',
      '@media(min-width:760px){#mbkFab{bottom:20px}}',
      '#mbkWrap{position:fixed;inset:0;z-index:96;display:none}#mbkWrap.on{display:block}',
      '#mbkDim{position:absolute;inset:0;background:rgba(9,28,32,.42)}',
      '#mbkSheet{position:absolute;left:0;right:0;bottom:0;max-height:92vh;overflow:auto;-webkit-overflow-scrolling:touch;background:#fff;border-radius:20px 20px 0 0;box-shadow:0 -10px 40px rgba(0,0,0,.18);padding:14px 14px calc(18px + env(safe-area-inset-bottom));font:500 13px/1.5 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;color:var(--mbk-ink)}',
      '@media(min-width:760px){#mbkSheet{left:auto;right:24px;bottom:24px;width:430px;max-height:min(86vh,760px);border-radius:20px}}',
      '.mbk-head{display:flex;align-items:center;gap:8px;position:sticky;top:-14px;background:#fff;padding:4px 0 8px;z-index:2;border-bottom:1px solid var(--mbk-line)}',
      '.mbk-h-tx{flex:1;min-width:0}.mbk-h-tx b{display:block;font-size:16px;letter-spacing:-.02em}.mbk-h-tx small{color:#6B7E8A;font-size:11px}',
      '.mbk-lang{border:1px solid var(--mbk-line);border-radius:9px;font-size:11px;padding:5px 6px;background:#fff;color:#3B5462;max-width:104px}',
      '.mbk-x{border:0;background:var(--mbk-soft);width:30px;height:30px;border-radius:999px;font-size:15px;color:#557;cursor:pointer}',
      '.mbk-mq{display:flex;align-items:center;gap:9px;width:100%;margin:10px 0 4px;padding:11px 12px;border-radius:14px;text-align:left;background:linear-gradient(135deg,#E8F7F4 0%,#FBF3DD 100%);border:1.5px solid #C6ECE6;color:var(--mbk-ink);cursor:pointer;font:inherit}',
      '.mbk-mq-ic{flex:0 0 auto;width:36px;height:36px;border-radius:11px;display:grid;place-items:center;font-size:18px;background:#fff;border:1px solid #C6ECE6}',
      '.mbk-mq-tx{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:1px}',
      '.mbk-mq-tx b{font-size:13.4px;font-weight:800;letter-spacing:-.02em;color:var(--mbk-deep)}',
      '.mbk-mq-tx b em{font-style:normal;font-weight:800;color:#0C8E88}',
      '.mbk-mq-tx small{font-size:10.8px;font-weight:600;color:#3B5462;line-height:1.4}',
      '.mbk-mq-n{flex:0 0 auto;display:inline-grid;place-items:center;min-width:22px;height:22px;padding:0 6px;border-radius:999px;background:var(--mbk-deep);color:#fff;font-size:11px;font-style:normal;font-weight:900}',
      '.mbk-mq-go{flex:0 0 auto;font-size:18px;font-weight:700;color:#0C8E88}',
      '.mbk-empty{text-align:center;padding:26px 8px}.mbk-empty span{font-size:30px}.mbk-empty b{display:block;margin:6px 0 2px;font-size:14px}.mbk-empty p{color:#6B7E8A;font-size:12px;margin:0}',
      '.mbk-list{display:grid;gap:8px;margin:10px 0}',
      '.mbk-it{border:1px solid var(--mbk-line);border-radius:14px;padding:9px 11px;background:#fff}',
      '.mbk-it-h{display:flex;align-items:flex-start;gap:6px}.mbk-it-h b{flex:1;font-size:13px;letter-spacing:-.01em;line-height:1.4;min-width:0}',
      '.mbk-bd{flex:none;font-size:10px;font-weight:900;color:#0C6E6B;background:var(--mbk-soft);border:1px solid var(--mbk-line);border-radius:999px;padding:2px 7px;margin-top:1px}',
      '.mbk-it[data-cat="hotel"] .mbk-bd{color:#8A5A00;background:#FFF7E8;border-color:#F3E3BF}',
      '.mbk-it[data-cat="flight"] .mbk-bd{color:#0B4C86;background:#EEF6FF;border-color:#CFE2F7}',
      '.mbk-it[data-cat="food"] .mbk-bd{color:#A3325B;background:#FFF1F5;border-color:#F7D3DF}',
      '.mbk-it[data-cat="living"] .mbk-bd{color:#5A3B9C;background:#F5F0FF;border-color:#E0D6F7}',
      '.mbk-del{border:0;background:transparent;color:#98A7B0;font-size:13px;cursor:pointer;padding:0 2px}',
      '.mbk-it-m{color:#6B7E8A;font-size:11.5px;margin-top:2px}',
      '.mbk-it-p{font-weight:800;font-size:12.5px;color:#0C6E6B;margin-top:3px}',
      '.mbk-tot{display:flex;justify-content:space-between;align-items:center;border-top:1px dashed var(--mbk-line);padding:8px 2px 2px;font-size:12.5px}.mbk-tot b{font-size:14px;color:var(--mbk-deep)}',
      '.mbk-form{margin-top:10px;display:grid;gap:7px}',
      '.mbk-two{display:grid;grid-template-columns:1fr 1fr;gap:7px}',
      '.mbk-form label{display:block;min-width:0}.mbk-form label span{display:block;font-size:10.5px;font-weight:800;color:#5C7089;margin-bottom:2px}',
      '.mbk-form input{width:100%;border:1px solid var(--mbk-line);border-radius:10px;padding:8px 9px;font-size:13px;background:#fff;color:var(--mbk-ink)}',
      '.mbk-go{width:100%;border:0;border-radius:12px;background:linear-gradient(135deg,#12B7B0,#06807D);color:#fff;font-weight:900;font-size:13.5px;padding:12px;cursor:pointer;letter-spacing:-.01em}',
      '.mbk-go.big{font-size:13px;margin-top:10px}.mbk-go.kakao{background:#FEE500;color:#3C1E1E;margin-top:7px}',
      '.mbk-go[disabled]{opacity:.6}',
      '.mbk-pay{margin-top:8px;padding:9px 10px;border:1px solid var(--mbk-line);background:var(--mbk-soft);border-radius:12px}',
      '.mbk-pay-h{font-size:11.5px;font-weight:900;color:#0B5B58;margin-bottom:5px}',
      '.mbk-po{position:relative;display:flex;gap:6px;align-items:flex-start;border:1px solid #D8ECE9;border-radius:10px;background:#fff;padding:7px 9px;cursor:pointer;min-height:40px;margin:0 0 5px}',
      '.mbk-po input{flex:0 0 16px;width:16px;height:16px;margin:1px 0 0;accent-color:var(--mbk-deep)}',
      '.mbk-po span{display:block;min-width:0}.mbk-po b{display:block;font-size:12px;font-weight:800;line-height:1.35;color:var(--mbk-ink)}',
      '.mbk-po small{display:block;margin-top:1px;font-size:10px;line-height:1.4;color:#6B7E8A;word-break:keep-all;overflow-wrap:anywhere}',
      '.mbk-po.on{border-color:var(--mbk-teal);background:#EAF8F6}',
      '.mbk-po.off{background:#F7F9F9;border-style:dashed;cursor:default}.mbk-po.off b{color:#7C8B94}.mbk-po.off small{color:#9AA7AE}',
      '.mbk-badge{flex:none;margin-left:auto;align-self:center;font-style:normal;font-size:9px;font-weight:900;color:#5C7089;background:#EDF2F4;border-radius:999px;padding:2px 6px;white-space:nowrap}',
      '.mbk-paysub{margin:0 0 6px;padding:7px 9px;border:1px dashed #CFE3DF;border-radius:10px;background:#fff}',
      '.mbk-paysub[hidden]{display:none}',
      '.mbk-paysub label span{display:block;font-size:10px;font-weight:800;color:#3E5C63;margin-bottom:2px}',
      '.mbk-paysub select,.mbk-paysub input{width:100%;border:1px solid var(--mbk-line);border-radius:9px;padding:7px 8px;font-size:12px;background:#fff;color:var(--mbk-ink);margin-top:4px}',
      '.mbk-paysub input[hidden]{display:none}',
      '.mbk-pay-lb{font-size:10px;font-weight:800;color:#3E5C63}',
      '.mbk-pay-note{margin:2px 0 0;font-size:10px;line-height:1.45;color:#5C7E82;word-break:keep-all;overflow-wrap:anywhere}',
      '.mbk-agree{display:flex;gap:6px;align-items:flex-start;margin:2px 0 4px;padding:8px 9px;border:1px solid #D7E7EF;background:#F7FBFD;border-radius:10px;font-size:11.5px;font-weight:700;line-height:1.4;color:#2E4657;cursor:pointer;word-break:keep-all;overflow-wrap:anywhere}',
      '.mbk-agree input{flex:0 0 16px;width:16px;height:16px;margin:1px 0 0;accent-color:var(--mbk-deep)}',
      '.mbk-agree span{display:block;min-width:0}.mbk-agree b{display:block;font-weight:800}',
      '.mbk-agree a{display:inline-block;margin-top:1px;font-size:10.5px;font-weight:800;color:#0B7C79;text-decoration:underline}',
      '.mbk-fail{margin:8px 0 2px;padding:10px 11px;border-radius:12px;background:#FDECEC;border:1px solid #F3C4C1;color:#7A1F1C;text-align:left}',
      '.mbk-fail b{display:block;font-size:12.5px;color:#9A2420;margin-bottom:3px}',
      '.mbk-fail p{margin:0 0 3px;font-size:11px;line-height:1.5;color:#7A2E2A}',
      '.mbk-fail p:last-child{font-weight:800;color:#5F2320;margin:0}',
      '.mbk-spin{display:inline-block;width:12px;height:12px;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;vertical-align:-2px;animation:mbkspin .7s linear infinite}',
      '@keyframes mbkspin{to{transform:rotate(360deg)}}',
      '.mbk-note{font-size:10.5px;color:#6B7E8A;margin:2px 0 0;line-height:1.45}',
      '.mbk-foot{display:flex;justify-content:center;margin-top:6px}',
      '.mbk-clear{border:1px solid var(--mbk-line);background:#fff;color:#6B7E8A;border-radius:999px;font-size:11px;font-weight:800;padding:6px 12px;cursor:pointer}',
      '.mbk-his{margin-top:14px;border-top:1px solid var(--mbk-line);padding-top:10px}',
      '.mbk-his h4{font-size:12px;margin:0 0 6px;color:#3B5462}',
      '.mbk-none{font-size:11.5px;color:#8C9BA5;margin:0}',
      '.mbk-hi{border:1px solid var(--mbk-line);border-radius:12px;padding:8px 10px;margin-bottom:7px;background:#FCFEFE}',
      '.mbk-hi-h{display:flex;justify-content:space-between;font-size:11.5px}.mbk-hi-h b{letter-spacing:.02em}',
      '.mbk-hi-m{font-size:11px;color:#6B7E8A;margin:2px 0 6px}',
      '.mbk-hi-b{display:grid;grid-template-columns:1fr 1fr;gap:6px}',
      '.mbk-mini{border:1px solid var(--mbk-line);background:#fff;border-radius:9px;font-size:10.5px;font-weight:800;padding:6px 4px;cursor:pointer;color:#0C6E6B;line-height:1.2}',
      '.mbk-done{text-align:center;padding:10px 2px 4px}.mbk-ok{font-size:30px}',
      '.mbk-done b{display:block;font-size:15px;margin:4px 0}',
      '.mbk-code{font-weight:900;letter-spacing:.06em;color:var(--mbk-deep);font-size:16px}',
      '.mbk-done p{font-size:11.5px;color:#5C7089;margin:8px 0}',
      '.mbk-pre{text-align:left;white-space:pre-wrap;word-break:break-word;font:500 10.5px/1.5 ui-monospace,Menlo,monospace;background:#F7FAFA;border:1px solid var(--mbk-line);border-radius:10px;padding:9px;max-height:200px;overflow:auto;color:#3B5462}',
      '.mbk-back{border:0;background:transparent;color:#6B7E8A;font-size:11.5px;font-weight:800;margin-top:10px;cursor:pointer}',
      '#mbkToast{position:fixed;left:50%;bottom:78px;transform:translate(-50%,10px);background:rgba(18,35,46,.94);color:#fff;font-size:12px;font-weight:700;padding:9px 14px;border-radius:999px;z-index:120;opacity:0;pointer-events:none;transition:.2s}',
      '#mbkToast.on{opacity:1;transform:translate(-50%,0)}',
      '.mbk-add{display:inline-flex;align-items:center;gap:4px;border:1px solid var(--mbk-line,#CFE9E4);background:#fff;color:#077C79;font-weight:900;font-size:12px;border-radius:10px;padding:7px 10px;cursor:pointer;letter-spacing:-.01em}',
      '.mbk-add.on{background:#EAF7F5;border-color:#9FD9D2}',
      '.mbk-reco{margin-top:8px;display:grid;gap:7px}',
      '.mbk-reco-h{font-size:10.5px;font-weight:900;color:#0C6E6B;letter-spacing:.03em}',
      '.mbk-rc{border:1px solid var(--mbk-line);border-radius:12px;padding:8px 10px;background:#fff;text-align:left}',
      '.mbk-rc b{display:block;font-size:12.5px;letter-spacing:-.01em;line-height:1.35}',
      '.mbk-rc .m{font-size:10.5px;color:#6B7E8A;margin:2px 0 3px}',
      '.mbk-rc .p{font-size:11.5px;font-weight:900;color:#0C6E6B}',
      '.mbk-rc .b{display:flex;gap:6px;margin-top:7px}',
      '.mbk-rc .b button{flex:1;border:1px solid var(--mbk-line);background:#F7FCFB;border-radius:9px;font-size:11px;font-weight:800;padding:6px 4px;cursor:pointer;color:#0C6E6B}',
      '.mbk-rc .b button.on{background:#E4F6F3}',
      '.mbk-rc .b button.gh{background:#fff;color:#5C7089}',
      '.mbk-more{width:100%;border:1px dashed var(--mbk-line);background:#F7FCFB;color:#0C6E6B;font-size:11.5px;font-weight:900;border-radius:10px;padding:8px;cursor:pointer}'
    ].join('\n');
    document.head.appendChild(css);
    var root = document.createElement('div');
    root.id = 'mbkRoot';
    root.innerHTML = '<button type="button" id="mbkFab" aria-label="' + esc(T('myBook')) + '">🧺 <b>' + esc(T('myBook')) +
      '</b><span class="n" id="mbkFabN" style="display:none"></span></button>' +
      '<div id="mbkWrap"><div id="mbkDim" data-mbk-close></div><div id="mbkSheet" role="dialog" aria-modal="true" aria-label="' + esc(T('myBook')) + '"></div></div>' +
      '<div id="mbkToast" role="status" aria-live="polite"></div>';
    document.body.appendChild(root);
    document.getElementById('mbkFab').addEventListener('click', function () { open(); });
    root.addEventListener('click', onClick);
    root.addEventListener('change', function (e) {
      if (e.target && e.target.id === 'mbkLang') setLang(e.target.value);
      if (e.target && (e.target.name === 'mbkPayMethod' || e.target.id === 'mbkReceipt')) syncPay();
    });
    root.addEventListener('submit', function (e) {
      if (e.target && e.target.id === 'mbkForm') { e.preventDefault(); submit(); }
    });
    badge();
    render();
  }

  function render() {
    var sheet = document.getElementById('mbkSheet');
    if (!sheet) return;
    sheet.setAttribute('dir', LANG === 'ar' ? 'rtl' : 'ltr');
    sheet.innerHTML = panelHTML();
    syncPay();
    badge();
  }
  function open() {
    load();
    LANG = pickLang();
    cacheCatalog();
    var w = document.getElementById('mbkWrap');
    if (!w) return;
    if (S.view === 'done') S.view = 'cart';
    S.err = '';
    render();
    w.classList.add('on');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    var w = document.getElementById('mbkWrap');
    if (w) w.classList.remove('on');
    document.body.style.overflow = '';
  }
  function kakaoShare(code) {
    var rec = null;
    for (var i = 0; i < S.hist.length; i++) if (S.hist[i].code === code) rec = S.hist[i];
    var text = (rec && rec.text) || S.lastText || (T('myBook') + ' ' + code);
    copyText(text);
    toast(T('kakaoDone'));
    if (navigator.share) {
      try {
        navigator.share({ title: T('myBook') + ' ' + code, text: text }).catch(function () {});
        return;
      } catch (e) { /* fall through */ }
    }
    var wrap = document.getElementById('mbkWrap');
    if (wrap && S.view === 'done') {
      var box = document.querySelector('.mbk-done');
      if (box && !box.querySelector('.mbk-khelp')) {
        var d = document.createElement('div');
        d.className = 'mbk-khelp mbk-note';
        d.style.marginTop = '8px';
        d.innerHTML = '<a href="kakaotalk://" style="color:#077C79;font-weight:900">' + esc(T('kakaoOpen')) + '</a>' +
          ' · <a href="mailto:' + MAIL + '?subject=' + encodeURIComponent(T('myBook') + ' ' + code) +
          '&body=' + encodeURIComponent(text) + '" style="color:#077C79;font-weight:900">✉️ ' + MAIL + '</a>';
        box.appendChild(d);
      }
    }
  }
  function talkOpen(code) {
    var url = 'talk.html?room=' + encodeURIComponent(code);
    /* 앱 웹뷰(iOS WKWebView · Android TWA)에서 window.open 팝업 차단을 피하려고 같은 창으로 이동합니다 */
    try { location.assign(url); } catch (e) { location.href = url; }
  }

  function onClick(e) {
    var t = e.target;
    var hit = function (sel) { return t && t.closest ? t.closest(sel) : null; };
    var a;
    if (hit('[data-mbk-quotes]')) {
      /* 📋 v200 — 내 예약 › 내 견적서 (조회 · 수정하기) → 통합 견적 「내 견적서」 목록 + 접수번호/끝 4자리 조회 + ✏️ 수정 · 재요청 */
      e.preventDefault();
      try { if (window.UQ && UQ.openMyQuotes) UQ.openMyQuotes({ source: 'mybookings' }); else if (window.openUnifiedQuote) window.openUnifiedQuote({ source: 'mybookings' }); } catch (e0) { }
      return;
    }
    if (hit('[data-mbk-close]')) { close(); return; }
    if (hit('[data-mbk-clear]')) { clearAll(); return; }
    if ((a = hit('[data-mbk-del]'))) { remove(a.getAttribute('data-mbk-del')); return; }
    if ((a = hit('[data-mbk-talk]'))) { talkOpen(a.getAttribute('data-mbk-talk')); return; }
    if ((a = hit('[data-mbk-kakao]'))) { kakaoShare(a.getAttribute('data-mbk-kakao')); return; }
    if (hit('[data-mbk-back]')) { S.view = 'cart'; render(); return; }
    if (hit('[data-mbk-open]')) { e.preventDefault(); open(); return; }
    if ((a = hit('[data-mbk-add]'))) {
      e.preventDefault();
      var it = null;
      try { it = JSON.parse(decodeURIComponent(a.getAttribute('data-mbk-add'))); } catch (err) { it = null; }
      if (it) {
        add(it);
        a.classList.add('on');
        a.textContent = T('addedYes');
      }
      return;
    }
    if ((a = hit('[data-mbk-detail]'))) {
      e.preventDefault();
      var d = null;
      try { d = JSON.parse(decodeURIComponent(a.getAttribute('data-mbk-detail'))); } catch (err) { d = null; }
      if (d) openDetail(d);
      return;
    }
  }

  /* 문서에 직접 붙인 담기 버튼 (사이트 카드·상세) */
  function hookDoc() {
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      var a = t.closest('[data-mbk-add]');
      if (!a || (document.getElementById('mbkRoot') && document.getElementById('mbkRoot').contains(a))) return;
      e.preventDefault();
      var it = null;
      try { it = JSON.parse(decodeURIComponent(a.getAttribute('data-mbk-add'))); } catch (err) { it = null; }
      if (!it) return;
      if (add(it)) { a.classList.add('on'); var sp = a.querySelector('span'); if (sp) sp.textContent = T('addedYes'); else a.textContent = T('addedYes'); }
    }, true);
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      var a = t.closest('[data-mbk-open]');
      if (!a || (document.getElementById('mbkRoot') && document.getElementById('mbkRoot').contains(a))) return;
      e.preventDefault();
      open();
    }, true);
  }

  /* ------------------------------------------------------- 상품 상세 열기 */
  function openDetail(d) {
    close();
    setTimeout(function () {
      try {
        if (d.fn === 'product' && typeof window.openProduct === 'function') window.openProduct(d.code);
        else if (d.fn === 'tour' && window.__MK && window.__MK.tourOpen) window.__MK.tourOpen(d.id);
        else if (d.fn === 'url') location.assign(d.url);
      } catch (e) { /* ignore */ }
    }, 120);
  }

  /* ----------------------------------------------------- 지니 AI 추천 카드 */
  var RECO = [
    { test: /(중국|구이저우|귀주|양저우|무이산|장시|상하이|베이징|칭다오|하이커우)/, match: ['china'], words: ['구이저우', '양저우', '무이산', '장시', '하이커우', '상하이', '베이징'] },
    { test: /(대만|타이베이|타이페이|가오슝|지우펀)/, match: ['taiwan'], words: ['타이베이', '가오슝', '지우펀', '대만'] },
    { test: /(일본|도쿄|오사카|교토|후쿠오카|훗카이도|북해도|오키나와)/, match: ['japan'], words: ['도쿄', '오사카', '교토', '후쿠오카', '북해도', '오키나와'] },
    { test: /(베트남|다낭|하노이|사파|나트랑|푸꾸옥|호치민)/, match: ['vietnam'], words: ['다낭', '하노이', '사파', '나트랑', '푸꾸옥'] },
    { test: /(유럽|파리|프라하|스위스|이탈리아|스페인|동유럽)/, match: ['europe', 'france'], words: ['파리', '프라하', '스위스', '이탈리아', '스페인'] },
    { test: /(미국|하와이|괌|캐나다|사이판)/, match: ['america', 'usa', 'hawaii', 'guam'], words: ['하와이', '괌', '사이판', '캐나다'] },
    { test: /(태국|방콕|치앙마이|푸켓)/, match: ['thailand'], words: ['방콕', '치앙마이', '푸켓'] },
    { test: /(제주|제주도)/, match: ['jeju'], words: ['제주'] },
    { test: /(부산|경주|여수|강릉|속초|전주)/, match: ['busan', 'gyeongju', 'yeosu', 'gangneung', 'jeonju', 'gangwon', 'gyeongbuk'], words: ['부산', '경주', '여수', '강릉', '속초', '전주'] },
    { test: /(인바운드|서울|수도권|DMZ|비무장|국내|한국)/, match: ['seoul', 'korea', 'incheon', 'gyeonggi', 'inbound'], words: ['서울', 'DMZ', '경복궁', '명동', '북촌', '인천'] },
    { test: /(골프|라운딩)/, match: ['golf'], words: ['골프'] },
    { test: /(크루즈|유람선)/, match: ['cruise'], words: ['크루즈'] }
  ];
  function catalog() {
    if (typeof window.MTA_BOOK_CATALOG === 'function') {
      try { var r = window.MTA_BOOK_CATALOG(); return Array.isArray(r) ? r : []; } catch (e) { return []; }
    }
    return [];
  }
  function recoFor(text) {
    var s = String(text || '');
    if (!s) return [];
    var list = catalog();
    if (!list.length) return [];
    var wants = null;
    for (var i = 0; i < RECO.length; i++) if (RECO[i].test.test(s)) { wants = RECO[i].match; break; }
    var hit = [];
    if (wants) {
      hit = list.filter(function (p) {
        var reg = String(p.region || '').toLowerCase();
        return wants.indexOf(reg) >= 0 || wants.some(function (w) { return String(p.tags || '').toLowerCase().indexOf(w) >= 0; });
      });
    }
    if (!hit.length) {
      var key = s.replace(/[0-9]+박[0-9]*일|[^가-힣a-zA-Z0-9]/g, ' ').trim().split(/\s+/).filter(function (w) { return w.length >= 2; });
      hit = list.filter(function (p) {
        var hay = (p.title + ' ' + (p.titleEn || '') + ' ' + (p.sub || '')).toLowerCase();
        return key.some(function (w) { return hay.indexOf(String(w).toLowerCase()) >= 0; });
      });
    }
    /* 대표 2~4개 — 질문에 나온 지역명이 상품명에 있으면 먼저, 그다음 가격 있는 상품 */
    var words = [];
    for (var w = 0; w < RECO.length; w++) if (RECO[w].test.test(s) && RECO[w].words) { words = RECO[w].words; break; }
    function score(p) {
      var t = String(p.title || '') + ' ' + String(p.sub || '');
      var sc = 0;
      for (var q = 0; q < words.length; q++) if (t.indexOf(words[q]) >= 0) sc += 10;
      var reg = wants ? wants.indexOf(String(p.region || '').toLowerCase()) : -1;
      if (reg >= 0) sc += (5 - reg);
      if (Number(p.price) > 0) sc += 1;
      return sc;
    }
    hit.sort(function (a, b) { return score(b) - score(a); });
    var seen = {}, out = [];
    hit.forEach(function (p) {
      if (out.length >= 4 || seen[p.code || p.id]) return;
      seen[p.code || p.id] = 1;
      out.push(p);
    });
    return out;
  }
  function recoHTML(list) {
    if (!list || !list.length) return '';
    var html = '<div class="mbk-reco"><div class="mbk-reco-h">✨ ' + esc(T('reco')) + '</div>';
    list.forEach(function (p) {
      var it = {
        cat: p.cat || 'tour', code: p.code || '', title: p.title, sub: p.sub || '',
        price: (Number(p.price) > 0 ? Number(p.price) : null), pax: 1, qty: 1,
        detail: p.detail || null
      };
      var payload = encodeURIComponent(JSON.stringify({
        cat: it.cat, code: it.code, title: it.title, sub: it.sub, price: it.price, pax: 1, qty: 1
      }));
      html += '<div class="mbk-rc"><b>' + esc(p.title) + '</b>' +
        '<div class="m">' + esc([p.sub, p.meta].filter(Boolean).join(' · ')) + '</div>' +
        '<div class="p">' + (Number(p.price) > 0 ? money(p.price) + '원~' : esc(T('priceTbd'))) + '</div>' +
        '<div class="b"><button type="button" data-mbk-add="' + payload + '">' + esc(T('addCart')) + '</button>' +
        (p.detail ? '<button type="button" class="gh" data-mbk-detail="' + encodeURIComponent(JSON.stringify(p.detail)) + '">' + esc(T('detail')) + '</button>' : '') +
        '</div></div>';
    });
    html += '<button type="button" class="mbk-more" data-mbk-open>' + esc(T('viewBook')) + '</button></div>';
    return html;
  }

  /* --------------------------------------------- 상품 목록 캐시 (Mtalk AI 용)
     talk.html 의 지니 AI 가 「우리 상품」을 알고 답하도록, 상품 목록 한 줄씩을
     localStorage 에 남깁니다 (다른 페이지에서 읽습니다). */
  var CATK = 'mta_cat_v1';
  function cacheCatalog() {
    try {
      var list = (typeof window.MTA_BOOK_CATALOG === 'function') ? window.MTA_BOOK_CATALOG() : [];
      if (!list || !list.length) return;
      var rows = list.slice(0, 80).map(function (p) {
        var pr = Number(p.price) > 0 ? money(p.price) + '원~' : '가격 미정';
        return (p.code || p.id) + ' | ' + p.title + ' | ' + (p.region || '') + ' | ' + (p.sub || '') + ' | ' + pr;
      });
      lsSet(CATK, rows.join('\n'));
    } catch (e) { /* ignore */ }
  }

  /* ------------------------------------------------------------------ init */
  function init() {
    load();
    mount();
    hookDoc();
    cacheCatalog();
    setTimeout(cacheCatalog, 1200);
    var l = document.getElementById('mbkLang');
    if (l) l.value = LANG;
  }

  window.MTA_BOOK = {
    v: V,
    site: SITE,
    add: add, remove: remove, clear: clearAll, items: function () { return S.cart.slice(); },
    count: count, open: open, close: close, badge: badge, total: total,
    recoFor: recoFor, recoHTML: recoHTML, recoList: function (text) { return recoFor(text); },
    addBtn: function (it) {
      return '<button type="button" class="mbk-add" data-mbk-add="' +
        esc(encodeURIComponent(JSON.stringify(it))) + '">' + esc(T('addCart')) + '</button>';
    },
    lang: function () { return LANG; },
    refreshWho: refreshWho,
    agent: agentCode,
    t: T,
    sb: SB,
    worker: WORKER
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
