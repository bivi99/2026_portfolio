/* ==========================================================================
   Portfolio — script.js
   --------------------------------------------------------------------------
   목차
   01. DATA        : 화면에 그려지는 모든 내용 (여기만 고치면 됨)
   02. 공통 함수   : 선택자, 숫자 표기, 이미지/자리표시, 스와이프, 무한 루프
   03. Header      : 현재 섹션 표시 · 스크롤 진행 바
   04. Hero        : 키링 첫 등장(낙하) · 스프링 물리(호버) · 클릭 별 터짐
   05. Profile     : 목록 생성 · 창 접기 · 사진 뒤집기 · 스킬 게이지
   06. 01 Main     : 폴더 선택 → 프로젝트 정보 교체
   07. 02 Redesign  : 비교 슬라이더 (스크롤하면 자동으로 쓸려 열림)
   08. 03 Detail   : 상세페이지 탭
   09. 04 Card     : 테마 버튼 + 카드 슬라이드
   10. 05 Shorts   : 무한 캐러셀 + 자동 재생
   11. 06 Poster   : 부채꼴 포스터
   11-1. 07 Extra  : 탐색기 목록 보기 (정렬 · 선택 · 열기)
   12. 08 Drawing  : 필름 무한 루프 + 룰렛
   13. Contact     : 자석 버튼 · 이메일 복사
   13-1. 마우스 반짝이 : 마우스가 지나간 자리에 별 · 점 반짝임
   14. 스크롤 등장 효과 (scroll-driven 미지원 브라우저용)

   ※ 이미지를 넣으려면 DATA 항목에 img: 'assets/images/파일명' 을 추가하세요.
     img가 없으면 색 배경 + [자리표시 글자]가 보입니다.
   ========================================================================== */


