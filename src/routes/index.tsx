import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy, Download } from "lucide-react";
import headshot from "@/assets/headshot2.png.asset.json";
import resumeAsset from "@/assets/resume.pdf.asset.json";
import { SiteNav } from "@/components/site-nav";
import { Reveal } from "@/components/reveal";
import { ContactDialog } from "@/components/contact-dialog";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kushagra Bhargava — ML & MLOps Engineer, Bengaluru" },
      {
        name: "description",
        content:
          "ML/MLOps engineer in Bengaluru. Churn prediction at 0.91 AUC, retrieval at sub-2ms p99, RAG faithfulness at 0.89. PyTorch, FastAPI, Airflow, LangGraph, AWS.",
      },
      { property: "og:title", content: "Kushagra Bhargava — ML & MLOps Engineer" },
      {
        property: "og:description",
        content:
          "End-to-end MLOps portfolio: drift monitoring, enterprise RAG, two-tower retrieval, and production churn prediction.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const EMAIL = "kushagrabhargava93@gmail.com";
const PHONE = "+91 63506 55535";
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent(
  "ML/MLOps opportunity — let's talk",
)}&body=${encodeURIComponent("Hi Kushagra,\n\nI came across your portfolio and ")}`;

type Project = {
  category: string;
  title: string;
  metric: string;
  description: string;
  stack: string[];
  github: string;
  demo?: string;
};

const PROJECTS: Project[] = [
  {
    category: "MLOPS · MONITORING",
    title: "SentinelML: Production ML Monitoring",
    metric: "7 drift types · <20ms p50 inference · 560ms agent latency",
    description:
      "KS-test, chi-squared, and PSI drift detection with Airflow-orchestrated retraining on threshold breach — 100% of manual model maintenance eliminated. Custom stdlib Prometheus exporter across a 9-service Docker platform, a 3-gate MLflow promotion pipeline with symlink zero-downtime reloads, and a LangGraph ReAct agent for natural-language system queries.",
    stack: ["MLflow", "Airflow", "Prometheus", "Grafana", "LangGraph", "Docker"],
    github: "https://github.com/Kushagra651/SentinelML",
  },
  {
    category: "LLM · RAG · FINANCIAL DOCS",
    title: "FintelRAG: Financial Document Intelligence",
    metric: "Faithfulness 0.48 → 0.89 · context precision 1.00 · 70% latency cut",
    description:
      "Section-aware chunking with hybrid BM25 + dense retrieval, RRF fusion (k=60), and LLM reranking over 4,737 SEC 10-K chunks. Zero data egress via local Ollama embeddings and a two-model LangGraph strategy — llama-3.1-8b for lookups, llama-3.3-70b for cross-company synthesis.",
    stack: ["Qdrant", "BM25", "LangGraph", "Groq", "DeepEval", "Ollama"],
    github: "https://github.com/Kushagra651/FintelRAG",
  },
  {
    category: "DEEP LEARNING · RETRIEVAL",
    title: "Two-Tower Neural RecSys",
    metric: "NDCG@10: 0.259 · Recall@10: 0.481 · sub-2ms p99",
    description:
      "In-batch InfoNCE contrastive loss with popularity-weighted hard negatives on MovieLens-1M (1M interactions, 95.5% sparsity). Beats MF cold-start NDCG@10 by 17% on demographics alone; FAISS IndexFlatIP served via Dockerized FastAPI with 23 tests.",
    stack: ["PyTorch", "FAISS", "FastAPI", "Docker", "Contrastive Learning"],
    github: "https://github.com/Kushagra651/Two-Tower-Recommendation-System",
  },
  {
    category: "LLM · FINE-TUNING · QLORA",
    title: "LexRA: Legal Document Fine-Tuning",
    metric: "52.8% perplexity reduction · 22K+ legal docs · live HuggingFace demo",
    description:
      "TinyLlama fine-tuned via QLoRA on 22K+ legal documents with 4-bit quantization. Live demo deployed on HuggingFace Spaces.",
    stack: ["TinyLlama", "QLoRA", "PEFT", "HuggingFace", "4-bit Quantization"],
    github: "https://github.com/Kushagra651/LexRA",
    demo: "https://huggingface.co/spaces/aapnakaamkar/LexRA",
  },
  {
    category: "MLOPS · INTERNSHIP",
    title: "Churn Prediction Pipeline @ Fitin",
    metric: "ROC-AUC 0.73 → 0.91 (18% lift) · 100K+ records · <30s to insight",
    description:
      "Interaction feature engineering, SMOTE balancing, and a 7-classifier benchmark under 5-fold stratified CV. 4-tier FastAPI scoring service with Airflow batch inference, a Streamlit dashboard on PostgreSQL, and CI/CD with symlink-based zero-downtime model swaps.",
    stack: ["XGBoost", "FastAPI", "Airflow", "Streamlit", "PostgreSQL", "GitHub Actions"],
    github: "https://github.com/kushagra651",
  },
];

const ARTICLES = [
  {
    date: "MLOps · Dec 2024",
    title: "How I Built a Production RAG System That Actually Works",
    excerpt: "Retrieval quality is an engineering problem, not a prompt problem.",
    note: "Section-aware chunking, hybrid BM25 + dense retrieval, and the eval loop that took faithfulness from 0.48 to 0.89.",
    href: "https://substack.com/@kushagrabhargava",
  },
  {
    date: "ML Monitoring · Nov 2024",
    title: "Drift Detection in the Real World: Beyond the Textbook",
    excerpt: "What KS-tests miss, and how to catch silent model decay in production.",
    note: "Seven drift types, alert thresholds that don't cry wolf, and when to actually retrain.",
    href: "https://substack.com/@kushagrabhargava",
  },
  {
    date: "GenAI · Oct 2024",
    title: "Fine-Tuning LLMs on a Budget: QLoRA in Practice",
    excerpt: "A single consumer GPU, one dataset, and the trade-offs that matter.",
    note: "4-bit quantization, LoRA rank choices, and the 52.8% perplexity drop behind LexRA.",
    href: "https://substack.com/@kushagrabhargava",
  },
];


function CopyEmail() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(EMAIL);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className="group inline-flex items-center gap-2 text-[13px] text-muted-foreground transition-colors duration-200 hover:text-foreground active:scale-[0.98]"
      aria-label={`Copy email address ${EMAIL}`}
    >
      <span>{EMAIL}</span>
      {copied ? (
        <span className="inline-flex items-center gap-1 text-primary">
          <Check className="size-3.5" strokeWidth={2} />
          Copied
        </span>
      ) : (
        <Copy className="size-3.5" strokeWidth={1.5} />
      )}
    </button>
  );
}

function AvailabilityDot({ tone = "accent" }: { tone?: "accent" | "light" }) {
  return (
    <span
      aria-hidden
      className={`kb-dot inline-block size-2 rounded-full ${tone === "accent" ? "bg-primary" : "bg-ink-foreground"}`}
    />
  );
}

function SectionHead({
  label,
  actionLabel,
  actionHref,
}: {
  label: string;
  actionLabel: string;
  actionHref: string;
}) {
  return (
    <div className="mb-16 flex flex-wrap items-baseline justify-between gap-4">
      <h2 className="font-mono text-[11px] font-medium tracking-[0.08em] text-muted-foreground uppercase">
        {label}
      </h2>
      <a
        href={actionHref}
        target="_blank"
        rel="noreferrer"
        className="link-underline text-[13px] font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground"
      >
        {actionLabel}
      </a>
    </div>
  );
}

function Index() {
  const [contactOpen, setContactOpen] = useState(false);
  return (
    <div id="top" className="bg-background text-foreground">
      <SiteNav />

      <main>
        {/* HERO */}
        <section className="shell grid gap-16 py-12 lg:grid-cols-[60fr_40fr] lg:py-16">
          <div>
            <p className="kb-rise font-mono text-[11px] tracking-[0.08em] text-muted-foreground uppercase">
              ML Engineer · MLOps · Bengaluru
            </p>
            <h1 className="mt-4 text-[56px] leading-[0.92] font-extrabold tracking-[-0.04em] sm:text-[80px] lg:text-[104px]">
              <span
                className="kb-rise block"
                style={{ animationDelay: "80ms" }}
              >
                KUSHAGRA
              </span>
              <span
                className="kb-rise block"
                style={{ animationDelay: "180ms" }}
              >
                BHARGAVA
              </span>
            </h1>
            <p
              className="kb-rise mt-8 text-xl font-medium text-foreground"
              style={{ animationDelay: "300ms" }}
            >
              I don&apos;t just train models — I ship systems that run at 3am without me.
            </p>
            <p
              className="kb-rise mt-5 max-w-[52ch] text-[17px] text-body-text"
              style={{ animationDelay: "360ms" }}
            >
              End-to-end MLOps — churn prediction at{" "}
              <span className="font-mono text-[15px]">0.91 AUC</span>, retrieval at{" "}
              <span className="font-mono text-[15px]">sub-2ms</span> p99, RAG at{" "}
              <span className="font-mono text-[15px]">0.89</span> faithfulness. Stack: PyTorch ·
              FastAPI · Airflow · AWS.
            </p>
            <div
              className="kb-rise mt-8 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "420ms" }}
            >
              <a
                href="#contact"
                className="inline-flex h-12 items-center justify-center bg-primary px-7 text-sm font-medium text-primary-foreground transition-colors duration-200 hover:bg-primary-hover active:scale-[0.98]"
              >
                Get in Touch →
              </a>
              <a
                href={resumeAsset.url}
                download="Kushagra_Bhargava_ML_Resume.pdf"
                className="inline-flex h-12 items-center justify-center gap-2 border border-hairline bg-card px-7 text-sm font-medium text-foreground transition-colors duration-200 hover:border-foreground active:scale-[0.98]"
              >
                <Download className="size-4" strokeWidth={1.5} />
                Download Resume
              </a>
              <span className="inline-flex items-center gap-2.5 text-[13px] font-medium text-muted-foreground">
                <AvailabilityDot />
                Available for Internships &amp; PPO
              </span>
            </div>
          </div>


          <div className="kb-fade" style={{ animationDelay: "300ms" }}>
            <img
              src={headshot.url}
              width={1024}
              height={1024}
              alt="Portrait of Kushagra Bhargava, ML and MLOps engineer based in Bengaluru"
              className="aspect-square w-full max-w-[320px] object-cover"
            />
            <div className="mt-6 flex flex-col items-start gap-1">
              <CopyEmail />
              <a
                href={`tel:${PHONE.replace(/\s/g, "")}`}
                className="text-[13px] text-muted-foreground transition-colors duration-200 hover:text-foreground"
              >
                {PHONE}
              </a>
            </div>
          </div>
        </section>

        {/* WORK */}
        <section id="work" className="border-t border-hairline">
          <div className="shell py-24 lg:py-[120px]">
            <Reveal>
              <SectionHead
                label="work."
                actionLabel="View All on GitHub →"
                actionHref="https://github.com/kushagra651"
              />
            </Reveal>
            <div className="grid gap-6 md:grid-cols-2">
              {PROJECTS.map((p, i) => (
                <Reveal as="article" key={p.title} delay={i * 80}>
                  <div className="flex h-full flex-col border border-hairline bg-card p-8 transition-shadow duration-300 hover:shadow-tile-hover">
                    <p className="font-mono text-[11px] tracking-[0.08em] text-muted-foreground uppercase">
                      {p.category}
                    </p>
                    <h3 className="mt-5 text-[22px] leading-tight font-bold tracking-[-0.02em]">
                      {p.title}
                    </h3>
                    <p className="mt-3 font-mono text-[13px] text-primary">{p.metric}</p>
                    <p className="mt-5 text-[15px] text-body-text">{p.description}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {p.stack.map((s) => (
                        <li
                          key={s}
                          className="bg-secondary px-2.5 py-1 text-[11px] font-medium text-foreground"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 flex flex-wrap items-center gap-6">
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noreferrer"
                        className="link-underline inline-block text-[13px] font-medium text-foreground transition-colors duration-200 hover:text-primary"
                      >
                        GitHub →
                      </a>
                      {p.demo && (
                        <a
                          href={p.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="link-underline inline-block text-[13px] font-medium text-primary"
                        >
                          Live Demo →
                        </a>
                      )}
                    </div>

                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* WRITING */}
        <section id="writing" className="border-t border-hairline">
          <div className="shell py-24 lg:py-[120px]">
            <Reveal>
              <SectionHead
                label="writing."
                actionLabel="Read on Substack →"
                actionHref="https://substack.com/@kushagrabhargava"
              />
            </Reveal>
            <div className="grid gap-6 md:grid-cols-3">
              {ARTICLES.map((a, i) => (
                <Reveal as="article" key={a.title} delay={i * 80}>
                  <div className="flex h-full flex-col border border-hairline bg-card p-8 transition-shadow duration-300 hover:shadow-tile-hover">
                    <p className="label-xs text-muted-foreground">{a.date}</p>
                    <h3 className="mt-4 text-[18px] leading-snug font-bold tracking-[-0.02em]">
                      {a.title}
                    </h3>
                    <p className="mt-3 text-sm text-muted-foreground">{a.excerpt}</p>
                    <p className="mt-3 text-sm text-body-text">{a.note}</p>
                    <a
                      href={a.href}
                      target="_blank"
                      rel="noreferrer"
                      className="link-underline mt-6 inline-block self-start text-[13px] font-medium text-foreground transition-colors duration-200 hover:text-primary"
                    >
                      Read →
                    </a>

                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="border-t border-hairline">
          <div className="shell py-24 lg:py-[120px]">
            <Reveal>
              <h2 className="font-mono text-[11px] font-medium tracking-[0.08em] text-muted-foreground uppercase">
                about.
              </h2>
              <p className="mt-16 max-w-[20ch] text-[34px] leading-[1.08] font-bold tracking-[-0.03em] sm:max-w-[24ch] sm:text-[42px] lg:text-[52px]">
                I build ML systems end-to-end — from raw data to monitored production.
              </p>
              <a
                href="https://github.com/Giskard-AI/giskard/pull/2440"
                target="_blank"
                rel="noreferrer"
                className="mt-10 inline-flex items-center gap-2.5 border border-hairline bg-card px-4 py-2.5 text-[13px] font-medium text-foreground transition-colors duration-200 hover:border-foreground"
              >
                <AvailabilityDot />
                Giskard AI · Contributed Bias LLM Judge (PR #2440) →
              </a>
            </Reveal>
            <div className="mt-16 grid gap-16 lg:grid-cols-[55fr_45fr]">
              <Reveal>
                <p className="text-[17px] text-body-text">
                  I&apos;m a final-year Information Science &amp; Engineering student at Dayananda
                  Sagar College of Engineering, Bengaluru (CGPA: 8.58). I&apos;ve shipped real ML
                  pipelines at Fitin, contributed a Bias LLM Judge to Giskard AI&apos;s production
                  codebase (PR #2440), and co-authored a generalized continuous structure-scoring
                  framework for pgmpy. I&apos;m Oracle Data Science Professional certified, ranked
                  top 16% on Kaggle Spaceship Titanic, and actively publishing ML/GenAI writing on
                  Substack. Open to internships, PPO conversations, and remote-first roles.
                </p>
              </Reveal>

              <Reveal delay={80}>
                <dl className="flex flex-col gap-10">
                  {[
                    {
                      label: "Education",
                      lines: [
                        "B.E. Information Science & Engineering",
                        "DSCE Bengaluru · CGPA 8.58 · 2023–2027",
                      ],
                    },
                    {
                      label: "Certifications",
                      lines: ["Oracle Data Science Professional · 2025"],
                    },
                    {
                      label: "Open Source",
                      lines: ["Giskard AI — Contributed Bias LLM Judge (PR #2440)", "pgmpy — PR in review"],
                    },
                    {
                      label: "Competitions",
                      lines: ["Kaggle Spaceship Titanic — Top 16%", "(350 / 2,247 teams)"],
                    },
                  ].map((b) => (
                    <div key={b.label}>
                      <dt className="label-xs text-muted-foreground">{b.label}</dt>
                      <dd className="mt-3 space-y-1 text-sm text-foreground">
                        {b.lines.map((l) => (
                          <p key={l}>{l}</p>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER / CONTACT */}
      <footer id="contact" className="bg-ink text-ink-foreground">
        <div className="shell pt-24 pb-16">
          <div className="flex flex-wrap justify-end gap-8">
            {[
              { label: "LinkedIn", href: "https://linkedin.com/in/kushagrabhargava651" },
              { label: "GitHub", href: "https://github.com/kushagra651" },
              { label: "Substack", href: "https://substack.com/@kushagrabhargava" },
              { label: "Gmail", href: `mailto:${EMAIL}` },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="text-[13px] font-medium text-ink-foreground transition-colors duration-200 hover:text-primary"
              >
                {s.label}
              </a>
            ))}
          </div>

          <h2 className="mt-20 text-[36px] leading-[1.05] font-bold tracking-[-0.03em] sm:text-[48px] lg:text-[64px]">
            Ready to hire someone who ships?
            <br />
            Let&apos;s talk.
          </h2>

          <div className="mt-12 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="inline-flex h-[52px] w-full items-center justify-center bg-ink-foreground px-8 text-sm font-medium text-ink transition-colors duration-250 hover:bg-primary hover:text-primary-foreground active:scale-[0.98] sm:w-auto"
            >
              Send a Message →
            </button>
            <a
              href={resumeAsset.url}
              download="Kushagra_Bhargava_ML_Resume.pdf"
              className="inline-flex h-[52px] w-full items-center justify-center gap-2 border border-ink-border px-8 text-sm font-medium text-ink-foreground transition-colors duration-200 hover:border-ink-foreground active:scale-[0.98] sm:w-auto"
            >
              <Download className="size-4" strokeWidth={1.5} />
              Download Resume
            </a>

            <span className="inline-flex items-center gap-2.5 text-[13px] font-medium text-ink-foreground">
              <AvailabilityDot />
              Available for Internships &amp; PPO
            </span>
          </div>

          <div className="mt-24 grid gap-4 border-t border-ink-border pt-8 text-[13px] text-ink-muted md:grid-cols-3">
            <p>
              <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="hover:text-ink-foreground">
                {PHONE}
              </a>{" "}
              ·{" "}
              <a href={`mailto:${EMAIL}`} className="hover:text-ink-foreground">
                {EMAIL}
              </a>
            </p>
            <p className="md:text-center">Bengaluru, India · Open to Remote &amp; Relocation</p>
            <p className="md:text-right">© 2025 Kushagra Bhargava</p>
          </div>
        </div>
      </footer>

      <ContactDialog open={contactOpen} onClose={() => setContactOpen(false)} email={EMAIL} />
    </div>
  );
}
