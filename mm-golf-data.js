/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: mm-golf-data.js
  Origin: MTM-ORIGIN-20261209-CAB98972
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  https://mantomankorea.com/rights.html

  ⛳ 골프 · 🏌️ 파크골프 채널 데이터 (2026-12-21 · mm-golf.js 가 읽습니다)
  · window.MM_GOLF_DATA : 채널 카탈로그 — 기존 골프 상품은 code 로 연결하고(상세·예약·문의는 상품 시트 그대로),
                          채널 카드에 띄울 지역·대표 스펙 해시태그·단체 문의 프리셋(지역/세부지역)을 담습니다.
      golf.domestic(4) · golf.overseas(11) · parkgolf.domestic(5) · parkgolf.overseas(5)
  · window.MM_GF  : 신규 해외 골프 6종 — 해구 미션힐스·삼공리(해남항공) · 방콕·파타야 · 호치민 · 다낭·호이안 · 규슈 온천 · 하문
                    (PRODUCTS 에 합쳐져 상세 일정·맞춤 견적·예약 문의가 그대로 동작합니다)
  · window.MM_PG  : 🏌️ 파크골프 데모 라인업 10종 — 화천 · 양양 · 밀양·창녕 · 제주 · 경주 / 홋카이도 · 규슈 · 오키나와 · 대만 · 태국
                    (demo:true · badge '파크골프 데모' — 예시 라인업, 실제 예약·견적 문의 가능)
*/
/* ---- 채널 카탈로그 ---- */
window.MM_GOLF_DATA = {
 "v": "20261221a",
 "golf": {
  "domestic": [
   {
    "code": "MTA-GF09",
    "place": "제주",
    "gai": [
     "korea",
     "jeju"
    ],
    "specs": [
     "54홀",
     "그린피 포함",
     "카트·캐디",
     "2인·4인 라운딩",
     "리조트 숙박"
    ]
   },
   {
    "code": "MTA-GF-DM1",
    "place": "평창·강원",
    "gai": [
     "korea",
     "gangwon"
    ],
    "specs": [
     "36홀",
     "그린피 포함",
     "카트·캐디",
     "2인·4인 라운딩",
     "전용 차량"
    ]
   },
   {
    "code": "MTA-GF-DM2",
    "place": "태안",
    "gai": [
     "korea",
     "other"
    ],
    "specs": [
     "36홀",
     "그린피 포함",
     "카트·캐디",
     "2인·4인 라운딩",
     "전용 차량"
    ]
   },
   {
    "code": "MTA-GF-DM3",
    "place": "여수·남해",
    "gai": [
     "korea",
     "yeosu"
    ],
    "specs": [
     "36홀",
     "그린피 포함",
     "카트·캐디",
     "2인·4인 라운딩",
     "전용 차량"
    ]
   }
  ],
  "overseas": [
   {
    "code": "MTA-GF-HAK4",
    "place": "해구",
    "gai": [
     "china",
     ""
    ],
    "specs": [
     "해남항공 직항",
     "미션힐스·삼공리",
     "36홀",
     "그린피 포함",
     "카트·캐디"
    ]
   },
   {
    "code": "MTA-GF-BKK5",
    "place": "방콕·파타야",
    "gai": [
     "thailand",
     "thailand"
    ],
    "specs": [
     "54홀",
     "그린피 포함",
     "카트·캐디",
     "2인 라운딩",
     "4성 호텔"
    ]
   },
   {
    "code": "MTA-GF-SGN5",
    "place": "호치민",
    "gai": [
     "vietnam",
     "other"
    ],
    "specs": [
     "54홀",
     "그린피 포함",
     "카트·캐디",
     "2인 라운딩",
     "4성 호텔"
    ]
   },
   {
    "code": "MTA-GF-DAD5",
    "place": "다낭",
    "gai": [
     "vietnam",
     "danang"
    ],
    "specs": [
     "36홀",
     "그린피 포함",
     "카트·캐디",
     "리조트 숙박",
     "왕복 항공"
    ]
   },
   {
    "code": "MTA-GF16",
    "place": "가고시마",
    "gai": [
     "japan",
     ""
    ],
    "specs": [
     "온천 골프",
     "36홀",
     "그린피 포함",
     "4성 호텔",
     "왕복 항공"
    ]
   },
   {
    "code": "MTA-GF-KYS4",
    "place": "규슈",
    "gai": [
     "japan",
     ""
    ],
    "specs": [
     "온천 골프",
     "36홀",
     "그린피 포함",
     "카트·캐디",
     "왕복 항공"
    ]
   },
   {
    "code": "MTA-GF-XMN4",
    "place": "하문",
    "gai": [
     "china",
     ""
    ],
    "specs": [
     "54홀",
     "그린피 포함",
     "카트·캐디",
     "4성 호텔",
     "왕복 항공"
    ]
   },
   {
    "code": "MTA-OB-GUM4",
    "place": "괌",
    "gai": [
     "oceania",
     ""
    ],
    "specs": [
     "가족·골프",
     "리조트 숙박",
     "골프 옵션",
     "왕복 항공",
     "공항 픽업"
    ]
   },
   {
    "code": "MTA-WD-ATC7",
    "place": "오스트리아·체코",
    "gai": [
     "europe",
     ""
    ],
    "specs": [
     "골프+관광",
     "5박 7일",
     "18홀 라운드"
    ]
   },
   {
    "code": "MTA-WD-ALG5",
    "place": "알마티",
    "gai": [
     "russia_ca",
     ""
    ],
    "specs": [
     "골프",
     "3박 5일",
     "18홀 라운드"
    ]
   },
   {
    "code": "MTA-WD-UZB6",
    "place": "우즈베키스탄",
    "gai": [
     "russia_ca",
     ""
    ],
    "specs": [
     "골프",
     "5박 6일",
     "18홀 라운드"
    ]
   }
  ]
 },
 "parkgolf": {
  "domestic": [
   {
    "code": "MTA-PG-HCH1",
    "place": "화천",
    "gai": [
     "korea",
     "gangwon"
    ],
    "specs": [
     "파크골프",
     "1박 2일",
     "동호회",
     "시니어",
     "식사 포함"
    ]
   },
   {
    "code": "MTA-PG-YY1",
    "place": "양양",
    "gai": [
     "korea",
     "gangwon"
    ],
    "specs": [
     "파크골프",
     "당일",
     "동호회",
     "시니어",
     "차량 포함"
    ]
   },
   {
    "code": "MTA-PG-MY2",
    "place": "밀양·창녕",
    "gai": [
     "korea",
     "other"
    ],
    "specs": [
     "파크골프",
     "1박 2일",
     "동호회",
     "시니어",
     "차량 포함"
    ]
   },
   {
    "code": "MTA-PG-JJ2",
    "place": "제주",
    "gai": [
     "korea",
     "jeju"
    ],
    "specs": [
     "파크골프",
     "2박 3일",
     "리조트",
     "시니어",
     "동호회"
    ]
   },
   {
    "code": "MTA-PG-GJ1",
    "place": "경주",
    "gai": [
     "korea",
     "gyeongju"
    ],
    "specs": [
     "파크골프",
     "1박 2일",
     "동호회",
     "시니어",
     "식사 포함"
    ]
   }
  ],
  "overseas": [
   {
    "code": "MTA-PG-HKD4",
    "place": "홋카이도",
    "gai": [
     "japan",
     ""
    ],
    "specs": [
     "파크골프",
     "3박 4일",
     "온천",
     "동호회",
     "시니어"
    ]
   },
   {
    "code": "MTA-PG-KYS4",
    "place": "규슈",
    "gai": [
     "japan",
     ""
    ],
    "specs": [
     "파크골프",
     "3박 4일",
     "온천",
     "동호회",
     "시니어"
    ]
   },
   {
    "code": "MTA-PG-OKA4",
    "place": "오키나와",
    "gai": [
     "japan",
     ""
    ],
    "specs": [
     "파크골프",
     "3박 4일",
     "온천",
     "리조트",
     "시니어"
    ]
   },
   {
    "code": "MTA-PG-TW4",
    "place": "대만",
    "gai": [
     "taiwan",
     ""
    ],
    "specs": [
     "파크골프",
     "4박 5일",
     "동호회",
     "시니어",
     "차량 포함"
    ]
   },
   {
    "code": "MTA-PG-TH5",
    "place": "태국",
    "gai": [
     "thailand",
     "thailand"
    ],
    "specs": [
     "파크골프",
     "4박 5일",
     "리조트",
     "동호회",
     "시니어"
    ]
   }
  ]
 }
};

