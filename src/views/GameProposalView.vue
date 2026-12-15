<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue";
import {
  rankingSample,
  durationBuckets,
  leagueSeconds,
  leagueSample,
  detailedMatches,
} from "../data/gameObservations";
import {
  cosmeticCategories,
  observedSkillExamples,
  skillCounterChain,
  liveRisks,
  probabilityTiers,
  proposalKpis,
  proposalSections,
  roadmap,
} from "../data/gameProposal";

const activeSection = ref("summary");
const selectedTurn = ref(5);
const sampleTurns = [1, 3, 5, 8, 12];
const probability = (turn: number, rate: number) =>
  Math.min(90, 9 * rate ** (turn - 1));
const x = (turn: number) => 54 + ((turn - 1) / 11) * 566;
const y = (value: number) => 240 - (value / 90) * 210;
const curves = computed(() =>
  probabilityTiers.map((tier) => ({
    ...tier,
    points: Array.from(
      { length: 12 },
      (_, index) => `${x(index + 1)},${y(probability(index + 1, tier.rate))}`,
    ).join(" "),
    value: probability(selectedTurn.value, tier.rate).toFixed(1),
  })),
);
let observer: IntersectionObserver | undefined;
function goToSection(id: string) {
  activeSection.value = id;
  document
    .getElementById(`proposal-${id}`)
    ?.scrollIntoView({ block: "start", behavior: "instant" });
}
onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0])
        activeSection.value = visible[0].target.id.replace("proposal-", "");
    },
    { rootMargin: "-190px 0px -40% 0px", threshold: 0 },
  );
  document
    .querySelectorAll(".proposal-sheet")
    .forEach((section) => observer?.observe(section));
});
onUnmounted(() => observer?.disconnect());
</script>

