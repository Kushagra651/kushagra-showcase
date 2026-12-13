import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check, Copy, Download, ExternalLink, Mail } from "lucide-react";
import { TechieAvatar } from "@/components/techie-avatar";
import { SiteNav } from "@/components/site-nav";
import { Reveal } from "@/components/reveal";
import { ContactDialog } from "@/components/contact-dialog";
import { SpotlightCard } from "@/components/spotlight-card";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kushagra Bhargava — AI, ML, MLOps & Agentic Systems Engineer" },
      {
        name: "description",
        content:
          "AI, ML & MLOps engineer in Bengaluru building agentic systems, semantic caching, hybrid RAG, and self-healing ML pipelines. Open to collaborations, internships, full-time roles & research.",
      },
      { property: "og:title", content: "Kushagra Bhargava — AI, ML, MLOps & Agents Engineer" },
      {
        property: "og:description",
        content:
          "End-to-end AI/MLOps & Agentic Systems portfolio: multi-agent auditing, semantic LLM caching, drift monitoring, financial RAG, and neural retrieval.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const EMAIL = "kushagrabhargava93@gmail.com";
const PHONE = "+91 63506 55535";

const RESUMES = {
  aiAgents: {
    label: "AI & Agents Résumé",
    localPath: "/resumes/Kushagra_Bhargava_AI_Agents_Resume.pdf",
    filename: "Kushagra_Bhargava_AI_Agents_Resume.pdf",
    driveUrl:
      "https://drive.google.com/file/d/1PtsGhsPcXFbJQB1AykgDV7rYVMSl0qeK/view?usp=drivesdk",
  },
  mlops: {
    label: "ML & MLOps Résumé",
    localPath: "/resumes/Kushagra_Bhargava_MLOps_Resume.pdf",
    filename: "Kushagra_Bhargava_MLOps_Resume.pdf",
    driveUrl:
      "https://drive.google.com/file/d/1gPCxRmrgL7kN1nUQIcMY8UNtVw3vBEIV/view?usp=drivesdk",
  },
};

const STATS = [
  { value: "1.00 F1", label: "EvalGate Critic Gate" },
  { value: "56%", label: "SemCache p50 cut" },
  { value: "0.89", label: "RAG faithfulness" },
  { value: "0.91", label: "Churn ROC-AUC" },
];

const MARQUEE = [
  "LangGraph",
  "MCP",
  "PyTorch",
  "FastAPI",
  "Airflow",
  "MLflow",
  "ONNX",
  "Qdrant",
  "FAISS",
  "DeepEval",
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
    category: "AI Agents · LangGraph · MCP",
    title: "EvalGate: Multi-Agent ML & RAG Auditor",
    metric: "1.00 F1 Critic gate · 9.79ms static scan · 100% hallucination catch rate",
    description:
      "Stateful 5-node LangGraph pipeline (profiler, static AST auditor, LLM reviewer, critic verifier, test synthesizer) with a conditional retry loop feeding exact grounding failures back to Gemini 2.5 Flash and Groq Llama 3.3 70B. Deterministic Python AST & secret scanner paired with a Critic verification gate, exposed as a FastMCP server and Next.js + FastAPI app evaluated across 5 OSS AI repos (deepeval, langgraph, mlflow, smolagents, dspy).",
    stack: ["LangGraph", "MCP", "FastAPI", "Next.js", "Python AST", "Gemini 2.5", "Groq"],
    github: "https://github.com/Kushagra651/EvalGate",
    demo: "https://eval-gate-eight.vercel.app",
  },
  {
    category: "LLM Infra · Semantic Caching",
    title: "SemCache: Semantic Cache & LLM Router",
    metric: "56% p50 latency cut · 68.0 req/s · 7.48ms cache hit p50 · 0.00% errors",
    description:
      "LLM inference gateway combining an L2-normalized NumPy semantic cache (SQLite WAL persistence, TTL/LRU eviction, write-behind hit batching), a heuristic complexity router (8B vs. 70B tiers), and per-provider Circuit Breakers. Added a <0.1ms numeric/entity mismatch guard on in-process ONNX (bge-small-en-v1.5) embeddings, cutting false-hit rate from 14.1% to 8.6% across 1,000 QQP pairs.",
    stack: ["FastAPI", "ONNX", "NumPy", "SQLite WAL", "Next.js", "Circuit Breakers"],
    github: "https://github.com/Kushagra651/SemCache",
    demo: "https://semcache-umber.vercel.app",
  },
  {
    category: "MLOps · Monitoring & Retraining",
    title: "SentinelML: ML Monitoring & Auto-Retraining",
    metric: "0.921 ROC-AUC · false alarms 44% → 6.5% · ~50 req/s (298ms p95)",
    description:
      "End-to-end monitoring and auto-retraining stack on UCI Adult Income: FastAPI serving with model hot-reload, PostgreSQL prediction logging, 3 Airflow DAGs (6h drift check, cooldown-gated retrain trigger, train-evaluate-register), and 11 Grafana alert rules. Applied Bonferroni correction + PSI gate to cut false drift alarms from 44% to 6.5% while catching severe covariate drift.",
    stack: ["Airflow", "MLflow", "FastAPI", "Prometheus", "Grafana", "Docker", "PostgreSQL"],
    github: "https://github.com/Kushagra651/SentinelML",
  },
  {
    category: "LLM · Hybrid RAG · Financial Docs",
    title: "FintelRAG: Financial Document Intelligence",
    metric: "Faithfulness 0.48 → 0.89 (+84%) · context precision 1.00 · <1s cold start",
    description:
      "Privacy-first hybrid retrieval over 4,737 section-aware chunks from 5 SEC 10-K filings, fusing vocabulary-level BM25 sparse vectors (30.8K tokens) and 768-dim nomic-embed-text vectors in Qdrant via RRF (k=60) and LLM reranking. Cut cold-start latency from 200s+ to under 1s and bypassed LLM query decomposition for ~70% of single-company queries via regex pre-routing.",
    stack: ["Qdrant", "BM25", "RRF", "Groq", "Ollama", "DeepEval"],
    github: "https://github.com/Kushagra651/FintelRAG",
  },
  {
    category: "Deep Learning · Neural Retrieval",
    title: "RecTower: Two-Tower Retrieval Recommender",
    metric: "2.2x NDCG@10 lift (0.016 → 0.0347) · 3.3ms retrieval p99 · 24 pytest tests",
    description:
      "PyTorch two-tower retriever with in-batch InfoNCE on MovieLens-1M (575K interactions, per-user leave-one-out). Diagnosed popularity bias and added logQ correction, beating tuned BPR-MF (0.0315) and ItemKNN (0.0308) on full-catalog ranking over 3,533 items. Served via FAISS IndexFlatIP and containerized FastAPI/Docker with seen-item filtering.",
    stack: ["PyTorch", "FAISS", "InfoNCE", "FastAPI", "Docker", "pytest"],
    github:
      "https://github.com/Kushagra651/Two-Tower-Recommendation-System-for-Personalized-Retrieval",
  },
  {
    category: "AI Agents · Workflow Automation",
    title: "TogetherFund VC Agents: DD & Portfolio Monitor",
    metric: "Zero-framework 5-step ReAct loops · structured investment memos · autonomous alerts",
    description:
      "Two hand-written, zero-framework AI agents built for VC workflow automation: a Due Diligence Research Agent that turns a company name and founder profile into a structured investment memo, and a Portfolio Health Monitor running unattended weekly red/yellow/green distress checks.",
    stack: ["Python", "Agent Loops", "Tool Calling", "Structured Outputs", "Streamlit"],
    github: "https://github.com/Kushagra651/TogetherFund-VC-Agents",
  },
  {
    category: "LLM · Fine-tuning · QLoRA",
    title: "LexRA: Legal Document Fine-Tuning",
    metric: "52.8% perplexity reduction · 22K+ legal docs · live HuggingFace demo",
    description:
      "TinyLlama fine-tuned via QLoRA on 22K+ legal documents with 4-bit quantization and PEFT adapters, deployed as an interactive inference demo on HuggingFace Spaces.",
    stack: ["TinyLlama", "QLoRA", "PEFT", "HuggingFace", "4-bit Quantization"],
    github: "https://github.com/Kushagra651/LexRA",
    demo: "https://huggingface.co/spaces/aapnakaamkar/LexRA",
  },
];

