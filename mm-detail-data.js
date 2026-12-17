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
     1. 양저우 3박 4일 — 춘추항공(9C) 직항 · 일요일 출발 (2026-12-15 PDF 기준 정렬)
     ====================================================================== */
  'MTA-OB-YZ3': {
    hotelGrade: { ko: '5성', en: '5-star' },
    flight: [
      { no: '9C6182', dep: '20:30', arr: '21:40', from: { ko: '인천', en: 'Incheon' }, to: { ko: '양저우', en: 'Yangzhou' }, days: { ko: '일요일', en: 'Sunday' } },
      { no: '9C6181', dep: '16:25', arr: '19:30', from: { ko: '양저우', en: 'Yangzhou' }, to: { ko: '인천', en: 'Incheon' }, days: { ko: '수요일', en: 'Wednesday' } }
    ],
    points: [
      { ko: '춘추항공 인천–양저우 직항', en: 'Spring Airlines nonstop Incheon–Yangzhou' },
      { ko: '수서호 유람선 · 오정교·백탑', en: 'Slender West Lake cruise & Five Pavilion Bridge' },
      { ko: '중국 4대 명원 개원 · 하원', en: 'Ge Garden & He Garden' },
      { ko: '야춘다사 양저우 조차', en: 'Yaochun tea house Yangzhou breakfast tea' },
      { ko: '중국대운하박물관 (월 휴관 · 3일차)', en: 'China Grand Canal Museum (closed Mon, day 3)' },
      { ko: '전신 · 발 마사지 60분', en: '60-minute massage' }
    ],
    days: [
      {
        n: 1, dow: { ko: '일요일', en: 'Sun' },
        title: { ko: '인천 → 양저우', en: 'Incheon → Yangzhou' },
        sub: { ko: '저녁 비행으로 도착해 호텔에서 쉬는 첫날입니다. 기내식과 위탁 수하물은 포함되지 않습니다.', en: 'An evening flight, then straight to the hotel. In-flight meals and checked baggage are not included.' },
        blocks: [
          { t: '17:20', text: { ko: '인천국제공항 제1여객터미널 출발층 집결 · 단체 탑승 수속', en: 'Meet at Incheon Terminal 1 departure floor for group check-in' } },
          { t: '20:30', text: { ko: '9C6182 인천 출발 — 약 2시간 10분 (기내식 · 위탁수하물 별도)', en: '9C6182 departs Incheon — about 2 h 10 min (in-flight meal and checked baggage extra)' } },
          { t: '21:40', text: { ko: '양저우 태주공항(YTY) 도착 · 입국 수속 · 현지 가이드 미팅', en: 'Arrive Yangzhou Taizhou (YYT), immigration, meet the local guide' } },
          { t: '22:30', text: { ko: '전용차량으로 호텔 이동 — 약 42km / 45분', en: 'Private car to the hotel — about 42 km / 45 min' } },
          { t: '23:20', text: { ko: '호텔 체크인 · 휴식 (간단 야식 제공)', en: 'Hotel check-in and rest (a light late-night snack is served)' } }
        ],
        meals: { b: '', l: '', d: '' },
        stay: { name: { ko: '양저우 영빈관', en: 'Yangzhou State Guesthouse' }, grade: '5성', area: { ko: '수서호 인근', en: 'Near Slender West Lake' } },
        move: '9C6182'
      },
      {
        n: 2, dow: { ko: '월요일', en: 'Mon' },
        title: { ko: '수서호 · 대명사 · 송협성 · 동관가', en: 'Slender West Lake · Daming Temple · Songjia City · Dongguan St.' },
        sub: { ko: '호수와 사찰, 성곽 산책과 옛 거리 야경까지 — 대운하박물관은 월요일 휴관이라 3일차로 옮겼습니다.', en: 'Lake, temple, a city-wall walk and the old street at night. The Canal Museum closes on Mondays, so it moves to day 3.' },
        blocks: [
          { t: '07:30', text: { ko: '호텔 조식 (뷔페)', en: 'Hotel breakfast (buffet)' } },
          { t: '08:30', text: { ko: '호텔 출발 → 수서호 남문', en: 'Depart for the south gate of Slender West Lake' } },
          { t: '09:00', text: { ko: '수서호(瘦西湖) — 오정교 · 백탑 · 소금산 · 24교, 유람선 약 50분 (5A)', en: 'Slender West Lake — Five Pavilion Bridge, White Pagoda, Xiaojin Hill and 24 Bridge, 50-minute cruise (5A)' } },
          { t: '11:30', text: { ko: '대명사(大明寺) · 평산당 · 감진기념당 — 기린탑 전망', en: 'Daming Temple — Pingshan Hall and Jianzhen Memorial, view of the Qiling Pagoda' } },
          { t: '12:40', text: { ko: '중식 — 회양채 정식 (사자두 · 문사두부)', en: 'Lunch — Huaiyang set (lion’s head, Wensi tofu)' } },
          { t: '14:10', text: { ko: '송협성(宋夹城) 수변 산책 — 성곽 위 산책로, 수서호 조망', en: 'Songjia City waterside walk — city-wall path overlooking the lake' } },
          { t: '15:30', text: { ko: '호텔 복귀 · 휴식', en: 'Back to the hotel and rest' } },
          { t: '17:30', text: { ko: '석식 — 양저우 볶음밥(扬州炒饭) · 사자두 특식', en: 'Dinner — Yangzhou fried rice and lion’s head' } },
          { t: '19:00', text: { ko: '동관가(东关街) 야간 산책 — 1,200m 옛 거리, 간식 · 기념품', en: 'Dongguan Street at night — 1,200 m of old shops, snacks and souvenirs' } },
          { t: '20:40', text: { ko: '호텔 복귀 · 휴식', en: 'Back to the hotel and rest' } }
        ],
        meals: { b: { ko: '호텔 뷔페', en: 'Hotel buffet' }, l: { ko: '회양채', en: 'Huaiyang' }, d: { ko: '볶음밥·사자두', en: 'Fried rice · lion’s head' } },
        stay: { name: { ko: '양저우 영빈관', en: 'Yangzhou State Guesthouse' }, grade: '5성', area: { ko: '수서호 인근', en: 'Near Slender West Lake' } }
      },
      {
        n: 3, dow: { ko: '화요일', en: 'Tue' },
        title: { ko: '조차 · 개원 · 하원 · 대운하박물관 · 피시가', en: 'Breakfast tea · Ge Garden · He Garden · Canal Museum · Pishi St.' },
        sub: { ko: '양저우의 아침 문화와 정원, 대운하, 손끝의 휴식까지.', en: 'Morning tea culture, classic gardens, the Grand Canal and a proper rest.' },
        blocks: [
          { t: '07:20', text: { ko: '호텔 출발 → 야춘다사(冶春茶社)', en: 'Depart for Yaochun tea house' } },
          { t: '07:40', text: { ko: '양저우 조차(早茶) — 게장탕포 · 삼정포 · 취옥소매 · 녹차', en: 'Yangzhou breakfast tea — crab-roe soup dumplings, san ding bao, crispy shaomai and green tea' } },
          { t: '09:10', text: { ko: '개원(个园) — 중국 4대 명원, 죽석 사계 가산 (4A)', en: 'Ge Garden — one of China’s four great gardens, four-season rockery (4A)' } },
          { t: '10:50', text: { ko: '하원(何园) — 1,500m 복도회랑 · 편석산방 (4A)', en: 'He Garden — 1,500 m corridors and the Pian Shi Shan Fang (4A)' } },
          { t: '12:10', text: { ko: '중식 — 회양채 (청조새우 · 사자두)', en: 'Lunch — Huaiyang dishes (crystal shrimp, lion’s head)' } },
          { t: '13:40', text: { ko: '중국대운하박물관(中国大运河博物馆) — 무료 · 사전예약 (16:00 입장 마감)', en: 'China Grand Canal Museum — free, advance booking (last entry 16:00)' } },
          { t: '16:10', text: { ko: '싼완(三湾) 풍경구 산책 — 박물관 옆 운하 수변', en: 'Sanwan riverside park — canal-side walk beside the museum' } },
          { t: '17:10', text: { ko: '피시가(皮市街) · 문창각 카페 거리 자유시간', en: 'Pishi Street and Wenchang Pavilion café lane, free time' } },
          { t: '18:40', text: { ko: '전신 · 발 마사지 60분 (피로 회복 · 선택)', en: '60-minute massage (optional, to recover)' } },
          { t: '19:50', text: { ko: '석식 — 회양채 코스 (또는 훠궈)', en: 'Dinner — Huaiyang courses (or hot pot)' } },
          { t: '21:20', text: { ko: '호텔 복귀 · 휴식', en: 'Back to the hotel and rest' } }
        ],
        meals: { b: { ko: '조차', en: 'Breakfast tea' }, l: { ko: '회양채', en: 'Huaiyang' }, d: { ko: '회양채', en: 'Huaiyang' } },
        stay: { name: { ko: '양저우 영빈관', en: 'Yangzhou State Guesthouse' }, grade: '5성', area: { ko: '수서호 인근', en: 'Near Slender West Lake' } }
      },
      {
        n: 4, dow: { ko: '수요일', en: 'Wed' },
        title: { ko: '천녕사 · 양저우박물관 → 인천', en: 'Tianning Temple · Yangzhou Museum → Incheon' },
        sub: { ko: '오전 관람 후 16:25편으로 귀국합니다. 기내식은 포함되지 않습니다.', en: 'Morning sightseeing, then the 16:25 flight home. No in-flight meal is included.' },
        blocks: [
          { t: '07:30', text: { ko: '호텔 조식 · 체크아웃 준비', en: 'Hotel breakfast and check-out preparation' } },
          { t: '08:40', text: { ko: '체크아웃 · 수하물 차량 적재', en: 'Check-out and luggage loaded' } },
          { t: '09:00', text: { ko: '천녕사(天宁寺) · 중국서예관 산책 (무료)', en: 'Tianning Temple and the Chinese Calligraphy Museum (free)' } },
          { t: '10:20', text: { ko: '양저우박물관(双博馆) — 도자 · 조소 특화 (무료)', en: 'Yangzhou Museum — ceramics and sculpture (free)' } },
          { t: '11:40', text: { ko: '중식 — 회양채 (숙소 인근)', en: 'Lunch — Huaiyang dishes near the hotel' } },
          { t: '12:50', text: { ko: '태주공항으로 이동 — 약 42km / 45분', en: 'To Taizhou Airport — about 42 km / 45 min' } },
          { t: '13:40', text: { ko: '공항 도착 · 탑승 수속 · 면세점', en: 'Airport arrival, check-in and duty free' } },
          { t: '16:25', text: { ko: '9C6181 양저우 출발 — 약 2시간 5분', en: '9C6181 departs Yangzhou — about 2 h 5 min' } },
          { t: '19:30', text: { ko: '인천국제공항 도착 · 입국 수속 후 해산', en: 'Arrive Incheon, immigration, tour ends' } }
        ],
        meals: { b: { ko: '호텔 뷔페', en: 'Hotel buffet' }, l: { ko: '회양채', en: 'Huaiyang' }, d: '' },
        stay: null,
        move: '9C6181'
      }
    ],
    hotels: [
      {
        name: { ko: '양저우 영빈관', en: 'Yangzhou State Guesthouse' },
        grade: '5성', area: { ko: '수서호로 48호 — 수서호까지 약 0.6km (도보·차량 5분)', en: '48 Shouxihu Road — 0.6 km to the lake (5 min on foot or by car)' },
        room: { ko: '2인 1실 (트윈) · 40명 시 20실', en: 'Twin sharing (20 rooms for 40 guests)' },
        amen: [{ ko: '실내수영장', en: 'Indoor pool' }, { ko: '다수 레스토랑', en: 'Several restaurants' }, { ko: '전통 정원 산책로', en: 'Traditional garden walks' }],
        note: { ko: '확정 호텔명·객실은 예약 확정 시 최종 안내드립니다. 대안 — 수서호온천리조트 · 샹그릴라 양저우.', en: 'The final hotel and rooms are confirmed at booking. Alternatives — Slender West Lake Hot Spring Resort, Shangri-La Yangzhou.' },
        nights: 3
      }
    ],
    meals: {
      special: [
        { name: { ko: '양저우 볶음밥', en: 'Yangzhou fried rice' }, desc: { ko: '양저우가 원조인 볶음밥 — 새우·햄·완두콩으로 볶아냅니다.', en: 'The original fried rice of Yangzhou with shrimp, ham and peas.' } },
        { name: { ko: '사자두(獅子頭)', en: 'Lion’s head meatball' }, desc: { ko: '부드럽게 끓인 돼지고기 완자 요리. 양저우 3두 요리 중 하나.', en: 'Slow-braised pork meatball, one of Yangzhou’s “three heads”.' } },
        { name: { ko: '야춘 조차', en: 'Yaochun breakfast tea' }, desc: { ko: '게장탕포·삼정포·취옥소매와 녹차를 곁들이는 양저우식 아침.', en: 'Crab-roe soup dumplings, san ding bao and crispy shaomai with green tea.' } },
        { name: { ko: '회양채', en: 'Huaiyang cuisine' }, desc: { ko: '청조새우·문사두부로 대표되는 장쑤 회양 지방 요리.', en: 'Jiangsu’s Huaiyang school — crystal shrimp and Wensi tofu.' } }
      ]
    },
    notes: [
      { ko: '춘추항공 LCC 특성상 기내식 미포함입니다 (기내 유료 구매 또는 공항 내 개별 식사). 위탁 수하물은 단체 운임 조건에 따라 별도 확정합니다.', en: 'Spring Airlines is a low-cost carrier: no in-flight meal is included (buy on board or eat at the airport before boarding). Checked baggage is confirmed separately with the group fare conditions.' },
      { ko: '중국대운하박물관은 월요일 휴관이라 3일차(화)에 배치했습니다. 무료이지만 사전 예약이 필요해 저희가 단체로 예약을 대행합니다.', en: 'The China Grand Canal Museum closes on Mondays, so it is scheduled on day 3 (Tue). Entry is free but needs advance booking, which we arrange for the group.' },
      { ko: '중국 입국 비자·무비자 조건은 국적과 시기에 따라 달라집니다. 출발 전 담당자가 확인해 드립니다.', en: 'Visa or visa-free entry depends on nationality and timing; we confirm before departure.' },
      { ko: '동관가·피시가 자유시간의 식사와 개인 쇼핑은 불포함입니다.', en: 'Meals and shopping during free time on Dongguan and Pishi Street are not included.' }
    ]
  },

  /* ======================================================================
     2. 양저우 4박 5일 — 춘추항공(9C) 직항 · 수요일 출발 (2026-12-15 PDF 기준 정렬)
     ====================================================================== */
  'MTA-OB-YZ4': {
    hotelGrade: { ko: '5성', en: '5-star' },
    flight: [
      { no: '9C6182', dep: '20:30', arr: '21:40', from: { ko: '인천', en: 'Incheon' }, to: { ko: '양저우', en: 'Yangzhou' }, days: { ko: '수요일', en: 'Wednesday' } },
      { no: '9C6181', dep: '16:25', arr: '19:30', from: { ko: '양저우', en: 'Yangzhou' }, to: { ko: '인천', en: 'Incheon' }, days: { ko: '일요일', en: 'Sunday' } }
    ],
    points: [
      { ko: '춘추항공 직항 · 일정 여유', en: 'Nonstop and a relaxed pace' },
      { ko: '수서호 · 대명사 · 송협성 · 동관가', en: 'Slender West Lake, Daming Temple, Songjia City, Dongguan St.' },
      { ko: '야춘 조차 · 개원 · 하원 · 대운하박물관', en: 'Yaochun breakfast tea, Ge & He gardens, Canal Museum' },
      { ko: '진장 금산사 · 중령천 · 서진도 고거리', en: 'Zhenjiang Jinshan Temple, Zhongling Spring, Xijindu' },
      { ko: '송별 만찬 · 전신·발 마사지 60분', en: 'Farewell dinner and a 60-minute massage' }
    ],
    days: [
      {
        n: 1, dow: { ko: '수요일', en: 'Wed' },
        title: { ko: '인천 → 양저우', en: 'Incheon → Yangzhou' },
        sub: { ko: '저녁 비행으로 도착, 호텔에서 첫날을 마칩니다. 기내식과 위탁 수하물은 포함되지 않습니다.', en: 'An evening flight, then the hotel. In-flight meals and checked baggage are not included.' },
        blocks: [
          { t: '17:20', text: { ko: '인천국제공항 제1여객터미널 출발층 집결 · 단체 탑승 수속', en: 'Meet at Incheon Terminal 1 departure floor for group check-in' } },
          { t: '20:30', text: { ko: '9C6182 인천 출발 — 약 2시간 10분 (기내식 · 위탁수하물 별도)', en: '9C6182 departs Incheon — about 2 h 10 min (in-flight meal and checked baggage extra)' } },
          { t: '21:40', text: { ko: '양저우 태주공항(YTY) 도착 · 입국 수속 · 현지 가이드 미팅', en: 'Arrive Yangzhou Taizhou (YYT), immigration, meet the local guide' } },
          { t: '22:30', text: { ko: '전용차량으로 호텔 이동 — 약 42km / 45분', en: 'Private car to the hotel — about 42 km / 45 min' } },
          { t: '23:20', text: { ko: '호텔 체크인 · 휴식 (간단 야식 제공)', en: 'Hotel check-in and rest (a light late-night snack is served)' } }
        ],
        meals: { b: '', l: '', d: '' },
        stay: { name: { ko: '양저우 영빈관', en: 'Yangzhou State Guesthouse' }, grade: '5성', area: { ko: '수서호 인근', en: 'Near Slender West Lake' } },
        move: '9C6182'
      },
      {
        n: 2, dow: { ko: '목요일', en: 'Thu' },
        title: { ko: '수서호 · 대명사 · 송협성 · 동관가', en: 'Slender West Lake · Daming Temple · Songjia City · Dongguan St.' },
        sub: { ko: '호수와 사찰, 성곽 산책과 옛 거리 야경.', en: 'Lake, temple, a city-wall walk and the old street at night.' },
        blocks: [
          { t: '07:30', text: { ko: '호텔 조식 (뷔페)', en: 'Hotel breakfast (buffet)' } },
          { t: '08:30', text: { ko: '호텔 출발 → 수서호 남문', en: 'Depart for the south gate of Slender West Lake' } },
          { t: '09:00', text: { ko: '수서호(瘦西湖) — 오정교 · 백탑 · 소금산 · 24교, 유람선 약 50분 (5A)', en: 'Slender West Lake — Five Pavilion Bridge, White Pagoda, Xiaojin Hill and 24 Bridge, 50-minute cruise (5A)' } },
          { t: '11:30', text: { ko: '대명사(大明寺) · 평산당 · 감진기념당 — 기린탑 전망', en: 'Daming Temple — Pingshan Hall and Jianzhen Memorial, view of the Qiling Pagoda' } },
          { t: '12:40', text: { ko: '중식 — 회양채 정식 (사자두 · 문사두부)', en: 'Lunch — Huaiyang set (lion’s head, Wensi tofu)' } },
          { t: '14:10', text: { ko: '송협성(宋夹城) 수변 산책 — 성곽 위 산책로, 수서호 조망', en: 'Songjia City waterside walk — city-wall path overlooking the lake' } },
          { t: '15:30', text: { ko: '호텔 복귀 · 휴식', en: 'Back to the hotel and rest' } },
          { t: '17:30', text: { ko: '석식 — 양저우 볶음밥(扬州炒饭) · 사자두 특식', en: 'Dinner — Yangzhou fried rice and lion’s head' } },
          { t: '19:00', text: { ko: '동관가(东关街) 야간 산책 — 1,200m 옛 거리, 간식 · 기념품', en: 'Dongguan Street at night — 1,200 m of old shops, snacks and souvenirs' } },
          { t: '20:40', text: { ko: '호텔 복귀 · 휴식', en: 'Back to the hotel and rest' } }
        ],
        meals: { b: { ko: '호텔 뷔페', en: 'Hotel buffet' }, l: { ko: '회양채', en: 'Huaiyang' }, d: { ko: '볶음밥·사자두', en: 'Fried rice · lion’s head' } },
        stay: { name: { ko: '양저우 영빈관', en: 'Yangzhou State Guesthouse' }, grade: '5성', area: { ko: '수서호 인근', en: 'Near Slender West Lake' } }
      },
      {
        n: 3, dow: { ko: '금요일', en: 'Fri' },
        title: { ko: '조차 · 개원 · 하원 · 대운하박물관 · 피시가', en: 'Breakfast tea · Ge Garden · He Garden · Canal Museum · Pishi St.' },
        sub: { ko: '양저우의 아침 문화와 정원, 대운하, 손끝의 휴식까지.', en: 'Morning tea culture, classic gardens, the Grand Canal and a proper rest.' },
        blocks: [
          { t: '07:20', text: { ko: '호텔 출발 → 야춘다사(冶春茶社)', en: 'Depart for Yaochun tea house' } },
          { t: '07:40', text: { ko: '양저우 조차(早茶) — 게장탕포 · 삼정포 · 취옥소매 · 녹차', en: 'Yangzhou breakfast tea — crab-roe soup dumplings, san ding bao, crispy shaomai and green tea' } },
          { t: '09:10', text: { ko: '개원(个园) — 중국 4대 명원, 죽석 사계 가산 (4A)', en: 'Ge Garden — one of China’s four great gardens, four-season rockery (4A)' } },
          { t: '10:50', text: { ko: '하원(何园) — 1,500m 복도회랑 · 편석산방 (4A)', en: 'He Garden — 1,500 m corridors and the Pian Shi Shan Fang (4A)' } },
          { t: '12:10', text: { ko: '중식 — 회양채 (청조새우 · 사자두)', en: 'Lunch — Huaiyang dishes (crystal shrimp, lion’s head)' } },
          { t: '13:40', text: { ko: '중국대운하박물관(中国大运河博物馆) — 무료 · 사전예약 (16:00 입장 마감)', en: 'China Grand Canal Museum — free, advance booking (last entry 16:00)' } },
          { t: '16:10', text: { ko: '싼완(三湾) 풍경구 산책 — 박물관 옆 운하 수변', en: 'Sanwan riverside park — canal-side walk beside the museum' } },
          { t: '17:10', text: { ko: '피시가(皮市街) · 문창각 카페 거리 자유시간', en: 'Pishi Street and Wenchang Pavilion café lane, free time' } },
          { t: '18:40', text: { ko: '전신 · 발 마사지 60분 (피로 회복 · 선택)', en: '60-minute massage (optional, to recover)' } },
          { t: '19:50', text: { ko: '석식 — 회양채 코스 (또는 훠궈)', en: 'Dinner — Huaiyang courses (or hot pot)' } },
          { t: '21:00', text: { ko: '호텔 복귀 · 휴식', en: 'Back to the hotel and rest' } }
        ],
        meals: { b: { ko: '조차', en: 'Breakfast tea' }, l: { ko: '회양채', en: 'Huaiyang' }, d: { ko: '회양채', en: 'Huaiyang' } },
        stay: { name: { ko: '양저우 영빈관', en: 'Yangzhou State Guesthouse' }, grade: '5성', area: { ko: '수서호 인근', en: 'Near Slender West Lake' } }
      },
      {
        n: 4, dow: { ko: '토요일', en: 'Sat' },
        title: { ko: '진장 근교 — 금산사 · 중령천 · 서진도', en: 'Zhenjiang — Jinshan Temple · Zhongling Spring · Xijindu' },
        sub: { ko: '양저우에서 차로 약 1시간, 장강이 만나는 도시 진장으로 다녀옵니다.', en: 'An hour by car to Zhenjiang, where the Yangtze meets the canal.' },
        blocks: [
          { t: '07:30', text: { ko: '호텔 조식 (뷔페)', en: 'Hotel breakfast (buffet)' } },
          { t: '08:30', text: { ko: '호텔 출발 — 윤양대교 경유 진장으로 이동 (약 1시간)', en: 'Depart via Runyang Bridge to Zhenjiang (about 1 hour)' } },
          { t: '09:40', text: { ko: '금산사(金山寺) · 강천선사 — 백사전의 무대, 언덕 위 사찰', en: 'Jinshan Temple — hillside temple of the White Snake legend' } },
          { t: '11:30', text: { ko: '중령천(中泠泉) · 천하제일천 — 양쯔강 물길이 보이는 정자', en: 'Zhongling Spring — pavilion over the Yangtze waterway' } },
          { t: '12:20', text: { ko: '중식 — 진장 향토식 (궈가이몐锅盖面 · 효육)', en: 'Lunch — Zhenjiang local dishes (pot-lid noodles, braised pork)' } },
          { t: '13:40', text: { ko: '서진도(西津渡) 고거리 — 1,400년 나루터, 소관석탑 · 옛 건물 카페', en: 'Xijindu old street — a 1,400-year ferry landing, stone pagoda and cafés in old houses' } },
          { t: '15:40', text: { ko: '자유시간 · 기념품 (서진도 일대)', en: 'Free time and souvenirs around Xijindu' } },
          { t: '16:20', text: { ko: '양저우로 복귀 — 약 1시간', en: 'Back to Yangzhou — about 1 hour' } },
          { t: '17:30', text: { ko: '호텔 복귀 · 휴식 (희망 시 온천 이용)', en: 'Back to the hotel and rest (hot spring optional)' } },
          { t: '18:40', text: { ko: '석식 — 송별 만찬 (회양채 코스)', en: 'Farewell dinner — Huaiyang courses' } }
        ],
        meals: { b: { ko: '호텔 뷔페', en: 'Hotel buffet' }, l: { ko: '진장 향토식', en: 'Zhenjiang local' }, d: { ko: '송별 만찬', en: 'Farewell dinner' } },
        stay: { name: { ko: '양저우 영빈관', en: 'Yangzhou State Guesthouse' }, grade: '5성', area: { ko: '수서호 인근', en: 'Near Slender West Lake' } }
      },
      {
        n: 5, dow: { ko: '일요일', en: 'Sun' },
        title: { ko: '천녕사 · 양저우박물관 → 인천', en: 'Tianning Temple · Yangzhou Museum → Incheon' },
        sub: { ko: '오전 관람 후 16:25편으로 귀국합니다. 기내식은 포함되지 않습니다.', en: 'Morning sightseeing, then the 16:25 flight home. No in-flight meal is included.' },
        blocks: [
          { t: '07:30', text: { ko: '호텔 조식 · 체크아웃 준비', en: 'Hotel breakfast and check-out preparation' } },
          { t: '08:40', text: { ko: '체크아웃 · 수하물 차량 적재', en: 'Check-out and luggage loaded' } },
          { t: '09:00', text: { ko: '천녕사(天宁寺) · 중국서예관 산책 (무료)', en: 'Tianning Temple and the Chinese Calligraphy Museum (free)' } },
          { t: '10:20', text: { ko: '양저우박물관(双博馆) — 도자 · 조소 특화 (무료)', en: 'Yangzhou Museum — ceramics and sculpture (free)' } },
          { t: '11:40', text: { ko: '중식 — 회양채 (숙소 인근)', en: 'Lunch — Huaiyang dishes near the hotel' } },
          { t: '12:50', text: { ko: '태주공항으로 이동 — 약 42km / 45분', en: 'To Taizhou Airport — about 42 km / 45 min' } },
          { t: '13:40', text: { ko: '공항 도착 · 탑승 수속 · 면세점', en: 'Airport arrival, check-in and duty free' } },
          { t: '16:25', text: { ko: '9C6181 양저우 출발 — 약 2시간 5분', en: '9C6181 departs Yangzhou — about 2 h 5 min' } },
          { t: '19:30', text: { ko: '인천국제공항 도착 · 입국 수속 후 해산', en: 'Arrive Incheon, immigration, tour ends' } }
        ],
        meals: { b: { ko: '호텔 뷔페', en: 'Hotel buffet' }, l: { ko: '회양채', en: 'Huaiyang' }, d: '' },
        stay: null,
        move: '9C6181'
      }
    ],
    hotels: [
      {
        name: { ko: '양저우 영빈관', en: 'Yangzhou State Guesthouse' },
        grade: '5성', area: { ko: '수서호로 48호 — 수서호까지 약 0.6km (도보·차량 5분)', en: '48 Shouxihu Road — 0.6 km to the lake (5 min on foot or by car)' },
        room: { ko: '2인 1실 (트윈) · 40명 시 20실', en: 'Twin sharing (20 rooms for 40 guests)' },
        amen: [{ ko: '실내수영장', en: 'Indoor pool' }, { ko: '다수 레스토랑', en: 'Several restaurants' }, { ko: '전통 정원 산책로', en: 'Traditional garden walks' }],
        note: { ko: '확정 호텔명·객실은 예약 확정 시 최종 안내드립니다. 대안 — 수서호온천리조트 · 샹그릴라 양저우.', en: 'The final hotel and rooms are confirmed at booking. Alternatives — Slender West Lake Hot Spring Resort, Shangri-La Yangzhou.' },
        nights: 4
      }
    ],
    meals: {
      special: [
        { name: { ko: '양저우 볶음밥', en: 'Yangzhou fried rice' }, desc: { ko: '양저우가 원조인 볶음밥 — 새우·햄·완두콩으로 볶아냅니다.', en: 'The original fried rice of Yangzhou with shrimp, ham and peas.' } },
        { name: { ko: '사자두(獅子頭)', en: 'Lion’s head meatball' }, desc: { ko: '부드럽게 끓인 돼지고기 완자 요리.', en: 'Slow-braised pork meatball.' } },
        { name: { ko: '야춘 조차', en: 'Yaochun breakfast tea' }, desc: { ko: '게장탕포·삼정포·취옥소매와 녹차.', en: 'Crab-roe soup dumplings, san ding bao and crispy shaomai with green tea.' } },
        { name: { ko: '진장 향토식', en: 'Zhenjiang local dishes' }, desc: { ko: '궈가이몐(锅盖面)과 진장 향초를 쓴 요리.', en: 'Pot-lid noodles and dishes cooked with Zhenjiang black vinegar.' } }
      ]
    },
    notes: [
      { ko: '춘추항공 LCC 특성상 기내식 미포함입니다 (기내 유료 구매 또는 공항 내 개별 식사). 위탁 수하물은 단체 운임 조건에 따라 별도 확정합니다.', en: 'Spring Airlines is a low-cost carrier: no in-flight meal is included (buy on board or eat at the airport before boarding). Checked baggage is confirmed separately with the group fare conditions.' },
      { ko: '진장은 양저우에서 차로 약 1시간 · 45km 거리이며, 당일 왕복 일정입니다. 고우호·난징으로 바꿀 수도 있습니다.', en: 'Zhenjiang is about an hour and 45 km from Yangzhou, visited as a day return. Gaoyou Lake or Nanjing can be substituted.' },
      { ko: '중국대운하박물관은 무료이지만 사전 예약이 필요해 저희가 단체로 예약을 대행합니다.', en: 'The China Grand Canal Museum is free but needs advance booking, which we arrange for the group.' },
      { ko: '중국 입국 비자·무비자 조건은 국적과 시기에 따라 달라집니다. 출발 전 담당자가 확인해 드립니다.', en: 'Visa or visa-free entry depends on nationality and timing; we confirm before departure.' }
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
     7-b. 해남항공(HU) 하이커우 4종 — 2박3일 에어텔 · 3박4일 반자유/풀관광 · 4박5일 반자유 (2026-12-18)
     ====================================================================== */
  'MTA-OB-HAK23': {
    hotelGrade: { ko: '4성급 / 5성급 선택', en: '4-star or 5-star (your choice)' },
    points: [
      { ko: '밤 비행기로 떠나 새벽 도착 — 첫날을 아끼지 않는 일정', en: 'Evening flight, pre-dawn arrival — no day lost' },
      { ko: '공항 왕복 미팅·샌딩 차량과 안내 포함', en: 'Meet & greet car and assistance both ways' },
      { ko: '이튿날은 온전히 자유 — 해변·온천·시내', en: 'A full free day for beach, hot springs or town' }
    ],
    days: [
      { n: 1, title: { ko: '인천 → 하이커우', en: 'Incheon → Haikou' },
        blocks: [
          { t: '19:00', text: { ko: '인천공항 제2여객터미널 집결·수속', en: 'Meet and check in at Incheon Terminal 2' } },
          { t: '21:20', text: { ko: '해남항공 HU450 출발', en: 'Hainan Airlines HU450 departs' } },
          { t: '01:00', text: { ko: '하이커우 메이란공항 도착(+1) · 미팅 후 호텔로', en: 'Land at Haikou Meilan (+1), met and driven to the hotel' } }
        ],
        meals: { d: { ko: '기내식', en: 'In-flight meal' } },
        stay: { name: { ko: '하이커우 시내 4성급 또는 5성급 호텔', en: '4- or 5-star hotel in central Haikou' }, grade: '4·5성', area: { ko: '시내 중심 (선택)', en: 'City centre (your choice)' } } },
      { n: 2, free: true,
        blocks: [
          { t: '09:00', text: { ko: '호텔 조식 후 전일 자유 — 하이뎬 해변·홀리데이비치·기루노가·온천', en: 'Breakfast, then a free day — Haidian Beach, Holiday Beach, Qilou street or a hot spring' } }
        ],
        meals: { b: { ko: '호텔식', en: 'Hotel' } },
        stay: { name: { ko: '하이커우 시내 4성급 또는 5성급 호텔', en: '4- or 5-star hotel in central Haikou' }, grade: '4·5성' } },
      { n: 3, title: { ko: '하이커우 → 인천', en: 'Haikou → Incheon' },
        blocks: [
          { t: '11:30', text: { ko: '체크아웃 후 공항 샌딩(약 40분)', en: 'Check out and airport transfer (about 40 min)' } },
          { t: '15:15', text: { ko: '해남항공 HU449 출발 → 20:15 인천 도착', en: 'HU449 departs → Incheon 20:15' } }
        ],
        meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '기내식', en: 'In-flight meal' } } }
    ],
    hotels: [
      { name: { ko: '하이커우 시내 4성급 호텔 (확정 예정)', en: '4-star hotel in central Haikou (to be confirmed)' }, grade: '4성', area: { ko: '기루노가·만록원 도보권', en: 'Walking distance to Qilou street and Evergreen Park' }, room: { ko: '2인 1실', en: 'Twin sharing' }, amen: [{ ko: '조식', en: 'Breakfast' }, { ko: '무료 Wi-Fi', en: 'Free Wi-Fi' }, { ko: '수영장', en: 'Pool' }], nights: 2 },
      { name: { ko: '하이커우 시내 5성급 호텔 (선택 · 확정 예정)', en: '5-star hotel in central Haikou (option, to be confirmed)' }, grade: '5성', area: { ko: '하이뎬·시내 중심', en: 'Haidian / city centre' }, room: { ko: '2인 1실', en: 'Twin sharing' }, amen: [{ ko: '조식', en: 'Breakfast' }, { ko: '수영장', en: 'Pool' }, { ko: '피트니스', en: 'Gym' }], nights: 2 }
    ],
    meals: { special: [{ name: { ko: '하이난 지방요리', en: 'Hainanese local dishes' }, desc: { ko: '닭고기 쌀밥(지볼리)·해산물·열대과일 — 자유일정 중 개별 식사.', en: 'Chicken rice, seafood and tropical fruit — own cost on the free day.' } }] }
  },
  'MTA-OB-HAK34F': {
    hotelGrade: { ko: '4성', en: '4-star' },
    points: [
      { ko: '2일차 시내 관광 + 3일차 전일 자유', en: 'City tour on day 2, a whole free day on day 3' },
      { ko: '자유일에는 차량·가이드 미제공 (원하는 대로)', en: 'No car or guide on the free day' },
      { ko: '4일차 시내투어 후 중식 → 공항', en: 'Day 4 city tour, lunch, then the airport' }
    ],
    days: [
      { n: 1, title: { ko: '인천 → 하이커우', en: 'Incheon → Haikou' },
        blocks: [
          { t: '19:00', text: { ko: '인천공항 제2여객터미널 집결', en: 'Meet at Incheon Terminal 2' } },
          { t: '21:20', text: { ko: 'HU450 출발 → 01:00(+1) 하이커우 도착', en: 'HU450 departs → Haikou 01:00 (+1)' } },
          { t: '02:00', text: { ko: '미팅 후 시내 호텔 체크인', en: 'Met at arrivals, check in at the city hotel' } }
        ],
        meals: { d: { ko: '기내식', en: 'In-flight meal' } },
        stay: { name: { ko: '하이커우 시내 4성 호텔', en: '4-star hotel in central Haikou' }, grade: '4성', area: { ko: '시내 중심', en: 'City centre' } } },
      { n: 2, title: { ko: '하이커우 시내 관광', en: 'Haikou city tour' },
        blocks: [
          { t: '09:00', text: { ko: '기루노가(치러우라오지에) 옛 아케이드 거리', en: 'Qilou old arcade street' } },
          { t: '10:40', text: { ko: '펑샤오강 영화공사', en: 'Feng Xiaogang Movie Town' } },
          { t: '12:20', text: { ko: '중식 — 하이난 지방요리', en: 'Lunch — Hainanese dishes' } },
          { t: '13:40', text: { ko: '화산구 지질공원(마르 화산 분화구)', en: 'Volcanic crater geopark' } },
          { t: '16:10', text: { ko: '만록원 산책', en: 'Evergreen Park walk' } },
          { t: '17:40', text: { ko: '석식 후 호텔', en: 'Dinner, then the hotel' } }
        ],
        meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '현지식', en: 'Local' } },
        stay: { name: { ko: '하이커우 시내 4성 호텔', en: '4-star hotel in central Haikou' }, grade: '4성' } },
      { n: 3, free: true, title: { ko: '전일 자유', en: 'A full free day' },
        blocks: [
          { t: '09:00', text: { ko: '호텔 조식 후 전일 자유 — 차량·가이드 미제공', en: 'Breakfast, then free all day — no car or guide' } }
        ],
        meals: { b: { ko: '호텔식', en: 'Hotel' } },
        stay: { name: { ko: '하이커우 시내 4성 호텔', en: '4-star hotel in central Haikou' }, grade: '4성' } },
      { n: 4, title: { ko: '하이커우 → 인천', en: 'Haikou → Incheon' },
        blocks: [
          { t: '09:00', text: { ko: '오공사(五公祠)와 하이뎬 해변 산책', en: 'Wugong Ci shrine and Haidian Beach walk' } },
          { t: '12:00', text: { ko: '중식 후 공항 이동(약 40분)', en: 'Lunch, then airport transfer (about 40 min)' } },
          { t: '15:15', text: { ko: 'HU449 출발 → 20:15 인천 도착', en: 'HU449 departs → Incheon 20:15' } }
        ],
        meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '기내식', en: 'In-flight meal' } } }
    ],
    hotels: [
      { name: { ko: '하이커우 시내 4성 호텔 (확정 예정)', en: '4-star hotel in central Haikou (to be confirmed)' }, grade: '4성', area: { ko: '기루노가·만록원 도보권', en: 'Walking distance to Qilou street and Evergreen Park' }, room: { ko: '2인 1실', en: 'Twin sharing' }, amen: [{ ko: '조식', en: 'Breakfast' }, { ko: '무료 Wi-Fi', en: 'Free Wi-Fi' }], nights: 3 }
    ],
    meals: { special: [{ name: { ko: '하이난 지방요리', en: 'Hainanese local dishes' }, desc: { ko: '지볼리(닭고기 쌀밥), 청보리 해산물, 열대과일 디저트.', en: 'Wenchang chicken rice, seafood and tropical fruit desserts.' } }] }
  },
  'MTA-OB-HAK34T': {
    hotelGrade: { ko: '4성', en: '4-star' },
    points: [
      { ko: '2·3일차 전일정 관광 — 차량·가이드 동행', en: 'Full sightseeing on days 2 and 3 with car and guide' },
      { ko: '열대야생동물원·관란호·화산구 지질공원', en: 'Tropical Wildlife Park, Mission Hills and the volcanic geopark' },
      { ko: '4일차 시내투어 후 중식 → 공항', en: 'Day 4 city tour, lunch, then the airport' }
    ],
    days: [
      { n: 1, title: { ko: '인천 → 하이커우', en: 'Incheon → Haikou' },
        blocks: [
          { t: '19:00', text: { ko: '인천공항 제2여객터미널 집결', en: 'Meet at Incheon Terminal 2' } },
          { t: '21:20', text: { ko: 'HU450 출발 → 01:00(+1) 하이커우 도착', en: 'HU450 departs → Haikou 01:00 (+1)' } },
          { t: '02:00', text: { ko: '미팅 후 시내 호텔 체크인', en: 'Met at arrivals, check in at the city hotel' } }
        ],
        meals: { d: { ko: '기내식', en: 'In-flight meal' } },
        stay: { name: { ko: '하이커우 시내 4성 호텔', en: '4-star hotel in central Haikou' }, grade: '4성' } },
      { n: 2, title: { ko: '하이커우 시내 관광', en: 'Haikou city tour' },
        blocks: [
          { t: '09:00', text: { ko: '기루노가 옛 아케이드 거리', en: 'Qilou old arcade street' } },
          { t: '10:40', text: { ko: '펑샤오강 영화공사', en: 'Feng Xiaogang Movie Town' } },
          { t: '12:20', text: { ko: '중식 — 하이난 지방요리', en: 'Lunch — Hainanese dishes' } },
          { t: '13:40', text: { ko: '화산구 지질공원', en: 'Volcanic crater geopark' } },
          { t: '16:10', text: { ko: '만록원 산책', en: 'Evergreen Park walk' } },
          { t: '17:40', text: { ko: '석식 후 호텔', en: 'Dinner, then the hotel' } }
        ],
        meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '현지식', en: 'Local' } },
        stay: { name: { ko: '하이커우 시내 4성 호텔', en: '4-star hotel in central Haikou' }, grade: '4성' } },
      { n: 3, title: { ko: '하이커우 전일 관광', en: 'A full day of sightseeing' },
        blocks: [
          { t: '09:00', text: { ko: '하이난 열대야생동물원', en: 'Hainan Tropical Wildlife Park' } },
          { t: '11:50', text: { ko: '중식', en: 'Lunch' } },
          { t: '13:10', text: { ko: '관란호(미션힐스) 리조트 지구 산책', en: 'Mission Hills resort district walk' } },
          { t: '16:30', text: { ko: '치러우 샤오츠지에(骑楼小吃街) 먹자거리', en: 'Qilou food lanes' } },
          { t: '18:00', text: { ko: '석식 후 호텔', en: 'Dinner, then the hotel' } }
        ],
        meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '현지식', en: 'Local' } },
        stay: { name: { ko: '하이커우 시내 4성 호텔', en: '4-star hotel in central Haikou' }, grade: '4성' } },
      { n: 4, title: { ko: '하이커우 → 인천', en: 'Haikou → Incheon' },
        blocks: [
          { t: '09:00', text: { ko: '오공사(五公祠)와 하이뎬 해변 산책', en: 'Wugong Ci shrine and Haidian Beach walk' } },
          { t: '12:00', text: { ko: '중식 후 공항 이동(약 40분)', en: 'Lunch, then airport transfer (about 40 min)' } },
          { t: '15:15', text: { ko: 'HU449 출발 → 20:15 인천 도착', en: 'HU449 departs → Incheon 20:15' } }
        ],
        meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '기내식', en: 'In-flight meal' } } }
    ],
    hotels: [
      { name: { ko: '하이커우 시내 4성 호텔 (확정 예정)', en: '4-star hotel in central Haikou (to be confirmed)' }, grade: '4성', area: { ko: '기루노가·만록원 도보권', en: 'Walking distance to Qilou street and Evergreen Park' }, room: { ko: '2인 1실 (룸조인 가능)', en: 'Twin sharing (room share available)' }, amen: [{ ko: '조식', en: 'Breakfast' }, { ko: '무료 Wi-Fi', en: 'Free Wi-Fi' }, { ko: '수영장', en: 'Pool' }], nights: 3 }
    ],
    meals: { special: [{ name: { ko: '하이난 지방요리', en: 'Hainanese local dishes' }, desc: { ko: '지볼리(닭고기 쌀밥), 해산물 요리, 치러우 거리 간식.', en: 'Wenchang chicken rice, seafood dishes and Qilou street snacks.' } }] }
  },
  'MTA-OB-HAK45': {
    hotelGrade: { ko: '4성', en: '4-star' },
    points: [
      { ko: '2·3일차 관광 + 4일차 전일 자유', en: 'Sightseeing on days 2–3, a whole free day on day 4' },
      { ko: '4박으로 여유 있게 — 해변·온천 하루', en: 'Four nights, with a full day for beach or hot springs' },
      { ko: '5일차 시내투어 후 중식 → 공항', en: 'Day 5 city tour, lunch, then the airport' }
    ],
    days: [
      { n: 1, title: { ko: '인천 → 하이커우', en: 'Incheon → Haikou' },
        blocks: [
          { t: '19:00', text: { ko: '인천공항 제2여객터미널 집결', en: 'Meet at Incheon Terminal 2' } },
          { t: '21:20', text: { ko: 'HU450 출발 → 01:00(+1) 하이커우 도착', en: 'HU450 departs → Haikou 01:00 (+1)' } },
          { t: '02:00', text: { ko: '미팅 후 시내 호텔 체크인', en: 'Met at arrivals, check in at the city hotel' } }
        ],
        meals: { d: { ko: '기내식', en: 'In-flight meal' } },
        stay: { name: { ko: '하이커우 시내 4성 호텔', en: '4-star hotel in central Haikou' }, grade: '4성' } },
      { n: 2, title: { ko: '하이커우 시내 관광', en: 'Haikou city tour' },
        blocks: [
          { t: '09:00', text: { ko: '기루노가 옛 아케이드 거리', en: 'Qilou old arcade street' } },
          { t: '10:40', text: { ko: '펑샤오강 영화공사', en: 'Feng Xiaogang Movie Town' } },
          { t: '12:20', text: { ko: '중식 — 하이난 지방요리', en: 'Lunch — Hainanese dishes' } },
          { t: '13:40', text: { ko: '만록원 산책', en: 'Evergreen Park walk' } },
          { t: '15:40', text: { ko: '시내 자유 (하이뎬 해변)', en: 'Free time in town (Haidian Beach)' } },
          { t: '17:40', text: { ko: '석식 후 호텔', en: 'Dinner, then the hotel' } }
        ],
        meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '현지식', en: 'Local' } },
        stay: { name: { ko: '하이커우 시내 4성 호텔', en: '4-star hotel in central Haikou' }, grade: '4성' } },
      { n: 3, title: { ko: '하이커우 관광', en: 'Haikou sightseeing' },
        blocks: [
          { t: '09:00', text: { ko: '화산구 지질공원(마르 화산 분화구)', en: 'Volcanic crater geopark' } },
          { t: '11:40', text: { ko: '중식', en: 'Lunch' } },
          { t: '13:00', text: { ko: '오공사(五公祠)', en: 'Wugong Ci shrine' } },
          { t: '14:40', text: { ko: '하이뎬 해변·홀리데이비치 산책', en: 'Haidian and Holiday Beach walk' } },
          { t: '17:30', text: { ko: '석식 후 호텔', en: 'Dinner, then the hotel' } }
        ],
        meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '현지식', en: 'Local' } },
        stay: { name: { ko: '하이커우 시내 4성 호텔', en: '4-star hotel in central Haikou' }, grade: '4성' } },
      { n: 4, free: true, title: { ko: '전일 자유', en: 'A full free day' },
        blocks: [
          { t: '09:00', text: { ko: '호텔 조식 후 전일 자유 — 차량·가이드 미제공', en: 'Breakfast, then free all day — no car or guide' } }
        ],
        meals: { b: { ko: '호텔식', en: 'Hotel' } },
        stay: { name: { ko: '하이커우 시내 4성 호텔', en: '4-star hotel in central Haikou' }, grade: '4성' } },
      { n: 5, title: { ko: '하이커우 → 인천', en: 'Haikou → Incheon' },
        blocks: [
          { t: '09:30', text: { ko: '치러우 샤오츠지에 먹자거리 또는 시내 산책', en: 'Qilou food lanes or a city walk' } },
          { t: '12:00', text: { ko: '중식 후 공항 이동(약 40분)', en: 'Lunch, then airport transfer (about 40 min)' } },
          { t: '15:15', text: { ko: 'HU449 출발 → 20:15 인천 도착', en: 'HU449 departs → Incheon 20:15' } }
        ],
        meals: { b: { ko: '호텔식', en: 'Hotel' }, l: { ko: '현지식', en: 'Local' }, d: { ko: '기내식', en: 'In-flight meal' } } }
    ],
    hotels: [
      { name: { ko: '하이커우 시내 4성 호텔 (확정 예정)', en: '4-star hotel in central Haikou (to be confirmed)' }, grade: '4성', area: { ko: '기루노가·만록원 도보권', en: 'Walking distance to Qilou street and Evergreen Park' }, room: { ko: '2인 1실', en: 'Twin sharing' }, amen: [{ ko: '조식', en: 'Breakfast' }, { ko: '무료 Wi-Fi', en: 'Free Wi-Fi' }, { ko: '수영장', en: 'Pool' }], nights: 4 }
    ],
    meals: { special: [{ name: { ko: '하이난 지방요리', en: 'Hainanese local dishes' }, desc: { ko: '지볼리(닭고기 쌀밥), 청보리 해산물, 열대과일.', en: 'Wenchang chicken rice, seafood and tropical fruit.' } }] }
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
,
  /* MTA-IN-SEOLAK5 */
  "MTA-IN-SEOLAK5": {
  "hotelGrade": {
    "ko": "4성",
    "en": "4-star"
  },
  "points": [
    {
      "ko": "하조리 산촌마을 가마솥밥 체험",
      "en": "Iron-pot rice cooking at Hajori village"
    },
    {
      "ko": "설악산 국립공원 케이블카 · 흔들바위 · 신흥사",
      "en": "Seorak cable car, Heundeulbawi and Sinheungsa"
    },
    {
      "ko": "주문진 BTS 버스정류장 · 강릉 아르떼뮤지엄",
      "en": "BTS bus stop at Jumunjin and Arte Museum Gangneung"
    },
    {
      "ko": "경복궁 한복 체험 · 북촌 · 인사동",
      "en": "Gyeongbokgung in hanbok, Bukchon and Insadong"
    },
    {
      "ko": "전통한의학센터 족욕 · 서울스카이",
      "en": "Herbal foot bath and Seoul Sky"
    }
  ],
  "days": [
    {
      "n": 1,
      "title": {
        "ko": "양저우 → 인천",
        "en": "Yangzhou → Incheon"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "양저우 출발 · 인천국제공항 도착 · 가이드 미팅",
            "en": "Depart Yangzhou, arrive Incheon and meet the guide"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "전용차량으로 인천 호텔 이동 · 체크인 및 휴식",
            "en": "Private transfer to the Incheon hotel, check in and rest"
          }
        }
      ],
      "meals": {
        "b": "",
        "l": "",
        "d": {
          "ko": "불포함",
          "en": "Not included"
        }
      },
      "stay": {
        "name": {
          "ko": "인천 4성 호텔",
          "en": "4-star hotel in Incheon"
        },
        "grade": "4",
        "area": {
          "ko": "인천",
          "en": "Incheon"
        }
      },
      "move": ""
    },
    {
      "n": 2,
      "title": {
        "ko": "인천 → 강원도 설악",
        "en": "Incheon → Seorak, Gangwon"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "오전",
          "text": {
            "ko": "호텔 조식 후 강원도로 이동",
            "en": "Breakfast and drive to Gangwon province"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "하조리 산촌마을 — 가마솥밥 짓기와 산촌 문화 체험",
            "en": "Hajori mountain village — iron-pot rice cooking and village life"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "설악산 국립공원 (케이블카 포함) — 신흥사 · 흔들바위 · 울산바위 조망",
            "en": "Seorak national park with cable car — Sinheungsa, Heundeulbawi and Ulsanbawi views"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "속초 이동 · 저녁식사 · 호텔 투숙",
            "en": "Transfer to Sokcho, dinner and hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "체스터톤스 속초 호텔 (4성)",
          "en": "Chester Tons Sokcho (4-star)"
        },
        "grade": "4",
        "area": {
          "ko": "속초",
          "en": "Sokcho"
        }
      },
      "move": ""
    },
    {
      "n": 3,
      "title": {
        "ko": "강릉 → 서울",
        "en": "Gangneung → Seoul"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "오전",
          "text": {
            "ko": "호텔 조식 후 강릉으로 이동",
            "en": "Breakfast and drive to Gangneung"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "BTS 버스정류장 (주문진 향호해변) — 앨범 재킷 촬영지",
            "en": "The BTS bus stop at Jumunjin Hyangho beach"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "강릉 아르떼뮤지엄 — 몰입형 미디어아트",
            "en": "Arte Museum Gangneung — immersive media art"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "아침고요수목원 — 가평의 정원",
            "en": "The Garden of Morning Calm in Gapyeong"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "서울스카이 전망대 — 롯데월드타워 117~123층",
            "en": "Seoul Sky on floors 117–123 of Lotte World Tower"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "서울 호텔 투숙 · 저녁식사",
            "en": "Seoul hotel check-in and dinner"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "서울 4성 호텔 (베르누이 · 스카이파크 킹스타운 · 이비스 용산 등)",
          "en": "4-star Seoul hotel (Bernoui, Skypark Kingstown, Ibis Yongsan or similar)"
        },
        "grade": "4",
        "area": {
          "ko": "서울 도심",
          "en": "Central Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 4,
      "title": {
        "ko": "서울 — 경복궁 · 북촌 · 인사동",
        "en": "Seoul — Gyeongbokgung, Bukchon and Insadong"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "호텔 조식 후 청와대 사랑채",
            "en": "Breakfast, then Cheong Wa Dae Sarangchae"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "경복궁 (한복 포함) — 수문장 교대 의식",
            "en": "Gyeongbokgung with hanbok and the guard-changing ceremony"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "북촌한옥마을 · 인사동 — 전통 공예와 기념품",
            "en": "Bukchon hanok village and Insadong for crafts and souvenirs"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "전통한의학센터 — 약초 족욕 체험",
            "en": "Traditional medicine centre — herbal foot bath"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "저녁식사 · 호텔 복귀",
            "en": "Dinner and back to the hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "서울 4성 호텔",
          "en": "4-star Seoul hotel"
        },
        "grade": "4",
        "area": {
          "ko": "서울 도심",
          "en": "Central Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 5,
      "title": {
        "ko": "서울 쇼핑 → 인천 출국",
        "en": "Seoul shopping → departure"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "호텔 조식 후 인삼 · 헛개 · 화장품 전문점 중 1곳",
            "en": "Breakfast, then one of the ginseng, Hovenia or cosmetics stores"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "명동 쇼핑거리 · 신세계면세점",
            "en": "Myeongdong shopping street and Shinsegae duty free"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "중식 후 인천국제공항으로 이동 · 출국",
            "en": "Lunch, then transfer to Incheon for departure"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "불포함",
          "en": "Not included"
        }
      },
      "stay": null,
      "move": ""
    }
  ],
  "hotels": [
    {
      "name": {
        "ko": "인천 4성 호텔 (웨스턴그레이스 · 로얄엠포리움 · 리베라에어포트 등)",
        "en": "4-star Incheon hotel (Western Grace, Royal Emporium, Riviera Airport or similar)"
      },
      "grade": "4",
      "area": {
        "ko": "인천",
        "en": "Incheon"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식 뷔페",
          "en": "Breakfast buffet"
        },
        {
          "ko": "무료 Wi-Fi",
          "en": "Free Wi-Fi"
        }
      ],
      "note": {
        "ko": "확정 호텔명·객실은 예약 확정 시 안내드립니다.",
        "en": "Final hotel names and rooms are confirmed at booking."
      },
      "nights": 1
    },
    {
      "name": {
        "ko": "체스터톤스 속초 호텔 (4성)",
        "en": "Chester Tons Sokcho (4-star)"
      },
      "grade": "4",
      "area": {
        "ko": "속초",
        "en": "Sokcho"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식 뷔페",
          "en": "Breakfast buffet"
        },
        {
          "ko": "오션뷰",
          "en": "Ocean view"
        }
      ],
      "note": {
        "ko": "동급 호텔로 변경될 수 있습니다.",
        "en": "A hotel of the same grade may be used."
      },
      "nights": 1
    },
    {
      "name": {
        "ko": "서울 4성 호텔 (베르누이 · 스카이파크 킹스타운 · 이비스 용산 등)",
        "en": "4-star Seoul hotel (Bernoui, Skypark Kingstown, Ibis Yongsan or similar)"
      },
      "grade": "4",
      "area": {
        "ko": "서울 도심",
        "en": "Central Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식 뷔페",
          "en": "Breakfast buffet"
        },
        {
          "ko": "지하철 도보권",
          "en": "Walk to the subway"
        }
      ],
      "note": {
        "ko": "4대문 안 또는 5성(노보텔 동대문·용산)으로 업그레이드할 수 있습니다(추가 비용).",
        "en": "Upgrades inside the four gates or to 5-star (Novotel Dongdaemun or Yongsan) are available at a supplement."
      },
      "nights": 2
    }
  ],
  "meals": {
    "special": [
      {
        "name": {
          "ko": "가마솥밥",
          "en": "Iron-pot rice"
        },
        "desc": {
          "ko": "하조리 산촌마을에서 장작 화덕에 지어 먹는 전통 방식의 밥.",
          "en": "Rice cooked over a wood fire in a cast-iron pot at Hajori village."
        }
      },
      {
        "name": {
          "ko": "삼계탕 · 불고기 · 비빔밥 등",
          "en": "Samgyetang, bulgogi, bibimbap and more"
        },
        "desc": {
          "ko": "일정 중 현지 식당에서 제공되는 한국 대표 식사.",
          "en": "Korean classics served at local restaurants during the tour."
        }
      }
    ]
  }
},
  /* MTA-IN-BUSAN5 */
  "MTA-IN-BUSAN5": {
  "hotelGrade": {
    "ko": "4성",
    "en": "4-star"
  },
  "points": [
    {
      "ko": "KTX로 서울–부산 이동",
      "en": "Seoul–Busan by KTX"
    },
    {
      "ko": "오륙도 스카이워크 · 송도 케이블카",
      "en": "Oryukdo skywalk and Songdo cable car"
    },
    {
      "ko": "감천문화마을 · 자갈치시장",
      "en": "Gamcheon culture village and Jagalchi market"
    },
    {
      "ko": "해동용궁사 · 블루라인파크 스카이캡슐",
      "en": "Haedong Yonggungsa and the Blueline Sky Capsule"
    },
    {
      "ko": "경복궁 한복 · 남산서울타워",
      "en": "Gyeongbokgung in hanbok and N Seoul Tower"
    }
  ],
  "days": [
    {
      "n": 1,
      "title": {
        "ko": "양저우 → 인천",
        "en": "Yangzhou → Incheon"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "양저우 출발 · 인천국제공항 도착 · 가이드 미팅",
            "en": "Depart Yangzhou, arrive Incheon and meet the guide"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "전용차량으로 서울 호텔 이동 · 체크인",
            "en": "Private transfer to the Seoul hotel and check-in"
          }
        }
      ],
      "meals": {
        "b": "",
        "l": "",
        "d": {
          "ko": "불포함",
          "en": "Not included"
        }
      },
      "stay": {
        "name": {
          "ko": "서울 4성 호텔",
          "en": "4-star hotel in Seoul"
        },
        "grade": "4",
        "area": {
          "ko": "서울 도심",
          "en": "Central Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 2,
      "title": {
        "ko": "서울 → 부산 (KTX)",
        "en": "Seoul → Busan by KTX"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "오전",
          "text": {
            "ko": "호텔 조식 후 서울역으로 이동 · KTX 탑승 (약 2시간 40분)",
            "en": "Breakfast, transfer to Seoul Station and board the KTX (about 2 h 40 min)"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "오륙도 스카이워크 (송도 케이블카 포함) — 부산 앞바다 전망",
            "en": "Oryukdo skywalk with the Songdo cable car"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "감천문화마을 — 계단식 집들이 만든 “부산의 마추픽추”",
            "en": "Gamcheon culture village, Busan’s “Machu Picchu”"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "자갈치시장 — 부산 대표 수산시장",
            "en": "Jagalchi market, Busan’s seafood market"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "호텔 투숙 · 저녁식사",
            "en": "Hotel check-in and dinner"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "부산 4성 호텔 (광수호텔 · 스탠포드 등)",
          "en": "4-star Busan hotel (Gwangsu, Stanford or similar)"
        },
        "grade": "4",
        "area": {
          "ko": "부산",
          "en": "Busan"
        }
      },
      "move": ""
    },
    {
      "n": 3,
      "title": {
        "ko": "부산 → 서울",
        "en": "Busan → Seoul"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "오전",
          "text": {
            "ko": "호텔 조식 후 해동용궁사 — 바다 위 사찰",
            "en": "Breakfast, then Haedong Yonggungsa, the temple on the sea"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "해운대 블루라인파크 (스카이캡슐 포함) — 해변 열차",
            "en": "Haeundae Blueline Park with the Sky Capsule"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "부산역 이동 · KTX로 서울 귀환",
            "en": "To Busan Station and the KTX back to Seoul"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "남산서울타워 전망대 — 서울 야경 · 저녁식사",
            "en": "N Seoul Tower for the city view, then dinner"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "서울 4성 호텔",
          "en": "4-star hotel in Seoul"
        },
        "grade": "4",
        "area": {
          "ko": "서울 도심",
          "en": "Central Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 4,
      "title": {
        "ko": "서울 — 경복궁 · 북촌 · 인사동",
        "en": "Seoul — Gyeongbokgung, Bukchon and Insadong"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "호텔 조식 후 청와대 사랑채 · 경복궁 (한복 포함)",
            "en": "Breakfast, then Cheong Wa Dae Sarangchae and Gyeongbokgung with hanbok"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "북촌한옥마을 · 인사동",
            "en": "Bukchon hanok village and Insadong"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "전통한의학센터 — 약초 족욕 체험 · 저녁식사",
            "en": "Traditional medicine centre for an herbal foot bath, then dinner"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "서울 4성 호텔",
          "en": "4-star hotel in Seoul"
        },
        "grade": "4",
        "area": {
          "ko": "서울 도심",
          "en": "Central Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 5,
      "title": {
        "ko": "서울 쇼핑 → 인천 출국",
        "en": "Seoul shopping → departure"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "인삼 · 헛개 · 화장품 전문점 중 1곳",
            "en": "One of the ginseng, Hovenia or cosmetics stores"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "명동 쇼핑거리 · 신세계면세점 · 중식",
            "en": "Myeongdong, Shinsegae duty free and lunch"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "인천국제공항 이동 · 출국",
            "en": "To Incheon airport for departure"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "불포함",
          "en": "Not included"
        }
      },
      "stay": null,
      "move": ""
    }
  ],
  "hotels": [
    {
      "name": {
        "ko": "서울 4성 호텔 (베르누이 · 스카이파크 킹스타운 · 이비스 용산 등)",
        "en": "4-star Seoul hotel (Bernoui, Skypark Kingstown, Ibis Yongsan or similar)"
      },
      "grade": "4",
      "area": {
        "ko": "서울 도심",
        "en": "Central Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식 뷔페",
          "en": "Breakfast buffet"
        },
        {
          "ko": "지하철 도보권",
          "en": "Walk to the subway"
        }
      ],
      "note": {
        "ko": "4대문 안 또는 5성(노보텔 동대문·용산) 업그레이드 가능(추가 비용).",
        "en": "Upgrades inside the four gates or to 5-star are available at a supplement."
      },
      "nights": 3
    },
    {
      "name": {
        "ko": "부산 4성 호텔 (광수호텔 · 스탠포드 등)",
        "en": "4-star Busan hotel (Gwangsu, Stanford or similar)"
      },
      "grade": "4",
      "area": {
        "ko": "부산",
        "en": "Busan"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식 뷔페",
          "en": "Breakfast buffet"
        },
        {
          "ko": "해운대·서면 도보권",
          "en": "Walk to Haeundae or Seomyeon"
        }
      ],
      "note": {
        "ko": "확정 호텔명은 예약 확정 시 안내드립니다.",
        "en": "Final hotel names are confirmed at booking."
      },
      "nights": 1
    }
  ],
  "meals": {
    "special": [
      {
        "name": {
          "ko": "자갈치 수산시장 식사",
          "en": "Jagalchi market meal"
        },
        "desc": {
          "ko": "부산 대표 수산시장에서 제철 해산물로 먹는 현지식.",
          "en": "Local seafood at Busan’s main fish market."
        }
      }
    ]
  }
},
  /* MTA-IN-GYEONGJU5 */
  "MTA-IN-GYEONGJU5": {
  "hotelGrade": {
    "ko": "4성",
    "en": "4-star"
  },
  "points": [
    {
      "ko": "불국사 (유네스코) · 석굴암",
      "en": "Bulguksa (UNESCO) and Seokguram"
    },
    {
      "ko": "월정교 · 첨성대 · 동궁과 월지",
      "en": "Woljeonggyo, Cheomseongdae and Donggung palace with Wolji"
    },
    {
      "ko": "대릉원 천마총 · 황리단길",
      "en": "Daereungwon with Cheonmachong and Hwangnidan-gil"
    },
    {
      "ko": "수공예 체험 (백경)",
      "en": "Craft workshop (Baekgyeong)"
    },
    {
      "ko": "경복궁 한복 · 남산서울타워",
      "en": "Gyeongbokgung in hanbok and N Seoul Tower"
    }
  ],
  "days": [
    {
      "n": 1,
      "title": {
        "ko": "양저우 → 인천",
        "en": "Yangzhou → Incheon"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "양저우 출발 · 인천국제공항 도착 · 가이드 미팅",
            "en": "Depart Yangzhou, arrive Incheon and meet the guide"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "인천 호텔 이동 · 체크인 및 휴식",
            "en": "Transfer and check in at the Incheon hotel"
          }
        }
      ],
      "meals": {
        "b": "",
        "l": "",
        "d": {
          "ko": "불포함",
          "en": "Not included"
        }
      },
      "stay": {
        "name": {
          "ko": "인천 4성 호텔",
          "en": "4-star hotel in Incheon"
        },
        "grade": "4",
        "area": {
          "ko": "인천",
          "en": "Incheon"
        }
      },
      "move": ""
    },
    {
      "n": 2,
      "title": {
        "ko": "경주 (KTX)",
        "en": "Gyeongju by KTX"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "오전",
          "text": {
            "ko": "호텔 조식 후 서울역 · KTX로 경주 이동 (약 2시간 20분)",
            "en": "Breakfast, then the KTX from Seoul Station to Gyeongju (about 2 h 20 min)"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "불국사 — 유네스코 세계문화유산",
            "en": "Bulguksa, a UNESCO World Heritage site"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "월정교 — 통일신라 최대 목조 다리",
            "en": "Woljeonggyo, the largest wooden bridge of Unified Silla"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "첨성대 · 대릉원 천마총 · 동궁과 월지 (야경)",
            "en": "Cheomseongdae, Daereungwon with Cheonmachong and Donggung palace at night"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "경주 호텔 투숙 · 저녁식사",
            "en": "Gyeongju hotel and dinner"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "경주 4성 호텔",
          "en": "4-star hotel in Gyeongju"
        },
        "grade": "4",
        "area": {
          "ko": "경주",
          "en": "Gyeongju"
        }
      },
      "move": ""
    },
    {
      "n": 3,
      "title": {
        "ko": "경주 → 서울",
        "en": "Gyeongju → Seoul"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "오전",
          "text": {
            "ko": "호텔 조식 후 황리단길 — 한옥 카페와 기념품 거리",
            "en": "Breakfast, then Hwangnidan-gil with its hanok cafés"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "수공예 체험 (백경) — 전통 공예 만들기",
            "en": "Craft workshop (Baekgyeong)"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "경주역 · KTX로 서울 귀환",
            "en": "To Gyeongju station and the KTX back to Seoul"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "남산서울타워 전망대 · 저녁식사",
            "en": "N Seoul Tower and dinner"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "서울 4성 호텔",
          "en": "4-star hotel in Seoul"
        },
        "grade": "4",
        "area": {
          "ko": "서울 도심",
          "en": "Central Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 4,
      "title": {
        "ko": "서울 — 경복궁 · 북촌 · 인사동",
        "en": "Seoul — Gyeongbokgung, Bukchon and Insadong"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "호텔 조식 후 청와대 사랑채 · 경복궁 (한복 포함)",
            "en": "Breakfast, then Cheong Wa Dae Sarangchae and Gyeongbokgung with hanbok"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "북촌한옥마을 · 인사동",
            "en": "Bukchon hanok village and Insadong"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "전통한의학센터 족욕 · 저녁식사",
            "en": "Herbal foot bath and dinner"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "서울 4성 호텔",
          "en": "4-star hotel in Seoul"
        },
        "grade": "4",
        "area": {
          "ko": "서울 도심",
          "en": "Central Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 5,
      "title": {
        "ko": "서울 쇼핑 → 인천 출국",
        "en": "Seoul shopping → departure"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "인삼 · 헛개 · 화장품 전문점 중 1곳",
            "en": "One of the ginseng, Hovenia or cosmetics stores"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "명동 쇼핑거리 · 신세계면세점 · 중식",
            "en": "Myeongdong, Shinsegae duty free and lunch"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "인천국제공항 이동 · 출국",
            "en": "To Incheon airport for departure"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "불포함",
          "en": "Not included"
        }
      },
      "stay": null,
      "move": ""
    }
  ],
  "hotels": [
    {
      "name": {
        "ko": "인천 · 서울 4성 호텔 (베르누이 · 스카이파크 킹스타운 · 이비스 용산 등)",
        "en": "4-star hotels in Incheon and Seoul"
      },
      "grade": "4",
      "area": {
        "ko": "인천 · 서울 도심",
        "en": "Incheon and central Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식 뷔페",
          "en": "Breakfast buffet"
        },
        {
          "ko": "지하철 도보권",
          "en": "Walk to the subway"
        }
      ],
      "note": {
        "ko": "4대문 안 또는 5성 업그레이드 가능(추가 비용).",
        "en": "Upgrades available at a supplement."
      },
      "nights": 3
    },
    {
      "name": {
        "ko": "경주 4성 호텔",
        "en": "4-star hotel in Gyeongju"
      },
      "grade": "4",
      "area": {
        "ko": "경주",
        "en": "Gyeongju"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식 뷔페",
          "en": "Breakfast buffet"
        }
      ],
      "note": {
        "ko": "확정 호텔명은 예약 확정 시 안내드립니다.",
        "en": "Final names at booking."
      },
      "nights": 1
    }
  ],
  "meals": {
    "special": [
      {
        "name": {
          "ko": "경주 한정식",
          "en": "Gyeongju hanjeongsik"
        },
        "desc": {
          "ko": "경주에서 제공되는 한국 전통 상차림.",
          "en": "A traditional Korean table set served in Gyeongju."
        }
      }
    ]
  }
},
  /* MTA-IN-GGI5 */
  "MTA-IN-GGI5": {
  "hotelGrade": {
    "ko": "4성",
    "en": "4-star"
  },
  "points": [
    {
      "ko": "수원화성 (유네스코) · 수원 통닭거리",
      "en": "Suwon Hwaseong (UNESCO) and its chicken street"
    },
    {
      "ko": "에버랜드 자유이용",
      "en": "A day at Everland"
    },
    {
      "ko": "남산 N서울타워 전망대",
      "en": "N Seoul Tower observatory"
    },
    {
      "ko": "인천 동화마을 · 차이나타운 · 월미바다열차",
      "en": "Incheon fairy-tale village, Chinatown and the Wolmi sea train"
    },
    {
      "ko": "경복궁 한복 · 한방 족욕",
      "en": "Gyeongbokgung in hanbok and an herbal foot bath"
    }
  ],
  "days": [
    {
      "n": 1,
      "title": {
        "ko": "양저우 → 인천",
        "en": "Yangzhou → Incheon"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "양저우 출발 · 인천국제공항 도착 · 가이드 미팅",
            "en": "Depart Yangzhou, arrive Incheon and meet the guide"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "인천 호텔 이동 · 체크인 및 휴식",
            "en": "Transfer and check in at the Incheon hotel"
          }
        }
      ],
      "meals": {
        "b": "",
        "l": "",
        "d": {
          "ko": "불포함",
          "en": "Not included"
        }
      },
      "stay": {
        "name": {
          "ko": "인천 4성 호텔",
          "en": "4-star hotel in Incheon"
        },
        "grade": "4",
        "area": {
          "ko": "인천",
          "en": "Incheon"
        }
      },
      "move": ""
    },
    {
      "n": 2,
      "title": {
        "ko": "서울 — 경복궁 · 북촌 · 인사동",
        "en": "Seoul — Gyeongbokgung, Bukchon and Insadong"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "호텔 조식 후 청와대 사랑채",
            "en": "Breakfast, then Cheong Wa Dae Sarangchae"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "경복궁 (한복 포함) · 북촌한옥마을",
            "en": "Gyeongbokgung with hanbok and Bukchon hanok village"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "인사동 · 전통한의학센터 족욕",
            "en": "Insadong and an herbal foot bath"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "저녁식사 · 호텔",
            "en": "Dinner and hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "서울 4성 호텔",
          "en": "4-star hotel in Seoul"
        },
        "grade": "4",
        "area": {
          "ko": "서울 도심",
          "en": "Central Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 3,
      "title": {
        "ko": "수원화성 · 에버랜드",
        "en": "Suwon Hwaseong and Everland"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "호텔 조식 후 수원으로 이동",
            "en": "Breakfast and drive to Suwon"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "수원화성 (유네스코) — 화성행궁 · 성곽 산책",
            "en": "Suwon Hwaseong (UNESCO) — Hwaseong Haenggung and the walls"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "수원 통닭거리 — 중식",
            "en": "Lunch on Suwon’s chicken street"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "에버랜드 — 자유이용",
            "en": "Everland — free rides"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "서울 복귀 · 저녁식사",
            "en": "Return to Seoul and dinner"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "수원 통닭",
          "en": "Suwon chicken"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "서울 4성 호텔",
          "en": "4-star hotel in Seoul"
        },
        "grade": "4",
        "area": {
          "ko": "서울 도심",
          "en": "Central Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 4,
      "title": {
        "ko": "서울 쇼핑 · 남산 · 명동",
        "en": "Seoul shopping — Namsan and Myeongdong"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "인삼 · 헛개 · 화장품 전문점 중 1곳",
            "en": "One of the ginseng, Hovenia or cosmetics stores"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "남산 N서울타워 전망대",
            "en": "N Seoul Tower observatory"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "명동 쇼핑거리 · 신세계면세점",
            "en": "Myeongdong and Shinsegae duty free"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "저녁식사 · 호텔 복귀",
            "en": "Dinner and back to the hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "서울 4성 호텔",
          "en": "4-star hotel in Seoul"
        },
        "grade": "4",
        "area": {
          "ko": "서울 도심",
          "en": "Central Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 5,
      "title": {
        "ko": "인천 — 동화마을 · 차이나타운 → 출국",
        "en": "Incheon — fairy-tale village, Chinatown → departure"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "호텔 조식 후 송학김 — 김 생산 체험과 쇼핑",
            "en": "Breakfast, then Songhak kim to see how gim is made"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "인천 동화마을 · 차이나타운 산책",
            "en": "Incheon fairy-tale village and Chinatown"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "월미바다열차 · 중식 후 인천국제공항 이동 · 출국",
            "en": "Wolmi sea train and lunch, then Incheon airport for departure"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "불포함",
          "en": "Not included"
        }
      },
      "stay": null,
      "move": ""
    }
  ],
  "hotels": [
    {
      "name": {
        "ko": "인천 4성 호텔 (웨스턴그레이스 · 로얄엠포리움 · 리베라에어포트 등)",
        "en": "4-star Incheon hotel"
      },
      "grade": "4",
      "area": {
        "ko": "인천",
        "en": "Incheon"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식 뷔페",
          "en": "Breakfast buffet"
        }
      ],
      "note": {
        "ko": "확정 호텔명은 예약 확정 시 안내드립니다.",
        "en": "Final names at booking."
      },
      "nights": 1
    },
    {
      "name": {
        "ko": "서울 4성 호텔 (베르누이 · 스카이파크 킹스타운 · 이비스 용산 등)",
        "en": "4-star Seoul hotel"
      },
      "grade": "4",
      "area": {
        "ko": "서울 도심",
        "en": "Central Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식 뷔페",
          "en": "Breakfast buffet"
        },
        {
          "ko": "지하철 도보권",
          "en": "Walk to the subway"
        }
      ],
      "note": {
        "ko": "4대문 안 또는 5성 업그레이드 가능(추가 비용).",
        "en": "Upgrades available at a supplement."
      },
      "nights": 3
    }
  ],
  "meals": {
    "special": [
      {
        "name": {
          "ko": "수원 통닭",
          "en": "Suwon chicken"
        },
        "desc": {
          "ko": "수원 통닭거리의 대표 메뉴 — 통닭 튀김과 닭곰탕.",
          "en": "The signature of Suwon’s chicken street — fried whole chicken and chicken soup."
        }
      }
    ]
  }
},
  /* MTA-IN-CHUNCHEON5 */
  "MTA-IN-CHUNCHEON5": {
  "hotelGrade": {
    "ko": "4성",
    "en": "4-star"
  },
  "points": [
    {
      "ko": "남이섬 · 아침고요수목원",
      "en": "Nami Island and the Garden of Morning Calm"
    },
    {
      "ko": "뮤지엄김치간 김치 담그기",
      "en": "Kimchi-making at Museum Kimchikan"
    },
    {
      "ko": "K-팝 댄스 체험",
      "en": "K-pop dance class"
    },
    {
      "ko": "안중근의사기념관 · 남산서울타워",
      "en": "Ahn Jung-geun memorial and N Seoul Tower"
    },
    {
      "ko": "경복궁 한복 · 서울스카이",
      "en": "Gyeongbokgung in hanbok and Seoul Sky"
    }
  ],
  "days": [
    {
      "n": 1,
      "title": {
        "ko": "양저우 → 인천",
        "en": "Yangzhou → Incheon"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "양저우 출발 · 인천국제공항 도착 · 가이드 미팅",
            "en": "Depart Yangzhou, arrive Incheon and meet the guide"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "인천 호텔 이동 · 체크인 및 휴식",
            "en": "Transfer and check in at the Incheon hotel"
          }
        }
      ],
      "meals": {
        "b": "",
        "l": "",
        "d": {
          "ko": "불포함",
          "en": "Not included"
        }
      },
      "stay": {
        "name": {
          "ko": "인천 4성 호텔",
          "en": "4-star hotel in Incheon"
        },
        "grade": "4",
        "area": {
          "ko": "인천",
          "en": "Incheon"
        }
      },
      "move": ""
    },
    {
      "n": 2,
      "title": {
        "ko": "남이섬 · 아침고요수목원 · 서울스카이",
        "en": "Nami Island, Garden of Morning Calm, Seoul Sky"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "오전",
          "text": {
            "ko": "호텔 조식 후 춘천으로 이동",
            "en": "Breakfast and drive to Chuncheon"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "남이섬 — 메타세쿼이아 길 · 자전거 · 유람선",
            "en": "Nami Island — metasequoia lane, bikes and the ferry"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "아침고요수목원 — 계절 정원",
            "en": "The Garden of Morning Calm"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "서울스카이 전망대 (롯데월드타워 117~123층)",
            "en": "Seoul Sky on Lotte World Tower"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "서울 호텔 투숙 · 저녁식사",
            "en": "Seoul hotel and dinner"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "서울 4성 호텔",
          "en": "4-star hotel in Seoul"
        },
        "grade": "4",
        "area": {
          "ko": "서울 도심",
          "en": "Central Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 3,
      "title": {
        "ko": "서울 — 경복궁 · 김치 체험",
        "en": "Seoul — Gyeongbokgung and a kimchi class"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "호텔 조식 후 청와대 사랑채 · 경복궁 (한복 포함)",
            "en": "Breakfast, then Cheong Wa Dae Sarangchae and Gyeongbokgung in hanbok"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "북촌한옥마을 · 인사동",
            "en": "Bukchon hanok village and Insadong"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "뮤지엄김치간 — 김치 담그기 체험",
            "en": "Museum Kimchikan — kimchi-making class"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "저녁식사 · 호텔",
            "en": "Dinner and hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "서울 4성 호텔",
          "en": "4-star hotel in Seoul"
        },
        "grade": "4",
        "area": {
          "ko": "서울 도심",
          "en": "Central Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 4,
      "title": {
        "ko": "서울 — K-팝 댄스 · 남산 · 안중근기념관",
        "en": "Seoul — K-pop dance, Namsan and the Ahn Jung-geun memorial"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "K-팝 댄스 체험 — 아이돌 안무 배우기",
            "en": "K-pop dance class — learn an idol routine"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "송학김 — 김 생산 견학과 점심",
            "en": "Songhak kim — see how gim is made, then lunch"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "안중근의사기념관 · 도보로 남산서울타워 전망대",
            "en": "Ahn Jung-geun memorial, then walk to N Seoul Tower"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "전통한의학센터 족욕 · 저녁식사",
            "en": "Herbal foot bath and dinner"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "송학김 현지식",
          "en": "At Songhak kim"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "서울 4성 호텔",
          "en": "4-star hotel in Seoul"
        },
        "grade": "4",
        "area": {
          "ko": "서울 도심",
          "en": "Central Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 5,
      "title": {
        "ko": "서울 쇼핑 → 인천 출국",
        "en": "Seoul shopping → departure"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "인삼 · 헛개 · 화장품 전문점 중 1곳",
            "en": "One of the ginseng, Hovenia or cosmetics stores"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "명동 쇼핑거리 · 신세계면세점 · 중식",
            "en": "Myeongdong, Shinsegae duty free and lunch"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "인천국제공항 이동 · 출국",
            "en": "To Incheon airport for departure"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "불포함",
          "en": "Not included"
        }
      },
      "stay": null,
      "move": ""
    }
  ],
  "hotels": [
    {
      "name": {
        "ko": "인천 4성 호텔",
        "en": "4-star hotel in Incheon"
      },
      "grade": "4",
      "area": {
        "ko": "인천",
        "en": "Incheon"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식 뷔페",
          "en": "Breakfast buffet"
        }
      ],
      "note": {
        "ko": "확정 호텔명은 예약 확정 시 안내드립니다.",
        "en": "Final names at booking."
      },
      "nights": 1
    },
    {
      "name": {
        "ko": "서울 4성 호텔 (베르누이 · 스카이파크 킹스타운 · 이비스 용산 등)",
        "en": "4-star Seoul hotel"
      },
      "grade": "4",
      "area": {
        "ko": "서울 도심",
        "en": "Central Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식 뷔페",
          "en": "Breakfast buffet"
        },
        {
          "ko": "지하철 도보권",
          "en": "Walk to the subway"
        }
      ],
      "note": {
        "ko": "4대문 안 또는 5성 업그레이드 가능(추가 비용).",
        "en": "Upgrades available at a supplement."
      },
      "nights": 3
    }
  ],
  "meals": {
    "special": []
  }
},
  /* MTA-RU-CHERRY7 */
  "MTA-RU-CHERRY7": {
  "hotelGrade": {
    "ko": "4성",
    "en": "4-star"
  },
  "points": [
    {
      "ko": "벚꽃 시즌 경복궁·석촌호수",
      "en": "Blossoms at Gyeongbokgung and Seokchon Lake"
    },
    {
      "ko": "KTX 서울–부산 · 경주",
      "en": "KTX between Seoul, Busan and Gyeongju"
    },
    {
      "ko": "해동용궁사 · 감천문화마을",
      "en": "Haedong Yonggungsa and Gamcheon village"
    },
    {
      "ko": "남이섬 · 아침고요수목원",
      "en": "Nami Island and the Garden of Morning Calm"
    },
    {
      "ko": "3성·4성·5성 호텔 선택",
      "en": "Choice of 3-, 4- or 5-star hotels"
    }
  ],
  "days": [
    {
      "n": 1,
      "title": {
        "ko": "인천 → 서울",
        "en": "Incheon → Seoul"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "인천국제공항 도착 · 가이드 미팅(수하물 벨트 앞 게이트, 명패 수령) · 호텔 이동",
            "en": "Arrive Incheon, meet the guide at the gate past baggage claim (name board) and transfer to the hotel"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "호텔 체크인 (15:00 이후) · 휴식",
            "en": "Hotel check-in from 15:00 and rest"
          }
        }
      ],
      "meals": {
        "b": "",
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 2,
      "title": {
        "ko": "서울 시내 — 광화문·경복궁·북촌·인사동·명동",
        "en": "Seoul — Gwanghwamun, Gyeongbokgung, Bukchon, Insadong, Myeongdong"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "광화문 광장 — 대한민국의 심장, 세종대왕·이순신 장군 동상",
            "en": "Gwanghwamun Square — statues of King Sejong and Admiral Yi"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "경복궁 — 5대 궁궐 중 가장 큰 궁, 수문장 교대식과 한복 촬영",
            "en": "Gyeongbokgung — the largest of the five palaces, guard-changing ceremony and hanbok photos"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "북촌한옥마을 — 기와집 골목과 서울 전망",
            "en": "Bukchon hanok village — tiled-roof lanes and city views"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "인사동 — 70여 고미술·공예 상점과 기념품 거리",
            "en": "Insadong — some 70 antique and craft shops"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "명동 쇼핑거리 — 의류·화장품·길거리 음식",
            "en": "Myeongdong — fashion, cosmetics and street food"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "난타 공연 — 주방기구를 악기로 쓰는 비언어 넌버벌 공연(선택)",
            "en": "Nanta show — a nonverbal kitchen-percussion performance (optional)"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 3,
      "title": {
        "ko": "서울 → 부산 (KTX)",
        "en": "Seoul → Busan by KTX"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "07:40",
          "text": {
            "ko": "호텔 1층 가이드 미팅 · 서울역 이동 · KTX 탑승 (약 3시간)",
            "en": "07:40 meet in the lobby, transfer to Seoul Station and board the KTX (about 3 hours)"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "자갈치시장 — 부산 대표 수산시장, 제철 해산물",
            "en": "Jagalchi market — Busan’s seafood market"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "감천문화마을 — 계단식 집들이 만든 “부산의 마추픽추”",
            "en": "Gamcheon culture village — Busan’s hillside “Machu Picchu”"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "송도 케이블카 — 부산 바다 위를 지나는 해상 케이블카",
            "en": "Songdo cable car — over the sea in Busan"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "오륙도 스카이워크 — 유리 바닥 전망대",
            "en": "Oryukdo skywalk — the glass-floor deck"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "해동용궁사 — 바다 위에 선 사찰, 일출 명소",
            "en": "Haedong Yonggungsa — the temple above the sea"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "달맞이길 — 해안 절벽 드라이브",
            "en": "Dalmaji hill — a coastal cliff drive"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "호텔 이동 · 체크인 · 석식",
            "en": "Hotel check-in and dinner"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "라마다 해운대 (4성) 또는 동급",
          "en": "Ramada Haeundae (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "부산 해운대",
          "en": "Haeundae, Busan"
        }
      },
      "move": ""
    },
    {
      "n": 4,
      "title": {
        "ko": "부산 → 경주 → 서울",
        "en": "Busan → Gyeongju → Seoul"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "08:00",
          "text": {
            "ko": "호텔 조식 · 경주로 이동",
            "en": "Breakfast and transfer to Gyeongju"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "불국사 — 유네스코 세계문화유산, 신라 천년의 사찰",
            "en": "Bulguksa — a UNESCO World Heritage temple of Silla"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "월정교 — 통일신라 최대 목조 다리",
            "en": "Woljeonggyo — the largest wooden bridge of Unified Silla"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "첨성대 — 아시아에서 가장 오래된 천문대",
            "en": "Cheomseongdae — the oldest observatory in Asia"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "대릉원 천마총 — 천마도가 나온 신라 왕릉",
            "en": "Daereungwon with Cheonmachong tomb"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "동궁과 월지 — 신라 궁궐터와 야경",
            "en": "Donggung palace and Wolji pond at night"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "황리단길 — 한옥 카페와 공예 상점 거리",
            "en": "Hwangnidan-gil — hanok cafés and craft shops"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "경주역 · KTX로 서울 귀환 · 호텔 이동",
            "en": "KTX back to Seoul and the hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": {
          "ko": "현지식",
          "en": "Local dishes"
        }
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 5,
      "title": {
        "ko": "서울 — 서울스카이·석촌호수·남이섬·아침고요수목원",
        "en": "Seoul Sky, Seokchon Lake, Nami Island, Garden of Morning Calm"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "서울스카이 전망대 — 롯데월드타워 117~123층, 서울 전경",
            "en": "Seoul Sky — floors 117–123 of Lotte World Tower"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "석촌호수 — 도심 호수 산책과 벚꽃길",
            "en": "Seokchon Lake — a city lake walk"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "남이섬 — 메타세쿼이아 길, 자전거와 유람선",
            "en": "Nami Island — metasequoia lane, bikes and ferry"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "아침고요수목원 — 사계절 정원과 전망",
            "en": "The Garden of Morning Calm — seasonal gardens"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "호텔 복귀 · 석식",
            "en": "Back to the hotel and dinner"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 6,
      "title": {
        "ko": "용인 민속촌 · 기흥 아울렛",
        "en": "Korean Folk Village and Gicheon outlet"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "용인 한국민속촌 — 조선시대 마을과 전통 공연",
            "en": "Korean Folk Village in Yongin — a Joseon village"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "기흥 프리미엄 아울렛 — 100여 브랜드 할인 쇼핑",
            "en": "Gicheon Premium Outlet — over 100 brands"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "호텔 복귀 · 석식",
            "en": "Back to the hotel and dinner"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 7,
      "title": {
        "ko": "서울 → 인천 출국",
        "en": "Seoul → Incheon departure"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "호텔 조식 · 체크아웃 · 가이드 미팅 후 공항 이동 · 출국 수속",
            "en": "Breakfast, check-out, transfer to the airport for departure"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": null,
      "move": ""
    }
  ],
  "hotels": [
    {
      "name": {
        "ko": "이비스 스타일 강남 (3성) 또는 동급",
        "en": "Ibis Styles Gangnam (3-star) or similar"
      },
      "grade": "3",
      "area": {
        "ko": "서울 강남",
        "en": "Gangnam, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "이비스 스타일 용산 (4성) 또는 동급",
        "en": "Ibis Styles Yongsan (4-star) or similar"
      },
      "grade": "4",
      "area": {
        "ko": "서울 용산",
        "en": "Yongsan, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "노보텔 앰배서더 동대문 (5성) 또는 동급",
        "en": "Novotel Ambassador Dongdaemun (5-star) or similar"
      },
      "grade": "5",
      "area": {
        "ko": "서울 동대문",
        "en": "Dongdaemun, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "한화 호텔 해운대 (3성) 또는 동급",
        "en": "Hanwha Haeundae (3-star) or similar"
      },
      "grade": "3",
      "area": {
        "ko": "부산 해운대",
        "en": "Haeundae, Busan"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "라마다 해운대 (4성) 또는 동급",
        "en": "Ramada Haeundae (4-star) or similar"
      },
      "grade": "4",
      "area": {
        "ko": "부산 해운대",
        "en": "Haeundae, Busan"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "윈덤 그랜드 송도 (5성) 또는 동급",
        "en": "Wyndham Grand Songdo (5-star) or similar"
      },
      "grade": "5",
      "area": {
        "ko": "부산 송도",
        "en": "Songdo, Busan"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    }
  ],
  "meals": {
    "special": []
  }
},
  /* MTA-RU-MAY7 */
  "MTA-RU-MAY7": {
  "hotelGrade": {
    "ko": "4성",
    "en": "4-star"
  },
  "points": [
    {
      "ko": "남이섬 · 아침고요수목원",
      "en": "Nami Island and the Garden of Morning Calm"
    },
    {
      "ko": "에버랜드 하루",
      "en": "A full day at Everland"
    },
    {
      "ko": "고양국제꽃박람회 · 현대 모터스튜디오",
      "en": "Goyang flower festival and Hyundai Motorstudio"
    },
    {
      "ko": "서울스카이 · 롯데월드 아쿠아리움",
      "en": "Seoul Sky and Lotte World Aquarium"
    },
    {
      "ko": "한강 유람선 (선택)",
      "en": "Han River cruise (optional)"
    }
  ],
  "days": [
    {
      "n": 1,
      "title": {
        "ko": "인천 → 서울",
        "en": "Incheon → Seoul"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "인천국제공항 도착 · 가이드 미팅(수하물 벨트 앞 게이트, 명패 수령) · 호텔 이동",
            "en": "Arrive Incheon, meet the guide at the gate past baggage claim (name board) and transfer to the hotel"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "호텔 체크인 (15:00 이후) · 휴식",
            "en": "Hotel check-in from 15:00 and rest"
          }
        }
      ],
      "meals": {
        "b": "",
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 2,
      "title": {
        "ko": "서울 시내 — 광화문·경복궁·북촌·인사동·명동",
        "en": "Seoul — Gwanghwamun, Gyeongbokgung, Bukchon, Insadong, Myeongdong"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "광화문 광장 — 대한민국의 심장, 세종대왕·이순신 장군 동상",
            "en": "Gwanghwamun Square — statues of King Sejong and Admiral Yi"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "경복궁 — 5대 궁궐 중 가장 큰 궁, 수문장 교대식과 한복 촬영",
            "en": "Gyeongbokgung — the largest of the five palaces, guard-changing ceremony and hanbok photos"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "북촌한옥마을 — 기와집 골목과 서울 전망",
            "en": "Bukchon hanok village — tiled-roof lanes and city views"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "인사동 — 70여 고미술·공예 상점과 기념품 거리",
            "en": "Insadong — some 70 antique and craft shops"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "명동 쇼핑거리 — 의류·화장품·길거리 음식",
            "en": "Myeongdong — fashion, cosmetics and street food"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "난타 공연 — 주방기구를 악기로 쓰는 비언어 넌버벌 공연(선택)",
            "en": "Nanta show — a nonverbal kitchen-percussion performance (optional)"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 3,
      "title": {
        "ko": "남이섬 · 아침고요수목원",
        "en": "Nami Island and the Garden of Morning Calm"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "남이섬 — 메타세쿼이아 길, 자전거와 유람선",
            "en": "Nami Island — metasequoia lane, bikes and ferry"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "아침고요수목원 — 사계절 정원과 전망",
            "en": "The Garden of Morning Calm — seasonal gardens"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "서울 복귀 · 석식",
            "en": "Return to Seoul and dinner"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 4,
      "title": {
        "ko": "에버랜드",
        "en": "Everland"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "에버랜드 — T-Express 등 40여 기구와 파크 (자유이용)",
            "en": "Everland — T-Express and 40 rides, day pass"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "서울 복귀 · 석식",
            "en": "Return to Seoul and dinner"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 5,
      "title": {
        "ko": "고양 — 현대 모터스튜디오 · 국제꽃박람회",
        "en": "Goyang — Hyundai Motorstudio and the flower festival"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "현대 모터스튜디오 고양 — 미래 자동차와 디자인 전시",
            "en": "Hyundai Motorstudio Goyang — future cars and design"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "고양국제꽃박람회 (일산호수공원) — 1,000여 종의 꽃 정원",
            "en": "Goyang International Flower Festival at Ilsan lake park"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "서울 복귀 · 석식",
            "en": "Return to Seoul and dinner"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 6,
      "title": {
        "ko": "서울 — 서울스카이·아쿠아리움·강남",
        "en": "Seoul Sky, aquarium and Gangnam"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "서울스카이 전망대 — 롯데월드타워 117~123층, 서울 전경",
            "en": "Seoul Sky — floors 117–123 of Lotte World Tower"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "롯데월드 아쿠아리움 — 650종 5만5천 마리 해양생물",
            "en": "Lotte World Aquarium — 55,000 creatures of 650 species"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "강남 K-스타로드 — K-팝 기획사와 아이돌 곰돌이 조형물",
            "en": "Gangnam K-Star Road — agency neighbourhood and idol bear statues"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "봉은사 — 도심 속 천년 고찰",
            "en": "Bongeunsa — a centuries-old temple in the city"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "강남스타일 조형물 — COEX 앞 금색 손 조형물",
            "en": "The Gangnam Style monument by COEX"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "COEX — 별마당 도서관과 K-팝 굿즈숍",
            "en": "COEX — Starfield Library and K-pop goods"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "한강 유람선 — 야경 크루즈(선택)",
            "en": "Han River cruise — an evening ride (optional)"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 7,
      "title": {
        "ko": "서울 → 인천 출국",
        "en": "Seoul → Incheon departure"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "호텔 조식 · 체크아웃 · 가이드 미팅 후 공항 이동 · 출국 수속",
            "en": "Breakfast, check-out, transfer to the airport for departure"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": null,
      "move": ""
    }
  ],
  "hotels": [
    {
      "name": {
        "ko": "이비스 스타일 강남 (3성) 또는 동급",
        "en": "Ibis Styles Gangnam (3-star) or similar"
      },
      "grade": "3",
      "area": {
        "ko": "서울 강남",
        "en": "Gangnam, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "이비스 스타일 용산 (4성) 또는 동급",
        "en": "Ibis Styles Yongsan (4-star) or similar"
      },
      "grade": "4",
      "area": {
        "ko": "서울 용산",
        "en": "Yongsan, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "노보텔 앰배서더 동대문 (5성) 또는 동급",
        "en": "Novotel Ambassador Dongdaemun (5-star) or similar"
      },
      "grade": "5",
      "area": {
        "ko": "서울 동대문",
        "en": "Dongdaemun, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    }
  ],
  "meals": {
    "special": []
  }
},
  /* MTA-RU-AUTUMN9 */
  "MTA-RU-AUTUMN9": {
  "hotelGrade": {
    "ko": "4성",
    "en": "4-star"
  },
  "points": [
    {
      "ko": "설악산 단풍 · 케이블카",
      "en": "Autumn colour and the Seorak cable car"
    },
    {
      "ko": "강릉 BTS 정류장 · 아르떼뮤지엄 · 온천",
      "en": "BTS bus stop, Arte Museum and a spa in Gangneung"
    },
    {
      "ko": "남이섬 · 아침고요수목원",
      "en": "Nami Island and the Garden of Morning Calm"
    },
    {
      "ko": "KTX 부산 · 경주",
      "en": "KTX to Busan and Gyeongju"
    },
    {
      "ko": "김치 클래스 · 한방 족욕 · DDP",
      "en": "Kimchi class, herbal foot bath and DDP"
    }
  ],
  "days": [
    {
      "n": 1,
      "title": {
        "ko": "인천 → 서울",
        "en": "Incheon → Seoul"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "인천국제공항 도착 · 가이드 미팅(수하물 벨트 앞 게이트, 명패 수령) · 호텔 이동",
            "en": "Arrive Incheon, meet the guide at the gate past baggage claim (name board) and transfer to the hotel"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "호텔 체크인 (15:00 이후) · 휴식",
            "en": "Hotel check-in from 15:00 and rest"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "난타 공연 — 주방기구를 악기로 쓰는 비언어 넌버벌 공연(선택)",
            "en": "Nanta show — a nonverbal kitchen-percussion performance (optional)"
          }
        }
      ],
      "meals": {
        "b": "",
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 2,
      "title": {
        "ko": "서울 — 청와대 사랑채·경복궁·북촌·인사동·명동",
        "en": "Seoul — Sarangchae, Gyeongbokgung, Bukchon, Insadong, Myeongdong"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "청와대 사랑채 — 역대 대통령과 한국 현대사의 전시관",
            "en": "Cheong Wa Dae Sarangchae — an exhibition on Korea’s presidents"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "광화문 광장 — 대한민국의 심장, 세종대왕·이순신 장군 동상",
            "en": "Gwanghwamun Square — statues of King Sejong and Admiral Yi"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "경복궁 — 5대 궁궐 중 가장 큰 궁, 수문장 교대식과 한복 촬영",
            "en": "Gyeongbokgung — the largest of the five palaces, guard-changing ceremony and hanbok photos"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "북촌한옥마을 — 기와집 골목과 서울 전망",
            "en": "Bukchon hanok village — tiled-roof lanes and city views"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "인사동 — 70여 고미술·공예 상점과 기념품 거리",
            "en": "Insadong — some 70 antique and craft shops"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "명동 쇼핑거리 — 의류·화장품·길거리 음식",
            "en": "Myeongdong — fashion, cosmetics and street food"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 3,
      "title": {
        "ko": "서울 → 설악 (하조리 마을·설악산)",
        "en": "Seoul → Seorak — Hajori village and the national park"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "08:00",
          "text": {
            "ko": "호텔 조식 · 체크아웃 · 강원도로 이동",
            "en": "Breakfast, check out and drive to Gangwon"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "하조리 산촌마을 — 가마솥밥 짓기와 산촌 문화 체험",
            "en": "Hajori mountain village — iron-pot rice cooking"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "설악산 국립공원 (케이블카 포함) — 흔들바위·신흥사",
            "en": "Seorak national park with cable car — Heundeulbawi and Sinheungsa"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "속초 호텔 체크인 · 석식",
            "en": "Check in at the Sokcho hotel and dinner"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": {
          "ko": "현지식",
          "en": "Local dishes"
        }
      },
      "stay": {
        "name": {
          "ko": "한화 리조트 설악 (4성) 또는 동급",
          "en": "Hanwha Resort Seorak (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "강원 설악",
          "en": "Seorak, Gangwon"
        }
      },
      "move": ""
    },
    {
      "n": 4,
      "title": {
        "ko": "설악 → 강릉 → 동해안",
        "en": "Seorak → Gangneung → east coast"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "BTS 버스정류장 (주문진 향호해변) — 「Spring Day」 뮤직비디오 촬영지",
            "en": "BTS bus stop at Jumunjin — the “Spring Day” video location"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "강릉 아르떼뮤지엄 — 몰입형 미디어아트 전시",
            "en": "Arte Museum Gangneung — immersive media art"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "온천·스파 — 야외 탕과 사우나로 피로 회복",
            "en": "Hot-spring spa with outdoor pools and sauna"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "전통시장 — 광장시장의 빈대떡·마약김밥·육회",
            "en": "Gwangjang market — bindaetteok, gimbap and raw beef"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": {
          "ko": "현지식",
          "en": "Local dishes"
        }
      },
      "stay": {
        "name": {
          "ko": "양양·속초 4성 호텔 또는 동급",
          "en": "4-star hotel in Yangyang or Sokcho"
        },
        "grade": "4",
        "area": {
          "ko": "강원 동해안",
          "en": "East coast, Gangwon"
        }
      },
      "move": ""
    },
    {
      "n": 5,
      "title": {
        "ko": "강릉 → 서울 — 남이섬·아침고요수목원·서울스카이",
        "en": "Gangneung → Seoul — Nami, Garden of Morning Calm, Seoul Sky"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "08:00",
          "text": {
            "ko": "호텔 조식 · 체크아웃 · 춘천으로 이동",
            "en": "Breakfast, check out and drive to Chuncheon"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "남이섬 — 메타세쿼이아 길, 자전거와 유람선",
            "en": "Nami Island — metasequoia lane, bikes and ferry"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "아침고요수목원 — 사계절 정원과 전망",
            "en": "The Garden of Morning Calm — seasonal gardens"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "서울스카이 전망대 — 롯데월드타워 117~123층, 서울 전경",
            "en": "Seoul Sky — floors 117–123 of Lotte World Tower"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 6,
      "title": {
        "ko": "서울 — 김치·한의학센터·국립박물관·DDP",
        "en": "Seoul — kimchi, herbal foot bath, National Museum, DDP"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "김치 만들기 클래스 — 직접 담가보는 한국의 맛(선택)",
            "en": "Kimchi-making class (optional)"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "전통한의학센터 — 약초 족욕과 한방 체험",
            "en": "Traditional medicine centre — herbal foot bath"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "국립중앙박물관 — 선사시대부터 조선까지 국가 대표 유물",
            "en": "National Museum of Korea — artefacts from prehistory to Joseon"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "동대문디자인플라자(DDP) — 자하 하디드의 곡면 건축과 야경",
            "en": "Dongdaemun Design Plaza — Zaha Hadid’s curved landmark at night"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 7,
      "title": {
        "ko": "서울 → 부산 (KTX)",
        "en": "Seoul → Busan by KTX"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "07:40",
          "text": {
            "ko": "호텔 1층 가이드 미팅 · KTX로 부산 이동 (약 2시간 50분)",
            "en": "07:40 meet in the lobby and take the KTX (about 2 h 50 min)"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "자갈치시장 — 부산 대표 수산시장, 제철 해산물",
            "en": "Jagalchi market — Busan’s seafood market"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "감천문화마을 — 계단식 집들이 만든 “부산의 마추픽추”",
            "en": "Gamcheon culture village — Busan’s hillside “Machu Picchu”"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "오륙도 스카이워크 — 유리 바닥 전망대",
            "en": "Oryukdo skywalk — the glass-floor deck"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "해동용궁사 — 바다 위에 선 사찰, 일출 명소",
            "en": "Haedong Yonggungsa — the temple above the sea"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": {
          "ko": "현지식",
          "en": "Local dishes"
        }
      },
      "stay": {
        "name": {
          "ko": "라마다 해운대 (4성) 또는 동급",
          "en": "Ramada Haeundae (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "부산 해운대",
          "en": "Haeundae, Busan"
        }
      },
      "move": ""
    },
    {
      "n": 8,
      "title": {
        "ko": "부산 → 경주 → 서울",
        "en": "Busan → Gyeongju → Seoul"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "08:00",
          "text": {
            "ko": "호텔 조식 · 경주로 이동",
            "en": "Breakfast and transfer to Gyeongju"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "불국사 — 유네스코 세계문화유산, 신라 천년의 사찰",
            "en": "Bulguksa — a UNESCO World Heritage temple of Silla"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "월정교 — 통일신라 최대 목조 다리",
            "en": "Woljeonggyo — the largest wooden bridge of Unified Silla"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "첨성대 — 아시아에서 가장 오래된 천문대",
            "en": "Cheomseongdae — the oldest observatory in Asia"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "대릉원 천마총 — 천마도가 나온 신라 왕릉",
            "en": "Daereungwon with Cheonmachong tomb"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "동궁과 월지 — 신라 궁궐터와 야경",
            "en": "Donggung palace and Wolji pond at night"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": {
          "ko": "현지식",
          "en": "Local dishes"
        }
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 9,
      "title": {
        "ko": "서울 → 인천 출국",
        "en": "Seoul → Incheon departure"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "호텔 조식 · 체크아웃 · 가이드 미팅 후 공항 이동 · 출국 수속",
            "en": "Breakfast, check-out, transfer to the airport for departure"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": null,
      "move": ""
    }
  ],
  "hotels": [
    {
      "name": {
        "ko": "이비스 스타일 강남 (3성) 또는 동급",
        "en": "Ibis Styles Gangnam (3-star) or similar"
      },
      "grade": "3",
      "area": {
        "ko": "서울 강남",
        "en": "Gangnam, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "이비스 스타일 용산 (4성) 또는 동급",
        "en": "Ibis Styles Yongsan (4-star) or similar"
      },
      "grade": "4",
      "area": {
        "ko": "서울 용산",
        "en": "Yongsan, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "노보텔 앰배서더 동대문 (5성) 또는 동급",
        "en": "Novotel Ambassador Dongdaemun (5-star) or similar"
      },
      "grade": "5",
      "area": {
        "ko": "서울 동대문",
        "en": "Dongdaemun, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "한화 리조트 설악 (4성) 또는 동급",
        "en": "Hanwha Resort Seorak (4-star) or similar"
      },
      "grade": "4",
      "area": {
        "ko": "강원 설악",
        "en": "Seorak, Gangwon"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "양양·속초 4성 호텔 또는 동급",
        "en": "4-star hotel in Yangyang or Sokcho"
      },
      "grade": "4",
      "area": {
        "ko": "강원 동해안",
        "en": "East coast, Gangwon"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "라마다 해운대 (4성) 또는 동급",
        "en": "Ramada Haeundae (4-star) or similar"
      },
      "grade": "4",
      "area": {
        "ko": "부산 해운대",
        "en": "Haeundae, Busan"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    }
  ],
  "meals": {
    "special": []
  }
},
  /* MTA-RU-AUTUMN7 */
  "MTA-RU-AUTUMN7": {
  "hotelGrade": {
    "ko": "4성",
    "en": "4-star"
  },
  "points": [
    {
      "ko": "설악산 단풍 · 하조리 산촌마을",
      "en": "Seorak foliage and Hajori village"
    },
    {
      "ko": "강릉 BTS 정류장 · 아르떼뮤지엄",
      "en": "BTS bus stop and Arte Museum"
    },
    {
      "ko": "남이섬 · 아침고요수목원 · 서울스카이",
      "en": "Nami, Garden of Morning Calm, Seoul Sky"
    },
    {
      "ko": "김치 클래스 · 한방 족욕",
      "en": "Kimchi class and herbal foot bath"
    },
    {
      "ko": "3성·4성·5성 호텔 선택",
      "en": "3-, 4- or 5-star hotels"
    }
  ],
  "days": [
    {
      "n": 1,
      "title": {
        "ko": "인천 → 서울",
        "en": "Incheon → Seoul"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "인천국제공항 도착 · 가이드 미팅(수하물 벨트 앞 게이트, 명패 수령) · 호텔 이동",
            "en": "Arrive Incheon, meet the guide at the gate past baggage claim (name board) and transfer to the hotel"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "호텔 체크인 (15:00 이후) · 휴식",
            "en": "Hotel check-in from 15:00 and rest"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "난타 공연 — 주방기구를 악기로 쓰는 비언어 넌버벌 공연(선택)",
            "en": "Nanta show — a nonverbal kitchen-percussion performance (optional)"
          }
        }
      ],
      "meals": {
        "b": "",
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 2,
      "title": {
        "ko": "서울 — 청와대 사랑채·경복궁·북촌·인사동·명동",
        "en": "Seoul — Sarangchae, Gyeongbokgung, Bukchon, Insadong, Myeongdong"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "청와대 사랑채 — 역대 대통령과 한국 현대사 전시",
            "en": "Cheong Wa Dae Sarangchae"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "광화문 광장 — 대한민국의 심장, 세종대왕·이순신 장군 동상",
            "en": "Gwanghwamun Square — statues of King Sejong and Admiral Yi"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "경복궁 — 5대 궁궐 중 가장 큰 궁, 수문장 교대식과 한복 촬영",
            "en": "Gyeongbokgung — the largest of the five palaces, guard-changing ceremony and hanbok photos"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "북촌한옥마을 — 기와집 골목과 서울 전망",
            "en": "Bukchon hanok village — tiled-roof lanes and city views"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "인사동 — 70여 고미술·공예 상점과 기념품 거리",
            "en": "Insadong — some 70 antique and craft shops"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "명동 쇼핑거리 — 의류·화장품·길거리 음식",
            "en": "Myeongdong — fashion, cosmetics and street food"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 3,
      "title": {
        "ko": "서울 → 설악",
        "en": "Seoul → Seorak"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "08:00",
          "text": {
            "ko": "호텔 조식 · 체크아웃 · 강원도로 이동",
            "en": "Breakfast, check out and drive to Gangwon"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "하조리 산촌마을 — 가마솥밥 짓기와 산촌 문화 체험",
            "en": "Hajori mountain village — iron-pot rice cooking"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "설악산 국립공원 (케이블카 포함) — 흔들바위·신흥사",
            "en": "Seorak national park with cable car — Heundeulbawi and Sinheungsa"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "속초 호텔 체크인 · 석식",
            "en": "Sokcho hotel and dinner"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": {
          "ko": "현지식",
          "en": "Local dishes"
        }
      },
      "stay": {
        "name": {
          "ko": "한화 리조트 설악 (4성) 또는 동급",
          "en": "Hanwha Resort Seorak (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "강원 설악",
          "en": "Seorak, Gangwon"
        }
      },
      "move": ""
    },
    {
      "n": 4,
      "title": {
        "ko": "설악 → 강릉",
        "en": "Seorak → Gangneung"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "BTS 버스정류장 (주문진 향호해변) — 「Spring Day」 뮤직비디오 촬영지",
            "en": "BTS bus stop at Jumunjin — the “Spring Day” video location"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "강릉 아르떼뮤지엄 — 몰입형 미디어아트 전시",
            "en": "Arte Museum Gangneung — immersive media art"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "온천·스파 — 야외 탕과 사우나로 피로 회복",
            "en": "Hot-spring spa with outdoor pools and sauna"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "전통시장 — 광장시장의 빈대떡·마약김밥·육회",
            "en": "Gwangjang market — bindaetteok, gimbap and raw beef"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": {
          "ko": "현지식",
          "en": "Local dishes"
        }
      },
      "stay": {
        "name": {
          "ko": "양양·속초 4성 호텔 또는 동급",
          "en": "4-star hotel in Yangyang or Sokcho"
        },
        "grade": "4",
        "area": {
          "ko": "강원 동해안",
          "en": "East coast, Gangwon"
        }
      },
      "move": ""
    },
    {
      "n": 5,
      "title": {
        "ko": "강릉 → 서울 — 남이섬·아침고요·서울스카이",
        "en": "Gangneung → Seoul — Nami, Garden, Seoul Sky"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "08:00",
          "text": {
            "ko": "호텔 조식 · 체크아웃 · 춘천으로 이동",
            "en": "Breakfast, check out and drive to Chuncheon"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "남이섬 — 메타세쿼이아 길, 자전거와 유람선",
            "en": "Nami Island — metasequoia lane, bikes and ferry"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "아침고요수목원 — 사계절 정원과 전망",
            "en": "The Garden of Morning Calm — seasonal gardens"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "서울스카이 전망대 — 롯데월드타워 117~123층, 서울 전경",
            "en": "Seoul Sky — floors 117–123 of Lotte World Tower"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 6,
      "title": {
        "ko": "서울 — 김치·한의학센터·국립박물관·DDP",
        "en": "Seoul — kimchi, foot bath, museum, DDP"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "김치 만들기 클래스 — 직접 담가보는 한국의 맛(선택)",
            "en": "Kimchi-making class (optional)"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "전통한의학센터 — 약초 족욕과 한방 체험",
            "en": "Traditional medicine centre — herbal foot bath"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "국립중앙박물관 — 선사시대부터 조선까지 국가 대표 유물",
            "en": "National Museum of Korea — artefacts from prehistory to Joseon"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "동대문디자인플라자(DDP) — 자하 하디드의 곡면 건축과 야경",
            "en": "Dongdaemun Design Plaza — Zaha Hadid’s curved landmark at night"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 7,
      "title": {
        "ko": "서울 → 인천 출국",
        "en": "Seoul → Incheon departure"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "호텔 조식 · 체크아웃 · 가이드 미팅 후 공항 이동 · 출국 수속",
            "en": "Breakfast, check-out, transfer to the airport for departure"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": null,
      "move": ""
    }
  ],
  "hotels": [
    {
      "name": {
        "ko": "이비스 스타일 강남 (3성) 또는 동급",
        "en": "Ibis Styles Gangnam (3-star) or similar"
      },
      "grade": "3",
      "area": {
        "ko": "서울 강남",
        "en": "Gangnam, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "이비스 스타일 용산 (4성) 또는 동급",
        "en": "Ibis Styles Yongsan (4-star) or similar"
      },
      "grade": "4",
      "area": {
        "ko": "서울 용산",
        "en": "Yongsan, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "노보텔 앰배서더 동대문 (5성) 또는 동급",
        "en": "Novotel Ambassador Dongdaemun (5-star) or similar"
      },
      "grade": "5",
      "area": {
        "ko": "서울 동대문",
        "en": "Dongdaemun, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "한화 리조트 설악 (4성) 또는 동급",
        "en": "Hanwha Resort Seorak (4-star) or similar"
      },
      "grade": "4",
      "area": {
        "ko": "강원 설악",
        "en": "Seorak, Gangwon"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "양양·속초 4성 호텔 또는 동급",
        "en": "4-star hotel in Yangyang or Sokcho"
      },
      "grade": "4",
      "area": {
        "ko": "강원 동해안",
        "en": "East coast, Gangwon"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    }
  ],
  "meals": {
    "special": []
  }
},
  /* MTA-RU-VAC7 */
  "MTA-RU-VAC7": {
  "hotelGrade": {
    "ko": "4성",
    "en": "4-star"
  },
  "points": [
    {
      "ko": "고려대 캠퍼스 · 현대 모터스튜디오",
      "en": "Korea University and Hyundai Motorstudio"
    },
    {
      "ko": "에버랜드 하루",
      "en": "A full day at Everland"
    },
    {
      "ko": "서울스카이 · 롯데월드 아쿠아리움",
      "en": "Seoul Sky and Lotte World Aquarium"
    },
    {
      "ko": "태권도·택견 클래스",
      "en": "Taekwondo or taekkyeon class"
    },
    {
      "ko": "국립중앙박물관 · 홍대",
      "en": "National Museum and Hongdae"
    }
  ],
  "days": [
    {
      "n": 1,
      "title": {
        "ko": "인천 → 서울",
        "en": "Incheon → Seoul"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "인천국제공항 도착 · 가이드 미팅(수하물 벨트 앞 게이트, 명패 수령) · 호텔 이동",
            "en": "Arrive Incheon, meet the guide at the gate past baggage claim (name board) and transfer to the hotel"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "호텔 체크인 (15:00 이후) · 휴식",
            "en": "Hotel check-in from 15:00 and rest"
          }
        }
      ],
      "meals": {
        "b": "",
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 2,
      "title": {
        "ko": "서울 — 사랑채·경복궁·인사동·명동",
        "en": "Seoul — Sarangchae, Gyeongbokgung, Insadong, Myeongdong"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "청와대 사랑채 — 역대 대통령 전시",
            "en": "Cheong Wa Dae Sarangchae"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "광화문 광장 — 대한민국의 심장, 세종대왕·이순신 장군 동상",
            "en": "Gwanghwamun Square — statues of King Sejong and Admiral Yi"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "경복궁 — 5대 궁궐 중 가장 큰 궁, 수문장 교대식과 한복 촬영",
            "en": "Gyeongbokgung — the largest of the five palaces, guard-changing ceremony and hanbok photos"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "인사동 — 70여 고미술·공예 상점과 기념품 거리",
            "en": "Insadong — some 70 antique and craft shops"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "명동 쇼핑거리 — 의류·화장품·길거리 음식",
            "en": "Myeongdong — fashion, cosmetics and street food"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "캘리그라피 클래스 — 에코백·머그·도장·부채 만들기(선택)",
            "en": "Calligraphy class on an eco bag, mug, seal or fan (optional)"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "난타 공연 — 주방기구를 악기로 쓰는 비언어 넌버벌 공연(선택)",
            "en": "Nanta show — a nonverbal kitchen-percussion performance (optional)"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 3,
      "title": {
        "ko": "고려대 캠퍼스 · 고양",
        "en": "Korea University and Goyang"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "고려대학교 캠퍼스 (또는 다른 대학 캠퍼스) — 한국 명문대 견학",
            "en": "Korea University campus — a look at a top Korean university"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "현대 모터스튜디오 고양 — 미래 자동차와 디자인 전시",
            "en": "Hyundai Motorstudio Goyang — future cars and design"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 4,
      "title": {
        "ko": "에버랜드",
        "en": "Everland"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "에버랜드 — T-Express 등 40여 기구와 파크 (자유이용)",
            "en": "Everland — T-Express and 40 rides, day pass"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 5,
      "title": {
        "ko": "서울 — 서울스카이·강남·COEX",
        "en": "Seoul — Seoul Sky, Gangnam, COEX"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "서울스카이 전망대 — 롯데월드타워 117~123층, 서울 전경",
            "en": "Seoul Sky — floors 117–123 of Lotte World Tower"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "강남 K-스타로드 — K-팝 기획사와 아이돌 곰돌이 조형물",
            "en": "Gangnam K-Star Road — agency neighbourhood and idol bear statues"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "강남스타일 조형물 — COEX 앞 금색 손 조형물",
            "en": "The Gangnam Style monument by COEX"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "롯데월드 아쿠아리움 — 650종 5만5천 마리 해양생물",
            "en": "Lotte World Aquarium — 55,000 creatures of 650 species"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "COEX — 별마당 도서관과 K-팝 굿즈숍",
            "en": "COEX — Starfield Library and K-pop goods"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 6,
      "title": {
        "ko": "서울 — 국립박물관·태권도·홍대",
        "en": "Seoul — National Museum, taekwondo, Hongdae"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "국립중앙박물관 — 선사시대부터 조선까지 국가 대표 유물",
            "en": "National Museum of Korea — artefacts from prehistory to Joseon"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "태권도·택견 클래스 — 한국 전통 무예 체험",
            "en": "Taekwondo or taekkyeon class"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "트릭아이 뮤지엄 — 3D 착시 체험관",
            "en": "Trick Eye Museum — 3D illusion gallery"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "홍대 — 인디 음악과 거리 공연의 젊은 거리",
            "en": "Hongdae — indie music and busking streets"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 7,
      "title": {
        "ko": "서울 → 인천 출국",
        "en": "Seoul → Incheon departure"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "호텔 조식 · 체크아웃 · 가이드 미팅 후 공항 이동 · 출국 수속",
            "en": "Breakfast, check-out, transfer to the airport for departure"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": null,
      "move": ""
    }
  ],
  "hotels": [
    {
      "name": {
        "ko": "이비스 스타일 강남 (3성) 또는 동급",
        "en": "Ibis Styles Gangnam (3-star) or similar"
      },
      "grade": "3",
      "area": {
        "ko": "서울 강남",
        "en": "Gangnam, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "이비스 스타일 용산 (4성) 또는 동급",
        "en": "Ibis Styles Yongsan (4-star) or similar"
      },
      "grade": "4",
      "area": {
        "ko": "서울 용산",
        "en": "Yongsan, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "노보텔 앰배서더 동대문 (5성) 또는 동급",
        "en": "Novotel Ambassador Dongdaemun (5-star) or similar"
      },
      "grade": "5",
      "area": {
        "ko": "서울 동대문",
        "en": "Dongdaemun, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    }
  ],
  "meals": {
    "special": []
  }
},
  /* MTA-RU-SBG6 */
  "MTA-RU-SBG6": {
  "hotelGrade": {
    "ko": "4성",
    "en": "4-star"
  },
  "points": [
    {
      "ko": "경복궁 한복 · 떡볶이 체험",
      "en": "Gyeongbokgung in hanbok and a tteokbokki class"
    },
    {
      "ko": "서울스카이 · 남이섬",
      "en": "Seoul Sky and Nami Island"
    },
    {
      "ko": "KTX 부산 · 경주",
      "en": "KTX to Busan and Gyeongju"
    },
    {
      "ko": "감천문화마을 · 해동용궁사",
      "en": "Gamcheon village and Haedong Yonggungsa"
    },
    {
      "ko": "3성·4성·5성 호텔 선택",
      "en": "3-, 4- or 5-star hotels"
    }
  ],
  "days": [
    {
      "n": 1,
      "title": {
        "ko": "인천 → 서울",
        "en": "Incheon → Seoul"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "인천국제공항 도착 · 가이드 미팅(수하물 벨트 앞 게이트, 명패 수령) · 호텔 이동",
            "en": "Arrive Incheon, meet the guide at the gate past baggage claim (name board) and transfer to the hotel"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "호텔 체크인 (15:00 이후) · 휴식",
            "en": "Hotel check-in from 15:00 and rest"
          }
        }
      ],
      "meals": {
        "b": "",
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 2,
      "title": {
        "ko": "서울 — 광화문·경복궁·북촌·인사동·명동",
        "en": "Seoul — Gwanghwamun, Gyeongbokgung, Bukchon, Insadong, Myeongdong"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "광화문 광장 — 대한민국의 심장, 세종대왕·이순신 장군 동상",
            "en": "Gwanghwamun Square — statues of King Sejong and Admiral Yi"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "경복궁 — 5대 궁궐 중 가장 큰 궁, 수문장 교대식과 한복 촬영",
            "en": "Gyeongbokgung — the largest of the five palaces, guard-changing ceremony and hanbok photos"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "떡볶이 만들기 체험 — 한국 분식 직접 만들기",
            "en": "Tteokbokki cooking class"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "북촌한옥마을 — 기와집 골목과 서울 전망",
            "en": "Bukchon hanok village — tiled-roof lanes and city views"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "인사동 — 70여 고미술·공예 상점과 기념품 거리",
            "en": "Insadong — some 70 antique and craft shops"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "명동 쇼핑거리 — 의류·화장품·길거리 음식",
            "en": "Myeongdong — fashion, cosmetics and street food"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "난타 공연 — 주방기구를 악기로 쓰는 비언어 넌버벌 공연(선택)",
            "en": "Nanta show — a nonverbal kitchen-percussion performance (optional)"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 3,
      "title": {
        "ko": "서울 — 서울스카이·남이섬·아침고요",
        "en": "Seoul — Seoul Sky, Nami Island, Garden of Morning Calm"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "서울스카이 전망대 — 롯데월드타워 117~123층, 서울 전경",
            "en": "Seoul Sky — floors 117–123 of Lotte World Tower"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "남이섬 — 메타세쿼이아 길, 자전거와 유람선",
            "en": "Nami Island — metasequoia lane, bikes and ferry"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "아침고요수목원 — 사계절 정원과 전망",
            "en": "The Garden of Morning Calm — seasonal gardens"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 4,
      "title": {
        "ko": "서울 → 부산 (KTX)",
        "en": "Seoul → Busan by KTX"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "07:40",
          "text": {
            "ko": "호텔 1층 가이드 미팅 · KTX로 부산 이동 (약 2시간 50분)",
            "en": "07:40 meet in the lobby and take the KTX (about 2 h 50 min)"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "자갈치시장 — 부산 대표 수산시장, 제철 해산물",
            "en": "Jagalchi market — Busan’s seafood market"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "감천문화마을 — 계단식 집들이 만든 “부산의 마추픽추”",
            "en": "Gamcheon culture village — Busan’s hillside “Machu Picchu”"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "송도 케이블카 — 부산 바다 위를 지나는 해상 케이블카",
            "en": "Songdo cable car — over the sea in Busan"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "오륙도 스카이워크 — 유리 바닥 전망대",
            "en": "Oryukdo skywalk — the glass-floor deck"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "해동용궁사 — 바다 위에 선 사찰, 일출 명소",
            "en": "Haedong Yonggungsa — the temple above the sea"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": {
          "ko": "현지식",
          "en": "Local dishes"
        }
      },
      "stay": {
        "name": {
          "ko": "라마다 해운대 (4성) 또는 동급",
          "en": "Ramada Haeundae (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "부산 해운대",
          "en": "Haeundae, Busan"
        }
      },
      "move": ""
    },
    {
      "n": 5,
      "title": {
        "ko": "부산 → 경주 → 서울",
        "en": "Busan → Gyeongju → Seoul"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "08:00",
          "text": {
            "ko": "호텔 조식 · 경주로 이동",
            "en": "Breakfast and transfer to Gyeongju"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "불국사 — 유네스코 세계문화유산, 신라 천년의 사찰",
            "en": "Bulguksa — a UNESCO World Heritage temple of Silla"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "월정교 — 통일신라 최대 목조 다리",
            "en": "Woljeonggyo — the largest wooden bridge of Unified Silla"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "첨성대 — 아시아에서 가장 오래된 천문대",
            "en": "Cheomseongdae — the oldest observatory in Asia"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "대릉원 천마총 — 천마도가 나온 신라 왕릉",
            "en": "Daereungwon with Cheonmachong tomb"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "동궁과 월지 — 신라 궁궐터와 야경",
            "en": "Donggung palace and Wolji pond at night"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "황리단길 — 한옥 카페와 공예 상점 거리",
            "en": "Hwangnidan-gil — hanok cafés and craft shops"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": {
          "ko": "현지식",
          "en": "Local dishes"
        }
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 6,
      "title": {
        "ko": "서울 → 인천 출국",
        "en": "Seoul → Incheon departure"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "호텔 조식 · 체크아웃 · 가이드 미팅 후 공항 이동 · 출국 수속",
            "en": "Breakfast, check-out, transfer to the airport for departure"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": null,
      "move": ""
    }
  ],
  "hotels": [
    {
      "name": {
        "ko": "이비스 스타일 강남 (3성) 또는 동급",
        "en": "Ibis Styles Gangnam (3-star) or similar"
      },
      "grade": "3",
      "area": {
        "ko": "서울 강남",
        "en": "Gangnam, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "이비스 스타일 용산 (4성) 또는 동급",
        "en": "Ibis Styles Yongsan (4-star) or similar"
      },
      "grade": "4",
      "area": {
        "ko": "서울 용산",
        "en": "Yongsan, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "노보텔 앰배서더 동대문 (5성) 또는 동급",
        "en": "Novotel Ambassador Dongdaemun (5-star) or similar"
      },
      "grade": "5",
      "area": {
        "ko": "서울 동대문",
        "en": "Dongdaemun, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "한화 호텔 해운대 (3성) 또는 동급",
        "en": "Hanwha Haeundae (3-star) or similar"
      },
      "grade": "3",
      "area": {
        "ko": "부산 해운대",
        "en": "Haeundae, Busan"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "라마다 해운대 (4성) 또는 동급",
        "en": "Ramada Haeundae (4-star) or similar"
      },
      "grade": "4",
      "area": {
        "ko": "부산 해운대",
        "en": "Haeundae, Busan"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "윈덤 그랜드 송도 (5성) 또는 동급",
        "en": "Wyndham Grand Songdo (5-star) or similar"
      },
      "grade": "5",
      "area": {
        "ko": "부산 송도",
        "en": "Songdo, Busan"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    }
  ],
  "meals": {
    "special": []
  }
},
  /* MTA-RU-SBG7 */
  "MTA-RU-SBG7": {
  "hotelGrade": {
    "ko": "4성",
    "en": "4-star"
  },
  "points": [
    {
      "ko": "경복궁 한복 · 떡볶이 체험",
      "en": "Gyeongbokgung in hanbok and a tteokbokki class"
    },
    {
      "ko": "서울스카이 · 남이섬",
      "en": "Seoul Sky and Nami Island"
    },
    {
      "ko": "KTX 부산 · 경주",
      "en": "KTX to Busan and Gyeongju"
    },
    {
      "ko": "감천문화마을 · 해동용궁사",
      "en": "Gamcheon village and Haedong Yonggungsa"
    },
    {
      "ko": "3성·4성·5성 호텔 선택",
      "en": "3-, 4- or 5-star hotels"
    }
  ],
  "days": [
    {
      "n": 1,
      "title": {
        "ko": "인천 → 서울",
        "en": "Incheon → Seoul"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "인천국제공항 도착 · 가이드 미팅(수하물 벨트 앞 게이트, 명패 수령) · 호텔 이동",
            "en": "Arrive Incheon, meet the guide at the gate past baggage claim (name board) and transfer to the hotel"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "호텔 체크인 (15:00 이후) · 휴식",
            "en": "Hotel check-in from 15:00 and rest"
          }
        }
      ],
      "meals": {
        "b": "",
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 2,
      "title": {
        "ko": "서울 — 광화문·경복궁·북촌·인사동·명동",
        "en": "Seoul — Gwanghwamun, Gyeongbokgung, Bukchon, Insadong, Myeongdong"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "광화문 광장 — 대한민국의 심장, 세종대왕·이순신 장군 동상",
            "en": "Gwanghwamun Square — statues of King Sejong and Admiral Yi"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "경복궁 — 5대 궁궐 중 가장 큰 궁, 수문장 교대식과 한복 촬영",
            "en": "Gyeongbokgung — the largest of the five palaces, guard-changing ceremony and hanbok photos"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "떡볶이 만들기 체험 — 한국 분식 직접 만들기",
            "en": "Tteokbokki cooking class"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "북촌한옥마을 — 기와집 골목과 서울 전망",
            "en": "Bukchon hanok village — tiled-roof lanes and city views"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "인사동 — 70여 고미술·공예 상점과 기념품 거리",
            "en": "Insadong — some 70 antique and craft shops"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "명동 쇼핑거리 — 의류·화장품·길거리 음식",
            "en": "Myeongdong — fashion, cosmetics and street food"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "난타 공연 — 주방기구를 악기로 쓰는 비언어 넌버벌 공연(선택)",
            "en": "Nanta show — a nonverbal kitchen-percussion performance (optional)"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 3,
      "title": {
        "ko": "서울 — 서울스카이·남이섬·아침고요",
        "en": "Seoul — Seoul Sky, Nami Island, Garden of Morning Calm"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "서울스카이 전망대 — 롯데월드타워 117~123층, 서울 전경",
            "en": "Seoul Sky — floors 117–123 of Lotte World Tower"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "남이섬 — 메타세쿼이아 길, 자전거와 유람선",
            "en": "Nami Island — metasequoia lane, bikes and ferry"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "아침고요수목원 — 사계절 정원과 전망",
            "en": "The Garden of Morning Calm — seasonal gardens"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 4,
      "title": {
        "ko": "서울 → 부산 (KTX)",
        "en": "Seoul → Busan by KTX"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "07:40",
          "text": {
            "ko": "호텔 1층 가이드 미팅 · KTX로 부산 이동 (약 2시간 50분)",
            "en": "07:40 meet in the lobby and take the KTX (about 2 h 50 min)"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "자갈치시장 — 부산 대표 수산시장, 제철 해산물",
            "en": "Jagalchi market — Busan’s seafood market"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "감천문화마을 — 계단식 집들이 만든 “부산의 마추픽추”",
            "en": "Gamcheon culture village — Busan’s hillside “Machu Picchu”"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "송도 케이블카 — 부산 바다 위를 지나는 해상 케이블카",
            "en": "Songdo cable car — over the sea in Busan"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "오륙도 스카이워크 — 유리 바닥 전망대",
            "en": "Oryukdo skywalk — the glass-floor deck"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "해동용궁사 — 바다 위에 선 사찰, 일출 명소",
            "en": "Haedong Yonggungsa — the temple above the sea"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": {
          "ko": "현지식",
          "en": "Local dishes"
        }
      },
      "stay": {
        "name": {
          "ko": "라마다 해운대 (4성) 또는 동급",
          "en": "Ramada Haeundae (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "부산 해운대",
          "en": "Haeundae, Busan"
        }
      },
      "move": ""
    },
    {
      "n": 5,
      "title": {
        "ko": "부산 → 경주 → 서울",
        "en": "Busan → Gyeongju → Seoul"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "08:00",
          "text": {
            "ko": "호텔 조식 · 경주로 이동",
            "en": "Breakfast and transfer to Gyeongju"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "불국사 — 유네스코 세계문화유산, 신라 천년의 사찰",
            "en": "Bulguksa — a UNESCO World Heritage temple of Silla"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "월정교 — 통일신라 최대 목조 다리",
            "en": "Woljeonggyo — the largest wooden bridge of Unified Silla"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "첨성대 — 아시아에서 가장 오래된 천문대",
            "en": "Cheomseongdae — the oldest observatory in Asia"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "대릉원 천마총 — 천마도가 나온 신라 왕릉",
            "en": "Daereungwon with Cheonmachong tomb"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "동궁과 월지 — 신라 궁궐터와 야경",
            "en": "Donggung palace and Wolji pond at night"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "황리단길 — 한옥 카페와 공예 상점 거리",
            "en": "Hwangnidan-gil — hanok cafés and craft shops"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": {
          "ko": "현지식",
          "en": "Local dishes"
        }
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 6,
      "title": {
        "ko": "용인 민속촌 · 기흥 아울렛",
        "en": "Korean Folk Village and Gicheon outlet"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "용인 한국민속촌 — 조선시대 마을과 전통 공연",
            "en": "Korean Folk Village in Yongin — a Joseon village"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "기흥 프리미엄 아울렛 — 100여 브랜드 할인 쇼핑",
            "en": "Gicheon Premium Outlet — over 100 brands"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 7,
      "title": {
        "ko": "서울 → 인천 출국",
        "en": "Seoul → Incheon departure"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "호텔 조식 · 체크아웃 · 가이드 미팅 후 공항 이동 · 출국 수속",
            "en": "Breakfast, check-out, transfer to the airport for departure"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": null,
      "move": ""
    }
  ],
  "hotels": [
    {
      "name": {
        "ko": "이비스 스타일 강남 (3성) 또는 동급",
        "en": "Ibis Styles Gangnam (3-star) or similar"
      },
      "grade": "3",
      "area": {
        "ko": "서울 강남",
        "en": "Gangnam, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "이비스 스타일 용산 (4성) 또는 동급",
        "en": "Ibis Styles Yongsan (4-star) or similar"
      },
      "grade": "4",
      "area": {
        "ko": "서울 용산",
        "en": "Yongsan, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "노보텔 앰배서더 동대문 (5성) 또는 동급",
        "en": "Novotel Ambassador Dongdaemun (5-star) or similar"
      },
      "grade": "5",
      "area": {
        "ko": "서울 동대문",
        "en": "Dongdaemun, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "한화 호텔 해운대 (3성) 또는 동급",
        "en": "Hanwha Haeundae (3-star) or similar"
      },
      "grade": "3",
      "area": {
        "ko": "부산 해운대",
        "en": "Haeundae, Busan"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "라마다 해운대 (4성) 또는 동급",
        "en": "Ramada Haeundae (4-star) or similar"
      },
      "grade": "4",
      "area": {
        "ko": "부산 해운대",
        "en": "Haeundae, Busan"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "윈덤 그랜드 송도 (5성) 또는 동급",
        "en": "Wyndham Grand Songdo (5-star) or similar"
      },
      "grade": "5",
      "area": {
        "ko": "부산 송도",
        "en": "Songdo, Busan"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    }
  ],
  "meals": {
    "special": []
  }
},
  /* MTA-RU-SBG7CNY */
  "MTA-RU-SBG7CNY": {
  "hotelGrade": {
    "ko": "4성",
    "en": "4-star"
  },
  "points": [
    {
      "ko": "경복궁 한복 · 떡볶이 체험",
      "en": "Gyeongbokgung in hanbok and a tteokbokki class"
    },
    {
      "ko": "서울스카이 · 남이섬",
      "en": "Seoul Sky and Nami Island"
    },
    {
      "ko": "KTX 부산 · 경주",
      "en": "KTX to Busan and Gyeongju"
    },
    {
      "ko": "감천문화마을 · 해동용궁사",
      "en": "Gamcheon village and Haedong Yonggungsa"
    },
    {
      "ko": "3성·4성·5성 호텔 선택",
      "en": "3-, 4- or 5-star hotels"
    }
  ],
  "days": [
    {
      "n": 1,
      "title": {
        "ko": "인천 → 서울",
        "en": "Incheon → Seoul"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "인천국제공항 도착 · 가이드 미팅(수하물 벨트 앞 게이트, 명패 수령) · 호텔 이동",
            "en": "Arrive Incheon, meet the guide at the gate past baggage claim (name board) and transfer to the hotel"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "호텔 체크인 (15:00 이후) · 휴식",
            "en": "Hotel check-in from 15:00 and rest"
          }
        }
      ],
      "meals": {
        "b": "",
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 2,
      "title": {
        "ko": "서울 — 광화문·경복궁·북촌·인사동·명동",
        "en": "Seoul — Gwanghwamun, Gyeongbokgung, Bukchon, Insadong, Myeongdong"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "광화문 광장 — 대한민국의 심장, 세종대왕·이순신 장군 동상",
            "en": "Gwanghwamun Square — statues of King Sejong and Admiral Yi"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "경복궁 — 5대 궁궐 중 가장 큰 궁, 수문장 교대식과 한복 촬영",
            "en": "Gyeongbokgung — the largest of the five palaces, guard-changing ceremony and hanbok photos"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "떡볶이 만들기 체험 — 한국 분식 직접 만들기",
            "en": "Tteokbokki cooking class"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "북촌한옥마을 — 기와집 골목과 서울 전망",
            "en": "Bukchon hanok village — tiled-roof lanes and city views"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "인사동 — 70여 고미술·공예 상점과 기념품 거리",
            "en": "Insadong — some 70 antique and craft shops"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "명동 쇼핑거리 — 의류·화장품·길거리 음식",
            "en": "Myeongdong — fashion, cosmetics and street food"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "난타 공연 — 주방기구를 악기로 쓰는 비언어 넌버벌 공연(선택)",
            "en": "Nanta show — a nonverbal kitchen-percussion performance (optional)"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 3,
      "title": {
        "ko": "서울 — 서울스카이·남이섬·아침고요",
        "en": "Seoul — Seoul Sky, Nami Island, Garden of Morning Calm"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "서울스카이 전망대 — 롯데월드타워 117~123층, 서울 전경",
            "en": "Seoul Sky — floors 117–123 of Lotte World Tower"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "남이섬 — 메타세쿼이아 길, 자전거와 유람선",
            "en": "Nami Island — metasequoia lane, bikes and ferry"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "아침고요수목원 — 사계절 정원과 전망",
            "en": "The Garden of Morning Calm — seasonal gardens"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 4,
      "title": {
        "ko": "서울 → 부산 (KTX)",
        "en": "Seoul → Busan by KTX"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "07:40",
          "text": {
            "ko": "호텔 1층 가이드 미팅 · KTX로 부산 이동 (약 2시간 50분)",
            "en": "07:40 meet in the lobby and take the KTX (about 2 h 50 min)"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "자갈치시장 — 부산 대표 수산시장, 제철 해산물",
            "en": "Jagalchi market — Busan’s seafood market"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "감천문화마을 — 계단식 집들이 만든 “부산의 마추픽추”",
            "en": "Gamcheon culture village — Busan’s hillside “Machu Picchu”"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "송도 케이블카 — 부산 바다 위를 지나는 해상 케이블카",
            "en": "Songdo cable car — over the sea in Busan"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "오륙도 스카이워크 — 유리 바닥 전망대",
            "en": "Oryukdo skywalk — the glass-floor deck"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "해동용궁사 — 바다 위에 선 사찰, 일출 명소",
            "en": "Haedong Yonggungsa — the temple above the sea"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": {
          "ko": "현지식",
          "en": "Local dishes"
        }
      },
      "stay": {
        "name": {
          "ko": "라마다 해운대 (4성) 또는 동급",
          "en": "Ramada Haeundae (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "부산 해운대",
          "en": "Haeundae, Busan"
        }
      },
      "move": ""
    },
    {
      "n": 5,
      "title": {
        "ko": "부산 → 경주 → 서울",
        "en": "Busan → Gyeongju → Seoul"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "08:00",
          "text": {
            "ko": "호텔 조식 · 경주로 이동",
            "en": "Breakfast and transfer to Gyeongju"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "불국사 — 유네스코 세계문화유산, 신라 천년의 사찰",
            "en": "Bulguksa — a UNESCO World Heritage temple of Silla"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "월정교 — 통일신라 최대 목조 다리",
            "en": "Woljeonggyo — the largest wooden bridge of Unified Silla"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "첨성대 — 아시아에서 가장 오래된 천문대",
            "en": "Cheomseongdae — the oldest observatory in Asia"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "대릉원 천마총 — 천마도가 나온 신라 왕릉",
            "en": "Daereungwon with Cheonmachong tomb"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "동궁과 월지 — 신라 궁궐터와 야경",
            "en": "Donggung palace and Wolji pond at night"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "황리단길 — 한옥 카페와 공예 상점 거리",
            "en": "Hwangnidan-gil — hanok cafés and craft shops"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": {
          "ko": "현지식",
          "en": "Local dishes"
        }
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 6,
      "title": {
        "ko": "용인 민속촌 · 기흥 아울렛",
        "en": "Korean Folk Village and Gicheon outlet"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "용인 한국민속촌 — 조선시대 마을과 전통 공연",
            "en": "Korean Folk Village in Yongin — a Joseon village"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "기흥 프리미엄 아울렛 — 100여 브랜드 할인 쇼핑",
            "en": "Gicheon Premium Outlet — over 100 brands"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 7,
      "title": {
        "ko": "서울 → 인천 출국",
        "en": "Seoul → Incheon departure"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "호텔 조식 · 체크아웃 · 가이드 미팅 후 공항 이동 · 출국 수속",
            "en": "Breakfast, check-out, transfer to the airport for departure"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": null,
      "move": ""
    }
  ],
  "hotels": [
    {
      "name": {
        "ko": "이비스 스타일 강남 (3성) 또는 동급",
        "en": "Ibis Styles Gangnam (3-star) or similar"
      },
      "grade": "3",
      "area": {
        "ko": "서울 강남",
        "en": "Gangnam, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "이비스 스타일 용산 (4성) 또는 동급",
        "en": "Ibis Styles Yongsan (4-star) or similar"
      },
      "grade": "4",
      "area": {
        "ko": "서울 용산",
        "en": "Yongsan, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "노보텔 앰배서더 동대문 (5성) 또는 동급",
        "en": "Novotel Ambassador Dongdaemun (5-star) or similar"
      },
      "grade": "5",
      "area": {
        "ko": "서울 동대문",
        "en": "Dongdaemun, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "한화 호텔 해운대 (3성) 또는 동급",
        "en": "Hanwha Haeundae (3-star) or similar"
      },
      "grade": "3",
      "area": {
        "ko": "부산 해운대",
        "en": "Haeundae, Busan"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "라마다 해운대 (4성) 또는 동급",
        "en": "Ramada Haeundae (4-star) or similar"
      },
      "grade": "4",
      "area": {
        "ko": "부산 해운대",
        "en": "Haeundae, Busan"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "윈덤 그랜드 송도 (5성) 또는 동급",
        "en": "Wyndham Grand Songdo (5-star) or similar"
      },
      "grade": "5",
      "area": {
        "ko": "부산 송도",
        "en": "Songdo, Busan"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    }
  ],
  "meals": {
    "special": []
  }
},
  /* MTA-RU-STD7 */
  "MTA-RU-STD7": {
  "hotelGrade": {
    "ko": "4성",
    "en": "4-star"
  },
  "points": [
    {
      "ko": "광명 동굴 · 수원화성",
      "en": "Gwangmyeong cave and Suwon Hwaseong"
    },
    {
      "ko": "경복궁 · 북촌 · 인사동",
      "en": "Gyeongbokgung, Bukchon and Insadong"
    },
    {
      "ko": "서울스카이 · 남이섬",
      "en": "Seoul Sky and Nami Island"
    },
    {
      "ko": "김치 클래스 · 한방 족욕 · 광장시장",
      "en": "Kimchi class, foot bath and Gwangjang market"
    },
    {
      "ko": "민속촌 · 기흥 아울렛",
      "en": "Folk village and the Gicheon outlet"
    }
  ],
  "days": [
    {
      "n": 1,
      "title": {
        "ko": "인천 → 서울",
        "en": "Incheon → Seoul"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "인천국제공항 도착 · 가이드 미팅(수하물 벨트 앞 게이트, 명패 수령) · 호텔 이동",
            "en": "Arrive Incheon, meet the guide at the gate past baggage claim (name board) and transfer to the hotel"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "호텔 체크인 (15:00 이후) · 휴식",
            "en": "Hotel check-in from 15:00 and rest"
          }
        }
      ],
      "meals": {
        "b": "",
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 2,
      "title": {
        "ko": "서울 — 광화문·경복궁·북촌·인사동·명동",
        "en": "Seoul — Gwanghwamun, Gyeongbokgung, Bukchon, Insadong, Myeongdong"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "광화문 광장 — 대한민국의 심장, 세종대왕·이순신 장군 동상",
            "en": "Gwanghwamun Square — statues of King Sejong and Admiral Yi"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "경복궁 — 5대 궁궐 중 가장 큰 궁, 수문장 교대식과 한복 촬영",
            "en": "Gyeongbokgung — the largest of the five palaces, guard-changing ceremony and hanbok photos"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "북촌한옥마을 — 기와집 골목과 서울 전망",
            "en": "Bukchon hanok village — tiled-roof lanes and city views"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "인사동 — 70여 고미술·공예 상점과 기념품 거리",
            "en": "Insadong — some 70 antique and craft shops"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "명동 쇼핑거리 — 의류·화장품·길거리 음식",
            "en": "Myeongdong — fashion, cosmetics and street food"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "난타 공연 — 주방기구를 악기로 쓰는 비언어 넌버벌 공연(선택)",
            "en": "Nanta show — a nonverbal kitchen-percussion performance (optional)"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 3,
      "title": {
        "ko": "서울 — 서울스카이·남이섬·아침고요",
        "en": "Seoul — Seoul Sky, Nami, Garden of Morning Calm"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "서울스카이 전망대 — 롯데월드타워 117~123층, 서울 전경",
            "en": "Seoul Sky — floors 117–123 of Lotte World Tower"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "남이섬 — 메타세쿼이아 길, 자전거와 유람선",
            "en": "Nami Island — metasequoia lane, bikes and ferry"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "아침고요수목원 — 사계절 정원과 전망",
            "en": "The Garden of Morning Calm — seasonal gardens"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 4,
      "title": {
        "ko": "광명 동굴 · 수원화성",
        "en": "Gwangmyeong cave and Suwon Hwaseong"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "광명 동굴 — 폐금광을 재단장한 동굴 테마파크, 와인 저장고와 미디어아트",
            "en": "Gwangmyeong cave — a converted gold mine with a wine cellar and media art"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "수원화성 (유네스코) — 화성행궁과 성곽 산책",
            "en": "Suwon Hwaseong (UNESCO) — Hwaseong Haenggung and the walls"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "수원 통닭거리 — 통닭과 닭곰탕",
            "en": "Suwon chicken street — fried chicken and soup"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "수원 통닭",
          "en": "Suwon chicken"
        },
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 5,
      "title": {
        "ko": "서울 — 김치·한의학센터·광장시장",
        "en": "Seoul — kimchi, foot bath and Gwangjang market"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "김치 만들기 클래스 — 직접 담가보는 한국의 맛(선택)",
            "en": "Kimchi-making class (optional)"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "전통한의학센터 — 약초 족욕과 한방 체험",
            "en": "Traditional medicine centre — herbal foot bath"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "전통시장 — 광장시장의 빈대떡·마약김밥·육회",
            "en": "Gwangjang market — bindaetteok, gimbap and raw beef"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 6,
      "title": {
        "ko": "용인 민속촌 · 기흥 아울렛",
        "en": "Korean Folk Village and Gicheon outlet"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "용인 한국민속촌 — 조선시대 마을과 전통 공연",
            "en": "Korean Folk Village in Yongin — a Joseon village"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "기흥 프리미엄 아울렛 — 100여 브랜드 할인 쇼핑",
            "en": "Gicheon Premium Outlet — over 100 brands"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 7,
      "title": {
        "ko": "서울 → 인천 출국",
        "en": "Seoul → Incheon departure"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "호텔 조식 · 체크아웃 · 가이드 미팅 후 공항 이동 · 출국 수속",
            "en": "Breakfast, check-out, transfer to the airport for departure"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": null,
      "move": ""
    }
  ],
  "hotels": [
    {
      "name": {
        "ko": "이비스 스타일 강남 (3성) 또는 동급",
        "en": "Ibis Styles Gangnam (3-star) or similar"
      },
      "grade": "3",
      "area": {
        "ko": "서울 강남",
        "en": "Gangnam, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "이비스 스타일 용산 (4성) 또는 동급",
        "en": "Ibis Styles Yongsan (4-star) or similar"
      },
      "grade": "4",
      "area": {
        "ko": "서울 용산",
        "en": "Yongsan, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "노보텔 앰배서더 동대문 (5성) 또는 동급",
        "en": "Novotel Ambassador Dongdaemun (5-star) or similar"
      },
      "grade": "5",
      "area": {
        "ko": "서울 동대문",
        "en": "Dongdaemun, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    }
  ],
  "meals": {
    "special": []
  }
},
  /* MTA-RU-LT6 */
  "MTA-RU-LT6": {
  "hotelGrade": {
    "ko": "4성",
    "en": "4-star"
  },
  "points": [
    {
      "ko": "경복궁 · 북촌 · 인사동",
      "en": "Gyeongbokgung, Bukchon and Insadong"
    },
    {
      "ko": "서울스카이 · 남이섬 · 아침고요",
      "en": "Seoul Sky, Nami Island and the Garden"
    },
    {
      "ko": "자유 일정으로 여유 있게",
      "en": "Free days at your own pace"
    },
    {
      "ko": "3성·4성·5성 호텔 선택",
      "en": "3-, 4- or 5-star hotels"
    }
  ],
  "days": [
    {
      "n": 1,
      "title": {
        "ko": "인천 → 서울",
        "en": "Incheon → Seoul"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "인천국제공항 도착 · 가이드 미팅(수하물 벨트 앞 게이트, 명패 수령) · 호텔 이동",
            "en": "Arrive Incheon, meet the guide at the gate past baggage claim (name board) and transfer to the hotel"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "호텔 체크인 (15:00 이후) · 휴식",
            "en": "Hotel check-in from 15:00 and rest"
          }
        }
      ],
      "meals": {
        "b": "",
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 2,
      "title": {
        "ko": "서울 — 광화문·경복궁·북촌·인사동·명동",
        "en": "Seoul — Gwanghwamun, Gyeongbokgung, Bukchon, Insadong, Myeongdong"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "광화문 광장 — 대한민국의 심장, 세종대왕·이순신 장군 동상",
            "en": "Gwanghwamun Square — statues of King Sejong and Admiral Yi"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "경복궁 — 5대 궁궐 중 가장 큰 궁, 수문장 교대식과 한복 촬영",
            "en": "Gyeongbokgung — the largest of the five palaces, guard-changing ceremony and hanbok photos"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "북촌한옥마을 — 기와집 골목과 서울 전망",
            "en": "Bukchon hanok village — tiled-roof lanes and city views"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "인사동 — 70여 고미술·공예 상점과 기념품 거리",
            "en": "Insadong — some 70 antique and craft shops"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "명동 쇼핑거리 — 의류·화장품·길거리 음식",
            "en": "Myeongdong — fashion, cosmetics and street food"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "난타 공연 — 주방기구를 악기로 쓰는 비언어 넌버벌 공연(선택)",
            "en": "Nanta show — a nonverbal kitchen-percussion performance (optional)"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 3,
      "title": {
        "ko": "서울 — 서울스카이·남이섬·아침고요",
        "en": "Seoul — Seoul Sky, Nami, Garden"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "서울스카이 전망대 — 롯데월드타워 117~123층, 서울 전경",
            "en": "Seoul Sky — floors 117–123 of Lotte World Tower"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "남이섬 — 메타세쿼이아 길, 자전거와 유람선",
            "en": "Nami Island — metasequoia lane, bikes and ferry"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "아침고요수목원 — 사계절 정원과 전망",
            "en": "The Garden of Morning Calm — seasonal gardens"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 4,
      "title": {
        "ko": "자유 일정",
        "en": "Free day"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "자유 일정 — 호텔에서 휴식 또는 개별 관광",
            "en": "Free day — rest or explore on your own"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 5,
      "title": {
        "ko": "자유 일정",
        "en": "Free day"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "자유 일정 — 호텔에서 휴식 또는 개별 관광",
            "en": "Free day — rest or explore on your own"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 6,
      "title": {
        "ko": "서울 → 인천 출국",
        "en": "Seoul → Incheon departure"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "호텔 조식 · 체크아웃 · 가이드 미팅 후 공항 이동 · 출국 수속",
            "en": "Breakfast, check-out, transfer to the airport for departure"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": null,
      "move": ""
    }
  ],
  "hotels": [
    {
      "name": {
        "ko": "이비스 스타일 강남 (3성) 또는 동급",
        "en": "Ibis Styles Gangnam (3-star) or similar"
      },
      "grade": "3",
      "area": {
        "ko": "서울 강남",
        "en": "Gangnam, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "이비스 스타일 용산 (4성) 또는 동급",
        "en": "Ibis Styles Yongsan (4-star) or similar"
      },
      "grade": "4",
      "area": {
        "ko": "서울 용산",
        "en": "Yongsan, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "노보텔 앰배서더 동대문 (5성) 또는 동급",
        "en": "Novotel Ambassador Dongdaemun (5-star) or similar"
      },
      "grade": "5",
      "area": {
        "ko": "서울 동대문",
        "en": "Dongdaemun, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    }
  ],
  "meals": {
    "special": []
  }
},
  /* MTA-RU-LT7 */
  "MTA-RU-LT7": {
  "hotelGrade": {
    "ko": "4성",
    "en": "4-star"
  },
  "points": [
    {
      "ko": "경복궁 · 북촌 · 인사동",
      "en": "Gyeongbokgung, Bukchon and Insadong"
    },
    {
      "ko": "서울스카이 · 남이섬 · 아침고요",
      "en": "Seoul Sky, Nami Island and the Garden"
    },
    {
      "ko": "자유 일정으로 여유 있게",
      "en": "Free days at your own pace"
    },
    {
      "ko": "3성·4성·5성 호텔 선택",
      "en": "3-, 4- or 5-star hotels"
    }
  ],
  "days": [
    {
      "n": 1,
      "title": {
        "ko": "인천 → 서울",
        "en": "Incheon → Seoul"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "인천국제공항 도착 · 가이드 미팅(수하물 벨트 앞 게이트, 명패 수령) · 호텔 이동",
            "en": "Arrive Incheon, meet the guide at the gate past baggage claim (name board) and transfer to the hotel"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "호텔 체크인 (15:00 이후) · 휴식",
            "en": "Hotel check-in from 15:00 and rest"
          }
        }
      ],
      "meals": {
        "b": "",
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 2,
      "title": {
        "ko": "서울 — 광화문·경복궁·북촌·인사동·명동",
        "en": "Seoul — Gwanghwamun, Gyeongbokgung, Bukchon, Insadong, Myeongdong"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "광화문 광장 — 대한민국의 심장, 세종대왕·이순신 장군 동상",
            "en": "Gwanghwamun Square — statues of King Sejong and Admiral Yi"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "경복궁 — 5대 궁궐 중 가장 큰 궁, 수문장 교대식과 한복 촬영",
            "en": "Gyeongbokgung — the largest of the five palaces, guard-changing ceremony and hanbok photos"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "북촌한옥마을 — 기와집 골목과 서울 전망",
            "en": "Bukchon hanok village — tiled-roof lanes and city views"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "인사동 — 70여 고미술·공예 상점과 기념품 거리",
            "en": "Insadong — some 70 antique and craft shops"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "명동 쇼핑거리 — 의류·화장품·길거리 음식",
            "en": "Myeongdong — fashion, cosmetics and street food"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "난타 공연 — 주방기구를 악기로 쓰는 비언어 넌버벌 공연(선택)",
            "en": "Nanta show — a nonverbal kitchen-percussion performance (optional)"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 3,
      "title": {
        "ko": "서울 — 서울스카이·남이섬·아침고요",
        "en": "Seoul — Seoul Sky, Nami, Garden"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "서울스카이 전망대 — 롯데월드타워 117~123층, 서울 전경",
            "en": "Seoul Sky — floors 117–123 of Lotte World Tower"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "남이섬 — 메타세쿼이아 길, 자전거와 유람선",
            "en": "Nami Island — metasequoia lane, bikes and ferry"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "아침고요수목원 — 사계절 정원과 전망",
            "en": "The Garden of Morning Calm — seasonal gardens"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 4,
      "title": {
        "ko": "자유 일정",
        "en": "Free day"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "자유 일정 — 호텔에서 휴식 또는 개별 관광",
            "en": "Free day — rest or explore on your own"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 5,
      "title": {
        "ko": "자유 일정",
        "en": "Free day"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "자유 일정 — 호텔에서 휴식 또는 개별 관광",
            "en": "Free day — rest or explore on your own"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 6,
      "title": {
        "ko": "자유 일정",
        "en": "Free day"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "자유 일정 — 호텔에서 휴식 또는 개별 관광",
            "en": "Free day — rest or explore on your own"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 7,
      "title": {
        "ko": "서울 → 인천 출국",
        "en": "Seoul → Incheon departure"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "호텔 조식 · 체크아웃 · 가이드 미팅 후 공항 이동 · 출국 수속",
            "en": "Breakfast, check-out, transfer to the airport for departure"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": null,
      "move": ""
    }
  ],
  "hotels": [
    {
      "name": {
        "ko": "이비스 스타일 강남 (3성) 또는 동급",
        "en": "Ibis Styles Gangnam (3-star) or similar"
      },
      "grade": "3",
      "area": {
        "ko": "서울 강남",
        "en": "Gangnam, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "이비스 스타일 용산 (4성) 또는 동급",
        "en": "Ibis Styles Yongsan (4-star) or similar"
      },
      "grade": "4",
      "area": {
        "ko": "서울 용산",
        "en": "Yongsan, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "노보텔 앰배서더 동대문 (5성) 또는 동급",
        "en": "Novotel Ambassador Dongdaemun (5-star) or similar"
      },
      "grade": "5",
      "area": {
        "ko": "서울 동대문",
        "en": "Dongdaemun, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    }
  ],
  "meals": {
    "special": []
  }
},
  /* MTA-RU-KPOP7 */
  "MTA-RU-KPOP7": {
  "hotelGrade": {
    "ko": "4성",
    "en": "4-star"
  },
  "points": [
    {
      "ko": "My Seoul Shop 캐릭터 굿즈 · 경복궁",
      "en": "My Seoul Shop goods and Gyeongbokgung"
    },
    {
      "ko": "청담대교 · K-POP 스퀘어 대형 스크린",
      "en": "Cheongdam bridge and the K-POP Square screen"
    },
    {
      "ko": "강남 K-스타로드 · COEX",
      "en": "Gangnam K-Star Road and COEX"
    },
    {
      "ko": "홍대 · 트릭아이 · K-팝 댄스",
      "en": "Hongdae, Trick Eye and a K-pop dance class"
    },
    {
      "ko": "에버랜드 · 민속촌 · 기흥 아울렛",
      "en": "Everland, folk village and outlet"
    }
  ],
  "days": [
    {
      "n": 1,
      "title": {
        "ko": "인천 → 서울",
        "en": "Incheon → Seoul"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "인천국제공항 도착 · 가이드 미팅(수하물 벨트 앞 게이트, 명패 수령) · 호텔 이동",
            "en": "Arrive Incheon, meet the guide at the gate past baggage claim (name board) and transfer to the hotel"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "호텔 체크인 (15:00 이후) · 휴식",
            "en": "Hotel check-in from 15:00 and rest"
          }
        }
      ],
      "meals": {
        "b": "",
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 2,
      "title": {
        "ko": "서울 — 광화문·경복궁·북촌·남산타워·명동",
        "en": "Seoul — Gwanghwamun, Gyeongbokgung, Bukchon, N Seoul Tower, Myeongdong"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "광화문 광장 — 대한민국의 심장, 세종대왕·이순신 장군 동상",
            "en": "Gwanghwamun Square — statues of King Sejong and Admiral Yi"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "My Seoul Shop — 「케이팝 데몬 헌터스」 캐릭터 굿즈 (월요일 휴무)",
            "en": "My Seoul Shop — K-pop Demon Hunters character goods (closed Mondays)"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "경복궁 — 5대 궁궐 중 가장 큰 궁, 수문장 교대식과 한복 촬영",
            "en": "Gyeongbokgung — the largest of the five palaces, guard-changing ceremony and hanbok photos"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "북촌한옥마을 — 기와집 골목과 서울 전망",
            "en": "Bukchon hanok village — tiled-roof lanes and city views"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "인사동 — 70여 고미술·공예 상점과 기념품 거리",
            "en": "Insadong — some 70 antique and craft shops"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "남산서울타워 — 케이블카로 오르는 서울 전망(전망대 입장 별도)",
            "en": "N Seoul Tower by cable car (observatory ticket extra)"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "명동 쇼핑거리 — 의류·화장품·길거리 음식",
            "en": "Myeongdong — fashion, cosmetics and street food"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "캘리그라피 클래스 — 에코백·머그·도장·부채 만들기(선택)",
            "en": "Calligraphy class on an eco bag, mug, seal or fan (optional)"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "난타 공연 — 주방기구를 악기로 쓰는 비언어 넌버벌 공연(선택)",
            "en": "Nanta show — a nonverbal kitchen-percussion performance (optional)"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 3,
      "title": {
        "ko": "서울 — 서울스카이·청담대교·강남·COEX",
        "en": "Seoul — Seoul Sky, Cheongdam bridge, Gangnam, COEX"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "서울스카이 전망대 — 롯데월드타워 117~123층, 서울 전경",
            "en": "Seoul Sky — floors 117–123 of Lotte World Tower"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "올림픽대로·잠실 · 청담대교 — 작품 속 전투 장면의 무대",
            "en": "Olympic-daero, Jamsil and Cheongdam bridge — the battle scene location"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "삼성역 K-POP 스퀘어 — 대형 스크린",
            "en": "K-POP Square at Samseong station — the giant screen"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "강남 K-스타로드 — K-팝 기획사와 아이돌 곰돌이 조형물",
            "en": "Gangnam K-Star Road — agency neighbourhood and idol bear statues"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "강남스타일 조형물 — COEX 앞 금색 손 조형물",
            "en": "The Gangnam Style monument by COEX"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "COEX — 별마당 도서관과 K-팝 굿즈숍",
            "en": "COEX — Starfield Library and K-pop goods"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "롯데월드 아쿠아리움 — 650종 5만5천 마리 해양생물",
            "en": "Lotte World Aquarium — 55,000 creatures of 650 species"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 4,
      "title": {
        "ko": "서울 — 홍대·트릭아이·낙산·DDP·K-팝 댄스",
        "en": "Seoul — Hongdae, Trick Eye, Naksan, DDP, K-pop dance"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "홍대 — 인디 음악과 거리 공연의 젊은 거리",
            "en": "Hongdae — indie music and busking streets"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "트릭아이 뮤지엄 — 3D 착시 체험관",
            "en": "Trick Eye Museum — 3D illusion gallery"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "전통한의학센터 — 약초 족욕과 한방 체험",
            "en": "Traditional medicine centre — herbal foot bath"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "낙산공원 — 성곽길과 서울 야경",
            "en": "Naksan park — city-wall walk and night views"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "동대문디자인플라자(DDP) — 자하 하디드의 곡면 건축과 야경",
            "en": "Dongdaemun Design Plaza — Zaha Hadid’s curved landmark at night"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "K-팝 댄스 클래스 — 아이돌 안무 배우기",
            "en": "K-pop dance class — learn an idol routine"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 5,
      "title": {
        "ko": "광명 동굴 · 수원화성",
        "en": "Gwangmyeong cave and Suwon Hwaseong"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "광명 동굴 — 폐금광을 재단장한 동굴 테마파크",
            "en": "Gwangmyeong cave — a converted gold mine"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "수원화성 (유네스코) — 화성행궁과 성곽 산책",
            "en": "Suwon Hwaseong (UNESCO) — Hwaseong Haenggung and the walls"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "수원 통닭거리 — 통닭과 닭곰탕",
            "en": "Suwon chicken street — fried chicken and soup"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "수원 통닭",
          "en": "Suwon chicken"
        },
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 6,
      "title": {
        "ko": "에버랜드 · 민속촌 · 기흥 아울렛",
        "en": "Everland, folk village and Gicheon outlet"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "에버랜드 — T-Express 등 40여 기구와 파크 (자유이용)",
            "en": "Everland — T-Express and 40 rides, day pass"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "용인 한국민속촌 — 조선시대 마을과 전통 공연",
            "en": "Korean Folk Village in Yongin — a Joseon village"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "기흥 프리미엄 아울렛 — 100여 브랜드 할인 쇼핑",
            "en": "Gicheon Premium Outlet — over 100 brands"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 7,
      "title": {
        "ko": "서울 → 인천 출국",
        "en": "Seoul → Incheon departure"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "호텔 조식 · 체크아웃 · 가이드 미팅 후 공항 이동 · 출국 수속",
            "en": "Breakfast, check-out, transfer to the airport for departure"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": null,
      "move": ""
    }
  ],
  "hotels": [
    {
      "name": {
        "ko": "이비스 스타일 강남 (3성) 또는 동급",
        "en": "Ibis Styles Gangnam (3-star) or similar"
      },
      "grade": "3",
      "area": {
        "ko": "서울 강남",
        "en": "Gangnam, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "이비스 스타일 용산 (4성) 또는 동급",
        "en": "Ibis Styles Yongsan (4-star) or similar"
      },
      "grade": "4",
      "area": {
        "ko": "서울 용산",
        "en": "Yongsan, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "노보텔 앰배서더 동대문 (5성) 또는 동급",
        "en": "Novotel Ambassador Dongdaemun (5-star) or similar"
      },
      "grade": "5",
      "area": {
        "ko": "서울 동대문",
        "en": "Dongdaemun, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    }
  ],
  "meals": {
    "special": []
  }
},
  /* MTA-RU-KCUL7 */
  "MTA-RU-KCUL7": {
  "hotelGrade": {
    "ko": "4성",
    "en": "4-star"
  },
  "points": [
    {
      "ko": "한국어 수업 · 한식 쿠킹 클래스",
      "en": "Korean-language and cooking classes"
    },
    {
      "ko": "드로잉 · 캘리그라피 클래스",
      "en": "Drawing and calligraphy classes"
    },
    {
      "ko": "HiKR Ground · 서울스카이",
      "en": "HiKR Ground and Seoul Sky"
    },
    {
      "ko": "K-팝 댄스 · 난타 공연",
      "en": "K-pop dance class and Nanta"
    },
    {
      "ko": "에버랜드 · 민속촌",
      "en": "Everland and the folk village"
    }
  ],
  "days": [
    {
      "n": 1,
      "title": {
        "ko": "인천 → 서울",
        "en": "Incheon → Seoul"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "인천국제공항 도착 · 가이드 미팅(수하물 벨트 앞 게이트, 명패 수령) · 호텔 이동",
            "en": "Arrive Incheon, meet the guide at the gate past baggage claim (name board) and transfer to the hotel"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "호텔 체크인 (15:00 이후) · 휴식",
            "en": "Hotel check-in from 15:00 and rest"
          }
        }
      ],
      "meals": {
        "b": "",
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 2,
      "title": {
        "ko": "서울 — 한국어 수업·쿠킹 클래스·경복궁",
        "en": "Seoul — Korean class, cooking class and Gyeongbokgung"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "한국어 기초 수업 — 인사·주문·여행 표현",
            "en": "Basic Korean class — greetings, ordering, travel phrases"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "한식 쿠킹 클래스 — 대표 한식 한 가지 직접 만들기",
            "en": "Cooking class — make a classic Korean dish"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "광화문 광장 — 대한민국의 심장, 세종대왕·이순신 장군 동상",
            "en": "Gwanghwamun Square — statues of King Sejong and Admiral Yi"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "My Seoul Shop — 「케이팝 데몬 헌터스」 굿즈 (월 휴무)",
            "en": "My Seoul Shop — animation goods (closed Mondays)"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "경복궁 — 5대 궁궐 중 가장 큰 궁, 수문장 교대식과 한복 촬영",
            "en": "Gyeongbokgung — the largest of the five palaces, guard-changing ceremony and hanbok photos"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "북촌한옥마을 — 기와집 골목과 서울 전망",
            "en": "Bukchon hanok village — tiled-roof lanes and city views"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "HiKR Ground — 한국 관광 홍보관, K-팝 스튜디오 체험",
            "en": "HiKR Ground — the K-tourism interactive centre with a K-pop studio"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "쿠킹 클래스",
          "en": "Cooking class"
        },
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 3,
      "title": {
        "ko": "서울 — 드로잉 클래스·서울스카이·강남",
        "en": "Seoul — drawing class, Seoul Sky and Gangnam"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "드로잉 클래스 — 작품 속 장면에서 영감을 받아 그리기",
            "en": "Drawing class inspired by scenes from the animation"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "서울스카이 전망대 — 롯데월드타워 117~123층, 서울 전경",
            "en": "Seoul Sky — floors 117–123 of Lotte World Tower"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "강남 K-스타로드 — K-팝 기획사와 아이돌 곰돌이 조형물",
            "en": "Gangnam K-Star Road — agency neighbourhood and idol bear statues"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "강남스타일 조형물 — COEX 앞 금색 손 조형물",
            "en": "The Gangnam Style monument by COEX"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "COEX — 별마당 도서관과 K-팝 굿즈숍",
            "en": "COEX — Starfield Library and K-pop goods"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "롯데월드 아쿠아리움 — 650종 5만5천 마리 해양생물",
            "en": "Lotte World Aquarium — 55,000 creatures of 650 species"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 4,
      "title": {
        "ko": "서울 — 인사동 캘리그라피·남산타워·난타",
        "en": "Seoul — calligraphy in Insadong, N Seoul Tower, Nanta"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "인사동 — 70여 고미술·공예 상점과 기념품 거리",
            "en": "Insadong — some 70 antique and craft shops"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "캘리그라피 클래스 — 에코백·머그·도장·부채 중 1종 만들기 (그룹 동일)",
            "en": "Calligraphy class — eco bag, mug, seal or fan (one for the group)"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "남산서울타워 — 케이블카로 오르는 서울 전망(전망대 입장 별도)",
            "en": "N Seoul Tower by cable car (observatory ticket extra)"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "명동 쇼핑거리 — 의류·화장품·길거리 음식",
            "en": "Myeongdong — fashion, cosmetics and street food"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "난타 공연 — 주방기구를 악기로 쓰는 비언어 넌버벌 공연(선택)",
            "en": "Nanta show — a nonverbal kitchen-percussion performance (optional)"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 5,
      "title": {
        "ko": "서울 — 홍대·한의학센터·시장·K-팝 댄스",
        "en": "Seoul — Hongdae, medicine centre, market, K-pop dance"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "홍대 — 인디 음악과 거리 공연의 젊은 거리",
            "en": "Hongdae — indie music and busking streets"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "트릭아이 뮤지엄 — 3D 착시 체험관",
            "en": "Trick Eye Museum — 3D illusion gallery"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "전통한의학센터 — 약초 족욕과 한방 체험",
            "en": "Traditional medicine centre — herbal foot bath"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "전통시장 — 광장시장의 빈대떡·마약김밥·육회",
            "en": "Gwangjang market — bindaetteok, gimbap and raw beef"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "K-팝 댄스 클래스 — 아이돌 안무 배우기",
            "en": "K-pop dance class — learn an idol routine"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": {
          "ko": "현지식",
          "en": "Local dishes"
        },
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 6,
      "title": {
        "ko": "에버랜드 · 민속촌 · 기흥 아울렛",
        "en": "Everland, folk village and Gicheon outlet"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "09:00 호텔 로비에서 가이드 미팅 · 관광 시작",
            "en": "09:00 meet the guide in the lobby"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "에버랜드 — T-Express 등 40여 기구와 파크 (자유이용)",
            "en": "Everland — T-Express and 40 rides, day pass"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "용인 한국민속촌 — 조선시대 마을과 전통 공연",
            "en": "Korean Folk Village in Yongin — a Joseon village"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "기흥 프리미엄 아울렛 — 100여 브랜드 할인 쇼핑",
            "en": "Gicheon Premium Outlet — over 100 brands"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": {
        "name": {
          "ko": "이비스 스타일 용산 (4성) 또는 동급",
          "en": "Ibis Styles Yongsan (4-star) or similar"
        },
        "grade": "4",
        "area": {
          "ko": "서울 용산",
          "en": "Yongsan, Seoul"
        }
      },
      "move": ""
    },
    {
      "n": 7,
      "title": {
        "ko": "서울 → 인천 출국",
        "en": "Seoul → Incheon departure"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "호텔 조식 · 체크아웃 · 가이드 미팅 후 공항 이동 · 출국 수속",
            "en": "Breakfast, check-out, transfer to the airport for departure"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "조식 (호텔)",
          "en": "Hotel breakfast"
        },
        "l": "",
        "d": ""
      },
      "stay": null,
      "move": ""
    }
  ],
  "hotels": [
    {
      "name": {
        "ko": "이비스 스타일 강남 (3성) 또는 동급",
        "en": "Ibis Styles Gangnam (3-star) or similar"
      },
      "grade": "3",
      "area": {
        "ko": "서울 강남",
        "en": "Gangnam, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "이비스 스타일 용산 (4성) 또는 동급",
        "en": "Ibis Styles Yongsan (4-star) or similar"
      },
      "grade": "4",
      "area": {
        "ko": "서울 용산",
        "en": "Yongsan, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    },
    {
      "name": {
        "ko": "노보텔 앰배서더 동대문 (5성) 또는 동급",
        "en": "Novotel Ambassador Dongdaemun (5-star) or similar"
      },
      "grade": "5",
      "area": {
        "ko": "서울 동대문",
        "en": "Dongdaemun, Seoul"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [],
      "note": {
        "ko": "",
        "en": ""
      },
      "nights": 0
    }
  ],
  "meals": {
    "special": []
  }
},
  /* MTA-WD-CAU10 */
  "MTA-WD-CAU10": {
  "hotelGrade": {
    "ko": "4성",
    "en": "4-star"
  },
  "points": [
    {
      "ko": "아라랏산 조망 · 코르비랍 수도원",
      "en": "Mount Ararat view & Khor Virap"
    },
    {
      "ko": "세계 최초의 대성당 예치미아진 (유네스코)",
      "en": "Etchmiadzin, the first cathedral (UNESCO)"
    },
    {
      "ko": "게하르드 동굴 수도원 · 가르니 신전 · 주상절리",
      "en": "Geghard cave monastery, Garni temple, basalt columns"
    },
    {
      "ko": "카즈베기 게르게티 성삼위일체 수도원 (4WD)",
      "en": "Gergeti Trinity church at Kazbegi (4WD)"
    },
    {
      "ko": "시그나기 · 카헤티 와인너리 시음",
      "en": "Sighnaghi & Kakheti wine tasting"
    },
    {
      "ko": "쉐키 캐러밴사라이 · 고부스탄 암각화 · 머드볼케이노",
      "en": "Sheki caravanserai · Gobustan rock art · mud volcanoes"
    }
  ],
  "days": [
    {
      "n": 1,
      "title": {
        "ko": "인천 → 모스크바 → 예레반",
        "en": "Incheon → Moscow → Yerevan"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "10:30",
          "text": {
            "ko": "인천국제공항 3층 집결 · 출국 수속",
            "en": "Meet on level 3 at Incheon airport for check-in"
          }
        },
        {
          "t": "13:10",
          "text": {
            "ko": "SU251 인천 출발 — 약 9시간 25분",
            "en": "SU251 departs Incheon — about 9 h 25 min"
          }
        },
        {
          "t": "16:25",
          "text": {
            "ko": "모스크바 공항 도착 · 환승",
            "en": "Arrive Moscow, transfer"
          }
        },
        {
          "t": "20:40",
          "text": {
            "ko": "SU1868 모스크바 출발 — 약 2시간 50분",
            "en": "SU1868 departs Moscow — about 2 h 50 min"
          }
        },
        {
          "t": "00:30",
          "text": {
            "ko": "예레반 국제공항 도착(다음 날) · 가이드 미팅 · 호텔 이동",
            "en": "Arrive Yerevan after midnight, meet the guide, transfer to the hotel"
          }
        }
      ],
      "meals": {
        "b": "",
        "l": {
          "ko": "기내식",
          "en": "In-flight"
        },
        "d": {
          "ko": "기내식",
          "en": "In-flight"
        }
      },
      "stay": {
        "name": {
          "ko": "ANI GRAND 또는 동급",
          "en": "ANI GRAND or similar"
        },
        "grade": "4",
        "area": {
          "ko": "예레반 시내",
          "en": "Central Yerevan"
        }
      },
      "move": "SU251 / SU1868"
    },
    {
      "n": 2,
      "title": {
        "ko": "예레반 — 아라랏 · 코르비랍 · 예치미아진 · 즈바르노츠",
        "en": "Yerevan — Ararat, Khor Virap, Etchmiadzin, Zvartnots"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "08:30",
          "text": {
            "ko": "호텔 조식 후 아라랏 평원으로 이동 (약 1시간)",
            "en": "Breakfast, then drive to the Ararat plain (1 hour)"
          }
        },
        {
          "t": "09:30",
          "text": {
            "ko": "코르비랍 수도원 — 노아의 방주가 머물렀다는 아라랏산 조망",
            "en": "Khor Virap monastery with the view of Mount Ararat"
          }
        },
        {
          "t": "11:00",
          "text": {
            "ko": "예치미아진 대성당 · 성물관 (유네스코)",
            "en": "Etchmiadzin Cathedral and its treasury (UNESCO)"
          }
        },
        {
          "t": "12:30",
          "text": {
            "ko": "중식 — 현지식",
            "en": "Lunch — local dishes"
          }
        },
        {
          "t": "13:40",
          "text": {
            "ko": "즈바르노츠 고대유적 (유네스코)",
            "en": "Zvartnots cathedral ruins (UNESCO)"
          }
        },
        {
          "t": "15:00",
          "text": {
            "ko": "아라랏 꼬냑 박물관 — 시음",
            "en": "Ararat brandy museum with tasting"
          }
        },
        {
          "t": "17:00",
          "text": {
            "ko": "캐스케이드 콤플렉스 · 공화국 광장 · 예레반 시내",
            "en": "The Cascade, Republic Square and central Yerevan"
          }
        },
        {
          "t": "19:00",
          "text": {
            "ko": "석식 — 현지식 · 호텔 복귀",
            "en": "Dinner — local dishes, back to the hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "ANI GRAND 또는 동급",
          "en": "ANI GRAND or similar"
        },
        "grade": "4",
        "area": {
          "ko": "예레반 시내",
          "en": "Central Yerevan"
        }
      },
      "move": ""
    },
    {
      "n": 3,
      "title": {
        "ko": "게하르드 · 가르니 · 주상절리 · 세반 호수 → 트빌리시",
        "en": "Geghard, Garni, basalt columns, Lake Sevan → Tbilisi"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "게하르드 동굴 수도원 (유네스코) — 절벽을 깎아 만든 수도원",
            "en": "Geghard cave monastery cut into the cliff (UNESCO)"
          }
        },
        {
          "t": "10:40",
          "text": {
            "ko": "가르니 신전 — 파르테논을 모델로 한 헬레니즘 신전",
            "en": "Garni temple, modelled on the Parthenon"
          }
        },
        {
          "t": "11:40",
          "text": {
            "ko": "주상절리 협곡 — 전용 지프로 이동",
            "en": "Basalt column gorge, reached by 4WD"
          }
        },
        {
          "t": "12:50",
          "text": {
            "ko": "중식 — 현지식",
            "en": "Lunch — local dishes"
          }
        },
        {
          "t": "14:00",
          "text": {
            "ko": "세반 호수 · 세바나방크 수도원 — 캅카스 최대 호수",
            "en": "Lake Sevan and Sevanavank monastery, the Caucasus’ largest lake"
          }
        },
        {
          "t": "16:00",
          "text": {
            "ko": "사다클로 국경 — 아르메니아 출국 · 조지아 입국 (약 1시간)",
            "en": "Sadakhlo border — exit Armenia, enter Georgia (about 1 hour)"
          }
        },
        {
          "t": "18:30",
          "text": {
            "ko": "트빌리시 이동 (약 1시간 30분) · 석식 · 호텔",
            "en": "Drive to Tbilisi (1 h 30 min), dinner and hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "RAMADA ENCORE 또는 동급",
          "en": "RAMADA ENCORE or similar"
        },
        "grade": "4",
        "area": {
          "ko": "트빌리시 시내",
          "en": "Central Tbilisi"
        }
      },
      "move": ""
    },
    {
      "n": 4,
      "title": {
        "ko": "고리 · 우플리스치케 · 아할치헤 · 보르조미",
        "en": "Gori, Uplistsikhe, Akhaltsikhe, Borjomi"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "고리 — 스탈린 박물관 · 전용 열차",
            "en": "Gori — Stalin museum and his personal railway carriage"
          }
        },
        {
          "t": "11:00",
          "text": {
            "ko": "우플리스치케 — B.C. 1000년경 동굴도시 “신들의 요새”",
            "en": "Uplistsikhe — the cave town of the gods, c. 1000 BC"
          }
        },
        {
          "t": "12:30",
          "text": {
            "ko": "중식 — 현지식",
            "en": "Lunch — local dishes"
          }
        },
        {
          "t": "15:00",
          "text": {
            "ko": "아할치헤 — 라바티 성(내부) · 모스크 · 요새",
            "en": "Akhaltsikhe — Rabati castle interior, mosque and fortress"
          }
        },
        {
          "t": "17:30",
          "text": {
            "ko": "보르조미 국립공원 — 로마노프 왕실 별장 · 천연 탄산수 시음",
            "en": "Borjomi national park, Romanov summer estate and mineral water tasting"
          }
        },
        {
          "t": "19:30",
          "text": {
            "ko": "석식 · 호텔",
            "en": "Dinner and hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "LIKANI HEALTH SPA 또는 동급",
          "en": "LIKANI HEALTH SPA or similar"
        },
        "grade": "4",
        "area": {
          "ko": "보르조미",
          "en": "Borjomi"
        }
      },
      "move": ""
    },
    {
      "n": 5,
      "title": {
        "ko": "므츠헤타 · 아나누리 · 구다우리",
        "en": "Mtskheta, Ananuri, Gudauri"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "므츠헤타 — 스베티츠호벨리 성당 · 즈바리 수도원 (유네스코 마을)",
            "en": "Mtskheta — Svetitskhoveli cathedral and Jvari monastery (UNESCO town)"
          }
        },
        {
          "t": "11:30",
          "text": {
            "ko": "아나누리 성채 · 진발리 호수",
            "en": "Ananuri fortress and Zhinvali reservoir"
          }
        },
        {
          "t": "13:00",
          "text": {
            "ko": "중식 — 현지식",
            "en": "Lunch — local dishes"
          }
        },
        {
          "t": "15:30",
          "text": {
            "ko": "구다우리 — 모자이크 파노라마 (러·조지아 우정 기념비)",
            "en": "Gudauri — the Mosaic panorama, the Georgia–Russia friendship monument"
          }
        },
        {
          "t": "18:00",
          "text": {
            "ko": "석식 · 호텔",
            "en": "Dinner and hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "MARCO POLO 또는 동급",
          "en": "MARCO POLO or similar"
        },
        "grade": "4",
        "area": {
          "ko": "구다우리",
          "en": "Gudauri"
        }
      },
      "move": ""
    },
    {
      "n": 6,
      "title": {
        "ko": "카즈베기 · 트빌리시",
        "en": "Kazbegi and Tbilisi"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "카즈베기 이동 · 4WD로 게르게티 성삼위일체 수도원 (유네스코)",
            "en": "Drive and 4WD up to Gergeti Trinity church (UNESCO)"
          }
        },
        {
          "t": "11:30",
          "text": {
            "ko": "트루소 밸리 — 협곡·초원·강",
            "en": "Truso valley — gorge, meadow and river"
          }
        },
        {
          "t": "12:40",
          "text": {
            "ko": "중식 — 현지식",
            "en": "Lunch — local dishes"
          }
        },
        {
          "t": "15:00",
          "text": {
            "ko": "트빌리시 이동 (약 2시간 30분)",
            "en": "Drive back to Tbilisi (about 2 h 30 min)"
          }
        },
        {
          "t": "17:30",
          "text": {
            "ko": "사메바 대성당 · 시오니 성당 · 평화의 다리 · 나리칼라 요새(케이블카) · 샤르덴 카페거리",
            "en": "Sameba cathedral, Sioni church, Peace Bridge, Narikala fortress by cable car and Shardeni street"
          }
        },
        {
          "t": "20:00",
          "text": {
            "ko": "석식 · 호텔",
            "en": "Dinner and hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "호텔식",
          "en": "Hotel"
        }
      },
      "stay": {
        "name": {
          "ko": "SNO KAZBEGI 또는 동급",
          "en": "SNO KAZBEGI or similar"
        },
        "grade": "4",
        "area": {
          "ko": "트빌리시",
          "en": "Tbilisi"
        }
      },
      "move": ""
    },
    {
      "n": 7,
      "title": {
        "ko": "시그나기 · 카헤티 와인너리 → 쉐키",
        "en": "Sighnaghi, Kakheti winery → Sheki"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "시그나기 — 니코 피로스마니의 고향, 성루에서 코카서스 조망",
            "en": "Sighnaghi — Pirosmani’s hometown, Caucasus views from the walls"
          }
        },
        {
          "t": "11:30",
          "text": {
            "ko": "카헤티 와인 농장 — 1,000ha 포도밭 · 7km 동굴 와이너리",
            "en": "Kakheti estate — 1,000 ha of vines and a 7 km tunnel winery"
          }
        },
        {
          "t": "13:00",
          "text": {
            "ko": "중식 — 와이너리 레스토랑 조지아 전통식 · 전통 방식 와인 시음",
            "en": "Lunch at the estate restaurant, Georgian dishes and traditional-method tasting"
          }
        },
        {
          "t": "15:30",
          "text": {
            "ko": "라고데키 국경 — 조지아 출국 · 아제르바이잔 입국 (약 1시간)",
            "en": "Lagodekhi border — exit Georgia, enter Azerbaijan (about 1 hour)"
          }
        },
        {
          "t": "17:40",
          "text": {
            "ko": "쉐키 이동 (약 1시간 40분) · 석식 · 호텔",
            "en": "Drive to Sheki (1 h 40 min), dinner and hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "와이너리 전통식",
          "en": "Winery Georgian"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "MARXAL 또는 동급",
          "en": "MARXAL or similar"
        },
        "grade": "4",
        "area": {
          "ko": "쉐키",
          "en": "Sheki"
        }
      },
      "move": ""
    },
    {
      "n": 8,
      "title": {
        "ko": "쉐키 · 고부스탄 · 바쿠",
        "en": "Sheki, Gobustan and Baku"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "카라반사라이 · 칸의 여름궁전(칸사라이) — 프레스코·스테인드글라스",
            "en": "Caravanserai and the Khan’s summer palace with frescoes and stained glass"
          }
        },
        {
          "t": "11:00",
          "text": {
            "ko": "고부스탄 이동 (약 4시간) · 중식",
            "en": "Drive to Gobustan (about 4 hours) and lunch"
          }
        },
        {
          "t": "15:30",
          "text": {
            "ko": "고부스탄 암각화 (유네스코) · 라다택시로 머드볼케이노",
            "en": "Gobustan petroglyphs (UNESCO) and mud volcanoes by Lada taxi"
          }
        },
        {
          "t": "18:00",
          "text": {
            "ko": "바쿠 이동 (약 40분) · 석식 · 호텔",
            "en": "Drive to Baku (40 min), dinner and hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "BOULEVARD 또는 동급",
          "en": "BOULEVARD or similar"
        },
        "grade": "4",
        "area": {
          "ko": "바쿠 시내",
          "en": "Central Baku"
        }
      },
      "move": ""
    },
    {
      "n": 9,
      "title": {
        "ko": "바쿠 관광 → 모스크바 경유 귀국",
        "en": "Baku sightseeing → home via Moscow"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "08:00",
          "text": {
            "ko": "호텔 조식 후 메이든 타워(외관) · 이체리셰헤르 성곽 · 불바르 공원",
            "en": "Breakfast, then Maiden Tower (exterior), Icherisheher old city and Bulvar park"
          }
        },
        {
          "t": "12:00",
          "text": {
            "ko": "중식 — 현지식 · 공항 이동",
            "en": "Lunch — local dishes, then to the airport"
          }
        },
        {
          "t": "15:00",
          "text": {
            "ko": "SU1855 출발 — 모스크바 경유",
            "en": "SU1855 departs, via Moscow"
          }
        },
        {
          "t": "20:45",
          "text": {
            "ko": "SU0250 모스크바 출발",
            "en": "SU0250 departs Moscow"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "기내식",
          "en": "In-flight"
        }
      },
      "stay": null,
      "move": ""
    },
    {
      "n": 10,
      "title": {
        "ko": "인천 도착",
        "en": "Arrive Incheon"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "11:10",
          "text": {
            "ko": "인천국제공항 도착 · 입국 수속 후 해산",
            "en": "Arrive Incheon, immigration, tour ends"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "기내식",
          "en": "In-flight"
        },
        "l": "",
        "d": ""
      },
      "stay": null,
      "move": ""
    }
  ],
  "hotels": [
    {
      "name": {
        "ko": "ANI GRAND 호텔 또는 동급",
        "en": "ANI GRAND or similar"
      },
      "grade": "4",
      "area": {
        "ko": "예레반 시내",
        "en": "Central Yerevan"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식 뷔페",
          "en": "Breakfast buffet"
        },
        {
          "ko": "무료 Wi-Fi",
          "en": "Free Wi-Fi"
        }
      ],
      "note": {
        "ko": "확정 호텔명·객실은 예약 확정 시 안내드립니다. 같은 등급 호텔로 변경될 수 있습니다.",
        "en": "The final hotel and rooms are confirmed at booking; a hotel of the same grade may be used."
      },
      "nights": 2
    },
    {
      "name": {
        "ko": "RAMADA ENCORE · SNO KAZBEGI · MARCO POLO · LIKANI 또는 동급",
        "en": "RAMADA ENCORE · SNO KAZBEGI · MARCO POLO · LIKANI or similar"
      },
      "grade": "4",
      "area": {
        "ko": "트빌리시 · 구다우리 · 보르조미",
        "en": "Tbilisi · Gudauri · Borjomi"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식 뷔페",
          "en": "Breakfast buffet"
        },
        {
          "ko": "스파·사우나(일부)",
          "en": "Spa or sauna (some)"
        }
      ],
      "note": {
        "ko": "일정 순서에 따라 1박씩 나뉘어 배정됩니다.",
        "en": "Assigned night by night according to the routing."
      },
      "nights": 4
    },
    {
      "name": {
        "ko": "MARXAL · BOULEVARD 또는 동급",
        "en": "MARXAL · BOULEVARD or similar"
      },
      "grade": "4",
      "area": {
        "ko": "쉐키 · 바쿠",
        "en": "Sheki · Baku"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식 뷔페",
          "en": "Breakfast buffet"
        }
      ],
      "note": {
        "ko": "확정 호텔명·객실은 예약 확정 시 안내드립니다.",
        "en": "Final hotel names are confirmed at booking."
      },
      "nights": 2
    }
  ],
  "meals": {
    "special": []
  }
},
  /* MTA-WD-CAU8 */
  "MTA-WD-CAU8": {
  "hotelGrade": {
    "ko": "4성",
    "en": "4-star"
  },
  "points": [
    {
      "ko": "아라랏산 조망 코르비랍 · 예치미아진",
      "en": "Khor Virap under Ararat and Etchmiadzin"
    },
    {
      "ko": "게하르드 동굴 수도원 · 가르니 · 주상절리",
      "en": "Geghard, Garni and the basalt columns"
    },
    {
      "ko": "세반 호수 · 아흐파트 수도원 (유네스코)",
      "en": "Lake Sevan and Haghpat monastery (UNESCO)"
    },
    {
      "ko": "므츠헤타 · 카즈베기 게르게티",
      "en": "Mtskheta and Gergeti at Kazbegi"
    },
    {
      "ko": "트빌리시 올드타운 야경 · 나리칼라 케이블카",
      "en": "Old Tbilisi by night · Narikala cable car"
    }
  ],
  "days": [
    {
      "n": 1,
      "title": {
        "ko": "인천 → 도하 → 트빌리시",
        "en": "Incheon → Doha → Tbilisi"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "22:00",
          "text": {
            "ko": "인천국제공항 미팅 · 출국 수속",
            "en": "Meet at Incheon airport for check-in"
          }
        },
        {
          "t": "01:25",
          "text": {
            "ko": "QR859 인천 출발 — 약 10시간",
            "en": "QR859 departs Incheon — about 10 hours"
          }
        },
        {
          "t": "05:15",
          "text": {
            "ko": "도하 도착 · 환승 (약 2시간)",
            "en": "Arrive Doha, transfer (about 2 hours)"
          }
        },
        {
          "t": "07:15",
          "text": {
            "ko": "QR355 도하 출발 — 약 3시간 15분",
            "en": "QR355 departs Doha — about 3 h 15 min"
          }
        },
        {
          "t": "11:40",
          "text": {
            "ko": "트빌리시 공항 도착 · 가이드 미팅 · 올드타운 · 시오니 성당 · 나리칼라 요새(케이블카) · 샤르덴 카페거리",
            "en": "Arrive Tbilisi, meet the guide: old town, Sioni cathedral, Narikala fortress by cable car, Shardeni street"
          }
        },
        {
          "t": "19:00",
          "text": {
            "ko": "석식 — 호텔식 · 호텔 투숙",
            "en": "Dinner at the hotel and check-in"
          }
        }
      ],
      "meals": {
        "b": "",
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "호텔식",
          "en": "Hotel"
        }
      },
      "stay": {
        "name": {
          "ko": "트빌리시 4성 호텔 또는 동급",
          "en": "4-star hotel in Tbilisi or similar"
        },
        "grade": "4",
        "area": {
          "ko": "트빌리시 시내",
          "en": "Central Tbilisi"
        }
      },
      "move": "QR859 / QR355"
    },
    {
      "n": 2,
      "title": {
        "ko": "사다클로 → 알라베르디 · 아흐파트 · 세반 호수 → 예레반",
        "en": "Sadakhlo → Alaverdi, Haghpat, Lake Sevan → Yerevan"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "08:30",
          "text": {
            "ko": "호텔 조식 후 사다클로 국경 이동 (약 2시간 30분) · 조지아 출국 · 아르메니아 입국",
            "en": "Breakfast, drive to Sadakhlo border (2 h 30 min), exit Georgia and enter Armenia"
          }
        },
        {
          "t": "11:30",
          "text": {
            "ko": "알라베르디 이동 (약 1시간 30분) · 아흐파트 성십자가 수도원 (유네스코)",
            "en": "Drive to Alaverdi (1 h 30 min): Haghpat monastery (UNESCO)"
          }
        },
        {
          "t": "13:00",
          "text": {
            "ko": "중식 — 현지식",
            "en": "Lunch — local dishes"
          }
        },
        {
          "t": "14:30",
          "text": {
            "ko": "세반 호수 · 세바나방크 수도원",
            "en": "Lake Sevan and Sevanavank monastery"
          }
        },
        {
          "t": "17:30",
          "text": {
            "ko": "예레반 이동 · 석식 · 호텔",
            "en": "Drive to Yerevan, dinner and hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "예레반 4성 호텔 또는 동급",
          "en": "4-star hotel in Yerevan or similar"
        },
        "grade": "4",
        "area": {
          "ko": "예레반 시내",
          "en": "Central Yerevan"
        }
      },
      "move": ""
    },
    {
      "n": 3,
      "title": {
        "ko": "코르비랍 · 예치미아진 · 즈바르노츠 · 예레반",
        "en": "Khor Virap, Etchmiadzin, Zvartnots, Yerevan"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "코르비랍 수도원 — 아라랏산 조망 (약 1시간 10분)",
            "en": "Khor Virap monastery and the Ararat view (1 h 10 min)"
          }
        },
        {
          "t": "11:00",
          "text": {
            "ko": "예치미아진 대성당 · 성물관 (유네스코) — 약 50분",
            "en": "Etchmiadzin cathedral and treasury (UNESCO), 50 min"
          }
        },
        {
          "t": "12:40",
          "text": {
            "ko": "중식 — 현지식",
            "en": "Lunch — local dishes"
          }
        },
        {
          "t": "13:50",
          "text": {
            "ko": "즈바르노츠 고대유적 (유네스코) · 제노사이드 추모관",
            "en": "Zvartnots ruins (UNESCO) and the genocide memorial"
          }
        },
        {
          "t": "16:00",
          "text": {
            "ko": "캐스케이드 콤플렉스 · 공화국 광장",
            "en": "The Cascade and Republic Square"
          }
        },
        {
          "t": "19:00",
          "text": {
            "ko": "석식 · 호텔",
            "en": "Dinner and hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "예레반 4성 호텔 또는 동급",
          "en": "4-star hotel in Yerevan or similar"
        },
        "grade": "4",
        "area": {
          "ko": "예레반 시내",
          "en": "Central Yerevan"
        }
      },
      "move": ""
    },
    {
      "n": 4,
      "title": {
        "ko": "게하르드 · 가르니 · 주상절리 → 트빌리시",
        "en": "Geghard, Garni, basalt gorge → Tbilisi"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "게하르드 동굴 수도원 (유네스코) · 가르니 신전",
            "en": "Geghard cave monastery (UNESCO) and Garni temple"
          }
        },
        {
          "t": "11:30",
          "text": {
            "ko": "주상절리 협곡 — 유네스코 자연유산",
            "en": "Basalt column gorge (UNESCO natural site)"
          }
        },
        {
          "t": "12:40",
          "text": {
            "ko": "중식 — 현지식",
            "en": "Lunch — local dishes"
          }
        },
        {
          "t": "14:00",
          "text": {
            "ko": "사다클로 국경 이동 (약 4시간) · 아르메니아 출국 · 조지아 입국 (약 1시간)",
            "en": "Drive to Sadakhlo (about 4 hours), exit Armenia and enter Georgia (1 hour)"
          }
        },
        {
          "t": "19:30",
          "text": {
            "ko": "트빌리시 이동 (약 1시간 30분) · 석식 · 호텔",
            "en": "Drive to Tbilisi (1 h 30 min), dinner and hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "트빌리시 4성 호텔 또는 동급",
          "en": "4-star hotel in Tbilisi or similar"
        },
        "grade": "4",
        "area": {
          "ko": "트빌리시 시내",
          "en": "Central Tbilisi"
        }
      },
      "move": ""
    },
    {
      "n": 5,
      "title": {
        "ko": "고리 · 우플리스치케 · 보르조미",
        "en": "Gori, Uplistsikhe and Borjomi"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "고리 이동 (약 3시간) · 스탈린 박물관 · 전용 열차",
            "en": "Drive to Gori (about 3 hours): Stalin museum and his train carriage"
          }
        },
        {
          "t": "12:00",
          "text": {
            "ko": "중식 — 현지식",
            "en": "Lunch — local dishes"
          }
        },
        {
          "t": "13:00",
          "text": {
            "ko": "우플리스치케 — B.C. 1000년경 동굴도시",
            "en": "Uplistsikhe cave town, c. 1000 BC"
          }
        },
        {
          "t": "15:30",
          "text": {
            "ko": "보르조미 국립공원 (약 1시간 30분) · 천연 탄산수 시음",
            "en": "Borjomi national park (1 h 30 min) and mineral water tasting"
          }
        },
        {
          "t": "19:00",
          "text": {
            "ko": "석식 · 호텔",
            "en": "Dinner and hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "보르조미 4성 호텔 또는 동급",
          "en": "4-star hotel in Borjomi or similar"
        },
        "grade": "4",
        "area": {
          "ko": "보르조미",
          "en": "Borjomi"
        }
      },
      "move": ""
    },
    {
      "n": 6,
      "title": {
        "ko": "므츠헤타 · 아나누리 · 카즈베기 · 트빌리시",
        "en": "Mtskheta, Ananuri, Kazbegi, Tbilisi"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "므츠헤타 — 스베티츠호벨리 · 즈바리 수도원 (약 1시간)",
            "en": "Mtskheta — Svetitskhoveli and Jvari monastery (1 hour)"
          }
        },
        {
          "t": "11:00",
          "text": {
            "ko": "아나누리 성채 · 진발리 호수",
            "en": "Ananuri fortress and Zhinvali reservoir"
          }
        },
        {
          "t": "12:40",
          "text": {
            "ko": "중식 — 현지식 · 구다우리 모자이크 파노라마",
            "en": "Lunch — local dishes, then the Gudauri mosaic panorama"
          }
        },
        {
          "t": "15:00",
          "text": {
            "ko": "카즈베기 (약 40분) — 4WD로 게르게티 성삼위일체 수도원",
            "en": "Kazbegi (40 min) and the 4WD climb to Gergeti Trinity church"
          }
        },
        {
          "t": "17:30",
          "text": {
            "ko": "트빌리시 이동 (약 2시간 30분) · 사메바 대성당 · 석식 · 호텔",
            "en": "Drive to Tbilisi (2 h 30 min): Sameba cathedral, dinner and hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "트빌리시 4성 호텔 또는 동급",
          "en": "4-star hotel in Tbilisi or similar"
        },
        "grade": "4",
        "area": {
          "ko": "트빌리시 시내",
          "en": "Central Tbilisi"
        }
      },
      "move": ""
    },
    {
      "n": 7,
      "title": {
        "ko": "트빌리시 자유 · 공항 이동",
        "en": "Tbilisi at leisure, then the airport"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "호텔 조식 · 트빌리시 자유시간 (드라이든 산책로 · 마차헬라 거리)",
            "en": "Breakfast and free time in Tbilisi (Dry Bridge, Machakhela street)"
          }
        },
        {
          "t": "17:30",
          "text": {
            "ko": "트빌리시 공항 이동 · 출국 수속",
            "en": "To Tbilisi airport for check-in"
          }
        },
        {
          "t": "21:25",
          "text": {
            "ko": "QR358 트빌리시 출발 → 도하 23:30",
            "en": "QR358 departs Tbilisi → Doha 23:30"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "자유식",
          "en": "Own arrangement"
        },
        "d": {
          "ko": "기내식",
          "en": "In-flight"
        }
      },
      "stay": null,
      "move": ""
    },
    {
      "n": 8,
      "title": {
        "ko": "도하 → 인천",
        "en": "Doha → Incheon"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "02:00",
          "text": {
            "ko": "QR858 도하 출발 — 약 8시간 55분",
            "en": "QR858 departs Doha — about 8 h 55 min"
          }
        },
        {
          "t": "16:55",
          "text": {
            "ko": "인천국제공항 도착 · 해산",
            "en": "Arrive Incheon, tour ends"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "기내식",
          "en": "In-flight"
        },
        "l": "",
        "d": ""
      },
      "stay": null,
      "move": ""
    }
  ],
  "hotels": [
    {
      "name": {
        "ko": "트빌리시 · 예레반 · 보르조미 4성 호텔",
        "en": "4-star hotels in Tbilisi, Yerevan and Borjomi"
      },
      "grade": "4",
      "area": {
        "ko": "도심 또는 도심 20~30분",
        "en": "City centre or within 20–30 min"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식 뷔페",
          "en": "Breakfast buffet"
        },
        {
          "ko": "무료 Wi-Fi",
          "en": "Free Wi-Fi"
        }
      ],
      "note": {
        "ko": "확정 호텔명·객실은 예약 확정 시 안내드립니다. 같은 등급 호텔로 변경될 수 있습니다.",
        "en": "Final hotel names are confirmed at booking; same-grade hotels may be substituted."
      },
      "nights": 6
    }
  ],
  "meals": {
    "special": []
  }
},
  /* MTA-WD-ATC7 */
  "MTA-WD-ATC7": {
  "hotelGrade": {
    "ko": "5성",
    "en": "5-star"
  },
  "points": [
    {
      "ko": "다이아몬드 CC 또는 폰타나 GC 라운딩",
      "en": "A round at Diamond CC or Fontana GC"
    },
    {
      "ko": "프라하 시티 골프 비노르 라운딩",
      "en": "A round at Praha City Golf Vinar"
    },
    {
      "ko": "카를로비바리 골프리조트 · 치헬니 GC",
      "en": "Karlovy Vary golf resort and Cielny GC"
    },
    {
      "ko": "비엔나 반일관광 · 호이리게 특식",
      "en": "Vienna half-day tour and a Heurige dinner"
    },
    {
      "ko": "프라하 구시가지 · 카를교 · 온천 콜로나다",
      "en": "Prague old town, Charles Bridge and the colonnade"
    }
  ],
  "days": [
    {
      "n": 1,
      "title": {
        "ko": "인천 → 비엔나",
        "en": "Incheon → Vienna"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:30",
          "text": {
            "ko": "인천국제공항 집결 · 출국 수속",
            "en": "Meet at Incheon airport for check-in"
          }
        },
        {
          "t": "11:55",
          "text": {
            "ko": "KE937 인천 출발",
            "en": "KE937 departs Incheon"
          }
        },
        {
          "t": "16:55",
          "text": {
            "ko": "비엔나 국제공항 도착 · 가이드 미팅",
            "en": "Arrive Vienna, meet the guide"
          }
        },
        {
          "t": "18:00",
          "text": {
            "ko": "호이리게 이동 — 와인과 함께하는 오스트리아 전통식 (그린칭)",
            "en": "To a Heurige in Grinzing for Austrian dishes with new wine"
          }
        },
        {
          "t": "20:00",
          "text": {
            "ko": "호텔 투숙 · 휴식",
            "en": "Hotel check-in and rest"
          }
        }
      ],
      "meals": {
        "b": "",
        "l": {
          "ko": "기내식",
          "en": "In-flight"
        },
        "d": {
          "ko": "호이리게 특식 + 와인 1잔",
          "en": "Heurige dinner with a glass of wine"
        }
      },
      "stay": {
        "name": {
          "ko": "HILTON 5성 또는 BOSAI 4성",
          "en": "HILTON 5-star or BOSAI 4-star"
        },
        "grade": "5",
        "area": {
          "ko": "비엔나",
          "en": "Vienna"
        }
      },
      "move": "KE937"
    },
    {
      "n": 2,
      "title": {
        "ko": "비엔나 반일관광 + 라운딩",
        "en": "Vienna half-day tour + a round"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "호텔 조식 후 게르트너 거리 · 슈테판성당 · 호프부르크 왕궁(외관)",
            "en": "Breakfast, then Gärtnerstrasse, St Stephen’s and the Hofburg exterior"
          }
        },
        {
          "t": "12:00",
          "text": {
            "ko": "중식 — 현지식 · 골프장 이동",
            "en": "Lunch — local dishes, then to the course"
          }
        },
        {
          "t": "13:30",
          "text": {
            "ko": "DIAMOND COUNTRY CLUB 18홀 (유러피언 투어 코스) 또는 FONTANA GC 18홀",
            "en": "18 holes at Diamond Country Club (European Tour) or Fontana GC"
          }
        },
        {
          "t": "18:30",
          "text": {
            "ko": "석식 — 한식 · 호텔",
            "en": "Dinner — Korean, then the hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "한식",
          "en": "Korean"
        }
      },
      "stay": {
        "name": {
          "ko": "HILTON 5성 또는 BOSAI 4성",
          "en": "HILTON 5-star or BOSAI 4-star"
        },
        "grade": "5",
        "area": {
          "ko": "비엔나",
          "en": "Vienna"
        }
      },
      "move": ""
    },
    {
      "n": 3,
      "title": {
        "ko": "판도르프 아울렛 → 프라하",
        "en": "Pandorf outlet → Prague"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:30",
          "text": {
            "ko": "DESIGNER OUTLET PANDORF — 160여 브랜드 · 30~70% 할인 · 세금환급",
            "en": "Designer Outlet Pandorf — 160 brands, 30–70% off, tax refund"
          }
        },
        {
          "t": "12:30",
          "text": {
            "ko": "중식 — 자유식 · 프라하 이동 (약 4시간)",
            "en": "Lunch on your own, then drive to Prague (about 4 hours)"
          }
        },
        {
          "t": "18:00",
          "text": {
            "ko": "석식 — 현지식 · 호텔 투숙",
            "en": "Dinner — local dishes, hotel check-in"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "자유식",
          "en": "Own arrangement"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "CORINTHIA 5성 또는 PANORAMA 4성",
          "en": "CORINTHIA 5-star or PANORAMA 4-star"
        },
        "grade": "5",
        "area": {
          "ko": "프라하",
          "en": "Prague"
        }
      },
      "move": ""
    },
    {
      "n": 4,
      "title": {
        "ko": "프라하 반일관광 + 라운딩",
        "en": "Prague half-day tour + a round"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "바츨라프 광장 · 화약탑 · 구시가지 광장 · 틴교회 · 카를교 · 트램 체험",
            "en": "Wenceslas Square, Powder Tower, Old Town Square, Tyn church, Charles Bridge and a tram ride"
          }
        },
        {
          "t": "12:30",
          "text": {
            "ko": "중식 — 한식 · 골프장 이동",
            "en": "Lunch — Korean, then to the course"
          }
        },
        {
          "t": "14:00",
          "text": {
            "ko": "PRAHA CITY GOLF VINOR 18홀 — 6,589m 챔피언 코스",
            "en": "18 holes at Praha City Golf Vinar — a 6,589 m championship course"
          }
        },
        {
          "t": "18:30",
          "text": {
            "ko": "석식 — 타타르스케·콜레노 특식 · 호텔",
            "en": "Dinner — tatarská and koleno specialities, then the hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "한식",
          "en": "Korean"
        },
        "d": {
          "ko": "특식 타타르스케·콜레노",
          "en": "Tatarská and koleno"
        }
      },
      "stay": {
        "name": {
          "ko": "CORINTHIA 5성 또는 PANORAMA 4성",
          "en": "CORINTHIA 5-star or PANORAMA 4-star"
        },
        "grade": "5",
        "area": {
          "ko": "프라하",
          "en": "Prague"
        }
      },
      "move": ""
    },
    {
      "n": 5,
      "title": {
        "ko": "카를로비바리 — 라운딩 · 온천 콜로나다",
        "en": "Karlovy Vary — a round and the hot-spring colonnade"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "호텔 조식 후 카를로비바리 이동 · GOLF RESORT KARLOVY VARY 18홀",
            "en": "Breakfast, drive to Karlovy Vary and 18 holes at the Golf Resort Karlovy Vary"
          }
        },
        {
          "t": "12:30",
          "text": {
            "ko": "클럽하우스 중식",
            "en": "Lunch at the clubhouse"
          }
        },
        {
          "t": "14:00",
          "text": {
            "ko": "CIELNY GOLF & WELLNESS RESORT 18홀 (par 70)",
            "en": "18 holes at Cielny Golf & Wellness Resort (par 70)"
          }
        },
        {
          "t": "16:30",
          "text": {
            "ko": "카를로비바리 온천 콜로나다 · 카를 4세 온천수",
            "en": "The Karlovy Vary colonnade and Charles IV springs"
          }
        },
        {
          "t": "19:00",
          "text": {
            "ko": "석식 — 삼겹살 특식 · 프라하 복귀",
            "en": "Dinner — Korean pork belly, back to Prague"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "클럽하우스",
          "en": "Clubhouse"
        },
        "d": {
          "ko": "삼겹살 특식",
          "en": "Korean pork belly"
        }
      },
      "stay": {
        "name": {
          "ko": "CORINTHIA 5성 또는 PANORAMA 4성",
          "en": "CORINTHIA 5-star or PANORAMA 4-star"
        },
        "grade": "5",
        "area": {
          "ko": "프라하",
          "en": "Prague"
        }
      },
      "move": ""
    },
    {
      "n": 6,
      "title": {
        "ko": "프라하 자유시간 → 출국",
        "en": "Prague free time → departure"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "호텔 조식 · 프라하 시내 자유시간 (구시가지 · 쇼핑)",
            "en": "Breakfast and free time in Prague (old town and shopping)"
          }
        },
        {
          "t": "15:30",
          "text": {
            "ko": "공항 이동 · 출국 수속",
            "en": "To the airport for check-in"
          }
        },
        {
          "t": "18:50",
          "text": {
            "ko": "KE936 프라하 출발",
            "en": "KE936 departs Prague"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "자유식",
          "en": "Own arrangement"
        },
        "d": {
          "ko": "기내식",
          "en": "In-flight"
        }
      },
      "stay": null,
      "move": "KE936"
    },
    {
      "n": 7,
      "title": {
        "ko": "인천 도착",
        "en": "Arrive Incheon"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "14:20",
          "text": {
            "ko": "인천국제공항 도착 · 해산",
            "en": "Arrive Incheon, tour ends"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "기내식",
          "en": "In-flight"
        },
        "l": "",
        "d": ""
      },
      "stay": null,
      "move": ""
    }
  ],
  "hotels": [
    {
      "name": {
        "ko": "HILTON 비엔나 또는 BOSAI (5성/4성 선택)",
        "en": "HILTON Vienna or BOSAI (5- or 4-star)"
      },
      "grade": "5",
      "area": {
        "ko": "비엔나",
        "en": "Vienna"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식 뷔페",
          "en": "Breakfast buffet"
        },
        {
          "ko": "피트니스·사우나",
          "en": "Fitness and sauna"
        }
      ],
      "note": {
        "ko": "일급(5성)과 특급(4성) 중 선택 가능하며, 확정 호텔명은 예약 시 안내드립니다.",
        "en": "Choose 5- or 4-star; the final hotel is confirmed at booking."
      },
      "nights": 2
    },
    {
      "name": {
        "ko": "CORINTHIA 프라하 또는 PANORAMA (5성/4성 선택)",
        "en": "CORINTHIA Prague or PANORAMA (5- or 4-star)"
      },
      "grade": "5",
      "area": {
        "ko": "프라하 시내",
        "en": "Central Prague"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식 뷔페",
          "en": "Breakfast buffet"
        },
        {
          "ko": "구시가지 도보권",
          "en": "Walking distance to the old town"
        }
      ],
      "note": {
        "ko": "성수기에는 같은 등급의 다른 호텔로 배정될 수 있습니다.",
        "en": "In peak season a hotel of the same grade may be used."
      },
      "nights": 3
    }
  ],
  "meals": {
    "special": [
      {
        "name": {
          "ko": "호이리게 정식",
          "en": "Heurige dinner"
        },
        "desc": {
          "ko": "그린칭 마을의 햇와인과 함께하는 오스트리아 전통요리. 1137년부터 이어진 선술집에서 맛봅니다.",
          "en": "Austrian home cooking with new wine in Grinzing, at a tavern trading since 1137."
        }
      },
      {
        "name": {
          "ko": "타타르스케 · 콜레노",
          "en": "Tatarská and koleno"
        },
        "desc": {
          "ko": "체코식 육회 요리와 맥주로 삶은 돼지 족발 요리.",
          "en": "Czech steak tartare and beer-braised pork knee."
        }
      }
    ]
  }
},
  /* MTA-WD-ESP8 */
  "MTA-WD-ESP8": {
  "hotelGrade": {
    "ko": "4성",
    "en": "4-star"
  },
  "points": [
    {
      "ko": "몬세라트 수도원 · 검은 성모상 · 편도 케이블카",
      "en": "Montserrat, the Black Madonna and the one-way cable car"
    },
    {
      "ko": "성가족성당 · 구엘공원",
      "en": "Sagrada Família and Park Güell"
    },
    {
      "ko": "알함브라 궁전 (나사리 궁 포함)",
      "en": "The Alhambra with the Nasrid palaces"
    },
    {
      "ko": "세비야 대성당 · 코르도바 메스키타 · 톨레도 대성당",
      "en": "Sevilla cathedral, Córdoba Mezquita and Toledo cathedral"
    },
    {
      "ko": "프라도 미술관 · 산토토메 교회",
      "en": "The Prado and Santo Tomé"
    },
    {
      "ko": "노쇼핑 · 노옵션 · 노팁 · 시티택스 포함",
      "en": "No shopping, no options, no tips; city tax included"
    }
  ],
  "days": [
    {
      "n": 1,
      "title": {
        "ko": "인천 → 바르셀로나",
        "en": "Incheon → Barcelona"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "—",
          "text": {
            "ko": "인천국제공항 집결 · 티웨이 항공편으로 바르셀로나 이동 (직항)",
            "en": "Meet at Incheon and fly T-way nonstop to Barcelona"
          }
        },
        {
          "t": "—",
          "text": {
            "ko": "바르셀로나 도착 · 가이드 미팅 · 호텔 이동 · 휴식",
            "en": "Arrive Barcelona, meet the guide, transfer and rest"
          }
        }
      ],
      "meals": {
        "b": "",
        "l": {
          "ko": "기내식",
          "en": "In-flight"
        },
        "d": {
          "ko": "기내식 또는 현지식",
          "en": "In-flight or local"
        }
      },
      "stay": {
        "name": {
          "ko": "바르셀로나 4성 호텔",
          "en": "4-star hotel in Barcelona"
        },
        "grade": "4",
        "area": {
          "ko": "바르셀로나",
          "en": "Barcelona"
        }
      },
      "move": ""
    },
    {
      "n": 2,
      "title": {
        "ko": "바르셀로나 — 몬세라트 · 성가족성당 · 구엘공원",
        "en": "Barcelona — Montserrat, Sagrada Família, Park Güell"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "몬세라트 수도원 — 검은 성모상 · 편도 케이블카 · 산상 전망",
            "en": "Montserrat — the Black Madonna, one-way cable car and mountain views"
          }
        },
        {
          "t": "12:30",
          "text": {
            "ko": "중식 — 현지식",
            "en": "Lunch — local dishes"
          }
        },
        {
          "t": "14:30",
          "text": {
            "ko": "성가족성당 (내부) · 구엘공원",
            "en": "Sagrada Família interior and Park Güell"
          }
        },
        {
          "t": "17:30",
          "text": {
            "ko": "그라시아 거리 산책 · 석식 · 호텔",
            "en": "Walk Gràcia and Passeig de Gràcia, dinner and hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "바르셀로나 4성 호텔",
          "en": "4-star hotel in Barcelona"
        },
        "grade": "4",
        "area": {
          "ko": "바르셀로나",
          "en": "Barcelona"
        }
      },
      "move": ""
    },
    {
      "n": 3,
      "title": {
        "ko": "발렌시아 — 구시가지 · 세라노 탑",
        "en": "Valencia — old town and the Serranos towers"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "바르셀로나 출발 · 발렌시아 이동 (약 3시간 30분)",
            "en": "Depart Barcelona for Valencia (about 3 h 30 min)"
          }
        },
        {
          "t": "12:30",
          "text": {
            "ko": "중식 — 빠에야 현지식",
            "en": "Lunch — local paella"
          }
        },
        {
          "t": "14:00",
          "text": {
            "ko": "발렌시아 대성당 · 세라노 탑 · 중앙시장 · 예술과학도시 외관",
            "en": "Valencia cathedral, Serranos towers, Central Market and the City of Arts exterior"
          }
        },
        {
          "t": "18:00",
          "text": {
            "ko": "석식 · 호텔",
            "en": "Dinner and hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "빠에야",
          "en": "Paella"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "발렌시아 4성 호텔",
          "en": "4-star hotel in Valencia"
        },
        "grade": "4",
        "area": {
          "ko": "발렌시아",
          "en": "Valencia"
        }
      },
      "move": ""
    },
    {
      "n": 4,
      "title": {
        "ko": "그라나다 — 알함브라 궁전",
        "en": "Granada — the Alhambra"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "08:30",
          "text": {
            "ko": "발렌시아 출발 · 그라나다 이동 (약 4시간 30분)",
            "en": "Depart Valencia for Granada (about 4 h 30 min)"
          }
        },
        {
          "t": "13:00",
          "text": {
            "ko": "중식 — 현지식",
            "en": "Lunch — local dishes"
          }
        },
        {
          "t": "14:30",
          "text": {
            "ko": "알함브라 궁전 (나사리 궁 포함) · 헤네랄리페 · 알바이신 전망",
            "en": "The Alhambra with the Nasrid palaces, Generalife and the Albaicín view"
          }
        },
        {
          "t": "19:00",
          "text": {
            "ko": "석식 — 현지식 · 호텔",
            "en": "Dinner — local dishes, then the hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "그라나다 4성 호텔",
          "en": "4-star hotel in Granada"
        },
        "grade": "4",
        "area": {
          "ko": "그라나다",
          "en": "Granada"
        }
      },
      "move": ""
    },
    {
      "n": 5,
      "title": {
        "ko": "세비야 — 대성당 · 산토토메 · 스페인 광장",
        "en": "Sevilla — cathedral, Santo Tomé and Plaza de España"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "그라나다 출발 · 세비야 이동 (약 3시간)",
            "en": "Depart Granada for Sevilla (about 3 hours)"
          }
        },
        {
          "t": "12:30",
          "text": {
            "ko": "중식 — 현지식",
            "en": "Lunch — local dishes"
          }
        },
        {
          "t": "14:00",
          "text": {
            "ko": "세비야 대성당 · 히랄다 탑 · 산토토메 교회",
            "en": "Sevilla cathedral, the Giralda and Santo Tomé church"
          }
        },
        {
          "t": "16:30",
          "text": {
            "ko": "스페인 광장 · 마리아 루이사 공원",
            "en": "Plaza de España and María Luisa park"
          }
        },
        {
          "t": "19:00",
          "text": {
            "ko": "석식 · 호텔",
            "en": "Dinner and hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "세비야 4성 호텔",
          "en": "4-star hotel in Sevilla"
        },
        "grade": "4",
        "area": {
          "ko": "세비야",
          "en": "Sevilla"
        }
      },
      "move": ""
    },
    {
      "n": 6,
      "title": {
        "ko": "코르도바 → 마드리드",
        "en": "Córdoba → Madrid"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "08:30",
          "text": {
            "ko": "세비야 출발 · 코르도바 이동 (약 1시간 30분)",
            "en": "Depart Sevilla for Córdoba (about 1 h 30 min)"
          }
        },
        {
          "t": "10:00",
          "text": {
            "ko": "코르도바 메스키타 · 유대인 거리",
            "en": "The Mezquita and the Judería"
          }
        },
        {
          "t": "12:30",
          "text": {
            "ko": "중식 — 현지식 · 마드리드 이동 (약 4시간)",
            "en": "Lunch — local dishes, then drive to Madrid (about 4 hours)"
          }
        },
        {
          "t": "18:00",
          "text": {
            "ko": "마드리드 도착 · 그란 비아 산책 · 석식 · 호텔",
            "en": "Arrive Madrid, walk Gran Vía, dinner and hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "마드리드 4성 호텔",
          "en": "4-star hotel in Madrid"
        },
        "grade": "4",
        "area": {
          "ko": "마드리드",
          "en": "Madrid"
        }
      },
      "move": ""
    },
    {
      "n": 7,
      "title": {
        "ko": "마드리드 — 프라도 미술관 · 왕궁 · 톨레도",
        "en": "Madrid — the Prado, Royal Palace and Toledo"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "프라도 미술관 (내부) · 마요르 광장 · 왕궁(외관)",
            "en": "The Prado interior, Plaza Mayor and the Royal Palace exterior"
          }
        },
        {
          "t": "12:30",
          "text": {
            "ko": "중식 — 현지식 · 톨레도 이동 (약 1시간)",
            "en": "Lunch — local dishes, then to Toledo (about 1 hour)"
          }
        },
        {
          "t": "14:30",
          "text": {
            "ko": "톨레도 대성당 · 유대인 지구 · 산 마르틴 다리 전망",
            "en": "Toledo cathedral, the Jewish quarter and the San Martín bridge view"
          }
        },
        {
          "t": "19:00",
          "text": {
            "ko": "석식 — 송별 만찬 · 호텔",
            "en": "Farewell dinner and hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "송별 만찬",
          "en": "Farewell dinner"
        }
      },
      "stay": {
        "name": {
          "ko": "마드리드 4성 호텔",
          "en": "4-star hotel in Madrid"
        },
        "grade": "4",
        "area": {
          "ko": "마드리드",
          "en": "Madrid"
        }
      },
      "move": ""
    },
    {
      "n": 8,
      "title": {
        "ko": "마드리드 → 바르셀로나 · 출국",
        "en": "Madrid → Barcelona · departure"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "호텔 조식 · 바르셀로나 이동",
            "en": "Breakfast, then transfer to Barcelona"
          }
        },
        {
          "t": "13:00",
          "text": {
            "ko": "중식 — 자유식 · 카탈루냐 광장 · 람블라스 산책",
            "en": "Lunch on your own, Plaça de Catalunya and Las Ramblas"
          }
        },
        {
          "t": "17:00",
          "text": {
            "ko": "바르셀로나 공항 이동 · 출국 수속",
            "en": "To Barcelona airport for check-in"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "자유식",
          "en": "Own arrangement"
        },
        "d": {
          "ko": "기내식",
          "en": "In-flight"
        }
      },
      "stay": null,
      "move": ""
    },
    {
      "n": 9,
      "title": {
        "ko": "인천 도착",
        "en": "Arrive Incheon"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "—",
          "text": {
            "ko": "인천국제공항 도착 · 해산",
            "en": "Arrive Incheon, tour ends"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "기내식",
          "en": "In-flight"
        },
        "l": "",
        "d": ""
      },
      "stay": null,
      "move": ""
    }
  ],
  "hotels": [
    {
      "name": {
        "ko": "스페인 일주 4성 호텔 (도시별)",
        "en": "4-star hotels across Spain by city"
      },
      "grade": "4",
      "area": {
        "ko": "도심 20~30분 (바르셀로나·발렌시아·그라나다·세비야·마드리드)",
        "en": "Within 20–30 min of each city centre"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식 뷔페",
          "en": "Breakfast buffet"
        },
        {
          "ko": "무료 Wi-Fi",
          "en": "Free Wi-Fi"
        }
      ],
      "note": {
        "ko": "단체 인원(40~45인)에 맞춰 같은 등급 호텔로 확정되며, 확정 호텔명·객실은 예약 시 안내드립니다.",
        "en": "Hotels are confirmed for the group size (40–45) at the same grade; names and rooms are given at booking."
      },
      "nights": 7
    }
  ],
  "meals": {
    "special": [
      {
        "name": {
          "ko": "빠에야",
          "en": "Paella"
        },
        "desc": {
          "ko": "발렌시아에서 먹는 지중해 쌀 요리 정식.",
          "en": "The Valencian rice dish, served at its source."
        }
      }
    ]
  }
},
  /* MTA-WD-ALA5 */
  "MTA-WD-ALA5": {
  "hotelGrade": {
    "ko": "5성",
    "en": "5-star"
  },
  "points": [
    {
      "ko": "꼭자일라우 2,450m 종주",
      "en": "Kok-Zhailau ridge at 2,450 m"
    },
    {
      "ko": "침블락 3단계 곤돌라 · 믠즐끼 빙하 3,100m",
      "en": "Shymbulak three-stage gondola and the Mynzhilky glacier, 3,100 m"
    },
    {
      "ko": "빅알마티 호수 전망대 2,600m",
      "en": "Big Almaty Lake viewpoint at 2,600 m"
    },
    {
      "ko": "아라산 사우나 스파",
      "en": "Araasan sauna and spa"
    },
    {
      "ko": "매일 전용차량 · 한국어 가이드",
      "en": "Private vehicle and Korean-speaking guide daily"
    }
  ],
  "days": [
    {
      "n": 1,
      "title": {
        "ko": "인천 → 알마티",
        "en": "Incheon → Almaty"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "11:40",
          "text": {
            "ko": "KC910 인천 출발",
            "en": "KC910 departs Incheon"
          }
        },
        {
          "t": "14:50",
          "text": {
            "ko": "알마티 도착 (현지 시각) · 가이드 미팅",
            "en": "Arrive Almaty local time, meet the guide"
          }
        },
        {
          "t": "15:30",
          "text": {
            "ko": "전용차량으로 호텔 이동 · 체크인",
            "en": "Private transfer and hotel check-in"
          }
        },
        {
          "t": "18:30",
          "text": {
            "ko": "저녁식사 — 현지식",
            "en": "Dinner — local dishes"
          }
        },
        {
          "t": "20:00",
          "text": {
            "ko": "호텔 복귀 · 휴식",
            "en": "Back to the hotel and rest"
          }
        }
      ],
      "meals": {
        "b": "",
        "l": {
          "ko": "기내식",
          "en": "In-flight"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "RAXAT PALACE 호텔 또는 동급 (준5성)",
          "en": "RAXAT PALACE or similar (near 5-star)"
        },
        "grade": "5",
        "area": {
          "ko": "알마티 시내",
          "en": "Central Almaty"
        }
      },
      "move": "KC910"
    },
    {
      "n": 2,
      "title": {
        "ko": "꼭자일라우 종주 (2,450m)",
        "en": "Kok-Zhailau ridge (2,450 m)"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "07:30",
          "text": {
            "ko": "호텔 조식",
            "en": "Breakfast at the hotel"
          }
        },
        {
          "t": "08:30",
          "text": {
            "ko": "메데우 입구 이동",
            "en": "Transfer to the Medeu trailhead"
          }
        },
        {
          "t": "09:00",
          "text": {
            "ko": "트레킹 시작 — 꼭자일라우(2,450m) 종주",
            "en": "Trek starts — the Kok-Zhailau ridge, 2,450 m"
          }
        },
        {
          "t": "12:30",
          "text": {
            "ko": "점심 — 간편식 (산상)",
            "en": "Lunch — packed meal on the mountain"
          }
        },
        {
          "t": "16:00",
          "text": {
            "ko": "트레킹 종료 · 호텔 이동",
            "en": "Trek ends, transfer to the hotel"
          }
        },
        {
          "t": "18:30",
          "text": {
            "ko": "저녁식사 — 현지식 · 호텔 복귀",
            "en": "Dinner — local dishes, back to the hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "간편식",
          "en": "Packed"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "RAXAT PALACE 호텔 또는 동급",
          "en": "RAXAT PALACE or similar"
        },
        "grade": "5",
        "area": {
          "ko": "알마티 시내",
          "en": "Central Almaty"
        }
      },
      "move": ""
    },
    {
      "n": 3,
      "title": {
        "ko": "침블락 → 믠즐끼 빙하 (3,100m)",
        "en": "Shymbulak → Mynzhilky glacier (3,100 m)"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "07:30",
          "text": {
            "ko": "호텔 조식",
            "en": "Breakfast at the hotel"
          }
        },
        {
          "t": "08:30",
          "text": {
            "ko": "메데우 이동",
            "en": "Transfer to Medeu"
          }
        },
        {
          "t": "09:00",
          "text": {
            "ko": "케이블카 탑승 → 침블락",
            "en": "Cable car up to Shymbulak"
          }
        },
        {
          "t": "09:30",
          "text": {
            "ko": "트레킹 — 믠즐끼(3,100m) 빙하 감상",
            "en": "Trek to the Mynzhilky glacier at 3,100 m"
          }
        },
        {
          "t": "12:30",
          "text": {
            "ko": "점심 — 간편식",
            "en": "Lunch — packed meal"
          }
        },
        {
          "t": "15:30",
          "text": {
            "ko": "하산 · 차량 이동",
            "en": "Descend and transfer"
          }
        },
        {
          "t": "16:30",
          "text": {
            "ko": "저녁식사 — 한식 삼겹살",
            "en": "Dinner — Korean pork belly"
          }
        },
        {
          "t": "18:00",
          "text": {
            "ko": "호텔 복귀 · 휴식",
            "en": "Back to the hotel and rest"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "간편식",
          "en": "Packed"
        },
        "d": {
          "ko": "한식",
          "en": "Korean"
        }
      },
      "stay": {
        "name": {
          "ko": "RAXAT PALACE 호텔 또는 동급",
          "en": "RAXAT PALACE or similar"
        },
        "grade": "5",
        "area": {
          "ko": "알마티 시내",
          "en": "Central Almaty"
        }
      },
      "move": ""
    },
    {
      "n": 4,
      "title": {
        "ko": "빅알마티 호수 → 사우나 → 출국",
        "en": "Big Almaty Lake → spa → departure"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "07:30",
          "text": {
            "ko": "호텔 조식",
            "en": "Breakfast at the hotel"
          }
        },
        {
          "t": "08:30",
          "text": {
            "ko": "빅알마티 호수로 이동 · 트레킹 시작",
            "en": "Transfer to Big Almaty Lake and start the trek"
          }
        },
        {
          "t": "09:00",
          "text": {
            "ko": "호수 전망대(2,600m) 트레킹",
            "en": "Trek to the lake viewpoint at 2,600 m"
          }
        },
        {
          "t": "12:30",
          "text": {
            "ko": "점심 — 간편식",
            "en": "Lunch — packed meal"
          }
        },
        {
          "t": "15:00",
          "text": {
            "ko": "트레킹 종료 · 시내 이동",
            "en": "Trek ends, back to the city"
          }
        },
        {
          "t": "16:00",
          "text": {
            "ko": "아라산 사우나 스파",
            "en": "Araasan sauna and spa"
          }
        },
        {
          "t": "18:30",
          "text": {
            "ko": "저녁식사 — 양갈비 현지식",
            "en": "Dinner — local lamb"
          }
        },
        {
          "t": "20:00",
          "text": {
            "ko": "공항 이동 준비 · 22:30 공항 도착 · 출국 수속",
            "en": "Prepare for the airport, arrive 22:30 for check-in"
          }
        },
        {
          "t": "00:25",
          "text": {
            "ko": "KC909 알마티 출발 (기내 숙박)",
            "en": "KC909 departs Almaty (night on board)"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "간편식",
          "en": "Packed"
        },
        "d": {
          "ko": "현지식 양갈비",
          "en": "Local lamb"
        }
      },
      "stay": null,
      "move": "KC909"
    },
    {
      "n": 5,
      "title": {
        "ko": "인천 도착",
        "en": "Arrive Incheon"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:10",
          "text": {
            "ko": "인천국제공항 도착 · 해산",
            "en": "Arrive Incheon, tour ends"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "기내식",
          "en": "In-flight"
        },
        "l": "",
        "d": ""
      },
      "stay": null,
      "move": ""
    }
  ],
  "hotels": [
    {
      "name": {
        "ko": "RAXAT PALACE 호텔 (준5성) 또는 동급",
        "en": "RAXAT PALACE (near 5-star) or similar"
      },
      "grade": "5",
      "area": {
        "ko": "알마티 시내",
        "en": "Central Almaty"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식 뷔페",
          "en": "Breakfast buffet"
        },
        {
          "ko": "레스토랑·바",
          "en": "Restaurant and bar"
        },
        {
          "ko": "무료 Wi-Fi",
          "en": "Free Wi-Fi"
        }
      ],
      "note": {
        "ko": "확정 호텔명·객실은 예약 확정 시 안내드립니다.",
        "en": "Final hotel names and rooms are confirmed at booking."
      },
      "nights": 3
    }
  ],
  "meals": {
    "special": [
      {
        "name": {
          "ko": "한식 삼겹살 · 양갈비",
          "en": "Korean pork belly and local lamb"
        },
        "desc": {
          "ko": "트레킹 후 현지 식당에서 제공하는 한식과 카자흐 전통 양갈비.",
          "en": "Korean dishes and Kazakh lamb served after the trek days."
        }
      }
    ]
  }
},
  /* MTA-WD-ALG5 */
  "MTA-WD-ALG5": {
  "hotelGrade": {
    "ko": "5성",
    "en": "5-star"
  },
  "points": [
    {
      "ko": "누르따우 CC 18홀 2회 · 자일라우 CC 1회",
      "en": "Two 18-hole rounds at Nurtau and one at Zhailau"
    },
    {
      "ko": "5성 라핫팰리스 또는 4성 세라인 선택",
      "en": "Choose Rahat Palace 5-star or Serain 4-star"
    },
    {
      "ko": "젠코바 성당 · 젤레니바자르 시장",
      "en": "Zenkov cathedral and the Green Bazaar"
    },
    {
      "ko": "샤슬릭 · 카자흐 전통식 · 한식",
      "en": "Shashlik, Kazakh dishes and Korean meals"
    },
    {
      "ko": "4박 6일 · 5박 7일 확장 가능",
      "en": "Extendable to 4N6D or 5N7D"
    }
  ],
  "days": [
    {
      "n": 1,
      "title": {
        "ko": "인천 → 알마티",
        "en": "Incheon → Almaty"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "16:00",
          "text": {
            "ko": "인천국제공항 집결 · 출국 수속",
            "en": "Meet at Incheon airport for check-in"
          }
        },
        {
          "t": "18:15",
          "text": {
            "ko": "OZ577 인천 출발",
            "en": "OZ577 departs Incheon"
          }
        },
        {
          "t": "20:50",
          "text": {
            "ko": "알마티 도착 · 가이드 미팅 · 호텔 이동",
            "en": "Arrive Almaty, meet the guide and transfer"
          }
        },
        {
          "t": "22:00",
          "text": {
            "ko": "호텔 투숙 · 휴식",
            "en": "Hotel check-in and rest"
          }
        }
      ],
      "meals": {
        "b": "",
        "l": {
          "ko": "기내식",
          "en": "In-flight"
        },
        "d": {
          "ko": "기내식",
          "en": "In-flight"
        }
      },
      "stay": {
        "name": {
          "ko": "라핫팰리스(5성) 또는 세라인(4성) 또는 동급",
          "en": "Rahat Palace 5-star or Serain 4-star or similar"
        },
        "grade": "5",
        "area": {
          "ko": "알마티 시내",
          "en": "Central Almaty"
        }
      },
      "move": "OZ577"
    },
    {
      "n": 2,
      "title": {
        "ko": "누르따우 18홀 · 젠코바 성당",
        "en": "Nurtau 18 holes and Zenkov cathedral"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "07:30",
          "text": {
            "ko": "호텔 조식",
            "en": "Breakfast at the hotel"
          }
        },
        {
          "t": "09:00",
          "text": {
            "ko": "누르따우 CC 18홀 라운딩 (그린피 포함)",
            "en": "18 holes at Nurtau CC, green fee included"
          }
        },
        {
          "t": "12:30",
          "text": {
            "ko": "클럽하우스 중식 (현지 결제)",
            "en": "Clubhouse lunch, paid locally"
          }
        },
        {
          "t": "15:00",
          "text": {
            "ko": "젠코바 성당 — 대지진을 견딘 목조 성당",
            "en": "Zenkov cathedral, the wooden church that survived the earthquake"
          }
        },
        {
          "t": "18:30",
          "text": {
            "ko": "저녁식사 — 한식 · 호텔",
            "en": "Dinner — Korean, back to the hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "불포함",
          "en": "Not included"
        },
        "d": {
          "ko": "한식",
          "en": "Korean"
        }
      },
      "stay": {
        "name": {
          "ko": "라핫팰리스(5성) 또는 세라인(4성) 또는 동급",
          "en": "Rahat Palace or Serain or similar"
        },
        "grade": "5",
        "area": {
          "ko": "알마티 시내",
          "en": "Central Almaty"
        }
      },
      "move": ""
    },
    {
      "n": 3,
      "title": {
        "ko": "자일라우 18홀 · 젤레니바자르",
        "en": "Zhailau 18 holes and the Green Bazaar"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "07:30",
          "text": {
            "ko": "호텔 조식",
            "en": "Breakfast at the hotel"
          }
        },
        {
          "t": "09:00",
          "text": {
            "ko": "자일라우 CC 18홀 라운딩 (그린피 포함)",
            "en": "18 holes at Zhailau CC, green fee included"
          }
        },
        {
          "t": "12:30",
          "text": {
            "ko": "클럽하우스 중식 (현지 결제)",
            "en": "Clubhouse lunch, paid locally"
          }
        },
        {
          "t": "15:00",
          "text": {
            "ko": "젤레니바자르 — 알마티 최대 재래시장 (고려인 상인)",
            "en": "Green Bazaar — Almaty’s largest market, with Koryo-saram traders"
          }
        },
        {
          "t": "18:30",
          "text": {
            "ko": "저녁식사 — 샤슬릭 · 호텔",
            "en": "Dinner — shashlik, back to the hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "불포함",
          "en": "Not included"
        },
        "d": {
          "ko": "샤슬릭 특식",
          "en": "Shashlik"
        }
      },
      "stay": {
        "name": {
          "ko": "라핫팰리스(5성) 또는 세라인(4성) 또는 동급",
          "en": "Rahat Palace or Serain or similar"
        },
        "grade": "5",
        "area": {
          "ko": "알마티 시내",
          "en": "Central Almaty"
        }
      },
      "move": ""
    },
    {
      "n": 4,
      "title": {
        "ko": "누르따우 18홀 · 아르바트 거리 → 출국",
        "en": "Nurtau 18 holes, Arbat street → departure"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "07:30",
          "text": {
            "ko": "호텔 조식",
            "en": "Breakfast at the hotel"
          }
        },
        {
          "t": "09:00",
          "text": {
            "ko": "누르따우 CC 18홀 라운딩 (그린피 포함)",
            "en": "18 holes at Nurtau CC, green fee included"
          }
        },
        {
          "t": "12:30",
          "text": {
            "ko": "클럽하우스 중식 (현지 결제)",
            "en": "Clubhouse lunch, paid locally"
          }
        },
        {
          "t": "15:00",
          "text": {
            "ko": "아르바트 거리 — 알마티의 명동",
            "en": "Arbat street — Almaty’s Myeongdong"
          }
        },
        {
          "t": "18:30",
          "text": {
            "ko": "저녁식사 후 공항 이동 · OZ578 22:10 출발",
            "en": "Dinner, then the airport for OZ578 at 22:10"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "불포함",
          "en": "Not included"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": null,
      "move": "OZ578"
    },
    {
      "n": 5,
      "title": {
        "ko": "인천 도착",
        "en": "Arrive Incheon"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "07:40",
          "text": {
            "ko": "인천국제공항 도착 · 해산",
            "en": "Arrive Incheon, tour ends"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "기내식",
          "en": "In-flight"
        },
        "l": "",
        "d": ""
      },
      "stay": null,
      "move": ""
    }
  ],
  "hotels": [
    {
      "name": {
        "ko": "라핫팰리스 호텔 (5성)",
        "en": "Rahat Palace Hotel (5-star)"
      },
      "grade": "5",
      "area": {
        "ko": "알마티 시내",
        "en": "Central Almaty"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식 뷔페",
          "en": "Breakfast buffet"
        },
        {
          "ko": "실내수영장·피트니스",
          "en": "Indoor pool and gym"
        }
      ],
      "note": {
        "ko": "4성 세라인 호텔을 고르시면 요금이 낮아집니다. 확정 호텔은 예약 시 안내드립니다.",
        "en": "Choosing the 4-star Serain lowers the rate; the final hotel is confirmed at booking."
      },
      "nights": 3
    },
    {
      "name": {
        "ko": "세라인 호텔 (4성)",
        "en": "Serain Hotel (4-star)"
      },
      "grade": "4",
      "area": {
        "ko": "알마티 시내",
        "en": "Central Almaty"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식 뷔페",
          "en": "Breakfast buffet"
        }
      ],
      "note": {
        "ko": "5성과 4성 중 선택 가능합니다.",
        "en": "Available as the 4-star alternative."
      },
      "nights": 3
    }
  ],
  "meals": {
    "special": [
      {
        "name": {
          "ko": "샤슬릭",
          "en": "Shashlik"
        },
        "desc": {
          "ko": "양갈비·닭꼬치·오리와 캅카스 샐러드, 하차푸리 치즈빵으로 나오는 카자흐 특식.",
          "en": "Lamb and chicken skewers, duck, Caucasus salads and khachapuri."
        }
      },
      {
        "name": {
          "ko": "카작 메뉴",
          "en": "Kazakh set"
        },
        "desc": {
          "ko": "베스파르막(말고기 수제비) · 쿠우르닥(양고기 감자조림) · 바우르사키 전통빵.",
          "en": "Beshbarmak, kuurdak and baursak."
        }
      }
    ]
  }
},
  /* MTA-WD-ALA6 */
  "MTA-WD-ALA6": {
  "hotelGrade": {
    "ko": "5성",
    "en": "5-star"
  },
  "points": [
    {
      "ko": "침블락 3단계 곤돌라 3,200m",
      "en": "Shymbulak three-stage gondola to 3,200 m"
    },
    {
      "ko": "차린 캐년 성의 계곡",
      "en": "Charyn Canyon’s Valley of Castles"
    },
    {
      "ko": "콜사이 호수 트레킹 · 카인디 호수",
      "en": "Kolsai lakes trek and Lake Kaindy"
    },
    {
      "ko": "콕토베 케이블카 · 젤레니바자르",
      "en": "Kok-Tobe cable car and the Green Bazaar"
    },
    {
      "ko": "노쇼핑 · 노옵션",
      "en": "No shopping, no optional tours"
    }
  ],
  "days": [
    {
      "n": 1,
      "title": {
        "ko": "인천 → 알마티",
        "en": "Incheon → Almaty"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "18:10",
          "text": {
            "ko": "OZ577 인천 출발",
            "en": "OZ577 departs Incheon"
          }
        },
        {
          "t": "20:40",
          "text": {
            "ko": "알마티 도착 · 가이드 미팅 · 호텔 투숙",
            "en": "Arrive Almaty, meet the guide, hotel check-in"
          }
        }
      ],
      "meals": {
        "b": "",
        "l": {
          "ko": "기내식",
          "en": "In-flight"
        },
        "d": {
          "ko": "기내식",
          "en": "In-flight"
        }
      },
      "stay": {
        "name": {
          "ko": "라핫팰리스(5성) 또는 그랜드밀돔(4성) 또는 동급",
          "en": "Rahat Palace 5-star or Grand Mildom 4-star or similar"
        },
        "grade": "5",
        "area": {
          "ko": "알마티 시내",
          "en": "Central Almaty"
        }
      },
      "move": "OZ577"
    },
    {
      "n": 2,
      "title": {
        "ko": "알마티 시내 · 침블락",
        "en": "Central Almaty and Shymbulak"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "중앙 역사 박물관 (중앙아시아 최대 규모)",
            "en": "Central State Museum, the largest in Central Asia"
          }
        },
        {
          "t": "11:00",
          "text": {
            "ko": "28인 판필로바 전사 공원 · 젠코바 성당",
            "en": "Panfilov park and Zenkov cathedral"
          }
        },
        {
          "t": "12:30",
          "text": {
            "ko": "중식 — 현지식",
            "en": "Lunch — local dishes"
          }
        },
        {
          "t": "14:00",
          "text": {
            "ko": "메데우 스케이트링크 · 침블락 리조트 — 3단계 곤돌라 (천산 3,200m)",
            "en": "Medeu rink and Shymbulak resort — three-stage gondola to 3,200 m"
          }
        },
        {
          "t": "18:30",
          "text": {
            "ko": "석식 — 현지식 · 호텔",
            "en": "Dinner — local dishes, back to the hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "라핫팰리스(5성) 또는 그랜드밀돔(4성) 또는 동급",
          "en": "Rahat Palace or Grand Mildom or similar"
        },
        "grade": "5",
        "area": {
          "ko": "알마티 시내",
          "en": "Central Almaty"
        }
      },
      "move": ""
    },
    {
      "n": 3,
      "title": {
        "ko": "차린 캐년 · 사티 마을",
        "en": "Charyn Canyon and Sati village"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "08:30",
          "text": {
            "ko": "호텔 출발 · 차린 캐년 이동 (215km · 약 3시간 30분)",
            "en": "Depart for Charyn Canyon (215 km, about 3 h 30 min)"
          }
        },
        {
          "t": "11:30",
          "text": {
            "ko": "이동 중 과일·채소 재래시장 · 중식",
            "en": "Fruit and vegetable market en route, then lunch"
          }
        },
        {
          "t": "14:00",
          "text": {
            "ko": "차린 캐년 — 성의 계곡 (Valley of Castles)",
            "en": "Charyn Canyon — the Valley of Castles"
          }
        },
        {
          "t": "16:30",
          "text": {
            "ko": "사티 마을 이동 (약 2시간) · 블랙 캐년",
            "en": "Transfer to Sati village (about 2 hours) via Black Canyon"
          }
        },
        {
          "t": "19:00",
          "text": {
            "ko": "석식 · 호텔 투숙 · 자유시간",
            "en": "Dinner, hotel check-in and free time"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "GRAND KOLSAY · SATY 호텔 · GRAND HAYAT 또는 동급",
          "en": "GRAND KOLSAY · SATY hotel · GRAND HAYAT or similar"
        },
        "grade": "4",
        "area": {
          "ko": "사티 마을",
          "en": "Sati village"
        }
      },
      "move": ""
    },
    {
      "n": 4,
      "title": {
        "ko": "카인디 호수 · 콜사이 호수 → 알마티",
        "en": "Lake Kaindy and the Kolsai lakes → Almaty"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "07:30",
          "text": {
            "ko": "호텔 조식",
            "en": "Breakfast at the hotel"
          }
        },
        {
          "t": "08:30",
          "text": {
            "ko": "카인디 호수로 이동 (약 30분) · 차량 변경 후 산길 30분 · 부르곤 10분 · 도보 20분",
            "en": "To Lake Kaindy (30 min), then a mountain road 30 min, Burkhon 10 min and a 20-min walk"
          }
        },
        {
          "t": "10:30",
          "text": {
            "ko": "카인디 호수 관광 — 대지진으로 형성된 수중 가문비나무 숲",
            "en": "Lake Kaindy — a spruce forest drowned by an earthquake"
          }
        },
        {
          "t": "12:30",
          "text": {
            "ko": "사티 마을 하산 · 중식",
            "en": "Descend to Sati village for lunch"
          }
        },
        {
          "t": "14:00",
          "text": {
            "ko": "콜사이 호수 (lower Kolsai) 트레킹 약 1시간",
            "en": "One-hour trek along the lower Kolsai lake"
          }
        },
        {
          "t": "16:00",
          "text": {
            "ko": "알마티 귀환 (약 4시간) · 석식 · 호텔",
            "en": "Return to Almaty (about 4 hours), dinner and hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "라핫팰리스(5성) 또는 그랜드밀돔(4성) 또는 동급",
          "en": "Rahat Palace or Grand Mildom or similar"
        },
        "grade": "5",
        "area": {
          "ko": "알마티 시내",
          "en": "Central Almaty"
        }
      },
      "move": ""
    },
    {
      "n": 5,
      "title": {
        "ko": "콕토베 · 시내 관광 → 출국",
        "en": "Kok-Tobe, city sightseeing → departure"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "콕토베 언덕 케이블카 — 알마티 시내 전망",
            "en": "Kok-Tobe cable car with the whole city below"
          }
        },
        {
          "t": "11:00",
          "text": {
            "ko": "초대 대통령공원 · 젤레니바자르 재래시장",
            "en": "First President’s park and the Green Bazaar"
          }
        },
        {
          "t": "12:30",
          "text": {
            "ko": "중식 — 현지식 · 아르바트 거리",
            "en": "Lunch — local dishes, then Arbat street"
          }
        },
        {
          "t": "18:30",
          "text": {
            "ko": "석식 후 공항 이동 · OZ578 23:10 출발",
            "en": "Dinner, then the airport for OZ578 at 23:10"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": null,
      "move": "OZ578"
    },
    {
      "n": 6,
      "title": {
        "ko": "인천 도착",
        "en": "Arrive Incheon"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "07:40",
          "text": {
            "ko": "인천국제공항 도착 · 해산",
            "en": "Arrive Incheon, tour ends"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "기내식",
          "en": "In-flight"
        },
        "l": "",
        "d": ""
      },
      "stay": null,
      "move": ""
    }
  ],
  "hotels": [
    {
      "name": {
        "ko": "라핫팰리스 호텔 (5성)",
        "en": "Rahat Palace Hotel (5-star)"
      },
      "grade": "5",
      "area": {
        "ko": "알마티 시내",
        "en": "Central Almaty"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식 뷔페",
          "en": "Breakfast buffet"
        },
        {
          "ko": "실내수영장·피트니스",
          "en": "Indoor pool and gym"
        }
      ],
      "note": {
        "ko": "4성 그랜드밀돔 선택 시 요금이 낮아집니다.",
        "en": "The 4-star Grand Mildom option lowers the rate."
      },
      "nights": 3
    },
    {
      "name": {
        "ko": "그랜드밀돔 호텔 (4성)",
        "en": "Grand Mildom Hotel (4-star)"
      },
      "grade": "4",
      "area": {
        "ko": "알마티 시내",
        "en": "Central Almaty"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식",
          "en": "Breakfast"
        }
      ],
      "note": {
        "ko": "5성과 4성 중 선택 가능합니다.",
        "en": "Available as the 4-star alternative."
      },
      "nights": 3
    },
    {
      "name": {
        "ko": "GRAND KOLSAY · SATY 호텔 (콜사이·사티)",
        "en": "GRAND KOLSAY · SATY hotel (Kolsai and Sati)"
      },
      "grade": "4",
      "area": {
        "ko": "사티 마을",
        "en": "Sati village"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식",
          "en": "Breakfast"
        }
      ],
      "note": {
        "ko": "산악 지역 숙소라 4성급 수준이며, 확정 호텔은 예약 시 안내드립니다.",
        "en": "A mountain-area hotel of 4-star standard; final names are confirmed at booking."
      },
      "nights": 1
    }
  ],
  "meals": {
    "special": []
  }
},
  /* MTA-WD-UZB6 */
  "MTA-WD-UZB6": {
  "hotelGrade": {
    "ko": "5성",
    "en": "5-star"
  },
  "points": [
    {
      "ko": "타슈켄트 레이크사이드 CC 4게임",
      "en": "Four rounds at Tashkent Lakeside"
    },
    {
      "ko": "사마르칸드 레기스탄 · 구르 에 아미르",
      "en": "Samarkand’s Registan and Gur-e-Amir"
    },
    {
      "ko": "고속열차 왕복 (아프로시욥)",
      "en": "Return high-speed train"
    },
    {
      "ko": "하즈라티 이맘 · 코칼다시 메드레세",
      "en": "Hazrati Imam and Kukeldash madrasah"
    },
    {
      "ko": "전담 가이드 옵션 (영어·한국어)",
      "en": "Optional dedicated guide in English or Korean"
    }
  ],
  "days": [
    {
      "n": 1,
      "title": {
        "ko": "인천 → 타슈켄트",
        "en": "Incheon → Tashkent"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "—",
          "text": {
            "ko": "인천국제공항 출발 (항공편은 확정 시 안내)",
            "en": "Depart Incheon (flight confirmed at booking)"
          }
        },
        {
          "t": "—",
          "text": {
            "ko": "타슈켄트 도착 · 가이드 미팅 · 호텔 이동 및 휴식",
            "en": "Arrive Tashkent, meet the guide, transfer and rest"
          }
        }
      ],
      "meals": {
        "b": "",
        "l": {
          "ko": "기내식",
          "en": "In-flight"
        },
        "d": {
          "ko": "기내식 또는 현지식",
          "en": "In-flight or local"
        }
      },
      "stay": {
        "name": {
          "ko": "Wyndham Tashkent 또는 동급",
          "en": "Wyndham Tashkent or similar"
        },
        "grade": "5",
        "area": {
          "ko": "타슈켄트 시내",
          "en": "Central Tashkent"
        }
      },
      "move": ""
    },
    {
      "n": 2,
      "title": {
        "ko": "타슈켄트 — 레이크사이드 골프 2게임",
        "en": "Tashkent — two rounds at Lakeside"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "07:30",
          "text": {
            "ko": "호텔 조식",
            "en": "Breakfast at the hotel"
          }
        },
        {
          "t": "09:00",
          "text": {
            "ko": "타슈켄트 레이크사이드 골프클럽 이동",
            "en": "Transfer to Tashkent Lakeside Golf Club"
          }
        },
        {
          "t": "09:30",
          "text": {
            "ko": "골프 2게임 (1게임 약 3시간)",
            "en": "Two rounds, about three hours each"
          }
        },
        {
          "t": "17:00",
          "text": {
            "ko": "호텔 귀환 · 휴식 · 자유시간",
            "en": "Back to the hotel, rest and free time"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "불포함",
          "en": "Not included"
        },
        "d": {
          "ko": "불포함",
          "en": "Not included"
        }
      },
      "stay": {
        "name": {
          "ko": "Wyndham Tashkent 또는 동급",
          "en": "Wyndham Tashkent or similar"
        },
        "grade": "5",
        "area": {
          "ko": "타슈켄트 시내",
          "en": "Central Tashkent"
        }
      },
      "move": ""
    },
    {
      "n": 3,
      "title": {
        "ko": "타슈켄트 — 레이크사이드 골프 2게임",
        "en": "Tashkent — two more rounds at Lakeside"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "07:30",
          "text": {
            "ko": "호텔 조식",
            "en": "Breakfast at the hotel"
          }
        },
        {
          "t": "09:00",
          "text": {
            "ko": "레이크사이드 골프클럽 이동",
            "en": "Transfer to Lakeside Golf Club"
          }
        },
        {
          "t": "09:30",
          "text": {
            "ko": "골프 2게임",
            "en": "Two rounds"
          }
        },
        {
          "t": "17:00",
          "text": {
            "ko": "호텔 귀환 · 휴식 · 자유시간",
            "en": "Back to the hotel, rest and free time"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "불포함",
          "en": "Not included"
        },
        "d": {
          "ko": "불포함",
          "en": "Not included"
        }
      },
      "stay": {
        "name": {
          "ko": "Wyndham Tashkent 또는 동급",
          "en": "Wyndham Tashkent or similar"
        },
        "grade": "5",
        "area": {
          "ko": "타슈켄트 시내",
          "en": "Central Tashkent"
        }
      },
      "move": ""
    },
    {
      "n": 4,
      "title": {
        "ko": "타슈켄트 → 사마르칸드 (고속열차)",
        "en": "Tashkent → Samarkand by high-speed train"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "07:30",
          "text": {
            "ko": "호텔 조식 · 체크아웃",
            "en": "Breakfast and check-out"
          }
        },
        {
          "t": "08:30",
          "text": {
            "ko": "역 이동 · 10:49 고속열차로 사마르칸드 이동",
            "en": "To the station for the 10:49 high-speed train"
          }
        },
        {
          "t": "12:00",
          "text": {
            "ko": "도착 후 드라이버 미팅 · 사마르칸드 시내 관광 — 레기스탄 광장(울루그벡·틸라카리·셰르도르)",
            "en": "Arrival, meet the driver: Registan square with Ulugbek, Tilya-Kori and Sher-Dor madrasahs"
          }
        },
        {
          "t": "14:00",
          "text": {
            "ko": "중식 — 현지식",
            "en": "Lunch — local dishes"
          }
        },
        {
          "t": "15:00",
          "text": {
            "ko": "비비하눔 모스크 · 샤히진다 영묘군 · 구르 에 아미르 (티무르 묘소)",
            "en": "Bibi-Khanym mosque, Shah-i-Zinda and Gur-e-Amir"
          }
        },
        {
          "t": "18:00",
          "text": {
            "ko": "시내 산책 또는 현지 바자르 · 저녁 자유시간 · 호텔 체크인",
            "en": "City walk or the bazaar, free evening and hotel check-in"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "불포함",
          "en": "Not included"
        }
      },
      "stay": {
        "name": {
          "ko": "사마르칸드 5성 또는 동급 (미노르 바이 민용 등)",
          "en": "5-star hotel in Samarkand or similar"
        },
        "grade": "5",
        "area": {
          "ko": "사마르칸드",
          "en": "Samarkand"
        }
      },
      "move": ""
    },
    {
      "n": 5,
      "title": {
        "ko": "사마르칸드 → 타슈켄트",
        "en": "Samarkand → Tashkent"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "08:00",
          "text": {
            "ko": "호텔 조식 · 10:00 가이드 미팅",
            "en": "Breakfast and a 10:00 guide meeting"
          }
        },
        {
          "t": "10:30",
          "text": {
            "ko": "이터널 시티 — 음식·건축·공예·와인 테이스팅 복합 관광지",
            "en": "Eternal City — food, architecture, crafts and wine tasting in one complex"
          }
        },
        {
          "t": "12:30",
          "text": {
            "ko": "중식 — 현지식 · 아프라시아브 박물관 · 울루그벡 천문대",
            "en": "Lunch, then the Afrasiab museum and Ulugbek’s observatory"
          }
        },
        {
          "t": "14:30",
          "text": {
            "ko": "시아브 바자르 — 사마르칸드에서 가장 생동감 있는 전통시장",
            "en": "Siab bazaar, the liveliest market in Samarkand"
          }
        },
        {
          "t": "16:56",
          "text": {
            "ko": "고속열차로 타슈켄트 귀환 (19:17 도착) · 호텔 이동 및 휴식",
            "en": "High-speed train back to Tashkent (arrive 19:17), hotel and rest"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "불포함",
          "en": "Not included"
        }
      },
      "stay": {
        "name": {
          "ko": "Wyndham Tashkent 또는 동급",
          "en": "Wyndham Tashkent or similar"
        },
        "grade": "5",
        "area": {
          "ko": "타슈켄트 시내",
          "en": "Central Tashkent"
        }
      },
      "move": ""
    },
    {
      "n": 6,
      "title": {
        "ko": "타슈켄트 시내 → 인천",
        "en": "Tashkent city → Incheon"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "호텔 조식 · 10:00 가이드 미팅",
            "en": "Breakfast and a 10:00 guide meeting"
          }
        },
        {
          "t": "10:30",
          "text": {
            "ko": "하즈라티 이맘 콤플렉스 · 미노르 모스크 · 우즈베키스탄 역사 박물관",
            "en": "Hazrati Imam complex, Minor mosque and the Museum of History"
          }
        },
        {
          "t": "13:00",
          "text": {
            "ko": "중식 — 현지식 · 아미르 티무르 광장 · 타슈켄트 타워 · 나보이 극장 · 티무르 왕조 박물관 · 코칼다시 메드레세",
            "en": "Lunch, then Amir Timur square, Tashkent Tower, the Navoi theatre, the Timurid museum and Kukeldash madrasah"
          }
        },
        {
          "t": "18:30",
          "text": {
            "ko": "공항 이동 · 출국 수속",
            "en": "To the airport for check-in"
          }
        },
        {
          "t": "21:40",
          "text": {
            "ko": "인천행 항공편 출발 (다음 날 오전 인천 도착)",
            "en": "Depart for Incheon, arriving the next morning"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "기내식",
          "en": "In-flight"
        }
      },
      "stay": null,
      "move": ""
    }
  ],
  "hotels": [
    {
      "name": {
        "ko": "Wyndham Tashkent (5성) 또는 동급",
        "en": "Wyndham Tashkent (5-star) or similar"
      },
      "grade": "5",
      "area": {
        "ko": "타슈켄트 시내",
        "en": "Central Tashkent"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식",
          "en": "Breakfast"
        },
        {
          "ko": "피트니스·수영장",
          "en": "Gym and pool"
        }
      ],
      "note": {
        "ko": "확정 호텔명·객실은 예약 확정 시 안내드립니다.",
        "en": "Final names and rooms are confirmed at booking."
      },
      "nights": 4
    },
    {
      "name": {
        "ko": "사마르칸드 5성 호텔 또는 동급",
        "en": "5-star hotel in Samarkand or similar"
      },
      "grade": "5",
      "area": {
        "ko": "사마르칸드",
        "en": "Samarkand"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식",
          "en": "Breakfast"
        }
      ],
      "note": {
        "ko": "사마르칸드 시내 5성급으로 배정됩니다.",
        "en": "Assigned at 5-star standard in central Samarkand."
      },
      "nights": 1
    }
  ],
  "meals": {
    "special": []
  }
},
  /* MTA-OB-GZ5D */
  "MTA-OB-GZ5D": {
  "hotelGrade": {
    "ko": "5성",
    "en": "5-star"
  },
  "points": [
    {
      "ko": "리보 소칠공 (세계자연유산·5A)",
      "en": "Libo Xiaoqikong (World Natural Heritage, 5A)"
    },
    {
      "ko": "야오산 고채 야오왕연",
      "en": "Yaoshan village and the Yao king’s banquet"
    },
    {
      "ko": "서강천호묘채 환장·야경 촬영",
      "en": "Xijiang Miao village welcome and night photography"
    },
    {
      "ko": "하사고진 · 천하담 · 선셋카페",
      "en": "Xiasi old town, Tianhetan and the sunset café"
    },
    {
      "ko": "구이양 매일 커피 — 챔피언 커피·수설커피",
      "en": "A Guiyang coffee every day — champion pour-over and forest café"
    }
  ],
  "days": [
    {
      "n": 1,
      "title": {
        "ko": "인천 → 구이양",
        "en": "Incheon → Guiyang"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "20:00",
          "text": {
            "ko": "인천국제공항 T1 집결 · 출국 수속",
            "en": "Meet at Incheon T1 for check-in"
          }
        },
        {
          "t": "22:15",
          "text": {
            "ko": "9H8382 인천 출발",
            "en": "9H8382 departs Incheon"
          }
        },
        {
          "t": "01:40",
          "text": {
            "ko": "구이양 룽둥바오 공항 도착(다음 날) · 가이드 미팅 · 호텔 이동",
            "en": "Arrive Guiyang Longdongbao after midnight, meet the guide and transfer"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "귀주호텔 영빈루 체크인 · 휴식",
            "en": "Check in at Guizhou Hotel Yingbin Building and rest"
          }
        }
      ],
      "meals": {
        "b": "",
        "l": "",
        "d": {
          "ko": "기내식",
          "en": "In-flight"
        }
      },
      "stay": {
        "name": {
          "ko": "귀주호텔 영빈루 (5성)",
          "en": "Guizhou Hotel Yingbin Building (5-star)"
        },
        "grade": "5",
        "area": {
          "ko": "구이양 시내",
          "en": "Central Guiyang"
        }
      },
      "move": "9H8382"
    },
    {
      "n": 2,
      "title": {
        "ko": "구이양 → 리보 소칠공 → 야오산 고채",
        "en": "Guiyang → Libo Xiaoqikong → Yaoshan"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "아윈둬창 — 세계 챔피언 바리스타(조지 대장) 핸드드립과 중식",
            "en": "Ayunduocang — hand-drip by a world-champion barista, then lunch"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "고속철로 리보 이동 (약 2시간)",
            "en": "High-speed train to Libo (about 2 hours)"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "소칠공 — 68단 폭포와 칠공교, 세계자연유산 5A",
            "en": "Xiaoqikong — the 68-step falls and Seven-Arch bridge (5A)"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "야오산 고채 — 환영식과 야오왕연",
            "en": "Yaoshan village — welcome ceremony and the Yao king’s banquet"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "리보 호텔 체크인 · 휴식",
            "en": "Libo hotel check-in and rest"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "야오왕연",
          "en": "Yao king’s banquet"
        }
      },
      "stay": {
        "name": {
          "ko": "리보 귀주호텔·진선 (5성)",
          "en": "Libo Guizhou Hotel Select (5-star)"
        },
        "grade": "5",
        "area": {
          "ko": "리보",
          "en": "Libo"
        }
      },
      "move": ""
    },
    {
      "n": 3,
      "title": {
        "ko": "리보 → 서강천호묘채",
        "en": "Libo → Xijiang Miao village"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "소칠공 심화 관람 — 라야폭포 · 수상림",
            "en": "Xiaoqikong in depth — Laya falls and the water forest"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "서강천호묘채 이동 · 환장 의상과 야경 촬영",
            "en": "Drive to Xijiang, costume change and night photography"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "석식 — 천호묘연 · 전망대 야경",
            "en": "Dinner — thousand-household Miao banquet, then the viewpoint at night"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "천호묘연",
          "en": "Miao banquet"
        }
      },
      "stay": {
        "name": {
          "ko": "서강 하오리웨이라 호텔 (5성)",
          "en": "Xijiang Haoliweila Hotel (5-star)"
        },
        "grade": "5",
        "area": {
          "ko": "서강천호묘채",
          "en": "Xijiang"
        }
      },
      "move": ""
    },
    {
      "n": 4,
      "title": {
        "ko": "서강 → 하사고진 · 천하담 · 선셋카페 → 구이양",
        "en": "Xijiang → Xiasi, Tianhetan, sunset café → Guiyang"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "하사고진 — 우왕궁·양명서원·묘족 조각루",
            "en": "Xiasi old town — Yuwang palace and Yangming academy"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "천하담 — 1,400m 수용동 배와 은하궁, 와룡 폭포",
            "en": "Tianhetan — 1,400 m boat ride through the water cave and Wolong falls"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "주이펑리(구도괴) 선셋카페 — 노을과 산등성이 커피",
            "en": "Jiudaoguai sunset café on the ridge"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "구이양 귀환 · 마사지·강양으로 피로 회복 · 호텔",
            "en": "Back to Guiyang for a massage and rest at the hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "현지식",
          "en": "Local"
        }
      },
      "stay": {
        "name": {
          "ko": "귀주호텔 영빈루 (5성)",
          "en": "Guizhou Hotel Yingbin Building (5-star)"
        },
        "grade": "5",
        "area": {
          "ko": "구이양 시내",
          "en": "Central Guiyang"
        }
      },
      "move": ""
    },
    {
      "n": 5,
      "title": {
        "ko": "구이양 — 화과원 백궁 · 수설커피 · 다채귀주성 → 인천",
        "en": "Guiyang — Huaguoyuan, forest café, Duocai Guizhou → Incheon"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "",
          "text": {
            "ko": "화과원 백궁 — 11층 프랑스식 궁전 외관",
            "en": "Huaguoyuan White Palace — an 11-storey French-style landmark"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "수설커피(树说 Forest Say) — 숲속 4층 카페, 버터 라떼",
            "en": "Forest Say — a four-storey café in the forest"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "다채귀주성 — 은공예·묘수·차 시음, 기념품 구입",
            "en": "Duocai Guizhou city — silverwork, Miao embroidery and tea tasting"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "룽둥바오 공항 이동 · 16:40 9H8381 출발 · 21:15 인천 도착",
            "en": "To Longdongbao airport: 9H8381 at 16:40, Incheon 21:15"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": ""
      },
      "stay": null,
      "move": "9H8381"
    }
  ],
  "hotels": [
    {
      "name": {
        "ko": "귀주호텔 영빈루 (5성)",
        "en": "Guizhou Hotel Yingbin Building (5-star)"
      },
      "grade": "5",
      "area": {
        "ko": "구이양 시내",
        "en": "Central Guiyang"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식 뷔페",
          "en": "Breakfast buffet"
        },
        {
          "ko": "무료 Wi-Fi",
          "en": "Free Wi-Fi"
        }
      ],
      "note": {
        "ko": "확정 호텔명·객실은 예약 확정 시 안내드립니다.",
        "en": "Final hotel names are confirmed at booking."
      },
      "nights": 2
    },
    {
      "name": {
        "ko": "리보 귀주호텔·진선 (5성)",
        "en": "Libo Guizhou Hotel Select (5-star)"
      },
      "grade": "5",
      "area": {
        "ko": "리보",
        "en": "Libo"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식 뷔페",
          "en": "Breakfast buffet"
        }
      ],
      "note": {
        "ko": "동급 호텔로 변경될 수 있습니다.",
        "en": "A hotel of the same grade may be used."
      },
      "nights": 1
    },
    {
      "name": {
        "ko": "서강 하오리웨이라 호텔 (5성)",
        "en": "Xijiang Haoliweila Hotel (5-star)"
      },
      "grade": "5",
      "area": {
        "ko": "서강천호묘채",
        "en": "Xijiang"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식",
          "en": "Breakfast"
        },
        {
          "ko": "마을 전망",
          "en": "Village view"
        }
      ],
      "note": {
        "ko": "마을 안 숙소로 전망대와 가깝습니다.",
        "en": "Inside the village, close to the viewpoint."
      },
      "nights": 1
    }
  ],
  "meals": {
    "special": [
      {
        "name": {
          "ko": "야오왕연",
          "en": "Yao king’s banquet"
        },
        "desc": {
          "ko": "야오산 고채에서 손님을 위해 차리는 야오족 전통 만찬.",
          "en": "The Yao people’s traditional banquet for guests at Yaoshan."
        }
      },
      {
        "name": {
          "ko": "천호묘연",
          "en": "Miao banquet"
        },
        "desc": {
          "ko": "서강천호묘채의 장桌 요리와 민족 공연.",
          "en": "The long-table dishes and folk performance of Xijiang."
        }
      }
    ]
  }
},
  /* MTA-OB-GZ4D */
  "MTA-OB-GZ4D": {
  "hotelGrade": {
    "ko": "5성",
    "en": "5-star"
  },
  "points": [
    {
      "ko": "리보 소칠공 (세계자연유산·5A)",
      "en": "Libo Xiaoqikong (World Natural Heritage, 5A)"
    },
    {
      "ko": "야오산 고채 야오왕연",
      "en": "Yaoshan village and the Yao king’s banquet"
    },
    {
      "ko": "서강천호묘채 환장·야경",
      "en": "Xijiang costume photos and night views"
    },
    {
      "ko": "수설커피 · 다채귀주성",
      "en": "Forest café and Duocai Guizhou"
    },
    {
      "ko": "매일 커피 1잔",
      "en": "A daily coffee"
    }
  ],
  "days": [
    {
      "n": 1,
      "title": {
        "ko": "인천 → 구이양",
        "en": "Incheon → Guiyang"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "22:15",
          "text": {
            "ko": "9H8382 인천 출발",
            "en": "9H8382 departs Incheon"
          }
        },
        {
          "t": "01:40",
          "text": {
            "ko": "구이양 도착(다음 날) · 가이드 미팅 · 호텔 이동",
            "en": "Arrive Guiyang after midnight and transfer to the hotel"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "귀주호텔 영빈루 체크인 · 휴식",
            "en": "Check in and rest at Guizhou Hotel Yingbin Building"
          }
        }
      ],
      "meals": {
        "b": "",
        "l": "",
        "d": {
          "ko": "기내식",
          "en": "In-flight"
        }
      },
      "stay": {
        "name": {
          "ko": "귀주호텔 영빈루 (5성)",
          "en": "Guizhou Hotel Yingbin Building (5-star)"
        },
        "grade": "5",
        "area": {
          "ko": "구이양 시내",
          "en": "Central Guiyang"
        }
      },
      "move": "9H8382"
    },
    {
      "n": 2,
      "title": {
        "ko": "구이양 → 리보 → 야오산 고채",
        "en": "Guiyang → Libo → Yaoshan"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "아윈둬창 — 세계 챔피언 커피와 중식",
            "en": "Ayunduocang — champion coffee and lunch"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "고속철로 리보 이동 · 소칠공 관람",
            "en": "High-speed train to Libo and Xiaoqikong"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "야오산 고채 — 환영식과 야오왕연 · 호텔",
            "en": "Yaoshan village — welcome and Yao banquet, then the hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "야오왕연",
          "en": "Yao banquet"
        }
      },
      "stay": {
        "name": {
          "ko": "리보 귀주호텔·진선 (5성)",
          "en": "Libo Guizhou Hotel Select (5-star)"
        },
        "grade": "5",
        "area": {
          "ko": "리보",
          "en": "Libo"
        }
      },
      "move": ""
    },
    {
      "n": 3,
      "title": {
        "ko": "리보 → 서강천호묘채",
        "en": "Libo → Xijiang Miao village"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "소칠공 심화 관람",
            "en": "Xiaoqikong in depth"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "서강천호묘채 이동 · 환장과 야경 촬영",
            "en": "Xijiang — costume change and night photography"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "석식 — 천호묘연 · 전망대 야경",
            "en": "Dinner: Miao banquet, then the viewpoint"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": {
          "ko": "천호묘연",
          "en": "Miao banquet"
        }
      },
      "stay": {
        "name": {
          "ko": "서강 하오리웨이라 호텔 (5성)",
          "en": "Xijiang Haoliweila Hotel (5-star)"
        },
        "grade": "5",
        "area": {
          "ko": "서강천호묘채",
          "en": "Xijiang"
        }
      },
      "move": ""
    },
    {
      "n": 4,
      "title": {
        "ko": "서강 → 구이양 → 인천",
        "en": "Xijiang → Guiyang → Incheon"
      },
      "sub": {
        "ko": "",
        "en": ""
      },
      "blocks": [
        {
          "t": "09:00",
          "text": {
            "ko": "호텔 조식 · 구이양으로 이동",
            "en": "Breakfast and drive to Guiyang"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "수설커피 — 숲속 카페에서 버터 라떼",
            "en": "Forest Say — butter latte in the woods"
          }
        },
        {
          "t": "",
          "text": {
            "ko": "다채귀주성 — 은공예·묘수·차 시음 · 중식",
            "en": "Duocai Guizhou — silverwork, embroidery and tea, then lunch"
          }
        },
        {
          "t": "16:40",
          "text": {
            "ko": "9H8381 구이양 출발 · 21:15 인천 도착",
            "en": "9H8381 departs Guiyang, Incheon 21:15"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔식",
          "en": "Hotel"
        },
        "l": {
          "ko": "현지식",
          "en": "Local"
        },
        "d": ""
      },
      "stay": null,
      "move": "9H8381"
    }
  ],
  "hotels": [
    {
      "name": {
        "ko": "귀주호텔 영빈루 (5성)",
        "en": "Guizhou Hotel Yingbin Building (5-star)"
      },
      "grade": "5",
      "area": {
        "ko": "구이양 시내",
        "en": "Central Guiyang"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식 뷔페",
          "en": "Breakfast buffet"
        }
      ],
      "note": {
        "ko": "확정 호텔명은 예약 확정 시 안내드립니다.",
        "en": "Final names at booking."
      },
      "nights": 1
    },
    {
      "name": {
        "ko": "리보 귀주호텔·진선 (5성)",
        "en": "Libo Guizhou Hotel Select (5-star)"
      },
      "grade": "5",
      "area": {
        "ko": "리보",
        "en": "Libo"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식 뷔페",
          "en": "Breakfast buffet"
        }
      ],
      "note": {
        "ko": "동급 호텔로 변경될 수 있습니다.",
        "en": "Same-grade substitution possible."
      },
      "nights": 1
    },
    {
      "name": {
        "ko": "서강 하오리웨이라 호텔 (5성)",
        "en": "Xijiang Haoliweila Hotel (5-star)"
      },
      "grade": "5",
      "area": {
        "ko": "서강천호묘채",
        "en": "Xijiang"
      },
      "room": {
        "ko": "2인 1실 기준",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식",
          "en": "Breakfast"
        }
      ],
      "note": {
        "ko": "마을 안 숙소로 전망대와 가깝습니다.",
        "en": "Inside the village, near the viewpoint."
      },
      "nights": 1
    }
  ],
  "meals": {
    "special": [
      {
        "name": {
          "ko": "야오왕연 · 천호묘연",
          "en": "Yao and Miao banquets"
        },
        "desc": {
          "ko": "야오산 고채와 서강천호묘채에서 각각 차려지는 민족 만찬.",
          "en": "The Yao and Miao banquets served in each village."
        }
      }
    ]
  }
},

  /* ======================================================================
     6. 대한항공 광저우 핵심 2박 3일 — KE867/KE868 (2026-12-16)
     ====================================================================== */
  'MTA-OB-CAN3': {
    hotelGrade: { ko: '5성', en: '5-star' },
    flight: [
      { no: 'KE867', dep: '09:00', arr: '12:10', from: { ko: '인천', en: 'Incheon' }, to: { ko: '광저우', en: 'Guangzhou' }, days: { ko: '매일', en: 'Daily' } },
      { no: 'KE868', dep: '13:20', arr: '17:55', from: { ko: '광저우', en: 'Guangzhou' }, to: { ko: '인천', en: 'Incheon' }, days: { ko: '매일', en: 'Daily' } }
    ],
    points: [
      { ko: '대한항공 인천–광저우 직항 (매일)', en: 'Korean Air nonstop Incheon–Guangzhou, daily' },
      { ko: '사면도 조계지 거리 · 영경방 옛 골목', en: 'Shamian concession streets & Yongqingfang old lanes' },
      { ko: '주강 야유 · 광저우타워 488m 야경', en: 'Pearl River night cruise and Canton Tower 488 m deck' },
      { ko: '진가사 광둥 민간공예 · 월수공원 오양석', en: 'Chen Clan Ancestral Hall and the Five Rams of Yuexiu Park' },
      { ko: '광저우 딤섬 · 로스트구스 미식', en: 'Guangzhou dim sum and Cantonese roast goose' }
    ],
    days: [
      {
        n: 1, dow: { ko: '출발일', en: 'Dep' },
        title: { ko: '인천 → 광저우 · 사면도 · 주강야유', en: 'Incheon → Guangzhou · Shamian · Pearl River cruise' },
        sub: { ko: '오전 편으로 도착해 오후는 옛 거리, 저녁은 강 위에서 — 광저우의 첫인상을 한 번에 담는 날입니다.', en: 'An early arrival, old streets in the afternoon and the river after dark — Guangzhou’s first impression in one day.' },
        blocks: [
          { t: '06:50', text: { ko: '인천국제공항 제2여객터미널 출발층 집결 · 대한항공 단체 탑승 수속', en: 'Meet at Incheon Terminal 2 departure floor for Korean Air group check-in' } },
          { t: '09:00', text: { ko: 'KE867 인천 출발 — 약 4시간 10분', en: 'KE867 departs Incheon — about 4 h 10 min' } },
          { t: '12:10', text: { ko: '광저우 바이윈 국제공항(CAN) 도착 · 입국 수속 · 현지 가이드 미팅', en: 'Arrive Guangzhou Baiyun (CAN), immigration, meet the local guide' } },
          { t: '13:20', text: { ko: '전용차량으로 시내 이동 — 약 30km / 45분', en: 'Private coach into the city — about 30 km / 45 min' } },
          { t: '14:10', text: { ko: '중식 — 광저우 딤섬 (새우교자 · 차슈바오 · 창펀)', en: 'Lunch — Guangzhou dim sum (shrimp dumplings, char siu bao, rice rolls)' } },
          { t: '15:40', text: { ko: '사면도(沙面島) 산책 — 조계지 시대 건축 · 성당 · 주강변 가로수길', en: 'Shamian Island walk — concession-era buildings, church and riverside avenues' } },
          { t: '17:00', text: { ko: '영경방(永慶坊) · 리완호수 — 옛 골목을 살린 문화 거리, 이소룡 조거', en: 'Yongqingfang and Liwan Lake — restored old lanes and Bruce Lee’s ancestral house' } },
          { t: '18:30', text: { ko: '석식 — 광둥요리 (차슈 · 완탕면 · 청증어)', en: 'Dinner — Cantonese (char siu, wonton noodles, steamed fish)' } },
          { t: '19:50', text: { ko: '주강 야유(珠江夜遊) — 천자부두 승선, 약 60분', en: 'Pearl River night cruise — boarding at Tianzi Pier, about 60 min' } },
          { t: '21:00', text: { ko: '광저우타워(广州塔) 전망대 488m — 도시 야경', en: 'Canton Tower 488 m observation deck — the city at night' } },
          { t: '22:20', text: { ko: '호텔 체크인 · 휴식', en: 'Hotel check-in and rest' } }
        ],
        meals: { b: '', l: { ko: '광저우 딤섬', en: 'Dim sum' }, d: { ko: '광둥요리', en: 'Cantonese' } },
        stay: { name: { ko: '광저우 5성 호텔', en: 'Guangzhou 5-star hotel' }, grade: '5성', area: { ko: '사면도·리완구', en: 'Shamian · Liwan' } },
        move: 'KE867'
      },
      {
        n: 2, dow: { ko: '2일차', en: 'Day 2' },
        title: { ko: '진가사 · 월수공원 · 베이징루', en: 'Chen Clan Hall · Yuexiu Park · Beijing Road' },
        sub: { ko: '광둥 공예의 정수와 도시가 시작된 언덕, 그리고 가장 활기찬 보행가까지 걷는 날입니다.', en: 'Cantonese craft, the hill where the city began, and its busiest pedestrian street.' },
        blocks: [
          { t: '07:30', text: { ko: '호텔 조식 (뷔페)', en: 'Hotel breakfast (buffet)' } },
          { t: '08:50', text: { ko: '진가사(陳家祠) — 광둥 민간공예박물관, 목조·석조·도자 장식', en: 'Chen Clan Ancestral Hall — Guangdong Folk Craft Museum, wood, stone and ceramic ornament' } },
          { t: '10:40', text: { ko: '월수공원(越秀公園) — 오양석상(五羊石像) · 진해루(광저우박물관) 외관', en: 'Yuexiu Park — Five Rams Statue and the Zhenhai Tower (Guangzhou Museum) exterior' } },
          { t: '12:10', text: { ko: '중식 — 광둥식 정찬', en: 'Lunch — Cantonese set menu' } },
          { t: '13:40', text: { ko: '베이징루(北京路) 보행가 — 송·명 시대 노면 유적, 쇼핑', en: 'Beijing Road pedestrian street — Song and Ming road remains, shopping' } },
          { t: '15:30', text: { ko: '자유시간 — 베이징루 · 톈허 일대 (가이드 상담 가능)', en: 'Free time around Beijing Road and Tianhe, with guide advice' } },
          { t: '17:30', text: { ko: '석식 — 광저우 로스트구스(烧鹅)', en: 'Dinner — Guangzhou roast goose' } },
          { t: '19:00', text: { ko: '호텔 복귀 · 휴식', en: 'Back to the hotel and rest' } }
        ],
        meals: { b: { ko: '호텔 뷔페', en: 'Hotel buffet' }, l: { ko: '광둥식', en: 'Cantonese' }, d: { ko: '로스트구스', en: 'Roast goose' } },
        stay: { name: { ko: '광저우 5성 호텔', en: 'Guangzhou 5-star hotel' }, grade: '5성', area: { ko: '사면도·리완구', en: 'Shamian · Liwan' } }
      },
      {
        n: 3, dow: { ko: '귀국일', en: 'Return' },
        title: { ko: '주강변 아침 산책 · 광저우 → 인천', en: 'Riverside morning · Guangzhou → Incheon' },
        sub: { ko: '13:20 귀국 편에 맞춰 아침을 여유 있게 씁니다. 수속 시간을 넉넉히 두고 공항으로 이동합니다.', en: 'A relaxed morning ahead of the 13:20 flight, with plenty of time for airport formalities.' },
        blocks: [
          { t: '07:20', text: { ko: '호텔 조식 (뷔페)', en: 'Hotel breakfast (buffet)' } },
          { t: '08:40', text: { ko: '주강변 아침 산책 — 약 40분 (사면도 방향)', en: 'Riverside morning walk — about 40 min towards Shamian' } },
          { t: '09:30', text: { ko: '전용차량으로 공항 이동 — 약 45분', en: 'Private coach to the airport — about 45 min' } },
          { t: '10:40', text: { ko: '광저우 바이윈공항 도착 · 단체 수속 · 면세점', en: 'Arrive Baiyun Airport, group check-in and duty free' } },
          { t: '13:20', text: { ko: 'KE868 광저우 출발', en: 'KE868 departs Guangzhou' } },
          { t: '17:55', text: { ko: '인천 도착', en: 'Arrive Incheon' } }
        ],
        meals: { b: { ko: '호텔 뷔페', en: 'Hotel buffet' }, l: '', d: '' },
        move: 'KE868'
      }
    ],
    hotels: [
      {
        name: { ko: '광저우 5성 호텔 (확정 예정)', en: 'Guangzhou 5-star hotel (to be confirmed)' },
        grade: '5성',
        area: { ko: '사면도·리완구 중심 — 주강 야유 부두까지 차로 10분', en: 'Shamian and Liwan — 10 min by car to the cruise pier' },
        room: { ko: '2인 1실 (트윈) · 40명 시 20실', en: 'Twin sharing (20 rooms for 40 guests)' },
        amen: [{ ko: '수영장', en: 'Pool' }, { ko: '피트니스', en: 'Gym' }, { ko: '레스토랑 · 뷔페 조식', en: 'Restaurants and buffet breakfast' }, { ko: '무료 Wi-Fi', en: 'Free Wi-Fi' }],
        note: { ko: '확정 호텔명·객실은 예약 확정 시 최종 안내드립니다. 후보 — 화이트 스완 호텔(사면도) · 차이나 호텔 · 광저우 백운힐튼. 동급 호텔로 대체될 수 있습니다.', en: 'The final hotel and rooms are confirmed at booking. Candidates — White Swan Hotel on Shamian, China Hotel, Hilton Guangzhou Baiyun. A hotel of the same grade may be substituted.' },
        nights: 2
      }
    ],
    meals: {
      special: [
        { name: { ko: '광저우 딤섬', en: 'Guangzhou dim sum' }, desc: { ko: '새우교자·차슈바오·창펀을 차와 함께 내는 광둥식 점심. 점도덕·도도가 같은 노포에서 먹습니다.', en: 'Shrimp dumplings, char siu bao and rice rolls with tea, at old houses such as Diandude or Taotaoju.' } },
        { name: { ko: '광저우 로스트구스(烧鹅)', en: 'Cantonese roast goose' }, desc: { ko: '광둥식 오리·거위 구이 — 겉은 바삭하고 속은 촉촉하며 달콤한 소스를 곁들입니다.', en: 'Cantonese roast goose with crisp skin, juicy meat and a sweet-savoury sauce.' } },
        { name: { ko: '완탕면', en: 'Wonton noodles' }, desc: { ko: '새우 완탕과 가는 달걀면을 맑은 육수에 말아 내는 광저우의 국민 면.', en: 'Shrimp wontons and thin egg noodles in clear broth — Guangzhou’s everyday bowl.' } }
      ]
    },
    notes: [
      { ko: '대한항공 KE867/KE868 정규편 기준입니다. 항공 스케줄은 항공사 사정에 따라 변경될 수 있습니다.', en: 'Based on the scheduled Korean Air KE867/KE868 services; timings may change by airline decision.' },
      { ko: '주강 야유는 우천·강풍 시 운항이 중단될 수 있으며, 그 경우 다른 일정으로 대체합니다.', en: 'The river cruise may be suspended in rain or strong wind, and another programme is substituted.' },
      { ko: '광저우타워 전망대는 혼잡·기상 상황에 따라 입장 시간이 조정될 수 있습니다.', en: 'Canton Tower deck entry may be rescheduled for crowds or weather.' },
      { ko: '중국 입국 비자·무비자 조건은 국적과 시기에 따라 달라집니다. 출발 전 담당자가 확인해 드립니다.', en: 'Visa or visa-free entry depends on nationality and timing; we confirm before departure.' },
      { ko: '호텔은 등급 기준으로 안내하며, 확정 호텔명은 출발 7일 전에 안내드립니다.', en: 'Hotels are shown by grade; the confirmed hotel is advised 7 days before departure.' }
    ]
  },
  /* ======================================================================
     7. 대한항공 광저우 명품 3박 4일 — KE867/KE868 (2026-12-16)
     ====================================================================== */
  'MTA-OB-CAN4': {
    hotelGrade: { ko: '5성', en: '5-star' },
    flight: [
      { no: 'KE867', dep: '09:00', arr: '12:10', from: { ko: '인천', en: 'Incheon' }, to: { ko: '광저우', en: 'Guangzhou' }, days: { ko: '매일', en: 'Daily' } },
      { no: 'KE868', dep: '13:20', arr: '17:55', from: { ko: '광저우', en: 'Guangzhou' }, to: { ko: '인천', en: 'Incheon' }, days: { ko: '매일', en: 'Daily' } }
    ],
    points: [
      { ko: '대한항공 인천–광저우 직항 (매일)', en: 'Korean Air nonstop Incheon–Guangzhou, daily' },
      { ko: '백운산 케이블카 · 마성령 전망 · 계곡 폭포', en: 'Baiyun Mountain cable car, Moxing Summit and waterfall valley' },
      { ko: '영남인상원 광둥 민속촌 · 사자춤', en: 'Lingnan Impression Park folk village and lion dance' },
      { ko: '사면도 · 영경방 · 주강 야유 · 광저우타워', en: 'Shamian, Yongqingfang, Pearl River cruise and Canton Tower' },
      { ko: '화성광장 · 광저우 도서관 · 오페라하우스', en: 'Huacheng Square, Guangzhou Library and Opera House' },
      { ko: '딤섬 · 로스트구스 · 광저우 조차 미식', en: 'Dim sum, roast goose and Guangzhou morning tea' }
    ],
    days: [
      {
        n: 1, dow: { ko: '출발일', en: 'Dep' },
        title: { ko: '인천 → 광저우 · 사면도 · 주강야유', en: 'Incheon → Guangzhou · Shamian · Pearl River cruise' },
        sub: { ko: '오전 편으로 도착해 첫날 저녁은 강 위에서. 2박3일과 같은 첫날이지만, 남은 사흘이 다릅니다.', en: 'An early arrival and a first evening on the river — the same opening as the 3-day trip, with three more days to come.' },
        blocks: [
          { t: '06:50', text: { ko: '인천국제공항 제2여객터미널 출발층 집결 · 대한항공 단체 탑승 수속', en: 'Meet at Incheon Terminal 2 departure floor for Korean Air group check-in' } },
          { t: '09:00', text: { ko: 'KE867 인천 출발 — 약 4시간 10분', en: 'KE867 departs Incheon — about 4 h 10 min' } },
          { t: '12:10', text: { ko: '광저우 바이윈 국제공항(CAN) 도착 · 입국 수속 · 현지 가이드 미팅', en: 'Arrive Guangzhou Baiyun (CAN), immigration, meet the local guide' } },
          { t: '13:20', text: { ko: '전용차량으로 시내 이동 — 약 30km / 45분', en: 'Private coach into the city — about 30 km / 45 min' } },
          { t: '14:10', text: { ko: '중식 — 광저우 딤섬 (새우교자 · 차슈바오 · 창펀)', en: 'Lunch — Guangzhou dim sum (shrimp dumplings, char siu bao, rice rolls)' } },
          { t: '15:40', text: { ko: '사면도(沙面島) 산책 — 조계지 시대 건축 · 성당 · 주강변 가도', en: 'Shamian Island walk — concession-era buildings, church and riverside avenues' } },
          { t: '17:00', text: { ko: '영경방(永慶坊) · 리완호수 — 옛 골목 문화 거리', en: 'Yongqingfang and Liwan Lake — restored old lanes' } },
          { t: '18:30', text: { ko: '석식 — 광둥요리 (차슈 · 완탕면 · 청증어)', en: 'Dinner — Cantonese (char siu, wonton noodles, steamed fish)' } },
          { t: '19:50', text: { ko: '주강 야유(珠江夜遊) — 천자부두 승선, 약 60분', en: 'Pearl River night cruise — boarding at Tianzi Pier, about 60 min' } },
          { t: '21:00', text: { ko: '광저우타워(广州塔) 전망대 488m — 도시 야경', en: 'Canton Tower 488 m observation deck — the city at night' } },
          { t: '22:20', text: { ko: '호텔 체크인 · 휴식', en: 'Hotel check-in and rest' } }
        ],
        meals: { b: '', l: { ko: '광저우 딤섬', en: 'Dim sum' }, d: { ko: '광둥요리', en: 'Cantonese' } },
        stay: { name: { ko: '광저우 5성 호텔', en: 'Guangzhou 5-star hotel' }, grade: '5성', area: { ko: '톈허·리완 중심', en: 'Tianhe · Liwan centre' } },
        move: 'KE867'
      },
      {
        n: 2, dow: { ko: '2일차', en: 'Day 2' },
        title: { ko: '진가사 · 영남인상원', en: 'Chen Clan Hall · Lingnan Impression Park' },
        sub: { ko: '광둥 공예의 정수에서 옛 마을의 사자춤까지 — 하루에 광둥 문화를 겹쳐 보는 날입니다.', en: 'From Cantonese craft to the lion dance of an old village — Cantonese culture layered into one day.' },
        blocks: [
          { t: '07:30', text: { ko: '호텔 조식 (뷔페)', en: 'Hotel breakfast (buffet)' } },
          { t: '09:00', text: { ko: '진가사(陳家祠) — 광둥 민간공예박물관, 목조·석조·도자 장식', en: 'Chen Clan Ancestral Hall — Guangdong Folk Craft Museum' } },
          { t: '10:40', text: { ko: '대학성(大學城)으로 이동 — 약 40분', en: 'Drive to University Town — about 40 min' } },
          { t: '11:30', text: { ko: '영남인상원(嶺南印象園) — 광둥 전통 민속촌, 사자춤 공연, 옛 거리와 수향', en: 'Lingnan Impression Park — Cantonese folk village, lion dance, old lanes and waterways' } },
          { t: '13:20', text: { ko: '중식 — 광둥 향토요리', en: 'Lunch — local Cantonese dishes' } },
          { t: '15:00', text: { ko: '베이징루(北京路) 보행가 — 송·명 노면 유적, 쇼핑', en: 'Beijing Road pedestrian street — Song and Ming road remains, shopping' } },
          { t: '17:30', text: { ko: '석식 — 광저우 로스트구스(烧鹅)', en: 'Dinner — Guangzhou roast goose' } },
          { t: '19:00', text: { ko: '호텔 복귀 · 휴식', en: 'Back to the hotel and rest' } }
        ],
        meals: { b: { ko: '호텔 뷔페', en: 'Hotel buffet' }, l: { ko: '광둥 향토요리', en: 'Cantonese local' }, d: { ko: '로스트구스', en: 'Roast goose' } },
        stay: { name: { ko: '광저우 5성 호텔', en: 'Guangzhou 5-star hotel' }, grade: '5성', area: { ko: '톈허·리완 중심', en: 'Tianhe · Liwan centre' } }
      },
      {
        n: 3, dow: { ko: '3일차', en: 'Day 3' },
        title: { ko: '백운산 · 화성광장', en: 'Baiyun Mountain · Huacheng Square' },
        sub: { ko: '산 위에서 도시를 내려다보고, 도시에서는 광저우의 새 얼굴을 봅니다.', en: 'The city seen from the mountain in the morning, and its new face in the afternoon.' },
        blocks: [
          { t: '07:40', text: { ko: '호텔 조식 (뷔페)', en: 'Hotel breakfast (buffet)' } },
          { t: '09:00', text: { ko: '백운산(白雲山) 케이블카 — 마성령(摩星嶺) 382m 전망', en: 'Baiyun Mountain cable car to Moxing Summit, 382 m' } },
          { t: '11:00', text: { ko: '포곡(蒲谷) 계곡 · 폭포 길 산책 — 그늘 숲길 약 1시간', en: 'Pugu valley and waterfall path — about an hour in shaded forest' } },
          { t: '12:20', text: { ko: '중식 — 산채·광둥요리', en: 'Lunch — mountain vegetables and Cantonese dishes' } },
          { t: '14:00', text: { ko: '화성광장(花城廣場) · 광저우 도서관 · 오페라하우스 외관', en: 'Huacheng Square, Guangzhou Library and the Opera House exterior' } },
          { t: '16:00', text: { ko: '자유시간 — 톈허 일대 (정가광장 · 쇼핑몰)', en: 'Free time in Tianhe — Zhengjia Plaza and malls' } },
          { t: '17:40', text: { ko: '석식 — 딤섬·광둥요리 코스', en: 'Dinner — dim sum and Cantonese courses' } },
          { t: '19:00', text: { ko: '호텔 복귀 · 휴식', en: 'Back to the hotel and rest' } }
        ],
        meals: { b: { ko: '호텔 뷔페', en: 'Hotel buffet' }, l: { ko: '산채·광둥요리', en: 'Mountain & Cantonese' }, d: { ko: '딤섬 코스', en: 'Dim sum courses' } },
        stay: { name: { ko: '광저우 5성 호텔', en: 'Guangzhou 5-star hotel' }, grade: '5성', area: { ko: '톈허·리완 중심', en: 'Tianhe · Liwan centre' } }
      },
      {
        n: 4, dow: { ko: '귀국일', en: 'Return' },
        title: { ko: '리완호수 아침 산책 · 광저우 → 인천', en: 'Liwan Lake morning · Guangzhou → Incheon' },
        sub: { ko: '호숫가에서 아침을 마무리하고 13:20 편으로 돌아옵니다.', en: 'A lakeside close to the morning, then the 13:20 flight home.' },
        blocks: [
          { t: '07:20', text: { ko: '호텔 조식 (뷔페)', en: 'Hotel breakfast (buffet)' } },
          { t: '09:00', text: { ko: '리완호수(荔灣湖) 아침 산책 — 약 40분, 현지인 아침 풍경', en: 'Liwan Lake morning walk — about 40 min among local morning life' } },
          { t: '09:50', text: { ko: '전용차량으로 공항 이동 — 약 50분', en: 'Private coach to the airport — about 50 min' } },
          { t: '10:40', text: { ko: '광저우 바이윈공항 도착 · 단체 수속 · 면세점', en: 'Arrive Baiyun Airport, group check-in and duty free' } },
          { t: '13:20', text: { ko: 'KE868 광저우 출발', en: 'KE868 departs Guangzhou' } },
          { t: '17:55', text: { ko: '인천 도착', en: 'Arrive Incheon' } }
        ],
        meals: { b: { ko: '호텔 뷔페', en: 'Hotel buffet' }, l: '', d: '' },
        move: 'KE868'
      }
    ],
    hotels: [
      {
        name: { ko: '광저우 5성 호텔 (확정 예정)', en: 'Guangzhou 5-star hotel (to be confirmed)' },
        grade: '5성',
        area: { ko: '톈허·리완 중심 — 화성광장·주강 부두 접근', en: 'Tianhe and Liwan — close to Huacheng Square and the cruise pier' },
        room: { ko: '2인 1실 (트윈) · 40명 시 20실', en: 'Twin sharing (20 rooms for 40 guests)' },
        amen: [{ ko: '수영장', en: 'Pool' }, { ko: '피트니스', en: 'Gym' }, { ko: '레스토랑 · 뷔페 조식', en: 'Restaurants and buffet breakfast' }, { ko: '무료 Wi-Fi', en: 'Free Wi-Fi' }],
        note: { ko: '확정 호텔명·객실은 예약 확정 시 최종 안내드립니다. 후보 — 랭함 플레이스 광저우 · 차이나 호텔 · 광저우 백운힐튼. 동급 호텔로 대체될 수 있습니다.', en: 'The final hotel and rooms are confirmed at booking. Candidates — Langham Place Guangzhou, China Hotel, Hilton Guangzhou Baiyun. A hotel of the same grade may be substituted.' },
        nights: 3
      }
    ],
    meals: {
      special: [
        { name: { ko: '광저우 조차(早茶)', en: 'Guangzhou morning tea' }, desc: { ko: '차 한 잔에 딤섬을 곁들이는 광둥의 아침 문화 — 3일차 석식은 딤섬 코스로 차립니다.', en: 'Dim sum with tea, the Cantonese way to start a day; day three’s dinner is served as a dim sum course.' } },
        { name: { ko: '광저우 로스트구스(烧鹅)', en: 'Cantonese roast goose' }, desc: { ko: '바삭한 껍질과 촉촉한 속살, 달콤짭짤한 소스.', en: 'Crisp skin, juicy meat and a sweet-savoury sauce.' } },
        { name: { ko: '광둥 향토요리', en: 'Local Cantonese' }, desc: { ko: '영남인상원 인근에서 먹는 청증어·볶음면·두부요리.', en: 'Steamed fish, fried noodles and tofu dishes near Lingnan Impression Park.' } }
      ]
    },
    notes: [
      { ko: '대한항공 KE867/KE868 정규편 기준입니다. 항공 스케줄은 항공사 사정에 따라 변경될 수 있습니다.', en: 'Based on the scheduled Korean Air KE867/KE868 services; timings may change by airline decision.' },
      { ko: '백운산 케이블카는 기상(강풍·우천)으로 운행이 중단될 수 있고, 그 경우 셔틀버스로 마성령에 오릅니다.', en: 'The Baiyun cable car may stop in strong wind or rain; a shuttle bus then runs to Moxing Summit.' },
      { ko: '영남인상원 사자춤 공연은 현지 사정에 따라 시간이 바뀔 수 있습니다.', en: 'Lion dance showtimes at Lingnan Impression Park may change locally.' },
      { ko: '주강 야유는 우천·강풍 시 운항이 중단될 수 있으며, 그 경우 다른 일정으로 대체합니다.', en: 'The river cruise may be suspended in rain or strong wind, and another programme is substituted.' },
      { ko: '중국 입국 비자·무비자 조건은 국적과 시기에 따라 달라집니다. 출발 전 담당자가 확인해 드립니다.', en: 'Visa or visa-free entry depends on nationality and timing; we confirm before departure.' }
    ]
  },

  /* ======================================================================
     7. 중국 4대 도시 12일 — 청두·충칭·장가계·광저우, CA402/KE868 · 고속철 3구간 (2026-12-18)
     ====================================================================== */
  'MTA-OB-CN12': {
  "hotelGrade": {
    "ko": "5성 (장자제 4~5성)",
    "en": "5-star (Zhangjiajie 4–5 star)"
  },
  "flight": [
    {
      "no": "CA402",
      "dep": "14:55",
      "arr": "18:00",
      "from": {
        "ko": "인천",
        "en": "Incheon"
      },
      "to": {
        "ko": "청두",
        "en": "Chengdu"
      },
      "days": {
        "ko": "매일",
        "en": "Daily"
      }
    },
    {
      "no": "KE868",
      "dep": "13:20",
      "arr": "17:55",
      "from": {
        "ko": "광저우",
        "en": "Guangzhou"
      },
      "to": {
        "ko": "인천",
        "en": "Incheon"
      },
      "days": {
        "ko": "매일",
        "en": "Daily"
      }
    }
  ],
  "points": [
    {
      "ko": "청두 판다기지 · 두장옌 · 칭청산 — 사천 3박",
      "en": "Chengdu Panda Base, Dujiangyan and Qingcheng Mountain — 3 nights in Sichuan"
    },
    {
      "ko": "충칭 홍야동 야경 · 리쯔바 모노레일 · 장강 케이블카",
      "en": "Hongyadong at night, the Liziba monorail and the Yangtze cableway"
    },
    {
      "ko": "장자제 톈먼산 7,455m 케이블카 · 위안자제 아바타 봉우리",
      "en": "The 7,455 m Tianmen cable car and the Avatar pillars of Yuanjiajie"
    },
    {
      "ko": "고속철 3구간으로 잇는 사천–화난–화남 동선",
      "en": "Sichuan–Hunan–Guangdong joined by three high-speed rail sectors"
    },
    {
      "ko": "광저우 진가사 · 딤섬 · 광저우타워 488m · 주강 야유",
      "en": "Chen Clan Hall, dim sum, Canton Tower 488 m and a Pearl River cruise"
    }
  ],
  "days": [
    {
      "n": 1,
      "dow": {
        "ko": "출발일",
        "en": "Dep"
      },
      "title": {
        "ko": "인천 → 청두 · 사천의 첫 저녁",
        "en": "Incheon → Chengdu · first Sichuan evening"
      },
      "sub": {
        "ko": "오후 편으로 출발해 청두 저녁에 닿습니다. 첫 끼는 사천요리로 열고, 다음 날 아침 판다를 만나러 갈 호텔에서 쉽니다.",
        "en": "An afternoon flight lands in Chengdu by evening; the first meal is Sichuan, then rest before the pandas in the morning."
      },
      "blocks": [
        {
          "t": "12:50",
          "text": {
            "ko": "인천국제공항 제1여객터미널 출발층 집결 · 중국국제항공(CA) 단체 탑승 수속",
            "en": "Meet at Incheon Terminal 1 departure floor for Air China group check-in"
          }
        },
        {
          "t": "14:55",
          "text": {
            "ko": "CA402 인천 출발 — 약 4시간",
            "en": "CA402 departs Incheon — about 4 hours"
          }
        },
        {
          "t": "18:00",
          "text": {
            "ko": "청두 톈푸 국제공항(TFU) 도착 · 입국 수속 · 현지 가이드 미팅",
            "en": "Arrive Chengdu Tianfu (TFU), immigration, meet the local guide"
          }
        },
        {
          "t": "19:10",
          "text": {
            "ko": "전용차량으로 시내 이동 — 약 30km / 50분",
            "en": "Private coach into the city — about 30 km / 50 min"
          }
        },
        {
          "t": "20:10",
          "text": {
            "ko": "석식 — 사천요리 (마파두부 · 회과육 · 탕수육)",
            "en": "Dinner — Sichuan (mapo tofu, twice-cooked pork, sweet and sour pork)"
          }
        },
        {
          "t": "21:40",
          "text": {
            "ko": "호텔 체크인 · 휴식",
            "en": "Hotel check-in and rest"
          }
        }
      ],
      "meals": {
        "b": "",
        "l": "",
        "d": {
          "ko": "사천요리",
          "en": "Sichuan"
        }
      },
      "stay": {
        "name": {
          "ko": "청두 5성 호텔 (확정 예정)",
          "en": "Chengdu 5-star hotel (to be confirmed)"
        },
        "grade": "5성",
        "area": {
          "ko": "춘시루·톈푸광장 일대",
          "en": "Chunxi Road · Tianfu Square"
        }
      },
      "move": "CA402"
    },
    {
      "n": 2,
      "dow": {
        "ko": "2일차",
        "en": "Day 2"
      },
      "title": {
        "ko": "판다기지 · 우허사 · 진리거리",
        "en": "Panda Base · Wuhou Shrine · Jinli"
      },
      "sub": {
        "ko": "판다가 가장 활발한 오전에 기지로 들어가고, 오후에는 삼국지의 도시와 청나라 골목, 사천 훠궈로 이어집니다.",
        "en": "Into the panda base while the animals are active, then the Three Kingdoms city, Qing-dynasty lanes and hotpot."
      },
      "blocks": [
        {
          "t": "07:30",
          "text": {
            "ko": "호텔 조식 (뷔페)",
            "en": "Hotel breakfast (buffet)"
          }
        },
        {
          "t": "08:20",
          "text": {
            "ko": "청두 자이언트판다 번식연구기지 — 개장 직후, 새끼 판다방과 야외 방사장",
            "en": "Chengdu Research Base of Giant Panda Breeding — just after opening, nursery and outdoor enclosures"
          }
        },
        {
          "t": "11:40",
          "text": {
            "ko": "우허사(武侯祠) — 삼국지 유적과 혜릉",
            "en": "Wuhou Shrine — Three Kingdoms halls and Hui Mausoleum"
          }
        },
        {
          "t": "12:50",
          "text": {
            "ko": "중식 — 사천 반점 (단단면 · 자장면)",
            "en": "Lunch — Sichuan noodles (dandan and zhajiang)"
          }
        },
        {
          "t": "14:20",
          "text": {
            "ko": "진리거리(锦里) — 삼국 문화 거리, 변검·그림자극",
            "en": "Jinli old street — Three Kingdoms crafts, face-changing and shadow puppets"
          }
        },
        {
          "t": "16:30",
          "text": {
            "ko": "콴자이샹쯔(宽窄巷子) — 청나라 골목과 찻집",
            "en": "Kuanzhai Alley — Qing lanes and teahouses"
          }
        },
        {
          "t": "18:40",
          "text": {
            "ko": "석식 — 사천 훠궈",
            "en": "Dinner — Sichuan hotpot"
          }
        },
        {
          "t": "20:00",
          "text": {
            "ko": "사천극 변검 공연 (선택 · 추가 비용) 또는 호텔 복귀",
            "en": "Sichuan opera face-changing show (optional, extra) or back to the hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔 뷔페",
          "en": "Hotel buffet"
        },
        "l": {
          "ko": "사천 반점",
          "en": "Sichuan noodles"
        },
        "d": {
          "ko": "사천 훠궈",
          "en": "Sichuan hotpot"
        }
      },
      "stay": {
        "name": {
          "ko": "청두 5성 호텔 (확정 예정)",
          "en": "Chengdu 5-star hotel (to be confirmed)"
        },
        "grade": "5성",
        "area": {
          "ko": "춘시루·톈푸광장 일대",
          "en": "Chunxi Road · Tianfu Square"
        }
      }
    },
    {
      "n": 3,
      "dow": {
        "ko": "3일차",
        "en": "Day 3"
      },
      "title": {
        "ko": "두장옌 · 칭청산",
        "en": "Dujiangyan · Qingcheng Mountain"
      },
      "sub": {
        "ko": "2,200년 전에 만든 관개 유적과 도교의 산. 청두 근교에서 가장 조용하고 그늘이 많은 하루입니다.",
        "en": "Irrigation works built 2,200 years ago and a Taoist mountain — the quietest, shadiest day near Chengdu."
      },
      "blocks": [
        {
          "t": "07:40",
          "text": {
            "ko": "호텔 조식 (뷔페)",
            "en": "Hotel breakfast (buffet)"
          }
        },
        {
          "t": "08:30",
          "text": {
            "ko": "두장옌(都江堰) — 민강을 나눈 어저우언 · 안란삭교 · 이왕묘",
            "en": "Dujiangyan — the Fish Mouth levee, Anlan suspension bridge and Erwang Temple"
          }
        },
        {
          "t": "11:50",
          "text": {
            "ko": "중식 — 두장옌 향토요리",
            "en": "Lunch — Dujiangyan local cooking"
          }
        },
        {
          "t": "13:10",
          "text": {
            "ko": "칭청산(青城山) 케이블카 → 상청궁 · 도교 사찰 숲길",
            "en": "Qingcheng Mountain cable car to Shangqing Palace and the Taoist forest paths"
          }
        },
        {
          "t": "17:00",
          "text": {
            "ko": "청두 복귀 — 약 1시간 20분",
            "en": "Return to Chengdu — about 1 h 20 min"
          }
        },
        {
          "t": "18:40",
          "text": {
            "ko": "석식 — 사천 가정식",
            "en": "Dinner — home-style Sichuan"
          }
        },
        {
          "t": "20:00",
          "text": {
            "ko": "호텔 복귀 · 휴식",
            "en": "Back to the hotel and rest"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔 뷔페",
          "en": "Hotel buffet"
        },
        "l": {
          "ko": "두장옌 향토요리",
          "en": "Dujiangyan local"
        },
        "d": {
          "ko": "사천 가정식",
          "en": "Home-style Sichuan"
        }
      },
      "stay": {
        "name": {
          "ko": "청두 5성 호텔 (확정 예정)",
          "en": "Chengdu 5-star hotel (to be confirmed)"
        },
        "grade": "5성",
        "area": {
          "ko": "춘시루·톈푸광장 일대",
          "en": "Chunxi Road · Tianfu Square"
        }
      }
    },
    {
      "n": 4,
      "dow": {
        "ko": "4일차",
        "en": "Day 4"
      },
      "title": {
        "ko": "청두 → 충칭 · 츠치커우 · 홍야동",
        "en": "Chengdu → Chongqing · Ciqikou · Hongyadong"
      },
      "sub": {
        "ko": "고속철로 두 시간이면 산성 충칭입니다. 오후는 자링강변 옛 마을, 밤은 열한 층이 켜지는 홍야동.",
        "en": "Two hours by high-speed rail to the mountain city; an old river town in the afternoon, Hongyadong lit up at night."
      },
      "blocks": [
        {
          "t": "07:20",
          "text": {
            "ko": "호텔 조식 (뷔페)",
            "en": "Hotel breakfast (buffet)"
          }
        },
        {
          "t": "08:20",
          "text": {
            "ko": "청두동역 이동 · 열차 탑승 수속",
            "en": "Transfer to Chengdu East station, board the train"
          }
        },
        {
          "t": "09:54",
          "text": {
            "ko": "G8501 청두동 출발 → 11:45 충칭북 도착 (1시간 51분)",
            "en": "G8501 departs Chengdu East → Chongqing North 11:45 (1 h 51 min)"
          }
        },
        {
          "t": "12:10",
          "text": {
            "ko": "중식 — 충칭 샤오몐 · 마라탕",
            "en": "Lunch — Chongqing xiaomian and malatang"
          }
        },
        {
          "t": "13:40",
          "text": {
            "ko": "츠치커우(磁器口) 고진 — 자링강변 옛 마을, 찻집과 도자기 가게",
            "en": "Ciqikou old town — lanes above the Jialing river, teahouses and pottery shops"
          }
        },
        {
          "t": "16:20",
          "text": {
            "ko": "어링공원(鹅岭公园) — 량장(两江)이 만나는 지점 전망",
            "en": "Eling Park — view over the confluence of the two rivers"
          }
        },
        {
          "t": "18:00",
          "text": {
            "ko": "석식 — 충칭 훠궈 (구우궁)",
            "en": "Dinner — Chongqing hotpot (nine-grid)"
          }
        },
        {
          "t": "19:40",
          "text": {
            "ko": "홍야동(洪崖洞) 야경 — 11층 누각의 등불과 첸쓰먼 대교",
            "en": "Hongyadong at night — eleven storeys of lanterns below Qiansimen bridge"
          }
        },
        {
          "t": "21:00",
          "text": {
            "ko": "호텔 체크인",
            "en": "Hotel check-in"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔 뷔페",
          "en": "Hotel buffet"
        },
        "l": {
          "ko": "충칭 샤오몐",
          "en": "Chongqing noodles"
        },
        "d": {
          "ko": "충칭 훠궈",
          "en": "Chongqing hotpot"
        }
      },
      "stay": {
        "name": {
          "ko": "충칭 5성 호텔 (확정 예정)",
          "en": "Chongqing 5-star hotel (to be confirmed)"
        },
        "grade": "5성",
        "area": {
          "ko": "지에팡베이·홍야동 일대",
          "en": "Jiefangbei · Hongyadong"
        }
      },
      "move": "G8501"
    },
    {
      "n": 5,
      "dow": {
        "ko": "5일차",
        "en": "Day 5"
      },
      "title": {
        "ko": "리쯔바 · 장강 케이블카 · 량장 야경",
        "en": "Liziba · Yangtze cableway · two-rivers night"
      },
      "sub": {
        "ko": "건물을 관통하는 모노레일, 강을 건너는 케이블카, 배 위에서 보는 두 강의 야경 — 충칭의 하루.",
        "en": "A monorail through a building, a cable car over the river, two rivers at night from the water — Chongqing in a day."
      },
      "blocks": [
        {
          "t": "08:00",
          "text": {
            "ko": "호텔 조식 (뷔페)",
            "en": "Hotel breakfast (buffet)"
          }
        },
        {
          "t": "09:00",
          "text": {
            "ko": "리쯔바역(李子坝) — 모노레일이 19층 건물을 관통하는 장면",
            "en": "Liziba station — the monorail running through a 19-storey building"
          }
        },
        {
          "t": "10:00",
          "text": {
            "ko": "중국삼협박물관 — 장강과 삼협의 역사, 이주 기록",
            "en": "Three Gorges Museum — the Yangtze, the gorges and the resettlement record"
          }
        },
        {
          "t": "11:50",
          "text": {
            "ko": "중식 — 충칭 향토요리",
            "en": "Lunch — Chongqing local cooking"
          }
        },
        {
          "t": "13:00",
          "text": {
            "ko": "인민대례당(人民大礼堂) 외관 · 지에팡베이 보행가",
            "en": "People’s Great Hall exterior and Jiefangbei pedestrian square"
          }
        },
        {
          "t": "15:00",
          "text": {
            "ko": "장강 케이블카(长江索道) 왕복 — 강 위 1,166m",
            "en": "Yangtze River cableway round trip — 1,166 m across the water"
          }
        },
        {
          "t": "16:40",
          "text": {
            "ko": "난빈루(南滨路) 산책 — 강 건너 유중반도 스카이라인",
            "en": "Nanbin Road riverside walk facing the Yuzhong peninsula skyline"
          }
        },
        {
          "t": "18:20",
          "text": {
            "ko": "석식 — 충칭 강변 식당 (장강 야경)",
            "en": "Dinner — riverside Chongqing restaurant facing the Yangtze"
          }
        },
        {
          "t": "19:50",
          "text": {
            "ko": "량장 유람선(两江游) — 약 60분, 두 강의 야경",
            "en": "Two-rivers night cruise — about 60 min between the Jialing and the Yangtze"
          }
        },
        {
          "t": "21:10",
          "text": {
            "ko": "호텔 복귀",
            "en": "Back to the hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔 뷔페",
          "en": "Hotel buffet"
        },
        "l": {
          "ko": "충칭 향토요리",
          "en": "Chongqing local"
        },
        "d": {
          "ko": "강변 식당",
          "en": "Riverside restaurant"
        }
      },
      "stay": {
        "name": {
          "ko": "충칭 5성 호텔 (확정 예정)",
          "en": "Chongqing 5-star hotel (to be confirmed)"
        },
        "grade": "5성",
        "area": {
          "ko": "지에팡베이·홍야동 일대",
          "en": "Jiefangbei · Hongyadong"
        }
      }
    },
    {
      "n": 6,
      "dow": {
        "ko": "6일차",
        "en": "Day 6"
      },
      "title": {
        "ko": "충칭 → 장자제 · 톈먼산",
        "en": "Chongqing → Zhangjiajie · Tianmen Mountain"
      },
      "sub": {
        "ko": "오전에 고속철로 후난에 들어가 오후에는 7,455m 케이블카로 천문동까지 — 이동과 절경을 하루에 묶었습니다.",
        "en": "A morning train into Hunan, then the 7,455 m cable car to Heaven’s Gate in the afternoon."
      },
      "blocks": [
        {
          "t": "07:20",
          "text": {
            "ko": "호텔 조식 (뷔페)",
            "en": "Hotel breakfast (buffet)"
          }
        },
        {
          "t": "08:30",
          "text": {
            "ko": "충칭동역 이동 · 열차 탑승 수속",
            "en": "Transfer to Chongqing East station, board the train"
          }
        },
        {
          "t": "09:52",
          "text": {
            "ko": "G2445 충칭동 출발 → 11:58 장자제서 도착 (2시간 6분)",
            "en": "G2445 departs Chongqing East → Zhangjiajie West 11:58 (2 h 06 min)"
          }
        },
        {
          "t": "12:20",
          "text": {
            "ko": "중식 — 후난 향토요리",
            "en": "Lunch — Hunan local cooking"
          }
        },
        {
          "t": "13:40",
          "text": {
            "ko": "톈먼산 케이블카 — 세계 최장 7,455m, 약 30분",
            "en": "Tianmen Mountain cable car — the world’s longest at 7,455 m, about 30 min"
          }
        },
        {
          "t": "14:40",
          "text": {
            "ko": "유리잔도(鬼谷栈道) · 톈먼사 · 윈멍선정 전망대 1,518m",
            "en": "Guigu glass walkway, Tianmen Temple and Yunmeng summit at 1,518 m"
          }
        },
        {
          "t": "16:20",
          "text": {
            "ko": "에스컬레이터로 톈먼동(天門洞) — 131.5m 자연 석문, 999계단",
            "en": "Escalators down to Tianmen Cave — a 131.5 m natural arch above 999 steps"
          }
        },
        {
          "t": "18:00",
          "text": {
            "ko": "케이블카로 하산 · 호텔 이동",
            "en": "Cable car down and transfer to the hotel"
          }
        },
        {
          "t": "19:00",
          "text": {
            "ko": "석식 — 투자족 전통요리",
            "en": "Dinner — Tujia traditional cooking"
          }
        },
        {
          "t": "20:20",
          "text": {
            "ko": "호텔 체크인",
            "en": "Hotel check-in"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔 뷔페",
          "en": "Hotel buffet"
        },
        "l": {
          "ko": "후난 향토요리",
          "en": "Hunan local"
        },
        "d": {
          "ko": "투자족 요리",
          "en": "Tujia"
        }
      },
      "stay": {
        "name": {
          "ko": "장자제 4~5성 호텔 (확정 예정)",
          "en": "Zhangjiajie 4–5 star hotel (to be confirmed)"
        },
        "grade": "4~5성",
        "area": {
          "ko": "장자제 시내",
          "en": "Zhangjiajie city"
        }
      },
      "move": "G2445"
    },
    {
      "n": 7,
      "dow": {
        "ko": "7일차",
        "en": "Day 7"
      },
      "title": {
        "ko": "우링위안 · 위안자제 · 톈쯔산",
        "en": "Wulingyuan · Yuanjiajie · Tianzi Mountain"
      },
      "sub": {
        "ko": "아바타의 봉우리가 실제로 있는 곳. 백룡 엘리베이터로 올라 능선을 걷고 케이블카로 내려옵니다.",
        "en": "Where the Avatar pillars actually stand: up by the Bailong Elevator, along the ridge, down by cable car."
      },
      "blocks": [
        {
          "t": "07:30",
          "text": {
            "ko": "호텔 조식 (뷔페)",
            "en": "Hotel breakfast (buffet)"
          }
        },
        {
          "t": "08:40",
          "text": {
            "ko": "우링위안 입구 → 백룡 엘리베이터 (326m, 66초)",
            "en": "Wulingyuan gate and the Bailong Elevator — 326 m in 66 seconds"
          }
        },
        {
          "t": "09:30",
          "text": {
            "ko": "위안자제(袁家界) — 미혼대 · 천하제일교 · 아바타 할렐루야산",
            "en": "Yuanjiajie — Mihun Terrace, the First Bridge Under Heaven and the Avatar peak"
          }
        },
        {
          "t": "12:00",
          "text": {
            "ko": "중식 — 공원 내 식당",
            "en": "Lunch — park restaurant"
          }
        },
        {
          "t": "13:20",
          "text": {
            "ko": "톈쯔산(天子山) — 어필봉 · 허룽공원 · 케이블카 하산",
            "en": "Tianzi Mountain — Imperial Brush Peaks, He Long Park and the cable car down"
          }
        },
        {
          "t": "17:00",
          "text": {
            "ko": "우링위안 호텔 체크인",
            "en": "Wulingyuan hotel check-in"
          }
        },
        {
          "t": "18:30",
          "text": {
            "ko": "석식 — 후난 향토요리",
            "en": "Dinner — Hunan local"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔 뷔페",
          "en": "Hotel buffet"
        },
        "l": {
          "ko": "공원 내 식당",
          "en": "Park restaurant"
        },
        "d": {
          "ko": "후난 향토요리",
          "en": "Hunan local"
        }
      },
      "stay": {
        "name": {
          "ko": "우링위안 4~5성 호텔 (확정 예정)",
          "en": "Wulingyuan 4–5 star hotel (to be confirmed)"
        },
        "grade": "4~5성",
        "area": {
          "ko": "우링위안 입구",
          "en": "Wulingyuan park gate"
        }
      }
    },
    {
      "n": 8,
      "dow": {
        "ko": "8일차",
        "en": "Day 8"
      },
      "title": {
        "ko": "진볜시 · 스리화랑 · 바오펑호",
        "en": "Golden Whip Stream · Shili Gallery · Baofeng Lake"
      },
      "sub": {
        "ko": "봉우리 아래 계곡을 걷고, 관광열차로 그림 같은 골짜기를 지나 호수 위 배로 마무리하는 날입니다.",
        "en": "A valley walk beneath the pillars, a sightseeing train through the gallery, and a boat to finish."
      },
      "blocks": [
        {
          "t": "08:00",
          "text": {
            "ko": "호텔 조식 (뷔페)",
            "en": "Hotel breakfast (buffet)"
          }
        },
        {
          "t": "09:00",
          "text": {
            "ko": "진볜시(金鞭溪) 계곡 산책 — 약 2.5km, 완만한 물길",
            "en": "Golden Whip Stream walk — about 2.5 km on level paths"
          }
        },
        {
          "t": "11:40",
          "text": {
            "ko": "중식 — 산채 요리",
            "en": "Lunch — mountain vegetable cooking"
          }
        },
        {
          "t": "12:50",
          "text": {
            "ko": "스리화랑(十里画廊) — 관광열차로 골짜기 봉우리 감상",
            "en": "Shili Gallery — sightseeing train beneath the valley peaks"
          }
        },
        {
          "t": "14:40",
          "text": {
            "ko": "바오펑호(宝峰湖) 유람선 — 투자족 민요",
            "en": "Baofeng Lake boat — Tujia folk songs across the water"
          }
        },
        {
          "t": "16:40",
          "text": {
            "ko": "장자제 시내 이동 — 약 40분",
            "en": "Drive to Zhangjiajie city — about 40 min"
          }
        },
        {
          "t": "18:00",
          "text": {
            "ko": "석식 — 후난 향토요리",
            "en": "Dinner — Hunan local"
          }
        },
        {
          "t": "19:30",
          "text": {
            "ko": "호텔 체크인 (장자제서역 인근)",
            "en": "Hotel check-in near Zhangjiajie West station"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔 뷔페",
          "en": "Hotel buffet"
        },
        "l": {
          "ko": "산채 요리",
          "en": "Mountain vegetables"
        },
        "d": {
          "ko": "후난 향토요리",
          "en": "Hunan local"
        }
      },
      "stay": {
        "name": {
          "ko": "장자제 4~5성 호텔 (확정 예정)",
          "en": "Zhangjiajie 4–5 star hotel (to be confirmed)"
        },
        "grade": "4~5성",
        "area": {
          "ko": "장자제 시내",
          "en": "Zhangjiajie city"
        }
      }
    },
    {
      "n": 9,
      "dow": {
        "ko": "9일차",
        "en": "Day 9"
      },
      "title": {
        "ko": "장자제 → 광저우 · 융칭팡 · 주강 야유",
        "en": "Zhangjiajie → Guangzhou · Yongqingfang · Pearl River"
      },
      "sub": {
        "ko": "고속철로 남쪽 광저우로 내려와, 저녁에는 치러우 골목과 강 위에서 광저우의 첫인상을 담습니다.",
        "en": "South by high-speed rail to Guangzhou, then arcaded lanes and the river for a first impression."
      },
      "blocks": [
        {
          "t": "07:40",
          "text": {
            "ko": "호텔 조식 (뷔페)",
            "en": "Hotel breakfast (buffet)"
          }
        },
        {
          "t": "08:40",
          "text": {
            "ko": "장자제서역 이동 · 열차 탑승 수속",
            "en": "Transfer to Zhangjiajie West station, board the train"
          }
        },
        {
          "t": "09:42",
          "text": {
            "ko": "G6151 장자제서 출발 → 15:30 광저우남 도착 (5시간 48분)",
            "en": "G6151 departs Zhangjiajie West → Guangzhou South 15:30 (5 h 48 min)"
          }
        },
        {
          "t": "15:50",
          "text": {
            "ko": "전용차량으로 호텔 이동 — 약 40분",
            "en": "Private coach to the hotel — about 40 min"
          }
        },
        {
          "t": "16:40",
          "text": {
            "ko": "융칭팡(永慶坊) · 언닝루 — 치러우 골목과 이소룡 조거",
            "en": "Yongqingfang and Enning Road — arcade lanes and Bruce Lee’s ancestral house"
          }
        },
        {
          "t": "18:20",
          "text": {
            "ko": "석식 — 광둥요리",
            "en": "Dinner — Cantonese"
          }
        },
        {
          "t": "19:50",
          "text": {
            "ko": "주강 야유 — 천자부두 승선, 약 60분",
            "en": "Pearl River night cruise — boarding at Tianzi Pier, about 60 min"
          }
        },
        {
          "t": "21:10",
          "text": {
            "ko": "호텔 체크인",
            "en": "Hotel check-in"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔 뷔페",
          "en": "Hotel buffet"
        },
        "l": "",
        "d": {
          "ko": "광둥요리",
          "en": "Cantonese"
        }
      },
      "stay": {
        "name": {
          "ko": "광저우 5성 호텔 (확정 예정)",
          "en": "Guangzhou 5-star hotel (to be confirmed)"
        },
        "grade": "5성",
        "area": {
          "ko": "톈허·주강변",
          "en": "Tianhe · Pearl River"
        }
      },
      "move": "G6151"
    },
    {
      "n": 10,
      "dow": {
        "ko": "10일차",
        "en": "Day 10"
      },
      "title": {
        "ko": "진가사 · 리즈완 · 광저우타워 488m",
        "en": "Chen Clan Hall · Lychee Bay · Canton Tower 488 m"
      },
      "sub": {
        "ko": "광둥 공예와 시관의 아침 차, 보행가, 그리고 해질 무렵 488m 전망대까지 — 광저우를 한 바퀴 도는 날.",
        "en": "Cantonese craft, morning tea in Xiguan, the pedestrian street and the 488 m deck at dusk."
      },
      "blocks": [
        {
          "t": "08:00",
          "text": {
            "ko": "호텔 조식 (뷔페)",
            "en": "Hotel breakfast (buffet)"
          }
        },
        {
          "t": "09:00",
          "text": {
            "ko": "진가사(陈氏书院) — 광둥 민간공예박물관, 목조·석조·도자 장식",
            "en": "Chen Clan Ancestral Hall — Guangdong Folk Craft Museum, wood, stone and ceramic ornament"
          }
        },
        {
          "t": "10:40",
          "text": {
            "ko": "리즈완(荔枝湾) — 시관 옛 마을 산책과 얌차",
            "en": "Lychee Bay — Xiguan lanes and yum cha"
          }
        },
        {
          "t": "12:20",
          "text": {
            "ko": "중식 — 광저우 딤섬 (새우교자 · 차슈바오 · 창펀)",
            "en": "Lunch — dim sum (shrimp dumplings, char siu bao, rice rolls)"
          }
        },
        {
          "t": "14:00",
          "text": {
            "ko": "베이징루(北京路) 보행가 — 송·명 노면 유적, 쇼핑",
            "en": "Beijing Road pedestrian street — Song and Ming road remains and shopping"
          }
        },
        {
          "t": "15:40",
          "text": {
            "ko": "화청광장 · 광저우 도서관 · 오페라하우스 외관",
            "en": "Huacheng Square, Guangzhou Library and the Opera House exterior"
          }
        },
        {
          "t": "17:20",
          "text": {
            "ko": "광저우타워 전망대 488m — 해질녘에서 야경까지",
            "en": "Canton Tower 488 m deck — from sunset into the lights"
          }
        },
        {
          "t": "19:20",
          "text": {
            "ko": "석식 — 광저우 로스트구스(烧鹅)",
            "en": "Dinner — Cantonese roast goose"
          }
        },
        {
          "t": "20:40",
          "text": {
            "ko": "호텔 복귀",
            "en": "Back to the hotel"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔 뷔페",
          "en": "Hotel buffet"
        },
        "l": {
          "ko": "광저우 딤섬",
          "en": "Dim sum"
        },
        "d": {
          "ko": "로스트구스",
          "en": "Roast goose"
        }
      },
      "stay": {
        "name": {
          "ko": "광저우 5성 호텔 (확정 예정)",
          "en": "Guangzhou 5-star hotel (to be confirmed)"
        },
        "grade": "5성",
        "area": {
          "ko": "톈허·주강변",
          "en": "Tianhe · Pearl River"
        }
      }
    },
    {
      "n": 11,
      "dow": {
        "ko": "11일차",
        "en": "Day 11"
      },
      "title": {
        "ko": "사몐다오 · 바이윈산 · 자유시간",
        "en": "Shamian · Baiyun Mountain · free time"
      },
      "sub": {
        "ko": "조계지 거리와 도시를 내려다보는 산, 그리고 마지막 쇼핑을 위한 자유시간을 둡니다.",
        "en": "Concession-era streets, the mountain over the city, and free time for last shopping."
      },
      "blocks": [
        {
          "t": "08:00",
          "text": {
            "ko": "호텔 조식 (뷔페)",
            "en": "Hotel breakfast (buffet)"
          }
        },
        {
          "t": "09:00",
          "text": {
            "ko": "사몐다오(沙面岛) — 조계지 시대 건축 · 성당 · 주강변 가로수길",
            "en": "Shamian Island — concession buildings, church and riverside avenues"
          }
        },
        {
          "t": "11:00",
          "text": {
            "ko": "바이윈산 케이블카 → 마싱링 전망 · 포곡 계곡 산책",
            "en": "Baiyun Mountain cable car to Moxing Summit and the Pugu valley walk"
          }
        },
        {
          "t": "12:40",
          "text": {
            "ko": "중식 — 광둥 향토요리",
            "en": "Lunch — local Cantonese"
          }
        },
        {
          "t": "14:00",
          "text": {
            "ko": "톈허 자유시간 — 쇼핑·카페 (가이드 상담 가능)",
            "en": "Free time in Tianhe — shopping and cafés, with guide advice"
          }
        },
        {
          "t": "18:00",
          "text": {
            "ko": "석식 — 광둥 해산물",
            "en": "Dinner — Cantonese seafood"
          }
        },
        {
          "t": "19:30",
          "text": {
            "ko": "호텔 복귀 · 짐 정리",
            "en": "Back to the hotel and pack"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔 뷔페",
          "en": "Hotel buffet"
        },
        "l": {
          "ko": "광둥 향토요리",
          "en": "Local Cantonese"
        },
        "d": {
          "ko": "광둥 해산물",
          "en": "Cantonese seafood"
        }
      },
      "stay": {
        "name": {
          "ko": "광저우 5성 호텔 (확정 예정)",
          "en": "Guangzhou 5-star hotel (to be confirmed)"
        },
        "grade": "5성",
        "area": {
          "ko": "톈허·주강변",
          "en": "Tianhe · Pearl River"
        }
      }
    },
    {
      "n": 12,
      "dow": {
        "ko": "귀국일",
        "en": "Return"
      },
      "title": {
        "ko": "광저우 → 인천",
        "en": "Guangzhou → Incheon"
      },
      "sub": {
        "ko": "13:20 귀국 편에 맞춰 아침을 여유 있게 씁니다. 수속 시간을 넉넉히 두고 공항으로 이동합니다.",
        "en": "A relaxed morning before the 13:20 flight, with plenty of time for airport formalities."
      },
      "blocks": [
        {
          "t": "07:40",
          "text": {
            "ko": "호텔 조식 (뷔페)",
            "en": "Hotel breakfast (buffet)"
          }
        },
        {
          "t": "09:20",
          "text": {
            "ko": "체크아웃 · 공항 이동 — 약 50분",
            "en": "Check out and transfer to the airport — about 50 min"
          }
        },
        {
          "t": "10:20",
          "text": {
            "ko": "광저우 바이윈공항 도착 · 단체 수속 · 면세점",
            "en": "Arrive Baiyun Airport, group check-in and duty free"
          }
        },
        {
          "t": "13:20",
          "text": {
            "ko": "KE868 광저우 출발",
            "en": "KE868 departs Guangzhou"
          }
        },
        {
          "t": "17:55",
          "text": {
            "ko": "인천 도착",
            "en": "Arrive Incheon"
          }
        }
      ],
      "meals": {
        "b": {
          "ko": "호텔 뷔페",
          "en": "Hotel buffet"
        },
        "l": "",
        "d": ""
      },
      "move": "KE868"
    }
  ],
  "hotels": [
    {
      "name": {
        "ko": "청두 5성 호텔 (확정 예정)",
        "en": "Chengdu 5-star hotel (to be confirmed)"
      },
      "grade": "5성",
      "area": {
        "ko": "춘시루·톈푸광장 중심 — 판다기지까지 차로 40분",
        "en": "Chunxi Road and Tianfu Square — 40 min by car to the Panda Base"
      },
      "room": {
        "ko": "2인 1실 (트윈)",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "수영장",
          "en": "Pool"
        },
        {
          "ko": "피트니스",
          "en": "Gym"
        },
        {
          "ko": "레스토랑 · 뷔페 조식",
          "en": "Restaurants and buffet breakfast"
        },
        {
          "ko": "무료 Wi-Fi",
          "en": "Free Wi-Fi"
        }
      ],
      "note": {
        "ko": "확정 호텔명·객실은 예약 확정 시 안내드립니다. 후보 — 청두 리츠칼튼 · 세인트레지스 · 인터컨티넨탈. 동급 호텔로 대체될 수 있습니다.",
        "en": "The final hotel and rooms are confirmed at booking. Candidates — The Ritz-Carlton Chengdu, The St. Regis, InterContinental. A hotel of the same grade may be substituted."
      },
      "nights": 3
    },
    {
      "name": {
        "ko": "충칭 5성 호텔 (확정 예정)",
        "en": "Chongqing 5-star hotel (to be confirmed)"
      },
      "grade": "5성",
      "area": {
        "ko": "지에팡베이·홍야동 — 야경 도보권",
        "en": "Jiefangbei and Hongyadong, walkable to the night view"
      },
      "room": {
        "ko": "2인 1실 (트윈)",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "수영장",
          "en": "Pool"
        },
        {
          "ko": "피트니스",
          "en": "Gym"
        },
        {
          "ko": "레스토랑 · 뷔페 조식",
          "en": "Restaurants and buffet breakfast"
        },
        {
          "ko": "무료 Wi-Fi",
          "en": "Free Wi-Fi"
        }
      ],
      "note": {
        "ko": "후보 — 충칭 니코 호텔 · 하얏트 리젠시 · 인터컨티넨탈. 동급 호텔로 대체될 수 있습니다.",
        "en": "Candidates — Niccolo Chongqing, Hyatt Regency, InterContinental. A hotel of the same grade may be substituted."
      },
      "nights": 2
    },
    {
      "name": {
        "ko": "장자제 4~5성 호텔 (확정 예정)",
        "en": "Zhangjiajie 4–5 star hotel (to be confirmed)"
      },
      "grade": "4~5성",
      "area": {
        "ko": "장자제 시내 — 톈먼산 케이블카역까지 차로 10분",
        "en": "Zhangjiajie city — 10 min by car to the Tianmen cable car station"
      },
      "room": {
        "ko": "2인 1실 (트윈)",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식 뷔페",
          "en": "Buffet breakfast"
        },
        {
          "ko": "무료 Wi-Fi",
          "en": "Free Wi-Fi"
        },
        {
          "ko": "짐 보관",
          "en": "Luggage storage"
        }
      ],
      "note": {
        "ko": "장자제는 5성 호텔이 적어 4~5성으로 안내합니다. 후보 — 장자제 인터컨티넨탈 · 크라운 플라자. 동급 호텔로 대체될 수 있습니다.",
        "en": "Zhangjiajie has few five-star hotels, so a 4–5 star property is used. Candidates — InterContinental Zhangjiajie, Crowne Plaza. A hotel of the same grade may be substituted."
      },
      "nights": 1
    },
    {
      "name": {
        "ko": "우링위안 4~5성 호텔 (확정 예정)",
        "en": "Wulingyuan 4–5 star hotel (to be confirmed)"
      },
      "grade": "4~5성",
      "area": {
        "ko": "우링위안 입구 — 공원 셔틀 정류장 도보권",
        "en": "Wulingyuan gate, walkable to the park shuttle stop"
      },
      "room": {
        "ko": "2인 1실 (트윈)",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "조식 뷔페",
          "en": "Buffet breakfast"
        },
        {
          "ko": "무료 Wi-Fi",
          "en": "Free Wi-Fi"
        },
        {
          "ko": "짐 보관",
          "en": "Luggage storage"
        }
      ],
      "note": {
        "ko": "후보 — 풀만 우링위안 · 크라운 플라자. 동급 호텔로 대체될 수 있습니다.",
        "en": "Candidates — Pullman Wulingyuan, Crowne Plaza. A hotel of the same grade may be substituted."
      },
      "nights": 1
    },
    {
      "name": {
        "ko": "광저우 5성 호텔 (확정 예정)",
        "en": "Guangzhou 5-star hotel (to be confirmed)"
      },
      "grade": "5성",
      "area": {
        "ko": "톈허·주강변 — 야유 부두까지 차로 15분",
        "en": "Tianhe and the Pearl River — 15 min by car to the cruise pier"
      },
      "room": {
        "ko": "2인 1실 (트윈)",
        "en": "Twin sharing"
      },
      "amen": [
        {
          "ko": "수영장",
          "en": "Pool"
        },
        {
          "ko": "피트니스",
          "en": "Gym"
        },
        {
          "ko": "레스토랑 · 뷔페 조식",
          "en": "Restaurants and buffet breakfast"
        },
        {
          "ko": "무료 Wi-Fi",
          "en": "Free Wi-Fi"
        }
      ],
      "note": {
        "ko": "후보 — 포시즌스 광저우 · 만다린 오리엔탈 · 화이트 스완. 동급 호텔로 대체될 수 있습니다.",
        "en": "Candidates — Four Seasons Guangzhou, Mandarin Oriental, White Swan. A hotel of the same grade may be substituted."
      },
      "nights": 3
    }
  ],
  "meals": {
    "special": [
      {
        "name": {
          "ko": "사천 훠궈",
          "en": "Sichuan hotpot"
        },
        "desc": {
          "ko": "홍탕과 백탕을 함께 끓여 고기·두부·채소를 익혀 먹는 청두의 대표 식사. 맵기를 조절해 드립니다.",
          "en": "A split red-and-white broth for meat, tofu and vegetables — Chengdu’s signature meal, with the heat adjusted for you."
        }
      },
      {
        "name": {
          "ko": "사천 마파두부",
          "en": "Sichuan mapo tofu"
        },
        "desc": {
          "ko": "두반장과 화자오로 볶은 두부 — 청두 진리거리 인근 노포에서 먹습니다.",
          "en": "Tofu braised with chilli bean paste and Sichuan pepper at an old house near Jinli."
        }
      },
      {
        "name": {
          "ko": "충칭 훠궈(구우궁)",
          "en": "Chongqing nine-grid hotpot"
        },
        "desc": {
          "ko": "아홉 칸으로 나눈 냄비에 소고기·내장·두부를 담가 먹는 충칭식. 국물이 진하고 맵습니다.",
          "en": "A nine-grid pot of beef, offal and tofu — Chongqing style, deeper and hotter than Chengdu’s."
        }
      },
      {
        "name": {
          "ko": "후난 투자족 요리",
          "en": "Hunan and Tujia cooking"
        },
        "desc": {
          "ko": "장자제 산채와 훈제 고기, 매콤한 볶음 — 공원 일정 뒤에 먹는 향토 식사.",
          "en": "Mountain vegetables, smoked pork and spicy stir-fries around the Zhangjiajie days."
        }
      },
      {
        "name": {
          "ko": "광저우 딤섬 · 로스트구스",
          "en": "Guangzhou dim sum and roast goose"
        },
        "desc": {
          "ko": "새우교자·차슈바오·창펀을 차와 함께, 저녁은 바삭한 거위구이. 광저우 마지막 날의 식탁입니다.",
          "en": "Shrimp dumplings, char siu bao and rice rolls with tea, then crisp roast goose on the last evening."
        }
      }
    ]
  },
  "notes": [
    {
      "ko": "중국국제항공 CA402(인천 14:55 → 청두 18:00) · 대한항공 KE868(광저우 13:20 → 인천 17:55) 정규편 기준입니다. 항공 스케줄은 항공사 사정에 따라 변경될 수 있습니다.",
      "en": "Based on scheduled Air China CA402 (Incheon 14:55 → Chengdu 18:00) and Korean Air KE868 (Guangzhou 13:20 → Incheon 17:55); timings may change by airline decision."
    },
    {
      "ko": "고속철은 청두동→충칭북 G8501(09:54→11:45) · 충칭동→장자제서 G2445(09:52→11:58) · 장자제서→광저우남 G6151(09:42→15:30) 기준이며, 좌석은 2등석 지정입니다. 철도 사정에 따라 차편·시각이 바뀔 수 있습니다.",
      "en": "Rail sectors are based on G8501 Chengdu East–Chongqing North (09:54–11:45), G2445 Chongqing East–Zhangjiajie West (09:52–11:58) and G6151 Zhangjiajie West–Guangzhou South (09:42–15:30), reserved second class; trains and times may change."
    },
    {
      "ko": "장자제→광저우 구간은 고속철 약 5시간 50분 대신 항공(약 1시간 45분, 운항일 확인)으로 바꿀 수 있습니다. 요청 시 견적에 반영합니다.",
      "en": "The Zhangjiajie–Guangzhou sector can be flown (about 1 h 45 min, subject to operating days) instead of the 5 h 50 min train; we quote on request."
    },
    {
      "ko": "톈먼산 케이블카·유리잔도와 우링위안 백룡 엘리베이터는 강풍·우천 시 운행이 중단될 수 있고, 그 경우 셔틀·다른 코스로 대체합니다.",
      "en": "The Tianmen cable car, glass walkway and the Bailong Elevator may close in strong wind or rain; shuttles or an alternative route are then used."
    },
    {
      "ko": "판다기지는 오전 관람이 가장 좋아 개장 직후로 넣었습니다. 성수기에는 입장 예약이 조기 마감될 수 있습니다.",
      "en": "The Panda Base is scheduled right after opening for the best viewing; entry reservations can close early in peak season."
    },
    {
      "ko": "중국 입국 비자·무비자 조건은 국적과 시기에 따라 달라집니다. 출발 전 담당자가 확인해 드립니다.",
      "en": "Visa or visa-free entry depends on nationality and timing; we confirm before departure."
    },
    {
      "ko": "호텔은 등급 기준으로 안내하며, 확정 호텔명은 출발 7일 전에 안내드립니다.",
      "en": "Hotels are shown by grade; the confirmed hotel is advised 7 days before departure."
    }
  ]
},

  /* ===== 5대 그랜드 투어 (2026-12-18) ===== */
  /* ======================================================================
     1. 정통 실크로드 9일 — 우루무치·천산천지·투루판·돈황·서안 (8박 9일)
     ====================================================================== */
  'MTA-OB-SILK': {
    "hotelGrade": {
      "ko": "4~5성 (투루판 4성)",
      "en": "4–5 star (Turpan 4-star)"
    },
    "flight": [
      {
        "no": "",
        "dep": "",
        "arr": "",
        "from": {
          "ko": "인천",
          "en": "Incheon"
        },
        "to": {
          "ko": "우루무치",
          "en": "Urumqi"
        },
        "days": {
          "ko": "직항",
          "en": "nonstop"
        },
        "note": {
          "ko": "편명·시각은 출발일 확정 시 안내",
          "en": "Flight number and time confirmed at booking"
        }
      },
      {
        "no": "",
        "dep": "",
        "arr": "",
        "from": {
          "ko": "서안",
          "en": "Xi'an"
        },
        "to": {
          "ko": "인천",
          "en": "Incheon"
        },
        "days": {
          "ko": "직항",
          "en": "nonstop"
        },
        "note": {
          "ko": "편명·시각은 출발일 확정 시 안내",
          "en": "Flight number and time confirmed at booking"
        }
      }
    ],
    "points": [
      {
        "ko": "천산천지 설산과 호수 — 셔틀·유람선 포함",
        "en": "Tianchi's snow peaks and lake, shuttle and boat included"
      },
      {
        "ko": "화염산 아래 가오창고성 · 포도골 · 칸트 마을",
        "en": "Gaochang ruins, Grape Valley and the karez village below the Flaming Mountains"
      },
      {
        "ko": "명사산 낙타 트레킹과 월아천 석양",
        "en": "Camels on the Mingsha dunes and sunset at Crescent Lake"
      },
      {
        "ko": "막고굴 해설사 동행 8개 굴",
        "en": "Eight caves of Mogao with a site guide"
      },
      {
        "ko": "고속철 4구간으로 잇는 우루무치–돈황–서안",
        "en": "Urumqi–Dunhuang–Xi'an joined by four high-speed rail sectors"
      },
      {
        "ko": "병마용 · 서안 성벽 자전거 · 대안탑",
        "en": "Terracotta Army, the city wall by bicycle and the Big Wild Goose Pagoda"
      }
    ],
    "days": [
      {
        "n": 1,
        "dow": {
          "ko": "출발일",
          "en": "Dep"
        },
        "title": {
          "ko": "인천 → 우루무치 · 서역의 첫 저녁",
          "en": "Incheon → Urumqi · first evening in the Western Regions"
        },
        "sub": {
          "ko": "오후 편으로 인천을 떠나 저녁에 우루무치에 닿습니다. 첫 끼는 신장 특식으로 열고, 다음 날 아침 천산으로 갑니다.",
          "en": "An afternoon flight lands in Urumqi by evening; the first meal is Xinjiang cooking before Tianchi in the morning."
        },
        "blocks": [
          {
            "t": "13:00",
            "text": {
              "ko": "인천국제공항 제1여객터미널 출발층 집결 · 단체 수속 · 인솔자 미팅",
              "en": "Meet at Incheon Terminal 1 departure floor for group check-in and the tour-leader briefing"
            }
          },
          {
            "t": "오후",
            "text": {
              "ko": "인천 출발 — 우루무치까지 약 6시간 (편명·시각은 출발일 확정 시 안내)",
              "en": "Afternoon departure for Urumqi, about 6 hours (flight number and time confirmed at booking)"
            }
          },
          {
            "t": "저녁",
            "text": {
              "ko": "우루무치 디워푸 국제공항 도착 · 입국 수속 · 현지 가이드 미팅",
              "en": "Arrive Urumqi Diwopu, immigration, meet the local guide"
            }
          },
          {
            "t": "20:00",
            "text": {
              "ko": "전용차량으로 시내 이동 — 약 20km / 40분",
              "en": "Private coach into the city — about 20 km / 40 min"
            }
          },
          {
            "t": "20:50",
            "text": {
              "ko": "석식 — 신장 특식 (양꼬치 · 라그만 · 낭)",
              "en": "Dinner — Xinjiang specialities (lamb skewers, laghman, naan)"
            }
          },
          {
            "t": "22:00",
            "text": {
              "ko": "호텔 체크인 · 휴식",
              "en": "Hotel check-in and rest"
            }
          }
        ],
        "meals": {
          "b": "",
          "l": "",
          "d": {
            "ko": "신장 특식",
            "en": "Xinjiang specialities"
          }
        },
        "stay": {
          "name": {
            "ko": "우루무치 5성 호텔 (확정 예정)",
            "en": "Urumqi 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "시내 중심·대바자르 인근",
            "en": "City centre near the Grand Bazaar"
          }
        }
      },
      {
        "n": 2,
        "dow": {
          "ko": "2일차",
          "en": "Day 2"
        },
        "title": {
          "ko": "천산천지 · 우루무치 시내",
          "en": "Tianchi · Urumqi"
        },
        "sub": {
          "ko": "해발 1,980m 천산천지로 올라 설산이 호수에 비치는 아침을 보고, 오후에는 바자르와 박물관에서 신장의 역사를 봅니다.",
          "en": "Up to Tianchi at 1,980 m for snow peaks mirrored in the lake, then the bazaar and museum for Xinjiang's history."
        },
        "blocks": [
          {
            "t": "07:30",
            "text": {
              "ko": "호텔 조식 (뷔페)",
              "en": "Hotel breakfast (buffet)"
            }
          },
          {
            "t": "08:30",
            "text": {
              "ko": "천산천지(天山天池) 국립공원 — 입장 후 셔틀버스로 호수 전망대",
              "en": "Tianchi national park — shuttle bus up to the lake viewpoint"
            }
          },
          {
            "t": "09:40",
            "text": {
              "ko": "천지 유람선 · 서왕모 사당 · 보광동 전망",
              "en": "Lake cruise, Xiwangmu shrine and the Bogda peak view"
            }
          },
          {
            "t": "12:40",
            "text": {
              "ko": "중식 — 현지식 (천지 산채 요리)",
              "en": "Lunch — mountain vegetables at Tianchi"
            }
          },
          {
            "t": "14:30",
            "text": {
              "ko": "국제대바자르 — 신장 특산품과 향신료 시장",
              "en": "International Grand Bazaar — spices and Xinjiang goods"
            }
          },
          {
            "t": "17:00",
            "text": {
              "ko": "신장위구르자치구박물관 — 미라와 실크로드 유물",
              "en": "Xinjiang Regional Museum — mummies and Silk Road finds"
            }
          },
          {
            "t": "18:40",
            "text": {
              "ko": "석식 — 신장 꼬치구이 · 양탕",
              "en": "Dinner — grilled skewers and lamb soup"
            }
          },
          {
            "t": "20:00",
            "text": {
              "ko": "호텔 복귀 · 휴식",
              "en": "Back to the hotel and rest"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": {
            "ko": "천지 산채 요리",
            "en": "Mountain vegetables"
          },
          "d": {
            "ko": "신장 꼬치구이",
            "en": "Grilled skewers"
          }
        },
        "stay": {
          "name": {
            "ko": "우루무치 5성 호텔 (확정 예정)",
            "en": "Urumqi 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "시내 중심·대바자르 인근",
            "en": "City centre near the Grand Bazaar"
          }
        }
      },
      {
        "n": 3,
        "dow": {
          "ko": "3일차",
          "en": "Day 3"
        },
        "title": {
          "ko": "우루무치 → 투루판 · 화염산 · 가오창고성",
          "en": "Urumqi → Turpan · Flaming Mountains · Gaochang"
        },
        "sub": {
          "ko": "고속철로 한 시간이면 투루판 분지입니다. 붉은 산 아래 고성과 포도골, 땅속 수로 칸트를 하루에 봅니다.",
          "en": "An hour by high-speed rail drops into the Turpan basin: red mountains, ruined city, grape valley and underground karez channels."
        },
        "blocks": [
          {
            "t": "07:20",
            "text": {
              "ko": "호텔 조식 후 우루무치역 이동",
              "en": "Breakfast, then transfer to Urumqi station"
            }
          },
          {
            "t": "08:10",
            "text": {
              "ko": "고속철 우루무치 → 투루판북 (약 1시간)",
              "en": "High-speed rail Urumqi → Turpan North (about 1 h)"
            }
          },
          {
            "t": "09:30",
            "text": {
              "ko": "화염산(火焰山) — 서유기의 산, 지표 70℃의 붉은 단층",
              "en": "Flaming Mountains — the Journey to the West ridge where the ground reaches 70 °C"
            }
          },
          {
            "t": "11:40",
            "text": {
              "ko": "중식 — 투루판 향토식 (누른 국수 · 멜론)",
              "en": "Lunch — Turpan noodles and melon"
            }
          },
          {
            "t": "13:00",
            "text": {
              "ko": "가오창고성(高昌故城) — 당나라 때 서역 최대 도시 유적",
              "en": "Gaochang ruins — the largest Western Regions city of Tang times"
            }
          },
          {
            "t": "15:00",
            "text": {
              "ko": "포도골(葡萄沟) — 포도밭 그늘과 우구르 민가",
              "en": "Grape Valley — trellised vineyards and Uyghur homes"
            }
          },
          {
            "t": "16:40",
            "text": {
              "ko": "칸트 마을 — 지하 수로와 건조 주거",
              "en": "Karez village — underground channels and earthen houses"
            }
          },
          {
            "t": "18:20",
            "text": {
              "ko": "석식 — 투루판 특식 (통구이 양고기)",
              "en": "Dinner — Turpan roast lamb"
            }
          },
          {
            "t": "19:40",
            "text": {
              "ko": "호텔 체크인 (투루판)",
              "en": "Hotel check-in in Turpan"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": {
            "ko": "투루판 향토식",
            "en": "Turpan local"
          },
          "d": {
            "ko": "통구이 양고기",
            "en": "Roast lamb"
          }
        },
        "stay": {
          "name": {
            "ko": "투루판 4성 호텔 (확정 예정)",
            "en": "Turpan 4-star hotel (to be confirmed)"
          },
          "grade": "4성",
          "area": {
            "ko": "투루판 시내",
            "en": "Turpan city centre"
          }
        }
      },
      {
        "n": 4,
        "dow": {
          "ko": "4일차",
          "en": "Day 4"
        },
        "title": {
          "ko": "투루판 → 돈황 · 명사산 낙타 · 월아천 석양",
          "en": "Turpan → Dunhuang · camels on the dunes · Crescent Lake at sunset"
        },
        "sub": {
          "ko": "고속철로 고비를 넘어 돈황에 닿습니다. 오후에는 모래능선을 낙타로 오르고, 해질녘 초승달 호수를 봅니다.",
          "en": "High-speed rail across the Gobi to Dunhuang, then camels up the dunes and the crescent lake at dusk."
        },
        "blocks": [
          {
            "t": "07:00",
            "text": {
              "ko": "호텔 조식 · 투루판북역 이동",
              "en": "Breakfast and transfer to Turpan North"
            }
          },
          {
            "t": "08:20",
            "text": {
              "ko": "고속철 투루판북 → 류위안남 (약 3시간)",
              "en": "High-speed rail Turpan North → Liuyuan South (about 3 h)"
            }
          },
          {
            "t": "11:30",
            "text": {
              "ko": "류위안 도착 · 전용차량으로 돈황 이동 (약 130km / 1시간 30분)",
              "en": "Arrive Liuyuan, private coach to Dunhuang (about 130 km / 1 h 30 min)"
            }
          },
          {
            "t": "12:30",
            "text": {
              "ko": "중식 — 돈황 향토식 (닭 요리 · 수타면)",
              "en": "Lunch — Dunhuang chicken and hand-pulled noodles"
            }
          },
          {
            "t": "16:00",
            "text": {
              "ko": "명사산(鸣沙山) — 낙타 트레킹으로 모래능선 정상",
              "en": "Mingsha dunes — camel trek up the singing sand ridge"
            }
          },
          {
            "t": "18:30",
            "text": {
              "ko": "월아천(月牙泉) — 초승달 호수와 사막 석양",
              "en": "Crescent Lake — the crescent oasis at sunset"
            }
          },
          {
            "t": "20:00",
            "text": {
              "ko": "석식 — 양고기 요리 · 사주 특산주",
              "en": "Dinner — lamb dishes and Shazhou wine"
            }
          },
          {
            "t": "21:20",
            "text": {
              "ko": "호텔 체크인 (돈황)",
              "en": "Hotel check-in in Dunhuang"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": {
            "ko": "돈황 향토식",
            "en": "Dunhuang local"
          },
          "d": {
            "ko": "양고기 요리",
            "en": "Lamb dishes"
          }
        },
        "stay": {
          "name": {
            "ko": "돈황 5성 호텔 (확정 예정)",
            "en": "Dunhuang 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "시내·사주야시장 인근",
            "en": "City centre near Shazhou market"
          }
        }
      },
      {
        "n": 5,
        "dow": {
          "ko": "5일차",
          "en": "Day 5"
        },
        "title": {
          "ko": "막고굴 · 돈황",
          "en": "Mogao Caves · Dunhuang"
        },
        "sub": {
          "ko": "오전은 막고굴. 예약제로 하루 인원이 제한되어 입장 시간을 미리 잡습니다. 오후는 박물관과 야시장.",
          "en": "Morning at the Mogao Caves, timed in advance because daily numbers are capped; the afternoon is the museum and night market."
        },
        "blocks": [
          {
            "t": "07:40",
            "text": {
              "ko": "호텔 조식",
              "en": "Hotel breakfast"
            }
          },
          {
            "t": "08:40",
            "text": {
              "ko": "막고굴(莫高窟) 디지털센터 → 셔틀 → 굴 관람 (해설사 동행 8개 굴)",
              "en": "Mogao digital centre, shuttle, then eight caves with a site guide"
            }
          },
          {
            "t": "12:30",
            "text": {
              "ko": "중식 — 돈황 향토식",
              "en": "Lunch — Dunhuang local"
            }
          },
          {
            "t": "14:00",
            "text": {
              "ko": "돈황박물관 — 실크로드 교역과 사본",
              "en": "Dunhuang Museum — Silk Road trade and manuscripts"
            }
          },
          {
            "t": "15:40",
            "text": {
              "ko": "사주야시장(沙州夜市) — 향신료·건과·기념품",
              "en": "Shazhou night market — spices, dried fruit and gifts"
            }
          },
          {
            "t": "18:00",
            "text": {
              "ko": "석식 — 돈황 만찬",
              "en": "Dinner — Dunhuang banquet"
            }
          },
          {
            "t": "19:30",
            "text": {
              "ko": "호텔 복귀 · 휴식",
              "en": "Back to the hotel"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": {
            "ko": "돈황 향토식",
            "en": "Dunhuang local"
          },
          "d": {
            "ko": "돈황 만찬",
            "en": "Dunhuang banquet"
          }
        },
        "stay": {
          "name": {
            "ko": "돈황 5성 호텔 (확정 예정)",
            "en": "Dunhuang 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "시내·사주야시장 인근",
            "en": "City centre near Shazhou market"
          }
        }
      },
      {
        "n": 6,
        "dow": {
          "ko": "6일차",
          "en": "Day 6"
        },
        "title": {
          "ko": "돈황 → 란저우 · 황허 철교",
          "en": "Dunhuang → Lanzhou · the Yellow River bridge"
        },
        "sub": {
          "ko": "고속철로 란저우까지. 오후에는 중산교와 수차, 저녁에는 우육면 한 그릇.",
          "en": "High-speed rail to Lanzhou for the Zhongshan bridge, the waterwheels and a bowl of beef noodles."
        },
        "blocks": [
          {
            "t": "07:30",
            "text": {
              "ko": "호텔 조식 · 류위안남역 이동 (약 130km)",
              "en": "Breakfast and transfer to Liuyuan South (about 130 km)"
            }
          },
          {
            "t": "09:30",
            "text": {
              "ko": "고속철 류위안남 → 란저우서 (약 5시간)",
              "en": "High-speed rail Liuyuan South → Lanzhou West (about 5 h)"
            }
          },
          {
            "t": "14:30",
            "text": {
              "ko": "중식 — 란저우 우육면",
              "en": "Lunch — Lanzhou beef noodles"
            }
          },
          {
            "t": "15:40",
            "text": {
              "ko": "황허 철교(중산교) — 1909년 세워진 황허 최초의 철교",
              "en": "Zhongshan bridge — the Yellow River's first steel bridge, 1909"
            }
          },
          {
            "t": "16:40",
            "text": {
              "ko": "황허 수차박물관 · 빈허로 산책",
              "en": "Yellow River waterwheel museum and the Binhe river walk"
            }
          },
          {
            "t": "18:00",
            "text": {
              "ko": "석식 — 서북 향토식",
              "en": "Dinner — northwest cooking"
            }
          },
          {
            "t": "19:30",
            "text": {
              "ko": "호텔 체크인 (란저우)",
              "en": "Hotel check-in in Lanzhou"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": {
            "ko": "란저우 우육면",
            "en": "Lanzhou beef noodles"
          },
          "d": {
            "ko": "서북 향토식",
            "en": "Northwest local"
          }
        },
        "stay": {
          "name": {
            "ko": "란저우 5성 호텔 (확정 예정)",
            "en": "Lanzhou 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "황허변·시내 중심",
            "en": "Riverside, city centre"
          }
        }
      },
      {
        "n": 7,
        "dow": {
          "ko": "7일차",
          "en": "Day 7"
        },
        "title": {
          "ko": "란저우 → 서안 · 대안탑 · 회족거리",
          "en": "Lanzhou → Xi'an · Big Wild Goose Pagoda · Muslim Quarter"
        },
        "sub": {
          "ko": "세 시간이면 당나라 수도 서안입니다. 오후는 대안탑과 회족거리, 저녁은 양러우파오모.",
          "en": "Three hours to the Tang capital: the Big Wild Goose Pagoda, the Muslim Quarter and yangrou paomo for dinner."
        },
        "blocks": [
          {
            "t": "07:50",
            "text": {
              "ko": "호텔 조식 · 란저우서역 이동",
              "en": "Breakfast and transfer to Lanzhou West"
            }
          },
          {
            "t": "08:40",
            "text": {
              "ko": "고속철 란저우서 → 시안북 (약 3시간 20분)",
              "en": "High-speed rail Lanzhou West → Xi'an North (about 3 h 20 min)"
            }
          },
          {
            "t": "12:40",
            "text": {
              "ko": "중식 — 시안 향토식 (량피 · 로우자모)",
              "en": "Lunch — liangpi and roujiamo"
            }
          },
          {
            "t": "14:00",
            "text": {
              "ko": "대안탑(大雁塔) · 대자은사 — 현장이 인도에서 가져온 경전 보관",
              "en": "Big Wild Goose Pagoda and Daci'en Temple, built for Xuanzang's scriptures"
            }
          },
          {
            "t": "16:30",
            "text": {
              "ko": "회족거리(回民街) — 거리 음식과 야경",
              "en": "Muslim Quarter — street food and lanterns"
            }
          },
          {
            "t": "18:20",
            "text": {
              "ko": "석식 — 양러우파오모(羊肉泡馍)",
              "en": "Dinner — yangrou paomo"
            }
          },
          {
            "t": "20:00",
            "text": {
              "ko": "호텔 체크인 (서안)",
              "en": "Hotel check-in in Xi'an"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": {
            "ko": "시안 향토식",
            "en": "Xi'an local"
          },
          "d": {
            "ko": "양러우파오모",
            "en": "Yangrou paomo"
          }
        },
        "stay": {
          "name": {
            "ko": "서안 5성 호텔 (확정 예정)",
            "en": "Xi'an 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "종루·성벽 인근",
            "en": "Near the Bell Tower and city wall"
          }
        }
      },
      {
        "n": 8,
        "dow": {
          "ko": "8일차",
          "en": "Day 8"
        },
        "title": {
          "ko": "병마용 · 화청지 · 서안 성벽",
          "en": "Terracotta Army · Huaqing Palace · the city wall"
        },
        "sub": {
          "ko": "오전은 병마용 1~3호갱. 오후에는 화청지와 성벽 자전거, 밤에는 종루 야경.",
          "en": "The three pits in the morning, Huaqing and a bicycle on the wall in the afternoon, the Bell Tower at night."
        },
        "blocks": [
          {
            "t": "07:40",
            "text": {
              "ko": "호텔 조식",
              "en": "Hotel breakfast"
            }
          },
          {
            "t": "08:40",
            "text": {
              "ko": "진시황병마용박물관 — 1·2·3호갱과 청동마차",
              "en": "Terracotta Army Museum — pits 1–3 and the bronze chariots"
            }
          },
          {
            "t": "12:20",
            "text": {
              "ko": "중식 — 임동 향토식",
              "en": "Lunch — Lintong local"
            }
          },
          {
            "t": "14:00",
            "text": {
              "ko": "화청지(華清池) — 당현종과 양귀비의 온천궁",
              "en": "Huaqing Palace — the Tang hot-spring palace"
            }
          },
          {
            "t": "16:20",
            "text": {
              "ko": "서안 성벽(영녕문) — 13.7km 성벽 자전거",
              "en": "Xi'an city wall from Yongning Gate — 13.7 km by bicycle"
            }
          },
          {
            "t": "18:00",
            "text": {
              "ko": "석식 — 비앙비앙면 · 진미 량피",
              "en": "Dinner — biangbiang noodles and liangpi"
            }
          },
          {
            "t": "19:40",
            "text": {
              "ko": "종루 · 고루 야경 산책",
              "en": "Bell and Drum towers lit up"
            }
          },
          {
            "t": "21:00",
            "text": {
              "ko": "호텔 복귀",
              "en": "Back to the hotel"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": {
            "ko": "임동 향토식",
            "en": "Lintong local"
          },
          "d": {
            "ko": "비앙비앙면",
            "en": "Biangbiang noodles"
          }
        },
        "stay": {
          "name": {
            "ko": "서안 5성 호텔 (확정 예정)",
            "en": "Xi'an 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "종루·성벽 인근",
            "en": "Near the Bell Tower and city wall"
          }
        }
      },
      {
        "n": 9,
        "dow": {
          "ko": "귀국일",
          "en": "Return"
        },
        "title": {
          "ko": "서안 → 인천",
          "en": "Xi'an → Incheon"
        },
        "sub": {
          "ko": "오전에 여유 있게 체크아웃하고 공항으로. 실크로드 9일을 닫습니다.",
          "en": "An unhurried morning check-out and the airport — the Silk Road closes here."
        },
        "blocks": [
          {
            "t": "08:00",
            "text": {
              "ko": "호텔 조식",
              "en": "Hotel breakfast"
            }
          },
          {
            "t": "09:30",
            "text": {
              "ko": "체크아웃 · 시안 셴양공항 이동 (약 45km / 1시간)",
              "en": "Check out and transfer to Xi'an Xianyang airport (about 45 km / 1 h)"
            }
          },
          {
            "t": "10:40",
            "text": {
              "ko": "공항 도착 · 단체 수속 · 면세점",
              "en": "Airport check-in and duty free"
            }
          },
          {
            "t": "오후",
            "text": {
              "ko": "서안 출발 — 인천 도착 (편명·시각은 출발일 확정 시 안내)",
              "en": "Afternoon departure, arriving Incheon (confirmed at booking)"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": "",
          "d": ""
        },
        "move": "서안 → 인천"
      }
    ],
    "hotels": [
      {
        "name": {
          "ko": "우루무치 5성 호텔 (확정 예정)",
          "en": "Urumqi 5-star hotel (to be confirmed)"
        },
        "grade": "5성",
        "area": {
          "ko": "시내 중심·대바자르 인근",
          "en": "City centre near the Grand Bazaar"
        },
        "room": {
          "ko": "2인 1실 트윈",
          "en": "Twin, 2 per room"
        },
        "amen": [
          "조식 뷔페",
          "Wi-Fi",
          "피트니스"
        ],
        "nights": 2
      },
      {
        "name": {
          "ko": "투루판 4성 호텔 (확정 예정)",
          "en": "Turpan 4-star hotel (to be confirmed)"
        },
        "grade": "4성",
        "area": {
          "ko": "투루판 시내",
          "en": "Turpan city centre"
        },
        "room": {
          "ko": "2인 1실 트윈",
          "en": "Twin, 2 per room"
        },
        "amen": [
          "조식",
          "Wi-Fi"
        ],
        "nights": 1
      },
      {
        "name": {
          "ko": "돈황 5성 호텔 (확정 예정)",
          "en": "Dunhuang 5-star hotel (to be confirmed)"
        },
        "grade": "5성",
        "area": {
          "ko": "시내·사주야시장 인근",
          "en": "City centre near Shazhou market"
        },
        "room": {
          "ko": "2인 1실 트윈",
          "en": "Twin, 2 per room"
        },
        "amen": [
          "조식 뷔페",
          "Wi-Fi",
          "수영장"
        ],
        "nights": 2
      },
      {
        "name": {
          "ko": "란저우 5성 호텔 (확정 예정)",
          "en": "Lanzhou 5-star hotel (to be confirmed)"
        },
        "grade": "5성",
        "area": {
          "ko": "황허변·시내 중심",
          "en": "Riverside, city centre"
        },
        "room": {
          "ko": "2인 1실 트윈",
          "en": "Twin, 2 per room"
        },
        "amen": [
          "조식 뷔페",
          "Wi-Fi"
        ],
        "nights": 1
      },
      {
        "name": {
          "ko": "서안 5성 호텔 (확정 예정)",
          "en": "Xi'an 5-star hotel (to be confirmed)"
        },
        "grade": "5성",
        "area": {
          "ko": "종루·성벽 인근",
          "en": "Near the Bell Tower and city wall"
        },
        "room": {
          "ko": "2인 1실 트윈",
          "en": "Twin, 2 per room"
        },
        "amen": [
          "조식 뷔페",
          "Wi-Fi",
          "피트니스"
        ],
        "nights": 2
      }
    ],
    "meals": {
      "special": [
        {
          "name": {
            "ko": "신장 양꼬치 · 라그만",
            "en": "Xinjiang lamb skewers and laghman"
          },
          "desc": {
            "ko": "우루무치 첫 저녁과 둘째 날 식탁에 오르는 지글거리는 꼬치와 손으로 뽑은 국수",
            "en": "Sizzling skewers and hand-pulled noodles on the first two evenings"
          }
        },
        {
          "name": {
            "ko": "투루판 통구이 양고기",
            "en": "Turpan roast lamb"
          },
          "desc": {
            "ko": "칸트 마을에서 돌아와 먹는 화덕 통구이와 멜론",
            "en": "Oven-roasted lamb with Turpan melon after the karez village"
          }
        },
        {
          "name": {
            "ko": "돈황 양고기 요리",
            "en": "Dunhuang lamb"
          },
          "desc": {
            "ko": "사막을 건넌 저녁, 사주 향토 양고기와 수타면",
            "en": "Shazhou lamb and hand-pulled noodles after the desert"
          }
        },
        {
          "name": {
            "ko": "란저우 우육면",
            "en": "Lanzhou beef noodles"
          },
          "desc": {
            "ko": "청량한 소고기 육수에 손으로 뽑은 면 — 서북의 아침",
            "en": "Clear beef broth with hand-pulled noodles, the northwest staple"
          }
        },
        {
          "name": {
            "ko": "시안 비앙비앙면 · 양러우파오모",
            "en": "Xi'an biangbiang noodles and yangrou paomo"
          },
          "desc": {
            "ko": "넓적한 면과 양고기 국물에 빵을 찢어 넣는 파오모",
            "en": "Wide belt noodles, and lamb broth with torn flatbread"
          }
        }
      ],
      "note": {
        "ko": "식사는 일정표에 표기된 횟수만 제공됩니다. 내륙 항공편과 기차 구간에는 기내식·차내식이 없어 간식을 챙기시는 것이 좋습니다. 현지 사정으로 식당이 변경될 수 있습니다.",
        "en": "Meals are provided as listed. Domestic flights and trains on this route do not include meals, so bring snacks; restaurants may change locally."
      }
    },
    "notes": [
      {
        "ko": "천산천지·막고굴은 예약제입니다. 막고굴은 하루 입장 인원이 제한되어 출발 30일 전에 시간을 확정합니다. 만실이면 대체 굴(서천불동 등)로 안내합니다.",
        "en": "Tianchi and the Mogao Caves are timed-entry. Mogao daily numbers are capped, so the slot is fixed 30 days before departure; if full, a comparable site (Western Thousand Buddha Caves) is substituted."
      },
      {
        "ko": "투루판·돈황은 낮과 밤 기온 차가 큽니다. 4~5월과 9~10월은 아침 8℃, 낮 28℃까지 벌어지므로 겹쳐 입을 수 있는 옷과 모자·선크림을 준비하세요.",
        "en": "Turpan and Dunhuang swing widely between day and night. In spring and autumn mornings can be 8 °C and afternoons 28 °C — bring layers, a hat and sun cream."
      },
      {
        "ko": "명사산 낙타 트레킹은 모래 위에서 40분 정도 걷습니다. 운동화보다 발목이 덮이는 신발과 먼지 가리개를 권합니다.",
        "en": "The Mingsha camel trek is about 40 minutes on sand; covered shoes and a dust scarf work better than trainers."
      },
      {
        "ko": "중국 입국 비자·무비자 조건은 국적과 시기에 따라 달라집니다. 출발 전 담당자가 확인해 드립니다.",
        "en": "Visa or visa-free entry depends on nationality and timing; we confirm before departure."
      },
      {
        "ko": "호텔은 등급 기준으로 안내하며, 확정 호텔명은 출발 7일 전에 안내드립니다.",
        "en": "Hotels are shown by grade; the confirmed hotel is advised 7 days before departure."
      }
    ]
  },
  /* ======================================================================
     2. 중국 전국일주 12일 — 베이징·서안·장가계·청두·상하이 (11박 12일)
     ====================================================================== */
  'MTA-OB-CNALL': {
    "hotelGrade": {
      "ko": "5성 (장자제 5성)",
      "en": "5-star (5-star in Zhangjiajie)"
    },
    "flight": [
      {
        "no": "",
        "dep": "",
        "arr": "",
        "from": {
          "ko": "인천",
          "en": "Incheon"
        },
        "to": {
          "ko": "베이징",
          "en": "Beijing"
        },
        "days": {
          "ko": "직항",
          "en": "nonstop"
        },
        "note": {
          "ko": "편명·시각은 출발일 확정 시 안내",
          "en": "Flight number and time confirmed at booking"
        }
      },
      {
        "no": "",
        "dep": "",
        "arr": "",
        "from": {
          "ko": "상하이",
          "en": "Shanghai"
        },
        "to": {
          "ko": "인천",
          "en": "Incheon"
        },
        "days": {
          "ko": "직항",
          "en": "nonstop"
        },
        "note": {
          "ko": "편명·시각은 출발일 확정 시 안내",
          "en": "Flight number and time confirmed at booking"
        }
      }
    ],
    "points": [
      {
        "ko": "자금성 3대전과 무톈위 만리장성",
        "en": "The Forbidden City's great halls and the Mutianyu Great Wall"
      },
      {
        "ko": "고속철로 잇는 베이징–서안 · 병마용과 명나라 성벽",
        "en": "Beijing–Xi'an by high-speed rail, the Terracotta Army and the Ming wall"
      },
      {
        "ko": "장자제 톈먼산 999계단 · 위안자제 아바타 봉우리",
        "en": "The 999 steps of Tianmen Mountain and the Avatar pillars of Yuanjiajie"
      },
      {
        "ko": "청두 판다기지 · 두장옌 2,200년 관개 유적 · 사천 훠궈",
        "en": "Chengdu's panda base, the 2,200-year Dujiangyan works and Sichuan hotpot"
      },
      {
        "ko": "상하이타워 118층 · 와이탄 야경 · 주자자오 수향",
        "en": "Shanghai Tower 118F, the Bund at night and Zhujiajiao water town"
      },
      {
        "ko": "국내선 3구간으로 5대 도시를 한 번에",
        "en": "Five great cities joined by three domestic flights"
      }
    ],
    "days": [
      {
        "n": 1,
        "dow": {
          "ko": "출발일",
          "en": "Dep"
        },
        "title": {
          "ko": "인천 → 베이징 · 왕푸징의 첫 밤",
          "en": "Incheon → Beijing · first night on Wangfujing"
        },
        "sub": {
          "ko": "두 시간이면 베이징입니다. 도착 후 짐을 풀고 왕푸징 거리에서 첫 저녁을 먹습니다.",
          "en": "Two hours to Beijing; drop the bags and take the first dinner on Wangfujing street."
        },
        "blocks": [
          {
            "t": "12:30",
            "text": {
              "ko": "인천국제공항 제1여객터미널 집결 · 단체 수속 · 인솔자 미팅",
              "en": "Meet at Incheon Terminal 1 for group check-in and the tour-leader briefing"
            }
          },
          {
            "t": "오후",
            "text": {
              "ko": "인천 출발 — 베이징 수도공항까지 약 2시간 (편명·시각은 출발일 확정 시 안내)",
              "en": "Afternoon departure for Beijing, about 2 hours (confirmed at booking)"
            }
          },
          {
            "t": "저녁",
            "text": {
              "ko": "베이징 서우두 국제공항 도착 · 입국 수속 · 가이드 미팅",
              "en": "Arrive Beijing Capital, immigration, meet the guide"
            }
          },
          {
            "t": "18:40",
            "text": {
              "ko": "전용차량으로 시내 이동 — 약 30km / 50분",
              "en": "Private coach into the city — about 30 km / 50 min"
            }
          },
          {
            "t": "19:40",
            "text": {
              "ko": "석식 — 베이징 카오야(오리구이)",
              "en": "Dinner — Peking duck"
            }
          },
          {
            "t": "21:00",
            "text": {
              "ko": "왕푸징 · 둥화먼 야시장 산책 후 호텔 체크인",
              "en": "Wangfujing and Donghuamen night market, then hotel check-in"
            }
          }
        ],
        "meals": {
          "b": "",
          "l": "",
          "d": {
            "ko": "베이징 카오야",
            "en": "Peking duck"
          }
        },
        "stay": {
          "name": {
            "ko": "베이징 5성 호텔 (확정 예정)",
            "en": "Beijing 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "왕푸징·둥청 일대",
            "en": "Wangfujing · Dongcheng"
          }
        }
      },
      {
        "n": 2,
        "dow": {
          "ko": "2일차",
          "en": "Day 2"
        },
        "title": {
          "ko": "자금성 · 천안문 · 경산",
          "en": "Forbidden City · Tiananmen · Jingshan"
        },
        "sub": {
          "ko": "아침 일찍 광장을 지나 자금성으로 들어가 하루를 황제의 성 안에서 보냅니다.",
          "en": "Through the square early and into the Forbidden City for a full morning inside the emperor's palace."
        },
        "blocks": [
          {
            "t": "07:30",
            "text": {
              "ko": "호텔 조식 (뷔페)",
              "en": "Hotel breakfast (buffet)"
            }
          },
          {
            "t": "08:30",
            "text": {
              "ko": "천안문광장 · 인민영웅기념비",
              "en": "Tiananmen Square and the Monument to the People's Heroes"
            }
          },
          {
            "t": "09:20",
            "text": {
              "ko": "자금성(고궁박물원) — 태화전·중화전·보화전과 후궁",
              "en": "Forbidden City — the Halls of Supreme Harmony and Preserving Harmony, and the inner courts"
            }
          },
          {
            "t": "12:30",
            "text": {
              "ko": "중식 — 궁정식",
              "en": "Lunch — court-style cooking"
            }
          },
          {
            "t": "14:00",
            "text": {
              "ko": "경산공원 — 자금성 지붕이 한눈에 보이는 정상",
              "en": "Jingshan Park — the summit view over the Forbidden City roofs"
            }
          },
          {
            "t": "15:40",
            "text": {
              "ko": "북해공원 · 백탑",
              "en": "Beihai Park and the White Pagoda"
            }
          },
          {
            "t": "18:00",
            "text": {
              "ko": "석식 — 베이징 가정식",
              "en": "Dinner — Beijing home cooking"
            }
          },
          {
            "t": "19:30",
            "text": {
              "ko": "호텔 복귀 · 휴식",
              "en": "Back to the hotel"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": {
            "ko": "궁정식",
            "en": "Court-style"
          },
          "d": {
            "ko": "베이징 가정식",
            "en": "Beijing home cooking"
          }
        },
        "stay": {
          "name": {
            "ko": "베이징 5성 호텔 (확정 예정)",
            "en": "Beijing 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "왕푸징·둥청 일대",
            "en": "Wangfujing · Dongcheng"
          }
        }
      },
      {
        "n": 3,
        "dow": {
          "ko": "3일차",
          "en": "Day 3"
        },
        "title": {
          "ko": "무톈위 만리장성 · 명13릉 → 서안",
          "en": "Mutianyu Great Wall · Ming tombs → Xi'an"
        },
        "sub": {
          "ko": "오전에 만리장성을 걷고 오후에 명13릉을 본 뒤, 저녁 고속철로 서안까지 내려갑니다.",
          "en": "Walk the wall in the morning, see a Ming tomb after lunch, then the evening high-speed train to Xi'an."
        },
        "blocks": [
          {
            "t": "07:00",
            "text": {
              "ko": "호텔 조식 후 출발",
              "en": "Breakfast and departure"
            }
          },
          {
            "t": "08:00",
            "text": {
              "ko": "무톈위 만리장성 — 케이블카 왕복, 20~23호 적루 구간 산책",
              "en": "Mutianyu Great Wall — cable car both ways, walking towers 20–23"
            }
          },
          {
            "t": "12:30",
            "text": {
              "ko": "중식 — 농가식(처삼선 등)",
              "en": "Lunch — farmhouse cooking"
            }
          },
          {
            "t": "14:00",
            "text": {
              "ko": "명13릉 정릉 — 만력제의 지하궁",
              "en": "Dingling tomb — the Wanli emperor's underground palace"
            }
          },
          {
            "t": "16:30",
            "text": {
              "ko": "베이징남역 이동 · 탑승 수속",
              "en": "Transfer to Beijing South station"
            }
          },
          {
            "t": "17:20",
            "text": {
              "ko": "고속철 베이징남 → 서안북 (약 4시간 30분)",
              "en": "High-speed rail Beijing South → Xi'an North (about 4 h 30 min)"
            }
          },
          {
            "t": "22:10",
            "text": {
              "ko": "호텔 체크인 (서안) · 간단한 야식",
              "en": "Hotel check-in in Xi'an with a light late supper"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": {
            "ko": "농가식",
            "en": "Farmhouse"
          },
          "d": {
            "ko": "기차 내 간식",
            "en": "Snacks on board"
          }
        },
        "stay": {
          "name": {
            "ko": "서안 5성 호텔 (확정 예정)",
            "en": "Xi'an 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "종루·성벽 인근",
            "en": "Near the Bell Tower and city wall"
          }
        },
        "move": "베이징 → 서안 (고속철)"
      },
      {
        "n": 4,
        "dow": {
          "ko": "4일차",
          "en": "Day 4"
        },
        "title": {
          "ko": "병마용 · 화청지 · 성벽",
          "en": "Terracotta Army · Huaqing · the city wall"
        },
        "sub": {
          "ko": "진시황의 군단을 오전에, 당나라 온천궁과 명나라 성벽을 오후에 봅니다.",
          "en": "The First Emperor's army in the morning, a Tang hot-spring palace and a Ming wall in the afternoon."
        },
        "blocks": [
          {
            "t": "07:40",
            "text": {
              "ko": "호텔 조식",
              "en": "Hotel breakfast"
            }
          },
          {
            "t": "08:40",
            "text": {
              "ko": "진시황병마용박물관 — 1·2·3호갱과 청동마차",
              "en": "Terracotta Army Museum — pits 1–3 and the bronze chariots"
            }
          },
          {
            "t": "12:20",
            "text": {
              "ko": "중식 — 임동 향토식",
              "en": "Lunch — Lintong local"
            }
          },
          {
            "t": "14:00",
            "text": {
              "ko": "화청지 — 당현종과 양귀비의 온천궁",
              "en": "Huaqing Palace — the Tang imperial hot springs"
            }
          },
          {
            "t": "16:20",
            "text": {
              "ko": "서안 성벽(영녕문) — 13.7km 성벽 자전거",
              "en": "Xi'an city wall from Yongning Gate — 13.7 km by bicycle"
            }
          },
          {
            "t": "18:20",
            "text": {
              "ko": "석식 — 양러우파오모",
              "en": "Dinner — yangrou paomo"
            }
          },
          {
            "t": "20:00",
            "text": {
              "ko": "회족거리 야경 · 종루",
              "en": "Muslim Quarter and the Bell Tower at night"
            }
          },
          {
            "t": "21:20",
            "text": {
              "ko": "호텔 복귀",
              "en": "Back to the hotel"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": {
            "ko": "임동 향토식",
            "en": "Lintong local"
          },
          "d": {
            "ko": "양러우파오모",
            "en": "Yangrou paomo"
          }
        },
        "stay": {
          "name": {
            "ko": "서안 5성 호텔 (확정 예정)",
            "en": "Xi'an 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "종루·성벽 인근",
            "en": "Near the Bell Tower and city wall"
          }
        }
      },
      {
        "n": 5,
        "dow": {
          "ko": "5일차",
          "en": "Day 5"
        },
        "title": {
          "ko": "서안 → 장자제 · 톈먼산",
          "en": "Xi'an → Zhangjiajie · Tianmen Mountain"
        },
        "sub": {
          "ko": "국내선으로 장자제에 들어가 오후에 톈먼산 케이블카와 999계단을 오릅니다.",
          "en": "A domestic flight to Zhangjiajie, then the Tianmen cable car and 999 steps in the afternoon."
        },
        "blocks": [
          {
            "t": "07:30",
            "text": {
              "ko": "호텔 조식 · 셴양공항 이동 (약 45km)",
              "en": "Breakfast and transfer to Xianyang airport (about 45 km)"
            }
          },
          {
            "t": "10:40",
            "text": {
              "ko": "국내선 서안 → 장자제 (약 2시간)",
              "en": "Domestic flight Xi'an → Zhangjiajie (about 2 h)"
            }
          },
          {
            "t": "13:30",
            "text": {
              "ko": "중식 — 후난 향토요리",
              "en": "Lunch — Hunan cooking"
            }
          },
          {
            "t": "14:40",
            "text": {
              "ko": "톈먼산 케이블카 7,455m — 유리잔도 · 톈먼사",
              "en": "The 7,455 m Tianmen cable car, glass walkway and Tianmen Temple"
            }
          },
          {
            "t": "16:20",
            "text": {
              "ko": "톈먼동(天門洞) 999계단 — 에스컬레이터 선택 가능",
              "en": "The 999 steps to Tianmen Cave, with an escalator option"
            }
          },
          {
            "t": "19:00",
            "text": {
              "ko": "석식 — 투자족 요리",
              "en": "Dinner — Tujia cooking"
            }
          },
          {
            "t": "20:20",
            "text": {
              "ko": "호텔 체크인 (장자제)",
              "en": "Hotel check-in in Zhangjiajie"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": {
            "ko": "후난 향토요리",
            "en": "Hunan local"
          },
          "d": {
            "ko": "투자족 요리",
            "en": "Tujia cooking"
          }
        },
        "stay": {
          "name": {
            "ko": "장자제 5성 호텔 (확정 예정)",
            "en": "Zhangjiajie 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "우링위안 입구",
            "en": "Wulingyuan entrance"
          }
        },
        "move": "서안 → 장자제 (국내선)"
      },
      {
        "n": 6,
        "dow": {
          "ko": "6일차",
          "en": "Day 6"
        },
        "title": {
          "ko": "우링위안 · 위안자제 · 톈쯔산",
          "en": "Wulingyuan · Yuanjiajie · Tianzi Mountain"
        },
        "sub": {
          "ko": "백룡 엘리베이터로 326m 절벽을 오르고, 아바타 봉우리와 톈쯔산을 종일 걷습니다.",
          "en": "The 326 m Bailong elevator up the cliff, then a full day among the Avatar pillars and Tianzi Mountain."
        },
        "blocks": [
          {
            "t": "07:40",
            "text": {
              "ko": "호텔 조식 (뷔페)",
              "en": "Hotel breakfast (buffet)"
            }
          },
          {
            "t": "08:40",
            "text": {
              "ko": "백룡 엘리베이터 — 326m · 66초",
              "en": "Bailong elevator — 326 m in 66 seconds"
            }
          },
          {
            "t": "09:30",
            "text": {
              "ko": "위안자제(袁家界) — 아바타 봉우리 · 천하제일교",
              "en": "Yuanjiajie — the Avatar pillars and the First Bridge under Heaven"
            }
          },
          {
            "t": "12:00",
            "text": {
              "ko": "중식 — 공원 내 식당",
              "en": "Lunch — inside the park"
            }
          },
          {
            "t": "13:20",
            "text": {
              "ko": "톈쯔산(天子山) 케이블카 · 어필봉 · 하룡공원",
              "en": "Tianzi Mountain cable car, Imperial Writing Brush Peak and Helong Park"
            }
          },
          {
            "t": "17:00",
            "text": {
              "ko": "호텔 복귀 · 휴식",
              "en": "Back to the hotel"
            }
          },
          {
            "t": "18:30",
            "text": {
              "ko": "석식 — 후난 가정식",
              "en": "Dinner — Hunan home cooking"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": {
            "ko": "공원 내 식당",
            "en": "Park restaurant"
          },
          "d": {
            "ko": "후난 가정식",
            "en": "Hunan home cooking"
          }
        },
        "stay": {
          "name": {
            "ko": "장자제 5성 호텔 (확정 예정)",
            "en": "Zhangjiajie 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "우링위안 입구",
            "en": "Wulingyuan entrance"
          }
        }
      },
      {
        "n": 7,
        "dow": {
          "ko": "7일차",
          "en": "Day 7"
        },
        "title": {
          "ko": "진볜시 · 바오펑호 → 청두",
          "en": "Golden Whip Stream · Baofeng Lake → Chengdu"
        },
        "sub": {
          "ko": "계곡을 따라 걷는 오전, 호수 유람 뒤 저녁 비행으로 청두에 닿습니다.",
          "en": "A morning walk along the stream, a lake cruise, then the evening flight to Chengdu."
        },
        "blocks": [
          {
            "t": "07:40",
            "text": {
              "ko": "호텔 조식",
              "en": "Hotel breakfast"
            }
          },
          {
            "t": "09:00",
            "text": {
              "ko": "진볜시(金鞭溪) 계곡 산책 — 약 2.5km",
              "en": "Golden Whip Stream walk — about 2.5 km"
            }
          },
          {
            "t": "11:40",
            "text": {
              "ko": "중식 — 향토식",
              "en": "Lunch — local"
            }
          },
          {
            "t": "12:50",
            "text": {
              "ko": "바오펑호(宝峰湖) 유람선 · 토가족 노래",
              "en": "Baofeng Lake cruise and Tujia songs"
            }
          },
          {
            "t": "15:40",
            "text": {
              "ko": "장자제 허화공항 이동 · 수속",
              "en": "Transfer to Zhangjiajie Hehua airport"
            }
          },
          {
            "t": "18:20",
            "text": {
              "ko": "국내선 장자제 → 청두 (약 1시간 40분)",
              "en": "Flight Zhangjiajie → Chengdu (about 1 h 40 min)"
            }
          },
          {
            "t": "20:30",
            "text": {
              "ko": "호텔 체크인 (청두) · 늦은 저녁",
              "en": "Hotel check-in in Chengdu with a late supper"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": {
            "ko": "향토식",
            "en": "Local"
          },
          "d": {
            "ko": "청두 늦은 저녁",
            "en": "Late supper in Chengdu"
          }
        },
        "stay": {
          "name": {
            "ko": "청두 5성 호텔 (확정 예정)",
            "en": "Chengdu 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "춘시루·톈푸광장",
            "en": "Chunxi Road · Tianfu Square"
          }
        },
        "move": "장자제 → 청두 (국내선)"
      },
      {
        "n": 8,
        "dow": {
          "ko": "8일차",
          "en": "Day 8"
        },
        "title": {
          "ko": "판다기지 · 진리 · 콴자이샹쯔",
          "en": "Panda base · Jinli · Kuanzhai"
        },
        "sub": {
          "ko": "판다가 가장 활발한 아침에 기지로 들어가고, 오후는 삼국지의 도시와 청나라 골목, 사천 훠궈.",
          "en": "The panda base while the animals are active, then a Three Kingdoms shrine, Qing lanes and hotpot."
        },
        "blocks": [
          {
            "t": "07:30",
            "text": {
              "ko": "호텔 조식 (뷔페)",
              "en": "Hotel breakfast (buffet)"
            }
          },
          {
            "t": "08:20",
            "text": {
              "ko": "청두 자이언트판다 번식연구기지 — 새끼 판다방과 야외 방사장",
              "en": "Chengdu panda breeding base — nursery and outdoor enclosures"
            }
          },
          {
            "t": "11:40",
            "text": {
              "ko": "우허사(武侯祠) — 삼국지 유적",
              "en": "Wuhou Shrine — Three Kingdoms halls"
            }
          },
          {
            "t": "12:50",
            "text": {
              "ko": "중식 — 사천 반점",
              "en": "Lunch — Sichuan noodles"
            }
          },
          {
            "t": "14:20",
            "text": {
              "ko": "진리거리(锦里) — 삼국 문화 거리",
              "en": "Jinli street — Three Kingdoms crafts"
            }
          },
          {
            "t": "16:30",
            "text": {
              "ko": "콴자이샹쯔(宽窄巷子) — 청나라 골목과 찻집",
              "en": "Kuanzhai Alley — Qing lanes and teahouses"
            }
          },
          {
            "t": "18:40",
            "text": {
              "ko": "석식 — 사천 훠궈",
              "en": "Dinner — Sichuan hotpot"
            }
          },
          {
            "t": "20:30",
            "text": {
              "ko": "호텔 복귀",
              "en": "Back to the hotel"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": {
            "ko": "사천 반점",
            "en": "Sichuan noodles"
          },
          "d": {
            "ko": "사천 훠궈",
            "en": "Sichuan hotpot"
          }
        },
        "stay": {
          "name": {
            "ko": "청두 5성 호텔 (확정 예정)",
            "en": "Chengdu 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "춘시루·톈푸광장",
            "en": "Chunxi Road · Tianfu Square"
          }
        }
      },
      {
        "n": 9,
        "dow": {
          "ko": "9일차",
          "en": "Day 9"
        },
        "title": {
          "ko": "두장옌 · 칭청산 → 상하이",
          "en": "Dujiangyan · Qingcheng → Shanghai"
        },
        "sub": {
          "ko": "2,200년 전 관개 유적과 도교의 산을 보고, 저녁 비행으로 상하이로 넘어갑니다.",
          "en": "Irrigation works 2,200 years old and a Taoist mountain, then an evening flight to Shanghai."
        },
        "blocks": [
          {
            "t": "07:20",
            "text": {
              "ko": "호텔 조식",
              "en": "Hotel breakfast"
            }
          },
          {
            "t": "08:30",
            "text": {
              "ko": "두장옌 — 어저우언 · 안란삭교 · 이왕묘",
              "en": "Dujiangyan — Fish Mouth levee, Anlan bridge and Erwang Temple"
            }
          },
          {
            "t": "11:50",
            "text": {
              "ko": "중식 — 두장옌 향토요리",
              "en": "Lunch — Dujiangyan local"
            }
          },
          {
            "t": "13:10",
            "text": {
              "ko": "칭청산 케이블카 · 상청궁",
              "en": "Qingcheng Mountain cable car and Shangqing Palace"
            }
          },
          {
            "t": "17:00",
            "text": {
              "ko": "청두 시내 복귀 · 공항 이동",
              "en": "Back to Chengdu and on to the airport"
            }
          },
          {
            "t": "19:20",
            "text": {
              "ko": "국내선 청두 → 상하이 (약 3시간)",
              "en": "Flight Chengdu → Shanghai (about 3 h)"
            }
          },
          {
            "t": "23:00",
            "text": {
              "ko": "호텔 체크인 (상하이)",
              "en": "Hotel check-in in Shanghai"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": {
            "ko": "두장옌 향토요리",
            "en": "Dujiangyan local"
          },
          "d": {
            "ko": "공항 간식",
            "en": "Airport snacks"
          }
        },
        "stay": {
          "name": {
            "ko": "상하이 5성 호텔 (확정 예정)",
            "en": "Shanghai 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "인민광장·난징루",
            "en": "People's Square · Nanjing Road"
          }
        },
        "move": "청두 → 상하이 (국내선)"
      },
      {
        "n": 10,
        "dow": {
          "ko": "10일차",
          "en": "Day 10"
        },
        "title": {
          "ko": "예원 · 푸둥 · 와이탄 야경",
          "en": "Yu Garden · Pudong · the Bund at night"
        },
        "sub": {
          "ko": "명나라 정원에서 시작해 118층 전망대, 마지막은 황푸강 야경.",
          "en": "A Ming garden, a 118th-floor deck and a night on the Huangpu."
        },
        "blocks": [
          {
            "t": "07:40",
            "text": {
              "ko": "호텔 조식 (뷔페)",
              "en": "Hotel breakfast (buffet)"
            }
          },
          {
            "t": "09:00",
            "text": {
              "ko": "예원(豫園)과 성황묘 — 명나라 정원과 상점가",
              "en": "Yu Garden and Chenghuang Miao — a Ming garden and market lanes"
            }
          },
          {
            "t": "12:20",
            "text": {
              "ko": "중식 — 상하이 딤섬(샤오롱바오)",
              "en": "Lunch — Shanghai dumplings"
            }
          },
          {
            "t": "14:00",
            "text": {
              "ko": "난징루 · 인민광장",
              "en": "Nanjing Road and People's Square"
            }
          },
          {
            "t": "16:00",
            "text": {
              "ko": "상하이타워 118층 전망대 — 546m",
              "en": "Shanghai Tower 118th floor — 546 m"
            }
          },
          {
            "t": "18:30",
            "text": {
              "ko": "석식 — 상하이 요리",
              "en": "Dinner — Shanghai cooking"
            }
          },
          {
            "t": "20:00",
            "text": {
              "ko": "와이탄 야경 · 황푸강 유람선(약 50분)",
              "en": "The Bund by night and a Huangpu cruise (about 50 min)"
            }
          },
          {
            "t": "21:40",
            "text": {
              "ko": "호텔 복귀",
              "en": "Back to the hotel"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": {
            "ko": "상하이 딤섬",
            "en": "Shanghai dumplings"
          },
          "d": {
            "ko": "상하이 요리",
            "en": "Shanghai cooking"
          }
        },
        "stay": {
          "name": {
            "ko": "상하이 5성 호텔 (확정 예정)",
            "en": "Shanghai 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "인민광장·난징루",
            "en": "People's Square · Nanjing Road"
          }
        }
      },
      {
        "n": 11,
        "dow": {
          "ko": "11일차",
          "en": "Day 11"
        },
        "title": {
          "ko": "주자자오 수향 · 상하이 자유",
          "en": "Zhujiajiao water town · free Shanghai"
        },
        "sub": {
          "ko": "배를 타고 수향 마을을 돌고, 오후에는 신톈디와 시내를 천천히.",
          "en": "A boat through the water town, then an easy afternoon in Xintiandi and the city."
        },
        "blocks": [
          {
            "t": "07:40",
            "text": {
              "ko": "호텔 조식",
              "en": "Hotel breakfast"
            }
          },
          {
            "t": "09:00",
            "text": {
              "ko": "주자자오(朱家角) 수향 마을 — 방생교 · 수로 보트",
              "en": "Zhujiajiao water town — Fangsheng bridge and a canal boat"
            }
          },
          {
            "t": "12:30",
            "text": {
              "ko": "중식 — 수향 요리(자오바이위 · 생선 요리)",
              "en": "Lunch — water-town cooking"
            }
          },
          {
            "t": "15:00",
            "text": {
              "ko": "상하이 복귀 · 신톈디 산책",
              "en": "Back to Shanghai and a walk in Xintiandi"
            }
          },
          {
            "t": "16:30",
            "text": {
              "ko": "자유시간 — 쇼핑·카페 (가이드 상담)",
              "en": "Free time for shopping and cafés, with guide advice"
            }
          },
          {
            "t": "18:30",
            "text": {
              "ko": "석식 — 상하이 해산물",
              "en": "Dinner — Shanghai seafood"
            }
          },
          {
            "t": "20:00",
            "text": {
              "ko": "호텔 복귀 · 짐 정리",
              "en": "Back to the hotel and pack"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": {
            "ko": "수향 요리",
            "en": "Water-town cooking"
          },
          "d": {
            "ko": "상하이 해산물",
            "en": "Shanghai seafood"
          }
        },
        "stay": {
          "name": {
            "ko": "상하이 5성 호텔 (확정 예정)",
            "en": "Shanghai 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "인민광장·난징루",
            "en": "People's Square · Nanjing Road"
          }
        }
      },
      {
        "n": 12,
        "dow": {
          "ko": "귀국일",
          "en": "Return"
        },
        "title": {
          "ko": "상하이 → 인천",
          "en": "Shanghai → Incheon"
        },
        "sub": {
          "ko": "푸둥공항으로 이동해 12일 여정을 닫습니다.",
          "en": "To Pudong airport and home, closing twelve days."
        },
        "blocks": [
          {
            "t": "08:00",
            "text": {
              "ko": "호텔 조식",
              "en": "Hotel breakfast"
            }
          },
          {
            "t": "09:30",
            "text": {
              "ko": "체크아웃 · 푸둥 국제공항 이동 (약 35km / 50분)",
              "en": "Check out and transfer to Pudong airport (about 35 km / 50 min)"
            }
          },
          {
            "t": "10:40",
            "text": {
              "ko": "공항 도착 · 단체 수속 · 면세점",
              "en": "Airport check-in and duty free"
            }
          },
          {
            "t": "오후",
            "text": {
              "ko": "상하이 출발 — 인천 도착 (편명·시각은 출발일 확정 시 안내)",
              "en": "Afternoon departure, arriving Incheon (confirmed at booking)"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": "",
          "d": ""
        },
        "move": "상하이 → 인천"
      }
    ],
    "hotels": [
      {
        "name": {
          "ko": "베이징 5성 호텔 (확정 예정)",
          "en": "Beijing 5-star hotel (to be confirmed)"
        },
        "grade": "5성",
        "area": {
          "ko": "왕푸징·둥청 일대",
          "en": "Wangfujing · Dongcheng"
        },
        "room": {
          "ko": "2인 1실 트윈",
          "en": "Twin, 2 per room"
        },
        "amen": [
          "조식 뷔페",
          "Wi-Fi",
          "피트니스"
        ],
        "nights": 2
      },
      {
        "name": {
          "ko": "서안 5성 호텔 (확정 예정)",
          "en": "Xi'an 5-star hotel (to be confirmed)"
        },
        "grade": "5성",
        "area": {
          "ko": "종루·성벽 인근",
          "en": "Near the Bell Tower and city wall"
        },
        "room": {
          "ko": "2인 1실 트윈",
          "en": "Twin, 2 per room"
        },
        "amen": [
          "조식 뷔페",
          "Wi-Fi"
        ],
        "nights": 2
      },
      {
        "name": {
          "ko": "장자제 5성 호텔 (확정 예정)",
          "en": "Zhangjiajie 5-star hotel (to be confirmed)"
        },
        "grade": "5성",
        "area": {
          "ko": "우링위안 입구",
          "en": "Wulingyuan entrance"
        },
        "room": {
          "ko": "2인 1실 트윈",
          "en": "Twin, 2 per room"
        },
        "amen": [
          "조식 뷔페",
          "Wi-Fi"
        ],
        "nights": 2
      },
      {
        "name": {
          "ko": "청두 5성 호텔 (확정 예정)",
          "en": "Chengdu 5-star hotel (to be confirmed)"
        },
        "grade": "5성",
        "area": {
          "ko": "춘시루·톈푸광장",
          "en": "Chunxi Road · Tianfu Square"
        },
        "room": {
          "ko": "2인 1실 트윈",
          "en": "Twin, 2 per room"
        },
        "amen": [
          "조식 뷔페",
          "Wi-Fi",
          "수영장"
        ],
        "nights": 2
      },
      {
        "name": {
          "ko": "상하이 5성 호텔 (확정 예정)",
          "en": "Shanghai 5-star hotel (to be confirmed)"
        },
        "grade": "5성",
        "area": {
          "ko": "인민광장·난징루",
          "en": "People's Square · Nanjing Road"
        },
        "room": {
          "ko": "2인 1실 트윈",
          "en": "Twin, 2 per room"
        },
        "amen": [
          "조식 뷔페",
          "Wi-Fi",
          "피트니스"
        ],
        "nights": 3
      }
    ],
    "meals": {
      "special": [
        {
          "name": {
            "ko": "베이징 카오야",
            "en": "Peking duck"
          },
          "desc": {
            "ko": "첫 저녁에 오르는 바삭한 오리구이와 전병",
            "en": "Crisp roast duck with pancakes on the first evening"
          }
        },
        {
          "name": {
            "ko": "시안 비앙비앙면 · 양러우파오모",
            "en": "Xi'an biangbiang noodles and yangrou paomo"
          },
          "desc": {
            "ko": "넓적한 면과 양고기 국물에 빵을 찢어 넣는 파오모",
            "en": "Wide belt noodles and lamb broth with torn flatbread"
          }
        },
        {
          "name": {
            "ko": "장자제 투자족 요리",
            "en": "Zhangjiajie Tujia cooking"
          },
          "desc": {
            "ko": "훈제 고기와 고구마 줄기, 산나물",
            "en": "Smoked pork, sweet-potato stems and mountain greens"
          }
        },
        {
          "name": {
            "ko": "사천 훠궈",
            "en": "Sichuan hotpot"
          },
          "desc": {
            "ko": "청두의 저녁, 마라 국물에 고기와 두부",
            "en": "Chengdu's evening: meat and tofu in a ma-la broth"
          }
        },
        {
          "name": {
            "ko": "상하이 샤오롱바오 · 해산물",
            "en": "Shanghai dumplings and seafood"
          },
          "desc": {
            "ko": "국물이 든 딤섬과 황푸강 저녁 식탁",
            "en": "Soup dumplings and a Huangpu-side seafood dinner"
          }
        }
      ],
      "note": {
        "ko": "식사는 일정표에 표기된 횟수만 제공됩니다. 국내선 구간에는 기내식이 없어 간식을 챙기시는 것이 좋습니다. 현지 사정으로 식당이 변경될 수 있습니다.",
        "en": "Meals are provided as listed. Domestic flights on this route do not include meals, so bring snacks; restaurants may change locally."
      }
    },
    "notes": [
      {
        "ko": "자금성은 월요일 휴관입니다. 출발일이 월요일과 겹치면 2일차와 3일차 일정을 맞바꿉니다.",
        "en": "The Forbidden City closes on Mondays; if a departure falls on a Monday, days 2 and 3 are swapped."
      },
      {
        "ko": "장자제 톈먼산은 산 위 기상에 따라 케이블카 운행이 중단될 수 있습니다. 이 경우 셔틀과 에스컬레이터로 대체합니다.",
        "en": "Tianmen Mountain's cable car can stop in high wind; shuttles and the escalator are used instead."
      },
      {
        "ko": "국내선 3구간은 위탁 수하물 20kg까지 포함이며 초과분은 별도입니다. 액체류는 기내 반입 규정을 확인하세요.",
        "en": "The three domestic flights include 20 kg of checked baggage; excess is charged. Check the liquid rules for cabin bags."
      },
      {
        "ko": "중국 입국 비자·무비자 조건은 국적과 시기에 따라 달라집니다. 출발 전 담당자가 확인해 드립니다.",
        "en": "Visa or visa-free entry depends on nationality and timing; we confirm before departure."
      },
      {
        "ko": "호텔은 등급 기준으로 안내하며, 확정 호텔명은 출발 7일 전에 안내드립니다.",
        "en": "Hotels are shown by grade; the confirmed hotel is advised 7 days before departure."
      }
    ]
  },
  /* ======================================================================
     3. 베트남 종단 전국일주 8일 — 하노이·하롱베이·다낭·호이안·달랏·호치민 (6박 8일)
     ====================================================================== */
  'MTA-OB-VNALL': {
    "hotelGrade": {
      "ko": "4~5성 (하롱베이 크루즈 1박)",
      "en": "4–5 star (one night on a Halong cruise)"
    },
    "flight": [
      {
        "no": "",
        "dep": "",
        "arr": "",
        "from": {
          "ko": "인천",
          "en": "Incheon"
        },
        "to": {
          "ko": "하노이",
          "en": "Hanoi"
        },
        "days": {
          "ko": "직항",
          "en": "nonstop"
        },
        "note": {
          "ko": "편명·시각은 출발일 확정 시 안내",
          "en": "Flight number and time confirmed at booking"
        }
      },
      {
        "no": "",
        "dep": "",
        "arr": "",
        "from": {
          "ko": "호치민",
          "en": "Ho Chi Minh City"
        },
        "to": {
          "ko": "인천",
          "en": "Incheon"
        },
        "days": {
          "ko": "심야 출발",
          "en": "late night"
        },
        "note": {
          "ko": "귀국편은 심야 출발 — 마지막 날 저녁까지 일정",
          "en": "The return is a late-night flight, so the last day runs until evening"
        }
      }
    ],
    "points": [
      {
        "ko": "하롱베이 크루즈 1박 — 석회암 섬과 동굴, 선상 석식",
        "en": "One night on a Halong Bay cruise — limestone islands, caves and dinner on deck"
      },
      {
        "ko": "호이안 등불 골목과 야시장",
        "en": "Hoi An's lantern lanes and night market"
      },
      {
        "ko": "바나힐 황금다리 · 오행산 · 미케 해변",
        "en": "The Golden Bridge at Ba Na Hills, Marble Mountains and My Khe beach"
      },
      {
        "ko": "달랏 고원 — 쑤언흐엉호 · 크레이지하우스 · 다딴라 폭포",
        "en": "Da Lat's plateau — Xuan Huong lake, the Crazy House and Datanla falls"
      },
      {
        "ko": "꾸찌 터널과 사이공강 야경",
        "en": "The Cu Chi tunnels and the Saigon river by night"
      },
      {
        "ko": "국내선 3구간으로 북부–중부–고원–남부 종단",
        "en": "North, centre, highlands and south joined by three domestic flights"
      }
    ],
    "days": [
      {
        "n": 1,
        "dow": {
          "ko": "출발일",
          "en": "Dep"
        },
        "title": {
          "ko": "인천 → 하노이 · 36거리의 첫 밤",
          "en": "Incheon → Hanoi · first night in the 36 streets"
        },
        "sub": {
          "ko": "저녁에 하노이에 닿아 호안끼엠호수를 한 바퀴 돌고 쩌 한 그릇으로 첫 끼를 먹습니다.",
          "en": "Land in Hanoi by evening, walk Hoan Kiem lake and take a first bowl of pho."
        },
        "blocks": [
          {
            "t": "13:00",
            "text": {
              "ko": "인천국제공항 제1여객터미널 집결 · 단체 수속 · 인솔자 미팅",
              "en": "Meet at Incheon Terminal 1 for group check-in and the tour-leader briefing"
            }
          },
          {
            "t": "오후",
            "text": {
              "ko": "인천 출발 — 하노이까지 약 5시간 (편명·시각은 출발일 확정 시 안내)",
              "en": "Afternoon departure for Hanoi, about 5 hours (confirmed at booking)"
            }
          },
          {
            "t": "저녁",
            "text": {
              "ko": "하노이 노이바이 국제공항 도착 · 입국 수속 · 가이드 미팅",
              "en": "Arrive Noi Bai, immigration, meet the guide"
            }
          },
          {
            "t": "19:20",
            "text": {
              "ko": "전용차량으로 시내 이동 — 약 30km / 45분",
              "en": "Private coach into the city — about 30 km / 45 min"
            }
          },
          {
            "t": "20:10",
            "text": {
              "ko": "석식 — 쩌(쌀국수) · 넴(튀김춘권)",
              "en": "Dinner — pho and nem"
            }
          },
          {
            "t": "21:20",
            "text": {
              "ko": "호안끼엠호수 · 36거리 야간 산책 후 호텔 체크인",
              "en": "Hoan Kiem lake and the 36 streets by night, then hotel check-in"
            }
          }
        ],
        "meals": {
          "b": "",
          "l": "",
          "d": {
            "ko": "쩌 · 넴",
            "en": "Pho and nem"
          }
        },
        "stay": {
          "name": {
            "ko": "하노이 5성 호텔 (확정 예정)",
            "en": "Hanoi 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "호안끼엠호수 인근",
            "en": "Near Hoan Kiem lake"
          }
        }
      },
      {
        "n": 2,
        "dow": {
          "ko": "2일차",
          "en": "Day 2"
        },
        "title": {
          "ko": "하노이 → 하롱베이 크루즈",
          "en": "Hanoi → Halong Bay cruise"
        },
        "sub": {
          "ko": "두 시간 반이면 하롱베이입니다. 배에 오르면 석회암 섬 사이로 저녁까지 흘러갑니다.",
          "en": "Two and a half hours to Halong Bay; once aboard, the evening drifts between limestone islands."
        },
        "blocks": [
          {
            "t": "07:30",
            "text": {
              "ko": "호텔 조식 (뷔페)",
              "en": "Hotel breakfast (buffet)"
            }
          },
          {
            "t": "08:00",
            "text": {
              "ko": "하롱베이로 이동 — 약 160km / 2시간 30분",
              "en": "Drive to Halong Bay — about 160 km / 2 h 30 min"
            }
          },
          {
            "t": "11:30",
            "text": {
              "ko": "크루즈 승선 · 선실 배정 · 중식(해산물)",
              "en": "Board the cruise, cabin check-in, seafood lunch"
            }
          },
          {
            "t": "14:00",
            "text": {
              "ko": "석회암 섬 유람 — 동굴 탐방 · 카약 · 선상 선셋",
              "en": "Limestone islands, cave visit, kayaking and sunset on deck"
            }
          },
          {
            "t": "17:30",
            "text": {
              "ko": "선상 석식 · 야경 · 조용한 밤",
              "en": "Dinner on board and a quiet night at anchor"
            }
          },
          {
            "t": "",
            "text": {
              "ko": "선박 1박 (2인 1실 캐빈)",
              "en": "One night aboard (twin cabin)"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": {
            "ko": "해산물 중식",
            "en": "Seafood lunch"
          },
          "d": {
            "ko": "선상 석식",
            "en": "Dinner on board"
          }
        },
        "stay": {
          "name": {
            "ko": "하롱베이 크루즈 (확정 예정)",
            "en": "Halong Bay cruise (to be confirmed)"
          },
          "grade": "4성급 크루즈",
          "area": {
            "ko": "하롱베이 선상",
            "en": "On Halong Bay"
          }
        }
      },
      {
        "n": 3,
        "dow": {
          "ko": "3일차",
          "en": "Day 3"
        },
        "title": {
          "ko": "하롱베이 → 다낭 · 호이안",
          "en": "Halong Bay → Da Nang · Hoi An"
        },
        "sub": {
          "ko": "아침 물 위에서 태극권을 하고 하선, 오후 비행으로 중부에 내려 호이안 등불 골목으로 갑니다.",
          "en": "Tai chi on the water, then ashore and a flight to the centre for Hoi An's lantern lanes."
        },
        "blocks": [
          {
            "t": "06:30",
            "text": {
              "ko": "선상 태극권 · 카약 (선택)",
              "en": "Tai chi on deck and optional kayaking"
            }
          },
          {
            "t": "07:30",
            "text": {
              "ko": "선상 조식",
              "en": "Breakfast on board"
            }
          },
          {
            "t": "09:30",
            "text": {
              "ko": "하선 · 하노이 공항으로 이동 — 약 3시간",
              "en": "Disembark and drive to Hanoi airport — about 3 h"
            }
          },
          {
            "t": "15:30",
            "text": {
              "ko": "국내선 하노이 → 다낭 (약 1시간 20분)",
              "en": "Flight Hanoi → Da Nang (about 1 h 20 min)"
            }
          },
          {
            "t": "17:30",
            "text": {
              "ko": "호이안 이동 — 약 30km / 40분",
              "en": "Transfer to Hoi An — about 30 km / 40 min"
            }
          },
          {
            "t": "19:00",
            "text": {
              "ko": "호이안 등불 골목 · 야시장 · 석식",
              "en": "Hoi An lantern lanes, night market and dinner"
            }
          },
          {
            "t": "21:00",
            "text": {
              "ko": "호텔 체크인 (호이안)",
              "en": "Hotel check-in in Hoi An"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "선상 조식",
            "en": "Breakfast on board"
          },
          "l": {
            "ko": "공항 이동 중 식사",
            "en": "Meal en route to the airport"
          },
          "d": {
            "ko": "호이안 향토식",
            "en": "Hoi An local"
          }
        },
        "stay": {
          "name": {
            "ko": "호이안 4성 호텔 (확정 예정)",
            "en": "Hoi An 4-star hotel (to be confirmed)"
          },
          "grade": "4성",
          "area": {
            "ko": "호이안 구시가",
            "en": "Hoi An old town"
          }
        },
        "move": "하노이 → 다낭 (국내선)"
      },
      {
        "n": 4,
        "dow": {
          "ko": "4일차",
          "en": "Day 4"
        },
        "title": {
          "ko": "바나힐 황금다리 · 다낭",
          "en": "Ba Na Hills · the Golden Bridge · Da Nang"
        },
        "sub": {
          "ko": "케이블카로 1,487m 산 위에 올라 황금다리를 걷고, 오후에는 오행산과 미케 해변.",
          "en": "Cable car to the Golden Bridge at 1,487 m, then the Marble Mountains and My Khe beach."
        },
        "blocks": [
          {
            "t": "07:40",
            "text": {
              "ko": "호텔 조식",
              "en": "Hotel breakfast"
            }
          },
          {
            "t": "08:30",
            "text": {
              "ko": "바나힐 — 케이블카 · 황금다리 · 프렌치 빌리지",
              "en": "Ba Na Hills — cable car, Golden Bridge and French Village"
            }
          },
          {
            "t": "12:00",
            "text": {
              "ko": "중식 — 바나힐 뷔페",
              "en": "Lunch — Ba Na buffet"
            }
          },
          {
            "t": "14:30",
            "text": {
              "ko": "오행산(응우하인선) · 응우옌 사원",
              "en": "Marble Mountains and Linh Ung pagoda"
            }
          },
          {
            "t": "16:40",
            "text": {
              "ko": "미케 해변 산책",
              "en": "My Khe beach walk"
            }
          },
          {
            "t": "18:30",
            "text": {
              "ko": "석식 — 미꽝 · 반쎄오",
              "en": "Dinner — mi quang and banh xeo"
            }
          },
          {
            "t": "20:00",
            "text": {
              "ko": "호텔 체크인 (다낭)",
              "en": "Hotel check-in in Da Nang"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": {
            "ko": "바나힐 뷔페",
            "en": "Ba Na buffet"
          },
          "d": {
            "ko": "미꽝 · 반쎄오",
            "en": "Mi quang and banh xeo"
          }
        },
        "stay": {
          "name": {
            "ko": "다낭 5성 호텔 (확정 예정)",
            "en": "Da Nang 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "미케 해변",
            "en": "My Khe beach"
          }
        }
      },
      {
        "n": 5,
        "dow": {
          "ko": "5일차",
          "en": "Day 5"
        },
        "title": {
          "ko": "다낭 → 달랏 고원",
          "en": "Da Nang → the Da Lat plateau"
        },
        "sub": {
          "ko": "한 시간 비행으로 기후가 달라집니다. 소나무 고원의 호수와 폭포, 프랑스식 성당.",
          "en": "An hour's flight changes the climate: a pine plateau of lakes, waterfalls and a French cathedral."
        },
        "blocks": [
          {
            "t": "07:30",
            "text": {
              "ko": "호텔 조식 · 다낭공항 이동",
              "en": "Breakfast and transfer to Da Nang airport"
            }
          },
          {
            "t": "09:40",
            "text": {
              "ko": "국내선 다낭 → 달랏 (약 1시간 10분)",
              "en": "Flight Da Nang → Da Lat (about 1 h 10 min)"
            }
          },
          {
            "t": "11:30",
            "text": {
              "ko": "중식 — 달랏 향토식",
              "en": "Lunch — Da Lat local"
            }
          },
          {
            "t": "13:00",
            "text": {
              "ko": "쑤언흐엉호수 · 크레이지하우스",
              "en": "Xuan Huong lake and the Crazy House"
            }
          },
          {
            "t": "15:40",
            "text": {
              "ko": "다딴라 폭포 — 알파인 코스터 선택",
              "en": "Datanla falls, with an optional alpine coaster"
            }
          },
          {
            "t": "17:30",
            "text": {
              "ko": "달랏 대성당 · 달랏 시장",
              "en": "Da Lat cathedral and market"
            }
          },
          {
            "t": "19:00",
            "text": {
              "ko": "석식 — 고원 채소 요리 · 와인",
              "en": "Dinner — highland vegetables and wine"
            }
          },
          {
            "t": "20:20",
            "text": {
              "ko": "호텔 체크인 (달랏)",
              "en": "Hotel check-in in Da Lat"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": {
            "ko": "달랏 향토식",
            "en": "Da Lat local"
          },
          "d": {
            "ko": "고원 채소 요리",
            "en": "Highland vegetables"
          }
        },
        "stay": {
          "name": {
            "ko": "달랏 4성 호텔 (확정 예정)",
            "en": "Da Lat 4-star hotel (to be confirmed)"
          },
          "grade": "4성",
          "area": {
            "ko": "쑤언흐엉호수 인근",
            "en": "Near Xuan Huong lake"
          }
        },
        "move": "다낭 → 달랏 (국내선)"
      },
      {
        "n": 6,
        "dow": {
          "ko": "6일차",
          "en": "Day 6"
        },
        "title": {
          "ko": "달랏 → 호치민",
          "en": "Da Lat → Ho Chi Minh City"
        },
        "sub": {
          "ko": "오전에 랑비앙산 전망을 보고, 오후 비행으로 남부의 도시 호치민에 내려갑니다.",
          "en": "The Lang Biang view in the morning, then an afternoon flight to the southern metropolis."
        },
        "blocks": [
          {
            "t": "07:40",
            "text": {
              "ko": "호텔 조식",
              "en": "Hotel breakfast"
            }
          },
          {
            "t": "08:40",
            "text": {
              "ko": "랑비앙산 전망대 · 티엔다오 사원",
              "en": "Lang Biang viewpoint and Thien Dao temple"
            }
          },
          {
            "t": "11:40",
            "text": {
              "ko": "중식 — 달랏 쌀국수",
              "en": "Lunch — Da Lat noodles"
            }
          },
          {
            "t": "13:30",
            "text": {
              "ko": "리엔크엉공항 이동 · 수속",
              "en": "Transfer to Lien Khuong airport"
            }
          },
          {
            "t": "15:00",
            "text": {
              "ko": "국내선 달랏 → 호치민 (약 1시간)",
              "en": "Flight Da Lat → Ho Chi Minh City (about 1 h)"
            }
          },
          {
            "t": "17:00",
            "text": {
              "ko": "노트르담 대성당 · 중앙우체국 · 동커이 거리",
              "en": "Notre-Dame cathedral, the Central Post Office and Dong Khoi street"
            }
          },
          {
            "t": "19:00",
            "text": {
              "ko": "석식 — 남부 향토식",
              "en": "Dinner — southern cooking"
            }
          },
          {
            "t": "20:30",
            "text": {
              "ko": "호텔 체크인 (호치민)",
              "en": "Hotel check-in in Ho Chi Minh City"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": {
            "ko": "달랏 쌀국수",
            "en": "Da Lat noodles"
          },
          "d": {
            "ko": "남부 향토식",
            "en": "Southern cooking"
          }
        },
        "stay": {
          "name": {
            "ko": "호치민 5성 호텔 (확정 예정)",
            "en": "Ho Chi Minh City 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "1군 동커이·벤탄시장",
            "en": "District 1, Dong Khoi"
          }
        },
        "move": "달랏 → 호치민 (국내선)"
      },
      {
        "n": 7,
        "dow": {
          "ko": "7일차",
          "en": "Day 7"
        },
        "title": {
          "ko": "꾸찌 터널 · 호치민 시내 · 심야 출발",
          "en": "Cu Chi tunnels · Ho Chi Minh City · late-night flight"
        },
        "sub": {
          "ko": "오전 꾸찌 터널, 오후 시내 유적과 시장. 저녁 사이공강 야경을 보고 공항으로 갑니다.",
          "en": "Cu Chi in the morning, the city's landmarks and market after lunch, the Saigon river at night and then the airport."
        },
        "blocks": [
          {
            "t": "07:30",
            "text": {
              "ko": "호텔 조식",
              "en": "Hotel breakfast"
            }
          },
          {
            "t": "08:30",
            "text": {
              "ko": "꾸찌 터널 — 약 70km / 1시간 30분",
              "en": "Cu Chi tunnels — about 70 km / 1 h 30 min"
            }
          },
          {
            "t": "12:30",
            "text": {
              "ko": "중식 — 꾸찌 향토식",
              "en": "Lunch — Cu Chi local"
            }
          },
          {
            "t": "14:30",
            "text": {
              "ko": "통일궁 · 전쟁기념관",
              "en": "Reunification Palace and the War Remnants Museum"
            }
          },
          {
            "t": "16:40",
            "text": {
              "ko": "벤탄시장 — 커피·건과·기념품",
              "en": "Ben Thanh market — coffee, dried fruit and gifts"
            }
          },
          {
            "t": "18:30",
            "text": {
              "ko": "석식 — 분짜 · 반쎄오",
              "en": "Dinner — bun cha and banh xeo"
            }
          },
          {
            "t": "21:00",
            "text": {
              "ko": "사이공강 야경 · 랜드마크81 전망",
              "en": "The Saigon river at night and the Landmark 81 skyline"
            }
          },
          {
            "t": "23:50",
            "text": {
              "ko": "떤선녓공항 이동 · 심야편 출발",
              "en": "Transfer to Tan Son Nhat airport for the late-night flight"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": {
            "ko": "꾸찌 향토식",
            "en": "Cu Chi local"
          },
          "d": {
            "ko": "분짜 · 반쎄오",
            "en": "Bun cha and banh xeo"
          }
        },
        "move": "호치민 → 인천 (심야편)"
      },
      {
        "n": 8,
        "dow": {
          "ko": "귀국일",
          "en": "Return"
        },
        "title": {
          "ko": "인천 도착",
          "en": "Arrive Incheon"
        },
        "sub": {
          "ko": "새벽에 인천에 닿아 8일 종단 일주를 마칩니다.",
          "en": "A dawn landing in Incheon closes the eight-day run."
        },
        "blocks": [
          {
            "t": "07:00",
            "text": {
              "ko": "인천국제공항 도착 · 입국 수속 · 해산",
              "en": "Arrive Incheon, immigration and the tour ends"
            }
          }
        ],
        "meals": {
          "b": "",
          "l": "",
          "d": ""
        },
        "move": "인천 도착"
      }
    ],
    "hotels": [
      {
        "name": {
          "ko": "하노이 5성 호텔 (확정 예정)",
          "en": "Hanoi 5-star hotel (to be confirmed)"
        },
        "grade": "5성",
        "area": {
          "ko": "호안끼엠호수 인근",
          "en": "Near Hoan Kiem lake"
        },
        "room": {
          "ko": "2인 1실 트윈",
          "en": "Twin, 2 per room"
        },
        "amen": [
          "조식 뷔페",
          "Wi-Fi",
          "수영장"
        ],
        "nights": 1
      },
      {
        "name": {
          "ko": "하롱베이 크루즈 (확정 예정)",
          "en": "Halong Bay cruise (to be confirmed)"
        },
        "grade": "4성급 크루즈",
        "area": {
          "ko": "하롱베이 선상",
          "en": "On Halong Bay"
        },
        "room": {
          "ko": "2인 1실 캐빈",
          "en": "Twin cabin"
        },
        "amen": [
          "전 식사",
          "카약",
          "선상 태극권"
        ],
        "nights": 1
      },
      {
        "name": {
          "ko": "호이안 4성 호텔 (확정 예정)",
          "en": "Hoi An 4-star hotel (to be confirmed)"
        },
        "grade": "4성",
        "area": {
          "ko": "호이안 구시가",
          "en": "Hoi An old town"
        },
        "room": {
          "ko": "2인 1실 트윈",
          "en": "Twin, 2 per room"
        },
        "amen": [
          "조식",
          "Wi-Fi",
          "수영장"
        ],
        "nights": 1
      },
      {
        "name": {
          "ko": "다낭 5성 호텔 (확정 예정)",
          "en": "Da Nang 5-star hotel (to be confirmed)"
        },
        "grade": "5성",
        "area": {
          "ko": "미케 해변",
          "en": "My Khe beach"
        },
        "room": {
          "ko": "2인 1실 트윈",
          "en": "Twin, 2 per room"
        },
        "amen": [
          "조식 뷔페",
          "Wi-Fi",
          "수영장"
        ],
        "nights": 1
      },
      {
        "name": {
          "ko": "달랏 4성 호텔 (확정 예정)",
          "en": "Da Lat 4-star hotel (to be confirmed)"
        },
        "grade": "4성",
        "area": {
          "ko": "쑤언흐엉호수 인근",
          "en": "Near Xuan Huong lake"
        },
        "room": {
          "ko": "2인 1실 트윈",
          "en": "Twin, 2 per room"
        },
        "amen": [
          "조식",
          "Wi-Fi"
        ],
        "nights": 1
      },
      {
        "name": {
          "ko": "호치민 5성 호텔 (확정 예정)",
          "en": "Ho Chi Minh City 5-star hotel (to be confirmed)"
        },
        "grade": "5성",
        "area": {
          "ko": "1군 동커이·벤탄시장",
          "en": "District 1, Dong Khoi"
        },
        "room": {
          "ko": "2인 1실 트윈",
          "en": "Twin, 2 per room"
        },
        "amen": [
          "조식 뷔페",
          "Wi-Fi",
          "피트니스"
        ],
        "nights": 1
      }
    ],
    "meals": {
      "special": [
        {
          "name": {
            "ko": "하노이 쩌 · 넴",
            "en": "Hanoi pho and nem"
          },
          "desc": {
            "ko": "첫 저녁의 소고기 쌀국수와 튀김 춘권",
            "en": "Beef noodle soup and fried spring rolls on the first evening"
          }
        },
        {
          "name": {
            "ko": "하롱베이 해산물",
            "en": "Halong Bay seafood"
          },
          "desc": {
            "ko": "선상에서 오르는 새우·게·조개 요리",
            "en": "Prawn, crab and shellfish served on deck"
          }
        },
        {
          "name": {
            "ko": "호이안 미꽝 · 반쎄오",
            "en": "Hoi An mi quang and banh xeo"
          },
          "desc": {
            "ko": "강황 국수와 바삭한 베트남 부침개",
            "en": "Turmeric noodles and crisp Vietnamese pancakes"
          }
        },
        {
          "name": {
            "ko": "달랏 고원 채소 요리",
            "en": "Da Lat highland vegetables"
          },
          "desc": {
            "ko": "서늘한 고원에서 자란 채소와 현지 와인",
            "en": "Vegetables grown on the cool plateau, with local wine"
          }
        },
        {
          "name": {
            "ko": "호치민 분짜 · 반쎄오",
            "en": "Ho Chi Minh bun cha and banh xeo"
          },
          "desc": {
            "ko": "숯불 돼지고기와 국수, 마지막 저녁",
            "en": "Grilled pork with noodles on the last evening"
          }
        }
      ],
      "note": {
        "ko": "식사는 일정표에 표기된 횟수만 제공됩니다. 국내선 구간에는 기내식이 없어 간식을 챙기시는 것이 좋습니다. 현지 사정으로 식당이 변경될 수 있습니다.",
        "en": "Meals are provided as listed. Domestic flights on this route do not include meals, so bring snacks; restaurants may change locally."
      }
    },
    "notes": [
      {
        "ko": "귀국편은 호치민 23:50 전후 심야 출발입니다. 마지막 날 저녁까지 일정을 쓰고 공항으로 이동하므로, 8일차는 기내에서 보내는 밤 1박으로 계산합니다(6박 8일).",
        "en": "The return is a late-night departure from Ho Chi Minh City around 23:50, so the last day runs until evening and the night is spent on board (6 nights, 8 days)."
      },
      {
        "ko": "하롱베이 크루즈는 기상에 따라 항로가 바뀔 수 있습니다. 태풍·강풍으로 출항이 막히면 하롱 시내 호텔 + 당일 유람으로 대체합니다.",
        "en": "Halong cruise routes change with weather; if sailing is stopped by storm or high wind, a Halong hotel with a day cruise is substituted."
      },
      {
        "ko": "베트남 무비자 체류는 45일입니다(2026년 기준). 여권 만료 6개월 이상 남아 있어야 합니다.",
        "en": "Visa-free stay in Vietnam is 45 days (2026); passports must have six months' validity."
      },
      {
        "ko": "5~10월은 우기로 오후 소나기가 잦습니다. 우산과 얇은 방수 재킷을 챙기세요.",
        "en": "May to October is the rainy season with frequent afternoon showers; bring an umbrella and a light rain jacket."
      },
      {
        "ko": "호텔은 등급 기준으로 안내하며, 확정 호텔명은 출발 7일 전에 안내드립니다.",
        "en": "Hotels are shown by grade; the confirmed hotel is advised 7 days before departure."
      }
    ]
  },
  /* ======================================================================
     4. 한국 전국일주 7일 — 서울·강원·경주·부산·여수·전주·제주 (6박 7일 · 인바운드)
     ====================================================================== */
  'MTA-IB-KRALL': {
    "hotelGrade": {
      "ko": "4~5성 (지역별 최고 등급)",
      "en": "4–5 star (best available in each region)"
    },
    "flight": [
      {
        "no": "",
        "dep": "",
        "arr": "",
        "from": {
          "ko": "광주",
          "en": "Gwangju"
        },
        "to": {
          "ko": "제주",
          "en": "Jeju"
        },
        "days": {
          "ko": "국내선",
          "en": "domestic"
        },
        "note": {
          "ko": "편명·시각은 출발일 확정 시 안내",
          "en": "Flight number and time confirmed at booking"
        }
      },
      {
        "no": "",
        "dep": "",
        "arr": "",
        "from": {
          "ko": "제주",
          "en": "Jeju"
        },
        "to": {
          "ko": "김포",
          "en": "Gimpo"
        },
        "days": {
          "ko": "국내선",
          "en": "domestic"
        },
        "note": {
          "ko": "편명·시각은 출발일 확정 시 안내",
          "en": "Flight number and time confirmed at booking"
        }
      }
    ],
    "points": [
      {
        "ko": "경복궁 · 북촌 한옥마을 · 남산 · 한강 야경",
        "en": "Gyeongbokgung, Bukchon hanok village, Namsan and the Han River at night"
      },
      {
        "ko": "설악산 권금성 케이블카와 동해안 7번 국도",
        "en": "The Gwongeumseong cable car on Seorak and Route 7 down the east coast"
      },
      {
        "ko": "경주 불국사·석굴암과 첨성대 야경",
        "en": "Bulguksa, Seokguram and Cheomseongdae at night"
      },
      {
        "ko": "부산 해동용궁사 · 감천문화마을 · 자갈치시장",
        "en": "Haedong Yonggungsa, Gamcheon village and Jagalchi market in Busan"
      },
      {
        "ko": "여수 오동도·향일암 · 전주 한옥마을",
        "en": "Odongdo and Hyangiram in Yeosu, the hanok lanes of Jeonju"
      },
      {
        "ko": "제주 성산일출봉 · 섭지코지",
        "en": "Seongsan Ilchulbong and Seopjikoji on Jeju"
      }
    ],
    "days": [
      {
        "n": 1,
        "dow": {
          "ko": "1일차",
          "en": "Day 1"
        },
        "title": {
          "ko": "인천공항 → 서울 · 고궁과 한강",
          "en": "Incheon airport → Seoul · palaces and the Han River"
        },
        "sub": {
          "ko": "공항에서 바로 경복궁으로. 조선의 법궁과 북촌 골목, 시장 점심, 남산과 한강 야경으로 서울의 하루를 채웁니다.",
          "en": "Straight from the airport to Gyeongbokgung, then Bukchon lanes, a market lunch, Namsan and the Han River at night."
        },
        "blocks": [
          {
            "t": "09:00",
            "text": {
              "ko": "인천국제공항 도착층 미팅 · 전용차량 탑승 · 가이드 인사",
              "en": "Meet at Incheon arrivals, board the private vehicle, guide introduction"
            }
          },
          {
            "t": "10:40",
            "text": {
              "ko": "경복궁 — 근정전·경회루, 수문장 교대식(시간 확인)",
              "en": "Gyeongbokgung — Geunjeongjeon and Gyeonghoeru, royal guard change"
            }
          },
          {
            "t": "12:20",
            "text": {
              "ko": "광장시장 점심 — 빈대떡·마약김밥·육회",
              "en": "Lunch at Gwangjang market — bindaetteok, gimbap and yukhoe"
            }
          },
          {
            "t": "13:40",
            "text": {
              "ko": "북촌 한옥마을 · 인사동",
              "en": "Bukchon hanok village and Insadong"
            }
          },
          {
            "t": "16:00",
            "text": {
              "ko": "호텔 체크인 · 짐 정리 · 휴식",
              "en": "Hotel check-in and rest"
            }
          },
          {
            "t": "17:40",
            "text": {
              "ko": "남산 N서울타워 전망대",
              "en": "N Seoul Tower observatory"
            }
          },
          {
            "t": "19:20",
            "text": {
              "ko": "석식 — 한정식",
              "en": "Dinner — hanjeongsik"
            }
          },
          {
            "t": "20:40",
            "text": {
              "ko": "한강 유람선 야간 코스 (약 50분)",
              "en": "Han River night cruise (about 50 min)"
            }
          }
        ],
        "meals": {
          "b": "",
          "l": {
            "ko": "광장시장",
            "en": "Gwangjang market"
          },
          "d": {
            "ko": "한정식",
            "en": "Hanjeongsik"
          }
        },
        "stay": {
          "name": {
            "ko": "서울 5성 호텔 (확정 예정)",
            "en": "Seoul 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "명동·시청 일대",
            "en": "Myeongdong · City Hall"
          }
        }
      },
      {
        "n": 2,
        "dow": {
          "ko": "2일차",
          "en": "Day 2"
        },
        "title": {
          "ko": "서울 → 설악산",
          "en": "Seoul → Seorak Mountain"
        },
        "sub": {
          "ko": "두 시간 반이면 설악입니다. 신흥사 숲길과 권금성 케이블카, 속초 아바이마을.",
          "en": "Two and a half hours to Seorak: the Sinheungsa forest path, the Gwongeumseong cable car and Sokcho's Abai village."
        },
        "blocks": [
          {
            "t": "07:30",
            "text": {
              "ko": "호텔 조식 (뷔페)",
              "en": "Hotel breakfast (buffet)"
            }
          },
          {
            "t": "08:30",
            "text": {
              "ko": "설악으로 이동 — 약 190km / 2시간 30분 (남이섬 경유 선택)",
              "en": "Drive to Seorak — about 190 km / 2 h 30 min, optional Nami Island stop"
            }
          },
          {
            "t": "11:40",
            "text": {
              "ko": "신흥사 · 권금성 케이블카",
              "en": "Sinheungsa temple and the Gwongeumseong cable car"
            }
          },
          {
            "t": "13:20",
            "text": {
              "ko": "중식 — 속초 물회·오징어순대",
              "en": "Lunch — Sokcho mulhoe and squid sausage"
            }
          },
          {
            "t": "15:00",
            "text": {
              "ko": "속초 아바이마을 · 영금정 해안",
              "en": "Abai village and the Yeonggeumjeong shore"
            }
          },
          {
            "t": "17:00",
            "text": {
              "ko": "호텔 체크인 (설악) · 온천(선택)",
              "en": "Hotel check-in in Seorak, optional hot spring"
            }
          },
          {
            "t": "18:40",
            "text": {
              "ko": "석식 — 강원 향토식",
              "en": "Dinner — Gangwon cooking"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": {
            "ko": "속초 물회",
            "en": "Sokcho mulhoe"
          },
          "d": {
            "ko": "강원 향토식",
            "en": "Gangwon local"
          }
        },
        "stay": {
          "name": {
            "ko": "설악 5성 호텔 (확정 예정)",
            "en": "Seorak 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "설악동·소노문 인근",
            "en": "Seorak-dong"
          }
        }
      },
      {
        "n": 3,
        "dow": {
          "ko": "3일차",
          "en": "Day 3"
        },
        "title": {
          "ko": "강릉 → 경주 · 동해안 7번 국도",
          "en": "Gangneung → Gyeongju · Route 7"
        },
        "sub": {
          "ko": "경포대와 주문진 시장을 지나 7번 국도를 따라 남쪽으로. 저녁에는 경주 첨성대와 동궁과 월지.",
          "en": "Gyeongpo and Jumunjin market, then south on Route 7 to Cheomseongdae and Donggung palace at night."
        },
        "blocks": [
          {
            "t": "07:30",
            "text": {
              "ko": "호텔 조식",
              "en": "Hotel breakfast"
            }
          },
          {
            "t": "08:40",
            "text": {
              "ko": "경포대 · 경포호수 산책",
              "en": "Gyeongpo pavilion and lake walk"
            }
          },
          {
            "t": "10:20",
            "text": {
              "ko": "주문진 수산시장 — 건어물과 커피거리",
              "en": "Jumunjin fish market and the coffee street"
            }
          },
          {
            "t": "12:00",
            "text": {
              "ko": "중식 — 초당두부",
              "en": "Lunch — soft tofu"
            }
          },
          {
            "t": "13:20",
            "text": {
              "ko": "7번 국도로 경주 이동 — 약 3시간",
              "en": "Route 7 south to Gyeongju — about 3 h"
            }
          },
          {
            "t": "17:00",
            "text": {
              "ko": "호텔 체크인 (경주) · 휴식",
              "en": "Hotel check-in in Gyeongju"
            }
          },
          {
            "t": "18:30",
            "text": {
              "ko": "석식 — 경주 한정식",
              "en": "Dinner — Gyeongju hanjeongsik"
            }
          },
          {
            "t": "20:00",
            "text": {
              "ko": "첨성대 · 동궁과 월지 야경",
              "en": "Cheomseongdae and Donggung palace at night"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": {
            "ko": "초당두부",
            "en": "Soft tofu"
          },
          "d": {
            "ko": "경주 한정식",
            "en": "Gyeongju hanjeongsik"
          }
        },
        "stay": {
          "name": {
            "ko": "경주 5성 호텔 (확정 예정)",
            "en": "Gyeongju 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "보문단지",
            "en": "Bomun resort area"
          }
        }
      },
      {
        "n": 4,
        "dow": {
          "ko": "4일차",
          "en": "Day 4"
        },
        "title": {
          "ko": "불국사 · 석굴암 → 부산",
          "en": "Bulguksa · Seokguram → Busan"
        },
        "sub": {
          "ko": "천년 고도의 두 사찰을 오전에, 오후에는 한옥 골목을 지나 부산 바다로.",
          "en": "Two temples of the Silla capital in the morning, hanok lanes after lunch and then the sea at Busan."
        },
        "blocks": [
          {
            "t": "07:30",
            "text": {
              "ko": "호텔 조식",
              "en": "Hotel breakfast"
            }
          },
          {
            "t": "08:30",
            "text": {
              "ko": "불국사 — 다보탑·석가탑·청운교",
              "en": "Bulguksa — Dabotap and Seokgatap pagodas, Cheongungyo bridge"
            }
          },
          {
            "t": "11:00",
            "text": {
              "ko": "석굴암 — 토함산 본존불",
              "en": "Seokguram — the Buddha on Toham mountain"
            }
          },
          {
            "t": "12:40",
            "text": {
              "ko": "중식 — 경주 쌈밥",
              "en": "Lunch — Gyeongju ssambap"
            }
          },
          {
            "t": "14:00",
            "text": {
              "ko": "교촌 한옥마을 · 황리단길",
              "en": "Gyochon hanok village and Hwangnidan-gil"
            }
          },
          {
            "t": "16:00",
            "text": {
              "ko": "부산 이동 — 약 1시간",
              "en": "Drive to Busan — about 1 h"
            }
          },
          {
            "t": "17:20",
            "text": {
              "ko": "해운대 해변 · 광안대교 야경",
              "en": "Haeundae beach and Gwangan bridge at night"
            }
          },
          {
            "t": "19:00",
            "text": {
              "ko": "석식 — 부산 해산물",
              "en": "Dinner — Busan seafood"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": {
            "ko": "경주 쌈밥",
            "en": "Gyeongju ssambap"
          },
          "d": {
            "ko": "부산 해산물",
            "en": "Busan seafood"
          }
        },
        "stay": {
          "name": {
            "ko": "부산 5성 호텔 (확정 예정)",
            "en": "Busan 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "해운대",
            "en": "Haeundae"
          }
        }
      },
      {
        "n": 5,
        "dow": {
          "ko": "5일차",
          "en": "Day 5"
        },
        "title": {
          "ko": "부산 → 여수",
          "en": "Busan → Yeosu"
        },
        "sub": {
          "ko": "바닷가 절과 산비탈 마을, 자갈치 시장. 오후에는 남해안을 따라 여수로.",
          "en": "A seaside temple, a hillside village and Jagalchi market, then along the south coast to Yeosu."
        },
        "blocks": [
          {
            "t": "07:30",
            "text": {
              "ko": "호텔 조식",
              "en": "Hotel breakfast"
            }
          },
          {
            "t": "08:40",
            "text": {
              "ko": "해동용궁사 — 바다 위 사찰",
              "en": "Haedong Yonggungsa — the temple above the sea"
            }
          },
          {
            "t": "10:20",
            "text": {
              "ko": "감천문화마을 — 산비탈 골목과 벽화",
              "en": "Gamcheon culture village — hillside lanes and murals"
            }
          },
          {
            "t": "12:00",
            "text": {
              "ko": "자갈치시장 점심 — 회·조개구이",
              "en": "Lunch at Jagalchi market — raw fish and grilled shellfish"
            }
          },
          {
            "t": "14:00",
            "text": {
              "ko": "여수 이동 — 약 2시간 30분",
              "en": "Drive to Yeosu — about 2 h 30 min"
            }
          },
          {
            "t": "16:40",
            "text": {
              "ko": "오동도 — 동백섬 산책",
              "en": "Odongdo — the camellia island walk"
            }
          },
          {
            "t": "18:40",
            "text": {
              "ko": "석식 — 여수 게장·서대회",
              "en": "Dinner — Yeosu crab and beltfish"
            }
          },
          {
            "t": "20:00",
            "text": {
              "ko": "여수 밤바다 · 낭만포차 거리",
              "en": "Yeosu night sea and the pocha street"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": {
            "ko": "자갈치 회",
            "en": "Jagalchi raw fish"
          },
          "d": {
            "ko": "여수 게장",
            "en": "Yeosu crab"
          }
        },
        "stay": {
          "name": {
            "ko": "여수 4성 호텔 (확정 예정)",
            "en": "Yeosu 4-star hotel (to be confirmed)"
          },
          "grade": "4성",
          "area": {
            "ko": "여수 엑스포·오동도",
            "en": "Expo · Odongdo"
          }
        }
      },
      {
        "n": 6,
        "dow": {
          "ko": "6일차",
          "en": "Day 6"
        },
        "title": {
          "ko": "여수 → 전주 → 제주",
          "en": "Yeosu → Jeonju → Jeju"
        },
        "sub": {
          "ko": "향일암 일출 바다를 보고 전주 한옥마을에서 비빔밥 점심, 저녁에는 제주 동문시장.",
          "en": "The sunrise sea at Hyangiram, bibimbap in Jeonju's hanok village and Jeju's Dongmun market by night."
        },
        "blocks": [
          {
            "t": "07:00",
            "text": {
              "ko": "호텔 조식",
              "en": "Hotel breakfast"
            }
          },
          {
            "t": "08:00",
            "text": {
              "ko": "향일암 — 금오산 절벽 사찰",
              "en": "Hyangiram — the cliff temple on Geumo mountain"
            }
          },
          {
            "t": "10:00",
            "text": {
              "ko": "전주 이동 — 약 2시간",
              "en": "Drive to Jeonju — about 2 h"
            }
          },
          {
            "t": "12:20",
            "text": {
              "ko": "전주 한옥마을 · 경기전 · 비빔밥 점심",
              "en": "Jeonju hanok village, Gyeonggijeon and bibimbap lunch"
            }
          },
          {
            "t": "14:40",
            "text": {
              "ko": "광주공항 이동 — 약 40분",
              "en": "Transfer to Gwangju airport — about 40 min"
            }
          },
          {
            "t": "16:40",
            "text": {
              "ko": "국내선 광주 → 제주 (약 55분)",
              "en": "Flight Gwangju → Jeju (about 55 min)"
            }
          },
          {
            "t": "18:20",
            "text": {
              "ko": "호텔 체크인 (제주) · 동문시장 야시장",
              "en": "Hotel check-in in Jeju and Dongmun night market"
            }
          },
          {
            "t": "20:00",
            "text": {
              "ko": "석식 — 제주 흑돼지",
              "en": "Dinner — Jeju black pork"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 조식",
            "en": "Hotel breakfast"
          },
          "l": {
            "ko": "전주 비빔밥",
            "en": "Jeonju bibimbap"
          },
          "d": {
            "ko": "제주 흑돼지",
            "en": "Jeju black pork"
          }
        },
        "stay": {
          "name": {
            "ko": "제주 5성 호텔 (확정 예정)",
            "en": "Jeju 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "제주시·중문",
            "en": "Jeju city · Jungmun"
          }
        },
        "move": "광주 → 제주 (국내선)"
      },
      {
        "n": 7,
        "dow": {
          "ko": "7일차",
          "en": "Day 7"
        },
        "title": {
          "ko": "제주 → 인천",
          "en": "Jeju → Incheon"
        },
        "sub": {
          "ko": "성산일출봉에 올라 화산섬을 보고, 섭지코지를 지나 김포로 돌아갑니다.",
          "en": "Climb Seongsan Ilchulbong, cross Seopjikoji and fly back through Gimpo."
        },
        "blocks": [
          {
            "t": "07:30",
            "text": {
              "ko": "호텔 조식 · 체크아웃",
              "en": "Hotel breakfast and check out"
            }
          },
          {
            "t": "08:40",
            "text": {
              "ko": "성산일출봉 — 분화구 등반(약 40분)",
              "en": "Seongsan Ilchulbong — crater climb (about 40 min)"
            }
          },
          {
            "t": "11:00",
            "text": {
              "ko": "섭지코지 · 성산 해안도로",
              "en": "Seopjikoji and the Seongsan coast road"
            }
          },
          {
            "t": "12:30",
            "text": {
              "ko": "중식 — 제주 해물뚝배기",
              "en": "Lunch — Jeju seafood pot"
            }
          },
          {
            "t": "14:20",
            "text": {
              "ko": "제주공항 이동 · 수속",
              "en": "Transfer to Jeju airport"
            }
          },
          {
            "t": "16:20",
            "text": {
              "ko": "국내선 제주 → 김포 (약 1시간)",
              "en": "Flight Jeju → Gimpo (about 1 h)"
            }
          },
          {
            "t": "18:00",
            "text": {
              "ko": "김포공항 → 인천공항 이동 · 해산 (출국편 연결)",
              "en": "Gimpo to Incheon airport and the tour ends, with onward flight connection"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": {
            "ko": "제주 해물뚝배기",
            "en": "Jeju seafood pot"
          },
          "d": ""
        },
        "move": "제주 → 김포 (국내선)"
      }
    ],
    "hotels": [
      {
        "name": {
          "ko": "서울 5성 호텔 (확정 예정)",
          "en": "Seoul 5-star hotel (to be confirmed)"
        },
        "grade": "5성",
        "area": {
          "ko": "명동·시청 일대",
          "en": "Myeongdong · City Hall"
        },
        "room": {
          "ko": "2인 1실 트윈",
          "en": "Twin, 2 per room"
        },
        "amen": [
          "조식 뷔페",
          "Wi-Fi",
          "피트니스"
        ],
        "nights": 1
      },
      {
        "name": {
          "ko": "설악 5성 호텔 (확정 예정)",
          "en": "Seorak 5-star hotel (to be confirmed)"
        },
        "grade": "5성",
        "area": {
          "ko": "설악동",
          "en": "Seorak-dong"
        },
        "room": {
          "ko": "2인 1실 트윈",
          "en": "Twin, 2 per room"
        },
        "amen": [
          "조식",
          "온천",
          "Wi-Fi"
        ],
        "nights": 1
      },
      {
        "name": {
          "ko": "경주 5성 호텔 (확정 예정)",
          "en": "Gyeongju 5-star hotel (to be confirmed)"
        },
        "grade": "5성",
        "area": {
          "ko": "보문단지",
          "en": "Bomun resort area"
        },
        "room": {
          "ko": "2인 1실 트윈",
          "en": "Twin, 2 per room"
        },
        "amen": [
          "조식 뷔페",
          "Wi-Fi"
        ],
        "nights": 1
      },
      {
        "name": {
          "ko": "부산 5성 호텔 (확정 예정)",
          "en": "Busan 5-star hotel (to be confirmed)"
        },
        "grade": "5성",
        "area": {
          "ko": "해운대",
          "en": "Haeundae"
        },
        "room": {
          "ko": "2인 1실 트윈",
          "en": "Twin, 2 per room"
        },
        "amen": [
          "조식 뷔페",
          "Wi-Fi",
          "피트니스"
        ],
        "nights": 1
      },
      {
        "name": {
          "ko": "여수 4성 호텔 (확정 예정)",
          "en": "Yeosu 4-star hotel (to be confirmed)"
        },
        "grade": "4성",
        "area": {
          "ko": "여수 엑스포·오동도",
          "en": "Expo · Odongdo"
        },
        "room": {
          "ko": "2인 1실 트윈",
          "en": "Twin, 2 per room"
        },
        "amen": [
          "조식",
          "Wi-Fi"
        ],
        "nights": 1
      },
      {
        "name": {
          "ko": "제주 5성 호텔 (확정 예정)",
          "en": "Jeju 5-star hotel (to be confirmed)"
        },
        "grade": "5성",
        "area": {
          "ko": "제주시·중문",
          "en": "Jeju city · Jungmun"
        },
        "room": {
          "ko": "2인 1실 트윈",
          "en": "Twin, 2 per room"
        },
        "amen": [
          "조식 뷔페",
          "Wi-Fi",
          "수영장"
        ],
        "nights": 1
      }
    ],
    "meals": {
      "special": [
        {
          "name": {
            "ko": "광장시장 빈대떡 · 육회",
            "en": "Gwangjang market bindaetteok and yukhoe"
          },
          "desc": {
            "ko": "서울 첫 점심, 시장 안 철판과 육회 접시",
            "en": "The first Seoul lunch: griddle pancakes and seasoned raw beef"
          }
        },
        {
          "name": {
            "ko": "속초 오징어순대 · 물회",
            "en": "Sokcho squid sausage and mulhoe"
          },
          "desc": {
            "ko": "동해 항구의 아침과 차가운 물회",
            "en": "East coast harbour food and a cold raw-fish soup"
          }
        },
        {
          "name": {
            "ko": "경주 한정식",
            "en": "Gyeongju hanjeongsik"
          },
          "desc": {
            "ko": "천년 고도의 상차림, 열두 가지 반찬",
            "en": "A Silla-capital table with a dozen side dishes"
          }
        },
        {
          "name": {
            "ko": "자갈치 회 · 조개구이",
            "en": "Jagalchi raw fish and grilled shellfish"
          },
          "desc": {
            "ko": "부산 시장 2층 식당에서 바로 뜬 회",
            "en": "Fish cut to order upstairs at Busan's market"
          }
        },
        {
          "name": {
            "ko": "전주 비빔밥 · 제주 흑돼지",
            "en": "Jeonju bibimbap and Jeju black pork"
          },
          "desc": {
            "ko": "한옥마을 점심과 제주 첫 저녁",
            "en": "Lunch in the hanok village and the first Jeju dinner"
          }
        }
      ],
      "note": {
        "ko": "식사는 일정표에 표기된 횟수만 제공됩니다. 종교·알레르기·채식 요청은 출발 7일 전까지 알려 주시면 식당을 바꿔 드립니다.",
        "en": "Meals are provided as listed. Religious, allergy and vegetarian requests made 7 days before departure are arranged with substitute restaurants."
      }
    },
    "notes": [
      {
        "ko": "인바운드 상품입니다. 외국인 고객의 도착·출발 항공편 시간에 맞춰 1일차와 7일차 일정을 조정합니다.",
        "en": "This is an inbound product; days 1 and 7 are adjusted to each guest's arrival and departure flights."
      },
      {
        "ko": "가이드 언어는 영어·중국어·일본어·러시아어 중 선택합니다. 그 외 언어는 통역 가이드 비용을 별도 안내합니다.",
        "en": "The guide speaks English, Chinese, Japanese or Russian; other languages are quoted separately."
      },
      {
        "ko": "설악산 케이블카와 성산일출봉은 기상에 따라 운행·등반이 제한될 수 있습니다. 대체 일정(설악 박물관·우도 등)을 준비합니다.",
        "en": "The Seorak cable car and the Seongsan crater climb can close in bad weather; alternatives (Seorak museum, Udo) are prepared."
      },
      {
        "ko": "단체·기업 인센티브·VIP 일정은 호텔 등급과 차량(벤·대형버스)을 조정해 견적합니다. 최소 4명부터 출발합니다.",
        "en": "Group, corporate incentive and VIP itineraries are quoted with adjusted hotels and vehicles; departures from 4 guests."
      },
      {
        "ko": "호텔은 등급 기준으로 안내하며, 확정 호텔명은 출발 7일 전에 안내드립니다.",
        "en": "Hotels are shown by grade; the confirmed hotel is advised 7 days before departure."
      }
    ]
  },
  /* ======================================================================
     5. 버킷리스트 세계일주 21일 — 아시아·중동·유럽·미주 4대륙 (19박 21일)
     ====================================================================== */
  'MTA-OB-WORLD': {
    "hotelGrade": {
      "ko": "4~5성 (도시별 중심 5성)",
      "en": "4–5 star (central 5-star where available)"
    },
    "flight": [
      {
        "no": "",
        "dep": "",
        "arr": "",
        "from": {
          "ko": "인천",
          "en": "Incheon"
        },
        "to": {
          "ko": "두바이",
          "en": "Dubai"
        },
        "days": {
          "ko": "직항",
          "en": "nonstop"
        },
        "note": {
          "ko": "편명·시각은 출발일 확정 시 안내",
          "en": "Flight number and time confirmed at booking"
        }
      },
      {
        "no": "",
        "dep": "",
        "arr": "",
        "from": {
          "ko": "로스앤젤레스",
          "en": "Los Angeles"
        },
        "to": {
          "ko": "인천",
          "en": "Incheon"
        },
        "days": {
          "ko": "야간",
          "en": "overnight"
        },
        "note": {
          "ko": "마지막 날 밤 출발 — 21일차 저녁 인천 도착",
          "en": "Departs on the last night, arriving Incheon on day 21"
        }
      }
    ],
    "points": [
      {
        "ko": "두바이 부르즈 할리파 124층 · 사막 사파리",
        "en": "Burj Khalifa 124F and a desert safari in Dubai"
      },
      {
        "ko": "파리 루브르 · 베르사유 · 센강 유람",
        "en": "The Louvre, Versailles and a Seine cruise in Paris"
      },
      {
        "ko": "로마 콜로세움 · 바티칸 시스티나 예배당",
        "en": "The Colosseum and the Sistine Chapel in Rome"
      },
      {
        "ko": "스위스 융프라우요흐 3,454m · 루체른 호수",
        "en": "Jungfraujoch at 3,454 m and Lake Lucerne"
      },
      {
        "ko": "뉴욕 자유의 여신상 · 브루클린 브리지 · 센트럴파크",
        "en": "The Statue of Liberty, Brooklyn Bridge and Central Park"
      },
      {
        "ko": "그랜드캐년 사우스림 · 로스앤젤레스 태평양 해변",
        "en": "The Grand Canyon's South Rim and the Pacific at Los Angeles"
      }
    ],
    "days": [
      {
        "n": 1,
        "dow": {
          "ko": "출발일",
          "en": "Dep"
        },
        "title": {
          "ko": "인천 → 두바이",
          "en": "Incheon → Dubai"
        },
        "sub": {
          "ko": "아침에 인천을 떠나 오후 두바이에 닿습니다. 첫 밤은 두바이몰과 분수쇼.",
          "en": "A morning departure lands in Dubai in the afternoon; the first night is the Dubai Mall and its fountains."
        },
        "blocks": [
          {
            "t": "06:30",
            "text": {
              "ko": "인천국제공항 제1여객터미널 집결 · 단체 수속 · 인솔자 미팅",
              "en": "Meet at Incheon Terminal 1 for group check-in and the tour-leader briefing"
            }
          },
          {
            "t": "09:30",
            "text": {
              "ko": "인천 출발 — 두바이까지 약 9시간 30분",
              "en": "Depart Incheon for Dubai — about 9 h 30 min"
            }
          },
          {
            "t": "14:30",
            "text": {
              "ko": "두바이 국제공항 도착 · 입국 수속 · 가이드 미팅",
              "en": "Arrive Dubai International, immigration, meet the guide"
            }
          },
          {
            "t": "16:00",
            "text": {
              "ko": "호텔 체크인 · 짐 정리 · 휴식",
              "en": "Hotel check-in and rest"
            }
          },
          {
            "t": "18:00",
            "text": {
              "ko": "두바이몰 · 아쿠아리움 외관 · 분수쇼",
              "en": "Dubai Mall, the aquarium facade and the fountain show"
            }
          },
          {
            "t": "19:30",
            "text": {
              "ko": "석식 — 아랍 요리(후무스 · 그릴)",
              "en": "Dinner — Arabic mezze and grills"
            }
          }
        ],
        "meals": {
          "b": "",
          "l": {
            "ko": "기내식",
            "en": "On board"
          },
          "d": {
            "ko": "아랍 요리",
            "en": "Arabic"
          }
        },
        "stay": {
          "name": {
            "ko": "두바이 5성 호텔 (확정 예정)",
            "en": "Dubai 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "다운타운·비즈니스베이",
            "en": "Downtown · Business Bay"
          }
        }
      },
      {
        "n": 2,
        "dow": {
          "ko": "2일차",
          "en": "Day 2"
        },
        "title": {
          "ko": "두바이 · 부르즈 할리파 · 사막 사파리",
          "en": "Dubai · Burj Khalifa · desert safari"
        },
        "sub": {
          "ko": "낮에는 828m 전망대, 오후에는 모래언덕을 4WD로 넘고 사막에서 저녁을 먹습니다.",
          "en": "The 828 m observation deck by day, then 4WD over the dunes and dinner in the desert."
        },
        "blocks": [
          {
            "t": "07:30",
            "text": {
              "ko": "호텔 조식 (뷔페)",
              "en": "Hotel breakfast (buffet)"
            }
          },
          {
            "t": "09:30",
            "text": {
              "ko": "부르즈 할리파 124층 전망대 — 828m",
              "en": "Burj Khalifa 124th floor — 828 m"
            }
          },
          {
            "t": "11:40",
            "text": {
              "ko": "두바이 프레임 · 자메이라 해변",
              "en": "Dubai Frame and Jumeirah beach"
            }
          },
          {
            "t": "13:00",
            "text": {
              "ko": "중식 — 레바논식",
              "en": "Lunch — Lebanese"
            }
          },
          {
            "t": "15:00",
            "text": {
              "ko": "사막 사파리 — 4WD 듄 배싱 · 낙타 · 전통 복장",
              "en": "Desert safari — 4WD dune bashing, camels and traditional dress"
            }
          },
          {
            "t": "18:30",
            "text": {
              "ko": "사막 캠프 석식 — BBQ · 벨리댄스",
              "en": "Dinner at the desert camp — BBQ and belly dance"
            }
          },
          {
            "t": "21:30",
            "text": {
              "ko": "호텔 복귀",
              "en": "Back to the hotel"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": {
            "ko": "레바논식",
            "en": "Lebanese"
          },
          "d": {
            "ko": "사막 BBQ",
            "en": "Desert BBQ"
          }
        },
        "stay": {
          "name": {
            "ko": "두바이 5성 호텔 (확정 예정)",
            "en": "Dubai 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "다운타운·비즈니스베이",
            "en": "Downtown · Business Bay"
          }
        }
      },
      {
        "n": 3,
        "dow": {
          "ko": "3일차",
          "en": "Day 3"
        },
        "title": {
          "ko": "두바이 → 파리",
          "en": "Dubai → Paris"
        },
        "sub": {
          "ko": "오전 비행으로 파리에. 도착 후 센강을 따라 걷고 첫 프렌치 코스를 먹습니다.",
          "en": "A morning flight to Paris, a walk along the Seine and a first French dinner."
        },
        "blocks": [
          {
            "t": "06:30",
            "text": {
              "ko": "호텔 조식 · 공항 이동",
              "en": "Breakfast and transfer to the airport"
            }
          },
          {
            "t": "09:20",
            "text": {
              "ko": "두바이 출발 — 파리까지 약 7시간",
              "en": "Depart Dubai for Paris — about 7 h"
            }
          },
          {
            "t": "14:20",
            "text": {
              "ko": "파리 샤를드골 공항 도착 · 시내 이동(약 50분)",
              "en": "Arrive Paris CDG and transfer into the city (about 50 min)"
            }
          },
          {
            "t": "16:00",
            "text": {
              "ko": "호텔 체크인 · 센강변·노트르담 외관 산책",
              "en": "Hotel check-in and a walk along the Seine past Notre-Dame"
            }
          },
          {
            "t": "19:00",
            "text": {
              "ko": "석식 — 프렌치 코스",
              "en": "Dinner — a French course"
            }
          },
          {
            "t": "20:40",
            "text": {
              "ko": "에펠탑 야경 (정각 점등)",
              "en": "The Eiffel Tower lit up on the hour"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 조식",
            "en": "Hotel breakfast"
          },
          "l": {
            "ko": "기내식",
            "en": "On board"
          },
          "d": {
            "ko": "프렌치 코스",
            "en": "French course"
          }
        },
        "stay": {
          "name": {
            "ko": "파리 5성 호텔 (확정 예정)",
            "en": "Paris 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "오페라·루브르 인근",
            "en": "Opéra · near the Louvre"
          }
        },
        "move": "두바이 → 파리"
      },
      {
        "n": 4,
        "dow": {
          "ko": "4일차",
          "en": "Day 4"
        },
        "title": {
          "ko": "루브르 · 오르세 · 센강",
          "en": "The Louvre · Orsay · the Seine"
        },
        "sub": {
          "ko": "오전 루브르, 오후 오르세, 저녁 센강 유람선. 파리의 하루를 미술관으로 채웁니다.",
          "en": "The Louvre in the morning, Orsay after lunch and a Seine cruise in the evening."
        },
        "blocks": [
          {
            "t": "07:40",
            "text": {
              "ko": "호텔 조식 (뷔페)",
              "en": "Hotel breakfast (buffet)"
            }
          },
          {
            "t": "09:00",
            "text": {
              "ko": "루브르 박물관 — 모나리자 · 사모트라케의 니케 · 밀로의 비너스",
              "en": "The Louvre — Mona Lisa, Winged Victory and Venus de Milo"
            }
          },
          {
            "t": "12:30",
            "text": {
              "ko": "중식 — 비스트로",
              "en": "Lunch — a bistro"
            }
          },
          {
            "t": "14:00",
            "text": {
              "ko": "오르세 미술관 — 인상파 컬렉션",
              "en": "Musée d'Orsay — the Impressionists"
            }
          },
          {
            "t": "16:20",
            "text": {
              "ko": "튈르리 정원 산책",
              "en": "Walk the Tuileries"
            }
          },
          {
            "t": "18:00",
            "text": {
              "ko": "석식 — 리옹식 비스트로",
              "en": "Dinner — a Lyonnaise bistro"
            }
          },
          {
            "t": "20:00",
            "text": {
              "ko": "센강 유람선 (약 1시간)",
              "en": "Seine cruise (about 1 h)"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 뷔페",
            "en": "Hotel buffet"
          },
          "l": {
            "ko": "비스트로",
            "en": "Bistro"
          },
          "d": {
            "ko": "리옹식",
            "en": "Lyonnaise"
          }
        },
        "stay": {
          "name": {
            "ko": "파리 5성 호텔 (확정 예정)",
            "en": "Paris 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "오페라·루브르 인근",
            "en": "Opéra · near the Louvre"
          }
        }
      },
      {
        "n": 5,
        "dow": {
          "ko": "5일차",
          "en": "Day 5"
        },
        "title": {
          "ko": "베르사유 · 몽마르트르",
          "en": "Versailles · Montmartre"
        },
        "sub": {
          "ko": "오전 베르사유 궁전과 정원, 오후 몽마르트르 언덕과 사크레쾨르.",
          "en": "Versailles and its gardens in the morning, Montmartre and Sacré-Cœur in the afternoon."
        },
        "blocks": [
          {
            "t": "07:20",
            "text": {
              "ko": "호텔 조식",
              "en": "Hotel breakfast"
            }
          },
          {
            "t": "08:20",
            "text": {
              "ko": "베르사유 이동 — RER 약 40분",
              "en": "Train to Versailles — about 40 min"
            }
          },
          {
            "t": "09:20",
            "text": {
              "ko": "베르사유 궁전 — 거울의 방 · 왕궁 아파트 · 정원",
              "en": "Versailles — Hall of Mirrors, state apartments and gardens"
            }
          },
          {
            "t": "12:40",
            "text": {
              "ko": "중식 — 베르사유 시내",
              "en": "Lunch — in Versailles"
            }
          },
          {
            "t": "14:30",
            "text": {
              "ko": "파리 복귀 · 몽마르트르 · 사크레쾨르",
              "en": "Back to Paris, Montmartre and Sacré-Cœur"
            }
          },
          {
            "t": "17:30",
            "text": {
              "ko": "화가의 광장 · 자유시간",
              "en": "Place du Tertre and free time"
            }
          },
          {
            "t": "19:00",
            "text": {
              "ko": "석식 — 몽마르트르 카페",
              "en": "Dinner — a Montmartre café"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 조식",
            "en": "Hotel breakfast"
          },
          "l": {
            "ko": "베르사유 시내",
            "en": "In Versailles"
          },
          "d": {
            "ko": "몽마르트르 카페",
            "en": "Montmartre café"
          }
        },
        "stay": {
          "name": {
            "ko": "파리 5성 호텔 (확정 예정)",
            "en": "Paris 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "오페라·루브르 인근",
            "en": "Opéra · near the Louvre"
          }
        }
      },
      {
        "n": 6,
        "dow": {
          "ko": "6일차",
          "en": "Day 6"
        },
        "title": {
          "ko": "마레 · 라탱 · 자유시간",
          "en": "Marais · Latin Quarter · free time"
        },
        "sub": {
          "ko": "파리의 골목을 천천히. 오후는 자유시간으로 비워 둡니다.",
          "en": "Paris at walking pace, with the afternoon left free."
        },
        "blocks": [
          {
            "t": "08:00",
            "text": {
              "ko": "호텔 조식",
              "en": "Hotel breakfast"
            }
          },
          {
            "t": "09:30",
            "text": {
              "ko": "노트르담 대성당 외관 · 시테섬",
              "en": "Notre-Dame exterior and Île de la Cité"
            }
          },
          {
            "t": "11:00",
            "text": {
              "ko": "라탱지구 · 소르본 · 생제르맹",
              "en": "The Latin Quarter, Sorbonne and Saint-Germain"
            }
          },
          {
            "t": "12:30",
            "text": {
              "ko": "중식 — 크레페",
              "en": "Lunch — crêpes"
            }
          },
          {
            "t": "14:00",
            "text": {
              "ko": "마레지구 · 퐁피두 센터 외관 · 보주 광장",
              "en": "Le Marais, the Pompidou and Place des Vosges"
            }
          },
          {
            "t": "16:30",
            "text": {
              "ko": "자유시간 — 쇼핑·카페 (가이드 상담)",
              "en": "Free time for shopping and cafés, with guide advice"
            }
          },
          {
            "t": "19:00",
            "text": {
              "ko": "석식 — 자유 식사",
              "en": "Dinner — free"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 조식",
            "en": "Hotel breakfast"
          },
          "l": {
            "ko": "크레페",
            "en": "Crêpes"
          },
          "d": ""
        },
        "stay": {
          "name": {
            "ko": "파리 5성 호텔 (확정 예정)",
            "en": "Paris 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "오페라·루브르 인근",
            "en": "Opéra · near the Louvre"
          }
        }
      },
      {
        "n": 7,
        "dow": {
          "ko": "7일차",
          "en": "Day 7"
        },
        "title": {
          "ko": "파리 → 로마 · 콜로세움",
          "en": "Paris → Rome · the Colosseum"
        },
        "sub": {
          "ko": "두 시간 비행으로 로마에. 오후에 콜로세움과 포로 로마노를 걷습니다.",
          "en": "Two hours to Rome, then the Colosseum and the Forum in the afternoon."
        },
        "blocks": [
          {
            "t": "07:00",
            "text": {
              "ko": "호텔 조식 · 공항 이동",
              "en": "Breakfast and transfer to the airport"
            }
          },
          {
            "t": "09:30",
            "text": {
              "ko": "파리 출발 — 로마까지 약 2시간",
              "en": "Depart Paris for Rome — about 2 h"
            }
          },
          {
            "t": "11:50",
            "text": {
              "ko": "로마 피우미치노 도착 · 시내 이동(약 40분)",
              "en": "Arrive Rome Fiumicino and transfer into the city"
            }
          },
          {
            "t": "13:20",
            "text": {
              "ko": "중식 — 로마 파스타(카르보나라 · 아마트리치아나)",
              "en": "Lunch — Roman pasta"
            }
          },
          {
            "t": "14:40",
            "text": {
              "ko": "콜로세움 · 콘스탄티누스 개선문",
              "en": "The Colosseum and the Arch of Constantine"
            }
          },
          {
            "t": "16:20",
            "text": {
              "ko": "포로 로마노 · 캄피돌리오 언덕",
              "en": "The Roman Forum and the Capitoline"
            }
          },
          {
            "t": "18:20",
            "text": {
              "ko": "트레비 분수 · 스페인 광장",
              "en": "Trevi Fountain and the Spanish Steps"
            }
          },
          {
            "t": "19:40",
            "text": {
              "ko": "석식 — 로마 가정식",
              "en": "Dinner — Roman home cooking"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 조식",
            "en": "Hotel breakfast"
          },
          "l": {
            "ko": "로마 파스타",
            "en": "Roman pasta"
          },
          "d": {
            "ko": "로마 가정식",
            "en": "Roman home cooking"
          }
        },
        "stay": {
          "name": {
            "ko": "로마 5성 호텔 (확정 예정)",
            "en": "Rome 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "비아나치오날레·테르미니",
            "en": "Via Nazionale · Termini"
          }
        },
        "move": "파리 → 로마"
      },
      {
        "n": 8,
        "dow": {
          "ko": "8일차",
          "en": "Day 8"
        },
        "title": {
          "ko": "바티칸 · 시스티나 예배당",
          "en": "The Vatican · the Sistine Chapel"
        },
        "sub": {
          "ko": "오전 바티칸 박물관과 시스티나, 오후 성베드로 대성당과 산탄젤로성.",
          "en": "The Vatican Museums and the Sistine Chapel in the morning, St Peter's and Castel Sant'Angelo after lunch."
        },
        "blocks": [
          {
            "t": "07:20",
            "text": {
              "ko": "호텔 조식",
              "en": "Hotel breakfast"
            }
          },
          {
            "t": "08:20",
            "text": {
              "ko": "바티칸 박물관 입장 — 라파엘로의 방 · 지도 갤러리",
              "en": "Vatican Museums — Raphael Rooms and the Gallery of Maps"
            }
          },
          {
            "t": "10:40",
            "text": {
              "ko": "시스티나 예배당 — 미켈란젤로 천장화",
              "en": "The Sistine Chapel — Michelangelo's ceiling"
            }
          },
          {
            "t": "12:00",
            "text": {
              "ko": "중식 — 바티칸 인근",
              "en": "Lunch — near the Vatican"
            }
          },
          {
            "t": "13:40",
            "text": {
              "ko": "성베드로 대성당 · 광장",
              "en": "St Peter's Basilica and the square"
            }
          },
          {
            "t": "16:00",
            "text": {
              "ko": "산탄젤로성 · 테베레강",
              "en": "Castel Sant'Angelo and the Tiber"
            }
          },
          {
            "t": "18:30",
            "text": {
              "ko": "석식 — 피자 알 탈리오",
              "en": "Dinner — pizza al taglio"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 조식",
            "en": "Hotel breakfast"
          },
          "l": {
            "ko": "바티칸 인근",
            "en": "Near the Vatican"
          },
          "d": {
            "ko": "피자",
            "en": "Pizza"
          }
        },
        "stay": {
          "name": {
            "ko": "로마 5성 호텔 (확정 예정)",
            "en": "Rome 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "비아나치오날레·테르미니",
            "en": "Via Nazionale · Termini"
          }
        }
      },
      {
        "n": 9,
        "dow": {
          "ko": "9일차",
          "en": "Day 9"
        },
        "title": {
          "ko": "판테온 · 나보나 · 자유시간",
          "en": "Pantheon · Navona · free time"
        },
        "sub": {
          "ko": "로마의 광장을 도는 반나절, 오후는 쇼핑과 카페로 비웁니다.",
          "en": "Half a day through Rome's squares, the afternoon free for shopping and coffee."
        },
        "blocks": [
          {
            "t": "08:30",
            "text": {
              "ko": "호텔 조식",
              "en": "Hotel breakfast"
            }
          },
          {
            "t": "09:40",
            "text": {
              "ko": "판테온 — 2,000년 된 돔",
              "en": "The Pantheon — a 2,000-year-old dome"
            }
          },
          {
            "t": "11:00",
            "text": {
              "ko": "나보나 광장 · 베르니니의 분수",
              "en": "Piazza Navona and Bernini's fountains"
            }
          },
          {
            "t": "12:30",
            "text": {
              "ko": "중식 — 카르초네",
              "en": "Lunch — a trattoria"
            }
          },
          {
            "t": "14:00",
            "text": {
              "ko": "자유시간 — 비아 델 코르소 쇼핑",
              "en": "Free time on Via del Corso"
            }
          },
          {
            "t": "18:30",
            "text": {
              "ko": "석식 — 자유 식사",
              "en": "Dinner — free"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 조식",
            "en": "Hotel breakfast"
          },
          "l": {
            "ko": "카르초네",
            "en": "Trattoria"
          },
          "d": ""
        },
        "stay": {
          "name": {
            "ko": "로마 5성 호텔 (확정 예정)",
            "en": "Rome 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "비아나치오날레·테르미니",
            "en": "Via Nazionale · Termini"
          }
        }
      },
      {
        "n": 10,
        "dow": {
          "ko": "10일차",
          "en": "Day 10"
        },
        "title": {
          "ko": "로마 → 루체른",
          "en": "Rome → Lucerne"
        },
        "sub": {
          "ko": "알프스로 넘어갑니다. 카펠교와 빈사의 사자상, 호수 위 저녁.",
          "en": "Into the Alps: the Chapel Bridge, the Lion Monument and dinner above the lake."
        },
        "blocks": [
          {
            "t": "06:40",
            "text": {
              "ko": "호텔 조식 · 공항 이동",
              "en": "Breakfast and transfer to the airport"
            }
          },
          {
            "t": "08:40",
            "text": {
              "ko": "로마 출발 — 취리히까지 약 1시간 40분",
              "en": "Depart Rome for Zurich — about 1 h 40 min"
            }
          },
          {
            "t": "11:00",
            "text": {
              "ko": "취리히 도착 · 루체른 이동(약 1시간)",
              "en": "Arrive Zurich and drive to Lucerne (about 1 h)"
            }
          },
          {
            "t": "12:30",
            "text": {
              "ko": "중식 — 스위스 뢰스티",
              "en": "Lunch — rösti"
            }
          },
          {
            "t": "14:00",
            "text": {
              "ko": "카펠교 · 빈사의 사자상 · 구시가",
              "en": "Chapel Bridge, the Lion Monument and the old town"
            }
          },
          {
            "t": "16:00",
            "text": {
              "ko": "루체른 호수 유람선 (약 1시간)",
              "en": "Lake Lucerne cruise (about 1 h)"
            }
          },
          {
            "t": "18:30",
            "text": {
              "ko": "석식 — 퐁뒤",
              "en": "Dinner — fondue"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 조식",
            "en": "Hotel breakfast"
          },
          "l": {
            "ko": "뢰스티",
            "en": "Rösti"
          },
          "d": {
            "ko": "퐁뒤",
            "en": "Fondue"
          }
        },
        "stay": {
          "name": {
            "ko": "루체른 4성 호텔 (확정 예정)",
            "en": "Lucerne 4-star hotel (to be confirmed)"
          },
          "grade": "4성",
          "area": {
            "ko": "루체른 호수변",
            "en": "Lakeside Lucerne"
          }
        },
        "move": "로마 → 취리히"
      },
      {
        "n": 11,
        "dow": {
          "ko": "11일차",
          "en": "Day 11"
        },
        "title": {
          "ko": "융프라우요흐 3,454m",
          "en": "Jungfraujoch at 3,454 m"
        },
        "sub": {
          "ko": "산악열차로 유럽의 지붕에 오릅니다. 아이거 북벽과 아레 빙하를 봅니다.",
          "en": "The mountain railway to the Top of Europe, with the Eiger north face and the Aletsch glacier."
        },
        "blocks": [
          {
            "t": "06:50",
            "text": {
              "ko": "호텔 조식",
              "en": "Hotel breakfast"
            }
          },
          {
            "t": "07:50",
            "text": {
              "ko": "인터라켄 경유 그린델발트 이동 (약 1시간 40분)",
              "en": "Drive to Grindelwald via Interlaken (about 1 h 40 min)"
            }
          },
          {
            "t": "09:30",
            "text": {
              "ko": "융프라우요흐 산악열차 — 3,454m",
              "en": "Jungfraujoch mountain railway — 3,454 m"
            }
          },
          {
            "t": "11:00",
            "text": {
              "ko": "스핑크스 전망대 · 아레 빙하 · 얼음궁전",
              "en": "Sphinx terrace, Aletsch glacier and the Ice Palace"
            }
          },
          {
            "t": "13:00",
            "text": {
              "ko": "중식 — 산상 식당",
              "en": "Lunch — on the mountain"
            }
          },
          {
            "t": "15:00",
            "text": {
              "ko": "하산 · 인터라켄 이동 · 호엔마트 호수 산책",
              "en": "Descend to Interlaken and walk the Höhematte"
            }
          },
          {
            "t": "18:30",
            "text": {
              "ko": "석식 — 스위스 가정식",
              "en": "Dinner — Swiss home cooking"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 조식",
            "en": "Hotel breakfast"
          },
          "l": {
            "ko": "산상 식당",
            "en": "Mountain restaurant"
          },
          "d": {
            "ko": "스위스 가정식",
            "en": "Swiss home cooking"
          }
        },
        "stay": {
          "name": {
            "ko": "인터라켄 4성 호텔 (확정 예정)",
            "en": "Interlaken 4-star hotel (to be confirmed)"
          },
          "grade": "4성",
          "area": {
            "ko": "인터라켄 중심",
            "en": "Central Interlaken"
          }
        }
      },
      {
        "n": 12,
        "dow": {
          "ko": "12일차",
          "en": "Day 12"
        },
        "title": {
          "ko": "티틀리스 · 라인 폭포",
          "en": "Titlis · the Rhine Falls"
        },
        "sub": {
          "ko": "회전 케이블카로 빙하 위를 걷고, 저녁에는 유럽 최대 폭포.",
          "en": "A rotating cable car over the glacier, and Europe's largest waterfall by evening."
        },
        "blocks": [
          {
            "t": "07:30",
            "text": {
              "ko": "호텔 조식",
              "en": "Hotel breakfast"
            }
          },
          {
            "t": "08:40",
            "text": {
              "ko": "엥겔베르크 이동 (약 1시간)",
              "en": "Drive to Engelberg (about 1 h)"
            }
          },
          {
            "t": "10:00",
            "text": {
              "ko": "티틀리스 로테어 — 회전 케이블카 · 클리프 워크",
              "en": "Titlis Rotair and the Cliff Walk"
            }
          },
          {
            "t": "12:40",
            "text": {
              "ko": "중식 — 엥겔베르크",
              "en": "Lunch — in Engelberg"
            }
          },
          {
            "t": "14:20",
            "text": {
              "ko": "루체른 복귀 · 자유시간",
              "en": "Back to Lucerne and free time"
            }
          },
          {
            "t": "16:20",
            "text": {
              "ko": "라인 폭포 — 보트 접근(선택)",
              "en": "The Rhine Falls, with an optional boat"
            }
          },
          {
            "t": "19:00",
            "text": {
              "ko": "석식 — 취리히 소시지·뢰스티",
              "en": "Dinner — Zurich sausage and rösti"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 조식",
            "en": "Hotel breakfast"
          },
          "l": {
            "ko": "엥겔베르크",
            "en": "Engelberg"
          },
          "d": {
            "ko": "취리히 요리",
            "en": "Zurich cooking"
          }
        },
        "stay": {
          "name": {
            "ko": "취리히 4성 호텔 (확정 예정)",
            "en": "Zurich 4-star hotel (to be confirmed)"
          },
          "grade": "4성",
          "area": {
            "ko": "취리히 중앙역 인근",
            "en": "Near Zurich HB"
          }
        }
      },
      {
        "n": 13,
        "dow": {
          "ko": "13일차",
          "en": "Day 13"
        },
        "title": {
          "ko": "취리히 → 뉴욕",
          "en": "Zurich → New York"
        },
        "sub": {
          "ko": "대서양을 건너 뉴욕에. 도착 저녁은 타임스퀘어.",
          "en": "Across the Atlantic to New York, with Times Square on the first evening."
        },
        "blocks": [
          {
            "t": "07:30",
            "text": {
              "ko": "호텔 조식 · 공항 이동",
              "en": "Breakfast and transfer to the airport"
            }
          },
          {
            "t": "10:00",
            "text": {
              "ko": "취리히 출발 — 뉴욕까지 약 8시간",
              "en": "Depart Zurich for New York — about 8 h"
            }
          },
          {
            "t": "13:00",
            "text": {
              "ko": "뉴욕 JFK 도착 · 입국 수속 · 맨해튼 이동",
              "en": "Arrive JFK, immigration and transfer to Manhattan"
            }
          },
          {
            "t": "15:30",
            "text": {
              "ko": "호텔 체크인 · 휴식",
              "en": "Hotel check-in and rest"
            }
          },
          {
            "t": "18:00",
            "text": {
              "ko": "타임스퀘어 · 브로드웨이 야경",
              "en": "Times Square and Broadway at night"
            }
          },
          {
            "t": "19:30",
            "text": {
              "ko": "석식 — 뉴욕 스테이크",
              "en": "Dinner — a New York steak"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 조식",
            "en": "Hotel breakfast"
          },
          "l": {
            "ko": "기내식",
            "en": "On board"
          },
          "d": {
            "ko": "뉴욕 스테이크",
            "en": "New York steak"
          }
        },
        "stay": {
          "name": {
            "ko": "뉴욕 4성 호텔 (확정 예정)",
            "en": "New York 4-star hotel (to be confirmed)"
          },
          "grade": "4성",
          "area": {
            "ko": "미드타운",
            "en": "Midtown"
          }
        },
        "move": "취리히 → 뉴욕"
      },
      {
        "n": 14,
        "dow": {
          "ko": "14일차",
          "en": "Day 14"
        },
        "title": {
          "ko": "자유의 여신상 · 브루클린 브리지",
          "en": "Statue of Liberty · Brooklyn Bridge"
        },
        "sub": {
          "ko": "페리를 타고 자유의 여신상으로, 오후에는 월가와 브루클린 브리지, 911 메모리얼.",
          "en": "Ferry to the Statue of Liberty, then Wall Street, Brooklyn Bridge and the 9/11 Memorial."
        },
        "blocks": [
          {
            "t": "07:30",
            "text": {
              "ko": "호텔 조식",
              "en": "Hotel breakfast"
            }
          },
          {
            "t": "08:40",
            "text": {
              "ko": "배터리 파크 · 자유의 여신상 페리",
              "en": "Battery Park and the Statue of Liberty ferry"
            }
          },
          {
            "t": "10:00",
            "text": {
              "ko": "자유의 여신상 · 엘리스섬 이민자 박물관",
              "en": "Statue of Liberty and the Ellis Island museum"
            }
          },
          {
            "t": "12:40",
            "text": {
              "ko": "중식 — 로어맨해튼",
              "en": "Lunch — Lower Manhattan"
            }
          },
          {
            "t": "14:00",
            "text": {
              "ko": "월스트리트 · 황소상 · 911 메모리얼",
              "en": "Wall Street, the Charging Bull and the 9/11 Memorial"
            }
          },
          {
            "t": "16:20",
            "text": {
              "ko": "브루클린 브리지 도보",
              "en": "Walk the Brooklyn Bridge"
            }
          },
          {
            "t": "18:40",
            "text": {
              "ko": "석식 — 브루클린 피자",
              "en": "Dinner — Brooklyn pizza"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 조식",
            "en": "Hotel breakfast"
          },
          "l": {
            "ko": "로어맨해튼",
            "en": "Lower Manhattan"
          },
          "d": {
            "ko": "브루클린 피자",
            "en": "Brooklyn pizza"
          }
        },
        "stay": {
          "name": {
            "ko": "뉴욕 4성 호텔 (확정 예정)",
            "en": "New York 4-star hotel (to be confirmed)"
          },
          "grade": "4성",
          "area": {
            "ko": "미드타운",
            "en": "Midtown"
          }
        }
      },
      {
        "n": 15,
        "dow": {
          "ko": "15일차",
          "en": "Day 15"
        },
        "title": {
          "ko": "센트럴파크 · 메트로폴리탄",
          "en": "Central Park · the Met"
        },
        "sub": {
          "ko": "오전 메트로폴리탄, 오후 센트럴파크와 록펠러 전망.",
          "en": "The Met in the morning, Central Park and Top of the Rock in the afternoon."
        },
        "blocks": [
          {
            "t": "08:00",
            "text": {
              "ko": "호텔 조식",
              "en": "Hotel breakfast"
            }
          },
          {
            "t": "09:20",
            "text": {
              "ko": "메트로폴리탄 미술관 — 이집트관·유럽 회화",
              "en": "The Metropolitan Museum — Egyptian wing and European painting"
            }
          },
          {
            "t": "12:30",
            "text": {
              "ko": "중식 — 5번가 델리",
              "en": "Lunch — a Fifth Avenue deli"
            }
          },
          {
            "t": "14:00",
            "text": {
              "ko": "센트럴파크 마차·보트 하우스 산책",
              "en": "Central Park by carriage or the Boathouse walk"
            }
          },
          {
            "t": "16:00",
            "text": {
              "ko": "록펠러 센터 톱 오브 더 락 전망",
              "en": "Top of the Rock at Rockefeller Center"
            }
          },
          {
            "t": "18:00",
            "text": {
              "ko": "5번가 쇼핑 · 자유시간",
              "en": "Fifth Avenue shopping and free time"
            }
          },
          {
            "t": "19:30",
            "text": {
              "ko": "석식 — 브로드웨이 뮤지컬(선택) 또는 자유",
              "en": "Dinner with an optional Broadway show"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 조식",
            "en": "Hotel breakfast"
          },
          "l": {
            "ko": "델리",
            "en": "Deli"
          },
          "d": {
            "ko": "뉴욕 다이너",
            "en": "New York diner"
          }
        },
        "stay": {
          "name": {
            "ko": "뉴욕 4성 호텔 (확정 예정)",
            "en": "New York 4-star hotel (to be confirmed)"
          },
          "grade": "4성",
          "area": {
            "ko": "미드타운",
            "en": "Midtown"
          }
        }
      },
      {
        "n": 16,
        "dow": {
          "ko": "16일차",
          "en": "Day 16"
        },
        "title": {
          "ko": "뉴욕 → 라스베이거스",
          "en": "New York → Las Vegas"
        },
        "sub": {
          "ko": "다섯 시간 비행으로 사막의 도시에. 밤에는 스트립과 벨라지오 분수.",
          "en": "Five hours to the desert city, then the Strip and the Bellagio fountains at night."
        },
        "blocks": [
          {
            "t": "06:30",
            "text": {
              "ko": "호텔 조식 · 공항 이동",
              "en": "Breakfast and transfer to the airport"
            }
          },
          {
            "t": "08:40",
            "text": {
              "ko": "뉴욕 출발 — 라스베이거스까지 약 5시간",
              "en": "Depart New York for Las Vegas — about 5 h"
            }
          },
          {
            "t": "11:40",
            "text": {
              "ko": "라스베이거스 도착 · 호텔 이동",
              "en": "Arrive Las Vegas and transfer to the hotel"
            }
          },
          {
            "t": "13:00",
            "text": {
              "ko": "중식 — 멕시칸",
              "en": "Lunch — Mexican"
            }
          },
          {
            "t": "15:00",
            "text": {
              "ko": "스트립 산책 — 벨라지오·시저스팰리스·베네시안",
              "en": "The Strip — Bellagio, Caesars Palace and the Venetian"
            }
          },
          {
            "t": "19:00",
            "text": {
              "ko": "석식 — 스테이크하우스",
              "en": "Dinner — a steakhouse"
            }
          },
          {
            "t": "20:40",
            "text": {
              "ko": "벨라지오 분수쇼 · 프리몬트 스트리트 조명쇼",
              "en": "Bellagio fountains and the Fremont Street light show"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 조식",
            "en": "Hotel breakfast"
          },
          "l": {
            "ko": "멕시칸",
            "en": "Mexican"
          },
          "d": {
            "ko": "스테이크하우스",
            "en": "Steakhouse"
          }
        },
        "stay": {
          "name": {
            "ko": "라스베이거스 5성 호텔 (확정 예정)",
            "en": "Las Vegas 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "스트립 중심",
            "en": "Central Strip"
          }
        },
        "move": "뉴욕 → 라스베이거스"
      },
      {
        "n": 17,
        "dow": {
          "ko": "17일차",
          "en": "Day 17"
        },
        "title": {
          "ko": "그랜드캐년 사우스림",
          "en": "The Grand Canyon, South Rim"
        },
        "sub": {
          "ko": "새벽에 출발해 사우스림 마더포인트에 섭니다. 저녁에 라스베이거스로 돌아옵니다.",
          "en": "An early start to Mather Point on the South Rim, back in Las Vegas by evening."
        },
        "blocks": [
          {
            "t": "05:30",
            "text": {
              "ko": "호텔 조식(도시락) · 그랜드캐년으로 출발 (약 4시간 30분)",
              "en": "Breakfast box and departure for the Grand Canyon (about 4 h 30 min)"
            }
          },
          {
            "t": "10:30",
            "text": {
              "ko": "사우스림 입장 · 마더포인트 전망",
              "en": "South Rim entry and Mather Point"
            }
          },
          {
            "t": "12:00",
            "text": {
              "ko": "중식 — 그랜드캐년 빌리지",
              "en": "Lunch — Grand Canyon Village"
            }
          },
          {
            "t": "13:20",
            "text": {
              "ko": "림 트레일 산책 · 헬기 투어(선택)",
              "en": "Rim Trail walk with an optional helicopter flight"
            }
          },
          {
            "t": "15:30",
            "text": {
              "ko": "라스베이거스 복귀 (약 4시간 30분)",
              "en": "Return to Las Vegas (about 4 h 30 min)"
            }
          },
          {
            "t": "20:30",
            "text": {
              "ko": "석식 — 뷔페",
              "en": "Dinner — buffet"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "도시락",
            "en": "Breakfast box"
          },
          "l": {
            "ko": "그랜드캐년 빌리지",
            "en": "Canyon Village"
          },
          "d": {
            "ko": "뷔페",
            "en": "Buffet"
          }
        },
        "stay": {
          "name": {
            "ko": "라스베이거스 5성 호텔 (확정 예정)",
            "en": "Las Vegas 5-star hotel (to be confirmed)"
          },
          "grade": "5성",
          "area": {
            "ko": "스트립 중심",
            "en": "Central Strip"
          }
        }
      },
      {
        "n": 18,
        "dow": {
          "ko": "18일차",
          "en": "Day 18"
        },
        "title": {
          "ko": "라스베이거스 → 로스앤젤레스",
          "en": "Las Vegas → Los Angeles"
        },
        "sub": {
          "ko": "한 시간 비행으로 LA. 할리우드와 그리피스 천문대에서 도시를 내려다봅니다.",
          "en": "An hour's flight to LA, then Hollywood and Griffith Observatory above the city."
        },
        "blocks": [
          {
            "t": "08:00",
            "text": {
              "ko": "호텔 조식 · 공항 이동",
              "en": "Breakfast and transfer to the airport"
            }
          },
          {
            "t": "10:30",
            "text": {
              "ko": "라스베이거스 출발 — LA까지 약 1시간 20분",
              "en": "Depart Las Vegas for LA — about 1 h 20 min"
            }
          },
          {
            "t": "11:50",
            "text": {
              "ko": "LA 도착 · 시내 이동",
              "en": "Arrive LA and transfer into the city"
            }
          },
          {
            "t": "13:00",
            "text": {
              "ko": "중식 — 인앤아웃 버거",
              "en": "Lunch — In-N-Out"
            }
          },
          {
            "t": "14:30",
            "text": {
              "ko": "할리우드 명예의 거리 · 차이니즈 시어터",
              "en": "Hollywood Walk of Fame and the Chinese Theatre"
            }
          },
          {
            "t": "16:30",
            "text": {
              "ko": "그리피스 천문대 — LA 전경",
              "en": "Griffith Observatory over Los Angeles"
            }
          },
          {
            "t": "19:00",
            "text": {
              "ko": "석식 — 한식당 또는 스테이크",
              "en": "Dinner — Korean or steak"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 조식",
            "en": "Hotel breakfast"
          },
          "l": {
            "ko": "인앤아웃",
            "en": "In-N-Out"
          },
          "d": {
            "ko": "한식 또는 스테이크",
            "en": "Korean or steak"
          }
        },
        "stay": {
          "name": {
            "ko": "로스앤젤레스 4성 호텔 (확정 예정)",
            "en": "Los Angeles 4-star hotel (to be confirmed)"
          },
          "grade": "4성",
          "area": {
            "ko": "다운타운·할리우드",
            "en": "Downtown · Hollywood"
          }
        },
        "move": "라스베이거스 → LA"
      },
      {
        "n": 19,
        "dow": {
          "ko": "19일차",
          "en": "Day 19"
        },
        "title": {
          "ko": "게티센터 · 산타모니카",
          "en": "The Getty · Santa Monica"
        },
        "sub": {
          "ko": "언덕 위 미술관에서 태평양을 보고, 오후에는 산타모니카 부두.",
          "en": "Art on the hill above the Pacific, then Santa Monica pier in the afternoon."
        },
        "blocks": [
          {
            "t": "08:30",
            "text": {
              "ko": "호텔 조식",
              "en": "Hotel breakfast"
            }
          },
          {
            "t": "09:40",
            "text": {
              "ko": "게티센터 — 서양 미술과 정원",
              "en": "The Getty Center — European art and gardens"
            }
          },
          {
            "t": "12:30",
            "text": {
              "ko": "중식 — 게티 카페",
              "en": "Lunch — the Getty café"
            }
          },
          {
            "t": "14:20",
            "text": {
              "ko": "산타모니카 해변 · 부두 · 태평양",
              "en": "Santa Monica beach, pier and the Pacific"
            }
          },
          {
            "t": "16:40",
            "text": {
              "ko": "자유시간 — 쇼핑·카페",
              "en": "Free time for shopping and cafés"
            }
          },
          {
            "t": "18:40",
            "text": {
              "ko": "석식 — 해산물",
              "en": "Dinner — seafood"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 조식",
            "en": "Hotel breakfast"
          },
          "l": {
            "ko": "게티 카페",
            "en": "Getty café"
          },
          "d": {
            "ko": "해산물",
            "en": "Seafood"
          }
        },
        "stay": {
          "name": {
            "ko": "로스앤젤레스 4성 호텔 (확정 예정)",
            "en": "Los Angeles 4-star hotel (to be confirmed)"
          },
          "grade": "4성",
          "area": {
            "ko": "다운타운·할리우드",
            "en": "Downtown · Hollywood"
          }
        }
      },
      {
        "n": 20,
        "dow": {
          "ko": "20일차",
          "en": "Day 20"
        },
        "title": {
          "ko": "로스앤젤레스 → 인천",
          "en": "Los Angeles → Incheon"
        },
        "sub": {
          "ko": "오전은 자유시간, 밤 비행으로 인천에 돌아갑니다.",
          "en": "A free morning, then the night flight home."
        },
        "blocks": [
          {
            "t": "08:30",
            "text": {
              "ko": "호텔 조식 · 자유시간",
              "en": "Hotel breakfast and free time"
            }
          },
          {
            "t": "12:00",
            "text": {
              "ko": "중식 — 자유 식사",
              "en": "Lunch — free"
            }
          },
          {
            "t": "16:00",
            "text": {
              "ko": "체크아웃 · LAX 공항 이동 (약 40분)",
              "en": "Check out and transfer to LAX (about 40 min)"
            }
          },
          {
            "t": "18:30",
            "text": {
              "ko": "공항 도착 · 수속 · 면세점",
              "en": "Airport check-in and duty free"
            }
          },
          {
            "t": "밤",
            "text": {
              "ko": "로스앤젤레스 출발 — 인천까지 약 13시간",
              "en": "Late-evening departure from LA — about 13 h to Incheon"
            }
          }
        ],
        "meals": {
          "b": {
            "ko": "호텔 조식",
            "en": "Hotel breakfast"
          },
          "l": {
            "ko": "자유 식사",
            "en": "Free"
          },
          "d": {
            "ko": "기내식",
            "en": "On board"
          }
        },
        "move": "로스앤젤레스 → 인천"
      },
      {
        "n": 21,
        "dow": {
          "ko": "귀국일",
          "en": "Return"
        },
        "title": {
          "ko": "인천 도착",
          "en": "Arrive Incheon"
        },
        "sub": {
          "ko": "오후 늦게 인천에 닿아 21일 세계일주를 마칩니다.",
          "en": "A late-afternoon landing in Incheon closes the 21-day loop."
        },
        "blocks": [
          {
            "t": "18:30",
            "text": {
              "ko": "인천국제공항 도착 · 입국 수속 · 해산",
              "en": "Arrive Incheon, immigration and the tour ends"
            }
          }
        ],
        "meals": {
          "b": "",
          "l": "",
          "d": ""
        },
        "move": "인천 도착"
      }
    ],
    "hotels": [
      {
        "name": {
          "ko": "두바이 5성 호텔 (확정 예정)",
          "en": "Dubai 5-star hotel (to be confirmed)"
        },
        "grade": "5성",
        "area": {
          "ko": "다운타운·비즈니스베이",
          "en": "Downtown · Business Bay"
        },
        "room": {
          "ko": "2인 1실 트윈",
          "en": "Twin, 2 per room"
        },
        "amen": [
          "조식 뷔페",
          "Wi-Fi",
          "수영장"
        ],
        "nights": 2
      },
      {
        "name": {
          "ko": "파리 5성 호텔 (확정 예정)",
          "en": "Paris 5-star hotel (to be confirmed)"
        },
        "grade": "5성",
        "area": {
          "ko": "오페라·루브르 인근",
          "en": "Opéra · near the Louvre"
        },
        "room": {
          "ko": "2인 1실 트윈",
          "en": "Twin, 2 per room"
        },
        "amen": [
          "조식 뷔페",
          "Wi-Fi"
        ],
        "nights": 4
      },
      {
        "name": {
          "ko": "로마 5성 호텔 (확정 예정)",
          "en": "Rome 5-star hotel (to be confirmed)"
        },
        "grade": "5성",
        "area": {
          "ko": "비아나치오날레·테르미니",
          "en": "Via Nazionale · Termini"
        },
        "room": {
          "ko": "2인 1실 트윈",
          "en": "Twin, 2 per room"
        },
        "amen": [
          "조식 뷔페",
          "Wi-Fi"
        ],
        "nights": 3
      },
      {
        "name": {
          "ko": "루체른 4성 호텔 + 인터라켄 4성 + 취리히 4성",
          "en": "Lucerne, Interlaken and Zurich 4-star hotels"
        },
        "grade": "4성",
        "area": {
          "ko": "호수변·중심역 인근",
          "en": "Lakeside · near the main station"
        },
        "room": {
          "ko": "2인 1실 트윈",
          "en": "Twin, 2 per room"
        },
        "amen": [
          "조식",
          "Wi-Fi"
        ],
        "nights": 3
      },
      {
        "name": {
          "ko": "뉴욕 4성 호텔 (확정 예정)",
          "en": "New York 4-star hotel (to be confirmed)"
        },
        "grade": "4성",
        "area": {
          "ko": "미드타운",
          "en": "Midtown"
        },
        "room": {
          "ko": "2인 1실 트윈",
          "en": "Twin, 2 per room"
        },
        "amen": [
          "조식",
          "Wi-Fi",
          "피트니스"
        ],
        "nights": 3
      },
      {
        "name": {
          "ko": "라스베이거스 5성 호텔 (확정 예정)",
          "en": "Las Vegas 5-star hotel (to be confirmed)"
        },
        "grade": "5성",
        "area": {
          "ko": "스트립 중심",
          "en": "Central Strip"
        },
        "room": {
          "ko": "2인 1실 트윈",
          "en": "Twin, 2 per room"
        },
        "amen": [
          "Wi-Fi",
          "수영장",
          "카지노"
        ],
        "nights": 2
      },
      {
        "name": {
          "ko": "로스앤젤레스 4성 호텔 (확정 예정)",
          "en": "Los Angeles 4-star hotel (to be confirmed)"
        },
        "grade": "4성",
        "area": {
          "ko": "다운타운·할리우드",
          "en": "Downtown · Hollywood"
        },
        "room": {
          "ko": "2인 1실 트윈",
          "en": "Twin, 2 per room"
        },
        "amen": [
          "조식",
          "Wi-Fi",
          "피트니스"
        ],
        "nights": 2
      }
    ],
    "meals": {
      "special": [
        {
          "name": {
            "ko": "두바이 사막 BBQ",
            "en": "Dubai desert BBQ"
          },
          "desc": {
            "ko": "모래언덕 위 캠프에서 먹는 그릴과 아랍 디저트",
            "en": "Grills and Arabic sweets at a camp on the dunes"
          }
        },
        {
          "name": {
            "ko": "파리 프렌치 코스",
            "en": "Paris French course"
          },
          "desc": {
            "ko": "도착 첫 저녁의 코스 요리와 와인",
            "en": "A full course with wine on the first Paris evening"
          }
        },
        {
          "name": {
            "ko": "로마 카르보나라 · 아마트리치아나",
            "en": "Roman carbonara and amatriciana"
          },
          "desc": {
            "ko": "콜로세움 근처 트라토리아의 파스타",
            "en": "Pasta at a trattoria near the Colosseum"
          }
        },
        {
          "name": {
            "ko": "스위스 퐁뒤",
            "en": "Swiss fondue"
          },
          "desc": {
            "ko": "루체른 호수변의 치즈 퐁뒤",
            "en": "Cheese fondue above Lake Lucerne"
          }
        },
        {
          "name": {
            "ko": "뉴욕 스테이크 · 브루클린 피자",
            "en": "New York steak and Brooklyn pizza"
          },
          "desc": {
            "ko": "미드타운 스테이크하우스와 브루클린 피자",
            "en": "A Midtown steakhouse and Brooklyn pizza"
          }
        }
      ],
      "note": {
        "ko": "식사는 일정표에 표기된 횟수만 제공됩니다. 장거리 항공 구간에는 기내식이 포함되며, 자유시간 식사는 별도입니다. 종교·알레르기 요청은 출발 14일 전까지 알려 주세요.",
        "en": "Meals are provided as listed. Long-haul flights include on-board meals; meals during free time are extra. Religious and allergy requests by 14 days before departure."
      }
    },
    "notes": [
      {
        "ko": "미국 입국은 ESTA 사전 승인이 필요합니다. 여권 사본을 출발 30일 전까지 보내 주시면 신청을 대행합니다(수수료 포함).",
        "en": "US entry needs an approved ESTA; send a passport copy 30 days before departure and we handle the application (fee included)."
      },
      {
        "ko": "21일 중 항공 8회를 이용합니다. 장거리 구간 뒤에는 호텔 체크인과 휴식 시간을 두어 시차에 적응하도록 짰습니다.",
        "en": "Eight flights over 21 days; each long-haul sector is followed by hotel check-in and rest to absorb the time change."
      },
      {
        "ko": "융프라우요흐·티틀리스는 산상 기상에 따라 운행이 중단될 수 있습니다. 이 경우 루체른·인터라켄 대체 일정으로 바꿉니다.",
        "en": "Jungfraujoch and Titlis can close in mountain weather; Lucerne and Interlaken alternatives are used instead."
      },
      {
        "ko": "그랜드캐년은 당일 왕복(약 9시간 이동)입니다. 이동이 부담되시면 캐년 내 숙박 1박으로 바꿀 수 있습니다(추가 비용).",
        "en": "The Grand Canyon is a day return with about nine hours of driving; an overnight at the rim can be substituted at extra cost."
      },
      {
        "ko": "최소 출발 인원은 6명이며, 5명 이하일 때는 소형차량으로 조정해 견적합니다.",
        "en": "The minimum is six travellers; with five or fewer the itinerary is quoted with smaller vehicles."
      },
      {
        "ko": "호텔은 등급 기준으로 안내하며, 확정 호텔명은 출발 14일 전에 안내드립니다.",
        "en": "Hotels are shown by grade; the confirmed hotels are advised 14 days before departure."
      }
    ]
  }
};
