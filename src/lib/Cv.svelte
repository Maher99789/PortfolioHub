<script lang="ts">
  import { faArrowLeft, faExpand } from "@fortawesome/free-solid-svg-icons";
  import { FontAwesomeIcon } from "@fortawesome/svelte-fontawesome";
  import { route } from "@mateothegreat/svelte5-router";
  import { MediaQuery } from "svelte/reactivity";
  import PdfViewer from "./PdfViewer.svelte";

  // Mobile browsers often cannot show a PDF inside an iframe.
  const mobile = new MediaQuery("(max-width: 760px), (pointer: coarse)");

  // PDFs live in public/cv/ and are served from the site itself.
  const cvFiles = {
    EN: "/cv/Maher_Souey_CV_EN.pdf",
    FR: "/cv/Maher_Souey_CV_FR.pdf",
  };

  let currentLang: "EN" | "FR" = $state("EN");
  const cvUrl = $derived(cvFiles[currentLang]);

  function switchLanguage(lang: "EN" | "FR") {
    currentLang = lang;
  }
</script>

<section class="cv-page">
  <header class="cv-bar">
    <a href="/portfolio" use:route class="bar-link">
      <FontAwesomeIcon icon={faArrowLeft} /> Back
    </a>
    <h2 class="cv-title">Curriculum Vitae</h2>
    <div class="actions">
      <button
        class:selected={currentLang === "EN"}
        onclick={() => switchLanguage("EN")}
      >
        English
      </button>
      <button
        class:selected={currentLang === "FR"}
        onclick={() => switchLanguage("FR")}
      >
        Français
      </button>
      <a href={cvUrl} target="_blank" rel="noopener" class="bar-link">
        <FontAwesomeIcon icon={faExpand} /> Full screen
      </a>
    </div>
  </header>
  {#if mobile.current}
    {#key cvUrl}
      <div class="reader"><PdfViewer url={cvUrl} /></div>
    {/key}
  {:else}
    <iframe src={`${cvUrl}#navpanes=0`} title="Curriculum Vitae"></iframe>
  {/if}
</section>

<style>
.cv-page {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
  padding: 0.5rem;
  box-sizing: border-box;
  color: #fff;
  background: linear-gradient(135deg, #0f172a, #1e293b);
}

/* One compact row, so the CV gets the rest of the screen. */
.cv-bar {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 0.5rem;
}
.cv-title {
  font-family: "Poppins", sans-serif;
  font-size: 1.4rem;
  line-height: 1.2;
  text-align: center;
  color: #38bdf8;
  margin: 0;
  text-shadow: 0 0 10px #38bdf8;
}
.actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
}

.bar-link,
.actions button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0.8rem;
  border: none;
  border-radius: 6px;
  background: #1e293b;
  font-size: 0.95rem;
  line-height: 1.5;
  white-space: nowrap;
  transition: background 0.2s;
}
.bar-link {
  justify-self: start;
  color: #fff;
  text-decoration: none;
  font-weight: 500;
}
.actions button {
  cursor: pointer;
  color: #38bdf8;
  font-weight: bold;
}
.bar-link:hover {
  background: #38bdf8;
  color: #0f172a;
}
.actions button:hover {
  background: #0f172a;
}
.actions button.selected {
  background: #38bdf8;
  color: #0f172a;
}

.reader {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
}

iframe {
  flex: 1;
  min-height: 0;
  width: 100%;
  box-sizing: border-box;
  border: 1px solid #38bdf8;
  border-radius: 8px;
}

@media (max-width: 760px) {
  .cv-bar {
    grid-template-columns: auto 1fr;
  }
  .cv-title {
    font-size: 1.1rem;
    text-align: right;
  }
  .actions {
    grid-column: 1 / -1;
    justify-content: center;
  }
}
</style>
