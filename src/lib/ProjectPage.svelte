<script lang="ts">
  import {
    faArrowLeft,
    faArrowUpRightFromSquare,
    faChevronLeft,
    faChevronRight,
    faExpand,
    faXmark,
  } from "@fortawesome/free-solid-svg-icons";
  import { FontAwesomeIcon } from "@fortawesome/svelte-fontawesome";
  import { route as link, type RouteResult } from "@mateothegreat/svelte5-router";
  import DOMPurify from "dompurify";
  import { marked } from "marked";
  import PdfViewer from "./PdfViewer.svelte";
  import { projects } from "./projects";

  let { route }: { route: RouteResult } = $props();

  // The router turns numeric parameters into numbers.
  const slug = $derived(
    String((route.result.path.params as Record<string, unknown>)?.slug),
  );
  const project = $derived(projects.find((p) => p.slug === slug));
  const details = $derived(
    DOMPurify.sanitize(marked.parse(project?.details ?? "", { async: false })),
  );
  const gallery = $derived(project?.gallery ?? []);

  let dialog: HTMLDialogElement | undefined = $state();
  let current = $state(0);

  function open(i: number) {
    current = i;
    dialog?.showModal();
  }
  function move(step: number) {
    current = (current + step + gallery.length) % gallery.length;
  }
  function onkeydown(e: KeyboardEvent) {
    if (e.key === "ArrowLeft") move(-1);
    if (e.key === "ArrowRight") move(1);
  }
</script>

<section class="page">
  <a href="/projects" use:link class="back-link">
    <FontAwesomeIcon icon={faArrowLeft} /> Projects
  </a>

  {#if project}
    <article>
      <h1>{project.title}</h1>
      <p class="lead">{project.description}</p>
      {#if project.tags?.length}
        <ul class="tags">
          {#each project.tags as t}<li>{t}</li>{/each}
        </ul>
      {/if}

      {#if project.cover}
        <img class="cover" src={project.cover} alt={project.title} />
      {/if}

      {#if project.why?.text}
        <p class="why"><b>{project.why.label}.</b> {project.why.text}</p>
      {/if}

      {#if details}
        <!-- Sanitized above -->
        <div class="details">{@html details}</div>
      {/if}

      {#if gallery.length}
        <h2>Gallery</h2>
        <div class="gallery">
          {#each gallery as src, i}
            <button onclick={() => open(i)} aria-label={`Open image ${i + 1}`}>
              <img {src} alt={`${project.title} – ${i + 1}`} loading="lazy" />
            </button>
          {/each}
        </div>
      {/if}

      {#if project.links?.length}
        <h2>Links</h2>
        <div class="links">
          {#each project.links as l}
            <a href={l.url} target="_blank" rel="noopener">
              {l.label} <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
            </a>
          {/each}
        </div>
      {/if}

      {#if project.pdf}
        <a class="pdf-link" href={project.pdf} target="_blank" rel="noopener">
          <FontAwesomeIcon icon={faExpand} /> Full screen
        </a>
        {#key project.pdf}
          <div class="pdf"><PdfViewer url={project.pdf} /></div>
        {/key}
      {/if}
    </article>

    <dialog bind:this={dialog} {onkeydown} aria-label="Gallery">
      {#if gallery.length}
        <img src={gallery[current]} alt={`${project.title} – ${current + 1}`} />
        {#if gallery.length > 1}
          <button class="prev" onclick={() => move(-1)} aria-label="Previous image">
            <FontAwesomeIcon icon={faChevronLeft} />
          </button>
          <button class="next" onclick={() => move(1)} aria-label="Next image">
            <FontAwesomeIcon icon={faChevronRight} />
          </button>
        {/if}
      {/if}
      <button class="close" onclick={() => dialog?.close()} aria-label="Close">
        <FontAwesomeIcon icon={faXmark} />
      </button>
    </dialog>
  {:else}
    <article><h1>Project not found</h1></article>
  {/if}
</section>

<style>
  .page {
    min-height: 100vh;
    box-sizing: border-box;
    padding: 1rem 1rem 3rem;
    color: #fff;
    background: linear-gradient(135deg, #0f172a, #1e293b);
  }
  .back-link {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: #1e293b;
    padding: 0.6rem 1rem;
    border-radius: 6px;
    color: #fff;
    text-decoration: none;
    transition: background 0.2s;
  }
  .back-link:hover {
    background: #38bdf8;
    color: #0f172a;
  }

  article {
    max-width: 820px;
    margin: 1.5rem auto 0;
    overflow-wrap: break-word;
  }
  h1 {
    margin: 0 0 0.5rem;
    font-size: clamp(1.7rem, 4vw, 2.4rem);
    line-height: 1.2;
  }
  h2,
  .details :global(:is(h1, h2, h3, h4)) {
    margin: 2rem 0 0.75rem;
    font-size: 1.3rem;
    line-height: 1.3;
    color: #38bdf8;
  }
  .details :global(:is(h3, h4)) {
    font-size: 1.1rem;
  }
  .lead,
  .why,
  .details {
    color: #cbd5e1;
    line-height: 1.7;
  }
  .lead {
    margin: 0 0 1rem;
    font-size: 1.1rem;
  }
  .why b,
  .details :global(a) {
    color: #38bdf8;
  }
  .details :global(img) {
    max-width: 100%;
    height: auto;
    border-radius: 8px;
  }
  .details :global(pre) {
    overflow-x: auto;
    padding: 1rem;
    border-radius: 8px;
    background: #0f172a;
  }

  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .tags li {
    font-size: 0.85rem;
    background: #0f172a;
    color: #38bdf8;
    border: 1px solid #334155;
    border-radius: 4px;
    padding: 0.15rem 0.55rem;
  }
  .pdf-link {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    width: fit-content;
    margin: 1.5rem 0 0.5rem auto;
    color: #38bdf8;
  }
  .pdf {
    max-height: 80vh;
    overflow-y: auto;
    padding: 0.75rem;
    border: 1px solid #334155;
    border-radius: 10px;
    background: #0f172a;
  }
  .cover {
    display: block;
    width: 100%;
    max-height: 460px;
    margin: 1.5rem 0;
    object-fit: contain;
    border: 1px solid #334155;
    border-radius: 10px;
    background: #0f172a;
    box-sizing: border-box;
  }

  .gallery {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 200px), 1fr));
    gap: 0.75rem;
  }
  .gallery button {
    padding: 0;
    border: 1px solid #334155;
    border-radius: 8px;
    overflow: hidden;
    background: #0f172a;
    cursor: zoom-in;
  }
  .gallery button:hover {
    border-color: #38bdf8;
  }
  .gallery img {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
  }

  .links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
  }
  .links a {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    border: 1px solid #38bdf8;
    border-radius: 6px;
    color: #38bdf8;
  }
  .links a:hover {
    background: #38bdf8;
    color: #0f172a;
  }

  dialog {
    width: 100vw;
    height: 100dvh;
    max-width: none;
    max-height: none;
    margin: 0;
    padding: 0;
    border: none;
    background: rgba(2, 6, 23, 0.95);
  }
  dialog img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
  dialog button {
    position: absolute;
    width: 2.75rem;
    height: 2.75rem;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: #1e293b;
    color: #fff;
  }
  dialog button:hover {
    background: #38bdf8;
    color: #0f172a;
  }
  .close {
    top: 1rem;
    right: 1rem;
  }
  .prev,
  .next {
    top: calc(50% - 1.375rem);
  }
  .prev {
    left: 1rem;
  }
  .next {
    right: 1rem;
  }
</style>
