# Kushagra's ML Portfolio

# Lovable Prompt — Kushagra Bhargava ML/MLOps Portfolio

---

## THE BRIEF

Build a complete, polished single-page personal portfolio website for **Kushagra Bhargava**, a final-year Information Science & Engineering student and ML/MLOps engineer based in Bengaluru, India. The site's single job is to make hiring managers and HR teams stop, read, and reach out. Every design decision should serve that goal.

The visual identity should feel like Apple product pages crossed with a high-end engineering portfolio — obsessively minimal, typographically confident, and quietly impressive. No gradients, no glassmorphism, no rounded SaaS cards, no decorative noise. The page should feel like it was designed by someone who understands both machine learning and craft.

---

## COLOR SYSTEM

Use this exact palette — derived from the intersection of Apple's product aesthetic and ML/data engineering culture:

- **Background:** `#F7F7F5` — warm near-white, never pure white
- **Primary text:** `#0D0D0D` — near-black, not harsh
- **Secondary text / labels:** `#6B6B6B` — muted gray for metadata, dates, tags
- **Accent:** `#1A6BFF` — precise electric blue. Used sparingly: one key CTA button, active link underlines, the availability dot. Never as a fill or background.
- **Footer background:** `#0D0D0D` solid black
- **Footer text:** `#FFFFFF` primary, `#888888` for secondary info
- **Dividers:** 1px `#E0E0E0` between sections
- **Card/tile background:** `#FFFFFF` with a 1px `#E8E8E8` border, zero border-radius or max 2px

No gradients. No shadows heavier than `0 1px 3px rgba(0,0,0,0.06)`. No colored backgrounds except the footer.

---

## TYPOGRAPHY

- **Display / headings:** Inter, weight 700–800, tightly tracked (`letter-spacing: -0.03em` for large sizes)
- **Body:** Inter, weight 400, `line-height: 1.65`, comfortable reading size (16–18px)
- **Labels / metadata / tags:** Inter, weight 500, uppercase, `letter-spacing: 0.08em`, 11–12px
- **Code / metrics:** `JetBrains Mono` or `IBM Plex Mono` for inline numbers like AUC scores, latency metrics, and stack names — this is the one typographic detail that signals engineering credibility
- Strong left alignment throughout. Center-align nothing except the footer legal line.

---

## SPACING SCALE

Use this scale exclusively: `8, 16, 24, 40, 64, 96, 120px`. Desktop section vertical padding: 96–120px. No cramped sections.

---

## GLOBAL LAYOUT

- Max content width: `1200px`, centered, with `80px` horizontal gutters on desktop
- On tablet: `48px` gutters, slightly reduced type scale
- On mobile: `24px` gutters, single-column flow, headings scale down but stay impactful

---

## SITE STRUCTURE — IN THIS EXACT ORDER

### 1. NAVIGATION

Slim, editorial top bar. Height: 72px. Off-white background. Bottom 1px divider.

- **Left:** Wordmark `KB` in uppercase, Inter Bold, 22px, near-black. Not a logo — just the initials, treated as a mark.
- **Right desktop:** Text links — `Work`, `Writing`, `About`, `Contact` — Inter Medium, 14px, near-black, with a subtle blue underline on hover (animated, 200ms).
- **Right mobile:** Hamburger → opens a full-screen black overlay menu with oversized links (`Work`, `Writing`, `About`, `Contact`) in white, Inter Bold, 48px. Clean close icon top-right. Smooth fade+slide-up animation, 400ms.
- No sticky header. Static only.

---

### 2. HERO / IDENTITY SECTION

This is the first impression. Make it land.

**Layout (desktop):** Two columns. Left ~60%, right ~40%.

**Left column:**
- Pre-heading label: `ML ENGINEER · MLOPS · BENGALURU` — uppercase, Inter 500, 12px, `#6B6B6B`, letter-spacing wide
- Large name headline, two lines, left-aligned:
  ```
  KUSHAGRA
  BHARGAVA
  ```
  Inter ExtraBold, 96–112px on desktop, tightly tracked (`-0.04em`). Near-black. This should occupy significant vertical space — intentionally oversized.
- Below the name, a single bold positioning line in Inter 500, 20px, near-black:
  `"I build models that ship."`
- Below that, a short paragraph in Inter Regular, 17px, `#3A3A3A`, max ~60 chars wide:
  `"End-to-end MLOps — churn prediction at 0.91 AUC, retrieval at sub-2ms p99, RAG at 0.81 Precision@5. Stack: PyTorch · FastAPI · Airflow · AWS."`
  Render the metrics (`0.91 AUC`, `sub-2ms`, `0.81`) in JetBrains Mono to make them stand out without decoration.
- Below, an inline row:
  - Blue `Get in Touch →` button (solid `#1A6BFF`, white text, 0px border-radius, 48px height, 200ms hover: darken to `#0F52CC`)
  - Beside it: white dot pulsing softly + `Available for Internships & PPO` in Inter 500, 13px, `#6B6B6B`