/* ---- 신규 해외 골프 6종 ---- */
window.MM_GF = [
 {
  "code": "MTA-GF-HAK4",
  "ko": "[해남항공 3박4일] 하이커우 골프 — 미션힐스·삼공리 36홀",
  "en": "[Hainan Airlines 4D3N] Haikou Golf — Mission Hills & Sangongli, 36 holes",
  "zh": "【海南航空·4天3晚】海口高尔夫 — 观澜湖·三公里 36洞",
  "ja": "【海南航空・3泊4日】ハイコウゴルフ — ミッションヒルズ・三公里 36ホール",
  "region": "china",
  "subregion": "haikou",
  "theme": "golf",
  "style": [
   "golf"
  ],
  "days": 4,
  "nights": 3,
  "price": 1090000,
  "photo": "images/golf-haikou.webp",
  "badge": "해남항공 직항",
  "min": 2,
  "priv": true,
  "three": false,
  "sum": "인천에서 해남항공 밤 비행기로 떠나 하이커우에서 36홀을 도는 3박 4일 골프입니다. 미션힐스(관란호) 블랙스톤 코스와 삼공리 CC를 18홀씩 돌고, 해변 리조트에서 쉬며 공항 미팅·샌딩과 전용 차량을 함께 제공합니다.",
  "sumEn": "A night flight with Hainan Airlines from Incheon takes you to Haikou for 36 holes in four days — 18 holes on the Mission Hills (Guanlan Lake) Blackstone course and 18 at Sangongli CC — with a seaside resort stay, airport meet-and-greet and a private car.",
  "it": [
   "1일차 인천 → 하이커우 — 19:00 인천 제2여객터미널 집결 · 21:20 해남항공 HU450 출발 · 01:00(+1) 하이커우 메이란공항 도착 · 미팅 후 리조트 이동 · 휴식",
   "2일차 미션힐스 18홀 — 리조트 조식 · 미션힐스 블랙스톤 코스 18홀(카트·캐디) · 클럽하우스 중식 · 오후 리조트 휴식 · 1박",
   "3일차 삼공리 18홀 — 리조트 조식 · 삼공리 CC 18홀(카트·캐디) · 중식 · 오후 자유시간 · 1박",
   "4일차 하이커우 → 인천 — 리조트 조식 · 11:30 체크아웃 · 12:00 공항 샌딩 · 15:15 해남항공 HU449 출발 · 20:15 인천 도착"
  ],
  "itEn": [
   "Day 1 Incheon → Haikou — 19:00 meet at Incheon Terminal 2 · 21:20 Hainan Airlines HU450 departs · 01:00 (+1) land at Haikou Meilan · meet and transfer to the resort · rest",
   "Day 2 Mission Hills 18 holes — resort breakfast · 18 holes on the Mission Hills Blackstone course with cart and caddie · lunch at the clubhouse · afternoon at leisure · night at the resort",
   "Day 3 Sangongli 18 holes — resort breakfast · 18 holes at Sangongli CC with cart and caddie · lunch · free afternoon · night at the resort",
   "Day 4 Haikou → Incheon — resort breakfast · 11:30 check-out · 12:00 airport transfer · 15:15 Hainan Airlines HU449 departs · 20:15 arrive Incheon"
  ],
  "inc": [
   "왕복 항공료(해남항공 HU450/HU449 · 유류할증료·공항세 포함)",
   "리조트 3박(2인 1실 · 조식)",
   "그린피 36홀 · 카트 · 캐디",
   "공항↔호텔 미팅·샌딩 전용차량",
   "여행자보험(국내 원 보험 기준)"
  ],
  "incEn": [
   "Return air fare on Hainan Airlines HU450/HU449, fuel surcharge and airport tax",
   "3 nights at the resort, twin sharing with breakfast",
   "36 holes green fee, cart and caddie",
   "Airport–hotel meet-and-greet and private transfer",
   "Travel insurance (Korean policy basis)"
  ],
  "exc": [
   "클럽하우스 식사 · 개인 경비",
   "1인실 사용 시 싱글차지",
   "캐디·기사 팁"
  ],
  "excEn": [
   "Clubhouse meals and personal expenses",
   "Single-room supplement",
   "Caddie and driver tips"
  ],
  "tags": [
   "#해남항공",
   "#하이커우",
   "#미션힐스",
   "#삼공리",
   "#골프"
  ],
  "dep": {
   "ko": "매주 화·금 출발 (해남항공 동계 스케줄 기준) · 최소 2명",
   "en": "Every Tue & Fri (Hainan Airlines winter schedule) · min. 2 travellers"
  },
  "city": {
   "ko": "하이커우",
   "en": "Haikou"
  },
  "meet": [
   {
    "t": "21:20",
    "ko": "인천공항 제2여객터미널 · 해남항공 출발",
    "en": "Incheon Terminal 2 · Hainan Airlines departure"
   },
   {
    "t": "01:00",
    "ko": "하이커우 메이란공항 도착 · 미팅",
    "en": "Arrive Haikou Meilan · meet and greet"
   }
  ],
  "tz": "Asia/Shanghai",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "airportPickup",
   "car"
  ]
 },
 {
  "code": "MTA-GF-BKK5",
  "ko": "[태국] 방콕·파타야 골프 3박 5일 — 3색 54홀",
  "en": "[Thailand] Bangkok & Pattaya Golf 5D3N — 54 holes, 3 courses",
  "zh": "【泰国】曼谷·芭堤雅高尔夫 5天3晚 — 3球场 54洞",
  "ja": "【タイ】バンコク・パタヤ ゴルフ 3泊5日 — 3コース54ホール",
  "region": "thailand",
  "subregion": "thailand",
  "theme": "golf",
  "style": [
   "golf"
  ],
  "days": 5,
  "nights": 3,
  "price": 1180000,
  "photo": "images/golf-bangkok.webp",
  "badge": "골프",
  "min": 2,
  "priv": true,
  "three": false,
  "sum": "방콕에서 18홀, 파타야로 옮겨 36홀 — 열대 리조트 코스 3색을 54홀로 도는 3박 5일입니다. 2인 1조 캐디와 카트, 4성급 호텔·리조트 3박, 공항 픽업과 전용 차량을 포함합니다.",
  "sumEn": "18 holes in Bangkok and 36 in Pattaya — 54 holes across three tropical resort courses in five days, with caddie per two players, cart, three nights in 4-star hotels and resorts, airport pickup and a private car.",
  "it": [
   "1일차 인천 → 방콕 — 인천 출발 · 방콕 수완나품 공항 도착 · 전용 차량으로 호텔 이동 · 체크인",
   "2일차 방콕 18홀 — 호텔 조식 · 방콕 근교 명문 코스 18홀(카트·캐디) · 클럽하우스 중식 · 호텔 1박",
   "3일차 방콕 → 파타야 — 호텔 조식 · 파타야로 이동(약 2시간) · 파타야 코스 18홀 · 리조트 체크인 · 1박",
   "4일차 파타야 18홀 — 리조트 조식 · 파타야 해변 코스 18홀(카트·캐디) · 오후 리조트 휴식 · 1박",
   "5일차 파타야 → 방콕 → 인천 — 리조트 조식 · 방콕으로 이동 · 공항 샌딩 · 인천 귀국"
  ],
  "itEn": [
   "Day 1 Incheon → Bangkok — depart Incheon · arrive Suvarnabhumi · private transfer to the hotel · check-in",
   "Day 2 Bangkok 18 holes — hotel breakfast · 18 holes on a championship course near Bangkok with cart and caddie · clubhouse lunch · hotel night",
   "Day 3 Bangkok → Pattaya — hotel breakfast · drive to Pattaya (about 2 h) · 18 holes on a Pattaya course · resort check-in · night",
   "Day 4 Pattaya 18 holes — resort breakfast · 18 holes on a beachside course with cart and caddie · afternoon at the resort · night",
   "Day 5 Pattaya → Bangkok → Incheon — resort breakfast · drive back to Bangkok · airport transfer · fly home"
  ],
  "inc": [
   "왕복 항공료",
   "4성급 호텔·리조트 3박(2인 1실 · 조식)",
   "그린피 54홀 · 카트 · 2인 1조 캐디",
   "공항 픽업·샌딩 및 전용 차량",
   "현지 매니저"
  ],
  "incEn": [
   "Return flights",
   "3 nights in 4-star hotels and resorts, twin sharing with breakfast",
   "54 holes green fee, cart and caddie per two players",
   "Airport pickup, transfer and private vehicle",
   "Local coordinator"
  ],
  "exc": [
   "식사(일정 외) · 개인 경비",
   "1인실 사용 시 싱글차지",
   "캐디·기사 팁"
  ],
  "excEn": [
   "Meals not listed and personal expenses",
   "Single-room supplement",
   "Caddie and driver tips"
  ],
  "tags": [
   "#방콕",
   "#파타야",
   "#54홀",
   "#골프"
  ],
  "dep": {
   "ko": "매일 출발 · 최소 2명",
   "en": "Daily · min. 2 travellers"
  },
  "city": {
   "ko": "방콕·파타야",
   "en": "Bangkok · Pattaya"
  },
  "tz": "Asia/Bangkok",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "airportPickup",
   "car",
   "desk"
  ]
 },
 {
  "code": "MTA-GF-SGN5",
  "ko": "[베트남] 호치민 골프 3박 5일 — 3색 54홀",
  "en": "[Vietnam] Ho Chi Minh City Golf 5D3N — 54 holes, 3 courses",
  "zh": "【越南】胡志明高尔夫 5天3晚 — 3球场 54洞",
  "ja": "【ベトナム】ホーチミン ゴルフ 3泊5日 — 3コース54ホール",
  "region": "vietnam",
  "theme": "golf",
  "style": [
   "golf"
  ],
  "days": 5,
  "nights": 3,
  "price": 1090000,
  "photo": "images/golf-sgn.webp",
  "badge": "골프",
  "min": 2,
  "priv": true,
  "three": false,
  "sum": "호치민 근교의 연못 코스와 리조트 코스를 3색 54홀로 도는 3박 5일입니다. 시내 4성급 호텔에서 묵고 전용 차량과 2인 1조 캐디, 카트를 포함합니다.",
  "sumEn": "54 holes across three courses around Ho Chi Minh City in five days — lakeside and resort layouts, a 4-star city hotel for three nights, a private car and caddie per two players.",
  "it": [
   "1일차 인천 → 호치민 — 인천 출발 · 땀선녓 공항 도착 · 전용 차량으로 시내 호텔 이동 · 체크인",
   "2일차 호치민 18홀 — 호텔 조식 · 근교 연못 코스 18홀(카트·캐디) · 클럽하우스 중식 · 호텔 1박",
   "3일차 호치민 18홀 — 호텔 조식 · 리조트 코스 18홀 · 중식 · 호텔 1박",
   "4일차 호치민 18홀 + 시내 — 호텔 조식 · 18홀 라운드 · 오후 호치민 시내 자유시간 · 호텔 1박",
   "5일차 호치민 → 인천 — 호텔 조식 · 공항 샌딩 · 인천 귀국"
  ],
  "itEn": [
   "Day 1 Incheon → Ho Chi Minh City — depart Incheon · arrive Tan Son Nhat · private transfer to the city hotel · check-in",
   "Day 2 Ho Chi Minh City 18 holes — hotel breakfast · 18 holes on a lakeside course nearby with cart and caddie · clubhouse lunch · hotel night",
   "Day 3 Ho Chi Minh City 18 holes — hotel breakfast · 18 holes on a resort course · lunch · hotel night",
   "Day 4 Ho Chi Minh City 18 holes and the city — hotel breakfast · 18-hole round · free afternoon in the city · hotel night",
   "Day 5 Ho Chi Minh City → Incheon — hotel breakfast · airport transfer · fly home"
  ],
  "inc": [
   "왕복 항공료",
   "시내 4성급 호텔 3박(2인 1실 · 조식)",
   "그린피 54홀 · 카트 · 2인 1조 캐디",
   "공항 픽업·샌딩 및 전용 차량",
   "현지 매니저"
  ],
  "incEn": [
   "Return flights",
   "3 nights at a 4-star city hotel, twin sharing with breakfast",
   "54 holes green fee, cart and caddie per two players",
   "Airport pickup, transfer and private vehicle",
   "Local coordinator"
  ],
  "exc": [
   "식사(일정 외) · 개인 경비",
   "1인실 사용 시 싱글차지",
   "캐디·기사 팁"
  ],
  "excEn": [
   "Meals not listed and personal expenses",
   "Single-room supplement",
   "Caddie and driver tips"
  ],
  "tags": [
   "#호치민",
   "#54홀",
   "#골프"
  ],
  "dep": {
   "ko": "매일 출발 · 최소 2명",
   "en": "Daily · min. 2 travellers"
  },
  "city": {
   "ko": "호치민",
   "en": "Ho Chi Minh City"
  },
  "tz": "Asia/Ho_Chi_Minh",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "airportPickup",
   "car",
   "desk"
  ]
 },
 {
  "code": "MTA-GF-DAD5",
  "ko": "[베트남] 다낭·호이안 골프 3박 5일 — 36홀 + 리조트",
  "en": "[Vietnam] Da Nang & Hoi An Golf 5D3N — 36 holes with resort stay",
  "zh": "【越南】岘港·会安高尔夫 5天3晚 — 36洞+度假村",
  "ja": "【ベトナム】ダナン・ホイアン ゴルフ 3泊5日 — 36ホール＋リゾート",
  "region": "vietnam",
  "subregion": "danang",
  "theme": "golf",
  "style": [
   "golf"
  ],
  "days": 5,
  "nights": 3,
  "price": 1190000,
  "photo": "images/golf-vietnam.webp",
  "badge": "골프",
  "min": 2,
  "priv": true,
  "three": false,
  "sum": "다낭 해변과 마블마운틴을 끼고 도는 해안 코스에서 36홀, 호이안 올드타운 관광과 리조트 3박을 묶은 3박 5일입니다.",
  "sumEn": "36 holes on coastal courses beside Da Nang beach and the Marble Mountains, with sightseeing in Hoi An old town and three nights at a resort.",
  "it": [
   "1일차 인천 → 다낭 — 인천 출발 · 다낭 국제공항 도착 · 리조트 이동 · 체크인",
   "2일차 다낭 18홀 — 리조트 조식 · 해안 코스 18홀(카트·캐디) · 클럽하우스 중식 · 리조트 1박",
   "3일차 호이안 — 리조트 조식 · 호이안 올드타운 관광 · 안방 해변 자유시간 · 리조트 1박",
   "4일차 다낭 18홀 — 리조트 조식 · 마블마운틴 뷰 코스 18홀 · 오후 리조트 휴식 · 1박",
   "5일차 다낭 → 인천 — 리조트 조식 · 공항 샌딩 · 인천 귀국"
  ],
  "itEn": [
   "Day 1 Incheon → Da Nang — depart Incheon · arrive Da Nang International · transfer to the resort · check-in",
   "Day 2 Da Nang 18 holes — resort breakfast · 18 holes on a coastal course with cart and caddie · clubhouse lunch · resort night",
   "Day 3 Hoi An — resort breakfast · Hoi An old town tour · free time at An Bang beach · resort night",
   "Day 4 Da Nang 18 holes — resort breakfast · 18 holes on a course with Marble Mountains views · afternoon at leisure · night",
   "Day 5 Da Nang → Incheon — resort breakfast · airport transfer · fly home"
  ],
  "inc": [
   "왕복 항공료",
   "리조트 3박(2인 1실 · 조식)",
   "그린피 36홀 · 카트 · 캐디",
   "공항 픽업·샌딩 및 전용 차량",
   "호이안 관광 차량"
  ],
  "incEn": [
   "Return flights",
   "3 nights at the resort, twin sharing with breakfast",
   "36 holes green fee, cart and caddie",
   "Airport pickup, transfer and private vehicle",
   "Hoi An sightseeing transfer"
  ],
  "exc": [
   "식사(일정 외) · 개인 경비",
   "1인실 사용 시 싱글차지",
   "캐디·기사 팁"
  ],
  "excEn": [
   "Meals not listed and personal expenses",
   "Single-room supplement",
   "Caddie and driver tips"
  ],
  "tags": [
   "#다낭",
   "#호이안",
   "#36홀",
   "#골프"
  ],
  "dep": {
   "ko": "매일 출발 · 최소 2명",
   "en": "Daily · min. 2 travellers"
  },
  "city": {
   "ko": "다낭·호이안",
   "en": "Da Nang · Hoi An"
  },
  "tz": "Asia/Ho_Chi_Minh",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "airportPickup",
   "car",
   "desk"
  ]
 },
 {
  "code": "MTA-GF-KYS4",
  "ko": "[일본 규슈] 벳푸·유후인 온천 골프 3박 4일 — 36홀",
  "en": "[Japan Kyushu] Beppu & Yufuin Onsen Golf 4D3N — 36 holes",
  "zh": "【日本九州】别府·由布院温泉高尔夫 4天3晚 — 36洞",
  "ja": "【日本・九州】別府・由布院 温泉ゴルフ 3泊4日 — 36ホール",
  "region": "japan",
  "subregion": "kyushu",
  "theme": "golf",
  "style": [
   "golf"
  ],
  "days": 4,
  "nights": 3,
  "price": 1490000,
  "photo": "images/outbound-kyushu.webp",
  "badge": "온천 골프",
  "min": 2,
  "priv": true,
  "three": false,
  "sum": "벳푸 온천 료칸에서 2박, 유후인에서 1박하며 규슈의 온천 골프 코스를 36홀 도는 3박 4일입니다. 온천과 가이세키 식사, 전용 차량, 왕복 항공을 포함합니다.",
  "sumEn": "Two nights at a Beppu onsen ryokan and one in Yufuin, with 36 holes on Kyushu hot-spring golf courses. Onsen, kaiseki dinners, a private car and return flights included.",
  "it": [
   "1일차 인천 → 후쿠오카 → 벳푸 — 인천 출발 · 후쿠오카 공항 도착 · 전용 차량으로 벳푸 이동 · 료칸 체크인 · 온천",
   "2일차 벳푸 18홀 — 료칸 조식 · 벳푸 근교 온천 골프 코스 18홀(카트·캐디) · 클럽하우스 중식 · 온천 · 가이세키 석식 · 1박",
   "3일차 유후인 18홀 — 료칸 조식 · 유후인으로 이동 · 유후인 골프 코스 18홀 · 유후인 료칸 체크인 · 온천 · 1박",
   "4일차 유후인 → 후쿠오카 → 인천 — 료칸 조식 · 유후인 긴린호 산책 · 후쿠오카 공항 샌딩 · 인천 귀국"
  ],
  "itEn": [
   "Day 1 Incheon → Fukuoka → Beppu — depart Incheon · arrive Fukuoka · private car to Beppu · ryokan check-in · onsen",
   "Day 2 Beppu 18 holes — ryokan breakfast · 18 holes on a hot-spring golf course near Beppu with cart and caddie · clubhouse lunch · onsen · kaiseki dinner · night",
   "Day 3 Yufuin 18 holes — ryokan breakfast · drive to Yufuin · 18 holes on a Yufuin course · ryokan check-in · onsen · night",
   "Day 4 Yufuin → Fukuoka → Incheon — ryokan breakfast · walk by Lake Kinrin · transfer to Fukuoka airport · fly home"
  ],
  "inc": [
   "왕복 항공료",
   "온천 료칸 3박(2인 1실 · 조식·가이세키 석식)",
   "그린피 36홀 · 카트 · 캐디",
   "공항·골프장 전용 차량",
   "여행자보험(국내 원 보험 기준)"
  ],
  "incEn": [
   "Return flights",
   "3 nights at onsen ryokan, twin sharing with breakfast and kaiseki dinner",
   "36 holes green fee, cart and caddie",
   "Private car for airport and golf courses",
   "Travel insurance (Korean policy basis)"
  ],
  "exc": [
   "점심 식사 · 개인 경비",
   "1인실 사용 시 싱글차지",
   "온천세 · 캐디 팁"
  ],
  "excEn": [
   "Lunches and personal expenses",
   "Single-room supplement",
   "Onsen tax and caddie tips"
  ],
  "tags": [
   "#규슈",
   "#벳푸",
   "#유후인",
   "#온천",
   "#골프"
  ],
  "dep": {
   "ko": "매주 화·금 출발 · 최소 2명",
   "en": "Every Tue & Fri · min. 2 travellers"
  },
  "city": {
   "ko": "벳푸·유후인",
   "en": "Beppu · Yufuin"
  },
  "tz": "Asia/Tokyo",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "airportPickup",
   "car"
  ]
 },
 {
  "code": "MTA-GF-XMN4",
  "ko": "[중국] 하문 골프 3박 4일 — 3색 54홀",
  "en": "[China] Xiamen Golf 4D3N — 54 holes, 3 courses",
  "zh": "【中国】厦门高尔夫 4天3晚 — 3球场 54洞",
  "ja": "【中国】アモイ ゴルフ 3泊4日 — 3コース54ホール",
  "region": "china",
  "theme": "golf",
  "style": [
   "golf"
  ],
  "days": 4,
  "nights": 3,
  "price": 990000,
  "photo": "images/golf-xiamen.webp",
  "badge": "골프",
  "min": 2,
  "priv": true,
  "three": false,
  "sum": "바다를 따라 이어지는 하문의 해안 코스를 3색 54홀로 도는 3박 4일입니다. 4성급 호텔 3박과 공항 픽업, 전용 차량, 카트·캐디를 포함합니다.",
  "sumEn": "54 holes across three seaside courses in Xiamen in four days, with three nights in a 4-star hotel, airport pickup, a private car, cart and caddie.",
  "it": [
   "1일차 인천 → 하문 — 인천 출발 · 하문 고기 국제공항 도착 · 호텔 이동 · 체크인",
   "2일차 하문 18홀 — 호텔 조식 · 해안 코스 18홀(카트·캐디) · 클럽하우스 중식 · 호텔 1박",
   "3일차 하문 18홀 — 호텔 조식 · 시내 근교 코스 18홀 · 오후 구랑위 자유 관광 · 호텔 1박",
   "4일차 하문 18홀 → 인천 — 호텔 조식 · 오전 18홀 라운드 · 중식 후 공항 샌딩 · 인천 귀국"
  ],
  "itEn": [
   "Day 1 Incheon → Xiamen — depart Incheon · arrive Xiamen Gaoqi International · transfer to the hotel · check-in",
   "Day 2 Xiamen 18 holes — hotel breakfast · 18 holes on a seaside course with cart and caddie · clubhouse lunch · hotel night",
   "Day 3 Xiamen 18 holes — hotel breakfast · 18 holes on a course near the city · free afternoon on Gulangyu · hotel night",
   "Day 4 Xiamen 18 holes → Incheon — hotel breakfast · morning 18-hole round · lunch and airport transfer · fly home"
  ],
  "inc": [
   "왕복 항공료",
   "4성급 호텔 3박(2인 1실 · 조식)",
   "그린피 54홀 · 카트 · 캐디",
   "공항 픽업·샌딩 및 전용 차량",
   "여행자보험(국내 원 보험 기준)"
  ],
  "incEn": [
   "Return flights",
   "3 nights at a 4-star hotel, twin sharing with breakfast",
   "54 holes green fee, cart and caddie",
   "Airport pickup, transfer and private vehicle",
   "Travel insurance (Korean policy basis)"
  ],
  "exc": [
   "식사(일정 외) · 개인 경비",
   "1인실 사용 시 싱글차지",
   "캐디·기사 팁"
  ],
  "excEn": [
   "Meals not listed and personal expenses",
   "Single-room supplement",
   "Caddie and driver tips"
  ],
  "tags": [
   "#하문",
   "#54홀",
   "#골프"
  ],
  "dep": {
   "ko": "매주 월·목 출발 · 최소 2명",
   "en": "Every Mon & Thu · min. 2 travellers"
  },
  "city": {
   "ko": "하문",
   "en": "Xiamen"
  },
  "tz": "Asia/Shanghai",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "airportPickup",
   "car"
  ]
 }
];

