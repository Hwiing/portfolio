export const proposalSections = [
  { id: "summary", title: "표지 · 핵심 요약" },
  { id: "diagnosis", title: "현황 · 문제 정의" },
  { id: "balance", title: "시즌제 밸런스" },
  { id: "economy", title: "치장 순환 경제" },
  { id: "operations", title: "리스크 · 로드맵" },
  { id: "metrics", title: "기대 지표 · 검증" },
  { id: "data", title: "데이터 기반 운영" },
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
    name: "최상위 (S+ / 신화)",
    rate: 1.35,
    color: "#29251b",
    dash: "",
  },
];

export const proposalKpis = [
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
    name: "주사위 디자인",
    item: "시즌 스킨 · 게이지 바 테마",
    sink: "투척 궤적·전용 효과음 해금",
    reward: "시즌 패스 경험치 보너스 (예: 5%)",
  },
  {
    name: "랜드마크 외형",
    item: "사이버펑크 · 한옥 건물 스킨",
    sink: "건설 시 전용 3D 연출 추가",
    reward: "전용 건설 마크·로비 배경",
  },
  {
    name: "코스튬 · 감정표현",
    item: "캐릭터 스킨 · 승리 세리머니",
    sink: "프로필 테두리·말풍선 장식 강화",
    reward: "명예 칭호·한정 움직이는 이모티콘",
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
    source:
      "https://www.law.go.kr/LSW/schlPubRulInfoP.do?chrClsCd=&schlPubRulSeq=2200000127949",
  },
  {
    title: "기존 과금 유저 반발",
    risk: "보유 성능 자산 가치 하락과 기존 매출 잠식",
    controls:
      "일반·랭킹전 스펙과 보상 유지 · 시즌 모드 분리 · 상위 명예 보상 제공",
    gate: "일반 모드의 결제자 수와 객단가를 확인하고, 기존 매출이 하락하면 확대를 보류합니다.",
  },
];

export const roadmap = [
  {
    month: "01",
    title: "시즌 모드 CBT",
    desc: "복귀·신규 유저를 대상으로 초반 파산과 종료 턴을 확인하고 복리 계수를 조정합니다.",
    metric: "D1 · D7 잔존율 / 1–2턴 종료율",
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
