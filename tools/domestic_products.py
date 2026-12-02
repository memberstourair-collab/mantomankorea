# -*- coding: utf-8 -*-
"""맨투맨코리아 국내여행 상품 정의 → index.html SEED 스니펫 + Supabase INSERT SQL 생성.
   가격은 모두 예시(데모) 단가입니다."""
import json, os, re

P = []
def add(**kw):
    P.append(kw)

# ---------------- 제주 ----------------
add(code='MTA-DM-JEJ3', ko='제주 시그니처 2박3일', en='Jeju Signature 3D2N',
    sum='한라산과 성산일출봉, 우도까지 제주를 한 번에. 이동이 편한 전용 차량 일정.',
    sumEn='Hallasan, Seongsan Ilchulbong and Udo in one easy 3-day loop with a private van.',
    region='jeju', theme='jeju', days=3, nights=2, b2c=689000, b2b=559000,
    photo='images/dom-jeju-signature.webp', badge='베스트', min=2,
    it=['1일차 인천·김포 → 제주, 협재 해변·오설록 티뮤지엄',
        '2일차 한라산 어리목~윗세오름, 성산일출봉 일몰',
        '3일차 우도 자전거·봉까페, 제주공항 → 인천'],
    inc=['왕복 항공', '3성급 호텔 2박(조식)', '전용 차량·기사', '성산일출봉·우도 도선', '한국어 가이드'],
    exc=['점심·저녁 식사', '개인 경비', '여행자 보험'])

add(code='MTA-DM-JEJF', ko='제주 자유여행 2박3일', en='Jeju Free & Easy 3D2N',
    sum='항공+호텔+렌터카만 묶은 자유여행. 원하는 곳에서 원하는 만큼.',
    sumEn='Flight, hotel and rental car only — explore Jeju at your own pace.',
    region='jeju', theme='jeju', days=3, nights=2, b2c=429000, b2b=349000,
    photo='images/dom-jeju-free.webp', badge='자유여행', min=2,
    it=['1일차 제주 도착, 렌터카 인수 후 숙소 체크인',
        '2일차 자유 일정 (애월·서귀포 드라이브 추천)',
        '3일차 렌터카 반납 후 귀국'],
    inc=['왕복 항공', '리조트·호텔 2박', '렌터카 2일(완전 자차 보험)', '공항 픽업 안내'],
    exc=['주유비·주차비', '식사', '입장료·액티비티'])

# ---------------- 도시·역사 ----------------
add(code='MTA-DM-SEL1', ko='서울 고궁·북촌·한강 데이투어', en='Seoul Palace · Bukchon · Han River Day Tour',
    sum='경복궁과 북촌 한옥마을, 남산과 한강 야경까지 하루에 담는 서울 시티 데이투어.',
    sumEn='Gyeongbokgung, Bukchon hanok alleys, Namsan and a Han River night cruise in one day.',
    region='korea', theme='city', days=1, nights=0, b2c=99000, b2b=79000,
    photo='images/dom-seoul-day.webp', badge='당일', min=4,
    it=['09:30 경복궁·국립고궁박물관', '12:00 광장시장 점심(선택)',
        '13:30 북촌 한옥마을·인사동', '16:00 남산 N서울타워', '18:30 한강 유람선 야경'],
    inc=['전용 차량·기사', '한국어 가이드', '경복궁 입장료', '한강 유람선 승선권'],
    exc=['점심 식사', '개인 경비', '여행자 보험'])

add(code='MTA-DM-BUS2', ko='부산·해운대·감천 KTX 1박2일', en='Busan · Haeundae · Gamcheon by KTX 2D1N',
    sum='KTX로 다녀오는 부산 핵심 코스. 감천문화마을과 해운대, 광안리 야경.',
    sumEn='Busan highlights by KTX — Gamcheon village, Haeundae beach and Gwangan night views.',
    region='korea', theme='city', days=2, nights=1, b2c=329000, b2b=269000,
    photo='images/dom-busan.webp', badge='KTX', min=2,
    it=['1일차 서울역 KTX → 부산, 감천문화마을·송도 해상케이블카, 해운대·광안리 야경',
        '2일차 흰여울문화마을·자갈치시장, KTX 귀경'],
    inc=['KTX 왕복', '3성급 호텔 1박(조식)', '전용 차량', '감천·케이블카 입장', '한국어 가이드'],
    exc=['점심·저녁 식사', '개인 경비'])

