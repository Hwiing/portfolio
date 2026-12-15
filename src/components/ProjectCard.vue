<script setup lang="ts">
import type { Project } from "../data/projects";
defineProps<{ project: Project }>();
const baseUrl = import.meta.env.BASE_URL;
</script>

<template>
  <RouterLink class="project-card" :to="`/projects/${project.id}`"
    ><div class="project-snapshot" :class="`snapshot-${project.id}`">
      <img
        v-if="project.logo"
        :src="`${baseUrl}${project.logo}`"
        :alt="`${project.service} 로고`"
        width="144"
        height="144"
      />
      <span v-else class="service-wordmark">{{ project.service }}</span>
    </div>
    <div class="card-title">
      <h3>{{ project.shortTitle }}</h3>
    </div>
    <p class="card-metric">{{ project.metric }}</p>
  </RouterLink>
</template>
