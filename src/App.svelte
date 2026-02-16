<script lang="ts">
  import { Router, type RouteConfig } from "@mateothegreat/svelte5-router";
  import Hero from "./lib/Hero.svelte";
  import PortfolioHub from "./lib/PortfolioHub.svelte";
  import Cv from "./lib/Cv.svelte";


  // Define routes as an array of objects
  const routes: RouteConfig[] = [
    { path: "/", component: Hero },
    { path: "/portfolio", component: PortfolioHub },
    { path: "/Cv", component: Cv },
  ];
</script>

<main>
  <Router {routes} />
</main>

<style>
  main {
    height: 100vh; /* ensure main fills viewport */
    margin: 0;
    padding: 0;
  }
</style>
