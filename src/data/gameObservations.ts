export const rankingSample = {
  games: 20,
  meanSeconds: 77.3,
  medianSeconds: 63.5,
  within60: 10,
  within120: 17,
  minSeconds: 32,
  maxSeconds: 192,
};

export const durationBuckets = [
  { label: "60초 이하", count: rankingSample.within60, color: "#d3ad27" },
  {
    label: "60초 초과~120초",
    count: rankingSample.within120 - rankingSample.within60,
    color: "#8c7d4d",
  },
  {
    label: "120초 초과",
    count: rankingSample.games - rankingSample.within120,
    color: "#dfdacb",
  },
];

export const leagueSeconds = [67, 139, 315, 122];
const sortedLeagueSeconds = [...leagueSeconds].sort((a, b) => a - b);
export const leagueSample = {
  games: leagueSeconds.length,
  meanSeconds:
    leagueSeconds.reduce((sum, seconds) => sum + seconds, 0) /
    leagueSeconds.length,
  medianSeconds: (sortedLeagueSeconds[1]! + sortedLeagueSeconds[2]!) / 2,
};

export const detailedMatches = [
  {
    id: "01",
    matchup: "카이 vs 사르비아",
    remainingTurns: 12,
    duration: "2분 13초",
    outcome: "후공 파산승",
    amount: "3억 1,477만",
    detail:
      "시작금 각 1,000만. 100% 할인카드 소진 후 통행료가 부과되며 파산했습니다.",
  },
  {
    id: "02",
    matchup: "카이 vs 클라라",
    remainingTurns: 11,
    duration: "2분 40초",
    outcome: "선공 파산승",
    amount: "102억 7,200만",
    detail:
      "시작금 각 1,500만의 약 685배에 달하는 통행료가 연쇄 스킬로 부과됐습니다.",
  },
  {
    id: "03",
    matchup: "사르비아 vs 카이",
    remainingTurns: 12,
    duration: "3분 00초",
    outcome: "후공 파산승",
    amount: "카드 방어 후 강탈로 파산",
    detail:
      "102억 7,200만 통행료는 천사카드로 방어했으나, 후속 강탈로 27억 7,831만이 부족해 대출 후에도 파산했습니다.",
  },
];