**Right column:**
- A clean headshot or editorial portrait placeholder — square crop, no border, no shadow, approximately 320×320px on desktop. If no image is provided, use a tasteful dark abstract placeholder (circuit-like or geometric, not generic).
- Below the portrait, a compact contact card — no box, just left-aligned text:
  ```
  kushagrabhargava93@gmail.com  [copy icon]
  +91 63506 55535
  ```
  Inter Regular, 13px, `#6B6B6B`. Copy icon on email triggers clipboard copy + "Copied ✓" confirmation inline, 1.5s, then resets.

**Mobile:** Stack vertically. Name stays large (56–64px). Portrait moves below the positioning line. Contact info below portrait.

---

### 3. SELECTED WORK / PROJECTS SECTION

Separated from hero by a 1px divider.

**Section header row:**
- Left: `work.` — Inter Bold, 14px, uppercase, near-black
- Right: `View All on GitHub →` — Inter Medium, 13px, `#6B6B6B`, hover: blue underline

**Project grid:** 2 columns on desktop, 1 column on mobile. Equal-width cards. 24px gap. Each card:
- White background, 1px `#E8E8E8` border, 0px radius
- Top: a category label in monospace uppercase, 11px, `#6B6B6B` — e.g., `MLOPS · MONITORING`
- Title: Inter Bold, 22px, near-black
- One-line result metric in JetBrains Mono, 13px, `#1A6BFF`:
  e.g., `0.91 AUC · 100K+ records · zero downtime`
- Description: Inter Regular, 15px, `#3A3A3A`, 2–3 lines max
- Stack tags: small pill tags, `#F0F0F0` background, `#0D0D0D` text, Inter Medium 11px, 0px radius (rectangular pills)
- Bottom: `GitHub →` link, Inter Medium 13px, hover: blue
- Hover state on entire card: `box-shadow: 0 4px 16px rgba(0,0,0,0.08)`, transition 300ms. No scale.

**Use these four projects exactly:**

**Project 1 — SentinelML**
- Category: `MLOPS · MONITORING`
- Title: `SentinelML: Production ML Monitoring`
- Metric: `7 drift types · zero manual intervention · live Grafana dashboards`
- Description: Automated drift detection using KS-test and chi-squared tests with Airflow-orchestrated retraining. 3-gate MLflow promotion system with zero-downtime model swaps.
- Stack tags: `MLflow` `Airflow` `Prometheus` `Grafana` `FastAPI` `Docker`

**Project 2 — EnterpriseRAG**
- Category: `LLM · RAG · RETRIEVAL`
- Title: `EnterpriseRAG: Production Document Retrieval`
- Metric: `Precision@5: 0.62 → 0.81 · 91% query-routing accuracy`
- Description: Metadata-filtered RAG pipeline on 768-dim Qdrant embeddings over 50+ enterprise documents. LLM decomposition layer with parallel sub-query execution.
- Stack tags: `Qdrant` `Ollama` `FastAPI` `Docker` `LangChain`

**Project 3 — Two-Tower Recommendation**
- Category: `DEEP LEARNING · RETRIEVAL`
- Title: `Two-Tower Recommendation System`
- Metric: `NDCG@10: 0.24 · Recall@10: 0.45 · sub-2ms p99`
- Description: Deep retrieval model on MovieLens-1M using contrastive loss and hard-negative sampling. FAISS ANN index for sub-2ms top-K retrieval. Dockerized FastAPI + Streamlit serving stack.
- Stack tags: `PyTorch` `FAISS` `FastAPI` `Docker` `Contrastive Learning`

**Project 4 — Fitin Churn Prediction**
- Category: `MLOPS · INTERNSHIP`
- Title: `Churn Prediction Pipeline @ Fitin`
- Metric: `ROC-AUC: 0.91 · 18% above baseline · 100K+ records`
- Description: End-to-end ML pipeline with SMOTE balancing, 7-classifier benchmark, 4-tier FastAPI scoring service, and Airflow batch inference. Stakeholder time-to-insight cut from days to 30 seconds.
- Stack tags: `XGBoost` `FastAPI` `Airflow` `Streamlit` `PostgreSQL` `Docker`

---

### 4. WRITING / SUBSTACK SECTION

Separated by 1px divider.

**Section header row:**
- Left: `writing.` — same style as `work.`
- Right: `Read on Substack →` linking to `substack.com/@kushagrabhargava`

**Layout:** 3-column card row on desktop, 1-column on mobile.

Each article card:
- White background, 1px border, 0px radius
- Date label: Inter 500, 11px, `#6B6B6B`, uppercase
- Title: Inter Bold, 18px, near-black
- 1-line excerpt: Inter Regular, 14px, `#6B6B6B`
- `Read →` link at bottom, hover: blue

Use these placeholder articles (Kushagra will update with real ones):
1. `"How I Built a Production RAG System That Actually Works"` — MLOps · Dec 2024
2. `"Drift Detection in the Real World: Beyond the Textbook"` — ML Monitoring · Nov 2024
3. `"Fine-Tuning LLMs on a Budget: QLoRA in Practice"` — GenAI · Oct 2024

