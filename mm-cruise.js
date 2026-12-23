/*
  MAN TO MAN Korea / MEMBERS Tour — proprietary file: mm-cruise.js
  Origin: MTM-ORIGIN-20261218-CRUISE34
  © 2026 MAN TO MAN Korea · MEMBERS Tour. All rights reserved.
  Unauthorized reproduction, distribution or automated collection is prohibited.
  https://mantomankorea.com/rights.html
*/
/* ============================================================================
   크루즈 라인업 (2026-12-18) — 공급사 크루즈 상품 리스트(2026-12-09) 3개 시트 반영
   · 장거리(지중해·알래스카·노르웨이·미서부) · 단거리(동남아·일본) · 한국출발(부산·군산)
   · 엑셀의 출항일·선실별 행을 항해(상품) 단위 34종으로 묶었습니다. 출항일·객실은 상세에 표기.
   · 상품가(price)는 null — 파트너가 입력합니다(공급사 원가·수수료·상호는 사이트에 넣지 않습니다).
   · 상세일정·선박/선실·식사·포함 4탭 자료는 mm-detail-data.js (상품 코드로 연결).
   · 세부지역(subregion) — med(지중해) · alaska(알래스카) · nordic(노르웨이·피오르드) ·
     uswest(미서부) · sea(동남아) · japan(일본) · korea(한국출발)  — mta-taxonomy.js 「cruise」
   · 2026-12-23 — 🎤 노래교실 훼리여행 7종 추가 (MTA-CR-FERRY-*) · subregion = ferry
     기존 크루즈 34종은 그대로 유지(총 41종). 금액 0건 · 「상담 후 확정가」 + 1클릭 상담하기.
   ========================================================================== */
