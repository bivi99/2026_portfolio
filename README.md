# Portfolio — Cloud OS Scroll

## 폴더 구조
```
portfolio/
├─ index.html          페이지 뼈대 (섹션 구조 · 고정 텍스트)
├─ css/style.css       디자인 토큰 → 공통 컴포넌트 → 섹션별 스타일 → 반응형 순서
├─ js/script.js        맨 위 DATA 객체 + 섹션별 동작
└─ assets/
   ├─ images/          배너 요소 이미지 (bg, keyring, cd, flower …)
   └─ cursor/          픽셀 커서 SVG
```

## 내용 수정하는 법
- 프로젝트 · 경력 · 자격증 · 스킬 · 카드뉴스 · 쇼츠 · 포스터 · 드로잉 → `js/script.js`의 `DATA`만 수정
- 이미지를 넣으려면 항목에 `img: 'assets/images/파일명.jpg'` 추가 (쇼츠는 `video:`)
- 이름 · 소개문 · 링크 · 언어 → `index.html`에서 `[대괄호]` 부분 교체
- 색을 바꾸려면 `css/style.css` 맨 위 `:root` 토큰 수정

## 참고
- 스크롤 등장 효과는 크롬/엣지에서 CSS만으로 동작, 그 외 브라우저는 JS가 대신 처리
- '동작 줄이기' 설정 사용자에게는 애니메이션이 꺼짐
