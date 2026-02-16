<script lang="ts">
    import { DotLottieSvelte } from "@lottiefiles/dotlottie-svelte";
    import { FontAwesomeIcon } from "@fortawesome/svelte-fontawesome";
    import {
        faArrowLeft,
        faFilePdf,
        faFileAlt,
        faMicrochip,
        faBook,
    } from "@fortawesome/free-solid-svg-icons";
    import {
        faGithub,
        faGitlab,
        faLinkedin,
    } from "@fortawesome/free-brands-svg-icons";

    import maher from "../assets/maher.jpg";

    const viewAnimation = "/viewer.lottie"; // must be in public/
    const welcomeAnimation = "/Welcome.lottie"; // must be in public/
</script>

<section class="portfolio">
    <!-- Back Arrow -->
    <div class="back-button">
        <a href="/" class="back-link">
            <FontAwesomeIcon icon={faArrowLeft} /> Back
        </a>
    </div>

    <!-- Profile Photo -->
    <div class="profile-photo">
        <img src={maher} alt="Maher Souey" />
    </div>

    <!-- Center Content -->
    <div class="content">
        <!-- Title inside a cadre -->
        <div class="intro-cadre">
            <h2 class="intro-title">Portfolio Hub</h2>
        </div>

        <!-- Welcome Animation (no text) -->
        <div class="welcome-animation-wrapper">
            <DotLottieSvelte src={welcomeAnimation} autoplay loop />
        </div>

        <!-- Viewer Animation -->
        <div class="viewer-wrapper">
            <DotLottieSvelte src={viewAnimation} autoplay loop />
        </div>

        <!-- Navigation Bar with Icons -->
        <nav class="nav-bar">
            <a href="/Cv" data-label="CV">
                <FontAwesomeIcon icon={faFileAlt} />
            </a>
            <a
                href="https://github.com/Maher99789"
                target="_blank"
                data-label="GitHub"
            >
                <FontAwesomeIcon icon={faGithub} />
            </a>
            <a
                href="https://gitlab.com/Souey_Maher"
                target="_blank"
                data-label="GitLab"
            >
                <FontAwesomeIcon icon={faGitlab} />
            </a>
            <a
                href="https://www.linkedin.com/in/maher-souey"
                target="_blank"
                data-label="LinkedIn"
            >
                <FontAwesomeIcon icon={faLinkedin} />
            </a>
            <a href="/projects" target="_blank" data-label="Projects">
                <FontAwesomeIcon icon={faMicrochip} />
            </a>
            <a href="/embedded-guide.pdf" target="_blank" data-label="PDFs">
                <FontAwesomeIcon icon={faFilePdf} />
            </a>
            <a href="/resources" target="_blank" data-label="Resources">
                <FontAwesomeIcon icon={faBook} />
            </a>
        </nav>
    </div>
</section>

<style>
    .portfolio {
        height: 100vh;
        background: linear-gradient(135deg, #0f172a, #1e293b);
        color: #fff;
        padding: 0rem;
        display: flex;
        flex-direction: column;
        align-items: center;
        overflow: hidden;
        position: relative;
    }

    .back-button {
        align-self: flex-start;
    }

    .back-link {
        display: flex;
        align-items: center;
        gap: 1rem;
        background: #1e293b;
        padding: 1rem 1rem;
        border-radius: 6px;
        color: #fff;
        text-decoration: none;
        font-weight: 500;
        transition:
            background 0.2s,
            transform 0.2s;
    }
    .back-link:hover {
        background: #22c55e;
        transform: scale(1.05);
    }

    /* Profile photo */
    .profile-photo {
        position: absolute;
        top: 3rem; /* lowered from very top */
        right: 3rem;
    }
    .profile-photo img {
        width: 120px;
        height: 120px;
        border-radius: 50%;
        border: 2px solid #22c55e;
        box-shadow: 0 0 12px rgba(34, 197, 94, 0.6);
        object-fit: cover;
    }

    .content {
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: space-evenly; /* evenly distribute items */
        align-items: center;
        width: 100%;
        gap: 0.5rem; /* small spacing */
    }

    .welcome-animation-wrapper {
        width: 260px; /* smaller */
        height: 200px;
    }

    .viewer-wrapper {
        width: 200px;
        height: 200px;
        animation: float 3s ease-in-out infinite;
    }
    @keyframes float {
        0%,
        100% {
            transform: translateY(0);
        }
        50% {
            transform: translateY(-10px);
        }
    }

    .intro-cadre {
        padding: 0.8rem 1.5rem;
        border: 2px solid #22c55e; /* glowing green border */
        border-radius: 12px; /* rounded corners */
        background: rgba(
            30,
            41,
            59,
            0.7
        ); /* semi-transparent dark background */
        box-shadow: 0 0 15px rgba(34, 197, 94, 0.6); /* neon glow */
        display: inline-block;
    }

    .intro-title {
        font-family: "Poppins", sans-serif;
        font-size: 2rem;
        text-align: center;
        color: #22c55e;
        margin: 0; /* remove default margins */
        text-shadow:
            0 0 10px #22c55e,
            0 0 20px #16a34a;
    }

    .nav-bar {
        display: flex;
        flex-direction: row;
        justify-content: center;
        gap: 1.5rem;
    }

    .nav-bar a {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #1e293b;
        padding: 0.6rem;
        border-radius: 50%;
        color: #fff;
        font-size: 1.2rem;
        transition:
            background 0.2s,
            transform 0.2s;
    }
    .nav-bar a:hover {
        background: #22c55e;
        transform: scale(1.1);
    }

    /* Custom tooltip */
    .nav-bar a::after {
        content: attr(data-label);
        position: absolute;
        top: -2.2rem;
        left: 50%;
        transform: translateX(-50%);
        background: #0f172a;
        color: #22c55e;
        padding: 0.3rem 0.6rem;
        border-radius: 4px;
        font-size: 0.8rem;
        font-family: "Roboto Mono", monospace;
        white-space: nowrap;
        opacity: 0;
        pointer-events: none;
        transition:
            opacity 0.2s,
            transform 0.2s;
        box-shadow: 0 0 8px rgba(34, 197, 94, 0.6);
    }
    .nav-bar a:hover::after {
        opacity: 1;
        transform: translateX(-50%) translateY(-4px);
    }
</style>
