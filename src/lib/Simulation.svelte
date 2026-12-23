<script lang="ts">
  import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
  import { FontAwesomeIcon } from "@fortawesome/svelte-fontawesome";
  import { route } from "@mateothegreat/svelte5-router";

  import demos from "../content/simulation.json";

  let current = $state(0);
  const demo = $derived(demos[current]);
</script>

<section class="page">
  <div class="back-button">
    <a href="/portfolio" use:route class="back-link">
      <FontAwesomeIcon icon={faArrowLeft} /> Back
    </a>
  </div>

  <div class="intro-cadre">
    <h2 class="intro-title">UART / SPI / I2C Demonstrations</h2>
  </div>

  <div class="tabs" role="tablist" aria-label="Select a communication protocol">
    {#each demos as d, i}
      <button
        type="button"
        role="tab"
        aria-selected={current === i}
        class:on={current === i}
        onclick={() => (current = i)}
      >
        {d.name}
      </button>
    {/each}
  </div>

  {#if demo}
  <p class="intro">{demo.description}</p>

  <section class="video-section" aria-label={`${demo.name} video demonstration`}>
    <h3>{demo.name} practical demonstration</h3>

    {#key current}
      <video
        class="protocol-video"
        controls
        preload="metadata"
        playsinline
        aria-label={`${demo.name} demonstration video`}
      >
        <source src={demo.video} type="video/mp4" />
        Your browser does not support HTML video.
      </video>
    {/key}
  </section>
  {/if}
</section>

<style>
  .page {
    min-height: 100vh;
    box-sizing: border-box;
    padding: 1rem 1.5rem 3rem;
    color: #fff;
    background: linear-gradient(135deg, #0f172a, #1e293b);
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .back-button {
    position: absolute;
    top: 1rem;
    left: 1rem;
  }

  .back-link {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background: #1e293b;
    padding: 0.6rem 1rem;
    border-radius: 6px;
    color: #fff;
    text-decoration: none;
    font-weight: 500;
  }

  .back-link:hover {
    background: #38bdf8;
  }

  .intro-cadre {
    margin: 1rem 0 1.4rem;
    padding: 0.8rem 1.5rem;
    border: 2px solid #38bdf8;
    border-radius: 12px;
    background: rgba(30, 41, 59, 0.7);
  }

  .intro-title {
    margin: 0;
    color: #38bdf8;
    font-size: 1.8rem;
    text-align: center;
  }

  .tabs {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
    justify-content: center;
  }

  .tabs button {
    padding: 0.6rem 1.2rem;
    border: 1px solid #334155;
    border-radius: 6px;
    background: #1e293b;
    color: #38bdf8;
    font: inherit;
    font-weight: 600;
    cursor: pointer;
  }

  .tabs button.on {
    border-color: #38bdf8;
    background: #38bdf8;
    color: #0f172a;
  }

  .intro {
    max-width: 700px;
    margin: 1rem 0;
    color: #cbd5e1;
    text-align: center;
  }

  .video-section {
    width: 100%;
    max-width: 900px;
    margin-top: 1rem;
  }

  .video-section h3 {
    margin: 0 0 1rem;
    color: #38bdf8;
    text-align: center;
  }

  .protocol-video {
    display: block;
    width: 100%;
    max-height: min(600px, 80vh);
    border: 1px solid #334155;
    border-radius: 12px;
    background: #020617;
  }

  @media (max-width: 760px) {
    .page {
      padding: 4.5rem 1rem 2rem;
    }

    .intro-title {
      font-size: 1.35rem;
    }
  }
</style>