/* 01. DATA =============================================================== */
const DATA = {
  email: 'hyeonbi999@gmail.com',

  // 헤더 메뉴 (id = 섹션 id). works: true 인 항목은 "0N / 07 · 이름" 형식으로 표시
  sections: [
    { id: 'profile', label: 'Profile', now: 'ABOUT ME' },
    { id: 'main', label: 'Main', now: 'MAIN', works: true },
    { id: 'redesign', label: 'Redesign', now: 'REDESIGN', works: true },
    { id: 'detail', label: 'Detail', now: 'DETAIL', works: true },
    { id: 'card', label: 'Card', now: 'CARD NEWS', works: true },
    { id: 'shorts', label: 'Shorts', now: 'SHORTS', works: true },
    { id: 'poster', label: 'Poster', now: 'POSTER', works: true },
    { id: 'extra', label: 'Extra', now: 'EXTRA', works: true },
    { id: 'art', label: 'Art', now: 'DRAWING', works: true },
    { id: 'contact', label: 'Contact', now: 'SAY HI ✦' },
  ],

  // ※ 일본어 버전 : 어느 항목이든 ja: { 바꿀 칸: '일본어' } 를 넣으면 JP 선택 시 그 칸만 일본어로 바뀜
  //   (ja 가 없는 칸은 한국어 그대로 표시)

  // 화면 알림 문구
  ui: {
    soon: '✦ 곧 공개될 예정이에요!', copied: '✓ 이메일이 복사됐어요!', maint: '유지보수',
    ja: { soon: '✦ 近日公開予定です！', copied: '✓ メールアドレスをコピーしました！', maint: '保守' },
  },

  // 이력서 · 경력기술서 PDF : me.jpg 아래 링크 줄 버튼 (새 탭으로 열림)
  //   name = 버튼 글자 · file = PDF 경로 (비우면 누를 때 '곧 공개' 알림)
  //   JP 선택 시 ja 의 이름 · 파일로 바뀜 (일본어 履歴書 · 職務経歴書를 따로 연결)
  docs: [
    { name: '이력서', file: 'assets/docs/resume_ko.pdf', ja: { name: '履歴書', file: 'assets/docs/resume_ja.pdf' } },
    { name: '경력기술서', file: 'assets/docs/career_ko.pdf', ja: { name: '職務経歴書', file: 'assets/docs/career_ja.pdf' } },
  ],

  career: [
    {
      period: '2026.07 — 2026.12 ⭐NOW⭐', title: '나래디자인학원', desc: 'AI활용, 디자인, 코딩, 영상', dot: '#FF5FB0',
      ja: { title: 'ナレデザイン学院', desc: 'AI活用・デザイン・コーディング・映像' }
    },
    // detail: careerDetails 의 키 → 항목에 '▸ open' 버튼이 생기고, 누르면 상세 팝업이 열림
    {
      period: '2024.04 — 2026.05 · JAPAN', title: '(株)Will Smart', desc: '웹/어플 개발&유지보수, 데이터 분석 ', dot: '#8E5BE8', detail: 'willsmart',
      ja: { desc: 'Web/アプリ開発・保守、データ分析' }
    },
    {
      period: '2023.06 - 2024.02', title: 'ABC Digital Expert 7기', desc: '백엔드 직무 & 비지니스 일본어 교육 수료', dot: '#2F6FC4',
      ja: { title: 'ABC Digital Expert 7期', desc: 'バックエンド職 & ビジネス日本語研修 修了' }
    },
    {
      period: '2018.12 - 2019.01', title: '기타큐슈 단기 어학 연수', desc: 'YMCA교육 수료 & 기타큐슈 지역 라디오 출연', dot: '#D8F22A',
      ja: { title: '北九州 短期語学研修', desc: 'YMCA研修 修了 & 北九州の地域ラジオに出演' }
    },
    {
      period: '2018.04 - 2023.03', title: '부산외국어대학교', desc: '일본IT학과, 무역학과 졸업', dot: '#FFB800',
      ja: { title: '釜山外国語大学', desc: '日本IT学科・貿易学科 卒業' }
    },
  ],

  // 경력 상세 팝업 내용 ([ ] 로 된 부분은 예시 → 직접 고쳐 주세요)
  // 프로젝트는 3~4개 추천. 항목을 지우면 해당 줄은 팝업에서 자동으로 빠짐
  // shot : 프로젝트 사진 1장 경로 (예: 'assets/images/resi-charge.png') · 칸 안에 잘리지 않고 전부 보임
  //        '' 이면 자리표시 칸, shot 줄을 지우면 사진 영역 자체가 사라짐
  // maint     : (선택) true 이면 왼쪽 탭에 '유지보수' 배지가 붙음 (회사 요약 문장과 연결)
  // shotRatio : (선택) 칸 비율 '가로 / 세로'. 없으면 '16 / 9' (폭은 280px 그대로)
  // shotFill  : (선택) true 이면 사진 칸 높이를 왼쪽 글(MY ROLE ~ BUILT 등 마지막 항목)에 맞춤 → 세로로 긴 사진용
  // shotLink  : (선택) 사진을 눌렀을 때 열 주소 (예: 회사 홈페이지 도입 사례 페이지). 비우면 사진 원본이 열림
  //             여러 개면 배열로 → 사진 아래에 링크 버튼이 개수만큼 생김
  //             예) [{ label: 'MATSUE', url: '...' }, { label: 'HACHINOHE', url: '...' }]  (주소만 넣으면 LINK 01, 02 …)
  careerDetails: {
    willsmart: {
      file: 'willsmart.log',
      company: '(株)Will Smart',
      period: '2024.04 — 2026.05 · JAPAN',
      role: '백엔드 엔지니어 · 데이터 사이언티스트',
      summary: '인프라 중심의 IT 기업에서 웹/앱 서비스 개발·유지보수와 데이터 분석을 담당했습니다.<br>그 외 5개 이상의 프로젝트 단위 테스트·통합 테스트에 참여했습니다.<br>‘유지보수’ 표시가 있는 프로젝트는 고객사와 직접 소통하며 요구사항 확인부터 대응까지 맡았습니다.',
      ja: {
        role: 'バックエンドエンジニア · データサイエンティスト',
        summary: 'インフラ中心のIT企業で、Web/アプリサービスの開発・保守とデータ分析を担当しました。<br>そのほか、複数プロジェクトの単体テスト・結合テストに参加しました。<br>「保守」マークの案件は、顧客との直接のやり取りから対応まで担当しました。',
      },
      stack: ['Java', 'Spring Boot', 'Python', 'SQL', 'AWS', 'Firebase', 'GCS', 'Tableau'],
      projects: [
        {
          name: '(주)파나소닉 Resi-Charge',
          period: '2024.05 — 2025.09',
          intro: 'Resi-Charge는 집합 주택용 EV 충전 서비스입니다.',
          shot: 'assets/images/profile/career/resi-charge.webp',
          shotFill: true,       // 세로로 긴 앱 화면 → 사진 높이를 왼쪽 글 끝에 맞춤
          shotLink: 'https://willsmart.co.jp/case-detail.html?id=ev-residential-platform',
          role: '2차 개발, 테스트, 유지보수 담당',
          built: [
            '예약 관리 기능 담당',
            '사용자(마이페이지 세부 컨텐츠)기능 담당',
            '2차~4차 개발의 단위 테스트 & 통합 테스트 담당',
          ],
          stack: ['Java', 'Spring Boot', 'MySQL'],
          ja: {
            name: 'パナソニック(株) Resi-Charge',
            intro: 'Resi-Chargeは集合住宅向けのEV充電サービスです。',
            role: '二次開発・テスト・保守を担当',
            built: [
              '予約管理機能を担当',
              'ユーザー機能（マイページ詳細コンテンツ）を担当',
              '第2〜4次開発の単体テスト・結合テストを担当',
            ],
          },
        },
        {
          name: '사내 시스템<br>월간 프로젝트 정산 페이지',
          period: '2024.06 — 2024.07',
          intro: '매달 수작업으로 작성하던 프로젝트 정산을, 본부장급 관리자가 바로 확인할 수 있도록 만든 사내 정산 페이지',
          // 사내 툴이라 사진·링크 없음 → shot 줄을 넣지 않으면 사진 영역이 빠짐
          role: '신규 페이지 기능 구현',
          built: [
            '프로젝트별 월 매출 · 개인별 투입 공수 조회 기능 개발',
            '공수 기반 비용 계산 및 프로젝트 잔여 금액 산출 로직 구현',
            '정산 결과 Excel 다운로드 기능 구현',
          ],
          stack: ['Java', 'Spring Boot', 'SQL'],
          ja: {
            name: '社内システム<br>月次プロジェクト精算',
            intro: '毎月手作業で作成していたプロジェクト精算を、本部長クラスの管理職がすぐ確認できるようにした社内精算ページ',
            role: '新規ページの機能実装',
            built: [
              'プロジェクト別月次売上・個人別工数の照会機能を開発',
              '工数に基づくコスト計算とプロジェクト残額の算出ロジックを実装',
              '精算結果のExcelダウンロード機能を実装',
            ],
          },
        },
        {
          name: '하네다 공항 전광판 키팅 작업',
          period: '2024.10 — 2024.12',
          intro: '하네다 공항 내 디지털 사이니지 업데이트를 위한 사전 키팅 및 검증 작업',
          shot: 'assets/images/profile/career/signage.png',
          shotLink: 'https://willsmart.co.jp/case-detail.html?id=hp-signage-20200930',
          built: [
            '심야 시간대 키팅 작업을 통한 업데이트 대상 장비 사전 준비',
            '업데이트 작업을 위한 장비 및 시스템 환경 점검',
            '업데이트 적용 전후 정상 작동 여부 확인'
          ],
          stack: ['Digital Signage', 'System Testing', 'Device Setup'],
          ja: {
            name: '羽田空港 電光掲示板キッティング作業',
            intro: '羽田空港内デジタルサイネージ更新に向けた事前キッティングおよび検証作業',
            built: [
              '深夜帯のキッティング作業による更新対象機器の事前準備',
              '更新作業に向けた機器およびシステム環境の点検',
              '更新適用前後の正常動作確認',
            ],
          },
        },
        {
          name: '구마모토 버스<br>운행시간표 통합 분석 서비스',
          maint: true,          // 유지보수 프로젝트 → 탭에 '유지보수' 배지
          period: '2025.04 — 2026.05',
          intro: '구마모토현 내 버스 사업자 5사의 데이터 통합, 관리, 분석을 실시',
          shot: 'assets/images/profile/career/km.png',
          shotLink: 'https://willsmart.co.jp/case-detail.html?id=hp-data-20210618',
          role: '유지보수・운영',
          built: [
            '월간 정기 유지보수 및 운영 중 발생한 오류 대응',
            'Tableau 기반 데이터 시각화 화면 추가 구축',
            'GCS 연동을 통한 CSV 파일의 Excel 자동 변환 기능 구축'
          ],
          stack: ['Tableau', 'GCS', 'Python', 'pandas'],
          ja: {
            name: '熊本バス<br>運行時刻表 統合分析サービス',
            intro: '熊本県内のバス事業者5社のデータ統合・管理・分析を実施',
            role: '保守・運用',
            built: [
              '月次定期保守および運用中に発生したエラーへの対応',
              'Tableauによるデータ可視化画面の追加構築',
              'GCS連携によるCSVファイルのExcel自動変換機能の構築',
            ],
          },
        },
        {
          name: 'JR도카이버스<br> 운송 데이터 시각화',
          maint: true,          // 유지보수 프로젝트 → 탭에 '유지보수' 배지
          period: '2025.04 — 2026.05',
          intro: '고속버스의 운행·예매 데이터를 Google Cloud로 통합하고 Tableau로 시각화하는 수송실적 분석 도구',
          shot: 'assets/images/profile/career/jrtokai-tableau.jpg',
          shotLink: 'https://willsmart.co.jp/case-detail.html?id=hp-data-20221013',
          role: '추가 개발, 유지보수・운영',
          built: [
            'Tableau 화면 오류·데이터 오류 등 긴급 장애의 원인 파악 및 복구 대응',
            '운영 중인 시각화 도구의 추가 개발 참여',
          ],
          stack: ['Tableau', 'Google Cloud', 'Python'],
          ja: {
            name: 'JR東海バス<br>輸送データ可視化',
            intro: '高速バスの運行・予約データをGoogle Cloudで統合し、Tableauで可視化する輸送実績分析ツール',
            role: '追加開発・保守・運用',
            built: [
              'Tableau画面の不具合やデータ不具合など、緊急障害の原因調査・復旧対応',
              '可視化ツールの追加開発に参加',
            ],
          },
        },
        {
          name: '마츠에·하치노헤<br>IC카드 데이터 분석',
          maint: true,          // 유지보수 프로젝트 → 탭에 '유지보수' 배지
          period: '2025.06 — 2026.05',
          intro: '마츠에시, 하치노헤시의 IC카드 데이터 통합, 관리, 분석을 실시',
          shot: 'assets/images/profile/career/tableau.jpg',
          shotLink: [
            { label: 'MATSUE', url: 'https://willsmart.co.jp/case-detail.html?id=hp-data-20240911' },
            { label: 'HACHINOHE', url: 'https://willsmart.co.jp/case-detail.html?id=hp-data-20240619' },
          ],
          role: '유지보수・운영',
          built: [
            '월간 정기 유지보수 및 운영 중 발생한 오류 대응',
            'Tableau 기반 데이터 시각화 화면 추가 구축',
            '신규 요금제 도입 이후 3차 개발 전반 담당'
          ],
          stack: ['Tableau', 'GCS', 'Python', 'Firebase'],
          ja: {
            name: '松江・八戸<br>ICカード データ分析',
            intro: '熊本県内のバス事業者5社のデータ統合・管理・分析を実施',
            role: '保守・運用',
            built: [
              '月次定期保守および運用中に発生したエラーへの対応',
              'Tableauによるデータ可視化画面の追加構築',
              'GCS連携によるCSVファイルのExcel自動変換機能の構築',
            ],
          },
        },
        {
          name: '사가·누마즈<br> GTFS 데이터 활용 서비스',
          maint: true,          // 유지보수 프로젝트 → 탭에 '유지보수' 배지
          period: '2025.08 — 2026.05',
          intro: '사가역 버스센터·누마즈역 남쪽 출구의 GTFS 기반 버스 운행정보 디지털 사이니지',
          shot: 'assets/images/profile/career/gtfs-signage.jpg',
          shotLink: [
            { label: 'SAGA', url: 'https://willsmart.co.jp/case-detail.html?id=hp-signage-20221110' },
            { label: 'NUMAZU', url: 'https://willsmart.co.jp/case-detail.html?id=hp-signage-20220407' },
          ],
          role: '유지보수・운영',
          built: [
            '운행 데이터 오류를 중심으로, 사이니지 표시 오류 등 긴급 장애의 원인 파악 및 복구 대응',
            '비정기 업무였지만 약 2개월에 한 번은 꾸준히 유지보수 작업 진행',
          ],
          stack: ['GTFS-JP', 'GTFS-RT', 'Will-Sign', 'Digital Signage'],
          ja: {
            name: '佐賀・沼津<br>GTFSデータ活用サービス',
            intro: '佐賀駅バスセンター・沼津駅南口に設置された、GTFSデータを活用したバス運行情報デジタルサイネージ',
            role: '保守・運用',
            built: [
              '運行データの不具合を中心に、サイネージの表示不具合など緊急障害の原因調査・復旧対応',
              '不定期の業務ながら、約2か月に1回は継続して保守作業を実施',
            ],
          },
        },
      ],
    },
  },

  certs: [
    { name: 'JLPT N1', org: '일본국제교육지원협회', date: '2022.09', ja: { org: '日本国際教育支援協会' } },
    { name: 'JAVA SILVER SE17', org: 'Oracle', date: '2026.04' },
    // { name: '[자격증 03]', org: '[발급 기관]', date: '20XX.XX' },
  ],

  skills: [
    { name: 'Figma', kind: 'DESIGN', level: 90, color: '#FF5FB0' },
    { name: 'Photoshop · Illustrator', kind: 'DESIGN', level: 80, color: '#FF5FB0' },
    { name: 'Premiere · After Effects', kind: 'MOTION', level: 40, color: '#8E5BE8' },
    { name: 'HTML · CSS · React', kind: 'FRONT', level: 80, color: '#2F6FC4' },
    { name: '[Java · Python] · SQL', kind: 'BACK', level: 80, color: '#2F6FC4' },
  ],

  // 01 메인 프로젝트 : color 폴더색 / light 폴더 앞판 / bg 키비주얼 배경
  //   links : 아래 버튼 목록 (개수 자유)
  //     icon  = web(웹사이트) · app(모바일) · book(e-book) · doc(문서) · mockup(목업) 중 하나
  //     label = 버튼 이름 / file = 아래 작은 글씨 / url = 연결 주소 ('#'이면 "준비 중" 알림)
  projects: [
    {
      name: '1st Project', sub: 'UI/UX · BX', dir: '1st_Project', color: '#FF5FB0', light: '#FF8CC6', bg: '#FFC6E3',
      tag: 'UI/UX · BX · 2026', title: 'Ðoil',
      desc: '일본 워킹홀리데이, 취업, 유학으로 처음 일본에 가게 되는 사람들을 위한 정착 가이드 어플',
      meta: 'Tools : Figma, Ai, Photoshop<br>Period : 2026.08 – 2026.09', kv: '[1ST PROJECT KEY VISUAL]', img: 'assets/images/main_pj/doil-kv-1280.webp', video: 'assets/images/main_pj/doil-kv-motion.mp4',
      ja: { desc: 'ワーキングホリデー・就職・留学で初めて日本へ渡る人のための生活ガイドアプリ' },
      links: [
        { icon: 'web', label: '랜딩 사이트', file: 'landing.url ↗', url: 'https://bivi99.github.io/doil-landing-page/', ja: { label: 'ランディングサイト' } },
        { icon: 'app', label: '모바일앱 사이트', file: 'app.url ↗', url: 'https://bivi99.github.io/doil-m/', ja: { label: 'モバイルアプリサイト' } },
        { icon: 'mockup', label: '브랜드 플래닝 & 목업', file: 'case-study.url ↗', url: 'https://bivi99.github.io/doil-planing-case-study/', ja: { label: 'ブランドプランニング & モックアップ' } },
        { icon: 'doc', label: '앱 가이드', file: 'guidebook.url ↗', url: 'https://bivi99.github.io/doil-app-guide/', ja: { label: 'アプリガイド' } },
      ],
    },
    {
      name: '2nd Project', sub: 'Web · BX', dir: '2nd_Project', color: '#FFB800', light: '#FFE0A8', bg: '#FFF1C9',
      tag: 'Web · BX · 2026', title: "L'Affiné",
      desc: '1887년 사보이에서 시작된 숙성 치즈 가게 L\'Affiné의 브랜드 웹사이트 — "시간이 만든 치즈"를 오래된 카탈로그처럼 소개',
      meta: 'Tools : Figma, HTML/CSS/JS, AI<br>Period : 2026.10', kv: "L'Affiné 키비주얼 — 어두운 숙성고를 배경으로 한 로고와 웹사이트·모바일 화면", img: 'assets/images/main_pj/laffine-kv-1280.webp', video: 'assets/images/main_pj/laffine-kv-motion.mp4',
      ja: { desc: '1887年サヴォワ創業の熟成チーズ店 L\'Affiné のブランドサイト — 「時間がつくるチーズ」を古いカタログのように紹介' },
      links: [
        { icon: 'web', label: '웹사이트', file: 'site.url ↗', url: 'https://bivi99.github.io/LAffine_site/', ja: { label: 'Webサイト' } },
        { icon: 'doc', label: '와이어프레임', file: 'wireframe.fig ↗', url: '#', ja: { label: 'ワイヤーフレーム' } },
        { icon: 'mockup', label: '목업', file: 'mockup.png ↗', url: '#', ja: { label: 'モックアップ' } },
      ],
    },
  ],

  // 02 리디자인 : 하나 = 탭 하나 (새 리디자인은 아래 { ... } 묶음을 복사해서 추가)
  //   tab    = 창 위 탭에 보이는 파일명
  //   before / after = 비교 이미지 (두 장 같은 비율로) · beforeAlt / afterAlt = 이미지 설명
  //   points = 리디자인 포인트 [문제, 해결] 묶음 2~3개
  //   site = VISIT SITE 버튼 주소 · original = 원래 사이트 주소 (비우면 링크 숨김)
  //   일본어는 ja: { desc: '...', points: [[...], ...] } 로 추가
  redesigns: [
    {
      tab: 'optatum', name: 'OPTATUM', desc: '향수 브랜드 메인화면 리디자인',
      before: 'assets/images/redesign/optatum-before.jpg', beforeAlt: '기존 옵타움 메인화면 — 왼쪽 세로 메뉴가 2분할 이미지 위에 겹쳐진 구성',
      after: 'assets/images/redesign/optatum-after.jpg', afterAlt: '리디자인한 옵타움 메인화면 — 상단 가로 메뉴와 중앙 로고, 한 장의 홀리데이 키비주얼',
      points: [
        ['컨셉이 드러나지 않음', '세리프 로고 중앙 배치, 여백과 버건디 × 딥그린 톤으로 럭셔리 빈티지 무드 강조'],
        ['사진만 나열된 시즌 메인', '2분할 사진 → 한 장의 키비주얼로 정리'],
        ['탐색이 어려움', '세로 메뉴 18개 → 상단 4개 카테고리로 정리'],
      ],
      site: 'https://bivi99.github.io/optatum_redesign/', original: 'https://optatum.co.kr/',
      ja: {
        desc: '香水ブランドのメイン画面リデザイン',
        points: [
          ['コンセプトが伝わらない', 'セリフロゴを中央に、余白とボルドー × ディープグリーンでラグジュアリーヴィンテージを強調'],
          ['写真を並べただけのシーズンメイン', '2分割の写真 → 1枚のキービジュアルに変更'],
          ['探しにくいメニュー', '縦長の18項目メニュー → 上部4カテゴリーに整理'],
        ],
      },
    },

    // ▼ 테스트용 샘플 2개 (탭 전환 확인용 · 실제 자료가 생기면 이 두 묶음을 지우거나 내용 교체)
    {
      tab: 'sample_b_compare.png', name: 'SAMPLE B', desc: '[테스트] 탭 전환 확인용 샘플 — 이미지 없이 자리표시가 보이는지 확인',
      points: [
        ['[테스트] 문제 1', '해결 1 — 포인트 글이 탭마다 바뀌는지 확인'],
        ['[테스트] 문제 2', '해결 2 — 포인트 개수가 달라도 잘 그려지는지 확인 (2개)'],
      ],
      site: 'https://bivi99.github.io/LAffine_site/', original: 'https://bivi99.github.io/doil-landing-page/',
      ja: { desc: '[テスト] タブ切り替え確認用サンプル' },   // points 는 ja 없음 → JP 에서도 한국어로 보이는지 확인
    },
    {
      tab: 'sample_c_compare.png', name: 'SAMPLE C', desc: '[테스트] original 링크가 숨겨지는지 확인',
      points: [
        ['[테스트] 문제 1', '해결 1'],
        ['[테스트] 문제 2', '해결 2'],
        ['[테스트] 문제 3', '해결 3'],
        ['[테스트] 문제 4', '해결 4 — 포인트가 4개일 때 레이아웃 확인'],
      ],
      site: 'https://bivi99.github.io/optatum_redesign/', original: '',
    },
    // ▲ 테스트용 샘플 끝
  ],

  // 03 상세페이지 : blocks = 페이지 구간 이름 (첫 구간은 420px, 나머지 300px)
  //                url = 주소창에 보이는 실제 주소 (클릭하면 새 탭으로 열림)
  pages: [
    { label: 'detail_01.html', url: 'https://bivi99.github.io/detail_page_01/', img: 'assets/images/detail_page/01_detail_page_full_shot.png', blocks: ['HERO', 'POINT 01', 'POINT 02', 'INGREDIENT', 'HOW TO', 'REVIEW', 'INFO'] },
    { label: 'detail_02.html', url: 'https://[실제 주소 02]', blocks: ['HERO', 'STORY', 'POINT', 'COMPARE', 'SPEC', 'INFO'] },
  ],
  pageColors: ['#FFC6E3', '#fff', '#FBF4F1', '#BFE0FF', '#fff', '#FFE0A8', '#FBF4F1'],

  // 04 카드뉴스 : count = 카드 장 수 (img를 쓰려면 cards: ['a.jpg', ...] 배열 추가)
  //   name    = 폰 오른쪽 위 + 'Swipe the feed' 아래 테마 버튼에 보이는 이름
  //   caption = 폰 아래 아이디 옆에 보이는 캡션 (비우면 name 을 그대로 표시)
  themes: [
    { name: '카드뉴스 1', caption: '12월 대만으로 가야하는 이유 (타이베이편)', color: '#FFE0A8', count: 6, cards: ['assets/images/card_news/taiwan1.png', 'assets/images/card_news/taiwan2.png', 'assets/images/card_news/taiwan3.png', 'assets/images/card_news/taiwan4.png', 'assets/images/card_news/taiwan5.png', 'assets/images/card_news/taiwan6.png'],
      ja: { name: 'カードニュース 1', caption: '12月に台湾へ行くべき理由（台北編）' } },
    { name: '카드뉴스 2', caption: '산타한테 보낼 위시리스트 - 2026 하반기 닌텐도 스위치 신작 결산', color: '#FFC6E3', count: 5, cards: ['assets/images/card_news/nintendo1.png', 'assets/images/card_news/nintendo2.png', 'assets/images/card_news/nintendo3.png', 'assets/images/card_news/nintendo4.png', 'assets/images/card_news/nintendo5.png'],
      ja: { name: 'カードニュース 2', caption: 'サンタに送るウィッシュリスト - 2026年下半期 Nintendo Switch 新作まとめ' } },
    { name: '카드뉴스 3', caption: '12월 단감은 대단하다(p) - 아삭이파는 모르는 말랑단감의 세계 ', color: '#BFE0FF', count: 4, cards: ['assets/images/card_news/persimmon1.png', 'assets/images/card_news/persimmon2.png', 'assets/images/card_news/persimmon3.png', 'assets/images/card_news/persimmon4.png'],
      ja: { name: 'カードニュース 3', caption: '12月の甘柿はすごい - カリカリ派は知らない、やわらか甘柿の世界' } },
    { name: '인스타툰', caption: '국비 지원으로 일본IT회사 취업하기(1)', color: '#bfffd2', count: 7, cards: ['assets/images/card_news/toon1.jpg', 'assets/images/card_news/toon2.jpg', 'assets/images/card_news/toon3.jpg', 'assets/images/card_news/toon4.jpg', 'assets/images/card_news/toon5.jpg', 'assets/images/card_news/toon6.jpg', 'assets/images/card_news/toon7.jpg'],
      ja: { name: 'インスタ漫画', caption: '国費支援で日本のIT企業に就職する話（1）' } },
  ],

  // 05 쇼츠 : video: 'assets/videos/파일명.mp4' 추가 시 마우스를 올리면 재생
  //          poster: 'assets/images/썸네일.jpg' 를 넣으면 멈춰 있을 때 그 이미지를 표시
  shorts: [
    { title: '쇼츠1', length: '0:05', bg: '#FFB3D1', video: 'assets/video/sunglasses_duck.mp4' },
    { title: '[SHORTS 02]', length: '0:22', bg: '#D8F22A' },
    { title: '[SHORTS 03]', length: '0:29', bg: '#BFE0FF' },
    { title: '[SHORTS 04]', length: '0:36', bg: '#FFE0A8' },
    { title: '[SHORTS 05]', length: '0:43', bg: '#C9B6F5' },
  ],

  // 06 포스터 : info = 제목 아래 작은 글씨 (예: '개인 작업 · 2026.10'). 비우거나 지우면 그 줄은 숨겨짐
  //             일본어는 ja: { info: '個人制作 · 2026.10' } 처럼 추가
  posters: [
    { title: 'poster1', bg: '#FFC6E3', img: 'assets/images/poster/poster1.png', info: '개인 작업 · 2026.08' },
    { title: 'poster2', bg: '#D8F22A', img: 'assets/images/poster/poster2.png', info: '개인 작업 · 2026.07' },
    { title: 'poster3', bg: '#BFE0FF', img: 'assets/images/poster/poster3.png', info: '개인 작업 · 2026.07' },
    { title: 'poster4', bg: '#FFE0A8', img: 'assets/images/poster/poster4.png', info: '개인 작업 · 2026.07' },
    { title: '[포스터 05 제목]', bg: '#E3DAFB' },
  ],

  // 07 엑스트라 : 탐색기 '자세히 보기' 목록 (줄 개수 = 항목 개수, 제목 칸을 누르면 정렬)
  //   type = folder(폴더) · image(이미지) · video(영상) · web(웹) · doc(문서) 중 하나 → 아이콘 · 종류 칸
  //   name = 파일 이름 / date = 날짜 / note = 짧은 설명
  //   url  = 누르면 새 탭으로 열 주소 / img = 누르면 크게 보기 팝업으로 열 이미지
  //   (url · img 둘 다 없으면 "준비 중" 알림) · 일본어는 ja: { note: '...' }
  extras: [
    { type: 'folder', name: 'logo_symbol', date: '2026.10', note: '[로고 · 심볼 작업 모음]' },
    { type: 'web', name: 'loading_page_demo.html', date: '2026.11', note: '[로딩 페이지 데모]' },
    { type: 'video', name: 'mewcheez_loading.mp4', date: '2026.11', note: '[미우치즈 로딩 모션]' },
    { type: 'image', name: '[extra_04].png', date: '2026.09', note: '[작업 설명]' },
    { type: 'doc', name: '[extra_05].pdf', date: '2026.08', note: '[작업 설명]' },
  ],

  // 08 아트 : bg = 칸 배경색 / img = 그림 경로 (img 를 빼면 자리표시 칸) · 줄 개수 = 칸 개수
  arts: [
    { bg: '#F6D9DF', img: 'assets/images/art/1.png' },
    { bg: '#D8F0DD', img: 'assets/images/art/2.png' },
    { bg: '#FFF1C9', img: 'assets/images/art/3.jpg' },
    { bg: '#E2E8F5', img: 'assets/images/art/4.jpg' },
    { bg: '#FFC6E3', img: 'assets/images/art/5.png' },
    { bg: '#E3DAFB', img: 'assets/images/art/6.jpg' },
    { bg: '#CDEBFF', img: 'assets/images/art/7.png' },
  ],
};


