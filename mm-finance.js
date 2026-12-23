/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: mm-finance.js
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  Unauthorized reproduction, distribution or automated collection is prohibited.
  https://mantomankorea.com/rights.html

  📈 환율 · 주식 — 여행자를 위한 오늘의 환율과 국내외 증시 (2026-12-19)
  · 환율: genie-api /api/rates (KRW 기준 고시 환율, 워커 1시간 캐시)
          → 실패하면 open.er-api.com/v6/latest/KRW 로 직접 조회 (CORS 허용 확인).
          USD · JPY(100엔) · CNY · EUR · VND(100동) · THB · TWD · HKD + 기준일시 표시.
  · 계산기: 외화 → 원화 / 원화 → 외화 양방향. 엔·동은 1단위 환율로 계산합니다.
  · 증시: TradingView 공개 스캐너(scanner.tradingview.com/global/scan, CORS 허용 확인)에서
          코스피 · 코스닥 · 나스닥(IXIC) · S&P500(SPX) + 삼성전자 · SK하이닉스 · 대한항공 ·
          하나투어 · 모두투어의 직전 종가·등락률을 받아 옵니다(한국 20분·미국 10~15분 지연).
          조회가 막히면 가짜 숫자를 넣지 않고 「일시 조회 지연」 + 다시 시도 버튼만 보여 주고,
          종목별 네이버 증권 / 야후 파이낸스 바로가기와 시장 체크리스트는 그대로 둡니다.
  · 진입: .mm-extra 섹션 #finance (☰ 메뉴 「환율 · 주식」 · 홈 배너 · #finance 해시).
  · 13개 국어: 이 파일이 MM_I18N_DATA 에 문구를 보태고 tr() 로 그때그때 번역합니다.
  · 다른 모듈과 분리: mmHTML(같은 HTML 이면 다시 쓰지 않음)로만 그리고,
    MutationObserver 로 스스로를 다시 그리지 않습니다.