add(code='MTA-DM-GJU2', ko='경주·포항 천년고도 1박2일', en='Gyeongju · Pohang Heritage 2D1N',
    sum='불국사·석굴암과 첨성대 야경, 포항 호미곶까지 천년고도와 동해를 함께.',
    sumEn='Bulguksa, Seokguram, Cheomseongdae at night and Pohang’s Homigot sunrise point.',
    region='korea', theme='city', days=2, nights=1, b2c=299000, b2b=239000,
    photo='images/dom-gyeongju.webp', badge='', min=2,
    it=['1일차 불국사·석굴암, 황리단길, 첨성대·동궁과 월지 야경',
        '2일차 포항 호미곶·스페이스워크, 죽도시장 → 귀경'],
    inc=['전용 차량', '한옥·3성급 1박(조식)', '불국사·석굴암 입장', '한국어 가이드'],
    exc=['점심·저녁 식사', '개인 경비'])

add(code='MTA-DM-AND2', ko='안동 하회마을·도산서원 1박2일', en='Andong Hahoe · Dosan 2D1N',
    sum='하회마을과 도산서원, 한옥스테이에서 하룻밤. 조용한 한국의 정서.',
    sumEn='Hahoe folk village, Dosan Seowon and a night in a traditional hanok stay.',
    region='korea', theme='city', days=2, nights=1, b2c=269000, b2b=219000,
    photo='images/dom-andong.webp', badge='', min=2,
    it=['1일차 안동 도착, 하회마을·부용대, 한옥스테이 체크인',
        '2일차 도산서원·퇴계종택, 안동찜닭 점심 → 귀경'],
    inc=['전용 차량', '한옥스테이 1박(조식)', '하회마을 입장', '한국어 가이드'],
    exc=['점심·저녁 식사', '개인 경비'])

# ---------------- 자연·힐링 ----------------
add(code='MTA-DM-GNG2', ko='강릉·속초·설악산 힐링 1박2일', en='Gangneung · Sokcho · Seoraksan 2D1N',
    sum='안목 커피거리와 경포대, 설악산 케이블카로 쉬어가는 동해안 힐링 코스.',
    sumEn='Coffee street, Gyeongpo beach and the Seoraksan cable car — a calm east coast break.',
    region='korea', theme='nature', days=2, nights=1, b2c=289000, b2b=229000,
    photo='images/dom-gangneung.webp', badge='', min=2,
    it=['1일차 안목해변 커피거리, 경포대, 속초 중앙시장',
        '2일차 설악산 케이블카·권금성, 낙산사 → 귀경'],
    inc=['전용 차량', '3성급 호텔 1박(조식)', '설악산 케이블카 왕복', '한국어 가이드'],
    exc=['식사', '개인 경비'])

add(code='MTA-DM-YEO2', ko='여수 밤바다·순천만국가정원 1박2일', en='Yeosu Night Sea · Suncheon Bay 2D1N',
    sum='여수 밤바다와 낭만포차, 순천만 갈대밭까지 남해안 대표 야경 코스.',
    sumEn='Yeosu’s night sea and Suncheon Bay reed fields — the south coast’s best night views.',
    region='korea', theme='nature', days=2, nights=1, b2c=279000, b2b=219000,
    photo='images/dom-yeosu.webp', badge='', min=2,
    it=['1일차 여수 해상케이블카, 밤바다 낭만포차',
        '2일차 순천만국가정원·갈대밭 → 귀경'],
    inc=['전용 차량', '호텔 1박(조식)', '케이블카·국가정원 입장', '한국어 가이드'],
    exc=['식사', '개인 경비'])

add(code='MTA-DM-ULD3', ko='울릉도·독도 2박3일', en='Ulleungdo · Dokdo 3D2N',
    sum='배로만 갈 수 있는 울릉도와 독도. 3일 동안 섬 전체를 천천히.',
    sumEn='Ulleungdo and Dokdo by ferry — three unhurried days across the island.',
    region='korea', theme='nature', days=3, nights=2, b2c=749000, b2b=629000,
    photo='images/dom-ulleungdo.webp', badge='독도', min=4,
    it=['1일차 묵호·포항 출항 → 울릉도, 저동 촛대바위',
        '2일차 독도 입도, 관음도·삼선암',
        '3일차 성인봉·봉래폭포 → 귀항'],
    inc=['왕복 여객선', '울릉도 숙박 2박(조식)', '독도 입도선', '섬 투어 차량', '한국어 가이드'],
    exc=['식사', '입도료 일부', '개인 경비'])

