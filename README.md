# ⚡ Ashmit Samanta — Interactive Portfolio

A modern, interactive developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **WebGL2**, and **GSAP**. Features GPU-accelerated particle shaders, kinetic typography, an interactive arcade minigame, and project deep-dives.

[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

**Live:** https://ashmitsamanta-portfolio.vercel.app/

---

## ✨ Key Features

- **🎨 WebGL2 Particle & Mosaic Portrait:** Interactive GPU shader that dissolves and animates particles based on cursor physics and scroll state.
- **⚡ Kinetic Preloader & Wordmark Animations:** Fluid GSAP timelines with animated letter transitions.
- **🧭 Scroll-Spy Navigation:** Active section highlighting in the navbar tracks manual scroll position in real time (`activeNav` updated on scroll in `App.jsx`) with programmatic smooth-scroll locking.
- **🎮 Built-In Arcade Minigame:** Interactive retro brick-breaker canvas game embedded directly into the layout.
- **💼 Selected Works & Architecture Modals:** Deep dive into featured systems (*Veri-Byte* document verification & *CyberScope* fraud-detection engine) with architectural highlights.
- **📬 Contact & Quick Brief Form:** Interactive contact brief modal with email copy trigger, Formspree submission handler, and hidden honeypot spam protection.
- **♿ Motion Accessibility:** Respects `prefers-reduced-motion` across GSAP scroll animations, WebGL particles, and preloader sequences.
- **⚙️ Centralized Configuration:** Portfolio bio, social links, project case studies, services, education, and tech skills driven entirely from `src/config/portfolio.config.ts`.
- **📱 Fully Responsive Design:** Sleek dark-mode aesthetic, customized typography (Inter, Playfair Display, JetBrains Mono), and subtle film-grain overlay.

---

## ⚡ Tech Stack

- **Core & Framework:** React 18, Vite 5
- **Styling:** Tailwind CSS 3, PostCSS, Autoprefixer
- **Animations & Graphics:** GSAP 3 + ScrollTrigger, WebGL2, HTML5 Canvas
- **Icons:** Lucide React
- **Services:** Formspree (contact form endpoint)

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18.x or higher recommended)
- `npm`, `pnpm`, or `yarn`

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ashmitsamanta/portfolio-website.git
   cd portfolio-website
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

---

## 💻 Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the local Vite development server with Hot Module Replacement (HMR) at `http://localhost:5173`. |
| `npm run build` | Compiles and optimizes assets into the `dist/` directory for production. |
| `npm run preview` | Locally previews the production build generated in `dist/`. |

---

## ⚡ Performance

Lighthouse lab results, October 2026:
- **Desktop:** Performance 99, Accessibility 96, Best Practices 100, SEO 100
- **Mobile:** Performance 94, Accessibility 96, Best Practices 100, SEO 100

---

## 🌐 Deployment

This project deploys as a static site (e.g., on Vercel):

- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

> **Tip:** After changing the domain, update the canonical, `og:url`, `og:image`, and `twitter:image` URLs in `index.html`.

---

## 📁 Project Structure

```text
portfolio-website/
├── public/                 # Static assets
│   ├── assets/             # Project screenshots & cutout textures
│   │   ├── cyberscope.webp # Screenshot for CyberScope project
│   │   ├── portrait_cutout.webp # WebGL cutout portrait texture
│   │   └── veribyte.webp   # Screenshot for Veri-Byte project
│   ├── favicon.svg         # SVG favicon
│   ├── llms.txt            # LLM-readable summary and project links
│   ├── og.jpg              # Open Graph social preview image
│   ├── robots.txt          # Crawler directives & sitemap reference
│   └── sitemap.xml         # Search engine sitemap
├── src/
│   ├── animations/
│   │   └── scrollAnimations.js   # GSAP ScrollTrigger scroll-driven animations
│   ├── components/
│   │   ├── AboutSection.jsx      # Bio card, intro typography, and stack marquee container
│   │   ├── ArcadeMinigame.jsx    # Interactive retro canvas brick-breaker minigame
│   │   ├── ContactSection.jsx    # Contact section with modal form and email copy trigger
│   │   ├── EducationSection.jsx  # Education timeline and qualifications showcase
│   │   ├── ErrorBoundary.jsx     # Top-level React error boundary fallback
│   │   ├── HeroWebGL.jsx         # WebGL2 interactive particle & mosaic shader
│   │   ├── Navbar.jsx            # Navigation bar with scroll-spy links and mobile menu drawer
│   │   ├── PreloaderWordmark.jsx # Kinetic preloader and hero wordmark animation
│   │   ├── ProjectModal.jsx      # Modal dialog for project deep-dives and architecture details
│   │   ├── ProjectsSection.jsx   # Selected works showcase with category filtering and case studies
│   │   ├── ScrollProgress.jsx    # Scroll-progress indicator bar with hover/drag section chip
│   │   ├── ScrubText.jsx         # Memoized word-by-word scroll scrub text
│   │   ├── ServicesSection.jsx   # Interactive services list with expandable details and hover fills
│   │   └── StackMarquee.jsx      # Multi-row infinite scrolling tech stack marquee and layer filter
│   ├── config/
│   │   └── portfolio.config.ts   # Centralized portfolio data & copy
│   ├── App.jsx             # App shell: layout, hero section, preloader coordination, scroll-spy, and shared state
│   ├── index.css           # Tailwind base directives & root styles
│   └── main.jsx            # React root mount
├── .gitignore              # Git ignore rules
├── index.html              # HTML entry with SEO/meta tags, fonts, and film-grain SVG filter
├── package.json            # Scripts & project dependencies
├── package-lock.json       # Exact dependency lockfile
├── postcss.config.cjs      # PostCSS configuration
├── README.md               # Project documentation
├── tailwind.config.cjs     # Tailwind CSS configuration
└── vite.config.js          # Vite configuration
```