/* 02. 공통 함수 ============================================================ */
const $ = (id) => document.getElementById(id);

/** 0 → "01" 처럼 두 자리 번호 */
const pad = (i) => String(i + 1).padStart(2, '0');

/** "현재 / 마지막" 번호 표기 (예: 01 / 05) */
const counter = (i, n) => `${pad(i)} / ${pad(n - 1)}`;

/** 영상이 있으면 <video>(img는 포스터로 사용), 이미지가 있으면 <img>, 없으면 자리표시 글자 */
const media = (item, label) => {
  if (item.video) {
    return `<video src="${item.video}"${item.img ? ` poster="${item.img}"` : ''} autoplay muted playsinline preload="auto" aria-label="${label}"></video>`;
  }
  return item.img ? `<img src="${item.img}" alt="${label}">` : label;
};

/** 여러 요소 중 i번째에만 클래스 부여 (선택 표시 공통) */
const markActive = (nodes, i, cls = 'is-active') =>
  [...nodes].forEach((el, j) => {
    el.classList.toggle(cls, j === i);
    if (el.hasAttribute('aria-selected')) el.setAttribute('aria-selected', j === i);
  });

/** 좌우 스와이프 감지 : 40px 이상 끌면 fn(+1 다음 / -1 이전) */
function onSwipe(el, fn) {
  let startX = null;
  el.addEventListener('pointerdown', (e) => { startX = e.clientX; });
  el.addEventListener('pointerup', (e) => {
    if (startX === null) return;
    const d = e.clientX - startX;
    startX = null;
    if (Math.abs(d) >= 40) fn(d < 0 ? 1 : -1);
  });
}

