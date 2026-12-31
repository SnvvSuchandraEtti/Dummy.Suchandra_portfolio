<p align="center">
  <img src="screenshots/hero-banner.svg" alt="Portfolio Prototype (React 19 Offline)" width="100%" />
</p>

# Suchandra Etti — Portfolio Prototype (`Dummy.Suchandra_portfolio`)

An alternative React 19 & Vite 6 portfolio prototype with project filtering, case-study pages, a skills/experience timeline, certificate summaries, and an offline local Q&A guide.

**Type:** App / prototype archive (React / TypeScript / Vite)

> This repository is an experimental prototype — **not** the primary live portfolio. Visit the live site at **[suchandra.pages.dev](https://suchandra.pages.dev/)**.

![Portfolio Prototype home screen at 1440px](screenshots/after-home-1440.png)

<details>
<summary>More screenshots (project detail + local Q&A guide, and mobile)</summary>

| Project detail + Local Q&A (1440px) | Mobile (375px) |
| --- | --- |
| ![Detail and chat](screenshots/after-detail-chat-1440.png) | ![Mobile](screenshots/after-mobile-375.png) |

</details>

## What it does

Refactors an early AI Studio–generated React portfolio experiment so it builds cleanly offline with Vite, removes client-side Gemini API key bundling, removes personal phone numbers, replaces stock portraits of strangers with a clean monogram card, and turns every button and widget into a working interaction.

## Features

- **Home overview**: Editorial monogram snapshot, featured projects, experience timeline, certificate cards with interactive summary modal, and direct email contact CTA.
- **Projects directory & case studies**: Category chips + live search across title, description, and technologies, with dedicated detail pages (`/projects/:id`) and empty/not-found states.
- **Skills & Experience pages**: Clean grouped skill badges (no arbitrary percentage bars), experience timeline with mentors, and education cards.
- **Offline Local Q&A Guide**: Answers questions strictly from `constants.ts` (projects, skills, experience, certificates, education, email contact) without calling external LLM APIs or exposing any API key in the browser.
- **Zero-CDN local styling**: Custom graphite-and-lime CSS stylesheet (`styles.css`) respecting `prefers-reduced-motion`, accessible focus rings, and responsive navigation at `375px`–`1440px`.

## Tech used

- React 19, TypeScript 5.8, React Router 7 (`HashRouter`)
- Vite 6, `lucide-react` icons, custom CSS (zero runtime CDN dependencies)

## Project structure

```text
index.html                    HTML shell with title, meta description, SVG favicon, and Vite module entry
index.tsx                     React root mount
App.tsx                       HashRouter layout with catch-all route and scroll-to-top
styles.css                    Custom responsive graphite & lime editorial stylesheet
constants.ts                  Portfolio data (phone number removed; email retained)
types.ts                      TypeScript interfaces (added Fundamentals skill category)
vite.config.ts                Vite config with client-side API key injection removed
.env.example                  Notes for optional server-side backend proxy (never client-bundled)
services/assistantService.ts  Deterministic offline Q&A responder backed by constants.ts
components/                   Navbar, Footer, Hero, and ChatWidget
pages/                        Home, Projects, ProjectDetails, Skills, and Experience
screenshots/                  Verified screenshots at 1440px and 375px
```

## How to run it

Prerequisites: Node.js 18+ and npm.

```bash
git clone https://github.com/SnvvSuchandraEtti/Dummy.Suchandra_portfolio.git
cd Dummy.Suchandra_portfolio
npm install
npm run dev
```

Typecheck and production build:

```bash
npm run typecheck
npm run build
npm run preview
```

## Security note (Gemini API key)

Do **not** place a real Gemini API key in `VITE_*` variables or `vite.config.ts` `define`, and do not build or deploy this prototype with a real key in the browser bundle — anything sent to the client can be read by visitors. See `.env.example` for server-side proxy guidance if you ever want live AI responses.

## What was improved

| Area | Original (`original-before-upgrade`) | Upgraded |
| --- | --- | --- |
| Build & runtime | Missing `<script type="module" src="/index.tsx">` in `index.html`; relied on Tailwind CDN + `importmap`; `types.ts` missed `'Fundamentals'` | Standalone Vite build succeeds in ~3s with zero CDN dependencies and **0 TypeScript errors** |
| Security & privacy | `vite.config.ts` injected `GEMINI_API_KEY` client-side; duplicate `geminiService.ts`; hardcoded phone number | Removed key injection and `@google/genai`, removed duplicate service, removed phone number (email retained), added `.env.example` and `.gitignore` |
| Honesty & UI | Random Unsplash portraits of strangers; unverified metric claims; dead buttons (`Let's Collaborate`, `View Details`, `View All Certificates`, `Resume` `#`) | Clean typographic monogram card, every button/modal wired, offline Q&A guide clearly labeled |

The pre-upgrade state remains preserved at Git tag `original-before-upgrade`.

## Known limitations

- This repo is an archived prototype; live updates and resume hosting live on [suchandra.pages.dev](https://suchandra.pages.dev/).
- The Q&A guide uses deterministic local matching over `constants.ts` rather than a live language model.
