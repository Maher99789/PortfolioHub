# PortfolioHub

Personal portfolio of Maher Souey: projects, CV, learning notes and interactive protocol simulations (SPI, UART, I2C).

**Live site:** https://portfolio-hub-gamma.vercel.app

## Features

- Project pages with details, image gallery, links and an embedded PDF viewer
- CV in English and French
- Learning notes (PDF)
- SPI, UART and I2C simulations with videos
- Content editing from `/admin` with [Sveltia CMS](https://sveltiacms.app/docs), no code needed

## Tech stack

Svelte 5, TypeScript, Vite, svelte5-router, PDF.js, marked, DOMPurify, dotLottie, Font Awesome, Vercel.

## Architecture

```mermaid
flowchart LR
    Visitor([Visitor]) --> App
    Owner([Owner]) --> CMS["/admin (Sveltia CMS)"]
    CMS -->|commit on main| Repo[(GitHub repository)]
    Repo -->|automatic deploy| Vercel[Vercel]
    Vercel -->|serves| App[Svelte application]
```

## Site map

```mermaid
flowchart TD
    Router{Router} --> Home["/"]
    Router --> Portfolio["/portfolio"]
    Router --> CV["/cv"]
    Router --> Projects["/projects"]
    Router --> Learning["/learning"]
    Router --> Simulation["/simulation"]
    Projects --> Page["/projects/:slug"]
```

## Content flow

```mermaid
flowchart LR
    subgraph content["src/content"]
        P[projects.json]
        L[learning.json]
        S[simulation.json]
        C[cv.json]
        H[profile.json]
    end
    P --> Projects[Projects and project pages]
    L --> Learning
    S --> Simulation
    C --> CV
    H --> Home[Home and Portfolio]
```

## Publishing an update

```mermaid
sequenceDiagram
    actor O as Owner
    participant A as /admin
    participant G as GitHub
    participant V as Vercel
    O->>A: Sign in with a GitHub token
    O->>A: Edit content and save
    A->>G: Commit to main
    G->>V: Trigger deployment
    V-->>O: Updated site is live
```

## Getting started

Requires Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/Maher99789/PortfolioHub.git
cd PortfolioHub
npm install
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server on http://localhost:5173 |
| `npm run build` | Production build in `dist/` |
| `npm run preview` | Preview the build |
| `npm run check` | Type checking |

## Project structure

```
PortfolioHub/
├── public/          # Images, PDFs, videos, CV and the CMS (admin/)
├── src/
│   ├── content/     # JSON content edited from /admin
│   ├── lib/         # Svelte components and helpers
│   └── App.svelte   # Routes
├── docs/            # Dashboard guide (French)
└── vercel.json      # Rewrites and headers
```

## Editing content

See [docs/dashboard.md](docs/dashboard.md).
