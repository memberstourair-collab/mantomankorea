# 히든로컬타임즈 · 로컬 트래블 매거진 (news/)

`https://mantomankorea.com/news/` — 멤버스투어(MEMBERS Tour)가 발행·운영하는
로컬 트래블 매거진입니다. 이 폴더는 서브페이지로 배포되며, 원본 시안은
`memberstour/king-language-apps` 의 `gh-pages` `news/` 였습니다.

## 구성
- `index.html` — 매스트헤드(제호·발행일·다국어 전환·기사 검색·기사 송고), 속보 티커, 주요 기사 + 카드 그리드, 편집국/지역 특집 레일, 발행·운영 정보 푸터
- `assets/news.css` — PC 다단 그리드 / 모바일 단일 컬럼 반응형 스타일
- `assets/news.js` — 카테고리 필터, 검색, 지역 특집, 기사 상세 시트, 공유, 다국어(한/EN/日/中), 편집국(기사 송고·조회·삭제, localStorage)
- `assets/articles.js` — 기사 11편(4개 언어 본문) — 12/17 창간 샘플 9편 + 12/18 여행뉴스 2편(부산 김해공항·부산항 인바운드 관문, 외국인 QR 결제 11만 개)
- `assets/img/` — 기사 사진 20장(위키미디어 공용 자유 라이선스, 로컬 저장) + `CREDITS.md`

## 메모
- 기사 내용은 창간 준비호 샘플 콘텐츠이며, 사진은 자료사진입니다.
- 기사 상세·레일의 `Korea Pass` 링크는 `https://mantomankorea.com/` 으로 연결됩니다.
- 기사 송고 데모는 브라우저 localStorage(`hlt.savedArticles.v1`)에만 저장됩니다. 서버 전송은 없습니다.
- 다국어 전환은 UI와 기사 제목·요약·본문에 모두 적용되며, 편집국에서 송고한 기사는 한국어 원문으로 표시됩니다.
- 발행·운영: 멤버스투어 (MEMBERS Tour) · 대표/편집: 이승우 · 문의 memberstour@kakao.com