/** 무한 루프용 복사 묶음 수 (가운데 묶음 양옆으로 2묶음씩 여유 → 넓은 화면·연타에도 끝이 안 보임) */
const COPIES = 5;

/**
 * 무한 루프 캐러셀 (05 Shorts · 07 Drawing 공통)
 * - 원본 목록을 COPIES번 이어 붙이고, 현재 위치를 항상 가운데 묶음 근처에 둠
 * - 이동하기 직전에 가운데 묶음을 벗어나 있으면, 지금 보이는 위치(애니메이션 도중이어도)
 *   그대로 같은 그림의 가운데 묶음 쪽으로 옮겨둠 → 연타해도 끝(빈 공간)에 닿지 않고 끊김 없음
 * @param track    움직이는 줄 (자식 = 항목들)
 * @param n        원본 항목 수
 * @param onChange 위치가 바뀔 때 호출 (실제 번호 0 ~ n-1 전달)
 */
function createLoop(track, n, onChange) {
  const mid = Math.floor(COPIES / 2) * n;   // 가운데 묶음 시작 번호
  let i = mid;                              // 현재 위치 (전체 목록 기준)

  const metrics = () => {
    const item = track.children[0];
    return { w: item.offsetWidth, step: item.offsetWidth + parseFloat(getComputedStyle(track).columnGap) };
  };

  // 항목 i가 화면 가운데 오도록 이동 (track은 CSS에서 left:50%)
  const render = () => {
    const { w, step } = metrics();
    track.style.transform = `translateX(${-(i * step + w / 2)}px)`;
    markActive(track.children, i);
    onChange(i % n);
  };

  // 가운데 묶음 밖이면 n칸 단위로 옮김 (보이는 그림은 그대로, 전환 없이)
  const recenter = () => {
    if (i >= mid && i < mid + n) return;
    const shift = mid + (i % n) - i;   // 같은 그림의 가운데 묶음 번호까지 거리
    const { step } = metrics();
    const cur = new DOMMatrixReadOnly(getComputedStyle(track).transform).m41;   // 지금 화면에 보이는 위치
    track.classList.add('no-anim');
    track.style.transform = `translateX(${cur - shift * step}px)`;
    i += shift;
    markActive(track.children, i);
    void track.offsetWidth;   // 강제 리플로우: 순간이동을 먼저 반영
    track.classList.remove('no-anim');
  };

  const go = (v) => {
    const delta = v - i;
    recenter();
    i += delta;
    render();
  };

  // 항목 클릭 → 그 항목으로 이동
  [...track.children].forEach((el, j) => el.addEventListener('click', () => { if (j !== i) go(j); }));
  window.addEventListener('resize', render);
  render();

  return { go, next: () => go(i + 1), prev: () => go(i - 1), index: () => i };
}

/** 요소가 화면에 처음 들어오면 .is-in 부여 (스킬 게이지 · 등장 효과 fallback 공통) */
function revealOnce(nodes, threshold) {
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
  }), { threshold });
  nodes.forEach((el) => io.observe(el));
}

/** 원본 배열을 COPIES번 반복한 HTML (무한 루프용) */
const repeat = (list, tpl) => Array.from({ length: COPIES }, () => list.map(tpl).join('')).join('');

/** 화면 아래 토스트 알림 */
let toastTimer;
function showToast(msg) {
  const toast = $('toast');
  toast.textContent = msg;
  toast.classList.add('is-show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-show'), 1800);
}


/* 언어 전환 (KR ↔ JP) =======================================================
   - DATA 원본(한국어 + ja 블록)을 보관해 두고, 언어를 바꿀 때마다 DATA 를 새로 만듦
     · JP : 각 항목의 ja: { ... } 칸이 덮어씀 / KR : ja 블록 무시
   - HTML 의 data-ja="..." 요소는 JP 일 때 그 글로, KR 일 때 원래 글로 교체
   - 화면을 그리는 부분은 onLang(fn) 으로 등록 → 언어가 바뀌면 다시 그림 (새로고침 없음)
   - 선택한 언어는 다음 방문 때도 유지 (localStorage) */
const DATA_SRC = structuredClone(DATA);
const langHooks = [];
const onLang = (fn) => langHooks.push(fn);
let LANG = 'ko';

function localize(v, lang) {
  if (Array.isArray(v)) return v.map((x) => localize(x, lang));
  if (!v || typeof v !== 'object') return v;
  const out = {};
  Object.entries(v).forEach(([k, x]) => { if (k !== 'ja') out[k] = localize(x, lang); });
  if (lang === 'ja' && v.ja) Object.entries(v.ja).forEach(([k, x]) => { out[k] = localize(x, lang); });
  return out;
}

