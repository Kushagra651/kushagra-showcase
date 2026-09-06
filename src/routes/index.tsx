import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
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

const STATS = [
  { value: "0.91", label: "Churn ROC-AUC" },
  { value: "<2ms", label: "Retrieval p99" },
  { value: "0.89", label: "RAG faithfulness" },
  { value: "5", label: "Systems shipped" },
];

const MARQUEE = [
  "PyTorch",
  "FastAPI",
  "Airflow",
  "MLflow",
  "LangGraph",
  "Qdrant",
  "FAISS",
  "Docker",
  "Prometheus",
  "Grafana",
  "AWS",
  "PostgreSQL",
  "XGBoost",
  "QLoRA",
];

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
    category: "MLOps · Monitoring",
    title: "SentinelML: Production ML Monitoring",
    metric: "7 drift types · <20ms p50 inference · 560ms agent latency",
    description:
      "KS-test, chi-squared, and PSI drift detection with Airflow-orchestrated retraining on threshold breach — 100% of manual model maintenance eliminated. Custom stdlib Prometheus exporter across a 9-service Docker platform, a 3-gate MLflow promotion pipeline with symlink zero-downtime reloads, and a LangGraph ReAct agent for natural-language system queries.",
    stack: ["MLflow", "Airflow", "Prometheus", "Grafana", "LangGraph", "Docker"],
    github: "https://github.com/Kushagra651/SentinelML",
  },
  {
    category: "LLM · RAG · Financial Docs",
    title: "FintelRAG: Financial Document Intelligence",
    metric: "Faithfulness 0.48 → 0.89 · context precision 1.00 · 70% latency cut",
    description:
      "Section-aware chunking with hybrid BM25 + dense retrieval, RRF fusion (k=60), and LLM reranking over 4,737 SEC 10-K chunks. Zero data egress via local Ollama embeddings and a two-model LangGraph strategy — llama-3.1-8b for lookups, llama-3.3-70b for cross-company synthesis.",
    stack: ["Qdrant", "BM25", "LangGraph", "Groq", "DeepEval", "Ollama"],
    github: "https://github.com/Kushagra651/FintelRAG",
  },
  {
    category: "Deep Learning · Retrieval",
    title: "Two-Tower Neural RecSys",
    metric: "NDCG@10: 0.259 · Recall@10: 0.481 · sub-2ms p99",
    description:
      "In-batch InfoNCE contrastive loss with popularity-weighted hard negatives on MovieLens-1M (1M interactions, 95.5% sparsity). Beats MF cold-start NDCG@10 by 17% on demographics alone; FAISS IndexFlatIP served via Dockerized FastAPI with 23 tests.",
    stack: ["PyTorch", "FAISS", "FastAPI", "Docker", "Contrastive Learning"],
    github: "https://github.com/Kushagra651/Two-Tower-Recommendation-System",
  },
  {
    category: "LLM · Fine-tuning · QLoRA",
    title: "LexRA: Legal Document Fine-Tuning",
    metric: "52.8% perplexity reduction · 22K+ legal docs · live HuggingFace demo",
    description:
      "TinyLlama fine-tuned via QLoRA on 22K+ legal documents with 4-bit quantization. Live demo deployed on HuggingFace Spaces.",
    stack: ["TinyLlama", "QLoRA", "PEFT", "HuggingFace", "4-bit Quantization"],
    github: "https://github.com/Kushagra651/LexRA",
    demo: "https://huggingface.co/spaces/aapnakaamkar/LexRA",
  },
  {
    category: "MLOps · Internship",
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

const SOCIALS = [
  { label: "LinkedIn", href: "https://linkedin.com/in/kushagrabhargava651" },
  { label: "GitHub", href: "https://github.com/kushagra651" },
  { label: "Substack", href: "https://substack.com/@kushagrabhargava" },
  { label: "Email", href: `mailto:${EMAIL}` },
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
      className="inline-flex items-center gap-2 rounded-full border border-hairline px-3.5 py-1.5 font-mono text-[12px] text-muted-foreground transition-colors duration-200 hover:border-primary hover:text-foreground active:scale-[0.98]"
      aria-label={`Copy email address ${EMAIL}`}
    >
      <span className="truncate">{EMAIL}</span>
      {copied ? (
        <Check className="size-3.5 shrink-0 text-primary" strokeWidth={2} />
      ) : (
        <Copy className="size-3.5 shrink-0" strokeWidth={1.5} />
      )}
    </button>
  );
}

