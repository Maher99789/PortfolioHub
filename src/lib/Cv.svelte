<script lang="ts">
  import { supabase } from "./storage";
  import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
  import { FontAwesomeIcon } from "@fortawesome/svelte-fontawesome";

  const { data: enData } = supabase.storage
    .from("portfolio")
    .getPublicUrl("cv/Maher_Souey_CV_EN.pdf");

  const { data: frData } = supabase.storage
    .from("portfolio")
    .getPublicUrl("cv/Maher_Souey_CV_FR.pdf");

  let cvUrl: string = enData.publicUrl;
  let currentLang: "EN" | "FR" = "EN";

  function switchLanguage(lang: "EN" | "FR") {
    currentLang = lang;
    cvUrl = lang === "EN" ? enData.publicUrl : frData.publicUrl;
  }
</script>

<section class="cv-page">
  <div class="back-button">
    <a href="/portfolio" class="back-link">
      <FontAwesomeIcon icon={faArrowLeft} /> Back
    </a>
  </div>
  <div class="intro-cadre">
    <h2 class="intro-title">Curriculum Vitae</h2>
  </div>
  <div class="lang-toggle">
    <button
      class:selected={currentLang === "EN"}
      on:click={() => switchLanguage("EN")}
    >
      English
    </button>
    <button
      class:selected={currentLang === "FR"}
      on:click={() => switchLanguage("FR")}
    >
      Français
    </button>
  </div>
  <iframe src={cvUrl} title="Curriculum Vitae"></iframe>
</section>

<style>
.cv-page {
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
  padding: 1rem;
  box-sizing: border-box;
  color: #fff;
  background: linear-gradient(135deg, #0f172a, #1e293b);
  position: relative;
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
  margin-top: 1rem;
  align-self: center;
  padding: 0.8rem 1.5rem;
  border: 2px solid #38bdf8;
  border-radius: 12px;
  background: rgba(30, 41, 59, 0.7);
  box-shadow: 0 0 15px rgba(22, 92, 138, 0.6);
}
.intro-title {
  font-family: "Poppins", sans-serif;
  font-size: 2rem;
  text-align: center;
  color: #38bdf8;
  margin: 0;
  text-shadow: 0 0 10px #38bdf8, 0 0 20px #38bdf8;
}

.lang-toggle {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin: 1rem 0;
}
.lang-toggle button {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  background: #1e293b;
  color: #38bdf8;
  font-weight: bold;
  transition: background 0.2s;
}
.lang-toggle button:hover {
  background: #0f172a;
}
.lang-toggle button.selected {
  background: #38bdf8;
  color: #0f172a;
}

iframe {
  flex: 1;
  width: 100%;
  border: 2px solid #38bdf8;
  border-radius: 8px;
  box-shadow: 0 0 12px rgba(56, 189, 248, 0.6);
}
</style>