const koHTML = new WeakMap();   // data-ja 요소의 한국어 원문 보관
function setLang(lang) {
  LANG = lang === 'ja' ? 'ja' : 'ko';
  Object.keys(DATA_SRC).forEach((k) => { DATA[k] = localize(DATA_SRC[k], LANG); });
  document.documentElement.lang = LANG;
  document.querySelectorAll('[data-ja]').forEach((el) => {
    if (!koHTML.has(el)) koHTML.set(el, el.innerHTML);
    el.innerHTML = LANG === 'ja' ? el.dataset.ja : koHTML.get(el);
  });
  document.querySelectorAll('#langSwitch [data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === LANG));
  try { localStorage.setItem('lang', LANG); } catch { /* 저장 불가 환경은 무시 */ }
  langHooks.forEach((fn) => fn());
}

document.querySelectorAll('#langSwitch [data-lang]').forEach((b) => {
  b.addEventListener('click', () => { if (b.dataset.lang !== LANG) setLang(b.dataset.lang); });
});
// 처음 : 저장된 언어로 시작 (화면을 그리기 전이므로 hooks 없이 DATA · HTML 만 준비)
setLang((() => { try { return localStorage.getItem('lang'); } catch { return null; } })());


/* 흐르는 띠 (about me / works) =============================================
   - HTML 첫 번째 <span>의 문장을 기본 묶음으로 사용
   - 묶음이 띠 폭보다 길어질 때까지 반복 → 넓은 화면에서도 빈 곳 없음
   - 같은 묶음 2개를 붙이고 -50% 이동 → 이음새 없이 무한 반복
   - 속도는 글자 길이와 상관없이 초당 SPEED px 로 일정 */
(function ribbons() {
  const SPEED = 70;
  const items = [...document.querySelectorAll('.ribbon')].map((ribbon) => {
    const track = ribbon.querySelector('.ribbon__track');
    const base = track.firstElementChild.textContent.replace(/\s+/g, ' ').trim() + ' ';
    return { ribbon, track, base };
  });

  // 묶음 길이 = 띠 폭의 1.5배 이상 (기울어진 띠 끝 · 글꼴 차이까지 여유)
  const build = (item) => {
    const { ribbon, track, base } = item;
    track.innerHTML = `<span>${base}</span>`;
    const unit = track.firstElementChild.getBoundingClientRect().width;
    const text = base.repeat(Math.max(2, Math.ceil((ribbon.offsetWidth * 1.5) / unit)));
    track.innerHTML = `<span>${text}</span><span>${text}</span>`;
    item.span = track.firstElementChild.getBoundingClientRect().width;
    item.width = ribbon.offsetWidth;
    track.style.setProperty('--dur', `${item.span / SPEED}s`);
    ro.observe(track.firstElementChild);   // 새로 만든 묶음도 길이 변화 감시
  };

  // 띠 폭이 바뀌거나, 글꼴이 늦게 로드돼 묶음 길이가 달라지면 다시 계산
  // (감시 콜백 안에서 바로 고치면 알림이 누락될 수 있어 콜백이 끝난 뒤 처리)
  let pending = 0;
  const check = () => {
    pending = 0;
    items.forEach((item) => {
      const span = item.track.firstElementChild.getBoundingClientRect().width;
      if (item.ribbon.offsetWidth !== item.width || Math.abs(span - item.span) > 1) build(item);
    });
  };
  const ro = new ResizeObserver(() => { if (!pending) pending = setTimeout(check); });

  items.forEach((item) => { build(item); ro.observe(item.ribbon); });

  // 웹 글꼴(픽셀체)은 스크립트 실행 뒤에 로드되는 경우가 많음 → 로드가 끝날 때마다 다시 확인
  const later = () => { if (!pending) pending = setTimeout(check); };
  document.fonts?.ready.then(later);
  document.fonts?.addEventListener('loadingdone', later);
  addEventListener('load', later);
  addEventListener('resize', later);
  // 안전장치 : 한 바퀴 돌 때마다 길이가 맞는지 확인
  items.forEach(({ track }) => track.addEventListener('animationiteration', later));
})();


/* 03. Header ============================================================= */
(function header() {
  const head = $('header');
  const hero = $('hero');
  const now = $('headerNow');
  const bar = $('progress');
  const works = DATA.sections.filter((s) => s.works);

  // 메뉴 버튼 생성
  $('headerNav').innerHTML = DATA.sections
    .map((s) => `<a class="header__btn" href="#${s.id}" data-id="${s.id}">${s.label}</a>`).join('');
  const btns = head.querySelectorAll('[data-id]');

  // 스크롤할 때마다: 배너 통과 여부, 현재 섹션, 진행률 갱신 (rAF로 한 프레임에 한 번만)
  let ticking = false;
  const update = () => {
    ticking = false;
    head.classList.toggle('is-past', hero.getBoundingClientRect().bottom < 64);

    // 화면 45% 지점을 지난 마지막 섹션 = 현재 섹션
    let cur = null;
    DATA.sections.forEach((s) => { if ($(s.id).getBoundingClientRect().top < innerHeight * 0.45) cur = s; });
    btns.forEach((b) => {
      const on = cur && b.dataset.id === cur.id;
      b.classList.toggle('is-current', on);
      on ? b.setAttribute('aria-current', 'location') : b.removeAttribute('aria-current');
    });
    const w = works.indexOf(cur);
    now.textContent = w >= 0 ? `0${w + 1} / 0${works.length} · ${cur.now}` : cur ? cur.now : '☁ PORTFOLIO';

    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
})();


/* 04. Hero =============================================================== */
(function hero() {
  const ring = $('keyring');
  const hit = $('keyringHit');
  const stage = document.querySelector('.hero__stage');

  /* 키링 흔들림 : 스프링 물리 (각도 th, 각속도 w)
     - K 복원력, C 감쇠 → 자연스럽게 잦아드는 진자 운동
     - 호버 중에는 진폭이 작아지면 살짝 밀어 줘서 계속 살랑임 */
  const K = 8.2, C = 1.1;
  let th = 0, w = 0, hover = false, raf = 0;

  function kick(v) {
    w += v;
    if (raf) return;   // 이미 움직이는 중이면 속도만 더함
    let last = performance.now();
    const step = (t) => {
      const dt = Math.min(0.033, (t - last) / 1000);
      last = t;
      const amp = Math.sqrt(th * th + (w * w) / K);
      let a = -K * th - C * w;
      if (hover && amp < 3) a += 7.5 * Math.sign(w || 1);
      w += a * dt;
      th += w * dt;
      // 충분히 멈추면 정지
      if (!hover && Math.abs(th) < 0.01 && Math.abs(w) < 0.02) {
        th = w = raf = 0;
        ring.style.transform = '';
        return;
      }
      ring.style.transform = `rotate(${th.toFixed(3)}deg)`;
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }

  // 첫 등장이 끝나기 전에는 호버 무시 (등장 → 찰랑 → 멈춤 뒤부터 호버로만 움직임)
  let ready = false;
  hit.addEventListener('mouseenter', () => {
    if (!ready) return;
    hover = true;
    kick(Math.abs(th) + Math.abs(w) / 3 < 1.2 ? 14.5 : 0);   // 거의 멈춰 있을 때만 새로 밀기
  });
  hit.addEventListener('mouseleave', () => { hover = false; });

  /* 첫 화면 등장 : 배경만 있는 상태에서
     - 키링 : 위에서 툭 떨어져 살짝 튕긴 뒤, 닿는 순간 찰랑 흔들림
     - 나머지 요소 : 하나씩 뿅뿅 튀어나옴
     (회전 · 부유는 transform, 낙하는 translate, 뿅은 scale 속성이라 서로 겹치지 않음)
     배너 이미지가 준비되는 대로 바로 시작 (최대 1.5초 기다림) */
  const DUR = 1100, LAND = 0.55;   // LAND = 처음 바닥에 닿는 시점(비율)
  const POP_START = 250, POP_GAP = 130;   // 첫 요소가 나오는 시점, 요소 사이 간격(ms)
  const layers = [...stage.querySelectorAll('.layer')];

  const intro = () => {
    document.documentElement.classList.remove('intro');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { ready = true; return; }

    ring.animate([
      { translate: '0 -110%', easing: 'cubic-bezier(.55, 0, .9, .45)' },   // 점점 빨라지며 떨어짐
      { translate: '0 4%', offset: LAND, easing: 'ease-out' },
      { translate: '0 -3%', offset: 0.72, easing: 'ease-in-out' },
      { translate: '0 1.2%', offset: 0.86, easing: 'ease-in-out' },
      { translate: '0 0' },
    ], { duration: DUR, fill: 'backwards' });
    setTimeout(() => kick(18), DUR * LAND);   // 닿는 순간 찰랑
    setTimeout(() => { ready = true; }, DUR);

    // 요소 : 작게 → 크게 튀었다가 → 제자리 (순서는 섞어서 여기저기서 뿅)
    const order = [2, 0, 4, 1, 5, 3].filter((i) => i < layers.length);
    layers.forEach((_, i) => { if (!order.includes(i)) order.push(i); });
    order.forEach((i, n) => {
      layers[i].animate([
        { scale: 0, opacity: 0 },
        { scale: 1.18, opacity: 1, offset: 0.6 },
        { scale: 0.95, offset: 0.8 },
        { scale: 1 },
      ], { duration: 520, delay: POP_START + n * POP_GAP, easing: 'ease-out', fill: 'backwards' });
    });
  };

  const imgs = [ring.querySelector('img'), ...layers];
  Promise.race([
    Promise.all(imgs.map((im) => im.decode().catch(() => { }))),
    new Promise((r) => setTimeout(r, 1500)),
  ]).then(intro);

  /* 하늘 클릭 → 별 4개가 튀어 오름 */
  const colors = ['#FF5FB0', '#D8F22A', '#C9B6F5', '#fff', '#FFE0A8'];
  stage.addEventListener('click', (e) => {
    const r = stage.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    [-50, -15, 20, 55].forEach((dx) => {
      const size = 22 + Math.round(Math.random() * 22);
      stage.insertAdjacentHTML('beforeend',
        `<svg class="spark" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" style="left:${x}%;top:${y}%;--dx:${dx}px">
           <path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" fill="${colors[Math.floor(Math.random() * colors.length)]}" stroke="#17325f" stroke-width="1.5"/>
         </svg>`);
      const spark = stage.lastElementChild;
      spark.addEventListener('animationend', () => spark.remove());
    });
  });
})();


/* 05. Profile ============================================================ */
(function profile() {
  // 목록 생성 (언어가 바뀌면 다시 그림)
  const renderCareer = () => {
    $('careerList').innerHTML = DATA.career.map((c) => `
      <li style="--dot:${c.dot}"${c.detail ? ' class="has-detail"' : ''}>
        <span class="pixel">${c.period}</span><b>${c.title}</b><span>${c.desc}</span>
        ${c.detail ? `<button class="timeline__open pixel" type="button" data-detail="${c.detail}" aria-haspopup="dialog">▸ open</button>` : ''}
      </li>`).join('');
  };
  renderCareer();
  onLang(renderCareer);

  // 이력서 · 경력기술서 PDF 버튼 (언어에 맞는 파일로 연결 · 파일이 없으면 '곧 공개' 알림)
  const docs = $('profileDocs');
  const renderDocs = () => {
    docs.innerHTML = DATA.docs.map((d) => d.file
      ? `<a class="pill pill--doc" href="${d.file}" target="_blank" rel="noopener">${d.name}</a>`
      : `<a class="pill pill--doc is-soon" href="#">${d.name}</a>`).join('');
  };
  docs.addEventListener('click', (e) => {
    if (!e.target.closest('.is-soon')) return;
    e.preventDefault();
    showToast(DATA.ui.soon);
  });
  renderDocs();
  onLang(renderDocs);

  /* 경력 상세 팝업 : 왼쪽 프로젝트 목록 → 오른쪽 상세 */
  const dlg = $('careerDlg');
  const tags = (list) => `<ul class="cdlg__tags">${list.map((t) => `<li>${t}</li>`).join('')}</ul>`;
  const row = (label, body) => body ? `<div class="cdlg__row"><h4 class="pixel">${label}</h4>${body}</div>` : '';

  // 프로젝트 사진 1장 : 모든 카드 동일한 가로 칸, 누르면 원본을 새 탭으로
  const shot = (p) => {
    const ratio = p.shotRatio ? ` style="--ratio:${p.shotRatio}"` : '';
    if (!p.shot) return `<span class="cdlg__shot is-empty pixel"${ratio}>[PHOTO]</span>`;
    const img = `<img src="${p.shot}" alt="${p.name} 사진" loading="lazy">`;
    const badge = 'LINK ↗';
    // shotLink 가 배열이면 : 사진은 그대로 두고, 아래에 링크 버튼을 여러 개 표시
    //   문자열 → 'LINK 01', 'LINK 02' … / { label, url } → label 이 버튼 이름
    if (Array.isArray(p.shotLink)) {
      const links = p.shotLink.map((l, i) => {
        const { url, label } = typeof l === 'string' ? { url: l, label: `LINK ${pad(i)}` } : l;
        return `<a class="cdlg__shot-link pixel" href="${url}" target="_blank" rel="noopener">${label} ↗</a>`;
      }).join('');
      return `<span class="cdlg__shot"${ratio}>${img}</span><div class="cdlg__shot-links">${links}</div>`;
    }
    // shotLink 가 있으면 그 주소로, 없으면 사진 원본으로 이동 (배지는 항상 LINK ↗)
    const href = p.shotLink || p.shot;
    return `<a class="cdlg__shot" href="${href}" target="_blank" rel="noopener" title="${badge}"${ratio}>${img}<span class="cdlg__shot-badge pixel">${badge}</span></a>`;
  };

  const renderProject = (p) => `
    <div class="cdlg__proj-head">
      <span class="pixel">${p.period}</span>
      <h3>${p.name}</h3>
      ${p.intro ? `<p>${p.intro}</p>` : ''}
    </div>
    <div class="cdlg__proj-body${p.shotFill ? ' is-fill' : ''}">
      <div class="cdlg__proj-main">
        ${row('MY ROLE', p.role && `<p>${p.role}</p>`)}
        ${row('BUILT', p.built?.length && `<ul class="cdlg__list">${p.built.map((b) => `<li>${b}</li>`).join('')}</ul>`)}
        ${row('RESULT', p.result && `<p>${p.result}</p>`)}
        ${row('AS A DESIGNER', p.learned && `<p class="cdlg__learned">${p.learned}</p>`)}
      </div>
      ${'shot' in p ? `<aside class="cdlg__proj-side">${row('PHOTO', shot(p))}</aside>` : ''}
    </div>
    ${row('STACK', p.stack?.length && tags(p.stack))}`;   /* STACK 은 사진 아래까지 카드 전체 폭 사용 */

  let openKey = null;   // 지금 열린 팝업 (언어 전환 시 같은 탭으로 다시 그리기용)
  function openDetail(key, tabIdx = 0) {
    const d = DATA.careerDetails[key];
    if (!d) return;
    openKey = key;
    $('cdlgPath').textContent = `C:\\career\\${d.file}`;
    $('cdlgBody').innerHTML = `
      <header class="cdlg__head">
        <span class="pixel">${d.period}</span>
        <h2 id="cdlgTitle">${d.company}</h2>
        <b>${d.role}</b>
        <p>${d.summary}</p>
        ${tags(d.stack)}
      </header>
      <div class="cdlg__layout">
        <div class="cdlg__tabs" role="tablist" aria-label="프로젝트 목록">
          ${d.projects.map((p, i) => `
            <button class="cdlg__tab" type="button" role="tab" data-i="${i}" aria-selected="${i === tabIdx}">
              <span class="pixel">${String(i + 1).padStart(2, '0')}</span>${p.name}
              ${p.maint ? `<em class="cdlg__badge">${DATA.ui.maint}</em>` : ''}
            </button>`).join('')}
        </div>
        <article class="cdlg__proj" id="cdlgProj" role="tabpanel">${renderProject(d.projects[tabIdx] || d.projects[0])}</article>
      </div>`;

    $('cdlgBody').querySelectorAll('.cdlg__tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        $('cdlgBody').querySelectorAll('.cdlg__tab').forEach((t) => t.setAttribute('aria-selected', t === tab));
        const proj = $('cdlgProj');
        proj.innerHTML = renderProject(d.projects[tab.dataset.i]);
        proj.scrollTop = 0;
        proj.classList.remove('is-swap'); void proj.offsetWidth; proj.classList.add('is-swap');
      });
    });

    if (!dlg.open) { $('cdlgBody').scrollTop = 0; dlg.showModal(); }
  }
  dlg.addEventListener('close', () => { openKey = null; });
  // 팝업이 열린 채로 언어를 바꾸면, 보고 있던 탭 그대로 다시 그림
  onLang(() => {
    if (!openKey || !dlg.open) return;
    const cur = $('cdlgBody').querySelector('.cdlg__tab[aria-selected="true"]');
    const top = $('cdlgBody').scrollTop;
    openDetail(openKey, cur ? +cur.dataset.i : 0);
    $('cdlgBody').scrollTop = top;
  });

  $('careerList').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-detail]');
    if (btn) openDetail(btn.dataset.detail);
  });
  $('cdlgClose').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });   // 바깥(배경) 클릭 시 닫기

  const renderCerts = () => {
    $('certList').innerHTML = DATA.certs.map((c) => `
      <li>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="6"/><path d="M8.5 14l-1.5 8 5-3 5 3-1.5-8"/></svg>
        <span class="certs__name"><b>${c.name}</b><small>${c.org}</small></span>
        <span class="pixel">${c.date}</span>
      </li>`).join('');
  };
  renderCerts();
  onLang(renderCerts);

  $('skillList').innerHTML = DATA.skills.map((s) => `
    <div class="skill">
      <p><b>${s.name}</b><span>${s.kind} · ${s.level}%</span></p>
      <div class="skill__bar"><i style="--lv:${s.level}%;--c:${s.color}"></i></div>
    </div>`).join('');

  // 스킬 게이지 : 화면에 들어오면 차오름
  revealOnce(document.querySelectorAll('.skill'), 0.6);
  // 언어 레벨 칸 : 화면에 들어오면 순서대로 채워짐
  revealOnce(document.querySelectorAll('.lang'), 0.6);

  // 사진 카드 뒤집기
  const photo = $('photo');
  photo.addEventListener('click', () => {
    const flipped = photo.classList.toggle('is-flipped');
    $('photoHint').textContent = flipped ? '↺ back' : '↻ click me';
  });

  /* 창 접기 (높이 정렬은 CSS가 담당 : style.css '하단 정렬 규칙' 참고) */
  const wins = $('profileGrid').querySelectorAll('.window');

  wins.forEach((win) => {
    const btn = win.querySelector('.window__min');
    btn.addEventListener('click', () => {
      const min = win.classList.toggle('is-min');
      win.classList.toggle('is-opened', !min);   // 다시 열릴 때 펼침 애니메이션
      btn.textContent = min ? '+' : '–';
      btn.setAttribute('aria-expanded', !min);
    });
  });
})();


