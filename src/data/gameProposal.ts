export const proposalSections = [
  { id: "summary", title: "표지 · 핵심 요약" },
  { id: "diagnosis", title: "현황 · 문제 정의" },
  { id: "balance", title: "시즌 서버 개선" },
  { id: "economy", title: "치장 순환 경제" },
  { id: "operations", title: "리스크 · 로드맵" },
  { id: "metrics", title: "기대 지표 · 검증" },
  { id: "data", title: "데이터 기반 운영" },
];

export const observedSkillExamples = [
  {
    trigger: "상대 독점 경고 시 감옥 속박 · 1회",
    activation: "95%",
    acquisition: "0.6900%",
  },
  {
    trigger: "출발지 건설 시 통행료 2배·배수 잠금",
    activation: "90%",
    acquisition: "0.6900%",
  },
  {
    trigger: "첫 주사위에서 더블 발생",
    activation: "90%",
    acquisition: "6.2160%",
  },
];

export const skillCounterChain = [
  "끌어당김",
  "끌어당김 방어",
  "방어 무력화",
  "강제이동 방어",
  "붙잡기",
  "강제이동·붙잡기 방어",
  "소환수 이동",
  "소환수 방어",
  "소환수 이동 취소",
  "쉴드",
  "감옥 속박",
  "슈퍼 쉴드",
  "장미 대지",
  "각성 슈퍼쉴드·장미대지2",
  "자이로 드로우",
  "자이로 취소",
  "걸어서 이동",
  "스위치 방어",
  "날씨",
  "날씨 흐림",
  "날씨 맑음",
];

export const probabilityTiers = [
  {
    name: "일반 / 보급형",
    rate: 1.15,
    color: "#797166",
    dash: "3 5",
  },
  {
    name: "중상위 등급",
    rate: 1.25,
    color: "#a66a00",
    dash: "10 4",
  },
  {
    name: "최상위 (진화+코스튬)",
    rate: 1.35,
    color: "#29251b",
    dash: "",
  },
];

export const proposalKpis = [
  {
    name: "평균 경기 시간 · 20경기 표본",
    before: "77.3초",
    target: "적정 범위 CBT 검증",
    reason: "플레이 기회와 연출 대기를 함께 관리",
  },
  {
    name: "60초 이내 종료 · 20경기 표본",
    before: "50% · 10/20경기",
    target: "종료 원인별 개선",
    reason: "초반 파산 감소와 직접 조작 기회 확인",
  },
  {
    name: "복귀 유저 D7 잔존율",
    before: "약 12%",
    target: "16–19%",
    reason: "초반 파산을 줄여 초기 이탈 완화",
  },
  {
    name: "복귀 유저 D30 잔존율",
    before: "약 4%",
    target: "6–8%",
    reason: "시즌 보상과 치장 수집으로 재접속 유도",
  },
  {
    name: "전체 결제 전환율 (PUR)",
    before: "약 2.5%",
    target: "3.2–3.8%",
    reason: "저단가 치장 패스·패키지로 신규 결제 확대",
  },
  {
    name: "일반 모드 ARPPU",
    before: "기존 시즌 = 100",
    target: "기존 대비 ≥95%",
    reason: "기존 스펙을 유지해 과금 유저 이탈 완화",
  },
  {
    name: "재화 소각률 (Sink Ratio)",
    before: "기준선 수집 필요",
    target: "75–85%",
    reason: "수수료와 강화 비용으로 재화 회수",
  },
];

export const cosmeticCategories = [
  {
    name: "외형 투영 스킨",
    item: "성능 코스튬 위에 덧씌우는 별도 외형 슬롯",
    sink: "전용 오라 · 승리 세리머니 · 보이스",
    reward: "명예 칭호 · 로비 배경 · 움직이는 이모티콘",
  },
  {
    name: "주사위 외형 · 연출",
    item: "능력치 없는 스킨 · 게이지 바 테마",
    sink: "투척 궤적·전용 효과음 해금",
    reward: "치장 패스 경험치 보너스 · 예: 5%",
  },
  {
    name: "랜드마크 외형",
    item: "통행료·방어 효과와 무관한 건물 테마",
    sink: "3D 건설 연출 · 독점 경고 애니메이션",
    reward: "치장 전용 재화 보너스 · 건설 마크",
  },
];

export const liveRisks = [
  {
    title: "작업장 · 시세 조작",
    risk: "다계정 파밍, 반복 거래, 외부 현금 거래 악용",
    controls:
      "1:1 지정 거래 금지 · 익명 최저가 우선 매칭 · 기준가 ±20% · 수수료 15–20%",
    gate: "가격 통제만으로는 한계가 있어, 계정별 거래 한도와 이상 거래 탐지를 함께 적용합니다.",
  },
  {
    title: "등급분류 · 사행성",
    risk: "현금성 재화 유입 및 우회 환전 가능성",
    controls:
      "다이아와 거래 토큰 분리 · 직접 현금 구매·환전 불가 · 거래 가능 품목 제한",
    gate: "토큰 분리만으로 심의 요건이 충족되는 것은 아니므로, 패스 보상과 조각 전환까지 포함해 출시 전 검토합니다.",
  },
  {
    title: "기존 과금 유저 반발",
    risk: "보유 성능 자산 가치 하락과 기존 매출 잠식",
    controls:
      "일반·랭킹전 스펙과 보상 유지 · 별도 시즌 테마로 검증 · 명예 보상 제공",
    gate: "일반 모드의 결제자 수와 객단가를 확인하고, 기존 매출이 하락하면 확대를 보류합니다.",
  },
];

export const roadmap = [
  {
    month: "01",
    title: "신규 시즌 테마 CBT",
    desc: "기존 시즌 서버에서 복리 확률 규칙을 시험하고, 초반 종료율과 기존 시즌 대비 잔존율을 비교합니다.",
    metric: "D7 잔존율 / 초반 파산 / 직접 조작 시간",
  },
  {
    month: "02",
    title: "치장 · 도감 1차 출시",
    desc: "패스와 이벤트로 치장을 제공하고, 유저가 선호하는 외형과 수집 수요를 확인합니다.",
    metric: "치장 구매 전환 / 수집률 / 소각량",
  },
  {
    month: "03",
    title: "거래소 제한 오픈",
    desc: "일부 품목부터 거래를 열고, 시세와 재화 소각량을 확인하며 범위를 넓힙니다.",
    metric: "소각률 / 시세 / 거래 성사율",
  },
];