---

### 5. ABOUT SECTION

Separated by 1px divider.

**Section header:** `about.` — same label style

**Large editorial statement, left-aligned, Inter Bold, 52px on desktop:**
`"I build ML systems end-to-end — from raw data to monitored production."`

**Below, two-column layout:**
- **Left (~55%):** Longer body copy, Inter Regular 17px:
  `"I'm a final-year Information Science & Engineering student at Dayananda Sagar College of Engineering, Bengaluru (CGPA: 8.83). I've shipped real ML pipelines at Fitin, contributed a Bias LLM Judge to Giskard AI's production codebase (PR #2440 merged), and co-authored a generalized continuous structure-scoring framework for pgmpy. I'm Oracle Data Science Professional certified, ranked top 16% on Kaggle Spaceship Titanic, and actively publishing ML/GenAI writing on Substack. Open to internships, PPO conversations, and remote-first roles."`
- **Right (~45%):** A clean credentials block — no boxes, just left-aligned structured text:
  ```
  EDUCATION
  B.E. Information Science & Engineering
  DSCE Bengaluru · CGPA 8.83 · 2023–2027

  CERTIFICATIONS
  Oracle Data Science Professional · 2025

  OPEN SOURCE
  Giskard AI — PR #2440 merged
  pgmpy — PR in review

  COMPETITIONS
  Kaggle Spaceship Titanic — Top 16%
  (350 / 2,247 teams)
  ```
  Each block label in uppercase Inter 500, 11px, `#6B6B6B`. Content in Inter Regular, 14px, near-black.

---

### 6. FOOTER / CONTACT SECTION

Full-width. `#0D0D0D` background. Generous padding: 96px top, 64px bottom.

**Top-right:** Social links inline — `LinkedIn` `GitHub` `Substack` `Gmail` — Inter Medium 13px, white, hover: `#1A6BFF`, 200ms.
- LinkedIn: `linkedin.com/in/kushagrabhargava651`
- GitHub: `github.com/kushagra651`
- Substack: `substack.com/@kushagrabhargava`
- Gmail: `kushagrabhargava93@gmail.com`

**Main heading, left-aligned, white, Inter Bold, 64px desktop:**
`"Ready to hire someone who ships?"`
`"Let's talk."`

**Below heading:**
- Solid white `Send a Message →` button, black text, 0px radius, 52px height. Hover: `#1A6BFF` background, white text, 250ms.
- Beside it: blue pulsing dot + `Available for Internships & PPO` in white, 13px

**Bottom row — three columns, Inter Regular 13px:**
- Left: `+91 63506 55535` · `kushagrabhargava93@gmail.com`
- Center: `Bengaluru, India · Open to Remote & Relocation`
- Right: `© 2025 Kushagra Bhargava`

White text primary, `#888888` secondary. 1px `#222222` divider above this row.

---

## INTERACTIONS & MOTION

- **Page load:** Nav fades in (450ms). Hero name reveals line by line, opacity 0 → 1 with 28px upward movement (700ms, 100ms stagger between lines). Positioning line and CTA fade up after (500ms).
- **Scroll reveals:** All sections fade up from 24px offset, opacity 0 → 1, 600ms ease-out, trigger at 20% viewport entry. Reveal once only.
- **Project cards:** Stagger reveal 80ms apart. On hover: box-shadow deepens, 300ms. No scale.
- **Buttons:** Hover color inversion, 220ms. Press: scale 0.98.
- **Email copy:** Click → "Copied ✓" inline, 1.5s, resets.
- **Menu:** Full-screen black overlay, fade + slide-up links, 450ms open, 300ms close.
- **Reduced motion:** Remove all transforms, keep only opacity changes.
- No parallax, no cursor effects, no scroll-jacking, no floating elements.

---

## RESPONSIVE

**Desktop (1280px+):** Full two-column layouts, oversized type, generous gutters.
**Tablet (768–1279px):** Reduce headline scale ~20%, maintain two-column project grid if width allows, bring columns closer.
**Mobile (<768px):** Single column everywhere. Name: 56–64px. Buttons full-width. Footer stacks vertically. No horizontal overflow ever.

---

## ACCESSIBILITY

- Proper heading hierarchy: `h1` for name, `h2` for section titles, `h3` for project titles
- Meaningful alt text on all images
- Keyboard navigable: all interactive elements focusable with visible focus ring (1px blue outline)
- Color contrast: all text passes WCAG AA minimum
- `prefers-reduced-motion` respected globally

---

## FINAL QUALITY BAR

The finished site should pass this test: show it to a senior ML hiring manager for 10 seconds. They should immediately understand who Kushagra is, what he's shipped, what his metrics are, and want to click "Send a Message." No scrolling required to form that impression — the hero section alone should do it. Everything below is evidence that confirms it.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/29a7af1b-abcc-442e-814c-1b56f4839152).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