/* 06. 01 Main Project ===================================================== */
(function mainProject() {
  // 링크 버튼 픽셀 아이콘 (16×16) : DATA.projects[].links[].icon 으로 선택
  const ICONS = {
    web: '<rect x="0" y="1" width="16" height="14" fill="#17325f"/><rect x="1" y="4" width="14" height="10" fill="#fff"/><rect x="1" y="2" width="14" height="1" fill="#2F6FC4"/><rect x="2" y="2" width="1" height="1" fill="#FF5FB0"/><rect x="4" y="2" width="1" height="1" fill="#D8F22A"/><rect x="3" y="6" width="10" height="2" fill="#BFE0FF"/><rect x="3" y="9" width="6" height="1" fill="#2F6FC4"/><rect x="3" y="11" width="8" height="1" fill="#2F6FC4"/>',
    app: '<rect x="3" y="0" width="10" height="16" fill="#17325f"/><rect x="4" y="2" width="8" height="11" fill="#FFC6E3"/><rect x="6" y="1" width="4" height="1" fill="#4a5a78"/><rect x="5" y="4" width="6" height="3" fill="#fff"/><rect x="5" y="8" width="4" height="1" fill="#2F6FC4"/><rect x="5" y="10" width="5" height="1" fill="#2F6FC4"/><rect x="7" y="14" width="2" height="1" fill="#fff"/>',
    book: '<path d="M0 2h7v1h2V2h7v12H9v1H7v-1H0z" fill="#17325f"/><rect x="1" y="3" width="6" height="10" fill="#fff"/><rect x="9" y="3" width="6" height="10" fill="#FFE0A8"/><rect x="2" y="5" width="4" height="1" fill="#2F6FC4"/><rect x="2" y="7" width="3" height="1" fill="#2F6FC4"/><rect x="2" y="9" width="4" height="1" fill="#2F6FC4"/><rect x="10" y="5" width="2" height="2" fill="#FF5FB0"/><rect x="13" y="5" width="1" height="2" fill="#D8F22A"/><rect x="10" y="9" width="4" height="1" fill="#17325f"/>',
    doc: '<path d="M2 0h9v1h1v1h1v1h1v13H2z" fill="#17325f"/><path d="M3 1h7v4h3v10H3z" fill="#fff"/><rect x="11" y="2" width="1" height="2" fill="#FFC6E3"/><rect x="5" y="10" width="2" height="3" fill="#FF5FB0"/><rect x="8" y="7" width="2" height="6" fill="#2F6FC4"/><rect x="11" y="9" width="1" height="4" fill="#8E5BE8"/><rect x="5" y="4" width="4" height="1" fill="#17325f"/>',
    mockup: '<rect x="0" y="2" width="12" height="9" fill="#17325f"/><rect x="1" y="3" width="10" height="7" fill="#C9B6F5"/><rect x="4" y="11" width="4" height="2" fill="#17325f"/><rect x="2" y="13" width="8" height="1" fill="#17325f"/><rect x="10" y="6" width="6" height="10" fill="#17325f"/><rect x="11" y="7" width="4" height="7" fill="#FFC6E3"/><rect x="12" y="15" width="2" height="1" fill="#fff"/>',
  };

  // 픽셀 폴더 (열림/닫힘은 CSS에서 .paper / .front 를 움직여 표현)
  const folderSvg = (p) => `
    <svg width="64" height="52" viewBox="0 0 16 13" shape-rendering="crispEdges" aria-hidden="true">
      <path d="M0 1h7v1h1v1h8v10H0z" fill="#17325f"/>
      <path d="M1 2h5v1h1v1h8v8H1z" fill="${p.color}"/>
      <g class="paper"><rect x="2" y="4" width="11" height="4" fill="#fff"/><rect x="3" y="5" width="7" height="1" fill="#BFE0FF"/></g>
      <g class="front"><rect x="1" y="5" width="14" height="1" fill="#17325f"/><rect x="1" y="6" width="14" height="6" fill="${p.light}"/><rect x="2" y="7" width="3" height="1" fill="#fff" opacity=".8"/></g>
      <rect x="0" y="12" width="16" height="1" fill="#17325f"/><!-- 바닥선: 앞판이 내려가도 가려지도록 맨 위에 -->
    </svg>`;

  const folders = $('folders');
  folders.innerHTML = DATA.projects.map((p) => `
    <button class="folder" type="button" role="tab" aria-selected="false">
      ${folderSvg(p)}<span class="folder__name">${p.name}</span><span class="folder__sub">${p.sub}</span>
    </button>`).join('');

  const project = $('project');
  let curProj = 0;
  const select = (i) => {
    curProj = i;
    const p = DATA.projects[i];
    markActive(folders.children, i);
    $('projPath').textContent = `C:\\works\\${p.dir}\\`;
    project.innerHTML = `
      <div class="project__kv" style="--bg:${p.bg}">${media(p, p.kv)}</div>
      <div class="project__info">
        <span class="label pixel">${p.tag}</span>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <p class="meta">${p.meta}</p>
      </div>`;
    // 키비주얼 영상은 한 번만 재생하고, 끝나면 png 이미지로 교체
    const kvVideo = project.querySelector('.project__kv video');
    if (kvVideo && p.img) {
      kvVideo.addEventListener('ended', () => {
        kvVideo.replaceWith(Object.assign(document.createElement('img'), { src: p.img, alt: p.kv }));
      }, { once: true });
    }
    // 주소가 '#'(아직 없음)이면 새 탭 대신 "준비 중" 알림
    $('projectFiles').innerHTML = p.links.map((l) => {
      const ready = l.url && l.url !== '#';
      return `
      <a class="file${ready ? '' : ' is-soon'}" href="${ready ? l.url : '#'}"${ready ? ' target="_blank" rel="noopener"' : ''}>
        <svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">${ICONS[l.icon] || ICONS.doc}</svg>
        <span><b>${l.label}</b><small>${l.file}</small></span>
      </a>`;
    }).join('');
    // 바뀔 때마다 펼침 애니메이션 재생
    project.classList.remove('is-swap');
    void project.offsetWidth;
    project.classList.add('is-swap');
  };

  $('projectFiles').addEventListener('click', (e) => {
    if (!e.target.closest('.is-soon')) return;
    e.preventDefault();
    showToast(DATA.ui.soon);
  });

  [...folders.children].forEach((btn, i) => btn.addEventListener('click', () => select(i)));
  select(0);
  onLang(() => select(curProj));   // 언어가 바뀌면 보고 있던 프로젝트 그대로 다시 그림
})();


/* 07. 02 redesign ====================================================== */
(function redesign() {
  const box = $('compare');
  const range = $('compareRange');

  // --v(0~100) 로 BEFORE 가 보이는 폭 · 가운데 선 위치 조절 (처음엔 반반)
  const set = (v) => { box.style.setProperty('--v', v); range.value = v; };
  range.addEventListener('input', () => set(range.value));

  // 이미지 위를 직접 드래그해도 움직임
  const fromPointer = (e) => {
    const r = box.getBoundingClientRect();
    set(Math.round(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100))));
  };
  box.addEventListener('pointerdown', (e) => { box.setPointerCapture(e.pointerId); fromPointer(e); });
  box.addEventListener('pointermove', (e) => { if (box.hasPointerCapture(e.pointerId)) fromPointer(e); });
  box.style.touchAction = 'pan-y';

  // 탭 : DATA.redesigns 하나당 하나 · 누르면 이미지 · 설명 · 링크가 함께 바뀜
  const tabs = $('redesignTabs');
  const START = range.value;   // 슬라이더 처음 위치 (HTML 의 value)
  let cur = 0;

  const render = () => {
    const r = DATA.redesigns[cur];
    tabs.innerHTML = DATA.redesigns.map((x) => `<button class="tab" type="button" role="tab" aria-selected="false">${x.tab}</button>`).join('');
    [...tabs.children].forEach((t, i) => t.addEventListener('click', () => select(i)));
    markActive(tabs.children, cur);

    // 이미지가 없으면 img 를 숨기고 자리표시 칸(CSS .is-empty)을 보여 줌
    [['redesignBefore', r.before, r.beforeAlt], ['redesignAfter', r.after, r.afterAlt]].forEach(([id, src, alt]) => {
      const img = $(id);
      if (src) img.src = src; else img.removeAttribute('src');
      img.alt = alt || '';
      img.hidden = !src;
      img.parentElement.classList.toggle('is-empty', !src);
    });
    $('redesignDesc').innerHTML = `<b>${r.name}</b> <span>${r.desc}</span>`;
    $('redesignPoints').innerHTML = r.points.map(([problem, fix]) => `<li><b>${problem}</b><span>${fix}</span></li>`).join('');
    $('redesignSite').href = r.site || '#';
    $('redesignOrig').href = r.original || '#';
    $('redesignOrig').hidden = !r.original;
  };

  const select = (i) => {
    if (i === cur) return;
    cur = i;
    render();
    set(START);   // 새 리디자인은 슬라이더를 처음 위치에서 시작
  };

  render();
  set(START);
  onLang(render);   // 언어가 바뀌면 보던 탭 · 슬라이더 위치 그대로 다시 그림
})();