/* ---- 🏌️ 파크골프 데모 라인업 10종 ---- */
window.MM_PG = [
 {
  "code": "MTA-PG-HCH1",
  "ko": "[강원] 화천 산천어 파크골프장 1박 2일",
  "en": "[Gangwon] Hwacheon Sancheoneo Park Golf 2D1N",
  "zh": "【江原】华川山鳟鱼公园高尔夫 2天1晚",
  "ja": "【江原】華川サンソンオ パークゴルフ 1泊2日",
  "region": "korea",
  "theme": "parkgolf",
  "demo": true,
  "style": [
   "senior",
   "group"
  ],
  "days": 2,
  "nights": 1,
  "price": 189000,
  "photo": "images/golf-parkgolf-kr.webp",
  "badge": "파크골프 데모",
  "min": 8,
  "priv": false,
  "three": false,
  "sum": "북한강 자락의 화천 산천어 파크골프장에서 하루 반나절을 뛰고, 인근 숙소에서 쉬는 1박 2일 동호회·시니어 맞춤 코스입니다. (예시 라인업 — 실제 코스·요금은 담당자가 맞춰 드립니다.)",
  "sumEn": "A day and a half of park golf at Hwacheon Sancheoneo Park Golf beside the Bukhan River, with an overnight stay nearby — a 2D1N course for clubs and seniors. (Sample lineup — our team tailors real courses and rates.)",
  "it": [
   "1일차 서울 출발 → 화천 — 오전 파크골프 라운드 · 현지식 점심 · 오후 자유 라운드 · 숙소 체크인 · 석식",
   "2일차 화천 → 서울 — 조식 · 오전 파크골프 · 화천 산천어 시장 산책 · 서울 귀경"
  ],
  "itEn": [
   "Day 1 Seoul → Hwacheon — morning park golf round · local lunch · free afternoon round · check-in · dinner",
   "Day 2 Hwacheon → Seoul — breakfast · morning park golf · walk through Hwacheon Sancheoneo market · return to Seoul"
  ],
  "inc": [
   "왕복 전용 차량",
   "숙소 1박(조식)",
   "파크골프 그린피 2일",
   "점심·저녁 식사 2회",
   "동호회 진행 도우미"
  ],
  "incEn": [
   "Return private vehicle",
   "1 night accommodation with breakfast",
   "2 days park golf green fee",
   "2 lunches and 1 dinner",
   "Group coordinator"
  ],
  "exc": [
   "개인 경비",
   "여행자 보험"
  ],
  "excEn": [
   "Personal expenses",
   "Travel insurance"
  ],
  "tags": [
   "#화천",
   "#파크골프",
   "#1박 2일",
   "#동호회",
   "#시니어"
  ],
  "dep": {
   "ko": "매일 출발 · 최소 8명 (동호회·단체 환영)",
   "en": "Daily · min. 8 people (clubs welcome)"
  },
  "city": {
   "ko": "화천",
   "en": "Hwacheon"
  }
 },
 {
  "code": "MTA-PG-YY1",
  "ko": "[강원] 양양 남대천 파크골프 당일",
  "en": "[Gangwon] Yangyang Namdaecheon Park Golf Day Trip",
  "zh": "【江原】襄阳南大川公园高尔夫 一日游",
  "ja": "【江原】襄陽 南大川パークゴルフ 日帰り",
  "region": "korea",
  "theme": "parkgolf",
  "demo": true,
  "style": [
   "senior",
   "group"
  ],
  "days": 1,
  "nights": 0,
  "price": 89000,
  "photo": "images/golf-parkgolf-kr2.webp",
  "badge": "파크골프 데모",
  "min": 8,
  "priv": false,
  "three": false,
  "sum": "남대천 강변을 따라 길게 이어진 양양 파크골프장에서 하루를 보내는 당일 코스입니다. 차량과 점심, 그린피를 한 번에. (예시 라인업)",
  "sumEn": "A day trip to Yangyang Namdaecheon Park Golf stretching along the river — vehicle, lunch and green fee in one. (Sample lineup)",
  "it": [
   "오전 서울 출발 → 양양 — 남대천 파크골프장 오전 라운드",
   "현지식 점심 · 오후 자유 라운드",
   "양양 시장 산책 후 서울 귀경"
  ],
  "itEn": [
   "Morning: depart Seoul → Yangyang — morning round at Namdaecheon Park Golf",
   "Local lunch · free afternoon round",
   "Walk through Yangyang market, then return to Seoul"
  ],
  "inc": [
   "왕복 전용 차량",
   "파크골프 그린피",
   "현지식 점심 1회",
   "동호회 진행 도우미"
  ],
  "incEn": [
   "Return private vehicle",
   "Park golf green fee",
   "1 local lunch",
   "Group coordinator"
  ],
  "exc": [
   "개인 경비",
   "여행자 보험"
  ],
  "excEn": [
   "Personal expenses",
   "Travel insurance"
  ],
  "tags": [
   "#양양",
   "#파크골프",
   "#당일",
   "#동호회",
   "#시니어"
  ],
  "dep": {
   "ko": "매일 출발 · 최소 8명",
   "en": "Daily · min. 8 people"
  },
  "city": {
   "ko": "양양",
   "en": "Yangyang"
  }
 },
 {
  "code": "MTA-PG-MY2",
  "ko": "[경남] 밀양·창녕 파크골프 1박 2일",
  "en": "[Gyeongnam] Miryang & Changnyeong Park Golf 2D1N",
  "zh": "【庆南】密阳·昌宁公园高尔夫 2天1晚",
  "ja": "【慶南】密陽・昌寧 パークゴルフ 1泊2日",
  "region": "korea",
  "theme": "parkgolf",
  "demo": true,
  "style": [
   "senior",
   "group"
  ],
  "days": 2,
  "nights": 1,
  "price": 199000,
  "photo": "images/golf-parkgolf-kr3.webp",
  "badge": "파크골프 데모",
  "min": 8,
  "priv": false,
  "three": false,
  "sum": "밀양과 창녕의 강변·산자락 파크골프장을 잇는 1박 2일 코스입니다. 우포늪 산책과 지역 맛집을 함께 둡니다. (예시 라인업)",
  "sumEn": "A 2D1N route linking the riverside and mountain-foot park golf courses of Miryang and Changnyeong, with a Upo Wetland walk and local food. (Sample lineup)",
  "it": [
   "1일차 서울 → 밀양 — 오전 파크골프 라운드 · 현지식 점심 · 오후 라운드 · 숙소 체크인 · 석식",
   "2일차 창녕 → 서울 — 조식 · 창녕 우포늪 산책 · 오전 파크골프 · 서울 귀경"
  ],
  "itEn": [
   "Day 1 Seoul → Miryang — morning park golf round · local lunch · afternoon round · check-in · dinner",
   "Day 2 Changnyeong → Seoul — breakfast · walk around Upo Wetland · morning park golf · return to Seoul"
  ],
  "inc": [
   "왕복 전용 차량",
   "숙소 1박(조식)",
   "파크골프 그린피 2일",
   "점심·저녁 식사 2회",
   "동호회 진행 도우미"
  ],
  "incEn": [
   "Return private vehicle",
   "1 night accommodation with breakfast",
   "2 days park golf green fee",
   "2 lunches and 1 dinner",
   "Group coordinator"
  ],
  "exc": [
   "개인 경비",
   "여행자 보험"
  ],
  "excEn": [
   "Personal expenses",
   "Travel insurance"
  ],
  "tags": [
   "#밀양",
   "#창녕",
   "#파크골프",
   "#1박 2일",
   "#동호회"
  ],
  "dep": {
   "ko": "매일 출발 · 최소 8명",
   "en": "Daily · min. 8 people"
  },
  "city": {
   "ko": "밀양·창녕",
   "en": "Miryang · Changnyeong"
  }
 },
 {
  "code": "MTA-PG-JJ2",
  "ko": "[제주] 제주 파크골프 2박 3일",
  "en": "[Jeju] Jeju Park Golf 3D2N",
  "zh": "【济州】济州公园高尔夫 3天2晚",
  "ja": "【済州】済州パークゴルフ 2泊3日",
  "region": "jeju",
  "theme": "parkgolf",
  "demo": true,
  "style": [
   "senior",
   "group"
  ],
  "days": 3,
  "nights": 2,
  "price": 359000,
  "photo": "images/dom-jeju-signature.webp",
  "badge": "파크골프 데모",
  "min": 8,
  "priv": false,
  "three": false,
  "sum": "제주 곳곳의 파크골프장을 3일 동안 여유롭게 도는 2박 3일 일정입니다. 왕복 항공과 리조트 2박, 전용 차량을 포함합니다. (예시 라인업)",
  "sumEn": "Three unhurried days across Jeju’s park golf courses with return flights, two nights at a resort and a private vehicle. (Sample lineup)",
  "it": [
   "1일차 인천·김포 → 제주 — 제주 도착 · 파크골프 라운드 · 리조트 체크인",
   "2일차 제주 — 조식 · 오전 파크골프 · 오후 서귀포 바다 산책 · 리조트 1박",
   "3일차 제주 → 인천·김포 — 조식 · 오전 파크골프 · 동문시장 산책 · 공항 이동"
  ],
  "itEn": [
   "Day 1 Incheon/Gimpo → Jeju — arrive Jeju · park golf round · resort check-in",
   "Day 2 Jeju — breakfast · morning park golf · afternoon walk by the Seogwipo sea · resort night",
   "Day 3 Jeju → Incheon/Gimpo — breakfast · morning park golf · stroll through Dongmun market · airport transfer"
  ],
  "inc": [
   "왕복 항공",
   "리조트 2박(조식)",
   "파크골프 그린피 3일",
   "전용 차량",
   "동호회 진행 도우미"
  ],
  "incEn": [
   "Return flights",
   "2 nights at the resort with breakfast",
   "3 days park golf green fee",
   "Private vehicle",
   "Group coordinator"
  ],
  "exc": [
   "식사(일정 외) · 개인 경비",
   "여행자 보험"
  ],
  "excEn": [
   "Meals not listed and personal expenses",
   "Travel insurance"
  ],
  "tags": [
   "#제주",
   "#파크골프",
   "#2박 3일",
   "#시니어",
   "#동호회"
  ],
  "dep": {
   "ko": "매일 출발 · 최소 8명",
   "en": "Daily · min. 8 people"
  },
  "city": {
   "ko": "제주",
   "en": "Jeju"
  }
 },
 {
  "code": "MTA-PG-GJ1",
  "ko": "[경주] 경주 파크골프·역사 1박 2일",
  "en": "[Gyeongju] Gyeongju Park Golf & Heritage 2D1N",
  "zh": "【庆州】庆州公园高尔夫·历史 2天1晚",
  "ja": "【慶州】慶州 パークゴルフ・歴史 1泊2日",
  "region": "korea",
  "theme": "parkgolf",
  "demo": true,
  "style": [
   "senior",
   "group"
  ],
  "days": 2,
  "nights": 1,
  "price": 219000,
  "photo": "images/dom-gyeongju.webp",
  "badge": "파크골프 데모",
  "min": 8,
  "priv": false,
  "three": false,
  "sum": "경주의 파크골프장에서 라운드하고 불국사·첨성대 야경까지 더한 1박 2일 코스입니다. (예시 라인업)",
  "sumEn": "A 2D1N break with park golf in Gyeongju plus Bulguksa and the illuminated Cheomseongdae at night. (Sample lineup)",
  "it": [
   "1일차 서울 → 경주 — 파크골프 라운드 · 현지식 점심 · 첨성대·동궁과 월지 야경 · 숙소",
   "2일차 경주 → 서울 — 조식 · 불국사 관람 · 오전 파크골프 · 서울 귀경"
  ],
  "itEn": [
   "Day 1 Seoul → Gyeongju — park golf round · local lunch · night view of Cheomseongdae and Donggung Palace · hotel",
   "Day 2 Gyeongju → Seoul — breakfast · Bulguksa visit · morning park golf · return to Seoul"
  ],
  "inc": [
   "왕복 전용 차량",
   "숙소 1박(조식)",
   "파크골프 그린피 2일",
   "불국사 입장료",
   "동호회 진행 도우미"
  ],
  "incEn": [
   "Return private vehicle",
   "1 night accommodation with breakfast",
   "2 days park golf green fee",
   "Bulguksa admission",
   "Group coordinator"
  ],
  "exc": [
   "식사(일정 외) · 개인 경비",
   "여행자 보험"
  ],
  "excEn": [
   "Meals not listed and personal expenses",
   "Travel insurance"
  ],
  "tags": [
   "#경주",
   "#파크골프",
   "#1박 2일",
   "#동호회",
   "#시니어"
  ],
  "dep": {
   "ko": "매일 출발 · 최소 8명",
   "en": "Daily · min. 8 people"
  },
  "city": {
   "ko": "경주",
   "en": "Gyeongju"
  }
 },
 {
  "code": "MTA-PG-HKD4",
  "ko": "[일본 홋카이도] 도마코마이·삿포로 파크골프 3박 4일",
  "en": "[Japan Hokkaido] Tomakomai & Sapporo Park Golf 4D3N",
  "zh": "【日本北海道】苫小牧·札幌 公园高尔夫 4天3晚",
  "ja": "【日本・北海道】苫小牧・札幌 パークゴルフ 3泊4日",
  "region": "japan",
  "subregion": "hokkaido",
  "theme": "parkgolf",
  "demo": true,
  "style": [
   "senior",
   "group"
  ],
  "days": 4,
  "nights": 3,
  "price": 1390000,
  "photo": "images/golf-parkgolf-jp.webp",
  "badge": "파크골프 데모",
  "min": 4,
  "priv": true,
  "three": false,
  "sum": "파크골프 발상지 홋카이도에서 도마코마이와 삿포로 근교의 파크골프장을 도는 3박 4일입니다. 온천 1박과 삿포로 시내 자유시간을 함께 둡니다. (예시 라인업)",
  "sumEn": "Four days in Hokkaido, where park golf began — courses around Tomakomai and Sapporo, one night at an onsen and free time in Sapporo. (Sample lineup)",
  "it": [
   "1일차 인천 → 신치토세 → 도마코마이 — 신치토세 공항 도착 · 전용 차량으로 도마코마이 이동 · 온천 호텔 체크인",
   "2일차 도마코마이 — 조식 · 파크골프 2라운드 · 현지식 점심 · 온천 · 석식",
   "3일차 삿포로 — 조식 · 삿포로 이동 · 삿포로 근교 파크골프 1라운드 · 시내 자유시간",
   "4일차 삿포로 → 신치토세 → 인천 — 조식 · 오도리 공원 산책 · 공항 샌딩 · 인천 귀국"
  ],
  "itEn": [
   "Day 1 Incheon → Shin-Chitose → Tomakomai — arrive Shin-Chitose · private car to Tomakomai · onsen hotel check-in",
   "Day 2 Tomakomai — breakfast · two park golf rounds · local lunch · onsen · dinner",
   "Day 3 Sapporo — breakfast · drive to Sapporo · one park golf round near the city · free time downtown",
   "Day 4 Sapporo → Shin-Chitose → Incheon — breakfast · walk in Odori Park · airport transfer · fly home"
  ],
  "inc": [
   "왕복 항공료",
   "호텔·온천 료칸 3박(2인 1실 · 조식)",
   "파크골프 그린피 3라운드",
   "공항·코스 전용 차량",
   "여행자보험(국내 원 보험 기준)"
  ],
  "incEn": [
   "Return flights",
   "3 nights in hotels and an onsen ryokan, twin sharing with breakfast",
   "3 park golf rounds green fee",
   "Private car for airport and courses",
   "Travel insurance (Korean policy basis)"
  ],
  "exc": [
   "점심·석식(일정 외) · 개인 경비",
   "1인실 사용 시 싱글차지",
   "온천세"
  ],
  "excEn": [
   "Lunches and dinners not listed, personal expenses",
   "Single-room supplement",
   "Onsen tax"
  ],
  "tags": [
   "#홋카이도",
   "#도마코마이",
   "#삿포로",
   "#파크골프",
   "#온천"
  ],
  "dep": {
   "ko": "매주 화·금 출발 · 최소 4명",
   "en": "Every Tue & Fri · min. 4 travellers"
  },
  "city": {
   "ko": "도마코마이·삿포로",
   "en": "Tomakomai · Sapporo"
  },
  "tz": "Asia/Tokyo",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "airportPickup",
   "car"
  ]
 },
 {
  "code": "MTA-PG-KYS4",
  "ko": "[일본 규슈] 벳푸 온천 + 파크골프 3박 4일",
  "en": "[Japan Kyushu] Beppu Onsen & Park Golf 4D3N",
  "zh": "【日本九州】别府温泉＋公园高尔夫 4天3晚",
  "ja": "【日本・九州】別府温泉＋パークゴルフ 3泊4日",
  "region": "japan",
  "subregion": "kyushu",
  "theme": "parkgolf",
  "demo": true,
  "style": [
   "senior",
   "group"
  ],
  "days": 4,
  "nights": 3,
  "price": 1290000,
  "photo": "images/outbound-kyushu.webp",
  "badge": "파크골프 데모",
  "min": 4,
  "priv": true,
  "three": false,
  "sum": "벳푸 온천 료칸에서 2박하며 규슈의 파크골프장을 도는 3박 4일입니다. 온천과 가이세키, 전용 차량을 포함합니다. (예시 라인업)",
  "sumEn": "Four days with two nights at a Beppu onsen ryokan and park golf across Kyushu — onsen, kaiseki and a private car included. (Sample lineup)",
  "it": [
   "1일차 인천 → 후쿠오카 → 벳푸 — 후쿠오카 공항 도착 · 전용 차량으로 벳푸 이동 · 료칸 체크인 · 온천",
   "2일차 벳푸 — 조식 · 파크골프 2라운드 · 현지식 점심 · 온천 · 가이세키 석식",
   "3일차 유후인 — 조식 · 유후인 이동 · 파크골프 1라운드 · 긴린호 산책 · 온천",
   "4일차 벳푸 → 후쿠오카 → 인천 — 조식 · 공항 샌딩 · 인천 귀국"
  ],
  "itEn": [
   "Day 1 Incheon → Fukuoka → Beppu — arrive Fukuoka · private car to Beppu · ryokan check-in · onsen",
   "Day 2 Beppu — breakfast · two park golf rounds · local lunch · onsen · kaiseki dinner",
   "Day 3 Yufuin — breakfast · drive to Yufuin · one park golf round · walk by Lake Kinrin · onsen",
   "Day 4 Beppu → Fukuoka → Incheon — breakfast · airport transfer · fly home"
  ],
  "inc": [
   "왕복 항공료",
   "온천 료칸 3박(2인 1실 · 조식·가이세키 석식)",
   "파크골프 그린피 3라운드",
   "공항·코스 전용 차량",
   "여행자보험(국내 원 보험 기준)"
  ],
  "incEn": [
   "Return flights",
   "3 nights at onsen ryokan, twin sharing with breakfast and kaiseki dinner",
   "3 park golf rounds green fee",
   "Private car for airport and courses",
   "Travel insurance (Korean policy basis)"
  ],
  "exc": [
   "점심 식사 · 개인 경비",
   "1인실 사용 시 싱글차지",
   "온천세"
  ],
  "excEn": [
   "Lunches and personal expenses",
   "Single-room supplement",
   "Onsen tax"
  ],
  "tags": [
   "#규슈",
   "#벳푸",
   "#온천",
   "#파크골프"
  ],
  "dep": {
   "ko": "매주 화·금 출발 · 최소 4명",
   "en": "Every Tue & Fri · min. 4 travellers"
  },
  "city": {
   "ko": "벳푸·유후인",
   "en": "Beppu · Yufuin"
  },
  "tz": "Asia/Tokyo",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "airportPickup",
   "car"
  ]
 },
 {
  "code": "MTA-PG-OKA4",
  "ko": "[일본 오키나와] 온천·바다 + 파크골프 3박 4일",
  "en": "[Japan Okinawa] Onsen, Sea & Park Golf 4D3N",
  "zh": "【日本冲绳】温泉·大海＋公园高尔夫 4天3晚",
  "ja": "【日本・沖縄】温泉・海＋パークゴルフ 3泊4日",
  "region": "japan",
  "subregion": "okinawa",
  "theme": "parkgolf",
  "demo": true,
  "style": [
   "senior",
   "group"
  ],
  "days": 4,
  "nights": 3,
  "price": 1350000,
  "photo": "images/golf-parkgolf-oka.webp",
  "badge": "파크골프 데모",
  "min": 4,
  "priv": true,
  "three": false,
  "sum": "오키나와의 바다를 끼고 도는 파크골프장에서 라운드하고 온천과 해변을 함께 즐기는 3박 4일 동계 코스입니다. (예시 라인업)",
  "sumEn": "A four-day winter break with park golf beside the Okinawa sea, an onsen and beach time. (Sample lineup)",
  "it": [
   "1일차 인천 → 오키나와 — 나하 공항 도착 · 리조트 이동 · 체크인 · 해변 산책",
   "2일차 오키나와 — 조식 · 해안 파크골프 2라운드 · 현지식 점심 · 온천",
   "3일차 오키나와 — 조식 · 파크골프 1라운드 · 오후 자유시간(해변·시장)",
   "4일차 오키나와 → 인천 — 조식 · 공항 샌딩 · 인천 귀국"
  ],
  "itEn": [
   "Day 1 Incheon → Okinawa — arrive Naha · transfer to the resort · check-in · beach walk",
   "Day 2 Okinawa — breakfast · two seaside park golf rounds · local lunch · onsen",
   "Day 3 Okinawa — breakfast · one park golf round · free afternoon (beach and market)",
   "Day 4 Okinawa → Incheon — breakfast · airport transfer · fly home"
  ],
  "inc": [
   "왕복 항공료",
   "리조트 3박(2인 1실 · 조식)",
   "파크골프 그린피 3라운드",
   "공항·코스 전용 차량",
   "여행자보험(국내 원 보험 기준)"
  ],
  "incEn": [
   "Return flights",
   "3 nights at the resort, twin sharing with breakfast",
   "3 park golf rounds green fee",
   "Private car for airport and courses",
   "Travel insurance (Korean policy basis)"
  ],
  "exc": [
   "식사(일정 외) · 개인 경비",
   "1인실 사용 시 싱글차지",
   "온천세"
  ],
  "excEn": [
   "Meals not listed and personal expenses",
   "Single-room supplement",
   "Onsen tax"
  ],
  "tags": [
   "#오키나와",
   "#온천",
   "#파크골프",
   "#시니어"
  ],
  "dep": {
   "ko": "매주 화·금 출발 · 최소 4명",
   "en": "Every Tue & Fri · min. 4 travellers"
  },
  "city": {
   "ko": "오키나와",
   "en": "Okinawa"
  },
  "tz": "Asia/Tokyo",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "airportPickup",
   "car"
  ]
 },
 {
  "code": "MTA-PG-TW4",
  "ko": "[대만] 타이베이·가오슝 동계 파크골프 4박 5일",
  "en": "[Taiwan] Taipei & Kaohsiung Winter Park Golf 5D4N",
  "zh": "【台湾】台北·高雄 冬季公园高尔夫 5天4晚",
  "ja": "【台湾】台北・高雄 冬季パークゴルフ 4泊5日",
  "region": "taiwan",
  "theme": "parkgolf",
  "demo": true,
  "style": [
   "senior",
   "group"
  ],
  "days": 5,
  "nights": 4,
  "price": 1190000,
  "photo": "images/outbound-taipei.webp",
  "badge": "파크골프 데모",
  "min": 4,
  "priv": true,
  "three": false,
  "sum": "겨울에도 따뜻한 대만에서 타이베이와 가오슝의 파크골프장을 잇는 4박 5일 동계 파크골프 투어입니다. (예시 라인업)",
  "sumEn": "A five-day winter park golf tour in warm Taiwan, linking courses in Taipei and Kaohsiung. (Sample lineup)",
  "it": [
   "1일차 인천 → 타이베이 — 타오위안 공항 도착 · 타이베이 호텔 체크인 · 야시장",
   "2일차 타이베이 — 조식 · 타이베이 근교 파크골프 2라운드 · 지우펀 관광",
   "3일차 타이베이 → 가오슝 — 조식 · 고속철도로 가오슝 이동 · 파크골프 1라운드 · 호텔 체크인",
   "4일차 가오슝 — 조식 · 파크골프 1라운드 · 시즈완 해변 산책",
   "5일차 가오슝 → 인천 — 조식 · 공항 샌딩 · 인천 귀국"
  ],
  "itEn": [
   "Day 1 Incheon → Taipei — arrive Taoyuan · Taipei hotel check-in · night market",
   "Day 2 Taipei — breakfast · two park golf rounds near Taipei · Jiufen sightseeing",
   "Day 3 Taipei → Kaohsiung — breakfast · high-speed rail to Kaohsiung · one park golf round · hotel check-in",
   "Day 4 Kaohsiung — breakfast · one park golf round · walk at Sizihwan beach",
   "Day 5 Kaohsiung → Incheon — breakfast · airport transfer · fly home"
  ],
  "inc": [
   "왕복 항공료",
   "4성급 호텔 4박(2인 1실 · 조식)",
   "파크골프 그린피 4라운드",
   "타이베이–가오슝 고속철도",
   "공항·코스 전용 차량"
  ],
  "incEn": [
   "Return flights",
   "4 nights in 4-star hotels, twin sharing with breakfast",
   "4 park golf rounds green fee",
   "Taipei–Kaohsiung high-speed rail",
   "Private car for airport and courses"
  ],
  "exc": [
   "식사(일정 외) · 개인 경비",
   "1인실 사용 시 싱글차지",
   "입장료 일부"
  ],
  "excEn": [
   "Meals not listed and personal expenses",
   "Single-room supplement",
   "Some entrance fees"
  ],
  "tags": [
   "#대만",
   "#타이베이",
   "#가오슝",
   "#파크골프"
  ],
  "dep": {
   "ko": "매주 월·목 출발 (동계 시즌) · 최소 4명",
   "en": "Every Mon & Thu (winter season) · min. 4 travellers"
  },
  "city": {
   "ko": "타이베이·가오슝",
   "en": "Taipei · Kaohsiung"
  },
  "tz": "Asia/Taipei",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "airportPickup",
   "car"
  ]
 },
 {
  "code": "MTA-PG-TH5",
  "ko": "[태국] 치앙마이 동계 파크골프 4박 5일",
  "en": "[Thailand] Chiang Mai Winter Park Golf 5D4N",
  "zh": "【泰国】清迈 冬季公园高尔夫 5天4晚",
  "ja": "【タイ】チェンマイ 冬季パークゴルフ 4泊5日",
  "region": "thailand",
  "subregion": "thailand",
  "theme": "parkgolf",
  "demo": true,
  "style": [
   "senior",
   "group"
  ],
  "days": 5,
  "nights": 4,
  "price": 1290000,
  "photo": "images/golf-parkgolf-sea.webp",
  "badge": "파크골프 데모",
  "min": 4,
  "priv": true,
  "three": false,
  "sum": "겨울철 따뜻한 치앙마이에서 파크골프와 시내 관광을 함께 즐기는 4박 5일 동계 투어입니다. (예시 라인업)",
  "sumEn": "A five-day winter tour in warm Chiang Mai combining park golf with sightseeing in town. (Sample lineup)",
  "it": [
   "1일차 인천 → 치앙마이 — 치앙마이 공항 도착 · 호텔 체크인 · 시내 야시장",
   "2일차 치앙마이 — 조식 · 파크골프 2라운드 · 현지식 점심 · 올드시티 산책",
   "3일차 치앙마이 — 조식 · 파크골프 2라운드 · 오후 자유시간",
   "4일차 치앙마이 — 조식 · 도이수텝 사원 관광 · 오후 마사지·시장 자유",
   "5일차 치앙마이 → 인천 — 조식 · 공항 샌딩 · 인천 귀국"
  ],
  "itEn": [
   "Day 1 Incheon → Chiang Mai — arrive Chiang Mai · hotel check-in · night bazaar",
   "Day 2 Chiang Mai — breakfast · two park golf rounds · local lunch · walk in the Old City",
   "Day 3 Chiang Mai — breakfast · two park golf rounds · free afternoon",
   "Day 4 Chiang Mai — breakfast · Doi Suthep temple visit · free afternoon for massage and markets",
   "Day 5 Chiang Mai → Incheon — breakfast · airport transfer · fly home"
  ],
  "inc": [
   "왕복 항공료",
   "4성급 호텔 4박(2인 1실 · 조식)",
   "파크골프 그린피 4라운드",
   "공항·코스 전용 차량",
   "현지 매니저"
  ],
  "incEn": [
   "Return flights",
   "4 nights in a 4-star hotel, twin sharing with breakfast",
   "4 park golf rounds green fee",
   "Private car for airport and courses",
   "Local coordinator"
  ],
  "exc": [
   "식사(일정 외) · 개인 경비",
   "1인실 사용 시 싱글차지",
   "마사지·팁"
  ],
  "excEn": [
   "Meals not listed and personal expenses",
   "Single-room supplement",
   "Massage and tips"
  ],
  "tags": [
   "#태국",
   "#치앙마이",
   "#파크골프",
   "#온천"
  ],
  "dep": {
   "ko": "매주 월·목 출발 (동계 시즌) · 최소 4명",
   "en": "Every Mon & Thu (winter season) · min. 4 travellers"
  },
  "city": {
   "ko": "치앙마이",
   "en": "Chiang Mai"
  },
  "tz": "Asia/Bangkok",
  "rooms": [
   1,
   2
  ],
  "roomJoin": true,
  "care": [
   "airportPickup",
   "car",
   "desk"
  ]
 }
];
