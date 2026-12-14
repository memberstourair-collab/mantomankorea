/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: mm-detail-data.js
  Origin: MTM-ORIGIN-20261209-CAB98972
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  Unauthorized reproduction, distribution or automated collection is prohibited.
  https://mantomankorea.com/rights.html
*/
/* ============================================================================
   상품별 상세 자료 — 호텔·식사·항공·일차 블록 (2026-12-15)
   · mm-detail.js 가 상품 코드로 찾아 씁니다. 없는 항목은 상품의 it/inc 문장에서 자동 해석.
   · days 의 일차 번호를 쓰면 그 일차만 덮어쓰고, 쓰지 않은 일차는 자동 해석 결과를 씁니다.
   · 호텔명은 실제 확정 호텔이 정해지지 않은 상품은 등급 표기 + (확정 예정) 안내를 씁니다.
   ========================================================================== */
window.MM_DT = {

  /* ======================================================================
     1. 양저우 3박 4일 — 춘추항공(9C) 직항 · 일요일 출발 (신규 2026-12-15)
     ====================================================================== */
  'MTA-OB-YZ3': {
    hotelGrade: { ko: '준5성 · 4성', en: 'near 5-star · 4-star' },
    flight: [
      { no: '9C6182', dep: '20:30', arr: '21:40', from: { ko: '인천', en: 'Incheon' }, to: { ko: '양저우', en: 'Yangzhou' }, days: { ko: '일요일', en: 'Sunday' } },
      { no: '9C6181', dep: '16:25', arr: '19:30', from: { ko: '양저우', en: 'Yangzhou' }, to: { ko: '인천', en: 'Incheon' }, days: { ko: '수요일', en: 'Wednesday' } }
    ],
    points: [
      { ko: '춘추항공 인천–양저우 직항', en: 'Spring Airlines nonstop Incheon–Yangzhou' },
      { ko: '수서호 유람선 · 오정교', en: 'Slender West Lake cruise & Five Pavilion Bridge' },
      { ko: '중국 4대 정원 개원 · 하원', en: 'Ge Garden & He Garden' },
      { ko: '푸춘 딤섬 조차', en: 'Fuchun dim-sum breakfast' },
      { ko: '동관가 야경 · 피시가', en: 'Dongguan Street & Pishi Street' },
      { ko: '전신 마사지 90분', en: '90-minute massage' }
    ],
    days: [
      {
        n: 1, dow: { ko: '일요일', en: 'Sun' },
        title: { ko: '인천 → 양저우', en: 'Incheon → Yangzhou' },
        sub: { ko: '밤 비행으로 도착해 호텔에서 쉬는 첫날입니다.', en: 'An evening flight and straight to the hotel.' },
        blocks: [
          { t: '17:30', text: { ko: '인천공항 국제선 3층에서 미팅 후 수속 (담당자 안내)', en: 'Meet at Incheon Terminal 3F for check-in' } },
          { t: '20:30', text: { ko: '9C6182편 인천 출발 — 기내식 제공', en: '9C6182 departs Incheon — meal on board' } },
          { t: '21:40', text: { ko: '양저우 타이저우(YYT)공항 도착, 전용차량으로 호텔 이동 (약 40분)', en: 'Arrive Yangzhou Taizhou (YYT), 40 min by private car to the hotel' } }
        ],
        meals: { b: '', l: '', d: { ko: '기내식', en: 'In-flight meal' } },
        stay: { name: { ko: '양저우 시내 호텔', en: 'Yangzhou city hotel' }, grade: '준5성', area: { ko: '수서호 인근', en: 'Near Slender West Lake' } },
        move: '9C6182'
      },
      {
        n: 2, dow: { ko: '월요일', en: 'Mon' },
        title: { ko: '수서호 · 대명사 · 대운하박물관 · 동관가', en: 'Slender West Lake · Daming Temple · Grand Canal Museum · Dongguan St.' },
        sub: { ko: '양저우를 대표하는 호수와 사찰, 운하의 도시를 하루에 담습니다.', en: 'The lake, the temple and the canal city in one day.' },
        blocks: [
          { t: '08:00', text: { ko: '호텔 조식 후 수서호(瘦西湖)로 이동', en: 'Breakfast, then to Slender West Lake' } },
          { t: '09:00', text: { ko: '수서호 유람선 — 오정교·백탑·서춘대, 6km 호수 산책로', en: 'Lake cruise — Five Pavilion Bridge, White Pagoda, Xuchun Terrace' } },
          { t: '12:00', text: { ko: '점심 현지식 · 양저우 볶음밥', en: 'Lunch — Yangzhou fried rice' } },
          { t: '13:30', text: { ko: '대명사(大明寺) — 감진(鑑眞) 기념당과 서령탑', en: 'Daming Temple — Jianzhen Memorial Hall and Qiling Pagoda' } },
          { t: '15:30', text: { ko: '중국대운하박물관 — 대운하 2,500년 실물 유물과 영상관', en: 'China Grand Canal Museum — 2,500 years of canal heritage' } },
          { t: '18:00', text: { ko: '동관가(東關街) — 1,200m 옛 거리, 야경과 자유 저녁 식사', en: 'Dongguan Street — 1,200 m of old shops, night views, free dinner' } }
        ],
        meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식(양저우 볶음밥)', en: 'Local (fried rice)' }, d: { ko: '자유식(불포함)', en: 'Free (own cost)' } },
        stay: { name: { ko: '양저우 시내 호텔', en: 'Yangzhou city hotel' }, grade: '준5성', area: { ko: '수서호 인근', en: 'Near Slender West Lake' } }
      },
      {
        n: 3, dow: { ko: '화요일', en: 'Tue' },
        title: { ko: '딤섬 조차 · 개원 · 하원 · 피시가 · 마사지', en: 'Dim sum · Ge Garden · He Garden · Pishi St. · Massage' },
        sub: { ko: '양저우의 아침 문화와 정원, 손끝의 휴식까지.', en: 'Morning tea culture, classic gardens and a proper rest.' },
        blocks: [
          { t: '08:00', text: { ko: '푸춘차사(冶春·富春) 딤섬 조차 — 문사두부·삼정포·샤오롱바오', en: 'Fuchun tea house dim sum — Wensi tofu, san ding bao, xiaolongbao' } },
          { t: '10:00', text: { ko: '개원(個園) — 청대 정원, 사계절 가산과 죽림', en: 'Ge Garden — Qing garden with four-season rockeries and bamboo' } },
          { t: '12:00', text: { ko: '점심 현지식 — 사자두(獅子頭) 정식', en: 'Lunch — lion’s head meatball set' } },
          { t: '13:30', text: { ko: '하원(何園) — 1,500m 회랑과 중서 교착 양식의 누각', en: 'He Garden — 1,500 m corridors and Chinese-Western pavilions' } },
          { t: '15:30', text: { ko: '피시가(皮市街) — 서점·카페·소품숍이 늘어선 골목 산책 (자유)', en: 'Pishi Street — bookshops, cafés and small shops (free time)' } },
          { t: '17:00', text: { ko: '전신 마사지 90분 — 일정 소진 후 휴식', en: '90-minute full-body massage' } },
          { t: '19:00', text: { ko: '저녁 현지식 후 호텔 복귀', en: 'Local dinner, back to the hotel' } }
        ],
        meals: { b: { ko: '딤섬 조차', en: 'Dim-sum tea' }, l: { ko: '현지식(사자두)', en: 'Local (lion’s head)' }, d: { ko: '현지식', en: 'Local' } },
        stay: { name: { ko: '양저우 시내 호텔', en: 'Yangzhou city hotel' }, grade: '준5성', area: { ko: '수서호 인근', en: 'Near Slender West Lake' } }
      },
      {
        n: 4, dow: { ko: '수요일', en: 'Wed' },
        title: { ko: '천녕사 · 양저우 출발 → 인천', en: 'Tianning Temple → Incheon' },
        sub: { ko: '오전 관람 후 16:25편으로 귀국합니다.', en: 'Morning sightseeing, then the 16:25 flight home.' },
        blocks: [
          { t: '08:30', text: { ko: '호텔 조식 후 체크아웃', en: 'Breakfast and check-out' } },
          { t: '09:30', text: { ko: '천녕사(天寧寺) — 양저우 최대 고찰, 전당·탑 정원', en: 'Tianning Temple — Yangzhou’s largest old temple' } },
          { t: '11:30', text: { ko: '점심 현지식 후 공항으로 이동 (약 40분)', en: 'Lunch, then 40 min to the airport' } },
          { t: '16:25', text: { ko: '9C6181편 양저우 출발 — 19:30 인천 도착', en: '9C6181 departs Yangzhou — 19:30 Incheon' } }
        ],
        meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '기내식', en: 'In-flight meal' } },
        stay: null,
        move: '9C6181'
      }
    ],
    hotels: [
      {
        name: { ko: '양저우 시내 호텔', en: 'Yangzhou city hotel' },
        grade: '준5성', area: { ko: '수서호 · 동관가 차량 10~15분', en: '10–15 min by car to the lake and Dongguan St.' },
        room: { ko: '2인 1실 (트윈)', en: 'Twin sharing' },
        amen: [{ ko: '조식 뷔페', en: 'Breakfast buffet' }, { ko: '무료 Wi-Fi', en: 'Free Wi-Fi' }, { ko: '피트니스', en: 'Gym' }, { ko: '수영장(호텔별)', en: 'Pool (hotel dependent)' }],
        note: { ko: '확정 호텔명은 출발 7일 전에 안내드립니다.', en: 'The confirmed hotel name is advised 7 days before departure.' }
      }
    ],
    meals: {
      special: [
        { name: { ko: '양저우 볶음밥', en: 'Yangzhou fried rice' }, desc: { ko: '양저우가 원조인 볶음밥 — 새우·햄·완두콩으로 볶아냅니다.', en: 'The original fried rice of Yangzhou with shrimp, ham and peas.' } },
        { name: { ko: '사자두(獅子頭)', en: 'Lion’s head meatball' }, desc: { ko: '부드럽게 끓인 돼지고기 완자 요리. 양저우 3두 요리 중 하나.', en: 'Slow-braised pork meatball, one of Yangzhou’s “three heads”.' } },
        { name: { ko: '푸춘 딤섬 조차', en: 'Fuchun dim-sum tea' }, desc: { ko: '문사두부·삼정포·샤오롱바오와 녹차를 곁들이는 양저우식 아침.', en: 'Wensi tofu, san ding bao and xiaolongbao with green tea.' } },
        { name: { ko: '문사두부(文思豆腐)', en: 'Wensi tofu soup' }, desc: { ko: '두부를 실처럼 채 썰어 넣는 양저우 대표 칼칼한 국.', en: 'Tofu cut into threads — Yangzhou’s knife-work classic.' } }
      ]
    },
    notes: [
      { ko: '춘추항공(9C)은 기내 수하물 7kg 무료, 위탁 수하물 20kg이 포함됩니다. 초과분은 공항에서 결제합니다.', en: 'Spring Airlines includes 7 kg cabin and 20 kg checked baggage; excess is paid at the airport.' },
      { ko: '중국 입국 비자·무비자 조건은 국적과 시기에 따라 달라집니다. 출발 전 담당자가 확인해 드립니다.', en: 'Visa or visa-free entry depends on nationality and timing; we confirm before departure.' },
      { ko: '동관가·피시가 자유시간의 식사와 개인 쇼핑은 불포함입니다.', en: 'Meals and shopping during free time on Dongguan and Pishi Street are not included.' }
    ]
  },

  /* ======================================================================
     2. 양저우 4박 5일 — 춘추항공(9C) 직항 · 수요일 출발 (신규 2026-12-15)
     ====================================================================== */
  'MTA-OB-YZ4': {
    hotelGrade: { ko: '준5성 · 4성', en: 'near 5-star · 4-star' },
    flight: [
      { no: '9C6182', dep: '20:30', arr: '21:40', from: { ko: '인천', en: 'Incheon' }, to: { ko: '양저우', en: 'Yangzhou' }, days: { ko: '수요일', en: 'Wednesday' } },
      { no: '9C6181', dep: '16:25', arr: '19:30', from: { ko: '양저우', en: 'Yangzhou' }, to: { ko: '인천', en: 'Incheon' }, days: { ko: '일요일', en: 'Sunday' } }
    ],
    points: [
      { ko: '춘추항공 직항 · 일정 여유', en: 'Nonstop and a relaxed pace' },
      { ko: '수서호 · 대명사 · 대운하박물관', en: 'Slender West Lake, Daming Temple, Canal Museum' },
      { ko: '개원 · 하원 · 피시가 · 마사지', en: 'Ge & He Gardens, Pishi Street, massage' },
      { ko: '진장 금산사 · 서진도 고거리', en: 'Zhenjiang Jinshan Temple & Xijindu old street' },
      { ko: '천녕사 · 양저우 미식', en: 'Tianning Temple and Yangzhou food' }
    ],
    days: [
      {
        n: 1, dow: { ko: '수요일', en: 'Wed' },
        title: { ko: '인천 → 양저우', en: 'Incheon → Yangzhou' },
        sub: { ko: '밤 비행으로 도착, 호텔에서 첫날을 마칩니다.', en: 'Evening arrival, then the hotel.' },
        blocks: [
          { t: '17:30', text: { ko: '인천공항 국제선 3층 미팅 후 수속', en: 'Meet at Incheon Terminal 3F for check-in' } },
          { t: '20:30', text: { ko: '9C6182편 인천 출발 — 기내식', en: '9C6182 departs Incheon — meal on board' } },
          { t: '21:40', text: { ko: '양저우(YYT) 도착, 전용차량으로 호텔 이동', en: 'Arrive YYT, private car to the hotel' } }
        ],
        meals: { b: '', l: '', d: { ko: '기내식', en: 'In-flight meal' } },
        stay: { name: { ko: '양저우 시내 호텔', en: 'Yangzhou city hotel' }, grade: '준5성', area: { ko: '수서호 인근', en: 'Near Slender West Lake' } },
        move: '9C6182'
      },
      {
        n: 2, dow: { ko: '목요일', en: 'Thu' },
        title: { ko: '수서호 · 대명사 · 대운하박물관 · 동관가', en: 'Slender West Lake · Daming Temple · Canal Museum · Dongguan St.' },
        blocks: [
          { t: '08:00', text: { ko: '호텔 조식 후 수서호로 이동', en: 'Breakfast, then to Slender West Lake' } },
          { t: '09:00', text: { ko: '수서호 유람선 — 오정교·백탑·서춘대', en: 'Lake cruise — Five Pavilion Bridge, White Pagoda' } },
          { t: '12:00', text: { ko: '점심 현지식 · 양저우 볶음밥', en: 'Lunch — Yangzhou fried rice' } },
          { t: '13:30', text: { ko: '대명사 — 감진 기념당·서령탑', en: 'Daming Temple — Jianzhen Memorial' } },
          { t: '15:30', text: { ko: '중국대운하박물관', en: 'China Grand Canal Museum' } },
          { t: '18:00', text: { ko: '동관가 야경 · 자유 저녁', en: 'Dongguan Street at night · free dinner' } }
        ],
        meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식(양저우 볶음밥)', en: 'Local (fried rice)' }, d: { ko: '자유식(불포함)', en: 'Free (own cost)' } },
        stay: { name: { ko: '양저우 시내 호텔', en: 'Yangzhou city hotel' }, grade: '준5성', area: { ko: '수서호 인근', en: 'Near Slender West Lake' } }
      },
      {
        n: 3, dow: { ko: '금요일', en: 'Fri' },
        title: { ko: '딤섬 조차 · 개원 · 하원 · 피시가 · 마사지', en: 'Dim sum · Ge Garden · He Garden · Pishi St. · Massage' },
        blocks: [
          { t: '08:00', text: { ko: '푸춘차사 딤섬 조차', en: 'Fuchun tea house dim sum' } },
          { t: '10:00', text: { ko: '개원 — 사계절 가산과 죽림', en: 'Ge Garden — four-season rockeries' } },
          { t: '12:00', text: { ko: '점심 — 사자두 정식', en: 'Lunch — lion’s head set' } },
          { t: '13:30', text: { ko: '하원 — 1,500m 회랑과 누각', en: 'He Garden — 1,500 m corridors' } },
          { t: '15:30', text: { ko: '피시가 자유 산책', en: 'Pishi Street free walk' } },
          { t: '17:00', text: { ko: '전신 마사지 90분', en: '90-minute massage' } },
          { t: '19:00', text: { ko: '저녁 현지식', en: 'Local dinner' } }
        ],
        meals: { b: { ko: '딤섬 조차', en: 'Dim-sum tea' }, l: { ko: '현지식(사자두)', en: 'Local (lion’s head)' }, d: { ko: '현지식', en: 'Local' } },
        stay: { name: { ko: '양저우 시내 호텔', en: 'Yangzhou city hotel' }, grade: '준5성', area: { ko: '수서호 인근', en: 'Near Slender West Lake' } }
      },
      {
        n: 4, dow: { ko: '토요일', en: 'Sat' },
        title: { ko: '진장(鎭江) — 금산사 · 서진도 고거리', en: 'Zhenjiang — Jinshan Temple · Xijindu old street' },
        sub: { ko: '양저우에서 차로 1시간, 장강이 만나는 도시 진장으로 다녀옵니다.', en: 'An hour by car to Zhenjiang, where the Yangtze meets the canal.' },
        blocks: [
          { t: '08:30', text: { ko: '호텔 조식 후 진장으로 이동 (약 1시간)', en: 'Breakfast, then 1 hour to Zhenjiang' } },
          { t: '10:00', text: { ko: '금산사(金山寺) — 장강 위 사찰, 「백사전」의 배경', en: 'Jinshan Temple — river temple of the White Snake legend' } },
          { t: '12:00', text: { ko: '점심 현지식 — 진장 식초 요리', en: 'Lunch — Zhenjiang vinegar dishes' } },
          { t: '13:30', text: { ko: '서진도(西津渡) 고거리 — 당·송 시대 나루터와 석조 계단', en: 'Xijindu old street — Tang and Song ferry landing' } },
          { t: '16:30', text: { ko: '양저우 복귀 후 자유 저녁', en: 'Back to Yangzhou, free dinner' } }
        ],
        meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '자유식(불포함)', en: 'Free (own cost)' } },
        stay: { name: { ko: '양저우 시내 호텔', en: 'Yangzhou city hotel' }, grade: '준5성', area: { ko: '수서호 인근', en: 'Near Slender West Lake' } }
      },
      {
        n: 5, dow: { ko: '일요일', en: 'Sun' },
        title: { ko: '천녕사 · 양저우 출발 → 인천', en: 'Tianning Temple → Incheon' },
        blocks: [
          { t: '08:30', text: { ko: '호텔 조식 후 체크아웃', en: 'Breakfast and check-out' } },
          { t: '09:30', text: { ko: '천녕사 — 양저우 최대 고찰', en: 'Tianning Temple' } },
          { t: '11:30', text: { ko: '점심 후 공항 이동', en: 'Lunch, then to the airport' } },
          { t: '16:25', text: { ko: '9C6181편 양저우 출발 — 19:30 인천 도착', en: '9C6181 departs Yangzhou — 19:30 Incheon' } }
        ],
        meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '기내식', en: 'In-flight meal' } },
        stay: null,
        move: '9C6181'
      }
    ],
    hotels: [
      {
        name: { ko: '양저우 시내 호텔', en: 'Yangzhou city hotel' },
        grade: '준5성', area: { ko: '수서호 · 동관가 차량 10~15분', en: '10–15 min by car to the lake and Dongguan St.' },
        room: { ko: '2인 1실 (트윈)', en: 'Twin sharing' },
        amen: [{ ko: '조식 뷔페', en: 'Breakfast buffet' }, { ko: '무료 Wi-Fi', en: 'Free Wi-Fi' }, { ko: '피트니스', en: 'Gym' }, { ko: '수영장(호텔별)', en: 'Pool (hotel dependent)' }],
        note: { ko: '확정 호텔명은 출발 7일 전에 안내드립니다.', en: 'The confirmed hotel name is advised 7 days before departure.' }
      }
    ],
    meals: {
      special: [
        { name: { ko: '양저우 볶음밥', en: 'Yangzhou fried rice' }, desc: { ko: '양저우가 원조인 볶음밥.', en: 'The original of the dish.' } },
        { name: { ko: '사자두(獅子頭)', en: 'Lion’s head meatball' }, desc: { ko: '부드럽게 끼운 돼지고기 완자.', en: 'Slow-braised pork meatball.' } },
        { name: { ko: '푸춘 딤섬 조차', en: 'Fuchun dim-sum tea' }, desc: { ko: '문사두부·삼정포·샤오롱바오.', en: 'Wensi tofu, san ding bao, xiaolongbao.' } },
        { name: { ko: '진장 식초 요리', en: 'Zhenjiang vinegar dishes' }, desc: { ko: '진장 향초를 쓴 돼지갈비·생선 요리.', en: 'Ribs and fish cooked with Zhenjiang black vinegar.' } }
      ]
    },
    notes: [
      { ko: '춘추항공(9C)은 기내 수하물 7kg 무료, 위탁 수하물 20kg이 포함됩니다.', en: 'Spring Airlines includes 7 kg cabin and 20 kg checked baggage.' },
      { ko: '진장은 양저우에서 차로 약 1시간 거리이며, 당일 왕복 일정입니다.', en: 'Zhenjiang is about an hour from Yangzhou; the visit is a day return.' },
      { ko: '중국 입국 비자·무비자 조건은 국적과 시기에 따라 달라집니다.', en: 'Visa or visa-free entry depends on nationality and timing.' }
    ]
  },

  /* ======================================================================
     3. 무이산 직항 전세기 3박 4일 (기존 상품 상세 보강)
     ====================================================================== */
  'MTA-OB-WYS4': {
    hotelGrade: { ko: '5성 · 준5성', en: '5-star · near 5-star' },
    flight: [
      { no: 'SC7686', dep: '12:25', arr: '14:15', from: { ko: '인천', en: 'Incheon' }, to: { ko: '무이산', en: 'Wuyi Shan' }, days: { ko: '출발일', en: 'Departure' } },
      { no: 'SC7685', dep: '15:15', arr: '19:05', from: { ko: '무이산', en: 'Wuyi Shan' }, to: { ko: '인천', en: 'Incheon' }, days: { ko: '귀국일', en: 'Return' } }
    ],
    points: [
      { ko: '산동항공 직항 전세기', en: 'Shandong Airlines charter nonstop' },
      { ko: '영산 8.5km 공중 원형 데크', en: 'Lingshan 8.5 km sky deck' },
      { ko: '인상 대홍포쇼', en: 'Impression Dahongpao show' },
      { ko: '전신 마사지 90분', en: '90-minute massage' },
      { ko: '노쇼핑 · 노옵션 · 팁 포함', en: 'No shopping, no options, tips included' }
    ],
    days: [
      {
        n: 1, dow: { ko: '1일차', en: 'Day 1' },
        title: { ko: '인천 → 무이산 → 영산(링산)', en: 'Incheon → Wuyi Shan → Lingshan' },
        blocks: [
          { t: '12:25', text: { ko: 'SC7686편 인천 출발 → 14:15 무이산 도착', en: 'SC7686 Incheon → Wuyi Shan 14:15' } },
          { t: '15:45', text: { ko: '전용차량으로 영산 이동 (약 1시간 30분)', en: 'Private car to Lingshan (about 1 h 30)' } },
          { t: '17:15', text: { ko: '케이블카와 아시아 최장 산체 에스컬레이터(1,236m·88층) — 천공지경·신수영빈·소녀화장·관음송자', en: 'Cable car and Asia’s longest mountain escalator (1,236 m) — Tiankong Zhijing, Xinshui Yingbin' } },
          { t: '19:30', text: { ko: '저녁 숯불모듬구이 후 무이산 란우국제호텔 체크인', en: 'Charcoal grill dinner, then Lanwu International Hotel' } }
        ],
        meals: { b: '', l: { ko: '기내식', en: 'In-flight meal' }, d: { ko: '특식(숯불모듬구이)', en: 'Special (charcoal grill)' } },
        stay: { name: { ko: '무이산 란우국제호텔', en: 'Lanwu International Hotel' }, grade: '준5성', area: { ko: '무이산 풍경구 인근', en: 'Near Wuyi Shan scenic area' } },
        move: 'SC7686'
      },
      {
        n: 2,
        title: { ko: '무이산 풍경구 — 천유봉 · 대홍포', en: 'Wuyi Shan scenic area — Tianyou Peak · Dahongpao' },
        blocks: [
          { t: '08:00', text: { ko: '호텔 조식', en: 'Breakfast at the hotel' } },
          { t: '09:00', text: { ko: '천유봉 등반과 호소암 — 구곡계를 내려다보는 전망', en: 'Climb Tianyou Peak and Xiaoyan cave' } },
          { t: '12:00', text: { ko: '점심 현지식', en: 'Local lunch' } },
          { t: '13:30', text: { ko: '대홍포 풍경구 — 차나무 절벽과 계곡 산책', en: 'Dahongpao scenic area — tea cliffs and valley walk' } },
          { t: '16:00', text: { ko: '송대옛거리와 무이궁', en: 'Song-dynasty old street and Wuyi Palace' } },
          { t: '19:00', text: { ko: '「인상 대홍포쇼」 관람(70분) 후 상요 힐튼호텔로 이동', en: '“Impression Dahongpao” show (70 min), then Hilton Shangrao' } }
        ],
        meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '현지식', en: 'Local' } },
        stay: { name: { ko: '상요 힐튼호텔', en: 'Hilton Shangrao' }, grade: '5성', area: { ko: '상요 시내', en: 'Shangrao city' } }
      },
      {
        n: 3,
        title: { ko: '상요 → 영산 — 8.5km 공중 데크 · 마사지', en: 'Shangrao → Lingshan — sky deck · massage' },
        blocks: [
          { t: '08:00', text: { ko: '호텔 조식 후 상요 지게노가(4A)와 수향 풍경', en: 'Breakfast, then Jigenoaga old street and canal quarter' } },
          { t: '12:00', text: { ko: '점심 특식 — 버섯닭탕요리', en: 'Special lunch — mushroom chicken soup' } },
          { t: '14:00', text: { ko: '영산 8.5km 공중 원형 데크와 고공잔도', en: 'Lingshan 8.5 km circular sky deck and cliff walkways' } },
          { t: '17:30', text: { ko: '전신 마사지 90분 후 저녁', en: '90-minute massage, then dinner' } }
        ],
        meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '특식(버섯닭탕)', en: 'Special (mushroom chicken)' }, d: { ko: '현지식', en: 'Local' } },
        stay: { name: { ko: '무이산 란우국제호텔', en: 'Lanwu International Hotel' }, grade: '준5성', area: { ko: '무이산 풍경구 인근', en: 'Near Wuyi Shan scenic area' } }
      },
      {
        n: 4,
        title: { ko: '무이산 → 인천', en: 'Wuyi Shan → Incheon' },
        blocks: [
          { t: '08:30', text: { ko: '호텔 조식 후 수렴동 폭포', en: 'Breakfast, then Shuilandong waterfall' } },
          { t: '11:00', text: { ko: '구곡계 대나무 뗏목 투어', en: 'Nine-Bend River bamboo raft' } },
          { t: '15:15', text: { ko: 'SC7685편 무이산 출발 → 19:05 인천 도착', en: 'SC7685 depart Wuyi Shan → 19:05 Incheon' } }
        ],
        meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '기내식', en: 'In-flight meal' } },
        move: 'SC7685'
      }
    ],
    hotels: [
      { name: { ko: '무이산 란우국제호텔', en: 'Lanwu International Hotel' }, grade: '준5성', area: { ko: '무이산 풍경구 인근', en: 'Near Wuyi Shan scenic area' }, room: { ko: '2인 1실 (트윈)', en: 'Twin sharing' }, amen: [{ ko: '조식 뷔페', en: 'Buffet breakfast' }, { ko: '무료 Wi-Fi', en: 'Free Wi-Fi' }, { ko: '수영장', en: 'Pool' }], nights: 2 },
      { name: { ko: '상요 힐튼호텔', en: 'Hilton Shangrao' }, grade: '5성', area: { ko: '상요 시내 중심', en: 'Central Shangrao' }, room: { ko: '2인 1실 (트윈)', en: 'Twin sharing' }, amen: [{ ko: '조식 뷔페', en: 'Buffet breakfast' }, { ko: '피트니스·수영장', en: 'Gym & pool' }, { ko: '무료 Wi-Fi', en: 'Free Wi-Fi' }], nights: 1 }
    ],
    meals: {
      special: [
        { name: { ko: '숯불모듬구이', en: 'Charcoal grill platter' }, desc: { ko: '쇠고기·삼겹살·오징어를 숯불에 구워 내는 무이산 특식.', en: 'Beef, pork belly and squid over charcoal.' } },
        { name: { ko: '버섯닭탕요리', en: 'Mushroom chicken soup' }, desc: { ko: '산버섯을 넣고 끓인 상요 향토 요리.', en: 'Mountain mushrooms simmered with chicken.' } }
      ]
    },
    notes: [
      { ko: '전세기 상품으로 출발일이 한정되어 있습니다. 좌석은 예약 순으로 마감됩니다.', en: 'Charter flights are limited to set dates; seats close in booking order.' },
      { ko: '노쇼핑·노옵션·기사와 가이드 팁 전액 포함 상품입니다.', en: 'No shopping, no optional tours; driver and guide tips are fully included.' }
    ]
  },

  /* ======================================================================
     4. 중국 구이저우 4박 5일
     ====================================================================== */
  'MTA-OB-GZ5': {
    hotelGrade: { ko: '5성 · 특색 숙소', en: '5-star · boutique stay' },
    points: [
      { ko: '천호묘채 야경과 묘족 문화', en: 'Miao village night views and Miao culture' },
      { ko: '소칠공 68급 낙차폭포', en: 'Xiaoqikong’s 68-step waterfall' },
      { ko: '쿠완삼림 지저 어드벤처', en: 'Kuwang forest canopy adventure' },
      { ko: '요산고채 공예 체험', en: 'Yao village craft workshop' }
    ],
    days: [
      { n: 1, meals: { d: { ko: '현지식', en: 'Local' } }, stay: { name: { ko: '귀양 시내 호텔', en: 'Guiyang city hotel' }, grade: '5성', area: { ko: '귀양 시내', en: 'Guiyang city' } } },
      { n: 2, meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '요왕연(특식)', en: 'Yao king banquet' } }, stay: { name: { ko: '리보 시내 호텔', en: 'Libo city hotel' }, grade: '4성', area: { ko: '리보', en: 'Libo' } } },
      { n: 3, meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '천호묘연(특식)', en: 'Miao village banquet' } }, stay: { name: { ko: '천호묘채 인근 호텔', en: 'Hotel near Miao village' }, grade: '4성', area: { ko: '천호묘채', en: 'Xijiang Miao village' } } },
      { n: 4, meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '현지식', en: 'Local' } }, stay: { name: { ko: '칭옌고진 인근 호텔', en: 'Hotel near Qingyan old town' }, grade: '4성', area: { ko: '칭옌', en: 'Qingyan' } } },
      { n: 5, meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '기내식', en: 'In-flight meal' } } }
    ],
    hotels: [
      { name: { ko: '귀양 시내 호텔', en: 'Guiyang hotel' }, grade: '5성', room: { ko: '2인 1실', en: 'Twin sharing' }, amen: [{ ko: '조식 뷔페', en: 'Buffet breakfast' }, { ko: '무료 Wi-Fi', en: 'Free Wi-Fi' }], nights: 1 },
      { name: { ko: '리보·천호묘채 호텔', en: 'Libo & Miao village hotel' }, grade: '4성', room: { ko: '2인 1실', en: 'Twin sharing' }, amen: [{ ko: '조식', en: 'Breakfast' }, { ko: '무료 Wi-Fi', en: 'Free Wi-Fi' }], nights: 2 }
    ],
    meals: {
      special: [
        { name: { ko: '산탕어(酸湯魚)', en: 'Sour soup fish' }, desc: { ko: '귀주 묘족의 신맛 매운탕 — 토마토와 향초로 끓입니다.', en: 'Guizhou Miao sour spicy fish soup with tomato and herbs.' } },
        { name: { ko: '화시우육분', en: 'Huaxi beef noodles' }, desc: { ko: '귀양 화시의 쌀국수 아침.', en: 'Rice noodles from Huaxi, Guiyang.' } }
      ]
    }
  },

  /* ======================================================================
     5. 장시성 3종 — 망선곡 / 여산 / 완전일주
     ====================================================================== */
  'MTA-OB-WXG4': {
    hotelGrade: { ko: '5성 · 계곡 숙소', en: 'valley lodge' },
    points: [
      { ko: '망선곡 절벽 등불 야경', en: 'Wangxian Valley cliff lights' },
      { ko: '삼청산 금사 케이블카 · 고공잔도', en: 'Sanqing cable car and skywalk' },
      { ko: '상하이 와이탄 야경', en: 'The Bund at night' }
    ],
    days: [
      { n: 1, meals: { l: { ko: '기내식', en: 'In-flight meal' }, d: { ko: '현지식', en: 'Local' } }, stay: { name: { ko: '망선곡 계곡 숙소', en: 'Wangxian Valley lodge' }, grade: '특색 숙소', area: { ko: '망선곡景区 내', en: 'Inside Wangxian Valley' } } },
      { n: 2, meals: { b: { ko: '숙소식', en: 'Lodge' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '현지식', en: 'Local' } }, stay: { name: { ko: '삼청산 인근 호텔', en: 'Hotel near Mount Sanqing' }, grade: '4성', area: { ko: '삼청산', en: 'Mount Sanqing' } } },
      { n: 3, meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '현지식', en: 'Local' } }, stay: { name: { ko: '상하이 시내 호텔', en: 'Shanghai city hotel' }, grade: '4성', area: { ko: '상하이 시내', en: 'Shanghai' } } },
      { n: 4, meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '기내식', en: 'In-flight meal' } } }
    ],
    hotels: [
      { name: { ko: '망선곡 계곡 숙소', en: 'Wangxian Valley lodge' }, grade: '특색 숙소', room: { ko: '2인 1실', en: 'Twin sharing' }, amen: [{ ko: '조식', en: 'Breakfast' }, { ko: '절벽 전망', en: 'Cliff view' }], nights: 1 },
      { name: { ko: '삼청산 · 상하이 호텔', en: 'Sanqing & Shanghai hotel' }, grade: '4성', room: { ko: '2인 1실', en: 'Twin sharing' }, amen: [{ ko: '조식', en: 'Breakfast' }, { ko: '무료 Wi-Fi', en: 'Free Wi-Fi' }], nights: 2 }
    ],
    meals: {
      special: [
        { name: { ko: '장시성 향토 요리', en: 'Jiangxi country dishes' }, desc: { ko: '상라오·삼청산 지역의 매운 찜·볶음 요리.', en: 'Spicy braises and stir-fries of Shangrao and Sanqing.' } }
      ]
    }
  },
  'MTA-OB-LSN4': {
    hotelGrade: { ko: '4성 · 산중 호텔', en: '4-star · mountain hotel' },
    points: [
      { ko: '여산 미려별장 · 여산회의 구지', en: 'Meilu Villa and the Lushan Conference site' },
      { ko: '삼첩천 폭포', en: 'Sandiequan waterfall' },
      { ko: '등왕각 · 간장변 야경', en: 'Tengwang Pavilion and Gan River night' }
    ],
    days: [
      { n: 1, meals: { d: { ko: '현지식', en: 'Local' } }, stay: { name: { ko: '난창 시내 호텔', en: 'Nanchang city hotel' }, grade: '4성', area: { ko: '난창', en: 'Nanchang' } } },
      { n: 2, meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '현지식', en: 'Local' } }, stay: { name: { ko: '여산 산중 호텔', en: 'Lushan mountain hotel' }, grade: '4성', area: { ko: '구령진', en: 'Guling town' } } },
      { n: 3, meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '현지식', en: 'Local' } }, stay: { name: { ko: '난창 시내 호텔', en: 'Nanchang city hotel' }, grade: '4성', area: { ko: '난창', en: 'Nanchang' } } },
      { n: 4, meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '기내식', en: 'In-flight meal' } } }
    ],
    hotels: [
      { name: { ko: '난창 시내 호텔', en: 'Nanchang hotel' }, grade: '4성', room: { ko: '2인 1실', en: 'Twin sharing' }, amen: [{ ko: '조식 뷔페', en: 'Buffet breakfast' }, { ko: '무료 Wi-Fi', en: 'Free Wi-Fi' }], nights: 2 },
      { name: { ko: '여산 산중 호텔', en: 'Lushan mountain hotel' }, grade: '4성', area: { ko: '구령진 중심', en: 'Central Guling' }, room: { ko: '2인 1실', en: 'Twin sharing' }, amen: [{ ko: '조식', en: 'Breakfast' }, { ko: '산 전망', en: 'Mountain view' }], nights: 1 }
    ]
  },
  'MTA-OB-JXC6': {
    hotelGrade: { ko: '4성 · 우위안 민박', en: '4-star · Wuyuan guesthouse' },
    points: [
      { ko: '경덕진 도자기 · 어요창', en: 'Jingdezhen porcelain and kilns' },
      { ko: '우위안 황링 고촌', en: 'Wuyuan Huangling village' },
      { ko: '삼청산 · 망선곡 야경', en: 'Sanqing and Wangxian Valley nights' }
    ],
    days: [
      { n: 1, meals: { d: { ko: '현지식', en: 'Local' } }, stay: { name: { ko: '난창 시내 호텔', en: 'Nanchang hotel' }, grade: '4성' } },
      { n: 2, meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '현지식', en: 'Local' } }, stay: { name: { ko: '여산 산중 호텔', en: 'Lushan mountain hotel' }, grade: '4성' } },
      { n: 3, meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '현지식', en: 'Local' } }, stay: { name: { ko: '경덕진 시내 호텔', en: 'Jingdezhen hotel' }, grade: '4성' } },
      { n: 4, meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '민박식', en: 'Guesthouse' } }, stay: { name: { ko: '우위안 민박', en: 'Wuyuan guesthouse' }, grade: '민박', area: { ko: '황링 고촌', en: 'Huangling village' } } },
      { n: 5, meals: { b: { ko: '민박식', en: 'Guesthouse' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '현지식', en: 'Local' } }, stay: { name: { ko: '망선곡 계곡 숙소', en: 'Wangxian Valley lodge' }, grade: '특색 숙소' } },
      { n: 6, meals: { b: { ko: '숙소식', en: 'Lodge' }, l: { ko: '기내식', en: 'In-flight meal' } } }
    ]
  },

  /* ======================================================================
     6. 홍콩·마카오 3박 4일 — 일정이 1줄이던 상품 보강
     ====================================================================== */
  'MTA-OB-HKG4': {
    hotelGrade: { ko: '4성', en: '4-star' },
    points: [
      { ko: '침사추이 · 빅토리아 하버', en: 'Tsim Sha Tsui and Victoria Harbour' },
      { ko: '마카오 당일 — 세나도 광장·성바울 성당', en: 'Macau day — Senado Square and Ruins of St. Paul’s' },
      { ko: '빅토리아피크 야경', en: 'Victoria Peak night view' }
    ],
    days: [
      {
        n: 1, title: { ko: '인천 → 홍콩 · 침사추이', en: 'Incheon → Hong Kong · Tsim Sha Tsui' },
        blocks: [
          { t: '09:00', text: { ko: '인천공항 미팅 후 출발', en: 'Meet at Incheon and depart' } },
          { t: '12:00', text: { ko: '홍콩 도착, 전용차량으로 호텔 이동·짐 보관', en: 'Arrive Hong Kong, transfer and drop bags' } },
          { t: '14:30', text: { ko: '침사추이 산책 — 하버시티·1881 헤리티지', en: 'Tsim Sha Tsui walk — Harbour City, 1881 Heritage' } },
          { t: '18:30', text: { ko: '빅토리아 하버 야경과 심포니 오브 라이츠', en: 'Victoria Harbour and A Symphony of Lights' } }
        ],
        meals: { b: '', l: { ko: '기내식', en: 'In-flight meal' }, d: { ko: '현지식', en: 'Local' } },
        stay: { name: { ko: '홍콩 구룡 호텔', en: 'Kowloon hotel' }, grade: '4성', area: { ko: '침사추이', en: 'Tsim Sha Tsui' } }
      },
      {
        n: 2, title: { ko: '마카오 당일치기', en: 'Macau day trip' },
        blocks: [
          { t: '08:30', text: { ko: '호텔 조식 후 홍콩-마카오 페리 (약 1시간)', en: 'Breakfast, then ferry to Macau (1 hour)' } },
          { t: '10:30', text: { ko: '세나도 광장·성바울 성당 유적·몬테요새', en: 'Senado Square, Ruins of St. Paul’s, Monte Fort' } },
          { t: '13:00', text: { ko: '점심 현지식 — 마카오식 포차', en: 'Lunch — Macanese food' } },
          { t: '15:00', text: { ko: '타이파 빌리지 — 관제거리·파스텔 건물', en: 'Taipa Village — Rua do Cunha' } },
          { t: '18:30', text: { ko: '페리로 홍콩 복귀, 자유 저녁', en: 'Ferry back to Hong Kong, free dinner' } }
        ],
        meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '자유식', en: 'Free' } },
        stay: { name: { ko: '홍콩 구룡 호텔', en: 'Kowloon hotel' }, grade: '4성', area: { ko: '침사추이', en: 'Tsim Sha Tsui' } }
      },
      {
        n: 3, title: { ko: '빅토리아피크 · 센트럴', en: 'Victoria Peak · Central' },
        blocks: [
          { t: '09:30', text: { ko: '피크 트램으로 빅토리아피크 전망대', en: 'Peak Tram to the Sky Terrace' } },
          { t: '12:00', text: { ko: '점심 — 딤섬', en: 'Lunch — dim sum' } },
          { t: '14:00', text: { ko: '센트럴·미드레벨 에스컬레이터·PMQ', en: 'Central, Mid-Levels escalator, PMQ' } },
          { t: '19:00', text: { ko: '피크 야경 재방문 또는 침사추이 자유 시간', en: 'Peak at night or free time in Tsim Sha Tsui' } }
        ],
        meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식(딤섬)', en: 'Local (dim sum)' }, d: { ko: '현지식', en: 'Local' } },
        stay: { name: { ko: '홍콩 구룡 호텔', en: 'Kowloon hotel' }, grade: '4성', area: { ko: '침사추이', en: 'Tsim Sha Tsui' } }
      },
      {
        n: 4, title: { ko: '홍콩 → 인천', en: 'Hong Kong → Incheon' },
        blocks: [
          { t: '09:00', text: { ko: '호텔 조식 후 체크아웃, 공항 이동', en: 'Breakfast, check-out and airport transfer' } },
          { t: '13:00', text: { ko: '홍콩 출발 → 인천 도착', en: 'Depart Hong Kong → Incheon' } }
        ],
        meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '기내식', en: 'In-flight meal' } }
      }
    ],
    hotels: [
      { name: { ko: '홍콩 구룡 호텔', en: 'Kowloon hotel' }, grade: '4성', area: { ko: '침사추이 · 지하철 도보 5분', en: 'Tsim Sha Tsui, 5 min to MTR' }, room: { ko: '2인 1실', en: 'Twin sharing' }, amen: [{ ko: '조식', en: 'Breakfast' }, { ko: '무료 Wi-Fi', en: 'Free Wi-Fi' }, { ko: '피트니스', en: 'Gym' }], nights: 3 }
    ],
    meals: { special: [{ name: { ko: '홍콩 딤섬', en: 'Hong Kong dim sum' }, desc: { ko: '하가우·시우마이·차슈바오.', en: 'Har gow, siu mai, char siu bao.' } }] }
  },

  /* ======================================================================
     7. 하이커우 3박 4일 · 4박 5일
     ====================================================================== */
  'MTA-OB-HAK3': {
    hotelGrade: { ko: '4성', en: '4-star' },
    points: [
      { ko: '하이커우 해변 · 온천', en: 'Haikou beaches and hot springs' },
      { ko: '자유 일정으로 쉬는 휴양형', en: 'A restful holiday with free days' }
    ],
    days: [
      { n: 1, meals: { d: { ko: '현지식', en: 'Local' } }, stay: { name: { ko: '하이커우 해변 호텔', en: 'Haikou beach hotel' }, grade: '4성', area: { ko: '하이뎬 해변', en: 'Haidian beach' } } },
      { n: 2, meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '현지식', en: 'Local' } }, stay: { name: { ko: '하이커우 해변 호텔', en: 'Haikou beach hotel' }, grade: '4성', area: { ko: '하이뎬 해변', en: 'Haidian beach' } } },
      { n: 3, free: true, meals: { b: { ko: '호텔식', en: 'Hotel' } }, stay: { name: { ko: '하이커우 해변 호텔', en: 'Haikou beach hotel' }, grade: '4성' } },
      { n: 4, meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '기내식', en: 'In-flight meal' } } }
    ],
    hotels: [
      { name: { ko: '하이커우 해변 호텔', en: 'Haikou beach hotel' }, grade: '4성', area: { ko: '하이뎬 해변 도보권', en: 'Walking distance to Haidian beach' }, room: { ko: '2인 1실', en: 'Twin sharing' }, amen: [{ ko: '조식', en: 'Breakfast' }, { ko: '수영장', en: 'Pool' }, { ko: '무료 Wi-Fi', en: 'Free Wi-Fi' }], nights: 3 }
    ]
  },
  'MTA-OB-HAK4': {
    hotelGrade: { ko: '4성', en: '4-star' },
    points: [
      { ko: '4박으로 여유 있게', en: 'Four nights at an easy pace' },
      { ko: '해변 · 온천 · 시내 자유 일정', en: 'Beach, hot springs and free time in town' }
    ],
    days: [
      { n: 1, meals: { d: { ko: '현지식', en: 'Local' } }, stay: { name: { ko: '하이커우 해변 호텔', en: 'Haikou beach hotel' }, grade: '4성' } },
      { n: 2, meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '현지식', en: 'Local' } }, stay: { name: { ko: '하이커우 해변 호텔', en: 'Haikou beach hotel' }, grade: '4성' } },
      { n: 3, free: true, meals: { b: { ko: '호텔식', en: 'Hotel' } }, stay: { name: { ko: '하이커우 해변 호텔', en: 'Haikou beach hotel' }, grade: '4성' } },
      { n: 4, free: true, meals: { b: { ko: '호텔식', en: 'Hotel' } }, stay: { name: { ko: '하이커우 해변 호텔', en: 'Haikou beach hotel' }, grade: '4성' } },
      { n: 5, meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '기내식', en: 'In-flight meal' } } }
    ],
    hotels: [
      { name: { ko: '하이커우 해변 호텔', en: 'Haikou beach hotel' }, grade: '4성', area: { ko: '하이뎬 해변 도보권', en: 'Walking distance to Haidian beach' }, room: { ko: '2인 1실', en: 'Twin sharing' }, amen: [{ ko: '조식', en: 'Breakfast' }, { ko: '수영장', en: 'Pool' }, { ko: '무료 Wi-Fi', en: 'Free Wi-Fi' }], nights: 4 }
    ]
  },

  /* ======================================================================
     8. 일본·동남아 대표 상품 — 식사·숙박 표기 보강
     ====================================================================== */
  'MTA-OB-KIX': {
    hotelGrade: { ko: '3~4성', en: '3–4 star' },
    days: [
      { n: 1, meals: { d: { ko: '자유식(불포함)', en: 'Free (own cost)' } }, stay: { name: { ko: '오사카 난바 호텔', en: 'Namba hotel' }, grade: '3성', area: { ko: '난바·도톤보리 도보권', en: 'Namba / Dotonbori' } } },
      { n: 2, meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '자유식', en: 'Free' }, d: { ko: '자유식', en: 'Free' } }, stay: { name: { ko: '오사카 난바 호텔', en: 'Namba hotel' }, grade: '3성' } },
      { n: 3, meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '자유식', en: 'Free' }, d: { ko: '자유식', en: 'Free' } }, stay: { name: { ko: '오사카 난바 호텔', en: 'Namba hotel' }, grade: '3성' } },
      { n: 4, meals: { b: { ko: '호텔식', en: 'Hotel' } } }
    ],
    meals: { special: [{ name: { ko: '타코야키 · 오코노미야키', en: 'Takoyaki & okonomiyaki' }, desc: { ko: '도톤보리에서 먹는 오사카 대표 길거리 음식 (자유식).', en: 'Osaka street food at Dotonbori (own cost).' } }] }
  },
  'MTA-OB-BKK5': {
    hotelGrade: { ko: '4성', en: '4-star' },
    days: [
      { n: 1, meals: { d: { ko: '현지식', en: 'Local' } }, stay: { name: { ko: '방콕 시내 호텔', en: 'Bangkok hotel' }, grade: '4성' } },
      { n: 2, meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '현지식', en: 'Local' } }, stay: { name: { ko: '방콕 시내 호텔', en: 'Bangkok hotel' }, grade: '4성' } },
      { n: 3, meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '자유식', en: 'Free' } }, stay: { name: { ko: '파타야 호텔', en: 'Pattaya hotel' }, grade: '4성', area: { ko: '파타야 해변', en: 'Pattaya beach' } } },
      { n: 4, meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '자유식', en: 'Free' } }, stay: { name: { ko: '방콕 시내 호텔', en: 'Bangkok hotel' }, grade: '4성' } },
      { n: 5, meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '기내식', en: 'In-flight meal' } } }
    ],
    meals: { special: [{ name: { ko: '똠얌꿍 · 팟타이', en: 'Tom yum goong & pad thai' }, desc: { ko: '방콕 현지식 코스에 포함되는 대표 태국 요리.', en: 'Thai classics included in the local meals.' } }] }
  },
  'MTA-OB-TPE4': {
    hotelGrade: { ko: '4성', en: '4-star' },
    days: [
      { n: 1, meals: { d: { ko: '야시장 자유식', en: 'Night market, own cost' } }, stay: { name: { ko: '타이베이 시먼 호텔', en: 'Ximen hotel' }, grade: '4성', area: { ko: '시먼딩', en: 'Ximending' } } },
      { n: 2, meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '자유식', en: 'Free' } }, stay: { name: { ko: '타이베이 시먼 호텔', en: 'Ximen hotel' }, grade: '4성' } },
      { n: 3, meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '자유식', en: 'Free' } }, stay: { name: { ko: '타이베이 시먼 호텔', en: 'Ximen hotel' }, grade: '4성' } },
      { n: 4, meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '기내식', en: 'In-flight meal' } } }
    ],
    meals: { special: [{ name: { ko: '지우펀 위안샤오 · 타이완 소시지', en: 'Jiufen taro balls & Taiwanese sausage' }, desc: { ko: '지우펀 골목에서 먹는 간식 (자유식).', en: 'Snacks in the Jiufen alleys (own cost).' } }] }
  },
  'MTA-OB-DAD': {
    hotelGrade: { ko: '4성 · 리조트', en: '4-star · resort' },
    days: [
      { n: 1, meals: { d: { ko: '현지식', en: 'Local' } }, stay: { name: { ko: '다낭 미케 해변 호텔', en: 'My Khe beach hotel' }, grade: '4성', area: { ko: '미케 해변', en: 'My Khe beach' } } },
      { n: 2, meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '현지식', en: 'Local' } }, stay: { name: { ko: '다낭 미케 해변 호텔', en: 'My Khe beach hotel' }, grade: '4성' } },
      { n: 3, meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '자유식', en: 'Free' } }, stay: { name: { ko: '다낭 미케 해변 호텔', en: 'My Khe beach hotel' }, grade: '4성' } },
      { n: 4, free: true, meals: { b: { ko: '호텔식', en: 'Hotel' } }, stay: { name: { ko: '다낭 미케 해변 호텔', en: 'My Khe beach hotel' }, grade: '4성' } },
      { n: 5, meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '기내식', en: 'In-flight meal' } } }
    ],
    meals: {
      special: [
        { name: { ko: '미꽝 · 반쎄오', en: 'Mi Quang & banh xeo' }, desc: { ko: '다낭 향토 국수와 베트남식 전.', en: 'Da Nang turmeric noodles and Vietnamese pancake.' } },
        { name: { ko: '호이안 까오라우', en: 'Hoi An cao lau' }, desc: { ko: '호이안 우물물로 끓인다는 국수.', en: 'Hoi An noodles, said to need the town’s well water.' } }
      ]
    }
  },

  /* ======================================================================
     9. 골프 — 일정 자체가 라운드 중심이라 별도 구성
     ====================================================================== */
  'MTA-GF16': {
    hotelGrade: { ko: '4성', en: '4-star' },
    points: [{ ko: '사쿠라지마 뷰 36홀', en: '36 holes with Sakurajima views' }, { ko: '4성 호텔 3박', en: 'Three nights in a 4-star hotel' }, { ko: '전용 차량', en: 'Private vehicle' }],
    days: [
      { n: 1, title: { ko: '인천 → 가고시마 · 첫 라운드', en: 'Incheon → Kagoshima · first round' }, blocks: [{ t: '08:00', text: { ko: '인천 출발, 가고시마 도착 후 골프장으로 이동', en: 'Fly from Incheon, transfer to the course' } }, { t: '12:30', text: { ko: '18홀 라운드 (카트·캐디)', en: '18 holes with cart and caddie' } }], meals: { b: { ko: '기내식', en: 'In-flight meal' }, l: { ko: '골프장식', en: 'At the course' }, d: { ko: '현지식', en: 'Local' } }, stay: { name: { ko: '가고시마 호텔', en: 'Kagoshima hotel' }, grade: '4성' } },
      { n: 2, title: { ko: '18홀 라운드', en: '18 holes' }, blocks: [{ t: '09:00', text: { ko: '호텔 조식 후 18홀 라운드', en: 'Breakfast, then 18 holes' } }], meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '골프장식', en: 'At the course' }, d: { ko: '현지식', en: 'Local' } }, stay: { name: { ko: '가고시마 호텔', en: 'Kagoshima hotel' }, grade: '4성' } },
      { n: 3, title: { ko: '18홀 라운드 · 온천', en: '18 holes · onsen' }, blocks: [{ t: '09:00', text: { ko: '18홀 라운드 후 온천 휴식', en: '18 holes, then a hot-spring rest' } }], meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '골프장식', en: 'At the course' }, d: { ko: '현지식', en: 'Local' } }, stay: { name: { ko: '가고시마 호텔', en: 'Kagoshima hotel' }, grade: '4성' } },
      { n: 4, title: { ko: '가고시마 → 인천', en: 'Kagoshima → Incheon' }, meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '기내식', en: 'In-flight meal' } } }
    ],
    hotels: [{ name: { ko: '가고시마 호텔', en: 'Kagoshima hotel' }, grade: '4성', room: { ko: '2인 1실', en: 'Twin sharing' }, amen: [{ ko: '조식', en: 'Breakfast' }, { ko: '온천', en: 'Onsen' }], nights: 3 }]
  },
  'MTA-GF09': {
    hotelGrade: { ko: '리조트', en: 'resort' },
    points: [{ ko: '제주 36홀 라운드', en: '36 holes in Jeju' }, { ko: '리조트 2박', en: 'Two nights at a resort' }, { ko: '카트·캐디 포함', en: 'Cart and caddie included' }],
    days: [
      { n: 1, title: { ko: '제주 도착 · 18홀', en: 'Arrive Jeju · 18 holes' }, meals: { l: { ko: '골프장식', en: 'At the course' }, d: { ko: '현지식', en: 'Local' } }, stay: { name: { ko: '제주 골프 리조트', en: 'Jeju golf resort' }, grade: '리조트' } },
      { n: 2, title: { ko: '18홀 라운드', en: '18 holes' }, meals: { b: { ko: '리조트식', en: 'Resort' }, l: { ko: '골프장식', en: 'At the course' }, d: { ko: '현지식', en: 'Local' } }, stay: { name: { ko: '제주 골프 리조트', en: 'Jeju golf resort' }, grade: '리조트' } },
      { n: 3, title: { ko: '제주 → 인천', en: 'Jeju → Incheon' }, meals: { b: { ko: '리조트식', en: 'Resort' } } }
    ],
    hotels: [{ name: { ko: '제주 골프 리조트', en: 'Jeju golf resort' }, grade: '리조트', room: { ko: '2인 1실', en: 'Twin sharing' }, amen: [{ ko: '조식', en: 'Breakfast' }, { ko: '수영장', en: 'Pool' }], nights: 2 }]
  }
};
