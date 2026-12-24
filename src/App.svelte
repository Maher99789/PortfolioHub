<script lang="ts">
  import { Router, type RouteConfig } from "@mateothegreat/svelte5-router";
  import Hero from "./lib/Hero.svelte";
  import PortfolioHub from "./lib/PortfolioHub.svelte";
  import Cv from "./lib/Cv.svelte";
  import Projects from "./lib/Projects.svelte";
  import Learning from "./lib/Learning.svelte";
  import Simulation from "./lib/Simulation.svelte";

  const routes: RouteConfig[] = [
    { path: "/", component: Hero },
    { path: "/portfolio", component: PortfolioHub },
    { path: "/cv", component: Cv },
    { path: "/projects", component: Projects },
    // After "/projects": it matches too, and the router keeps the last match.
    {
      path: /^\/projects\/(?<slug>[^/]+)\/?$/,
      component: async () => import("./lib/ProjectPage.svelte"),
    },
    { path: "/learning", component: Learning },
    { path: "/simulation", component: Simulation },
  ];
</script>

<main>
  <Router {routes} />
</main>

<style>
  main {
    height: 100vh;
    margin: 0;
    padding: 0;
  }
</style>