# ---------------- 미식·맛집투어 ----------------
add(code='MTA-DM-FOD1', ko='전주·담양·남원 미식 1박2일', en='Jeonju · Damyang · Namwon Food Tour 2D1N',
    sum='비빔밥·떡갈비·한정식·전통시장까지, 전라도 대표 맛을 제대로 먹는 미식투어.',
    sumEn='Bibimbap, tteokgalbi, hanjeongsik and traditional markets — a proper Jeolla food tour.',
    region='korea', theme='food', days=2, nights=1, b2c=279000, b2b=219000,
    photo='images/dom-food-jeonju.webp', badge='미식', min=2,
    it=['1일차 전주 한옥마을·경기전, 남부시장 야시장 (비빔밥·콩나물국밥)',
        '2일차 담양 죽녹원·떡갈비, 남원 춘향테마파크·추어탕'],
    inc=['전용 차량', '한옥스테이 1박', '조식', '미식 4식(비빔밥·떡갈비·한정식·추어탕)', '시장 투어 가이드'],
    exc=['주류', '개인 경비'])

add(code='MTA-DM-FOD2', ko='부산·통영 해산물·야시장 미식 1박2일', en='Busan · Tongyeong Seafood Tour 2D1N',
    sum='통영 중앙시장부터 자갈치·깡통야시장까지, 남해안 해산물을 하루 두 번.',
    sumEn='Tongyeong market seafood and Busan’s Jagalchi and night markets in one weekend.',
    region='korea', theme='food', days=2, nights=1, b2c=319000, b2b=259000,
    photo='images/dom-food-tongyeong.webp', badge='미식', min=2,
    it=['1일차 통영 중앙시장·서호시장, 굴·멍게 해산물 한 상',
        '2일차 부산 자갈치시장·깡통야시장, 밀면·돼지국밥'],
    inc=['전용 차량', '호텔 1박(조식)', '미식 3식', '시장 쿠폰', '시장 투어 가이드'],
    exc=['주류', '개인 경비'])

add(code='MTA-DM-FOD3', ko='강릉·속초 대게·중앙시장 미식 1박2일', en='Gangneung · Sokcho Crab & Market Tour 2D1N',
    sum='속초 대게와 홍게, 강릉 초당순두부와 안목 커피까지 동해안 미식 한 바퀴.',
    sumEn='Sokcho snow crab, Gangneung soft tofu and Anmok coffee — an east coast food loop.',
    region='korea', theme='food', days=2, nights=1, b2c=299000, b2b=239000,
    photo='images/dom-food-gangneung.webp', badge='미식', min=2,
    it=['1일차 강릉 중앙시장·안목 커피거리, 초당순두부',
        '2일차 속초 중앙시장 대게·홍게, 아바이마을 → 귀경'],
    inc=['전용 차량', '호텔 1박(조식)', '대게 정식 1회', '시장 투어 가이드'],
    exc=['주류', '개인 경비'])

add(code='MTA-DM-JEJT', ko='제주 미식 1박2일', en='Jeju Food Tour 2D1N',
    sum='흑돼지와 고기국수, 동문시장 야식까지. 제주 사람이 먹는 맛만 골랐습니다.',
    sumEn='Black pork, gogi-guksu noodles and Dongmun market — the food locals actually eat.',
    region='jeju', theme='food', days=2, nights=1, b2c=259000, b2b=209000,
    photo='images/dom-food-jeju.webp', badge='미식', min=2,
    it=['1일차 제주 도착, 동문재래시장·흑돼지 거리',
        '2일차 고기국수·빙떡, 서귀포 올레시장 → 귀국'],
    inc=['왕복 항공', '호텔 1박(조식)', '전용 차량', '미식 3식', '시장 투어 가이드'],
    exc=['주류', '개인 경비'])

# ---------------- 국내 골프 ----------------
add(code='MTA-GF-DM1', ko='평창·원주 명문 골프 1박2일', en='Pyeongchang · Wonju Golf 2D1N',
    sum='산자락 명문 코스에서 36홀. 리조트 1박과 카트·캐디까지 한 번에.',
    sumEn='36 holes on mountain courses with resort stay, cart and caddie included.',
    region='korea', theme='golf', days=2, nights=1, b2c=399000, b2b=329000,
    photo='images/golf-pyeongchang.webp', badge='골프', min=4,
    it=['1일차 18홀 라운드, 리조트 체크인', '2일차 18홀 라운드 후 귀경'],
    inc=['36홀 그린피', '리조트 1박(조식)', '카트·캐디', '전용 차량'],
    exc=['클럽하우스 식사', '개인 경비'])