function AvailabilityDot({ tone = "accent" }: { tone?: "accent" | "light" }) {
  return (
    <span
      aria-hidden
      className={`kb-dot inline-block size-2 shrink-0 rounded-full ${
        tone === "accent" ? "bg-primary" : "bg-ink-foreground"
      }`}
    />
  );
}

function SectionHead({
  index,
  label,
  title,
  actionLabel,
  actionHref,
}: {
  index: string;
  label: string;
  title: string;
  actionLabel?: string;
  actionHref?: string;
}) {
  return (
    <div className="mb-12 grid gap-6 border-b border-hairline pb-8 sm:mb-16 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
      <div className="min-w-0">
        <p className="label-xs text-primary">
          {index} / {label}
        </p>
        <h2 className="mt-4 text-[32px] leading-[1.05] font-bold tracking-[-0.03em] sm:text-[44px]">
          {title}
        </h2>
      </div>
      {actionLabel && actionHref && (
        <a
          href={actionHref}
          target="_blank"
          rel="noreferrer"
          className="link-underline inline-flex shrink-0 items-center gap-1.5 text-[13px] font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground"
        >
          {actionLabel}
          <ArrowUpRight className="size-4" strokeWidth={1.5} />
        </a>
      )}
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
        <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 lg:pt-40 lg:pb-24">
          <div className="aurora" aria-hidden />
          <div className="grid-lines" aria-hidden />

          <div className="shell relative grid gap-12 lg:grid-cols-[1fr_360px] lg:items-center lg:gap-16">
            <div className="min-w-0">
              <div
                className="kb-rise inline-flex items-center gap-2.5 rounded-full border border-hairline bg-primary-soft px-3.5 py-1.5"
                style={{ animationDelay: "40ms" }}
              >
                <AvailabilityDot />
                <span className="font-mono text-[11px] tracking-[0.1em] text-foreground uppercase">
                  Open to internships &amp; PPO · Bengaluru
                </span>
              </div>

              <h1 className="mt-7 text-[46px] leading-[0.95] font-extrabold tracking-[-0.045em] sm:text-[72px] lg:text-[86px]">
                <span className="kb-rise block" style={{ animationDelay: "100ms" }}>
                  Kushagra
                </span>
                <span
                  className="kb-rise block text-transparent"
                  style={{
                    animationDelay: "200ms",
                    backgroundImage:
                      "linear-gradient(100deg, var(--primary), var(--foreground) 65%)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                  }}
                >
                  Bhargava
                </span>
              </h1>

              <p
                className="kb-rise mt-7 max-w-[26ch] text-[20px] leading-snug font-semibold text-foreground sm:max-w-[34ch] sm:text-[26px]"
                style={{ animationDelay: "300ms" }}
              >
                I don&apos;t just train models — I ship systems that run at 3am without me.
              </p>

              <p
                className="kb-rise mt-5 max-w-[54ch] text-[16px] text-body-text sm:text-[17px]"
                style={{ animationDelay: "360ms" }}
              >
                ML &amp; MLOps engineer building the unglamorous half of machine learning:
                monitoring, retrieval, retraining, and the pipelines that keep them honest in
                production.
              </p>

              <div
                className="kb-rise mt-9 flex flex-wrap items-center gap-3"
                style={{ animationDelay: "420ms" }}
              >
                <button type="button" onClick={() => setContactOpen(true)} className="btn-primary">
                  <Mail className="size-4" strokeWidth={2} />
                  Get in touch
                </button>
                <a
                  href={resumeAsset.url}
                  download="Kushagra_Bhargava_ML_Resume.pdf"
                  className="btn-ghost"
                >
                  <Download className="size-4" strokeWidth={1.5} />
                  Download résumé
                </a>
              </div>

              <div className="kb-fade mt-6" style={{ animationDelay: "520ms" }}>
                <CopyEmail />
              </div>
            </div>

            <div className="kb-fade relative mx-auto w-full max-w-[320px] lg:max-w-none" style={{ animationDelay: "260ms" }}>
              <div className="relative rounded-3xl border border-hairline bg-card p-2 shadow-tile-hover">
                <img
                  src={headshot.url}
                  width={1024}
                  height={1024}
                  alt="Portrait of Kushagra Bhargava, ML and MLOps engineer based in Bengaluru"
                  className="aspect-square w-full rounded-[1.25rem] object-cover"
                />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {STATS.slice(0, 2).map((s) => (
                  <div
                    key={s.label}
                    className="rounded-2xl border border-hairline bg-card px-4 py-3"
                  >
                    <p className="font-mono text-[18px] font-medium text-primary">{s.value}</p>
                    <p className="mt-1 text-[11px] text-muted-foreground">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* STAT STRIP */}
          <div className="shell relative mt-16 lg:mt-24">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label} className="bg-background px-5 py-6">
                  <dt className="label-xs text-muted-foreground">{s.label}</dt>
                  <dd className="mt-2 font-mono text-[26px] leading-none font-medium text-foreground">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="marquee-mask border-y border-hairline py-4">
          <div className="marquee-track gap-10">
            {[...MARQUEE, ...MARQUEE].map((t, i) => (
              <span
                key={`${t}-${i}`}
                className="font-mono text-[12px] tracking-[0.14em] whitespace-nowrap text-muted-foreground uppercase"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* WORK */}
        <section id="work" className="scroll-mt-24">
          <div className="shell py-20 lg:py-28">
            <Reveal>
              <SectionHead
                index="01"
                label="Work"
                title="Systems in production, not notebooks."
                actionLabel="All repos on GitHub"
                actionHref="https://github.com/kushagra651"
              />
            </Reveal>

            <div className="grid gap-5 md:grid-cols-2">
              {PROJECTS.map((p, i) => (
                <Reveal
                  as="article"
                  key={p.title}
                  delay={i * 70}
                  className={i === 0 ? "md:col-span-2" : ""}
                >
                  <SpotlightCard className="flex h-full flex-col p-6 sm:p-8">
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
                      <p className="label-xs min-w-0 text-primary">{p.category}</p>
                      <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                        0{i + 1}
                      </span>
                    </div>

                    <h3 className="mt-4 text-[21px] leading-tight font-bold tracking-[-0.02em] sm:text-[25px]">
                      {p.title}
                    </h3>
                    <p className="mt-3 font-mono text-[12.5px] leading-relaxed text-primary">
                      {p.metric}
                    </p>
                    <p className="mt-4 text-[15px] text-body-text">{p.description}</p>

                    <ul className="mt-6 flex flex-wrap gap-2">
                      {p.stack.map((s) => (
                        <li
                          key={s}
                          className="rounded-full border border-hairline px-3 py-1 font-mono text-[11px] text-muted-foreground"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-wrap items-center gap-5 pt-7">
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noreferrer"
                        className="link-underline inline-flex items-center gap-1.5 text-[13px] font-medium text-foreground transition-colors duration-200 hover:text-primary"
                      >
                        GitHub
                        <ArrowUpRight className="size-4" strokeWidth={1.5} />
                      </a>
                      {p.demo && (
                        <a
                          href={p.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="link-underline inline-flex items-center gap-1.5 text-[13px] font-medium text-primary"
                        >
                          Live demo
                          <ArrowUpRight className="size-4" strokeWidth={1.5} />
                        </a>
                      )}
                    </div>
                  </SpotlightCard>

                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* WRITING */}
        <section id="writing" className="scroll-mt-24 border-t border-hairline">
          <div className="shell py-20 lg:py-28">
            <Reveal>
              <SectionHead
                index="02"
                label="Writing"
                title="Notes from shipping ML."
                actionLabel="Read on Substack"
                actionHref="https://substack.com/@kushagrabhargava"
              />
            </Reveal>

            <div className="flex flex-col">
              {ARTICLES.map((a, i) => (
                <Reveal as="article" key={a.title} delay={i * 70}>
                  <a
                    href={a.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group grid gap-3 border-b border-hairline py-7 transition-colors duration-300 hover:border-primary sm:grid-cols-[180px_minmax(0,1fr)_auto] sm:items-start sm:gap-8"
                  >
                    <p className="label-xs text-muted-foreground">{a.date}</p>
                    <div className="min-w-0">
                      <h3 className="text-[19px] leading-snug font-bold tracking-[-0.02em] transition-colors duration-300 group-hover:text-primary sm:text-[22px]">
                        {a.title}
                      </h3>
                      <p className="mt-2 text-[15px] text-body-text">{a.excerpt}</p>
                      <p className="mt-1 text-[14px] text-muted-foreground">{a.note}</p>
                    </div>
                    <ArrowUpRight
                      className="size-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-primary"
                      strokeWidth={1.5}
                    />
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="scroll-mt-24 border-t border-hairline">
          <div className="shell py-20 lg:py-28">
            <Reveal>
              <SectionHead
                index="03"
                label="About"
                title="From raw data to monitored production."
              />
            </Reveal>

            <div className="grid gap-12 lg:grid-cols-[55fr_45fr] lg:gap-16">
              <Reveal>
                <div>
                  <p className="text-[17px] text-body-text sm:text-[18px]">
                    I&apos;m a final-year Information Science &amp; Engineering student at Dayananda
                    Sagar College of Engineering, Bengaluru (CGPA 8.58). I&apos;ve shipped real ML
                    pipelines at Fitin, contributed a Bias LLM Judge to Giskard AI&apos;s production
                    codebase (PR #2440), and co-authored a generalized continuous structure-scoring
                    framework for pgmpy. Oracle Data Science Professional certified, top 16% on
                    Kaggle Spaceship Titanic, and publishing ML/GenAI writing on Substack.
                  </p>
                  <a
                    href="https://github.com/Giskard-AI/giskard/pull/2440"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-hairline bg-primary-soft px-4 py-2.5 text-[13px] font-medium text-foreground transition-colors duration-200 hover:border-primary"
                  >
                    <AvailabilityDot />
                    Giskard AI · Contributed Bias LLM Judge (PR #2440)
                    <ArrowUpRight className="size-4" strokeWidth={1.5} />
                  </a>
                </div>
              </Reveal>

              <Reveal delay={80}>
                <dl className="grid gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline">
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
                      lines: [
                        "Giskard AI — Contributed Bias LLM Judge (PR #2440)",
                        "pgmpy — PR in review",
                      ],
                    },
                    {
                      label: "Competitions",
                      lines: ["Kaggle Spaceship Titanic — Top 16%", "(350 / 2,247 teams)"],
                    },
                  ].map((b) => (
                    <div key={b.label} className="bg-background px-5 py-5">
                      <dt className="label-xs text-muted-foreground">{b.label}</dt>
                      <dd className="mt-2 space-y-1 text-sm text-foreground">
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

        {/* CONTACT */}
        <section id="contact" className="scroll-mt-24 border-t border-hairline">
          <div className="shell relative overflow-hidden py-20 text-center lg:py-32">
            <div className="aurora" aria-hidden />
            <Reveal>
              <p className="label-xs relative text-primary">04 / Contact</p>
              <h2 className="relative mx-auto mt-6 max-w-[16ch] text-[38px] leading-[1.02] font-extrabold tracking-[-0.04em] sm:text-[60px] lg:text-[76px]">
                Let&apos;s build something that ships.
              </h2>
              <p className="relative mx-auto mt-6 max-w-[52ch] text-[17px] text-body-text">
                Hiring, collaborating, or just curious how a drift alert becomes a retrained model?
                Send a note — I reply to every genuine message.
              </p>

              <div className="relative mt-10 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setContactOpen(true)}
                  className="btn-primary h-[52px] w-full sm:w-auto"
                >
                  <Mail className="size-4" strokeWidth={2} />
                  Send a message
                </button>
                <a
                  href={resumeAsset.url}
                  download="Kushagra_Bhargava_ML_Resume.pdf"
                  className="btn-ghost h-[52px] w-full sm:w-auto"
                >
                  <Download className="size-4" strokeWidth={1.5} />
                  Download résumé
                </a>
              </div>

              <div className="relative mt-8 flex justify-center">
                <CopyEmail />
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-hairline">
        <div className="shell grid gap-6 py-10 text-[13px] text-muted-foreground sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
          <div className="min-w-0">
            <p className="text-foreground">Kushagra Bhargava</p>
            <p className="mt-1">
              <a
                href={`tel:${PHONE.replace(/\s/g, "")}`}
                className="transition-colors hover:text-foreground"
              >
                {PHONE}
              </a>{" "}
              · Bengaluru, India · Open to remote &amp; relocation
            </p>
          </div>
          <div className="flex flex-wrap gap-5">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="link-underline font-medium text-foreground transition-colors duration-200 hover:text-primary"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* Mobile sticky CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-background/90 p-3 backdrop-blur-xl md:hidden">
        <button
          type="button"
          onClick={() => setContactOpen(true)}
          className="btn-primary h-12 w-full"
        >
          <Mail className="size-4" strokeWidth={2} />
          Get in touch
        </button>
      </div>
      <div className="h-[76px] md:hidden" aria-hidden />

      <ContactDialog open={contactOpen} onClose={() => setContactOpen(false)} email={EMAIL} />
    </div>
  );
}
