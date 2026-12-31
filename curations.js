/**
 * =========================================================================
 *  [새 북큐레이션 카드 추가 방법]
 *  아래 CURATIONS 배열의 맨 위( [ 바로 다음 줄 )에 아래 형식을 복사해 넣으세요.
 *  - featured: true  -> 상단 '이달의 대표 큐레이션' 큰 가로형 카드로 표시됩니다.
 *                       (새 달 대표를 올릴 때 이전 항목은 false 로 바꿔 주세요.)
 *  - category        -> "월별" 또는 "특별전" (새 이름을 적으면 필터 버튼이 자동 생성됩니다.)
 *  - coverImg        -> img 폴더에 올린 카드 이미지 경로 (예: "./img/curation_2027_02.jpg")
 *                       비워두면("") themeColor 와 badgeEmoji 로 기본 카드 커버가 자동 표시됩니다.
 *  - url             -> curations 폴더에 올린 전용 HTML 파일 경로 (예: "./curations/2027_2.html")
 *
 *  {
 *    category: "월별",
 *    period: "2027.02",
 *    featured: true,
 *    title: "새 큐레이션 제목",
 *    subtitle: "한 줄 부제목",
 *    bookCount: "16권 (성인 8 / 어린이 8)",
 *    desc: "카드에 보여줄 1~2줄 소개 문구입니다.",
 *    coverImg: "./img/curation_2027_02.jpg",
 *    url: "./curations/2027_2.html",
 *    themeColor: "#1f3356",
 *    accentColor: "#df5864",
 *    badgeEmoji: "📚"
 *  },
 * =========================================================================
 */

const CURATIONS = [
  {
    category: "월별",
    period: "2027.01",
    featured: true,
    title: "영상 말고 활자로 배웁니다: 뜻밖의 스킬 도감",
    subtitle: "책장을 넘기면 시작되는 나만의 새해 능력치",
    bookCount: "26권 (일반·청소년 16 / 어린이 10)",
    desc: "스포츠·공예·예술부터 마술·암호·생존까지, 의외의 능력치를 길러주는 26권과 오늘의 스킬 랜덤 추천 기능을 만나보세요.",
    coverImg: "./img/curation_2027_01.jpg",
    url: "./curations/2027_1.html",
    themeColor: "#1F3A3D",
    accentColor: "#D97757",
    badgeEmoji: "🎲"
  },
  {
    category: "특별전",
    period: "2026.12",
    featured: false,
    title: "친절은 복리로 불어난다, 워런 버핏을 기리며",
    subtitle: "오마하의 현인을 추모하며",
    bookCount: "12권 (아동 5 / 성인 7)",
    desc: "평생 책과 함께 사유하며 부와 지혜, 그리고 따뜻한 친절을 세상에 나눈 워런 버핏의 삶과 철학 도서를 모았습니다.",
    coverImg: "./img/curation_buffett.jpg",
    url: "./curations/special_buffett.html",
    themeColor: "#2a3140",
    accentColor: "#b45309",
    badgeEmoji: "🕯️"
  },
  {
    category: "월별",
    period: "2026.12",
    featured: false,
    title: "겨울, 마음과 일상의 월동준비",
    subtitle: "문은 잠시 닫혀도, 독서는 계속됩니다",
    bookCount: "25권 (아동 9 / 성인 16)",
    desc: "별관 공사 휴관 기간 동안 부천시립도서관 상호대차로 만나보실 수 있도록 엄선한 겨울·월동준비 도서 25권입니다.",
    coverImg: "./img/curation_2026_12.jpg",
    url: "./curations/2026_12.html",
    themeColor: "#1f3356",
    accentColor: "#2563eb",
    badgeEmoji: "❄️"
  }
];
