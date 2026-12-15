import { createRouter, createWebHashHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import ProjectView from "../views/ProjectView.vue";
import { projects } from "../data/projects";

const router = createRouter({
  // Hash routes also work when a detail URL is opened directly on GitHub Pages.
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", name: "home", component: HomeView },
    {
      path: "/games/modoo-marble",
      name: "modoo-marble",
      component: () => import("../views/GameProposalView.vue"),
    },
    ...projects.map((project) => ({
      path: `/projects/${project.id}`,
      name: project.id,
      component: ProjectView,
      props: { id: project.id },
    })),
    { path: "/:pathMatch(.*)*", redirect: "/" },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (to.fullPath === from.fullPath) return false;
    return { ...(savedPosition ?? { top: 0 }), behavior: "instant" };
  },
});

router.afterEach((to) => {
  if (to.name === "modoo-marble") {
    document.title = "모두의마블 게임 분석서 · HWIING 포트폴리오";
    return;
  }
  const project = projects.find((item) => item.id === to.name);
  document.title = project
    ? `${project.shortTitle} · HWIING 포트폴리오`
    : "HWIING 포트폴리오 · 게임 사업 & AI·ML";
});

export default router;
