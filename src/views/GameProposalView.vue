<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue";
import {
  cosmeticCategories,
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
  Math.min(70, 7 * rate ** (turn - 1));
const x = (turn: number) => 54 + ((turn - 1) / 11) * 566;
const y = (value: number) => 240 - (value / 70) * 210;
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
            시즌제 밸런스 모드와 제한적 치장 거래소 도입을 중심으로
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
                초반 발동 확률을 낮춘 시즌 모드를 별도로 운영해, 복귀 유저가 한
                판을 충분히 경험하도록 합니다.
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
                일반 모드와 랭킹전은 유지하고, 신규 모드가 기존 매출에 미치는
                영향을 함께 확인합니다.
              </p>
            </div>
          </div>
          <p class="proposal-note">
            현황은 검증할 가설이며, 수치와 목표는 내부 실측이 아닌 설계
            예시입니다.
          </p>
        </section>

        <section
          id="proposal-diagnosis"
          class="proposal-sheet"
          aria-labelledby="diagnosis-title"
        >
          <div class="proposal-sheet-meta"><span>02 · 문제 정의</span></div>
          <h2 id="diagnosis-title">
            복귀 보상이 실제 플레이와<br />재접속으로 이어지는지 살펴봐야
            합니다.
          </h2>
          <div class="proposal-two-col">
            <div class="proposal-panel">
              <h3>복귀 이후의 이탈 과정</h3>
              <ol class="proposal-funnel">
                <li>복귀 · 무료 보상 수령</li>
                <li>튜토리얼 · 일반 매칭 진입</li>
                <li class="bottleneck">스펙 격차 · 초반 파산 경험</li>
                <li>D1–D3 재접속 감소</li>
              </ol>
              <p>
                최근 6개월 리뷰의 스킬 이해 부담과 초반 파산 언급을 실제 이탈
                로그와 함께 확인하고자 합니다.
              </p>
              <p class="proposal-note">
                리뷰 표본과 이탈 데이터는 추가 수집이 필요합니다.
              </p>
            </div>
            <div class="proposal-problem-stack">
              <div>
                <h3>초반에 결정되는 승패</h3>
                <p>
                  아이템의 연쇄 발동으로 초반에 승패가 결정되면, 복귀 유저는
                  게임을 이해하거나 전략을 시도할 기회를 얻기 어렵습니다. 선공과
                  보유 스펙이 종료 턴에 미치는 영향을 확인해야 합니다.
                </p>
              </div>
              <div>
                <h3>중복 아이템과 과금 피로도</h3>
                <p>
                  메타가 바뀔 때마다 성능 아이템을 새로 뽑아야 한다면 반복
                  결제의 부담이 커질 수 있습니다. 중복 아이템을 다른 가치로
                  전환할 방법도 필요하다고 생각했습니다.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="proposal-balance"
          class="proposal-sheet"
          aria-labelledby="balance-title"
        >
          <div class="proposal-sheet-meta">
            <span>03 · 시즌제 밸런스 모드</span>
          </div>
          <h2 id="balance-title">
            기존 모드를 유지하면서,<br />복귀 유저를 위한 시즌 모드를
            제안합니다.
          </h2>
          <p class="proposal-lead">
            초기 발동 확률은 기존의 1/10로 낮추고, 턴이 지날수록 등급별 계수에
            따라 높아지도록 설계했습니다. 초반 파산을 줄이면서도 상위 등급의
            후반 성능은 유지하고자 합니다.
          </p>
          <div class="proposal-comparison">
            <div>
              <span>일반 모드 · 랭킹전</span
              ><strong>기존 스펙과 보상 유지</strong>
            </div>
            <div>
              <span>별도 시즌 모드 · 4–6주 운영</span
              ><strong>초기 확률 1/10 → 턴별 복리 증가</strong>
            </div>
          </div>
          <div class="proposal-chart-panel">
            <div class="proposal-chart-heading">
              <h3>턴에 따른 발동 확률 시뮬레이션</h3>
              <span>설계 예시 · 기존 상한 70%</span>
            </div>
            <svg
              class="probability-chart"
              viewBox="0 0 660 285"
              role="img"
              aria-labelledby="probability-title probability-desc"
            >
              <title id="probability-title">등급별 복리 확률 성장 곡선</title>
              <desc id="probability-desc">
                1턴 7%에서 시작합니다. 일반 등급은 매 턴 1.15배, 중상위 1.25배,
                최상위 1.35배 증가하며 70%를 넘지 않습니다. 최상위는 9턴,
                중상위는 12턴에 70%에 도달합니다.
              </desc>
              <g v-for="tick in [0, 20, 40, 60, 70]" :key="tick">
                <line
                  x1="54"
                  x2="620"
                  :y1="y(tick)"
                  :y2="y(tick)"
                  stroke="#e6e0d0"
                  :stroke-dasharray="tick === 70 ? '4 4' : undefined"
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
              p(t) = min(70%, 7% × 계수^(t−1)). t는 각 플레이어의 주사위 행동
              횟수. 상대 턴·추가 행동의 집계 규칙은 CBT에서 고정합니다.
            </p>
          </details>
          <p class="proposal-note">
            실제 적용 전에는 초반 종료율과 평균 플레이 시간을 함께 확인해 계수를
            조정합니다.
          </p>
        </section>

        <section
          id="proposal-economy"
          class="proposal-sheet"
          aria-labelledby="economy-title"
        >
          <div class="proposal-sheet-meta">
            <span>04 · 치장 거래소와 재화 회수</span>
          </div>
          <h2 id="economy-title">
            중복 재화를 활용할 방법을 만들고,<br />치장 수집을 새로운 결제
            동기로 연결합니다.
          </h2>
          <ol class="proposal-flow economy-flow">
            <li>
              <h3>재화 획득</h3>
              <p>
                플레이·패스 보상과 구형 중복 조각 분해로 전용 토큰을 얻습니다.
              </p>
            </li>
            <li>
              <h3>치장 거래</h3>
              <p>
                정해진 가격 범위 안에서 치장 아이템을 거래하고, 수수료를
                부과합니다.
              </p>
            </li>
            <li>
              <h3>강화 · 소각</h3>
              <p>
                토큰과 중복 재료를 사용해 외형·연출을 강화하며 재화를
                회수합니다.
              </p>
            </li>
          </ol>
          <div
            class="proposal-table-scroll"
            role="region"
            aria-label="치장 카테고리와 구매 유인"
            tabindex="0"
          >
            <table class="proposal-table">
              <caption class="sr-only">
                치장 아이템과 수집 보상
              </caption>
              <thead>
                <tr>
                  <th scope="col">카테고리</th>
                  <th scope="col">거래 대상</th>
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
            치장 패스와 확정형 패키지로 수익을 확보하되, 전투 성능에 직접 영향을
            주는 혜택은 배제합니다. 거래 토큰의 직접 판매와 현금화는 허용하지
            않는 방향으로 설계했습니다.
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
                <h3>
                  <a
                    v-if="risk.source"
                    :href="risk.source"
                    target="_blank"
                    rel="noopener noreferrer"
                    >{{ risk.title }} ↗</a
                  ><template v-else>{{ risk.title }}</template>
                </h3>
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
                기준치와 목표는 가정이며, 실제 시즌 평균을 기준으로 조정합니다.
              </caption>
              <thead>
                <tr>
                  <th scope="col">핵심 지표</th>
                  <th scope="col">기준 · 가정</th>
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
                이력과 복귀 시점의 차이를 고려해 비교합니다. D7을 우선 확인하고
                D30까지 추적합니다.
              </p>
            </div>
            <div>
              <h3>확대 여부 판단</h3>
              <p>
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
              <p>턴·발동·승패 기록<br />거래 가격·수량·계정 기록</p>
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
                등급별 승률과 종료 턴을 분석해 특정 아이템에 유리한 구조가
                있는지 확인합니다. 결과는 다음 시즌의 복리 계수 조정에
                반영합니다.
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