add(code='MTA-GF-DM2', ko='태안·서해안 36홀 1박2일', en='Taean West Coast Golf 2D1N',
    sum='바다를 끼고 도는 서해안 코스에서 36홀. 차로 가까운 주말 골프.',
    sumEn='36 holes on seaside west coast courses — an easy weekend golf trip.',
    region='korea', theme='golf', days=2, nights=1, b2c=349000, b2b=289000,
    photo='images/golf-taean.webp', badge='골프', min=4,
    it=['1일차 18홀 라운드, 리조트 체크인', '2일차 18홀 라운드 후 귀경'],
    inc=['36홀 그린피', '리조트 1박(조식)', '카트·캐디', '전용 차량'],
    exc=['클럽하우스 식사', '개인 경비'])

add(code='MTA-GF-DM3', ko='여수·남해 36홀 2박3일', en='Yeosu · Namhae Golf 3D2N',
    sum='남해 바다를 보며 36홀, 여수 밤바다까지 여유 있게 2박.',
    sumEn='36 holes over the South Sea with two nights and Yeosu’s night sea.',
    region='korea', theme='golf', days=3, nights=2, b2c=649000, b2b=539000,
    photo='images/golf-yeosu.webp', badge='골프', min=4,
    it=['1일차 이동 후 18홀 라운드', '2일차 18홀 라운드, 남해 독일마을', '3일차 여수 밤바다 → 귀경'],
    inc=['36홀 그린피', '리조트 2박(조식)', '카트·캐디', '전용 차량'],
    exc=['클럽하우스 식사', '개인 경비'])

# ---------------- 스키캠프 ----------------
add(code='MTA-SK-PYE2', ko='평창 용평 스키캠프 1박2일', en='Yongpyong Ski Camp 2D1N',
    sum='리프트권·장비 렌탈·강습까지 한 번에. 초보 가족도 첫날부터 서는 스키캠프.',
    sumEn='Lift pass, rental and lessons in one — a ski camp beginners can enjoy from day one.',
    region='korea', theme='ski', days=2, nights=1, b2c=249000, b2b=199000,
    photo='images/dom-ski-yongpyong.webp', badge='스키', min=4,
    it=['1일차 용평 도착, 장비 렌탈·기초 강습, 야간 리프트',
        '2일차 오전 강습·자유 활강 후 귀경'],
    inc=['리조트 1박(조식)', '리프트권 2일', '스키·보드 장비 렌탈', '그룹 강습 2회', '전용 차량'],
    exc=['식사', '헬멧·고글 등 보호장비', '개인 경비'])

add(code='MTA-SK-HWY3', ko='정선 하이원 스키캠프 2박3일', en='High1 Ski Camp 3D2N',
    sum='리프트 3일과 강습 3회. 2박 3일이면 초보도 제법 내려옵니다.',
    sumEn='Three days of lift passes and lessons — beginners will be skiing down by day three.',
    region='korea', theme='ski', days=3, nights=2, b2c=459000, b2b=379000,
    photo='images/dom-ski-high1.webp', badge='스키', min=4,
    it=['1일차 하이원 도착, 장비 렌탈·기초 강습',
        '2일차 오전 강습, 오후 자유 활강, 야간 스키',
        '3일차 강습·정선 아리랑시장 → 귀경'],
    inc=['리조트 2박(조식)', '리프트권 3일', '스키·보드 장비 렌탈', '그룹 강습 3회', '전용 차량'],
    exc=['식사', '헬멧·고글 등 보호장비', '개인 경비'])

# ---------------- 출력 ----------------
def q(s):
    return "'" + str(s).replace('\\', '\\\\').replace("'", "’") + "'"

def js_entries():
    out = []
    for i, p in enumerate(P):
        arr = lambda xs: '[' + ','.join(q(x) for x in xs) + ']'
        out.append(
            "  {code:%s,ko:%s,en:%s,region:%s,theme:%s,days:%d,nights:%d,price:%d,photo:%s,badge:%s,min:%d,\n"
            "   sum:%s,sumEn:%s,\n"
            "   it:%s,\n"
            "   inc:%s,exc:%s},"
            % (q(p['code']), q(p['ko']), q(p['en']), q(p['region']), q(p['theme']), p['days'], p['nights'],
               p['b2c'], q(p['photo']), q(p['badge']), p['min'], q(p['sum']), q(p['sumEn']),
               arr(p['it']), arr(p['inc']), arr(p['exc'])))
    return '\n'.join(out)

