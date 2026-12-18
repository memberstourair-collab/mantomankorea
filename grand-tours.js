/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: grand-tours.js
  Origin: MTM-ORIGIN-20261218-GRT5A1
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  Unauthorized reproduction, distribution or automated collection is prohibited.
  https://memberstourkorea.com/rights.html
*/
/* ============================================================================
   5대 그랜드 투어 (2026-12-18) — 제이에스투어형 안심 케어 상품
   · MTA-OB-SILK   정통 실크로드 9일 (우루무치·천산천지·투루판·돈황·서안, 8박 9일)
   · MTA-OB-CNALL  중국 전국일주 12일 (베이징·서안·장가계·청두·상하이, 11박 12일)
   · MTA-OB-VNALL  베트남 종단 전국일주 8일 (하노이·하롱·다낭·호이안·달랏·호치민, 6박 8일)
   · MTA-IB-KRALL  한국 전국일주 7일 (서울·설악·경주·부산·여수·전주·제주, 6박 7일 · 인바운드)
   · MTA-OB-WORLD  버킷리스트 세계일주 21일 (4대륙, 19박 21일)
   ---- 나라별 전국일주 20종 (2026-12-18 두 번째 묶음) ----------------------------
   · 일본 JPALL · 대만 TWALL · 태국 THALL · 필리핀 PHALL · 인도네시아 IDALL
   · 말레이시아·싱가포르 MYALL · 서유럽 EUALL · 이베리아 ESALL · 동유럽·발칸 EEALL
   · 북유럽 NEALL · 튀르키예 TRALL · 미국 USALL · 캐나다 CAALL · 호주 AUALL
   · 뉴질랜드 NZALL · 러시아 RUALL · 중앙아시아 CENALL · 이집트 EGALL
   · 모로코 MAALL · 케냐·탄자니아 KEALL
   ---- 나라별 전국일주 20종 (2026-12-18 두 번째 묶음) ----------------------------
   · 일본 JPALL · 대만 TWALL · 태국 THALL · 필리핀 PHALL · 인도네시아 IDALL
   · 말레이시아·싱가포르 MYALL · 서유럽 EUALL · 이베리아 ESALL · 동유럽·발칸 EEALL
   · 북유럽 NEALL · 튀르키예 TRALL · 미국 USALL · 캐나다 CAALL · 호주 AUALL
   · 뉴질랜드 NZALL · 러시아 RUALL · 중앙아시아 CENALL · 이집트 EGALL
   · 모로코 MAALL · 케냐·탄자니아 KEALL
   ---- 나라별 전국일주 20종 (2026-12-18 두 번째 묶음) ----------------------------
   · 일본 JPALL · 대만 TWALL · 태국 THALL · 필리핀 PHALL · 인도네시아 IDALL
   · 말레이시아·싱가포르 MYALL · 서유럽 EUALL · 이베리아 ESALL · 동유럽·발칸 EEALL
   · 북유럽 NEALL · 튀르키예 TRALL · 미국 USALL · 캐나다 CAALL · 호주 AUALL
   · 뉴질랜드 NZALL · 러시아 RUALL · 중앙아시아 CENALL · 이집트 EGALL
   · 모로코 MAALL · 케냐·탄자니아 KEALL
   ---- 나라별 전국일주 20종 (2026-12-18 두 번째 묶음) ----------------------------
   · 일본 JPALL · 대만 TWALL · 태국 THALL · 필리핀 PHALL · 인도네시아 IDALL
   · 말레이시아·싱가포르 MYALL · 서유럽 EUALL · 이베리아 ESALL · 동유럽·발칸 EEALL
   · 북유럽 NEALL · 튀르키예 TRALL · 미국 USALL · 캐나다 CAALL · 호주 AUALL
   · 뉴질랜드 NZALL · 러시아 RUALL · 중앙아시아 CENALL · 이집트 EGALL
   · 모로코 MAALL · 케냐·탄자니아 KEALL
   ---- 나라별 전국일주 20종 (2026-12-18 두 번째 묶음) ----------------------------
   · 일본 JPALL · 대만 TWALL · 태국 THALL · 필리핀 PHALL · 인도네시아 IDALL
   · 말레이시아·싱가포르 MYALL · 서유럽 EUALL · 이베리아 ESALL · 동유럽·발칸 EEALL
   · 북유럽 NEALL · 튀르키예 TRALL · 미국 USALL · 캐나다 CAALL · 호주 AUALL
   · 뉴질랜드 NZALL · 러시아 RUALL · 중앙아시아 CENALL · 이집트 EGALL
   · 모로코 MAALL · 케냐·탄자니아 KEALL
   ---- 나라별 전국일주 20종 (2026-12-18 두 번째 묶음) ----------------------------
   · 일본 JPALL · 대만 TWALL · 태국 THALL · 필리핀 PHALL · 인도네시아 IDALL
   · 말레이시아·싱가포르 MYALL · 서유럽 EUALL · 이베리아 ESALL · 동유럽·발칸 EEALL
   · 북유럽 NEALL · 튀르키예 TRALL · 미국 USALL · 캐나다 CAALL · 호주 AUALL
   · 뉴질랜드 NZALL · 러시아 RUALL · 중앙아시아 CENALL · 이집트 EGALL
   · 모로코 MAALL · 케냐·탄자니아 KEALL
   · 상품가 null(파트너 입력 예정) · 4~5성급 호텔 2인 1실 · 1인 룸조인 가능 · 전담 인솔자 동행
   · 상세일정·호텔·식사·포함 4탭 자료는 mm-detail-data.js (상품 코드로 연결)
   · 세부지역 — silkroad(실크로드·서북) · china_all(중국 전국일주) · vietnam_all(베트남 종단)
                 · world(세계일주) — mta-taxonomy.js 20261219a
   · 사진: images/china/sr01-a~e · cn21-a~d · images/overseas/vn04-a~d · images/world/gl01-a~d
           (Wikimedia Commons — 폴더별 SOURCES.md · /credits.html 표기)
   ========================================================================== */
window.MM_GRT = [
 {
  "code": "MTA-OB-SILK",
  "ko": "[정통 실크로드 9일] 우루무치 · 천산천지 · 투루판 · 돈황 명사산·막고굴 · 서안 서역기행",
  "en": "[Classic Silk Road 9 Days] Urumqi · Tianchi · Turpan · Dunhuang · Xi'an — the Western Regions",
  "zh": "[经典丝绸之路9天] 乌鲁木齐·天山天池·吐鲁番·敦煌鸣沙山莫高窟·西安西域之行",
  "zhTw": "[經典絲綢之路9天] 烏魯木齊·天山天池·吐魯番·敦煌鳴沙山莫高窟·西安西域之行",
  "ja": "[正統シルクロード9日] ウルムチ・天山天池・トルファン・敦煌鳴沙山·莫高窟・西安西域紀行",
  "ru": "[Классический Шёлковый путь, 9 дней] Урумчи · Тяньчи · Турфан · Дуньхуан · Сиань",
  "es": "[Ruta de la Seda clásica 9 días] Urumqi · Tianchi · Turpan · Dunhuang · Xi'an",
  "vi": "[Con đường tơ lụa 9 ngày] Urumqi · Thiên Trì · Turpan · Đôn Hoàng · Tây An",
  "th": "[เส้นทางสายไหม 9 วัน] อุรุมชี · เทียนฉือ · ถู่ลู่ฟาน · ตุนหวง · ซีอาน",
  "id": "[Jalur Sutra Klasik 9 Hari] Urumqi · Tianchi · Turpan · Dunhuang · Xi'an",
  "fr": "[Route de la Soie classique 9 jours] Ürümqi · Tianchi · Tourfan · Dunhuang · Xi'an",
  "ar": "[طريق الحرير الكلاسيكي 9 أيام] أورومتشي · تيان تشي · توربان · دونهوانغ · شيان",
  "hi": "[क्लासिक रेशम मार्ग 9 दिन] उरुम्की · तियानची · तुर्पान · दुनहुआंग · शीआन",
  "region": "china",
  "subregion": "silkroad",
  "style": [
   "senior",
   "group"
  ],
  "days": 9,
  "nights": 8,
  "dur": "",
  "price": null,
  "photo": "images/china/sr01-a.webp",
  "badge": "정통 실크로드 9일",
  "min": 4,
  "priv": true,
  "three": true,
  "sum": "인천에서 우루무치로 들어가 서역의 첫 문을 엽니다. 다음 날 천산천지의 설산과 호수를 오르고, 투루판에서는 화염산 아래 가오창 고성과 포도골, 칸트 마을을 지납니다. 고속철로 류위안을 넘어 돈황에 닿으면 명사산 모래능선을 낙타로 올라 월아천의 석양을 보고, 이튿날 아침 막고굴의 벽화 앞에 섭니다. 란저우의 황허 철교와 수차를 거쳐 서안에서는 병마용과 명나라 성벽, 대안탑으로 실크로드의 출발점을 닫습니다. 8박 9일 전 일정 4~5성급 호텔 2인 1실(1인 룸조인 가능), 전담 인솔자 동행, 랜드마크 입장료와 지역 특식이 포함된 노쇼핑·노옵션 상품입니다.",
  "sumEn": "Fly from Incheon into Urumqi and open the western gate of China. The next day climbs to the snow peaks and lake of Tianchi, then Turpan brings the Gaochang ruins below the Flaming Mountains, the Grape Valley and the karez village. A high-speed train over Liuyuan reaches Dunhuang, where camels carry you up the Mingsha dunes for sunset over Crescent Lake, and the next morning belongs to the murals of the Mogao Caves. Lanzhou's Yellow River bridge and waterwheels lead on to Xi'an, where the Terracotta Army, the Ming city wall and the Big Wild Goose Pagoda close the route at the eastern start of the Silk Road. Nine days and eight nights, 4–5 star hotels in twin rooms with a single-room share option, a dedicated Korean-speaking tour leader throughout, landmark admissions and regional speciality meals included — no shopping stops, no optional-extras pressure, no hidden cost.",
  "sumZh": "从仁川飞抵乌鲁木齐，打开西域的大门。第二天登上天山天池的雪山与湖泊，随后在吐鲁番走访火焰山下的高昌故城、葡萄沟与坎儿井村落。乘高铁经柳园抵达敦煌，骑骆驼登上鸣沙山看月牙泉日落，次日清晨走进莫高窟的壁画。经兰州的黄河铁桥与水车，最后在西安以兵马俑、明代城墙和大雁塔为丝绸之路的起点收尾。9天8夜，全程4~5星酒店双人间（可单人拼房），专职领队全程同行，含地标门票与地方特色餐，无购物、无自费、无隐藏费用。",
  "sumJa": "仁川からウルムチへ入り、西域の入口を開けます。翌日は天山天池の雪山と湖へ登り、トルファンでは火焔山の麓の高昌故城、葡萄溝、カレーズの村を訪ねます。高速鉄道で柳園を越えて敦煌に着いたら、鳴沙山の砂丘をラクダで上がり月牙泉の夕日を眺め、翌朝は莫高窟の壁画へ。蘭州の黄河鉄橋と水車を経て、西安では兵馬俑、明代の城壁、大雁塔でシルクロードの起点を締めくくります。9日間8泊、全程4〜5つ星ホテルの2名1室（1名での相部屋可）、専任添乗員が全程同行、主要入場料とご当地料理込み、買い物・オプション・追加費用なしのツアーです。",
  "sumRu": "Из Инчхона в Урумчи — открываем западные ворота Китая. На следующий день подъём к снежным вершинам и озеру Тяньчи, затем Турфан: руины Гаочана под Пламенными горами, Виноградная долина и деревня кярезов. Скоростной поезд через Лююань приводит в Дуньхуан: на верблюдах по дюнам Минша к закату над озером Юэяцюань, а утро следующего дня — фрески пещер Могао. Через мост и водяные колёса Ланьчжоу маршрут идёт в Сиань, где Терракотовая армия, городская стена династии Мин и пагода Большого гуся завершают путь у восточного начала Шёлкового пути. 9 дней и 8 ночей, отели 4–5* в двухместных номерах (возможно подселение для одного гостя), сопровождающий гид на всём маршруте, входные билеты и местные блюда включены; без магазинов, без навязанных опций и скрытых доплат.",
  "it": [
   "1일차 인천 → 우루무치 — 인천공항 집결·수속 · 오후 인천 출발(약 6시간) · 저녁 우루무치 디워푸공항 도착 · 전용차량으로 시내 이동 · 석식 신장 특식(양꼬치·라그만) · 호텔 체크인",
   "2일차 천산천지 · 우루무치 — 호텔 조식 · 08:30 천산천지(天山天池) 국립공원 입장 · 셔틀버스와 유람선으로 설산과 호수 · 12:40 중식 현지식 · 14:30 국제대바자르 · 17:00 신장위구르자치구박물관(미라 전시) · 18:40 석식 신장 꼬치구이 · 20:00 호텔",
   "3일차 우루무치 → 투루판 — 호텔 조식 · 08:10 고속철로 투루판북 이동(약 1시간) · 오전 화염산(火焰山) · 11:40 중식 투루판 향토식 · 13:00 가오창고성(高昌故城) · 15:00 포도골(葡萄沟) · 16:40 칸트 마을(토양건조 주거) · 18:20 석식 · 19:40 호텔(투루판)",
   "4일차 투루판 → 류위안 → 돈황 · 명사산·월아천 — 호텔 조식 · 08:20 고속철 투루판북 → 류위안남(약 3시간) · 12:30 중식 · 전용차량으로 돈황 이동(약 1시간 30분) · 16:00 명사산(鸣沙山) 낙타 트레킹 · 18:30 월아천(月牙泉) 석양 · 20:00 석식 양고기 요리 · 21:20 호텔(돈황)",
   "5일차 막고굴 · 돈황 — 호텔 조식 · 08:40 막고굴(莫高窟) 예약 입장 · 해설사 동행 8개 굴 · 12:30 중식 · 14:00 돈황박물관 · 15:40 사주시장(沙州夜市) · 18:00 석식 · 19:30 호텔",
   "6일차 돈황 → 란저우 — 호텔 조식 · 08:30 류위안남역 이동 · 고속철로 란저우서역(약 5시간) · 14:30 중식 란저우 우육면 · 15:40 황허 철교(중산교) · 16:40 황허 수차박물관 · 18:00 석식 · 19:30 호텔(란저우)",
   "7일차 란저우 → 서안 — 호텔 조식 · 08:40 고속철 란저우서 → 시안북(약 3시간 20분) · 12:40 중식 시안 향토식 · 14:00 대안탑(大雁塔)·대자은사 · 16:30 회족거리(回民街) · 18:20 석식 양러우파오모 · 20:00 호텔(서안)",
   "8일차 병마용 · 서안 성벽 — 호텔 조식 · 08:40 진시황병마용박물관(1~3호갱) · 12:20 중식 · 14:00 화청지(華清池) · 16:20 서안 성벽(永寧門) 자전거 · 18:00 석식 비앙비앙면 · 19:40 종루·고루 야경 · 21:00 호텔",
   "9일차 서안 → 인천 — 호텔 조식 · 09:30 체크아웃 · 10:40 시안 셴양공항 이동·수속 · 오후 인천 도착"
  ],
  "itEn": [
   "Day 1 Incheon → Urumqi — meet and check in at Incheon · afternoon departure (about 6 hours) · evening arrival at Urumqi Diwopu · private coach into the city · Xinjiang dinner (lamb skewers, laghman) · hotel",
   "Day 2 Tianchi · Urumqi — breakfast · 08:30 Tianchi (Heavenly Lake) national park · shuttle and boat between snow peaks and the lake · 12:40 local lunch · 14:30 International Grand Bazaar · 17:00 Xinjiang Regional Museum (mummies) · 18:40 dinner · 20:00 hotel",
   "Day 3 Urumqi → Turpan — breakfast · 08:10 high-speed rail to Turpan North (about 1 h) · morning at the Flaming Mountains · 11:40 Turpan lunch · 13:00 Gaochang ruins · 15:00 Grape Valley · 16:40 karez village · 18:20 dinner · 19:40 hotel in Turpan",
   "Day 4 Turpan → Liuyuan → Dunhuang · Mingsha · Crescent Lake — breakfast · 08:20 rail to Liuyuan South (about 3 h) · 12:30 lunch · private coach to Dunhuang (about 1 h 30 min) · 16:00 camels up the Mingsha dunes · 18:30 sunset at Crescent Lake · 20:00 lamb dinner · 21:20 hotel",
   "Day 5 Mogao Caves · Dunhuang — breakfast · 08:40 reserved entry to the Mogao Caves with a site guide, eight caves · 12:30 lunch · 14:00 Dunhuang Museum · 15:40 Shazhou night market · 18:00 dinner · 19:30 hotel",
   "Day 6 Dunhuang → Lanzhou — breakfast · 08:30 transfer to Liuyuan South · high-speed rail to Lanzhou West (about 5 h) · 14:30 Lanzhou beef noodles · 15:40 Zhongshan bridge over the Yellow River · 16:40 waterwheel museum · 18:00 dinner · 19:30 hotel",
   "Day 7 Lanzhou → Xi'an — breakfast · 08:40 rail to Xi'an North (about 3 h 20 min) · 12:40 Xi'an lunch · 14:00 Big Wild Goose Pagoda and Daci'en Temple · 16:30 Muslim Quarter · 18:20 yangrou paomo dinner · 20:00 hotel",
   "Day 8 Terracotta Army · city wall — breakfast · 08:40 Terracotta Army pits 1–3 · 12:20 lunch · 14:00 Huaqing Palace · 16:20 cycle the Ming city wall at Yongning Gate · 18:00 biangbiang noodles · 19:40 Bell and Drum towers at night · 21:00 hotel",
   "Day 9 Xi'an → Incheon — breakfast · 09:30 check out · 10:40 transfer to Xi'an Xianyang airport · afternoon arrival in Incheon"
  ],
  "inc": [
   "인천 ↔ 우루무치 / 서안 ↔ 인천 국제선 항공료 · 유류할증료 · 공항세 (편명·시각은 출발일 확정 시 안내)",
   "고속철 4구간 — 우루무치→투루판북 · 투루판북→류위안남 · 류위안남→란저우서 · 란저우서→시안북 (2등석 지정)",
   "호텔 8박 (2인 1실 트윈 · 조식 포함) — 우루무치 2박 · 투루판 1박 · 돈황 2박 · 란저우 1박 · 서안 2박",
   "1인 룸조인 가능 — 같은 성별 여행자와 2인실을 함께 사용, 룸조인이 어려우면 1인실(싱글차지)로 안내",
   "전담 인솔자 전 일정 동행 + 현지 가이드 · 전용차량 1대(공항·역 송영 포함)",
   "일정표 기재 식사 (조식 8 · 중식 7 · 석식 8) — 신장 양꼬치·라그만 · 투루판 향토식 · 돈황 양고기 · 란저우 우육면 · 시안 비앙비앙면",
   "관광지 입장료 — 천산천지(셔틀·유람선 포함) · 화염산 · 가오창고성 · 포도골 · 칸트 마을 · 명사산·월아천(낙타 포함) · 막고굴 · 황허 수차박물관 · 병마용 · 화청지 · 서안 성벽 자전거",
   "노쇼핑 · 노옵션 — 쇼핑센터·강제 옵션 없음, 현지 가이드·기사 팁 포함",
   "여행자보험 (국내 원 보험 기준) · 24시간 긴급 연락"
  ],
  "incEn": [
   "International flights Incheon–Urumqi and Xi'an–Incheon, fuel surcharge and airport taxes (flight numbers and times confirmed at booking)",
   "Four high-speed rail sectors — Urumqi–Turpan North · Turpan North–Liuyuan South · Liuyuan South–Lanzhou West · Lanzhou West–Xi'an North (reserved second class)",
   "Eight hotel nights in twin rooms with breakfast — 2 Urumqi, 1 Turpan, 2 Dunhuang, 1 Lanzhou, 2 Xi'an",
   "Single room share available — solo guests share a twin with a same-gender traveller, otherwise a single room with supplement",
   "A dedicated Korean-speaking tour leader throughout with a local guide, and one private vehicle including airport and station transfers",
   "Meals as listed (8 breakfasts, 7 lunches, 8 dinners) — Xinjiang lamb skewers and laghman, Turpan home cooking, Dunhuang lamb, Lanzhou beef noodles, Xi'an biangbiang noodles",
   "Admissions — Tianchi with shuttle and boat, Flaming Mountains, Gaochang, Grape Valley, karez village, Mingsha dunes and Crescent Lake with camel ride, Mogao Caves, Yellow River waterwheel museum, Terracotta Army, Huaqing Palace, city-wall bicycle",
   "No shopping stops and no optional-extras pressure; local guide and driver tips included",
   "Travel insurance (Korean policy basis) and a 24-hour emergency line"
  ],
  "exc": [
   "개인 경비 · 음료 · 주류",
   "1인 1실 사용 시 싱글차지",
   "자유시간 식사 · 쇼핑",
   "선택 관광 · 추가 입장료",
   "비자 발급 비용 (필요 시)",
   "천재지변 · 결항 · 열차 지연에 따른 추가 비용",
   "에스코트·가이드 개인 서비스 (별도 요청 시)"
  ],
  "excEn": [
   "Personal expenses, drinks and alcohol",
   "Single supplement for sole use of a room",
   "Meals during free time and shopping",
   "Optional tours and extra admissions",
   "Visa fees where required",
   "Additional costs from weather, cancelled flights or delayed trains",
   "Personal services from the escort or guide on request"
  ],
  "tags": [
   "#실크로드",
   "#막고굴",
   "#1인룸조인"
  ],
  "dep": {
   "ko": "매주 화요일 출발 · 최소 4명",
   "en": "Every Tuesday · from 4 travellers"
  },
  "city": {
   "ko": "서울·인천",
   "en": "Seoul · Incheon"
  },
  "tz": "Asia/Shanghai",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "leader",
   "roomshare"
  ],
  "guide": true
 },
 {
  "code": "MTA-OB-CNALL",
  "ko": "[중국 전국일주 12일] 베이징 · 서안 · 장가계 · 청두 · 상하이 5대 도시 그랜드 투어",
  "en": "[China Grand Tour 12 Days] Beijing · Xi'an · Zhangjiajie · Chengdu · Shanghai — five great cities",
  "zh": "[中国全境12天] 北京·西安·张家界·成都·上海 五大城市大巡游",
  "zhTw": "[中國全境12天] 北京·西安·張家界·成都·上海 五大城市大巡遊",
  "ja": "[中国周遊12日] 北京・西安・張家界・成都・上海 五大都市グランドツアー",
  "ru": "[Большое путешествие по Китаю, 12 дней] Пекин · Сиань · Чжанцзяцзе · Чэнду · Шанхай",
  "es": "[Gran vuelta por China 12 días] Pekín · Xi'an · Zhangjiajie · Chengdu · Shanghái",
  "vi": "[Vòng quanh Trung Quốc 12 ngày] Bắc Kinh · Tây An · Trương Gia Giới · Thành Đô · Thượng Hải",
  "th": "[ทัวร์จีนรอบประเทศ 12 วัน] ปักกิ่ง · ซีอาน · จางเจียเจี้ย · เฉิงตู · เซี่ยงไฮ้",
  "id": "[Keliling Tiongkok 12 Hari] Beijing · Xi'an · Zhangjiajie · Chengdu · Shanghai",
  "fr": "[Grand tour de Chine 12 jours] Pékin · Xi'an · Zhangjiajie · Chengdu · Shanghai",
  "ar": "[جولة الصين الكبرى 12 يوماً] بكين · شيان · تشانغجياتشيه · تشنغدو · شنغهاي",
  "hi": "[चीन की विशाल यात्रा 12 दिन] बीजिंग · शीआन · झांगजियाजी · चेंगदू · शंघाई",
  "region": "china",
  "subregion": "china_all",
  "style": [
   "family",
   "senior",
   "group"
  ],
  "days": 12,
  "nights": 11,
  "dur": "",
  "price": null,
  "photo": "images/china/cn21-a.webp",
  "badge": "전국일주 12일",
  "min": 4,
  "priv": true,
  "three": true,
  "sum": "베이징에서 황제의 성 자금성과 무톈위 만리장성으로 시작해, 고속철로 서안에 내려 병마용과 명나라 성벽을 봅니다. 국내선으로 장자제에 들어가 톈먼산 999계단과 위안자제의 돌기둥, 진볜시 계곡을 사흘에 걸쳐 걷고, 청두에서는 판다 번식기지와 두장옌 2,200년 관개 유적, 진리거리와 훠궈를 만납니다. 마지막 사흘은 상하이 — 와이탄의 야경과 예원, 푸둥의 상하이타워, 주자자오 수향 마을로 중국 여행의 마침표를 찍습니다. 11박 12일, 고속철 1구간과 국내선 3구간으로 잇고, 전 일정 4~5성급 호텔 2인 1실(1인 룸조인 가능), 전담 인솔자 동행, 5대 도시 핵심 유적 입장료와 지역 특식이 포함된 노쇼핑·노옵션 상품입니다.",
  "sumEn": "Beijing opens with the Forbidden City and the Mutianyu Great Wall, then a high-speed train drops to Xi'an for the Terracotta Army and the Ming city wall. Domestic flights reach Zhangjiajie, where three days cover the 999 steps of Tianmen Mountain, the sandstone pillars of Yuanjiajie and the Golden Whip Stream, and Chengdu brings the panda base, the 2,200-year-old Dujiangyan works, Jinli and hotpot. The last three days belong to Shanghai — the Bund at night, Yu Garden, the Shanghai Tower deck in Pudong and the water lanes of Zhujiajiao. Twelve days and eleven nights joined by one high-speed rail sector and three domestic flights, 4–5 star hotels in twin rooms with a single-room share option, a dedicated Korean-speaking tour leader, admissions across all five cities and regional speciality meals included — no shopping stops, no optional-extras pressure, no hidden cost.",
  "sumZh": "从北京的紫禁城与慕田峪长城开始，乘高铁南下西安看兵马俑与明代城墙。再乘国内航班进入张家界，用三天走天门山999级台阶、袁家界石柱与金鞭溪；成都则安排大熊猫繁育研究基地、两千两百年的都江堰、锦里与火锅。最后三天留给上海——外滩夜景、豫园、浦东上海中心观光厅与朱家角水乡，为这趟旅程收尾。12天11夜，以1段高铁与3段国内航班连接，全程4~5星酒店双人间（可单人拼房），专职领队全程同行，含五大城市主要门票与地方特色餐，无购物、无自费、无隐藏费用。",
  "sumJa": "北京の紫禁城と慕田峪長城から始め、高速鉄道で西安へ下り兵馬俑と明代の城壁を見ます。国内線で張家界に入り、天门山の999段、袁家界の石柱、金鞭渓を三日かけて歩き、成都ではパンダ繁殖研究基地、二千二百年の都江堰、錦里と火鍋を楽しみます。最後の三日は上海——外灘の夜景、豫園、浦東の上海中心展望台、朱家角の水郷で旅を締めくくります。12日間11泊、高速鉄道1区間と国内線3区間で結び、全程4〜5つ星ホテルの2名1室（1名での相部屋可）、専任添乗員が同行、五都市の主要入場料とご当地料理込み、買い物・オプション・追加費用なしのツアーです。",
  "sumRu": "Пекин открывается Запретным городом и Великой стеной на участке Мутяньюй, затем скоростной поезд спускается в Сиань к Терракотовой армии и стене династии Мин. Внутренние рейсы приводят в Чжанцзяцзе, где три дня уходят на 999 ступеней горы Тяньмэнь, песчаниковые столбы Юаньцзяцзе и ущелье Цзиньбяньси; в Чэнду — питомник панд, оросительная система Дуцзянъянь возрастом 2 200 лет, квартал Цзиньли и хого. Последние три дня — Шанхай: набережная Бунд ночью, сад Юйюань, смотровая площадка Шанхайской башни в Пудуне и водный город Чжуцзяцзяо. 12 дней и 11 ночей, один участок скоростной железной дороги и три внутренних перелёта, отели 4–5* в двухместных номерах (возможно подселение), сопровождающий гид, входные билеты в пяти городах и местная кухня включены; без магазинов и навязанных опций.",
  "it": [
   "1일차 인천 → 베이징 — 인천공항 집결 · 오후 인천 출발(약 2시간) · 베이징 서우두공항 도착 · 왕푸징·둥화먼 야경 · 석식 베이징 카오야 · 호텔",
   "2일차 자금성 · 천안문 · 경산 — 호텔 조식 · 08:30 천안문광장 · 09:20 자금성(고궁박물원) 3대전 · 12:30 중식 · 14:00 경산공원 전망 · 15:40 북해공원 · 18:00 석식 · 19:30 호텔",
   "3일차 무톈위 만리장성 · 명13릉 → 서안 — 호텔 조식 · 08:00 무톈위 만리장성(케이블카 왕복) · 12:30 중식 농가식 · 14:00 명13릉 정릉 · 16:30 베이징남역 · 17:20 고속철 베이징남 → 서안북(약 4시간 30분) · 22:10 호텔",
   "4일차 병마용 · 화청지 · 서안 성벽 — 호텔 조식 · 08:40 진시황병마용박물관 · 12:20 중식 · 14:00 화청지 · 16:20 성벽 자전거(영녕문) · 18:20 석식 양러우파오모 · 20:00 회족거리 야경 · 21:20 호텔",
   "5일차 서안 → 장자제 · 톈먼산 — 호텔 조식 · 08:20 셴양공항 이동 · 10:40 국내선 서안 → 장자제(약 2시간) · 13:30 중식 · 14:40 톈먼산 케이블카 7,455m · 16:20 톈먼동 999계단 · 19:00 석식 투자족 요리 · 20:20 호텔",
   "6일차 위안자제 · 톈쯔산 — 호텔 조식 · 08:40 백룡 엘리베이터 · 09:30 위안자제 아바타 봉우리 · 12:00 중식(공원 내) · 13:20 톈쯔산 케이블카 · 17:00 호텔 · 18:30 석식",
   "7일차 진볜시 · 바오펑호 → 청두 — 호텔 조식 · 09:00 진볜시 계곡 산책 · 11:40 중식 · 12:50 바오펑호 유람선 · 15:40 장자제 공항 · 18:20 국내선 장자제 → 청두(약 1시간 40분) · 20:30 호텔·늦은 저녁",
   "8일차 판다기지 · 진리 · 콴자이샹쯔 — 호텔 조식 · 08:20 판다 번식연구기지 · 11:40 우허사 · 12:50 중식 사천 반점 · 14:20 진리거리 · 16:30 콴자이샹쯔 · 18:40 석식 사천 훠궈 · 20:30 호텔",
   "9일차 두장옌 · 칭청산 → 상하이 — 호텔 조식 · 08:30 두장옌 관개 유적 · 11:50 중식 · 13:10 칭청산 케이블카·상청궁 · 17:00 청두 복귀 · 19:20 국내선 청두 → 상하이(약 3시간) · 23:00 호텔",
   "10일차 와이탄 · 예원 · 푸둥 — 호텔 조식 · 09:00 예원과 성황묘 · 12:20 중식 상하이 딤섬 · 14:00 난징루·인민광장 · 16:00 상하이타워 118층 전망대 · 18:30 석식 · 20:00 와이탄 야경·황푸강 유람선 · 21:40 호텔",
   "11일차 주자자오 수향 · 상하이 자유 — 호텔 조식 · 09:00 주자자오 수향 마을(보트) · 12:30 중식 수향 요리 · 15:00 상하이 복귀 · 16:30 신톈디 산책 · 18:30 석식 · 20:00 호텔",
   "12일차 상하이 → 인천 — 호텔 조식 · 09:30 체크아웃 · 10:40 푸둥공항 이동·수속 · 오후 인천 도착"
  ],
  "itEn": [
   "Day 1 Incheon → Beijing — meet at Incheon · afternoon departure (about 2 h) · Beijing Capital airport · Wangfujing and Donghuamen by night · Peking duck dinner · hotel",
   "Day 2 Forbidden City · Tiananmen · Jingshan — breakfast · 08:30 Tiananmen Square · 09:20 Forbidden City, the three great halls · 12:30 lunch · 14:00 Jingshan Park viewpoint · 15:40 Beihai Park · 18:00 dinner · 19:30 hotel",
   "Day 3 Mutianyu Great Wall · Ming tombs → Xi'an — breakfast · 08:00 Mutianyu wall with cable car both ways · 12:30 farmhouse lunch · 14:00 Dingling tomb · 16:30 Beijing South station · 17:20 high-speed rail to Xi'an North (about 4 h 30 min) · 22:10 hotel",
   "Day 4 Terracotta Army · Huaqing · city wall — breakfast · 08:40 Terracotta Army Museum · 12:20 lunch · 14:00 Huaqing Palace · 16:20 bicycle on the city wall at Yongning Gate · 18:20 yangrou paomo · 20:00 Muslim Quarter at night · 21:20 hotel",
   "Day 5 Xi'an → Zhangjiajie · Tianmen Mountain — breakfast · 08:20 transfer to Xianyang airport · 10:40 domestic flight to Zhangjiajie (about 2 h) · 13:30 lunch · 14:40 the 7,455 m Tianmen cable car · 16:20 the 999 steps to Tianmen Cave · 19:00 Tujia dinner · 20:20 hotel",
   "Day 6 Yuanjiajie · Tianzi Mountain — breakfast · 08:40 Bailong elevator · 09:30 the Avatar pillars of Yuanjiajie · 12:00 lunch in the park · 13:20 Tianzi Mountain cable car · 17:00 hotel · 18:30 dinner",
   "Day 7 Golden Whip Stream · Baofeng Lake → Chengdu — breakfast · 09:00 walk the Golden Whip Stream · 11:40 lunch · 12:50 boat on Baofeng Lake · 15:40 Zhangjiajie airport · 18:20 flight to Chengdu (about 1 h 40 min) · 20:30 hotel and late dinner",
   "Day 8 Panda base · Jinli · Kuanzhai — breakfast · 08:20 panda breeding base · 11:40 Wuhou Shrine · 12:50 Sichuan noodles · 14:20 Jinli street · 16:30 Kuanzhai Alley · 18:40 Sichuan hotpot · 20:30 hotel",
   "Day 9 Dujiangyan · Qingcheng → Shanghai — breakfast · 08:30 Dujiangyan irrigation works · 11:50 lunch · 13:10 Qingcheng cable car and Shangqing Palace · 17:00 back to Chengdu · 19:20 flight to Shanghai (about 3 h) · 23:00 hotel",
   "Day 10 The Bund · Yu Garden · Pudong — breakfast · 09:00 Yu Garden and Chenghuang Miao · 12:20 Shanghai dumplings · 14:00 Nanjing Road and People's Square · 16:00 Shanghai Tower, 118th floor · 18:30 dinner · 20:00 the Bund by night and a Huangpu cruise · 21:40 hotel",
   "Day 11 Zhujiajiao water town · free Shanghai — breakfast · 09:00 Zhujiajiao by boat · 12:30 water-town lunch · 15:00 back to Shanghai · 16:30 Xintiandi · 18:30 dinner · 20:00 hotel",
   "Day 12 Shanghai → Incheon — breakfast · 09:30 check out · 10:40 transfer to Pudong airport · afternoon arrival in Incheon"
  ],
  "inc": [
   "인천 ↔ 베이징 / 상하이 ↔ 인천 국제선 항공료 · 유류할증료 · 공항세 (편명·시각은 출발일 확정 시 안내)",
   "국내 이동 — 고속철 베이징남→서안북(2등석 지정) · 국내선 3구간(서안→장자제 · 장자제→청두 · 청두→상하이)",
   "호텔 11박 (2인 1실 트윈 · 조식 포함) — 베이징 2박 · 서안 2박 · 장자제 2박 · 청두 2박 · 상하이 3박",
   "1인 룸조인 가능 — 같은 성별 여행자와 2인실을 함께 사용, 룸조인이 어려우면 1인실(싱글차지)로 안내",
   "전담 인솔자 전 일정 동행 + 도시별 현지 가이드 · 전용차량(공항·역·공원 송영 포함)",
   "일정표 기재 식사 (조식 11 · 중식 10 · 석식 11) — 베이징 카오야 · 시안 비앙비앙면 · 장자제 투자족 요리 · 사천 훠궈 · 상하이 딤섬",
   "관광지 입장료 — 자금성 · 경산공원 · 북해공원 · 무톈위 만리장성(케이블카) · 정릉 · 병마용 · 화청지 · 성벽 자전거 · 톈먼산(케이블카·999계단) · 우링위안(백룡 엘리베이터·톈쯔산 케이블카) · 바오펑호 · 판다기지 · 우허사 · 두장옌 · 칭청산 · 예원 · 상하이타워 118층 · 주자자오 보트",
   "노쇼핑 · 노옵션 — 쇼핑센터·강제 옵션 없음, 현지 가이드·기사 팁 포함",
   "여행자보험 (국내 원 보험 기준) · 24시간 긴급 연락"
  ],
  "incEn": [
   "International flights Incheon–Beijing and Shanghai–Incheon, fuel surcharge and airport taxes (flight numbers and times confirmed at booking)",
   "Domestic sectors — high-speed rail Beijing South–Xi'an North (reserved second class) and three domestic flights: Xi'an–Zhangjiajie, Zhangjiajie–Chengdu, Chengdu–Shanghai",
   "Eleven hotel nights in twin rooms with breakfast — 2 Beijing, 2 Xi'an, 2 Zhangjiajie, 2 Chengdu, 3 Shanghai",
   "Single room share available — solo guests share a twin with a same-gender traveller, otherwise a single room with supplement",
   "A dedicated Korean-speaking tour leader throughout with local guides city by city, and private vehicles including airport, station and park transfers",
   "Meals as listed (11 breakfasts, 10 lunches, 11 dinners) — Peking duck, Xi'an biangbiang noodles, Tujia cooking in Zhangjiajie, Sichuan hotpot, Shanghai dumplings",
   "Admissions — Forbidden City, Jingshan, Beihai, Mutianyu wall with cable car, Dingling tomb, Terracotta Army, Huaqing, city-wall bicycle, Tianmen Mountain with cable car and the 999 steps, Wulingyuan with Bailong elevator and Tianzi cable car, Baofeng Lake, panda base, Wuhou Shrine, Dujiangyan, Qingcheng, Yu Garden, Shanghai Tower 118F, Zhujiajiao boat",
   "No shopping stops and no optional-extras pressure; local guide and driver tips included",
   "Travel insurance (Korean policy basis) and a 24-hour emergency line"
  ],
  "exc": [
   "개인 경비 · 음료 · 주류",
   "1인 1실 사용 시 싱글차지",
   "자유시간 식사 · 쇼핑",
   "선택 관광 · 추가 입장료",
   "비자 발급 비용 (필요 시)",
   "국내선 초과 수하물 요금",
   "천재지변 · 결항 · 열차 지연에 따른 추가 비용"
  ],
  "excEn": [
   "Personal expenses, drinks and alcohol",
   "Single supplement for sole use of a room",
   "Meals during free time and shopping",
   "Optional tours and extra admissions",
   "Visa fees where required",
   "Excess baggage on domestic flights",
   "Additional costs from weather, cancelled flights or delayed trains"
  ],
  "tags": [
   "#중국전국일주",
   "#5대도시",
   "#1인룸조인"
  ],
  "dep": {
   "ko": "매주 수요일 출발 · 최소 4명",
   "en": "Every Wednesday · from 4 travellers"
  },
  "city": {
   "ko": "서울·인천",
   "en": "Seoul · Incheon"
  },
  "tz": "Asia/Shanghai",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "leader",
   "roomshare"
  ],
  "guide": true
 },
 {
  "code": "MTA-OB-VNALL",
  "ko": "[베트남 종단 전국일주 8일] 하노이 · 하롱베이 · 다낭 · 호이안 · 달랏 · 호치민",
  "en": "[Vietnam North to South 8 Days] Hanoi · Halong Bay · Da Nang · Hoi An · Da Lat · Ho Chi Minh City",
  "zh": "[越南纵贯全境8天] 河内·下龙湾·岘港·会安·大叻·胡志明市",
  "zhTw": "[越南縱貫全境8天] 河內·下龍灣·峴港·會安·大叻·胡志明市",
  "ja": "[ベトナム縦断8日] ハノイ・ハロン湾・ダナン・ホイアン・ダラット・ホーチミン",
  "ru": "[Вьетнам с севера на юг, 8 дней] Ханой · бухта Халонг · Дананг · Хойан · Далат · Хошимин",
  "es": "[Vietnam de norte a sur 8 días] Hanói · bahía de Halong · Da Nang · Hoi An · Da Lat · Ciudad Ho Chi Minh",
  "vi": "[Xuyên Việt 8 ngày] Hà Nội · Vịnh Hạ Long · Đà Nẵng · Hội An · Đà Lạt · Sài Gòn",
  "th": "[เวียดนามเหนือจรดใต้ 8 วัน] ฮานอย · ฮาลองเบย์ · ดานัง · ฮอยอัน · ดาลัด · โฮจิมินห์",
  "id": "[Vietnam Utara–Selatan 8 Hari] Hanoi · Teluk Halong · Da Nang · Hoi An · Da Lat · Ho Chi Minh",
  "fr": "[Vietnam du nord au sud 8 jours] Hanoï · baie d'Halong · Da Nang · Hoi An · Da Lat · Hô Chi Minh-Ville",
  "ar": "[فيتنام من الشمال إلى الجنوب 8 أيام] هانوي · خليج ها لونغ · دا نانغ · هوي آن · دا لات · هو تشي منه",
  "hi": "[वियतनाम उत्तर से दक्षिण 8 दिन] हनोई · हा लोंग खाड़ी · दा नांग · होई एन · दा लात · हो ची मिन्ह",
  "region": "vietnam",
  "subregion": "vietnam_all",
  "style": [
   "family",
   "senior",
   "group"
  ],
  "days": 8,
  "nights": 6,
  "dur": "",
  "price": null,
  "photo": "images/overseas/vn04-a.webp",
  "badge": "종단 일주 8일",
  "min": 4,
  "priv": true,
  "three": true,
  "sum": "하노이 36거리에서 시작해 하롱베이의 석회암 섬 사이를 배로 지나고, 다낭과 호이안에서 등불 골목과 바나힐 황금다리를 봅니다. 안남 산맥을 넘어 달랏의 소나무 고원에 닿으면 쑤언흐엉호와 크레이지하우스, 프랑스식 저택이 이어지고, 마지막은 호치민 — 사이공강 야경과 꾸찌 터널, 벤탄시장 골목으로 베트남을 남단까지 종주합니다. 6박 8일, 국내선 3구간(하노이–다낭 · 다낭–달랏 · 달랏–호치민)으로 잇고, 4~5성급 호텔 2인 1실(1인 룸조인 가능), 하롱베이 크루즈 1박, 전담 인솔자 동행, 랜드마크 입장료와 지역 특식이 포함된 노쇼핑·노옵션 상품입니다. 귀국편은 호치민 심야 출발이라 마지막 날을 저녁까지 온전히 씁니다.",
  "sumEn": "Start in the thirty-six streets of Hanoi, cross Halong Bay by boat among limestone islands, then find lantern lanes in Hoi An and the Golden Bridge above Da Nang. Over the Annamite range, Da Lat brings the Xuan Huong lake, the Crazy House and French villas on a pine plateau, and Ho Chi Minh City closes the run south with the Saigon river at night, the Cu Chi tunnels and the alleys of Ben Thanh market. Eight days and six nights joined by three domestic flights (Hanoi–Da Nang, Da Nang–Da Lat, Da Lat–Ho Chi Minh), 4–5 star hotels in twin rooms with a single-room share option, one night aboard a Halong Bay cruise, a dedicated Korean-speaking tour leader, landmark admissions and regional speciality meals included — no shopping stops, no optional-extras pressure, no hidden cost. The return is a late-night departure from Ho Chi Minh City, so the last day is yours until evening.",
  "sumZh": "从河内三十六行街开始，乘船穿过下龙湾的石灰岩岛屿，在会安看灯笼小巷、在岘港走黄金桥。翻过安南山脉来到大叻的松林高原，春香湖、疯狂屋与法式别墅一路相连，最后在胡志明市以夜晚的西贡河、古芝地道与滨城市场收尾，纵贯越南南北。8天6夜，以3段国内航班连接（河内–岘港·岘港–大叻·大叻–胡志明），4~5星酒店双人间（可单人拼房），下龙湾游船住1晚，专职领队全程同行，含主要门票与地方特色餐，无购物、无自费、无隐藏费用。回程为胡志明深夜航班，最后一天可玩到晚上。",
  "sumJa": "ハノイの36通りから始め、ハロン湾の石灰岩の島々を船で抜け、ホイアンのランタンの路地とダナンのゴールデンブリッジへ。アンナン山脈を越えてダラットの松の高原に着くと、スアンフオン湖、クレイジーハウス、フランス風の別荘が続き、最後はホーチミン——サイゴン川の夜景、クチのトンネル、ベンタイン市場の路地でベトナム縦断を締めくくります。8日間6泊、国内線3区間（ハノイ–ダナン・ダナン–ダラット・ダラット–ホーチミン）で結び、4〜5つ星ホテルの2名1室（1名での相部屋可）、ハロン湾クルーズ1泊、専任添乗員が同行、主要入場料とご当地料理込み、買い物・オプション・追加費用なし。帰国便はホーチミン深夜発のため、最終日は夜まで使えます。",
  "sumRu": "Начинаем в тридцати шести улицах Ханоя, проходим на лодке между известняковыми островами бухты Халонг, затем фонарные переулки Хойана и Золотой мост над Данангом. Через хребет Чыонгшон маршрут выходит на сосновое плато Далата с озером Суанхыонг, «Сумасшедшим домом» и французскими виллами, а Хошимин завершает путь на юге: вечерняя река Сайгон, тоннели Кути и переулки рынка Бен-Тхань. 8 дней и 6 ночей, три внутренних перелёта (Ханой–Дананг, Дананг–Далат, Далат–Хошимин), отели 4–5* в двухместных номерах (возможно подселение), одна ночь на круизе в бухте Халонг, сопровождающий гид, входные билеты и местная кухня включены; без магазинов и навязанных опций. Обратный рейс ночной из Хошимина — последний день свободен до вечера.",
  "it": [
   "1일차 인천 → 하노이 — 인천공항 집결 · 오후 인천 출발(약 5시간) · 하노이 노이바이공항 도착 · 36거리·호안끼엠호수 야경 · 석식 쩌(베트남 전통 쌀국수) · 호텔",
   "2일차 하노이 → 하롱베이 — 호텔 조식 · 08:00 하롱베이 이동(약 2시간 30분) · 11:30 크루즈 승선·중식(해산물) · 14:00 석회암 섬 유람·동굴 · 17:30 선상 석식·야경 · 선박 1박",
   "3일차 하롱베이 → 다낭 · 호이안 — 선상 조식 · 07:30 카약·태극권 · 09:30 하선 → 하노이 공항(약 3시간) · 15:30 국내선 하노이 → 다낭(약 1시간 20분) · 17:30 호이안 이동 · 19:00 등불 골목·야시장 · 호텔(호이안)",
   "4일차 다낭 · 바나힐 — 호텔 조식 · 08:30 바나힐 케이블카·황금다리 · 12:00 중식(뷔페) · 14:30 오행산·응우옌 사원 · 16:40 미케 해변 · 18:30 석식(미꽝·반쎄오) · 호텔(다낭)",
   "5일차 다낭 → 달랏 — 호텔 조식 · 08:20 다낭공항 · 09:40 국내선 다낭 → 달랏(약 1시간 10분) · 11:30 중식 · 13:00 쑤언흐엉호수·크레이지하우스 · 15:40 다딴라 폭포 · 17:30 달랏 대성당·달랏 시장 · 19:00 석식 · 호텔(달랏)",
   "6일차 달랏 → 호치민 — 호텔 조식 · 08:40 랑비앙산 전망·티엔다오 사원 · 11:40 중식 · 13:30 달랏 리엔크엉공항 · 15:00 국내선 달랏 → 호치민(약 1시간) · 17:00 호치민 시내(노트르담·중앙우체국) · 19:00 석식 · 호텔(호치민)",
   "7일차 호치민 · 꾸찌 터널 — 호텔 조식 · 08:30 꾸찌 터널(약 1시간 30분) · 12:30 중식 · 14:30 통일궁·전쟁기념관 · 16:40 벤탄시장 · 18:30 석식(반쎄오·분짜) · 21:00 사이공강 야경 · 23:50 심야편 출발",
   "8일차 인천 도착 — 기내 1박 · 07:00 인천국제공항 도착 · 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Hanoi — meet at Incheon · afternoon departure (about 5 h) · Noi Bai airport · the 36 streets and Hoan Kiem lake by night · pho dinner · hotel",
   "Day 2 Hanoi → Halong Bay — breakfast · 08:00 drive to Halong (about 2 h 30 min) · 11:30 board the cruise, seafood lunch · 14:00 limestone islands and caves · 17:30 dinner and night on board",
   "Day 3 Halong → Da Nang · Hoi An — breakfast on board · 07:30 kayak and tai chi · 09:30 disembark and drive to Hanoi airport (about 3 h) · 15:30 flight Hanoi → Da Nang (about 1 h 20 min) · 17:30 transfer to Hoi An · 19:00 lantern lanes and night market · hotel in Hoi An",
   "Day 4 Da Nang · Ba Na Hills — breakfast · 08:30 Ba Na cable car and the Golden Bridge · 12:00 buffet lunch · 14:30 Marble Mountains and Linh Ung pagoda · 16:40 My Khe beach · 18:30 mi quang and banh xeo · hotel in Da Nang",
   "Day 5 Da Nang → Da Lat — breakfast · 08:20 Da Nang airport · 09:40 flight to Da Lat (about 1 h 10 min) · 11:30 lunch · 13:00 Xuan Huong lake and the Crazy House · 15:40 Datanla falls · 17:30 Da Lat cathedral and market · 19:00 dinner · hotel",
   "Day 6 Da Lat → Ho Chi Minh City — breakfast · 08:40 Lang Biang viewpoint and Thien Dao temple · 11:40 lunch · 13:30 Lien Khuong airport · 15:00 flight to Ho Chi Minh (about 1 h) · 17:00 Notre-Dame cathedral and the Central Post Office · 19:00 dinner · hotel",
   "Day 7 Ho Chi Minh City · Cu Chi — breakfast · 08:30 Cu Chi tunnels (about 1 h 30 min) · 12:30 lunch · 14:30 Reunification Palace and the War Remnants Museum · 16:40 Ben Thanh market · 18:30 dinner · 21:00 the Saigon river at night · 23:50 late-night flight",
   "Day 8 Arrive Incheon — overnight on board · 07:00 land at Incheon · tour ends"
  ],
  "inc": [
   "인천 ↔ 하노이 / 호치민 ↔ 인천 국제선 항공료 · 유류할증료 · 공항세 (편명·시각은 출발일 확정 시 안내)",
   "국내선 3구간 — 하노이→다낭 · 다낭→달랏 · 달랏→호치민 (위탁 수하물 20kg 포함)",
   "하롱베이 크루즈 1박 (2인 1실 · 전 식사 포함) + 호텔 5박 (2인 1실 트윈 · 조식 포함)",
   "1인 룸조인 가능 — 같은 성별 여행자와 2인실을 함께 사용, 룸조인이 어려우면 1인실(싱글차지)로 안내",
   "전담 인솔자 전 일정 동행 + 현지 가이드 · 전용차량(공항·호텔·관광지 송영 포함)",
   "일정표 기재 식사 (조식 6 · 중식 6 · 석식 7) — 하노이 쩌 · 하롱베이 해산물 · 호이안 미꽝·반쎄오 · 달랏 향토식 · 호치민 분짜",
   "관광지 입장료 — 하롱베이 크루즈(유람선·동굴·카약) · 바나힐 케이블카·황금다리 · 오행산 · 응우옌 사원 · 크레이지하우스 · 다딴라 폭포 · 꾸찌 터널 · 통일궁 · 전쟁기념관",
   "노쇼핑 · 노옵션 — 쇼핑센터·강제 옵션 없음, 현지 가이드·기사 팁 포함",
   "여행자보험 (국내 원 보험 기준) · 24시간 긴급 연락"
  ],
  "incEn": [
   "International flights Incheon–Hanoi and Ho Chi Minh–Incheon, fuel surcharge and airport taxes (flight numbers and times confirmed at booking)",
   "Three domestic flights — Hanoi–Da Nang, Da Nang–Da Lat, Da Lat–Ho Chi Minh, with 20 kg checked baggage",
   "One night aboard a Halong Bay cruise (twin cabin, all meals) and five hotel nights in twin rooms with breakfast",
   "Single room share available — solo guests share a twin with a same-gender traveller, otherwise a single room with supplement",
   "A dedicated Korean-speaking tour leader throughout with a local guide, and private vehicles including airport, hotel and sight transfers",
   "Meals as listed (6 breakfasts, 6 lunches, 7 dinners) — Hanoi pho, Halong seafood, Hoi An mi quang and banh xeo, Da Lat home cooking, Ho Chi Minh bun cha",
   "Admissions — Halong cruise with boat, cave and kayak, Ba Na cable car and Golden Bridge, Marble Mountains, Linh Ung pagoda, Crazy House, Datanla falls, Cu Chi tunnels, Reunification Palace, War Remnants Museum",
   "No shopping stops and no optional-extras pressure; local guide and driver tips included",
   "Travel insurance (Korean policy basis) and a 24-hour emergency line"
  ],
  "exc": [
   "개인 경비 · 음료 · 주류",
   "1인 1실 사용 시 싱글차지 · 크루즈 싱글 캐빈 차지",
   "자유시간 식사 · 쇼핑",
   "선택 관광 · 추가 입장료 (마사지 · 유람선 등)",
   "비자 발급 비용 (필요 시)",
   "국내선 초과 수하물 요금",
   "천재지변 · 결항 · 지연에 따른 추가 비용"
  ],
  "excEn": [
   "Personal expenses, drinks and alcohol",
   "Single supplement for hotel rooms and cruise cabins",
   "Meals during free time and shopping",
   "Optional tours and extra admissions (massage, cruises)",
   "Visa fees where required",
   "Excess baggage on domestic flights",
   "Additional costs from weather, cancelled flights or delays"
  ],
  "tags": [
   "#베트남종단",
   "#하롱베이1박",
   "#1인룸조인"
  ],
  "dep": {
   "ko": "매주 목요일 출발 · 최소 4명",
   "en": "Every Thursday · from 4 travellers"
  },
  "city": {
   "ko": "서울·인천",
   "en": "Seoul · Incheon"
  },
  "tz": "Asia/Ho_Chi_Minh",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "leader",
   "roomshare"
  ],
  "guide": true
 },
 {
  "code": "MTA-IB-KRALL",
  "ko": "[한국 전국일주 7일] 서울 · 강원(설악·강릉) · 경주 · 부산 · 여수 · 전주 · 제주 인바운드 그랜드 투어",
  "en": "[Korea Grand Tour 7 Days] Seoul · Gangwon (Seorak & Gangneung) · Gyeongju · Busan · Yeosu · Jeonju · Jeju — inbound",
  "zh": "[韩国全境7天] 首尔·江原（雪岳·江陵）·庆州·釜山·丽水·全州·济州 入境大巡游",
  "zhTw": "[韓國全境7天] 首爾·江原（雪嶽·江陵）·慶州·釜山·麗水·全州·濟州 入境大巡遊",
  "ja": "[韓国周遊7日] ソウル・江原（雪岳・江陵）・慶州・釜山・麗水・全州・済州 インバウンドグランドツアー",
  "ru": "[Большое путешествие по Корее, 7 дней] Сеул · Канвон (Сорак и Каннын) · Кёнджу · Пусан · Йосу · Чонджу · Чеджу",
  "es": "[Gran vuelta por Corea 7 días] Seúl · Gangwon (Seorak y Gangneung) · Gyeongju · Busan · Yeosu · Jeonju · Jeju",
  "vi": "[Vòng quanh Hàn Quốc 7 ngày] Seoul · Gangwon (Seorak & Gangneung) · Gyeongju · Busan · Yeosu · Jeonju · Jeju",
  "th": "[ทัวร์เกาหลีรอบประเทศ 7 วัน] โซล · คังวอน (ซอรัค·คังนึง) · คยองจู · ปูซาน · ยอซู · ชอนจู · เชจู",
  "id": "[Keliling Korea 7 Hari] Seoul · Gangwon (Seorak & Gangneung) · Gyeongju · Busan · Yeosu · Jeonju · Jeju",
  "fr": "[Grand tour de Corée 7 jours] Séoul · Gangwon (Seorak et Gangneung) · Gyeongju · Busan · Yeosu · Jeonju · Jeju",
  "ar": "[جولة كوريا الكبرى 7 أيام] سيول · كانغوون (سوراك وكانغنونغ) · غيونغجو · بوسان · يوسو · جيونجو · جيجو",
  "hi": "[कोरिया की विशाल यात्रा 7 दिन] सियोल · गांगवॉन (सोराक और गांगन्युंग) · ग्योंगजू · बुसान · योसु · जॉनजू · जेजू",
  "region": "inbound",
  "theme": "inbound",
  "style": [
   "family",
   "senior",
   "group"
  ],
  "days": 7,
  "nights": 6,
  "dur": "",
  "price": null,
  "photo": "images/dom-seoul-day.webp",
  "badge": "인바운드 전국일주",
  "min": 4,
  "priv": true,
  "three": true,
  "sum": "인천공항에서 시작해 서울의 경복궁과 북촌, 남산과 한강 야경으로 첫날을 열고, 설악산과 강릉 동해안을 지나 경주 불국사와 석굴암, 부산 해동용궁사와 감천문화마을, 여수 오동도와 향일암, 전주 한옥마을, 마지막은 제주 성산일출봉과 섭지코지까지 — 한국의 고궁·불교유산·해안·한옥·화산섬을 일주합니다. 6박 7일, 전 일정 4~5성급 호텔 2인 1실(1인 룸조인 가능), 전용차량과 다국어 가이드(영어·중국어·일본어·러시아어 중 선택), 지역 특식과 입장료가 포함된 노쇼핑·노옵션 상품입니다. 외래관광객 단체·기업 인센티브·VIP 맞춤 일정으로도 조정합니다.",
  "sumEn": "From Incheon airport the first day opens with Gyeongbokgung, Bukchon, Namsan and the Han River at night, then cross Seorak Mountain and the Gangneung coast to Gyeongju's Bulguksa and Seokguram, Busan's Haedong Yonggungsa and Gamcheon village, Yeosu's Odongdo and Hyangiram, the hanok lanes of Jeonju, and finish on Jeju with Seongsan Ilchulbong and Seopjikoji — palaces, Buddhist heritage, coastline, hanok villages and a volcanic island in one loop. Seven days and six nights, 4–5 star hotels in twin rooms with a single-room share option, a private vehicle and a multilingual guide (English, Chinese, Japanese or Russian), regional speciality meals and admissions included — no shopping stops, no optional-extras pressure. It also adapts to group, corporate incentive and VIP itineraries for foreign visitors.",
  "sumZh": "从仁川机场开始，第一天以首尔景福宫、北村、南山与汉江夜景开场，随后经雪岳山与江陵东海线，到庆州佛国寺与石窟庵、釜山海东龙宫寺与甘川文化村、丽水梧桐岛与向日庵、全州韩屋村，最后在济州城山日出峰与涉地可支收尾——古宫、佛教遗产、海岸、韩屋村与火山岛一次走完。7天6夜，全程4~5星酒店双人间（可单人拼房），专车与多语种导游（英语·中文·日语·俄语择一），含地方特色餐与门票，无购物、无自费。也可按外宾团体、企业奖励旅游与VIP行程调整。",
  "sumJa": "仁川空港から始まり、初日はソウルの景福宮、北村、南山と漢江の夜景。雪岳山と江陵の東海岸を経て、慶州の仏国寺と石窟庵、釜山の海東龍宮寺と甘川文化村、麗水の梧桐島と向日庵、全州の韓屋村、最後は済州の城山日出峰と涉地可支まで——古宮、仏教遺産、海岸、韓屋村、火山島を一周します。7日間6泊、全程4〜5つ星ホテルの2名1室（1名での相部屋可）、専用車と多言語ガイド（英語・中国語・日本語・ロシア語から選択）、ご当地料理と入場料込み、買い物・オプションなし。外国人団体・企業インセンティブ・VIP向けの調整も可能です。",
  "sumRu": "Из аэропорта Инчхон первый день открывают Кёнбоккун, Пукчхон, Намсан и ночная река Хан. Далее хребет Сорак и восточное побережье у Каннына, Пульгукса и Соккурам в Кёнджу, храм Хэдон Ёнгунса и деревня Камчхон в Пусане, остров Одондо и храм Хянирам в Йосу, ханок-переулки Чонджу и финал на Чеджу — Сонсан Ильчхульбон и Сопчикоджи: дворцы, буддийское наследие, море, ханоки и вулканический остров за одну поездку. 7 дней и 6 ночей, отели 4–5* в двухместных номерах (возможно подселение), частный транспорт и гид с иностранным языком (английский, китайский, японский или русский), местная кухня и входные билеты включены; без магазинов и навязанных опций. Программа адаптируется под группы, корпоративные инсентив-туры и VIP-запросы.",
  "it": [
   "1일차 인천공항 → 서울 — 공항 미팅 · 경복궁·국립고궁박물관 · 북촌 한옥마을 · 광장시장 점심 · 남산N서울타워 · 한강 유람선 야경 · 호텔",
   "2일차 서울 → 설악산 — 호텔 조식 · 남이섬(선택) · 설악산 신흥사·권금성 케이블카 · 속초 아바이마을 · 호텔(설악)",
   "3일차 설악 → 강릉 → 경주 — 호텔 조식 · 경포대·주문진 수산시장 · 동해안 7번 국도 · 경주 첨성대·동궁과 월지 야경 · 호텔(경주)",
   "4일차 경주 → 부산 — 호텔 조식 · 불국사·석굴암 · 교촌 한옥마을·황리단길 · 부산 이동 · 해운대·광안대교 야경 · 호텔(부산)",
   "5일차 부산 → 여수 — 호텔 조식 · 해동용궁사 · 감천문화마을 · 자갈치시장 점심 · 여수 이동 · 오동도·여수 밤바다 · 호텔(여수)",
   "6일차 여수 → 전주 → 제주 — 호텔 조식 · 향일암 · 전주 한옥마을·비빔밥 · 광주공항 · 제주 도착 · 동문시장 야시장 · 호텔(제주)",
   "7일차 제주 → 인천 — 호텔 조식 · 성산일출봉 · 섭지코지 · 제주공항 → 김포공항 · 인천공항 해산"
  ],
  "itEn": [
   "Day 1 Incheon airport → Seoul — airport meet · Gyeongbokgung and the National Palace Museum · Bukchon hanok village · Gwangjang market lunch · N Seoul Tower · Han River cruise at night · hotel",
   "Day 2 Seoul → Seorak Mountain — breakfast · Nami Island (optional) · Sinheungsa temple and the Gwongeumseong cable car · Abai village in Sokcho · hotel in Seorak",
   "Day 3 Seorak → Gangneung → Gyeongju — breakfast · Gyeongpo lake and Jumunjin fish market · Route 7 down the east coast · Cheomseongdae and Donggung palace at night · hotel in Gyeongju",
   "Day 4 Gyeongju → Busan — breakfast · Bulguksa and Seokguram · Gyochon hanok village and Hwangnidan-gil · drive to Busan · Haeundae and Gwangan bridge at night · hotel in Busan",
   "Day 5 Busan → Yeosu — breakfast · Haedong Yonggungsa · Gamcheon culture village · Jagalchi market lunch · drive to Yeosu · Odongdo and the night sea · hotel in Yeosu",
   "Day 6 Yeosu → Jeonju → Jeju — breakfast · Hyangiram · Jeonju hanok village and bibimbap · Gwangju airport · arrive Jeju · Dongmun night market · hotel in Jeju",
   "Day 7 Jeju → Incheon — breakfast · Seongsan Ilchulbong · Seopjikoji · Jeju airport to Gimpo · transfer to Incheon airport, tour ends"
  ],
  "inc": [
   "전용차량 1대 (7~15인승 · 기사 포함) · 공항·호텔·관광지 전 일정 송영",
   "다국어 가이드 전 일정 동행 — 영어·중국어·일본어·러시아어 중 선택 (그 외 언어는 상담)",
   "호텔 6박 (2인 1실 트윈 · 조식 포함) — 서울 1박 · 설악 1박 · 경주 1박 · 부산 1박 · 여수 1박 · 제주 1박",
   "1인 룸조인 가능 — 홀 고객은 같은 성별 여행자와 2인실을 함께 사용, 룸조인이 어려우면 1인실(싱글차지)로 안내",
   "일정표 기재 식사 (조식 6 · 중식 7 · 석식 6) — 광장시장 빈대떡 · 속초 오징어순대 · 경주 한정식 · 자갈치 회 · 전주 비빔밥 · 제주 흑돼지",
   "관광지 입장료 — 경복궁 · N서울타워 전망대 · 한강 유람선 · 신흥사·권금성 케이블카 · 경포대 · 첨성대·동궁과 월지 · 불국사 · 석굴암 · 해동용궁사 · 오동도 · 향일암 · 성산일출봉 · 섭지코지",
   "제주 구간 항공 — 광주 → 제주 · 제주 → 김포 (국내선, 위탁 수하물 15kg 포함)",
   "노쇼핑 · 노옵션 — 쇼핑센터·강제 옵션 없음, 가이드·기사 팁 포함",
   "여행자보험 (국내 원 보험 기준) · 24시간 긴급 연락 (한국어·영어)"
  ],
  "incEn": [
   "One private vehicle with driver (7–15 seats), all airport, hotel and sight transfers",
   "A multilingual guide throughout — English, Chinese, Japanese or Russian (other languages on request)",
   "Six hotel nights in twin rooms with breakfast — 1 Seoul, 1 Seorak, 1 Gyeongju, 1 Busan, 1 Yeosu, 1 Jeju",
   "Single room share available — solo guests share a twin with a same-gender traveller, otherwise a single room with supplement",
   "Meals as listed (6 breakfasts, 7 lunches, 6 dinners) — Gwangjang market bindaetteok, Sokcho squid sausage, Gyeongju hanjeongsik, Jagalchi raw fish, Jeonju bibimbap, Jeju black pork",
   "Admissions — Gyeongbokgung, N Seoul Tower observatory, Han River cruise, Sinheungsa and Gwongeumseong cable car, Gyeongpo, Cheomseongdae and Donggung palace, Bulguksa, Seokguram, Haedong Yonggungsa, Odongdo, Hyangiram, Seongsan Ilchulbong, Seopjikoji",
   "Jeju flights — Gwangju to Jeju and Jeju to Gimpo, domestic with 15 kg checked baggage",
   "No shopping stops and no optional-extras pressure; guide and driver tips included",
   "Travel insurance (Korean policy basis) and a 24-hour emergency line in Korean and English"
  ],
  "exc": [
   "국제선 항공료 · 비자 발급 비용",
   "개인 경비 · 음료 · 주류",
   "1인 1실 사용 시 싱글차지",
   "자유시간 식사 · 쇼핑",
   "선택 관광 · 추가 입장료 (남이섬·스키·온천 등)",
   "통역이 필요한 별도 언어 가이드 (상담)",
   "천재지변 · 결항 · 도로 통제에 따른 추가 비용"
  ],
  "excEn": [
   "International airfare and visa fees",
   "Personal expenses, drinks and alcohol",
   "Single supplement for sole use of a room",
   "Meals during free time and shopping",
   "Optional tours and extra admissions (Nami Island, skiing, hot springs)",
   "A guide in a language outside the listed four (on request)",
   "Additional costs from weather, cancelled flights or road closures"
  ],
  "tags": [
   "#인바운드",
   "#한국일주",
   "#다국어가이드"
  ],
  "dep": {
   "ko": "매주 월요일 출발 · 최소 4명 · 단체·VIP 맞춤 가능",
   "en": "Every Monday · from 4 guests · groups and VIP on request"
  },
  "city": {
   "ko": "인천공항",
   "en": "Incheon airport"
  },
  "tz": "Asia/Seoul",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "leader",
   "roomshare"
  ],
  "guide": true
 },
 {
  "code": "MTA-OB-WORLD",
  "ko": "[버킷리스트 세계일주 21일] 아시아 · 중동(두바이) · 유럽(파리·로마·스위스) · 미주(뉴욕·그랜드캐년) 4대륙 일주",
  "en": "[Bucket-list World Tour 21 Days] Asia · the Middle East (Dubai) · Europe (Paris, Rome, Switzerland) · the Americas (New York, Grand Canyon)",
  "zh": "[人生清单 环游世界21天] 亚洲 · 中东（迪拜）· 欧洲（巴黎·罗马·瑞士）· 美洲（纽约·大峡谷）四大洲环游",
  "zhTw": "[人生清單 環遊世界21天] 亞洲 · 中東（杜拜）· 歐洲（巴黎·羅馬·瑞士）· 美洲（紐約·大峽谷）四大洲環遊",
  "ja": "[バケットリスト世界一周21日] アジア・中東（ドバイ）・ヨーロッパ（パリ・ローマ・スイス）・米州（ニューヨーク・グランドキャニオン）4大陸周遊",
  "ru": "[Кругосветное путешествие мечты, 21 день] Азия · Ближний Восток (Дубай) · Европа (Париж, Рим, Швейцария) · Америка (Нью-Йорк, Гранд-Каньон)",
  "es": "[Vuelta al mundo 21 días] Asia · Oriente Medio (Dubái) · Europa (París, Roma, Suiza) · América (Nueva York, Gran Cañón)",
  "vi": "[Vòng quanh thế giới 21 ngày] Châu Á · Trung Đông (Dubai) · Châu Âu (Paris, Rome, Thụy Sĩ) · Châu Mỹ (New York, Grand Canyon)",
  "th": "[รอบโลก 21 วัน] เอเชีย · ตะวันออกกลาง (ดูไบ) · ยุโรป (ปารีส·โรม·สวิตเซอร์แลนด์) · อเมริกา (นิวยอร์ก·แกรนด์แคนยอน)",
  "id": "[Keliling Dunia 21 Hari] Asia · Timur Tengah (Dubai) · Eropa (Paris, Roma, Swiss) · Amerika (New York, Grand Canyon)",
  "fr": "[Tour du monde 21 jours] Asie · Moyen-Orient (Dubaï) · Europe (Paris, Rome, Suisse) · Amériques (New York, Grand Canyon)",
  "ar": "[رحلة حول العالم 21 يوماً] آسيا · الشرق الأوسط (دبي) · أوروبا (باريس، روما، سويسرا) · الأمريكتان (نيويورك، غراند كانيون)",
  "hi": "[विश्व यात्रा 21 दिन] एशिया · मध्य पूर्व (दुबई) · यूरोप (पेरिस, रोम, स्विट्ज़रलैंड) · अमेरिका (न्यूयॉर्क, ग्रैंड कैन्यन)",
  "region": "world",
  "subregion": "global",
  "style": [
   "senior",
   "group"
  ],
  "days": 21,
  "nights": 19,
  "dur": "",
  "price": null,
  "photo": "images/world/gl01-a.webp",
  "badge": "세계일주 21일",
  "min": 6,
  "priv": true,
  "three": true,
  "sum": "두바이에서 부르즈 할리파와 사막 사파리로 첫 사흘을 열고, 파리에서 루브르와 베르사유, 센강을 닷새에 나눠 봅니다. 로마에서는 콜로세움과 바티칸, 스위스에서는 융프라우요흐와 루체른 호수를 지나고, 대서양을 건너 뉴욕의 자유의 여신상과 브루클린 브리지, 센트럴파크를 걷습니다. 마지막은 라스베이거스에서 그랜드캐년, 로스앤젤레스에서 태평양 해변까지 — 4대륙을 한 번에 도는 19박 21일입니다. 전 일정 4~5성급 호텔 2인 1실(1인 룸조인 가능), 베테랑 인솔자 전 일정 동행, 구간 항공 8회, 랜드마크 입장료와 특식이 포함된 노쇼핑·노옵션 상품입니다.",
  "sumEn": "Dubai opens with the Burj Khalifa and a desert safari, then Paris takes five days over the Louvre, Versailles and the Seine. Rome brings the Colosseum and the Vatican, Switzerland the Jungfraujoch and Lake Lucerne, and across the Atlantic New York offers the Statue of Liberty, Brooklyn Bridge and Central Park. Las Vegas leads to the Grand Canyon and Los Angeles to the Pacific, closing a 19-night, 21-day loop across four continents. Throughout: 4–5 star hotels in twin rooms with a single-room share option, a veteran tour leader for the whole route, eight flights, landmark admissions and signature meals included — no shopping stops, no optional-extras pressure, no hidden cost.",
  "sumZh": "在迪拜以哈利法塔与沙漠冲沙开场，巴黎用五天分看卢浮宫、凡尔赛与塞纳河。罗马是斗兽场与梵蒂冈，瑞士是少女峰与琉森湖，跨过大西洋，纽约有自由女神像、布鲁克林大桥与中央公园。最后在拉斯维加斯前往大峡谷，在洛杉矶看太平洋海岸——19晚21天绕行四大洲。全程4~5星酒店双人间（可单人拼房），资深领队全程同行，含8段航班、地标门票与特色餐，无购物、无自费、无隐藏费用。",
  "sumJa": "ドバイでブルジュ・ハリファと砂漠サファリから始め、パリではルーヴル、ヴェルサイユ、セーヌ川を五日間に分けます。ローマはコロッセオとバチカン、スイスはユングフラウヨッホとルツェルン湖、大西洋を越えたニューヨークでは自由の女神、ブルックリン橋、セントラルパークを歩きます。最後はラスベガスからグランドキャニオン、ロサンゼルスで太平洋岸まで——4大陸を一度に巡る19泊21日。全程4〜5つ星ホテルの2名1室（1名での相部屋可）、ベテラン添乗員が全程同行、区間航空8回、主要入場料と名物料理込み、買い物・オプション・追加費用なしのツアーです。",
  "sumRu": "Дубай открывает маршрут Бурдж-Халифой и сафари в пустыне, затем Париж берёт пять дней на Лувр, Версаль и Сену. Рим даёт Колизей и Ватикан, Швейцария — Юнгфрауйох и Люцернское озеро, а за Атлантикой Нью-Йорк предлагает статую Свободы, Бруклинский мост и Центральный парк. Финал — Лас-Вегас с Гранд-Каньоном и Лос-Анджелес с берегом Тихого океана: 19 ночей и 21 день вокруг четырёх континентов. Отели 4–5* в двухместных номерах (возможно подселение), опытный сопровождающий на всём маршруте, восемь перелётов, входные билеты к главным достопримечательностям и фирменные блюда включены; без магазинов, навязанных опций и скрытых доплат.",
  "it": [
   "1일차 인천 → 두바이 — 인천공항 집결 · 09:30 인천 출발 · 14:30 두바이 도착 · 두바이몰·분수쇼 · 석식 · 호텔",
   "2일차 두바이 — 호텔 조식 · 부르즈 할리파 124층 · 두바이 프레임 · 오후 사막 사파리(4WD·낙타·BBQ) · 호텔",
   "3일차 두바이 → 파리 — 호텔 조식 · 오전 출발(약 7시간) · 파리 샤를드골 도착 · 센강변 산책 · 석식 프렌치 · 호텔",
   "4일차 파리 — 호텔 조식 · 루브르 박물관(모나리자·사모트라케) · 튈르리 정원 · 오르세 미술관 · 센강 유람선 · 호텔",
   "5일차 파리 — 베르사유 궁전과 정원(왕궁 아파트·거울의 방) · 오후 몽마르트르·사크레쾨르 · 에펠탑 야경 · 호텔",
   "6일차 파리 — 노트르담 대성당 외관 · 라탱지구 · 마레지구·퐁피두 · 자유시간 · 호텔",
   "7일차 파리 → 로마 — 호텔 조식 · 국내선 파리 → 로마(약 2시간) · 콜로세움·포로 로마노 · 트레비 분수 · 호텔",
   "8일차 로마 — 바티칸 박물관·시스티나 예배당 · 성베드로 대성당 · 산탄젤로성 · 호텔",
   "9일차 로마 — 판테온·나보나 광장 · 스페인 광장 · 자유시간(쇼핑) · 호텔",
   "10일차 로마 → 스위스 — 국내선 로마 → 취리히(약 1시간 40분) · 루체른 호수·카펠교·빈사의 사자상 · 호텔(루체른)",
   "11일차 스위스 — 융프라우요흐(3,454m) 톱 오브 유럽 · 아이거 북벽 조망 · 호텔(인터라켄)",
   "12일차 스위스 — 티틀리스 빙하 케이블카 · 루체른 복귀 · 라인 폭포 · 호텔(취리히)",
   "13일차 스위스 → 뉴욕 — 호텔 조식 · 취리히 출발(약 8시간) · 뉴욕 JFK 도착 · 타임스퀘어 야경 · 호텔",
   "14일차 뉴욕 — 자유의 여신상·엘리스섬 · 월스트리트·브루클린 브리지 · 911 메모리얼 · 호텔",
   "15일차 뉴욕 — 센트럴파크·메트로폴리탄 미술관 · 5번가·록펠러 센터 전망 · 브로드웨이(선택) · 호텔",
   "16일차 뉴욕 → 라스베이거스 — 국내선(약 5시간) · 라스베이거스 스트립·벨라지오 분수 · 호텔",
   "17일차 그랜드캐년 — 당일 버스 투어(사우스림·마더포인트) 또는 헬기(선택) · 라스베이거스 복귀 · 호텔",
   "18일차 라스베이거스 → 로스앤젤레스 — 국내선(약 1시간 20분) · 할리우드·그리피스 천문대 · 호텔(LA)",
   "19일차 로스앤젤레스 — 게티센터 · 산타모니카 해변·부두 · 쇼핑(선택) · 호텔",
   "20일차 LA → 인천 — 호텔 조식 · 자유시간 · 밤 로스앤젤레스 출발(약 13시간)",
   "21일차 인천 도착 — 오후 늦게 인천국제공항 도착 · 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Dubai — meet at Incheon · 09:30 departure · 14:30 arrive Dubai · Dubai Mall and the fountain show · dinner · hotel",
   "Day 2 Dubai — breakfast · Burj Khalifa 124th floor · Dubai Frame · afternoon desert safari with 4WD, camels and BBQ · hotel",
   "Day 3 Dubai → Paris — breakfast · morning departure (about 7 h) · arrive Paris CDG · walk the Seine · French dinner · hotel",
   "Day 4 Paris — breakfast · Louvre with the Mona Lisa and Samothrace · Tuileries · Orsay · Seine cruise · hotel",
   "Day 5 Paris — Versailles palace and gardens, Mirror Hall · afternoon Montmartre and Sacré-Cœur · Eiffel Tower at night · hotel",
   "Day 6 Paris — Notre-Dame exterior · Latin Quarter · Marais and Pompidou · free time · hotel",
   "Day 7 Paris → Rome — breakfast · flight to Rome (about 2 h) · Colosseum and the Forum · Trevi Fountain · hotel",
   "Day 8 Rome — Vatican Museums and the Sistine Chapel · St Peter's Basilica · Castel Sant'Angelo · hotel",
   "Day 9 Rome — Pantheon and Piazza Navona · Spanish Steps · free time for shopping · hotel",
   "Day 10 Rome → Switzerland — flight Rome → Zurich (about 1 h 40 min) · Lake Lucerne, Chapel Bridge and the Lion Monument · hotel in Lucerne",
   "Day 11 Switzerland — Jungfraujoch at 3,454 m, Top of Europe · the Eiger north face · hotel in Interlaken",
   "Day 12 Switzerland — Titlis glacier cable car · back to Lucerne · Rhine Falls · hotel in Zurich",
   "Day 13 Switzerland → New York — breakfast · Zurich departure (about 8 h) · arrive JFK · Times Square at night · hotel",
   "Day 14 New York — Statue of Liberty and Ellis Island · Wall Street and Brooklyn Bridge · 9/11 Memorial · hotel",
   "Day 15 New York — Central Park and the Metropolitan Museum · Fifth Avenue and Top of the Rock · Broadway optional · hotel",
   "Day 16 New York → Las Vegas — domestic flight (about 5 h) · the Strip and the Bellagio fountains · hotel",
   "Day 17 Grand Canyon — day tour by coach to the South Rim and Mather Point, or by helicopter · back to Las Vegas · hotel",
   "Day 18 Las Vegas → Los Angeles — flight (about 1 h 20 min) · Hollywood and Griffith Observatory · hotel in LA",
   "Day 19 Los Angeles — Getty Center · Santa Monica beach and pier · shopping optional · hotel",
   "Day 20 LA → Incheon — breakfast · free time · late-evening departure from Los Angeles (about 13 h)",
   "Day 21 Arrive Incheon — late-afternoon landing at Incheon, tour ends"
  ],
  "inc": [
   "인천 ↔ 두바이 / 두바이 ↔ 파리 / 로마 ↔ 취리히 / 취리히 ↔ 뉴욕 / 로스앤젤레스 ↔ 인천 국제선 5구간 + 파리→로마·뉴욕→라스베이거스·라스베이거스→LA 구간 항공 3회",
   "유류할증료 · 공항세 · 미국 ESTA 신청 대행 (발급 수수료 포함)",
   "호텔 19박 (2인 1실 트윈 · 조식 포함) — 두바이 2박 · 파리 4박 · 로마 3박 · 스위스 3박 · 뉴욕 3박 · 라스베이거스 2박 · LA 2박",
   "1인 룸조인 가능 — 같은 성별 여행자와 2인실을 함께 사용, 룸조인이 어려우면 1인실(싱글차지)로 안내",
   "베테랑 인솔자 전 일정 동행 + 도시별 현지 가이드 · 전용차량(공항·호텔·관광지 송영 포함)",
   "일정표 기재 식사 (조식 19 · 중식 20 · 석식 18) — 사막 BBQ · 프렌치 코스 · 로마 파스타 · 스위스 퐁뒤 · 뉴욕 스테이크 · 멕시칸",
   "관광지 입장료 — 부르즈 할리파 124층 · 사막 사파리 · 루브르 · 오르세 · 베르사유 · 센강 유람선 · 에펠탑 전망대 · 콜로세움·포로 로마노 · 바티칸 박물관·시스티나 · 성베드로 · 융프라우요흐 · 티틀리스 · 자유의 여신상·엘리스섬 · 메트로폴리탄 · 록펠러 전망 · 그랜드캐년 · 게티센터",
   "노쇼핑 · 노옵션 — 쇼핑센터·강제 옵션 없음, 가이드·기사 팁 포함",
   "여행자보험 (해외여행자보험 · 최대 3억 원 보장) · 24시간 긴급 연락"
  ],
  "incEn": [
   "International flights Incheon–Dubai, Dubai–Paris, Rome–Zurich, Zurich–New York and Los Angeles–Incheon, plus Paris–Rome, New York–Las Vegas and Las Vegas–LA",
   "Fuel surcharges, airport taxes and US ESTA application handling including the fee",
   "Nineteen hotel nights in twin rooms with breakfast — 2 Dubai, 4 Paris, 3 Rome, 3 Switzerland, 3 New York, 2 Las Vegas, 2 Los Angeles",
   "Single room share available — solo guests share a twin with a same-gender traveller, otherwise a single room with supplement",
   "A veteran tour leader for the whole route with local guides city by city, and private vehicles including airport, hotel and sight transfers",
   "Meals as listed (19 breakfasts, 20 lunches, 18 dinners) — desert BBQ, a French course, Roman pasta, Swiss fondue, a New York steak and Mexican",
   "Admissions — Burj Khalifa 124F, desert safari, Louvre, Orsay, Versailles, Seine cruise, Eiffel Tower deck, Colosseum and Forum, Vatican Museums and Sistine Chapel, St Peter's, Jungfraujoch, Titlis, Statue of Liberty and Ellis Island, Metropolitan Museum, Top of the Rock, Grand Canyon, Getty Center",
   "No shopping stops and no optional-extras pressure; guide and driver tips included",
   "Travel insurance (overseas policy, cover up to KRW 300 million) and a 24-hour emergency line"
  ],
  "exc": [
   "개인 경비 · 음료 · 주류",
   "1인 1실 사용 시 싱글차지",
   "자유시간 식사 · 쇼핑",
   "선택 관광 · 추가 입장료 (헬기 투어 · 브로드웨이 · 스키 등)",
   "여권 발급 비용 · ESTA 승인 후 변경 수수료",
   "국내선 초과 수하물 요금",
   "천재지변 · 결항 · 지연에 따른 추가 비용"
  ],
  "excEn": [
   "Personal expenses, drinks and alcohol",
   "Single supplement for sole use of a room",
   "Meals during free time and shopping",
   "Optional tours and extra admissions (helicopter, Broadway, skiing)",
   "Passport fees and ESTA change fees after approval",
   "Excess baggage on domestic flights",
   "Additional costs from weather, cancelled flights or delays"
  ],
  "tags": [
   "#세계일주",
   "#4대륙",
   "#1인룸조인"
  ],
  "dep": {
   "ko": "연 4회 출발 (3월 · 5월 · 9월 · 10월) · 최소 6명",
   "en": "Four departures a year (March, May, September, October) · from 6 travellers"
  },
  "city": {
   "ko": "서울·인천",
   "en": "Seoul · Incheon"
  },
  "tz": "",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "leader",
   "roomshare"
  ],
  "guide": true
 },
 {
  "code": "MTA-OB-JPALL",
  "ko": "[일본 전국일주 10일] 도쿄 · 하코네 · 교토 · 오사카 · 히로시마 · 미야지마 · 규슈(벳푸·후쿠오카) 혼슈·규슈 종단",
  "en": "[Japan Grand Tour 10 Days] Tokyo · Hakone · Kyoto · Osaka · Hiroshima · Miyajima · Kyushu (Beppu, Fukuoka)",
  "zh": "[日本全国一周10天] 东京·箱根·京都·大阪·广岛·宫岛·九州（别府·福冈）本州与九州纵贯",
  "zhTw": "[日本全國一週10天] 東京·箱根·京都·大阪·廣島·宮島·九州（別府·福岡）本州與九州縱貫",
  "ja": "[日本全国一周10日] 東京・箱根・京都・大阪・広島・宮島・九州（別府・福岡）本州と九州を縦断",
  "region": "japan",
  "subregion": "other",
  "style": [
   "senior",
   "group"
  ],
  "days": 10,
  "nights": 9,
  "dur": "",
  "price": null,
  "photo": "images/overseas/jp01-a.webp",
  "badge": "전국일주 10일",
  "min": 4,
  "priv": true,
  "three": true,
  "sum": "도쿄의 스카이트리와 시부야 스크램블에서 시작해, 하코네의 화산 계곡과 아시호수 유람선을 지나 신칸센으로 서쪽을 향합니다. 교토의 천년 사찰과 후시미 이나리의 도리이 터널, 나라의 대불, 오사카 도톤보리의 밤, 히메지성의 흰 성벽을 거쳐 히로시마 평화기념공원과 미야지마의 바다 위 도리이에 섭니다. 마지막은 규슈 — 유후인의 온천 골목과 벳푸의 지옥온천, 후쿠오카 하카타의 야타이 노점으로 혼슈와 규슈를 한 번에 잇는 9박 10일입니다. 전 일정 4~5성급 호텔 2인 1실(1인 룸조인 가능), 신칸센 지정석 5구간, 전담 인솔자 동행, 주요 입장료와 지역 특식이 포함된 노쇼핑·노옵션 상품입니다.",
  "sumEn": "From the Skytree and the Shibuya scramble in Tokyo, cross the volcanic valley of Hakone and a boat on Lake Ashi, then take the shinkansen west. Kyoto brings a thousand years of temples and the torii tunnels of Fushimi Inari, Nara its great Buddha, Osaka the neon of Dotonbori, Himeji its white keep, and Hiroshima the Peace Memorial Park and Miyajima’s torii standing in the sea. Kyushu closes the loop with the onsen lanes of Yufuin, the steaming jigoku of Beppu and the yatai stalls of Hakata. Nine nights and ten days, 4–5 star hotels in twin rooms with a single-room share option, five reserved shinkansen sectors, a dedicated Korean-speaking tour leader, admissions and regional speciality meals included — no shopping stops, no optional-extras pressure, no hidden cost.",
  "sumZh": "从东京晴空塔与涩谷十字路口出发，穿过箱根火山谷与芦之湖游船，再乘新干线一路向西。京都的千年寺院与伏见稻荷鸟居隧道、奈良大佛、大阪道顿堀的夜色、姬路城的白墙，直到广岛和平纪念公园与宫岛海上鸟居。最后是九州——汤布院的温泉小巷、别府的地狱温泉、博多的屋台夜市，把本州与九州连成一圈。9晚10天，全程4~5星酒店双人间（可单人拼房），新干线指定席5段，专职领队全程同行，含主要门票与地方特色餐，无购物、无自费。",
  "sumJa": "東京スカイツリーと渋谷スクランブルから始まり、箱根の火山谷と芦ノ湖の遊覧船を経て新幹線で西へ。京都の千年の寺と伏見稲荷の鳥居のトンネル、奈良の大仏、大阪道頓堀の夜、姫路城の白壁、広島の平和記念公園と宮島の海上鳥居へ。最後は九州——湯布院の温泉街、別府の地獄めぐり、博多の屋台で本州と九州を一周します。9泊10日、4〜5つ星ホテル2名1室（1名相部屋可）、新幹線指定席5区間、専任添乗員同行、主要入場料とご当地料理込み、買い物・オプションなし。",
  "it": [
   "1일차 인천 → 도쿄 · 아사쿠사의 첫 밤 — 인천국제공항 제1여객터미널 집결 · 단체 수속 · 인솔자 미팅 · 인천 출발 — 나리타까지 약 2시간 20분 (편명·시각은 확정 시 안내) · 나리타 도착 · 입국 수속 · 전용차량으로 시내 이동 · 아사쿠사 센소지 · 나카미세 상점가",
   "2일차 도쿄 하루 — 츠키지 · 메이지신궁 · 시부야 — 호텔 조식 · 츠키지 장외시장 아침 산책 · 타마고야키 · 황거 니주바시 · 와코 앞 광장 · 중식 덴푸라",
   "3일차 도쿄 → 하코네 · 화산 계곡과 호수 — 호텔 조식 · 체크아웃 (짐은 차량 수송) · 하코네 이동 — 약 100km / 2시간 · 오와쿠다니 로프웨이 · 검은 달걀 · 중식 하코네 소바",
   "4일차 하코네 → 교토 · 신칸센으로 천년 고도 — 료칸 조식 · 오다와라역 · 신칸센 히카리 지정석 · 교토역 도착 · 중식 · 후시미 이나리 대사 — 센본 도리이",
   "5일차 교토 — 금각사 · 아라시야마 · 기요미즈데라 — 호텔 조식 · 금각사 · 료안지 정원 · 아라시야마 대나무숲 · 덴류지 · 중식 유도후",
   "6일차 교토 → 나라 → 오사카 — 호텔 조식 · 나라 이동 — 도다이지 대불 · 사슴공원 · 중식 나라 향토식 · 오사카성 · 오사카 역사박물관",
   "7일차 오사카 → 히메지 → 히로시마 — 호텔 조식 · 체크아웃 · 신칸센 오사카 → 히메지 · 히메지성 천수각 · 고코엔 정원 · 중식 효고 향토식",
   "8일차 미야지마 → 후쿠오카 — 호텔 조식 · 미야지마 페리 · 이쓰쿠시마 신사 · 오토리이 · 중식 미야지마 아나고 덮밥 · 히로시마역 · 신칸센 → 고쿠라 → 하카타",
   "9일차 후쿠오카 → 유후인 · 벳푸 온천 — 호텔 조식 · 유후인 이동 — 유노츠보 거리 · 긴린코호수 · 중식 유후인 도리텐 · 벳푸 이동 · 지옥온천 순례(우미지고쿠·치노이케)",
   "10일차 벳푸 → 후쿠오카 공항 → 인천 — 호텔 조식 · 체크아웃 · 후쿠오카 이동 — 약 2시간 · 하카타역 · 캐널시티 자유시간 · 후쿠오카 공항 · 수속"
  ],
  "itEn": [
   "Day 1 Incheon → Tokyo · first night in Asakusa — Meet at Incheon Terminal 1, group check-in and briefing · Depart Incheon, about 2 h 20 min to Narita · Arrive Narita, immigration, private coach into the city · Senso-ji temple and Nakamise shopping street",
   "Day 2 Tokyo in a day — Tsukiji, Meiji shrine, Shibuya — Hotel breakfast · Tsukiji outer market stroll and tamagoyaki · Imperial Palace Nijubashi and the Wako crossing · Tempura lunch",
   "Day 3 Tokyo → Hakone · volcanic valley and lake — Breakfast and check-out, luggage by van · Drive to Hakone — about 100 km / 2 h · Owakudani ropeway and the black eggs · Hakone soba lunch",
   "Day 4 Hakone → Kyoto · shinkansen to the old capital — Ryokan breakfast · Odawara station, reserved Hikari seat · Arrive Kyoto station, lunch · Fushimi Inari and the thousand torii",
   "Day 5 Kyoto — Kinkaku-ji, Arashiyama, Kiyomizu-dera — Hotel breakfast · Kinkaku-ji and the Ryoan-ji garden · Arashiyama bamboo grove and Tenryu-ji · Yudofu lunch",
   "Day 6 Kyoto → Nara → Osaka — Hotel breakfast · To Nara — Todai-ji great Buddha and the deer park · Nara local lunch · Osaka Castle and the history museum",
   "Day 7 Osaka → Himeji → Hiroshima — Breakfast and check-out · Shinkansen Osaka to Himeji · Himeji Castle keep and Koko-en garden · Hyogo local lunch",
   "Day 8 Miyajima → Fukuoka — Hotel breakfast · Miyajima ferry, Itsukushima shrine and the great torii · Miyajima conger eel rice · Hiroshima to Hakata by shinkansen",
   "Day 9 Fukuoka → Yufuin · Beppu onsen — Hotel breakfast · To Yufuin — Yunotsubo street and Lake Kinrin · Yufuin toriten lunch · To Beppu — the jigoku hot springs circuit",
   "Day 10 Beppu → Fukuoka airport → Incheon — Breakfast and check-out · Drive to Fukuoka — about 2 h · Free time at Hakata station and Canal City · Fukuoka airport, check-in"
  ],
  "inc": [
   "인천 ↔ 도쿄(나리타) / 후쿠오카 ↔ 인천 국제선 항공료 · 유류할증료 · 공항세 (편명·시각은 출발일 확정 시 안내)",
   "신칸센 지정석 5구간 — 오다와라→교토 · 교토→오사카 · 오사카→히로시마 · 히로시마→고쿠라 · 고쿠라→하카타 (짐은 전용차량으로 별도 수송)",
   "호텔 8박 + 온천 료칸 1박 (2인 1실 트윈 · 조식 포함) — 도쿄 2박 · 하코네 1박 · 교토 2박 · 오사카 1박 · 히로시마 1박 · 벳푸 1박 · 후쿠오카 1박",
   "1인 룸조인 가능 — 같은 성별 여행자와 2인실을 함께 사용, 룸조인이 어려우면 1인실(싱글차지)로 안내",
   "전담 인솔자 전 일정 동행 + 현지 가이드 · 전용차량(공항·역·관광지 송영 포함)",
   "일정표 기재 식사 (조식 9 · 중식 10 · 석식 9) — 스시·덴푸라 · 하코네 소바 · 교토 가이세키 · 오사카 오코노미야키 · 히로시마 카키 · 벳푸 료칸 가이세키 · 하카타 라멘",
   "관광지 입장료 — 스카이트리 전망대 · 아사쿠사 센소지 · 하코네 로프웨이·유람선 · 후시미 이나리 · 기요미즈데라 · 금각사 · 나라 도다이지 · 오사카성 · 히메지성 · 히로시마 평화기념관 · 미야지마 페리·이쓰쿠시마 신사 · 유후인 · 벳푸 지옥온천",
   "노쇼핑 · 노옵션 — 쇼핑센터·강제 옵션 없음, 현지 가이드·기사 팁 포함",
   "여행자보험 (국내 원 보험 기준) · 24시간 긴급 연락"
  ],
  "incEn": [
   "International flights Incheon–Tokyo (Narita) and Fukuoka–Incheon, fuel surcharge and airport taxes (flight numbers and times confirmed at booking)",
   "Five reserved shinkansen sectors — Odawara–Kyoto, Kyoto–Osaka, Osaka–Hiroshima, Hiroshima–Kokura, Kokura–Hakata, with luggage forwarded by van",
   "Eight hotel nights plus one onsen ryokan night in twin rooms with breakfast — Tokyo 2, Hakone 1, Kyoto 2, Osaka 1, Hiroshima 1, Beppu 1, Fukuoka 1",
   "Single room share available — solo guests share a twin with a same-gender traveller, otherwise a single room with supplement",
   "A dedicated Korean-speaking tour leader throughout with a local guide and private vehicles for airport, station and sight transfers",
   "Meals as listed (9 breakfasts, 10 lunches, 9 dinners) — sushi and tempura, Hakone soba, Kyoto kaiseki, Osaka okonomiyaki, Hiroshima oysters, Beppu ryokan kaiseki, Hakata ramen",
   "Admissions — Skytree deck, Senso-ji, Hakone ropeway and lake boat, Fushimi Inari, Kiyomizu-dera, Kinkaku-ji, Todai-ji, Osaka Castle, Himeji Castle, Hiroshima Peace Museum, Miyajima ferry and Itsukushima shrine, Yufuin, Beppu jigoku",
   "No shopping stops and no optional-extras pressure; local guide and driver tips included",
   "Travel insurance (Korean policy basis) and a 24-hour emergency line"
  ],
  "exc": [
   "개인 경비 · 음료 · 주류",
   "1인 1실 사용 시 싱글차지 · 료칸 싱글 차지",
   "자유시간 식사 · 쇼핑",
   "선택 관광 · 추가 입장료 (디즈니리조트 · 유니버설스튜디오 등)",
   "일본 입국 관련 비자 (한국 여권은 무비자 90일)",
   "신칸센 초과 수하물 요금",
   "천재지변 · 결항 · 지진·태풍에 따른 추가 비용"
  ],
  "excEn": [
   "Personal expenses, drinks and alcohol",
   "Single supplement for hotels and the ryokan",
   "Meals during free time and shopping",
   "Optional tours and extra admissions (Disney Resort, Universal Studios)",
   "Visa where required (Korean passport holders travel visa-free for 90 days)",
   "Excess baggage on the shinkansen",
   "Additional costs from weather, cancelled flights, earthquakes or typhoons"
  ],
  "tags": [
   "#일본전국일주",
   "#신칸센종단",
   "#1인룸조인"
  ],
  "dep": {
   "ko": "매주 화요일 출발 · 최소 4명",
   "en": "Every Tuesday · from 4 travellers"
  },
  "city": {
   "ko": "서울·인천",
   "en": "Seoul · Incheon"
  },
  "tz": "Asia/Tokyo",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "leader",
   "roomshare"
  ],
  "guide": true
 },
 {
  "code": "MTA-OB-TWALL",
  "ko": "[대만 전국일주 7일] 타이베이 · 지우펀 · 화롄(타로코 협곡) · 가오슝 · 타이난 · 선일월담 섬 일주",
  "en": "[Taiwan Round-Island 7 Days] Taipei · Jiufen · Hualien (Taroko Gorge) · Kaohsiung · Tainan · Sun Moon Lake",
  "zh": "[台湾环岛7天] 台北·九份·花莲（太鲁阁峡谷）·高雄·台南·日月潭",
  "zhTw": "[台灣環島7天] 台北·九份·花蓮（太魯閣峽谷）·高雄·台南·日月潭",
  "ja": "[台湾環島7日] 台北・九份・花蓮（タロコ渓谷）・高雄・台南・日月潭",
  "region": "taiwan",
  "subregion": "other",
  "style": [
   "senior",
   "group"
  ],
  "days": 7,
  "nights": 6,
  "dur": "",
  "price": null,
  "photo": "images/outbound-taipei.webp",
  "badge": "전국일주 7일",
  "min": 4,
  "priv": true,
  "three": true,
  "sum": "타이베이 101과 스린 야시장에서 출발해 지우펀의 등불 계단, 스펀 천등, 예류 해안을 지나 동해안을 따라 화롄으로 내려갑니다. 타로코 협곡의 대리석 절벽과 연수다절, 치싱탄 해변을 본 뒤 남회선 열차로 남부 가오슝에 닿아 치진 섬과 러우허 야시장, 포어아트 특구를 걷습니다. 타이난의 옛 성과 안핑 고보, 중부 산간의 선일월담 호수를 돌고 고속철로 타이베이에 돌아와 고궁박물원으로 여정을 닫습니다. 6박 7일, 4~5성급 호텔 2인 1실(1인 룸조인 가능), 전용차량과 전담 인솔자, 타로코·선일월담 등 주요 입장료와 야시장 식사가 포함된 노쇼핑·노옵션 상품입니다.",
  "sumEn": "Start at Taipei 101 and the Shilin night market, then follow the lantern stairways of Jiufen, the sky lanterns of Shifen and the coast at Yehliu down the east coast to Hualien. The marble cliffs of Taroko Gorge, the shrine of Eternal Spring and Qixingtan beach lead to the South Link railway and southern Kaohsiung — Cijin island, the Liuhe night market and the Pier-2 art district. Tainan’s old fort and Anping houses, the lake at Sun Moon Lake and a high-speed train back to Taipei close the loop with the National Palace Museum. Six nights and seven days, 4–5 star hotels in twin rooms with a single-room share option, private vehicles and a dedicated tour leader, admissions and night-market meals included — no shopping stops, no optional extras.",
  "sumZh": "从台北101与士林夜市出发，走九份的灯笼阶梯、十分天灯与野柳海岸，沿东海岸南下花莲。太鲁阁峡谷的大理石峭壁、长春祠与七星潭海滩之后，搭南回线列车到南部高雄——旗津岛、六合夜市与驳二艺术特区。台南的旧城与安平古堡、中部山间的日月潭，再乘高铁回到台北，以故宫博物院收尾。6晚7天，4~5星酒店双人间（可单人拼房），专车与专职领队，含太鲁阁、日月潭等门票与夜市餐食，无购物、无自费。",
  "sumJa": "台北101と士林夜市から、九份のランタン階段、十分の天燈上げ、野柳海岸を経て東海岸を花蓮へ下ります。タロコ渓谷の大理石の崖と長春祠、七星潭ビーチのあと南回線で南部・高雄へ——旗津島、六合夜市、駁二芸術特区を歩きます。台南の旧城と安平古堡、中部山間の日月潭、高速鉄道で台北に戻り故宮博物院で締めくくります。6泊7日、4〜5つ星ホテル2名1室（1名相部屋可）、専用車と専任添乗員、タロコ・日月潭などの入場料と夜市の食事込み、買い物・オプションなし。",
  "it": [
   "1일차 인천 → 타이베이 · 101과 야시장 — 인천국제공항 집결 · 수속 · 인천 출발 — 타이베이 약 2시간 40분 · 타오위안 도착 · 전용차량으로 시내 · 중정기념당 · 타이베이101 전망대",
   "2일차 지우펀 · 스펀 · 예류 → 화롄 — 호텔 조식 · 예류 지질공원 — 여왕머리 바위 · 스펀 폭포 · 천등 날리기 · 중식 지우펀 향토식",
   "3일차 타로코 협곡 · 치싱탄 — 호텔 조식 · 타로코 협곡 입구 · 셔틀 · 연수다절 · 자추아이 절벽 · 중식 원주민 향토식",
   "4일차 화롄 → 남회선 열차 → 가오슝 — 호텔 조식 · 체크아웃 · 화롄역 · 남회선 열차(약 3시간 40분) · 가오슝역 도착 · 중식 탄자이면 · 치진 섬 페리 · 해안 자전거",
   "5일차 가오슝 · 타이난 · 선일월담 → 타이베이 — 호텔 조식 · 타이난 이동 — 안핑 고보 · 추이안 집 · 중식 관차이반 · 중부 산간으로 이동 — 선일월담",
   "6일차 타이베이 — 고궁박물원 · 서문 · 화시지 — 호텔 조식 · 국립고궁박물원 3층 전시 · 중식 · 스린 관저园区 산책 · 중정기념당 · 용산사",
   "7일차 타이베이 → 인천 — 호텔 조식 · 체크아웃 · 디화제 기념품 거리 · 자유시간 · 타오위안 공항 이동 · 수속 · 타이베이 출발 — 인천 약 2시간 30분"
  ],
  "itEn": [
   "Day 1 Incheon → Taipei · 101 and the night market — Meet at Incheon, check-in · Depart Incheon, about 2 h 40 min to Taipei · Arrive Taoyuan, private coach into the city · Chiang Kai-shek Memorial and the Taipei 101 deck",
   "Day 2 Jiufen · Shifen · Yehliu → Hualien — Hotel breakfast · Yehliu geopark and the Queen’s Head · Shifen waterfall and sky lanterns · Jiufen local lunch",
   "Day 3 Taroko Gorge · Qixingtan — Breakfast · Taroko gorge entrance and shuttle · Shrine of Eternal Spring and the Jhuilu cliffs · Indigenous-style lunch",
   "Day 4 Hualien → South Link train → Kaohsiung — Breakfast and check-out · Hualien station, South Link train (about 3 h 40 min) · Arrive Kaohsiung, danzai noodles · Cijin ferry and the island bike path",
   "Day 5 Kaohsiung · Tainan · Sun Moon Lake → Taipei — Breakfast · To Tainan — Anping Fort and Chihkan Tower · Guancai ban lunch · Inland to Sun Moon Lake",
   "Day 6 Taipei — National Palace Museum, Ximen, Huaxi — Breakfast · National Palace Museum, three floors of treasures · Lunch and a walk in the Shilin residence park · CKS Memorial Hall and Longshan temple",
   "Day 7 Taipei → Incheon — Breakfast and check-out · Dihua street for last gifts · To Taoyuan airport, check-in · Depart Taipei, about 2 h 30 min to Incheon"
  ],
  "inc": [
   "인천 ↔ 타이베이(타오위안) 국제선 항공료 · 유류할증료 · 공항세 (편명·시각은 출발일 확정 시 안내)",
   "대만 내 이동 — 전용차량 4일(타이베이·지우펀·화롄·타로코) + 남회선 열차(화롄→가오슝) + 고속철(가오슝→타이베이) 지정석",
   "호텔 6박 (2인 1실 트윈 · 조식 포함) — 타이베이 2박 · 화롄 1박 · 가오슝 2박 · 선일월담 0박(당일) · 타이베이 1박",
   "1인 룸조인 가능 — 같은 성별 여행자와 2인실을 함께 사용, 룸조인이 어려우면 1인실(싱글차지)로 안내",
   "전담 인솔자 전 일정 동행 + 현지 가이드 · 전용차량(공항·호텔·관광지 송영 포함)",
   "일정표 기재 식사 (조식 6 · 중식 7 · 석식 6) — 타이베이 우육면 · 지우펀 위안환 · 화롄 해산물 · 가오슝 탄자이면 · 타이난 관차이반 · 선일월담 샤오루",
   "관광지 입장료 — 타이베이101 전망대 · 국립고궁박물원 · 예류 지질공원 · 타로코 협곡(셔틀) · 치진 페리 · 안핑 고보 · 선일월담 유람선",
   "노쇼핑 · 노옵션 — 쇼핑센터·강제 옵션 없음, 가이드·기사 팁 포함",
   "여행자보험 (국내 원 보험 기준) · 24시간 긴급 연락"
  ],
  "incEn": [
   "International flights Incheon–Taipei (Taoyuan), fuel surcharge and airport taxes",
   "Ground transport — four days of private coach (Taipei, Jiufen, Hualien, Taroko), the South Link train Hualien–Kaohsiung and a reserved high-speed seat Kaohsiung–Taipei",
   "Six hotel nights in twin rooms with breakfast — Taipei 2, Hualien 1, Kaohsiung 2, Taipei 1",
   "Single room share available — solo guests share a twin with a same-gender traveller, otherwise a single room with supplement",
   "A dedicated Korean-speaking tour leader throughout with a local guide and private vehicles",
   "Meals as listed (6 breakfasts, 7 lunches, 6 dinners) — Taipei beef noodles, Jiufen taro balls, Hualien seafood, Kaohsiung danzai noodles, Tainan guancai ban, Sun Moon Lake tea eggs",
   "Admissions — Taipei 101 deck, National Palace Museum, Yehliu geopark, Taroko shuttle, Cijin ferry, Anping Fort, Sun Moon Lake boat",
   "No shopping stops and no optional-extras pressure; guide and driver tips included",
   "Travel insurance (Korean policy basis) and a 24-hour emergency line"
  ],
  "exc": [
   "개인 경비 · 음료 · 주류",
   "1인 1실 사용 시 싱글차지",
   "자유시간 식사 · 쇼핑",
   "선택 관광 · 추가 입장료 (온천 · 자전거 · 서핑)",
   "비자 발급 비용 (필요 시)",
   "초과 수하물 요금",
   "천재지변 · 태풍 · 결항에 따른 추가 비용"
  ],
  "excEn": [
   "Personal expenses, drinks and alcohol",
   "Single supplement",
   "Meals during free time and shopping",
   "Optional tours and extra admissions (hot springs, bikes, surfing)",
   "Visa fees where required",
   "Excess baggage",
   "Additional costs from weather, typhoons or cancelled flights"
  ],
  "tags": [
   "#대만일주",
   "#타로코협곡",
   "#1인룸조인"
  ],
  "dep": {
   "ko": "매주 월·목요일 출발 · 최소 4명",
   "en": "Mondays and Thursdays · from 4 travellers"
  },
  "city": {
   "ko": "서울·인천",
   "en": "Seoul · Incheon"
  },
  "tz": "Asia/Taipei",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "leader",
   "roomshare"
  ],
  "guide": true
 },
 {
  "code": "MTA-OB-THALL",
  "ko": "[태국 전국일주 8일] 방콕 · 아유타야 · 치앙마이 · 치앙라이 · 푸켓(피피섬) 북부·남부 종단",
  "en": "[Thailand Grand Tour 8 Days] Bangkok · Ayutthaya · Chiang Mai · Chiang Rai · Phuket (Phi Phi)",
  "zh": "[泰国全国一周8天] 曼谷·大城·清迈·清莱·普吉（皮皮岛）南北纵贯",
  "zhTw": "[泰國全國一週8天] 曼谷·大城·清邁·清萊·普吉（皮皮島）南北縱貫",
  "ja": "[タイ全国一周8日] バンコク・アユタヤ・チェンマイ・チェンライ・プーケット（ピピ島）南北縦断",
  "region": "thailand",
  "subregion": "thailand",
  "style": [
   "senior",
   "group"
  ],
  "days": 8,
  "nights": 7,
  "dur": "",
  "price": null,
  "photo": "images/outbound-bangkok.webp",
  "badge": "전국일주 8일",
  "min": 4,
  "priv": true,
  "three": true,
  "sum": "방콕의 왕궁과 왓포, 짜오프라야 강 유람선으로 시작해 아유타야의 붉은 폐사와 거대한 와불을 봅니다. 국내선으로 북부 치앙마이에 올라 도이수텝의 황금 사리탑과 올드시티 사원, 나이트 바자르를 지나고, 치앙라이에서는 하얀 백색사원과 청색사원, 골든트라이앵글을 하루에 돌아봅니다. 마지막은 남부 — 푸켓으로 비행해 피피섬의 라군과 팡아만 일출, 파통 해변으로 태국을 북에서 남으로 종주합니다. 7박 8일, 국내선 5구간, 4~5성급 호텔 2인 1실(1인 룸조인 가능), 전담 인솔자 동행, 랜드마크 입장료와 타이 특식이 포함된 노쇼핑·노옵션 상품입니다.",
  "sumEn": "Begin with the Grand Palace and Wat Pho in Bangkok and a boat on the Chao Phraya, then the red ruins and the great reclining Buddha of Ayutthaya. A domestic flight climbs to Chiang Mai for Doi Suthep’s gilded chedi, the old-city temples and the night bazaar, and Chiang Rai offers the White Temple, the Blue Temple and the Golden Triangle in one day. The south closes the run — fly to Phuket for the lagoons of Phi Phi, sunrise over Phang Nga Bay and Patong beach, crossing Thailand from north to south. Seven nights and eight days, five domestic flights, 4–5 star hotels in twin rooms with a single-room share option, a dedicated tour leader, admissions and Thai speciality meals included — no shopping stops, no optional extras.",
  "sumZh": "从曼谷大皇宫、卧佛寺与湄南河游船开始，看大城的红色遗址与巨大卧佛。乘国内航班北上清迈，双龙寺金色佛塔、古城寺庙与夜市一路相连；清莱一天之内看白庙、蓝庙与金三角。最后是南部——飞往普吉，皮皮岛泻湖、攀牙湾日出与芭东海滩，把泰国从北到南走一遍。7晚8天，国内航班5段，4~5星酒店双人间（可单人拼房），专职领队同行，含主要门票与泰式特色餐，无购物、无自费。",
  "sumJa": "バンコクの王宮とワット・ポー、チャオプラヤー川の遊覧船から始め、アユタヤの赤い遺跡と巨大な涅槃仏へ。国内線で北部チェンマイへ上がり、ドイステープの黄金仏塔、旧市街の寺、ナイトバザールを経て、チェンライでは白い寺と青い寺、ゴールデントライアングルを一日で巡ります。最後は南部——プーケットへ飛び、ピピ島のラグーンとパンガー湾の日の出、パトンビーチまで、タイを北から南へ縦断します。7泊8日、国内線5区間、4〜5つ星ホテル2名1室（1名相部屋可）、専任添乗員同行、主要入場料とタイ料理込み、買い物・オプションなし。",
  "it": [
   "1일차 인천 → 방콕 · 짜오프라야의 밤 — 인천국제공항 집결 · 수속 · 인천 출발 — 방콕 약 5시간 40분 · 수완나품 도착 · 전용차량으로 시내 · 짜오프라야 강 유람선 디너 크루즈",
   "2일차 방콕 왕궁 · 왓포 · 아유타야 — 호텔 조식 · 왕궁 에메랄드 사원 · 왓포 와불 · 중식 똠얌꿍 · 아유타야 이동 — 왓마하탓 · 와쩨와타나람",
   "3일차 방콕 → 치앙마이 · 도이수텝 — 호텔 조식 · 체크아웃 · 돈므앙 공항 · 국내선 방콕 → 치앙마이(약 1시간 20분) · 중식 카오소이 · 도이수텝 사원 · 황금 사리탑",
   "4일차 치앙라이 — 백색사원 · 청색사원 · 골든트라이앵글 — 호텔 조식 · 체크아웃 · 치앙라이 이동 — 약 3시간 · 백색사원(왓롱쿤) · 중식 · 청색사원(왓롱수어텐) · 흑색박물관",
   "5일차 치앙라이 → 치앙마이 · 자유 오후 — 호텔 조식 · 치앙마이로 이동 — 약 3시간 · 중식 · 호텔 체크인 · 님만해민 카페 거리 · 마사지(선택)",
   "6일차 치앙마이 → 푸켓 · 파통 해변 — 호텔 조식 · 체크아웃 · 치앙마이 공항 · 국내선 치앙마이 → 푸켓(약 2시간) · 중식 · 호텔 체크인 · 파통 해변 · 자유시간",
   "7일차 피피섬 · 팡아만 스피드보트 — 호텔 조식 · 마리나 이동 · 스피드보트 승선 — 피피 레이·마야베이 · 피피돈 · 중식 뷔페 · 팡아만 · 코끼리섬 스노클링",
   "8일차 푸켓 → 인천 — 호텔 조식 · 체크아웃 · 푸켓 국제공항 · 수속 · 푸켓 출발 — 인천 약 6시간 · 인천국제공항 도착 · 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Bangkok · the Chao Phraya by night — Meet at Incheon, check-in · Depart Incheon, about 5 h 40 min to Bangkok · Arrive Suvarnabhumi, private coach into the city · Chao Phraya dinner cruise",
   "Day 2 Grand Palace, Wat Pho and Ayutthaya — Hotel breakfast · Grand Palace, Emerald Buddha and Wat Pho · Tom yum lunch · To Ayutthaya — Wat Mahathat and Wat Chaiwatthanaram",
   "Day 3 Bangkok → Chiang Mai · Doi Suthep — Breakfast and check-out · Don Mueang airport, flight to Chiang Mai (about 1 h 20 min) · Khao soi lunch · Doi Suthep temple and its gilded chedi",
   "Day 4 Chiang Rai — White Temple, Blue Temple, Golden Triangle — Breakfast and check-out · Drive to Chiang Rai — about 3 h · White Temple (Wat Rong Khun) and lunch · Blue Temple (Wat Rong Suea Ten) and the Black House",
   "Day 5 Chiang Rai → Chiang Mai · free afternoon — Breakfast · Drive back to Chiang Mai — about 3 h · Lunch and hotel check-in · Nimmanhaemin café street, optional massage",
   "Day 6 Chiang Mai → Phuket · Patong beach — Breakfast and check-out · Chiang Mai airport, flight to Phuket (about 2 h) · Lunch and hotel check-in · Patong beach, free time",
   "Day 7 Phi Phi islands and Phang Nga Bay — Breakfast and transfer to the marina · Speedboat to Phi Phi Leh and Maya Bay · Phi Phi Don and a buffet lunch · Phang Nga Bay and snorkelling off Koh Khai",
   "Day 8 Phuket → Incheon — Breakfast and check-out · Phuket airport, check-in · Depart Phuket, about 6 h to Incheon · Arrive Incheon, tour ends"
  ],
  "inc": [
   "인천 ↔ 방콕 / 푸켓 ↔ 인천 국제선 항공료 · 유류할증료 · 공항세 (편명·시각은 출발일 확정 시 안내)",
   "국내선 2구간 — 방콕→치앙마이 · 치앙마이→푸켓 (위탁 수하물 20kg 포함)",
   "호텔 7박 (2인 1실 트윈 · 조식 포함) — 방콕 2박 · 치앙마이 2박 · 치앙라이 1박 · 푸켓 2박",
   "1인 룸조인 가능 — 같은 성별 여행자와 2인실을 함께 사용, 룸조인이 어려우면 1인실(싱글차지)로 안내",
   "전담 인솔자 전 일정 동행 + 현지 가이드 · 전용차량(공항·호텔·관광지 송영 포함)",
   "일정표 기재 식사 (조식 7 · 중식 8 · 석식 7) — 방콕 팟타이 · 아유타야 똠얌꿍 · 치앙마이 카오소이 · 치앙라이 북부식 · 푸켓 해산물",
   "관광지 입장료 — 방콕 왕궁·왓포·왓아룬 · 짜오프라야 유람선 · 아유타야 유적 · 도이수텝 · 백색사원 · 청색사원 · 골든트라이앵글 · 피피섬 스피드보트·국립공원 입장료",
   "노쇼핑 · 노옵션 — 쇼핑센터·강제 옵션 없음, 가이드·기사 팁 포함",
   "여행자보험 (국내 원 보험 기준) · 24시간 긴급 연락"
  ],
  "incEn": [
   "International flights Incheon–Bangkok and Phuket–Incheon, fuel surcharge and airport taxes",
   "Two domestic flights — Bangkok–Chiang Mai and Chiang Mai–Phuket, with 20 kg checked baggage",
   "Seven hotel nights in twin rooms with breakfast — Bangkok 2, Chiang Mai 2, Chiang Rai 1, Phuket 2",
   "Single room share available — solo guests share a twin with a same-gender traveller, otherwise a single room with supplement",
   "A dedicated Korean-speaking tour leader throughout with a local guide and private vehicles",
   "Meals as listed (7 breakfasts, 8 lunches, 7 dinners) — Bangkok pad thai, Ayutthaya tom yum, Chiang Mai khao soi, northern dishes in Chiang Rai, Phuket seafood",
   "Admissions — Grand Palace, Wat Pho, Wat Arun, Chao Phraya cruise, Ayutthaya ruins, Doi Suthep, White Temple, Blue Temple, Golden Triangle, Phi Phi speedboat and national park fees",
   "No shopping stops and no optional-extras pressure; guide and driver tips included",
   "Travel insurance (Korean policy basis) and a 24-hour emergency line"
  ],
  "exc": [
   "개인 경비 · 음료 · 주류",
   "1인 1실 사용 시 싱글차지",
   "자유시간 식사 · 쇼핑",
   "선택 관광 · 추가 입장료 (마사지 · 쇼 · 스쿠버다이빙)",
   "태국 입국 비자 (한국 여권은 무비자 90일)",
   "국내선 초과 수하물 요금",
   "천재지변 · 태풍 · 결항에 따른 추가 비용"
  ],
  "excEn": [
   "Personal expenses, drinks and alcohol",
   "Single supplement",
   "Meals during free time and shopping",
   "Optional tours and extra admissions (massage, shows, scuba)",
   "Visa where required (Korean passport holders travel visa-free for 90 days)",
   "Excess baggage on domestic flights",
   "Additional costs from weather, typhoons or cancelled flights"
  ],
  "tags": [
   "#태국종단",
   "#치앙마이",
   "#피피섬"
  ],
  "dep": {
   "ko": "매주 수·토요일 출발 · 최소 4명",
   "en": "Wednesdays and Saturdays · from 4 travellers"
  },
  "city": {
   "ko": "서울·인천",
   "en": "Seoul · Incheon"
  },
  "tz": "Asia/Bangkok",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "leader",
   "roomshare"
  ],
  "guide": true
 },
 {
  "code": "MTA-OB-PHALL",
  "ko": "[필리핀 전국일주 8일] 마닐라 · 보홀(초콜릿힐) · 세부 · 팔라완 엘니도 섬 종단",
  "en": "[Philippines Island Grand Tour 8 Days] Manila · Bohol (Chocolate Hills) · Cebu · El Nido, Palawan",
  "zh": "[菲律宾全国一周8天] 马尼拉·薄荷岛（巧克力山）·宿务·巴拉望爱妮岛",
  "zhTw": "[菲律賓全國一週8天] 馬尼拉·薄荷島（巧克力山）·宿霧·巴拉望愛妮島",
  "ja": "[フィリピン全国一周8日] マニラ・ボホール（チョコレートヒル）・セブ・パラワン島エルニド",
  "region": "philippines",
  "subregion": "philippines",
  "style": [
   "senior",
   "group"
  ],
  "days": 8,
  "nights": 7,
  "dur": "",
  "price": null,
  "photo": "images/overseas/ph01-a.webp",
  "badge": "전국일주 8일",
  "min": 4,
  "priv": true,
  "three": true,
  "sum": "마닐라 인트라무로스의 스페인 성곽과 산티아고 요새에서 시작해, 국내선으로 보홀에 내려 초콜릿힐 전망대와 세계 최소 원숭이 안경원숭이 보호구역, 로복강 유람선을 만납니다. 발리카삭 섬의 바다를 지나 페리로 세부에 닿아 마젤란 십자가와 산토니뇨 성당, 오슬롭 고래상어(선택)를 거치고, 마지막 사흘은 팔라완 엘니도 — 라군과 석회암 절벽, 시크릿 비치를 배로 잇는 아일랜드 호핑입니다. 7박 8일, 국내선 3구간과 페리 1구간, 4성급 리조트 2인 1실(1인 룸조인 가능), 전담 인솔자 동행, 호핑 투어와 입장료, 필리핀 특식이 포함된 노쇼핑·노옵션 상품입니다.",
  "sumEn": "Begin inside the Spanish walls of Intramuros and Fort Santiago in Manila, then fly to Bohol for the Chocolate Hills viewpoint, the tarsier sanctuary and a Loboc river cruise. Cross to Balicasag for the reefs, take the ferry to Cebu for Magellan’s Cross, the Santo Nino basilica and optional whale sharks at Oslob, and spend the last three days in El Nido, Palawan — lagoons, limestone cliffs and hidden beaches joined by boat. Seven nights and eight days, three domestic flights and one ferry, 4-star resorts in twin rooms with a single-room share option, a dedicated tour leader, island-hopping tours, admissions and Filipino speciality meals included — no shopping stops, no optional extras.",
  "sumZh": "从马尼拉王城区的西班牙城墙与圣地亚哥堡出发，乘国内航班到薄荷岛，看巧克力山观景台、眼镜猴保护区与罗博河游船。经巴里卡萨岛的海域，坐渡轮到宿务，看麦哲伦十字架与圣婴圣殿，可加选奥斯洛布鲸鲨；最后三天在巴拉望爱妮岛——泻湖、石灰岩峭壁与秘密海滩以船相连。7晚8天，国内航班3段与渡轮1段，4星度假村双人间（可单人拼房），专职领队，含跳岛游与门票、菲律宾特色餐，无购物、无自费。",
  "sumJa": "マニラのイントラムロスとサンティアゴ要塞から始め、国内線でボホールへ。チョコレートヒルの展望台、ターシャ保護区、ロボック川の遊覧船へ。バリカサグ島の海を経てフェリーでセブへ、マゼランクロスとサントニーニョ聖堂、オプションでオスロブのジンベエザメ。最後の三日はパラワン島エルニド——ラグーンと石灰岩の崖、シークレットビーチを船で巡るアイランドホッピングです。7泊8日、国内線3区間とフェリー1区間、4つ星リゾート2名1室（1名相部屋可）、専任添乗員、ホッピングツアーと入場料、フィリピン料理込み。",
  "it": [
   "1일차 인천 → 마닐라 · 성곽 도시의 밤 — 인천국제공항 집결 · 수속 · 인천 출발 — 마닐라 약 4시간 · 니노이아키노 도착 · 전용차량 · 인트라무로스 · 산티아고 요새",
   "2일차 마닐라 → 보홀 · 초콜릿힐 — 호텔 조식 · 체크아웃 · 국내선 마닐라 → 보홀(약 1시간 20분) · 타그빌라란 도착 · 중식 · 초콜릿힐 전망대 · 안경원숭이 보호구역",
   "3일차 발리카삭 호핑 · 팡라오 해변 — 리조트 조식 · 발리카삭 섬 호핑 — 스노클링·거북이 포인트 · 중식 선상·섬 식사 · 버진 아일랜드 모래톱",
   "4일차 보홀 → 페리 → 세부 — 리조트 조식 · 체크아웃 · 타그빌라란 항 · 페리 세부(약 2시간) · 세부항 도착 · 중식 렌쏘 · 마젤란 십자가 · 산토니뇨 성당 · 산페드로 요새",
   "5일차 세부 — 오슬롭 · 시내 — 호텔 조식 · 출발 · 오슬롭 고래상어 스노클링(선택) · 투말록 폭포 · 중식 · 세부 시내 귀환 · 마사지(선택)",
   "6일차 세부 → 엘니도 — 호텔 조식 · 체크아웃 · 막탄 공항 · 국내선 세부 → 푸에르토프린세사(약 1시간 20분) · 중식 · 엘니도로 이동(약 5시간) · 엘니도 타운 체크인 · 해변 산책",
   "7일차 엘니도 A/C 코스 호핑 — 리조트 조식 · 호핑 출항 — 비글 라군 · 빅 라군 · 시크릿 비치 · 심리즈 섬 중식 · 7 코만도 비치 · 스노클링",
   "8일차 엘니도 → 마닐라 → 인천 — 리조트 조식 · 체크아웃 · 엘니도 공항 · 국내선 마닐라(약 1시간 20분) · 마닐라 경유 · 수속 · 마닐라 출발 — 인천 약 4시간"
  ],
  "itEn": [
   "Day 1 Incheon → Manila · the walled city — Meet at Incheon, check-in · Depart Incheon, about 4 h to Manila · Arrive NAIA, private van · Intramuros and Fort Santiago",
   "Day 2 Manila → Bohol · the Chocolate Hills — Breakfast and check-out · Flight Manila to Bohol (about 1 h 20 min) · Arrive Tagbilaran, lunch · Chocolate Hills viewpoint and the tarsier sanctuary",
   "Day 3 Balicasag hopping · Panglao beach — Resort breakfast · Balicasag hopping — snorkelling and turtle point · Lunch on the boat and island · The Virgin Island sandbar",
   "Day 4 Bohol → ferry → Cebu — Breakfast and check-out · Tagbilaran port, ferry to Cebu (about 2 h) · Arrive Cebu port, lechon lunch · Magellan’s Cross, Santo Nino basilica and Fort San Pedro",
   "Day 5 Cebu — Oslob and the city — Breakfast and early start · Oslob whale sharks (optional) and Tumalog falls · Lunch · Return to Cebu city, optional massage",
   "Day 6 Cebu → El Nido — Breakfast and check-out · Mactan airport, flight to Puerto Princesa (about 1 h 20 min) · Lunch and the drive to El Nido (about 5 h) · El Nido town check-in and a beach walk",
   "Day 7 El Nido tour A and C — Resort breakfast · Set off — Big and Small Lagoons · Secret Beach and lunch at Shimizu island · Seven Commandos beach and snorkelling",
   "Day 8 El Nido → Manila → Incheon — Breakfast and check-out · El Nido airport, flight to Manila · Manila transit and check-in · Depart Manila, about 4 h to Incheon"
  ],
  "inc": [
   "인천 ↔ 마닐라 / 엘니도(푸에르토프린세사) ↔ 마닐라 ↔ 인천 국제선 및 국내선 항공료 · 유류할증료 · 공항세",
   "국내선 2구간 — 마닐라→보홀(타그빌라란) · 세부→푸에르토프린세사 (위탁 수하물 20kg 포함)",
   "보홀↔세부 페리 1구간 (비즈니스석) · 엘니도 공항–시내 셔틀",
   "리조트 7박 (2인 1실 트윈 · 조식 포함) — 마닐라 1박 · 보홀 2박 · 세부 2박 · 엘니도 2박",
   "1인 룸조인 가능 — 같은 성별 여행자와 2인실을 함께 사용, 룸조인이 어려우면 1인실(싱글차지)로 안내",
   "전담 인솔자 전 일정 동행 + 현지 가이드 · 전용차량·보트(공항·항구·관광지 송영 포함)",
   "일정표 기재 식사 (조식 7 · 중식 8 · 석식 7) — 마닐라 시니강 · 보홀 로복강 뷔페 · 세부 레쏘(돼지구이) · 엘니도 해산물",
   "관광지 입장료 및 투어 — 인트라무로스·산티아고 요새 · 초콜릿힐 · 안경원숭이 보호구역 · 로복강 유람선 · 발리카삭 호핑 · 엘니도 A/C 코스 호핑(라군·시크릿비치) · 환경보전료",
   "노쇼핑 · 노옵션 — 쇼핑센터·강제 옵션 없음, 가이드·보트 승무원 팁 포함",
   "여행자보험 (국내 원 보험 기준) · 24시간 긴급 연락"
  ],
  "incEn": [
   "International and domestic flights Incheon–Manila, El Nido (Puerto Princesa)–Manila–Incheon, fuel surcharge and airport taxes",
   "Two domestic flights — Manila–Bohol (Tagbilaran) and Cebu–Puerto Princesa, with 20 kg checked baggage",
   "One ferry Bohol–Cebu in business class and the El Nido airport shuttle",
   "Seven resort nights in twin rooms with breakfast — Manila 1, Bohol 2, Cebu 2, El Nido 2",
   "Single room share available — solo guests share a twin with a same-gender traveller, otherwise a single room with supplement",
   "A dedicated Korean-speaking tour leader throughout with local guides, private vans and boats",
   "Meals as listed (7 breakfasts, 8 lunches, 7 dinners) — Manila sinigang, Loboc river buffet, Cebu lechon, El Nido seafood",
   "Admissions and tours — Intramuros and Fort Santiago, Chocolate Hills, tarsier sanctuary, Loboc cruise, Balicasag hopping, El Nido tour A/C (lagoons, Secret Beach), environmental fees",
   "No shopping stops and no optional-extras pressure; guide and boat crew tips included",
   "Travel insurance (Korean policy basis) and a 24-hour emergency line"
  ],
  "exc": [
   "개인 경비 · 음료 · 주류",
   "1인 1실 사용 시 싱글차지",
   "자유시간 식사 · 쇼핑",
   "선택 관광 — 오슬롭 고래상어 · 스쿠버다이빙 · 마사지",
   "필리핀 입국 관련 서류 비용 (한국 여권은 무비자 30일)",
   "국내선 초과 수하물 요금",
   "천재지변 · 태풍 · 결항에 따른 추가 비용"
  ],
  "excEn": [
   "Personal expenses, drinks and alcohol",
   "Single supplement",
   "Meals during free time and shopping",
   "Optional tours — Oslob whale sharks, diving, massage",
   "Entry paperwork where required (Korean passport holders travel visa-free for 30 days)",
   "Excess baggage on domestic flights",
   "Additional costs from weather, typhoons or cancelled flights"
  ],
  "tags": [
   "#필리핀일주",
   "#엘니도호핑",
   "#보홀"
  ],
  "dep": {
   "ko": "매주 화·금요일 출발 · 최소 4명",
   "en": "Tuesdays and Fridays · from 4 travellers"
  },
  "city": {
   "ko": "서울·인천",
   "en": "Seoul · Incheon"
  },
  "tz": "Asia/Manila",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "leader",
   "roomshare"
  ],
  "guide": true
 },
 {
  "code": "MTA-OB-IDALL",
  "ko": "[인도네시아 전국일주 9일] 자카르타 · 족자카르타(보로부두르·프람바난) · 발리 · 롬복",
  "en": "[Indonesia Grand Tour 9 Days] Jakarta · Yogyakarta (Borobudur, Prambanan) · Bali · Lombok",
  "zh": "[印度尼西亚全国一周9天] 雅加达·日惹（婆罗浮屠·普兰巴南）·巴厘岛·龙目岛",
  "zhTw": "[印尼全國一週9天] 雅加達·日惹（婆羅浮屠·普蘭巴南）·峇里島·龍目島",
  "ja": "[インドネシア全国一周9日] ジャカルタ・ジョグジャカルタ（ボロブドゥール・プランバナン）・バリ・ロンボク",
  "region": "indonesia",
  "subregion": "bali_sg",
  "style": [
   "senior",
   "group"
  ],
  "days": 9,
  "nights": 8,
  "dur": "",
  "price": null,
  "photo": "images/overseas/id01-a.webp",
  "badge": "전국일주 9일",
  "min": 4,
  "priv": true,
  "three": true,
  "sum": "자카르타의 모나스 탑과 코타투아 옛 시가지에서 출발해, 족자카르타로 내려가 새벽 안개 위로 솟은 보로부두르 석가탑과 프람바난 힌두 사원, 므라피 화산 기슭을 봅니다. 비행으로 발리에 건너가 우붓의 계단 논과 원숭이숲, 딴아롯 사원의 바다 위 일몰, 울루와투 절벽 사원을 지나고, 배로 롬복까지 건너가 길리 섬의 백사장과 물폭포로 여정을 닫습니다. 8박 9일, 국내선 2구간과 페리 1구간, 4~5성급 호텔·리조트 2인 1실(1인 룸조인 가능), 전담 인솔자 동행, 사원 입장료와 인도네시아 특식이 포함된 노쇼핑·노옵션 상품입니다.",
  "sumEn": "Begin at Jakarta’s Monas tower and the Dutch lanes of Kota Tua, then fly to Yogyakarta for Borobudur’s stupas rising through dawn mist, the Hindu spires of Prambanan and the slopes of Mount Merapi. Bali follows with the rice terraces above Ubud, the monkey forest, sunset at Tanah Lot and the cliff temple of Uluwatu, and a boat to Lombok closes the trip with the white sand of the Gilis and jungle waterfalls. Eight nights and nine days, two domestic flights and a fast boat, 4–5 star hotels and resorts in twin rooms with a single-room share option, a dedicated tour leader, temple admissions and Indonesian speciality meals included — no shopping stops, no optional extras.",
  "sumZh": "从雅加达独立纪念碑与哥打老城的荷兰街巷出发，飞往日惹，看晨雾中升起的婆罗浮屠佛塔、普兰巴南印度教神庙与默拉皮火山山脚。再飞巴厘岛，乌布梯田、猴林、海神庙日落与乌鲁瓦图断崖神庙一路相连，最后坐船到龙目岛，吉利群岛的白沙与瀑布收尾。8晚9天，国内航班2段与快艇1段，4~5星酒店·度假村双人间（可单人拼房），专职领队，含寺庙门票与印尼特色餐，无购物、无自费。",
  "sumJa": "ジャカルタのモナス塔とコタトゥアの旧市街から、ジョグジャカルタへ飛び、朝霧に浮かぶボロブドゥールの仏塔、プランバナンのヒンドゥー寺院、ムラピ山の麓を訪ねます。バリではウブドの棚田、モンキーフォレスト、タナロットの夕日、ウルワトゥの断崖寺院をめぐり、船でロンボクへ渡りギリ諸島の白砂と滝で締めくくります。8泊9日、国内線2区間と高速船1区間、4〜5つ星ホテル・リゾート2名1室（1名相部屋可）、専任添乗員、寺院入場料とインドネシア料理込み。",
  "it": [
   "1일차 인천 → 자카르타 · 모나스의 밤 — 인천국제공항 집결 · 수속 · 인천 출발 — 자카르타 약 7시간 · 수카르노하타 도착 · 전용차량 · 모나스 국립기념탑 · 메르데카 광장",
   "2일차 자카르타 → 족자카르타 · 프람바난 — 호텔 조식 · 체크아웃 · 국내선 자카르타 → 족자카르타(약 1시간 10분) · 중식 구데 · 프람바난 사원 · 로로 종그랑",
   "3일차 보로부두르 일출 · 므라피 — 호텔 출발 · 보로부두르 선라이즈 게이트 · 보로부두르 일출 · 8개 층 석가탑 · 호텔 복귀 · 조식 · 므라피 화산 지프 사파리 · 분화 유적지",
   "4일차 족자 → 발리 · 우붓 — 호텔 조식 · 체크아웃 · 국내선 족자 → 발리(약 1시간 30분) · 중식 베벡 베투투 · 우붓 계단 논(뜨갈랄랑) · 원숭이숲",
   "5일차 발리 — 따나롯 · 남부 해변 — 리조트 조식 · 뜨갈랑 여행자 거리 · 커피 농장 · 중식 · 따나롯 사원 · 바위 위 사당",
   "6일차 발리 — 울루와투 · 짬뽕 케차 — 리조트 조식 · 빠당빠당 해변 자유시간 · 중식 · 울루와투 절벽 사원 · 원숭이",
   "7일차 발리 → 롬복 · 길리 섬 — 리조트 조식 · 파당바이 항 · 패스트보트 롬복 렘바르(약 1시간 30분) · 길리 트라왕안 · 중식 · 길리 섬 자전거 · 스노클링",
   "8일차 롬복 → 발리 · 꾸따 — 리조트 조식 · 물폭포(벤앙 스톡) · 사삭 마을 · 중식 · 렘바르 항 · 패스트보트 발리 파당바이(약 1시간 30분)",
   "9일차 발리 → 인천 — 리조트 조식 · 체크아웃 · 응우라라이 공항 · 수속 · 발리 출발 — 인천 약 7시간 · 인천국제공항 도착 · 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Jakarta · Monas by night — Meet at Incheon, check-in · Depart Incheon, about 7 h to Jakarta · Arrive Soekarno-Hatta, private vehicle · Monas national monument and Merdeka square",
   "Day 2 Jakarta → Yogyakarta · Prambanan — Breakfast and check-out · Flight Jakarta to Yogyakarta (about 1 h 10 min) · Gudeg lunch · Prambanan temple and Loro Jonggrang",
   "Day 3 Borobudur sunrise · Merapi — Depart for the Borobudur sunrise gate · Sunrise on Borobudur’s eight terraces · Back to the hotel for breakfast · Merapi jeep safari and the eruption site",
   "Day 4 Yogyakarta → Bali · Ubud — Breakfast and check-out · Flight Yogyakarta to Bali (about 1 h 30 min) · Bebek betutu lunch · Tegallalang rice terraces and the monkey forest",
   "Day 5 Bali — Tanah Lot and the south coast — Resort breakfast · Canggu lanes and a coffee plantation · Lunch · Tanah Lot temple on its rock",
   "Day 6 Bali — Uluwatu and the kecak dance — Resort breakfast · Free time at Padang Padang beach · Lunch · Uluwatu cliff temple",
   "Day 7 Bali → Lombok · the Gilis — Breakfast and transfer to Padang Bai · Fast boat to Lembar, Lombok · Gili Trawangan and lunch · Cycling and snorkelling on the Gilis",
   "Day 8 Lombok → Bali · Kuta — Breakfast · Benang Stokel waterfalls and a Sasak village · Lunch and Lembar port · Fast boat back to Padang Bai",
   "Day 9 Bali → Incheon — Breakfast and check-out · Ngurah Rai airport, check-in · Depart Bali, about 7 h to Incheon · Arrive Incheon, tour ends"
  ],
  "inc": [
   "인천 ↔ 자카르타 / 발리 ↔ 인천 국제선 항공료 · 유류할증료 · 공항세",
   "국내선 2구간 — 자카르타→족자카르타 · 족자카르타→발리 (위탁 수하물 20kg 포함)",
   "발리(파당바이) ↔ 롬복(렘바르) 패스트보트 1구간 왕복 · 전용차량 전 일정",
   "호텔·리조트 8박 (2인 1실 트윈 · 조식 포함) — 자카르타 1박 · 족자 2박 · 발리 4박 · 롬복 1박(당일 왕복 시 발리 5박)",
   "1인 룸조인 가능 — 같은 성별 여행자와 2인실을 함께 사용, 룸조인이 어려우면 1인실(싱글차지)로 안내",
   "전담 인솔자 전 일정 동행 + 현지 가이드 · 전용차량(공항·호텔·관광지 송영 포함)",
   "일정표 기재 식사 (조식 8 · 중식 9 · 석식 8) — 자카르타 나시고렝 · 족자 구데 · 발리 베벡 베투투 · 롬복 아얌 타리왕",
   "관광지 입장료 — 모나스 · 코타투아 · 보로부두르(일출) · 프람바난 · 므라피 지프 · 우붓 원숭이숲·따나롯 · 울루와투 · 길리 섬 보트·스노클링",
   "노쇼핑 · 노옵션 — 쇼핑센터·강제 옵션 없음, 가이드·기사 팁 포함",
   "여행자보험 (국내 원 보험 기준) · 24시간 긴급 연락"
  ],
  "incEn": [
   "International flights Incheon–Jakarta and Bali–Incheon, fuel surcharge and airport taxes",
   "Two domestic flights — Jakarta–Yogyakarta and Yogyakarta–Bali, with 20 kg checked baggage",
   "Fast boat Bali (Padang Bai) to Lombok (Lembar) and return, plus private vehicles throughout",
   "Eight hotel and resort nights in twin rooms with breakfast — Jakarta 1, Yogyakarta 2, Bali 4, Lombok 1 (Bali 5 if Lombok is a day trip)",
   "Single room share available — solo guests share a twin with a same-gender traveller, otherwise a single room with supplement",
   "A dedicated Korean-speaking tour leader throughout with local guides and private vehicles",
   "Meals as listed (8 breakfasts, 9 lunches, 8 dinners) — Jakarta nasi goreng, Yogyakarta gudeg, Bali bebek betutu, Lombok ayam taliwang",
   "Admissions — Monas, Kota Tua, Borobudur sunrise, Prambanan, Merapi jeep, Ubud monkey forest and Tanah Lot, Uluwatu, Gili boat and snorkelling",
   "No shopping stops and no optional-extras pressure; guide and driver tips included",
   "Travel insurance (Korean policy basis) and a 24-hour emergency line"
  ],
  "exc": [
   "개인 경비 · 음료 · 주류",
   "1인 1실 사용 시 싱글차지",
   "자유시간 식사 · 쇼핑",
   "선택 관광 · 추가 입장료 (스쿠버다이빙 · 래프팅 · 스파)",
   "인도네시아 입국 비자 (한국 여권은 무비자 30일)",
   "국내선 초과 수하물 요금",
   "천재지변 · 화산 분화 · 결항에 따른 추가 비용"
  ],
  "excEn": [
   "Personal expenses, drinks and alcohol",
   "Single supplement",
   "Meals during free time and shopping",
   "Optional tours and extra admissions (diving, rafting, spa)",
   "Visa where required (Korean passport holders travel visa-free for 30 days)",
   "Excess baggage on domestic flights",
   "Additional costs from weather, volcanic activity or cancelled flights"
  ],
  "tags": [
   "#인도네시아일주",
   "#보로부두르",
   "#발리롬복"
  ],
  "dep": {
   "ko": "매주 일·수요일 출발 · 최소 4명",
   "en": "Sundays and Wednesdays · from 4 travellers"
  },
  "city": {
   "ko": "서울·인천",
   "en": "Seoul · Incheon"
  },
  "tz": "Asia/Jakarta",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "leader",
   "roomshare"
  ],
  "guide": true
 },
 {
  "code": "MTA-OB-MYALL",
  "ko": "[말레이시아·싱가포르 전국일주 7일] 쿠알라룸푸르 · 말라카 · 페낭 · 싱가포르 도시국가 종단",
  "en": "[Malaysia & Singapore Grand Tour 7 Days] Kuala Lumpur · Malacca · Penang · Singapore",
  "zh": "[马来西亚·新加坡全国一周7天] 吉隆坡·马六甲·槟城·新加坡",
  "zhTw": "[馬來西亞·新加坡全國一週7天] 吉隆坡·馬六甲·檳城·新加坡",
  "ja": "[マレーシア・シンガポール全国一周7日] クアラルンプール・マラッカ・ペナン・シンガポール",
  "region": "malaysia",
  "subregion": "malaysia",
  "style": [
   "senior",
   "group"
  ],
  "days": 7,
  "nights": 6,
  "dur": "",
  "price": null,
  "photo": "images/overseas/my01-a.webp",
  "badge": "전국일주 7일",
  "min": 4,
  "priv": true,
  "three": true,
  "sum": "쿠알라룸푸르의 페트로나스 트윈타워와 바투 동굴에서 시작해, 포르투갈·네덜란드·영국이 겹쳐 쌓인 말라카의 붉은 광장과 조지타운의 거리 벽화, 극락사와 코코넛 농장을 지납니다. 국내선으로 페낭에 올라 조지타운 구시가지와 클란 탄 콩시 사원, 페낭 힐 전망을 보고, 기차와 버스로 남쪽 싱가포르에 닿아 마리나베이 샌즈와 가든스 바이 워터프론트, 센토사로 두 나라를 잇습니다. 6박 7일, 국내선 1구간과 국제열차 1구간, 4~5성급 호텔 2인 1실(1인 룸조인 가능), 전담 인솔자 동행, 랜드마크 입장료와 현지 특식이 포함된 노쇼핑·노옵션 상품입니다.",
  "sumEn": "Start beneath the Petronas Towers and at the Batu Caves in Kuala Lumpur, then walk Malacca’s red square where Portuguese, Dutch and British layers meet, the murals of George Town, the Kek Lok Si temple and the coconut groves. Fly to Penang for the old town, Klan Tan Kongsi and the view from Penang Hill, then travel south by rail and coach to Singapore for Marina Bay Sands, Gardens by the Bay and Sentosa. Six nights and seven days, one domestic flight and one international rail sector, 4–5 star hotels in twin rooms with a single-room share option, a dedicated tour leader, admissions and local speciality meals included — no shopping stops, no optional extras.",
  "sumZh": "从吉隆坡双子塔与黑风洞出发，走过葡萄牙、荷兰与英国层层叠叠的马六甲红屋广场、乔治市壁画、极乐寺与椰子园。乘国内航班北上槟城，看乔治市老城、邱公司龙山堂与升旗山展望，再坐火车与巴士南下新加坡，滨海湾金沙、滨海湾花园与圣淘沙把两国连成一圈。6晚7天，国内航班1段与国际列车1段，4~5星酒店双人间（可单人拼房），专职领队，含主要门票与当地特色餐，无购物、无自费。",
  "sumJa": "クアラルンプールのペトロナスツインタワーとバトゥ洞窟から、ポルトガル・オランダ・英国が重なるマラッカの赤い広場、ジョージタウンの壁画、極楽寺とココナッツ園へ。国内線でペナンに上がり、旧市街とクアンタンコーンシー、ペナンヒルの展望を経て、鉄道とバスで南のシンガポールへ。マリーナベイサンズ、ガーデンズ・バイ・ザ・ベイ、セントーサで二国を結びます。6泊7日、国内線1区間と国際列車1区間、4〜5つ星ホテル2名1室（1名相部屋可）、専任添乗員、主要入場料とご当地料理込み。",
  "it": [
   "1일차 인천 → 쿠알라룸푸르 — 인천국제공항 집결 · 수속 · 인천 출발 — KL 약 6시간 40분 · KLIA 도착 · 전용차량 · 페트로나스 트윈타워 · KLCC 공원 야경",
   "2일차 바투 동굴 · KL 시내 · 말라카 — 호텔 조식 · 바투 동굴 272계단 · 힌두 사원 · 왕궁 · 독립광장 · 중앙시장 · 중식",
   "3일차 말라카 → KL → 페낭 — 호텔 조식 · 체크아웃 · 말라카 유적 산책 · 크리스탕 거리 · KLIA 이동 · 국내선 KL → 페낭(약 1시간) · 조지타운 체크인 · 중식",
   "4일차 페낭 — 힐 · 극락사 · 해변 — 호텔 조식 · 페낭 힐 케이블카 · 전망대 · 극락사 · 10,000 불상 · 중식 아싹아싹",
   "5일차 페낭 → 국제열차 → 싱가포르 — 호텔 조식 · 체크아웃 · 버터워스역 이동 · 출국 수속 · 국제열차 출발 — 우드랜즈까지 약 13시간 · 차내 석식 (기내식형 도시락)",
   "6일차 싱가포르 — 마리나베이 · 센토사 — 호텔 조식 · 가든스 바이 더 베이 · 플라워돔 · 중식 칠리크랩 · 센토사 · 케이블카 · 유니버설 앞 광장",
   "7일차 싱가포르 → 인천 — 호텔 조식 · 체크아웃 · 차이나타운 · 부킷티마 자유시간 · 창이공항 이동 · 수속 · 싱가포르 출발 — 인천 약 6시간 20분"
  ],
  "itEn": [
   "Day 1 Incheon → Kuala Lumpur — Meet at Incheon, check-in · Depart Incheon, about 6 h 40 min to KL · Arrive KLIA, private coach · Petronas Towers and KLCC park by night",
   "Day 2 Batu Caves, the city, then Malacca — Breakfast · Batu Caves — 272 steps and the Hindu shrine · Istana Negara, Merdeka square and the central market · Lunch",
   "Day 3 Malacca → KL → Penang — Breakfast and check-out · Malacca heritage walk and Christ Church · To KLIA, flight to Penang (about 1 h) · George Town check-in and lunch",
   "Day 4 Penang — the hill, Kek Lok Si and the beach — Breakfast · Penang Hill funicular and the viewing deck · Kek Lok Si temple and its Buddha · Asam laksa lunch",
   "Day 5 Penang → international train → Singapore — Breakfast and check-out · Transfer to Butterworth station for departure formalities · International train departs, about 13 h to Woodlands · Dinner served on board",
   "Day 6 Singapore — Marina Bay and Sentosa — Breakfast · Gardens by the Bay and the Flower Dome · Chilli crab lunch · Sentosa by cable car and the Universal waterfront",
   "Day 7 Singapore → Incheon — Breakfast and check-out · Chinatown and Bukit Timah, free time · To Changi airport, check-in · Depart Singapore, about 6 h 20 min to Incheon"
  ],
  "inc": [
   "인천 ↔ 쿠알라룸푸르 / 싱가포르 ↔ 인천 국제선 항공료 · 유류할증료 · 공항세",
   "국내선 1구간 — 쿠알라룸푸르→페낭 · 국제열차 1구간 — 페낭(버터워스)→싱가포르(우드랜즈) 1등석 또는 이코노미 지정석",
   "호텔 6박 (2인 1실 트윈 · 조식 포함) — 쿠알라룸푸르 2박 · 페낭 2박 · 싱가포르 2박",
   "1인 룸조인 가능 — 같은 성별 여행자와 2인실을 함께 사용, 룸조인이 어려우면 1인실(싱글차지)로 안내",
   "전담 인솔자 전 일정 동행 + 현지 가이드 · 전용차량(공항·역·관광지 송영 포함)",
   "일정표 기재 식사 (조식 6 · 중식 7 · 석식 7) — KL 나시르막 · 말라카 치킨라이스볼 · 페낭 아싹아싹·차퀘티오 · 싱가포르 칠리크랩",
   "관광지 입장료 — 페트로나스 전망대 · 바투 동굴 · 말라카 유적 · 페낭 힐 케이블카 · 극락사 · 마리나베이 샌즈 스카이파크 · 가든스 바이 더 베이 · 센토사",
   "노쇼핑 · 노옵션 — 쇼핑센터·강제 옵션 없음, 가이드·기사 팁 포함",
   "여행자보험 (국내 원 보험 기준) · 24시간 긴급 연락"
  ],
  "incEn": [
   "International flights Incheon–Kuala Lumpur and Singapore–Incheon, fuel surcharge and airport taxes",
   "One domestic flight Kuala Lumpur–Penang and one international rail sector Butterworth–Singapore (Woodlands), reserved seat",
   "Six hotel nights in twin rooms with breakfast — Kuala Lumpur 2, Penang 2, Singapore 2",
   "Single room share available — solo guests share a twin with a same-gender traveller, otherwise a single room with supplement",
   "A dedicated Korean-speaking tour leader throughout with local guides and private vehicles",
   "Meals as listed (6 breakfasts, 7 lunches, 7 dinners) — KL nasi lemak, Malacca chicken rice balls, Penang assam laksa and char kway teow, Singapore chilli crab",
   "Admissions — Petronas skybridge, Batu Caves, Malacca heritage sites, Penang Hill funicular, Kek Lok Si, Marina Bay Sands SkyPark, Gardens by the Bay, Sentosa",
   "No shopping stops and no optional-extras pressure; guide and driver tips included",
   "Travel insurance (Korean policy basis) and a 24-hour emergency line"
  ],
  "exc": [
   "개인 경비 · 음료 · 주류",
   "1인 1실 사용 시 싱글차지",
   "자유시간 식사 · 쇼핑",
   "선택 관광 · 추가 입장료 (유니버설스튜디오 · 야간 사파리)",
   "비자 발급 비용 (한국 여권은 말레이시아·싱가포르 모두 무비자)",
   "국내선 초과 수하물 요금",
   "천재지변 · 결항 · 열차 지연에 따른 추가 비용"
  ],
  "excEn": [
   "Personal expenses, drinks and alcohol",
   "Single supplement",
   "Meals during free time and shopping",
   "Optional tours and extra admissions (Universal Studios, night safari)",
   "Visa fees where required (Korean passport holders are visa-free in both countries)",
   "Excess baggage on the domestic flight",
   "Additional costs from weather, cancelled flights or rail delays"
  ],
  "tags": [
   "#말레이시아일주",
   "#싱가포르",
   "#페낭"
  ],
  "dep": {
   "ko": "매주 화·금요일 출발 · 최소 4명",
   "en": "Tuesdays and Fridays · from 4 travellers"
  },
  "city": {
   "ko": "서울·인천",
   "en": "Seoul · Incheon"
  },
  "tz": "Asia/Kuala_Lumpur",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "leader",
   "roomshare"
  ],
  "guide": true
 },
 {
  "code": "MTA-OB-EUALL",
  "ko": "[서유럽 전국일주 12일] 프랑스(파리·니스) · 스위스(루체른·인터라켄) · 이탈리아(베네치아·피렌체·로마)",
  "en": "[Western Europe Grand Tour 12 Days] France (Paris, Nice) · Switzerland (Lucerne, Interlaken) · Italy (Venice, Florence, Rome)",
  "zh": "[西欧全国一周12天] 法国（巴黎·尼斯）·瑞士（卢塞恩·因特拉肯）·意大利（威尼斯·佛罗伦萨·罗马）",
  "zhTw": "[西歐全國一週12天] 法國（巴黎·尼斯）·瑞士（琉森·因特拉肯）·義大利（威尼斯·佛羅倫斯·羅馬）",
  "ja": "[西ヨーロッパ全国一周12日] フランス（パリ・ニース）・スイス（ルツェルン・インターラーケン）・イタリア（ベネチア・フィレンツェ・ローマ）",
  "region": "europe",
  "subregion": "west",
  "style": [
   "senior",
   "group"
  ],
  "days": 12,
  "nights": 11,
  "dur": "",
  "price": null,
  "photo": "images/outbound-europe.webp",
  "badge": "전국일주 12일",
  "min": 4,
  "priv": true,
  "three": true,
  "sum": "파리에서 루브르와 베르사유, 센강 유람선으로 사흘을 열고, TGV로 지중해 니스에 내려 에즈와 모나코의 절벽 해안을 봅니다. 알프스를 넘어 스위스 루체른의 카펠교와 빈사의 사자상, 인터라켄에서 융프라우요흐 톱 오브 유럽 전망대에 서고, 다시 이탈리아로 넘어 베네치아의 곤돌라와 산마르코 광장, 피렌체 두오모와 미켈란젤로 광장, 로마의 콜로세움과 바티칸 박물관으로 세 나라를 한 줄로 잇습니다. 11박 12일, 구간 열차·버스 포함, 4~5성급 호텔 2인 1실(1인 룸조인 가능), 전담 인솔자 동행, 랜드마크 입장료와 현지 특식이 포함된 노쇼핑·노옵션 상품입니다.",
  "sumEn": "Paris opens with three days of the Louvre, Versailles and the Seine, then the TGV drops to the Mediterranean for Nice, Eze and Monaco’s cliff road. Over the Alps, Lucerne brings the Chapel Bridge and the Lion Monument, Interlaken the Jungfraujoch at the Top of Europe, and Italy follows — gondolas and St Mark’s in Venice, the Duomo and Michelangelo’s square in Florence, the Colosseum and the Vatican in Rome. Eleven nights and twelve days with rail and coach sectors included, 4–5 star hotels in twin rooms with a single-room share option, a dedicated tour leader, admissions and regional speciality meals included — no shopping stops, no optional extras.",
  "sumZh": "巴黎以卢浮宫、凡尔赛与塞纳河游船开头，乘TGV南下地中海尼斯，看埃兹与摩纳哥的断崖海岸。翻过阿尔卑斯到瑞士卢塞恩的卡佩尔桥与狮子纪念碑，在因特拉肯登上少女峰“欧洲之巅”，再入意大利——威尼斯的贡多拉与圣马可广场、佛罗伦萨圣母百花大教堂与米开朗基罗广场、罗马斗兽场与梵蒂冈博物馆，把三国连成一线。11晚12天，含区间火车与巴士，4~5星酒店双人间（可单人拼房），专职领队，含主要门票与当地特色餐，无购物、无自费。",
  "sumJa": "パリでルーヴル、ヴェルサイユ、セーヌ川遊覧の三日間を過ごし、TGVで地中海のニースへ。エズとモナコの断崖の海岸を眺めます。アルプスを越えてスイス・ルツェルンのカペル橋と瀕死のライオン像、インターラーケンからユングフラウヨッホの「ヨーロッパの頂」へ。イタリアではベネチアのゴンドラとサンマルコ広場、フィレンツェのドゥオーモとミケランジェロ広場、ローマのコロッセオとヴァチカン美術館で三国を結びます。11泊12日、区間列車・バス込み、4〜5つ星ホテル2名1室（1名相部屋可）、専任添乗員、主要入場料とご当地料理込み。",
  "it": [
   "1일차 인천 → 파리 — 인천국제공항 집결 · 수속 · 인천 출발 — 파리 약 14시간(경유 포함) · 파리 샤를드골 도착 · 전용차량 · 호텔 체크인 · 석식",
   "2일차 파리 — 루브르 · 오르세 · 센강 — 호텔 조식 · 루브르 박물관 — 모나리자·사모트라케 · 중식 · 오르세 미술관 · 튈르리 정원",
   "3일차 파리 — 베르사유 · 에펠탑 — 호텔 조식 · 베르사유 궁전 · 거울의 방 · 정원 · 중식 · 몽마르트르 · 사크레쾨르",
   "4일차 파리 → 니스 — 호텔 조식 · 체크아웃 · 리옹역 · TGV 파리 → 니스(약 5시간 40분) · 니스 도착 · 중식 늦은 점심 · 영국인 산책로 · 구시가지 · 마세나 광장",
   "5일차 니스 — 에즈 · 모나코 — 호텔 조식 · 에즈 마을 · 절벽 정원 · 모나코 왕궁 · 대성당 · 몬테카를로 · 중식",
   "6일차 니스 → 루체른 — 호텔 조식 · 체크아웃 · 버스로 알프스 넘어 스위스 — 약 7시간 · 중식 루체른 · 카펠교 · 빈사의 사자상 · 호수 유람",
   "7일차 루체른 → 인터라켄 · 융프라우요흐 — 호텔 조식 · 체크아웃 · 인터라켄 이동 — 골든패스 열차 · 라우터브루넨 · 융프라우 산악열차 · 융프라우요흐 3,454m · 톱 오브 유럽",
   "8일차 인터라켄 — 라우터브루넨 · 그린델발트 — 호텔 조식 · 라우터브루넨 폭포 계곡 · 트뤼멜바흐 · 중식 · 그린델발트 · 피르스트 클리프 워크",
   "9일차 인터라켄 → 베네치아 — 호텔 조식 · 체크아웃 · 밀라노 경유 베네치아 이동 — 약 7시간 · 베네치아 메스트레 체크인 · 중식 · 산마르코 광장 · 탄식의 다리 · 곤돌라",
   "10일차 베네치아 → 피렌체 — 호텔 조식 · 체크아웃 · 무라노 섬 유리공방(선택) · 산타루치아역 · 프레치아로사 베네치아 → 피렌체(약 2시간) · 중식 · 두오모 · 조토 종탑",
   "11일차 피렌체 → 로마 · 바티칸 — 호텔 조식 · 체크아웃 · 프레치아로사 피렌체 → 로마(약 1시간 40분) · 호텔 짐 보관 · 중식 · 바티칸 박물관 · 시스티나 예배당",
   "12일차 로마 — 콜로세움 → 인천 — 호텔 조식 · 체크아웃 · 콜로세움 · 포로 로마노 · 트레비 분수 · 스페인 광장 · 자유시간 · 중식 · 피우미치노 공항"
  ],
  "itEn": [
   "Day 1 Incheon → Paris — Meet at Incheon, check-in · Depart Incheon, about 14 h to Paris · Arrive Charles de Gaulle, private coach · Hotel check-in and dinner",
   "Day 2 Paris — the Louvre, Orsay, the Seine — Breakfast · The Louvre — Mona Lisa and Samothrace · Lunch · Musée d’Orsay and the Tuileries",
   "Day 3 Paris — Versailles and the Eiffel Tower — Breakfast · Versailles — Hall of Mirrors and gardens · Lunch · Montmartre and Sacré-Cœur",
   "Day 4 Paris → Nice — Breakfast and check-out · Gare de Lyon, TGV to Nice (about 5 h 40 min) · Arrive Nice, late lunch · Promenade des Anglais, old town and Place Masséna",
   "Day 5 Nice — Eze and Monaco — Breakfast · Eze village and the exotic garden · Monaco palace, cathedral and Monte Carlo · Lunch",
   "Day 6 Nice → Lucerne — Breakfast and check-out · Coach over the Alps to Switzerland — about 7 h · Lucerne lunch · Chapel Bridge, Lion Monument and a lake cruise",
   "Day 7 Lucerne → Interlaken · Jungfraujoch — Breakfast and check-out · GoldenPass rail to Interlaken · Lauterbrunnen and the Jungfrau railway · Jungfraujoch at 3,454 m — Top of Europe",
   "Day 8 Interlaken — Lauterbrunnen and Grindelwald — Breakfast · Lauterbrunnen valley and Trümmelbach falls · Lunch · Grindelwald and the First cliff walk",
   "Day 9 Interlaken → Venice — Breakfast and check-out · Via Milan to Venice — about 7 h · Venice Mestre check-in and lunch · St Mark’s square, Bridge of Sighs and a gondola",
   "Day 10 Venice → Florence — Breakfast and check-out · Murano glass (optional), Santa Lucia station · Frecciarossa Venice to Florence (about 2 h) · Lunch, the Duomo and Giotto’s campanile",
   "Day 11 Florence → Rome · the Vatican — Breakfast and check-out · Frecciarossa Florence to Rome (about 1 h 40 min) · Drop bags, lunch · Vatican Museums and the Sistine Chapel",
   "Day 12 Rome — the Colosseum, then Incheon — Breakfast and check-out · The Colosseum and the Roman Forum · Trevi fountain, Spanish Steps, free time · Lunch and transfer to Fiumicino"
  ],
  "inc": [
   "인천 ↔ 파리 / 로마 ↔ 인천 국제선 항공료 · 유류할증료 · 공항세",
   "구간 이동 — TGV 파리→니스(1등석) · 니스→밀라노 버스·베네치아 열차 · 베네치아→피렌체→로마 이탈리아 고속철(프레치아로사) 지정석",
   "호텔 11박 (2인 1실 트윈 · 조식 포함) — 파리 3박 · 니스 2박 · 루체른 1박 · 인터라켄 2박 · 베네치아 1박 · 피렌체 1박 · 로마 2박",
   "1인 룸조인 가능 — 같은 성별 여행자와 2인실을 함께 사용, 룸조인이 어려우면 1인실(싱글차지)로 안내",
   "전담 인솔자 전 일정 동행 + 도시별 현지 가이드 · 전용차량(공항·역·호텔 송영 포함)",
   "일정표 기재 식사 (조식 11 · 중식 12 · 석식 12) — 파리 프렌치 코스 · 니스 부야베스 · 스위스 퐁뒤 · 베네치아 해산물 · 피렌체 비스테카 · 로마 카르보나라",
   "관광지 입장료 — 루브르 · 베르사유 · 센강 유람선 · 에펠탑 전망대 · 모나코 왕궁 · 융프라우요흐(산악열차) · 베네치아 곤돌라 · 산마르코 대성당 · 피렌체 두오모·아카데미아(다비드) · 콜로세움 · 바티칸 박물관·시스티나",
   "노쇼핑 · 노옵션 — 쇼핑센터·강제 옵션 없음, 가이드·기사 팁 포함",
   "여행자보험 (해외여행자보험 · 최대 3억 원 보장) · 24시간 긴급 연락"
  ],
  "incEn": [
   "International flights Incheon–Paris and Rome–Incheon, fuel surcharge and airport taxes",
   "Rail and coach — TGV Paris–Nice (first class), coach Nice–Milan and train to Venice, Frecciarossa Venice–Florence–Rome with reserved seats",
   "Eleven hotel nights in twin rooms with breakfast — Paris 3, Nice 2, Lucerne 1, Interlaken 2, Venice 1, Florence 1, Rome 2",
   "Single room share available — solo guests share a twin with a same-gender traveller, otherwise a single room with supplement",
   "A dedicated Korean-speaking tour leader throughout with city guides and private vehicles for transfers",
   "Meals as listed (11 breakfasts, 12 lunches, 12 dinners) — Parisian course, Niçoise bouillabaisse, Swiss fondue, Venetian seafood, Florentine bistecca, Roman carbonara",
   "Admissions — Louvre, Versailles, Seine cruise, Eiffel deck, Monaco palace, Jungfraujoch mountain railway, Venice gondola, St Mark’s, Florence Duomo and Accademia, Colosseum, Vatican Museums and Sistine Chapel",
   "No shopping stops and no optional-extras pressure; guide and driver tips included",
   "Travel insurance (up to KRW 300 million cover) and a 24-hour emergency line"
  ],
  "exc": [
   "개인 경비 · 음료 · 주류",
   "1인 1실 사용 시 싱글차지",
   "자유시간 식사 · 쇼핑",
   "선택 관광 · 추가 입장료 (오르세 미술관 · 뮤지컬 · 베네치아 곤돌라 세레나데)",
   "비자 발급 비용 (필요 시)",
   "구간 항공 초과 수하물 요금",
   "천재지변 · 파업 · 결항에 따른 추가 비용"
  ],
  "excEn": [
   "Personal expenses, drinks and alcohol",
   "Single supplement",
   "Meals during free time and shopping",
   "Optional tours and extra admissions (Orsay, musicals, gondola serenade)",
   "Visa fees where required",
   "Excess baggage",
   "Additional costs from weather, strikes or cancelled services"
  ],
  "tags": [
   "#서유럽일주",
   "#융프라우요흐",
   "#1인룸조인"
  ],
  "dep": {
   "ko": "매주 목요일 출발 · 최소 4명",
   "en": "Every Thursday · from 4 travellers"
  },
  "city": {
   "ko": "서울·인천",
   "en": "Seoul · Incheon"
  },
  "tz": "Europe/Paris",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "leader",
   "roomshare"
  ],
  "guide": true
 },
 {
  "code": "MTA-OB-ESALL",
  "ko": "[이베리아반도 전국일주 10일] 포르투갈(리스본·신트라·포르투) · 스페인(세비야·그라나다·마드리드·바르셀로나)",
  "en": "[Iberian Grand Tour 10 Days] Portugal (Lisbon, Sintra, Porto) · Spain (Seville, Granada, Madrid, Barcelona)",
  "zh": "[伊比利亚半岛全国一周10天] 葡萄牙（里斯本·辛特拉·波尔图）·西班牙（塞维利亚·格拉纳达·马德里·巴塞罗那）",
  "zhTw": "[伊比利半島全國一週10天] 葡萄牙（里斯本·辛特拉·波爾圖）·西班牙（塞維利亞·格拉納達·馬德里·巴塞隆納）",
  "ja": "[イベリア半島全国一周10日] ポルトガル（リスボン・シントラ・ポルト）・スペイン（セビーリャ・グラナダ・マドリード・バルセロナ）",
  "region": "europe",
  "subregion": "west",
  "style": [
   "senior",
   "group"
  ],
  "days": 10,
  "nights": 9,
  "dur": "",
  "price": null,
  "photo": "images/outbound-spain.webp",
  "badge": "전국일주 10일",
  "min": 4,
  "priv": true,
  "three": true,
  "sum": "리스본의 벨렝탑과 알파마 골목, 신트라의 컬러 궁전과 유라시아 최서단 카보드로카에서 서쪽 끝을 확인하고, 포르투의 도루강과 리브라리아 서점, 포트와인 와이너리를 지납니다. 남쪽 스페인으로 넘어가 세비야 알카사르와 플라멩코, 그라나다 알함브라 궁전, 마드리드 프라도 미술관, 바르셀로나 사그라다 파밀리아와 구엘 공원으로 반도를 한 바퀴 돕니다. 9박 10일, 국내선 1구간과 고속철 2구간, 4~5성급 호텔 2인 1실(1인 룸조인 가능), 전담 인솔자 동행, 랜드마크 입장료와 이베리아 특식이 포함된 노쇼핑·노옵션 상품입니다.",
  "sumEn": "Lisbon opens with Belém Tower and the lanes of Alfama, Sintra adds its coloured palaces and Cabo da Roca the western edge of Europe, and Porto brings the Douro, the Lello bookshop and a port wine cellar. Crossing south into Spain, Seville offers the Alcázar and flamenco, Granada the Alhambra, Madrid the Prado, and Barcelona the Sagrada Família and Park Güell — a full circle of the peninsula. Nine nights and ten days, one domestic flight and two high-speed rail sectors, 4–5 star hotels in twin rooms with a single-room share option, a dedicated tour leader, admissions and Iberian speciality meals included — no shopping stops, no optional extras.",
  "sumZh": "里斯本贝伦塔与阿尔法玛小巷、辛特拉的彩色宫殿与欧亚大陆最西端罗卡角，确认西端；再到波尔图的杜罗河、莱罗书店与波特酒酒窖。南下西班牙，塞维利亚王宫与弗拉门戈、格拉纳达阿尔罕布拉宫、马德里普拉多美术馆、巴塞罗那圣家堂与古埃尔公园，把半岛绕一圈。9晚10天，国内航班1段与高铁2段，4~5星酒店双人间（可单人拼房），专职领队，含主要门票与伊比利亚特色餐，无购物、无自费。",
  "sumJa": "リスボンのベレンの塔とアルファマの路地、シントラの彩色宮殿とユーラシア最西端ロカ岬で西の果てを確かめ、ポルトのドウロ川、レロ書店、ポートワインの蔵へ。南のスペインへ渡り、セビーリャのアルカサルとフラメンコ、グラナダのアルハンブラ宮殿、マドリードのプラド美術館、バルセロナのサグラダ・ファミリアとグエル公園で半島を一周します。9泊10日、国内線1区間と高速鉄道2区間、4〜5つ星ホテル2名1室（1名相部屋可）、専任添乗員、主要入場料とイベリア料理込み。",
  "it": [
   "1일차 인천 → 리스본 — 인천국제공항 집결 · 수속 · 인천 출발 — 리스본 약 15시간(경유) · 리스본 도착 · 전용차량 · 호텔 체크인 · 석식",
   "2일차 리스본 — 벨렝 · 알파마 — 호텔 조식 · 제로니무스 수도원 · 벨렝탑 · 파스테이스 드 벨렝 에그타르트 · 중식 바칼라우",
   "3일차 신트라 · 카보드로카 · 포르투 — 호텔 조식 · 체크아웃 · 페나 궁전 · 무어 성 · 카보드로카 — 유라시아 최서단 · 중식 카스카이스 해산물",
   "4일차 포르투 — 도루강 · 와이너리 — 호텔 조식 · 포르투 대성당 · 상벤투역 아줄레주 · 빌라 노바 드 가이아 와이너리 시음 · 중식",
   "5일차 포르투 → 세비야 — 호텔 조식 · 체크아웃 · 리스본 경유 남하 — 버스·열차 약 9시간 · 세비야 도착 · 호텔 체크인 · 스페인 광장 · 마리아 루이사 공원",
   "6일차 세비야 → 그라나다 — 호텔 조식 · 세비야 대성당 · 알카사르 · 히랄다 탑 · 중식 · 그라나다 이동 — 약 3시간",
   "7일차 그라나다 — 알함브라 — 호텔 조식 · 알함브라 궁전 — 나스리 궁전·사자정원 · 헤네랄리페 정원 · 중식",
   "8일차 그라나다 → 마드리드 — 호텔 조식 · 체크아웃 · AVE 그라나다 → 마드리드(약 3시간 20분) · 중식 코시도 · 프라도 미술관 — 벨라스케스·고야",
   "9일차 마드리드 → 바르셀로나 — 호텔 조식 · 체크아웃 · AVE 마드리드 → 바르셀로나(약 2시간 40분) · 중식 파에야 · 사그라다 파밀리아 · 구엘 공원",
   "10일차 바르셀로나 → 인천 — 호텔 조식 · 체크아웃 · 카사 바트요 · 카사 밀라 외관 · 중식 · 엘 프라트 공항 · 바르셀로나 출발 — 인천 약 14시간"
  ],
  "itEn": [
   "Day 1 Incheon → Lisbon — Meet at Incheon, check-in · Depart Incheon, about 15 h to Lisbon · Arrive Lisbon, private coach · Hotel check-in and dinner",
   "Day 2 Lisbon — Belém and Alfama — Breakfast · Jerónimos monastery and Belém Tower · Pastéis de Belém custard tarts · Bacalhau lunch",
   "Day 3 Sintra, Cabo da Roca, then Porto — Breakfast and check-out · Pena Palace and the Moorish castle · Cabo da Roca, the western edge of Europe · Cascais seafood lunch",
   "Day 4 Porto — the Douro and a wine cellar — Breakfast · Porto cathedral and São Bento station tiles · Port wine tasting in Vila Nova de Gaia · Lunch",
   "Day 5 Porto → Seville — Breakfast and check-out · South via Lisbon by coach and rail, about 9 h · Arrive Seville, hotel check-in · Plaza de España and María Luisa park",
   "Day 6 Seville → Granada — Breakfast · Seville cathedral, Alcázar and the Giralda · Lunch · Drive to Granada — about 3 h",
   "Day 7 Granada — the Alhambra — Breakfast · The Alhambra — Nasrid palaces and Court of the Lions · The Generalife gardens · Lunch",
   "Day 8 Granada → Madrid — Breakfast and check-out · AVE Granada to Madrid (about 3 h 20 min) · Cocido lunch · The Prado — Velázquez and Goya",
   "Day 9 Madrid → Barcelona — Breakfast and check-out · AVE Madrid to Barcelona (about 2 h 40 min) · Paella lunch · Sagrada Família and Park Güell",
   "Day 10 Barcelona → Incheon — Breakfast and check-out · Casa Batlló and Casa Milà from outside · Lunch and transfer to El Prat · Depart Barcelona, about 14 h to Incheon"
  ],
  "inc": [
   "인천 ↔ 리스본 / 바르셀로나 ↔ 인천 국제선 항공료 · 유류할증료 · 공항세",
   "구간 이동 — 포르투→리스본 항공 또는 열차 · 리스본→세비야 버스(약 6시간) 또는 항공 · 마드리드→바르셀로나 AVE 고속철 지정석",
   "호텔 9박 (2인 1실 트윈 · 조식 포함) — 리스본 2박 · 포르투 2박 · 세비야 1박 · 그라나다 2박 · 마드리드 1박 · 바르셀로나 1박",
   "1인 룸조인 가능 — 같은 성별 여행자와 2인실을 함께 사용, 룸조인이 어려우면 1인실(싱글차지)로 안내",
   "전담 인솔자 전 일정 동행 + 도시별 현지 가이드 · 전용차량(공항·역·호텔 송영 포함)",
   "일정표 기재 식사 (조식 9 · 중식 10 · 석식 10) — 리스본 바칼라우 · 포르투 프란세지냐 · 세비야 타파스 · 그라나다 가스파초 · 마드리드 코시도 · 바르셀로나 파에야",
   "관광지 입장료 — 벨렝탑·제로니무스 수도원 · 페나 궁전 · 포르투 와이너리 · 세비야 알카사르 · 알함브라(나스리 궁전) · 프라도 미술관 · 사그라다 파밀리아 · 구엘 공원",
   "노쇼핑 · 노옵션 — 쇼핑센터·강제 옵션 없음, 가이드·기사 팁 포함",
   "여행자보험 (해외여행자보험 · 최대 3억 원 보장) · 24시간 긴급 연락"
  ],
  "incEn": [
   "International flights Incheon–Lisbon and Barcelona–Incheon, fuel surcharge and airport taxes",
   "Sectors — Porto–Lisbon by air or rail, Lisbon–Seville by coach (about 6 h) or air, and a reserved AVE seat Madrid–Barcelona",
   "Nine hotel nights in twin rooms with breakfast — Lisbon 2, Porto 2, Seville 1, Granada 2, Madrid 1, Barcelona 1",
   "Single room share available — solo guests share a twin with a same-gender traveller, otherwise a single room with supplement",
   "A dedicated Korean-speaking tour leader throughout with city guides and private vehicles",
   "Meals as listed (9 breakfasts, 10 lunches, 10 dinners) — Lisbon bacalhau, Porto francesinha, Seville tapas, Granada gazpacho, Madrid cocido, Barcelona paella",
   "Admissions — Belém Tower and Jerónimos, Pena Palace, a Porto wine cellar, Seville Alcázar, the Alhambra’s Nasrid palaces, the Prado, Sagrada Família, Park Güell",
   "No shopping stops and no optional-extras pressure; guide and driver tips included",
   "Travel insurance (up to KRW 300 million cover) and a 24-hour emergency line"
  ],
  "exc": [
   "개인 경비 · 음료 · 주류",
   "1인 1실 사용 시 싱글차지",
   "자유시간 식사 · 쇼핑",
   "선택 관광 · 추가 입장료 (플라멩코 공연 · 코르도바 당일 · 놀라운 피카소 미술관)",
   "비자 발급 비용 (필요 시)",
   "초과 수하물 요금",
   "천재지변 · 파업 · 결항에 따른 추가 비용"
  ],
  "excEn": [
   "Personal expenses, drinks and alcohol",
   "Single supplement",
   "Meals during free time and shopping",
   "Optional tours and extra admissions (flamenco show, Córdoba day trip, Picasso Museum)",
   "Visa fees where required",
   "Excess baggage",
   "Additional costs from weather, strikes or cancelled services"
  ],
  "tags": [
   "#이베리아일주",
   "#알함브라",
   "#사그라다파밀리아"
  ],
  "dep": {
   "ko": "매주 화요일 출발 · 최소 4명",
   "en": "Every Tuesday · from 4 travellers"
  },
  "city": {
   "ko": "서울·인천",
   "en": "Seoul · Incheon"
  },
  "tz": "Europe/Madrid",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "leader",
   "roomshare"
  ],
  "guide": true
 },
 {
  "code": "MTA-OB-EEALL",
  "ko": "[동유럽·발칸 전국일주 11일] 체코(프라하) · 오스트리아(빈·할슈타트) · 헝가리(부다페스트) · 크로아티아(자그레브·플리트비체·두브로브니크)",
  "en": "[Central Europe & Balkans Grand Tour 11 Days] Czechia (Prague) · Austria (Vienna, Hallstatt) · Hungary (Budapest) · Croatia (Zagreb, Plitvice, Dubrovnik)",
  "zh": "[中东欧·巴尔干全国一周11天] 捷克（布拉格）·奥地利（维也纳·哈尔施塔特）·匈牙利（布达佩斯）·克罗地亚（萨格勒布·十六湖·杜布罗夫尼克）",
  "zhTw": "[中東歐·巴爾幹全國一週11天] 捷克（布拉格）·奧地利（維也納·哈修塔特）·匈牙利（布達佩斯）·克羅埃西亞（札格瑞布·十六湖·杜布羅夫尼克）",
  "ja": "[中東欧・バルカン全国一周11日] チェコ（プラハ）・オーストリア（ウィーン・ハルシュタット）・ハンガリー（ブダペスト）・クロアチア（ザグレブ・プリトヴィツェ・ドゥブロヴニク）",
  "region": "europe",
  "subregion": "east",
  "style": [
   "senior",
   "group"
  ],
  "days": 11,
  "nights": 10,
  "dur": "",
  "price": null,
  "photo": "images/world/eur01.webp",
  "badge": "전국일주 11일",
  "min": 4,
  "priv": true,
  "three": true,
  "sum": "프라하 성과 카를교, 구시가지 광장의 천문시계에서 시작해 체스키 크룸로프의 붉은 지붕 골목을 지나 빈에 닿습니다. 쇤브룬 궁전과 벨베데레, 할슈타트 호숫가 마을을 거쳐 부다페스트의 국회의사당과 어부의 요새, 다뉴브 야경을 봅니다. 마지막은 발칸 — 자그레브에서 플리트비체 16호수의 폭포 길을 걷고, 성벽으로 둘러싸인 두브로브니크 구시가지와 아드리아해에서 여정을 닫습니다. 10박 11일, 4~5성급 호텔 2인 1실(1인 룸조인 가능), 전담 인솔자 동행, 입장료와 동유럽 특식이 포함된 노쇼핑·노옵션 상품입니다.",
  "sumEn": "Prague Castle, the Charles Bridge and the astronomical clock of the Old Town Square open the trip; Český Krumlov’s red roofs lead to Vienna for Schönbrunn and the Belvedere, then Hallstatt on its lake and Budapest with its parliament, Fisherman’s Bastion and Danube at night. The Balkans close it — Zagreb, the waterfall boardwalks of Plitvice, and the walled old town of Dubrovnik on the Adriatic. Ten nights and eleven days, 4–5 star hotels in twin rooms with a single-room share option, a dedicated tour leader, admissions and Central European speciality meals included — no shopping stops, no optional extras.",
  "sumZh": "布拉格城堡与查理大桥、老城广场天文钟开场，经克鲁姆洛夫的红屋顶小巷到维也纳，看美泉宫与美景宫，再经哈尔施塔特湖畔小镇到布达佩斯，国会大厦、渔人堡与多瑙河夜景一路相连。最后是巴尔干——萨格勒布、十六湖瀑布木栈道，以及被城墙环抱的杜布罗夫尼克老城，在亚得里亚海收尾。10晚11天，4~5星酒店双人间（可单人拼房），专职领队，含门票与中东欧特色餐，无购物、无自费。",
  "sumJa": "プラハ城とカレル橋、旧市街広場の天文時計から始め、チェスキー・クルムロフの赤い屋根の路地を経てウィーンへ。シェーンブルン宮殿とベルヴェデーレ、ハルシュタットの湖畔の村、ブダペストの国会議事堂と漁夫の砦、ドナウ川の夜景へ。最後はバルカン——ザグレブ、プリトヴィツェ16湖の滝の木道、城壁に囲まれたドゥブロヴニク旧市街でアドリア海に締めくくります。10泊11日、4〜5つ星ホテル2名1室（1名相部屋可）、専任添乗員、入場料と中東欧料理込み。",
  "it": [
   "1일차 인천 → 프라하 — 인천국제공항 집결 · 수속 · 인천 출발 — 프라하 약 14시간(경유) · 프라하 도착 · 전용차량 · 호텔 체크인 · 석식",
   "2일차 프라하 — 성 · 카를교 · 구시가지 — 호텔 조식 · 프라하 성 · 성 비투스 대성당 · 황금소로 · 중식 굴라시 · 카를교 · 말라스트라나",
   "3일차 프라하 → 체스키크룸로프 → 빈 — 호텔 조식 · 체크아웃 · 체스키크룸로프 이동 — 약 2시간 30분 · 성 · 구시가지 골목 · 블타바 강 · 중식 체코 향토식",
   "4일차 빈 — 쇤브룬 · 벨베데레 — 호텔 조식 · 쇤브룬 궁전 · 정원 · 글로리에테 · 중식 슈니첼 · 벨베데레 · 클림트 〈키스〉",
   "5일차 빈 → 할슈타트 → 부다페스트 — 호텔 조식 · 체크아웃 · 할슈타트 이동 — 약 3시간 30분 · 할슈타트 전망대 · 호숫가 마을 · 중식 호수 생선",
   "6일차 부다페스트 — 국회 · 어부의 요새 — 호텔 조식 · 국회의사당(내부 투어) · 다뉴브 신발 · 중식 구야시 · 부다 성 · 어부의 요새 · 마티아스 성당",
   "7일차 부다페스트 → 자그레브 — 호텔 조식 · 체크아웃 · 열차 부다페스트 → 자그레브(약 6시간 30분) · 자그레브 도착 · 호텔 체크인 · 반 옐라치치 광장 · 성 마르코 성당 · 돌라츠 시장",
   "8일차 자그레브 → 플리트비체 — 호텔 조식 · 체크아웃 · 플리트비체 이동 — 약 2시간 30분 · 플리트비체 16호수 — 상부 호수 산책 · 중식 공원 내",
   "9일차 플리트비체 → 두브로브니크 — 호텔 조식 · 체크아웃 · 두브로브니크 이동 — 약 6시간(스플리트 경유) · 스플리트 중식 · 디오클레티아누스 궁전 · 두브로브니크 도착 · 성벽 위 산책",
   "10일차 두브로브니크 — 성벽 · 로쿠룸섬 — 호텔 조식 · 성벽 한 바퀴 · 성 이반 요새 · 로쿠룸 섬 페리 · 수도원 정원 · 중식",
   "11일차 두브로브니크 → 인천 — 호텔 조식 · 체크아웃 · 두브로브니크 공항 · 수속 · 두브로브니크 출발 — 인천 약 15시간(경유) · 인천국제공항 도착 · 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Prague — Meet at Incheon, check-in · Depart Incheon, about 14 h to Prague · Arrive Prague, private coach · Hotel check-in and dinner",
   "Day 2 Prague — the castle, Charles Bridge, the old town — Breakfast · Prague Castle, St Vitus cathedral and Golden Lane · Goulash lunch · Charles Bridge and Malá Strana",
   "Day 3 Prague → Český Krumlov → Vienna — Breakfast and check-out · Drive to Český Krumlov — about 2 h 30 min · The castle, old-town lanes and the Vltava bend · Czech local lunch",
   "Day 4 Vienna — Schönbrunn and the Belvedere — Breakfast · Schönbrunn palace, gardens and Gloriette · Schnitzel lunch · Belvedere and Klimt’s The Kiss",
   "Day 5 Vienna → Hallstatt → Budapest — Breakfast and check-out · Drive to Hallstatt — about 3 h 30 min · The Hallstatt viewpoint and lakeside village · Lake fish lunch",
   "Day 6 Budapest — parliament and Fisherman’s Bastion — Breakfast · The parliament interior and the Shoes on the Danube · Gulyás lunch · Buda Castle, Fisherman’s Bastion and Matthias church",
   "Day 7 Budapest → Zagreb — Breakfast and check-out · Train Budapest to Zagreb (about 6 h 30 min) · Arrive Zagreb, hotel check-in · Ban Jelačić square, St Mark’s church and Dolac market",
   "Day 8 Zagreb → Plitvice — Breakfast and check-out · Drive to Plitvice — about 2 h 30 min · Plitvice — the upper lakes boardwalk · Lunch in the park",
   "Day 9 Plitvice → Dubrovnik — Breakfast and check-out · Drive to Dubrovnik via Split — about 6 h · Split lunch and Diocletian’s palace · Arrive Dubrovnik and walk the walls",
   "Day 10 Dubrovnik — the walls and Lokrum — Breakfast · Complete circuit of the walls and Fort St Ivan · Ferry to Lokrum and the monastery gardens · Lunch",
   "Day 11 Dubrovnik → Incheon — Breakfast and check-out · Dubrovnik airport, check-in · Depart Dubrovnik, about 15 h to Incheon · Arrive Incheon the next day, tour ends"
  ],
  "inc": [
   "인천 ↔ 프라하 / 두브로브니크 ↔ 인천 국제선 항공료 · 유류할증료 · 공항세",
   "구간 이동 — 프라하→체스키크룸로프→빈 버스 · 빈→할슈타트→부다페스트 버스 · 부다페스트→자그레브 열차 · 자그레브→플리트비체→두브로브니크 버스",
   "호텔 10박 (2인 1실 트윈 · 조식 포함) — 프라하 2박 · 빈 2박 · 부다페스트 2박 · 자그레브 1박 · 플리트비체 1박 · 두브로브니크 2박",
   "1인 룸조인 가능 — 같은 성별 여행자와 2인실을 함께 사용, 룸조인이 어려우면 1인실(싱글차지)로 안내",
   "전담 인솔자 전 일정 동행 + 현지 가이드 · 전용차량(공항·역·호텔 송영 포함)",
   "일정표 기재 식사 (조식 10 · 중식 11 · 석식 10) — 프라하 굴라시 · 빈 슈니첼 · 할슈타트 호수 생선 · 부다페스트 구야시 · 자그레브 체바피 · 두브로브니크 해산물",
   "관광지 입장료 — 프라하 성·성 비투스 대성당 · 체스키크룸로프 성 · 쇤브룬 궁전 · 벨베데레 · 할슈타트 전망 · 부다페스트 국회의사당 · 어부의 요새 · 플리트비체 국립공원 · 두브로브니크 성벽",
   "노쇼핑 · 노옵션 — 쇼핑센터·강제 옵션 없음, 가이드·기사 팁 포함",
   "여행자보험 (해외여행자보험 · 최대 3억 원 보장) · 24시간 긴급 연락"
  ],
  "incEn": [
   "International flights Incheon–Prague and Dubrovnik–Incheon, fuel surcharge and airport taxes",
   "Sectors — coach Prague–Český Krumlov–Vienna, coach Vienna–Hallstatt–Budapest, train Budapest–Zagreb, coach Zagreb–Plitvice–Dubrovnik",
   "Ten hotel nights in twin rooms with breakfast — Prague 2, Vienna 2, Budapest 2, Zagreb 1, Plitvice 1, Dubrovnik 2",
   "Single room share available — solo guests share a twin with a same-gender traveller, otherwise a single room with supplement",
   "A dedicated Korean-speaking tour leader throughout with local guides and private vehicles",
   "Meals as listed (10 breakfasts, 11 lunches, 10 dinners) — Prague goulash, Vienna schnitzel, Hallstatt lake fish, Budapest gulyás, Zagreb ćevapi, Dubrovnik seafood",
   "Admissions — Prague Castle and St Vitus, Český Krumlov castle, Schönbrunn, Belvedere, Hallstatt viewpoint, Hungarian parliament, Fisherman’s Bastion, Plitvice national park, Dubrovnik walls",
   "No shopping stops and no optional-extras pressure; guide and driver tips included",
   "Travel insurance (up to KRW 300 million cover) and a 24-hour emergency line"
  ],
  "exc": [
   "개인 경비 · 음료 · 주류",
   "1인 1실 사용 시 싱글차지",
   "자유시간 식사 · 쇼핑",
   "선택 관광 · 추가 입장료 (빈 오페라 · 부다페스트 온천 · 두브로브니크 케이블카)",
   "비자 발급 비용 (필요 시)",
   "초과 수하물 요금",
   "천재지변 · 파업 · 결항에 따른 추가 비용"
  ],
  "excEn": [
   "Personal expenses, drinks and alcohol",
   "Single supplement",
   "Meals during free time and shopping",
   "Optional tours and extra admissions (Vienna opera, Budapest baths, Dubrovnik cable car)",
   "Visa fees where required",
   "Excess baggage",
   "Additional costs from weather, strikes or cancelled services"
  ],
  "tags": [
   "#동유럽일주",
   "#발칸",
   "#플리트비체"
  ],
  "dep": {
   "ko": "매주 월요일 출발 · 최소 4명",
   "en": "Every Monday · from 4 travellers"
  },
  "city": {
   "ko": "서울·인천",
   "en": "Seoul · Incheon"
  },
  "tz": "Europe/Prague",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "leader",
   "roomshare"
  ],
  "guide": true
 },
 {
  "code": "MTA-OB-NEALL",
  "ko": "[북유럽 4국 전국일주 10일] 덴마크(코펜하겐) · 노르웨이(오슬로·베르겐·피오르) · 스웨덴(스톡홀름) · 핀란드(헬싱키)",
  "en": "[Nordic Grand Tour 10 Days] Denmark (Copenhagen) · Norway (Oslo, Bergen, the fjords) · Sweden (Stockholm) · Finland (Helsinki)",
  "zh": "[北欧四国全国一周10天] 丹麦（哥本哈根）·挪威（奥斯陆·卑尔根·峡湾）·瑞典（斯德哥尔摩）·芬兰（赫尔辛基）",
  "zhTw": "[北歐四國全國一週10天] 丹麥（哥本哈根）·挪威（奧斯陸·卑爾根·峽灣）·瑞典（斯德哥爾摩）·芬蘭（赫爾辛基）",
  "ja": "[北欧4カ国全国一周10日] デンマーク（コペンハーゲン）・ノルウェー（オスロ・ベルゲン・フィヨルド）・スウェーデン（ストックホルム）・フィンランド（ヘルシンキ）",
  "region": "europe",
  "subregion": "north",
  "style": [
   "senior",
   "group"
  ],
  "days": 10,
  "nights": 9,
  "dur": "",
  "price": null,
  "photo": "images/overseas/no01-a.webp",
  "badge": "전국일주 10일",
  "min": 4,
  "priv": true,
  "three": true,
  "sum": "코펜하겐의 뉴하운 항구와 인어공주 동상에서 시작해, 야간 페리로 오슬로에 건너가 비겔란 조각공원과 오페라하우스를 봅니다. 베르겐 철도로 설산 고원을 넘어 베르겐에 닿으면 브뤼겐 항구와 피오르 투어 — 나에뢰이·플롬의 절벽과 폭포를 배로 지납니다. 스톡홀름의 바사 박물관과 감라스탄, 발트해 크루즈로 헬싱키에 닿아 수오멘린나 해상 요새와 헬싱키 대성당으로 네 나라를 잇는 9박 10일입니다. 4~5성급 호텔 2인 1실(1인 룸조인 가능), 전담 인솔자 동행, 입장료와 북유럽 특식이 포함된 노쇼핑·노옵션 상품입니다.",
  "sumEn": "Copenhagen opens at Nyhavn and the Little Mermaid, and an overnight ferry crosses to Oslo for the Vigeland sculpture park and the opera house. The Bergen railway climbs the high plateau to Bergen, where Bryggen and a fjord cruise pass the cliffs and waterfalls of Nærøyfjord and Flåm. Stockholm brings the Vasa museum and Gamla Stan, a Baltic cruise reaches Helsinki, and Suomenlinna and the cathedral close a four-country loop in nine nights. 4–5 star hotels in twin rooms with a single-room share option, a dedicated tour leader, admissions and Nordic speciality meals included — no shopping stops, no optional extras.",
  "sumZh": "哥本哈根新港与小美人鱼开场，夜船渡海到奥斯陆，看维格兰雕塑公园与歌剧院。卑尔根铁路翻越高原到卑尔根，布吕根木屋与峡湾游船经过奈略峡湾、弗洛姆的断崖与瀑布。斯德哥尔摩的瓦萨沉船博物馆与老城，再乘波罗的海游轮到赫尔辛基，芬兰堡海上要塞与大教堂把四国连成一线。9晚10天，4~5星酒店双人间（可单人拼房），专职领队，含门票与北欧特色餐，无购物、无自费。",
  "sumJa": "コペンハーゲンのニューハウンと人魚姫から始め、夜行フェリーでオスロへ。ヴィーゲラン公園とオペラハウスを見て、ベルゲン鉄道で高原を越えベルゲンへ。ブリッゲンとフィヨルド遊覧でネーロイフィヨルド、フロムの崖と滝を巡ります。ストックホルムのヴァーサ号博物館とガムラスタン、バルト海クルーズでヘルシンキへ。スオメンリンナの海要塞と大聖堂で4カ国を結ぶ9泊10日。4〜5つ星ホテル2名1室（1名相部屋可）、専任添乗員、入場料と北欧料理込み。",
  "it": [
   "1일차 인천 → 코펜하겐 — 인천국제공항 집결 · 수속 · 인천 출발 — 코펜하겐 약 14시간(경유) · 코펜하겐 도착 · 전용차량 · 호텔 체크인 · 석식",
   "2일차 코펜하겐 — 뉴하운 · 인어공주 — 호텔 조식 · 뉴하운 항구 · 아말리엔보르 궁전 · 인어공주 동상 · 게피온 분수 · 중식 스뫼르레브뢰드",
   "3일차 코펜하겐 → 오슬로 (야간 페리) — 호텔 조식 · 체크아웃 · 크리스티안보르 궁전 · 운하 투어 · 중식 · 자유시간 · 항구 이동",
   "4일차 오슬로 — 비겔란 · 오페라하우스 — 선상 조식 · 오슬로 도착 · 호텔 짐 보관 · 비겔란 조각공원 · 중식 노르웨이 연어 · 오슬로 오페라하우스 지붕 산책",
   "5일차 오슬로 → 베르겐 (베르겐철도) — 호텔 조식 · 오슬로역 · 베르겐철도 출발 — 약 7시간 · 핀세 고원 · 폭포 정차 · 베르겐 도착 · 브뤼겐 항구",
   "6일차 베르겐 — 나에뢰이 피오르 · 플롬 — 호텔 조식 · 플롬 이동 — 산악열차 · 플롬 철도 · 절벽과 폭포 · 중식 · 나에뢰이 피오르 크루즈",
   "7일차 베르겐 → 오슬로 → 스톡홀름 — 호텔 조식 · 체크아웃 · 베르겐 철도 오슬로(약 7시간) · 오슬로 공항 · 국내선 스톡홀름(약 1시간) · 스톡홀름 도착 · 감라스탄 산책",
   "8일차 스톡홀름 — 바사 · 시청사 — 호텔 조식 · 바사 박물관 — 1628년 인양선 · 스톡홀름 시청사 · 황금홀 · 중식",
   "9일차 스톡홀름 → 헬싱키 (크루즈) — 호텔 조식 · 체크아웃 · 스톡홀름 항 · 실야 라인 승선 · 선상 중식 · 군도 유람 · 헬싱키 도착 · 수오멘린나 페리",
   "10일차 헬싱키 → 인천 — 호텔 조식 · 체크아웃 · 헬싱키 대성당 · 우스펜스키 성당 · 시장 · 중식 로히케itto · 반타 공항 · 수속"
  ],
  "itEn": [
   "Day 1 Incheon → Copenhagen — Meet at Incheon, check-in · Depart Incheon, about 14 h to Copenhagen · Arrive Copenhagen, private coach · Hotel check-in and dinner",
   "Day 2 Copenhagen — Nyhavn and the Little Mermaid — Breakfast · Nyhavn harbour and Amalienborg palace · The Little Mermaid and Gefion fountain · Smørrebrød lunch",
   "Day 3 Copenhagen → Oslo by night ferry — Breakfast and check-out · Christiansborg palace and a canal tour · Lunch · Free time, then to the terminal",
   "Day 4 Oslo — Vigeland and the opera house — Breakfast on board, arrive Oslo · Drop bags, then the Vigeland sculpture park · Salmon lunch · Walk the roof of the Oslo opera house",
   "Day 5 Oslo → Bergen by rail — Breakfast and Oslo station · Bergen railway departs, about 7 h · The Finse plateau and waterfall stops · Arrive Bergen and Bryggen wharf",
   "Day 6 Bergen — Nærøyfjord and Flåm — Breakfast · To Flåm by mountain railway · The Flåm railway past cliffs and waterfalls · Lunch and the Nærøyfjord cruise",
   "Day 7 Bergen → Oslo → Stockholm — Breakfast and check-out · Bergen railway to Oslo (about 7 h) · Oslo airport, flight to Stockholm (about 1 h) · Arrive Stockholm and walk Gamla Stan",
   "Day 8 Stockholm — Vasa and the city hall — Breakfast · The Vasa museum and its 1628 warship · Stockholm city hall and the Golden Hall · Lunch",
   "Day 9 Stockholm → Helsinki by cruise — Breakfast and check-out · Stockholm terminal, board the Silja Line · Lunch on board through the archipelago · Arrive Helsinki and ferry to Suomenlinna",
   "Day 10 Helsinki → Incheon — Breakfast and check-out · Helsinki cathedral, Uspenski cathedral and the market · Lohikeitto lunch · Vantaa airport, check-in"
  ],
  "inc": [
   "인천 ↔ 코펜하겐 / 헬싱키 ↔ 인천 국제선 항공료 · 유류할증료 · 공항세",
   "구간 이동 — 코펜하겐→오슬로 야간 페리(2인 1실 외항선) · 오슬로→베르겐 베르겐철도 지정석 · 베르겐→오슬로 · 오슬로→스톡홀름 항공 · 스톡홀름→헬싱키 실야 라인 크루즈(2인 1실)",
   "호텔 9박 (2인 1실 트윈 · 조식 포함) — 코펜하겐 2박 · 오슬로 2박 · 베르겐 2박 · 스톡홀름 2박 · 헬싱키 1박 (페리·크루즈 1박 별도)",
   "1인 룸조인 가능 — 같은 성별 여행자와 2인실을 함께 사용, 룸조인이 어려우면 1인실(싱글차지)로 안내",
   "전담 인솔자 전 일정 동행 + 현지 가이드 · 전용차량(공항·항구·역·호텔 송영 포함)",
   "일정표 기재 식사 (조식 9 · 중식 10 · 석식 10) — 덴마크 스뫼르레브뢰드 · 노르웨이 연어 · 베르겐 해산물 · 스웨덴 미트볼 · 핀란드 로히케itto",
   "관광지 입장료 — 티볼리(선택) · 비겔란 공원 · 오슬로 오페라하우스 · 베르겐철도 · 나에뢰이 피오르 크루즈 · 플롬 철도 · 바사 박물관 · 시청사 · 수오멘린나 페리",
   "노쇼핑 · 노옵션 — 쇼핑센터·강제 옵션 없음, 가이드·기사 팁 포함",
   "여행자보험 (해외여행자보험 · 최대 3억 원 보장) · 24시간 긴급 연락"
  ],
  "incEn": [
   "International flights Incheon–Copenhagen and Helsinki–Incheon, fuel surcharge and airport taxes",
   "Sectors — overnight ferry Copenhagen–Oslo (twin cabin), Bergen railway with reserved seats, Bergen–Oslo rail, Oslo–Stockholm flight, Silja Line cruise Stockholm–Helsinki (twin cabin)",
   "Nine hotel nights in twin rooms with breakfast — Copenhagen 2, Oslo 2, Bergen 2, Stockholm 2, Helsinki 1, plus a ferry and cruise night",
   "Single room share available — solo guests share a twin with a same-gender traveller, otherwise a single room with supplement",
   "A dedicated Korean-speaking tour leader throughout with local guides and private vehicles",
   "Meals as listed (9 breakfasts, 10 lunches, 10 dinners) — Danish smørrebrød, Norwegian salmon, Bergen seafood, Swedish meatballs, Finnish lohikeitto",
   "Admissions — Vigeland park, Oslo opera house, Bergen railway, Nærøyfjord cruise, Flåm railway, Vasa museum, Stockholm city hall, Suomenlinna ferry",
   "No shopping stops and no optional-extras pressure; guide and driver tips included",
   "Travel insurance (up to KRW 300 million cover) and a 24-hour emergency line"
  ],
  "exc": [
   "개인 경비 · 음료 · 주류",
   "1인 1실 사용 시 싱글차지 · 페리·크루즈 싱글 캐빈 차지",
   "자유시간 식사 · 쇼핑",
   "선택 관광 · 추가 입장료 (티볼리 · 노르웨이 인 더 월드 · 사우나)",
   "비자 발급 비용 (필요 시)",
   "초과 수하물 요금",
   "천재지변 · 결항 · 폭설에 따른 추가 비용"
  ],
  "excEn": [
   "Personal expenses, drinks and alcohol",
   "Single supplement for hotels, ferry and cruise cabins",
   "Meals during free time and shopping",
   "Optional tours and extra admissions (Tivoli, Norway in a Nutshell extras, sauna)",
   "Visa fees where required",
   "Excess baggage",
   "Additional costs from weather, cancelled services or heavy snow"
  ],
  "tags": [
   "#북유럽일주",
   "#피오르",
   "#4국종단"
  ],
  "dep": {
   "ko": "매주 금요일 출발 · 최소 4명",
   "en": "Every Friday · from 4 travellers"
  },
  "city": {
   "ko": "서울·인천",
   "en": "Seoul · Incheon"
  },
  "tz": "Europe/Oslo",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "leader",
   "roomshare"
  ],
  "guide": true
 },
 {
  "code": "MTA-OB-TRALL",
  "ko": "[튀르키예 전국일주 10일] 이스탄불 · 카파도키아 · 콘야 · 파묵칼레 · 에페소 · 안탈리아 종단",
  "en": "[Türkiye Grand Tour 10 Days] Istanbul · Cappadocia · Konya · Pamukkale · Ephesus · Antalya",
  "zh": "[土耳其全国一周10天] 伊斯坦布尔·卡帕多奇亚·孔亚·棉花堡·以弗所·安塔利亚",
  "zhTw": "[土耳其全國一週10天] 伊斯坦堡·卡帕多奇亞·孔亞·棉堡·以弗所·安塔利亞",
  "ja": "[トルコ全国一周10日] イスタンブール・カッパドキア・コンヤ・パムッカレ・エフェソス・アンタルヤ",
  "region": "europe",
  "subregion": "caucasus_med",
  "style": [
   "senior",
   "group"
  ],
  "days": 10,
  "nights": 9,
  "dur": "",
  "price": null,
  "photo": "images/overseas/tr01-a.webp",
  "badge": "전국일주 10일",
  "min": 4,
  "priv": true,
  "three": true,
  "sum": "이스탄불에서 아야소피아와 블루모스크, 톱카프 궁전과 그랜드 바자르, 보스포루스 유람선으로 두 대륙을 오갑니다. 국내선으로 카파도키아에 들어가 새벽 열기구 아래 기둥 바위 계곡을 보고, 지하도시와 우치히사르 성채를 지나 콘야 메블라나 사원에서 수피의 도시를 만납니다. 파묵칼레 하얀 석회 계단과 히에라폴리스, 에페소 고대도시, 지중해 안탈리아의 올드타운과 폭포로 튀르키예를 서에서 남으로 종주합니다. 9박 10일, 4~5성급 호텔 2인 1실(1인 룸조인 가능), 전담 인솔자 동행, 열기구와 입장료, 튀르키예 특식이 포함된 노쇼핑·노옵션 상품입니다.",
  "sumEn": "Istanbul moves between two continents with Hagia Sophia, the Blue Mosque, Topkapı, the Grand Bazaar and a Bosphorus cruise. Fly to Cappadocia for the fairy chimneys under dawn balloons, the underground city and Uçhisar castle, then Konya’s Mevlana shrine for the Sufi city. Pamukkale’s white terraces and Hierapolis, the ruins of Ephesus and Antalya’s old town and waterfalls close a west-to-south crossing. Nine nights and ten days, 4–5 star hotels in twin rooms with a single-room share option, a dedicated tour leader, balloon flight, admissions and Turkish speciality meals included — no shopping stops, no optional extras.",
  "sumZh": "伊斯坦布尔在圣索菲亚、蓝色清真寺、托普卡帕宫、大巴扎与博斯普鲁斯游船之间往返两大洲。飞往卡帕多奇亚，在晨光热气球下看精灵烟囱谷、地下城与乌奇希萨尔城堡，再到孔亚梅夫拉纳圣殿体会苏菲之城。棉堡白色钙华梯田与希拉波利斯、以弗所古城、安塔利亚老城与瀑布，把土耳其从西到南走一遍。9晚10天，4~5星酒店双人间（可单人拼房），专职领队，含热气球与门票、土耳其特色餐，无购物、无自费。",
  "sumJa": "イスタンブールではアヤソフィア、ブルーモスク、トプカプ宮殿、グランドバザール、ボスポラス遊覧船で二つの大陸を行き来します。国内線でカッパドキアへ入り、夜明けの気球の下に妖精の煙突の谷、地下都市とウチヒサル城。コンヤのメヴラーナ聖廟でスーフィーの都に触れ、パムッカレの白い石灰段丘とヒエラポリス、エフェソス遺跡、地中海アンタルヤの旧市街と滝で西から南へ縦断します。9泊10日、4〜5つ星ホテル2名1室（1名相部屋可）、専任添乗員、気球と入場料、トルコ料理込み。",
  "it": [
   "1일차 인천 → 이스탄불 — 인천국제공항 집결 · 수속 · 인천 출발 — 이스탄불 약 11시간 · 이스탄불 공항 도착 · 전용차량 · 호텔 체크인 · 석식",
   "2일차 이스탄불 — 아야소피아 · 블루모스크 — 호텔 조식 · 아야소피아 · 블루모스크 · 히포드롬 · 바실리카 시스턴 · 중식 케밥",
   "3일차 이스탄불 — 보스포루스 · 갈라타 — 호텔 조식 · 돌마바흐체 궁전 외관 · 오르타쾨이 · 보스포루스 유람선 — 두 대륙 · 중식 발릭 에크메크",
   "4일차 이스탄불 → 카파도키아 — 호텔 조식 · 체크아웃 · 국내선 이스탄불 → 카이세리(약 1시간 30분) · 카파도키아 이동 · 중식 · 데블린트 계곡 · 파샤바 계곡",
   "5일차 카파도키아 — 열기구 · 지하도시 — 열기구 픽업 · 기구 탑승 · 호텔 복귀 · 조식 · 카이막르 지하도시 · 아바노스 도자기 마을 · 중식",
   "6일차 카파도키아 → 콘야 → 파묵칼레 — 호텔 조식 · 체크아웃 · 콘야 이동 — 약 3시간 · 메블라나 사원 · 수피 수도원 · 중식 에트리 에크메크",
   "7일차 파묵칼레 → 에페소 → 쿠샤다스 — 호텔 조식 · 파묵칼레 석회 계단 · 히에라폴리스 · 에페소 이동 — 약 3시간 · 에페소 고대도시 — 셀수스 도서관·대극장",
   "8일차 쿠샤다스 → 안탈리아 — 호텔 조식 · 체크아웃 · 안탈리아 이동 — 약 6시간(지중해 해안) · 중식 지중해 해산물 · 안탈리아 올드타운 · 하드리아누스 문",
   "9일차 안탈리아 — 아스펜도스 · 자유 — 호텔 조식 · 아스펜도스 원형극장 · 아스펜도스 수도교 · 중식 · 칼레이치 골목 · 마리나 자유시간",
   "10일차 안탈리아 → 인천 — 호텔 조식 · 체크아웃 · 안탈리아 공항 · 경유편 수속 · 안탈리아 출발 — 인천 약 13시간(경유) · 인천국제공항 도착 · 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Istanbul — Meet at Incheon, check-in · Depart Incheon, about 11 h to Istanbul · Arrive Istanbul airport, private coach · Hotel check-in and dinner",
   "Day 2 Istanbul — Hagia Sophia and the Blue Mosque — Breakfast · Hagia Sophia and the Blue Mosque · The Hippodrome and Basilica Cistern · Kebab lunch",
   "Day 3 Istanbul — the Bosphorus and Galata — Breakfast · Dolmabahçe exterior and Ortaköy · Bosphorus cruise between two continents · Balık ekmek lunch",
   "Day 4 Istanbul → Cappadocia — Breakfast and check-out · Flight Istanbul to Kayseri (about 1 h 30 min) · Transfer into Cappadocia, lunch · Devrent and Paşabağ valleys",
   "Day 5 Cappadocia — balloons and the underground city — Balloon pickup and flight · Back to the hotel for breakfast · Kaymaklı underground city and Avanos pottery · Lunch",
   "Day 6 Cappadocia → Konya → Pamukkale — Breakfast and check-out · Drive to Konya — about 3 h · The Mevlana shrine and Sufi lodge · Etli ekmek lunch",
   "Day 7 Pamukkale → Ephesus → Kuşadası — Breakfast · Pamukkale terraces and Hierapolis · Drive to Ephesus — about 3 h · Ephesus — Library of Celsus and the great theatre",
   "Day 8 Kuşadası → Antalya — Breakfast and check-out · Drive to Antalya along the Mediterranean — about 6 h · Mediterranean seafood lunch · Antalya old town and Hadrian’s Gate",
   "Day 9 Antalya — Aspendos and free time — Breakfast · Aspendos theatre and aqueduct · Lunch · Kaleiçi lanes and the marina, free time",
   "Day 10 Antalya → Incheon — Breakfast and check-out · Antalya airport, connecting check-in · Depart Antalya, about 13 h to Incheon · Arrive Incheon the next day, tour ends"
  ],
  "inc": [
   "인천 ↔ 이스탄불 / 안탈리아 ↔ 인천 국제선 항공료 · 유류할증료 · 공항세",
   "국내선 1구간 — 이스탄불→카이세리(카파도키아) · 구간 버스(카파도키아–콘야–파묵칼레–에페소–안탈리아)",
   "호텔 9박 (2인 1실 트윈 · 조식 포함) — 이스탄불 3박 · 카파도키아 2박 · 콘야 1박 · 파묵칼레 1박 · 쿠샤다스 1박 · 안탈리아 1박",
   "1인 룸조인 가능 — 같은 성별 여행자와 2인실을 함께 사용, 룸조인이 어려우면 1인실(싱글차지)로 안내",
   "전담 인솔자 전 일정 동행 + 현지 가이드 · 전용차량(공항·호텔·관광지 송영 포함)",
   "일정표 기재 식사 (조식 9 · 중식 10 · 석식 9) — 이스탄불 케밥 · 카파도키아 테스트 케밥 · 콘야 에트리 에크메크 · 안탈리아 해산물",
   "관광지 입장료 — 아야소피아 · 블루모스크 · 톱카프 궁전 · 보스포루스 유람선 · 카파도키아 열기구(1회) · 지하도시 · 메블라나 사원 · 파묵칼레·히에라폴리스 · 에페소 고대도시 · 안탈리아 폭포",
   "노쇼핑 · 노옵션 — 쇼핑센터·강제 옵션 없음(가죽·도자기 공방 방문 없음), 가이드·기사 팁 포함",
   "여행자보험 (해외여행자보험 · 최대 3억 원 보장) · 24시간 긴급 연락"
  ],
  "incEn": [
   "International flights Incheon–Istanbul and Antalya–Incheon, fuel surcharge and airport taxes",
   "One domestic flight Istanbul–Kayseri and coach sectors Cappadocia–Konya–Pamukkale–Ephesus–Antalya",
   "Nine hotel nights in twin rooms with breakfast — Istanbul 3, Cappadocia 2, Konya 1, Pamukkale 1, Kuşadası 1, Antalya 1",
   "Single room share available — solo guests share a twin with a same-gender traveller, otherwise a single room with supplement",
   "A dedicated Korean-speaking tour leader throughout with local guides and private vehicles",
   "Meals as listed (9 breakfasts, 10 lunches, 9 dinners) — Istanbul kebab, Cappadocian testi kebab, Konya etli ekmek, Antalya seafood",
   "Admissions — Hagia Sophia, Blue Mosque, Topkapı palace, Bosphorus cruise, one balloon flight, underground city, Mevlana shrine, Pamukkale and Hierapolis, Ephesus, Antalya waterfalls",
   "No shopping stops and no optional-extras pressure (no leather or ceramics workshop calls); guide and driver tips included",
   "Travel insurance (up to KRW 300 million cover) and a 24-hour emergency line"
  ],
  "exc": [
   "개인 경비 · 음료 · 주류",
   "1인 1실 사용 시 싱글차지",
   "자유시간 식사 · 쇼핑",
   "선택 관광 · 추가 입장료 (터키 목욕탕 · 돌마바흐체 궁전 · 열기구 추가 1회)",
   "튀르키예 비자 (한국 여권은 무비자 90일)",
   "초과 수하물 요금",
   "천재지변 · 결항 · 강풍으로 인한 열기구 결항에 따른 추가 비용"
  ],
  "excEn": [
   "Personal expenses, drinks and alcohol",
   "Single supplement",
   "Meals during free time and shopping",
   "Optional tours and extra admissions (Turkish bath, Dolmabahçe palace, a second balloon flight)",
   "Visa where required (Korean passport holders travel visa-free for 90 days)",
   "Excess baggage",
   "Additional costs from weather, cancelled flights or balloon groundings"
  ],
  "tags": [
   "#튀르키예일주",
   "#카파도키아열기구",
   "#에페소"
  ],
  "dep": {
   "ko": "매주 화·토요일 출발 · 최소 4명",
   "en": "Tuesdays and Saturdays · from 4 travellers"
  },
  "city": {
   "ko": "서울·인천",
   "en": "Seoul · Incheon"
  },
  "tz": "Europe/Istanbul",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "leader",
   "roomshare"
  ],
  "guide": true
 },
 {
  "code": "MTA-OB-USALL",
  "ko": "[미국 전국일주 14일] 뉴욕 · 워싱턴 · 라스베이거스 · 그랜드캐년 · 로스앤젤레스 · 샌프란시스코 횡단",
  "en": "[USA Coast to Coast 14 Days] New York · Washington DC · Las Vegas · Grand Canyon · Los Angeles · San Francisco",
  "zh": "[美国全国一周14天] 纽约·华盛顿·拉斯维加斯·大峡谷·洛杉矶·旧金山横贯",
  "zhTw": "[美國全國一週14天] 紐約·華盛頓·拉斯維加斯·大峽谷·洛杉磯·舊金山橫貫",
  "ja": "[アメリカ大陸横断14日] ニューヨーク・ワシントン・ラスベガス・グランドキャニオン・ロサンゼルス・サンフランシスコ",
  "region": "america",
  "subregion": "useast",
  "style": [
   "senior",
   "group"
  ],
  "days": 14,
  "nights": 13,
  "dur": "",
  "price": null,
  "photo": "images/world/gl01-d.webp",
  "badge": "전국일주 14일",
  "min": 4,
  "priv": true,
  "three": true,
  "sum": "뉴욕에서 자유의 여신상과 월스트리트, 센트럴파크와 메트로폴리탄 미술관으로 동부를 열고, 암트랙으로 워싱턴에 내려 국회의사당과 스미스소니언 박물관을 봅니다. 국내선으로 라스베이거스에 건너가 그랜드캐년 사우스림과 스트립의 밤을 보내고, 로스앤젤레스 할리우드와 게티센터, 태평양 해변을 지나 1번 국도로 샌프란시스코에 닿아 금문교와 알카트라즈로 미국 대륙을 횡단합니다. 13박 14일, 국내선 3구간과 암트랙 1구간, 4성급 호텔 2인 1실(1인 룸조인 가능), 전담 인솔자 동행, 랜드마크 입장료와 미국 특식이 포함된 노쇼핑·노옵션 상품입니다.",
  "sumEn": "New York opens the east with the Statue of Liberty, Wall Street, Central Park and the Met, and Amtrak drops to Washington for the Capitol and the Smithsonian. Fly to Las Vegas for the Grand Canyon’s South Rim and the Strip at night, then Los Angeles for Hollywood, the Getty and the Pacific, and Highway 1 north to San Francisco for the Golden Gate and Alcatraz — a full crossing of the continent. Thirteen nights and fourteen days, three domestic flights and one Amtrak sector, 4-star hotels in twin rooms with a single-room share option, a dedicated tour leader, admissions and American speciality meals included — no shopping stops, no optional extras.",
  "sumZh": "纽约以自由女神像、华尔街、中央公园与大都会博物馆打开东部，乘Amtrak到华盛顿看国会大厦与史密森尼博物馆群。飞往拉斯维加斯，大峡谷南缘与赌城大道夜景，再到洛杉矶好莱坞、盖蒂中心与太平洋海岸，沿1号公路北上旧金山，金门大桥与恶魔岛收尾。13晚14天，国内航班3段与Amtrak 1段，4星酒店双人间（可单人拼房），专职领队，含主要门票与美式特色餐，无购物、无自费。",
  "sumJa": "ニューヨークで自由の女神、ウォール街、セントラルパーク、メトロポリタン美術館から東部を開き、アムトラックでワシントンへ。国会議事堂とスミソニアン博物館群を見て、国内線でラスベガスへ。グランドキャニオン南縁とストリップの夜、ロサンゼルスのハリウッドとゲティセンター、太平洋岸から1号線でサンフランシスコへ。ゴールデンゲートブリッジとアルカトラズで大陸横断を締めます。13泊14日、国内線3区間とアムトラック1区間、4つ星ホテル2名1室（1名相部屋可）、専任添乗員、主要入場料とアメリカ料理込み。",
  "it": [
   "1일차 인천 → 뉴욕 — 인천국제공항 집결 · 수속 · 인천 출발 — 뉴욕 약 14시간 · JFK 도착 · 전용차량 · 호텔 체크인 · 타임스퀘어 산책",
   "2일차 뉴욕 — 자유의 여신상 · 월스트리트 — 호텔 조식 · 배터리 파크 · 자유의 여신상 페리 · 엘리스섬 이민박물관 · 중식",
   "3일차 뉴욕 — 센트럴파크 · 메트 · 엠파이어 — 호텔 조식 · 센트럴파크 산책 · 베데스다 분수 · 메트로폴리탄 미술관 3시간 · 중식 · 5번가",
   "4일차 뉴욕 — 자유일정 · 하이라인 — 호텔 조식 · 하이라인 파크 · 첼시 마켓 · 중식 · 소호 · 그리니치빌리지 자유시간",
   "5일차 뉴욕 → 워싱턴 (암트랙) — 호텔 조식 · 체크아웃 · 펜역 · 암트랙 뉴욕 → 워싱턴(약 3시간 30분) · 워싱턴 도착 · 중식 크랩케이크 · 국회의사당 · 국립문서보관소",
   "6일차 워싱턴 — 스미스소니언 — 호텔 조식 · 국립항공우주박물관 · 아폴로 11 · 국립자연사박물관 · 희망의 다이아몬드 · 중식",
   "7일차 워싱턴 → 라스베이거스 — 호텔 조식 · 체크아웃 · 국내선 워싱턴 → 라스베이거스(약 4시간 40분, 시차) · 라스베이거스 도착 · 중식 뷔페 · 스트립 호텔 투어 · 벨라지오 분수",
   "8일차 그랜드캐년 사우스림 — 호텔 조식 박스 · 출발 · 그랜드캐년 사우스림 · 마더포인트 · 중식 · 비지터센터 · 헤르미츠 레스트 · 데저트 뷰",
   "9일차 라스베이거스 → 로스앤젤레스 — 호텔 조식 · 체크아웃 · 국내선 라스베이거스 → LA(약 1시간 20분) · LA 도착 · 그리피스 천문대 · 중식 타코",
   "10일차 로스앤젤레스 — 게티 · 해변 — 호텔 조식 · 게티센터 · 정원 전망 · 중식 · 비벌리힐스 · 로데오 드라이브",
   "11일차 LA → 샌프란시스코 (1번 국도) — 호텔 조식 · 체크아웃 · 국내선 LA → 샌프란시스코(약 1시간 20분) 또는 해안도로 · 샌프란시스코 도착 · 피셔맨스 워프 · 중식 클램 차우더",
   "12일차 샌프란시스코 — 알카트라즈 · 17마일 — 호텔 조식 · 알카트라즈 크루즈 · 감옥 투어 · 중식 · 17마일 드라이브 · 페블비치",
   "13일차 샌프란시스코 — 자유일정 — 호텔 조식 · 페리 빌딩 · 차이나타운 · 중식 · 자유시간 (아울렛 · 뮤지엄) 또는 나파 밸리(선택)",
   "14일차 샌프란시스코 → 인천 — 호텔 조식 · 체크아웃 · SFO 공항 · 수속 · 샌프란시스코 출발 — 인천 약 12시간 · 인천국제공항 도착 · 해산"
  ],
  "itEn": [
   "Day 1 Incheon → New York — Meet at Incheon, check-in · Depart Incheon, about 14 h to New York · Arrive JFK, private coach · Hotel check-in and Times Square",
   "Day 2 New York — Liberty and Wall Street — Breakfast · Battery Park and the Statue of Liberty ferry · Ellis Island immigration museum · Lunch",
   "Day 3 New York — Central Park, the Met, the Empire State — Breakfast · Central Park and Bethesda fountain · Three hours in the Metropolitan Museum · Lunch and Fifth Avenue",
   "Day 4 New York — a free day and the High Line — Breakfast · The High Line and Chelsea Market · Lunch · SoHo and Greenwich Village, free time",
   "Day 5 New York → Washington by Amtrak — Breakfast and check-out · Penn Station, Amtrak to Washington (about 3 h 30 min) · Arrive Washington, crab cake lunch · The Capitol and the National Archives",
   "Day 6 Washington — the Smithsonian — Breakfast · National Air and Space Museum and Apollo 11 · Natural history museum and the Hope Diamond · Lunch",
   "Day 7 Washington → Las Vegas — Breakfast and check-out · Flight Washington to Las Vegas (about 4 h 40 min) · Arrive Las Vegas, buffet lunch · The Strip, Bellagio fountains",
   "Day 8 The Grand Canyon, South Rim — Box breakfast and departure · Grand Canyon South Rim and Mather Point · Lunch at the visitor centre · Hermits Rest and Desert View",
   "Day 9 Las Vegas → Los Angeles — Breakfast and check-out · Flight Las Vegas to LA (about 1 h 20 min) · Arrive LA, Griffith Observatory · Taco lunch",
   "Day 10 Los Angeles — the Getty and the beach — Breakfast · The Getty Center and its gardens · Lunch · Beverly Hills and Rodeo Drive",
   "Day 11 LA → San Francisco on Highway 1 — Breakfast and check-out · Flight LA to San Francisco (about 1 h 20 min) · Arrive San Francisco, Fisherman’s Wharf · Clam chowder lunch",
   "Day 12 San Francisco — Alcatraz and the 17-Mile Drive — Breakfast · Alcatraz cruise and cellhouse tour · Lunch · 17-Mile Drive and pebble beach",
   "Day 13 San Francisco — free day — Breakfast · Ferry Building and Chinatown · Lunch · Free time or an optional Napa Valley run",
   "Day 14 San Francisco → Incheon — Breakfast and check-out · SFO airport, check-in · Depart San Francisco, about 12 h to Incheon · Arrive Incheon the next day, tour ends"
  ],
  "inc": [
   "인천 ↔ 뉴욕 / 샌프란시스코 ↔ 인천 국제선 항공료 · 유류할증료 · 공항세",
   "미국 내 이동 — 암트랙 뉴욕→워싱턴(비즈니스) · 국내선 3구간(워싱턴→라스베이거스 · 라스베이거스→LA · LA→샌프란시스코) · 전용차량",
   "호텔 13박 (2인 1실 트윈 · 조식 포함) — 뉴욕 4박 · 워싱턴 2박 · 라스베이거스 2박 · LA 2박 · 샌프란시스코 3박",
   "1인 룸조인 가능 — 같은 성별 여행자와 2인실을 함께 사용, 룸조인이 어려우면 1인실(싱글차지)로 안내",
   "전담 인솔자 전 일정 동행 + 현지 가이드 · 전용차량(공항·호텔·관광지 송영 포함)",
   "일정표 기재 식사 (조식 13 · 중식 14 · 석식 13) — 뉴욕 스테이크 · 워싱턴 크랩케이크 · 라스베이거스 뷔페 · LA 타코 · 샌프란시스코 차우더",
   "관광지 입장료 — 자유의 여신상 페리·엘리스섬 · 메트로폴리탄 미술관 · 엠파이어스테이트 전망대 · 스미스소니언(항공우주박물관) · 그랜드캐년 국립공원 · 게티센터 · 알카트라즈 크루즈",
   "노쇼핑 · 노옵션 — 쇼핑센터·강제 옵션 없음, 가이드·기사 팁 포함",
   "미국 ESTA 신청 대행 (발급 수수료 포함) · 여행자보험 (최대 3억 원 보장) · 24시간 긴급 연락"
  ],
  "incEn": [
   "International flights Incheon–New York and San Francisco–Incheon, fuel surcharge and airport taxes",
   "US transport — Amtrak New York–Washington in business class, three domestic flights (Washington–Las Vegas, Las Vegas–LA, LA–San Francisco) and private vehicles",
   "Thirteen hotel nights in twin rooms with breakfast — New York 4, Washington 2, Las Vegas 2, LA 2, San Francisco 3",
   "Single room share available — solo guests share a twin with a same-gender traveller, otherwise a single room with supplement",
   "A dedicated Korean-speaking tour leader throughout with local guides and private vehicles",
   "Meals as listed (13 breakfasts, 14 lunches, 13 dinners) — New York steak, Washington crab cakes, Las Vegas buffet, LA tacos, San Francisco chowder",
   "Admissions — Statue of Liberty ferry and Ellis Island, the Met, Empire State deck, Smithsonian Air and Space, Grand Canyon national park, the Getty, Alcatraz cruise",
   "No shopping stops and no optional-extras pressure; guide and driver tips included",
   "ESTA application handled for you (fee included), travel insurance (up to KRW 300 million) and a 24-hour emergency line"
  ],
  "exc": [
   "개인 경비 · 음료 · 주류",
   "1인 1실 사용 시 싱글차지",
   "자유시간 식사 · 쇼핑",
   "선택 관광 · 추가 입장료 (헬기 투어 · 브로드웨이 뮤지컬 · 유니버설스튜디오)",
   "여권 발급 비용 · ESTA 승인 후 변경 수수료",
   "국내선 초과 수하물 요금",
   "천재지변 · 결항 · 폭설에 따른 추가 비용"
  ],
  "excEn": [
   "Personal expenses, drinks and alcohol",
   "Single supplement",
   "Meals during free time and shopping",
   "Optional tours and extra admissions (helicopter, Broadway, Universal Studios)",
   "Passport fees and ESTA amendment charges",
   "Excess baggage on domestic flights",
   "Additional costs from weather, cancelled flights or snowstorms"
  ],
  "tags": [
   "#미국횡단",
   "#그랜드캐년",
   "#1인룸조인"
  ],
  "dep": {
   "ko": "매주 월·금요일 출발 · 최소 4명",
   "en": "Mondays and Fridays · from 4 travellers"
  },
  "city": {
   "ko": "서울·인천",
   "en": "Seoul · Incheon"
  },
  "tz": "America/New_York",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "leader",
   "roomshare"
  ],
  "guide": true
 },
 {
  "code": "MTA-OB-CAALL",
  "ko": "[캐나다 전국일주 11일] 밴쿠버 · 밴프(로키) · 토론토 · 나이아가라 · 몬트리올 · 퀘벡시티 횡단",
  "en": "[Canada Coast to Coast 11 Days] Vancouver · Banff and the Rockies · Toronto · Niagara · Montréal · Québec City",
  "zh": "[加拿大全国一周11天] 温哥华·班夫（落基山）·多伦多·尼亚加拉·蒙特利尔·魁北克城横贯",
  "zhTw": "[加拿大全國一週11天] 溫哥華·班夫（落磯山）·多倫多·尼加拉·蒙特婁·魁北克城橫貫",
  "ja": "[カナダ大陸横断11日] バンクーバー・バンフ（ロッキー）・トロント・ナイアガラ・モントリオール・ケベックシティ",
  "region": "america",
  "subregion": "north_canada",
  "style": [
   "senior",
   "group"
  ],
  "days": 11,
  "nights": 10,
  "dur": "",
  "price": null,
  "photo": "images/overseas/ca01-a.webp",
  "badge": "전국일주 11일",
  "min": 4,
  "priv": true,
  "three": true,
  "sum": "밴쿠버의 스탠리파크와 그라우스산 전망에서 서해안을 열고, 로키산맥으로 들어가 밴프의 루이스호수와 모레인호수, 컬럼비아 아이스필드 빙하를 지납니다. 국내선으로 동부 토론토에 건너가 CN타워와 나이아가라 폭포 크루즈, 세인트로렌스 강을 따라 킹스턴과 몬트리올, 프랑스어 도시 퀘벡시티의 성벽 골목으로 대륙을 횡단합니다. 10박 11일, 국내선 3구간, 4성급 호텔 2인 1실(1인 룸조인 가능), 전담 인솔자 동행, 국립공원 입장료와 캐나다 특식이 포함된 노쇼핑·노옵션 상품입니다.",
  "sumEn": "Vancouver opens the Pacific with Stanley Park and the Grouse Mountain view, then the Rockies take over — Lake Louise, Moraine Lake and the Columbia Icefield in Banff. A domestic flight crosses to Toronto for the CN Tower, a Niagara Falls cruise, and the St Lawrence leads through Kingston and Montréal to the walled lanes of French-speaking Québec City. Ten nights and eleven days, three domestic flights, 4-star hotels in twin rooms with a single-room share option, a dedicated tour leader, national park admissions and Canadian speciality meals included — no shopping stops, no optional extras.",
  "sumZh": "温哥华史丹利公园与松鸡山展望打开西海岸，进入落基山，班夫的露易丝湖、梦莲湖与哥伦比亚冰原一路相连。国内航班飞往东部多伦多，CN塔、尼亚加拉瀑布游船，沿圣劳伦斯河经金斯顿、蒙特利尔到法语城市魁北克城的城墙小巷。10晚11天，国内航班3段，4星酒店双人间（可单人拼房），专职领队，含国家公园门票与加拿大特色餐，无购物、无自费。",
  "sumJa": "バンクーバーのスタンレーパークとグラウス山の展望から西海岸を開き、ロッキー山脈へ。バンフのルイーズ湖、モレーン湖、コロンビア大氷原を巡ります。国内線で東部トロントへ渡り、CNタワーとナイアガラ滝クルーズ、セントローレンス川沿いにキングストン、モントリオール、フランス語の街ケベックシティの城壁の路地まで大陸を横断します。10泊11日、国内線3区間、4つ星ホテル2名1室（1名相部屋可）、専任添乗員、国立公園入場料とカナダ料理込み。",
  "it": [
   "1일차 인천 → 밴쿠버 — 인천국제공항 집결 · 수속 · 인천 출발 — 밴쿠버 약 10시간 · 밴쿠버 도착 · 전용차량 · 호텔 짐 보관 · 스탠리파크 산책",
   "2일차 밴쿠버 — 빅토리아 · 부차트 가든 — 호텔 조식 · 페리로 빅토리아 이동(약 1시간 35분) · 부차트 가든 · 선큰 가든 · 중식",
   "3일차 밴쿠버 → 캘거리 → 밴프 — 호텔 조식 · 체크아웃 · 국내선 밴쿠버 → 캘거리(약 1시간 30분) · 캘거리 → 밴프 이동(약 1시간 30분) · 밴프 타운 · 보우 폭포 · 서프라이즈 코너",
   "4일차 밴프 — 루이스호수 · 모레인호수 · 아이스필드 — 호텔 조식 · 루이스호수 · 빅토리아 빙하 · 모레인호수 · 십봉산 · 중식",
   "5일차 밴프 → 캘거리 → 토론토 — 호텔 조식 · 체크아웃 · 캘거리 이동 · 시내 관광 · 중식 · 캘거리 공항 · 국내선 토론토(약 4시간, 시차)",
   "6일차 토론토 — CN타워 · 시청사 — 호텔 조식 · CN타워 전망대 · 리플리 수족관 · 세인트로렌스 마켓 중식 · 토론토 대학 · 온타리오 왕립박물관",
   "7일차 나이아가라 폭포 — 호텔 조식 · 나이아가라 이동 — 약 2시간 · 나이아가라 크루즈(비하인드 폴스) · 중식",
   "8일차 토론토 → 킹스턴 → 몬트리올 — 호텔 조식 · 체크아웃 · 킹스턴 이동 — 약 3시간 · 킹스턴 시청사 · 세인트로렌스 강변 · 중식",
   "9일차 몬트리올 → 퀘벡시티 — 호텔 조식 · 몽루아얄 공원 · 생로랑 거리 · 중식 · 퀘벡시티 이동 — 약 3시간",
   "10일차 퀘벡시티 — 성벽 · 몽모랑시 — 호텔 조식 · 성벽 산책 · 샤토 프롱트낙 · 몽모랑시 폭포 · 오를레앙 섬 · 중식",
   "11일차 퀘벡 → 몬트리올 → 인천 — 호텔 조식 · 체크아웃 · 몬트리올 이동 — 약 3시간 · 중식 · 트뤼도 공항 · 몬트리올 출발 — 인천 약 14시간(밴쿠버 경유)"
  ],
  "itEn": [
   "Day 1 Incheon → Vancouver — Meet at Incheon, check-in · Depart Incheon, about 10 h to Vancouver · Arrive Vancouver, private coach · Drop bags, walk Stanley Park",
   "Day 2 Vancouver — Victoria and Butchart Gardens — Breakfast · Ferry to Victoria (about 1 h 35 min) · Butchart Gardens and the sunken garden · Lunch",
   "Day 3 Vancouver → Calgary → Banff — Breakfast and check-out · Flight Vancouver to Calgary (about 1 h 30 min) · Drive Calgary to Banff (about 1 h 30 min) · Banff town, Bow Falls and Surprise Corner",
   "Day 4 Banff — Lake Louise, Moraine Lake, the Icefield — Breakfast · Lake Louise and Victoria Glacier · Moraine Lake and the Valley of the Ten Peaks · Lunch",
   "Day 5 Banff → Calgary → Toronto — Breakfast and check-out · Drive to Calgary, city tour · Lunch · Calgary airport, flight to Toronto (about 4 h)",
   "Day 6 Toronto — the CN Tower and city hall — Breakfast · CN Tower deck and Ripley’s aquarium · Lunch at St Lawrence Market · University of Toronto and the Royal Ontario Museum",
   "Day 7 Niagara Falls — Breakfast · Drive to Niagara — about 2 h · Niagara cruise (or Journey Behind the Falls) · Lunch",
   "Day 8 Toronto → Kingston → Montréal — Breakfast and check-out · Drive to Kingston — about 3 h · Kingston city hall and the St Lawrence waterfront · Lunch",
   "Day 9 Montréal → Québec City — Breakfast · Mount Royal park and St Laurent boulevard · Lunch · Drive to Québec City — about 3 h",
   "Day 10 Québec City — the walls and Montmorency — Breakfast · Walk the walls and see Château Frontenac · Montmorency falls and Île d’Orléans · Lunch",
   "Day 11 Québec → Montréal → Incheon — Breakfast and check-out · Drive to Montréal — about 3 h · Lunch and transfer to Trudeau airport · Depart Montréal, about 14 h to Incheon"
  ],
  "inc": [
   "인천 ↔ 밴쿠버 / 몬트리올 ↔ 인천 국제선 항공료 · 유류할증료 · 공항세",
   "국내선 3구간 — 밴쿠버→캘거리 · 캘거리→토론토 · 토론토→몬트리올 (위탁 수하물 23kg 포함)",
   "호텔 10박 (2인 1실 트윈 · 조식 포함) — 밴쿠버 2박 · 밴프 2박 · 토론토 2박 · 몬트리올 2박 · 퀘벡 2박",
   "1인 룸조인 가능 — 같은 성별 여행자와 2인실을 함께 사용, 룸조인이 어려우면 1인실(싱글차지)로 안내",
   "전담 인솔자 전 일정 동행 + 현지 가이드 · 전용차량(공항·호텔·관광지 송영 포함)",
   "일정표 기재 식사 (조식 10 · 중식 11 · 석식 11) — 밴쿠버 연어 · 앨버타 비프 · 푸틴(퀘벡 감자튀김) · 나이아가라 아이스와인",
   "관광지 입장료 — 그라우스산 케이블카 · 밴프 국립공원 · 루이스호수 · 컬럼비아 아이스필드 스노코치 · CN타워 전망대 · 나이아가라 크루즈 · 퀘벡 성채",
   "노쇼핑 · 노옵션 — 쇼핑센터·강제 옵션 없음, 가이드·기사 팁 포함",
   "eTA(전자여행허가) 신청 대행 · 여행자보험 (최대 3억 원 보장) · 24시간 긴급 연락"
  ],
  "incEn": [
   "International flights Incheon–Vancouver and Montréal–Incheon, fuel surcharge and airport taxes",
   "Three domestic flights — Vancouver–Calgary, Calgary–Toronto, Toronto–Montréal, with 23 kg checked baggage",
   "Ten hotel nights in twin rooms with breakfast — Vancouver 2, Banff 2, Toronto 2, Montréal 2, Québec 2",
   "Single room share available — solo guests share a twin with a same-gender traveller, otherwise a single room with supplement",
   "A dedicated Korean-speaking tour leader throughout with local guides and private vehicles",
   "Meals as listed (10 breakfasts, 11 lunches, 11 dinners) — Vancouver salmon, Alberta beef, poutine, Niagara icewine",
   "Admissions — Grouse Mountain cable car, Banff national park, Lake Louise, Columbia Icefield snowcoach, CN Tower deck, Niagara cruise, Québec citadel",
   "No shopping stops and no optional-extras pressure; guide and driver tips included",
   "eTA application handled for you, travel insurance (up to KRW 300 million) and a 24-hour emergency line"
  ],
  "exc": [
   "개인 경비 · 음료 · 주류",
   "1인 1실 사용 시 싱글차지",
   "자유시간 식사 · 쇼핑",
   "선택 관광 · 추가 입장료 (헬기 투어 · 유키미 온천 · 나이아가라 비하인드 폴스)",
   "여권 발급 비용 · eTA 변경 수수료",
   "국내선 초과 수하물 요금",
   "천재지변 · 결항 · 폭설에 따른 추가 비용"
  ],
  "excEn": [
   "Personal expenses, drinks and alcohol",
   "Single supplement",
   "Meals during free time and shopping",
   "Optional tours and extra admissions (helicopter, Upper Hot Springs, Journey Behind the Falls)",
   "Passport fees and eTA amendment charges",
   "Excess baggage on domestic flights",
   "Additional costs from weather, cancelled flights or snowstorms"
  ],
  "tags": [
   "#캐나다횡단",
   "#밴프로키",
   "#나이아가라"
  ],
  "dep": {
   "ko": "매주 수·일요일 출발 · 최소 4명",
   "en": "Wednesdays and Sundays · from 4 travellers"
  },
  "city": {
   "ko": "서울·인천",
   "en": "Seoul · Incheon"
  },
  "tz": "America/Vancouver",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "leader",
   "roomshare"
  ],
  "guide": true
 },
 {
  "code": "MTA-OB-AUALL",
  "ko": "[호주 전국일주 11일] 시드니 · 블루마운틴 · 케언즈(그레이트배리어리프) · 울루루 · 멜버른(그레이트오션로드)",
  "en": "[Australia Grand Tour 11 Days] Sydney · Blue Mountains · Cairns (Great Barrier Reef) · Uluru · Melbourne (Great Ocean Road)",
  "zh": "[澳大利亚全国一周11天] 悉尼·蓝山·凯恩斯（大堡礁）·乌鲁鲁·墨尔本（大洋路）",
  "zhTw": "[澳洲全國一週11天] 雪梨·藍山·凱恩斯（大堡礁）·烏魯魯·墨爾本（大洋路）",
  "ja": "[オーストラリア全国一周11日] シドニー・ブルーマウンテン・ケアンズ（グレートバリアリーフ）・ウルル・メルボルン（グレートオーシャンロード）",
  "region": "oceania",
  "subregion": "sydney",
  "style": [
   "senior",
   "group"
  ],
  "days": 11,
  "nights": 10,
  "dur": "",
  "price": null,
  "photo": "images/outbound-sydney.webp",
  "badge": "전국일주 11일",
  "min": 4,
  "priv": true,
  "three": true,
  "sum": "시드니 오페라하우스와 하버브리지, 본다이 해변에서 시작해 블루마운틴의 삼자매 봉우리와 제인란 동굴을 봅니다. 비행으로 열대 북부 케언즈에 올라 그레이트배리어리프 외곽 산호초 스노클링과 쿠란다 열대우림을 지나고, 다시 내륙 울루루로 들어가 사막 한가운데 붉은 거대 바위의 일출과 일몰, 별이 쏟아지는 밤하늘을 만납니다. 마지막은 멜버른 — 그레이트오션로드 12사도 바위와 필립섬 펭귄 퍼레이드로 대륙을 남에서 동으로 가로지릅니다. 10박 11일, 국내선 4구간, 4성급 호텔 2인 1실(1인 룸조인 가능), 전담 인솔자 동행, 입장료와 호주 특식이 포함된 노쇼핑·노옵션 상품입니다.",
  "sumEn": "Sydney opens at the Opera House, the Harbour Bridge and Bondi, then the Blue Mountains bring the Three Sisters and Jenolan Caves. Fly to tropical Cairns for snorkelling on the outer Great Barrier Reef and the Kuranda rainforest, then inland to Uluru for sunrise and sunset on the great red rock and a sky full of stars. Melbourne closes it — the Twelve Apostles on the Great Ocean Road and the penguin parade on Phillip Island — crossing the continent from south to east. Ten nights and eleven days, four domestic flights, 4-star hotels in twin rooms with a single-room share option, a dedicated tour leader, admissions and Australian speciality meals included — no shopping stops, no optional extras.",
  "sumZh": "悉尼歌剧院、海港大桥与邦迪海滩开场，蓝山三姐妹峰与珍罗兰洞穴相连。飞往热带北部凯恩斯，大堡礁外礁浮潜与库兰达雨林，再入内陆乌鲁鲁，看红色巨岩的日出日落与满天星光。最后是墨尔本——大洋路十二使徒岩与菲利普岛企鹅游行。10晚11天，国内航班4段，4星酒店双人间（可单人拼房），专职领队，含门票与澳洲特色餐，无购物、无自费。",
  "sumJa": "シドニーのオペラハウス、ハーバーブリッジ、ボンダイビーチから、ブルーマウンテンの三姉妹峰とジェノラン洞窟へ。国内線で熱帯のケアンズへ上がり、グレートバリアリーフ外礁のシュノーケリングとクランダの熱帯雨林、さらに内陸のウルルで赤い巨岩の日の出と日の入り、満天の星を見ます。最後はメルボルン——グレートオーシャンロードの十二使徒岩とフィリップ島のペンギンパレード。10泊11日、国内線4区間、4つ星ホテル2名1室（1名相部屋可）、専任添乗員、入場料とオーストラリア料理込み。",
  "it": [
   "1일차 인천 → 시드니 — 인천국제공항 집결 · 수속 · 인천 출발 — 시드니 약 10시간 30분 · 시드니 도착 · 전용차량 · 호텔 체크인",
   "2일차 시드니 — 오페라하우스 · 하버브리지 — 호텔 조식 · 오페라하우스 내부 투어 · 서큘러키 · 록스 마켓 · 중식 · 하버브리지 전망대 · 달링하버",
   "3일차 시드니 — 블루마운틴 — 호텔 조식 · 블루마운틴 이동 — 약 2시간 · 에코포인트 · 삼자매 봉우리 · 중식",
   "4일차 시드니 → 케언즈 — 호텔 조식 · 체크아웃 · 국내선 시드니 → 케언즈(약 3시간) · 케언즈 도착 · 중식 · 에스플러네이드 라군 · 야시장",
   "5일차 그레이트배리어리프 · 쿠란다 — 호텔 조식 · 리프 터미널 · 외곽 산호초 투어 · 스노클링 · 반잠수정 · 점심 · 케언즈 복귀 · 쿠란다 열대우림",
   "6일차 케언즈 → 울루루 — 호텔 조식 · 체크아웃 · 국내선 케언즈 → 울루루(약 2시간 40분, 시차) · 에어즈록 리조트 체크인 · 중식 · 컬처 센터 · 마라 워쿠",
   "7일차 울루루 — 일출 · 별하늘 — 일출 전망대 이동 · 울루루 일출 · 사막 안개 · 리조트 조식 · 자유시간 · 중식 · 카타 츄타(선택)",
   "8일차 울루루 → 멜버른 — 리조트 조식 · 체크아웃 · 국내선 울루루 → 멜버른(약 3시간, 시차) · 멜버른 도착 · 시내 관광 · 페더레이션 스퀘어 · 플린더스역 · 호지어 레인",
   "9일차 그레이트오션로드 — 호텔 조식 · 그레이트오션로드 출발 — 약 3시간 · 토키 · 벨스 비치 · 12사도 · 중식",
   "10일차 멜버른 — 필립섬 펭귄 · 시내 — 호텔 조식 · 퀸 빅토리아 마켓 · 멜버른 대성당 · 중식 · 필립섬 이동 — 약 2시간",
   "11일차 멜버른 → 인천 — 호텔 조식 · 체크아웃 · 멜버른 공항 · 수속 · 멜버른 출발 — 인천 약 11시간 · 인천국제공항 도착 · 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Sydney — Meet at Incheon, check-in · Depart Incheon, about 10 h 30 min to Sydney · Arrive Sydney, private coach · Hotel check-in",
   "Day 2 Sydney — the Opera House and Harbour Bridge — Breakfast · Opera House interior tour and Circular Quay · The Rocks market and lunch · Harbour Bridge lookout and Darling Harbour",
   "Day 3 Sydney — the Blue Mountains — Breakfast · Drive to the Blue Mountains — about 2 h · Echo Point and the Three Sisters · Lunch",
   "Day 4 Sydney → Cairns — Breakfast and check-out · Flight Sydney to Cairns (about 3 h) · Arrive Cairns, lunch · The Esplanade lagoon and night market",
   "Day 5 The Great Barrier Reef and Kuranda — Breakfast · Reef terminal and the outer reef tour · Snorkelling, semi-submersible and lunch · Back to Cairns, then Kuranda rainforest",
   "Day 6 Cairns → Uluru — Breakfast and check-out · Flight Cairns to Uluru (about 2 h 40 min) · Ayers Rock resort check-in and lunch · Cultural centre and Mala walk",
   "Day 7 Uluru — sunrise and the stars — Transfer to the sunrise viewing area · Sunrise over Uluru · Resort breakfast and free time · Lunch with optional Kata Tjuṯa",
   "Day 8 Uluru → Melbourne — Breakfast and check-out · Flight Uluru to Melbourne (about 3 h) · Arrive Melbourne, city tour · Federation Square, Flinders station and Hosier Lane",
   "Day 9 The Great Ocean Road — Breakfast · Set off on the Great Ocean Road — about 3 h · Torquay, Bells Beach and the Twelve Apostles · Lunch",
   "Day 10 Melbourne — Phillip Island penguins and the city — Breakfast · Queen Victoria Market and St Paul’s cathedral · Lunch · Drive to Phillip Island — about 2 h",
   "Day 11 Melbourne → Incheon — Breakfast and check-out · Melbourne airport, check-in · Depart Melbourne, about 11 h to Incheon · Arrive Incheon, tour ends"
  ],
  "inc": [
   "인천 ↔ 시드니 / 멜버른 ↔ 인천 국제선 항공료 · 유류할증료 · 공항세",
   "국내선 4구간 — 시드니→케언즈 · 케언즈→울루루(에어즈록) · 울루루→멜버른 · 멜버른→시드니(귀국 연결)",
   "호텔 10박 (2인 1실 트윈 · 조식 포함) — 시드니 3박 · 케언즈 2박 · 울루루 2박 · 멜버른 3박",
   "1인 룸조인 가능 — 같은 성별 여행자와 2인실을 함께 사용, 룸조인이 어려우면 1인실(싱글차지)로 안내",
   "전담 인솔자 전 일정 동행 + 현지 가이드 · 전용차량(공항·호텔·관광지 송영 포함)",
   "일정표 기재 식사 (조식 10 · 중식 11 · 석식 9) — 시드니 배런가루 · 케언즈 해산물 · 울루루 바비큐 · 멜버른 커피와 피시앤칩스",
   "관광지 입장료 — 시드니 오페라하우스 투어 · 블루마운틴 케이블카 · 그레이트배리어리프 외곽 산호초 투어 · 쿠란다 열대우림 · 울루루 국립공원(일출·일몰) · 그레이트오션로드 · 필립섬 펭귄 퍼레이드",
   "노쇼핑 · 노옵션 — 쇼핑센터·강제 옵션 없음, 가이드·기사 팁 포함",
   "호주 ETA(전자여행허가) 신청 대행 · 여행자보험 (최대 3억 원 보장) · 24시간 긴급 연락"
  ],
  "incEn": [
   "International flights Incheon–Sydney and Melbourne–Incheon, fuel surcharge and airport taxes",
   "Four domestic flights — Sydney–Cairns, Cairns–Uluru (Ayers Rock), Uluru–Melbourne, Melbourne–Sydney for the return",
   "Ten hotel nights in twin rooms with breakfast — Sydney 3, Cairns 2, Uluru 2, Melbourne 3",
   "Single room share available — solo guests share a twin with a same-gender traveller, otherwise a single room with supplement",
   "A dedicated Korean-speaking tour leader throughout with local guides and private vehicles",
   "Meals as listed (10 breakfasts, 11 lunches, 9 dinners) — Sydney barramundi, Cairns seafood, Uluru barbecue, Melbourne coffee and fish and chips",
   "Admissions — Sydney Opera House tour, Blue Mountains cable car, outer reef tour, Kuranda rainforest, Uluru national park sunrise and sunset, Great Ocean Road, Phillip Island penguin parade",
   "No shopping stops and no optional-extras pressure; guide and driver tips included",
   "Australian ETA application handled for you, travel insurance (up to KRW 300 million) and a 24-hour emergency line"
  ],
  "exc": [
   "개인 경비 · 음료 · 주류",
   "1인 1실 사용 시 싱글차지",
   "자유시간 식사 · 쇼핑",
   "선택 관광 · 추가 입장료 (헬기 투어 · 스쿠버다이빙 · 스카이다이빙)",
   "여권 발급 비용 · ETA 변경 수수료",
   "국내선 초과 수하물 요금",
   "천재지변 · 사이클론 · 결항에 따른 추가 비용"
  ],
  "excEn": [
   "Personal expenses, drinks and alcohol",
   "Single supplement",
   "Meals during free time and shopping",
   "Optional tours and extra admissions (helicopter, diving, skydiving)",
   "Passport fees and ETA amendment charges",
   "Excess baggage on domestic flights",
   "Additional costs from weather, cyclones or cancelled flights"
  ],
  "tags": [
   "#호주일주",
   "#그레이트배리어리프",
   "#울루루"
  ],
  "dep": {
   "ko": "매주 화·토요일 출발 · 최소 4명",
   "en": "Tuesdays and Saturdays · from 4 travellers"
  },
  "city": {
   "ko": "서울·인천",
   "en": "Seoul · Incheon"
  },
  "tz": "Australia/Sydney",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "leader",
   "roomshare"
  ],
  "guide": true
 },
 {
  "code": "MTA-OB-NZALL",
  "ko": "[뉴질랜드 전국일주 9일] 오클랜드 · 로토루아 · 퀸스타운 · 밀포드사운드 · 크라이스트처치 남북섬 종단",
  "en": "[New Zealand Grand Tour 9 Days] Auckland · Rotorua · Queenstown · Milford Sound · Christchurch — both islands",
  "zh": "[新西兰全国一周9天] 奥克兰·罗托鲁瓦·皇后镇·米尔福德峡湾·基督城南北岛纵贯",
  "zhTw": "[紐西蘭全國一週9天] 奧克蘭·羅托魯瓦·皇后鎮·米爾福德峽灣·基督城南北島縱貫",
  "ja": "[ニュージーランド全国一周9日] オークランド・ロトルア・クイーンズタウン・ミルフォードサウンド・クライストチャーチ南北島縦断",
  "region": "oceania",
  "subregion": "newzealand",
  "style": [
   "senior",
   "group"
  ],
  "days": 9,
  "nights": 8,
  "dur": "",
  "price": null,
  "photo": "images/overseas/nz01-a.webp",
  "badge": "전국일주 9일",
  "min": 4,
  "priv": true,
  "three": true,
  "sum": "오클랜드 스카이타워와 데본포트 항구에서 시작해, 로토루아의 간헐천과 마오리 마을, 지열 온천을 지납니다. 국내선으로 남섬 퀸스타운에 내려 곤돌라 전망과 카와라우 강 바지선, 밀포드사운드의 절벽과 폭포를 배로 지나고, 관광열차로 크라이스트처치에 닿아 성당 광장과 테카포 별빛 보호구역(선택)으로 남북섬을 잇습니다. 8박 9일, 국내선 2구간과 관광열차 1구간, 4성급 호텔 2인 1실(1인 룸조인 가능), 전담 인솔자 동행, 입장료와 뉴질랜드 특식이 포함된 노쇼핑·노옵션 상품입니다.",
  "sumEn": "Auckland opens at the Sky Tower and Devonport, then Rotorua brings geysers, a Māori village and geothermal springs. Fly south to Queenstown for the gondola view and the Kawarau river, cruise the cliffs and waterfalls of Milford Sound, and ride the scenic railway to Christchurch and its cathedral square, with an optional night under the Aoraki-Mackenzie dark sky. Eight nights and nine days, two domestic flights and one scenic rail sector, 4-star hotels in twin rooms with a single-room share option, a dedicated tour leader, admissions and New Zealand speciality meals included — no shopping stops, no optional extras.",
  "sumZh": "奥克兰天空塔与德文波特开场，罗托鲁瓦间歇泉、毛利村与地热温泉相连。飞南岛皇后镇，缆车展望与卡瓦劳河，米尔福德峡湾的断崖与瀑布乘船巡游，再坐观景列车到基督城，教堂广场与特卡波暗夜星空（可选）把南北岛串成一线。8晚9天，国内航班2段与观景列车1段，4星酒店双人间（可单人拼房），专职领队，含门票与新西兰特色餐，无购物、无自费。",
  "sumJa": "オークランドのスカイタワーとデボンポートから、ロトルアの間欠泉、マオリの村、地熱温泉へ。国内線で南島クイーンズタウンに下り、ゴンドラの展望とカワラウ川、ミルフォードサウンドの崖と滝を船で巡り、観光列車でクライストチャーチへ。大聖堂広場とテカポの星空保護区（オプション）で南北島を結びます。8泊9日、国内線2区間と観光列車1区間、4つ星ホテル2名1室（1名相部屋可）、専任添乗員、入場料とNZ料理込み。",
  "it": [
   "1일차 인천 → 오클랜드 — 인천국제공항 집결 · 수속 · 인천 출발 — 오클랜드 약 11시간 · 오클랜드 도착 · 전용차량 · 호텔 짐 보관 · 데본포트 페리",
   "2일차 오클랜드 → 로토루아 — 호텔 조식 · 체크아웃 · 로토루아 이동 — 약 3시간 · 와이오타푸 지열지대 · 샴페인 풀 · 중식",
   "3일차 로토루아 → 오클랜드 → 퀸스타운 — 호텔 조식 · 체크아웃 · 오클랜드 이동 — 약 3시간 · 중식 · 국내선 오클랜드 → 퀸스타운(약 1시간 50분) · 퀸스타운 도착 · 호수 산책",
   "4일차 밀포드사운드 — 호텔 조식 박스 · 출발 · 밀포드사운드 · 크루즈 승선 · 절벽·폭포 유람 · 선상 중식 · 테아나우 경유 퀸스타운 복귀",
   "5일차 퀸스타운 — 곤돌라 · 카와라우 — 호텔 조식 · 스카이라인 곤돌라 · 루지 · 카와라우 바지선 · 번지 전망 · 중식",
   "6일차 퀸스타운 → 크라이스트처치 — 호텔 조식 · 체크아웃 · 관광열차·버스로 크라이스트처치 이동 — 약 6시간 · 중식 · 태리어 협곡 · 크라이스트처치 도착 · 대성당 광장",
   "7일차 크라이스트처치 — 테카포 · 아오라키 — 호텔 조식 · 테카포 이동 — 약 3시간 · 교회 오브 더 굿 셰퍼드 · 호수 · 중식",
   "8일차 크라이스트처치 — 시내 · 자유 — 호텔 조식 · 보타닉 가든 · 리버사이드 마켓 · 퀘스트 재생도시 · 카드보드 대성당 · 중식",
   "9일차 크라이스트처치 → 오클랜드 → 인천 — 호텔 조식 · 체크아웃 · 국내선 크라이스트처치 → 오클랜드(약 1시간 20분) · 오클랜드 경유 · 국제선 수속 · 오클랜드 출발 — 인천 약 11시간 30분"
  ],
  "itEn": [
   "Day 1 Incheon → Auckland — Meet at Incheon, check-in · Depart Incheon, about 11 h to Auckland · Arrive Auckland, private coach · Drop bags, ferry to Devonport",
   "Day 2 Auckland → Rotorua — Breakfast and check-out · Drive to Rotorua — about 3 h · Wai-O-Tapu geothermal area and Champagne Pool · Lunch",
   "Day 3 Rotorua → Auckland → Queenstown — Breakfast and check-out · Drive to Auckland — about 3 h · Lunch and flight to Queenstown (about 1 h 50 min) · Arrive Queenstown, walk the lakefront",
   "Day 4 Milford Sound — Box breakfast and departure · Milford Sound and boarding the cruise · Cliffs, waterfalls and lunch on board · Back to Queenstown via Te Anau",
   "Day 5 Queenstown — the gondola and Kawarau — Breakfast · Skyline gondola and the luge · Kawarau bungy and the river jet · Lunch",
   "Day 6 Queenstown → Christchurch — Breakfast and check-out · Scenic rail and coach to Christchurch — about 6 h · Lunch and the Taieri Gorge · Arrive Christchurch, Cathedral Square",
   "Day 7 Christchurch — Tekapo and Aoraki — Breakfast · Drive to Tekapo — about 3 h · Church of the Good Shepherd and the lake · Lunch",
   "Day 8 Christchurch — the city and free time — Breakfast · Botanic Gardens and Riverside market · The rebuilt city and the Cardboard Cathedral · Lunch",
   "Day 9 Christchurch → Auckland → Incheon — Breakfast and check-out · Flight Christchurch to Auckland (about 1 h 20 min) · Auckland transit and international check-in · Depart Auckland, about 11 h 30 min to Incheon"
  ],
  "inc": [
   "인천 ↔ 오클랜드 / 크라이스트처치 ↔ 인천 국제선 항공료 · 유류할증료 · 공항세",
   "국내선 2구간 — 오클랜드→퀸스타운 · 크라이스트처치→오클랜드(귀국 연결) · 관광열차 퀸스타운→크라이스트처치(태리어 협곡) 또는 버스",
   "호텔 8박 (2인 1실 트윈 · 조식 포함) — 오클랜드 2박 · 로토루아 1박 · 퀸스타운 3박 · 크라이스트처치 2박",
   "1인 룸조인 가능 — 같은 성별 여행자와 2인실을 함께 사용, 룸조인이 어려우면 1인실(싱글차지)로 안내",
   "전담 인솔자 전 일정 동행 + 현지 가이드 · 전용차량(공항·호텔·관광지 송영 포함)",
   "일정표 기재 식사 (조식 8 · 중식 9 · 석식 8) — 오클랜드 램 · 로토루아 항이(지열 조리) · 퀸스타운 양고기 · 크라이스트처치 해산물",
   "관광지 입장료 — 스카이타워 전망대 · 와이오타푸 지열지대 · 마오리 문화마을 · 스카이라인 곤돌라 · 밀포드사운드 크루즈 · 태리어 협곡 열차",
   "노쇼핑 · 노옵션 — 쇼핑센터·강제 옵션 없음, 가이드·기사 팁 포함",
   "NZeTA(전자여행허가) 신청 대행 · 여행자보험 (최대 3억 원 보장) · 24시간 긴급 연락"
  ],
  "incEn": [
   "International flights Incheon–Auckland and Christchurch–Incheon, fuel surcharge and airport taxes",
   "Two domestic flights — Auckland–Queenstown and Christchurch–Auckland for the return — plus the Taieri Gorge scenic rail (or coach) Queenstown–Christchurch",
   "Eight hotel nights in twin rooms with breakfast — Auckland 2, Rotorua 1, Queenstown 3, Christchurch 2",
   "Single room share available — solo guests share a twin with a same-gender traveller, otherwise a single room with supplement",
   "A dedicated Korean-speaking tour leader throughout with local guides and private vehicles",
   "Meals as listed (8 breakfasts, 9 lunches, 8 dinners) — Auckland lamb, Rotorua hāngī, Queenstown lamb, Christchurch seafood",
   "Admissions — Sky Tower deck, Wai-O-Tapu geothermal area, Māori village, Skyline gondola, Milford Sound cruise, Taieri Gorge railway",
   "No shopping stops and no optional-extras pressure; guide and driver tips included",
   "NZeTA application handled for you, travel insurance (up to KRW 300 million) and a 24-hour emergency line"
  ],
  "exc": [
   "개인 경비 · 음료 · 주류",
   "1인 1실 사용 시 싱글차지",
   "자유시간 식사 · 쇼핑",
   "선택 관광 · 추가 입장료 (번지점프 · 스카이다이빙 · 밀포드 항공)",
   "여권 발급 비용 · NZeTA 변경 수수료",
   "국내선 초과 수하물 요금",
   "천재지변 · 결항 · 도로 통제에 따른 추가 비용"
  ],
  "excEn": [
   "Personal expenses, drinks and alcohol",
   "Single supplement",
   "Meals during free time and shopping",
   "Optional tours and extra admissions (bungee, skydiving, Milford flights)",
   "Passport fees and NZeTA amendment charges",
   "Excess baggage on domestic flights",
   "Additional costs from weather, cancelled flights or road closures"
  ],
  "tags": [
   "#뉴질랜드일주",
   "#밀포드사운드",
   "#남북섬"
  ],
  "dep": {
   "ko": "매주 목·일요일 출발 · 최소 4명",
   "en": "Thursdays and Sundays · from 4 travellers"
  },
  "city": {
   "ko": "서울·인천",
   "en": "Seoul · Incheon"
  },
  "tz": "Pacific/Auckland",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "leader",
   "roomshare"
  ],
  "guide": true
 },
 {
  "code": "MTA-OB-RUALL",
  "ko": "[러시아 전국일주 9일] 블라디보스토크 · 모스크바 · 상트페테르부르크 극동–서부 종단",
  "en": "[Russia Grand Tour 9 Days] Vladivostok · Moscow · St Petersburg — Pacific to the Baltic",
  "zh": "[俄罗斯全国一周9天] 符拉迪沃斯托克·莫斯科·圣彼得堡 远东至西部纵贯",
  "zhTw": "[俄羅斯全國一週9天] 海參崴·莫斯科·聖彼得堡 遠東至西部縱貫",
  "ja": "[ロシア全国一周9日] ウラジオストク・モスクワ・サンクトペテルブルク 極東から西部へ縦断",
  "region": "russia",
  "subregion": "moscow",
  "style": [
   "senior",
   "group"
  ],
  "days": 9,
  "nights": 8,
  "dur": "",
  "price": null,
  "photo": "images/overseas/ru01-a.webp",
  "badge": "전국일주 9일",
  "min": 4,
  "priv": true,
  "three": true,
  "sum": "태평양 블라디보스토크의 금각만과 러스키 섬, 케이블카 전망에서 러시아의 동쪽 끝을 열고, 9시간 비행으로 모스크바에 건너가 붉은광장과 성 바실리 대성당, 크렘린 궁전과 무기고를 봅니다. 야간열차로 상트페테르부르크에 가서 에르미타주 미술관과 표트르고프 분수궁, 네바 강 유람을 지나 다시 모스크바로 돌아와 지하철 궁전과 트레차코프 미술관으로 발트해에서 태평양까지 러시아를 종주합니다. 8박 9일, 국내선 1구간과 야간열차 1구간, 4성급 호텔 2인 1실(1인 룸조인 가능), 전담 인솔자 동행, 입장료와 러시아 특식이 포함된 노쇼핑·노옵션 상품입니다.",
  "sumEn": "The Golden Horn bay and Russky Island in Vladivostok open Russia’s Pacific edge, then a nine-hour flight crosses to Moscow for Red Square, St Basil’s, the Kremlin and the Armoury. An overnight train reaches St Petersburg for the Hermitage, Peterhof’s fountains and a Neva cruise, and the return to Moscow brings the metro palaces and the Tretyakov — the country crossed from the Baltic to the Pacific. Eight nights and nine days, one domestic flight and one overnight train, 4-star hotels in twin rooms with a single-room share option, a dedicated tour leader, admissions and Russian speciality meals included — no shopping stops, no optional extras.",
  "sumZh": "符拉迪沃斯托克金角湾与俄罗斯岛、缆车展望打开俄罗斯东端，九小时飞行到莫斯科，红场、圣瓦西里大教堂、克里姆林宫与军械库。夜车到圣彼得堡，冬宫、彼得霍夫喷泉宫与涅瓦河游船，再回莫斯科看地铁宫殿与特列季亚科夫画廊，从波罗的海到太平洋纵贯俄罗斯。8晚9天，国内航班1段与夜车1段，4星酒店双人间（可单人拼房），专职领队，含门票与俄式特色餐，无购物、无自费。",
  "sumJa": "ウラジオストクの金角湾とルースキー島、ケーブルカーの展望でロシアの東端を開き、9時間のフライトでモスクワへ。赤の広場、聖ワシリイ大聖堂、クレムリンと武器庫を見ます。夜行列車でサンクトペテルブルクへ行き、エルミタージュ美術館、ペテルゴフの噴水宮殿、ネヴァ川遊覧を経てモスクワに戻り、地下鉄の宮殿とトレチャコフ美術館でバルト海から太平洋まで縦断します。8泊9日、国内線1区間と夜行列車1区間、4つ星ホテル2名1室（1名相部屋可）、専任添乗員、入場料とロシア料理込み。",
  "it": [
   "1일차 인천 → 블라디보스토크 — 인천국제공항 집결 · 수속 · 인천 출발 — 블라디보스토크 약 2시간 · 블라디보스토크 도착 · 전용차량 · 금각만 전망대 · 케이블카",
   "2일차 블라디보스토크 — 러스키 섬 → 모스크바 — 호텔 조식 · 러스키 섬 · 극동연방대학교 · 등대 · 중식 · 자유시간 · 공항 이동 · 국내선 블라디보스토크 → 모스크바(약 9시간)",
   "3일차 모스크바 — 붉은광장 · 크렘린 — 호텔 조식 · 붉은광장 · 성 바실리 대성당 · 구움 · 크렘린 궁전 · 무기고 · 대포의 왕 · 중식 보르시",
   "4일차 모스크바 — 지하철 궁전 · 트레차코프 — 호텔 조식 · 지하철 궁전 투어(콤소몰스카야·키옙스카야) · 트레차코프 미술관 · 러시아 아이콘 · 중식 펠메니",
   "5일차 모스크바 → 상트페테르부르크 (야간열차) — 호텔 조식 · 노보데비치 수도원 · 모스크바 대학 · 중식 · 자유시간 · 레닌그라드스키 역 · 야간열차 승차",
   "6일차 상트페테르부르크 — 에르미타주 — 열차 조식 · 도착 · 호텔 짐 보관 · 에르미타주 미술관 · 중식 · 궁전 광장 · 알렉산드르 기둥 · 넵스키 대로",
   "7일차 표트르고프 · 상트 시내 — 호텔 조식 · 표트르고프 궁전 · 대분수 · 정원 · 중식 · 페테르파울 요새 · 성당",
   "8일차 상트 → 모스크바 — 호텔 조식 · 체크아웃 · 사프산 열차 상트 → 모스크바(약 4시간) · 중식 · 아르바트 거리 산책 · 자유시간 · 기념품",
   "9일차 모스크바 → 인천 — 호텔 조식 · 체크아웃 · 셰레메티예보 공항 · 수속 · 모스크바 출발 — 인천 약 8시간 30분 · 인천국제공항 도착 · 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Vladivostok — Meet at Incheon, check-in · Depart Incheon, about 2 h to Vladivostok · Arrive Vladivostok, private coach · Golden Horn viewpoint and the funicular",
   "Day 2 Vladivostok — Russky Island, then to Moscow — Breakfast · Russky Island, the federal university and the lighthouse · Lunch and free time · Airport transfer, flight to Moscow (about 9 h)",
   "Day 3 Moscow — Red Square and the Kremlin — Breakfast · Red Square, St Basil’s and GUM · The Kremlin, Armoury and Tsar Cannon · Borscht lunch",
   "Day 4 Moscow — metro palaces and the Tretyakov — Breakfast · Metro palace tour — Komsomolskaya and Kiyevskaya · The Tretyakov gallery and Russian icons · Pelmeni lunch",
   "Day 5 Moscow → St Petersburg by night train — Breakfast · Novodevichy convent and Moscow State University · Lunch and free time · Leningradsky station, board the night train",
   "Day 6 St Petersburg — the Hermitage — Breakfast on board, arrival · Drop bags, then the Hermitage · Lunch · Palace Square and Nevsky Prospekt",
   "Day 7 Peterhof and the city — Breakfast · Peterhof palace, Grand Cascade and gardens · Lunch · Peter and Paul fortress and cathedral",
   "Day 8 St Petersburg → Moscow — Breakfast and check-out · Sapsan train to Moscow (about 4 h) · Lunch and a walk on Arbat · Free time for gifts",
   "Day 9 Moscow → Incheon — Breakfast and check-out · Sheremetyevo airport, check-in · Depart Moscow, about 8 h 30 min to Incheon · Arrive Incheon the next day, tour ends"
  ],
  "inc": [
   "인천 ↔ 블라디보스토크 / 모스크바 ↔ 인천 국제선 항공료 · 유류할증료 · 공항세",
   "국내선 1구간 — 블라디보스토크→모스크바(약 9시간) · 야간열차 1구간 — 모스크바↔상트페테르부르크 2인 1실 쿠페",
   "호텔 7박 (2인 1실 트윈 · 조식 포함) — 블라디보스토크 1박 · 모스크바 3박 · 상트페테르부르크 2박 · 모스크바 1박 (야간열차 1박 별도)",
   "1인 룸조인 가능 — 같은 성별 여행자와 2인실을 함께 사용, 룸조인이 어려우면 1인실(싱글차지)로 안내",
   "전담 인솔자 전 일정 동행 + 현지 가이드 · 전용차량(공항·역·호텔 송영 포함)",
   "일정표 기재 식사 (조식 8 · 중식 9 · 석식 8) — 블라디보스토크 게·해산물 · 모스크바 보르시 · 상트 펠메니 · 블리니",
   "관광지 입장료 — 블라디보스토크 케이블카 · 크렘린 궁전·무기고 · 성 바실리 대성당 · 트레차코프 미술관 · 에르미타주 미술관 · 표트르고프 궁전 · 네바 강 유람선",
   "노쇼핑 · 노옵션 — 쇼핑센터·강제 옵션 없음, 가이드·기사 팁 포함",
   "여행자보험 (해외여행자보험 · 최대 3억 원 보장) · 24시간 긴급 연락"
  ],
  "incEn": [
   "International flights Incheon–Vladivostok and Moscow–Incheon, fuel surcharge and airport taxes",
   "One domestic flight Vladivostok–Moscow (about 9 h) and one overnight train Moscow–St Petersburg in a twin coupe",
   "Seven hotel nights in twin rooms with breakfast — Vladivostok 1, Moscow 3, St Petersburg 2, Moscow 1, plus the train night",
   "Single room share available — solo guests share a twin with a same-gender traveller, otherwise a single room with supplement",
   "A dedicated Korean-speaking tour leader throughout with local guides and private vehicles",
   "Meals as listed (8 breakfasts, 9 lunches, 8 dinners) — Vladivostok crab, Moscow borscht, St Petersburg pelmeni and blini",
   "Admissions — Vladivostok funicular, Kremlin and Armoury, St Basil’s, Tretyakov gallery, Hermitage, Peterhof palace, Neva cruise",
   "No shopping stops and no optional-extras pressure; guide and driver tips included",
   "Travel insurance (up to KRW 300 million cover) and a 24-hour emergency line"
  ],
  "exc": [
   "개인 경비 · 음료 · 주류",
   "1인 1실 사용 시 싱글차지 · 열차 쿠페 싱글 차지",
   "자유시간 식사 · 쇼핑",
   "선택 관광 · 추가 입장료 (볼쇼이 발레 · 러시아 목욕탕 · 헬기 투어)",
   "러시아 비자 발급 비용 (초청장 포함 대행)",
   "국내선 초과 수하물 요금",
   "천재지변 · 결항 · 열차 지연에 따른 추가 비용"
  ],
  "excEn": [
   "Personal expenses, drinks and alcohol",
   "Single supplement for hotels and the train coupe",
   "Meals during free time and shopping",
   "Optional tours and extra admissions (Bolshoi ballet, banya, helicopter)",
   "Russian visa fees including the invitation letter",
   "Excess baggage on the domestic flight",
   "Additional costs from weather, cancelled flights or rail delays"
  ],
  "tags": [
   "#러시아종단",
   "#모스크바",
   "#상트페테르부르크"
  ],
  "dep": {
   "ko": "매주 화요일 출발 · 최소 4명",
   "en": "Every Tuesday · from 4 travellers"
  },
  "city": {
   "ko": "서울·인천",
   "en": "Seoul · Incheon"
  },
  "tz": "Europe/Moscow",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "leader",
   "roomshare"
  ],
  "guide": true
 },
 {
  "code": "MTA-OB-CENALL",
  "ko": "[중앙아시아 3국 전국일주 9일] 우즈베키스탄(타슈켄트·사마르칸트·부하라) · 카자흐스탄(알마티·차른 캐년) 실크로드 종단",
  "en": "[Central Asia Grand Tour 9 Days] Uzbekistan (Tashkent, Samarkand, Bukhara) · Kazakhstan (Almaty, Charyn Canyon)",
  "zh": "[中亚三国全国一周9天] 乌兹别克斯坦（塔什干·撒马尔罕·布哈拉）·哈萨克斯坦（阿拉木图·恰伦峡谷）丝路纵贯",
  "zhTw": "[中亞三國全國一週9天] 烏茲別克（塔什干·撒馬爾罕·布哈拉）·哈薩克（阿拉木圖·恰倫峽谷）絲路縱貫",
  "ja": "[中央アジア3カ国全国一周9日] ウズベキスタン（タシケント・サマルカンド・ブハラ）・カザフスタン（アルマトイ・チャリン渓谷）",
  "region": "centralasia",
  "subregion": "uzbekistan",
  "style": [
   "senior",
   "group"
  ],
  "days": 9,
  "nights": 8,
  "dur": "",
  "price": null,
  "photo": "images/world/cas04.webp",
  "badge": "전국일주 9일",
  "min": 4,
  "priv": true,
  "three": true,
  "sum": "타슈켄트의 하스티이맘 광장과 초르수 시장에서 중앙아시아의 아침을 열고, 아프로시욥 고속열차로 사마르칸트에 내려 레기스탄 광장의 세 마드라사와 구르에미르 영묘, 샤히진다 묘지의 청록 타일을 봅니다. 부하라로 옮겨 아르크 성채와 포이칼론, 칼얀 미나레트 아래 실크로드 대상들의 골목을 걷고, 다시 타슈켄트를 거쳐 알마티로 건너가 판필로프 공원과 콕토베 언덕, 차른 캐년의 붉은 절벽과 콜사이 호수로 초원과 사막을 잇습니다. 8박 9일, 국내선 1구간과 고속열차 2구간, 4성급 호텔 2인 1실(1인 룸조인 가능), 전담 인솔자 동행, 입장료와 중앙아시아 특식이 포함된 노쇼핑·노옵션 상품입니다.",
  "sumEn": "Tashkent opens the region at Hast-Imam and the Chorsu bazaar, and the Afrosiyob high-speed train drops to Samarkand for the three madrasas of Registan, the Gur-e-Amir mausoleum and the turquoise tiles of Shah-i-Zinda. Bukhara follows with the Ark fortress, the Po-i-Kalyan ensemble and the caravanserai lanes, then back through Tashkent to Almaty for Panfilov park, Kok-Tobe and the red walls of Charyn Canyon and Kolsai lakes — steppe and desert joined. Eight nights and nine days, one domestic flight and two high-speed rail sectors, 4-star hotels in twin rooms with a single-room share option, a dedicated tour leader, admissions and Central Asian speciality meals included — no shopping stops, no optional extras.",
  "sumZh": "塔什干哈兹拉特伊玛目广场与楚苏市场打开中亚之晨，阿夫拉西奥布高铁到撒马尔罕，雷吉斯坦广场三座经学院、古尔埃米尔陵与夏伊辛达的蓝绿瓷砖。再到布哈拉，方舟城堡、波伊卡扬建筑群与商队小巷；经塔什干飞阿拉木图，潘菲洛夫公园、科克托别山、恰伦峡谷红色悬崖与科尔赛湖，把草原与沙漠连成一线。8晚9天，国内航班1段与高铁2段，4星酒店双人间（可单人拼房），专职领队，含门票与中亚特色餐，无购物、无自费。",
  "sumJa": "タシケントのハズラティ・イマーム広場とチョルス市場から中央アジアの朝を開き、アフラシヤブ高速列車でサマルカンドへ。レギスタン広場の三つのマドラサ、グリ・アミール廟、シャーヒ・ズィンダの青緑タイル。ブハラではアルク城塞、ポイ・カロン、隊商の路地を歩き、タシケント経由でアルマトイへ。パンフィロフ公園、コク・トベ、チャリン渓谷の赤い崖とコルサイ湖で草原と砂漠を結びます。8泊9日、国内線1区間と高速列車2区間、4つ星ホテル2名1室（1名相部屋可）、専任添乗員、入場料と中央アジア料理込み。",
  "it": [
   "1일차 인천 → 타슈켄트 — 인천국제공항 집결 · 수속 · 인천 출발 — 타슈켄트 약 7시간(시차 4시간) · 타슈켄트 도착 · 전용차량 · 하스티이맘 광장 · 쿠란 고본",
   "2일차 타슈켄트 → 사마르칸트 — 호텔 조식 · 초르수 시장 · 지하철 궁전 · 중식 · 타슈켄트역 · 아프로시욥 고속열차 사마르칸트(약 2시간 10분)",
   "3일차 사마르칸트 — 구르에미르 · 샤히진다 — 호텔 조식 · 구르에미르 영묘 · 비비하눔 사원 · 샤히진다 묘지 골목 · 중식",
   "4일차 사마르칸트 → 부하라 — 호텔 조식 · 체크아웃 · 고속열차 사마르칸트 → 부하라(약 1시간 30분) · 부하라 도착 · 중식 · 아르크 성채 · 보로칸 콤플렉스",
   "5일차 부하라 — 대상들의 도시 — 호텔 조식 · 사만왕조 영묘 · 초르미나르 · 라비하우즈 · 유대인 지구 · 중식",
   "6일차 부하라 → 타슈켄트 → 알마티 — 호텔 조식 · 체크아웃 · 열차·항공으로 타슈켄트 복귀 · 중식 · 국내선 타슈켄트 → 알마티(약 1시간 40분) · 알마티 도착 · 판필로프 공원",
   "7일차 알마티 — 차른 캐년 — 호텔 조식 · 차른 캐년 이동 — 약 3시간 · 차른 캐년 밸리 오브 캐슬 · 중식 · 콜사이 호수",
   "8일차 알마티 — 시내 · 자유 — 호텔 조식 · 젠코프 대성당 · 그린 바자르 · 중식 · 레핀 기념관 · 알마티 지하철",
   "9일차 알마티 → 인천 — 호텔 조식 · 체크아웃 · 알마티 공항 · 수속 · 알마티 출발 — 인천 약 6시간 30분 · 인천국제공항 도착 · 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Tashkent — Meet at Incheon, check-in · Depart Incheon, about 7 h to Tashkent · Arrive Tashkent, private coach · Hast-Imam square and the Uthman Quran",
   "Day 2 Tashkent → Samarkand — Breakfast · Chorsu bazaar and the metro palaces · Lunch and Tashkent station · Afrosiyob train to Samarkand (about 2 h 10 min)",
   "Day 3 Samarkand — Gur-e-Amir and Shah-i-Zinda — Breakfast · Gur-e-Amir mausoleum and Bibi-Khanym mosque · The Shah-i-Zinda necropolis · Lunch",
   "Day 4 Samarkand → Bukhara — Breakfast and check-out · High-speed train to Bukhara (about 1 h 30 min) · Arrive Bukhara, lunch · The Ark fortress and the Bolo-Khauz complex",
   "Day 5 Bukhara — the city of caravans — Breakfast · Samanid mausoleum and Chor Minor · Lyab-i Hauz and the old Jewish quarter · Lunch",
   "Day 6 Bukhara → Tashkent → Almaty — Breakfast and check-out · Train or flight back to Tashkent · Lunch and flight to Almaty (about 1 h 40 min) · Arrive Almaty, Panfilov park",
   "Day 7 Almaty — Charyn Canyon — Breakfast · Drive to Charyn Canyon — about 3 h · The Valley of Castles · Lunch and the Kolsai lakes",
   "Day 8 Almaty — the city and free time — Breakfast · Zenkov cathedral and the Green Bazaar · Lunch · The Repin museum and the Almaty metro",
   "Day 9 Almaty → Incheon — Breakfast and check-out · Almaty airport, check-in · Depart Almaty, about 6 h 30 min to Incheon · Arrive Incheon, tour ends"
  ],
  "inc": [
   "인천 ↔ 타슈켄트 / 알마티 ↔ 인천 국제선 항공료 · 유류할증료 · 공항세",
   "국내선 1구간 — 타슈켄트→알마티 · 고속열차 2구간 — 타슈켄트→사마르칸트 · 사마르칸트→부하라(아프로시욥·샤르크)",
   "호텔 8박 (2인 1실 트윈 · 조식 포함) — 타슈켄트 2박 · 사마르칸트 2박 · 부하라 2박 · 알마티 2박",
   "1인 룸조인 가능 — 같은 성별 여행자와 2인실을 함께 사용, 룸조인이 어려우면 1인실(싱글차지)로 안내",
   "전담 인솔자 전 일정 동행 + 현지 가이드 · 전용차량(공항·역·호텔 송영 포함)",
   "일정표 기재 식사 (조식 8 · 중식 9 · 석식 8) — 타슈켄트 플로프 · 사마르칸트 사브지 · 부하라 샤슐릭 · 알마티 베시바르막",
   "관광지 입장료 — 하스티이맘 · 초르수 시장 · 레기스탄 · 구르에미르 · 샤히진다 · 아르크 성채 · 포이칼론 · 판필로프 공원 · 차른 캐년 국립공원 · 콜사이 호수",
   "노쇼핑 · 노옵션 — 쇼핑센터·강제 옵션 없음, 가이드·기사 팁 포함",
   "여행자보험 (해외여행자보험 · 최대 3억 원 보장) · 24시간 긴급 연락"
  ],
  "incEn": [
   "International flights Incheon–Tashkent and Almaty–Incheon, fuel surcharge and airport taxes",
   "One domestic flight Tashkent–Almaty and two high-speed rail sectors — Tashkent–Samarkand and Samarkand–Bukhara",
   "Eight hotel nights in twin rooms with breakfast — Tashkent 2, Samarkand 2, Bukhara 2, Almaty 2",
   "Single room share available — solo guests share a twin with a same-gender traveller, otherwise a single room with supplement",
   "A dedicated Korean-speaking tour leader throughout with local guides and private vehicles",
   "Meals as listed (8 breakfasts, 9 lunches, 8 dinners) — Tashkent plov, Samarkand sabzi, Bukhara shashlik, Almaty beshbarmak",
   "Admissions — Hast-Imam, Chorsu bazaar, Registan, Gur-e-Amir, Shah-i-Zinda, the Ark, Po-i-Kalyan, Panfilov park, Charyn Canyon national park, Kolsai lakes",
   "No shopping stops and no optional-extras pressure; guide and driver tips included",
   "Travel insurance (up to KRW 300 million cover) and a 24-hour emergency line"
  ],
  "exc": [
   "개인 경비 · 음료 · 주류",
   "1인 1실 사용 시 싱글차지",
   "자유시간 식사 · 쇼핑",
   "선택 관광 · 추가 입장료 (민족 악기 공연 · 헬기 · 승마)",
   "비자 발급 비용 (우즈베키스탄·카자흐스탄 모두 한국 무비자)",
   "국내선 초과 수하물 요금",
   "천재지변 · 결항 · 도로 통제에 따른 추가 비용"
  ],
  "excEn": [
   "Personal expenses, drinks and alcohol",
   "Single supplement",
   "Meals during free time and shopping",
   "Optional tours and extra admissions (folk concert, helicopter, horse riding)",
   "Visa fees where required (visa-free for Korean passports in both countries)",
   "Excess baggage on the domestic flight",
   "Additional costs from weather, cancelled flights or road closures"
  ],
  "tags": [
   "#중앙아시아",
   "#실크로드",
   "#사마르칸트"
  ],
  "dep": {
   "ko": "매주 일요일 출발 · 최소 4명",
   "en": "Every Sunday · from 4 travellers"
  },
  "city": {
   "ko": "서울·인천",
   "en": "Seoul · Incheon"
  },
  "tz": "Asia/Tashkent",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "leader",
   "roomshare"
  ],
  "guide": true
 },
 {
  "code": "MTA-OB-EGALL",
  "ko": "[이집트 전국일주 9일] 카이로 · 기자 · 알렉산드리아 · 룩소르 · 아스완 · 홍해 후르가다 종단",
  "en": "[Egypt Grand Tour 9 Days] Cairo · Giza · Alexandria · Luxor · Aswan · Hurghada on the Red Sea",
  "zh": "[埃及全国一周9天] 开罗·吉萨·亚历山大·卢克索·阿斯旺·红海赫尔格达纵贯",
  "zhTw": "[埃及全國一週9天] 開羅·吉薩·亞歷山卓·盧克索·阿斯旺·紅海赫爾格達縱貫",
  "ja": "[エジプト全国一周9日] カイロ・ギザ・アレクサンドリア・ルクソール・アスワン・紅海フルガダ縦断",
  "region": "africa",
  "subregion": "other",
  "style": [
   "senior",
   "group"
  ],
  "days": 9,
  "nights": 8,
  "dur": "",
  "price": null,
  "photo": "images/overseas/eg01-a.webp",
  "badge": "전국일주 9일",
  "min": 4,
  "priv": true,
  "three": true,
  "sum": "기자 피라미드와 스핑크스 아래에서 고대 왕국의 첫 문을 열고, 카이로 이집트 박물관의 투탕카멘 황금 가면과 이슬람 지구의 칸 엘 칼릴리 시장을 지납니다. 지중해 알렉산드리아로 북쪽 끝을 확인한 뒤 야간열차로 남상부 룩소르에 내려 카르나크 신전과 왕가의 계곡, 하트셉수트 신전을 보고, 아스완의 필레 신전과 나일강 펠루카 항해, 홍해 후르가다의 산호초 스노클링으로 사막과 바다를 함께 담습니다. 8박 9일, 국내선 1구간과 야간열차 1구간, 5성급 호텔·리조트 2인 1실(1인 룸조인 가능), 전담 인솔자 동행, 유적 입장료와 이집트 특식이 포함된 노쇼핑·노옵션 상품입니다.",
  "sumEn": "The pyramids and Sphinx at Giza open the ancient kingdom, then Cairo’s Egyptian Museum with Tutankhamun’s gold mask and the lanes of Khan el-Khalili. Alexandria marks the Mediterranean edge, an overnight train runs south to Luxor for Karnak, the Valley of the Kings and Hatshepsut’s temple, and Aswan brings Philae, a felucca sail on the Nile and snorkelling on the Red Sea reefs at Hurghada — desert and sea in one route. Eight nights and nine days, one domestic flight and one overnight train, 5-star hotels and resorts in twin rooms with a single-room share option, a dedicated tour leader, monument admissions and Egyptian speciality meals included — no shopping stops, no optional extras.",
  "sumZh": "吉萨金字塔与狮身人面像打开古王国之门，开罗埃及博物馆的图坦卡蒙金面具与汗哈利利市场相连。北上地中海亚历山大确认北端，夜车南下卢克索，卡纳克神庙、帝王谷与哈特谢普苏特神庙，再往阿斯旺菲莱神庙、尼罗河帆船，最后红海赫尔格达的珊瑚礁浮潜，把沙漠与海洋一起收进来。8晚9天，国内航班1段与夜车1段，5星酒店·度假村双人间（可单人拼房），专职领队，含遗迹门票与埃及特色餐，无购物、无自费。",
  "sumJa": "ギザのピラミッドとスフィンクスで古代王国の扉を開き、カイロ考古学博物館のツタンカーメンの黄金マスク、ハーン・エル・ハリーリー市場へ。地中海アレクサンドリアで北端を確かめ、夜行列車で南のルクソールへ。カルナック神殿、王家の谷、ハトシェプスト神殿、アスワンのフィラエ神殿とナイル川ファルーカ、紅海フルガダのサンゴ礁シュノーケリングで砂漠と海を一緒に巡ります。8泊9日、国内線1区間と夜行列車1区間、5つ星ホテル・リゾート2名1室（1名相部屋可）、専任添乗員、遺跡入場料とエジプト料理込み。",
  "it": [
   "1일차 인천 → 카이로 — 인천국제공항 집결 · 수속 · 인천 출발 — 카이로 약 15시간(경유) · 카이로 도착 · 전용차량 · 호텔 체크인",
   "2일차 기자 피라미드 · 이집트 박물관 — 호텔 조식 · 기자 피라미드 3기 · 스핑크스 · 중식 코샤리 · 이집트 박물관 · 투탕카멘",
   "3일차 카이로 → 알렉산드리아 — 호텔 조식 · 체크아웃 · 알렉산드리아 이동 — 약 3시간 · 중식 지중해 해산물 · 카이트베이 성채 · 알렉산드리아 도서관",
   "4일차 알렉산드리아 → 카이로 → 룩소르 (야간열차) — 호텔 조식 · 카이로 복귀 · 이슬람 지구 사원 · 중식 · 자유시간 · 기자 야경",
   "5일차 룩소르 — 카르나크 · 룩소르 신전 — 열차 조식 · 도착 · 호텔 조식 · 짐 보관 · 카르나크 신전 · 아문 라 · 중식",
   "6일차 룩소르 — 왕가의 계곡 · 하트셉수트 — 호텔 조식 · 왕가의 계곡 · 투탕카멘 묘 · 하트셉수트 신전 · 멤논 거상 · 중식",
   "7일차 아스완 — 필레 · 펠루카 — 호텔 조식 · 필레 신전 · 이시스 신전 · 아스완 댐 · 오벨리스크 채석장 · 중식",
   "8일차 아스완 → 홍해 후르가다 — 호텔 조식 · 체크아웃 · 후르가다 이동 — 사막 도로 약 4시간 30분 · 리조트 체크인 · 중식 · 홍해 해변 · 스노클링",
   "9일차 후르가다 → 카이로 → 인천 — 리조트 조식 · 체크아웃 · 후르가다 공항 · 국내선 카이로(약 1시간) · 카이로 경유 · 국제선 수속 · 카이로 출발 — 인천 약 13시간"
  ],
  "itEn": [
   "Day 1 Incheon → Cairo — Meet at Incheon, check-in · Depart Incheon, about 15 h to Cairo · Arrive Cairo, private coach · Hotel check-in",
   "Day 2 Giza pyramids and the Egyptian Museum — Breakfast · The three pyramids and the Sphinx · Koshari lunch · The Egyptian Museum and Tutankhamun",
   "Day 3 Cairo → Alexandria — Breakfast and check-out · Drive to Alexandria — about 3 h · Mediterranean seafood lunch · Qaitbay citadel and the Bibliotheca Alexandrina",
   "Day 4 Alexandria → Cairo → Luxor by sleeper — Breakfast · Back to Cairo, the Islamic quarter mosques · Lunch · Free time and Giza by night",
   "Day 5 Luxor — Karnak and Luxor temple — Breakfast on board, arrival · Hotel check-in and breakfast · Karnak temple and Amun-Ra · Lunch",
   "Day 6 Luxor — the Valley of the Kings — Breakfast · Valley of the Kings and Tutankhamun’s tomb · Hatshepsut temple and the Colossi of Memnon · Lunch",
   "Day 7 Aswan — Philae and a felucca — Breakfast · Philae temple of Isis · Aswan High Dam and the unfinished obelisk · Lunch",
   "Day 8 Aswan → Hurghada on the Red Sea — Breakfast and check-out · Desert road to Hurghada — about 4 h 30 min · Resort check-in and lunch · Red Sea beach and snorkelling",
   "Day 9 Hurghada → Cairo → Incheon — Breakfast and check-out · Hurghada airport, flight to Cairo (about 1 h) · Cairo transit and international check-in · Depart Cairo, about 13 h to Incheon"
  ],
  "inc": [
   "인천 ↔ 카이로 / 후르가다 ↔ 카이로 ↔ 인천 국제선 및 국내선 항공료 · 유류할증료 · 공항세",
   "국내선 1구간 — 후르가다→카이로 · 야간열차 1구간 — 카이로→룩소르(2인 1실 슬리퍼) · 아스완→룩소르 구간 열차",
   "호텔·리조트 8박 (2인 1실 트윈 · 조식 포함) — 카이로 2박 · 알렉산드리아 1박 · 룩소르 2박 · 아스완 1박 · 후르가다 2박",
   "1인 룸조인 가능 — 같은 성별 여행자와 2인실을 함께 사용, 룸조인이 어려우면 1인실(싱글차지)로 안내",
   "전담 인솔자 전 일정 동행 + 이집트학 전공 한국어 가이드 · 전용차량(공항·역·호텔 송영 포함)",
   "일정표 기재 식사 (조식 8 · 중식 9 · 석식 7) — 코샤리 · 타진 · 룩소르 구운 비둘기 · 후르가다 해산물",
   "관광지 입장료 — 기자 피라미드·스핑크스 · 이집트 박물관 · 칸 엘 칼릴리 · 카이트베이 성채 · 카르나크 · 룩소르 신전 · 왕가의 계곡 · 하트셉수트 신전 · 필레 신전 · 나일강 펠루카 · 홍해 스노클링",
   "노쇼핑 · 노옵션 — 파피루스·향수 상점 강매 없음, 가이드·기사 팁 포함",
   "여행자보험 (해외여행자보험 · 최대 3억 원 보장) · 24시간 긴급 연락"
  ],
  "incEn": [
   "International and domestic flights Incheon–Cairo and Hurghada–Cairo–Incheon, fuel surcharge and airport taxes",
   "One domestic flight Hurghada–Cairo, one overnight sleeper train Cairo–Luxor (twin cabin) and the Aswan–Luxor rail sector",
   "Eight hotel and resort nights in twin rooms with breakfast — Cairo 2, Alexandria 1, Luxor 2, Aswan 1, Hurghada 2",
   "Single room share available — solo guests share a twin with a same-gender traveller, otherwise a single room with supplement",
   "A dedicated Korean-speaking tour leader throughout with an Egyptologist guide and private vehicles",
   "Meals as listed (8 breakfasts, 9 lunches, 7 dinners) — koshari, tagine, Luxor roast pigeon, Hurghada seafood",
   "Admissions — Giza pyramids and Sphinx, Egyptian Museum, Khan el-Khalili, Qaitbay citadel, Karnak, Luxor temple, Valley of the Kings, Hatshepsut temple, Philae, felucca sail, Red Sea snorkelling",
   "No shopping stops and no papyrus or perfume shop pressure; guide and driver tips included",
   "Travel insurance (up to KRW 300 million cover) and a 24-hour emergency line"
  ],
  "exc": [
   "개인 경비 · 음료 · 주류",
   "1인 1실 사용 시 싱글차지 · 열차 슬리퍼 싱글 차지",
   "자유시간 식사 · 쇼핑",
   "선택 관광 · 추가 입장료 (아부심벨 · 피라미드 내부 · 열기구 · 스쿠버다이빙)",
   "이집트 비자 (도착 비자 25달러 또는 전자비자)",
   "국내선 초과 수하물 요금",
   "천재지변 · 결항 · 사막 모래바람에 따른 추가 비용"
  ],
  "excEn": [
   "Personal expenses, drinks and alcohol",
   "Single supplement for hotels and the sleeper cabin",
   "Meals during free time and shopping",
   "Optional tours and extra admissions (Abu Simbel, pyramid interior, balloon, diving)",
   "Egyptian visa (USD 25 on arrival or e-visa)",
   "Excess baggage on the domestic flight",
   "Additional costs from weather, cancelled flights or sandstorms"
  ],
  "tags": [
   "#이집트일주",
   "#룩소르",
   "#홍해"
  ],
  "dep": {
   "ko": "매주 수·토요일 출발 · 최소 4명",
   "en": "Wednesdays and Saturdays · from 4 travellers"
  },
  "city": {
   "ko": "서울·인천",
   "en": "Seoul · Incheon"
  },
  "tz": "Africa/Cairo",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "leader",
   "roomshare"
  ],
  "guide": true,
  "air": true
 },
 {
  "code": "MTA-OB-MAALL",
  "ko": "[모로코 전국일주 9일] 카사블랑카 · 라바트 · 페스 · 사하라 메르주가 · 토드라 협곡 · 마라케시",
  "en": "[Morocco Grand Tour 9 Days] Casablanca · Rabat · Fes · the Sahara at Merzouga · Todra Gorge · Marrakech",
  "zh": "[摩洛哥全国一周9天] 卡萨布兰卡·拉巴特·非斯·撒哈拉梅尔祖卡·托德拉峡谷·马拉喀什",
  "zhTw": "[摩洛哥全國一週9天] 卡薩布蘭卡·拉巴特·非斯·撒哈拉梅爾祖卡·托德拉峽谷·馬拉喀什",
  "ja": "[モロッコ全国一周9日] カサブランカ・ラバト・フェズ・サハラ砂漠メルズーガ・トドラ峡谷・マラケシュ",
  "region": "africa",
  "subregion": "other",
  "style": [
   "senior",
   "group"
  ],
  "days": 9,
  "nights": 8,
  "dur": "",
  "price": null,
  "photo": "images/overseas/ma01-a.webp",
  "badge": "전국일주 9일",
  "min": 4,
  "priv": true,
  "three": true,
  "sum": "카사블랑카의 하산 2세 모스크가 바다 위로 솟은 모습으로 시작해, 수도 라바트의 하산탑과 우다야 성곽을 지나 페스의 9,000개 골목 메디나와 가죽 염색장, 알 카라우인 사원을 걷습니다. 아틀라스 산맥을 넘어 사하라 메르주가에 닿으면 낙타를 타고 모래언덕 위로 올라가 텐트 캠프에서 별을 맞고, 토드라 협곡과 아이트 벤 하두 흙 성채를 지나 마라케시의 마조렐 정원과 제마 엘 프나 광장, 사프란·향신료 시장으로 모로코를 한 바퀴 돕니다. 8박 9일, 4~5성급 리조트·리야드 2인 1실(1인 룸조인 가능), 전담 인솔자 동행, 사막 캠프 1박과 입장료, 모로코 특식이 포함된 노쇼핑·노옵션 상품입니다.",
  "sumEn": "Hassan II mosque rising over the Atlantic opens Casablanca, and Rabat brings the Hassan Tower and the Oudayas kasbah before Fes — 9,000 medina lanes, the tanneries and al-Qarawiyyin. Over the Atlas to Merzouga, camels climb the dunes to a desert camp under the stars, then the Todra Gorge and Aït Benhaddou lead to Marrakech for the Majorelle garden, Jemaa el-Fnaa and the spice souks — a full circle of Morocco. Eight nights and nine days, 4–5 star resorts and riads in twin rooms with a single-room share option, a dedicated tour leader, the desert camp night, admissions and Moroccan speciality meals included — no shopping stops, no optional extras.",
  "sumZh": "卡萨布兰卡哈桑二世清真寺立于大西洋上，拉巴特哈桑塔与乌达雅堡，再到非斯九千条麦地那小巷、皮革染坊与卡拉维因清真寺。翻越阿特拉斯山到撒哈拉梅尔祖卡，骑骆驼上沙丘，在帐篷营地看星河；托德拉峡谷与阿伊特本哈杜土堡，最后马拉喀什马若雷勒花园、德吉玛广场与香料市集。8晚9天，4~5星度假村·庭院酒店双人间（可单人拼房），专职领队，含沙漠营地1晚与门票、摩洛哥特色餐，无购物、无自费。",
  "sumJa": "カサブランカのハッサン2世モスクが大西洋に立つ姿から始め、ラバトのハッサン塔とウダイヤのカスバ、フェズの9,000のメディナの路地と革なめし場、カラウィイン寺院へ。アトラス山脈を越えてサハラのメルズーガへ。ラクダで砂丘に上がり、テントキャンプで星を迎えます。トドラ峡谷とアイット・ベン・ハドゥの土の城、マラケシュのマジョレル庭園、ジェマ・エル・フナ広場、スパイス市場でモロッコを一周。8泊9日、4〜5つ星リゾート・リヤド2名1室（1名相部屋可）、専任添乗員、砂漠キャンプ1泊と入場料、モロッコ料理込み。",
  "it": [
   "1일차 인천 → 카사블랑카 — 인천국제공항 집결 · 수속 · 인천 출발 — 카사블랑카 약 17시간(경유) · 카사블랑카 도착 · 전용차량 · 호텔 체크인",
   "2일차 카사블랑카 → 라바트 — 호텔 조식 · 하산 2세 모스크 · 무함마드 5세 광장 · 중식 타진 · 라바트 이동 — 약 1시간 30분",
   "3일차 라바트 → 페스 — 호텔 조식 · 체크아웃 · 페스 이동 — 약 3시간 · 중식 · 메디나 입구 · 부 이나니아 마드라사 · 알 카라우인",
   "4일차 페스 — 메디나 하루 — 리야드 조식 · 왕궁 문 · 유대인 지구 · 네자린 목공방 · 직조 공방 · 중식",
   "5일차 페스 → 사하라 메르주가 — 리야드 조식 · 체크아웃 · 이프란 · 아틀라스 삼나무 숲 · 중식 미달트 · 지즈 협곡 · 에르푸드",
   "6일차 메르주가 → 토드라 협곡 → 우아르자자트 — 사막 일출 · 캠프 조식 · 리사니 · 팔미에 숲 · 중식 티네기르 · 토드라 협곡 산책",
   "7일차 아이트 벤 하두 → 마라케시 — 호텔 조식 · 체크아웃 · 아이트 벤 하두 흙 성채 · 영화 촬영지 · 티치카 고개 · 중식 · 마라케시 도착 · 리야드 체크인",
   "8일차 마라케시 — 정원 · 궁전 · 시장 — 리야드 조식 · 마조렐 정원 · 베르베르 박물관 · 바히아 궁전 · 사드 왕조 무덤 · 중식 탄지아",
   "9일차 마라케시 → 카사블랑카 → 인천 — 리야드 조식 · 체크아웃 · 카사블랑카 이동 — 약 2시간 30분 · 무함마드 5세 공항 · 수속 · 카사블랑카 출발 — 인천 약 16시간(경유)"
  ],
  "itEn": [
   "Day 1 Incheon → Casablanca — Meet at Incheon, check-in · Depart Incheon, about 17 h to Casablanca · Arrive Casablanca, private vehicle · Hotel check-in",
   "Day 2 Casablanca → Rabat — Breakfast · Hassan II mosque and Mohammed V square · Tagine lunch · Drive to Rabat — about 1 h 30 min",
   "Day 3 Rabat → Fes — Breakfast and check-out · Drive to Fes — about 3 h · Lunch at the medina gate · Bou Inania madrasa and al-Qarawiyyin",
   "Day 4 Fes — a day in the medina — Riad breakfast · The royal palace gates and the mellah · Nejjarine woodwork and weaving workshops · Lunch",
   "Day 5 Fes → the Sahara at Merzouga — Breakfast and check-out · Ifrane and the Atlas cedar forest · Lunch at Midelt · Ziz gorge and Erfoud",
   "Day 6 Merzouga → Todra Gorge → Ouarzazate — Sunrise on the dunes and camp breakfast · Rissani and the palm groves · Lunch at Tinghir · Walk the Todra gorge",
   "Day 7 Aït Benhaddou → Marrakech — Breakfast and check-out · Aït Benhaddou kasbah and film locations · Tizi n’Tichka pass and lunch · Arrive Marrakech, riad check-in",
   "Day 8 Marrakech — gardens, palaces and souks — Riad breakfast · Majorelle garden and the Berber museum · Bahia palace and the Saadian tombs · Tanjia lunch",
   "Day 9 Marrakech → Casablanca → Incheon — Breakfast and check-out · Drive to Casablanca — about 2 h 30 min · Mohammed V airport, check-in · Depart Casablanca, about 16 h to Incheon"
  ],
  "inc": [
   "인천 ↔ 카사블랑카 국제선 항공료 · 유류할증료 · 공항세",
   "전 일정 전용차량 1대(기사 포함) — 카사블랑카–라바트–페스–메르주가–토드라–마라케시 약 1,400km",
   "숙박 8박 (2인 1실 트윈 · 조식 포함) — 카사블랑카 1박 · 라바트 1박 · 페스 2박 · 사하라 캠프 1박 · 토드라 1박 · 마라케시 2박",
   "1인 룸조인 가능 — 같은 성별 여행자와 2인실을 함께 사용, 룸조인이 어려우면 1인실(싱글차지)로 안내",
   "전담 인솔자 전 일정 동행 + 현지 가이드 · 사하라 낙타 트레킹과 4WD",
   "일정표 기재 식사 (조식 8 · 중식 9 · 석식 7) — 카사블랑카 타진 · 페스 쿠스쿠스 · 사하라 타진 · 마라케시 탄지아",
   "관광지 입장료 — 하산 2세 모스크 · 하산탑 · 우다야 성곽 · 페스 메디나·가죽 염색장 · 알 카라우인 · 토드라 협곡 · 아이트 벤 하두 · 마조렐 정원 · 바히아 궁전",
   "노쇼핑 · 노옵션 — 가죽·카펫 상점 강매 없음, 가이드·기사 팁 포함",
   "여행자보험 (해외여행자보험 · 최대 3억 원 보장) · 24시간 긴급 연락"
  ],
  "incEn": [
   "International flights Incheon–Casablanca and return, fuel surcharge and airport taxes",
   "A private vehicle and driver for the whole route — Casablanca, Rabat, Fes, Merzouga, Todra, Marrakech, about 1,400 km",
   "Eight nights in twin rooms with breakfast — Casablanca 1, Rabat 1, Fes 2, Sahara camp 1, Todra 1, Marrakech 2",
   "Single room share available — solo guests share a twin with a same-gender traveller, otherwise a single room with supplement",
   "A dedicated Korean-speaking tour leader throughout with a local guide, camel trek and 4WD in the Sahara",
   "Meals as listed (8 breakfasts, 9 lunches, 7 dinners) — Casablanca tagine, Fes couscous, Sahara tagine, Marrakech tanjia",
   "Admissions — Hassan II mosque, Hassan Tower, Oudayas kasbah, Fes medina and tanneries, al-Qarawiyyin, Todra gorge, Aït Benhaddou, Majorelle garden, Bahia palace",
   "No shopping stops and no leather or carpet pressure; guide and driver tips included",
   "Travel insurance (up to KRW 300 million cover) and a 24-hour emergency line"
  ],
  "exc": [
   "개인 경비 · 음료 · 주류",
   "1인 1실 사용 시 싱글차지 · 사하라 캠프 업그레이드",
   "자유시간 식사 · 쇼핑",
   "선택 관광 · 추가 입장료 (열기구 · 아틀라스 트레킹 · 하맘)",
   "모로코는 한국 무비자 90일",
   "초과 수하물 요금",
   "천재지변 · 산사태 · 모래바람에 따른 추가 비용"
  ],
  "excEn": [
   "Personal expenses, drinks and alcohol",
   "Single supplement and Sahara camp upgrades",
   "Meals during free time and shopping",
   "Optional tours and extra admissions (balloon, Atlas trekking, hammam)",
   "Morocco is visa-free for Korean passports for 90 days",
   "Excess baggage",
   "Additional costs from weather, landslides or sandstorms"
  ],
  "tags": [
   "#모로코일주",
   "#사하라캠프",
   "#마라케시"
  ],
  "dep": {
   "ko": "매주 월·목요일 출발 · 최소 4명",
   "en": "Mondays and Thursdays · from 4 travellers"
  },
  "city": {
   "ko": "서울·인천",
   "en": "Seoul · Incheon"
  },
  "tz": "Africa/Casablanca",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "leader",
   "roomshare"
  ],
  "guide": true,
  "air": true
 },
 {
  "code": "MTA-OB-KEALL",
  "ko": "[케냐·탄자니아 전국일주 10일] 나이로비 · 마사이마라 · 세렝게티 · 응고롱고로 · 잔지바르 사파리 종단",
  "en": "[Kenya & Tanzania Grand Safari 10 Days] Nairobi · Masai Mara · Serengeti · Ngorongoro · Zanzibar",
  "zh": "[肯尼亚·坦桑尼亚全国一周10天] 内罗毕·马赛马拉·塞伦盖蒂·恩戈罗恩戈罗·桑给巴尔",
  "zhTw": "[肯亞·坦尚尼亞全國一週10天] 奈洛比·馬賽馬拉·塞倫蓋蒂·恩戈羅恩戈羅·尚吉巴",
  "ja": "[ケニア・タンザニア全国一周10日] ナイロビ・マサイマラ・セレンゲティ・ンゴロンゴロ・ザンジバル",
  "region": "kenya",
  "subregion": "kenya_tanzania",
  "style": [
   "senior",
   "group"
  ],
  "days": 10,
  "nights": 9,
  "dur": "",
  "price": null,
  "photo": "images/africa/af08-a.webp",
  "badge": "전국일주 10일",
  "min": 4,
  "priv": true,
  "three": true,
  "sum": "나이로비 기린센터와 카렌 블릭센 박물관에서 출발해, 마사이마라 초원에서 사파리 지프로 빅5를 찾고 마사이 마을을 방문합니다. 국경을 넘어 세렝게티로 들어가 누 떼가 지나가는 평원 한가운데 텐트 롯지에서 밤을 보내고, 응고롱고로 분화구 바닥에서 검은 코뿔소와 분홍 홍학을 봅니다. 마지막은 인도양 잔지바르 — 스톤타운의 향신료 시장과 스파이스 투어, 눈구위 백사장으로 사파리와 바다를 잇는 9박 10일입니다. 전 일정 4~5성 롯지·리조트 2인 1실(1인 룸조인 가능), 전담 인솔자와 현지 사파리 가이드, 게임드라이브·입장료·특식이 포함된 노쇼핑·노옵션 상품입니다.",
  "sumEn": "Nairobi opens at the giraffe centre and the Karen Blixen museum, then the Masai Mara brings the big five on game drives and a Maasai village visit. Cross the border into the Serengeti to sleep in a tented lodge on the plains of the wildebeest migration, and drop into Ngorongoro crater for black rhino and pink flamingos. Zanzibar closes it — the spice market and a spice tour in Stone Town, then the white sand of Nungwi. Nine nights and ten days, 4–5 star lodges and resorts in twin rooms with a single-room share option, a dedicated tour leader with local safari guides, game drives, park fees and speciality meals included — no shopping stops, no optional extras.",
  "sumZh": "内罗毕长颈鹿中心与卡伦故居开场，马赛马拉草原乘吉普寻找非洲五霸，并拜访马赛村。跨过边境进入塞伦盖蒂，在角马迁徙平原的帐篷营地过夜，下到恩戈罗恩戈罗火山口看黑犀牛与粉色火烈鸟。最后是印度洋桑给巴尔——石头城香料市场与香料之旅、南圭白沙滩。9晚10天，4~5星营地·度假村双人间（可单人拼房），专职领队与当地游猎向导，含游猎、门票与特色餐，无购物、无自费。",
  "sumJa": "ナイロビのキリンセンターとカレン・ブリクセン博物館から、マサイマラの草原でジープサファリによりビッグファイブを探し、マサイの村を訪ねます。国境を越えてセレンゲティへ入り、ヌーの大移動の平原のテントロッジで一夜。ンゴロンゴロの火口底でクロサイとピンクのフラミンゴを見ます。最後はインド洋のザンジバル——ストーンタウンのスパイス市場とスパイスツアー、ヌングイの白砂。9泊10日、4〜5つ星ロッジ・リゾート2名1室（1名相部屋可）、専任添乗員と現地サファリガイド、ゲームドライブ・入場料・料理込み。",
  "it": [
   "1일차 인천 → 나이로비 — 인천국제공항 집결 · 수속 · 인천 출발 — 나이로비 약 16시간(경유) · 나이로비 도착 · 전용차량 · 호텔 체크인",
   "2일차 나이로비 — 기린센터 → 마사이마라 — 호텔 조식 · 기린센터 · 카렌 블릭센 박물관 · 중식 니야마 초마 · 마사이마라 이동 — 약 5시간(경비행기 선택 가능)",
   "3일차 마사이마라 — 게임드라이브 2회 — 새벽 게임드라이브 · 일출 · 롯지 조식 · 마사이 마을 방문 · 소떼 · 중식 · 휴식",
   "4일차 마사이마라 → 세렝게티 — 롯지 조식 · 출발 · 이세바니아 국경 · 출국·입국 수속 · 세렝게티 입구 · 피크닉 런치 · 세렝게티 게임드라이브",
   "5일차 세렝게티 — 하루 사파리 — 새벽 게임드라이브 · 세로네라 · 롯지 조식 · 누 이동 경로 · 코끼리 무리 · 피크닉 런치",
   "6일차 세렝게티 → 응고롱고로 — 롯지 조식 · 출발 · 올두바이 협곡 · 나트론 호수 전망 · 중식 · 크레이터 전망대 · 응고롱고로 분화구 하강 사파리",
   "7일차 응고롱고로 → 아루샤 → 잔지바르 — 롯지 조식 · 체크아웃 · 아루샤 이동 — 약 3시간 · 중식 · 아루샤 공항 · 국내선 잔지바르(약 1시간 20분) · 잔지바르 도착 · 스톤타운 산책",
   "8일차 잔지바르 — 스파이스 투어 · 해변 — 리조트 조식 · 스파이스 투어 · 정향·바닐라 농장 · 중식 · 스톤타운 · 옛 노예시장 · 성당 · 술탄 궁전",
   "9일차 잔지바르 — 자유 · 스노클링 — 리조트 조식 · 스노클링 보트(선택) · 산호초 · 중식 · 자유시간 · 해변 산책 · 레스토랑",
   "10일차 잔지바르 → 인천 — 리조트 조식 · 체크아웃 · 잔지바르 공항 · 수속 · 잔지바르 출발 — 인천 약 17시간(경유) · 인천국제공항 도착 · 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Nairobi — Meet at Incheon, check-in · Depart Incheon, about 16 h to Nairobi · Arrive Nairobi, private vehicle · Hotel check-in",
   "Day 2 Nairobi — giraffe centre, then the Mara — Breakfast · Giraffe Centre and the Karen Blixen museum · Nyama choma lunch · To the Masai Mara — about 5 h by road",
   "Day 3 Masai Mara — two game drives — Dawn game drive and sunrise · Lodge breakfast · Maasai village visit · Lunch and rest",
   "Day 4 Masai Mara → Serengeti — Breakfast and departure · Isebania border formalities · Serengeti gate and a picnic lunch · Serengeti game drive",
   "Day 5 Serengeti — a full day of safari — Dawn game drive in Seronera · Lodge breakfast · The migration routes and elephant herds · Picnic lunch",
   "Day 6 Serengeti → Ngorongoro — Breakfast and departure · Olduvai Gorge and views of Lake Natron · Lunch at the crater rim · Descend into Ngorongoro crater",
   "Day 7 Ngorongoro → Arusha → Zanzibar — Breakfast and check-out · Drive to Arusha — about 3 h, lunch · Arusha airport, flight to Zanzibar (about 1 h 20 min) · Arrive Zanzibar, walk Stone Town",
   "Day 8 Zanzibar — spice tour and the beach — Breakfast · Spice tour — clove and vanilla farms · Lunch in Stone Town · The old slave market, cathedral and sultan’s palace",
   "Day 9 Zanzibar — free day and snorkelling — Breakfast · Optional snorkelling boat and reefs · Lunch and free time · Beach walk and dinner",
   "Day 10 Zanzibar → Incheon — Breakfast and check-out · Zanzibar airport, check-in · Depart Zanzibar, about 17 h to Incheon · Arrive Incheon the next day, tour ends"
  ],
  "inc": [
   "인천 ↔ 나이로비 / 잔지바르 ↔ 인천 국제선 항공료 · 유류할증료 · 공항세",
   "국내선 1구간 — 아루샤→잔지바르 · 사파리 전용 4WD 랜드크루저(창문 확장형) 전 일정",
   "숙박 9박 (2인 1실 · 조식 포함) — 나이로비 1박 · 마사이마라 2박 · 세렝게티 2박 · 응고롱고로 1박 · 아루샤 1박 · 잔지바르 2박",
   "1인 룸조인 가능 — 같은 성별 여행자와 2인실을 함께 사용, 룸조인이 어려우면 1인실(싱글차지)로 안내",
   "전담 인솔자 전 일정 동행 + 케냐·탄자니아 현지 사파리 가이드(영어/스와힐리) · 통역",
   "일정표 기재 식사 (조식 9 · 중식 10 · 석식 8) — 나이로비 니야마 초마 · 사파리 피크닉 런치 · 응고롱고로 뷔페 · 잔지바르 해산물",
   "사파리 — 마사이마라 게임드라이브 4회 · 세렝게티 2회 · 응고롱고로 크레이터 1회 · 공원 입장료·보존료 · 마사이 마을 방문 · 잔지바르 스파이스 투어",
   "노쇼핑 · 노옵션 — 쇼핑센터·강제 옵션 없음, 가이드·기사 팁 포함",
   "황열·말라리아 예방 안내 · 여행자보험 (최대 3억 원 보장) · 24시간 긴급 연락"
  ],
  "incEn": [
   "International flights Incheon–Nairobi and Zanzibar–Incheon, fuel surcharge and airport taxes",
   "One domestic flight Arusha–Zanzibar and a private 4WD Land Cruiser with pop-up roof for all game drives",
   "Nine nights in twin rooms with breakfast — Nairobi 1, Masai Mara 2, Serengeti 2, Ngorongoro 1, Arusha 1, Zanzibar 2",
   "Single room share available — solo guests share a twin with a same-gender traveller, otherwise a single room with supplement",
   "A dedicated Korean-speaking tour leader throughout with Kenyan and Tanzanian safari guides (English and Swahili) and interpretation",
   "Meals as listed (9 breakfasts, 10 lunches, 8 dinners) — Nairobi nyama choma, safari picnic lunches, Ngorongoro buffet, Zanzibar seafood",
   "Safari — four game drives in the Mara, two in the Serengeti, one in Ngorongoro crater, park and conservation fees, a Maasai village visit and a Zanzibar spice tour",
   "No shopping stops and no optional-extras pressure; guide and driver tips included",
   "Yellow fever and malaria guidance, travel insurance (up to KRW 300 million) and a 24-hour emergency line"
  ],
  "exc": [
   "개인 경비 · 음료 · 주류",
   "1인 1실 사용 시 싱글차지 · 텐트 롯지 싱글 차지",
   "자유시간 식사 · 쇼핑",
   "선택 관광 · 추가 입장료 (열기구 사파리 · 마사이 마라 나이트 게임드라이브)",
   "케냐·탄자니아 비자 (케냐 eTA · 탄자니아 도착 비자)",
   "황열 예방접종 비용",
   "천재지변 · 결항 · 공원 통제에 따른 추가 비용"
  ],
  "excEn": [
   "Personal expenses, drinks and alcohol",
   "Single supplement for lodges and tented camps",
   "Meals during free time and shopping",
   "Optional tours and extra admissions (balloon safari, night game drive)",
   "Kenya eTA and Tanzania visa on arrival",
   "Yellow fever vaccination",
   "Additional costs from weather, cancelled flights or park closures"
  ],
  "tags": [
   "#사파리",
   "#마사이마라",
   "#잔지바르"
  ],
  "dep": {
   "ko": "매주 일·수요일 출발 · 최소 4명",
   "en": "Sundays and Wednesdays · from 4 travellers"
  },
  "city": {
   "ko": "서울·인천",
   "en": "Seoul · Incheon"
  },
  "tz": "Africa/Nairobi",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "leader",
   "roomshare"
  ],
  "guide": true,
  "air": true
 }
];
