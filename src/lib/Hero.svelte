<script lang="ts">
  import { route } from "@mateothegreat/svelte5-router";
  import profile from "../content/profile.json";
</script>

<section class="hero">
  <div class="hero-content">
    <img class="photo" src={profile.photo} alt="Maher Souey" />

    <div class="text-content">
      <h1>{profile.title}</h1>
      <p>{profile.intro}</p>
      <div class="buttons">
        <a href="/portfolio" use:route class="primary">Portfolio Hub</a>
        <a href={`mailto:${profile.email}`} class="secondary">Contact Me</a>
      </div>
    </div>
  </div>
</section>

<style>
.hero {
  min-height: 100vh;
  min-height: 100dvh;
  width: 100%;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #0f172a, #1e293b);
  color: #fff;
  margin: 0;
  padding: 1.5rem;
}

.hero-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(1.5rem, 5vw, 4rem);
  width: 100%;
  max-width: 1200px;
}

.photo {
  width: clamp(180px, 28vw, 360px);
  height: auto;
  aspect-ratio: 1;
  flex-shrink: 0;
  object-fit: cover;
  object-position: top;
  border-radius: 50%;
  border: 3px solid #38bdf8;
}

.text-content {
  max-width: 600px;
  animation: fadeIn 1.5s ease forwards;
  opacity: 0;
}

@keyframes fadeIn {
  to { opacity: 1; }
}

.text-content h1 {
  font-size: clamp(2rem, 4vw, 3rem);
  line-height: 1.2;
  margin-top: 0;
  margin-bottom: 1rem;
}

.text-content p {
  font-size: clamp(1rem, 1.6vw, 1.2rem);
  line-height: 1.6;
  margin-bottom: 2rem;
  color: #cbd5e1;
}

.buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.primary {
  background-color: #22c55e;
  color: white;
  border: none;
  padding: 0.8rem 1.8rem;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  transition: transform 0.2s;
}

.secondary {
  background-color: #f97316;
  color: white;
  border: none;
  padding: 0.8rem 1.8rem;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  transition: transform 0.2s;
  text-decoration: none;
  display: inline-block;
}

.primary:hover,
.secondary:hover {
  transform: scale(1.05);
}

/* Phones and upright tablets: stack. Landscape phones keep the two columns. */
@media (max-width: 600px), (max-width: 900px) and (orientation: portrait) {
  .hero-content {
    flex-direction: column;
    text-align: center;
  }

  .buttons {
    justify-content: center;
  }
}
</style>
