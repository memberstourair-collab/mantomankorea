/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: mm-detail.js
  Origin: MTM-ORIGIN-20261209-CAB98972
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  Unauthorized reproduction, distribution or automated collection is prohibited.
  https://mantomankorea.com/rights.html
*/
/* ============================================================================
   맨투맨코리아 — 상품 상세 「하나투어·모두투어형」 4탭 상세 (2026-12-15)

   · 상단 요약 바 : 항공(편명·시간) · 일정(박수) · 호텔 등급 · 식사 요약
   · 탭 4개      : 📅 상세일정 / 🏨 호텔정보 / 🍽️ 식사정보 / ✅ 포함·불포함
   · 자료원      : window.MM_DT (mm-detail-data.js, 상품별 손으로 쓴 상세)
                   + 상품의 it/itEn 문장 자동 해석(일차·시간·항공편·식사·숙박)
   · 13개 국어   : 탭·표·라벨은 이 파일의 사전으로, 내용은 ko/en (사이트 관례)
   · 인쇄        : @media print + MMDetail.printDoc() 에서 네 탭을 모두 펼칩니다.
   ========================================================================== */
(function () {
  'use strict';
  if (window.MMDetail && window.MMDetail.v === '20261223d') return;

  /* ---- 13개 국어 라벨 ---------------------------------------------------- */
  var KO = 'ko', EN = 'en';
  var LB = {
    depTitle:  { ko: '출발일·기간별 현황', en: 'Departures & seasonal rates', zh: '出发日期·区间价格', 'zh-TW': '出發日期·區間價格', ja: '出発日・期間別料金', ru: 'Даты выездов и сезонные цены', es: 'Salidas y tarifas por temporada', vi: 'Ngày khởi hành & giá theo giai đoạn', th: 'วันออกเดินทางและราคาตามช่วง', id: 'Tanggal keberangkatan & tarif musiman', fr: 'Départs et tarifs par période', ar: 'مواعيد المغادرة والأسعار الموسمية', hi: 'प्रस्थान तिथि और मौसमी दरें', el: 'Ημερομηνίες αναχώρησης & εποχιακές τιμές', he: 'תאריכי יציאה ותעריפים עונתיים' },
    depPri:    { ko: '적용 순서: 특정일 ＞ 기간 ＞ 달별 ＞ 요일 ＞ 기본 요금', en: 'Priority: specific date ＞ period ＞ month ＞ weekday ＞ base rate', zh: '适用顺序：特定日期 ＞ 区间 ＞ 按月 ＞ 星期 ＞ 基础价', 'zh-TW': '適用順序：特定日期 ＞ 區間 ＞ 按月 ＞ 星期 ＞ 基礎價', ja: '適用順：特定日 ＞ 期間 ＞ 月別 ＞ 曜日 ＞ 基本料金', ru: 'Порядок: конкретная дата ＞ период ＞ месяц ＞ день недели ＞ базовая цена', es: 'Prioridad: fecha específica ＞ periodo ＞ mes ＞ día ＞ tarifa base', vi: 'Ưu tiên: ngày cụ thể ＞ giai đoạn ＞ theo tháng ＞ thứ ＞ giá cơ bản', th: 'ลำดับ: วันเจาะจง ＞ ช่วงเวลา ＞ รายเดือน ＞ วันในสัปดาห์ ＞ ราคาพื้นฐาน', id: 'Urutan: tanggal tertentu ＞ periode ＞ per bulan ＞ hari ＞ tarif dasar', fr: 'Priorité : date précise ＞ période ＞ mois ＞ jour ＞ tarif de base', ar: 'الأولوية: تاريخ محدد ＞ فترة ＞ حسب الشهر ＞ يوم الأسبوع ＞ السعر الأساسي', hi: 'प्राथमिकता: विशेष तिथि ＞ अवधि ＞ माह ＞ सप्ताह का दिन ＞ मूल दर', el: 'Σειρά: συγκεκριμένη ημερομηνία ＞ περίοδος ＞ μήνας ＞ ημέρα ＞ βασική τιμή', he: 'סדר עדיפות: תאריך מסוים ＞ תקופה ＞ חודש ＞ יום בשבוע ＞ מחיר בסיס' },
    depBMonth: { ko: '달별', en: 'Month', zh: '按月', 'zh-TW': '按月', ja: '月別', ru: 'По месяцам', es: 'Por mes', vi: 'Theo tháng', th: 'รายเดือน', id: 'Per bulan', fr: 'Par mois', ar: 'حسب الشهر', hi: 'माह-वार', el: 'Ανά μήνα', he: 'לפי חודש' },
    depBDate:  { ko: '특정일', en: 'Date', zh: '特定日', 'zh-TW': '特定日', ja: '特定日', ru: 'Дата', es: 'Fecha', vi: 'Ngày cụ thể', th: 'วันเจาะจง', id: 'Tanggal', fr: 'Date', ar: 'تاريخ محدد', hi: 'विशेष तिथि', el: 'Ημερομηνία', he: 'תאריך' },
    depBRange: { ko: '기간', en: 'Period', zh: '区间', 'zh-TW': '區間', ja: '期間', ru: 'Период', es: 'Periodo', vi: 'Giai đoạn', th: 'ช่วงเวลา', id: 'Periode', fr: 'Période', ar: 'فترة', hi: 'अवधि', el: 'Περίοδος', he: 'תקופה' },
    depBWeek:  { ko: '요일', en: 'Weekday', zh: '星期', 'zh-TW': '星期', ja: '曜日', ru: 'День недели', es: 'Día', vi: 'Thứ', th: 'วัน', id: 'Hari', fr: 'Jour', ar: 'يوم الأسبوع', hi: 'सप्ताह का दिन', el: 'Ημέρα', he: 'יום בשבוע' },
    depOpen:   { ko: '예약가능', en: 'Available', zh: '可预约', 'zh-TW': '可預約', ja: '予約可', ru: 'Доступно', es: 'Disponible', vi: 'Còn chỗ', th: 'ว่าง', id: 'Tersedia', fr: 'Disponible', ar: 'متاح', hi: 'उपलब्ध', el: 'Διαθέσιμο', he: 'זמין' },
    depSold:   { ko: '마감', en: 'Sold out', zh: '已满员', 'zh-TW': '已滿員', ja: '満席', ru: 'Мест нет', es: 'Agotado', vi: 'Hết chỗ', th: 'เต็ม', id: 'Penuh', fr: 'Complet', ar: 'مكتمل', hi: 'हाउसफुल', el: 'Εξαντλήθηκε', he: 'אזל' },
    depClosed: { ko: '휴항', en: 'No service', zh: '停航', 'zh-TW': '停航', ja: '運休', ru: 'Нет рейса', es: 'Sin servicio', vi: 'Tạm nghỉ', th: 'งดให้บริการ', id: 'Tidak beroperasi', fr: 'Suspendu', ar: 'لا خدمة', hi: 'सेवा बंद', el: 'Δεν εκτελείται', he: 'ללא שירות' },
    depUpcoming: { ko: '다가오는 출발일', en: 'Upcoming departure dates', zh: '近期出发日期', 'zh-TW': '近期出發日期', ja: '今後の出発日', ru: 'Ближайшие даты выезда', es: 'Próximas fechas de salida', vi: 'Ngày khởi hành sắp tới', th: 'วันออกเดินทางที่กำลังจะมาถึง', id: 'Tanggal keberangkatan mendatang', fr: 'Prochaines dates de départ', ar: 'مواعيد المغادرة القادمة', hi: 'आगामी प्रस्थान तिथियाँ', el: 'Επόμενες ημερομηνίες αναχώρησης', he: 'תאריכי יציאה קרובים' },
    depRules:  { ko: '등록된 요금 구간', en: 'Registered rate periods', zh: '已登记的区间价格', 'zh-TW': '已登記的區間價格', ja: '登録された料金期間', ru: 'Зарегистрированные периоды тарифов', es: 'Tarifas por periodo registradas', vi: 'Các giai đoạn giá đã đăng ký', th: 'ช่วงราคาที่ลงทะเบียน', id: 'Periode tarif terdaftar', fr: 'Périodes tarifaires enregistrées', ar: 'فترات الأسعار المسجلة', hi: 'पंजीकृत दर अवधियां', el: 'Καταχωρημένες περίοδοι τιμών', he: 'תקופות מחיר רשומות' },
    depSeats:  { ko: '잔여', en: 'left', zh: '余位', 'zh-TW': '餘位', ja: '残席', ru: 'мест', es: 'disp.', vi: 'còn', th: 'เหลือ', id: 'tersisa', fr: 'rest.', ar: 'متبقي', hi: 'शेष', el: 'απομ.', he: 'נותרו' },
    depEvery:  { ko: '매주', en: 'Every', zh: '每周', 'zh-TW': '每週', ja: '毎週', ru: 'Кажд.', es: 'Cada', vi: 'Mỗi', th: 'ทุก', id: 'Setiap', fr: 'Chaque', ar: 'كل', hi: 'हर', el: 'Κάθε', he: 'כל' },
    depAllDates: { ko: '전체 기간 반복', en: 'all dates', zh: '全期间重复', 'zh-TW': '全期間重複', ja: '全期間繰り返し', ru: 'весь период', es: 'todas las fechas', vi: 'mọi ngày', th: 'ทุกวัน', id: 'semua tanggal', fr: 'toutes dates', ar: 'كل التواريخ', hi: 'सभी तिथियाँ', el: 'όλες τις ημερομηνίες', he: 'כל התאריכים' },
    depWd: {
      ko: ['일', '월', '화', '수', '목', '금', '토'], en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      zh: ['日', '一', '二', '三', '四', '五', '六'], 'zh-TW': ['日', '一', '二', '三', '四', '五', '六'],
      ja: ['日', '月', '火', '水', '木', '金', '土'], ru: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
      es: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'], vi: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
      th: ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'], id: ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'],
      fr: ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'], ar: ['أحد', 'إثن', 'ثلا', 'أرب', 'خمي', 'جمع', 'سبت'],
      hi: ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'], el: ['Κυρ', 'Δευ', 'Τρι', 'Τετ', 'Πεμ', 'Παρ', 'Σάβ'],
      he: ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש']
    },
    tabsDay:   { ko: '상세일정', en: 'Itinerary', zh: '详细行程', 'zh-TW': '詳細行程', ja: '詳細日程', ru: 'Программа', es: 'Itinerario', vi: 'Lịch trình', th: 'กำหนดการ', id: 'Itinerary', fr: 'Programme', ar: 'البرنامج', hi: 'यात्रा क्रम' },
    tabsHotel: { ko: '호텔정보', en: 'Hotels', zh: '酒店信息', 'zh-TW': '飯店資訊', ja: 'ホテル情報', ru: 'Отели', es: 'Hoteles', vi: 'Khách sạn', th: 'โรงแรม', id: 'Hotel', fr: 'Hôtels', ar: 'الفنادق', hi: 'होटल' },
    tabsMeal:  { ko: '식사정보', en: 'Meals', zh: '餐饮信息', 'zh-TW': '餐飲資訊', ja: '食事情報', ru: 'Питание', es: 'Comidas', vi: 'Bữa ăn', th: 'มื้ออาหาร', id: 'Makan', fr: 'Repas', ar: 'الوجبات', hi: 'भोजन' },
    tabsInfo:  { ko: '포함·불포함', en: 'Included', zh: '包含·不含', 'zh-TW': '包含·不含', ja: '含む・含まない', ru: 'Включено', es: 'Incluido', vi: 'Bao gồm', th: 'รวม/ไม่รวม', id: 'Termasuk', fr: 'Inclus', ar: 'مشمول', hi: 'शामिल' },
    flight:    { ko: '항공', en: 'Flights', zh: '航班', 'zh-TW': '航班', ja: '航空', ru: 'Рейсы', es: 'Vuelos', vi: 'Chuyến bay', th: 'เที่ยวบิน', id: 'Penerbangan', fr: 'Vols', ar: 'الرحلات', hi: 'उड़ानें' },
    period:    { ko: '일정', en: 'Duration', zh: '行程', 'zh-TW': '行程', ja: '日程', ru: 'Срок', es: 'Duración', vi: 'Thời gian', th: 'ระยะเวลา', id: 'Durasi', fr: 'Durée', ar: 'المدة', hi: 'अवधि' },
    hotelG:    { ko: '호텔', en: 'Hotels', zh: '酒店', 'zh-TW': '飯店', ja: 'ホテル', ru: 'Отели', es: 'Hoteles', vi: 'Khách sạn', th: 'โรงแรม', id: 'Hotel', fr: 'Hôtels', ar: 'الفنادق', hi: 'होटल' },
    mealSum:   { ko: '식사', en: 'Meals', zh: '餐饮', 'zh-TW': '餐飲', ja: '食事', ru: 'Питание', es: 'Comidas', vi: 'Bữa ăn', th: 'มื้ออาหาร', id: 'Makan', fr: 'Repas', ar: 'الوجبات', hi: 'भोजन' },
    day:       { ko: '일차', en: 'Day', zh: '第', 'zh-TW': '第', ja: '日目', ru: 'День', es: 'Día', vi: 'Ngày', th: 'วันที่', id: 'Hari', fr: 'Jour', ar: 'اليوم', hi: 'दिन' },
    brk:       { ko: '조', en: 'B', zh: '早', 'zh-TW': '早', ja: '朝', ru: 'Зав', es: 'D', vi: 'S', th: 'เช้า', id: 'Pagi', fr: 'P', ar: 'ف', hi: 'नाश्ता' },
    lun:       { ko: '중', en: 'L', zh: '午', 'zh-TW': '午', ja: '昼', ru: 'Обед', es: 'A', vi: 'T', th: 'กลาง', id: 'Siang', fr: 'Déj', ar: 'غ', hi: 'दोपहर' },
    din:       { ko: '석', en: 'D', zh: '晚', 'zh-TW': '晚', ja: '夕', ru: 'Уж', es: 'C', vi: 'C', th: 'เย็น', id: 'Malam', fr: 'Dîner', ar: 'ع', hi: 'रात' },
    brkFull:   { ko: '조식', en: 'Breakfast', zh: '早餐', 'zh-TW': '早餐', ja: '朝食', ru: 'Завтрак', es: 'Desayuno', vi: 'Bữa sáng', th: 'อาหารเช้า', id: 'Sarapan', fr: 'Petit-déjeuner', ar: 'الإفطار', hi: 'नाश्ता' },
    lunFull:   { ko: '중식', en: 'Lunch', zh: '午餐', 'zh-TW': '午餐', ja: '昼食', ru: 'Обед', es: 'Almuerzo', vi: 'Bữa trưa', th: 'อาหารกลางวัน', id: 'Makan siang', fr: 'Déjeuner', ar: 'الغداء', hi: 'दोपहर का भोजन' },
    dinFull:   { ko: '석식', en: 'Dinner', zh: '晚餐', 'zh-TW': '晚餐', ja: '夕食', ru: 'Ужин', es: 'Cena', vi: 'Bữa tối', th: 'อาหารเย็น', id: 'Makan malam', fr: 'Dîner', ar: 'العشاء', hi: 'रात का खाना' },
    stayT:     { ko: '숙박', en: 'Stay', zh: '住宿', 'zh-TW': '住宿', ja: '宿泊', ru: 'Проживание', es: 'Alojamiento', vi: 'Lưu trú', th: 'ที่พัก', id: 'Menginap', fr: 'Hébergement', ar: 'الإقامة', hi: 'ठहरना' },
    moveT:     { ko: '이동', en: 'Transport', zh: '交通', 'zh-TW': '交通', ja: '移動', ru: 'Транспорт', es: 'Transporte', vi: 'Di chuyển', th: 'การเดินทาง', id: 'Transportasi', fr: 'Transport', ar: 'التنقل', hi: 'यात्रा' },
    freeT:     { ko: '자유 일정', en: 'Free time', zh: '自由活动', 'zh-TW': '自由活動', ja: '自由時間', ru: 'Свободное время', es: 'Tiempo libre', vi: 'Tự do', th: 'เวลาว่าง', id: 'Waktu bebas', fr: 'Temps libre', ar: 'وقت حر', hi: 'खाली समय' },
    hotelTab:  { ko: '숙박 호텔', en: 'Hotels on this trip', zh: '住宿酒店', 'zh-TW': '住宿飯店', ja: '宿泊ホテル', ru: 'Отели тура', es: 'Hoteles del viaje', vi: 'Khách sạn', th: 'โรงแรมที่พัก', id: 'Hotel perjalanan', fr: 'Hôtels du séjour', ar: 'فنادق الرحلة', hi: 'यात्रा के होटल' },
    roomT:     { ko: '객실', en: 'Room', zh: '客房', 'zh-TW': '客房', ja: '客室', ru: 'Номер', es: 'Habitación', vi: 'Phòng', th: 'ห้องพัก', id: 'Kamar', fr: 'Chambre', ar: 'الغرفة', hi: 'कमरा' },
    roomV:     { ko: '2인 1실 기준', en: 'Twin sharing', zh: '2人1间', 'zh-TW': '2人1間', ja: '2名1室', ru: '2 человека в номере', es: 'Habitación doble', vi: '2 người/phòng', th: 'ห้องละ 2 ท่าน', id: '2 orang/kamar', fr: 'Chambre double', ar: 'غرفة لشخصين', hi: '2 लोग/कमरा' },
    amenT:     { ko: '부대시설', en: 'Facilities', zh: '配套设施', 'zh-TW': '設施', ja: '設備', ru: 'Удобства', es: 'Servicios', vi: 'Tiện nghi', th: 'สิ่งอำนวยความสะดวก', id: 'Fasilitas', fr: 'Équipements', ar: 'المرافق', hi: 'सुविधाएँ' },
    gradeT:    { ko: '등급', en: 'Grade', zh: '等级', 'zh-TW': '等級', ja: 'グレード', ru: 'Категория', es: 'Categoría', vi: 'Hạng', th: 'ระดับ', id: 'Kelas', fr: 'Catégorie', ar: 'الفئة', hi: 'श्रेणी' },
    areaT:     { ko: '위치', en: 'Location', zh: '位置', 'zh-TW': '位置', ja: '立地', ru: 'Расположение', es: 'Ubicación', vi: 'Vị trí', th: 'ทำเล', id: 'Lokasi', fr: 'Emplacement', ar: 'الموقع', hi: 'स्थान' },
    hotelNote: { ko: '호텔은 등급 기준으로 안내하며, 확정 호텔명·객실은 출발 7일 전에 안내드립니다. 같은 등급의 호텔로 변경될 수 있습니다.',
                 en: 'Hotels are shown by grade; the confirmed hotel and room are advised 7 days before departure and may be replaced by one of the same grade.',
                 zh: '酒店按等级安排，确认的酒店与房型将在出发前7天告知，可能更换为同等级酒店。',
                 'zh-TW': '飯店依等級安排，確認飯店與房型於出發前7天告知，可能更換為同等級飯店。',
                 ja: 'ホテルはグレードでのご案内です。確定ホテル・客室は出発7日前にお知らせし、同グレードのホテルに変更となる場合があります。',
                 ru: 'Отели указаны по категории; точный отель и номер сообщаем за 7 дней до выезда, возможна замена на отель той же категории.',
                 es: 'Los hoteles se indican por categoría; el hotel y la habitación confirmados se informan 7 días antes de la salida y pueden sustituirse por otro de la misma categoría.',
                 vi: 'Khách sạn được xếp theo hạng; khách sạn và phòng xác nhận sẽ thông báo trước 7 ngày khởi hành, có thể thay bằng khách sạn cùng hạng.',
                 th: 'โรงแรมระบุตามระดับ ห้องและโรงแรมยืนยันจะแจ้งก่อนออกเดินทาง 7 วัน และอาจเปลี่ยนเป็นโรงแรมระดับเดียวกัน',
                 id: 'Hotel ditampilkan menurut kelas; hotel dan kamar yang pasti diinformasikan 7 hari sebelum keberangkatan dan dapat diganti dengan kelas yang sama.',
                 fr: 'Les hôtels sont indiqués par catégorie ; l’hôtel et la chambre confirmés sont communiqués 7 jours avant le départ et peuvent être remplacés par un hôtel de même catégorie.',
                 ar: 'تُعرض الفنادق حسب الفئة؛ ويُبلَّغ الفندق والغرفة المؤكدان قبل 7 أيام من المغادرة وقد يُستبدلان بفندق من الفئة نفسها.',
                 hi: 'होटल श्रेणी के अनुसार हैं; पक्का होटल और कमरा प्रस्थान से 7 दिन पहले बताया जाता है और उसी श्रेणी का दूसरा होटल हो सकता है।' },
    mealTab:   { ko: '일차별 식사', en: 'Meals by day', zh: '每日餐饮', 'zh-TW': '每日餐飲', ja: '日別の食事', ru: 'Питание по дням', es: 'Comidas por día', vi: 'Bữa ăn theo ngày', th: 'มื้ออาหารรายวัน', id: 'Makan per hari', fr: 'Repas par jour', ar: 'الوجبات يومياً', hi: 'प्रतिदिन भोजन' },
    specialT:  { ko: '지역 특식', en: 'Local specialities', zh: '当地特色餐', 'zh-TW': '當地特色餐', ja: 'ご当地グルメ', ru: 'Местные блюда', es: 'Especialidades locales', vi: 'Món đặc sản', th: 'อาหารพิเศษท้องถิ่น', id: 'Kuliner khas', fr: 'Spécialités locales', ar: 'أطباق محلية', hi: 'स्थानीय व्यंजन' },
    noneT:     { ko: '불포함', en: 'Not included', zh: '不含', 'zh-TW': '不含', ja: 'なし', ru: 'Не включено', es: 'No incluido', vi: 'Không gồm', th: 'ไม่รวม', id: 'Tidak termasuk', fr: 'Non inclus', ar: 'غير مشمول', hi: 'शामिल नहीं' },
    mealNote:  { ko: '식사는 일정표에 표기된 횟수만 제공됩니다. 기내식은 항공사 사정에 따라 달라질 수 있고, 현지 사정으로 식당이 변경될 수 있습니다.',
                 en: 'Meals are provided as listed. In-flight meals depend on the airline, and restaurants may change locally.',
                 zh: '按行程标明的次数提供餐食。机上餐依航空公司安排，餐厅可能因当地情况调整。',
                 'zh-TW': '依行程標明次數提供餐食。機上餐依航空公司安排，餐廳可能因當地情況調整。',
                 ja: '食事は日程表に記載の回数のみ提供します。機内食は航空会社の都合で変わる場合があり、レストランは現地事情で変更となる場合があります。',
                 ru: 'Питание предоставляется по программе. Бортпитание зависит от авиакомпании, рестораны могут меняться на месте.',
                 es: 'Las comidas se ofrecen según el programa. El menú a bordo depende de la aerolínea y los restaurantes pueden cambiar en destino.',
                 vi: 'Bữa ăn chỉ theo số lần ghi trong lịch trình. Suất ăn trên máy bay tùy hãng, nhà hàng có thể thay đổi tại chỗ.',
                 th: 'ให้บริการอาหารตามจำนวนที่ระบุในกำหนดการ อาหารบนเครื่องขึ้นกับสายการบิน และร้านอาหารอาจเปลี่ยนตามพื้นที่',
                 id: 'Makanan diberikan sesuai yang tercantum. Hidangan di pesawat bergantung maskapai, restoran dapat berubah di lokasi.',
                 fr: 'Les repas sont fournis selon le programme. Le repas à bord dépend de la compagnie et les restaurants peuvent changer sur place.',
                 ar: 'تُقدَّم الوجبات حسب البرنامج. وجبات الطائرة حسب الناقل، وقد تتغير المطاعم محلياً.',
                 hi: 'भोजन कार्यक्रम में लिखी संख्या के अनुसार मिलता है। विमान का भोजन एयरलाइन पर निर्भर है और स्थानीय रूप से रेस्तरां बदल सकते हैं।' },
    incT:      { ko: '포함사항', en: 'Included', zh: '包含事项', 'zh-TW': '包含事項', ja: '含まれるもの', ru: 'Включено', es: 'Incluye', vi: 'Bao gồm', th: 'รวมอยู่ด้วย', id: 'Termasuk', fr: 'Inclus', ar: 'المشمول', hi: 'शामिल' },
    excT:      { ko: '불포함사항', en: 'Not included', zh: '不含事项', 'zh-TW': '不含事項', ja: '含まれないもの', ru: 'Не включено', es: 'No incluye', vi: 'Không gồm', th: 'ไม่รวมอยู่ด้วย', id: 'Tidak termasuk', fr: 'Non inclus', ar: 'غير المشمول', hi: 'शामिल नहीं' },
    noteT:     { ko: '여행 전 확인', en: 'Before you go', zh: '出行前确认', 'zh-TW': '出發前確認', ja: '出発前の確認', ru: 'Перед поездкой', es: 'Antes de viajar', vi: 'Trước khi đi', th: 'ก่อนเดินทาง', id: 'Sebelum berangkat', fr: 'Avant le départ', ar: 'قبل السفر', hi: 'यात्रा से पहले' },
    pointT:    { ko: '핵심 포인트', en: 'Highlights', zh: '行程亮点', 'zh-TW': '行程亮點', ja: 'ハイライト', ru: 'Главное', es: 'Lo mejor', vi: 'Điểm nhấn', th: 'ไฮไลต์', id: 'Sorotan', fr: 'Points forts', ar: 'أبرز ما في الرحلة', hi: 'मुख्य बातें' },
    priceT:    { ko: '요금', en: 'Price', zh: '价格', 'zh-TW': '價格', ja: '料金', ru: 'Цена', es: 'Precio', vi: 'Giá', th: 'ราคา', id: 'Harga', fr: 'Prix', ar: 'السعر', hi: 'मूल्य' },
    priceTbd:  { ko: '상담 후 확정가', en: 'Final price after consultation', zh: '咨询后确定价格', 'zh-TW': '諮詢後確認價格', ja: 'ご相談後に確定', ru: 'Цена после консультации', es: 'Precio tras consulta', vi: 'Giá chốt sau tư vấn', th: 'ราคายืนยันหลังปรึกษา', id: 'Harga final setelah konsultasi', fr: 'Prix confirmé après consultation', ar: 'السعر النهائي بعد الاستشارة', hi: 'परामर्श के बाद अंतिम मूल्य', el: 'Τελική τιμή κατόπιν συνεννόησης', he: 'מחיר סופי לאחר ייעוץ' },
    minPax:    { ko: '최소 출발', en: 'Min pax', zh: '最少成行', 'zh-TW': '最少成行', ja: '最少催行', ru: 'Мин. группа', es: 'Mín. pasajeros', vi: 'Tối thiểu', th: 'ขั้นต่ำ', id: 'Min. peserta', fr: 'Min. personnes', ar: 'الحد الأدنى', hi: 'न्यूनतम यात्री' },
    paxUnit:   { ko: '명', en: '', zh: '人', 'zh-TW': '人', ja: '名', ru: 'чел.', es: 'pax', vi: 'khách', th: 'ท่าน', id: 'orang', fr: 'pers.', ar: 'أشخاص', hi: 'लोग' },
    daysUnit:  { ko: '일', en: 'D', zh: '天', 'zh-TW': '天', ja: '日', ru: 'дн.', es: 'd', vi: 'N', th: 'วัน', id: 'H', fr: 'j', ar: 'ي', hi: 'दि' },
    nightsUnit:{ ko: '박', en: 'N', zh: '晚', 'zh-TW': '晚', ja: '泊', ru: 'ноч.', es: 'n', vi: 'Đ', th: 'คืน', id: 'M', fr: 'n', ar: 'ل', hi: 'रात' },
    printBtn:  { ko: '일정표 인쇄 · PDF 저장', en: 'Print itinerary · Save PDF', zh: '打印行程·保存PDF', 'zh-TW': '列印行程·儲存PDF', ja: '日程を印刷・PDF保存', ru: 'Печать программы · PDF', es: 'Imprimir itinerario · PDF', vi: 'In lịch trình · PDF', th: 'พิมพ์กำหนดการ · PDF', id: 'Cetak itinerary · PDF', fr: 'Imprimer le programme · PDF', ar: 'طباعة البرنامج · PDF', hi: 'यात्रा क्रम प्रिंट · PDF' },
    printHint: { ko: '인쇄 화면에서는 상세일정·호텔·식사·포함사항이 모두 나옵니다.', en: 'The printed page includes all four tabs.', zh: '打印页面会包含全部四个标签内容。', 'zh-TW': '列印頁面會包含全部四個標籤內容。', ja: '印刷ページには4つのタブすべてが入ります。', ru: 'На печати выводятся все четыре вкладки.', es: 'La impresión incluye las cuatro pestañas.', vi: 'Bản in gồm cả bốn tab.', th: 'หน้าการพิมพ์มีทั้ง 4 แท็บ', id: 'Halaman cetak memuat keempat tab.', fr: 'L’impression reprend les quatre onglets.', ar: 'تُطبع التبويبات الأربعة كلها.', hi: 'प्रिंट में चारों टैब शामिल होते हैं।' },
    hotelConf: { ko: '확정 예정', en: 'to be confirmed', zh: '待确认', 'zh-TW': '待確認', ja: '確定予定', ru: 'уточняется', es: 'por confirmar', vi: 'chờ xác nhận', th: 'รอยืนยัน', id: 'menunggu konfirmasi', fr: 'à confirmer', ar: 'بانتظار التأكيد', hi: 'पुष्टि बाकी' },
    sameGrade: { ko: '동급 호텔', en: 'same-grade hotel', zh: '同级酒店', 'zh-TW': '同等級飯店', ja: '同グレードホテル', ru: 'отель той же категории', es: 'hotel de la misma categoría', vi: 'khách sạn cùng hạng', th: 'โรงแรมระดับเดียวกัน', id: 'hotel sekelas', fr: 'hôtel de même catégorie', ar: 'فندق من الفئة نفسها', hi: 'समान श्रेणी का होटल' }
  };
  function L(k, lang) {
    var r = LB[k] || {};
    if (r[lang] != null) return r[lang];
    if (r.en != null) return r.en;
    return r.ko || k;
  }
  /* 등급 표기 — 자료에는 한국어로 두고, 다른 언어에서는 4-star 형태로 바꿉니다 */
  function gradeText(g, lang) {
    if (g == null) return '';
    var s = (typeof g === 'string') ? g : pick(g, lang);
    if (!s || lang === 'ko') return s;
    var map = { '준5성': 'near 5-star', '리조트': 'resort', '민박': 'guesthouse', '특색 숙소': 'boutique stay', '한옥스테이': 'hanok stay', '게하': 'guesthouse' };
    return s.split(/\s*·\s*/).map(function (x) {
      if (map[x]) return map[x];
      var m = /^(\d)\s*성$/.exec(x); if (m) return m[1] + '-star';
      m = /^준\s*(\d)\s*성$/.exec(x); if (m) return 'near ' + m[1] + '-star';
      m = /^(\d)\s*[~∼-]\s*(\d)\s*성$/.exec(x); if (m) return m[1] + '–' + m[2] + ' star';
      return x;
    }).join(' · ');
  }

  /* ---- helpers ----------------------------------------------------------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pick(o, lang) {
    if (o == null) return '';
    if (typeof o === 'string') return o;
    if (lang !== 'ko' && o.en) return o.en;
    return o.ko || o.en || '';
  }
  function arr(v) { return Array.isArray(v) ? v : (v ? [v] : []); }
  function isObj(v) { return v && typeof v === 'object'; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  var DOW = {
    ko: ['일', '월', '화', '수', '목', '금', '토'],
    en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    zh: ['日', '一', '二', '三', '四', '五', '六'], 'zh-TW': ['日', '一', '二', '三', '四', '五', '六'],
    ja: ['日', '月', '火', '水', '木', '金', '土'],
    ru: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
    es: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'],
    vi: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
    th: ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'],
    id: ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'],
    fr: ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'],
    ar: ['أحد', 'إثن', 'ثلا', 'أرب', 'خمي', 'جمع', 'سبت'],
    hi: ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि']
  };
  function dowName(i, lang) { var d = DOW[lang] || DOW.en; return d[i % 7]; }

  /* ---- 기존 상세일정 문장 → 일차 구조 (자동 해석) ------------------------ */
  var RE_DAY_KO = /^\s*(?:제\s*)?(\d{1,2})\s*일차\s*[·:\-–—]?\s*/;
  var RE_DAY_EN = /^\s*day\s*(\d{1,2})\s*[·:\-–—]?\s*/i;
  var RE_TIME = /^(\d{1,2}\s*:\s*\d{2})\s*/;
  var RE_FLIGHT = /\b([A-Z0-9]{2}\s?\d{3,4})\b/;
  var RE_HOTEL_KO = /([가-힣A-Za-z0-9()·\s]{2,26}?(?:호텔|리조트|콘도|료칸|한옥스테이|빌라|캠프|캠핑|게하|숙소)\s*(?:\([^)]*\))?)(?:\s*\d+\s*박)?/g;
  var RE_HOTEL_EN = /\b([A-Z][A-Za-z'’.\- ]{2,30}?\s(?:Hotel|Resort|Inn|Lodge|Camp|Villa|Ryokan|Suites|Hostel))\b/g;
  var RE_GRADE = /(\d\s*성급?|준\s*\d\s*성|\d\s*star)/i;

  /* 「·」 로 나누되 괄호 안(예: 소칠공(와룡담·68급 낙차폭포))은 자르지 않습니다 */
  function splitItems(s) {
    var t = String(s), out = [], buf = '', depth = 0;
    for (var i = 0; i < t.length; i++) {
      var c = t.charAt(i);
      if (c === '(' || c === '（') depth++;
      else if (c === ')' || c === '）') depth = Math.max(0, depth - 1);
      if (depth === 0 && (c === '·' || c === '•' || c === ';')) { out.push(buf); buf = ''; continue; }
      buf += c;
    }
    out.push(buf);
    return out.map(function (x) { return x.trim(); }).filter(Boolean);
  }
  /* 「조식 호텔식 · 중식 현지식 …」 — 조각 단위로 보고 식사 조각을 그대로 가져옵니다
     2026-12-18 — 일정 문장 안의 「가이드 미팅 후 중식」·「호텔 조식」 같은 항목을 식사 칸으로
     잘못 올리지 않도록, 조각이 식사 말로 시작할 때만 읽습니다. */
  function mealsOf(text) {
    var out = { b: '', l: '', d: '' };
    splitItems(text).forEach(function (seg) {
      var v = String(seg).replace(/^\d{1,2}\s*[:：]\s*\d{2}\s*/, '').trim();
      if (v.length > 26) return;
      if (!out.b && /^호텔\s*조식/.test(v)) { out.b = '조식 호텔식'; return; }
      if (/(이동|출발|도착|체크인)/.test(v)) return;
      if (!out.b && /^(조식|아침|breakfast)/i.test(v)) { out.b = v; return; }
      if (!out.l && /^(중식|점심|런치|lunch)/i.test(v)) { out.l = v; return; }
      if (!out.d && /^(석식|저녁|만찬|dinner)/i.test(v)) { out.d = v; }
    });
    return out;
  }
  /* 표시할 때는 「점심 」 같은 머리말을 떼고 내용만 */
  function mealVal(v) {
    return String(v || '').replace(/[\s:：]+$/, '').replace(/^(조식|아침|중식|점심|런치|석식|저녁|만찬|breakfast|lunch|dinner)\s*(of\s*)?[:：]?\s*/i, '').trim();
  }
  function hotelOf(text, lang) {
    var t = String(text), m = null;
    var re = lang === 'ko' ? RE_HOTEL_KO : RE_HOTEL_EN;
    re.lastIndex = 0;
    var last = null;
    function badHotel(c) {
      /* 「전용차량으로 호텔 이동」·「21:40 호텔 체크인」처럼 이름 없이 남은 조각 */
      if (!c) return true;
      if (/(으로|에서|까지|부터)\s/.test(c) || /(이동|체크인|도착)\s*$/.test(c)) return true;
      if (/^[\d:.,\s]+(호텔|리조트|콘도|숙소|료칸)/.test(c)) return true;
      return false;
    }
    while ((m = re.exec(t)) !== null) {
      var cand = m[1].trim();
      if (badHotel(cand)) continue;
      last = cand;
    }
    if (!last) {
      /* "○○호텔(준5성) 1박" 처럼 등급만 있거나, 영문 상품에 한글 호텔명이 섞인 경우까지 */
      var k = /([가-힣A-Za-z0-9()·\s]{2,26}?(?:호텔|리조트|콘도|료칸))/g, kk = null, klast = null;
      while ((kk = k.exec(t)) !== null) {
        var c2 = kk[1].trim();
        if (badHotel(c2)) continue;
        klast = c2;
      }
      last = klast;
    }
    if (!last) return null;
    /* 「일정 브리핑 · 나이로비 호텔」처럼 앞 조각이 섞이면 숙소 단어가 있는 조각만 */
    var parts = last.split(/\s*[·,]\s*/);
    var hit = parts.filter(function (x) { return /(호텔|리조트|콘도|료칸|캠프|캠핑|숙소|게하|빌라|한옥|Hotel|Resort|Lodge|Camp|Villa)/i.test(x); });
    if (hit.length) last = hit[hit.length - 1].trim();
    var g = RE_GRADE.exec(last) || RE_GRADE.exec(t);
    return { name: last, grade: g ? g[1].replace(/\s+/g, '') : '' };
  }
  function flightOf(text) {
    var m = RE_FLIGHT.exec(String(text));
    return m ? m[1].replace(/\s+/g, '') : '';
  }
  /* 「호텔 투숙」·「계림 라마다호텔 또는 동급(준5성)」— 숙박 줄과 같은 호텔을 가리키는 항목인지 */
  function isHotelBlock(txt, name) {
    var t = String(txt || '').trim();
    if (t === '호텔 투숙' || t === '호텔' || t === '숙소') return true;
    if (!/(호텔|리조트|콘도|숙소)/.test(t)) return false;
    var a = t.replace(/[\s()\[\]]/g, ''), b = String(name || '').replace(/[\s()\[\]]/g, '');
    if (!a || !b) return false;
    return a.indexOf(b) === 0 || b.indexOf(a) === 0;
  }
  /* ---- 2026-12-18 · 표 원문(「11/20 / 인천/광주 / OZ 369 / …」) 자동 정리 ----------
     PDF·엑셀 일정표를 그대로 올리면 칸과 칸이 「/」로 이어 붙은 한 줄이 됩니다.
     그런 줄은 칸 단위로 다시 나눠 날짜·항공편·시간·지역·관광·식사·숙소로 갈라 담습니다. */
  var RE_SEP_SLASH = /\s+\/\s+/;
  var RE_DATE_CELL = /^\d{1,2}\s*\/\s*\d{1,2}$/;
  var RE_TIME_PAIR = /^(\d{1,2}:\d{2})\s*\/\s*(\d{1,2}:\d{2})$/;
  var RE_FLIGHT_CELL = /^([A-Z]{1,3})\s?(\d{1,4})$/;
  var RE_CITY_NOT = /(공원|광장|시장|거리|동굴|박물관|타워|마을|기지|유람|쇼|사찰|성당|전망|해변|계곡|폭포|호수|출발|도착)$/;
  var RE_LABEL_HOTEL = /^(?:호텔|숙소|숙박|호텔명|숙박시설)$/;
  var RE_LABEL_MEAL = /^(?:식사|식당|식사내역)$/;
  var RE_NOISE_CELL = /^(?:전용차량|전일정|전일|차량|버스|가이드|현지가이드|일정|비고|기타|포함|불포함)$/;
  var RE_ROUTE_CELL = /^[가-힣A-Za-z]{2,8}(?:\s*\/\s*[가-힣A-Za-z]{2,8})+$/;
  var RE_CITY_CELL = /^(?:[가-힣]{2,5}|[가-힣]{2,5}\s?\([^)]*\))$/;
  var RE_BOILER = /(상기\s*일정|변경될\s*수\s*있|감사드리|최선을\s*다하|저희\s*회사)/;

  /* 「계 림」·「호 텔」처럼 한 글자씩 떨어진 칸 글자를 붙입니다 (한글 한 글자 연속만) */
  function deSpaceHangul(s) {
    var toks = String(s || '').split(/\s+/), out = [], run = [];
    function isOne(t) { return /^[가-힣]$/.test(t); }
    function flush() { if (run.length) { out.push(run.join('')); run = []; } }
    for (var i = 0; i < toks.length; i++) {
      if (isOne(toks[i])) { run.push(toks[i]); continue; }
      flush(); out.push(toks[i]);
    }
    flush();
    return out.join(' ').replace(/\s+/g, ' ').trim();
  }
  function splitCells(s) {
    var out = [], buf = '', depth = 0, t = String(s || '');
    for (var i = 0; i < t.length; i++) {
      var c = t.charAt(i);
      if (c === '[' || c === '(' || c === '（' || c === '【' || c === '<') depth++;
      else if (c === ']' || c === ')' || c === '）' || c === '】' || c === '>') depth = Math.max(0, depth - 1);
      if (depth === 0 && c === '/') {
        /* 「11/20」·「08:40/11:15」처럼 숫자 사이의 「/」는 칸 구분이 아닙니다 */
        var pv = t.charAt(i - 1), nx = t.charAt(i + 1);
        if (/\d/.test(pv) && /\d/.test(nx)) { buf += c; continue; }
        out.push(buf); buf = ''; continue;
      }
      buf += c;
    }
    out.push(buf);
    return out.map(function (x) { return x.trim(); }).filter(Boolean);
  }

  function tidyTxt(v) {
    return String(v || '').replace(/(미팅|조식|석식|중식|체크인|체크아웃|투숙)후/g, '$1 후')
      .replace(/([가-힣])출발/g, '$1 출발').replace(/([가-힣])도착/g, '$1 도착');
  }
  /* 「호텔 계림 라마다호텔 또는 동급[준5성]」 처럼 앞에 붙은 라벨을 떼고 호텔명만 */
  function aiTidyLabel(v) {
    return String(v || '').replace(/^(?:호텔|숙소|숙박)\s+/, '').trim();
  }
  function aiTidy2(v) { return aiTidyLabel(tidyTxt(v)); }

  /* 표 원문 한 줄 → 일차 카드 구조 */
  function parseTableDay(raw, lang) {
    var cells = splitCells(deSpaceHangul(raw));
    var items = [], cities = [], meals = { b: '', l: '', d: '' }, stay = null, notes = [];
    var mode = '', dep = '', arr = '', no = '', lastMove = null, arrUsed = false, routeItem = null;
    function pushItem(txt, tm) {
      var v = String(txt || '').replace(/^[▶▷►\-–—·•:]\s*/, '').trim();
      v = tidyTxt(v);
      if (!v || v.length > 120) return null;
      for (var k = 0; k < items.length; k++) if (items[k].text === v) return items[k];
      var it = { t: tm || '', text: v };
      items.push(it);
      return it;
    }
    /* 편명·열차·시간·출발/도착 문구를 하나의 이동 줄로 묶습니다
       — 「08:40 OZ369 인천 국제공항 출발 → 11:15 광주 도착」 */
    function newMove(text) {
      if (routeItem && items[items.length - 1] === routeItem) {          /* 바로 앞 지역 이동 줄은 이 줄로 합칩니다 */
        items.pop(); routeItem = null;
      }
      var it = pushItem(((dep ? dep + ' ' : '') + (no ? no + ' ' : '') + text).trim(), dep);
      lastMove = it; arrUsed = false;
      dep = ''; no = ''; return it;
    }
    var t = '';
    cells.forEach(function (c0) {
      var c = c0.replace(/^[▶▷►\-–—·•]+\s*/, '').trim();
      if (!c) return;
      if (RE_DATE_CELL.test(c)) return;                       /* 날짜 칸은 버립니다 */
      var tp = RE_TIME_PAIR.exec(c);
      if (tp) { dep = dep || tp[1]; arr = tp[2]; return; }
      var fm = RE_FLIGHT_CELL.exec(c);
      if (fm) { no = fm[1] + fm[2]; return; }
      if (RE_LABEL_HOTEL.test(c)) { mode = 'hotel'; return; }
      if (RE_LABEL_MEAL.test(c)) { mode = 'meal'; return; }
      if (RE_NOISE_CELL.test(c)) return;
      if (RE_BOILER.test(c)) { notes.push(c); return; }
      if (mode === 'meal') {
        var m = /^(조식|아침|breakfast|중식|점심|런치|lunch|석식|저녁|만찬|dinner)\s*[:：]?\s*(.*)$/i.exec(c);
        if (m) {
          var v = m[0].replace(/\s+/, ' ').trim();
          if (/^(조식|아침|breakfast)/i.test(m[1])) meals.b = meals.b || v;
          else if (/^(중식|점심|런치|lunch)/i.test(m[1])) meals.l = meals.l || v;
          else meals.d = meals.d || v;
          return;
        }
        pushItem(c, ''); mode = ''; return;
      }
      if (mode === 'hotel') {
        var hs = hotelOf(aiTidy2(c), lang) || (/(호텔|리조트|콘도|숙소)/.test(c) ? { name: aiTidyLabel(c), grade: (RE_GRADE.exec(c) || [''])[0] } : null);
        if (hs && hs.name) stay = stay || hs;
        mode = '';
        return;
      }
      /* 지역 이동 칸 — 「인천/광주」·「광주/계림」 */
      if (RE_ROUTE_CELL.test(c)) {
        var cs = c.split(/\s*\/\s*/);
        cs.forEach(function (x) { if (cities.indexOf(x) < 0) cities.push(x); });
        if (no || dep) { newMove(cs[0] + ' 출발' + (arr ? ' → ' + arr + ' ' + cs[cs.length - 1] + ' 도착' : '')); arrUsed = !!arr; arr = ''; }
        else routeItem = pushItem(cs.join(' → '), '');
        return;
      }
      if (RE_CITY_CELL.test(c) && !RE_CITY_NOT.test(c)) {
        if (cities.indexOf(c) < 0) cities.push(c);
        return;
      }
      if (/(호텔|리조트|콘도)/.test(c)) {
        var h2 = hotelOf(aiTidy2(c), lang);
        if (h2 && h2.name) { stay = stay || { name: h2.name, grade: h2.grade || (RE_GRADE.exec(c) || [''])[0] }; return; }
      }
      if (/출발/.test(c) && (no || dep)) { newMove(c); return; }
      if (/도착/.test(c) && lastMove && arr && !arrUsed) {
        lastMove.text += ' → ' + arr + ' ' + tidyTxt(c);
        arrUsed = true; arr = '';
        return;
      }
      pushItem(c, dep || t);
      if (/출발|이동|도착|투숙|체크인/.test(c)) { dep = ''; arr = ''; }
    });
    if (no) newMove('');
    if (!meals.b && !meals.l && !meals.d) meals = mealsOf(deSpaceHangul(raw));
    if (!stay) {
      var hs2 = hotelOf(deSpaceHangul(raw), lang);
      if (hs2 && hs2.name && hs2.name !== '호텔') stay = hs2;
    }
    var title = cities.filter(function (x, i, a) { return a.indexOf(x) === i; }).join(' → ');
    return { title: title, blocks: items, meals: meals, stay: stay, move: '', notes: notes };
  }

  function parseDayStrings(list, lang) {
    var out = [];
    arr(list).forEach(function (raw, i) {
      var s = String(raw || '').trim();
      if (!s) return;
      if (RE_SEP_SLASH.test(s) && !/\s[—–]\s/.test(s)) {          /* 표 원문 한 줄 */
        var tp = parseTableDay(s, lang);
        if (tp.blocks.length || tp.stay || tp.title) {
          out.push({ n: i + 1, title: tp.title, blocks: tp.blocks, meals: tp.meals, stay: tp.stay, move: tp.move, notes: tp.notes });
          return;
        }
      }
      var n = i + 1, m = RE_DAY_KO.exec(s) || RE_DAY_EN.exec(s);
      if (m) { n = Number(m[1]); s = s.slice(m[0].length); }
      var title = s, rest = '';
      var dash = s.split(/\s+[—–-]{1,2}\s+/);
      if (dash.length > 1) { title = dash[0]; rest = dash.slice(1).join(' · '); }
      /* 「제목 — 오전 · 오후 · 저녁」 형태만 블록으로 나눕니다.
         구분자가 없는 한 줄 일정은 제목만 두고, 같은 말이 블록으로 되풀이되지 않게 합니다. */
      var items = rest ? splitItems(rest) : [];
      /* 구분자가 없는 한 줄은 「,」를 먼저 보고(제목, 그 뒤 일정) 없으면 「→」 기준으로 나눕니다 */
      if (!rest) {
        var c1 = s.indexOf(',');
        if (c1 > 0) {
          title = s.slice(0, c1).trim();
          items = splitItems(s.slice(c1 + 1));
        } else if (s.indexOf('→') >= 0) {
          var seg = splitItems(s);
          if (seg.length > 1) { title = seg[0]; items = seg.slice(1); }
        }
      }
      var blocks = [];
      var pendingTime = '';
      var stayD = hotelOf(raw, lang);
      items.forEach(function (it) {
        var tm = RE_TIME.exec(it);
        var t = '';
        if (tm) { t = tm[1].replace(/\s+/g, ''); it = it.slice(tm[0].length); }
        blocks.push({ t: t, text: it });
      });
      /* 숙소는 아래 🏨 줄에 나오니, 같은 호텔을 가리키는 일정 항목은 빼서 두 번 나오지 않게 합니다 */
      if (stayD && stayD.name) {
        blocks = blocks.filter(function (b) { return !isHotelBlock(b.text, stayD.name); });
      }
      /* 시간이 없으면 오전/오후/저녁 순서로 */
      blocks.forEach(function (b, k) { if (!b.t) b.t = ''; });
      out.push({ n: n, title: title, blocks: blocks, meals: mealsOf(rest || s), stay: stayD, move: flightOf(raw) });    });
    return out;
  }

  /* 포함사항에서 조식·중식·석식 횟수를 읽어 일차별 식사 기본값을 채운다 */
  function mealCountsFromInc(inc) {
    var t = arr(inc).join(' ');
    var out = { b: 0, l: 0, d: 0 };
    var mb = /조식\s*(\d+)\s*회|(\d+)\s*회\s*조식/.exec(t);
    var ml = /중식\s*(\d+)\s*회|(\d+)\s*회\s*중식/.exec(t);
    var md = /석식\s*(\d+)\s*회|(\d+)\s*회\s*석식/.exec(t);
    if (mb) out.b = Number(mb[1] || mb[2]);
    if (ml) out.l = Number(ml[1] || ml[2]);
    if (md) out.d = Number(md[1] || md[2]);
    return out;
  }

  /* ---- model ------------------------------------------------------------- */
  function build(p, lang) {
    var dt = (window.MM_DT || {})[p && p.code] || {};
    var itinAll = (lang !== 'ko' && p && p.itEn && p.itEn.length) ? p.itEn : ((p && p.it) || []);
    /* 「숙소: …」「식사: …」는 일정이 아니라 폼이 덧붙인 요약줄이라 일차에서 뺍니다 */
    var itinList = arr(itinAll).filter(function (x) {
      var s = String(x || '').trim();
      if (/^숙소\s*[:：]/.test(s) || /^식사\s*[:：]/.test(s)) return false;
      return !!s;
    });
    var days;

    if (dt.days && dt.days.length) {
      /* 상품의 일정 문장을 먼저 해석하고, 손으로 쓴 상세(dt.days)를 일차별로 덮어씁니다 */
      var base = parseDayStrings(itinList, lang);
      var byN = {};
      base.forEach(function (d) { byN[d.n] = d; });
      days = dt.days.map(function (d, i) {
        var pv = byN[d.n || (i + 1)] || { blocks: [], meals: { b: '', l: '', d: '' } };
        return {
          n: d.n || (i + 1),
          dow: pick(d.dow, lang),
          title: pick(d.title, lang) || pv.title,
          sub: pick(d.sub, lang) || pv.sub || '',
          blocks: (d.blocks && d.blocks.length
            ? arr(d.blocks).map(function (b) { return { t: b.t || '', text: pick(b.text || b, lang), title: pick(b.title, lang) }; })
            : pv.blocks),
          meals: {
            b: pick(d.meals && d.meals.b, lang) || pv.meals.b,
            l: pick(d.meals && d.meals.l, lang) || pv.meals.l,
            d: pick(d.meals && d.meals.d, lang) || pv.meals.d
          },
          stay: d.stay ? { name: pick(d.stay.name, lang), grade: gradeText(d.stay.grade, lang), area: pick(d.stay.area, lang) } : pv.stay,
          move: pick(d.move, lang) || pv.move,
          free: !!(d.free || (d.free == null && pv.free))
        };
      });
      /* 손으로 쓰지 않은 일차는 해석 결과를 그대로 */
      base.forEach(function (d) { if (!days.some(function (x) { return x.n === d.n; }) && d.n <= (p && p.days || 99)) days.push(d); });
      days.sort(function (a, b) { return a.n - b.n; });
    } else {
      days = parseDayStrings(itinList, lang);
    }
    /* 포함사항의 「조식 3회」 같은 표기로 빈 식사 칸을 보완 (손으로 쓴 상세가 없는 칸만) */
    (function () {
      var mc = mealCountsFromInc(lang !== 'ko' && p && p.incEn ? p.incEn : (p && p.inc));
      if (!(mc.b || mc.l || mc.d)) return;
      /* 2026-12-18 — 이미 채워진 식사 칸을 먼저 세고, 모자란 만큼만 보완합니다(예전에는 빈 칸을 세지 않아
         포함사항의 횟수보다 요약 집계가 많아질 수 있었습니다). */
      var bi = 0, li = 0, di = 0;
      days.forEach(function (d) { if (d.meals.b) bi++; if (d.meals.l) li++; if (d.meals.d) di++; });
      days.forEach(function (d, i) {
        /* 조식은 첫날 밤을 보낸 다음 날부터 — 첫날 아침은 없습니다 */
        if (i > 0 && !d.meals.b && bi < mc.b) { d.meals.b = L('brkFull', lang); bi++; }
        if (!d.meals.l && li < mc.l) { d.meals.l = L('lunFull', lang); li++; }
        if (!d.meals.d && di < mc.d) { d.meals.d = L('dinFull', lang); di++; }
      });
    })();

    /* 요약용 식사 집계 */
    var cnt = { b: 0, l: 0, d: 0 };
    days.forEach(function (d) {
      if (d.meals.b) cnt.b++;
      if (d.meals.l) cnt.l++;
      if (d.meals.d) cnt.d++;
    });

    /* 호텔 */
    var hotels = [];
    if (dt.hotels && dt.hotels.length) {
      hotels = dt.hotels.map(function (h) {
        return {
          name: pick(h.name, lang), grade: gradeText(h.grade, lang) || '', area: pick(h.area, lang),
          room: pick(h.room, lang) || L('roomV', lang),
          amen: arr(h.amen).map(function (a) { return pick(a, lang); }),
          note: pick(h.note, lang), nights: h.nights || ''
        };
      });
    } else {
      var seen = {};
      days.forEach(function (d) {
        if (!d.stay || !d.stay.name) return;
        var key = d.stay.name.toLowerCase().replace(/\s+/g, '');
        if (seen[key]) { seen[key].nights++; return; }
        seen[key] = { name: d.stay.name, grade: d.stay.grade || '', area: '', room: L('roomV', lang), amen: [], note: '', nights: 1 };
        hotels.push(seen[key]);
      });
    }

    /* 항공 */
    var flights = [];
    if (dt.flight && dt.flight.length) {
      flights = dt.flight.map(function (f) {
        return {
          no: f.no || '', dep: f.dep || '', arr: f.arr || '',
          from: pick(f.from, lang), to: pick(f.to, lang), days: pick(f.days, lang), note: pick(f.note, lang)
        };
      });
    } else {
      arr(p && p.meet).forEach(function (m) {
        var f = flightOf(m.ko || m.en || '');
        flights.push({ no: f, dep: m.t || '', arr: '', from: '', to: '', days: '', note: pick(m, lang) });
      });
      if (!flights.length) {
        days.forEach(function (d) {
          if (d.move) flights.push({ no: d.move, dep: '', arr: '', from: '', to: '', days: '', note: d.title });
        });
      }
    }

    /* 호텔 등급 요약 */
    var grade = gradeText(dt.hotelGrade, lang);
    if (!grade) {
      var gs = hotels.map(function (h) { return h.grade; }).filter(Boolean);
      if (gs.length) grade = gs[0] + (gs.length > 1 ? ' ~ ' + gs[gs.length - 1] : '');
    }

    /* 특식 */
    var specials = arr(dt.meals && dt.meals.special).map(function (s) {
      return { name: pick(s.name, lang), desc: pick(s.desc, lang) };
    });
    if (!specials.length && p) {
      arr(lang !== 'ko' && p.incEn ? p.incEn : p.inc).forEach(function (line) {
        var m = /(특식[^,()]{0,40}|[가-힣A-Za-z ]{2,20}(?:볶음밥|사자두|딤섬|훠궈|마라탕|국수|만두|숯불[가-힣]*))/.exec(String(line));
        if (m && /특식|볶음밥|사자두|딤섬|훠궈|마라탕|숯불/.test(m[0])) specials.push({ name: m[0].trim(), desc: '' });
      });
    }

    var inc = arr(lang !== 'ko' && p && p.incEn && p.incEn.length ? p.incEn : (p && p.inc));
    var exc = arr(lang !== 'ko' && p && p.excEn && p.excEn.length ? p.excEn : (p && p.exc));
    var notes = arr(dt.notes).map(function (n) { return pick(n, lang); });
    if (!notes.length) notes = defaultNotes(p, lang, dt);

    return {
      code: p && p.code, lang: lang,
      days: days, cnt: cnt, hotels: hotels, flights: flights,
      grade: grade, specials: specials, inc: inc, exc: exc, notes: notes,
      mealNote: pick(dt.meals && dt.meals.note, lang) || L('mealNote', lang),
      highlights: arr(dt.points).map(function (x) { return pick(x, lang); }),
      hotelNote: pick(dt.hotelNote, lang) || L('hotelNote', lang),
      parsed: !(dt.days && dt.days.length)
    };
  }

  function defaultNotes(p, lang, dt) {
    var overseas = p && p.region && p.region !== 'korea' && p.region !== 'jeju';
    var out = [];
    if (overseas) {
      out.push({ ko: '여권 유효기간은 출발일 기준 6개월 이상 남아 있어야 합니다. 이름·생년월일을 항공권과 같게 확인해 주세요.',
                 en: 'Your passport must be valid for at least 6 months beyond departure; check the name and date of birth match the ticket.',
                 zh: '护照有效期需自出发日起满6个月以上，姓名与出生日期须与机票一致。',
                 'zh-TW': '護照效期需自出發日起滿6個月以上，姓名與出生日期須與機票一致。',
                 ja: 'パスポートは出発日から6か月以上有効である必要があります。氏名・生年月日が航空券と一致するかご確認ください。',
                 ru: 'Паспорт должен быть действителен ещё 6 месяцев с даты выезда; имя и дата рождения — как в билете.',
                 es: 'El pasaporte debe tener al menos 6 meses de validez desde la salida; el nombre y la fecha de nacimiento deben coincidir con el billete.',
                 vi: 'Hộ chiếu phải còn hạn ít nhất 6 tháng tính từ ngày khởi hành; họ tên, ngày sinh phải khớp vé.',
                 th: 'หนังสือเดินทางต้องมีอายุเหลืออย่างน้อย 6 เดือนนับจากวันเดินทาง ชื่อและวันเกิดต้องตรงกับตั๋ว',
                 id: 'Paspor harus berlaku minimal 6 bulan sejak keberangkatan; nama dan tanggal lahir harus sama dengan tiket.',
                 fr: 'Le passeport doit être valable au moins 6 mois après le départ ; le nom et la date de naissance doivent correspondre au billet.',
                 ar: 'يجب أن يكون جواز السفر صالحاً 6 أشهر على الأقل من تاريخ المغادرة وأن يطابق الاسم وتاريخ الميلاد التذكرة.',
                 hi: 'पासपोर्ट प्रस्थान से 6 महीने और वैध होना चाहिए; नाम और जन्मतिथि टिकट से मेल खाएँ।' });
      out.push({ ko: '입국 비자·무비자 조건은 국적과 시기에 따라 달라집니다. 예약 시 담당자가 확인해 드립니다.',
                 en: 'Visa or visa-free entry conditions depend on nationality and timing; our team confirms them at booking.',
                 zh: '入境签证或免签条件依国籍与时期而异，预订时由负责人确认。',
                 'zh-TW': '入境簽證或免簽條件依國籍與時期而異，預訂時由負責人確認。',
                 ja: '入国ビザ・ビザ免除の条件は国籍や時期により異なります。ご予約時に担当者が確認します。',
                 ru: 'Условия визы или безвизового въезда зависят от гражданства и даты; уточняем при бронировании.',
                 es: 'Las condiciones de visado o entrada sin visado dependen de la nacionalidad y la fecha; lo confirmamos al reservar.',
                 vi: 'Điều kiện visa hoặc miễn visa tùy quốc tịch và thời điểm; nhân viên xác nhận khi đặt.',
                 th: 'เงื่อนไขวีซ่าหรือการยกเว้นวีซ่าขึ้นกับสัญชาติและช่วงเวลา เจ้าหน้าที่จะยืนยันตอนจอง',
                 id: 'Ketentuan visa atau bebas visa bergantung kewarganegaraan dan waktu; staf mengonfirmasi saat pemesanan.',
                 fr: 'Les conditions de visa ou d’exemption dépendent de la nationalité et de la période ; nous les confirmons à la réservation.',
                 ar: 'تختلف شروط التأشيرة أو الإعفاء منها بحسب الجنسية والتوقيت، ويؤكدها فريقنا عند الحجز.',
                 hi: 'वीज़ा या वीज़ा-मुक्त प्रवेश की शर्तें नागरिकता और समय पर निर्भर हैं; बुकिंग पर हमारी टीम पुष्टि करती है।' });
    }
    out.push({ ko: '최소 출발 인원과 취소·변경 규정은 상품과 출발일에 따라 다릅니다. 예약 시 확정 내용을 서면으로 안내드립니다.',
               en: 'Minimum group size and cancellation/change rules vary by product and date; confirmed terms are given in writing at booking.',
               zh: '最少成行人数与取消·变更规定因商品和出发日而异，预订时以书面告知确认内容。',
               'zh-TW': '最少成行人數與取消·變更規定因商品和出發日而異，預訂時以書面告知確認內容。',
               ja: '最少催行人数・取消・変更規定は商品と出発日で異なります。ご予約時に確定内容を書面でご案内します。',
               ru: 'Минимальный размер группы и правила отмены зависят от продукта и даты; подтверждённые условия выдаём письменно.',
               es: 'El mínimo de pasajeros y las normas de cancelación varían según el producto y la fecha; se entregan por escrito al reservar.',
               vi: 'Số khách tối thiểu và quy định hủy/thay đổi tùy sản phẩm và ngày đi; điều kiện xác nhận được gửi bằng văn bản khi đặt.',
               th: 'จำนวนผู้เดินทางขั้นต่ำและเงื่อนไขการยกเลิก/เปลี่ยนแปลงขึ้นกับสินค้าและวันเดินทาง ยืนยันเป็นลายลักษณ์อักษรตอนจอง',
               id: 'Jumlah peserta minimum dan aturan pembatalan/perubahan berbeda per produk dan tanggal; ketentuan tertulis diberikan saat pemesanan.',
               fr: 'Le minimum de participants et les conditions d’annulation varient selon le produit et la date ; les termes confirmés sont remis par écrit.',
               ar: 'الحد الأدنى للمشاركين وشروط الإلغاء أو التغيير تختلف بحسب المنتج والتاريخ، وتُسلَّم الشروط المؤكدة كتابةً عند الحجز.',
               hi: 'न्यूनतम यात्री संख्या और रद्द/परिवर्तन नियम उत्पाद व तारीख पर निर्भर हैं; पुष्ट शर्तें बुकिंग पर लिखित में दी जाती हैं।' });
    if (p && p.min) {
      var n = p.min;
      out.push({ ko: '이 상품은 최소 ' + n + '명부터 출발합니다. 인원이 모이지 않으면 출발 7일 전까지 안내드립니다.',
                 en: 'This product departs with at least ' + n + ' travellers; if the group does not form we let you know by 7 days before departure.',
                 zh: '本商品最少 ' + n + ' 人成行，如人数不足将于出发前7天告知。',
                 'zh-TW': '本商品最少 ' + n + ' 人成行，如人數不足將於出發前7天告知。',
                 ja: '本商品は最少 ' + n + ' 名で出発します。人数が揃わない場合は出発7日前までにご連絡します。',
                 ru: 'Поездка состоится от ' + n + ' человек; если группа не набирается, сообщаем за 7 дней.',
                 es: 'El viaje sale con un mínimo de ' + n + ' personas; si no se completa, avisamos 7 días antes.',
                 vi: 'Tour khởi hành tối thiểu ' + n + ' khách; nếu không đủ sẽ báo trước 7 ngày.',
                 th: 'ทัวร์ออกเดินทางขั้นต่ำ ' + n + ' ท่าน หากไม่ครบจะแจ้งก่อน 7 วัน',
                 id: 'Perjalanan berangkat minimal ' + n + ' peserta; jika tidak terpenuhi kami beri tahu 7 hari sebelumnya.',
                 fr: 'Le voyage part avec au moins ' + n + ' personnes ; si le groupe ne se forme pas, nous prévenons 7 jours avant.',
                 ar: 'تنطلق الرحلة بحد أدنى ' + n + ' مسافرين، وإن لم تكتمل المجموعة نبلغكم قبل 7 أيام.',
                 hi: 'यह यात्रा कम से कम ' + n + ' लोगों से चलती है; समूह न बनने पर हम 7 दिन पहले सूचित करते हैं।' });
    }
    return out.map(function (o) { return pick(o, lang); });
  }

  /* ---- render ------------------------------------------------------------ */
  function stars(grade) {
    var g = String(grade || '');
    if (/준\s*5\s*성/.test(g)) return '★★★★☆';
    var m = /(\d)\s*성/.exec(g);
    if (!m) return '';
    var n = Math.min(5, Number(m[1]));
    var s = '';
    for (var i = 0; i < n; i++) s += '★';
    return s;
  }
  function durText(p, lang) {
    var d = (p && p.days) || 0, n = (p && p.nights) || 0;
    if (lang === 'ko') return d + '일' + (n ? ' · ' + n + '박' : '');
    var dd = d + (lang === 'zh' || lang === 'zh-TW' ? '天' : lang === 'ja' ? '日' : 'D');
    var nn = n ? (lang === 'zh' || lang === 'zh-TW' ? n + '晚' : lang === 'ja' ? n + '泊' : n + 'N') : '';
    return dd + (nn ? ' · ' + nn : '');
  }

  function summaryBar(m, p, lang) {
    var rows = [];
    /* 항공 */
    if (m.flights.length) {
      var fh = m.flights.slice(0, 2).map(function (f) {
        var line = [];
        if (f.no) line.push('<b class="mdt-no">' + esc(f.no) + '</b>');
        if (f.dep) line.push('<span class="mdt-tm">' + esc(f.dep) + '</span>');
        if (f.from || f.to) line.push('<span class="mdt-io">' + esc(f.from || '') + (f.to ? ' → ' + esc(f.to) : '') + '</span>');
        if (f.arr) line.push('<span class="mdt-arr">' + esc(f.arr) + '</span>');
        if (!f.no && f.note) line.push('<span class="mdt-io">' + esc(f.note) + '</span>');
        return '<span class="mdt-fl">' + line.join(' ') + (f.days ? ' <i class="mdt-dw">' + esc(f.days) + '</i>' : '') + '</span>';
      }).join('');
      rows.push('<div class="mdt-srow"><span class="mdt-k">✈ ' + L('flight', lang) + '</span><span class="mdt-v">' + fh + '</span></div>');
    }
    rows.push('<div class="mdt-srow"><span class="mdt-k">🗓 ' + L('period', lang) + '</span><span class="mdt-v"><b>' + esc(durText(p, lang)) + '</b>' +
      (p && p.min ? ' <i class="mdt-dw">' + L('minPax', lang) + ' ' + p.min + L('paxUnit', lang) + '</i>' : '') + '</span></div>');
    if (m.grade) rows.push('<div class="mdt-srow"><span class="mdt-k">' + (p && p.region === 'cruise' ? '🚢 ' + (lang === 'ko' ? '선박' : 'Ship') : '🏨 ' + L('hotelG', lang)) + '</span><span class="mdt-v"><b>' + esc(m.grade) + '</b>' +
      (stars(m.grade) ? ' <span class="mdt-st">' + stars(m.grade) + '</span>' : '') + '</span></div>');
    var mealBits = [];
    if (m.cnt.b) mealBits.push(L('brk', lang) + ' ' + m.cnt.b);
    if (m.cnt.l) mealBits.push(L('lun', lang) + ' ' + m.cnt.l);
    if (m.cnt.d) mealBits.push(L('din', lang) + ' ' + m.cnt.d);
    if (m.specials.length) mealBits.push('<b class="mdt-sp">' + (lang === 'ko' ? '특식 ' + m.specials.length + '종' : 'special ' + m.specials.length) + '</b>');
    rows.push('<div class="mdt-srow"><span class="mdt-k">🍽 ' + L('mealSum', lang) + '</span><span class="mdt-v">' +
      (mealBits.length ? mealBits.join(' · ') : (lang === 'ko' ? '일정표 기재 식사 제공' : 'meals as listed')) + '</span></div>');
    return '<div class="mdt-sum">' + rows.join('') + '</div>';
  }

  function dayCard(d, m, p, lang) {
    var lg = lang;
    var h = '<article class="mdt-day' + (d.free ? ' free' : '') + '">' +
      '<header class="mdt-dh"><span class="mdt-badge">' +
      (lg === 'ko' || lg === 'ja' ? 'Day ' + d.n : (lg === 'zh' || lg === 'zh-TW' ? '第' + d.n + '天' : 'Day ' + d.n)) +
      '</span><div class="mdt-dt"><b>' + esc(d.title || '') + '</b>' +
      (d.dow ? '<i>' + esc(d.dow) + '</i>' : '') + '</div></header>';
    if (d.sub) h += '<p class="mdt-dsub">' + esc(d.sub) + '</p>';
    if (d.blocks && d.blocks.length) {
      h += '<ul class="mdt-blk">' + d.blocks.map(function (b) {
        return '<li>' + (b.t ? '<span class="mdt-bt">' + esc(b.t) + '</span>' : '<span class="mdt-bt dot">•</span>') +
          '<div class="mdt-bx">' + (b.title ? '<b>' + esc(b.title) + '</b>' : '') +
          (b.text ? '<p>' + esc(b.text) + '</p>' : '') + '</div></li>';
      }).join('') + '</ul>';
    }
    /* 하단 요약 바 : 식사 · 숙박 · 이동 */
    var bits = [];
    var mm = d.meals || {};
    if (mm.b || mm.l || mm.d) {
      bits.push('<span class="mdt-mc">' +
        '<i class="' + (mm.b ? 'on' : '') + '"><b>' + L('brk', lang) + '</b>' + esc(mealVal(mm.b) || '—') + '</i>' +
        '<i class="' + (mm.l ? 'on' : '') + '"><b>' + L('lun', lang) + '</b>' + esc(mealVal(mm.l) || '—') + '</i>' +
        '<i class="' + (mm.d ? 'on' : '') + '"><b>' + L('din', lang) + '</b>' + esc(mealVal(mm.d) || '—') + '</i></span>');
    }
    if (d.stay && d.stay.name) {
      bits.push('<span class="mdt-sc">🏨 ' + esc(d.stay.name) + (d.stay.grade ? ' <i>' + esc(d.stay.grade) + '</i>' : '') + '</span>');
    }
    if (d.move) bits.push('<span class="mdt-mv">✈ ' + esc(d.move) + '</span>');
    if (!d.stay && !(p && p.region === 'cruise') && d.n < (p && p.days ? p.days : 99) && d.n <= ((p && p.nights) || 0)) {
      bits.push('<span class="mdt-sc">🏨 ' + (lang === 'ko' ? '동급 호텔' : L('sameGrade', lang)) + ' <i>' + L('hotelConf', lang) + '</i></span>');
    }
    if (bits.length) h += '<div class="mdt-bar">' + bits.join('') + '</div>';
    return h + '</article>';
  }

  function paneDay(m, p, lang) {
    var h = '';
    if (m.highlights.length) {
      h += '<div class="mdt-points"><span class="mdt-ph">✦ ' + L('pointT', lang) + '</span>' +
        m.highlights.map(function (x) { return '<span class="mdt-pt">' + esc(x) + '</span>'; }).join('') + '</div>';
    }
    if (!m.days.length) {
      h += '<p class="mdt-empty">' + (lang === 'ko' ? '일정 정보를 준비하고 있습니다. 담당자에게 문의해 주세요.'
        : 'Itinerary details are being prepared — please ask our team.') + '</p>';
    }
    h += m.days.map(function (d) { return dayCard(d, m, p, lang); }).join('');
    return h;
  }

  function paneHotel(m, lang) {
    var h = '';
    if (m.hotels.length) {
      h += '<div class="mdt-hg">' + m.hotels.map(function (x) {
        return '<article class="mdt-hcard">' +
          '<div class="mdt-hh"><b>' + esc(x.name) + '</b>' +
          (x.grade ? '<span class="mdt-hgr">' + esc(x.grade) + (stars(x.grade) ? ' ' + stars(x.grade) : '') + '</span>' : '') +
          (x.nights ? '<span class="mdt-hn">' + x.nights + L('nightsUnit', lang) + '</span>' : '') + '</div>' +
          (x.area ? '<div class="mdt-hr"><span class="mdt-k2">' + L('areaT', lang) + '</span><span>' + esc(x.area) + '</span></div>' : '') +
          '<div class="mdt-hr"><span class="mdt-k2">' + L('roomT', lang) + '</span><span>' + esc(x.room || L('roomV', lang)) + '</span></div>' +
          (x.amen && x.amen.length ? '<div class="mdt-hr"><span class="mdt-k2">' + L('amenT', lang) + '</span><span class="mdt-am">' +
            x.amen.map(function (a) { return '<i>' + esc(a) + '</i>'; }).join('') + '</span></div>' : '') +
          (x.note ? '<p class="mdt-hnote">' + esc(x.note) + '</p>' : '') +
          '</article>';
      }).join('') + '</div>';
    } else {
      h += '<div class="mdt-hcard empty"><b>' + (lang === 'ko' ? '숙박 ' + ((m.days.length || 1) - 1) + '박 · 동급 호텔' : 'Hotel, same grade') + '</b>' +
        '<div class="mdt-hr"><span class="mdt-k2">' + L('roomT', lang) + '</span><span>' + L('roomV', lang) + '</span></div>' +
        '<p class="mdt-hnote">' + (lang === 'ko' ? '확정 호텔은 출발 전에 안내드립니다.' : 'The confirmed hotel is advised before departure.') + '</p></div>';
    }
    h += '<p class="mdt-note">' + esc(m.hotelNote) + '</p>';
    return h;
  }

  function mealCell(v) { return v ? '<span class="mdt-mok">' + esc(mealVal(v) || v) + '</span>' : '<span class="mdt-mno">—</span>'; }
  var lang0 = 'ko';

  function paneMeal(m, lang) {
    lang0 = lang;
    var h = '<div class="mdt-mt-wrap"><table class="mdt-mt"><thead><tr>' +
      '<th>' + L('day', lang) + '</th><th>' + L('brkFull', lang) + '</th><th>' + L('lunFull', lang) + '</th><th>' + L('dinFull', lang) + '</th></tr></thead><tbody>' +
      (m.days.length ? m.days.map(function (d) {
        return '<tr><td class="d"><b>' + d.n + '</b>' + (d.dow ? '<i>' + esc(d.dow) + '</i>' : '') + '</td>' +
          '<td>' + mealCell(d.meals.b) + '</td><td>' + mealCell(d.meals.l) + '</td><td>' + mealCell(d.meals.d) + '</td></tr>';
      }).join('') : '<tr><td colspan="4" class="mdt-empty">' + (lang === 'ko' ? '식사 정보가 아직 없습니다.' : 'No meal details yet.') + '</td></tr>') +
      '</tbody></table></div>';
    if (m.specials.length) {
      h += '<div class="mdt-spec"><span class="mdt-ph">🍽 ' + L('specialT', lang) + '</span>' +
        m.specials.map(function (s) {
          return '<div class="mdt-spc"><b>' + esc(s.name) + '</b>' + (s.desc ? '<small>' + esc(s.desc) + '</small>' : '') + '</div>';
        }).join('') + '</div>';
    }
    h += '<p class="mdt-note">' + esc(m.mealNote) + '</p>';
    return h;
  }

  function paneInfo(m, p, lang) {
    var col = function (cls, ico, title, list) {
      return '<div class="mdt-icol ' + cls + '"><h5>' + ico + ' ' + title + '</h5><ul>' +
        (list.length ? list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('')
          : '<li class="mdt-none">' + (lang === 'ko' ? '표기 없음' : 'None listed') + '</li>') + '</ul></div>';
    };
    return '<div class="mdt-cmp">' +
      col('inc', '✓', L('incT', lang), m.inc) +
      col('exc', '✕', L('excT', lang), m.exc) + '</div>' +
      '<div class="mdt-notes"><h5>ℹ ' + L('noteT', lang) + '</h5><ul>' +
      m.notes.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
  }

  /* 🗺️ 여행 지도 · 동선 (/map.html?tour=CODE) — 2026-12-21
     상품 하단 버튼은 그 상품 1개의 동선만 연다(채널 목록과 분리).
     같은 출처의 localStorage에 상품 일정을 잠깐 넣어 두어, Supabase에 없는
     내장 상품도 지도가 그 상품 일정 그대로 그릴 수 있게 합니다. */
  var TOURPS = {};
  function mapCta(p, lang) {
    var ko = lang === 'ko';
    var code = p && p.code ? String(p.code) : '';
    if (code) TOURPS[code] = p;
    var href = '/map.html' + (code ? '?tour=' + encodeURIComponent(code) + (lang && lang !== 'ko' ? '&lang=' + encodeURIComponent(lang) : '') : '');
    return '<a class="mdt-mapcta" href="' + href + '" data-code="' + esc(code) + '" target="_blank" rel="noopener">' +
      '<span class="mdt-mci" aria-hidden="true">🗺️</span>' +
      '<span class="mdt-mct"><b>' + (ko ? '지도에서 동선 보기' : 'View route on map') + '</b>' +
      '<small>' + (ko ? '이 상품의 일정 동선만 바로 · 관광지·숙소·공항 핀 · 구간 거리' : 'This product’s route only · pins, distances') + '</small></span>' +
      '<span class="mdt-mcg" aria-hidden="true">→</span></a>';
  }
  /* 📱 모바일 일정표 열기 — 해구 3종 전용 (2026-12-23) · /itineraries/haikou-*.html (금액 0건 · 판매가 빈 칸 · 노노노 강조) */
  var ITIN = {
    'MTA-OB-HAK23E': { u: '/itineraries/haikou-2n3d.html', n: '노쇼핑·노옵션·노강요(노노노)' },
    'MTA-OB-HAK34': { u: '/itineraries/haikou-3n4d.html', n: '노쇼핑·노옵션·노팁(노노노)' },
    'MTA-OB-HAK45T': { u: '/itineraries/haikou-4n5d.html', n: '노쇼핑·노옵션·노팁(노노노)' }
  };
  function itinCta(p, lang) {
    var it = p && ITIN[p.code]; if (!it) return '';
    var ko = lang === 'ko';
    return '<a class="mdt-mapcta mdt-itin" href="' + it.u + '" target="_blank" rel="noopener">' +
      '<span class="mdt-mci" aria-hidden="true">📱</span>' +
      '<span class="mdt-mct"><b>' + (ko ? '모바일 일정표 열기' : 'Open mobile itinerary') + '</b>' +
      '<small>' + (ko ? '일정 · 호텔별 판매가 빈 칸 · 포함·불포함 — ' + it.n : 'Itinerary · hotel selling price field · included & excluded — no shopping, no options, no tipping') + '</small></span>' +
      '<span class="mdt-mcg" aria-hidden="true">→</span></a>';
  }
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('.mdt-mapcta') : null;
    if (!a) return;
    var code = a.getAttribute('data-code') || '';
    var p = TOURPS[code];
    if (!p) return;
    try {
      var payload = {
        code: code, title: p.ko || p.en || code, titleEn: p.en || '', region: p.region || '',
        days: p.days || 0, nights: p.nights || 0,
        itinerary: (p.it && p.it.length ? p.it : (p.itinerary || []))
      };
      localStorage.setItem('mta_map_tour_payload_v1:' + code, JSON.stringify(payload));
    } catch (err) { /* 저장 못 해도 지도가 Supabase에서 다시 읽습니다 */ }
  }, false);

  /* ---- 📅 출발일·기간별 현황 (2026-12-23) ---------------------------------
     멤버스투어 상품 등록기의 날짜별·요일별 요금(달별 / 기간 구간 / 특정 일자 / 요일별)을
     B2C 상세에 그대로 보여 줍니다. B2B 입금가는 이 사이트에 표시하지 않습니다.
     우선순위: 특정 일자 > 기간 구간 > 달별 > 요일별 > 기본 요금(없으면 상담 후 확정가) */
  var DEP_LOC = { en: 'en-US', zh: 'zh-CN', 'zh-TW': 'zh-TW', ja: 'ja-JP', ru: 'ru-RU', es: 'es-ES', vi: 'vi-VN', th: 'th-TH', id: 'id-ID', fr: 'fr-FR', ar: 'ar-SA', hi: 'hi-IN', el: 'el-GR', he: 'he-IL' };
  function depMonthLabel(ym, lang) {
    var p = String(ym || '').split('-'), y = Number(p[0]), m = Number(p[1]); if (!y || !m) return String(ym || '');
    if (lang === 'ko') return y + '년 ' + m + '월';
    try { return new Intl.DateTimeFormat(DEP_LOC[lang] || 'en-US', { year: 'numeric', month: 'long' }).format(new Date(Date.UTC(y, m - 1, 1))); } catch (e) { return String(ym || ''); }
  }
  function depBlock(p, lang) {
    if (!p || !p.dep || typeof p.dep !== 'object') return '';
    var dep = p.dep;
    var lst = function (a) { return Array.isArray(a) ? a : []; };
    var wk = lst(dep.weekday), rg = lst(dep.range), dt = lst(dep.date), mo = lst(dep.month);
    if (!wk.length && !rg.length && !dt.length && !mo.length) return '';
    var wdArr = (LB.depWd && (LB.depWd[lang] || LB.depWd.en)) || LB.depWd.ko;
    function wdName(d) { return wdArr[Number(d)] || ''; }
    function stBadge(st) {
      st = st || 'open';
      var cls = st === 'soldout' ? 'soldout' : (st === 'closed' ? 'closed' : 'open');
      var tx = st === 'soldout' ? L('depSold', lang) : (st === 'closed' ? L('depClosed', lang) : L('depOpen', lang));
      return '<span class="mdt-dep-st ' + cls + '">' + esc(tx) + '</span>';
    }
    function srcBadge(src) {
      var cls = src === 'date' ? 'dt' : (src === 'range' ? 'rng' : (src === 'month' ? 'mn' : 'wk'));
      var tx = src === 'date' ? L('depBDate', lang) : (src === 'range' ? L('depBRange', lang) : (src === 'month' ? L('depBMonth', lang) : L('depBWeek', lang)));
      return '<span class="mdt-dep-b ' + cls + '">' + esc(tx) + '</span>';
    }
    function priceHtml(v) {
      return (v != null && v !== '' && Number(v) > 0)
        ? '<span class="mdt-dep-pr">' + Number(v).toLocaleString('ko-KR') + (lang === 'ko' ? '원' : ' KRW') + '</span>'
        : '<span class="mdt-dep-pr tbd">' + esc(L('priceTbd', lang)) + '</span>';
    }
    function seatsHtml(v) { return (v != null && v !== '') ? '<span class="mdt-dep-seat">' + esc(L('depSeats', lang)) + ' ' + esc(v) + '</span>' : ''; }
    var ruleRows = [];
    mo.forEach(function (x) {
      ruleRows.push('<div class="mdt-dep-rule">' + srcBadge('month') + '<b>' + esc(depMonthLabel(x.month, lang)) + '</b>' +
        '<span class="mdt-dep-per">' + esc(x.month || '') + '</span>' + stBadge(x.st) + priceHtml(x.b2c) +
        (x.memo ? '<em class="mdt-dep-em">' + esc(x.memo) + '</em>' : '') + seatsHtml(x.seats) + '</div>');
    });
    rg.forEach(function (x) {
      ruleRows.push('<div class="mdt-dep-rule">' + srcBadge('range') + '<b>' + esc(x.label || L('depBRange', lang)) + '</b>' +
        '<span class="mdt-dep-per">' + esc(x.from || '') + ' ~ ' + esc(x.to || '') + '</span>' + stBadge(x.st) + priceHtml(x.b2c) +
        (x.memo ? '<em class="mdt-dep-em">' + esc(x.memo) + '</em>' : '') + seatsHtml(x.seats) + '</div>');
    });
    dt.forEach(function (x) {
      ruleRows.push('<div class="mdt-dep-rule">' + srcBadge('date') + '<b>' + esc(x.date) + '</b><i>' + esc(wdName(mmDowOf(x.date))) + '</i>' +
        stBadge(x.st) + priceHtml(x.b2c) + (x.memo ? '<em class="mdt-dep-em">' + esc(x.memo) + '</em>' : '') + seatsHtml(x.seats) + '</div>');
    });
    wk.forEach(function (x) {
      var days = lst(x.days).map(Number).sort(function (a, b) { return a - b; }).map(function (d) { return wdName(d); }).join('·');
      var per = (x.from || x.to) ? (esc(x.from || '∞') + ' ~ ' + esc(x.to || '∞')) : esc(L('depAllDates', lang));
      ruleRows.push('<div class="mdt-dep-rule">' + srcBadge('weekday') + '<b>' + esc(L('depEvery', lang)) + ' ' + esc(days) + '</b>' +
        '<span class="mdt-dep-per">' + per + '</span>' + stBadge(x.st) + priceHtml(x.b2c) +
        (x.memo ? '<em class="mdt-dep-em">' + esc(x.memo) + '</em>' : '') + seatsHtml(x.seats) + '</div>');
    });
    /* 다가오는 출발일 — 등록 규칙(특정일·기간·요일)에서 next 16개 날짜를 뽑아 우선순위 적용 결과로 표시 */
    var today = mmTodayYmd(), horizon = mmYmdAdd(today, 120);
    var cand = {}, list = [];
    function push(d) { if (!d || d < today) return; if (!cand[d]) { cand[d] = 1; list.push(d); } }
    dt.forEach(function (x) { if (x.date) push(x.date); });
    mo.forEach(function (x) {
      var ym = String(x.month || ''); if (!/^\d{4}-\d{2}$/.test(ym)) return;
      var y = +ym.slice(0, 4), m = +ym.slice(5, 7), dim = new Date(Date.UTC(y, m, 0)).getUTCDate(), n = 0;
      for (var dd = 1; dd <= dim && n < 45; dd++) { var ms = ym + '-' + (dd < 10 ? '0' + dd : dd); if (ms >= today) { push(ms); n++; } }
    });
    rg.forEach(function (x) {
      if (!x.from || !x.to) return;
      var d0 = x.from < today ? today : x.from, dEnd = x.to, n = 0;
      while (d0 <= dEnd && n < 45) { push(d0); d0 = mmYmdAdd(d0, 1); n++; }
    });
    var wmap = {};
    wk.forEach(function (x) { lst(x.days).forEach(function (d) { wmap[Number(d)] = 1; }); });
    if (Object.keys(wmap).length) {
      var d1 = today, k = 0;
      while (d1 <= horizon && k < 120) {
        if (wmap[mmDowOf(d1)]) { var e0 = mmDepEffective(dep, d1, { b2c: p.price }); if (e0.src !== 'base') push(d1); }
        d1 = mmYmdAdd(d1, 1); k++;
      }
    }
    list.sort();
    var maxN = 16, rows = [];
    list.slice(0, maxN).forEach(function (ds) {
      var eff = mmDepEffective(dep, ds, { b2c: p.price });
      if (eff.src === 'base') return;
      rows.push('<div class="mdt-dep-row"><b>' + esc(ds) + '</b><i>' + esc(wdName(mmDowOf(ds))) + '</i>' + srcBadge(eff.src) + stBadge(eff.st) +
        priceHtml(eff.b2c) + (eff.memo ? '<em class="mdt-dep-em">' + esc(eff.memo) + '</em>' : '') +
        ((eff.label && (eff.src === 'range' || eff.src === 'month')) ? '<span class="mdt-dep-em">' + esc(eff.label) + '</span>' : '') + seatsHtml(eff.seats) + '</div>');
    });
    var more = list.length > maxN ? '<div class="mdt-dep-seat">+' + (list.length - maxN) + '</div>' : '';
    return '<div class="mdt-dep">' +
      '<div class="mdt-dep-h"><span aria-hidden="true">📅</span><b>' + esc(L('depTitle', lang)) + '</b><small>' + esc(L('depPri', lang)) + '</small></div>' +
      '<div class="mdt-dep-sub">' + esc(L('depRules', lang)) + '</div>' +
      '<div class="mdt-dep-rules">' + ruleRows.join('') + '</div>' +
      (rows.length ? '<div class="mdt-dep-sub">' + esc(L('depUpcoming', lang)) + '</div><div class="mdt-dep-list">' + rows.join('') + more + '</div>' : '') +
      '</div>';
  }

  function html(p, lang) {
    if (!p) return '';
    lang = lang || 'ko';
    var m = build(p, lang);
    var tb = function (key, ico, id, on) {
      var lab = (id === 'hotel' && p.region === 'cruise') ? (lang === 'ko' ? '선박·선실' : 'Ship & cabin') : L(key, lang);
      return '<button type="button" role="tab" class="mdt-tab' + (on ? ' on' : '') + '" data-mdt="' + id + '" aria-selected="' + (on ? 'true' : 'false') + '">' +
        '<span class="mdt-ico">' + ico + '</span><span class="mdt-tl">' + lab + '</span></button>';
    };
    return '<div class="mdt" data-code="' + esc(p.code) + '">' +
      summaryBar(m, p, lang) +
      depBlock(p, lang) +
      '<div class="mdt-tabs" role="tablist">' +
      tb('tabsDay', '📅', 'day', true) + tb('tabsHotel', '🏨', 'hotel', false) +
      tb('tabsMeal', '🍽️', 'meal', false) + tb('tabsInfo', '✅', 'info', false) +
      '</div>' +
      '<div class="mdt-pane on" data-mdt-pane="day" role="tabpanel">' + paneDay(m, p, lang) + '</div>' +
      '<div class="mdt-pane" data-mdt-pane="hotel" role="tabpanel">' + paneHotel(m, lang) + '</div>' +
      '<div class="mdt-pane" data-mdt-pane="meal" role="tabpanel">' + paneMeal(m, lang) + '</div>' +
      '<div class="mdt-pane" data-mdt-pane="info" role="tabpanel">' + paneInfo(m, p, lang) + '</div>' +
      mapCta(p, lang) +
      itinCta(p, lang) +
      '</div>';
  }

  /* 탭 전환 — 문서에 한 번만 위임 등록 */
  function setTab(btn) {
    var box = btn.closest ? btn.closest('.mdt') : null;
    if (!box) return;
    var id = btn.getAttribute('data-mdt');
    Array.prototype.forEach.call(box.querySelectorAll('.mdt-tab'), function (b) {
      var on = b === btn;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    Array.prototype.forEach.call(box.querySelectorAll('.mdt-pane'), function (pn) {
      pn.classList.toggle('on', pn.getAttribute('data-mdt-pane') === id);
    });
  }
  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('[data-mdt]') : null;
    if (!el || !el.classList.contains('mdt-tab')) return;
    setTab(el);
  }, false);

  /* ---- 인쇄용 문서 (네 탭 전부) ----------------------------------------- */
  function printDoc(p, lang) {
    lang = lang || 'ko';
    var m = build(p, lang);
    var name = (lang !== 'ko' && p.en) ? p.en : p.ko;
    var sec = function (title, body) {
      return '<h2>' + esc(title) + '</h2>' + body;
    };
    var css =
      'body{font-family:-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;color:#0D2E2C;margin:0;padding:20px 16px 40px;line-height:1.55}' +
      'h1{font-size:19px;margin:0 0 3px;letter-spacing:-.02em}.sub{font-size:11.5px;color:#62807D;margin:0 0 14px}' +
      'h2{font-size:13px;margin:16px 0 7px;color:#06807D;border-bottom:1px solid #CBEFEB;padding-bottom:4px}' +
      '.d{border:1px solid #DDF0EC;border-radius:10px;padding:9px 11px;margin:0 0 8px;page-break-inside:avoid}' +
      '.d h3{margin:0 0 4px;font-size:12.5px}.d h3 i{font-style:normal;background:#E4F9F6;color:#06807D;border-radius:999px;padding:1px 7px;font-size:10.5px;margin-right:6px}' +
      '.d ul{margin:0;padding-left:0;list-style:none}.d li{font-size:11.5px;margin:2px 0;display:flex;gap:6px}' +
      '.t{width:38px;color:#06807D;font-weight:800;flex:none}' +
      '.bar{font-size:10.5px;color:#355552;margin-top:5px;border-top:1px dashed #DDF0EC;padding-top:4px}' +
      'table{width:100%;border-collapse:collapse;font-size:11.5px}th,td{border-bottom:1px solid #E6EEF3;padding:5px 4px;text-align:left}' +
      'th{color:#06807D;font-size:10.5px}.inc li,.exc li,.nt li{font-size:11.5px;margin:2px 0}' +
      '.cmp{display:flex;gap:12px}.cmp>div{flex:1}' +
      '.price{margin-top:14px;padding:9px 12px;border-radius:9px;background:#F1F7F6;border:1px solid #CFE5E1;font-size:12.5px;font-weight:800}' +
      '.note{font-size:10.5px;color:#62807D;margin-top:10px}' +
      '.print{position:fixed;right:14px;bottom:14px;padding:10px 16px;border:0;border-radius:10px;background:#0A8F8B;color:#fff;font-size:13px;font-weight:800}' +
      '@media print{.print{display:none}body{padding:0}}';

    var dayHtml = m.days.map(function (d) {
      return '<div class="d"><h3><i>Day ' + d.n + '</i>' + esc(d.title || '') + (d.dow ? ' · ' + esc(d.dow) : '') + '</h3>' +
        (d.sub ? '<p style="font-size:11px;color:#355552;margin:2px 0 4px">' + esc(d.sub) + '</p>' : '') +
        '<ul>' + (d.blocks || []).map(function (b) {
          return '<li><span class="t">' + esc(b.t || '·') + '</span><span>' + esc(b.text || '') + '</span></li>';
        }).join('') + '</ul>' +
        '<div class="bar">' + [d.meals.b ? L('brk', lang) + ' ' + d.meals.b : '', d.meals.l ? L('lun', lang) + ' ' + d.meals.l : '',
          d.meals.d ? L('din', lang) + ' ' + d.meals.d : '', d.stay && d.stay.name ? '🏨 ' + d.stay.name + (d.stay.grade ? ' (' + d.stay.grade + ')' : '') : '',
          d.move ? '✈ ' + d.move : ''].filter(Boolean).join(' · ') + '</div></div>';
    }).join('');

    var hotelHtml = m.hotels.length ? m.hotels.map(function (x) {
      return '<div class="d"><h3>' + esc(x.name) + (x.grade ? ' · ' + esc(x.grade) : '') + '</h3>' +
        '<div style="font-size:11.5px;color:#355552">' + L('roomT', lang) + ' ' + esc(x.room || L('roomV', lang)) +
        (x.area ? ' · ' + esc(x.area) : '') + (x.amen && x.amen.length ? ' · ' + esc(x.amen.join(', ')) : '') + '</div></div>';
    }).join('') + '<p class="note">' + esc(m.hotelNote) + '</p>'
      : '<p class="note">' + (lang === 'ko' ? '숙박 호텔은 출발 전 안내드립니다.' : 'Hotels are advised before departure.') + '</p>';

    var mealHtml = '<table><thead><tr><th>' + L('day', lang) + '</th><th>' + L('brkFull', lang) + '</th><th>' + L('lunFull', lang) + '</th><th>' + L('dinFull', lang) + '</th></tr></thead><tbody>' +
      m.days.map(function (d) {
        return '<tr><td><b>' + d.n + '</b></td><td>' + esc(mealVal(d.meals.b) || '-') + '</td><td>' + esc(mealVal(d.meals.l) || '-') + '</td><td>' + esc(mealVal(d.meals.d) || '-') + '</td></tr>';
      }).join('') + '</tbody></table>' +
      (m.specials.length ? '<p style="font-size:11.5px;margin:6px 0 0"><b>' + L('specialT', lang) + '</b> ' +
        m.specials.map(function (s) { return esc(s.name); }).join(' · ') + '</p>' : '') +
      '<p class="note">' + esc(m.mealNote) + '</p>';

    var infoHtml = '<div class="cmp"><div><b style="font-size:12px">' + L('incT', lang) + '</b><ul class="inc">' +
      m.inc.map(function (x) { return '<li>✓ ' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
      '<div><b style="font-size:12px">' + L('excT', lang) + '</b><ul class="exc">' +
      m.exc.map(function (x) { return '<li>✕ ' + esc(x) + '</li>'; }).join('') + '</ul></div></div>' +
      '<h2>' + L('noteT', lang) + '</h2><ul class="nt">' + m.notes.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';

    var price = Number(p.price) > 0
      ? Number(p.price).toLocaleString('ko-KR') + (lang === 'ko' ? '원~' : ' KRW~')
      : ((p.saleNote) ? ((lang === 'ko' || !p.saleNoteEn) ? p.saleNote : p.saleNoteEn) : L('priceTbd', lang));

    return '<!DOCTYPE html><html lang="' + esc(lang) + '"><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1"><title>' + esc(name) + ' · MAN TO MAN</title>' +
      '<style>' + css + '</style></head><body>' +
      '<h1>' + esc(name) + '</h1>' +
      '<p class="sub">' + esc(p.code) + ' · ' + esc(durText(p, lang)) + (m.grade ? ' · ' + esc(m.grade) : '') + '</p>' +
      sec(L('tabsDay', lang), dayHtml) + sec(p.region === 'cruise' ? (lang === 'ko' ? '선박·선실' : 'Ship & cabin') : L('tabsHotel', lang), hotelHtml) +
      sec(L('tabsMeal', lang), mealHtml) + sec(L('tabsInfo', lang), infoHtml) +
      '<div class="price">' + esc(price) + '</div>' +
      '<p class="note">' + L('printHint', lang) + '</p>' +
      '<button class="print" onclick="window.print()">' + L('printBtn', lang) + '</button>' +
      '</body></html>';
  }

  window.MMDetail = {
    v: '20261223d', build: build, html: html, printDoc: printDoc, depBlock: depBlock, L: L, esc: esc
  };
})();