---

## 🏗️ Architecture

The application mounts inside a top-level `ErrorBoundary`, flows centralized data down from `portfolio.config.ts` through `App.jsx`, and composes self-contained UI, WebGL/Canvas, and modal components:

```mermaid
flowchart LR
  node_visitor(("Visitor"))

  subgraph group_data["Portfolio Data"]
    node_config["Portfolio Config<br/>portfolio.config.ts"]
  end

  subgraph group_shell["Application Shell"]
    direction TB
    node_mount["React Mount<br/>main.jsx"]
    node_boundary["Error Boundary<br/>ErrorBoundary.jsx"]
    node_app["App Shell<br/>App.jsx"]
    node_scroll["Scroll Animations<br/>scrollAnimations.js"]
  end

  subgraph group_chrome["Hero & Navigation"]
    direction TB
    node_preloader["Kinetic Preloader<br/>PreloaderWordmark.jsx"]
    node_hero["WebGL Hero<br/>HeroWebGL.jsx"]
    node_navbar["Navigation<br/>Navbar.jsx"]
    node_progress["Scroll Progress<br/>ScrollProgress.jsx"]
  end

  subgraph group_about["About & Capabilities"]
    direction TB
    node_about["About Section<br/>AboutSection.jsx"]
    node_scrub["Scrub Text<br/>ScrubText.jsx"]
    node_education["Education Timeline<br/>EducationSection.jsx"]
    node_stack["Skills Marquee<br/>StackMarquee.jsx"]
    node_services["Services Section<br/>ServicesSection.jsx"]
  end

  subgraph group_interactive["Works, Game & Contact"]
    direction TB
    node_projects["Selected Works<br/>ProjectsSection.jsx"]
    node_projectmodal["Project Details Modal<br/>ProjectModal.jsx"]
    node_arcade["Arcade Game<br/>ArcadeMinigame.jsx"]
    node_contact["Contact & Brief Modal<br/>ContactSection.jsx"]
    node_formspree["Formspree API"]
  end

  node_visitor -->|"opens site"| node_mount
  node_mount -->|"wraps in"| node_boundary
  node_boundary -->|"renders"| node_app
  node_config -->|"PORTFOLIO_CONFIG"| node_app
  node_app -->|"initializes GSAP"| node_scroll

  node_app -->|"coordinates"| node_preloader
  node_app -->|"coordinates"| node_hero
  node_app -->|"scroll-spy"| node_navbar
  node_navbar -->|"renders"| node_progress

  node_app -->|"config & toast"| node_about
  node_about --> node_scrub
  node_about --> node_education
  node_about --> node_stack
  node_app -->|"config"| node_services

  node_app -->|"filteredProjects"| node_projects
  node_projects -->|"opens"| node_projectmodal
  node_app -->|"modal state"| node_arcade
  node_app -->|"modal & toast"| node_contact
  node_contact -->|"submits brief"| node_formspree

  click node_mount "https://github.com/ashmitsamanta/portfolio-website/blob/main/src/main.jsx"
  click node_boundary "https://github.com/ashmitsamanta/portfolio-website/blob/main/src/components/ErrorBoundary.jsx"
  click node_app "https://github.com/ashmitsamanta/portfolio-website/blob/main/src/App.jsx"
  click node_scroll "https://github.com/ashmitsamanta/portfolio-website/blob/main/src/animations/scrollAnimations.js"
  click node_hero "https://github.com/ashmitsamanta/portfolio-website/blob/main/src/components/HeroWebGL.jsx"
  click node_preloader "https://github.com/ashmitsamanta/portfolio-website/blob/main/src/components/PreloaderWordmark.jsx"
  click node_navbar "https://github.com/ashmitsamanta/portfolio-website/blob/main/src/components/Navbar.jsx"
  click node_about "https://github.com/ashmitsamanta/portfolio-website/blob/main/src/components/AboutSection.jsx"
  click node_scrub "https://github.com/ashmitsamanta/portfolio-website/blob/main/src/components/ScrubText.jsx"
  click node_education "https://github.com/ashmitsamanta/portfolio-website/blob/main/src/components/EducationSection.jsx"
  click node_stack "https://github.com/ashmitsamanta/portfolio-website/blob/main/src/components/StackMarquee.jsx"
  click node_services "https://github.com/ashmitsamanta/portfolio-website/blob/main/src/components/ServicesSection.jsx"
  click node_projects "https://github.com/ashmitsamanta/portfolio-website/blob/main/src/components/ProjectsSection.jsx"
  click node_projectmodal "https://github.com/ashmitsamanta/portfolio-website/blob/main/src/components/ProjectModal.jsx"
  click node_arcade "https://github.com/ashmitsamanta/portfolio-website/blob/main/src/components/ArcadeMinigame.jsx"
  click node_contact "https://github.com/ashmitsamanta/portfolio-website/blob/main/src/components/ContactSection.jsx"
  click node_progress "https://github.com/ashmitsamanta/portfolio-website/blob/main/src/components/ScrollProgress.jsx"
  click node_config "https://github.com/ashmitsamanta/portfolio-website/blob/main/src/config/portfolio.config.ts"

  classDef toneBlue fill:#dbeafe,stroke:#2563eb,stroke-width:1.5px,color:#172554
  classDef toneAmber fill:#fef3c7,stroke:#d97706,stroke-width:1.5px,color:#78350f
  classDef toneMint fill:#dcfce7,stroke:#16a34a,stroke-width:1.5px,color:#14532d
  classDef toneRose fill:#ffe4e6,stroke:#e11d48,stroke-width:1.5px,color:#881337
  classDef toneIndigo fill:#e0e7ff,stroke:#4f46e5,stroke-width:1.5px,color:#312e81

  class node_mount,node_boundary,node_app,node_scroll toneBlue
  class node_hero,node_preloader,node_navbar,node_about,node_scrub,node_education,node_stack,node_services,node_projects toneAmber
  class node_projectmodal,node_arcade,node_contact,node_progress toneMint
  class node_config toneRose
  class node_visitor,node_formspree toneIndigo
```

