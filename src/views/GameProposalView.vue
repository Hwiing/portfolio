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
      <RouterLink to="/">← 전체 포트폴리오</RouterLink
      ><span>GAME BUSINESS · 7 PAGES · 약 3분</span>
    </div>
    <div class="proposal-layout">
      <aside class="proposal-index" aria-label="분석서 목차">
        <span class="proposal-index-label">CONTENTS</span>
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
        <p>문제 정의 → 사업적 해법<br />→ 리스크 방어 → 기대 지표</p>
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
            <span>01 / EXECUTIVE SUMMARY</span><span>김강휘 · HWIING</span>
          </div>
          <p class="proposal-overline">모두의마블 · 게임 사업 개선 제안</p>
          <h1 id="proposal-title">
            다시 돌아온 유저가,<br /><em>다시 머무는 게임으로.</em>
          </h1>
          <h2 class="proposal-formal-title">
            〈모두의마블〉 복귀 유저 잔존율 개선 및 BM 다각화를 위한<br />‘시즌제
            밸런스 모드’와 ‘제한적 치장 순환 경제’ 도입 제안
          </h2>
          <p class="proposal-lead">
            기존 성능 자산은 보존하고, 초반에는 플레이할 기회를, 후반에는 성장의
            가치를 제공합니다.
          </p>
          <div class="proposal-triad">
            <div>
              <span>01 · RETENTION</span>
              <h3>복귀의 문턱을 낮추다</h3>
              <p>
                별도 시즌 모드로 초반 파산을 완화하고 전략·역전 경험을
                회복합니다.
              </p>
            </div>
            <div>
              <span>02 · MONETIZATION</span>
              <h3>결제할 이유를 넓히다</h3>
              <p>
                성능 뽑기 외에 치장·수집·패스 중심의 새로운 구매 동기를
                만듭니다.
              </p>
            </div>
            <div>
              <span>03 · LIVE OPERATIONS</span>
              <h3>기존 매출을 지키다</h3>
              <p>
                일반·랭킹전과 분리하고, 거래 통제·소각·단계별 검증으로
                확장합니다.
              </p>
            </div>
          </div>
          <div class="proposal-thesis">
            <strong>핵심 목표</strong>
            <p>
              복귀 유저의 초기 이탈 감소 + 무·소과금 유저의 결제 전환 확대 +
              기존 모드 매출 방어
            </p>
          </div>
          <p class="proposal-note">
            개인 기획 제안입니다. 내부 서비스 데이터에 접근하지 않았으며, 현황
            진단은 검증 가설, 수치·계수·KPI는 설계 예시 및 목표 가정입니다.
          </p>
        </section>

        <section
          id="proposal-diagnosis"
          class="proposal-sheet"
          aria-labelledby="diagnosis-title"
        >
          <div class="proposal-sheet-meta">
            <span>02 / AS-IS</span><span>현황 진단 · 문제 정의</span>
          </div>
          <h2 id="diagnosis-title">
            복귀 첫 3일,<br />‘끝까지 플레이할 경험’이 먼저입니다.
          </h2>
          <p class="proposal-lead">
            파워 인플레와 시스템 복잡도가 초반 무력감으로 이어진다는 가설에서
            출발합니다.
          </p>
          <div class="proposal-two-col">
            <div class="proposal-panel">
              <h3>리뷰로 확인할 두 가지 신호</h3>
              <div class="review-keywords">
                <span>복잡한 스킬 설명</span><span>첫 턴 파산 · 원턴킬</span>
              </div>
              <p>
                최근 6개월 앱마켓 저평점 리뷰·커뮤니티에서 복귀 여부, 스킬 이해
                부담, 초반 파산 언급을 분류합니다.
              </p>
              <div class="proposal-evidence-status">
                <strong>리뷰 표본·키워드 빈도: 미수집</strong>
                <p>
                  원문 링크·작성일·중복 제거 기준과 함께 빈도 및 전체 표본 수를
                  수집한 뒤 가설을 검증합니다.
                </p>
              </div>
              <h4>초기 이탈 퍼널 · 검증할 경로</h4>
              <ol class="proposal-funnel">
                <li>복귀 · 무료 보상 수령</li>
                <li>튜토리얼 · 일반 매칭 진입</li>
                <li class="bottleneck">스펙 격차 · 초반 파산 체감</li>
                <li>D1–D3 재접속 감소 가설</li>
              </ol>
            </div>
            <div class="proposal-problem-stack">
              <div>
                <span class="proposal-number">01</span>
                <h3>초반 승패 고착화</h3>
                <p>
                  높은 발동 확률과 연쇄 효과는 초반 1–2턴에 승패를 결정할 수
                  있습니다. 주사위·땅 운영보다 선공과 보유 스펙의 영향이
                  커지는지 확인합니다.
                </p>
                <small
                  >70–80% 발동 확률은 분석 시나리오 가정. 실제 아이템별 수치
                  확인 필요.</small
                >
              </div>
              <div>
                <span class="proposal-number">02</span>
                <h3>폐쇄형 경제 · 과금 피로도</h3>
                <p>
                  중복 아이템의 활용처와 가치 전환 창구가 부족하면, 무·소과금
                  유저의 박탈감과 반복 성능 뽑기의 피로가 누적될 수 있습니다.
                </p>
                <small
                  >중복 보유량·분해율·결제 중단 사유를 코호트별로 검증.</small
                >
              </div>
            </div>
          </div>
          <div class="proposal-thesis">
            <strong>사업적 병목</strong>
            <p>
              복귀 보상을 받아도 ‘한 판을 즐기는 경험’으로 연결되지 않으면,
              재방문과 결제 전환의 기반이 약해집니다.
            </p>
          </div>
        </section>

        <section
          id="proposal-balance"
          class="proposal-sheet"
          aria-labelledby="balance-title"
        >
          <div class="proposal-sheet-meta">
            <span>03 / SOLUTION 01</span
            ><span>시즌제 복리 확률 밸런스 모드</span>
          </div>
          <h2 id="balance-title">
            초반의 기회는 넓히고,<br />후반의 성장 가치는 지킵니다.
          </h2>
          <p class="proposal-lead">
            기존 모드는 보존하고, 4–6주 단위 별도 시즌 모드에서 확률 스케일링을
            실험합니다.
          </p>
          <div class="proposal-comparison">
            <div>
              <span>일반 · 랭킹전</span><strong>보유 스펙·보상 유지</strong>
              <p>기존 자산 가치와 핵심 과금 유저의 플레이 동기 보존</p>
            </div>
            <div>
              <span>시즌제 밸런스 모드</span
              ><strong>초기 확률 1/10 → 등급별 복리 성장</strong>
              <p>복귀 안착 창구. 상위 등급은 중·후반에 기존 성능 도달</p>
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
            목표는 5–7턴 이상 플레이할 기회의 확대입니다. 확률 완화만으로 최소
            턴을 보장하지 않으며, 연쇄 효과·선공 우위·매치 길이와 1–2턴 종료율을
            함께 검증합니다.
          </p>
        </section>

        <section
          id="proposal-economy"
          class="proposal-sheet"
          aria-labelledby="economy-title"
        >
          <div class="proposal-sheet-meta">
            <span>04 / SOLUTION 02</span
            ><span>제한적 치장 거래소 · 강화 싱크</span>
          </div>
          <h2 id="economy-title">
            중복은 새로운 가치로,<br />소비는 다시 수집의 동기로.
          </h2>
          <p class="proposal-lead">
            치장·수집을 중심으로 결제 동기를 넓히고, 거래 수수료와 강화 비용으로
            재화를 회수합니다.
          </p>
          <ol class="proposal-flow economy-flow">
            <li>
              <span>01 · SUPPLY</span>
              <h3>획득 · 전환</h3>
              <p>플레이·패스 보상, 허용된 구형 중복 조각 분해 → 전용 토큰</p>
            </li>
            <li>
              <span>02 · CIRCULATION</span>
              <h3>제한적 거래</h3>
              <p>치장 품목만 익명 매칭.<br />시스템 가격 범위·수수료 적용</p>
            </li>
            <li>
              <span>03 · SINK</span>
              <h3>강화 · 소각</h3>
              <p>토큰·중복 치장 재료 소모 → 연출·외형 업그레이드</p>
            </li>
          </ol>
          <div
            class="proposal-table-scroll"
            role="region"
            aria-label="치장 카테고리와 구매 유인"
            tabindex="0"
          >
            <table class="proposal-table">
              <caption>
                승패에 직접 영향을 주지 않는 수집 보상안
              </caption>
              <thead>
                <tr>
                  <th scope="col">카테고리</th>
                  <th scope="col">거래 대상</th>
                  <th scope="col">강화 싱크</th>
                  <th scope="col">도감 달성 혜택</th>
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
          <div class="proposal-two-col proposal-mini-panels">
            <div>
              <h3>구매 동기</h3>
              <p>
                치장 시즌 패스·확정형 치장 패키지 → 외형의 차별화, 도감 완성과
                명예 보상으로 연결합니다.
              </p>
            </div>
            <div>
              <h3>거래 재화의 경계</h3>
              <p>
                토큰 직접 판매·현금화·다이아 직접 거래는 제외합니다. 조각은 분해
                전환만 허용하고, 성능 아이템의 직접 거래는 초기 범위에서
                제외합니다.
              </p>
            </div>
          </div>
          <p class="proposal-note">
            패스 보상·조각 전환의 간접 유료성은 사전 검토 대상입니다. 경험치
            보너스는 전투 성능과 분리하고, 골드 보너스는 성능 경제에 미치는 영향
            확인 전까지 보류합니다.
          </p>
        </section>

        <section
          id="proposal-operations"
          class="proposal-sheet"
          aria-labelledby="operations-title"
        >
          <div class="proposal-sheet-meta">
            <span>05 / RISK &amp; OPERATIONS</span
            ><span>라이브 리스크 · 3개월 로드맵</span>
          </div>
          <h2 id="operations-title">작게 열고, 검증한 뒤 넓힙니다.</h2>
          <p class="proposal-lead">
            작업장·심의·기존 유저 반발을 출시 조건에 포함하고, 단계별 지표를
            통과할 때만 확대합니다.
          </p>
          <div class="proposal-risk-list">
            <div v-for="(risk, index) in liveRisks" :key="risk.title">
              <div>
                <span class="proposal-number">0{{ index + 1 }}</span>
                <h3>{{ risk.title }}</h3>
                <p>{{ risk.risk }}</p>
              </div>
              <div>
                <strong>{{ risk.controls }}</strong>
                <p>{{ risk.gate }}</p>
              </div>
            </div>
          </div>
          <h3 class="proposal-subheading">
            3개월 실행 로드맵 <span>개발·심의 일정에 따라 조정하는 가설</span>
          </h3>
          <ol class="proposal-roadmap">
            <li v-for="step in roadmap" :key="step.month">
              <span>MONTH {{ step.month }}</span>
              <h3>{{ step.title }}</h3>
              <p>{{ step.desc }}</p>
              <strong>{{ step.metric }}</strong
              ><small>다음 단계 조건 · {{ step.gate }}</small>
            </li>
          </ol>
          <p class="proposal-note">
            전용 토큰을 쓰는 것만으로 등급분류·사행성 리스크가 해소되지는
            않습니다. 이용·영업 형태와 환전 가능성을 포함한 종합 검토가
            필요합니다.
            <a
              href="https://www.law.go.kr/LSW/schlPubRulInfoP.do?chrClsCd=&amp;schlPubRulSeq=2200000127949"
              target="_blank"
              rel="noopener noreferrer"
              >검토 참고: 게임물관리위원회 등급분류규정 ↗</a
            >
          </p>
        </section>

        <section
          id="proposal-metrics"
          class="proposal-sheet"
          aria-labelledby="metrics-title"
        >
          <div class="proposal-sheet-meta">
            <span>06 / EXPECTED KPIs</span><span>기대 지표 · 실험 설계</span>
          </div>
          <h2 id="metrics-title">
            잔존율은 높이고,<br />기존 매출의 하락은 제한합니다.
          </h2>
          <p class="proposal-lead">
            다음 수치는 실측·확정 벤치마크가 아닌 초기 목표 가정입니다. 실제
            시즌 평균 대비 개선폭으로 검증합니다.
          </p>
          <div
            class="proposal-table-scroll"
            role="region"
            aria-label="핵심 성과 지표 목표"
            tabindex="0"
          >
            <table class="proposal-table proposal-kpi-table">
              <caption>
                KPI 목표 범위 · 모든 기준치와 목표는 가정
              </caption>
              <thead>
                <tr>
                  <th scope="col">구분 · KPI</th>
                  <th scope="col">AS-IS · 가정</th>
                  <th scope="col">TO-BE · 목표</th>
                  <th scope="col">개선 가설</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="kpi in proposalKpis" :key="kpi.name">
                  <th scope="row">
                    <small>{{ kpi.group }}</small
                    >{{ kpi.name }}
                  </th>
                  <td>{{ kpi.before }}</td>
                  <td>
                    <strong>{{ kpi.target }}</strong
                    ><small>{{ kpi.effect }}</small>
                  </td>
                  <td>{{ kpi.reason }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="proposal-two-col proposal-mini-panels">
            <div>
              <h3>A/B 검증</h3>
              <p>
                예: 30일 이상 미접속 복귀자를 계정 단위 무작위 배정. A는 기존
                경험, B는 시즌 모드 진입 경험을 제공합니다. 결제 이력·복귀
                시점별로 층화합니다.
              </p>
              <p>
                D7을 1차 지표로 사전 등록하고, D30 관측이 끝날 때까지
                추적합니다. 표본 수·최소 탐지 효과·실험 기간은 실측 기준선으로
                산정합니다.
              </p>
            </div>
            <div>
              <h3>확대 · 중단 기준</h3>
              <p>
                잔존율 개선의 불확실성 구간과 기존 모드 매출을 함께 판단합니다.
                일반 모드 ARPPU가 기준의 95% 미만이면 확대를 보류하고 원인을
                확인합니다.
              </p>
              <p>
                ARPPU 외에도 결제자 수·전체 매출·매칭 대기시간을 확인합니다.
                거래소는 매칭군 간 오염을 막도록 별도 시장 단위로 검증합니다.
              </p>
            </div>
          </div>
          <p class="proposal-note">
            D7·D30 = 복귀 코호트 중 해당 일자 재접속 비율. PUR = 동일 기간 결제
            이용자 / 활성 이용자. ARPPU = 일반 모드 귀속 매출 / 해당 결제
            이용자(귀속 기준 사전 정의). 소각률 = 동일 기간 영구 소각 토큰 /
            신규 발행 토큰. 유저 간 이전액은 소각에서 제외하며, 75–85%여도 공급
            초과가 남으므로 잔고·가격·거래량을 함께 봅니다.
          </p>
        </section>

        <section
          id="proposal-data"
          class="proposal-sheet"
          aria-labelledby="data-title"
        >
          <div class="proposal-sheet-meta">
            <span>07 / APPENDIX</span
            ><span>AI·ML 역량 → 게임 사업 PM 실행력</span>
          </div>
          <h2 id="data-title">
            유저의 한 턴을,<br />다음 시즌의 의사결정으로 연결합니다.
          </h2>
          <p class="proposal-lead">
            기획 가설을 로그로 검증하고, 이상 징후를 운영 액션으로 연결하는
            데이터 기반 운영을 제안합니다.
          </p>
          <ol class="proposal-flow data-flow">
            <li>
              <span>INPUT</span>
              <h3>플레이 · 거래 로그</h3>
              <p>턴·등급·발동·승패<br />거래가·수량·상대·시각</p>
            </li>
            <li>
              <span>ANALYSIS</span>
              <h3>집계 · 모델링</h3>
              <p>등급별 승률·종료 턴<br />이탈 위험·이상 거래 점수</p>
            </li>
            <li>
              <span>ACTION</span>
              <h3>운영 · 검증</h3>
              <p>다음 시즌 계수 보정<br />운영 검토 큐·효과 추적</p>
            </li>
          </ol>
          <div class="proposal-triad proposal-data-cards">
            <div>
              <span>BALANCE</span>
              <h3>턴 로그 기반 밸런스</h3>
              <p>
                아이템별 승률·선공 효과·평균 및 중앙 종료 턴을 집계합니다. 특정
                등급의 과도한 성능은 다음 시즌 계수 조정으로 반영합니다.
              </p>
              <small
                >진행 중인 시즌의 확률은 임의 변경하지 않고 변경 규칙을 사전
                공지.</small
              >
            </div>
            <div>
              <span>RETENTION</span>
              <h3>복귀 유저 이탈 예측</h3>
              <p>
                초기 세션 길이·연속 패배·접속 간격으로 이탈 위험을 추정합니다.
                도움말·비경쟁 콘텐츠 안내의 효과는 홀드아웃으로 검증합니다.
              </p>
              <small
                >미래 정보 누수를 막고, 위험도는 개인별 승률 조작에 사용하지
                않음.</small
              >
            </div>
            <div>
              <span>TRUST &amp; SAFETY</span>
              <h3>거래소 이상 탐지</h3>
              <p>
                반복 거래·가격 이탈·계정 간 거래 집중 패턴을 규칙·분류 모델로
                탐지해 운영팀 검토 큐로 보냅니다.
              </p>
              <small
                >오탐률·검토 적중률·처리 시간을 관리. 모델 점수만으로 자동
                제재하지 않음.</small
              >
            </div>
          </div>
          <div class="proposal-thesis">
            <strong>지원자의 기여</strong>
            <p>
              문제 정의 → 데이터 구조화 → 실험 설계 → 지표 해석 → 운영
              의사결정까지 연결하는 게임 사업 PM
            </p>
          </div>
          <div class="proposal-related">
            <div>
              <span>RELATED WORK</span>
              <h3>데이터와 모델을 실제 서비스로 연결한 경험</h3>
            </div>
            <div>
              <RouterLink to="/projects/dongne">자연어 검색 ↗</RouterLink
              ><RouterLink to="/projects/nonhee">손글씨 인식 ↗</RouterLink
              ><RouterLink to="/projects/evidence">정보 구조화 ↗</RouterLink
              ><RouterLink to="/projects/vessel">선박 식별 ↗</RouterLink>
            </div>
          </div>
          <div class="proposal-end">
            <span>김강휘 · HWIING</span
            ><RouterLink to="/">전체 포트폴리오로 돌아가기 →</RouterLink>
          </div>
        </section>
      </article>
    </div>
  </div>
</template>
