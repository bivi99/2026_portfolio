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

## 메인 배너 이미지 (2x 대응)
| 파일 | 크기 | 용도 |
|---|---|---|
| assets/images/bg-1920.webp | 1920×980 | 일반 화면 |
| assets/images/bg-3840.webp | 3840×1960 | 레티나(2x) 화면 |
| assets/images/bg.jpg | 1920×980 | WebP 미지원 브라우저 |
| assets/images/keyring-866.webp | 866×1185 | 일반 화면 |
| assets/images/keyring-1800.webp | 1800×2463 | 레티나(2x) 화면 |
| assets/images/keyring.png | 866×1185 | WebP 미지원 브라우저 |

※ 현재 bg-3840 / keyring-1800은 기존 이미지를 확대한 임시본입니다.
디자인 원본에서 같은 크기로 다시 내보낸 뒤 **같은 파일명으로 덮어쓰기**만 하면 바로 선명해집니다 (코드 수정 불필요).

## 배너 소품 레이어 (FHD 1배율 화면 대응)
burst / cd / computer / folder-pink / folder-beige / cursor 는 `이름-1x.webp`(FHD용, 미리 축소)와 `이름.webp`(레티나용 원본) 두 벌이 있고, 브라우저가 화면 배율에 맞춰 자동으로 고릅니다.
원본을 교체하면 `-1x` 파일도 무대 너비 1920px 기준 크기로 다시 만들어야 합니다.