- **App Shell (`src/main.jsx`, `src/App.jsx`):** Mounts inside `ErrorBoundary`, coordinates global layout, hero parallax/WebGL (`HeroWebGL.jsx`), kinetic preloader sequence (`PreloaderWordmark.jsx`), and shared state (active navigation driven by scroll-spy and nav clicks, toast notifications, project modal selection, and contact modal visibility).
- **Component Sections (`src/components/`):** Self-contained section and interactive components (`Navbar` with `ScrollProgress`, `AboutSection` with `ScrubText`/`EducationSection`/`StackMarquee`, `ServicesSection`, `ProjectsSection` with `ProjectModal`, `ArcadeMinigame`, and `ContactSection`).
- **Configuration & Content (`src/config/portfolio.config.ts`):** Central data store passed from `App.jsx` (and imported as default prop fallbacks) for bio, social links, project case studies, services, education, arcade words, and stack categories.
- **Scroll Animations (`src/animations/scrollAnimations.js`):** Scoped GSAP ScrollTrigger timelines and scrub effects initialized by the app shell.

---

## ⚙️ Customization

Profile details, project case studies, service offerings, categorized skills, education, and social links are configured in:

```text
src/config/portfolio.config.ts
```

Text and configuration hardcoded within specific components:
- **Marquee tech items (`MARQUEE_ROWS`):** Defined in `src/components/StackMarquee.jsx`.
- **Preloader letters (`INITIAL_LETTERS`, `TARGET_LETTERS`):** Defined in `src/components/PreloaderWordmark.jsx`.
- **Navigation links (`NAV_ITEMS`, `MOBILE_NAV_ITEMS`):** Defined in `src/components/Navbar.jsx`.
- **Contact form endpoint (`CONTACT_ENDPOINT`):** Configured in `src/components/ContactSection.jsx`.

---

## 📬 Contact & Connect

- **Author:** Ashmit Samanta
- **Email:** [ashmitsamanta2007@gmail.com](mailto:ashmitsamanta2007@gmail.com)
- **LinkedIn:** [linkedin.com/in/ashmit-samanta-14022b43b](https://www.linkedin.com/in/ashmit-samanta-14022b43b/)
- **GitHub:** [github.com/ashmitsamanta](https://github.com/ashmitsamanta)