/* 08. 03 Detail Page ====================================================== */
(function detail() {
  const tabs = $('pageTabs');
  const view = $('pageView');

  tabs.innerHTML = DATA.pages.map((p) => `<button class="tab" type="button" role="tab">${p.label}</button>`).join('');

  const select = (i) => {
    const p = DATA.pages[i];
    markActive(tabs.children, i);
    $('pageLink').href = p.url;
    $('pageUrl').textContent = p.url.replace(/^https?:\/\//, '');
    // 통 이미지가 있으면 그대로, 없으면 구간별 자리표시 블록
    view.innerHTML = p.img
      ? `<img src="${p.img}" alt="${p.label}" loading="lazy" decoding="async">`
      : p.blocks.map((b, j) => `<div style="--bg:${DATA.pageColors[j % DATA.pageColors.length]};--h:${j ? 300 : 420}px">[${b}]</div>`).join('');
    view.scrollTop = 0;
  };

  [...tabs.children].forEach((t, i) => t.addEventListener('click', () => select(i)));
  select(0);
})();


/* 09. 04 Card News ======================================================= */
(function cardNews() {
  const track = $('cardTrack');
  const dots = $('cardDots');
  const themes = $('cardThemes');
  let theme = 0, card = 0;

  // 테마 버튼 (언어가 바뀌면 이름만 다시 그림)
  const renderThemes = () => {
    themes.innerHTML = DATA.themes.map((t) => `
      <button class="theme" type="button" role="tab" style="--theme:${t.color}"><i aria-hidden="true"></i>${t.name}</button>`).join('');
    [...themes.children].forEach((b, i) => b.addEventListener('click', () => pickTheme(i)));
  };

  // 폰 오른쪽 위 테마 이름 + 아래 캡션
  const renderLabels = () => {
    const t = DATA.themes[theme];
    $('cardTheme').textContent = t.name;
    $('cardCaption').textContent = t.caption || t.name;   // 아래 캡션은 name 과 따로 지정 가능
  };

  const total = () => DATA.themes[theme].count;

  // 카드 위치 · 번호 · 점 표시 갱신
  const show = (i) => {
    card = Math.min(total() - 1, Math.max(0, i));
    track.style.transform = `translateX(${-card * 100}%)`;
    markActive(dots.children, card);
    $('cardCount').textContent = counter(card, total());
  };

  // 테마 변경 → 카드 다시 그리기 (홀수 장은 흰 배경)
  const pickTheme = (i) => {
    theme = i;
    const t = DATA.themes[i];
    markActive(themes.children, i);
    $('cardTheme').style.setProperty('--theme', t.color);
    renderLabels();
    track.innerHTML = Array.from({ length: t.count }, (_, j) => `
      <div class="card" style="--bg:${t.cards || j % 2 ? '#fff' : t.color}">
        ${t.cards ? media({ img: t.cards[j] }, `Card ${pad(j)}`) : `Card<small>${pad(j)}</small>`}
      </div>`).join('');
    dots.innerHTML = '<i></i>'.repeat(t.count);
    show(0);
  };

  $('cardPrev').addEventListener('click', () => show(card - 1));
  $('cardNext').addEventListener('click', () => show(card + 1));
  onSwipe($('cardSlider'), (d) => show(card + d));
  renderThemes();
  pickTheme(0);
  // 언어가 바뀌면 이름 · 캡션만 바꿈 (보던 테마 · 카드 위치는 그대로)
  onLang(() => {
    renderThemes();
    markActive(themes.children, theme);
    renderLabels();
  });
})();


/* 10. 05 Shorts ========================================================== */
(function shorts() {
  const reel = $('reel');
  const track = $('reelTrack');
  const list = DATA.shorts;
  const PLAY = '<svg class="reel__play" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="rgba(255,255,255,.85)"/><path d="M10 8l6 4-6 4z" fill="#17325f"/></svg>';

  // 영상은 자동재생하지 않음 (preload=metadata : 첫 화면만 미리 불러옴, poster가 있으면 그 이미지를 표시)
  track.innerHTML = repeat(list, (s) => `
    <button class="reel__phone" type="button" aria-label="${s.title} 재생">
      <span class="reel__screen" style="--bg:${s.bg}">
        ${s.video ? `<video src="${s.video}"${s.poster ? ` poster="${s.poster}"` : ''} muted loop playsinline preload="metadata"></video>` : ''}
        ${PLAY}<b>${s.title}</b><span class="pixel">${s.length}</span>
        <span class="reel__bar"><i></i></span>
      </span>
    </button>`);

  const phones = [...track.children];

  // 재생 / 정지 : 영상이 있으면 영상을, 없으면(자리표시) 진행 바만 움직임
  const play = (ph) => {
    ph.classList.add('is-playing');
    ph.querySelector('video')?.play().catch(() => { });
  };
  const stop = (ph) => {
    ph.classList.remove('is-playing');
    ph.querySelector('video')?.pause();
  };
  const stopAll = () => phones.forEach((ph) => ph.classList.contains('is-playing') && stop(ph));

  phones.forEach((ph) => {
    const video = ph.querySelector('video');
    const bar = ph.querySelector('.reel__bar i');
    if (video) {
      ph.classList.add('has-video');
      video.addEventListener('timeupdate', () => {
        bar.style.width = `${(video.currentTime / video.duration) * 100 || 0}%`;
      });
    }
    // 마우스를 올리면 재생, 내리면 정지
    ph.addEventListener('mouseenter', () => play(ph));
    ph.addEventListener('mouseleave', () => stop(ph));
    // 가운데(선택된) 영상을 누르면 재생/정지 전환 (터치 화면용)
    ph.addEventListener('click', () => {
      if (!ph.classList.contains('is-active')) return;
      ph.classList.contains('is-playing') ? stop(ph) : play(ph);
    });
  });

  const loop = createLoop(track, list.length, (i) => { $('reelCount').textContent = counter(i, list.length); });

  // 넘기면 재생 중이던 영상은 멈춤 (마우스가 올라가 있는 영상은 계속)
  const move = (fn) => () => { phones.forEach((ph) => !ph.matches(':hover') && stop(ph)); fn(); };
  $('reelPrev').addEventListener('click', move(loop.prev));
  $('reelNext').addEventListener('click', move(loop.next));
  onSwipe(reel, (d) => { stopAll(); d > 0 ? loop.next() : loop.prev(); });
})();


/* 11. 06 Poster ========================================================== */
(function poster() {
  const fan = $('posterFan');
  const paper = $('posterPaper');
  const list = DATA.posters;
  const n = list.length;
  const half = Math.floor(n / 2);
  let cur = 0;

  fan.innerHTML = list.map((p, i) => `
    <button class="poster__card" type="button" style="--bg:${p.bg}" aria-label="${p.title}">
      ${media(p, `Poster<small>${pad(i)}</small>`)}
    </button>`).join('');
  const cards = [...fan.children];

  const select = (i) => {
    cur = (i + n) % n;
    const p = list[cur];

    // 선택한 포스터 기준 원형 거리(off) : 가운데 0, 왼쪽 음수, 오른쪽 양수
    cards.forEach((card, j) => {
      const off = ((j - cur + n + half) % n) - half;
      const vars = { '--x': off * 70 + 'px', '--sx': off * 125 + 'px', '--r': off * 7 + 'deg', '--y': (off ? 0 : -28) + 'px' };
      Object.entries(vars).forEach(([k, v]) => card.style.setProperty(k, v));
      card.style.zIndex = off ? 6 - Math.abs(off) : 10;   // 가운데일수록 위로
    });
    markActive(cards, cur);

    // 미리보기 창 (이미지가 있으면 '크게 보기' 표시 + 클릭 가능)
    paper.style.setProperty('--bg', p.bg);
    paper.innerHTML = media(p, `Poster<small>${pad(cur)}</small>`)
      + (p.img ? '<span class="poster__zoom pixel" aria-hidden="true">⤢ ZOOM</span>' : '');
    paper.classList.toggle('has-img', !!p.img);
    paper.disabled = !p.img;
    paper.setAttribute('aria-label', p.img ? `${p.title} 크게 보기` : p.title);
    paper.classList.remove('is-swap');
    void paper.offsetWidth;
    paper.classList.add('is-swap');
    $('posterFile').textContent = `poster_${pad(cur)}.png`;
    $('posterCount').textContent = counter(cur, n);
    $('posterTitle').textContent = p.title;
    $('posterInfo').textContent = p.info || '';
    $('posterInfo').hidden = !p.info;   // info 가 없으면 줄 자체를 숨김
  };

  cards.forEach((c, i) => c.addEventListener('click', () => select(i)));
  $('posterPrev').addEventListener('click', () => select(cur - 1));
  $('posterNext').addEventListener('click', () => select(cur + 1));
  select(0);

  /* 크게 보기 팝업 : 미리보기를 누르면 원본 이미지를 화면에 꽉 차게 */
  const dlg = $('posterDlg');
  const big = $('pdlgImg');
  paper.addEventListener('click', () => {
    const p = list[cur];
    if (!p.img) return;
    big.src = p.img;
    big.alt = p.title;
    $('pdlgFile').textContent = `poster_${pad(cur)}.png`;
    dlg.showModal();
  });
  $('pdlgClose').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });   // 바깥(배경) 클릭 시 닫기
})();