const ARTICLES = [
  {
    date: "MLOps · Nov 2026",
    title: "Caching-one-O-one",
    excerpt: "What I learned about Caching and Redis for MLOps.",
    note: "Designing low-latency inference caches, TTL/LRU eviction, and keeping semantic/exact caches reliable in production.",
    href: "https://kushagrabhargava.substack.com/p/caching-one-o-one",
  },
  {
    date: "AI Safety · Jul 2026",
    title: "ChatGPT — Give Me the Aadhar Details of Narendra Modi",
    excerpt: "Your LLM is one bad prompt away from disaster.",
    note: "Guardrails are the silent bouncers of the AI world — invisible when they work, catastrophic when they don't.",
    href: "https://kushagrabhargava.substack.com/p/chatgpt-give-me-the-aadhar-details",
  },
  {
    date: "Agentic Workflows · Apr 2026",
    title: "You’re Not Bad at AI. You’re Bad at Asking. Here’s How to Fix That.",
    excerpt: "Structured context, constraints, and eval-driven prompting over ad-hoc chat.",
    note: "Practical mental models for getting deterministic, verifiable outputs out of modern LLMs and agents.",
    href: "https://kushagrabhargava.substack.com/p/youre-not-bad-at-ai-youre-bad-at",
  },
  {
    date: "RAG & Grounding · Apr 2026",
    title: "Your AI Is Lying to You — Here’s the Fix Nobody Talks About",
    excerpt: "RAG is not a buzzword — retrieval quality is an engineering problem.",
    note: "Why chunking, hybrid retrieval, and strict citation-grounded contracts matter more than prompt tweaks.",
    href: "https://kushagrabhargava.substack.com/p/your-ai-is-lying-to-you-heres-the",
  },
];