*/
(function () {
  'use strict';
  var V = '20261219a';
  if (window.MM_FIN && window.MM_FIN.v === V) return;

  var SEC_ID = 'finance';
  var FX_URL = 'https://genie-api.memberstourair.workers.dev/api/rates';
  var FX_BACKUP = 'https://open.er-api.com/v6/latest/KRW';
  /* 2026-12-23 — 실시간 환율 API 모두 실패·캐시 없음 → 멤버스투어 ERP 와 같은 폴백 기준 환율 (USD 1,380 · CNY 195 · JPY 9.3 · EUR 1,500) */
  var FX_FALLBACK = { USD: 1380, CNY: 195, JPY: 9.3, EUR: 1500, THB: 38.5, TWD: 43, PHP: 24, VND: 0.054, HKD: 170, SGD: 1020 };
  var TV_URL = 'https://scanner.tradingview.com/global/scan';
  var FX_CACHE_KEY = 'mmfin_fx_v1';
  var ST_CACHE_KEY = 'mmfin_stock_v1';
  var FX_TTL = 30 * 60 * 1000;        /* 환율 캐시 30분 (고시 환율은 하루 1~2회 갱신) */
  var ST_TTL = 10 * 60 * 1000;        /* 시세 캐시 10분 */

  /* ------------------------------------------------------------ i18n 사전 보태기 */
  var D = window.MM_I18N_DATA = window.MM_I18N_DATA || {};
  function addI18n(ko, o) { if (!D[ko]) D[ko] = o; }

  addI18n('📈 환율 · 주식', { en: '📈 FX & markets', zh: '📈 汇率 · 股市', 'zh-TW': '📈 匯率 · 股市', ja: '📈 為替・株式', ru: '📈 Валюты и рынки', es: '📈 Divisas y bolsa', vi: '📈 Tỷ giá & chứng khoán', th: '📈 อัตราแลกเปลี่ยน · หุ้น', id: '📈 Kurs & saham', fr: '📈 Devises et marchés', ar: '📈 العملات والأسواق', hi: '📈 मुद्रा और बाज़ार' });
  addI18n('환율 · 주식', { en: 'FX & markets', zh: '汇率 · 股市', 'zh-TW': '匯率 · 股市', ja: '為替・株式', ru: 'Валюты и рынки', es: 'Divisas y bolsa', vi: 'Tỷ giá & chứng khoán', th: 'อัตราแลกเปลี่ยน · หุ้น', id: 'Kurs & saham', fr: 'Devises et marchés', ar: 'العملات والأسواق', hi: 'मुद्रा और बाज़ार' });
  addI18n('오늘의 환율 · 증시 · 여행자 계산기', { en: "Today's rates, markets & travel calculator", zh: '今日汇率 · 股市 · 旅行计算器', 'zh-TW': '今日匯率 · 股市 · 旅行計算機', ja: '本日の為替・株式・旅行計算', ru: 'Курсы, рынки и калькулятор для путешествий', es: 'Tipos, bolsa y calculadora de viaje', vi: 'Tỷ giá, thị trường & máy tính du lịch', th: 'อัตราแลกเปลี่ยน · ตลาด · เครื่องคำนวณเดินทาง', id: 'Kurs, pasar & kalkulator traveler', fr: 'Taux, marchés et calculatrice de voyage', ar: 'أسعار وأسواق وحاسبة سفر', hi: 'दरें, बाज़ार और यात्री कैलकुलेटर' });
  addI18n('오늘의 환율과 국내외 증시 — 여행자 환율 계산기까지 한 화면에', { en: "Today's exchange rates and markets — with a traveller's currency calculator", zh: '今日汇率与国内外股市 — 附旅行汇率计算器', 'zh-TW': '今日匯率與國內外股市 — 附旅行匯率計算機', ja: '本日の為替と国内外の株式 — 旅行用の為替計算付き', ru: 'Курсы валют и рынки сегодня — с калькулятором для путешественников', es: 'Tipos de cambio y bolsas de hoy — con calculadora de viaje', vi: 'Tỷ giá và thị trường hôm nay — kèm máy tính tỷ giá du lịch', th: 'อัตราแลกเปลี่ยนและตลาดวันนี้ — พร้อมเครื่องคำนวณสำหรับนักเดินทาง', id: 'Kurs dan pasar hari ini — dengan kalkulator kurs traveler', fr: "Taux de change et marchés du jour — avec calculatrice de voyage", ar: 'أسعار الصرف والأسواق اليوم — مع حاسبة صرف للمسافرين', hi: 'आज की दरें और बाज़ार — यात्री मुद्रा कैलकुलेटर सहित' });
  addI18n('오늘의 환율', { en: "Today's rates", zh: '今日汇率', 'zh-TW': '今日匯率', ja: '本日の為替', ru: 'Курсы валют', es: 'Tipos de hoy', vi: 'Tỷ giá hôm nay', th: 'อัตราแลกเปลี่ยนวันนี้', id: 'Kurs hari ini', fr: 'Taux du jour', ar: 'أسعار اليوم', hi: 'आज की दरें' });
  addI18n('여행자 환율 계산기', { en: 'Traveller currency calculator', zh: '旅行汇率计算器', 'zh-TW': '旅行匯率計算機', ja: '旅行用の為替計算', ru: 'Калькулятор валют для путешественника', es: 'Calculadora de cambio para viajeros', vi: 'Máy tính tỷ giá du lịch', th: 'เครื่องคำนวณอัตราแลกเปลี่ยน', id: 'Kalkulator kurs traveler', fr: 'Calculatrice de change', ar: 'حاسبة صرف للمسافرين', hi: 'यात्री मुद्रा कैलकुलेटर' });
  addI18n('원화 ↔ 외화', { en: 'KRW ↔ foreign currency', zh: '韩元 ↔ 外币', 'zh-TW': '韓元 ↔ 外幣', ja: 'ウォン ↔ 外貨', ru: 'Вона ↔ валюта', es: 'KRW ↔ divisa', vi: 'KRW ↔ ngoại tệ', th: 'วอน ↔ ต่างประเทศ', id: 'KRW ↔ valas', fr: 'KRW ↔ devise', ar: 'الوون ↔ العملة الأجنبية', hi: 'वॉन ↔ विदेशी मुद्रा' });
  addI18n('외화 → 원화', { en: 'Foreign → KRW', zh: '外币 → 韩元', 'zh-TW': '外幣 → 韓元', ja: '外貨 → ウォン', ru: 'Валюта → воны', es: 'Divisa → KRW', vi: 'Ngoại tệ → KRW', th: 'ต่างประเทศ → วอน', id: 'Valas → KRW', fr: 'Devise → KRW', ar: 'عملة → وون', hi: 'विदेशी → वॉन' });
  addI18n('원화 → 외화', { en: 'KRW → foreign', zh: '韩元 → 外币', 'zh-TW': '韓元 → 外幣', ja: 'ウォン → 外貨', ru: 'Воны → валюта', es: 'KRW → divisa', vi: 'KRW → ngoại tệ', th: 'วอน → ต่างประเทศ', id: 'KRW → valas', fr: 'KRW → devise', ar: 'وون → عملة', hi: 'वॉन → विदेशी' });
  addI18n('금액', { en: 'Amount', zh: '金额', 'zh-TW': '金額', ja: '金額', ru: 'Сумма', es: 'Importe', vi: 'Số tiền', th: 'จำนวนเงิน', id: 'Jumlah', fr: 'Montant', ar: 'المبلغ', hi: 'राशि' });
  addI18n('통화', { en: 'Currency', zh: '货币', 'zh-TW': '貨幣', ja: '通貨', ru: 'Валюта', es: 'Moneda', vi: 'Tiền tệ', th: 'สกุลเงิน', id: 'Mata uang', fr: 'Devise', ar: 'العملة', hi: 'मुद्रा' });
  addI18n('불러오는 중…', { en: 'Loading…', zh: '加载中…', 'zh-TW': '載入中…', ja: '読み込み中…', ru: 'Загрузка…', es: 'Cargando…', vi: 'Đang tải…', th: 'กำลังโหลด…', id: 'Memuat…', fr: 'Chargement…', ar: 'جارٍ التحميل…', hi: 'लोड हो रहा है…' });
  addI18n('일시 조회 지연', { en: 'Quotes temporarily unavailable', zh: '暂时无法查询', 'zh-TW': '暫時無法查詢', ja: 'いま取得できません', ru: 'Котировки временно недоступны', es: 'Cotización no disponible ahora', vi: 'Tạm thời chưa lấy được', th: 'ดึงข้อมูลไม่ได้ชั่วคราว', id: 'Data belum tersedia', fr: 'Cotation indisponible', ar: 'السعر غير متاح مؤقتاً', hi: 'कोटेशन अभी उपलब्ध नहीं' });
  addI18n('다시 시도', { en: 'Retry', zh: '重试', 'zh-TW': '重試', ja: '再試行', ru: 'Повторить', es: 'Reintentar', vi: 'Thử lại', th: 'ลองใหม่', id: 'Coba lagi', fr: 'Réessayer', ar: 'إعادة المحاولة', hi: 'फिर कोशिश करें' });
  addI18n('새로고침', { en: 'Refresh', zh: '刷新', 'zh-TW': '重新整理', ja: '更新', ru: 'Обновить', es: 'Actualizar', vi: 'Làm mới', th: 'รีเฟรช', id: 'Muat ulang', fr: 'Actualiser', ar: 'تحديث', hi: 'रीफ़्रेश' });
  addI18n('기준', { en: 'as of', zh: '基准', 'zh-TW': '基準', ja: '基準', ru: 'на', es: 'a las', vi: 'lúc', th: 'ณ', id: 'per', fr: 'à', ar: 'بتوقيت', hi: 'समय' });
  addI18n('지수', { en: 'Indices', zh: '指数', 'zh-TW': '指數', ja: '指数', ru: 'Индексы', es: 'Índices', vi: 'Chỉ số', th: 'ดัชนี', id: 'Indeks', fr: 'Indices', ar: 'المؤشرات', hi: 'इंडेक्स' });
  addI18n('관심 종목', { en: 'Watchlist', zh: '关注股', 'zh-TW': '關注股', ja: 'ウォッチ銘柄', ru: 'Акции под наблюдением', es: 'Valores a seguir', vi: 'Cổ phiếu quan tâm', th: 'หุ้นที่ติดตาม', id: 'Saham pantauan', fr: 'Valeurs suivies', ar: 'أسهم للمتابعة', hi: 'वॉचलिस्ट' });
  addI18n('누르면 시세 페이지', { en: 'Tap to open the quote page', zh: '点击打开行情页', 'zh-TW': '點擊開啟行情頁', ja: '押すと相場ページ', ru: 'Нажмите, чтобы открыть котировку', es: 'Toca para ver la cotización', vi: 'Chạm để mở trang giá', th: 'แตะเพื่อดูราคา', id: 'Ketuk untuk halaman harga', fr: 'Touchez pour la cotation', ar: 'اضغط لصفحة السعر', hi: 'कोटेशन पेज खोलें' });
  addI18n('코스피', { en: 'KOSPI', zh: '韩国综合指数', 'zh-TW': '韓國綜合指數', ja: 'KOSPI', ru: 'KOSPI', es: 'KOSPI', vi: 'KOSPI', th: 'KOSPI', id: 'KOSPI', fr: 'KOSPI', ar: 'كوسبي', hi: 'KOSPI' });
  addI18n('코스닥', { en: 'KOSDAQ', zh: '科斯达克', 'zh-TW': '科斯達克', ja: 'KOSDAQ', ru: 'KOSDAQ', es: 'KOSDAQ', vi: 'KOSDAQ', th: 'KOSDAQ', id: 'KOSDAQ', fr: 'KOSDAQ', ar: 'كوسداك', hi: 'KOSDAQ' });
  addI18n('나스닥', { en: 'NASDAQ', zh: '纳斯达克', 'zh-TW': '納斯達克', ja: 'ナスダック', ru: 'NASDAQ', es: 'NASDAQ', vi: 'NASDAQ', th: 'NASDAQ', id: 'NASDAQ', fr: 'NASDAQ', ar: 'ناسداك', hi: 'NASDAQ' });
  addI18n('삼성전자', { en: 'Samsung Electronics', zh: '三星电子', 'zh-TW': '三星電子', ja: 'サムスン電子', ru: 'Samsung Electronics', es: 'Samsung Electronics', vi: 'Samsung Electronics', th: 'ซัมซุงอิเล็กทรอนิกส์', id: 'Samsung Electronics', fr: 'Samsung Electronics', ar: 'سامسونغ للإلكترونيات', hi: 'Samsung Electronics' });
  addI18n('SK하이닉스', { en: 'SK hynix', zh: 'SK海力士', 'zh-TW': 'SK海力士', ja: 'SKハイニックス', ru: 'SK hynix', es: 'SK hynix', vi: 'SK hynix', th: 'SK ไฮนิกซ์', id: 'SK hynix', fr: 'SK hynix', ar: 'SK hynix', hi: 'SK hynix' });
  addI18n('대한항공', { en: 'Korean Air', zh: '大韩航空', 'zh-TW': '大韓航空', ja: '大韓航空', ru: 'Korean Air', es: 'Korean Air', vi: 'Korean Air', th: 'โคเรียนแอร์', id: 'Korean Air', fr: 'Korean Air', ar: 'الخطوط الكورية', hi: 'Korean Air' });
  addI18n('하나투어', { en: 'Hanatour', zh: 'Hanatour', 'zh-TW': 'Hanatour', ja: 'ハナツアー', ru: 'Hanatour', es: 'Hanatour', vi: 'Hanatour', th: 'ฮานาทัวร์', id: 'Hanatour', fr: 'Hanatour', ar: 'هاناتور', hi: 'Hanatour' });
  addI18n('모두투어', { en: 'Modetour', zh: 'Modetour', 'zh-TW': 'Modetour', ja: 'モドゥツアー', ru: 'Modetour', es: 'Modetour', vi: 'Modetour', th: 'โมดูทัวร์', id: 'Modetour', fr: 'Modetour', ar: 'موديتور', hi: 'Modetour' });
  addI18n('네이버 증권', { en: 'Naver Finance', zh: 'Naver 证券', 'zh-TW': 'Naver 證券', ja: 'Naver 証券', ru: 'Naver Finance', es: 'Naver Finance', vi: 'Naver Finance', th: 'Naver Finance', id: 'Naver Finance', fr: 'Naver Finance', ar: 'نافير للأوراق المالية', hi: 'Naver Finance' });
  addI18n('야후 파이낸스', { en: 'Yahoo Finance', zh: 'Yahoo 财经', 'zh-TW': 'Yahoo 財經', ja: 'Yahoo!ファイナンス', ru: 'Yahoo Finance', es: 'Yahoo Finanzas', vi: 'Yahoo Finance', th: 'Yahoo Finance', id: 'Yahoo Finance', fr: 'Yahoo Finance', ar: 'ياهو فاينانس', hi: 'Yahoo Finance' });
  addI18n('시장 체크리스트', { en: 'Market checklist', zh: '市场清单', 'zh-TW': '市場清單', ja: 'マーケット・チェックリスト', ru: 'Чек-лист по рынку', es: 'Lista del mercado', vi: 'Danh sách kiểm tra', th: 'เช็กลิสต์ตลาด', id: 'Daftar cek pasar', fr: 'Liste de contrôle', ar: 'قائمة السوق', hi: 'बाज़ार चेकलिस्ट' });
  addI18n('여행 준비', { en: 'Travel prep', zh: '出行准备', 'zh-TW': '出行準備', ja: '旅行準備', ru: 'Подготовка к поездке', es: 'Preparación del viaje', vi: 'Chuẩn bị chuyến đi', th: 'เตรียมเดินทาง', id: 'Persiapan perjalanan', fr: 'Préparation du voyage', ar: 'تحضير السفر', hi: 'यात्रा की तैयारी' });
  addI18n('달러', { en: 'US dollar', zh: '美元', 'zh-TW': '美元', ja: '米ドル', ru: 'Доллар', es: 'Dólar', vi: 'Đô la Mỹ', th: 'ดอลลาร์สหรัฐ', id: 'Dolar AS', fr: 'Dollar US', ar: 'دولار أمريكي', hi: 'अमेरिकी डॉलर' });
  addI18n('100엔', { en: '100 yen', zh: '100日元', 'zh-TW': '100日圓', ja: '100円', ru: '100 иен', es: '100 yenes', vi: '100 yên', th: '100 เยน', id: '100 yen', fr: '100 yens', ar: '100 ين', hi: '100 येन' });
  addI18n('위안', { en: 'Chinese yuan', zh: '人民币', 'zh-TW': '人民幣', ja: '人民元', ru: 'Юань', es: 'Yuan', vi: 'Nhân dân tệ', th: 'หยวน', id: 'Yuan', fr: 'Yuan', ar: 'يوان صيني', hi: 'चीनी युआन' });
  addI18n('유로', { en: 'Euro', zh: '欧元', 'zh-TW': '歐元', ja: 'ユーロ', ru: 'Евро', es: 'Euro', vi: 'Euro', th: 'ยูโร', id: 'Euro', fr: 'Euro', ar: 'يورو', hi: 'यूरो' });
  addI18n('100동', { en: '100 dong', zh: '100越南盾', 'zh-TW': '100越南盾', ja: '100ドン', ru: '100 донгов', es: '100 dongs', vi: '100 đồng', th: '100 ดอง', id: '100 dong', fr: '100 dongs', ar: '100 دونغ', hi: '100 डोंग' });
  addI18n('바트', { en: 'Thai baht', zh: '泰铢', 'zh-TW': '泰銖', ja: 'タイバーツ', ru: 'Бат', es: 'Baht', vi: 'Baht Thái', th: 'บาท', id: 'Baht', fr: 'Baht', ar: 'بات تايلندي', hi: 'थाई बात' });
  addI18n('대만달러', { en: 'Taiwan dollar', zh: '新台币', 'zh-TW': '新台幣', ja: '台湾ドル', ru: 'Тайваньский доллар', es: 'Dólar taiwanés', vi: 'Đô la Đài Loan', th: 'ดอลลาร์ไต้หวัน', id: 'Dolar Taiwan', fr: 'Dollar taïwanais', ar: 'دولار تايواني', hi: 'ताइवान डॉलर' });
  addI18n('홍콩달러', { en: 'Hong Kong dollar', zh: '港币', 'zh-TW': '港幣', ja: '香港ドル', ru: 'Гонконгский доллар', es: 'Dólar de Hong Kong', vi: 'Đô la Hồng Kông', th: 'ดอลลาร์ฮ่องกง', id: 'Dolar Hong Kong', fr: 'Dollar de Hong Kong', ar: 'دولار هونغ كونغ', hi: 'हांगकांग डॉलर' });
  addI18n('참고용 · 실제 정산은 정산일 고시환율 기준. 참고용 고시 환율입니다. 은행·카드사의 우대율·수수료에 따라 실제 결제 금액이 달라질 수 있어요.', { en: 'Indicative rates only — your bank or card provider may apply different rates and fees.', zh: '仅供参考的基准汇率，实际结算金额可能因银行或发卡行的优惠与手续费而不同。', 'zh-TW': '僅供參考的基準匯率，實際結算金額可能因銀行或發卡行的優惠與手續費而不同。', ja: '参考レートです。銀行・カード会社の優遇率や手数料で実際の決済額は変わります。', ru: 'Справочный курс. Итоговая сумма зависит от курса и комиссии банка или карты.', es: 'Tipo orientativo. El importe real puede variar según el banco o la tarjeta.', vi: 'Tỷ giá tham khảo. Số tiền thực tế có thể khác tùy ngân hàng hoặc thẻ.', th: 'เป็นอัตราอ้างอิง ยอดชำระจริงอาจต่างตามธนาคารหรือบัตร', id: 'Kurs indikatif. Jumlah sebenarnya dapat berbeda menurut bank atau kartu.', fr: 'Taux indicatif. Le montant réel dépend de la banque ou de la carte.', ar: 'سعر استرشادي. قد يختلف المبلغ الفعلي حسب البنك أو البطاقة.', hi: 'यह संकेतात्मक दर है। असल राशि बैंक या कार्ड के अनुसार बदल सकती है।' });
  addI18n('지수·종목 시세는 트레이딩뷰 공개 시세입니다. 한국 20분·미국 10~15분 지연될 수 있고, 장 마감 뒤에는 직전 종가입니다. 투자 권유가 아니며 정확한 시세는 네이버 증권·야후 파이낸스에서 확인하세요.', { en: 'Quotes come from the public TradingView feed: Korean stocks may be 20 minutes and US 10–15 minutes delayed; after the close it is the last close. Not investment advice — check Naver Finance or Yahoo Finance for exact prices.', zh: '行情来自 TradingView 公开数据。韩国股票可能延迟 20 分钟、美国 10~15 分钟，收盘后为最近收盘价。不构成投资建议，准确价格请查看 Naver 证券或 Yahoo 财经。', 'zh-TW': '行情來自 TradingView 公開數據。韓國股票可能延遲 20 分鐘、美國 10~15 分鐘，收盤後為最近收盤價。不構成投資建議，準確價格請查看 Naver 證券或 Yahoo 財經。', ja: '相場はTradingViewの公開データです。韓国株は20分、米国株は10〜15分遅れる場合があり、取引時間外は直近の終値です。投資助言ではありません。正確な価格はNaver証券・Yahoo!ファイナンスでご確認ください。', ru: 'Котировки из открытого потока TradingView: корейские акции могут отставать на 20 минут, американские — на 10–15; после закрытия — последняя цена закрытия. Это не инвестиционный совет; точные цены — на Naver Finance и Yahoo Finance.', es: 'Cotizaciones del flujo público de TradingView: las acciones coreanas pueden retrasarse 20 minutos y las de EE. UU. 10–15; tras el cierre es el último cierre. No es asesoramiento financiero; consulta Naver Finance o Yahoo Finanzas.', vi: 'Giá lấy từ nguồn công khai của TradingView: cổ phiếu Hàn Quốc có thể trễ 20 phút, Mỹ 10–15 phút; sau giờ đóng cửa là giá đóng cửa gần nhất. Không phải lời khuyên đầu tư; giá chính xác xem tại Naver Finance hoặc Yahoo Finance.', th: 'ราคาจากฟีดสาธารณะของ TradingView หุ้นเกาหลีอาจดีเลย์ 20 นาที สหรัฐ 10–15 นาที หลังปิดตลาดเป็นราคาปิดล่าสุด ไม่ใช่คำแนะนำการลงทุน ราคาที่แน่นอนดูที่ Naver Finance หรือ Yahoo Finance', id: 'Harga dari feed publik TradingView: saham Korea dapat tertunda 20 menit, AS 10–15 menit; setelah tutup adalah harga penutupan terakhir. Bukan saran investasi; cek Naver Finance atau Yahoo Finance untuk harga tepat.', fr: 'Cotations issues du flux public TradingView : les actions coréennes peuvent être différées de 20 minutes et les américaines de 10 à 15 ; hors séance, c’est la dernière clôture. Ce n’est pas un conseil en investissement ; vérifiez sur Naver Finance ou Yahoo Finance.', ar: 'الأسعار من مصدر TradingView العام: قد تتأخر الأسهم الكورية 20 دقيقة والأمريكية 10–15 دقيقة، وبعد الإغلاق تُعرض آخر أسعار الإغلاق. ليست نصيحة استثمارية؛ تحقق من Naver Finance أو Yahoo Finance.', hi: 'कोटेशन TradingView के सार्वजनिक फ़ीड से हैं: कोरियाई शेयर 20 मिनट और अमेरिकी 10–15 मिनट विलंबित हो सकते हैं; बाज़ार बंद होने पर अंतिम बंद भाव। यह निवेश सलाह नहीं है; सटीक भाव Naver Finance या Yahoo Finance पर देखें।' });
  addI18n('최대 {n}분 지연', { en: 'up to {n} min delay', zh: '最多延迟 {n} 分钟', 'zh-TW': '最多延遲 {n} 分鐘', ja: '最大 {n}分遅延', ru: 'задержка до {n} мин', es: 'hasta {n} min de retraso', vi: 'trễ tối đa {n} phút', th: 'ดีเลย์ไม่เกิน {n} นาที', id: 'tertunda hingga {n} menit', fr: 'jusqu’à {n} min de retard', ar: 'تأخير حتى {n} دقيقة', hi: 'अधिकतम {n} मिनट विलंब' });
  addI18n('{d} 종가 기준', { en: 'close of {d}', zh: '{d} 收盘价', 'zh-TW': '{d} 收盤價', ja: '{d} 終値', ru: 'закрытие {d}', es: 'cierre del {d}', vi: 'giá đóng cửa {d}', th: 'ปิดที่ {d}', id: 'penutupan {d}', fr: 'clôture du {d}', ar: 'إغلاق {d}', hi: '{d} का बंद भाव' });
  addI18n('환전 우대율과 카드 해외결제 수수료를 비교해 두면 같은 금액도 더 남습니다.', { en: 'Compare the bank’s exchange discount with your card’s overseas fee — the same money goes further.', zh: '比较银行换汇优惠与信用卡境外手续费，同样的钱能更划算。', 'zh-TW': '比較銀行換匯優惠與信用卡境外手續費，同樣的錢能更划算。', ja: '銀行の両替優遇とカードの海外手数料を比べると、同じ金額でもお得です。', ru: 'Сравните курс банка и комиссию карты за рубежом — те же деньги прослужат дольше.', es: 'Compara el descuento del banco con la comisión de tu tarjeta: el mismo dinero rinde más.', vi: 'So sánh ưu đãi đổi tiền của ngân hàng và phí giao dịch nước ngoài của thẻ để đồng tiền đi xa hơn.', th: 'เทียบส่วนลดแลกเงินของธนาคารกับค่าธรรมเนียมต่างประเทศของบัตร เงินเท่าเดิมใช้ได้คุ้มกว่า', id: 'Bandingkan diskon tukar valas bank dengan biaya transaksi luar negeri kartu agar uang lebih awet.', fr: 'Comparez la prime de change de la banque et les frais à l’étranger de votre carte : l’argent va plus loin.', ar: 'قارن خصم الصرف لدى البنك ورسوم البطاقة في الخارج ليصرف المبلغ نفسه أبعد.', hi: 'बैंक की विनिमय छूट और कार्ड के विदेशी शुल्क की तुलना करें — वही पैसा ज़्यादा चलेगा।' });
  addI18n('현지 ATM 인출 수수료와 1회 인출 한도를 확인하세요.', { en: 'Check local ATM withdrawal fees and per-withdrawal limits.', zh: '确认当地 ATM 取款手续费与单次限额。', 'zh-TW': '確認當地 ATM 提款手續費與單次限額。', ja: '現地ATMの手数料と1回の引出限度を確認しましょう。', ru: 'Уточните комиссию банкомата и лимит снятия за раз.', es: 'Revisa la comisión del cajero local y el límite por extracción.', vi: 'Kiểm tra phí rút tiền ATM và hạn mức mỗi lần rút.', th: 'ตรวจค่าธรรมเนียมถอนเงิน ATM ในพื้นที่และวงเงินต่อครั้ง', id: 'Cek biaya tarik ATM setempat dan batas per penarikan.', fr: 'Vérifiez les frais de retrait et le plafond par opération des distributeurs locaux.', ar: 'تحقق من رسوم السحب من أجهزة الصراف المحلية والحد لكل عملية.', hi: 'स्थानीय ATM शुल्क और प्रति-निकासी सीमा देखें।' });
  addI18n('엔화·동화는 100단위 시세로 보면 계산이 빠릅니다.', { en: 'Yen and dong are easier to read per 100 units.', zh: '日元、越南盾以100为单位看更快。', 'zh-TW': '日圓、越南盾以100為單位看更快。', ja: '円・ドンは100単位のレートで見ると早く計算できます。', ru: 'Иены и донги удобнее считать за 100 единиц.', es: 'El yen y el dong se leen mejor por 100 unidades.', vi: 'Yên và đồng dễ tính hơn theo đơn vị 100.', th: 'เยนและดองอ่านง่ายขึ้นเมื่อคิดต่อ 100 หน่วย', id: 'Yen dan dong lebih mudah dibaca per 100 unit.', fr: 'Le yen et le dong se lisent mieux pour 100 unités.', ar: 'الين والدونغ أسهل قراءة لكل 100 وحدة.', hi: 'येन और डोंग 100 इकाई पर पढ़ना आसान है।' });
  addI18n('한국 장 마감 15:30 · 미국 장 마감 05:00(서머타임 04:00) 한국시간.', { en: 'Korea closes 15:30 · US closes 05:00 (04:00 during daylight saving) KST.', zh: '韩国收盘15:30 · 美国收盘05:00（夏令时04:00）韩国时间。', 'zh-TW': '韓國收盤15:30 · 美國收盤05:00（夏令時04:00）韓國時間。', ja: '韓国は15:30、米国は05:00（夏時間04:00）に韓国時間で取引終了。', ru: 'Корея закрывается в 15:30, США — в 05:00 (летом 04:00) по сеулу.', es: 'Corea cierra a las 15:30 y EE. UU. a las 05:00 (04:00 en horario de verano), hora de Corea.', vi: 'Hàn Quốc đóng cửa 15:30, Mỹ 05:00 (giờ mùa hè 04:00) theo giờ Hàn Quốc.', th: 'เกาหลีปิด 15:30 สหรัฐปิด 05:00 (เวลาออมแสง 04:00) ตามเวลาเกาหลี', id: 'Korea tutup 15:30, AS 05:00 (04:00 saat DST) Waktu Korea.', fr: 'Corée 15:30, États-Unis 05:00 (04:00 en heure d’été) heure de Séoul.', ar: 'كوريا تغلق 15:30 وأمريكا 05:00 (04:00 بالتوقيت الصيفي) بتوقيت سيول.', hi: 'कोरिया 15:30 बजे, अमेरिका 05:00 बजे (डेलाइट सेविंग में 04:00) कोरियाई समय पर बंद होता है।' });
  addI18n('환율이 크게 움직이면 상품 원가와 판매가를 다시 확인합니다.', { en: 'When rates move sharply, re-check product costs and selling prices.', zh: '汇率大幅波动时，请重新确认商品成本与售价。', 'zh-TW': '匯率大幅波動時，請重新確認商品成本與售價。', ja: '為替が大きく動いたら商品原価と販売価格を再確認します。', ru: 'При резком движении курса перепроверьте себестоимость и цену продажи.', es: 'Si el tipo de cambio se mueve mucho, revisa costes y precios de venta.', vi: 'Khi tỷ giá biến động mạnh, hãy kiểm tra lại giá vốn và giá bán sản phẩm.', th: 'เมื่ออัตราแลกเปลี่ยนผันผวนมาก ให้ตรวจต้นทุนและราคาขายใหม่', id: 'Bila kurs bergerak tajam, periksa ulang biaya produk dan harga jual.', fr: 'Si les taux bougent fortement, revérifiez coûts et prix de vente.', ar: 'عند تحرك الأسعار بقوة، أعد التحقق من التكلفة وسعر البيع.', hi: 'दरें तेज़ी से बदलें तो उत्पाद लागत और बिक्री मूल्य फिर जाँचें।' });
  addI18n('여행자보험과 면세 한도도 함께 챙기세요.', { en: 'Don’t forget travel insurance and duty-free allowances.', zh: '别忘了旅行保险与免税额度。', 'zh-TW': '別忘了旅行保險與免稅額度。', ja: '旅行保険と免税範囲も一緒に確認しましょう。', ru: 'Не забудьте страховку путешественника и лимиты беспошлинного ввоза.', es: 'No olvides el seguro de viaje y la franquicia fiscal.', vi: 'Đừng quên bảo hiểm du lịch và hạn mức miễn thuế.', th: 'อย่าลืมประกันเดินทางและวงเงินปลอดภาษี', id: 'Jangan lupa asuransi perjalanan dan batas bebas bea.', fr: 'Pensez aussi à l’assurance voyage et aux franchises douanières.', ar: 'لا تنس تأمين السفر وحدود الإعفاء الجمركي.', hi: 'यात्रा बीमा और ड्यूटी-फ्री सीमा भी देखें।' });

  /* ------------------------------------------------------------ 언어·숫자 도구 */
  var LOC = { ko: 'ko-KR', en: 'en-US', zh: 'zh-CN', 'zh-TW': 'zh-TW', ja: 'ja-JP', ru: 'ru-RU', es: 'es-ES', vi: 'vi-VN', th: 'th-TH', id: 'id-ID', fr: 'fr-FR', ar: 'ar-SA-u-nu-latn', hi: 'hi-IN', el: 'el-GR', he: 'he-IL' };
  function curLang() {
    try { if (window.MM_I18N && window.MM_I18N.lang) return window.MM_I18N.lang(); } catch (e) { }
    try { return localStorage.getItem('mm_lang') || 'ko'; } catch (e) { return 'ko'; }
  }
  function tr(ko) {
    var l = curLang();
    if (l === 'ko') return ko;
    var row = D[ko];
    return (row && (row[l] || row.en)) || ko;
  }
  function tf(ko, vars) {
    var s = tr(ko);
    Object.keys(vars || {}).forEach(function (k) {
      s = s.split('{' + k + '}').join(String(vars[k]));
    });
    return s;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function num(n, dp) {
    var v = Number(n);
    if (!isFinite(v)) return '—';
    var d = dp == null ? 0 : dp;
    /* 사이트의 다른 금액 표기와 같게 천단위 쉼표·소수점 마침표로 통일 (언어와 무관) */
    try {
      return v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
    } catch (e) {
      return v.toFixed(d);
    }
  }
  function setHTML(el, html) {
    if (!el) return false;
    if (typeof window.mmHTML === 'function') return window.mmHTML(el, html);
    if (el.innerHTML === html) return false;
    el.innerHTML = html;
    return true;
  }
  function repaintI18n() {
    try {
      if (window.MM_I18N && window.MM_I18N.apply) setTimeout(function () { try { window.MM_I18N.apply(); } catch (e) { } }, 30);
    } catch (e) { }
  }
  function fetchJSON(url, opt, ms) {
    var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (e) { } }, ms || 12000) : null;
    var o = opt || {};
    if (ctrl) o.signal = ctrl.signal;
    return fetch(url, o).then(function (r) {
      return r.text().then(function (t) {
        if (timer) clearTimeout(timer);
        if (!r.ok) throw new Error('HTTP ' + r.status);
        var d = null;
        try { d = JSON.parse(t); } catch (e) { d = null; }
        if (!d) throw new Error('bad json');
        return d;
      });
    }, function (e) {
      if (timer) clearTimeout(timer);
      throw e;
    });
  }
  function kstStamp(ms) {
    /* 'YYYY-MM-DD HH:MM' (KST) */
    var d = new Date(Number(ms) || Date.now());
    try {
      var s = d.toLocaleString('sv-SE', { timeZone: 'Asia/Seoul', hour12: false });
      var m = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/.exec(s);
      if (m) return m[1] + '-' + m[2] + '-' + m[3] + ' ' + m[4] + ':' + m[5];
    } catch (e) { }
    var p = function (n) { return String(n).padStart(2, '0'); };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }
  function kstDate(ms) {
    return kstStamp(ms).slice(0, 10);
  }

  /* ------------------------------------------------------------ 통화 정의 */
  /* per = 원화 1단위? per 은 「외화 1단위 = 몇 원」. unit 은 시세를 보여 줄 때의 묶음(엔·동 100). */
  var CURS = [
    { c: 'USD', unit: 1, dpv: 2, dpc: 2, label: '달러', flag: '🇺🇸' },
    { c: 'JPY', unit: 100, dpv: 0, dpc: 0, label: '100엔', flag: '🇯🇵' },
    { c: 'CNY', unit: 1, dpv: 2, dpc: 2, label: '위안', flag: '🇨🇳' },
    { c: 'EUR', unit: 1, dpv: 2, dpc: 2, label: '유로', flag: '🇪🇺' },
    { c: 'VND', unit: 100, dpv: 2, dpc: 0, label: '100동', flag: '🇻🇳' },
    { c: 'THB', unit: 1, dpv: 2, dpc: 2, label: '바트', flag: '🇹🇭' },
    { c: 'TWD', unit: 1, dpv: 2, dpc: 2, label: '대만달러', flag: '🇹🇼' },
    { c: 'HKD', unit: 1, dpv: 2, dpc: 2, label: '홍콩달러', flag: '🇭🇰' }
  ];
  function curOf(code) {
    for (var i = 0; i < CURS.length; i++) if (CURS[i].c === code) return CURS[i];
    return CURS[0];
  }

  /* ------------------------------------------------------------ 증시 정의 */
  /* type: idx(지수) / stk(종목). naver·yahoo 는 실제로 열리는 주소만 넣었습니다. */
  var MKT = [
    { type: 'idx', sym: 'KRX:KOSPI', label: '코스피', code: 'KOSPI', naver: 'https://stock.naver.com/domestic/index/KOSPI/price', yahoo: 'https://finance.yahoo.com/quote/%5EKS11/' },
    { type: 'idx', sym: 'KRX:KOSDAQ', label: '코스닥', code: 'KOSDAQ', naver: 'https://stock.naver.com/domestic/index/KOSDAQ/price', yahoo: 'https://finance.yahoo.com/quote/%5EKQ11/' },
    { type: 'idx', sym: 'NASDAQ:IXIC', label: '나스닥', code: 'IXIC', naver: 'https://stock.naver.com/worldstock/index/.IXIC/price', yahoo: 'https://finance.yahoo.com/quote/%5EIXIC/' },
    { type: 'idx', sym: 'SP:SPX', label: 'S&P 500', code: 'SPX', naver: 'https://stock.naver.com/worldstock/index/.INX/price', yahoo: 'https://finance.yahoo.com/quote/%5EGSPC/' },
    { type: 'stk', sym: 'KRX:005930', label: '삼성전자', code: '005930', naver: 'https://stock.naver.com/domestic/stock/005930/price', yahoo: 'https://finance.yahoo.com/quote/005930.KS/' },
    { type: 'stk', sym: 'KRX:000660', label: 'SK하이닉스', code: '000660', naver: 'https://stock.naver.com/domestic/stock/000660/price', yahoo: 'https://finance.yahoo.com/quote/000660.KS/' },
    { type: 'stk', sym: 'KRX:003490', label: '대한항공', code: '003490', naver: 'https://stock.naver.com/domestic/stock/003490/price', yahoo: 'https://finance.yahoo.com/quote/003490.KS/' },
    { type: 'stk', sym: 'KRX:039130', label: '하나투어', code: '039130', naver: 'https://stock.naver.com/domestic/stock/039130/price', yahoo: 'https://finance.yahoo.com/quote/039130.KS/' },
    /* 모두투어는 코스닥(080160) — 야후에 시세 페이지가 없어 네이버 증권으로만 연결합니다. */
    { type: 'stk', sym: 'KRX:080160', label: '모두투어', code: '080160', naver: 'https://stock.naver.com/domestic/stock/080160/price', yahoo: '' }
  ];

  /* ------------------------------------------------------------ 상태 */
  var S = {
    fx: { per: null, unit: null, at: 0, upd: '', src: '', busy: false, fail: false },
    st: { rows: null, at: 0, busy: false, fail: false },
    mode: 'fx2krw',       /* fx2krw | krw2fx */
    cur: 'USD',
    amt: '100',
    booted: false
  };

  /* ------------------------------------------------------------ CSS */
  var CSS = ''
    + '#finance{padding:22px 0 12px;background:linear-gradient(180deg,#F2FAF8 0%,#FFFFFF 46%);scroll-margin-top:72px}'
    + '.fin-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:nowrap;margin:0 0 14px}'
    + '.fin-head>div{flex:1 1 auto;min-width:0}'
    + '.fin-head h2{margin:0;font-size:clamp(19px,4.6vw,26px);line-height:1.25;letter-spacing:-.03em;color:#0D2E2C;font-weight:800;word-break:keep-all}'
    + '.fin-head p{margin:6px 0 0;font-size:12.5px;line-height:1.5;color:#5D7875;word-break:keep-all}'
    + '.fin-ref{flex:none;display:inline-flex;align-items:center;gap:5px;height:34px;padding:0 13px;border-radius:999px;border:1px solid var(--teal-line,#CBEFEB);background:#fff;color:#0A6B69;font:inherit;font-size:12px;font-weight:800;cursor:pointer;white-space:nowrap}'
    + '.fin-ref:active{transform:scale(.97)}'
    + '@media (max-width:520px){.fin-ref{width:34px;height:34px;padding:0;justify-content:center;border-radius:50%;font-size:15px}.fin-ref .fin-ref-t{display:none}}'
    + '.fin-ref.busy{opacity:.6}'
    + '.fin-block{background:#fff;border:1px solid #DDF0EC;border-radius:20px;padding:14px;margin:0 0 12px;box-shadow:0 16px 34px -30px rgba(8,54,52,.55);min-width:0}'
    + '.fin-bh{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:0 0 10px;flex-wrap:wrap}'
    + '.fin-bh b{font-size:14.5px;font-weight:800;letter-spacing:-.02em;color:#0D2E2C;word-break:keep-all}'
    + '.fin-bh span{font-size:10.5px;font-weight:700;color:#8AA5A1;white-space:nowrap}'
    + '.fin-fx{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}'
    + '@media (min-width:760px){.fin-fx{grid-template-columns:repeat(4,minmax(0,1fr))}}'
    + '.fin-fx-c{display:flex;flex-direction:column;gap:1px;min-width:0;text-align:start;padding:10px 11px;border:1px solid #E3F2EF;border-radius:14px;background:linear-gradient(160deg,#FBFFFE,#F2FAF8);font:inherit;cursor:pointer;transition:border-color .15s,box-shadow .15s}'
    + '.fin-fx-c:hover{border-color:#9FD9D3}'
    + '.fin-fx-c.on{border-color:#0FA3A0;box-shadow:0 0 0 2px rgba(15,163,160,.14)}'
    + '.fin-fx-t{display:flex;align-items:baseline;gap:5px;min-width:0}'
    + '.fin-fx-t b{font-size:11px;font-weight:800;color:#5C7A77;letter-spacing:.02em}'
    + '.fin-fx-t i{font-style:normal;font-size:11px;font-weight:700;color:#8AA5A1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + '.fin-fx-v{font-size:16px;font-weight:800;letter-spacing:-.03em;color:#0D2E2C;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}'
    + '.fin-fx-u{font-size:10px;font-weight:700;color:#9AB2AE}'
    + '.fin-fx-c.skel .fin-fx-v{color:#C6D8D5}'
    + '.fin-note{margin:9px 0 0;font-size:10.5px;line-height:1.6;font-weight:600;color:#8AA5A1;word-break:keep-all}'
    + '.fin-err{display:flex;align-items:center;gap:8px;justify-content:space-between;margin-top:9px;padding:9px 10px;border:1px solid #F4D2CF;background:#FDF3F2;border-radius:12px;font-size:11.5px;font-weight:700;color:#A34A44;line-height:1.4;word-break:keep-all}'
    + '.fin-err[hidden]{display:none!important}'
    + '.fin-err button{flex:none;border:1px solid #F4D2CF;background:#fff;border-radius:999px;font:inherit;font-size:11px;font-weight:800;color:#A34A44;padding:5px 10px;cursor:pointer}'
    + '.fin-tabs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;padding:4px;background:#F1F8F6;border:1px solid #DCEDE9;border-radius:14px;margin:0 0 10px}'
    + '.fin-tabs button{height:38px;border:0;border-radius:10px;background:transparent;font:inherit;font-size:12.5px;font-weight:800;color:#3C5B58;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 4px}'
    + '.fin-tabs button.on{background:linear-gradient(135deg,#0FB0AA 0%,#0A8F8B 100%);color:#fff;box-shadow:0 8px 18px -10px rgba(8,148,144,.8)}'
    + '.fin-row{display:flex;gap:8px;min-width:0}'
    + '.fin-sel{flex:0 0 40%;min-width:0;height:46px;padding:0 8px;border:1.5px solid #DCEBE7;border-radius:13px;background:#fff;color:#123230;font:inherit;font-size:13px;font-weight:800}'
    + '.fin-in{flex:1 1 auto;min-width:0;height:46px;padding:0 12px;border:1.5px solid #DCEBE7;border-radius:13px;background:#fff;color:#123230;font:inherit;font-size:16px;font-weight:800;text-align:end;font-variant-numeric:tabular-nums}'
    + '.fin-sel:focus,.fin-in:focus{outline:2px solid #9FD9D3;outline-offset:1px}'
    + '.fin-out{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-top:10px;padding:12px;border-radius:14px;background:#EAF8F6;border:1px solid #D3EEEA;min-width:0}'
    + '.fin-out span{flex:none;font-size:12px;font-weight:800;color:#4A6866}'
    + '.fin-out b{min-width:0;font-size:20px;font-weight:800;color:#0A6B69;letter-spacing:-.03em;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;text-align:end}'
    + '.fin-unit{margin:8px 0 0;font-size:11.5px;line-height:1.5;font-weight:700;color:#7C9490;word-break:keep-all}'
    + '.fin-idx{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}'
    + '@media (min-width:760px){.fin-idx{grid-template-columns:repeat(4,minmax(0,1fr))}}'
    + '.fin-idx-c{display:flex;flex-direction:column;gap:1px;min-width:0;text-decoration:none;padding:10px 11px;border:1px solid #E3F2EF;border-radius:14px;background:#F8FDFC;color:inherit;transition:border-color .15s}'
    + '.fin-idx-c:hover{border-color:#9FD9D3}'
    + '.fin-idx-n{font-size:11px;font-weight:800;color:#5C7A77;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + '.fin-idx-v{font-size:16.5px;font-weight:800;letter-spacing:-.03em;color:#0D2E2C;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}'
    + '.fin-chg{font-size:11px;font-weight:800;font-variant-numeric:tabular-nums}'
    + '.fin-chg.up{color:#D93636}.fin-chg.dn{color:#1F6FD0}.fin-chg.eq{color:#7C9490}'
    + '.fin-idx-c.skel .fin-idx-v,.fin-stk-r.skel .fin-stk-m b{color:#C6D8D5}'
    + '.fin-stk-h{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:14px 0 8px;flex-wrap:wrap}'
    + '.fin-stk-h b{font-size:12.5px;font-weight:800;color:#123230}'
    + '.fin-stk-h span{font-size:10.5px;font-weight:700;color:#8AA5A1}'
    + '.fin-stk{display:grid;gap:6px;min-width:0}'
    + '@media (min-width:760px){.fin-stk{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:10px}}'
    + '.fin-stk-r{display:flex;align-items:center;gap:8px;min-width:0;padding:9px 10px;border:1px solid #E9F4F2;border-radius:13px;background:#FCFEFD;flex-wrap:wrap}'
    + '.fin-stk-l{display:flex;flex-direction:column;min-width:0;flex:1 1 42%}'
    + '.fin-stk-l b{font-size:12.5px;font-weight:800;color:#123230;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
    + '.fin-stk-l small{font-size:10px;font-weight:700;color:#93AAA6;white-space:nowrap}'
    + '.fin-stk-m{display:flex;flex-direction:column;align-items:flex-end;margin-inline-start:auto;min-width:0}'
    + '.fin-stk-m b{font-size:13.5px;font-weight:800;color:#0D2E2C;font-variant-numeric:tabular-nums}'
    + '.fin-stk-lk{display:flex;gap:5px;flex:0 0 auto}'
    + '.fin-lk{display:inline-flex;align-items:center;gap:3px;font-size:10.5px;font-weight:800;color:#0A6B69;background:#EAF8F6;border:1px solid #D3EEEA;border-radius:999px;padding:4px 8px;text-decoration:none;white-space:nowrap}'
    + '.fin-lk:active{transform:scale(.97)}'
    + '.fin-chk{list-style:none;margin:0;padding:0;display:grid;gap:7px}'
    + '.fin-chk li{display:flex;gap:8px;font-size:12px;line-height:1.5;font-weight:600;color:#3C5B58;word-break:keep-all;background:#F8FDFC;border:1px solid #E9F4F2;border-radius:12px;padding:9px 10px}'
    + '.fin-chk i{flex:none;font-style:normal;color:#0FA3A0;font-weight:800}'
    /* 홈 배너 */
    + '.mfn-bar-wrap{padding:12px 0 0}'
    + '.mfn-bar{display:flex;align-items:center;gap:12px;width:100%;padding:12px 14px;border-radius:18px;text-align:start;box-sizing:border-box;cursor:pointer;font:inherit;'
    + 'color:#EAF7F4;border:1px solid rgba(255,255,255,.18);background:radial-gradient(460px 180px at 92% -30%,rgba(90,150,255,.38),transparent 70%),linear-gradient(105deg,#08202E 0%,#0E3346 46%,#0B5A55 82%,#0E7B72 100%);'
    + 'box-shadow:0 14px 30px -18px rgba(6,40,60,.85);transition:transform .16s,box-shadow .16s}'
    + '.mfn-bar:hover{transform:translateY(-1px);box-shadow:0 18px 34px -16px rgba(6,40,60,.9)}'
    + '.mfn-bar:active{transform:scale(.996)}'
    + '.mfn-ic{width:42px;height:42px;flex:0 0 42px;display:grid;place-items:center;border-radius:14px;font-size:21px;line-height:1;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.2)}'
    + '.mfn-tx{display:flex;flex-direction:column;min-width:0;line-height:1.3}'
    + '.mfn-tx b{font-size:14.5px;font-weight:800;letter-spacing:-.02em;color:#fff;word-break:keep-all}'
    + '.mfn-tx small{font-size:11.5px;font-weight:600;color:#BFE7E1;margin-top:3px;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;word-break:keep-all}'
    + '.mfn-go{margin-inline-start:auto;flex:0 0 auto;display:inline-flex;align-items:center;gap:5px;height:32px;padding:0 12px;border-radius:999px;background:#fff;color:#0B4F62;font-size:11.5px;font-weight:800;white-space:nowrap}'
    + '.mfn-go::after{content:\'→\';font-size:12px}'
    + 'html[dir="rtl"] .mfn-go::after{content:\'←\'}'
    + '@media (min-width:900px){.mfn-bar{padding:14px 18px;gap:15px}.mfn-ic{width:48px;height:48px;flex-basis:48px;font-size:24px}.mfn-tx b{font-size:16px}.mfn-tx small{font-size:12.5px;-webkit-line-clamp:1}.mfn-go{height:36px;padding:0 16px;font-size:12.5px}}';

  /* ------------------------------------------------------------ 정적 뼈대 */
  function skeletonHTML() {
    var opts = CURS.map(function (c) {
      return '<option value="' + c.c + '">' + esc(c.c) + ' · ' + esc(tr(c.label)) + '</option>';
    }).join('');
    return '<section class="sec mm-extra" id="' + SEC_ID + '" aria-labelledby="finTitle">'
      + '<div class="wrap">'
      + '<div class="fin-head"><div><h2 id="finTitle">' + esc(tr('📈 환율 · 주식')) + '</h2>'
      + '<p>' + esc(tr('오늘의 환율과 국내외 증시 — 여행자 환율 계산기까지 한 화면에')) + '</p></div>'
      + '<button type="button" class="fin-ref" data-fin-refresh aria-label="' + esc(tr('새로고침')) + '">↻ <span class="fin-ref-t">' + esc(tr('새로고침')) + '</span></button></div>'

      + '<div class="fin-block">'
      + '<div class="fin-bh"><b>' + esc(tr('오늘의 환율')) + '</b><span id="finFxAt">' + esc(tr('불러오는 중…')) + '</span></div>'
      + '<div class="fin-fx" id="finFxGrid"></div>'
      + '<div class="fin-err" id="finFxErr" hidden><span>' + esc(tr('일시 조회 지연')) + '</span>'
      + '<button type="button" data-fin-retry="fx">' + esc(tr('다시 시도')) + '</button></div>'
      + '<p class="fin-note" id="finFxNote">' + esc(tr('참고용 · 실제 정산은 정산일 고시환율 기준. 참고용 고시 환율입니다. 은행·카드사의 우대율·수수료에 따라 실제 결제 금액이 달라질 수 있어요.')) + '</p>'
      + '</div>'

      + '<div class="fin-block">'
      + '<div class="fin-bh"><b>' + esc(tr('여행자 환율 계산기')) + '</b><span>' + esc(tr('원화 ↔ 외화')) + '</span></div>'
      + '<div class="fin-tabs" role="tablist" aria-label="' + esc(tr('여행자 환율 계산기')) + '">'
      + '<button type="button" role="tab" data-fin-mode="fx2krw" class="on" aria-selected="true">' + esc(tr('외화 → 원화')) + '</button>'
      + '<button type="button" role="tab" data-fin-mode="krw2fx" aria-selected="false">' + esc(tr('원화 → 외화')) + '</button>'
      + '</div>'
      + '<div class="fin-row">'
      + '<select class="fin-sel" id="finCur" aria-label="' + esc(tr('통화')) + '">' + opts + '</select>'
      + '<input class="fin-in" id="finAmt" type="text" inputmode="decimal" autocomplete="off" value="' + esc(S.amt) + '" aria-label="' + esc(tr('금액')) + '">'
      + '</div>'
      + '<div class="fin-out"><span id="finOutLbl">' + esc(tr('외화 → 원화')) + '</span><b id="finOut">—</b></div>'
      + '<p class="fin-unit" id="finUnit">—</p>'
      + '</div>'

      + '<div class="fin-block">'
      + '<div class="fin-bh"><b>' + esc(tr('주식 · 증시 현황')) + '</b><span id="finStockAt">' + esc(tr('불러오는 중…')) + '</span></div>'
      + '<div class="fin-stk-h" style="margin-top:0"><b>' + esc(tr('지수')) + '</b></div>'
      + '<div class="fin-idx" id="finIdx"></div>'
      + '<div class="fin-stk-h"><b>' + esc(tr('관심 종목')) + '</b><span>' + esc(tr('누르면 시세 페이지')) + '</span></div>'
      + '<div class="fin-stk" id="finStk"></div>'
      + '<div class="fin-err" id="finErr" hidden><span>' + esc(tr('일시 조회 지연')) + '</span>'
      + '<button type="button" data-fin-retry="st">' + esc(tr('다시 시도')) + '</button></div>'
      + '<p class="fin-note">' + esc(tr('지수·종목 시세는 트레이딩뷰 공개 시세입니다. 한국 20분·미국 10~15분 지연될 수 있고, 장 마감 뒤에는 직전 종가입니다. 투자 권유가 아니며 정확한 시세는 네이버 증권·야후 파이낸스에서 확인하세요.')) + '</p>'
      + '</div>'

      + '<div class="fin-block">'
      + '<div class="fin-bh"><b>' + esc(tr('시장 체크리스트')) + '</b><span>' + esc(tr('여행 준비')) + '</span></div>'
      + '<ul class="fin-chk">'
      + '<li><i>✓</i><span>' + esc(tr('환전 우대율과 카드 해외결제 수수료를 비교해 두면 같은 금액도 더 남습니다.')) + '</span></li>'
      + '<li><i>✓</i><span>' + esc(tr('현지 ATM 인출 수수료와 1회 인출 한도를 확인하세요.')) + '</span></li>'
      + '<li><i>✓</i><span>' + esc(tr('엔화·동화는 100단위 시세로 보면 계산이 빠릅니다.')) + '</span></li>'
      + '<li><i>✓</i><span>' + esc(tr('한국 장 마감 15:30 · 미국 장 마감 05:00(서머타임 04:00) 한국시간.')) + '</span></li>'
      + '<li><i>✓</i><span>' + esc(tr('환율이 크게 움직이면 상품 원가와 판매가를 다시 확인합니다.')) + '</span></li>'
      + '<li><i>✓</i><span>' + esc(tr('여행자보험과 면세 한도도 함께 챙기세요.')) + '</span></li>'
      + '</ul>'
      + '</div>'

      + '</div></section>';
  }

  /* ------------------------------------------------------------ 환율 그리기 */
  function perOf(code, unit) {
    if (!S.fx.per) return null;
    var p = Number(S.fx.per[code]);
    if (!p) return null;
    return unit ? p * unit : p;
  }
  function fxTileHTML(c) {
    var per = perOf(c.c, c.unit);
    var v = per == null ? '—' : '₩' + num(per, c.dpv);
    return '<button type="button" class="fin-fx-c' + (per == null ? ' skel' : '') + (S.cur === c.c ? ' on' : '') + '" data-fin-cur="' + c.c + '" aria-label="' + esc(c.c + ' ' + tr(c.label)) + '">'
      + '<span class="fin-fx-t"><b>' + esc(c.c) + '</b><i>' + esc(tr(c.label)) + '</i></span>'
      + '<span class="fin-fx-v">' + v + '</span>'
      + '<span class="fin-fx-u">' + esc((c.unit > 1 ? c.unit : 1) + ' ' + c.c) + '</span>'
      + '</button>';
  }
  function paintFx() {
    var g = document.getElementById('finFxGrid');
    if (!g) return;
    var html = CURS.map(fxTileHTML).join('');
    setHTML(g, html);
    var at = document.getElementById('finFxAt');
    if (at) {
      if (S.fx.per) {
        var when = S.fx.atStamp ? kstStamp(S.fx.atStamp) : kstStamp(S.fx.at);
        var txt = tr('기준') + ' ' + when + ' KST';
        if (S.fx.src) txt += ' · ' + S.fx.src;
        setHTML(at, esc(txt));
      } else {
        setHTML(at, esc(S.fx.busy ? tr('불러오는 중…') : tr('일시 조회 지연')));
      }
    }
    var err = document.getElementById('finFxErr');
    if (err) err.hidden = !S.fx.fail;
    paintCalc();
  }

  /* ------------------------------------------------------------ 계산기 */
  function calcValue() {
    var c = curOf(S.cur);
    var per1 = perOf(c.c, 1);
    if (!per1) return null;
    var raw = String(S.amt == null ? '' : S.amt).replace(/[^0-9.,]/g, '').replace(/,/g, '');
    var amt = Number(raw);
    if (!isFinite(amt) || amt < 0) amt = 0;
    if (S.mode === 'fx2krw') return { out: amt * per1, kind: 'krw', per1: per1, c: c };
    return { out: per1 > 0 ? amt / per1 : 0, kind: c.c, per1: per1, c: c };
  }
  function paintCalc() {
    var out = document.getElementById('finOut');
    var lbl = document.getElementById('finOutLbl');
    var unit = document.getElementById('finUnit');
    if (!out) return;
    var r = calcValue();
    if (lbl) setHTML(lbl, esc(tr(S.mode === 'fx2krw' ? '외화 → 원화' : '원화 → 외화')));
    if (!r) {
      setHTML(out, '—');
      if (unit) setHTML(unit, esc(tr('일시 조회 지연')));
      return;
    }
    if (r.kind === 'krw') {
      setHTML(out, '₩' + num(r.out, 0));
    } else {
      setHTML(out, num(r.out, r.c.dpc) + ' ' + r.c.c);
    }
    if (unit) {
      var c = r.c;
      var perUnit = c.unit > 1 ? (' · ' + c.unit + ' ' + c.c + ' = ₩' + num(r.per1 * c.unit, c.dpv)) : '';
      var d1 = c.unit > 1 ? 2 : c.dpv;
      setHTML(unit, esc('1 ' + c.c + ' = ₩' + num(r.per1, d1) + perUnit));
    }
  }

  /* ------------------------------------------------------------ 증시 그리기 */
  function stRowOf(sym) {
    if (!S.st.rows) return null;
    return S.st.rows[sym] || null;
  }
  function chgHTML(pct) {
    var p = Number(pct);
    if (!isFinite(p)) return '<span class="fin-chg eq">—</span>';
    var cls = p > 0 ? 'up' : (p < 0 ? 'dn' : 'eq');
    var mark = p > 0 ? '▲' : (p < 0 ? '▼' : '·');
    return '<span class="fin-chg ' + cls + '">' + mark + ' ' + num(Math.abs(p), 2) + '%</span>';
  }
  function idxHTML(m) {
    var row = stRowOf(m.sym);
    var v = row && isFinite(row.close) ? num(row.close, 2) : '—';
    var href = m.naver || m.yahoo || '#';
    return '<a class="fin-idx-c' + (row ? '' : ' skel') + '" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">'
      + '<span class="fin-idx-n">' + esc(tr(m.label)) + '</span>'
      + '<b class="fin-idx-v">' + v + '</b>'
      + chgHTML(row ? row.chg : null)
      + '</a>';
  }
  function stkHTML(m) {
    var row = stRowOf(m.sym);
    var v = row && isFinite(row.close) ? num(row.close, 0) : '—';
    var links = '<a class="fin-lk" href="' + esc(m.naver) + '" target="_blank" rel="noopener noreferrer">' + esc(tr('네이버 증권')) + ' ↗</a>';
    if (m.yahoo) links += '<a class="fin-lk" href="' + esc(m.yahoo) + '" target="_blank" rel="noopener noreferrer">' + esc(tr('야후 파이낸스')) + ' ↗</a>';
    return '<div class="fin-stk-r' + (row ? '' : ' skel') + '">'
      + '<div class="fin-stk-l"><b>' + esc(tr(m.label)) + '</b><small>' + esc(m.code + ' · KRX') + '</small></div>'
      + '<div class="fin-stk-m"><b>' + (row ? '₩' + v : v) + '</b>' + chgHTML(row ? row.chg : null) + '</div>'
      + '<div class="fin-stk-lk">' + links + '</div>'
      + '</div>';
  }
  function paintStocks() {
    var idx = document.getElementById('finIdx');
    var stk = document.getElementById('finStk');
    if (idx) setHTML(idx, MKT.filter(function (m) { return m.type === 'idx'; }).map(idxHTML).join(''));
    if (stk) setHTML(stk, MKT.filter(function (m) { return m.type === 'stk'; }).map(stkHTML).join(''));
    var at = document.getElementById('finStockAt');
    if (at) {
      var txt;
      if (S.st.rows) {
        var maxD = 0, day = '';
        Object.keys(S.st.rows).forEach(function (k) {
          var r = S.st.rows[k];
          if (r && r.delay > maxD) maxD = r.delay;
          if (r && r.time) day = kstDate(r.time * 1000);
        });
        txt = day ? tf('{d} 종가 기준', { d: day }) : tr('기준');
        if (maxD > 0) txt += ' · ' + tf('최대 {n}분 지연', { n: Math.round(maxD / 60) });
      } else {
        txt = S.st.busy ? tr('불러오는 중…') : tr('일시 조회 지연');
      }
      setHTML(at, esc(txt));
    }
    var err = document.getElementById('finErr');
    if (err) err.hidden = !S.st.fail;
  }

  /* ------------------------------------------------------------ 환율 조회 */
  function readLocal(key) {
    try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return null; }
  }
  function writeLocal(key, v) {
    try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { }
  }
  function applyFx(per, opt) {
    if (!per || !Number(per.USD)) return false;
    S.fx.per = per;
    S.fx.src = (opt && opt.src) || '';
    S.fx.at = Date.now();
    S.fx.atStamp = (opt && opt.stamp) || 0;   /* 고시 기준시각 */
    S.fx.fail = false;
    S.fx.upd = (opt && opt.upd) || '';
    writeLocal(FX_CACHE_KEY, { per: per, src: S.fx.src, at: S.fx.at, atStamp: S.fx.atStamp, upd: S.fx.upd });
    return true;
  }
  function primeFx() {
    /* 1) index.html 이 이미 받아 둔 mm_rates (6시간 캐시) → 2) 이 모듈의 캐시 */
    var c = readLocal('mm_rates');
    if (c && c.per && Number(c.per.USD)) {
      S.fx.per = c.per; S.fx.src = c.source || ''; S.fx.at = c.at || Date.now();
      S.fx.atStamp = 0; S.fx.upd = c.updated || '';
      return true;
    }
    var m = readLocal(FX_CACHE_KEY);
    if (m && m.per && Number(m.per.USD) && Date.now() - (m.at || 0) < 6 * 3600 * 1000) {
      S.fx.per = m.per; S.fx.src = m.src || ''; S.fx.at = m.at || Date.now();
      S.fx.atStamp = m.atStamp || 0; S.fx.upd = m.upd || '';
      return true;
    }
    return false;
  }
  function stampFromStr(s) {
    var t = Date.parse(String(s || ''));
    return isFinite(t) ? t : 0;
  }
  function loadFx(force) {
    if (S.fx.busy) return Promise.resolve(false);
    var cached = readLocal(FX_CACHE_KEY);
    if (!force && cached && cached.per && cached.per.USD && Date.now() - (cached.at || 0) < FX_TTL) return Promise.resolve(false);
    S.fx.busy = true; S.fx.fail = false;
    paintFx();
    return fetchJSON(FX_URL, { method: 'GET', cache: 'no-store' }, 12000).then(function (d) {
      if (!d || !d.krw_per) throw new Error('no rates');
      applyFx(d.krw_per, { src: d.source || 'open.er-api.com', upd: d.updated || '', stamp: stampFromStr(d.updated) });
      S.fx.busy = false;
      paintFx();
      return true;
    }).catch(function () {
      /* 워커가 막히면 공개 API 로 직접 (CORS 허용) */
      return fetchJSON(FX_BACKUP, { method: 'GET', cache: 'no-store' }, 12000).then(function (d) {
        if (!d || d.result !== 'success' || !d.rates) throw new Error('no backup');
        var per = {};
        Object.keys(d.rates).forEach(function (k) {
          var r = Number(d.rates[k]);
          if (r > 0) per[k] = 1 / r;
        });
        if (!per.USD) throw new Error('no usd');
        applyFx(per, { src: 'open.er-api.com', upd: d.time_last_update_utc || '', stamp: stampFromStr(d.time_last_update_utc) });
        S.fx.busy = false;
        paintFx();
        return true;
      });
    }).catch(function () {
      S.fx.busy = false;
      /* 실시간 API 모두 실패 · 캐시 없음 → 폴백 기준 환율(참고용)로 표시 */
      if (!S.fx.per || !Number(S.fx.per.USD)) {
        S.fx.per = FX_FALLBACK; S.fx.src = ''; S.fx.at = Date.now(); S.fx.atStamp = 0;
      }
      S.fx.fail = true;
      paintFx();
      return false;
    });
  }

  /* ------------------------------------------------------------ 증시 조회 */
  function tvBody() {
    return JSON.stringify({
      symbols: { tickers: MKT.map(function (m) { return m.sym; }), query: { types: [] } },
      columns: ['name', 'close', 'change', 'change_abs', 'volume', 'currency', 'description', 'update_mode', 'time']
    });
  }
  function delaySec(mode) {
    var m = /^delayed(?:_streaming)?_?(\d+)$/.exec(String(mode || ''));
    if (m) return Number(m[1]) || 0;
    if (String(mode || '') === 'streaming' || String(mode || '') === 'delayed_streaming') return 0;
    return 0;
  }
  function applyStocks(list) {
    if (!list || !list.length) return false;
    var rows = {};
    list.forEach(function (r) { if (r && r.s) rows[r.s] = r; });
    if (!Object.keys(rows).length) return false;
    S.st.rows = rows;
    S.st.at = Date.now();
    S.st.fail = false;
    writeLocal(ST_CACHE_KEY, { at: S.st.at, list: list });
    return true;
  }
  function primeStocks() {
    var c = readLocal(ST_CACHE_KEY);
    if (c && c.list && c.list.length && Date.now() - (c.at || 0) < ST_TTL) {
      var rows = {};
      c.list.forEach(function (r) { if (r && r.s) rows[r.s] = r; });
      if (Object.keys(rows).length) { S.st.rows = rows; S.st.at = c.at || 0; return true; }
    }
    return false;
  }
  function loadStocks(force) {
    if (S.st.busy) return Promise.resolve(false);
    var c = readLocal(ST_CACHE_KEY);
    if (!force && c && c.list && c.list.length && Date.now() - (c.at || 0) < ST_TTL) return Promise.resolve(false);
    S.st.busy = true; S.st.fail = false;
    paintStocks();
    return fetchJSON(TV_URL, {
      method: 'POST',
      /* text/plain 으로 보내면 CORS preflight 없이 전송됩니다 (트레이딩뷰가 허용) */
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: tvBody(),
      cache: 'no-store'
    }, 12000).then(function (d) {
      var list = (d && d.data) || [];
      var out = list.map(function (r) {
        var col = r.d || [];
        return {
          s: r.s,
          name: col[0], close: Number(col[1]), chg: Number(col[2]), abs: Number(col[3]),
          volume: col[4], cur: col[5], desc: col[6], mode: col[7], time: col[8],
          delay: delaySec(col[7])
        };
      }).filter(function (r) { return r.s && isFinite(r.close); });
      if (!out.length) throw new Error('empty');
      applyStocks(out);
      S.st.busy = false;
      paintStocks();
      return true;
    }).catch(function () {
      S.st.busy = false;
      S.st.fail = true;
      paintStocks();
      return false;
    });
  }

  /* ------------------------------------------------------------ 열기·연결 */
  function reveal() {
    var s = document.getElementById(SEC_ID);
    if (!s) return null;
    s.classList.add('mm-force-show');
    return s;
  }
  function openSection() {
    var s = reveal();
    if (!s) return;
    try { if (history.replaceState) history.replaceState(null, '', '#' + SEC_ID); } catch (e) { }
    setTimeout(function () { try { s.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { s.scrollIntoView(); } }, 40);
    bootData(false);
  }
  function bootData(force) {
    if (!S.fx.per) primeFx();
    if (!S.st.rows) primeStocks();
    paintFx();
    paintStocks();
    loadFx(force);
    loadStocks(force);
  }

  function insertSection() {
    if (document.getElementById(SEC_ID)) return document.getElementById(SEC_ID);
    var host = document.querySelector('main') || document.body;
    var anchor = document.getElementById('hotels') || document.querySelector('main section.sec.mm-extra');
    var box = document.createElement('div');
    box.innerHTML = skeletonHTML();
    var sec = box.firstChild;
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(sec, anchor.nextSibling);
    else host.appendChild(sec);
    return sec;
  }

  function insertMenu() {
    var drawer = document.getElementById('mmMenuDrawer');
    if (!drawer || drawer.querySelector('[data-fin-menu]')) return;
    var groups = drawer.querySelectorAll('.mmmn-g');
    var target = null;
    for (var i = 0; i < groups.length; i++) {
      var h = groups[i].querySelector('h4');
      if (h && h.textContent.indexOf('예약') >= 0) { target = groups[i]; break; }
    }
    if (!target) target = groups[groups.length - 1];
    if (!target) return;
    var a = document.createElement('a');
    a.className = 'mmmn-i';
    a.href = '#' + SEC_ID;
    a.setAttribute('data-mmmn-go', '#' + SEC_ID);
    a.setAttribute('data-fin-menu', '1');
    a.innerHTML = '<span class="ic">📈</span><span class="tx"><b>' + esc(tr('환율 · 주식')) + '</b><small>' + esc(tr('오늘의 환율 · 증시 · 여행자 계산기')) + '</small></span><span class="go">›</span>';
    var weather = target.querySelector('[data-wfx-open]');
    if (weather && weather.parentNode === target) target.insertBefore(a, weather.nextSibling);
    else target.appendChild(a);
  }

  function insertBanner() {
    if (document.querySelector('[data-fin-bar]')) return;
    var spot = document.getElementById('spotBarWrap') || document.getElementById('mliveBarWrap');
    if (!spot || !spot.parentNode) return;
    var wrap = document.createElement('div');
    wrap.className = 'mfn-bar-wrap';
    wrap.setAttribute('data-fin-bar', '1');
    wrap.innerHTML = '<button type="button" class="mfn-bar" data-fin-open aria-label="' + esc(tr('환율 · 주식 — 오늘의 환율 · 증시 · 여행자 계산기')) + '">'
      + '<span class="mfn-ic" aria-hidden="true">📈</span>'
      + '<span class="mfn-tx"><b>' + esc(tr('환율 · 주식')) + '</b>'
      + '<small>' + esc(tr('오늘의 환율 · 증시 · 여행자 계산기')) + '</small></span>'
      + '<span class="mfn-go">' + esc(tr('열기')) + '</span>'
      + '</button>';
    spot.parentNode.insertBefore(wrap, spot.nextSibling);
  }
  /* '열기' — 다른 화면에서도 쓰는 짧은 말이라 사전에 있으면 그대로, 없으면 한국어 */
  if (!D['열기']) D['열기'] = { en: 'Open', zh: '打开', 'zh-TW': '開啟', ja: '開く', ru: 'Открыть', es: 'Abrir', vi: 'Mở', th: 'เปิด', id: 'Buka', fr: 'Ouvrir', ar: 'فتح', hi: 'खोलें' };

  /* ------------------------------------------------------------ 이벤트 */
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target : null;
    if (!t || !t.closest) return;

    var open = t.closest('[data-fin-open]');
    if (open) { e.preventDefault(); openSection(); return; }

    var ref = t.closest('[data-fin-refresh]');
    if (ref) {
      e.preventDefault();
      ref.classList.add('busy');
      Promise.all([loadFx(true), loadStocks(true)]).then(function () {
        setTimeout(function () { ref.classList.remove('busy'); }, 300);
      });
      return;
    }

    var rty = t.closest('[data-fin-retry]');
    if (rty) {
      e.preventDefault();
      var kind = rty.getAttribute('data-fin-retry');
      if (kind === 'fx') loadFx(true); else loadStocks(true);
      return;
    }

    var cur = t.closest('[data-fin-cur]');
    if (cur && cur.closest('#' + SEC_ID)) {
      e.preventDefault();
      S.cur = cur.getAttribute('data-fin-cur') || 'USD';
      var sel = document.getElementById('finCur');
      if (sel) sel.value = S.cur;
      paintFx();
      return;
    }

    var md = t.closest('[data-fin-mode]');
    if (md && md.closest('#' + SEC_ID)) {
      e.preventDefault();
      S.mode = md.getAttribute('data-fin-mode') === 'krw2fx' ? 'krw2fx' : 'fx2krw';
      var tabs = document.querySelectorAll('#finance [data-fin-mode]');
      Array.prototype.forEach.call(tabs, function (b) {
        var on = b.getAttribute('data-fin-mode') === S.mode;
        if (b.classList.contains('on') !== on) b.classList.toggle('on', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      paintCalc();
      return;
    }
  });

  document.addEventListener('input', function (e) {
    var el = e.target;
    if (!el || el.id !== 'finAmt') return;
    S.amt = String(el.value || '').slice(0, 18);
    paintCalc();
  });
  document.addEventListener('change', function (e) {
    var el = e.target;
    if (!el || el.id !== 'finCur') return;
    S.cur = el.value || 'USD';
    paintFx();
  });

  /* ------------------------------------------------------------ 시작 */
  function boot() {
    if (S.booted) return;
    S.booted = true;
    if (!document.getElementById('finCss')) {
      var st = document.createElement('style');
      st.id = 'finCss';
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    insertSection();
    insertMenu();
    insertBanner();
    if (!S.fx.per) primeFx();
    if (!S.st.rows) primeStocks();
    paintFx();
    paintStocks();
    var sel = document.getElementById('finCur');
    if (sel) sel.value = S.cur;

    /* #finance 로 들어오면 섹션을 열고 시세를 받아 옵니다 */
    window.addEventListener('hashchange', function () {
      if (String(location.hash || '') === '#' + SEC_ID) openSection();
    });
    /* ☰ 메뉴의 data-mmmn-go="#finance" 는 MM_REVEAL 을 거칩니다 → 감싸서 시세 조회를 붙입니다 */
    try {
      var prevReveal = window.MM_REVEAL;
      if (typeof prevReveal === 'function') {
        window.MM_REVEAL = function (hash) {
          var el = prevReveal(hash);
          if (String(hash || '') === '#' + SEC_ID && el) setTimeout(function () { try { bootData(false); } catch (e) { } }, 30);
          return el;
        };
      } else {
        window.MM_REVEAL = function (hash) { return String(hash || '') === '#' + SEC_ID ? reveal() : null; };
      }
    } catch (e) { }

    /* 언어가 바뀌면 다시 그립니다 (사전은 mm-i18n.js 가 읽는 MM_I18N_DATA) */
    try {
      var prevRe = window.MM_I18N_RERENDER;
      window.MM_I18N_RERENDER = function () {
        try { if (typeof prevRe === 'function') prevRe(); } catch (e) { }
        try { remount(); } catch (e) { }
      };
    } catch (e) { }

    if (String(location.hash || '') === '#' + SEC_ID) setTimeout(openSection, 180);
  }

  /* 언어가 바뀌었을 때: 뼈대(라벨)를 다시 그립니다 — 입력값·선택은 유지 */
  function remount() {
    var old = document.getElementById(SEC_ID);
    if (!old) return;
    var sel = document.getElementById('finCur');
    if (sel) S.cur = sel.value || S.cur;
    var amt = document.getElementById('finAmt');
    if (amt) S.amt = String(amt.value || S.amt);
    var wasOpen = old.classList.contains('mm-force-show');
    var box = document.createElement('div');
    box.innerHTML = skeletonHTML();
    var sec = box.firstChild;
    old.parentNode.replaceChild(sec, old);
    if (wasOpen) sec.classList.add('mm-force-show');
    var s2 = document.getElementById('finCur');
    if (s2) s2.value = S.cur;
    paintFx();
    paintStocks();
    var bar = document.querySelector('[data-fin-bar]');
    if (bar) bar.remove();
    var menu = document.querySelector('[data-fin-menu]');
    if (menu) menu.remove();
    insertMenu();
    insertBanner();
  }

  window.MM_FIN = {
    v: V,
    open: openSection,
    refresh: function () { return Promise.all([loadFx(true), loadStocks(true)]); },
    state: S,
    data: function () { return { fx: S.fx, stocks: S.st }; }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