/* 11-1. 07 Extra ========================================================= */
(function extra() {
  const head = $('extraHead');
  const list = $('extraList');
  // 16×16 픽셀 아이콘
  const ICON = {
    folder: '<rect x="1" y="3" width="6" height="2" fill="#e3a21a"/><rect x="1" y="4" width="14" height="10" fill="#17325f"/><rect x="2" y="6" width="12" height="7" fill="#FFE0A8"/><rect x="2" y="5" width="5" height="1" fill="#FFE0A8"/>',
    image: '<rect x="1" y="2" width="14" height="12" fill="#17325f"/><rect x="2" y="3" width="12" height="10" fill="#BFE0FF"/><rect x="10" y="4" width="2" height="2" fill="#FFE0A8"/><rect x="3" y="10" width="10" height="2" fill="#2F6FC4"/><rect x="5" y="8" width="3" height="2" fill="#2F6FC4"/><rect x="9" y="9" width="2" height="1" fill="#2F6FC4"/>',
    video: '<rect x="1" y="2" width="14" height="12" fill="#17325f"/><rect x="2" y="3" width="12" height="10" fill="#C9B6F5"/><rect x="6" y="5" width="1" height="6" fill="#fff"/><rect x="7" y="6" width="1" height="4" fill="#fff"/><rect x="8" y="7" width="1" height="2" fill="#fff"/><rect x="2" y="3" width="1" height="1" fill="#17325f"/><rect x="2" y="12" width="1" height="1" fill="#17325f"/>',
    web: '<rect x="0" y="1" width="16" height="14" fill="#17325f"/><rect x="1" y="4" width="14" height="10" fill="#fff"/><rect x="1" y="2" width="14" height="1" fill="#2F6FC4"/><rect x="2" y="2" width="1" height="1" fill="#FF5FB0"/><rect x="4" y="2" width="1" height="1" fill="#D8F22A"/><rect x="3" y="6" width="10" height="2" fill="#BFE0FF"/><rect x="3" y="9" width="6" height="1" fill="#2F6FC4"/><rect x="3" y="11" width="8" height="1" fill="#2F6FC4"/>',
    doc: '<rect x="2" y="0" width="10" height="16" fill="#17325f"/><rect x="12" y="3" width="2" height="13" fill="#17325f"/><rect x="3" y="1" width="8" height="14" fill="#fff"/><rect x="11" y="4" width="2" height="11" fill="#fff"/><rect x="11" y="1" width="1" height="3" fill="#FFC6E3"/><rect x="5" y="5" width="6" height="1" fill="#2F6FC4"/><rect x="5" y="8" width="6" height="1" fill="#2F6FC4"/><rect x="5" y="11" width="4" height="1" fill="#2F6FC4"/>',
  };
  const KIND = {
    ko: { folder: '파일 폴더', image: '이미지', video: '동영상', web: '웹 페이지', doc: '문서' },
    ja: { folder: 'フォルダー', image: '画像', video: '動画', web: 'Webページ', doc: 'ドキュメント' },
  };
  const COLS = [
    { key: 'name', ko: 'Name', ja: 'Name' },
    { key: 'type', ko: 'Type', ja: 'Type' },
    { key: 'date', ko: 'Modified', ja: 'Modified' },
    { key: 'note', ko: 'Note', ja: 'Note' },
  ];
  let sort = { key: 'date', dir: -1 };   // 처음 : 최신순
  let sel = -1;                          // 선택한 항목 (원본 번호)

  const kind = (t) => (KIND[LANG] || KIND.ko)[t] || t;

  const render = () => {
    const items = DATA.extras.map((x, i) => ({ ...x, i }));
    items.sort((a, b) => {
      const va = sort.key === 'type' ? kind(a.type) : String(a[sort.key] ?? '');
      const vb = sort.key === 'type' ? kind(b.type) : String(b[sort.key] ?? '');
      // 폴더는 항상 위 (윈도우 탐색기처럼)
      if ((a.type === 'folder') !== (b.type === 'folder')) return a.type === 'folder' ? -1 : 1;
      return va.localeCompare(vb, undefined, { numeric: true }) * sort.dir;
    });

    head.innerHTML = COLS.map((c) => `
      <button class="xp__cell" type="button" role="columnheader" data-key="${c.key}"
        aria-sort="${sort.key === c.key ? (sort.dir > 0 ? 'ascending' : 'descending') : 'none'}">
        ${c[LANG] || c.ko}<i aria-hidden="true">${sort.key === c.key ? (sort.dir > 0 ? '▲' : '▼') : ''}</i>
      </button>`).join('');

    list.innerHTML = items.map((x) => {
      const ready = (x.url && x.url !== '#') || x.img;
      return `
      <a class="xp__row${x.i === sel ? ' is-sel' : ''}${ready ? '' : ' is-soon'}" role="row" data-i="${x.i}"
        href="${x.url && x.url !== '#' ? x.url : '#'}"${x.url && x.url !== '#' ? ' target="_blank" rel="noopener"' : ''}>
        <span class="xp__cell xp__name" role="cell"><svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">${ICON[x.type] || ICON.doc}</svg><b>${x.name}</b></span>
        <span class="xp__cell" role="cell">${kind(x.type)}</span>
        <span class="xp__cell pixel" role="cell">${x.date || ''}</span>
        <span class="xp__cell xp__note" role="cell">${x.note || ''}</span>
      </a>`;
    }).join('');

    const n = DATA.extras.length;
    $('extraCount').textContent = LANG === 'ja' ? `${n} 個のオブジェクト` : `${n} object(s)`;
    $('extraSel').textContent = sel >= 0 ? DATA.extras[sel].name : '';
  };

  // 제목 칸 클릭 → 그 칸 기준 정렬 (다시 누르면 반대 순서)
  head.addEventListener('click', (e) => {
    const b = e.target.closest('[data-key]');
    if (!b) return;
    sort = sort.key === b.dataset.key ? { key: sort.key, dir: -sort.dir } : { key: b.dataset.key, dir: 1 };
    render();
  });

  // 줄 클릭 → 선택 표시 + 열기 (주소 = 새 탭 / 이미지 = 크게 보기 팝업 / 둘 다 없으면 알림)
  list.addEventListener('click', (e) => {
    const row = e.target.closest('.xp__row');
    if (!row) return;
    sel = Number(row.dataset.i);
    markActive(list.children, [...list.children].indexOf(row), 'is-sel');
    $('extraSel').textContent = DATA.extras[sel].name;
    const x = DATA.extras[sel];
    if (x.url && x.url !== '#') return;   // 링크 기본 동작(새 탭)
    e.preventDefault();
    if (x.img) {
      $('pdlgImg').src = x.img;
      $('pdlgImg').alt = x.name;
      $('pdlgFile').textContent = x.name;
      $('posterDlg').showModal();
    } else {
      showToast(DATA.ui.soon);
    }
  });

  onLang(render);
  render();
})();


/* 12. 07 Drawing ========================================================= */
(function drawing() {
  const film = $('film');
  const viewer = $('filmViewer');
  const list = DATA.arts;

  $('filmTrack').innerHTML = repeat(list, (a, i) => `
    <button class="film__frame" type="button" style="--bg:${a.bg}" aria-label="ART ${pad(i)}">${media(a, `ART ${pad(i)}`)}</button>`);

  const loop = createLoop($('filmTrack'), list.length, (i) => {
    viewer.style.setProperty('--bg', list[i].bg);
    viewer.innerHTML = media(list[i], `[ART ${pad(i)}]`);
    $('filmCount').textContent = counter(i, list.length);
  });

  // 큰 이미지 양옆 화살표 + 큰 이미지를 좌우로 밀어서 넘기기
  $('filmPrev').addEventListener('click', loop.prev);
  $('filmNext').addEventListener('click', loop.next);
  onSwipe(viewer, (d) => (d > 0 ? loop.next() : loop.prev()));

  // 3초마다 한 칸, 마우스를 올리면 멈춤 (필름 칸을 누르면 그 작품으로 이동)
  let hover = false;
  film.addEventListener('mouseenter', () => { hover = true; });
  film.addEventListener('mouseleave', () => { hover = false; });
  setInterval(() => { if (!hover) loop.next(); }, 3000);
})();


/* 13. Contact ============================================================ */
(function contact() {
  const btn = $('copyMail');

  // 자석 버튼 : 마우스 쪽으로 살짝 끌려옴
  btn.addEventListener('mousemove', (e) => {
    const r = btn.getBoundingClientRect();
    btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
  });
  btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });

  // 클릭 → 이메일 복사 + 토스트 알림
  // (Contact 버튼 + 프로필의 Email 버튼 둘 다)
  const copyMail = () => {
    navigator.clipboard?.writeText(DATA.email).catch(() => { });
    showToast(DATA.ui.copied);
  };
  btn.addEventListener('click', copyMail);
  $('profileMail')?.addEventListener('click', copyMail);
})();


/* 13-1. 마우스 반짝이 =======================================================
   마우스를 움직이면 지나간 자리에 작은 별 · 점이 반짝이며 흩어짐
   - 일정 거리(GAP px)를 움직일 때마다 1개 생성 → 빨리 움직이면 많이, 천천히면 적게
   - 터치 화면 · '움직임 줄이기' 설정에서는 끔 */
(function sparkleTrail() {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const GAP = 26;     // 반짝이 사이 이동 거리(px)
  const MAX = 40;     // 화면에 동시에 있을 수 있는 최대 개수
  const colors = ['#FFC6E3', '#BFE0FF', '#E3DAFB', '#FFE0A8', '#E6F59A', '#FFFFFF'];   // 연한 파스텔
  // 십자 반짝이 : 가운데가 오목하게 들어간 네 갈래 빛
  const STAR = 'M12 0C12.7 7.6 16.4 11.3 24 12C16.4 12.7 12.7 16.4 12 24C11.3 16.4 7.6 12.7 0 12C7.6 11.3 11.3 7.6 12 0Z';

  const layer = document.createElement('div');
  layer.className = 'sparkles';
  layer.setAttribute('aria-hidden', 'true');
  document.body.append(layer);

  let lastX = null, lastY = 0;
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    if (lastX === null) { lastX = e.clientX; lastY = e.clientY; return; }
    if (Math.hypot(e.clientX - lastX, e.clientY - lastY) < GAP) return;
    lastX = e.clientX; lastY = e.clientY;
    if (layer.childElementCount >= MAX) return;

    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = 10 + Math.random() * 12;
    const el = document.createElement('span');
    el.className = 'sparkles__item';
    el.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;width:${size}px;height:${size}px;color:${color}`;
    el.innerHTML = `<svg viewBox="0 0 24 24"><path d="${STAR}" fill="currentColor"/></svg>`;
    layer.append(el);

    // 살짝 아래로 떨어지며 빙글 돌고, 반짝(커졌다) 사라짐
    const dx = (Math.random() - 0.5) * 30;
    const dy = 14 + Math.random() * 22;
    const rot = (Math.random() - 0.5) * 220;
    el.animate([
      { transform: 'translate(-50%, -50%) scale(0) rotate(0deg)', opacity: 1 },
      { transform: 'translate(-50%, -50%) scale(1.15) rotate(0deg)', opacity: 1, offset: 0.2 },
      { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0) rotate(${rot}deg)`, opacity: 0 },
    ], { duration: 700 + Math.random() * 300, easing: 'cubic-bezier(.2, .7, .4, 1)' }).onfinish = () => el.remove();
  }, { passive: true });
})();


/* 14. 스크롤 등장 효과 (fallback) =========================================
   크롬/엣지는 CSS(scroll-driven animation)만으로 동작.
   지원하지 않는 브라우저(사파리, 파이어폭스 등)는 화면에 들어올 때 .is-in 부여 */
(function revealFallback() {
  if (CSS.supports('animation-timeline: view()')) return;
  document.documentElement.classList.add('no-sda');
  revealOnce(document.querySelectorAll('[data-r]'), 0.15);
})();
