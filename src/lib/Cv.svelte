<script lang="ts">
  let selectedFile: File | null = null;
  let fileUrl: string | null = null;

  // Handle file upload
  function handleFileUpload(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target.files && target.files.length > 0) {
      selectedFile = target.files[0];
      fileUrl = URL.createObjectURL(selectedFile);
    }
  }

  // Delete file (only for you, not viewer)
  function deleteFile() {
    selectedFile = null;
    if (fileUrl) {
      URL.revokeObjectURL(fileUrl);
      fileUrl = null;
    }
  }
</script>

<section class="cv-page">
  <h2>Upload and View CV</h2>

  <!-- Upload input -->
  <input type="file" accept="application/pdf" on:change={handleFileUpload} />

  <!-- Show file if uploaded -->
  {#if fileUrl}
    <div class="viewer">
      <iframe src={fileUrl} width="100%" height="600px"></iframe>
      <button class="delete-btn" on:click={deleteFile}>Delete File</button>
    </div>
  {/if}
</section>

<style>
.cv-page {
  padding: 1rem;
  color: #fff;
  background: linear-gradient(135deg, #0f172a, #1e293b);
  min-height: 100vh;
}

h2 {
  font-family: "Poppins", sans-serif;
  color: #22c55e;
  margin-bottom: 1rem;
}

input[type="file"] {
  margin-bottom: 1rem;
}

.viewer {
  margin-top: 1rem;
  border: 2px solid #22c55e;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 0 12px rgba(34, 197, 94, 0.6);
}

.delete-btn {
  margin-top: 0.5rem;
  background: #dc2626;
  color: #fff;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s;
}
.delete-btn:hover {
  background: #b91c1c;
}
</style>
