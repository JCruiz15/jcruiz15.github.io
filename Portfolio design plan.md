# Portfolio design plan — Juan Carlos Ruiz

Dec 14, 2026 · @Juanca

A calm, editorial, bilingual portfolio that presents Juan Carlos as one profile: a data-driven full-stack engineer who builds complete products around data and AI. It is a static Astro site on GitHub Pages, light by default with a soft slate dark mode, no gradients and no loud colors.

## Brief

**Goal.** Get Juan Carlos shortlisted for Senior Full Stack Developer and Senior ML / Data Scientist roles, and make the follow-up technical conversation easier.

**Primary readers.**

| Reader | What they do on the page | What they need to find in under 30 s |
| --- | --- | --- |
| Tech recruiter | Skims on a laptop or phone between calls | Name, role, location, seniority signals, current company, languages, contact |
| Engineer reviewing the candidate | Reads one or two projects in depth, opens GitHub | What he built himself, the stack, the hard problems, links to code |

**Positioning line.** One story, not two CVs: he ships the interface people use, the services behind it and the data / AI layer underneath. Full stack and ML are presented as one continuous skill set, never as two tabs.

**Tone.** Sober, precise, warm. First person, short sentences, concrete nouns (EDC connectors, Authelia, LLM metadata extraction), no buzzwords or self-ratings.

**Success criteria.**

- A recruiter can state his role, current company and how to contact him after one screen.
- Every project answers: what it is, what he did, with what, and what was hard.
- Lighthouse 95+ in Performance, Accessibility, Best Practices and SEO on mobile.
- WCAG 2.2 AA contrast in both themes.
- Identical content and quality in English and Spanish.

## Visual direction

The look is "technical journal": warm paper background, ink text, one muted clay accent, generous white space and hairline rules instead of shadows. It should feel smooth and quiet, closer to a well-set magazine page than to a SaaS landing page.

**Mood words:** calm, precise, warm, unhurried, honest.

