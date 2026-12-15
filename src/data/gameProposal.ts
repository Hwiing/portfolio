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
    intent: "완만한 성장으로 후반까지 보조 역할",
  },
  {
    name: "중상위 등급",
    rate: 1.25,
    color: "#a66a00",
    dash: "10 4",
    intent: "중반 거점 장악과 역전의 발판",
  },
  {
    name: "최상위 (S+ / 신화)",
    rate: 1.35,
    color: "#29251b",
    dash: "",
    intent: "9턴에 상한 도달, 후반 성능 가치 보존",
  },
];

export const proposalKpis = [
  {
    group: "리텐션",
    name: "복귀 유저 D7 잔존율",
    before: "약 12%",
    target: "16–19%",
    effect: "+4–7%p",
    reason: "초반 파산 완화로 초기 이탈 구간 방어",
  },
  {
    group: "리텐션",
    name: "복귀 유저 D30 잔존율",
    before: "약 4%",
    target: "6–8%",
    effect: "+2–4%p",
    reason: "시즌 보상과 치장 수집으로 재방문 동기 형성",
  },
  {
    group: "매출 전환",
    name: "전체 결제 전환율 (PUR)",
    before: "약 2.5%",
    target: "3.2–3.8%",
    effect: "+0.7–1.3%p",
    reason: "저단가 치장 패스·확정형 치장 패키지의 신규 결제",
  },
  {
    group: "객단가",
    name: "일반 모드 ARPPU",
    before: "기존 시즌 = 100",
    target: "기존 대비 ≥95%",
    effect: "매출 방어",
    reason: "기존 랭킹전 스펙 보존, 과금 이용자 이탈 억제",
  },
  {
    group: "경제 건전성",
    name: "재화 소각률 (Sink Ratio)",
    before: "기준선 수집 필요",
    target: "75–85%",
    effect: "초기 가설",
    reason: "거래 수수료와 치장 강화 비용으로 순발행 관리",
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
    gate: "계정별 거래 한도·보유 기간·이상 거래 탐지 병행. 가격 제한만으로 차단을 보장하지 않음.",
  },
  {
    title: "등급분류 · 사행성",
    risk: "현금성 재화 유입 및 우회 환전 가능성",
    controls:
      "다이아와 거래 토큰 분리 · 직접 현금 구매·환전 불가 · 거래 가능 품목 제한",
    gate: "패스 보상·조각 전환의 간접 유료성까지 포함해 법무·등급분류 사전 검토 후 출시 판단.",
  },
  {
    title: "기존 과금 유저 반발",
    risk: "보유 성능 자산 가치 하락과 기존 매출 잠식",
    controls:
      "일반·랭킹전 스펙과 보상 유지 · 시즌 모드 분리 · 상위 명예 보상 제공",
    gate: "일반 모드 ARPPU·결제자 수·고과금 코호트 잔존율 모니터링. 악화 시 확대 중단.",
  },
];

export const roadmap = [
  {
    month: "01",
    title: "시즌 모드 CBT",
    desc: "복귀·신규 유저 대상 베타. 초반 종료 턴 분포와 복리 계수 검증.",
    metric: "D1 · D7 잔존율 / 1–2턴 종료율",
    gate: "리텐션 개선 + 기존 매출 방어 확인",
  },
  {
    month: "02",
    title: "치장 · 도감 1차 출시",
    desc: "시즌 패스·이벤트로 치장 공급. 디자인 선호와 수집·강화 수요 측정.",
    metric: "치장 구매 전환 / 수집률 / 소각량",
    gate: "수요·소각 검증 + 거래소 사전 검토",
  },
  {
    month: "03",
    title: "거래소 제한 오픈",
    desc: "검증된 품목·계정에 단계 개방. 가격 통제와 강화 싱크 적용 후 확대.",
    metric: "소각률 / 시세 / 거래 성사율",
    gate: "경제 안정·이상 거래 통제 시 정례화",
  },
];