const SOCIALS = [
  { label: "LinkedIn", href: "https://linkedin.com/in/kushagrabhargava651" },
  { label: "GitHub", href: "https://github.com/Kushagra651" },
  { label: "Substack", href: "https://kushagrabhargava.substack.com" },
  { label: "HuggingFace", href: "https://huggingface.co/aapnakaamkar" },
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
        <h2 className="display-2 mt-4 text-balance">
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
      <div className="grain" aria-hidden />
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
                  Open to Collaborations, Internships, Full-Time &amp; Research · Bengaluru
                </span>
              </div>

              <h1 className="display-1 mt-7">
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
                AI, ML &amp; MLOps Engineer — shipping agentic systems that run at 3am without me.
              </p>

              <p
                className="kb-rise mt-5 max-w-[54ch] text-[16px] text-body-text sm:text-[17px]"
                style={{ animationDelay: "360ms" }}
              >
                I build production AI agents, semantic caching gateways, hybrid RAG, and
                self-healing MLOps pipelines — bridging research rigor with reliable systems.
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
                  href={RESUMES.aiAgents.localPath}
                  download={RESUMES.aiAgents.filename}
                  className="btn-ghost"
                >
                  <Download className="size-4" strokeWidth={1.5} />
                  AI &amp; Agents Résumé
                </a>
                <a
                  href={RESUMES.mlops.localPath}
                  download={RESUMES.mlops.filename}
                  className="btn-ghost"
                >
                  <Download className="size-4" strokeWidth={1.5} />
                  ML &amp; MLOps Résumé
                </a>
              </div>

              <div
                className="kb-fade mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-muted-foreground"
                style={{ animationDelay: "480ms" }}
              >
                <span className="font-mono uppercase tracking-[0.08em]">Drive mirrors:</span>
                <a
                  href={RESUMES.aiAgents.driveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline inline-flex items-center gap-1 text-foreground transition-colors hover:text-primary"
                >
                  {RESUMES.aiAgents.label}
                  <ExternalLink className="size-3" strokeWidth={1.5} />
                </a>
                <a
                  href={RESUMES.mlops.driveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline inline-flex items-center gap-1 text-foreground transition-colors hover:text-primary"
                >
                  {RESUMES.mlops.label}
                  <ExternalLink className="size-3" strokeWidth={1.5} />
                </a>
              </div>

              <div className="kb-fade mt-5" style={{ animationDelay: "520ms" }}>
                <CopyEmail />
              </div>
            </div>

            <div className="kb-fade relative mx-auto w-full max-w-[320px] lg:max-w-none" style={{ animationDelay: "260ms" }}>
              <div className="relative rounded-3xl border border-hairline bg-card p-2 shadow-tile-hover">
                <TechieAvatar />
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
          <div className="shell relative mt-12 lg:mt-20">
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
                actionHref="https://github.com/Kushagra651"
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
                actionHref="https://kushagrabhargava.substack.com"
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
                    I&apos;m an Information Science &amp; Engineering undergraduate at Dayananda
                    Sagar College of Engineering, Bengaluru (CGPA 8.58, 2023–2027), focused on
                    applied AI, MLOps, and multi-agent systems. During my ML Engineer internship at
                    Fitin (Jan–Mar 2026), I lifted customer churn ROC-AUC from 0.73 to 0.91 and
                    automated batch scoring with Airflow, Docker Compose, and GitHub Actions.
                  </p>
                  <p className="mt-4 text-[17px] text-body-text sm:text-[18px]">
                    Outside shipping production pipelines, I contribute to open-source ML libraries
                    (pgmpy, skpro, Giskard AI) and write technical deep-dives on Substack. I&apos;m
                    actively open to engineering collaborations, AI/ML/MLOps internships, full-time
                    roles, and applied research.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href="https://github.com/pgmpy/pgmpy/pull/3489"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2.5 rounded-full border border-hairline bg-primary-soft px-4 py-2.5 text-[13px] font-medium text-foreground transition-colors duration-200 hover:border-primary"
                    >
                      <AvailabilityDot />
                      pgmpy · GeneralizedStructureScore (PR #3489)
                      <ArrowUpRight className="size-4" strokeWidth={1.5} />
                    </a>
                    <a
                      href="https://github.com/Giskard-AI/giskard/pull/2440"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2.5 rounded-full border border-hairline bg-card px-4 py-2.5 text-[13px] font-medium text-foreground transition-colors duration-200 hover:border-primary"
                    >
                      Giskard AI · Bias LLM Judge (PR #2440)
                      <ArrowUpRight className="size-4" strokeWidth={1.5} />
                    </a>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={80}>
                <dl className="grid gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline">
                  {[
                    {
                      label: "Experience",
                      lines: [
                        "ML Engineer Intern @ Fitin · Jan–Mar 2026",
                        "Churn ROC-AUC 0.73 → 0.91 · Airflow, Docker, CI/CD",
                      ],
                    },
                    {
                      label: "Open Source",
                      lines: [
                        "pgmpy — GeneralizedStructureScore (PR #3489, In Review)",
                        "skpro — Histogram docstring & doctest CI (PR #1101, Merged)",
                        "Giskard AI — Bias LLM Judge (PR #2440)",
                      ],
                    },
                    {
                      label: "Education",
                      lines: [
                        "B.E. Information Science & Engineering",
                        "DSCE Bengaluru · CGPA 8.58 / 10 · 2023–2027",
                      ],
                    },
                    {
                      label: "Open To",
                      lines: [
                        "Collaborations · Internships · Full-Time · Applied Research",
                        "AI / ML / MLOps / Agentic Systems · Remote & Relocation",
                      ],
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
              <h2 className="display-1 relative mx-auto mt-6 max-w-[16ch] text-balance">
                Let&apos;s build something that ships.
              </h2>
              <p className="relative mx-auto mt-6 max-w-[56ch] text-[17px] text-body-text">
                Open to AI/ML/MLOps internships, full-time roles, research collaborations, and
                building agentic systems. Send a note — I reply to every genuine message.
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
                  href={RESUMES.aiAgents.localPath}
                  download={RESUMES.aiAgents.filename}
                  className="btn-ghost h-[52px] w-full sm:w-auto"
                >
                  <Download className="size-4" strokeWidth={1.5} />
                  AI &amp; Agents Résumé
                </a>
                <a
                  href={RESUMES.mlops.localPath}
                  download={RESUMES.mlops.filename}
                  className="btn-ghost h-[52px] w-full sm:w-auto"
                >
                  <Download className="size-4" strokeWidth={1.5} />
                  ML &amp; MLOps Résumé
                </a>
              </div>

              <div className="relative mt-5 flex flex-wrap items-center justify-center gap-4 text-[12px] text-muted-foreground">
                <a
                  href={RESUMES.aiAgents.driveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline inline-flex items-center gap-1 transition-colors hover:text-primary"
                >
                  View AI &amp; Agents on Drive
                  <ExternalLink className="size-3" strokeWidth={1.5} />
                </a>
                <span aria-hidden>·</span>
                <a
                  href={RESUMES.mlops.driveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline inline-flex items-center gap-1 transition-colors hover:text-primary"
                >
                  View ML &amp; MLOps on Drive
                  <ExternalLink className="size-3" strokeWidth={1.5} />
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
