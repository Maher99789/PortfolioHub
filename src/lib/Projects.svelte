<script lang="ts">
  import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
  import { FontAwesomeIcon } from "@fortawesome/svelte-fontawesome";
  import { route } from "@mateothegreat/svelte5-router";
  import { projects } from "./projects";
</script>

<section class="page">
  <div class="back-button">
    <a href="/portfolio" use:route class="back-link">
      <FontAwesomeIcon icon={faArrowLeft} /> Back
    </a>
  </div>

  <div class="intro-cadre">
    <h2 class="intro-title">Projects</h2>
  </div>

  <div class="grid">
    {#each projects as p}
      <article class="card">
        {#if p.cover}
          <img src={p.cover} alt="" loading="lazy" />
        {/if}
        <h3>
          <a href={`/projects/${p.slug}`} use:route>{p.title}</a>
        </h3>
        <p>{p.description}</p>
        {#if p.why?.text}
          <p class="why"><b>{p.why.label}.</b> {p.why.text}</p>
        {/if}
        <ul class="tags">
          {#each p.tags ?? [] as t}
            <li>{t}</li>
          {/each}
        </ul>
        <span class="more">View project →</span>
      </article>
    {/each}
  </div>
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
  }
  .intro-title {
    font-size: 2rem;
    text-align: center;
    color: #38bdf8;
    margin: 0;
    text-shadow: 0 0 10px #38bdf8, 0 0 20px #38bdf8;
  }
  .grid {
    width: 100%;
    max-width: 1100px;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
    gap: 1.2rem;
  }
  .card {
    display: flex;
    flex-direction: column;
    background: rgba(30, 41, 59, 0.8);
    border: 1px solid #334155;
    border-top: 3px solid #38bdf8;
    border-radius: 10px;
    padding: 1.2rem;
  }
  .card img {
    width: 100%;
    aspect-ratio: 16 / 9;
    margin-bottom: 1rem;
    object-fit: cover;
    border-radius: 6px;
  }
  .card {
    position: relative;
    transition: transform 0.2s, border-color 0.2s;
  }
  .card:hover {
    transform: translateY(-3px);
    border-color: #38bdf8;
  }
  .card h3 a {
    color: inherit;
  }
  /* The title link covers the whole card. */
  .card h3 a::after {
    content: "";
    position: absolute;
    inset: 0;
  }
  .more {
    align-self: flex-start;
    margin-top: 1rem;
    padding: 0.5rem 1rem;
    border: 1px solid #38bdf8;
    border-radius: 6px;
    color: #38bdf8;
    font-size: 0.9rem;
    font-weight: 600;
  }
  .card:hover .more {
    background: #38bdf8;
    color: #0f172a;
  }
  .card h3 {
    margin: 0 0 0.5rem;
    font-size: 1.1rem;
    color: #fff;
  }
  .card p {
    margin: 0 0 0.7rem;
    color: #cbd5e1;
    font-size: 0.95rem;
    line-height: 1.5;
  }
  .why b {
    color: #38bdf8;
  }
  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    list-style: none;
    margin: auto 0 0;
    padding: 0.4rem 0 0;
  }
  .tags li {
    font-size: 0.78rem;
    background: #0f172a;
    color: #38bdf8;
    border: 1px solid #334155;
    border-radius: 4px;
    padding: 0.15rem 0.55rem;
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
