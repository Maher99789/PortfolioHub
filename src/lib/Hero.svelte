<script lang="ts">
  import { DotLottieSvelte } from "@lottiefiles/dotlottie-svelte";
  const robotAnimation = "/CuteRobot.lottie"; // must be in public/
</script>

<section class="hero">
  <div class="hero-content">
    <div class="robot-wrapper">
      <!-- Wrap the player in a div for styling -->
      <div class="w-full h-full">
        <DotLottieSvelte src={robotAnimation} autoplay loop />
      </div>
    </div>

    <div class="text-content">
      <h1>Hi, I’m Maher 👋</h1>
      <p>
        Welcome to my embedded systems portfolio. Here you can explore
        my projects, skills, and learn about my passion for technology.
        Don’t hesitate to send me a message if you want to ask anything.
      </p>
      <div class="buttons">
        <a href="/portfolio" class="primary">Portfolio Hub</a>
        <a href="mailto:mahersoei2@gmail.com" class="secondary">Contact Me</a>
      </div>
    </div>
  </div>
</section>

<style>
.hero {
  height: 100vh; /* full viewport */
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #0f172a, #1e293b);
  color: #fff;
  margin: 0;
  padding: 0;
}

.hero-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4rem;
  width: 100%;
  max-width: 1200px;
}

.robot-wrapper {
  width: 600px;
  height: 600px;
  flex-shrink: 0;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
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
  font-size: 3rem;
  margin-bottom: 1rem;
}

.text-content p {
  font-size: 1.2rem;
  line-height: 1.6;
  margin-bottom: 2rem;
  color: #cbd5e1;
}

.buttons {
  display: flex;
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

@media (max-width: 900px) {
  .hero-content {
    flex-direction: column;
    text-align: center;
    gap: 2rem;
  }

  .robot-wrapper {
    width: 200px;
    height: 200px;
  }

  .text-content h1 {
    font-size: 2.2rem;
  }

  .text-content p {
    font-size: 1rem;
  }
}
</style>