def sql_array(xs):
    # PostgreSQL text[] literal — q() 가 작은따옴표를 ’ 로 바꾸므로 추가 이스케이프 불필요
    return 'ARRAY[' + ', '.join(q(x) for x in xs) + ']::text[]'

def sql_file():
    lines = []
    lines.append("-- 맨투맨코리아 · 국내여행 상품 18종 (2026-12-03)")
    lines.append("-- Supabase SQL Editor 에 붙여 실행하세요. 가격은 모두 예시(데모) 단가입니다.")
    lines.append("-- anon(publishable) 키로는 products INSERT 가 RLS 로 막혀 있어, SQL Editor(서비스 롤)에서 실행합니다.")
    lines.append("-- site = mantoman : B2C(맨투맨)에만 노출. B2B(멤버스투어) 상품 목록은 그대로 둡니다.")
    lines.append("-- code 가 unique 여야 ON CONFLICT 가 동작합니다. (products.code)")
    lines.append("-- 만약 \"there is no unique or exclusion constraint matching the ON CONFLICT specification\"(42P10) 이 나오면")
    lines.append("-- 아래를 먼저 실행한 뒤 다시 돌리세요:")
    lines.append("--   ALTER TABLE public.products ADD CONSTRAINT products_code_key UNIQUE (code);")
    lines.append("")
    lines.append("INSERT INTO public.products")
    lines.append("  (code, title_ko, title_en, summary_ko, summary_en, region, days, nights,")
    lines.append("   price_b2b, price_b2c, currency, photo, badge, itinerary, includes, excludes,")
    lines.append("   min_pax, is_hidden, is_active, sort, site)")
    lines.append("VALUES")
    rows = []
    for i, p in enumerate(P):
        rows.append(
            "  (%s, %s, %s, %s, %s, %s, %d, %d,\n   %d, %d, 'KRW', %s, %s,\n   %s,\n   %s, %s,\n   %d, false, true, %d, 'mantoman')"
            % (q(p['code']), q(p['ko']), q(p['en']), q(p['sum']), q(p['sumEn']), q(p['region']),
               p['days'], p['nights'], p['b2b'], p['b2c'], q(p['photo']),
               "NULL" if not p['badge'] else q(p['badge']),
               sql_array(p['it']), sql_array(p['inc']), sql_array(p['exc']),
               p['min'], 101 + i))
    lines.append(',\n'.join(rows))
    lines.append("ON CONFLICT (code) DO UPDATE SET")
    lines.append("  title_ko = EXCLUDED.title_ko, title_en = EXCLUDED.title_en,")
    lines.append("  summary_ko = EXCLUDED.summary_ko, summary_en = EXCLUDED.summary_en,")
    lines.append("  region = EXCLUDED.region, days = EXCLUDED.days, nights = EXCLUDED.nights,")
    lines.append("  price_b2b = EXCLUDED.price_b2b, price_b2c = EXCLUDED.price_b2c,")
    lines.append("  photo = EXCLUDED.photo, badge = EXCLUDED.badge, itinerary = EXCLUDED.itinerary,")
    lines.append("  includes = EXCLUDED.includes, excludes = EXCLUDED.excludes,")
    lines.append("  min_pax = EXCLUDED.min_pax, is_active = true, is_hidden = false,")
    lines.append("  sort = EXCLUDED.sort, site = 'mantoman', updated_at = now();")
    lines.append("")
    lines.append("-- 확인")
    lines.append("SELECT code, title_ko, region, price_b2c FROM public.products")
    lines.append(" WHERE code LIKE 'MTA-DM-%' OR code LIKE 'MTA-SK-%' OR code LIKE 'MTA-GF-DM%'")
    lines.append(" ORDER BY sort;")
    return '\n'.join(lines) + '\n'

if __name__ == '__main__':
    base = os.path.dirname(os.path.abspath(__file__))
    open(os.path.join(base, 'domestic_seed.js.txt'), 'w', encoding='utf-8').write(js_entries() + '\n')
    open('/workspace/downloads/supabase_domestic_products.sql', 'w', encoding='utf-8').write(sql_file())
    print(len(P), 'products')