<template>
  <div class="proposal-page page-width">
    <div class="proposal-topline">
      <RouterLink to="/">← 전체 포트폴리오</RouterLink>
    </div>
    <div class="proposal-layout">
      <aside class="proposal-index" aria-label="분석서 목차">
        <button
          v-for="(section, index) in proposalSections"
          :key="section.id"
          type="button"
          :class="{ active: activeSection === section.id }"
          :aria-current="activeSection === section.id ? 'location' : undefined"
          @click="goToSection(section.id)"
        >
          <span>{{ String(index + 1).padStart(2, "0") }}</span>{{
            section.title
          }}
        </button>
      </aside>
      <article
        class="proposal-document"
        aria-label="모두의마블 게임 사업 제안서"
      >
        <section
          id="proposal-summary"
          class="proposal-sheet proposal-cover"
          aria-labelledby="proposal-title"
        >
          <div class="proposal-sheet-meta">
            <span>01 · 제안 요약</span><span>김강휘</span>
          </div>
          <h1 id="proposal-title">
            모두의마블<br />복귀 유저 잔존율 개선 제안
          </h1>
          <h2 class="proposal-formal-title">
            기존 시즌 서버 개선과 순수 치장 경제 확장을 중심으로
          </h2>
          <p class="proposal-lead">
            복귀 유저가 게임에 적응할 시간을 확보하고, 성능 뽑기 외에도 결제할
            이유를 만들고자 합니다. 기존 유저가 투자한 자산과 매출을 함께
            고려했습니다.
          </p>
          <div class="proposal-triad">
            <div>
              <h3>복귀 유저의 적응</h3>
              <p>
                기존 시즌 서버에 복리 확률 테마를 추가해, 보유 아이템을
                활용하면서 초반에 전략을 시도할 시간을 확보합니다.
              </p>
            </div>
            <div>
              <h3>수익 구조의 확장</h3>
              <p>
                중복 재화를 치장 수집과 강화에 활용하고, 패스와 치장 상품으로
                결제 동기를 넓힙니다.
              </p>
            </div>
            <div>
              <h3>기존 자산의 가치 유지</h3>
              <p>
                일반 모드와 랭킹전은 유지하고, 제안 시즌이 기존 매출에 미치는
                영향을 함께 확인합니다.
              </p>
            </div>
          </div>
        </section>

        <section
          id="proposal-diagnosis"
          class="proposal-sheet"
          aria-labelledby="diagnosis-title"
        >
          <div class="proposal-sheet-meta">
            <span>02 · 경기 표본 분석과 문제 정의</span>
          </div>
          <h2 id="diagnosis-title">
            연속 20경기 중 절반이<br />60초 안에 끝났습니다.
          </h2>
          <div class="proposal-observations">
            <div>
              <strong>{{ rankingSample.meanSeconds }}초</strong
              ><span>연속 20경기 평균 시간</span>
            </div>
            <div>
              <strong
                >{{
                  (rankingSample.within60 / rankingSample.games) * 100
                }}%</strong
              ><span>60초 이내 종료 · 10/20경기</span>
            </div>
            <div>
              <strong
                >{{
                  (rankingSample.within120 / rankingSample.games) * 100
                }}%</strong
              ><span>120초 이내 종료 · 17/20경기</span>
            </div>
          </div>
          <div class="proposal-two-col proposal-match-analysis">
            <div>
              <h3>연속 20경기 종료 시간</h3>
              <div
                class="match-duration-bar"
                role="img"
                aria-label="20경기 중 60초 이하 10경기, 60초 초과 120초 이하 7경기, 120초 초과 3경기"
              >
                <span
                  v-for="bucket in durationBuckets"
                  :key="bucket.label"
                  :style="{
                    width: (bucket.count / rankingSample.games) * 100 + '%',
                    background: bucket.color,
                  }"
                  >{{ bucket.count }}경기</span
                >
              </div>
              <ul class="match-duration-legend">
                <li v-for="bucket in durationBuckets" :key="bucket.label">
                  <span
                    class="curve-dot"
                    :style="{ background: bucket.color }"
                  /><span>{{ bucket.label }}</span
                  ><strong>{{ bucket.count }}경기</strong>
                </li>
              </ul>
              <p class="match-duration-summary">
                중앙값 {{ rankingSample.medianSeconds }}초<br />최단 약
                {{ rankingSample.minSeconds }}초 · 최장
                {{ rankingSample.maxSeconds }}초
              </p>
              <div class="league-sample-panel">
                <h3>추가 리그 4경기</h3>
                <div class="league-sample-times">
                  <span v-for="(seconds, index) in leagueSeconds" :key="index"
                    >{{ index + 1 }}경기<strong>{{ seconds }}초</strong></span
                  >
                </div>
                <p>
                  평균 {{ leagueSample.meanSeconds.toFixed(1) }}초 · 중앙값
                  {{ leagueSample.medianSeconds }}초
                </p>
              </div>
            </div>
            <div>
              <h3>화면 분석 3경기</h3>
              <div class="proposal-match-cases">
                <div v-for="match in detailedMatches" :key="match.id">
                  <h4>{{ match.matchup }}</h4>
                  <p class="match-case-meta">
                    잔여 {{ match.remainingTurns }}턴 · {{ match.duration }} ·
                    {{ match.outcome }}
                  </p>
                  <strong>{{ match.amount }}</strong>
                  <p>{{ match.detail }}</p>
                </div>
              </div>
            </div>
          </div>
          <div class="proposal-observation-insight">
            <h3>턴 수와 체감 플레이 시간은 달랐습니다.</h3>
            <p>
              잔여 12턴에 끝난 경기도 3분이 걸렸습니다. 빠른 파산을 줄이는 것과
              함께, 직접 조작할 기회와 스킬 연출을 기다리는 시간을 나누어
              살펴봐야 한다고 생각했습니다.
            </p>
          </div>
          <div class="proposal-two-col proposal-mini-panels">
            <div>
              <h3>복귀 유저의 이해 부담</h3>
              <p>
                10년 만에 복귀한 유저는 강제이동 방어와 출혈 같은 스킬 설명부터
                이해하는 데 어려움을 겪었습니다. 맵을 여러 바퀴 돌면서도 땅을
                사지 못한 장면은 보상 지급과 실제 적응이 다른 문제임을
                보여줍니다.
              </p>
            </div>
            <div>
              <h3>게임 외부에도 전달되는 복잡성</h3>
              <p>
                연쇄 카운터를 풍자한 34초 영상이 354만 조회로 확산됐습니다. 복귀
                유저에게는 새 아이템을 주는 것뿐 아니라, 어떤 상황에서 무엇을
                선택할 수 있는지 이해시키는 과정도 필요합니다.
              </p>
            </div>
          </div>
          <details class="proposal-observation-details">
            <summary>기존 스킬·과금 구조 보기</summary>
            <ol
              class="proposal-skill-chain"
              aria-label="커뮤니티에 정리된 21단계 스킬 상성"
            >
              <li v-for="(skill, index) in skillCounterChain" :key="skill">
                <span>{{ skill }}</span><span
                  v-if="index < skillCounterChain.length - 1"
                  aria-hidden="true"
                  >→</span
                >
              </li>
            </ol>
            <div
              class="proposal-table-scroll"
              role="region"
              aria-label="스킬 발동 확률과 옵션 획득 확률"
              tabindex="0"
            >
              <table class="proposal-table">
                <caption>
                  S[S~S+공격] 영광의 빛 옵션 예시
                </caption>
                <thead>
                  <tr>
                    <th scope="col">스킬 효과</th>
                    <th scope="col">전투 중 발동 확률</th>
                    <th scope="col">해당 옵션 획득 확률</th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    v-for="skill in observedSkillExamples"
                    :key="skill.trigger"
                  >
                    <th scope="row">{{ skill.trigger }}</th>
                    <td>
                      <strong>{{ skill.activation }}</strong>
                    </td>
                    <td>{{ skill.acquisition }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              캐릭터와 성능 코스튬 완성에 4~6만 다이아를 투자해도, 메타 교체로
              활용 기간이 짧아지는 사례가 있습니다. 구형 카드와 중복 아이템을
              성능 강화 외의 가치로 전환할 방법도 함께 제안했습니다.
            </p>
          </details>
        </section>

        <section
          id="proposal-balance"
          class="proposal-sheet"
          aria-labelledby="balance-title"
        >
          <div class="proposal-sheet-meta">
            <span>03 · 기존 시즌 서버 개선</span>
          </div>
          <h2 id="balance-title">
            스킬을 없애는 방식에 더해,<br />보유 아이템을 활용하는 시즌을
            제안합니다.
          </h2>
          <p class="proposal-lead">
            2023년 도입된 시즌 서버는 성장 격차를 낮추는 역할을 해왔습니다.
            2025년 12번째 시즌 ‘운빨순수게임’은 캐릭터 스킬과 행운아이템을
            적용하지 않았습니다. 접근성은 높지만 보유 자산을 활용하기 어렵다는
            점에서, 스킬을 유지하되 발동 시점을 늦추는 테마를 제안합니다.
          </p>
          <div class="proposal-comparison proposal-comparison-three">
            <div>
              <span>일반 모드 · 랭킹전</span
              ><strong>기존 스펙·보상 유지</strong>
              <p>성능 자산과 기존 매출 보호</p>
            </div>
            <div>
              <span>기존 시즌 · 운빨순수게임</span
              ><strong>캐릭터 스킬·행템 미적용</strong>
              <p>성장 격차를 줄인 공통 규칙</p>
            </div>
            <div>
              <span>제안 · 복리 확률 시즌</span
              ><strong>보유 자산 사용 · 초반 확률 완화</strong>
              <p>4–6주 단위 신규 테마로 검증</p>
            </div>
          </div>
          <p class="proposal-lead">
            보유 캐릭터와 행운아이템을 그대로 사용하되, 초기 발동 확률을 기존의
            1/10로 낮춥니다. 이후 턴마다 등급별 복리 계수를 적용해 본래 확률까지
            회복하도록 설계했습니다.
          </p>
          <div class="proposal-chart-panel">
            <div class="proposal-chart-heading">
              <h3>턴에 따른 발동 확률 시뮬레이션</h3>
              <span>설계 예시 · 기존 상한 90%</span>
            </div>
            <svg
              class="probability-chart"
              viewBox="0 0 660 285"
              role="img"
              aria-labelledby="probability-title probability-desc"
            >
              <title id="probability-title">등급별 복리 확률 성장 곡선</title>
              <desc id="probability-desc">
                1턴 9%에서 시작합니다. 일반 등급은 매 턴 1.15배, 중상위 1.25배,
                최상위 1.35배 증가하며 90%를 넘지 않습니다. 최상위는 9턴,
                중상위는 12턴에 90%에 도달합니다.
              </desc>
              <g v-for="tick in [0, 30, 60, 90]" :key="tick">
                <line
                  x1="54"
                  x2="620"
                  :y1="y(tick)"
                  :y2="y(tick)"
                  stroke="#e6e0d0"
                  :stroke-dasharray="tick === 90 ? '4 4' : undefined"
                />
                <text x="42" :y="y(tick) + 4" text-anchor="end">
                  {{ tick }}%
                </text>
              </g>
              <g v-for="turn in [1, 3, 5, 8, 12]" :key="turn">
                <text :x="x(turn)" y="263" text-anchor="middle">
                  {{ turn }}턴
                </text>
              </g>
              <line
                :x1="x(selectedTurn)"
                :x2="x(selectedTurn)"
                y1="30"
                y2="240"
                stroke="#b9aa7c"
                stroke-dasharray="4 4"
              />
              <g v-for="curve in curves" :key="curve.name">
                <polyline
                  :points="curve.points"
                  fill="none"
                  :stroke="curve.color"
                  stroke-width="3"
                  :stroke-dasharray="curve.dash"
                  stroke-linejoin="round"
                />
                <circle
                  :cx="x(selectedTurn)"
                  :cy="y(Number(curve.value))"
                  r="5"
                  :fill="curve.color"
                  stroke="#fff"
                  stroke-width="2"
                />
              </g>
            </svg>
            <label class="proposal-turn-control" for="probability-turn"
              ><strong>{{ selectedTurn }}턴의 발동 확률</strong
              ><input
                id="probability-turn"
                v-model.number="selectedTurn"
                type="range"
                min="1"
                max="12"
                step="1"
                :aria-valuetext="`${selectedTurn}턴`"
            /></label>
            <div class="probability-legend">
              <div v-for="curve in curves" :key="curve.name">
                <span
                  class="curve-dot"
                  :style="{ background: curve.color }"
                /><span
                  >{{ curve.name }} <small>×{{ curve.rate }}</small></span
                ><strong>{{ curve.value }}%</strong>
              </div>
            </div>
          </div>
          <details class="proposal-details">
            <summary>등급별 수치와 산출식 보기</summary>
            <div
              class="proposal-table-scroll"
              role="region"
              aria-label="턴별 발동 확률 수치"
              tabindex="0"
            >
              <table class="proposal-table">
                <caption>
                  시즌 모드 발동 확률 예시
                </caption>
                <thead>
                  <tr>
                    <th scope="col">등급 · 계수</th>
                    <th v-for="turn in sampleTurns" :key="turn" scope="col">
                      {{ turn }}턴
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="tier in probabilityTiers" :key="tier.name">
                    <th scope="row">{{ tier.name }} · ×{{ tier.rate }}</th>
                    <td v-for="turn in sampleTurns" :key="turn">
                      {{ probability(turn, tier.rate).toFixed(1) }}%
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              p(t) = min(90%, 9% × 계수^(t−1)). t는 각 플레이어의 주사위 행동
              횟수.
            </p>
          </details>
          <div class="proposal-two-col proposal-mini-panels">
            <div>
              <h3>초반 플레이 기회 확대</h3>
              <p>
                90% 스킬은 9%에서 시작하고, 최상위 등급도 5턴에는 29.9%로
                제한됩니다. 연쇄 발동을 줄여 대응 기회를 늘리고, 연출 대기만
                길어지지 않는지 함께 확인합니다.
              </p>
            </div>
            <div>
              <h3>후반 보유 가치 유지</h3>
              <p>
                최상위 등급은 9턴에 본래 확률인 90%에 도달합니다. 초반
                진입장벽을 낮추면서도 아이템을 수집하고 육성할 동기는 유지하고자
                합니다.
              </p>
            </div>
          </div>
        </section>

        <section
          id="proposal-economy"
          class="proposal-sheet"
          aria-labelledby="economy-title"
        >
          <div class="proposal-sheet-meta">
            <span>04 · 순수 치장 거래소와 재화 회수</span>
          </div>
          <h2 id="economy-title">
            성능 코스튬의 매출을 유지하면서,<br />순수 치장으로 수익 구조를
            넓힙니다.
          </h2>
          <p class="proposal-lead">
            기존 코스튬에는 전투 스킬이 결합되어 있어, 그대로 거래 대상에 넣으면
            성능 과금 구조와 충돌합니다. 시즌 서버에서 이미 사용 중인 외형 스킨
            개념을 확장해, 능력치를 바꾸지 않는 치장만 거래·강화 대상으로
            분리했습니다.
          </p>
          <div class="proposal-comparison">
            <div>
              <span>기존 성능 코스튬</span
              ><strong>스킬·능력치와 뽑기·이벤트 유지</strong>
              <p>거래소 대상에서 제외</p>
            </div>
            <div>
              <span>별도 순수 치장 슬롯</span
              ><strong>기존 성능 유지 · 외형만 교체</strong>
              <p>외형 투영·주사위·랜드마크 거래 및 강화</p>
            </div>
          </div>
          <ol class="proposal-flow economy-flow">
            <li>
              <h3>중복 자산 전환</h3>
              <p>
                기존 합성·강화 소모처에 더해, 구형 카드와 중복 행운아이템을 전용
                토큰으로 전환합니다.
              </p>
            </li>
            <li>
              <h3>제한적 거래</h3>
              <p>
                익명 거래소에 상·하한가를 적용하고, 수수료 15–20%로 재화를
                회수합니다.
              </p>
            </li>
            <li>
              <h3>치장 강화 · 소각</h3>
              <p>
                토큰과 중복 치장 재료를 소모해 주사위 궤적, 건설 연출,
                세리머니를 강화합니다.
              </p>
            </li>
          </ol>
          <div
            class="proposal-table-scroll"
            role="region"
            aria-label="순수 치장 상품과 성능 분리 기준"
            tabindex="0"
          >
            <table class="proposal-table">
              <caption class="sr-only">
                성능 코스튬과 분리한 치장 상품
              </caption>
              <thead>
                <tr>
                  <th scope="col">치장 상품</th>
                  <th scope="col">성능과의 분리 기준</th>
                  <th scope="col">강화 내용</th>
                  <th scope="col">수집 보상</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in cosmeticCategories" :key="item.name">
                  <th scope="row">{{ item.name }}</th>
                  <td>{{ item.item }}</td>
                  <td>{{ item.sink }}</td>
                  <td>{{ item.reward }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="proposal-lead proposal-closing">
            기존 성능 상품의 매출을 유지하면서, 무·소과금 유저에게 저단가 치장
            패스와 수집 목표를 제공합니다. 중복 자산을 새로운 소비로 연결하되,
            거래 토큰의 직접 판매와 현금화는 허용하지 않는 방향으로
            설계했습니다.
          </p>
        </section>

        <section
          id="proposal-operations"
          class="proposal-sheet"
          aria-labelledby="operations-title"
        >
          <div class="proposal-sheet-meta">
            <span>05 · 리스크와 실행 계획</span>
          </div>
          <h2 id="operations-title">
            새로운 시스템의 효과뿐 아니라<br />기존 서비스에 미치는 영향도
            검증합니다.
          </h2>
          <div class="proposal-risk-list">
            <div v-for="risk in liveRisks" :key="risk.title">
              <div>
                <h3>{{ risk.title }}</h3>
                <p>{{ risk.risk }}</p>
              </div>
              <div>
                <strong>{{ risk.controls }}</strong>
                <p>{{ risk.gate }}</p>
              </div>
            </div>
          </div>
          <h3 class="proposal-subheading">3개월 실행 계획</h3>
          <ol class="proposal-roadmap">
            <li v-for="step in roadmap" :key="step.month">
              <span>{{ Number(step.month) }}개월 차</span>
              <h3>{{ step.title }}</h3>
              <p>{{ step.desc }}</p>
              <strong>{{ step.metric }}</strong>
            </li>
          </ol>
        </section>

        <section
          id="proposal-metrics"
          class="proposal-sheet"
          aria-labelledby="metrics-title"
        >
          <div class="proposal-sheet-meta">
            <span>06 · 기대 지표와 검증</span>
          </div>
          <h2 id="metrics-title">
            잔존율과 결제 전환을 높이되,<br />기존 매출이 유지되는지 함께
            확인합니다.
          </h2>
          <div
            class="proposal-table-scroll"
            role="region"
            aria-label="핵심 성과 지표 목표"
            tabindex="0"
          >
            <table class="proposal-table proposal-kpi-table">
              <caption>
                경기 지표는 영상 표본 집계, 잔존율·매출 목표는 설계 가정입니다.
              </caption>
              <thead>
                <tr>
                  <th scope="col">핵심 지표</th>
                  <th scope="col">기준</th>
                  <th scope="col">목표</th>
                  <th scope="col">기대 효과</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="kpi in proposalKpis" :key="kpi.name">
                  <th scope="row">{{ kpi.name }}</th>
                  <td>{{ kpi.before }}</td>
                  <td>
                    <strong>{{ kpi.target }}</strong>
                  </td>
                  <td>{{ kpi.reason }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="proposal-two-col proposal-mini-panels">
            <div>
              <h3>A/B 테스트</h3>
              <p>
                복귀 유저를 기존 경험과 시즌 모드 진입 경험으로 나누고, 결제
                이력과 복귀 시점의 차이를 고려해 비교합니다. 초반 파산과 직접
                조작 시간도 함께 측정하고, D7·D30 잔존율로 이어지는지
                확인합니다.
              </p>
            </div>
            <div>
              <h3>확대 여부 판단</h3>
              <p>
                경기 시간이 길어졌다는 이유만으로 개선으로 판단하지 않습니다.
                일반 모드 ARPPU가 기존의 95% 미만이면 확대를 보류합니다. 결제자
                수와 전체 매출, 거래소 시세와 재화 잔고도 함께 살펴봅니다.
              </p>
            </div>
          </div>
          <p class="proposal-note">
            소각률은 신규 발행 토큰 대비 영구 소각 비율입니다. 유저 간 거래액은
            소각량에서 제외합니다.
          </p>
        </section>

        <section
          id="proposal-data"
          class="proposal-sheet"
          aria-labelledby="data-title"
        >
          <div class="proposal-sheet-meta">
            <span>07 · 데이터 기반 운영</span>
          </div>
          <h2 id="data-title">
            플레이와 거래 데이터를<br />다음 시즌의 운영에 반영합니다.
          </h2>
          <ol class="proposal-flow data-flow">
            <li>
              <h3>데이터 수집</h3>
              <p>턴·발동·승패 기록<br />조작·연출 시간과 거래 기록</p>
            </li>
            <li>
              <h3>분석 · 모델링</h3>
              <p>등급별 승률과 종료 턴<br />이탈 위험과 이상 거래</p>
            </li>
            <li>
              <h3>운영 반영</h3>
              <p>다음 시즌 확률 조정<br />복귀 지원과 거래 검토</p>
            </li>
          </ol>
          <div class="proposal-triad proposal-data-cards">
            <div>
              <h3>밸런스 조정</h3>
              <p>
                등급별 승률과 종료 턴, 직접 조작 시간과 연출 대기를 함께
                분석합니다. 결과는 다음 시즌의 복리 계수 조정에 반영합니다.
              </p>
            </div>
            <div>
              <h3>이탈 예측</h3>
              <p>
                연속 패배와 접속 간격으로 이탈 위험을 추정하고, 도움말과 복귀
                지원이 실제 재접속으로 이어지는지 실험합니다.
              </p>
            </div>
            <div>
              <h3>이상 거래 탐지</h3>
              <p>
                반복 거래와 가격 이탈을 분류 모델로 파악해 운영팀의 검토 대상을
                줄입니다. 최종 제재는 검토를 거쳐 결정합니다.
              </p>
            </div>
          </div>
          <p class="proposal-lead proposal-closing">
            AI 서비스를 개발하며 지표를 설정하고 결과를 비교해 개선 방향을
            판단했습니다. 게임 사업에서도 같은 방식으로 가설을 검증하고, 개발
            비용과 유저 경험을 함께 고려해 우선순위를 정하고자 합니다.
          </p>
          <div class="proposal-related">
            <div><h3>관련 프로젝트</h3></div>
            <div>
              <RouterLink to="/projects/dongne">자연어 검색 ↗</RouterLink
              ><RouterLink to="/projects/nonhee">손글씨 인식 ↗</RouterLink
              ><RouterLink to="/projects/evidence">정보 구조화 ↗</RouterLink
              ><RouterLink to="/projects/vessel">선박 식별 ↗</RouterLink>
            </div>
          </div>
          <div class="proposal-end">
            <RouterLink to="/">전체 포트폴리오로 돌아가기 →</RouterLink>
          </div>
        </section>
      </article>
    </div>
  </div>
</template>
