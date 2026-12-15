<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard.vue";

const route = useRoute();
const query = computed(() =>
  typeof route.query.q === "string" ? route.query.q.trim() : "",
);
const visibleProjects = computed(() =>
  projects.filter((project) =>
    `${project.title} ${project.service} ${project.tags.join(" ")} ${project.summary} ${project.category} ${project.role} ${project.overview}`
      .toLowerCase()
      .includes(query.value.toLowerCase()),
  ),
);
const showGameProposal = computed(
  () =>
    !query.value ||
    "모두의마블 게임 분석서 시즌제 밸런스 리텐션 BM 사업 PM"
      .toLowerCase()
      .includes(query.value.toLowerCase()),
);
</script>

<template>
  <div class="home-page page-width">
    <section
      v-if="showGameProposal"
      class="game-feature-section"
      aria-label="게임 분석서"
    >
      <RouterLink to="/games/modoo-marble" class="game-feature">
        <div>
          <span class="game-eyebrow">GAME BUSINESS PROPOSAL · 01</span>
          <h2>모두의마블 <span>게임 분석서</span></h2>
          <p>
            복귀 유저가 다시 머무는 게임으로.<br />시즌제 밸런스 모드와 제한적
            치장 순환 경제 제안
          </p>
          <span class="game-feature-tags"
            >리텐션 개선 · BM 다각화 · 데이터 기반 운영</span
          >
        </div>
        <span class="game-feature-action"
          >제안서 보기 <span aria-hidden="true">↗</span></span
        >
        <svg
          class="game-feature-dice"
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="17"
            y="17"
            width="86"
            height="86"
            rx="19"
            stroke="currentColor"
            stroke-width="2"
          />
          <g fill="currentColor">
            <circle cx="39" cy="39" r="6" />
            <circle cx="81" cy="39" r="6" />
            <circle cx="60" cy="60" r="6" />
            <circle cx="39" cy="81" r="6" />
            <circle cx="81" cy="81" r="6" />
          </g>
        </svg>
      </RouterLink>
    </section>
    <section class="projects-section" aria-labelledby="projects-title">
      <div class="section-heading">
        <h1 id="projects-title">{{ query ? "검색 결과" : "프로젝트" }}</h1>
      </div>
      <div v-if="query" class="search-context">
        <span>“{{ query }}”</span><RouterLink to="/">검색 초기화</RouterLink>
      </div>
      <div v-if="visibleProjects.length" class="project-grid">
        <ProjectCard
          v-for="project in visibleProjects"
          :key="project.id"
          :project="project"
        />
      </div>
      <div v-else-if="!showGameProposal" class="empty-state">
        <h2>검색 결과가 없습니다</h2>
        <RouterLink to="/" class="button button-outline"
          >전체 프로젝트 보기</RouterLink
        >
      </div>
    </section>
  </div>
</template>
