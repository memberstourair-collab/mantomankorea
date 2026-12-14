# 맨투맨코리아 · MAN TO MAN (mantomankorea.com)

여행은 여기 다 있다! — 사람과 사람을 이어주는 매칭 여행, 맨투맨코리아 B2C 사이트.

- 정적 사이트(GitHub Pages) · 모바일 앱형 UI · 화이트·아이보리 + 청록
- 상품·예약·문의·여행 톡: Supabase(`products`, `bookings`, `inquiries`, `multitalk_messages`, `group_expenses`)
- 제휴: Travelpayouts 마커 615774(Mantomankorea 프로젝트) — Trip.com(항공·호텔), Booking.com, Klook(입장권·액티비티)
- 가격은 **B2C 판매가만** 노출합니다. B2B 입금가는 이 사이트에 없습니다.

운영: 주식회사 에이맨컴퍼니 (사업자등록번호 890-86-03758 · 통신판매업 신고번호 제2026-서울중구-1797호 · 관광사업자 등록번호 제2024-000075호, 종합여행업) · memberstour@kakao.com · 070-7547-5947

## 배포 방법 (중요)

GitHub Pages 소스 브랜치가 **`gh-pages`** 로 잡혀 있습니다(2026-12-02 개통 때 Pages가 자동 선택).

- 파일을 고칠 때는 **`main` 과 `gh-pages` 두 브랜치에 같은 내용**을 올리면 바로 배포됩니다.
  `git push origin main && git push origin main:gh-pages`
- GitHub → Settings → Pages → Branch 를 **`main`** 으로 바꾸면 앞으로 `main` 하나만 관리하면 됩니다(권장).
- 도메인: `mantomankorea.com` (CNAME 파일) · HTTPS 인증서 승인됨 · Settings에서 **Enforce HTTPS** 체크 권장.
- 데이터: Supabase `bbrdnbmhdpkxvzoqtbjs` (스키마 SQL은 `downloads/supabase_schema.sql`).