window.MM_CR = [
 {
  "code": "MTA-CR-WMED1",
  "ko": "[서부지중해 8박10일] 코스타 토스카나 — 로마 · 사보나 · 마르세유 · 바르셀로나 · 마요르카 · 팔레르모",
  "en": "[Western Mediterranean 8N10D] Costa Toscana — Rome · Savona · Marseille · Barcelona · Mallorca · Palermo",
  "region": "cruise",
  "subregion": "med",
  "style": [
   "senior",
   "family"
  ],
  "days": 10,
  "nights": 8,
  "dur": "",
  "price": null,
  "photo": "images/outbound-spain.webp",
  "badge": "지중해 8박10일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "서부지중해 크루즈 8박 10일 — 코스타 토스카나(18.6만톤)의 내측 · 발코니 객실로 로마 · 사보나 · 마르세유 · 바르셀로나 · 마요르카 · 팔레르모 코스를 도는 항해입니다. 카타르항공(QR) 왕복 항공이 포함되고, 선박 Tax는 불포함, 선내 팁은 불포함, 기항지 관광은 포함. 출항일 2027.4.8 · 4.29.",
  "sumEn": "Western Mediterranean cruise, 8 nights / 10 days aboard Costa Toscana (186,000 GT) in Inside · Balcony cabins, calling at Rome · Savona · Marseille · Barcelona · Mallorca · Palermo. Return flights with Qatar Airways (QR) included; port taxes not included, onboard gratuities not included, shore excursions included. Departures: 2027.4.8 · 2027.4.29.",
  "it": [
   "1일차 인천 → 로마 · 코스타 토스카나 탑승 — 인천국제공항 출발 · 카타르항공(QR) 편 · 로마 도착 · 코스타 토스카나 탑승 수속 · 출항",
   "2일차 사보나 기항 — 사보나 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "3일차 마르세유 기항 — 마르세유 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "4일차 바르셀로나 기항 — 바르셀로나 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "5일차 바르셀로나 (선상 체류) — 바르셀로나 기항 · 선상 체류 · 자유 관광",
   "6일차 마요르카 기항 — 마요르카 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "7일차 팔레르모 기항 — 팔레르모 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "8일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "9일차 로마 하선 · 인천 출발 — 코스타 토스카나 하선 · 공항으로 이동 · 카타르항공(QR) 편 출발 (기내 1박)",
   "10일차 인천 도착 — 인천국제공항 도착 · 입국 수속 후 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Rome · board Costa Toscana — Depart Incheon International Airport on Qatar Airways (QR) · Arrive Rome · check in for Costa Toscana · sets sail",
   "Day 2 Call at Savona — Call at Savona · shore excursion included",
   "Day 3 Call at Marseille — Call at Marseille · shore excursion included",
   "Day 4 Call at Barcelona — Call at Barcelona · shore excursion included",
   "Day 5 Barcelona (overnight in port) — At Barcelona · overnight aboard · free time ashore",
   "Day 6 Call at Mallorca — Call at Mallorca · shore excursion included",
   "Day 7 Call at Palermo — Call at Palermo · shore excursion included",
   "Day 8 At sea — Free time aboard — dining, pools, shows",
   "Day 9 Disembark Rome · fly home — Disembark Costa Toscana · transfer to the airport · Depart on Qatar Airways (QR) (overnight flight)",
   "Day 10 Arrive Incheon — Arrive Incheon International Airport · immigration · tour ends"
  ],
  "inc": [
   "왕복 항공료 — 카타르항공(QR) 인천 ↔ 로마",
   "크루즈 선실 8박 — 코스타 토스카나 내측 · 발코니 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)",
   "전 일정 기항지 관광"
  ],
  "incEn": [
   "Return air fare — Qatar Airways (QR) Incheon ↔ Rome",
   "Cruise cabin, 8 nights — Costa Toscana, Inside · Balcony (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)",
   "Shore excursions throughout"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "선박 Tax(항만세)",
   "선내 팁",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Port taxes",
   "Onboard gratuities",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#서부지중해",
   "#코스타토스카나"
  ],
  "dep": {
   "ko": "2027.4.8 · 4.29",
   "en": "2027.4.8 · 2027.4.29"
  },
  "city": {
   "ko": "로마",
   "en": "Rome"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-WMED2",
  "ko": "[서부지중해 8박10일] 코스타 토스카나 — 로마 · 제노아 · 마르세유 · 프로방스 · 바르셀로나 · 이비자 · 팔레르모",
  "en": "[Western Mediterranean 8N10D] Costa Toscana — Rome · Genoa · Marseille · Provence · Barcelona · Ibiza · Palermo",
  "region": "cruise",
  "subregion": "med",
  "style": [
   "senior",
   "family"
  ],
  "days": 10,
  "nights": 8,
  "dur": "",
  "price": null,
  "photo": "images/outbound-europe.webp",
  "badge": "지중해 8박10일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "서부지중해 크루즈 8박 10일 — 코스타 토스카나(18.6만톤)의 내측 · 발코니 객실로 로마 · 제노아 · 마르세유 · 프로방스 · 바르셀로나 · 이비자 · 팔레르모 코스를 도는 항해입니다. 카타르항공(QR) 왕복 항공이 포함되고, 선박 Tax는 불포함, 선내 팁은 불포함, 기항지 관광은 포함. 출항일 2027.5.13 · 6.3.",
  "sumEn": "Western Mediterranean cruise, 8 nights / 10 days aboard Costa Toscana (186,000 GT) in Inside · Balcony cabins, calling at Rome · Genoa · Marseille · Provence · Barcelona · Ibiza · Palermo. Return flights with Qatar Airways (QR) included; port taxes not included, onboard gratuities not included, shore excursions included. Departures: 2027.5.13 · 2027.6.3.",
  "it": [
   "1일차 인천 → 로마 · 코스타 토스카나 탑승 — 인천국제공항 출발 · 카타르항공(QR) 편 · 로마 도착 · 코스타 토스카나 탑승 수속 · 출항",
   "2일차 제노아 기항 — 제노아 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "3일차 마르세유 기항 — 마르세유 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "4일차 프로방스 기항 — 프로방스 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "5일차 프로방스 (선상 체류) — 프로방스 기항 · 선상 체류 · 자유 관광",
   "6일차 바르셀로나 기항 — 바르셀로나 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "7일차 이비자 기항 — 이비자 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "8일차 팔레르모 기항 — 팔레르모 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "9일차 로마 하선 · 인천 출발 — 코스타 토스카나 하선 · 공항으로 이동 · 카타르항공(QR) 편 출발 (기내 1박)",
   "10일차 인천 도착 — 인천국제공항 도착 · 입국 수속 후 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Rome · board Costa Toscana — Depart Incheon International Airport on Qatar Airways (QR) · Arrive Rome · check in for Costa Toscana · sets sail",
   "Day 2 Call at Genoa — Call at Genoa · shore excursion included",
   "Day 3 Call at Marseille — Call at Marseille · shore excursion included",
   "Day 4 Call at Provence — Call at Provence · shore excursion included",
   "Day 5 Provence (overnight in port) — At Provence · overnight aboard · free time ashore",
   "Day 6 Call at Barcelona — Call at Barcelona · shore excursion included",
   "Day 7 Call at Ibiza — Call at Ibiza · shore excursion included",
   "Day 8 Call at Palermo — Call at Palermo · shore excursion included",
   "Day 9 Disembark Rome · fly home — Disembark Costa Toscana · transfer to the airport · Depart on Qatar Airways (QR) (overnight flight)",
   "Day 10 Arrive Incheon — Arrive Incheon International Airport · immigration · tour ends"
  ],
  "inc": [
   "왕복 항공료 — 카타르항공(QR) 인천 ↔ 로마",
   "크루즈 선실 8박 — 코스타 토스카나 내측 · 발코니 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)",
   "전 일정 기항지 관광"
  ],
  "incEn": [
   "Return air fare — Qatar Airways (QR) Incheon ↔ Rome",
   "Cruise cabin, 8 nights — Costa Toscana, Inside · Balcony (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)",
   "Shore excursions throughout"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "선박 Tax(항만세)",
   "선내 팁",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Port taxes",
   "Onboard gratuities",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#서부지중해",
   "#코스타토스카나"
  ],
  "dep": {
   "ko": "2027.5.13 · 6.3",
   "en": "2027.5.13 · 2027.6.3"
  },
  "city": {
   "ko": "로마",
   "en": "Rome"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-EMED1",
  "ko": "[동부지중해 8박11일] MSC 디비나 — 로마 · 미코노스 · 마르마리스(튀르키예) · 산토리니 · 나폴리 · 로마",
  "en": "[Eastern Mediterranean 8N11D] MSC Divina — Rome · Mykonos · Marmaris · Santorini · Naples · Rome",
  "region": "cruise",
  "subregion": "med",
  "style": [
   "senior",
   "family"
  ],
  "days": 11,
  "nights": 8,
  "dur": "",
  "price": null,
  "photo": "images/outbound-europe.webp",
  "badge": "동부지중해 8박11일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "동부지중해 크루즈 8박 11일 — MSC 디비나(14만톤)의 발코니 객실로 로마 · 미코노스 · 마르마리스(튀르키예) · 산토리니 · 나폴리 · 로마 코스를 도는 항해입니다. 에티하드항공(EY) 왕복 항공이 포함되고, 선박 Tax는 포함, 선내 팁은 포함(금액 변동), 기항지 관광은 포함. 출항일 2027.4.22.",
  "sumEn": "Eastern Mediterranean cruise, 8 nights / 11 days aboard MSC Divina (140,000 GT) in Balcony cabins, calling at Rome · Mykonos · Marmaris · Santorini · Naples · Rome. Return flights with Etihad Airways (EY) included; port taxes included, onboard gratuities included (rate varies), shore excursions included. Departures: 2027.4.22.",
  "it": [
   "1일차 인천 → 로마 · MSC 디비나 탑승 — 인천국제공항 출발 · 에티하드항공(EY) 편 · 로마 도착 · MSC 디비나 탑승 수속 · 출항",
   "2일차 미코노스 기항 — 미코노스 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "3일차 마르마리스(튀르키예) 기항 — 마르마리스(터키) 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "4일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "5일차 마르마리스(튀르키예) (선상 체류) — 마르마리스(튀르키예) 기항 · 선상 체류 · 자유 관광",
   "6일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "7일차 산토리니 기항 — 산토리니 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "8일차 나폴리 기항 — 나폴리 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "9일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "10일차 로마 하선 · 인천 출발 — MSC 디비나 하선 · 공항으로 이동 · 에티하드항공(EY) 편 출발 (기내 1박)",
   "11일차 인천 도착 — 인천국제공항 도착 · 입국 수속 후 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Rome · board MSC Divina — Depart Incheon International Airport on Etihad Airways (EY) · Arrive Rome · check in for MSC Divina · sets sail",
   "Day 2 Call at Mykonos — Call at Mykonos · shore excursion included",
   "Day 3 Call at Marmaris — Call at Marmaris · shore excursion included",
   "Day 4 At sea — Free time aboard — dining, pools, shows",
   "Day 5 Marmaris (overnight in port) — At Marmaris · overnight aboard · free time ashore",
   "Day 6 At sea — Free time aboard — dining, pools, shows",
   "Day 7 Call at Santorini — Call at Santorini · shore excursion included",
   "Day 8 Call at Naples — Call at Naples · shore excursion included",
   "Day 9 At sea — Free time aboard — dining, pools, shows",
   "Day 10 Disembark Rome · fly home — Disembark MSC Divina · transfer to the airport · Depart on Etihad Airways (EY) (overnight flight)",
   "Day 11 Arrive Incheon — Arrive Incheon International Airport · immigration · tour ends"
  ],
  "inc": [
   "왕복 항공료 — 에티하드항공(EY) 인천 ↔ 로마",
   "크루즈 선실 8박 — MSC 디비나 발코니 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)",
   "전 일정 기항지 관광",
   "선박 Tax(항만세)",
   "선내 팁 (출항일·선실별 금액 변동)"
  ],
  "incEn": [
   "Return air fare — Etihad Airways (EY) Incheon ↔ Rome",
   "Cruise cabin, 8 nights — MSC Divina, Balcony (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)",
   "Shore excursions throughout",
   "Port taxes",
   "Onboard gratuities (rate varies by departure and cabin)"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#동부지중해",
   "#MSC디비나"
  ],
  "dep": {
   "ko": "2027.4.22",
   "en": "2027.4.22"
  },
  "city": {
   "ko": "로마",
   "en": "Rome"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-EMED2",
  "ko": "[동부지중해 8박11일] 로얄캐리비안 오디세이 — 로마 · 산토리니 · 에페소 · 미코노스 · 나폴리",
  "en": "[Eastern Mediterranean 8N11D] Royal Caribbean Odyssey of the Seas — Rome · Santorini · Ephesus · Mykonos · Naples",
  "region": "cruise",
  "subregion": "med",
  "style": [
   "senior",
   "family"
  ],
  "days": 11,
  "nights": 8,
  "dur": "",
  "price": null,
  "photo": "images/outbound-spain.webp",
  "badge": "동부지중해 8박11일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "동부지중해 크루즈 8박 11일 — 로얄캐리비안 오디세이(17만톤)의 발코니 객실로 로마 · 산토리니 · 에페소 · 미코노스 · 나폴리 코스를 도는 항해입니다. 카타르항공(QR) 왕복 항공이 포함되고, 선박 Tax는 포함, 선내 팁은 포함, 기항지 관광은 포함. 출항일 2027.5.7 · 10.8.",
  "sumEn": "Eastern Mediterranean cruise, 8 nights / 11 days aboard Royal Caribbean Odyssey of the Seas (170,000 GT) in Balcony cabins, calling at Rome · Santorini · Ephesus · Mykonos · Naples. Return flights with Qatar Airways (QR) included; port taxes included, onboard gratuities included, shore excursions included. Departures: 2027.5.7 · 2027.10.8.",
  "it": [
   "1일차 인천 → 로마 · 로얄캐리비안 오디세이 탑승 — 인천국제공항 출발 · 카타르항공(QR) 편 · 로마 도착 · 로얄캐리비안 오디세이 탑승 수속 · 출항",
   "2일차 산토리니 기항 — 산토리니 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "3일차 에페소 기항 — 에페소 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "4일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "5일차 미코노스 기항 — 미코노스 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "6일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "7일차 미코노스 (선상 체류) — 미코노스 기항 · 선상 체류 · 자유 관광",
   "8일차 나폴리 기항 — 나폴리 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "9일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "10일차 로마 하선 · 인천 출발 — 로얄캐리비안 오디세이 하선 · 공항으로 이동 · 카타르항공(QR) 편 출발 (기내 1박)",
   "11일차 인천 도착 — 인천국제공항 도착 · 입국 수속 후 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Rome · board Royal Caribbean Odyssey of the Seas — Depart Incheon International Airport on Qatar Airways (QR) · Arrive Rome · check in for Royal Caribbean Odyssey of the Seas · sets sail",
   "Day 2 Call at Santorini — Call at Santorini · shore excursion included",
   "Day 3 Call at Ephesus — Call at Ephesus · shore excursion included",
   "Day 4 At sea — Free time aboard — dining, pools, shows",
   "Day 5 Call at Mykonos — Call at Mykonos · shore excursion included",
   "Day 6 At sea — Free time aboard — dining, pools, shows",
   "Day 7 Mykonos (overnight in port) — At Mykonos · overnight aboard · free time ashore",
   "Day 8 Call at Naples — Call at Naples · shore excursion included",
   "Day 9 At sea — Free time aboard — dining, pools, shows",
   "Day 10 Disembark Rome · fly home — Disembark Royal Caribbean Odyssey of the Seas · transfer to the airport · Depart on Qatar Airways (QR) (overnight flight)",
   "Day 11 Arrive Incheon — Arrive Incheon International Airport · immigration · tour ends"
  ],
  "inc": [
   "왕복 항공료 — 카타르항공(QR) 인천 ↔ 로마",
   "크루즈 선실 8박 — 로얄캐리비안 오디세이 발코니 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)",
   "전 일정 기항지 관광",
   "선박 Tax(항만세)",
   "선내 팁"
  ],
  "incEn": [
   "Return air fare — Qatar Airways (QR) Incheon ↔ Rome",
   "Cruise cabin, 8 nights — Royal Caribbean Odyssey of the Seas, Balcony (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)",
   "Shore excursions throughout",
   "Port taxes",
   "Onboard gratuities"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#동부지중해",
   "#로얄캐리비안오디세이"
  ],
  "dep": {
   "ko": "2027.5.7 · 10.8",
   "en": "2027.5.7 · 2027.10.8"
  },
  "city": {
   "ko": "로마",
   "en": "Rome"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-WASIA1",
  "ko": "[서부지중해 8박10일] MSC 월드아시아 — 바르셀로나 · 마르세유 · 제노아 · 나폴리 · 소렌토 · 타오르미나 · 발레타",
  "en": "[Western Mediterranean 8N10D] MSC World Asia — Barcelona · Marseille · Genoa · Naples · Sorrento · Taormina · Valletta",
  "region": "cruise",
  "subregion": "med",
  "style": [
   "senior",
   "family"
  ],
  "days": 10,
  "nights": 8,
  "dur": "",
  "price": null,
  "photo": "images/outbound-europe.webp",
  "badge": "지중해 8박10일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "서부지중해 크루즈 8박 10일 — MSC 월드아시아(21.6만톤)의 내측 · 발코니 객실로 바르셀로나 · 마르세유 · 제노아 · 나폴리 · 소렌토 · 타오르미나 · 발레타 코스를 도는 항해입니다. 카타르항공(QR) 왕복 항공이 포함되고, 선박 Tax는 불포함, 선내 팁은 불포함, 기항지 관광은 포함. 출항일 2027.4.22 · 5.20.",
  "sumEn": "Western Mediterranean cruise, 8 nights / 10 days aboard MSC World Asia (216,000 GT) in Inside · Balcony cabins, calling at Barcelona · Marseille · Genoa · Naples · Sorrento · Taormina · Valletta. Return flights with Qatar Airways (QR) included; port taxes not included, onboard gratuities not included, shore excursions included. Departures: 2027.4.22 · 2027.5.20.",
  "it": [
   "1일차 인천 → 바르셀로나 · MSC 월드아시아 탑승 — 인천국제공항 출발 · 카타르항공(QR) 편 · 바르셀로나 도착 · MSC 월드아시아 탑승 수속 · 출항",
   "2일차 마르세유 기항 — 마르세유 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "3일차 제노아 기항 — 제노아 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "4일차 나폴리 기항 — 나폴리 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "5일차 나폴리 (선상 체류) — 나폴리 기항 · 선상 체류 · 자유 관광",
   "6일차 소렌토 기항 — 소렌토 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "7일차 타오르미나 기항 — 타오르미나 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "8일차 발레타 기항 — 발레타 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "9일차 바르셀로나 하선 · 인천 출발 — MSC 월드아시아 하선 · 공항으로 이동 · 카타르항공(QR) 편 출발 (기내 1박)",
   "10일차 인천 도착 — 인천국제공항 도착 · 입국 수속 후 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Barcelona · board MSC World Asia — Depart Incheon International Airport on Qatar Airways (QR) · Arrive Barcelona · check in for MSC World Asia · sets sail",
   "Day 2 Call at Marseille — Call at Marseille · shore excursion included",
   "Day 3 Call at Genoa — Call at Genoa · shore excursion included",
   "Day 4 Call at Naples — Call at Naples · shore excursion included",
   "Day 5 Naples (overnight in port) — At Naples · overnight aboard · free time ashore",
   "Day 6 Call at Sorrento — Call at Sorrento · shore excursion included",
   "Day 7 Call at Taormina — Call at Taormina · shore excursion included",
   "Day 8 Call at Valletta — Call at Valletta · shore excursion included",
   "Day 9 Disembark Barcelona · fly home — Disembark MSC World Asia · transfer to the airport · Depart on Qatar Airways (QR) (overnight flight)",
   "Day 10 Arrive Incheon — Arrive Incheon International Airport · immigration · tour ends"
  ],
  "inc": [
   "왕복 항공료 — 카타르항공(QR) 인천 ↔ 바르셀로나",
   "크루즈 선실 8박 — MSC 월드아시아 내측 · 발코니 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)",
   "전 일정 기항지 관광"
  ],
  "incEn": [
   "Return air fare — Qatar Airways (QR) Incheon ↔ Barcelona",
   "Cruise cabin, 8 nights — MSC World Asia, Inside · Balcony (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)",
   "Shore excursions throughout"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "선박 Tax(항만세)",
   "선내 팁",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Port taxes",
   "Onboard gratuities",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#서부지중해",
   "#MSC월드아시아"
  ],
  "dep": {
   "ko": "2027.4.22 · 5.20",
   "en": "2027.4.22 · 2027.5.20"
  },
  "city": {
   "ko": "바르셀로나",
   "en": "Barcelona"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-WASIA2",
  "ko": "[서부지중해 8박10일] MSC 월드아시아 — 나폴리 · 소렌토 · 발레타 · 바르셀로나 · 마르세유 · 프로방스 · 제노아",
  "en": "[Western Mediterranean 8N10D] MSC World Asia — Naples · Sorrento · Valletta · Barcelona · Marseille · Provence · Genoa",
  "region": "cruise",
  "subregion": "med",
  "style": [
   "senior",
   "family"
  ],
  "days": 10,
  "nights": 8,
  "dur": "",
  "price": null,
  "photo": "images/outbound-spain.webp",
  "badge": "지중해 8박10일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "서부지중해 크루즈 8박 10일 — MSC 월드아시아(21.6만톤)의 내측 · 발코니 객실로 나폴리 · 소렌토 · 발레타 · 바르셀로나 · 마르세유 · 프로방스 · 제노아 코스를 도는 항해입니다. 카타르항공(QR) 왕복 항공이 포함되고, 선박 Tax는 불포함, 선내 팁은 불포함, 기항지 관광은 포함. 출항일 2027.6.3.",
  "sumEn": "Western Mediterranean cruise, 8 nights / 10 days aboard MSC World Asia (216,000 GT) in Inside · Balcony cabins, calling at Naples · Sorrento · Valletta · Barcelona · Marseille · Provence · Genoa. Return flights with Qatar Airways (QR) included; port taxes not included, onboard gratuities not included, shore excursions included. Departures: 2027.6.3.",
  "it": [
   "1일차 인천 → 나폴리 · MSC 월드아시아 탑승 — 인천국제공항 출발 · 카타르항공(QR) 편 · 나폴리 도착 · MSC 월드아시아 탑승 수속 · 출항",
   "2일차 소렌토 기항 — 소렌토 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "3일차 발레타 기항 — 발레타 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "4일차 바르셀로나 기항 — 바르셀로나 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "5일차 바르셀로나 (선상 체류) — 바르셀로나 기항 · 선상 체류 · 자유 관광",
   "6일차 마르세유 기항 — 마르세유 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "7일차 프로방스 기항 — 프로방스 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "8일차 제노아 기항 — 제노아 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "9일차 나폴리 하선 · 인천 출발 — MSC 월드아시아 하선 · 공항으로 이동 · 카타르항공(QR) 편 출발 (기내 1박)",
   "10일차 인천 도착 — 인천국제공항 도착 · 입국 수속 후 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Naples · board MSC World Asia — Depart Incheon International Airport on Qatar Airways (QR) · Arrive Naples · check in for MSC World Asia · sets sail",
   "Day 2 Call at Sorrento — Call at Sorrento · shore excursion included",
   "Day 3 Call at Valletta — Call at Valletta · shore excursion included",
   "Day 4 Call at Barcelona — Call at Barcelona · shore excursion included",
   "Day 5 Barcelona (overnight in port) — At Barcelona · overnight aboard · free time ashore",
   "Day 6 Call at Marseille — Call at Marseille · shore excursion included",
   "Day 7 Call at Provence — Call at Provence · shore excursion included",
   "Day 8 Call at Genoa — Call at Genoa · shore excursion included",
   "Day 9 Disembark Naples · fly home — Disembark MSC World Asia · transfer to the airport · Depart on Qatar Airways (QR) (overnight flight)",
   "Day 10 Arrive Incheon — Arrive Incheon International Airport · immigration · tour ends"
  ],
  "inc": [
   "왕복 항공료 — 카타르항공(QR) 인천 ↔ 나폴리",
   "크루즈 선실 8박 — MSC 월드아시아 내측 · 발코니 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)",
   "전 일정 기항지 관광"
  ],
  "incEn": [
   "Return air fare — Qatar Airways (QR) Incheon ↔ Naples",
   "Cruise cabin, 8 nights — MSC World Asia, Inside · Balcony (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)",
   "Shore excursions throughout"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "선박 Tax(항만세)",
   "선내 팁",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Port taxes",
   "Onboard gratuities",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#서부지중해",
   "#MSC월드아시아"
  ],
  "dep": {
   "ko": "2027.6.3",
   "en": "2027.6.3"
  },
  "city": {
   "ko": "나폴리",
   "en": "Naples"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-VIRTUOSA1",
  "ko": "[서부지중해 8박11일] MSC 버츄오사 — 바르셀로나 · 라클레트 · 이탈리아 · 프랑스",
  "en": "[Western Mediterranean 8N11D] MSC Virtuosa — Barcelona · Laclette · Italy · France",
  "region": "cruise",
  "subregion": "med",
  "style": [
   "senior",
   "family"
  ],
  "days": 11,
  "nights": 8,
  "dur": "",
  "price": null,
  "photo": "images/outbound-spain.webp",
  "badge": "지중해 8박11일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "서부지중해 크루즈 8박 11일 — MSC 버츄오사(18만톤)의 발코니 객실로 바르셀로나 · 라클레트 · 이탈리아 · 프랑스 코스를 도는 항해입니다. 카타르항공(QR) 왕복 항공이 포함되고, 선박 Tax는 포함, 선내 팁은 포함, 기항지 관광은 포함. 출항일 2027.5.9.",
  "sumEn": "Western Mediterranean cruise, 8 nights / 11 days aboard MSC Virtuosa (180,000 GT) in Balcony cabins, calling at Barcelona · Laclette · Italy · France. Return flights with Qatar Airways (QR) included; port taxes included, onboard gratuities included, shore excursions included. Departures: 2027.5.9.",
  "it": [
   "1일차 인천 → 바르셀로나 · MSC 버츄오사 탑승 — 인천국제공항 출발 · 카타르항공(QR) 편 · 바르셀로나 도착 · MSC 버츄오사 탑승 수속 · 출항",
   "2일차 라클레트 기항 — 라클레트 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "3일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "4일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "5일차 라클레트 (선상 체류) — 라클레트 기항 · 선상 체류 · 자유 관광",
   "6일차 이탈리아 기항 — 이탈리아 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "7일차 프랑스 기항 — 프랑스 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "8일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "9일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "10일차 바르셀로나 하선 · 인천 출발 — MSC 버츄오사 하선 · 공항으로 이동 · 카타르항공(QR) 편 출발 (기내 1박)",
   "11일차 인천 도착 — 인천국제공항 도착 · 입국 수속 후 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Barcelona · board MSC Virtuosa — Depart Incheon International Airport on Qatar Airways (QR) · Arrive Barcelona · check in for MSC Virtuosa · sets sail",
   "Day 2 Call at Laclette — Call at Laclette · shore excursion included",
   "Day 3 At sea — Free time aboard — dining, pools, shows",
   "Day 4 At sea — Free time aboard — dining, pools, shows",
   "Day 5 Laclette (overnight in port) — At Laclette · overnight aboard · free time ashore",
   "Day 6 Call at Italy — Call at Italy · shore excursion included",
   "Day 7 Call at France — Call at France · shore excursion included",
   "Day 8 At sea — Free time aboard — dining, pools, shows",
   "Day 9 At sea — Free time aboard — dining, pools, shows",
   "Day 10 Disembark Barcelona · fly home — Disembark MSC Virtuosa · transfer to the airport · Depart on Qatar Airways (QR) (overnight flight)",
   "Day 11 Arrive Incheon — Arrive Incheon International Airport · immigration · tour ends"
  ],
  "inc": [
   "왕복 항공료 — 카타르항공(QR) 인천 ↔ 바르셀로나",
   "크루즈 선실 8박 — MSC 버츄오사 발코니 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)",
   "전 일정 기항지 관광",
   "선박 Tax(항만세)",
   "선내 팁"
  ],
  "incEn": [
   "Return air fare — Qatar Airways (QR) Incheon ↔ Barcelona",
   "Cruise cabin, 8 nights — MSC Virtuosa, Balcony (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)",
   "Shore excursions throughout",
   "Port taxes",
   "Onboard gratuities"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#서부지중해",
   "#MSC버츄오사"
  ],
  "dep": {
   "ko": "2027.5.9",
   "en": "2027.5.9"
  },
  "city": {
   "ko": "바르셀로나",
   "en": "Barcelona"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-VIRTUOSA2",
  "ko": "[서부지중해 8박11일] MSC 버츄오사 — 바르셀로나 · 라굴레티 · 팔레르모 · 나폴리 · 리보르노 · 마르세유 · 바르셀로나",
  "en": "[Western Mediterranean 8N11D] MSC Virtuosa — Barcelona · La Goulette · Palermo · Naples · Livorno · Marseille · Barcelona",
  "region": "cruise",
  "subregion": "med",
  "style": [
   "senior",
   "family"
  ],
  "days": 11,
  "nights": 8,
  "dur": "",
  "price": null,
  "photo": "images/outbound-europe.webp",
  "badge": "지중해 8박11일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "서부지중해 크루즈 8박 11일 — MSC 버츄오사(18만톤)의 발코니 객실로 바르셀로나 · 라굴레티 · 팔레르모 · 나폴리 · 리보르노 · 마르세유 · 바르셀로나 코스를 도는 항해입니다. 에티하드항공(EY) 왕복 항공이 포함되고, 선박 Tax는 포함, 선내 팁은 포함(금액 변동), 기항지 관광은 포함. 출항일 2027.5.10.",
  "sumEn": "Western Mediterranean cruise, 8 nights / 11 days aboard MSC Virtuosa (180,000 GT) in Balcony cabins, calling at Barcelona · La Goulette · Palermo · Naples · Livorno · Marseille · Barcelona. Return flights with Etihad Airways (EY) included; port taxes included, onboard gratuities included (rate varies), shore excursions included. Departures: 2027.5.10.",
  "it": [
   "1일차 인천 → 바르셀로나 · MSC 버츄오사 탑승 — 인천국제공항 출발 · 에티하드항공(EY) 편 · 바르셀로나 도착 · MSC 버츄오사 탑승 수속 · 출항",
   "2일차 라굴레티 기항 — 라굴레티 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "3일차 팔레르모 기항 — 팔레르모 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "4일차 나폴리 기항 — 나폴리 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "5일차 나폴리 (선상 체류) — 나폴리 기항 · 선상 체류 · 자유 관광",
   "6일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "7일차 리보르노 기항 — 리보르노 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "8일차 마르세유 기항 — 마르세유 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "9일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "10일차 바르셀로나 하선 · 인천 출발 — MSC 버츄오사 하선 · 공항으로 이동 · 에티하드항공(EY) 편 출발 (기내 1박)",
   "11일차 인천 도착 — 인천국제공항 도착 · 입국 수속 후 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Barcelona · board MSC Virtuosa — Depart Incheon International Airport on Etihad Airways (EY) · Arrive Barcelona · check in for MSC Virtuosa · sets sail",
   "Day 2 Call at La Goulette — Call at La Goulette · shore excursion included",
   "Day 3 Call at Palermo — Call at Palermo · shore excursion included",
   "Day 4 Call at Naples — Call at Naples · shore excursion included",
   "Day 5 Naples (overnight in port) — At Naples · overnight aboard · free time ashore",
   "Day 6 At sea — Free time aboard — dining, pools, shows",
   "Day 7 Call at Livorno — Call at Livorno · shore excursion included",
   "Day 8 Call at Marseille — Call at Marseille · shore excursion included",
   "Day 9 At sea — Free time aboard — dining, pools, shows",
   "Day 10 Disembark Barcelona · fly home — Disembark MSC Virtuosa · transfer to the airport · Depart on Etihad Airways (EY) (overnight flight)",
   "Day 11 Arrive Incheon — Arrive Incheon International Airport · immigration · tour ends"
  ],
  "inc": [
   "왕복 항공료 — 에티하드항공(EY) 인천 ↔ 바르셀로나",
   "크루즈 선실 8박 — MSC 버츄오사 발코니 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)",
   "전 일정 기항지 관광",
   "선박 Tax(항만세)",
   "선내 팁 (출항일·선실별 금액 변동)"
  ],
  "incEn": [
   "Return air fare — Etihad Airways (EY) Incheon ↔ Barcelona",
   "Cruise cabin, 8 nights — MSC Virtuosa, Balcony (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)",
   "Shore excursions throughout",
   "Port taxes",
   "Onboard gratuities (rate varies by departure and cabin)"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#서부지중해",
   "#MSC버츄오사"
  ],
  "dep": {
   "ko": "2027.5.10",
   "en": "2027.5.10"
  },
  "city": {
   "ko": "바르셀로나",
   "en": "Barcelona"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-LEGEND",
  "ko": "[서부지중해 8박11일] 로얄캐리비안 레전드 — 바르셀로나 · 팔마데마요르카 · 마르세유 · 라스페치아 · 로마 · 나폴리",
  "en": "[Western Mediterranean 8N11D] Royal Caribbean Legend of the Seas — Barcelona · Palma de Mallorca · Marseille · La Spezia · Rome · Naples",
  "region": "cruise",
  "subregion": "med",
  "style": [
   "senior",
   "family"
  ],
  "days": 11,
  "nights": 8,
  "dur": "",
  "price": null,
  "photo": "images/outbound-spain.webp",
  "badge": "지중해 8박11일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "서부지중해 크루즈 8박 11일 — 로얄캐리비안 레전드(25만톤)의 내측 객실로 바르셀로나 · 팔마데마요르카 · 마르세유 · 라스페치아 · 로마 · 나폴리 코스를 도는 항해입니다. 카타르항공(QR) 왕복 항공이 포함되고, 선박 Tax는 포함, 선내 팁은 포함, 기항지 관광은 포함. 출항일 2027.5.21 · 5.28 · 6.4 · 6.11 · 6.18 · 6.25 · 9.3.",
  "sumEn": "Western Mediterranean cruise, 8 nights / 11 days aboard Royal Caribbean Legend of the Seas (250,000 GT) in Inside cabins, calling at Barcelona · Palma de Mallorca · Marseille · La Spezia · Rome · Naples. Return flights with Qatar Airways (QR) included; port taxes included, onboard gratuities included, shore excursions included. Departures: 2027.5.21 · 2027.5.28 · 2027.6.4 · 2027.6.11 · 2027.6.18 · 2027.6.25 · 2027.9.3.",
  "it": [
   "1일차 인천 → 바르셀로나 · 로얄캐리비안 레전드 탑승 — 인천국제공항 출발 · 카타르항공(QR) 편 · 바르셀로나 도착 · 로얄캐리비안 레전드 탑승 수속 · 출항",
   "2일차 팔마데마요르카 기항 — 팔마데마욜카 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "3일차 마르세유 기항 — 마르세유 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "4일차 마르세유 (선상 체류) — 마르세유 기항 · 선상 체류 · 자유 관광",
   "5일차 라스페치아 기항 — 라스패치아 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "6일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "7일차 로마 기항 — 로마 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "8일차 나폴리 기항 — 나폴리 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "9일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "10일차 바르셀로나 하선 · 인천 출발 — 로얄캐리비안 레전드 하선 · 공항으로 이동 · 카타르항공(QR) 편 출발 (기내 1박)",
   "11일차 인천 도착 — 인천국제공항 도착 · 입국 수속 후 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Barcelona · board Royal Caribbean Legend of the Seas — Depart Incheon International Airport on Qatar Airways (QR) · Arrive Barcelona · check in for Royal Caribbean Legend of the Seas · sets sail",
   "Day 2 Call at Palma de Mallorca — Call at Palma de Mallorca · shore excursion included",
   "Day 3 Call at Marseille — Call at Marseille · shore excursion included",
   "Day 4 Marseille (overnight in port) — At Marseille · overnight aboard · free time ashore",
   "Day 5 Call at La Spezia — Call at La Spezia · shore excursion included",
   "Day 6 At sea — Free time aboard — dining, pools, shows",
   "Day 7 Call at Rome — Call at Rome · shore excursion included",
   "Day 8 Call at Naples — Call at Naples · shore excursion included",
   "Day 9 At sea — Free time aboard — dining, pools, shows",
   "Day 10 Disembark Barcelona · fly home — Disembark Royal Caribbean Legend of the Seas · transfer to the airport · Depart on Qatar Airways (QR) (overnight flight)",
   "Day 11 Arrive Incheon — Arrive Incheon International Airport · immigration · tour ends"
  ],
  "inc": [
   "왕복 항공료 — 카타르항공(QR) 인천 ↔ 바르셀로나",
   "크루즈 선실 8박 — 로얄캐리비안 레전드 내측 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)",
   "전 일정 기항지 관광",
   "선박 Tax(항만세)",
   "선내 팁"
  ],
  "incEn": [
   "Return air fare — Qatar Airways (QR) Incheon ↔ Barcelona",
   "Cruise cabin, 8 nights — Royal Caribbean Legend of the Seas, Inside (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)",
   "Shore excursions throughout",
   "Port taxes",
   "Onboard gratuities"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#서부지중해",
   "#로얄캐리비안레전드"
  ],
  "dep": {
   "ko": "2027.5.21 · 5.28 · 6.4 · 6.11 · 6.18 · 6.25 · 9.3",
   "en": "2027.5.21 · 2027.5.28 · 2027.6.4 · 2027.6.11 · 2027.6.18 · 2027.6.25 · 2027.9.3"
  },
  "city": {
   "ko": "바르셀로나",
   "en": "Barcelona"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-WEUROPA",
  "ko": "[서부지중해 8박11일] MSC 월드유로파 — 로마 · 메시나 · 발레타 · 바르셀로나 · 마르세유 · 제노아",
  "en": "[Western Mediterranean 8N11D] MSC World Europa — Rome · Messina · Valletta · Barcelona · Marseille · Genoa",
  "region": "cruise",
  "subregion": "med",
  "style": [
   "senior",
   "family"
  ],
  "days": 11,
  "nights": 8,
  "dur": "",
  "price": null,
  "photo": "images/outbound-europe.webp",
  "badge": "지중해 8박11일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "서부지중해 크루즈 8박 11일 — MSC 월드유로파(21만톤)의 내측 · 발코니 객실로 로마 · 메시나 · 발레타 · 바르셀로나 · 마르세유 · 제노아 코스를 도는 항해입니다. 카타르항공(QR) 왕복 항공이 포함되고, 선박 Tax는 포함, 선내 팁은 포함, 기항지 관광은 포함. 출항일 2027.12.4 · 2028.1.15 · 2028.2.5.",
  "sumEn": "Western Mediterranean cruise, 8 nights / 11 days aboard MSC World Europa (210,000 GT) in Inside · Balcony cabins, calling at Rome · Messina · Valletta · Barcelona · Marseille · Genoa. Return flights with Qatar Airways (QR) included; port taxes included, onboard gratuities included, shore excursions included. Departures: 2027.12.4 · 2028.1.15 · 2028.2.5.",
  "it": [
   "1일차 인천 → 로마 · MSC 월드유로파 탑승 — 인천국제공항 출발 · 카타르항공(QR) 편 · 로마 도착 · MSC 월드유로파 탑승 수속 · 출항",
   "2일차 메시나 기항 — 메시나 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "3일차 발레타 기항 — 발레타 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "4일차 바르셀로나 기항 — 바르셀로나 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "5일차 바르셀로나 (선상 체류) — 바르셀로나 기항 · 선상 체류 · 자유 관광",
   "6일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "7일차 마르세유 기항 — 마르세유 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "8일차 제노아 기항 — 제노아 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "9일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "10일차 로마 하선 · 인천 출발 — MSC 월드유로파 하선 · 공항으로 이동 · 카타르항공(QR) 편 출발 (기내 1박)",
   "11일차 인천 도착 — 인천국제공항 도착 · 입국 수속 후 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Rome · board MSC World Europa — Depart Incheon International Airport on Qatar Airways (QR) · Arrive Rome · check in for MSC World Europa · sets sail",
   "Day 2 Call at Messina — Call at Messina · shore excursion included",
   "Day 3 Call at Valletta — Call at Valletta · shore excursion included",
   "Day 4 Call at Barcelona — Call at Barcelona · shore excursion included",
   "Day 5 Barcelona (overnight in port) — At Barcelona · overnight aboard · free time ashore",
   "Day 6 At sea — Free time aboard — dining, pools, shows",
   "Day 7 Call at Marseille — Call at Marseille · shore excursion included",
   "Day 8 Call at Genoa — Call at Genoa · shore excursion included",
   "Day 9 At sea — Free time aboard — dining, pools, shows",
   "Day 10 Disembark Rome · fly home — Disembark MSC World Europa · transfer to the airport · Depart on Qatar Airways (QR) (overnight flight)",
   "Day 11 Arrive Incheon — Arrive Incheon International Airport · immigration · tour ends"
  ],
  "inc": [
   "왕복 항공료 — 카타르항공(QR) 인천 ↔ 로마",
   "크루즈 선실 8박 — MSC 월드유로파 내측 · 발코니 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)",
   "전 일정 기항지 관광",
   "선박 Tax(항만세)",
   "선내 팁"
  ],
  "incEn": [
   "Return air fare — Qatar Airways (QR) Incheon ↔ Rome",
   "Cruise cabin, 8 nights — MSC World Europa, Inside · Balcony (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)",
   "Shore excursions throughout",
   "Port taxes",
   "Onboard gratuities"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#서부지중해",
   "#MSC월드유로파"
  ],
  "dep": {
   "ko": "2027.12.4 · 2028.1.15 · 2028.2.5",
   "en": "2027.12.4 · 2028.1.15 · 2028.2.5"
  },
  "city": {
   "ko": "로마",
   "en": "Rome"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-ALASKA0",
  "ko": "[알래스카 8박10일] 알래스카 크루즈(선사 미정) — 시애틀 · 주노 · 스캐그웨이 · 캐치칸 · 빅토리아",
  "en": "[Alaska 8N10D] Alaska cruise (line TBA) — Seattle · Juneau · Skagway · Ketchikan · Victoria",
  "region": "cruise",
  "subregion": "alaska",
  "style": [
   "senior",
   "family"
  ],
  "days": 10,
  "nights": 8,
  "dur": "",
  "price": null,
  "photo": "images/overseas/na02-a.webp",
  "badge": "알래스카 8박10일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "알래스카 크루즈 8박 10일 — 알래스카 크루즈(선사 미정)의 내측 · 발코니 객실로 시애틀 · 주노 · 스캐그웨이 · 캐치칸 · 빅토리아 코스를 도는 항해입니다. 델타항공(DL, 예정) 왕복 항공이 포함되고, 선박 Tax는 불포함, 선내 팁은 불포함, 기항지 관광은 포함. 출항일 2027.4.24.",
  "sumEn": "Alaska cruise, 8 nights / 10 days aboard Alaska cruise (line TBA) in Inside · Balcony cabins, calling at Seattle · Juneau · Skagway · Ketchikan · Victoria. Return flights with Delta Air Lines (DL, planned) included; port taxes not included, onboard gratuities not included, shore excursions included. Departures: 2027.4.24.",
  "it": [
   "1일차 인천 → 시애틀 · 알래스카 크루즈(선사 미정) 탑승 — 인천국제공항 출발 · 델타항공(DL, 예정) 편 · 시애틀 도착 · 알래스카 크루즈(선사 미정) 탑승 수속 · 출항",
   "2일차 주노 기항 — 주노 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "3일차 스캐그웨이 기항 — 스캐그웨이 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "4일차 스캐그웨이 (선상 체류) — 스캐그웨이 기항 · 선상 체류 · 자유 관광",
   "5일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "6일차 캐치칸 기항 — 캐치칸 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "7일차 빅토리아 기항 — 빅토리아 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "8일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "9일차 시애틀 하선 · 인천 출발 — 알래스카 크루즈(선사 미정) 하선 · 공항으로 이동 · 델타항공(DL, 예정) 편 출발 (기내 1박)",
   "10일차 인천 도착 — 인천국제공항 도착 · 입국 수속 후 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Seattle · board Alaska cruise (line TBA) — Depart Incheon International Airport on Delta Air Lines (DL, planned) · Arrive Seattle · check in for Alaska cruise (line TBA) · sets sail",
   "Day 2 Call at Juneau — Call at Juneau · shore excursion included",
   "Day 3 Call at Skagway — Call at Skagway · shore excursion included",
   "Day 4 Skagway (overnight in port) — At Skagway · overnight aboard · free time ashore",
   "Day 5 At sea — Free time aboard — dining, pools, shows",
   "Day 6 Call at Ketchikan — Call at Ketchikan · shore excursion included",
   "Day 7 Call at Victoria — Call at Victoria · shore excursion included",
   "Day 8 At sea — Free time aboard — dining, pools, shows",
   "Day 9 Disembark Seattle · fly home — Disembark Alaska cruise (line TBA) · transfer to the airport · Depart on Delta Air Lines (DL, planned) (overnight flight)",
   "Day 10 Arrive Incheon — Arrive Incheon International Airport · immigration · tour ends"
  ],
  "inc": [
   "왕복 항공료 — 델타항공(DL, 예정) 인천 ↔ 시애틀",
   "크루즈 선실 8박 — 알래스카 크루즈(선사 미정) 내측 · 발코니 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)",
   "전 일정 기항지 관광"
  ],
  "incEn": [
   "Return air fare — Delta Air Lines (DL, planned) Incheon ↔ Seattle",
   "Cruise cabin, 8 nights — Alaska cruise (line TBA), Inside · Balcony (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)",
   "Shore excursions throughout"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "선박 Tax(항만세)",
   "선내 팁",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Port taxes",
   "Onboard gratuities",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#알래스카",
   "#알래스카크루즈(선사미정)"
  ],
  "dep": {
   "ko": "2027.4.24",
   "en": "2027.4.24"
  },
  "city": {
   "ko": "시애틀",
   "en": "Seattle"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-ALASKA1",
  "ko": "[알래스카 8박10일] 로얄캐리비안 퀀텀 — 시애틀 · 싯카 · 스캐그웨이 · 주노 · 빅토리아",
  "en": "[Alaska 8N10D] Royal Caribbean Quantum of the Seas — Seattle · Sitka · Skagway · Juneau · Victoria",
  "region": "cruise",
  "subregion": "alaska",
  "style": [
   "senior",
   "family"
  ],
  "days": 10,
  "nights": 8,
  "dur": "",
  "price": null,
  "photo": "images/overseas/na02-a.webp",
  "badge": "알래스카 8박10일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "알래스카 크루즈 8박 10일 — 로얄캐리비안 퀀텀(17만톤)의 내측 객실로 시애틀 · 싯카 · 스캐그웨이 · 주노 · 빅토리아 코스를 도는 항해입니다. 델타항공(DL) 왕복 항공이 포함되고, 선박 Tax는 포함, 선내 팁은 포함, 기항지 관광은 포함. 출항일 2027.5.2.",
  "sumEn": "Alaska cruise, 8 nights / 10 days aboard Royal Caribbean Quantum of the Seas (170,000 GT) in Inside cabins, calling at Seattle · Sitka · Skagway · Juneau · Victoria. Return flights with Delta Air Lines (DL) included; port taxes included, onboard gratuities included, shore excursions included. Departures: 2027.5.2.",
  "it": [
   "1일차 인천 → 시애틀 · 로얄캐리비안 퀀텀 탑승 — 인천국제공항 출발 · 델타항공(DL) 편 · 시애틀 도착 · 로얄캐리비안 퀀텀 탑승 수속 · 출항",
   "2일차 싯카 기항 — 싯카 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "3일차 스캐그웨이 기항 — 스캐그웨이 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "4일차 스캐그웨이 (선상 체류) — 스캐그웨이 기항 · 선상 체류 · 자유 관광",
   "5일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "6일차 주노 기항 — 주노 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "7일차 빅토리아 기항 — 빅토리아 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "8일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "9일차 시애틀 하선 · 인천 출발 — 로얄캐리비안 퀀텀 하선 · 공항으로 이동 · 델타항공(DL) 편 출발 (기내 1박)",
   "10일차 인천 도착 — 인천국제공항 도착 · 입국 수속 후 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Seattle · board Royal Caribbean Quantum of the Seas — Depart Incheon International Airport on Delta Air Lines (DL) · Arrive Seattle · check in for Royal Caribbean Quantum of the Seas · sets sail",
   "Day 2 Call at Sitka — Call at Sitka · shore excursion included",
   "Day 3 Call at Skagway — Call at Skagway · shore excursion included",
   "Day 4 Skagway (overnight in port) — At Skagway · overnight aboard · free time ashore",
   "Day 5 At sea — Free time aboard — dining, pools, shows",
   "Day 6 Call at Juneau — Call at Juneau · shore excursion included",
   "Day 7 Call at Victoria — Call at Victoria · shore excursion included",
   "Day 8 At sea — Free time aboard — dining, pools, shows",
   "Day 9 Disembark Seattle · fly home — Disembark Royal Caribbean Quantum of the Seas · transfer to the airport · Depart on Delta Air Lines (DL) (overnight flight)",
   "Day 10 Arrive Incheon — Arrive Incheon International Airport · immigration · tour ends"
  ],
  "inc": [
   "왕복 항공료 — 델타항공(DL) 인천 ↔ 시애틀",
   "크루즈 선실 8박 — 로얄캐리비안 퀀텀 내측 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)",
   "전 일정 기항지 관광",
   "선박 Tax(항만세)",
   "선내 팁"
  ],
  "incEn": [
   "Return air fare — Delta Air Lines (DL) Incheon ↔ Seattle",
   "Cruise cabin, 8 nights — Royal Caribbean Quantum of the Seas, Inside (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)",
   "Shore excursions throughout",
   "Port taxes",
   "Onboard gratuities"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#알래스카",
   "#로얄캐리비안퀀텀"
  ],
  "dep": {
   "ko": "2027.5.2",
   "en": "2027.5.2"
  },
  "city": {
   "ko": "시애틀",
   "en": "Seattle"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-ALASKA2",
  "ko": "[알래스카 8박10일] 로얄캐리비안 보이저 — 시애틀 · 주노 · 스캐그웨이 · 엔디콧 암 · 빅토리아",
  "en": "[Alaska 8N10D] Royal Caribbean Voyager of the Seas — Seattle · Juneau · Skagway · Endicott Arm · Victoria",
  "region": "cruise",
  "subregion": "alaska",
  "style": [
   "senior",
   "family"
  ],
  "days": 10,
  "nights": 8,
  "dur": "",
  "price": null,
  "photo": "images/overseas/na02-a.webp",
  "badge": "알래스카 8박10일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "알래스카 크루즈 8박 10일 — 로얄캐리비안 보이저(14만톤)의 내측 객실로 시애틀 · 주노 · 스캐그웨이 · 엔디콧 암 · 빅토리아 코스를 도는 항해입니다. 델타항공(DL) 왕복 항공이 포함되고, 선박 Tax는 포함, 선내 팁은 포함, 기항지 관광은 포함. 출항일 2027.6.10.",
  "sumEn": "Alaska cruise, 8 nights / 10 days aboard Royal Caribbean Voyager of the Seas (140,000 GT) in Inside cabins, calling at Seattle · Juneau · Skagway · Endicott Arm · Victoria. Return flights with Delta Air Lines (DL) included; port taxes included, onboard gratuities included, shore excursions included. Departures: 2027.6.10.",
  "it": [
   "1일차 인천 → 시애틀 · 로얄캐리비안 보이저 탑승 — 인천국제공항 출발 · 델타항공(DL) 편 · 시애틀 도착 · 로얄캐리비안 보이저 탑승 수속 · 출항",
   "2일차 주노 기항 — 주노 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "3일차 스캐그웨이 기항 — 스캐그웨이 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "4일차 스캐그웨이 (선상 체류) — 스캐그웨이 기항 · 선상 체류 · 자유 관광",
   "5일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "6일차 엔디콧 암 기항 — 엔디콧함 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "7일차 빅토리아 기항 — 빅토리아 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "8일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "9일차 시애틀 하선 · 인천 출발 — 로얄캐리비안 보이저 하선 · 공항으로 이동 · 델타항공(DL) 편 출발 (기내 1박)",
   "10일차 인천 도착 — 인천국제공항 도착 · 입국 수속 후 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Seattle · board Royal Caribbean Voyager of the Seas — Depart Incheon International Airport on Delta Air Lines (DL) · Arrive Seattle · check in for Royal Caribbean Voyager of the Seas · sets sail",
   "Day 2 Call at Juneau — Call at Juneau · shore excursion included",
   "Day 3 Call at Skagway — Call at Skagway · shore excursion included",
   "Day 4 Skagway (overnight in port) — At Skagway · overnight aboard · free time ashore",
   "Day 5 At sea — Free time aboard — dining, pools, shows",
   "Day 6 Call at Endicott Arm — Call at Endicott Arm · shore excursion included",
   "Day 7 Call at Victoria — Call at Victoria · shore excursion included",
   "Day 8 At sea — Free time aboard — dining, pools, shows",
   "Day 9 Disembark Seattle · fly home — Disembark Royal Caribbean Voyager of the Seas · transfer to the airport · Depart on Delta Air Lines (DL) (overnight flight)",
   "Day 10 Arrive Incheon — Arrive Incheon International Airport · immigration · tour ends"
  ],
  "inc": [
   "왕복 항공료 — 델타항공(DL) 인천 ↔ 시애틀",
   "크루즈 선실 8박 — 로얄캐리비안 보이저 내측 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)",
   "전 일정 기항지 관광",
   "선박 Tax(항만세)",
   "선내 팁"
  ],
  "incEn": [
   "Return air fare — Delta Air Lines (DL) Incheon ↔ Seattle",
   "Cruise cabin, 8 nights — Royal Caribbean Voyager of the Seas, Inside (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)",
   "Shore excursions throughout",
   "Port taxes",
   "Onboard gratuities"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#알래스카",
   "#로얄캐리비안보이저"
  ],
  "dep": {
   "ko": "2027.6.10",
   "en": "2027.6.10"
  },
  "city": {
   "ko": "시애틀",
   "en": "Seattle"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-ALASKA3",
  "ko": "[알래스카 8박10일] MSC 월드유로파 — 시애틀 · 주노 · 스캐그웨이 · 엔디콧 암 · 빅토리아",
  "en": "[Alaska 8N10D] MSC World Europa — Seattle · Juneau · Skagway · Endicott Arm · Victoria",
  "region": "cruise",
  "subregion": "alaska",
  "style": [
   "senior",
   "family"
  ],
  "days": 10,
  "nights": 8,
  "dur": "",
  "price": null,
  "photo": "images/overseas/na02-a.webp",
  "badge": "알래스카 8박10일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "알래스카 크루즈 8박 10일 — MSC 월드유로파(21만톤)의 내측 객실로 시애틀 · 주노 · 스캐그웨이 · 엔디콧 암 · 빅토리아 코스를 도는 항해입니다. 델타항공(DL) 왕복 항공이 포함되고, 선박 Tax는 포함, 선내 팁은 포함, 기항지 관광은 포함. 출항일 2027.7.15.",
  "sumEn": "Alaska cruise, 8 nights / 10 days aboard MSC World Europa (210,000 GT) in Inside cabins, calling at Seattle · Juneau · Skagway · Endicott Arm · Victoria. Return flights with Delta Air Lines (DL) included; port taxes included, onboard gratuities included, shore excursions included. Departures: 2027.7.15.",
  "it": [
   "1일차 인천 → 시애틀 · MSC 월드유로파 탑승 — 인천국제공항 출발 · 델타항공(DL) 편 · 시애틀 도착 · MSC 월드유로파 탑승 수속 · 출항",
   "2일차 주노 기항 — 주노 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "3일차 스캐그웨이 기항 — 스캐그웨이 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "4일차 스캐그웨이 (선상 체류) — 스캐그웨이 기항 · 선상 체류 · 자유 관광",
   "5일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "6일차 엔디콧 암 기항 — 엔디콧함 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "7일차 빅토리아 기항 — 빅토리아 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "8일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "9일차 시애틀 하선 · 인천 출발 — MSC 월드유로파 하선 · 공항으로 이동 · 델타항공(DL) 편 출발 (기내 1박)",
   "10일차 인천 도착 — 인천국제공항 도착 · 입국 수속 후 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Seattle · board MSC World Europa — Depart Incheon International Airport on Delta Air Lines (DL) · Arrive Seattle · check in for MSC World Europa · sets sail",
   "Day 2 Call at Juneau — Call at Juneau · shore excursion included",
   "Day 3 Call at Skagway — Call at Skagway · shore excursion included",
   "Day 4 Skagway (overnight in port) — At Skagway · overnight aboard · free time ashore",
   "Day 5 At sea — Free time aboard — dining, pools, shows",
   "Day 6 Call at Endicott Arm — Call at Endicott Arm · shore excursion included",
   "Day 7 Call at Victoria — Call at Victoria · shore excursion included",
   "Day 8 At sea — Free time aboard — dining, pools, shows",
   "Day 9 Disembark Seattle · fly home — Disembark MSC World Europa · transfer to the airport · Depart on Delta Air Lines (DL) (overnight flight)",
   "Day 10 Arrive Incheon — Arrive Incheon International Airport · immigration · tour ends"
  ],
  "inc": [
   "왕복 항공료 — 델타항공(DL) 인천 ↔ 시애틀",
   "크루즈 선실 8박 — MSC 월드유로파 내측 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)",
   "전 일정 기항지 관광",
   "선박 Tax(항만세)",
   "선내 팁"
  ],
  "incEn": [
   "Return air fare — Delta Air Lines (DL) Incheon ↔ Seattle",
   "Cruise cabin, 8 nights — MSC World Europa, Inside (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)",
   "Shore excursions throughout",
   "Port taxes",
   "Onboard gratuities"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#알래스카",
   "#MSC월드유로파"
  ],
  "dep": {
   "ko": "2027.7.15",
   "en": "2027.7.15"
  },
  "city": {
   "ko": "시애틀",
   "en": "Seattle"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-NORWAY",
  "ko": "[노르웨이 피오르드 8박11일] MSC 유리비아 — 함부르크 · 킬 · 코펜하겐 · 해레쉴트 · 게이랑에르 · 알레순드 · 플롬 · 킬 · 함부르크",
  "en": "[Norwegian Fjords 8N11D] MSC Euribia — Hamburg · Kiel · Copenhagen · Hellesylt · Geiranger · Ålesund · Flåm · Kiel · Hamburg",
  "region": "cruise",
  "subregion": "nordic",
  "style": [
   "senior",
   "family"
  ],
  "days": 11,
  "nights": 8,
  "dur": "",
  "price": null,
  "photo": "images/overseas/no01-a.webp",
  "badge": "노르웨이 8박11일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "노르웨이 피오르드 크루즈 8박 11일 — MSC 유리비아(18만톤)의 내측 객실로 함부르크 · 킬 · 코펜하겐 · 해레쉴트 · 게이랑에르 · 알레순드 · 플롬 · 킬 · 함부르크 코스를 도는 항해입니다. 에미레이트항공(EK) 왕복 항공이 포함되고, 선박 Tax는 포함, 선내 팁은 포함, 기항지 관광은 포함. 출항일 2027.7.1.",
  "sumEn": "Norwegian Fjords cruise, 8 nights / 11 days aboard MSC Euribia (180,000 GT) in Inside cabins, calling at Hamburg · Kiel · Copenhagen · Hellesylt · Geiranger · Ålesund · Flåm · Kiel · Hamburg. Return flights with Emirates (EK) included; port taxes included, onboard gratuities included, shore excursions included. Departures: 2027.7.1.",
  "it": [
   "1일차 인천 → 함부르크 · MSC 유리비아 탑승 — 인천국제공항 출발 · 에미레이트항공(EK) 편 · 함부르크 도착 · MSC 유리비아 탑승 수속 · 출항",
   "2일차 킬 기항 — 킬 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "3일차 코펜하겐 기항 — 코펜하겐 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "4일차 해레쉴트 기항 — 해레쉴트 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "5일차 해레쉴트 (선상 체류) — 해레쉴트 기항 · 선상 체류 · 자유 관광",
   "6일차 게이랑에르 기항 — 게이랑에르 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "7일차 알레순드 기항 — 알레순드 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "8일차 플롬 기항 — 플롬 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "9일차 킬 기항 — 킬 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "10일차 함부르크 하선 · 인천 출발 — MSC 유리비아 하선 · 공항으로 이동 · 에미레이트항공(EK) 편 출발 (기내 1박)",
   "11일차 인천 도착 — 인천국제공항 도착 · 입국 수속 후 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Hamburg · board MSC Euribia — Depart Incheon International Airport on Emirates (EK) · Arrive Hamburg · check in for MSC Euribia · sets sail",
   "Day 2 Call at Kiel — Call at Kiel · shore excursion included",
   "Day 3 Call at Copenhagen — Call at Copenhagen · shore excursion included",
   "Day 4 Call at Hellesylt — Call at Hellesylt · shore excursion included",
   "Day 5 Hellesylt (overnight in port) — At Hellesylt · overnight aboard · free time ashore",
   "Day 6 Call at Geiranger — Call at Geiranger · shore excursion included",
   "Day 7 Call at Ålesund — Call at Ålesund · shore excursion included",
   "Day 8 Call at Flåm — Call at Flåm · shore excursion included",
   "Day 9 Call at Kiel — Call at Kiel · shore excursion included",
   "Day 10 Disembark Hamburg · fly home — Disembark MSC Euribia · transfer to the airport · Depart on Emirates (EK) (overnight flight)",
   "Day 11 Arrive Incheon — Arrive Incheon International Airport · immigration · tour ends"
  ],
  "inc": [
   "왕복 항공료 — 에미레이트항공(EK) 인천 ↔ 함부르크",
   "크루즈 선실 8박 — MSC 유리비아 내측 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)",
   "전 일정 기항지 관광",
   "선박 Tax(항만세)",
   "선내 팁"
  ],
  "incEn": [
   "Return air fare — Emirates (EK) Incheon ↔ Hamburg",
   "Cruise cabin, 8 nights — MSC Euribia, Inside (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)",
   "Shore excursions throughout",
   "Port taxes",
   "Onboard gratuities"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#노르웨이피오르드",
   "#MSC유리비아"
  ],
  "dep": {
   "ko": "2027.7.1",
   "en": "2027.7.1"
  },
  "city": {
   "ko": "함부르크",
   "en": "Hamburg"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-USWEST",
  "ko": "[미서부 8박11일] 로얄캐리비안 오베이션 — LA · 라스 · 페이지 · 카탈리나 · 엔세나다",
  "en": "[US West 8N11D] Royal Caribbean Ovation of the Seas — Los Angeles · Las Vegas · Page · Catalina Island · Ensenada",
  "region": "cruise",
  "subregion": "uswest",
  "style": [
   "senior",
   "family"
  ],
  "days": 11,
  "nights": 8,
  "dur": "",
  "price": null,
  "photo": "images/overseas/na04-a.webp",
  "badge": "미서부 8박11일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "미서부 크루즈 8박 11일 — 로얄캐리비안 오베이션(17만톤)의 발코니 객실로 LA · 라스 · 페이지 · 카탈리나 · 엔세나다 코스를 도는 항해입니다. 에어프레미아(YP) 왕복 항공이 포함되고, 선박 Tax는 포함, 선내 팁은 포함, 기항지 관광은 포함. 출항일 2027.4.8 · 4.15 · 5.6 · 5.13.",
  "sumEn": "US West cruise, 8 nights / 11 days aboard Royal Caribbean Ovation of the Seas (170,000 GT) in Balcony cabins, calling at Los Angeles · Las Vegas · Page · Catalina Island · Ensenada. Return flights with Air Premia (YP) included; port taxes included, onboard gratuities included, shore excursions included. Departures: 2027.4.8 · 2027.4.15 · 2027.5.6 · 2027.5.13.",
  "it": [
   "1일차 인천 → LA — 인천국제공항 출발 · 에어프레미아(YP) 편 · LA 도착 · 호텔 체크인 · 자유 시간",
   "2일차 LA 시내 관광 — 할리우드 · 그리피스 천문대 · 산타모니카 해변",
   "3일차 LA → 라스베이거스 — 전용차량으로 라스베이거스 이동 (약 4시간) · 라스베이거스 스트립 · 벨라지오 분수 야경",
   "4일차 그랜드캐년(페이지) → LA — 그랜드캐년 사우스림 · 앤텔로프 캐니언(선택) · 페이지 호수 · 후스벤드 · LA로 복귀",
   "5일차 LA · 크루즈 탑승 — 롱비치(또는 샌페드로) 항구로 이동 · 승선 수속 · 로얄캐리비안 오베이션 출항",
   "6일차 카탈리나섬 기항 — 카탈리나 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "7일차 엔세나다 기항 — 엔세나다 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "8일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "9일차 LA 하선 · 시내 관광 — 로얄캐리비안 오베이션 하선 · 공항/호텔로 이동 · LA 시내 자유 관광",
   "10일차 LA 출발 — 에어프레미아(YP) 편 LA 출발 (기내 1박)",
   "11일차 인천 도착 — 인천국제공항 도착 · 입국 수속 후 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Los Angeles — Depart Incheon International Airport on Air Premia (YP) · Arrive Los Angeles · hotel check-in · free time",
   "Day 2 Los Angeles sightseeing — Hollywood · Griffith Observatory · Santa Monica beach",
   "Day 3 Los Angeles → Las Vegas — Private transfer to Las Vegas (about 4 hours) · Las Vegas Strip · Bellagio fountains",
   "Day 4 Grand Canyon from Page → Los Angeles — Grand Canyon South Rim · Antelope Canyon (optional) · Lake Powell · Horseshoe Bend · drive back to Los Angeles",
   "Day 5 Los Angeles · board cruise — Transfer to the Long Beach (or San Pedro) cruise terminal · check-in · Royal Caribbean Ovation of the Seas sets sail",
   "Day 6 Catalina Island — Call at Catalina Island · shore excursion included",
   "Day 7 Ensenada — Call at Ensenada · shore excursion included",
   "Day 8 At sea — Free time aboard — dining, pools, shows",
   "Day 9 Disembark Los Angeles · sightseeing — Disembark Royal Caribbean Ovation of the Seas · transfer to airport or hotel · Free time in Los Angeles",
   "Day 10 Depart Los Angeles — Depart Los Angeles on Air Premia (YP) (overnight flight)",
   "Day 11 Arrive Incheon — Arrive Incheon International Airport · immigration · tour ends"
  ],
  "inc": [
   "왕복 항공료 — 에어프레미아(YP) 인천 ↔ LA",
   "크루즈 선실 8박 — 로얄캐리비안 오베이션 발코니 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)",
   "전 일정 기항지 관광",
   "선박 Tax(항만세)",
   "선내 팁"
  ],
  "incEn": [
   "Return air fare — Air Premia (YP) Incheon ↔ Los Angeles",
   "Cruise cabin, 8 nights — Royal Caribbean Ovation of the Seas, Balcony (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)",
   "Shore excursions throughout",
   "Port taxes",
   "Onboard gratuities"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#미서부",
   "#로얄캐리비안오베이션"
  ],
  "dep": {
   "ko": "2027.4.8 · 4.15 · 5.6 · 5.13",
   "en": "2027.4.8 · 2027.4.15 · 2027.5.6 · 2027.5.13"
  },
  "city": {
   "ko": "LA",
   "en": "Los Angeles"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-SG7A",
  "ko": "[동남아 5박7일] 로얄캐리비안 네비게이터 — 싱가포르 · 말레이시아 · 인도네시아",
  "en": "[Southeast Asia 5N7D] Royal Caribbean Navigator of the Seas — Singapore · Malaysia · Indonesia",
  "region": "cruise",
  "subregion": "sea",
  "style": [
   "senior",
   "family"
  ],
  "days": 7,
  "nights": 5,
  "dur": "",
  "price": null,
  "photo": "images/overseas/my01-a.webp",
  "badge": "동남아 5박7일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "동남아 크루즈 5박 7일 — 로얄캐리비안 네비게이터(14만톤)의 발코니 객실로 싱가포르 · 말레이시아 · 인도네시아 코스를 도는 항해입니다. 싱가포르항공(SQ, 예정) 왕복 항공이 포함되고, 선박 Tax는 포함, 선내 팁은 포함, 기항지 관광은 포함. 출항일 2026.12.6 · 2027.1.14 · 2027.3.8 · 2027.3.16.",
  "sumEn": "Southeast Asia cruise, 5 nights / 7 days aboard Royal Caribbean Navigator of the Seas (140,000 GT) in Balcony cabins, calling at Singapore · Malaysia · Indonesia. Return flights with Singapore Airlines (SQ, planned) included; port taxes included, onboard gratuities included, shore excursions included. Departures: 2026.12.6 · 2027.1.14 · 2027.3.8 · 2027.3.16.",
  "it": [
   "1일차 인천 → 싱가포르 · 로얄캐리비안 네비게이터 탑승 — 인천국제공항 출발 · 싱가포르항공(SQ, 예정) 편 · 싱가포르 도착 · 로얄캐리비안 네비게이터 탑승 수속 · 출항",
   "2일차 말레이시아 기항 — 말레이지아 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "3일차 말레이시아 (선상 체류) — 말레이시아 기항 · 선상 체류 · 자유 관광",
   "4일차 인도네시아 기항 — 인도네시아 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "5일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "6일차 싱가포르 하선 · 인천 출발 — 로얄캐리비안 네비게이터 하선 · 공항으로 이동 · 싱가포르항공(SQ, 예정) 편 출발 (기내 1박)",
   "7일차 인천 도착 — 인천국제공항 도착 · 입국 수속 후 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Singapore · board Royal Caribbean Navigator of the Seas — Depart Incheon International Airport on Singapore Airlines (SQ, planned) · Arrive Singapore · check in for Royal Caribbean Navigator of the Seas · sets sail",
   "Day 2 Call at Malaysia — Call at Malaysia · shore excursion included",
   "Day 3 Malaysia (overnight in port) — At Malaysia · overnight aboard · free time ashore",
   "Day 4 Call at Indonesia — Call at Indonesia · shore excursion included",
   "Day 5 At sea — Free time aboard — dining, pools, shows",
   "Day 6 Disembark Singapore · fly home — Disembark Royal Caribbean Navigator of the Seas · transfer to the airport · Depart on Singapore Airlines (SQ, planned) (overnight flight)",
   "Day 7 Arrive Incheon — Arrive Incheon International Airport · immigration · tour ends"
  ],
  "inc": [
   "왕복 항공료 — 싱가포르항공(SQ, 예정) 인천 ↔ 싱가포르",
   "크루즈 선실 5박 — 로얄캐리비안 네비게이터 발코니 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)",
   "전 일정 기항지 관광",
   "선박 Tax(항만세)",
   "선내 팁"
  ],
  "incEn": [
   "Return air fare — Singapore Airlines (SQ, planned) Incheon ↔ Singapore",
   "Cruise cabin, 5 nights — Royal Caribbean Navigator of the Seas, Balcony (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)",
   "Shore excursions throughout",
   "Port taxes",
   "Onboard gratuities"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#동남아",
   "#로얄캐리비안네비게이터"
  ],
  "dep": {
   "ko": "2026.12.6 · 2027.1.14 · 2027.3.8 · 2027.3.16",
   "en": "2026.12.6 · 2027.1.14 · 2027.3.8 · 2027.3.16"
  },
  "city": {
   "ko": "싱가포르",
   "en": "Singapore"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-SG7B",
  "ko": "[동남아 5박7일] 로얄캐리비안 네비게이터 — 싱가포르 · 말레이시아 · 태국",
  "en": "[Southeast Asia 5N7D] Royal Caribbean Navigator of the Seas — Singapore · Malaysia · Thailand",
  "region": "cruise",
  "subregion": "sea",
  "style": [
   "senior",
   "family"
  ],
  "days": 7,
  "nights": 5,
  "dur": "",
  "price": null,
  "photo": "images/overseas/my01-a.webp",
  "badge": "동남아 5박7일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "동남아 크루즈 5박 7일 — 로얄캐리비안 네비게이터(14만톤)의 발코니 객실로 싱가포르 · 말레이시아 · 태국 코스를 도는 항해입니다. 싱가포르항공(SQ, 예정) 왕복 항공이 포함되고, 선박 Tax는 포함, 선내 팁은 포함, 기항지 관광은 포함. 출항일 2027.1.18 · 1.27 · 1.31 · 3.27.",
  "sumEn": "Southeast Asia cruise, 5 nights / 7 days aboard Royal Caribbean Navigator of the Seas (140,000 GT) in Balcony cabins, calling at Singapore · Malaysia · Thailand. Return flights with Singapore Airlines (SQ, planned) included; port taxes included, onboard gratuities included, shore excursions included. Departures: 2027.1.18 · 2027.1.27 · 2027.1.31 · 2027.3.27.",
  "it": [
   "1일차 인천 → 싱가포르 · 로얄캐리비안 네비게이터 탑승 — 인천국제공항 출발 · 싱가포르항공(SQ, 예정) 편 · 싱가포르 도착 · 로얄캐리비안 네비게이터 탑승 수속 · 출항",
   "2일차 말레이시아 기항 — 말레이지아 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "3일차 말레이시아 (선상 체류) — 말레이시아 기항 · 선상 체류 · 자유 관광",
   "4일차 태국 기항 — 태국 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "5일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "6일차 싱가포르 하선 · 인천 출발 — 로얄캐리비안 네비게이터 하선 · 공항으로 이동 · 싱가포르항공(SQ, 예정) 편 출발 (기내 1박)",
   "7일차 인천 도착 — 인천국제공항 도착 · 입국 수속 후 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Singapore · board Royal Caribbean Navigator of the Seas — Depart Incheon International Airport on Singapore Airlines (SQ, planned) · Arrive Singapore · check in for Royal Caribbean Navigator of the Seas · sets sail",
   "Day 2 Call at Malaysia — Call at Malaysia · shore excursion included",
   "Day 3 Malaysia (overnight in port) — At Malaysia · overnight aboard · free time ashore",
   "Day 4 Call at Thailand — Call at Thailand · shore excursion included",
   "Day 5 At sea — Free time aboard — dining, pools, shows",
   "Day 6 Disembark Singapore · fly home — Disembark Royal Caribbean Navigator of the Seas · transfer to the airport · Depart on Singapore Airlines (SQ, planned) (overnight flight)",
   "Day 7 Arrive Incheon — Arrive Incheon International Airport · immigration · tour ends"
  ],
  "inc": [
   "왕복 항공료 — 싱가포르항공(SQ, 예정) 인천 ↔ 싱가포르",
   "크루즈 선실 5박 — 로얄캐리비안 네비게이터 발코니 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)",
   "전 일정 기항지 관광",
   "선박 Tax(항만세)",
   "선내 팁"
  ],
  "incEn": [
   "Return air fare — Singapore Airlines (SQ, planned) Incheon ↔ Singapore",
   "Cruise cabin, 5 nights — Royal Caribbean Navigator of the Seas, Balcony (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)",
   "Shore excursions throughout",
   "Port taxes",
   "Onboard gratuities"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#동남아",
   "#로얄캐리비안네비게이터"
  ],
  "dep": {
   "ko": "2027.1.18 · 1.27 · 1.31 · 3.27",
   "en": "2027.1.18 · 2027.1.27 · 2027.1.31 · 2027.3.27"
  },
  "city": {
   "ko": "싱가포르",
   "en": "Singapore"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-SG7C",
  "ko": "[동남아 5박7일] 로얄캐리비안 네비게이터 — 싱가포르 · 페낭 · 푸켓 · 싱가포르",
  "en": "[Southeast Asia 5N7D] Royal Caribbean Navigator of the Seas — Singapore · Penang · Phuket · Singapore",
  "region": "cruise",
  "subregion": "sea",
  "style": [
   "senior",
   "family"
  ],
  "days": 7,
  "nights": 5,
  "dur": "",
  "price": null,
  "photo": "images/overseas/id01-a.webp",
  "badge": "동남아 5박7일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "동남아 크루즈 5박 7일 — 로얄캐리비안 네비게이터(14만톤)의 내측 · 오션뷰 · 발코니 객실로 싱가포르 · 페낭 · 푸켓 · 싱가포르 코스를 도는 항해입니다. 싱가포르항공(SQ, 예정) 왕복 항공이 포함되고, 선박 Tax는 출항일별 상이, 선내 팁은 포함, 기항지 관광은 포함. 출항일 2027.6.16 · 7.28 · 8.1 · 8.9 · 8.22 · 8.30 · 9.3 · 9.7 · 9.11 · 9.15 · 9.22.",
  "sumEn": "Southeast Asia cruise, 5 nights / 7 days aboard Royal Caribbean Navigator of the Seas (140,000 GT) in Inside · Ocean View · Balcony cabins, calling at Singapore · Penang · Phuket · Singapore. Return flights with Singapore Airlines (SQ, planned) included; port taxes varies by departure, onboard gratuities included, shore excursions included. Departures: 2027.6.16 · 2027.7.28 · 2027.8.1 · 2027.8.9 · 2027.8.22 · 2027.8.30 · 2027.9.3 · 2027.9.7 · 2027.9.11 · 2027.9.15 · 2027.9.22.",
  "it": [
   "1일차 인천 → 싱가포르 · 로얄캐리비안 네비게이터 탑승 — 인천국제공항 출발 · 싱가포르항공(SQ, 예정) 편 · 싱가포르 도착 · 로얄캐리비안 네비게이터 탑승 수속 · 출항",
   "2일차 페낭 기항 — 페낭 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "3일차 푸켓 기항 — 푸켓 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "4일차 푸켓 (선상 체류) — 푸켓 기항 · 선상 체류 · 자유 관광",
   "5일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "6일차 싱가포르 하선 · 인천 출발 — 로얄캐리비안 네비게이터 하선 · 공항으로 이동 · 싱가포르항공(SQ, 예정) 편 출발 (기내 1박)",
   "7일차 인천 도착 — 인천국제공항 도착 · 입국 수속 후 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Singapore · board Royal Caribbean Navigator of the Seas — Depart Incheon International Airport on Singapore Airlines (SQ, planned) · Arrive Singapore · check in for Royal Caribbean Navigator of the Seas · sets sail",
   "Day 2 Call at Penang — Call at Penang · shore excursion included",
   "Day 3 Call at Phuket — Call at Phuket · shore excursion included",
   "Day 4 Phuket (overnight in port) — At Phuket · overnight aboard · free time ashore",
   "Day 5 At sea — Free time aboard — dining, pools, shows",
   "Day 6 Disembark Singapore · fly home — Disembark Royal Caribbean Navigator of the Seas · transfer to the airport · Depart on Singapore Airlines (SQ, planned) (overnight flight)",
   "Day 7 Arrive Incheon — Arrive Incheon International Airport · immigration · tour ends"
  ],
  "inc": [
   "왕복 항공료 — 싱가포르항공(SQ, 예정) 인천 ↔ 싱가포르",
   "크루즈 선실 5박 — 로얄캐리비안 네비게이터 내측 · 오션뷰 · 발코니 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)",
   "전 일정 기항지 관광",
   "선내 팁"
  ],
  "incEn": [
   "Return air fare — Singapore Airlines (SQ, planned) Incheon ↔ Singapore",
   "Cruise cabin, 5 nights — Royal Caribbean Navigator of the Seas, Inside · Ocean View · Balcony (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)",
   "Shore excursions throughout",
   "Onboard gratuities"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "선박 Tax — 출항일별 포함/불포함 상이",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Port taxes — varies by departure (included or not)",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#동남아",
   "#로얄캐리비안네비게이터"
  ],
  "dep": {
   "ko": "2027.6.16 · 7.28 · 8.1 · 8.9 · 8.22 · 8.30 · 9.3 · 9.7 · 9.11 · 9.15 · 9.22",
   "en": "2027.6.16 · 2027.7.28 · 2027.8.1 · 2027.8.9 · 2027.8.22 · 2027.8.30 · 2027.9.3 · 2027.9.7 · 2027.9.11 · 2027.9.15 · 2027.9.22"
  },
  "city": {
   "ko": "싱가포르",
   "en": "Singapore"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-SG7D",
  "ko": "[동남아 5박7일] 로얄캐리비안 네비게이터 — 싱가포르 · 쿠알라룸푸르 · 페낭 · 싱가포르",
  "en": "[Southeast Asia 5N7D] Royal Caribbean Navigator of the Seas — Singapore · Kuala Lumpur · Penang · Singapore",
  "region": "cruise",
  "subregion": "sea",
  "style": [
   "senior",
   "family"
  ],
  "days": 7,
  "nights": 5,
  "dur": "",
  "price": null,
  "photo": "images/overseas/my01-a.webp",
  "badge": "동남아 5박7일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "동남아 크루즈 5박 7일 — 로얄캐리비안 네비게이터(14만톤)의 내측 · 발코니 객실로 싱가포르 · 쿠알라룸푸르 · 페낭 · 싱가포르 코스를 도는 항해입니다. 싱가포르항공(SQ, 예정) 왕복 항공이 포함되고, 선박 Tax는 불포함, 선내 팁은 예약 시 안내, 기항지 관광은 포함. 출항일 2027.8.5.",
  "sumEn": "Southeast Asia cruise, 5 nights / 7 days aboard Royal Caribbean Navigator of the Seas (140,000 GT) in Inside · Balcony cabins, calling at Singapore · Kuala Lumpur · Penang · Singapore. Return flights with Singapore Airlines (SQ, planned) included; port taxes not included, onboard gratuities advised at booking, shore excursions included. Departures: 2027.8.5.",
  "it": [
   "1일차 인천 → 싱가포르 · 로얄캐리비안 네비게이터 탑승 — 인천국제공항 출발 · 싱가포르항공(SQ, 예정) 편 · 싱가포르 도착 · 로얄캐리비안 네비게이터 탑승 수속 · 출항",
   "2일차 쿠알라룸푸르 기항 — 쿠알라룸푸르 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "3일차 쿠알라룸푸르 (선상 체류) — 쿠알라룸푸르 기항 · 선상 체류 · 자유 관광",
   "4일차 페낭 기항 — 페낭 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "5일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "6일차 싱가포르 하선 · 인천 출발 — 로얄캐리비안 네비게이터 하선 · 공항으로 이동 · 싱가포르항공(SQ, 예정) 편 출발 (기내 1박)",
   "7일차 인천 도착 — 인천국제공항 도착 · 입국 수속 후 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Singapore · board Royal Caribbean Navigator of the Seas — Depart Incheon International Airport on Singapore Airlines (SQ, planned) · Arrive Singapore · check in for Royal Caribbean Navigator of the Seas · sets sail",
   "Day 2 Call at Kuala Lumpur — Call at Kuala Lumpur · shore excursion included",
   "Day 3 Kuala Lumpur (overnight in port) — At Kuala Lumpur · overnight aboard · free time ashore",
   "Day 4 Call at Penang — Call at Penang · shore excursion included",
   "Day 5 At sea — Free time aboard — dining, pools, shows",
   "Day 6 Disembark Singapore · fly home — Disembark Royal Caribbean Navigator of the Seas · transfer to the airport · Depart on Singapore Airlines (SQ, planned) (overnight flight)",
   "Day 7 Arrive Incheon — Arrive Incheon International Airport · immigration · tour ends"
  ],
  "inc": [
   "왕복 항공료 — 싱가포르항공(SQ, 예정) 인천 ↔ 싱가포르",
   "크루즈 선실 5박 — 로얄캐리비안 네비게이터 내측 · 발코니 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)",
   "전 일정 기항지 관광"
  ],
  "incEn": [
   "Return air fare — Singapore Airlines (SQ, planned) Incheon ↔ Singapore",
   "Cruise cabin, 5 nights — Royal Caribbean Navigator of the Seas, Inside · Balcony (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)",
   "Shore excursions throughout"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "선박 Tax(항만세)",
   "선내 팁 — 예약 시 안내",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Port taxes",
   "Onboard gratuities — advised at booking",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#동남아",
   "#로얄캐리비안네비게이터"
  ],
  "dep": {
   "ko": "2027.8.5",
   "en": "2027.8.5"
  },
  "city": {
   "ko": "싱가포르",
   "en": "Singapore"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-SG7E",
  "ko": "[동남아 5박7일] 로얄캐리비안 네비게이터 — 싱가포르 · 호치민 · 싱가포르",
  "en": "[Southeast Asia 5N7D] Royal Caribbean Navigator of the Seas — Singapore · Ho Chi Minh City · Singapore",
  "region": "cruise",
  "subregion": "sea",
  "style": [
   "senior",
   "family"
  ],
  "days": 7,
  "nights": 5,
  "dur": "",
  "price": null,
  "photo": "images/outbound-hongkong.webp",
  "badge": "동남아 5박7일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "동남아 크루즈 5박 7일 — 로얄캐리비안 네비게이터(14만톤)의 내측 · 발코니 객실로 싱가포르 · 호치민 · 싱가포르 코스를 도는 항해입니다. 싱가포르항공(SQ, 예정) 왕복 항공이 포함되고, 선박 Tax는 출항일별 상이, 선내 팁은 포함, 기항지 관광은 포함. 출항일 2027.8.26.",
  "sumEn": "Southeast Asia cruise, 5 nights / 7 days aboard Royal Caribbean Navigator of the Seas (140,000 GT) in Inside · Balcony cabins, calling at Singapore · Ho Chi Minh City · Singapore. Return flights with Singapore Airlines (SQ, planned) included; port taxes varies by departure, onboard gratuities included, shore excursions included. Departures: 2027.8.26.",
  "it": [
   "1일차 인천 → 싱가포르 · 로얄캐리비안 네비게이터 탑승 — 인천국제공항 출발 · 싱가포르항공(SQ, 예정) 편 · 싱가포르 도착 · 로얄캐리비안 네비게이터 탑승 수속 · 출항",
   "2일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "3일차 호치민 기항 — 호치민 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "4일차 호치민 (선상 체류) — 호치민 기항 · 선상 체류 · 자유 관광",
   "5일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "6일차 싱가포르 하선 · 인천 출발 — 로얄캐리비안 네비게이터 하선 · 공항으로 이동 · 싱가포르항공(SQ, 예정) 편 출발 (기내 1박)",
   "7일차 인천 도착 — 인천국제공항 도착 · 입국 수속 후 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Singapore · board Royal Caribbean Navigator of the Seas — Depart Incheon International Airport on Singapore Airlines (SQ, planned) · Arrive Singapore · check in for Royal Caribbean Navigator of the Seas · sets sail",
   "Day 2 At sea — Free time aboard — dining, pools, shows",
   "Day 3 Call at Ho Chi Minh City — Call at Ho Chi Minh City · shore excursion included",
   "Day 4 Ho Chi Minh City (overnight in port) — At Ho Chi Minh City · overnight aboard · free time ashore",
   "Day 5 At sea — Free time aboard — dining, pools, shows",
   "Day 6 Disembark Singapore · fly home — Disembark Royal Caribbean Navigator of the Seas · transfer to the airport · Depart on Singapore Airlines (SQ, planned) (overnight flight)",
   "Day 7 Arrive Incheon — Arrive Incheon International Airport · immigration · tour ends"
  ],
  "inc": [
   "왕복 항공료 — 싱가포르항공(SQ, 예정) 인천 ↔ 싱가포르",
   "크루즈 선실 5박 — 로얄캐리비안 네비게이터 내측 · 발코니 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)",
   "전 일정 기항지 관광",
   "선내 팁"
  ],
  "incEn": [
   "Return air fare — Singapore Airlines (SQ, planned) Incheon ↔ Singapore",
   "Cruise cabin, 5 nights — Royal Caribbean Navigator of the Seas, Inside · Balcony (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)",
   "Shore excursions throughout",
   "Onboard gratuities"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "선박 Tax — 출항일별 포함/불포함 상이",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Port taxes — varies by departure (included or not)",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#동남아",
   "#로얄캐리비안네비게이터"
  ],
  "dep": {
   "ko": "2027.8.26",
   "en": "2027.8.26"
  },
  "city": {
   "ko": "싱가포르",
   "en": "Singapore"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-SG8",
  "ko": "[동남아 6박8일] 로얄캐리비안 네비게이터 — 싱가포르 · 페낭 · 푸켓 · 싱가포르",
  "en": "[Southeast Asia 6N8D] Royal Caribbean Navigator of the Seas — Singapore · Penang · Phuket · Singapore",
  "region": "cruise",
  "subregion": "sea",
  "style": [
   "senior",
   "family"
  ],
  "days": 8,
  "nights": 6,
  "dur": "",
  "price": null,
  "photo": "images/overseas/my01-a.webp",
  "badge": "동남아 6박8일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "동남아 크루즈 6박 8일 — 로얄캐리비안 네비게이터(14만톤)의 내측 · 발코니 객실로 싱가포르 · 페낭 · 푸켓 · 싱가포르 코스를 도는 항해입니다. 싱가포르항공(SQ, 예정) 왕복 항공이 포함되고, 선박 Tax는 포함, 선내 팁은 포함, 기항지 관광은 포함. 출항일 2027.5.23.",
  "sumEn": "Southeast Asia cruise, 6 nights / 8 days aboard Royal Caribbean Navigator of the Seas (140,000 GT) in Inside · Balcony cabins, calling at Singapore · Penang · Phuket · Singapore. Return flights with Singapore Airlines (SQ, planned) included; port taxes included, onboard gratuities included, shore excursions included. Departures: 2027.5.23.",
  "it": [
   "1일차 인천 → 싱가포르 · 로얄캐리비안 네비게이터 탑승 — 인천국제공항 출발 · 싱가포르항공(SQ, 예정) 편 · 싱가포르 도착 · 로얄캐리비안 네비게이터 탑승 수속 · 출항",
   "2일차 페낭 기항 — 페낭 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "3일차 푸켓 기항 — 푸켓 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "4일차 푸켓 (선상 체류) — 푸켓 기항 · 선상 체류 · 자유 관광",
   "5일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "6일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "7일차 싱가포르 하선 · 인천 출발 — 로얄캐리비안 네비게이터 하선 · 공항으로 이동 · 싱가포르항공(SQ, 예정) 편 출발 (기내 1박)",
   "8일차 인천 도착 — 인천국제공항 도착 · 입국 수속 후 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Singapore · board Royal Caribbean Navigator of the Seas — Depart Incheon International Airport on Singapore Airlines (SQ, planned) · Arrive Singapore · check in for Royal Caribbean Navigator of the Seas · sets sail",
   "Day 2 Call at Penang — Call at Penang · shore excursion included",
   "Day 3 Call at Phuket — Call at Phuket · shore excursion included",
   "Day 4 Phuket (overnight in port) — At Phuket · overnight aboard · free time ashore",
   "Day 5 At sea — Free time aboard — dining, pools, shows",
   "Day 6 At sea — Free time aboard — dining, pools, shows",
   "Day 7 Disembark Singapore · fly home — Disembark Royal Caribbean Navigator of the Seas · transfer to the airport · Depart on Singapore Airlines (SQ, planned) (overnight flight)",
   "Day 8 Arrive Incheon — Arrive Incheon International Airport · immigration · tour ends"
  ],
  "inc": [
   "왕복 항공료 — 싱가포르항공(SQ, 예정) 인천 ↔ 싱가포르",
   "크루즈 선실 6박 — 로얄캐리비안 네비게이터 내측 · 발코니 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)",
   "전 일정 기항지 관광",
   "선박 Tax(항만세)",
   "선내 팁"
  ],
  "incEn": [
   "Return air fare — Singapore Airlines (SQ, planned) Incheon ↔ Singapore",
   "Cruise cabin, 6 nights — Royal Caribbean Navigator of the Seas, Inside · Balcony (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)",
   "Shore excursions throughout",
   "Port taxes",
   "Onboard gratuities"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#동남아",
   "#로얄캐리비안네비게이터"
  ],
  "dep": {
   "ko": "2027.5.23",
   "en": "2027.5.23"
  },
  "city": {
   "ko": "싱가포르",
   "en": "Singapore"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-GENTING",
  "ko": "[동남아 4박6일] 겐팅 드림 — 싱가포르 · 태국 · 싱가포르",
  "en": "[Southeast Asia 4N6D] Genting Dream — Singapore · Thailand · Singapore",
  "region": "cruise",
  "subregion": "sea",
  "style": [
   "senior",
   "family"
  ],
  "days": 6,
  "nights": 4,
  "dur": "",
  "price": null,
  "photo": "images/outbound-bangkok.webp",
  "badge": "동남아 4박6일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "동남아 크루즈 4박 6일 — 겐팅 드림(15만톤)의 발코니 객실로 싱가포르 · 태국 · 싱가포르 코스를 도는 항해입니다. 제주항공(7C) 왕복 항공이 포함되고, 선박 Tax는 포함, 선내 팁은 불포함, 기항지 관광은 포함. 출항일 2026.12.7.",
  "sumEn": "Southeast Asia cruise, 4 nights / 6 days aboard Genting Dream (150,000 GT) in Balcony cabins, calling at Singapore · Thailand · Singapore. Return flights with Jeju Air (7C) included; port taxes included, onboard gratuities not included, shore excursions included. Departures: 2026.12.7.",
  "it": [
   "1일차 인천 → 싱가포르 · 겐팅 드림 탑승 — 인천국제공항 출발 · 제주항공(7C) 편 · 싱가포르 도착 · 겐팅 드림 탑승 수속 · 출항",
   "2일차 태국 기항 — 태국 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "3일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "4일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "5일차 싱가포르 하선 · 인천 출발 — 겐팅 드림 하선 · 공항으로 이동 · 제주항공(7C) 편 출발 (기내 1박)",
   "6일차 인천 도착 — 인천국제공항 도착 · 입국 수속 후 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Singapore · board Genting Dream — Depart Incheon International Airport on Jeju Air (7C) · Arrive Singapore · check in for Genting Dream · sets sail",
   "Day 2 Call at Thailand — Call at Thailand · shore excursion included",
   "Day 3 At sea — Free time aboard — dining, pools, shows",
   "Day 4 At sea — Free time aboard — dining, pools, shows",
   "Day 5 Disembark Singapore · fly home — Disembark Genting Dream · transfer to the airport · Depart on Jeju Air (7C) (overnight flight)",
   "Day 6 Arrive Incheon — Arrive Incheon International Airport · immigration · tour ends"
  ],
  "inc": [
   "왕복 항공료 — 제주항공(7C) 인천 ↔ 싱가포르",
   "크루즈 선실 4박 — 겐팅 드림 발코니 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)",
   "전 일정 기항지 관광",
   "선박 Tax(항만세)"
  ],
  "incEn": [
   "Return air fare — Jeju Air (7C) Incheon ↔ Singapore",
   "Cruise cabin, 4 nights — Genting Dream, Balcony (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)",
   "Shore excursions throughout",
   "Port taxes"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "선내 팁",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Onboard gratuities",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#동남아",
   "#겐팅드림"
  ],
  "dep": {
   "ko": "2026.12.7",
   "en": "2026.12.7"
  },
  "city": {
   "ko": "싱가포르",
   "en": "Singapore"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-DISNEY",
  "ko": "[동남아 4박6일] 디즈니 어드벤처 — 싱가포르 출항",
  "en": "[Southeast Asia 4N6D] Disney Adventure — From Singapore",
  "region": "cruise",
  "subregion": "sea",
  "style": [
   "senior",
   "family"
  ],
  "days": 6,
  "nights": 4,
  "dur": "",
  "price": null,
  "photo": "images/outbound-hongkong.webp",
  "badge": "동남아 4박6일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "동남아 크루즈 4박 6일 — 디즈니 어드벤처(21만톤)의 내측 객실로 싱가포르에서 출항하는 항해입니다. 싱가포르항공(SQ, 예정) 왕복 항공이 포함되고, 선박 Tax는 불포함, 선내 팁은 불포함, 기항지 관광은 포함. 기항지는 선사 일정 확정 시 안내합니다. 출항일 2027.5.2.",
  "sumEn": "Southeast Asia cruise, 4 nights / 6 days aboard Disney Adventure (210,000 GT) in Inside cabins, departing Singapore. Return flights with Singapore Airlines (SQ, planned) included; port taxes not included, onboard gratuities not included, shore excursions included. Ports of call are advised once the cruise line publishes the schedule. Departures: 2027.5.2.",
  "it": [
   "1일차 인천 → 싱가포르 · 디즈니 어드벤처 탑승 — 인천국제공항 출발 · 싱가포르항공(SQ, 예정) 편 · 싱가포르 도착 · 크루즈 탑승 수속 · 출항",
   "2일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "3일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "4일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "5일차 싱가포르 하선 · 인천 출발 — 디즈니 어드벤처 하선 · 공항으로 이동 · 싱가포르항공(SQ, 예정) 편 출발 (기내 1박)",
   "6일차 인천 도착 — 인천국제공항 도착 · 입국 수속 후 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Singapore · board Disney Adventure — Depart Incheon International Airport on Singapore Airlines (SQ, planned) · Arrive Singapore · check in for the cruise · sets sail",
   "Day 2 At sea — Free time aboard — dining, pools, shows",
   "Day 3 At sea — Free time aboard — dining, pools, shows",
   "Day 4 At sea — Free time aboard — dining, pools, shows",
   "Day 5 Disembark Singapore · fly home — Disembark Disney Adventure · transfer to the airport · Depart on Singapore Airlines (SQ, planned) (overnight flight)",
   "Day 6 Arrive Incheon — Arrive Incheon International Airport · immigration · tour ends"
  ],
  "inc": [
   "왕복 항공료 — 싱가포르항공(SQ, 예정) 인천 ↔ 싱가포르",
   "크루즈 선실 4박 — 디즈니 어드벤처 내측 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)",
   "전 일정 기항지 관광"
  ],
  "incEn": [
   "Return air fare — Singapore Airlines (SQ, planned) Incheon ↔ Singapore",
   "Cruise cabin, 4 nights — Disney Adventure, Inside (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)",
   "Shore excursions throughout"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "선박 Tax(항만세)",
   "선내 팁",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Port taxes",
   "Onboard gratuities",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#동남아",
   "#디즈니어드벤처"
  ],
  "dep": {
   "ko": "2027.5.2",
   "en": "2027.5.2"
  },
  "city": {
   "ko": "싱가포르",
   "en": "Singapore"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-BELL5",
  "ko": "[일본 4박5일] MSC 벨리시마 — 도쿄 · 가고시마 · 인천",
  "en": "[Japan 4N5D] MSC Bellissima — Tokyo · Kagoshima · Incheon",
  "region": "cruise",
  "subregion": "japan",
  "style": [
   "senior",
   "family"
  ],
  "days": 5,
  "nights": 4,
  "dur": "",
  "price": null,
  "photo": "images/overseas/jp01-a.webp",
  "badge": "일본 4박5일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "일본 크루즈 4박 5일 — MSC 벨리시마(17만톤)의 내측 · 발코니 객실로 도쿄 · 가고시마 · 인천 코스를 도는 항해입니다. 아시아나항공(OZ) 편도 항공(인천→도쿄)이 포함되고, 선박 Tax는 포함, 선내 팁은 불포함, 기항지 관광은 포함. 출항일 2027.6.10.",
  "sumEn": "Japan cruise, 4 nights / 5 days aboard MSC Bellissima (170,000 GT) in Inside · Balcony cabins, calling at Tokyo · Kagoshima · Incheon. One-way flight with Asiana Airlines (OZ) (Incheon → Tokyo) included; port taxes included, onboard gratuities not included, shore excursions included. Departures: 2027.6.10.",
  "it": [
   "1일차 인천 → 도쿄 · MSC 벨리시마 탑승 — 인천국제공항 출발 · 아시아나항공(OZ) 편 · 도쿄 도착 · MSC 벨리시마 탑승 수속 · 출항",
   "2일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "3일차 가고시마 기항 — 가고시마 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "4일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "5일차 인천 도착 · 하선 — 인천항 도착 · 하선 · 입국 수속 후 해산"
  ],
  "itEn": [
   "Day 1 Incheon → Tokyo · board MSC Bellissima — Depart Incheon International Airport on Asiana Airlines (OZ) · Arrive Tokyo · check in for MSC Bellissima · sets sail",
   "Day 2 At sea — Free time aboard — dining, pools, shows",
   "Day 3 Call at Kagoshima — Call at Kagoshima · shore excursion included",
   "Day 4 At sea — Free time aboard — dining, pools, shows",
   "Day 5 Arrive Incheon · disembark — Arrive Incheon port · disembark · immigration · tour ends"
  ],
  "inc": [
   "편도 항공 — 아시아나항공(OZ) 인천 → 도쿄",
   "크루즈 선실 4박 — MSC 벨리시마 내측 · 발코니 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)",
   "전 일정 기항지 관광",
   "선박 Tax(항만세)"
  ],
  "incEn": [
   "One-way flight Incheon → Tokyo with Asiana Airlines (OZ)",
   "Cruise cabin, 4 nights — MSC Bellissima, Inside · Balcony (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)",
   "Shore excursions throughout",
   "Port taxes"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "선내 팁",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Onboard gratuities",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#일본",
   "#MSC벨리시마"
  ],
  "dep": {
   "ko": "2027.6.10",
   "en": "2027.6.10"
  },
  "city": {
   "ko": "도쿄",
   "en": "Tokyo"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-KR-BELL5",
  "ko": "[한국출발 4박5일] MSC 벨리시마 — 부산 · 상해 · 제주 · 부산",
  "en": "[Departing Korea 4N5D] MSC Bellissima — Busan · Shanghai · Jeju · Busan",
  "region": "cruise",
  "subregion": "korea",
  "style": [
   "senior",
   "family"
  ],
  "days": 5,
  "nights": 4,
  "dur": "",
  "price": null,
  "photo": "images/dom-busan.webp",
  "badge": "한국출발 4박5일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "한국출발 크루즈 4박 5일 — 부산에서 출발해 부산 · 상해 · 제주 · 부산 코스를 도는 MSC 벨리시마(17만톤) 항해입니다. 객실은 발코니, 선박 Tax는 포함, 선내 팁은 불포함, 기항지 관광은 포함. 출항일 2027.8.18 · 8.22.",
  "sumEn": "Cruise from Korea, 4 nights / 5 days — depart Busan aboard MSC Bellissima (170,000 GT) and call at Busan · Shanghai · Jeju · Busan. Cabins: Balcony; port taxes included, onboard gratuities not included, shore excursions included. Departures: 2027.8.18 · 2027.8.22.",
  "it": [
   "1일차 부산 출항 · MSC 벨리시마 탑승 — 부산 국제여객터미널 집합 · 승선 수속 · 크루즈 출항 · 선상 석식",
   "2일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "3일차 상해 기항 — 상해 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "4일차 제주 기항 — 제주 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "5일차 부산 도착 · 하선 — 부산 도착 · 하선 · 해산"
  ],
  "itEn": [
   "Day 1 Depart Busan · board MSC Bellissima — Meet at Busan international passenger terminal · boarding · Cruise sets sail · dinner aboard",
   "Day 2 At sea — Free time aboard — dining, pools, shows",
   "Day 3 Call at Shanghai — Call at Shanghai · shore excursion included",
   "Day 4 Call at Jeju — Call at Jeju · shore excursion included",
   "Day 5 Arrive Busan · disembark — Arrive Busan, disembark, tour ends"
  ],
  "inc": [
   "크루즈 선실 4박 — MSC 벨리시마 발코니 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)",
   "전 일정 기항지 관광",
   "선박 Tax(항만세)"
  ],
  "incEn": [
   "Cruise cabin, 4 nights — MSC Bellissima, Balcony (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)",
   "Shore excursions throughout",
   "Port taxes"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "선내 팁",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Onboard gratuities",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#한국출발",
   "#MSC벨리시마",
   "#한국출발"
  ],
  "dep": {
   "ko": "2027.8.18 · 8.22",
   "en": "2027.8.18 · 2027.8.22"
  },
  "city": {
   "ko": "부산",
   "en": "Busan"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-KR-BELL7",
  "ko": "[한국출발 6박7일] MSC 벨리시마 — 부산 · 사세보 · 상해 · 가고시마 · 부산",
  "en": "[Departing Korea 6N7D] MSC Bellissima — Busan · Sasebo · Shanghai · Kagoshima · Busan",
  "region": "cruise",
  "subregion": "korea",
  "style": [
   "senior",
   "family"
  ],
  "days": 7,
  "nights": 6,
  "dur": "",
  "price": null,
  "photo": "images/dom-busan.webp",
  "badge": "한국출발 6박7일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "한국출발 크루즈 6박 7일 — 부산에서 출발해 부산 · 사세보 · 상해 · 가고시마 · 부산 코스를 도는 MSC 벨리시마(17만톤) 항해입니다. 객실은 발코니, 선박 Tax는 출항일별 상이, 선내 팁은 불포함, 기항지 관광은 포함. 출항일 2027.8.26.",
  "sumEn": "Cruise from Korea, 6 nights / 7 days — depart Busan aboard MSC Bellissima (170,000 GT) and call at Busan · Sasebo · Shanghai · Kagoshima · Busan. Cabins: Balcony; port taxes varies by departure, onboard gratuities not included, shore excursions included. Departures: 2027.8.26.",
  "it": [
   "1일차 부산 출항 · MSC 벨리시마 탑승 — 부산 국제여객터미널 집합 · 승선 수속 · 크루즈 출항 · 선상 석식",
   "2일차 사세보 기항 — 사세보 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "3일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "4일차 상해 기항 — 상해 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "5일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "6일차 가고시마 기항 — 가고시마 기항 · 기항지 관광 포함 (전 일정 기항지 관광 포함)",
   "7일차 부산 도착 · 하선 — 부산 도착 · 하선 · 해산"
  ],
  "itEn": [
   "Day 1 Depart Busan · board MSC Bellissima — Meet at Busan international passenger terminal · boarding · Cruise sets sail · dinner aboard",
   "Day 2 Call at Sasebo — Call at Sasebo · shore excursion included",
   "Day 3 At sea — Free time aboard — dining, pools, shows",
   "Day 4 Call at Shanghai — Call at Shanghai · shore excursion included",
   "Day 5 At sea — Free time aboard — dining, pools, shows",
   "Day 6 Call at Kagoshima — Call at Kagoshima · shore excursion included",
   "Day 7 Arrive Busan · disembark — Arrive Busan, disembark, tour ends"
  ],
  "inc": [
   "크루즈 선실 6박 — MSC 벨리시마 발코니 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)",
   "전 일정 기항지 관광"
  ],
  "incEn": [
   "Cruise cabin, 6 nights — MSC Bellissima, Balcony (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)",
   "Shore excursions throughout"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "선박 Tax — 출항일별 포함/불포함 상이",
   "선내 팁",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Port taxes — varies by departure (included or not)",
   "Onboard gratuities",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#한국출발",
   "#MSC벨리시마",
   "#한국출발"
  ],
  "dep": {
   "ko": "2027.8.26",
   "en": "2027.8.26"
  },
  "city": {
   "ko": "부산",
   "en": "Busan"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-KR-ADORA",
  "ko": "[한국출발 5박6일] 아도라 크루즈 — 부산 · 사세보 · 상해 · 부산",
  "en": "[Departing Korea 5N6D] Adora Cruises — Busan · Sasebo · Shanghai · Busan",
  "region": "cruise",
  "subregion": "korea",
  "style": [
   "senior",
   "family"
  ],
  "days": 6,
  "nights": 5,
  "dur": "",
  "price": null,
  "photo": "images/dom-busan.webp",
  "badge": "한국출발 5박6일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "한국출발 크루즈 5박 6일 — 부산에서 출발해 부산 · 사세보 · 상해 · 부산 코스를 도는 아도라 크루즈 항해입니다. 객실은 내측(클래식·프리미엄) · 오션뷰(클래식·프리미엄) · 발코니(클래식·프리미엄) · 스위트(베란다·그랜드), 선박 Tax는 불포함, 선내 팁은 불포함, 기항지 관광은 불포함. 출항일 2027.5.7 · 5.17.",
  "sumEn": "Cruise from Korea, 5 nights / 6 days — depart Busan aboard Adora Cruises and call at Busan · Sasebo · Shanghai · Busan. Cabins: Inside · Ocean View · Balcony · Suite (Classic / Premium / Veranda / Grand); port taxes not included, onboard gratuities not included, shore excursions not included. Departures: 2027.5.7 · 2027.5.17.",
  "it": [
   "1일차 부산 출항 · 아도라 크루즈 탑승 — 부산 국제여객터미널 집합 · 승선 수속 · 크루즈 출항 · 선상 석식",
   "2일차 사세보 기항 — 사세보 기항 · 기항지 관광은 불포함 (현지에서 선택)",
   "3일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "4일차 상해 기항 — 상해 기항 · 기항지 관광은 불포함 (현지에서 선택)",
   "5일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "6일차 부산 도착 · 하선 — 부산 도착 · 하선 · 해산"
  ],
  "itEn": [
   "Day 1 Depart Busan · board Adora Cruises — Meet at Busan international passenger terminal · boarding · Cruise sets sail · dinner aboard",
   "Day 2 Call at Sasebo — Call at Sasebo · shore excursions not included (optional locally)",
   "Day 3 At sea — Free time aboard — dining, pools, shows",
   "Day 4 Call at Shanghai — Call at Shanghai · shore excursions not included (optional locally)",
   "Day 5 At sea — Free time aboard — dining, pools, shows",
   "Day 6 Arrive Busan · disembark — Arrive Busan, disembark, tour ends"
  ],
  "inc": [
   "크루즈 선실 5박 — 아도라 크루즈 내측(클래식·프리미엄) · 오션뷰(클래식·프리미엄) · 발코니(클래식·프리미엄) · 스위트(베란다·그랜드) (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)"
  ],
  "incEn": [
   "Cruise cabin, 5 nights — Adora Cruises, Inside · Ocean View · Balcony · Suite (Classic / Premium / Veranda / Grand) (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "선박 Tax(항만세)",
   "선내 팁",
   "기항지 관광",
   "일본 여객세 (1인 3,000엔)",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Port taxes",
   "Onboard gratuities",
   "Shore excursions",
   "Japan passenger tax (JPY 3,000 per person)",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#한국출발",
   "#아도라크루즈",
   "#한국출발"
  ],
  "dep": {
   "ko": "2027.5.7 · 5.17",
   "en": "2027.5.7 · 2027.5.17"
  },
  "city": {
   "ko": "부산",
   "en": "Busan"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-KR-SEODO5A",
  "ko": "[한국출발 4박5일] 석도페리 — 군산 · 위해 · 연태 · 봉래 · 군산",
  "en": "[Departing Korea 4N5D] Shidao Ferry — Gunsan · Weihai · Yantai · Penglai · Gunsan",
  "region": "cruise",
  "subregion": "korea",
  "style": [
   "senior",
   "family"
  ],
  "days": 5,
  "nights": 4,
  "dur": "",
  "price": null,
  "photo": "images/outbound-europe.webp",
  "badge": "한국출발 4박5일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "한국출발 크루즈 4박 5일 — 군산에서 출발해 군산 · 위해 · 연태 · 봉래 · 군산 코스를 도는 석도페리 항해입니다. 객실은 객실 등급 별도 안내, 선박 Tax는 불포함, 선내 팁은 예약 시 안내, 기항지 관광은 예약 시 안내. 출항일 2026-10~12 매주 일요일 출항.",
  "sumEn": "Cruise from Korea, 4 nights / 5 days — depart Gunsan aboard Shidao Ferry and call at Gunsan · Weihai · Yantai · Penglai · Gunsan. Cabins: Cabin grade on request; port taxes not included, onboard gratuities advised at booking, shore excursions advised at booking. Departures: 2026-10~12 매주 일요일 출항.",
  "it": [
   "1일차 군산 출항 · 석도페리 탑승 — 군산 국제여객터미널 집합 · 승선 수속 · 크루즈 출항 · 선상 석식",
   "2일차 위해 기항 — 위해 기항 · 기항지 관광 포함 여부는 예약 시 안내",
   "3일차 연태 기항 — 연태 기항 · 기항지 관광 포함 여부는 예약 시 안내",
   "4일차 봉래 기항 — 봉래 기항 · 기항지 관광 포함 여부는 예약 시 안내",
   "5일차 군산 도착 · 하선 — 군산 도착 · 하선 · 해산"
  ],
  "itEn": [
   "Day 1 Depart Gunsan · board Shidao Ferry — Meet at Gunsan international passenger terminal · boarding · Cruise sets sail · dinner aboard",
   "Day 2 Call at Weihai — Call at Weihai · shore excursion details advised at booking",
   "Day 3 Call at Yantai — Call at Yantai · shore excursion details advised at booking",
   "Day 4 Call at Penglai — Call at Penglai · shore excursion details advised at booking",
   "Day 5 Arrive Gunsan · disembark — Arrive Gunsan, disembark, tour ends"
  ],
  "inc": [
   "크루즈 선실 4박 — 석도페리 객실 등급 별도 안내 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)"
  ],
  "incEn": [
   "Cruise cabin, 4 nights — Shidao Ferry, Cabin grade on request (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "선박 Tax(항만세)",
   "선내 팁 — 예약 시 안내",
   "기항지 관광 — 예약 시 안내",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Port taxes",
   "Onboard gratuities — advised at booking",
   "Shore excursions — advised at booking",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#한국출발",
   "#석도페리",
   "#한국출발"
  ],
  "dep": {
   "ko": "2026-10~12 매주 일요일 출항",
   "en": "2026-10~12 매주 일요일 출항"
  },
  "city": {
   "ko": "군산",
   "en": "Gunsan"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-KR-SEODO5B",
  "ko": "[한국출발 4박5일] 석도페리 — 군산 · 청도 · 서커스·온천 · 군산",
  "en": "[Departing Korea 4N5D] Shidao Ferry — Gunsan · Qingdao · Circus & hot springs · Gunsan",
  "region": "cruise",
  "subregion": "korea",
  "style": [
   "senior",
   "family"
  ],
  "days": 5,
  "nights": 4,
  "dur": "",
  "price": null,
  "photo": "images/outbound-europe.webp",
  "badge": "한국출발 4박5일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "한국출발 크루즈 4박 5일 — 군산에서 출발해 군산 · 청도 · 서커스·온천 · 군산 코스를 도는 석도페리 항해입니다. 객실은 객실 등급 별도 안내, 선박 Tax는 불포함, 선내 팁은 예약 시 안내, 기항지 관광은 예약 시 안내. 출항일 2026.11.8.",
  "sumEn": "Cruise from Korea, 4 nights / 5 days — depart Gunsan aboard Shidao Ferry and call at Gunsan · Qingdao · Circus & hot springs · Gunsan. Cabins: Cabin grade on request; port taxes not included, onboard gratuities advised at booking, shore excursions advised at booking. Departures: 2026.11.8.",
  "it": [
   "1일차 군산 출항 · 석도페리 탑승 — 군산 국제여객터미널 집합 · 승선 수속 · 크루즈 출항 · 선상 석식",
   "2일차 청도 기항 — 청도 기항 · 기항지 관광 포함 여부는 예약 시 안내",
   "3일차 서커스·온천 기항 — 서커스.온천 기항 · 기항지 관광 포함 여부는 예약 시 안내",
   "4일차 해상 — 종일 항해 — 선내 시설·공연·식사 등 자유 일정",
   "5일차 군산 도착 · 하선 — 군산 도착 · 하선 · 해산"
  ],
  "itEn": [
   "Day 1 Depart Gunsan · board Shidao Ferry — Meet at Gunsan international passenger terminal · boarding · Cruise sets sail · dinner aboard",
   "Day 2 Call at Qingdao — Call at Qingdao · shore excursion details advised at booking",
   "Day 3 Call at Circus & hot springs — Call at Circus & hot springs · shore excursion details advised at booking",
   "Day 4 At sea — Free time aboard — dining, pools, shows",
   "Day 5 Arrive Gunsan · disembark — Arrive Gunsan, disembark, tour ends"
  ],
  "inc": [
   "크루즈 선실 4박 — 석도페리 객실 등급 별도 안내 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)"
  ],
  "incEn": [
   "Cruise cabin, 4 nights — Shidao Ferry, Cabin grade on request (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "선박 Tax(항만세)",
   "선내 팁 — 예약 시 안내",
   "기항지 관광 — 예약 시 안내",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Port taxes",
   "Onboard gratuities — advised at booking",
   "Shore excursions — advised at booking",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#한국출발",
   "#석도페리",
   "#한국출발"
  ],
  "dep": {
   "ko": "2026.11.8",
   "en": "2026.11.8"
  },
  "city": {
   "ko": "군산",
   "en": "Gunsan"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-KR-SEODO5C",
  "ko": "[한국출발 4박5일] 석도페리 — 군산 · 천목온천 · 위해 · 석도 · 군산",
  "en": "[Departing Korea 4N5D] Shidao Ferry — Gunsan · Tianmu Hot Springs · Weihai · Shidao · Gunsan",
  "region": "cruise",
  "subregion": "korea",
  "style": [
   "senior",
   "family"
  ],
  "days": 5,
  "nights": 4,
  "dur": "",
  "price": null,
  "photo": "images/outbound-europe.webp",
  "badge": "한국출발 4박5일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "한국출발 크루즈 4박 5일 — 군산에서 출발해 군산 · 천목온천 · 위해 · 석도 · 군산 코스를 도는 석도페리 항해입니다. 객실은 객실 등급 별도 안내, 선박 Tax는 불포함, 선내 팁은 예약 시 안내, 기항지 관광은 예약 시 안내. 출항일 2026-12~2027-03 매주 일요일 출항.",
  "sumEn": "Cruise from Korea, 4 nights / 5 days — depart Gunsan aboard Shidao Ferry and call at Gunsan · Tianmu Hot Springs · Weihai · Shidao · Gunsan. Cabins: Cabin grade on request; port taxes not included, onboard gratuities advised at booking, shore excursions advised at booking. Departures: 2026-12~2027-03 매주 일요일 출항.",
  "it": [
   "1일차 군산 출항 · 석도페리 탑승 — 군산 국제여객터미널 집합 · 승선 수속 · 크루즈 출항 · 선상 석식",
   "2일차 천목온천 기항 — 천목온천 기항 · 기항지 관광 포함 여부는 예약 시 안내",
   "3일차 위해 기항 — 위해 기항 · 기항지 관광 포함 여부는 예약 시 안내",
   "4일차 석도 기항 — 석도 기항 · 기항지 관광 포함 여부는 예약 시 안내",
   "5일차 군산 도착 · 하선 — 군산 도착 · 하선 · 해산"
  ],
  "itEn": [
   "Day 1 Depart Gunsan · board Shidao Ferry — Meet at Gunsan international passenger terminal · boarding · Cruise sets sail · dinner aboard",
   "Day 2 Call at Tianmu Hot Springs — Call at Tianmu Hot Springs · shore excursion details advised at booking",
   "Day 3 Call at Weihai — Call at Weihai · shore excursion details advised at booking",
   "Day 4 Call at Shidao — Call at Shidao · shore excursion details advised at booking",
   "Day 5 Arrive Gunsan · disembark — Arrive Gunsan, disembark, tour ends"
  ],
  "inc": [
   "크루즈 선실 4박 — 석도페리 객실 등급 별도 안내 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)"
  ],
  "incEn": [
   "Cruise cabin, 4 nights — Shidao Ferry, Cabin grade on request (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "선박 Tax(항만세)",
   "선내 팁 — 예약 시 안내",
   "기항지 관광 — 예약 시 안내",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Port taxes",
   "Onboard gratuities — advised at booking",
   "Shore excursions — advised at booking",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#한국출발",
   "#석도페리",
   "#한국출발"
  ],
  "dep": {
   "ko": "2026-12~2027-03 매주 일요일 출항",
   "en": "2026-12~2027-03 매주 일요일 출항"
  },
  "city": {
   "ko": "군산",
   "en": "Gunsan"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-KR-SEODO4A",
  "ko": "[한국출발 3박4일] 석도페리 — 군산 · 신호산·화하성 · 선고정 · 군산",
  "en": "[Departing Korea 3N4D] Shidao Ferry — Gunsan · 신호산·화하성 · Xiangu Ding · Gunsan",
  "region": "cruise",
  "subregion": "korea",
  "style": [
   "senior",
   "family"
  ],
  "days": 4,
  "nights": 3,
  "dur": "",
  "price": null,
  "photo": "images/outbound-europe.webp",
  "badge": "한국출발 3박4일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "한국출발 크루즈 3박 4일 — 군산에서 출발해 군산 · 신호산·화하성 · 선고정 · 군산 코스를 도는 석도페리 항해입니다. 객실은 객실 등급 별도 안내, 선박 Tax는 불포함, 선내 팁은 예약 시 안내, 기항지 관광은 예약 시 안내. 출항일 2026.12.3.",
  "sumEn": "Cruise from Korea, 3 nights / 4 days — depart Gunsan aboard Shidao Ferry and call at Gunsan · 신호산·화하성 · Xiangu Ding · Gunsan. Cabins: Cabin grade on request; port taxes not included, onboard gratuities advised at booking, shore excursions advised at booking. Departures: 2026.12.3.",
  "it": [
   "1일차 군산 출항 · 석도페리 탑승 — 군산 국제여객터미널 집합 · 승선 수속 · 크루즈 출항 · 선상 석식",
   "2일차 신호산·화하성 기항 — 신호산·화하성 기항 · 기항지 관광 포함 여부는 예약 시 안내",
   "3일차 선고정 기항 — 선고정 기항 · 기항지 관광 포함 여부는 예약 시 안내",
   "4일차 군산 도착 · 하선 — 군산 도착 · 하선 · 해산"
  ],
  "itEn": [
   "Day 1 Depart Gunsan · board Shidao Ferry — Meet at Gunsan international passenger terminal · boarding · Cruise sets sail · dinner aboard",
   "Day 2 Call at 신호산·화하성 — Call at 신호산·화하성 · shore excursion details advised at booking",
   "Day 3 Call at Xiangu Ding — Call at Xiangu Ding · shore excursion details advised at booking",
   "Day 4 Arrive Gunsan · disembark — Arrive Gunsan, disembark, tour ends"
  ],
  "inc": [
   "크루즈 선실 3박 — 석도페리 객실 등급 별도 안내 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)"
  ],
  "incEn": [
   "Cruise cabin, 3 nights — Shidao Ferry, Cabin grade on request (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "선박 Tax(항만세)",
   "선내 팁 — 예약 시 안내",
   "기항지 관광 — 예약 시 안내",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Port taxes",
   "Onboard gratuities — advised at booking",
   "Shore excursions — advised at booking",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#한국출발",
   "#석도페리",
   "#한국출발"
  ],
  "dep": {
   "ko": "2026.12.3",
   "en": "2026.12.3"
  },
  "city": {
   "ko": "군산",
   "en": "Gunsan"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-KR-SEODO4B",
  "ko": "[한국출발 3박4일] 석도페리 — 군산 · 천목온천 · 위해 · 군산",
  "en": "[Departing Korea 3N4D] Shidao Ferry — Gunsan · Tianmu Hot Springs · Weihai · Gunsan",
  "region": "cruise",
  "subregion": "korea",
  "style": [
   "senior",
   "family"
  ],
  "days": 4,
  "nights": 3,
  "dur": "",
  "price": null,
  "photo": "images/outbound-europe.webp",
  "badge": "한국출발 3박4일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "한국출발 크루즈 3박 4일 — 군산에서 출발해 군산 · 천목온천 · 위해 · 군산 코스를 도는 석도페리 항해입니다. 객실은 객실 등급 별도 안내, 선박 Tax는 불포함, 선내 팁은 예약 시 안내, 기항지 관광은 예약 시 안내. 출항일 2026.12.24.",
  "sumEn": "Cruise from Korea, 3 nights / 4 days — depart Gunsan aboard Shidao Ferry and call at Gunsan · Tianmu Hot Springs · Weihai · Gunsan. Cabins: Cabin grade on request; port taxes not included, onboard gratuities advised at booking, shore excursions advised at booking. Departures: 2026.12.24.",
  "it": [
   "1일차 군산 출항 · 석도페리 탑승 — 군산 국제여객터미널 집합 · 승선 수속 · 크루즈 출항 · 선상 석식",
   "2일차 천목온천 기항 — 천목온천 기항 · 기항지 관광 포함 여부는 예약 시 안내",
   "3일차 위해 기항 — 위해 기항 · 기항지 관광 포함 여부는 예약 시 안내",
   "4일차 군산 도착 · 하선 — 군산 도착 · 하선 · 해산"
  ],
  "itEn": [
   "Day 1 Depart Gunsan · board Shidao Ferry — Meet at Gunsan international passenger terminal · boarding · Cruise sets sail · dinner aboard",
   "Day 2 Call at Tianmu Hot Springs — Call at Tianmu Hot Springs · shore excursion details advised at booking",
   "Day 3 Call at Weihai — Call at Weihai · shore excursion details advised at booking",
   "Day 4 Arrive Gunsan · disembark — Arrive Gunsan, disembark, tour ends"
  ],
  "inc": [
   "크루즈 선실 3박 — 석도페리 객실 등급 별도 안내 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)"
  ],
  "incEn": [
   "Cruise cabin, 3 nights — Shidao Ferry, Cabin grade on request (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "선박 Tax(항만세)",
   "선내 팁 — 예약 시 안내",
   "기항지 관광 — 예약 시 안내",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Port taxes",
   "Onboard gratuities — advised at booking",
   "Shore excursions — advised at booking",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#한국출발",
   "#석도페리",
   "#한국출발"
  ],
  "dep": {
   "ko": "2026.12.24",
   "en": "2026.12.24"
  },
  "city": {
   "ko": "군산",
   "en": "Gunsan"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
 {
  "code": "MTA-CR-KR-SEODO4C",
  "ko": "[한국출발 3박4일] 석도페리 — 군산 · 산동 · 선고정 · 군산",
  "en": "[Departing Korea 3N4D] Shidao Ferry — Gunsan · Shandong · Xiangu Ding · Gunsan",
  "region": "cruise",
  "subregion": "korea",
  "style": [
   "senior",
   "family"
  ],
  "days": 4,
  "nights": 3,
  "dur": "",
  "price": null,
  "photo": "images/outbound-europe.webp",
  "badge": "한국출발 3박4일",
  "min": 2,
  "priv": false,
  "three": false,
  "sum": "한국출발 크루즈 3박 4일 — 군산에서 출발해 군산 · 산동 · 선고정 · 군산 코스를 도는 석도페리 항해입니다. 객실은 객실 등급 별도 안내, 선박 Tax는 불포함, 선내 팁은 예약 시 안내, 기항지 관광은 예약 시 안내. 출항일 2026.12.31.",
  "sumEn": "Cruise from Korea, 3 nights / 4 days — depart Gunsan aboard Shidao Ferry and call at Gunsan · Shandong · Xiangu Ding · Gunsan. Cabins: Cabin grade on request; port taxes not included, onboard gratuities advised at booking, shore excursions advised at booking. Departures: 2026.12.31.",
  "it": [
   "1일차 군산 출항 · 석도페리 탑승 — 군산 국제여객터미널 집합 · 승선 수속 · 크루즈 출항 · 선상 석식",
   "2일차 산동 기항 — 산동 기항 · 기항지 관광 포함 여부는 예약 시 안내",
   "3일차 선고정 기항 — 선고정 기항 · 기항지 관광 포함 여부는 예약 시 안내",
   "4일차 군산 도착 · 하선 — 군산 도착 · 하선 · 해산"
  ],
  "itEn": [
   "Day 1 Depart Gunsan · board Shidao Ferry — Meet at Gunsan international passenger terminal · boarding · Cruise sets sail · dinner aboard",
   "Day 2 Call at Shandong — Call at Shandong · shore excursion details advised at booking",
   "Day 3 Call at Xiangu Ding — Call at Xiangu Ding · shore excursion details advised at booking",
   "Day 4 Arrive Gunsan · disembark — Arrive Gunsan, disembark, tour ends"
  ],
  "inc": [
   "크루즈 선실 3박 — 석도페리 객실 등급 별도 안내 (2인 1실)",
   "선상 식사 — 조식·중식·석식 (기본 레스토랑)"
  ],
  "incEn": [
   "Cruise cabin, 3 nights — Shidao Ferry, Cabin grade on request (twin sharing)",
   "Meals aboard — breakfast, lunch and dinner (main dining)"
  ],
  "exc": [
   "여행자보험",
   "개인 경비 · 음료 · 주류",
   "유료 레스토랑 · 스파 · 마사지 등 선내 유료 시설",
   "선박 Tax(항만세)",
   "선내 팁 — 예약 시 안내",
   "기항지 관광 — 예약 시 안내",
   "1인 1실 사용 시 싱글차지",
   "비자 발급 비용 (필요 시)"
  ],
  "excEn": [
   "Travel insurance",
   "Personal expenses, drinks and alcohol",
   "Speciality restaurants, spa and other paid onboard facilities",
   "Port taxes",
   "Onboard gratuities — advised at booking",
   "Shore excursions — advised at booking",
   "Single supplement for sole cabin use",
   "Visa fees where required"
  ],
  "tags": [
   "#크루즈",
   "#한국출발",
   "#석도페리",
   "#한국출발"
  ],
  "dep": {
   "ko": "2026.12.31",
   "en": "2026.12.31"
  },
  "city": {
   "ko": "군산",
   "en": "Gunsan"
  },
  "rooms": [],
  "roomJoin": false,
  "care": [],
  "guide": false
 },
{
 "code": "MTA-CR-FERRY-WDW",
 "ko": "[노래교실] 위동훼리 인천↔웨이하이 3박4일 — 뉴골든브릿지 7호 · 선상 노래자랑 · 웨이하이·봉래각·온천",
 "en": "[Singing Class] Weidong Ferry Incheon ↔ Weihai 3N4D — New Golden Bridge 7 · onboard singing contest · Weihai / Penglai Pavilion / hot springs",
 "region": "cruise",
 "subregion": "ferry",
 "style": [
  "senior",
  "family"
 ],
 "days": 4,
 "nights": 3,
 "dur": "",
 "price": null,
 "photo": "images/ferry/ferry-wdw.webp",
 "badge": "정상 운항 · 추천",
 "min": 20,
 "priv": false,
 "three": false,
 "sum": "노래교실·동호회 단체를 위한 위동훼리 인천↔웨이하이 3박 4일 항해입니다. 2018년 건조된 최신선 뉴골든브릿지 7호가 인천항여객터미널에서 출항해 웨이하이에 닿습니다. 웨이하이에서는 봉래각과 해안 풍경, 온천을 둘러보고, 선상에서는 노래교실 수업과 미니 콘서트·노래자랑을 진행합니다. 전담 강사 동행이 가능하고, 선상 공연 대관과 단체 20~100명 맞춤 일정, 노쇼핑·노옵션 조건은 상담으로 확정합니다. 운항 현황은 2026-04-29 인천항여객터미널 · 해양한국 기준 '정상 운항 · 추천'이며, 출항 전 운항사에 다시 확인합니다. 금액은 상담 후 확정가입니다.",
 "sumEn": "A 3-night, 4-day Weidong Ferry crossing between Incheon and Weihai for singing-class and club groups. New Golden Bridge 7, built in 2018, departs Incheon Port Passenger Terminal for Weihai. In Weihai you visit Penglai Pavilion, the coast and hot springs, while onboard sessions cover singing-class lessons, a mini concert and a singing contest. A dedicated instructor can travel with the group; onboard performance hire, programmes for groups of 20–100 and no-shopping / no-option terms are confirmed by consultation. Operating status is 'Operating normally · Recommended' as of 29 Apr 2026 · Incheon Port Passenger Terminal / Marine Korea, re-confirmed with the operator before departure. Price is confirmed after consultation.",
 "it": [
  "1일차 인천 출항 — 인천항여객터미널 집결 · 승선 수속 · 뉴골든브릿지 7호 출항 · 선상 노래교실 오리엔테이션 (선상 1박)",
  "2일차 웨이하이 도착 — 웨이하이항 도착 · 봉래각 관광 · 해안 산책 · 온천 휴식 · 호텔 투숙 (웨이하이 1박)",
  "3일차 웨이하이 관광 · 선상 노래자랑 — 웨이하이 관광 · 단체 노래자랑 리허설 · 출항 (저녁) · 선상 미니 콘서트 (선상 1박)",
  "4일차 인천 도착 — 인천항 도착 · 하선 · 해산"
 ],
 "itEn": [
  "Day 1 Depart Incheon — Meet at Incheon Port Passenger Terminal · boarding · New Golden Bridge 7 sets sail · singing-class orientation aboard (1 night aboard)",
  "Day 2 Arrive Weihai — Arrive Weihai port · Penglai Pavilion · coastal walk · hot springs · check in to hotel (1 night in Weihai)",
  "Day 3 Weihai & singing contest aboard — Weihai sightseeing · group singing contest rehearsal · evening departure · mini concert aboard (1 night aboard)",
  "Day 4 Arrive Incheon — Arrive Incheon port · disembark · tour ends"
 ],
 "inc": [
  "왕복 훼리 선실 3박 (2인 1실 기준 · 선실 등급은 상담 시 확정)",
  "선상 노래교실 진행 — 전담 강사 동행 가능 · 선상 미니 콘서트·노래자랑 대관 협의",
  "단체 20~100명 맞춤 일정 · 차량 · 관광 (상담 시 확정)",
  "노쇼핑·노옵션 조건 상담"
 ],
 "incEn": [
  "Return ferry cabin, 3 nights (twin sharing · cabin grade confirmed on consultation)",
  "Onboard singing class — dedicated instructor may accompany · mini concert / singing contest hire by arrangement",
  "Tailored programme, vehicle and sightseeing for groups of 20–100 (confirmed on consultation)",
  "No-shopping / no-option terms by consultation"
 ],
 "exc": [
  "여행자보험",
  "개인 경비 · 음료 · 주류",
  "선내 유료 시설 (스파·마사지 등)",
  "쇼핑 · 선택 관광 (노쇼핑·노옵션 조건은 상담 시 별도 협의)",
  "1인 1실 사용 시 싱글차지",
  "비자 발급 비용 (필요 시)"
 ],
 "excEn": [
  "Travel insurance",
  "Personal expenses, drinks and alcohol",
  "Paid onboard facilities (spa, massage, etc.)",
  "Shopping and optional tours (no-shopping / no-option terms arranged separately by consultation)",
  "Single supplement for sole cabin use",
  "Visa fees where required"
 ],
 "tags": [
  "#노래교실",
  "#훼리",
  "#단체 20~100명",
  "#노쇼핑·노옵션 상담"
 ],
 "city": {
  "ko": "웨이하이",
  "en": "Weihai"
 },
 "rooms": [],
 "roomJoin": false,
 "care": [],
 "guide": false
},
{
 "code": "MTA-CR-FERRY-WDQ",
 "ko": "[노래교실] 위동훼리 인천↔칭다오 3박4일 — 뉴골든브릿지 5호 · 칭다오 맥주박물관·노산·해안 드라이브",
 "en": "[Singing Class] Weidong Ferry Incheon ↔ Qingdao 3N4D — New Golden Bridge 5 · Qingdao Beer Museum · Laoshan · coastal drive",
 "region": "cruise",
 "subregion": "ferry",
 "style": [
  "senior",
  "family"
 ],
 "days": 4,
 "nights": 3,
 "dur": "",
 "price": null,
 "photo": "images/ferry/ferry-wdq.webp",
 "badge": "2027-02 선령 확인",
 "min": 20,
 "priv": false,
 "three": false,
 "sum": "노래교실·동호회 단체를 위한 위동훼리 인천↔칭다오 3박 4일 항해입니다. 칭다오 맥주박물관, 노산, 해안 드라이브 코스를 둘러보고 선상에서 노래교실과 노래자랑을 진행합니다. 전담 강사 동행, 선상 미니 콘서트·노래자랑 대관, 단체 20~100명 맞춤, 노쇼핑·노옵션 조건은 상담으로 확정합니다. 운항 선박 뉴골든브릿지 5호는 2027년 2월 선령 30년 도래 예정이어서 대체선 투입·일정 변동 가능성이 있습니다 — 2026-04-29 인천항여객터미널 · 해양한국 기준 표기 '2027-02 선령 확인', 예약 전 대체선과 출항 일정을 반드시 사전 확인해 안내합니다. 금액은 상담 후 확정가입니다.",
 "sumEn": "A 3-night, 4-day Weidong Ferry crossing between Incheon and Qingdao for singing-class and club groups. Visit the Qingdao Beer Museum, Laoshan and the coastal drive, with singing-class sessions and a singing contest aboard. A dedicated instructor, onboard mini concert / singing contest hire, programmes for groups of 20–100 and no-shopping / no-option terms are confirmed by consultation. The vessel New Golden Bridge 5 reaches 30 years of age in February 2027, so a substitute vessel or schedule change is possible — marked 'Ship age check · Feb 2027' as of 29 Apr 2026 · Incheon Port Passenger Terminal / Marine Korea. Substitute vessel and departure schedule are checked with the operator before booking. Price is confirmed after consultation.",
 "it": [
  "1일차 인천 출항 — 인천항여객터미널 집결 · 승선 수속 · 뉴골든브릿지 5호 출항 · 선상 노래교실 오리엔테이션 (선상 1박)",
  "2일차 칭다오 도착 — 칭다오항 도착 · 칭다오 맥주박물관 · 해안 드라이브 · 호텔 투숙 (칭다오 1박)",
  "3일차 칭다오 관광 · 선상 노래자랑 — 노산 관광 · 단체 노래자랑 리허설 · 출항 (저녁) · 선상 미니 콘서트 (선상 1박)",
  "4일차 인천 도착 — 인천항 도착 · 하선 · 해산"
 ],
 "itEn": [
  "Day 1 Depart Incheon — Meet at Incheon Port Passenger Terminal · boarding · New Golden Bridge 5 sets sail · singing-class orientation aboard (1 night aboard)",
  "Day 2 Arrive Qingdao — Arrive Qingdao port · Qingdao Beer Museum · coastal drive · check in to hotel (1 night in Qingdao)",
  "Day 3 Qingdao & singing contest aboard — Laoshan · group singing contest rehearsal · evening departure · mini concert aboard (1 night aboard)",
  "Day 4 Arrive Incheon — Arrive Incheon port · disembark · tour ends"
 ],
 "inc": [
  "왕복 훼리 선실 3박 (2인 1실 기준 · 선실 등급은 상담 시 확정)",
  "선상 노래교실 진행 — 전담 강사 동행 가능 · 선상 미니 콘서트·노래자랑 대관 협의",
  "단체 20~100명 맞춤 일정 · 차량 · 관광 (상담 시 확정)",
  "노쇼핑·노옵션 조건 상담"
 ],
 "incEn": [
  "Return ferry cabin, 3 nights (twin sharing · cabin grade confirmed on consultation)",
  "Onboard singing class — dedicated instructor may accompany · mini concert / singing contest hire by arrangement",
  "Tailored programme, vehicle and sightseeing for groups of 20–100 (confirmed on consultation)",
  "No-shopping / no-option terms by consultation"
 ],
 "exc": [
  "여행자보험",
  "개인 경비 · 음료 · 주류",
  "선내 유료 시설 (스파·마사지 등)",
  "쇼핑 · 선택 관광 (노쇼핑·노옵션 조건은 상담 시 별도 협의)",
  "1인 1실 사용 시 싱글차지",
  "비자 발급 비용 (필요 시)"
 ],
 "excEn": [
  "Travel insurance",
  "Personal expenses, drinks and alcohol",
  "Paid onboard facilities (spa, massage, etc.)",
  "Shopping and optional tours (no-shopping / no-option terms arranged separately by consultation)",
  "Single supplement for sole cabin use",
  "Visa fees where required"
 ],
 "tags": [
  "#노래교실",
  "#훼리",
  "#단체 20~100명",
  "#노쇼핑·노옵션 상담"
 ],
 "city": {
  "ko": "칭다오",
  "en": "Qingdao"
 },
 "rooms": [],
 "roomJoin": false,
 "care": [],
 "guide": false
},
{
 "code": "MTA-CR-FERRY-DD",
 "ko": "[노래교실] 단동훼리 인천↔단둥 3박4일 — 동방명주 VIII호 · 압록강 유람선·호산장성·백두산 연계 옵션",
 "en": "[Singing Class] Dandong Ferry Incheon ↔ Dandong 3N4D — Dongbang Myeongju VIII · Yalu River cruise · Hushan Great Wall · Mt. Baekdu add-on",
 "region": "cruise",
 "subregion": "ferry",
 "style": [
  "senior",
  "family"
 ],
 "days": 4,
 "nights": 3,
 "dur": "",
 "price": null,
 "photo": "images/ferry/ferry-dd.webp",
 "badge": "정상 운항",
 "min": 20,
 "priv": false,
 "three": false,
 "sum": "노래교실·동호회 단체를 위한 단동훼리 인천↔단둥 3박 4일 항해입니다. 동방명주 VIII호가 매주 월·수·금 인천항여객터미널에서 출항해 약 16시간 만에 단둥에 닿습니다. 압록강 유람선과 호산장성을 둘러보고, 백두산 연계 옵션은 상담으로 추가할 수 있습니다. 선상 노래교실·노래자랑, 전담 강사 동행 가능, 단체 20~100명 맞춤, 노쇼핑·노옵션 조건은 상담으로 확정합니다. 운항 현황은 2026-04-29 인천항여객터미널 · 해양한국 기준 '정상 운항'입니다. 금액은 상담 후 확정가입니다.",
 "sumEn": "A 3-night, 4-day Dandong Ferry crossing between Incheon and Dandong for singing-class and club groups. Dongbang Myeongju VIII departs Incheon Port Passenger Terminal every Monday, Wednesday and Friday and reaches Dandong in about 16 hours. Visit the Yalu River cruise and Hushan Great Wall; a Mt. Baekdu add-on can be arranged by consultation. Onboard singing class and contest, a dedicated instructor, programmes for groups of 20–100 and no-shopping / no-option terms are confirmed by consultation. Operating status is 'Operating normally' as of 29 Apr 2026 · Incheon Port Passenger Terminal / Marine Korea. Price is confirmed after consultation.",
 "it": [
  "1일차 인천 출항 — 인천항여객터미널 집결 · 승선 수속 · 동방명주 VIII호 출항 · 선상 노래교실 오리엔테이션 (선상 1박 · 약 16시간)",
  "2일차 단둥 도착 — 단둥항 도착 · 압록강 유람선 · 호산장성 · 호텔 투숙 (단둥 1박)",
  "3일차 단둥 관광 · 선상 노래자랑 — 단둥 시내 관광 · 백두산 연계 옵션 상담 · 단체 노래자랑 · 출항 (저녁) · 선상 노래교실 (선상 1박)",
  "4일차 인천 도착 — 인천항 도착 · 하선 · 해산"
 ],
 "itEn": [
  "Day 1 Depart Incheon — Meet at Incheon Port Passenger Terminal · boarding · Dongbang Myeongju VIII sets sail · singing-class orientation aboard (1 night aboard · about 16 hours)",
  "Day 2 Arrive Dandong — Arrive Dandong port · Yalu River cruise · Hushan Great Wall · check in to hotel (1 night in Dandong)",
  "Day 3 Dandong & singing contest aboard — Dandong sightseeing · Mt. Baekdu add-on consultation · group singing contest · evening departure · singing class aboard (1 night aboard)",
  "Day 4 Arrive Incheon — Arrive Incheon port · disembark · tour ends"
 ],
 "inc": [
  "왕복 훼리 선실 3박 (2인 1실 기준 · 선실 등급은 상담 시 확정)",
  "선상 노래교실 진행 — 전담 강사 동행 가능 · 선상 미니 콘서트·노래자랑 대관 협의",
  "단체 20~100명 맞춤 일정 · 차량 · 관광 (상담 시 확정)",
  "노쇼핑·노옵션 조건 상담"
 ],
 "incEn": [
  "Return ferry cabin, 3 nights (twin sharing · cabin grade confirmed on consultation)",
  "Onboard singing class — dedicated instructor may accompany · mini concert / singing contest hire by arrangement",
  "Tailored programme, vehicle and sightseeing for groups of 20–100 (confirmed on consultation)",
  "No-shopping / no-option terms by consultation"
 ],
 "exc": [
  "여행자보험",
  "개인 경비 · 음료 · 주류",
  "선내 유료 시설 (스파·마사지 등)",
  "쇼핑 · 선택 관광 (노쇼핑·노옵션 조건은 상담 시 별도 협의)",
  "1인 1실 사용 시 싱글차지",
  "비자 발급 비용 (필요 시)"
 ],
 "excEn": [
  "Travel insurance",
  "Personal expenses, drinks and alcohol",
  "Paid onboard facilities (spa, massage, etc.)",
  "Shopping and optional tours (no-shopping / no-option terms arranged separately by consultation)",
  "Single supplement for sole cabin use",
  "Visa fees where required"
 ],
 "tags": [
  "#노래교실",
  "#훼리",
  "#단체 20~100명",
  "#노쇼핑·노옵션 상담"
 ],
 "dep": {
  "ko": "매주 월 · 수 · 금 운항 · 약 16시간",
  "en": "Sails Mon · Wed · Fri · about 16 hours"
 },
 "city": {
  "ko": "단둥",
  "en": "Dandong"
 },
 "rooms": [],
 "roomJoin": false,
 "care": [],
 "guide": false
},
{
 "code": "MTA-CR-FERRY-HD",
 "ko": "[노래교실] 화동훼리(산동) 인천↔스다오 3박4일 — 화동명주 VIII호 · 산동성 동부 해안·적산법화원·성산두",
 "en": "[Singing Class] Huadong Ferry (Shandong) Incheon ↔ Shidao 3N4D — Huadong Myeongju VIII · eastern Shandong coast · Chishan Fahua Temple · Chengshantou",
 "region": "cruise",
 "subregion": "ferry",
 "style": [
  "senior",
  "family"
 ],
 "days": 4,
 "nights": 3,
 "dur": "",
 "price": null,
 "photo": "images/ferry/ferry-hd.webp",
 "badge": "정상 운항",
 "min": 20,
 "priv": false,
 "three": false,
 "sum": "노래교실·동호회 단체를 위한 화동훼리 인천↔스다오 3박 4일 항해입니다. 화동명주 VIII호가 인천항여객터미널에서 출항해 산동성 동부 해안의 스다오에 닿습니다. 적산법화원과 성산두, 산동성 동부 해안을 둘러보고 선상에서 노래교실·노래자랑을 진행합니다. 전담 강사 동행, 선상 미니 콘서트 대관, 단체 20~100명 맞춤, 노쇼핑·노옵션 조건은 상담으로 확정합니다. 운항 현황은 2026-04-29 인천항여객터미널 · 해양한국 기준 '정상 운항'입니다. 금액은 상담 후 확정가입니다.",
 "sumEn": "A 3-night, 4-day Huadong Ferry crossing between Incheon and Shidao for singing-class and club groups. Huadong Myeongju VIII departs Incheon Port Passenger Terminal for Shidao on the eastern Shandong coast. Visit Chishan Fahua Temple, Chengshantou and the eastern Shandong coast, with singing-class sessions and a singing contest aboard. A dedicated instructor, onboard mini concert hire, programmes for groups of 20–100 and no-shopping / no-option terms are confirmed by consultation. Operating status is 'Operating normally' as of 29 Apr 2026 · Incheon Port Passenger Terminal / Marine Korea. Price is confirmed after consultation.",
 "it": [
  "1일차 인천 출항 — 인천항여객터미널 집결 · 승선 수속 · 화동명주 VIII호 출항 · 선상 노래교실 오리엔테이션 (선상 1박)",
  "2일차 스다오 도착 — 스다오항 도착 · 산동성 동부 해안 관광 · 호텔 투숙 (스다오 1박)",
  "3일차 스다오 관광 · 선상 노래자랑 — 적산법화원 · 성산두 · 단체 노래자랑 · 출항 (저녁) · 선상 노래교실 (선상 1박)",
  "4일차 인천 도착 — 인천항 도착 · 하선 · 해산"
 ],
 "itEn": [
  "Day 1 Depart Incheon — Meet at Incheon Port Passenger Terminal · boarding · Huadong Myeongju VIII sets sail · singing-class orientation aboard (1 night aboard)",
  "Day 2 Arrive Shidao — Arrive Shidao port · eastern Shandong coast · check in to hotel (1 night in Shidao)",
  "Day 3 Shidao & singing contest aboard — Chishan Fahua Temple · Chengshantou · group singing contest · evening departure · singing class aboard (1 night aboard)",
  "Day 4 Arrive Incheon — Arrive Incheon port · disembark · tour ends"
 ],
 "inc": [
  "왕복 훼리 선실 3박 (2인 1실 기준 · 선실 등급은 상담 시 확정)",
  "선상 노래교실 진행 — 전담 강사 동행 가능 · 선상 미니 콘서트·노래자랑 대관 협의",
  "단체 20~100명 맞춤 일정 · 차량 · 관광 (상담 시 확정)",
  "노쇼핑·노옵션 조건 상담"
 ],
 "incEn": [
  "Return ferry cabin, 3 nights (twin sharing · cabin grade confirmed on consultation)",
  "Onboard singing class — dedicated instructor may accompany · mini concert / singing contest hire by arrangement",
  "Tailored programme, vehicle and sightseeing for groups of 20–100 (confirmed on consultation)",
  "No-shopping / no-option terms by consultation"
 ],
 "exc": [
  "여행자보험",
  "개인 경비 · 음료 · 주류",
  "선내 유료 시설 (스파·마사지 등)",
  "쇼핑 · 선택 관광 (노쇼핑·노옵션 조건은 상담 시 별도 협의)",
  "1인 1실 사용 시 싱글차지",
  "비자 발급 비용 (필요 시)"
 ],
 "excEn": [
  "Travel insurance",
  "Personal expenses, drinks and alcohol",
  "Paid onboard facilities (spa, massage, etc.)",
  "Shopping and optional tours (no-shopping / no-option terms arranged separately by consultation)",
  "Single supplement for sole cabin use",
  "Visa fees where required"
 ],
 "tags": [
  "#노래교실",
  "#훼리",
  "#단체 20~100명",
  "#노쇼핑·노옵션 상담"
 ],
 "city": {
  "ko": "스다오",
  "en": "Shidao"
 },
 "rooms": [],
 "roomJoin": false,
 "care": [],
 "guide": false
},
{
 "code": "MTA-CR-FERRY-SD",
 "ko": "[노래교실] 석도국제훼리(산동) 군산↔스다오 3박4일 — 군산펄호 · 선상 대형 노래자랑 · 산동성 해안·온천",
 "en": "[Singing Class] Shidao International Ferry (Shandong) Gunsan ↔ Shidao 3N4D — Gunsan Pearl · grand onboard singing contest · Shandong coast & hot springs",
 "region": "cruise",
 "subregion": "ferry",
 "style": [
  "senior",
  "family"
 ],
 "days": 4,
 "nights": 3,
 "dur": "",
 "price": null,
 "photo": "images/ferry/ferry-sd.webp",
 "badge": "정상 운항 · 1,200명 대형선",
 "min": 20,
 "priv": false,
 "three": false,
 "sum": "노래교실·동호회 단체를 위한 석도국제훼리 군산↔스다오 3박 4일 항해입니다. 여객 1,200명을 태우는 대형선 군산펄호가 군산항에서 출항해 산동성 스다오에 닿습니다. 호남·충청권에서 출발하기 가장 편한 코스로, 선상 대형 노래자랑과 산동성 해안·온천 일정을 함께 즐깁니다. 전담 강사 동행, 선상 미니 콘서트·노래자랑 대관, 단체 20~100명 맞춤, 노쇼핑·노옵션 조건은 상담으로 확정합니다. 운항 현황은 2026-04-29 인천항여객터미널 · 해양한국 기준 '정상 운항 · 1,200명 대형선'입니다. 금액은 상담 후 확정가입니다.",
 "sumEn": "A 3-night, 4-day Shidao International Ferry crossing between Gunsan and Shidao for singing-class and club groups. The 1,200-passenger Gunsan Pearl departs Gunsan port for Shidao, Shandong. It is the most convenient departure for travellers from the Honam and Chungcheong regions, with a grand onboard singing contest plus the Shandong coast and hot springs. A dedicated instructor, onboard mini concert / singing contest hire, programmes for groups of 20–100 and no-shopping / no-option terms are confirmed by consultation. Operating status is 'Operating normally · 1,200-passenger ship' as of 29 Apr 2026 · Incheon Port Passenger Terminal / Marine Korea. Price is confirmed after consultation.",
 "it": [
  "1일차 군산 출항 — 군산항 국제여객터미널 집결 · 승선 수속 · 군산펄호 출항 · 선상 노래교실 오리엔테이션 (선상 1박)",
  "2일차 스다오 도착 — 스다오항 도착 · 산동성 해안 관광 · 온천 휴식 · 호텔 투숙 (스다오 1박)",
  "3일차 스다오 관광 · 선상 대형 노래자랑 — 스다오 관광 · 단체 노래자랑 · 출항 (저녁) · 선상 미니 콘서트 (선상 1박)",
  "4일차 군산 도착 — 군산항 도착 · 하선 · 해산"
 ],
 "itEn": [
  "Day 1 Depart Gunsan — Meet at Gunsan Port International Passenger Terminal · boarding · Gunsan Pearl sets sail · singing-class orientation aboard (1 night aboard)",
  "Day 2 Arrive Shidao — Arrive Shidao port · Shandong coast · hot springs · check in to hotel (1 night in Shidao)",
  "Day 3 Shidao & grand singing contest aboard — Shidao sightseeing · group singing contest · evening departure · mini concert aboard (1 night aboard)",
  "Day 4 Arrive Gunsan — Arrive Gunsan port · disembark · tour ends"
 ],
 "inc": [
  "왕복 훼리 선실 3박 (2인 1실 기준 · 선실 등급은 상담 시 확정)",
  "선상 노래교실 진행 — 전담 강사 동행 가능 · 선상 미니 콘서트·노래자랑 대관 협의",
  "단체 20~100명 맞춤 일정 · 차량 · 관광 (상담 시 확정)",
  "노쇼핑·노옵션 조건 상담"
 ],
 "incEn": [
  "Return ferry cabin, 3 nights (twin sharing · cabin grade confirmed on consultation)",
  "Onboard singing class — dedicated instructor may accompany · mini concert / singing contest hire by arrangement",
  "Tailored programme, vehicle and sightseeing for groups of 20–100 (confirmed on consultation)",
  "No-shopping / no-option terms by consultation"
 ],
 "exc": [
  "여행자보험",
  "개인 경비 · 음료 · 주류",
  "선내 유료 시설 (스파·마사지 등)",
  "쇼핑 · 선택 관광 (노쇼핑·노옵션 조건은 상담 시 별도 협의)",
  "1인 1실 사용 시 싱글차지",
  "비자 발급 비용 (필요 시)"
 ],
 "excEn": [
  "Travel insurance",
  "Personal expenses, drinks and alcohol",
  "Paid onboard facilities (spa, massage, etc.)",
  "Shopping and optional tours (no-shopping / no-option terms arranged separately by consultation)",
  "Single supplement for sole cabin use",
  "Visa fees where required"
 ],
 "tags": [
  "#노래교실",
  "#훼리",
  "#단체 20~100명",
  "#노쇼핑·노옵션 상담"
 ],
 "city": {
  "ko": "군산",
  "en": "Gunsan"
 },
 "rooms": [],
 "roomJoin": false,
 "care": [],
 "guide": false
},
{
 "code": "MTA-CR-FERRY-HJ",
 "ko": "[노래교실] 한중훼리(산동) 인천↔옌타이 3박4일 — 신향설란호 · 옌타이 와이너리·장유카스텔·봉래각",
 "en": "[Singing Class] Hanjung Ferry (Shandong) Incheon ↔ Yantai 3N4D — Xin Xiang Xue Lan · Yantai winery · Changyu Castel · Penglai Pavilion",
 "region": "cruise",
 "subregion": "ferry",
 "style": [
  "senior",
  "family"
 ],
 "days": 4,
 "nights": 3,
 "dur": "",
 "price": null,
 "photo": "images/ferry/ferry-hj.webp",
 "badge": "정상 운항 · 최신선",
 "min": 20,
 "priv": false,
 "three": false,
 "sum": "노래교실·동호회 단체를 위한 한중훼리 인천↔옌타이 3박 4일 항해입니다. 2021년 건조된 최신선 신향설란호(700명 수용)가 인천항여객터미널에서 출항해 옌타이에 닿습니다. 옌타이 와이너리와 장유카스텔, 봉래각을 둘러보고 선상에서 노래교실·노래자랑을 진행합니다. 전담 강사 동행, 선상 미니 콘서트 대관, 단체 20~100명 맞춤, 노쇼핑·노옵션 조건은 상담으로 확정합니다. 운항 현황은 2026-04-29 인천항여객터미널 · 해양한국 기준 '정상 운항 · 최신선'입니다. 금액은 상담 후 확정가입니다.",
 "sumEn": "A 3-night, 4-day Hanjung Ferry crossing between Incheon and Yantai for singing-class and club groups. The 700-passenger Xin Xiang Xue Lan, built in 2021, departs Incheon Port Passenger Terminal for Yantai. Visit the Yantai winery, Changyu Castel and Penglai Pavilion, with singing-class sessions and a singing contest aboard. A dedicated instructor, onboard mini concert hire, programmes for groups of 20–100 and no-shopping / no-option terms are confirmed by consultation. Operating status is 'Operating normally · Newest ship' as of 29 Apr 2026 · Incheon Port Passenger Terminal / Marine Korea. Price is confirmed after consultation.",
 "it": [
  "1일차 인천 출항 — 인천항여객터미널 집결 · 승선 수속 · 신향설란호 출항 · 선상 노래교실 오리엔테이션 (선상 1박)",
  "2일차 옌타이 도착 — 옌타이항 도착 · 장유카스텔 · 옌타이 와이너리 · 호텔 투숙 (옌타이 1박)",
  "3일차 옌타이 관광 · 선상 노래자랑 — 봉래각 관광 · 단체 노래자랑 · 출항 (저녁) · 선상 노래교실 (선상 1박)",
  "4일차 인천 도착 — 인천항 도착 · 하선 · 해산"
 ],
 "itEn": [
  "Day 1 Depart Incheon — Meet at Incheon Port Passenger Terminal · boarding · Xin Xiang Xue Lan sets sail · singing-class orientation aboard (1 night aboard)",
  "Day 2 Arrive Yantai — Arrive Yantai port · Changyu Castel · Yantai winery · check in to hotel (1 night in Yantai)",
  "Day 3 Yantai & singing contest aboard — Penglai Pavilion · group singing contest · evening departure · singing class aboard (1 night aboard)",
  "Day 4 Arrive Incheon — Arrive Incheon port · disembark · tour ends"
 ],
 "inc": [
  "왕복 훼리 선실 3박 (2인 1실 기준 · 선실 등급은 상담 시 확정)",
  "선상 노래교실 진행 — 전담 강사 동행 가능 · 선상 미니 콘서트·노래자랑 대관 협의",
  "단체 20~100명 맞춤 일정 · 차량 · 관광 (상담 시 확정)",
  "노쇼핑·노옵션 조건 상담"
 ],
 "incEn": [
  "Return ferry cabin, 3 nights (twin sharing · cabin grade confirmed on consultation)",
  "Onboard singing class — dedicated instructor may accompany · mini concert / singing contest hire by arrangement",
  "Tailored programme, vehicle and sightseeing for groups of 20–100 (confirmed on consultation)",
  "No-shopping / no-option terms by consultation"
 ],
 "exc": [
  "여행자보험",
  "개인 경비 · 음료 · 주류",
  "선내 유료 시설 (스파·마사지 등)",
  "쇼핑 · 선택 관광 (노쇼핑·노옵션 조건은 상담 시 별도 협의)",
  "1인 1실 사용 시 싱글차지",
  "비자 발급 비용 (필요 시)"
 ],
 "excEn": [
  "Travel insurance",
  "Personal expenses, drinks and alcohol",
  "Paid onboard facilities (spa, massage, etc.)",
  "Shopping and optional tours (no-shopping / no-option terms arranged separately by consultation)",
  "Single supplement for sole cabin use",
  "Visa fees where required"
 ],
 "tags": [
  "#노래교실",
  "#훼리",
  "#단체 20~100명",
  "#노쇼핑·노옵션 상담"
 ],
 "city": {
  "ko": "옌타이",
  "en": "Yantai"
 },
 "rooms": [],
 "roomJoin": false,
 "care": [],
 "guide": false
},
{
 "code": "MTA-CR-FERRY-DI",
 "ko": "[노래교실 · 사전대기] 대인훼리 인천↔다롄 — 일시 휴항 · 신조선 준비 중 · 사전 단체 대기 접수",
 "en": "[Singing Class · Pre-waitlist] Daeyin Ferry Incheon ↔ Dalian — temporarily suspended · new vessel in preparation · group waitlist open",
 "region": "cruise",
 "subregion": "ferry",
 "style": [
  "senior",
  "family"
 ],
 "days": 4,
 "nights": 3,
 "dur": "",
 "price": null,
 "photo": "images/ferry/ferry-di.webp",
 "badge": "일시 휴항 · 신조선 준비 중",
 "min": 20,
 "priv": false,
 "three": false,
 "sum": "대인훼리 인천↔다롄 노래교실 훼리여행의 사전 단체 대기 접수 상품입니다. 기존 비룡호가 2026년 1월 선령 만료로 여객 운항이 일시 중단되었고, 신조선 건조를 준비 중입니다. 2026-04-29 인천항여객터미널 · 해양한국 기준 운항 현황은 '일시 휴항 · 신조선 준비 중'입니다. 지금은 사전 단체 대기 접수만 받으며, 운항 재개가 확인되면 대기 접수한 단체에 우선 안내합니다. 재개 시에는 다롄 노래교실 항해(전담 강사 동행, 선상 미니 콘서트·노래자랑 대관, 단체 20~100명 맞춤, 노쇼핑·노옵션 상담)로 진행합니다. 금액은 상담 후 확정가입니다.",
 "sumEn": "Pre-waitlist registration for the Daeyin Ferry Incheon ↔ Dalian singing-class trip. Passenger service is temporarily suspended after the former Biryongho reached its age limit in January 2026, and a new vessel is being prepared. Operating status as of 29 Apr 2026 · Incheon Port Passenger Terminal / Marine Korea is 'Temporarily suspended · New vessel in preparation'. We are taking group pre-waitlist registrations only; when the restart is confirmed, waitlisted groups are notified first. The restored sailing will run the Dalian singing-class programme (dedicated instructor, onboard mini concert / singing contest hire, groups of 20–100, no-shopping / no-option consultation). Price is confirmed after consultation.",
 "it": [
  "1일차 (재개 시) 인천 출항 — 인천항여객터미널 집결 · 승선 수속 · 대인훼리 신조선 출항 · 선상 노래교실 오리엔테이션 (선상 1박)",
  "2일차 (재개 시) 다롄 도착 — 다롄항 도착 · 다롄 시내 관광 · 호텔 투숙 (다롄 1박)",
  "3일차 (재개 시) 다롄 관광 · 선상 노래자랑 — 다롄 관광 · 단체 노래자랑 · 출항 (저녁) · 선상 노래교실 (선상 1박)",
  "4일차 (재개 시) 인천 도착 — 인천항 도착 · 하선 · 해산"
 ],
 "itEn": [
  "Day 1 (on resumption) Depart Incheon — Meet at Incheon Port Passenger Terminal · boarding · Daeyin Ferry new vessel sets sail · singing-class orientation aboard (1 night aboard)",
  "Day 2 (on resumption) Arrive Dalian — Arrive Dalian port · Dalian sightseeing · check in to hotel (1 night in Dalian)",
  "Day 3 (on resumption) Dalian & singing contest aboard — Dalian sightseeing · group singing contest · evening departure · singing class aboard (1 night aboard)",
  "Day 4 (on resumption) Arrive Incheon — Arrive Incheon port · disembark · tour ends"
 ],
 "inc": [
  "왕복 훼리 선실 3박 (2인 1실 기준 · 선실 등급은 상담 시 확정)",
  "선상 노래교실 진행 — 전담 강사 동행 가능 · 선상 미니 콘서트·노래자랑 대관 협의",
  "단체 20~100명 맞춤 일정 · 차량 · 관광 (상담 시 확정)",
  "노쇼핑·노옵션 조건 상담"
 ],
 "incEn": [
  "Return ferry cabin, 3 nights (twin sharing · cabin grade confirmed on consultation)",
  "Onboard singing class — dedicated instructor may accompany · mini concert / singing contest hire by arrangement",
  "Tailored programme, vehicle and sightseeing for groups of 20–100 (confirmed on consultation)",
  "No-shopping / no-option terms by consultation"
 ],
 "exc": [
  "여행자보험",
  "개인 경비 · 음료 · 주류",
  "선내 유료 시설 (스파·마사지 등)",
  "쇼핑 · 선택 관광 (노쇼핑·노옵션 조건은 상담 시 별도 협의)",
  "1인 1실 사용 시 싱글차지",
  "비자 발급 비용 (필요 시)"
 ],
 "excEn": [
  "Travel insurance",
  "Personal expenses, drinks and alcohol",
  "Paid onboard facilities (spa, massage, etc.)",
  "Shopping and optional tours (no-shopping / no-option terms arranged separately by consultation)",
  "Single supplement for sole cabin use",
  "Visa fees where required"
 ],
 "tags": [
  "#노래교실",
  "#훼리",
  "#단체 20~100명",
  "#노쇼핑·노옵션 상담",
  "#사전 대기 접수"
 ],
 "city": {
  "ko": "다롄",
  "en": "Dalian"
 },
 "rooms": [],
 "roomJoin": false,
 "care": [],
 "guide": false
}
];
