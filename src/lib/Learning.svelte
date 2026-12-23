<script lang="ts">
  import { faArrowLeft, faFilePdf } from "@fortawesome/free-solid-svg-icons";
  import { FontAwesomeIcon } from "@fortawesome/svelte-fontawesome";
  import { route } from "@mateothegreat/svelte5-router";
  import { notes, type Note } from "./learning";
  import PdfViewer from "./PdfViewer.svelte";

  let selected: Note | null = $state(null);
</script>

<section class="page">
  <div class="back-button">
    {#if selected}
      <button class="back-link" onclick={() => (selected = null)}>
        <FontAwesomeIcon icon={faArrowLeft} /> All notes
      </button>
    {:else}
      <a href="/portfolio" use:route class="back-link">
        <FontAwesomeIcon icon={faArrowLeft} /> Back
      </a>
    {/if}
  </div>

  <div class="intro-cadre">
    <h2 class="intro-title">{selected ? selected.title : "What I learn"}</h2>
  </div>

  {#if selected}
    {#key selected.file}
      <div class="reader"><PdfViewer url={selected.file} /></div>
    {/key}
  {:else if notes.length === 0}
    <p class="empty">Learning notes will appear here soon.</p>
  {:else}
    <div class="grid">
      {#each notes as n}
        <button class="card" onclick={() => (selected = n)}>
          <span class="icon"><FontAwesomeIcon icon={faFilePdf} /></span>
          <span class="text">
            <strong>{n.title}</strong>
            <span>{n.description}</span>
          </span>
        </button>
      {/each}
    </div>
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
    border: none;
    border-radius: 6px;
    color: #fff;
    font: inherit;
    font-weight: 500;
    text-decoration: none;
    cursor: pointer;
    transition: background 0.2s, transform 0.2s;
  }
  .back-link:hover {
    background: #38bdf8;
    transform: scale(1.05);
  }
  .intro-cadre {
    margin: 1rem 0 2rem;
    padding: 0.8rem 1.5rem;
    border: 2px solid #38bdf8;
    border-radius: 12px;
    background: rgba(30, 41, 59, 0.7);
    box-shadow: 0 0 15px rgba(22, 92, 138, 0.6);
    max-width: 90%;
  }
  .intro-title {
    font-size: 1.8rem;
    text-align: center;
    color: #38bdf8;
    margin: 0;
    text-shadow: 0 0 10px #38bdf8, 0 0 20px #38bdf8;
  }
  .empty {
    color: #cbd5e1;
  }
  .grid {
    width: 100%;
    max-width: 1000px;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
    gap: 1rem;
  }
  .card {
    display: flex;
    gap: 1rem;
    align-items: center;
    text-align: left;
    background: rgba(30, 41, 59, 0.8);
    border: 1px solid #334155;
    border-left: 4px solid #38bdf8;
    border-radius: 10px;
    padding: 1rem 1.2rem;
    color: #fff;
    font: inherit;
    cursor: pointer;
    transition: transform 0.2s, border-color 0.2s;
  }
  .card:hover {
    transform: translateY(-3px);
    border-color: #38bdf8;
  }
  .icon {
    font-size: 1.8rem;
    color: #38bdf8;
  }
  .text {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }
  .text span {
    color: #cbd5e1;
    font-size: 0.9rem;
  }
  .reader {
    width: 100%;
    max-width: 900px;
  }

  @media (max-width: 760px) {
    .page {
      padding: 4.5rem 1rem 2rem;
    }
    .intro-cadre {
      margin: 0 0 1.5rem;
    }
    .intro-title {
      font-size: 1.4rem;
    }
  }
</style>
