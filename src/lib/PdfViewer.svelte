<script lang="ts">
  import * as pdfjs from "pdfjs-dist";
  import workerSrc from "pdfjs-dist/build/pdf.worker.min.mjs?url";
  import { onMount } from "svelte";

  pdfjs.GlobalWorkerOptions.workerSrc = workerSrc;

  let { url }: { url: string } = $props();

  let container: HTMLDivElement;
  let status: "loading" | "ready" | "error" = $state("loading");

  onMount(() => {
    let cancelled = false;
    let doc: pdfjs.PDFDocumentProxy | undefined;

    async function render() {
      try {
        doc = await pdfjs.getDocument(url).promise;
        const width = container.clientWidth;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        for (let i = 1; i <= doc.numPages; i++) {
          if (cancelled) return;
          const page = await doc.getPage(i);
          const base = page.getViewport({ scale: 1 });
          const scale = width / base.width;
          const viewport = page.getViewport({ scale: scale * dpr });

          const canvas = document.createElement("canvas");
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          canvas.style.width = `${width}px`;
          canvas.style.height = `${viewport.height / dpr}px`;
          canvas.draggable = false;
          canvas.addEventListener("contextmenu", (e) => e.preventDefault());
          container.appendChild(canvas);

          await page.render({
            canvasContext: canvas.getContext("2d")!,
            viewport,
          }).promise;
          if (i === 1) status = "ready";
        }
        status = "ready";
      } catch {
        if (!cancelled) status = "error";
      }
    }

    render();
    return () => {
      cancelled = true;
      doc?.destroy();
    };
  });
</script>

<div class="viewer">
  {#if status === "loading"}<p class="msg">Loading…</p>{/if}
  {#if status === "error"}<p class="msg">Could not open this file.</p>{/if}
  <div class="pages" bind:this={container}></div>
</div>

<style>
  .viewer {
    width: 100%;
    user-select: none;
    -webkit-user-select: none;
  }
  .pages {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .pages :global(canvas) {
    display: block;
    background: #fff;
    border-radius: 4px;
    box-shadow: 0 0 12px rgba(56, 189, 248, 0.35);
  }
  .msg {
    text-align: center;
    color: #cbd5e1;
  }
  @media print {
    .viewer {
      display: none;
    }
  }
</style>