**Reference: [patrykbarnas.com](https://patrykbarnas.com/).** What to keep and what to change:

| Element on the reference | Decision | Why |
| --- | --- | --- |
| Big friendly hello with the name in the accent color | Keep | Human first line, instantly tells the reader who this is |
| Short one-page flow with anchor nav (About, Projects, Contact) | Keep, plus case-study pages | Engineers want depth on two or three projects |
| Soft single accent (light blue) on dark | Keep the idea of one soft accent | Matches "smooth, not vibrant" |
| Near-black navy background | Change to warm paper (light) and soft slate (dark) | He asked for no full black |
| Work / Education tabs | Change to two separate sections | Tabs hide content from skimmers and from search engines |
| Alternating image-text project rows | Keep for the featured project only | Work projects have no screenshots, so they use cards with diagrams |
| Looping tech marquee, typing effect, globe, hand-holding-phone photo | Drop | Decorative motion distracts and reads as template |
| Contact form | Drop | Static hosting; a mailto link is faster and needs no third party |

**Rules.** No gradients. No saturated colors. No drop shadows (1 px borders only). No stock photos or 3D illustrations. Imagery is limited to his photo, TapBreak screenshots and simple line diagrams drawn in the site's own colors.

## Color system

Two themes share one set of token names. Light ("Paper") is the default; dark ("Slate") follows the system setting and a manual toggle. The accent is a muted clay, a quiet nod to the orange of TapBreak and a basketball without being loud. A cool slate blue is the only secondary color, used for data / ML tags and inline links in body text.

| Token | Paper (light) | Slate (dark) | Use |
| --- | --- | --- | --- |
| `--bg` | `#F6F4EF` | `#1C2026` | Page background |
| `--surface` | `#FCFBF8` | `#242930` | Cards, header on scroll |
| `--subtle` | `#ECE8E0` | `#2C323A` | Code chips, table stripes, diagram fills |
| `--border` | `#DCD6CB` | `#3A414A` | 1 px rules, card outlines |
| `--text` | `#1E2227` | `#ECE8E1` | Headings and body |
| `--muted` | `#5A616B` | `#A6ADB6` | Dates, meta, captions |
| `--accent` | `#994B29` | `#DE9168` | Name in hero, primary button, active nav, focus ring |
| `--accent-soft` | `#F2E6DC` | `#3A2C25` | Tag backgrounds, hover fill |
| `--secondary` | `#3F5E78` | `#93AEC6` | Inline links, data / ML tag text |

**Measured contrast (WCAG):** text on bg 14.6:1 light / 13.4:1 dark; muted on bg 5.7:1 / 7.2:1; accent on bg 5.6:1 / 6.5:1; accent on accent-soft 5.1:1 / 5.3:1; secondary on bg 6.2:1 / 7.1:1; button label on accent 6.0:1 / 6.5:1. Every text pairing passes AA (4.5:1).

**Rules.**

- The accent covers at most about 5% of any screen: the name, one button, active states. Never full-width bands of accent.
- Flat fills only. No gradients, glows or tinted shadows.
- Dark mode is soft slate, never `#000`. Images get a 1 px `--border` frame in both themes so they don't float.
- Tag colors: engineering tags use `--accent-soft` + `--accent`; data / ML tags use `--subtle` + `--secondary`. This quietly shows the two halves of one profile.

## Typography

Three families from one coherent system: a soft serif for display, a sober technical sans for reading, and a mono for small labels. All are free, variable or multi-weight, and self-hosted through Fontsource (no Google Fonts request).

| Role | Family | Weights | Why |
| --- | --- | --- | --- |
| Display (H1, H2, big numbers) | **Fraunces** (variable, opsz axis, SOFT axis at 50) | 400, 500 | Editorial and warm; the soft axis gives the "smooth" feel |
| Body and UI | **IBM Plex Sans** | 400, 500, 600 | Neutral, very legible, quietly technical |
| Labels, dates, tags, code | **IBM Plex Mono** | 400, 500 | Signals "engineer" in small doses |

**Type scale** (fluid, rem at 16 px root):

| Token | Font | Size | Line height | Tracking |
| --- | --- | --- | --- | --- |
| `display` | Fraunces 400 | `clamp(2.75rem, 2rem + 4vw, 4.75rem)` | 1.05 | -0.02em |
| `h2` | Fraunces 450 | `clamp(1.875rem, 1.5rem + 1.6vw, 2.625rem)` | 1.15 | -0.01em |
| `h3` | Plex Sans 600 | 1.25rem | 1.35 | 0 |
| `lead` | Plex Sans 400 | `clamp(1.125rem, 1rem + 0.5vw, 1.3125rem)` | 1.55 | 0 |
| `body` | Plex Sans 400 | 1.0625rem (17 px) | 1.65 | 0 |
| `small` | Plex Sans 400 | 0.9375rem | 1.5 | 0 |
| `label` | Plex Mono 500 | 0.75rem, uppercase | 1.4 | 0.08em |
| `meta` | Plex Mono 400 | 0.8125rem | 1.4 | 0 |

**Rules.**

- Serif only for display sizes (H1, H2, the big contact line). Never for body or buttons.
- Reading measure: 62–70 characters (`max-width: 68ch`) for any paragraph.
- Section eyebrows use `label` (e.g. `01 · ABOUT`), dates and stacks use `meta`.
- Use real typographic characters: en dash for ranges (2023–2025), curly quotes, the middle dot as separator.
- Spanish strings run about 15–20% longer: test every heading and button in both languages.

## Layout, grid and spacing

One centered 12-column grid, a strong left edge, and wide vertical breathing room between sections. Sections are separated by space and a single hairline, never by colored bands.

| Breakpoint | Width | Columns | Gutter | Side margin |
| --- | --- | --- | --- | --- |
| Mobile | < 640 px | 4 | 16 px | 20 px |
| Tablet | 640–1023 px | 8 | 24 px | 32 px |
| Desktop | ≥ 1024 px | 12 | 24 px | auto, content max 1120 px |

**Spacing scale (px):** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Section padding is 128 desktop / 96 tablet / 64 mobile, top and bottom.

**Section pattern (desktop).** Columns 1–3 hold the section label (`01 · ABOUT`) and H2, sticky while the section scrolls. Columns 4–12 hold the content. On mobile the label and H2 stack above the content.

**Shape.** Card radius 8 px, image radius 6 px, buttons 6 px, tags fully rounded (999 px). Borders 1 px `--border`. No shadows; hover raises nothing, it only changes border to `--text` at 30% and fill to `--surface`.

**Icons.** Lucide, 1.5 px stroke, 20 px, `currentColor`. Only for GitHub, LinkedIn, email, external link, arrow, sun/moon, globe (language).

## Site structure and routes

One home page that a recruiter can read top to bottom, plus a case-study page per project for engineers who want depth. English lives at the root, Spanish under `/es/`.

| Route (EN) | Route (ES) | Content |
| --- | --- | --- |
| `/` | `/es/` | Home: hero, about, featured project, experience, projects, education, contact |
| `/projects/tapbreak/` | `/es/proyectos/tapbreak/` | TapBreak case study |
| `/projects/data-spaces-platform/` | `/es/proyectos/plataforma-espacios-de-datos/` | Ágora Datalab: Data Spaces UI and microservices, EDC connectors |
| `/projects/llm-metadata-extractor/` | `/es/proyectos/extractor-metadatos-llm/` | Ágora Datalab: LLM metadata extractor |
| `/projects/disaster-recovery-aws/` | `/es/proyectos/recuperacion-desastres-aws/` | Ágora Datalab: on-premise + AWS disaster recovery |
| `/projects/enbic2-lab/` | `/es/proyectos/enbic2-lab/` | Khaos Research: EnBiC2-Lab work |
| `/404` | `/es/404` | Short message, link home, same header |

**Home section order:** header → hero → 01 About → 02 Featured: TapBreak → 03 Experience → 04 Projects → 05 Education → 06 Contact → footer.

The order puts proof (TapBreak, then professional work) before credentials, because both target readers care more about what he built than where he studied. Header nav: About, Experience, Projects, Education, Contact.

## Home page, section by section

Each section below gives its layout, content and behavior. Desktop is described first; mobile always stacks in reading order.

### Header

- 72 px tall, full width, content aligned to the 1120 px container. Transparent on top; after 24 px of scroll it takes `--surface` fill and a 1 px bottom border.
- Left: wordmark **Juan Carlos Ruiz** in Fraunces 500, 1.125rem, with a period in `--accent` ("Juan Carlos Ruiz."). Mobile shows "JC."
- Right: nav links in Plex Sans 500, 0.9375rem; the active section gets a 2 px `--accent` underline. Then the language switch (`EN / ES`, mono) and the theme toggle (sun / moon icon).
- Mobile: nav collapses into a "Menu" text button that opens a full-screen sheet in `--bg` with links at h2 size.

### Hero

- Height: content-driven, about 80% of the viewport on desktop, never a forced 100vh.
- Columns 1–7: eyebrow `label` "SOFTWARE ENGINEER · MÁLAGA, SPAIN"; H1 "Hi, I'm **Juan Carlos.**" with the name in `--accent`; a `lead` paragraph of 2 lines (copy in Content plan); then two buttons: primary "See my work" (scrolls to Featured) and secondary text link "Get in touch →".
- Under the buttons, a `meta` line: "Now: Software Engineer at Ágora Datalab" with the company name as plain text.
- Columns 9–12: his professional photo, 4:5 ratio, 6 px radius, 1 px border, natural color with a slight warm tone matching the paper. No circle crop, no tilt, no stacked photos.
- Mobile: photo goes above the text at 96 px wide, square, beside the eyebrow.

### 01 · About

- Left (cols 1–3): label + H2 "About".
- Right (cols 4–12): three short paragraphs (copy in Content plan). The last sentence mentions that he coaches youth basketball at EBG Málaga, which is where TapBreak came from.
- Below: a "Toolbox" block in three columns with a `label` heading each: **Product & frontend**, **Backend & infrastructure**, **Data & AI**. Each column is a plain list of 6–8 technologies in `small` text. No logos, no skill bars or percentages.
- One line under the toolbox: "Languages: Spanish (native), English (C1)."

### 02 · Featured project: TapBreak

- The only section with a large visual. Full container width card, `--surface` fill, 1 px border, 48 px padding.
- Left half: label "PERSONAL PROJECT", H2-sized title "TapBreak", the TB logo at 40 px beside it, a 2-sentence pitch, then three rows (Problem / What I built / Stack) in a definition list, then buttons "Read the case study" and "Try the app ↗". Add "Code ↗" if the repo is public.
- Right half: two or three phone screenshots in a simple CSS device outline (8 px radius bezel in `--border`), overlapping by 24 px, slightly staggered vertically. No hands, no 3D tilt.
- Mobile: screenshots become a horizontal scroll strip below the text.

### 03 · Experience

- A vertical timeline, newest first. Each role is a row: left column (cols 1–3 of the content area) shows dates in `meta` and the company; right shows role title in `h3`, one-sentence summary, and the projects inside that job as compact cards.
- Ágora Datalab: three project cards (Data Spaces platform, LLM metadata extractor, Disaster recovery on AWS) plus a line about his talks to company and institution leaders, including AI Expo Granada.
- Khaos Research (University of Málaga): EnBiC2-Lab card.
- Each project card: title, one line, 3–5 tags, and "Case study →". Visual is a small line diagram (see Components), never a fake screenshot.
- A thin 1 px vertical line in `--border` links the roles; a 7 px dot in `--accent` marks the current role.

### 04 · Projects

- Grid of personal and side projects, 3 columns desktop, 2 tablet, 1 mobile. TapBreak appears here too as a smaller card so the grid never looks empty.
- Designed to look complete with 1 to 6 cards. With a single card, show it at 2/3 width with a dashed-border placeholder card: "More coming — see GitHub ↗".

### 05 · Education

- Two-column list, no logos. Each entry: degree in `h3`, institution in body, years in `meta`, optional one line on the final project.
- Entries: Master's in Software Engineering and Artificial Intelligence (Universidad de Málaga); Degree in Health Engineering (Universidad de Málaga); English C1 certificate. Exact titles and years are open items.

### 06 · Contact

- Large serif line at display size: "Let's talk." Under it the email address as a big link (h2 size, Plex Sans 500) with a copy-to-clipboard button that shows "Copied" for 2 s.
- Then two text links with icons: LinkedIn ↗, GitHub ↗. No form.

### Footer

- One row, `meta` size: "© 2026 Juan Carlos Ruiz Ruiz · Built with Astro, hosted on GitHub Pages" left; language switch and "Back to top ↑" right.

## Case-study page template

Every project page uses one template, a single reading column of 68ch with full-width visuals, so an engineer can read any of them in 3–5 minutes.

1. **Breadcrumb** in `meta`: "← All work".
2. **Title block:** label ("PERSONAL PROJECT" or "ÁGORA DATALAB"), H1 in Fraunces at h2 size, one-sentence summary in `lead`.
3. **Facts row:** four cells separated by hairlines — Role, Period, Team, Stack. Mono labels, body values.
4. **Hero visual:** screenshots (TapBreak) or a full-width architecture diagram (work projects).
5. **Context:** the problem and who had it. 1–2 paragraphs.
6. **What I built:** bullets that start with a verb and name the technology ("Built the review UI in …", "Deployed … behind Traefik and Authelia").
7. **Hard parts and decisions:** 2–3 short blocks, each a bold one-line problem and a paragraph on how he solved it. This is the section engineers value most.
8. **Result:** what exists now, who uses it, any measured number. Only real numbers; leave out rather than estimate.
9. **Links:** live app, code, talk slides, as available.
10. **Next project** card at the bottom, plus "← All work".

For work projects without screenshots, the hero visual is a line diagram in the site palette: boxes with 1 px `--border`, `--subtle` fill, mono labels, arrows in `--muted`, and the part he built outlined in `--accent`. That last detail makes his own contribution visible at a glance.

## Components

Ten components cover the whole site; build them as Astro components with props, not one-off markup.

| Component | Spec | States |
| --- | --- | --- |
| `Button` primary | Plex Sans 500, 0.9375rem, 12×20 px padding, 6 px radius, `--accent` fill, `--surface` text | Hover: 8% darker fill. Focus: 2 px `--accent` ring, 2 px offset |
| `Button` secondary | Same size, transparent, 1 px `--border`, `--text` | Hover: `--surface` fill, border `--text` at 30% |
| `TextLink` | `--secondary` in body, `--text` in nav; underline 1 px at 0.2em offset | Hover: underline thickens to 2 px |
| `Tag` | Plex Mono 400, 0.75rem, 4×10 px, pill. Engineering: accent-soft / accent. Data & AI: subtle / secondary | Static |
| `SectionHeader` | `label` with number + H2, sticky on desktop | Static |
| `ProjectCard` | `--surface`, 1 px border, 8 px radius, 24 px padding: diagram or image (16:10), label, h3, one line, tags, "Case study →" | Hover: border darkens, arrow moves 4 px right |
| `TimelineItem` | Date column + content column, 1 px connecting line, accent dot for current | Static |
| `DeviceFrame` | CSS-only phone outline around a screenshot, 9:19.5, 28 px outer radius, 1 px border, 6 px bezel in `--subtle` | Static |
| `Diagram` | Inline SVG, `currentColor` + CSS variables so it follows the theme; his part outlined in `--accent` | Static, with a text caption |
| `LangSwitch` / `ThemeToggle` | Mono `EN / ES` with the active one in `--text`, the other in `--muted`; icon button 40×40 px | Theme persists in `localStorage`, defaults to system |

Minimum touch target is 44×44 px for every interactive element on mobile.

## Motion and interaction

Motion is slow, short and rare: it confirms an action or eases content in once, and never loops. One easing for everything: `cubic-bezier(0.22, 1, 0.36, 1)`.

| Moment | Motion | Duration |
| --- | --- | --- |
| Section enters viewport (first time only) | Fade from 0 to 1 + rise 12 px | 500 ms, children staggered 60 ms |
| Hero on load | Eyebrow, H1, lead, buttons, photo fade in sequence | 600 ms total |
| Link and card hover | Underline / border color change, arrow shifts 4 px | 180 ms |
| Theme switch | Background and text colors cross-fade | 200 ms |
| Anchor navigation | Smooth scroll, offset by header height (72 px) | Native |
| Copy email | Button label swaps to "Copied" | 2 s, then back |

With `prefers-reduced-motion: reduce`, all transforms and fades are off and smooth scroll is disabled. No scroll-jacking, parallax, cursor effects, typing effects or marquees. Use View Transitions in Astro for a 200 ms cross-fade between home and case-study pages.

## Content plan and draft copy

Draft copy below is a starting point for Juan Carlos to correct; anything marked \[confirm\] must be checked before launch.

### Hero

- **EN:** Hi, I'm Juan Carlos. I build complete products around data and AI — from the interface people use to the services and models behind it.
- **ES:** Hola, soy Juan Carlos. Construyo productos completos alrededor de los datos y la IA: desde la interfaz que usa la gente hasta los servicios y modelos que hay detrás.

### About

**EN**

I'm a software engineer in Málaga with a background in Health Engineering and a master's in Software Engineering and AI \[confirm title\]. At Ágora Datalab I work on European data spaces: I built the platform's user interface and the backend microservices behind it, and I help run its Eclipse EDC connectors.

I like the part of the job where a complex system has to make sense to someone non-technical. That shaped our LLM-based metadata extractor, where I owned the review interface, deployment and integration. I also present our technology to company and institution leaders, most recently at AI Expo Granada \[confirm\].

Outside work I coach youth basketball at EBG Málaga. TapBreak, my side project, started on the bench.

**ES**

Soy ingeniero de software en Málaga, graduado en Ingeniería de la Salud y con un máster en Ingeniería del Software e Inteligencia Artificial \[confirmar título\]. En Ágora Datalab trabajo en espacios de datos europeos: construí la interfaz de la plataforma y los microservicios que la sostienen, y participo en la gestión de sus conectores Eclipse EDC.

Me gusta la parte del trabajo en la que un sistema complejo tiene que entenderlo alguien sin perfil técnico. Eso marcó nuestro extractor de metadatos con LLM, donde me encargué de la interfaz de revisión, el despliegue y la integración. También presento nuestra tecnología a directivos de empresas e instituciones, por ejemplo en la AI Expo de Granada \[confirmar\].

Fuera del trabajo entreno baloncesto de cantera en EBG Málaga. TapBreak, mi proyecto personal, nació en el banquillo.

### Project one-liners

| Project | EN | ES |
| --- | --- | --- |
| TapBreak | A tap-first web app for logging fast breaks courtside and analyzing them after the game. | Una app web para registrar contraataques desde la banda con un toque y analizarlos después del partido. |
| Data Spaces platform | The interface and microservices that let non-technical users share and consume data through Eclipse EDC connectors. | La interfaz y los microservicios que permiten a usuarios no técnicos compartir y consumir datos mediante conectores Eclipse EDC. |
| LLM metadata extractor | An LLM pipeline that reads an uploaded dataset and pre-fills its quality and agri-food metadata. | Un sistema con LLM que lee el dato subido y rellena sus metadatos de calidad y agroalimentarios. |
| Disaster recovery on AWS | An AWS deployment that backs up an on-premise platform, linked to it by a secure tunnel. | Un despliegue en AWS que respalda una plataforma on-premise, conectado mediante un túnel seguro. |
| EnBiC2-Lab | \[Juan Carlos to write: what he built for the project at Khaos Research\] | \[Por escribir\] |

### TapBreak case-study facts

- Problem: a team delegate needs to log every fast break during a live amateur game in seconds, and coaches want the numbers afterwards.
- Built as a PWA: local-only data, export to JSON, spreadsheet and PDF; several teams and players per device; each coach sees only their own teams.
- Design decisions worth telling: the coach defines what counts as a fast break; trained plays are configurable per team; each break is tied to a game and its roster; who starts, finishes and assists is recorded; score and game data editable at any time.
- Constraint: zero budget and no iOS developer account, which is why it is a web app, not native.

### Toolbox (to complete)

- **Product & frontend:** \[his frameworks\], Android, PWA.
- **Backend & infrastructure:** Java / Eclipse EDC, microservices, Traefik, Authelia, AWS, \[containers / orchestration confirm\].
- **Data & AI:** LLMs (fine-tuning for latency, multimodal inputs), \[Python libraries confirm\].

## Build, bilingual, accessibility and SEO

Astro in static output, deployed to GitHub Pages by the official `withastro/action` workflow on every push to `main`.

**Project setup**

- Repo `<github-user>.github.io` so the site serves from the root with no `base` path. Set `site` in `astro.config.mjs` to that URL.
- Content collections: `src/content/projects/{en,es}/*.md` and `src/content/experience/{en,es}/*.md`, each with typed frontmatter (title, summary, role, period, team, stack, tags, links, order, featured).
- UI strings in `src/i18n/{en,es}.json`; no hard-coded text in components.
- Fonts via `@fontsource-variable/fraunces`, `@fontsource/ibm-plex-sans`, `@fontsource/ibm-plex-mono`, subset to Latin + Latin Extended, `font-display: swap`, preload the two body weights.
- Images through `astro:assets` (AVIF + WebP, explicit width and height). Screenshots exported at 2×.
- Design tokens as CSS custom properties in one `tokens.css`, themed with `[data-theme="dark"]` and `prefers-color-scheme`. No CSS framework needed; plain CSS or scoped Astro styles.
- Zero client JS except: theme toggle, mobile menu, copy-email, section reveal. Inline the theme script in `<head>` to avoid a flash of the wrong theme.

**Bilingual**

- Astro i18n routing: `defaultLocale: "en"`, `locales: ["en", "es"]`, `prefixDefaultLocale: false`.
- The language switch keeps the reader on the equivalent page (case study → its translation), via a slug map in frontmatter.
- No automatic redirect by browser language; set `<html lang>` and `hreflang` alternates on every page.

**Accessibility (WCAG 2.2 AA)**

- Skip link, landmarks (`header`, `nav`, `main`, `footer`), one H1 per page, logical heading order.
- Visible focus ring everywhere (2 px `--accent`, 2 px offset). All icons-only buttons have `aria-label` in both languages.
- Diagrams carry a text caption and `role="img"` with a description; screenshots have descriptive alt text.

**SEO and sharing**

- Per-page title and description in each language, canonical URL, JSON-LD `Person` on home (name, jobTitle, worksFor, alumniOf, sameAs LinkedIn and GitHub).
- Open Graph image 1200×630 per page, generated at build time: paper background, name in Fraunces, role in Plex Sans, clay period. Same style for project pages with the project title.
- Favicon: "JC" monogram in Fraunces, `--accent` on `--bg`, as SVG plus 180 px PNG.
- `sitemap.xml` via `@astrojs/sitemap`, `robots.txt` allowing all.

**Quality gates before launch:** Lighthouse 95+ on mobile for all four scores, axe with zero violations, both themes and both languages checked at 375, 768 and 1440 px.

## Open items before build

These facts and decisions are missing; the design works with placeholders, but launch needs them.

- [ ] Exact role titles and start / end dates at Khaos Research and Ágora Datalab (from LinkedIn).
- [ ] What he built in EnBiC2-Lab at Khaos Research, and the stack.
- [ ] Exact official names and years of both degrees (Health Engineering; Software Engineering and AI master's) and any final-project titles.
- [ ] Issuer and year of the English C1 certificate.
- [ ] Toolbox: final list of frameworks, languages and tools for the three columns.
- [ ] TapBreak: public demo URL, whether the repo is public, 3 screenshots at 2× (capture, game list, stats).
- [ ] Approval from Ágora Datalab to name the projects and the AI Expo Granada talk publicly.
- [ ] Whether to show "Open to new roles" in the hero (visible to his current employer) — default: not shown.
- [ ] Whether to offer a CV PDF download (he has EN and ES versions in LaTeX) — default: not shown, since he asked for email, LinkedIn and GitHub only.
- [ ] Public email address to publish, and GitHub username (decides the site URL).
- [ ] Professional photo in high resolution, at least 1200 px on the short side.
