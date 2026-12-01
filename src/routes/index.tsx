import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Download,
  Mail,
  Phone,
  Sparkles,
  Code2,
  Server,
  Zap,
  Star,
  Github,
  Linkedin,
  Cpu,
  MapPin,
  ExternalLink,
  Folder,
  Layers,
  ShieldCheck,
  Briefcase,
  Award,
  GraduationCap,
  ShoppingBag,
  Building2,
  HeartPulse,
  Bot,
  CheckCircle2,
} from "lucide-react";
import portrait from "@/assets/sumaya-portrait.png";
import shomitiImage from "@/assets/shomiti-management-system.png";
import novazenImage from "@/assets/novazen.jpg";
import buildDeskErpImage from "@/assets/builddesk-erp.jpg";
import interviewVerseImage from "@/assets/interviewverse.jpg";
import nexoraCrmImage from "@/assets/nexora-crm.jpg";
import wayfarerImage from "@/assets/wayfarer.jpg";
import {
  aiSkills,
  backendSkills,
  certifications,
  databaseSkills,
  education,
  frontendSkills,
  profile,
  projects,
  stats,
  toolsSkills,
  work,
  type Skill,
} from "@/lib/portfolio-data";
import { Reveal } from "@/components/site/Reveal";
import { RotatingText } from "@/components/site/RotatingText";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sumaya Akter — Full-Stack Software Engineer" },
      {
        name: "description",
        content:
          "Hi, I'm Sumaya Akter — a Full-Stack Software Engineer building scalable applications with Laravel, PHP, Node.js, FastAPI, React, Next.js, and Generative AI.",
      },
      { property: "og:title", content: "Sumaya Akter — Full-Stack Software Engineer" },
      {
        property: "og:description",
        content:
          "Full-Stack Software Engineer crafting scalable backend systems, modern React/Next.js frontends, and AI-powered web applications.",
      },
    ],
  }),
  component: HomePage,
});

const marquee = [
  "Laravel",
  "PHP",
  "Next.js",
  "React",
  "FastAPI",
  "Node.js",
  "PostgreSQL",
  "MySQL",
  "TypeScript",
  "Tailwind CSS",
  "LangChain",
  "RAG",
  "AI Agents",
  "Docker",
  "Redis",
];

const featuredPreviewImages: Record<string, string> = {
  "shomiti-management-system.png": shomitiImage,
  "novazen.jpg": novazenImage,
  "builddesk-erp.jpg": buildDeskErpImage,
  "interviewverse.jpg": interviewVerseImage,
  "nexora-crm.jpg": nexoraCrmImage,
  "wayfarer.jpg": wayfarerImage,
};

const domains = [
  {
    title: "E-Commerce & Fintech",
    detail: "Multi-vendor stores, double-entry Somiti ledgers, SSLCommerz, PayPal, Stripe & bKash.",
    Icon: ShoppingBag,
    accent: "text-brand-2",
  },
  {
    title: "Construction ERP & Ops",
    detail: "Payroll, procurement ledgers, approval workflows, VAT PDF invoicing & RBAC.",
    Icon: Building2,
    accent: "text-brand",
  },
  {
    title: "Healthcare & EdTech",
    detail: "Hospital suites, patient & billing portals, school management & LMS platforms.",
    Icon: HeartPulse,
    accent: "text-emerald-400",
  },
  {
    title: "GenAI & Real-Time Apps",
    detail: "RAG with pgvector, LangGraph agents, WebSockets, SSE & Celery background queues.",
    Icon: Bot,
    accent: "text-gold",
  },
];

type StackTab = "Backend" | "Frontend" | "GenAI & LLM" | "Data & DevOps";

const stackTabs: { key: StackTab; label: string; items: Skill[] }[] = [
  { key: "Backend", label: "Backend & APIs", items: backendSkills },
  { key: "Frontend", label: "Frontend & UI", items: frontendSkills.slice(0, 12) },
  { key: "GenAI & LLM", label: "GenAI & LLM", items: aiSkills },
  {
    key: "Data & DevOps",
    label: "Data & DevOps",
    items: [...databaseSkills.slice(0, 5), ...toolsSkills.slice(0, 7)],
  },
];

function AnimatedStat({ value, label }: { value: string; label: string }) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : "";
  const padWidth = match && match[1].startsWith("0") ? match[1].length : 0;

  const [display, setDisplay] = useState(value);
  const ref = useRef<HTMLDivElement | null>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || !match) return;

    const run = () => {
      if (animatedRef.current) return;
      animatedRef.current = true;
      const start = performance.now();
      const duration = 950;
      const step = (now: number) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = Math.round(eased * target);
        const formatted = padWidth ? String(current).padStart(padWidth, "0") : String(current);
        setDisplay(`${formatted}${suffix}`);
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if (typeof IntersectionObserver === "undefined") {
      run();
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          run();
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [match, padWidth, suffix, target]);

  return (
    <div ref={ref} className="min-w-0">
      <dt className="truncate text-[10px] sm:text-xs uppercase tracking-wider text-muted-foreground">
        {label}
      </dt>
      <dd className="mt-1 font-display text-xl sm:text-2xl md:text-3xl font-bold text-gradient tabular-nums">
        {display}
      </dd>
    </div>
  );
}

function HomePage() {
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const [activeTab, setActiveTab] = useState<StackTab>("Backend");
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 6);
  const currentStack = stackTabs.find((t) => t.key === activeTab) ?? stackTabs[0];

  const handleHeroMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = spotlightRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.background = `radial-gradient(560px circle at ${x}px ${y}px, oklch(0.72 0.18 280 / 0.16), transparent 65%)`;
  };

  return (
    <>
      {/* HERO */}
      <section onMouseMove={handleHeroMove} className="relative overflow-hidden bg-hero">
        <div
          ref={spotlightRef}
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          aria-hidden
        />
        <div className="pointer-events-none absolute -top-32 left-1/4 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-brand/30 blur-3xl animate-blob" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-brand-2/20 blur-3xl animate-blob" />
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.18]" />

        <div className="container-page relative grid items-center gap-12 py-16 sm:py-20 md:grid-cols-2 md:py-28">
          <div className="min-w-0">
            <span
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3.5 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur animate-fade-up"
              style={{ animationDelay: "40ms" }}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Full-Stack Software Engineer · {profile.company}
              <Sparkles className="h-3.5 w-3.5 text-gold" />
            </span>

            <h1
              className="mt-5 font-display text-[2.25rem] leading-[1.06] font-bold sm:text-5xl md:text-6xl lg:text-7xl animate-fade-up"
              style={{ animationDelay: "120ms" }}
            >
              Hello, I&apos;m <span className="text-gradient-animated">{profile.shortName}</span>
              <span className="mt-2 block text-foreground text-xl sm:text-3xl md:text-4xl lg:text-5xl">
                <RotatingText
                  items={[
                    "Full-Stack Engineer",
                    "Backend & API Architect",
                    "Laravel & PHP Specialist",
                    "Next.js & FastAPI Dev",
                    "GenAI & RAG Builder",
                  ]}
                />
              </span>
            </h1>

            <p
              className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg animate-fade-up"
              style={{ animationDelay: "200ms" }}
            >
              I architect and ship production web platforms across{" "}
              <span className="font-medium text-foreground">
                E-Commerce, Construction ERP, Healthcare, Microfinance, and Generative AI
              </span>{" "}
              using Laravel, FastAPI, Node.js, React, Next.js, and RAG pipelines.
            </p>

            <div
              className="mt-8 flex flex-wrap items-center gap-3 animate-fade-up"
              style={{ animationDelay: "280ms" }}
            >
              <Link
                to="/contact"
                className="btn-shine group inline-flex items-center gap-2 rounded-full bg-gradient-brand px-6 py-3 text-sm font-semibold text-brand-foreground shadow-lg transition-transform hover:scale-105 active:scale-95 glow"
              >
                Hire Me{" "}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={profile.cvUrl}
                download={profile.cvFilename}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur transition-all hover:-translate-y-0.5 hover:border-brand/50 hover:bg-secondary"
              >
                <Download className="h-4 w-4" /> Download CV
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface/80 text-muted-foreground backdrop-blur transition-all hover:-translate-y-0.5 hover:border-brand hover:text-foreground"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface/80 text-muted-foreground backdrop-blur transition-all hover:-translate-y-0.5 hover:border-brand hover:text-foreground"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>

            <dl
              className="mt-10 grid grid-cols-3 gap-3 sm:gap-4 border-t border-border pt-6 animate-fade-up"
              style={{ animationDelay: "360ms" }}
            >
              {stats.map((s) => (
                <AnimatedStat key={s.label} value={s.value} label={s.label} />
              ))}
            </dl>
          </div>

          {/* Portrait with orbital rings */}
          <div
            className="relative mx-auto w-full max-w-sm sm:max-w-md animate-pop"
            style={{ animationDelay: "180ms" }}
          >
            <div className="absolute inset-0 rounded-[40%] bg-gradient-brand opacity-30 blur-3xl" />
            <div className="absolute -inset-3 rounded-[40%] bg-gradient-brand opacity-35 blur-2xl animate-pulse-slow" />

            <div
              className="pointer-events-none absolute -inset-6 hidden sm:block rounded-full border border-dashed border-brand/30 animate-spin-slow"
              aria-hidden
            >
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-brand shadow-[0_0_12px_var(--brand)]" />
              <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-brand-2 shadow-[0_0_12px_var(--brand-2)]" />
            </div>
            <div
              className="pointer-events-none absolute -inset-2 hidden sm:block rounded-full border border-brand-2/20 animate-spin-reverse"
              aria-hidden
            />

            <div className="relative aspect-square overflow-hidden rounded-[40%] border border-border bg-surface glow animate-float">
              <img
                src={portrait}
                alt="Portrait of Sumaya Akter, Full-Stack Software Engineer"
                width={1024}
                height={1024}
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-background/55 to-transparent" />
            </div>

            <div className="absolute bottom-2 left-2 sm:-bottom-4 sm:-left-4 max-w-[72%] rounded-2xl border border-border bg-surface/90 p-3 sm:p-4 backdrop-blur shadow-card animate-float-slow">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-gradient-brand p-2 shrink-0">
                  <Code2 className="h-5 w-5 text-brand-foreground" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] sm:text-xs text-muted-foreground">Currently</p>
                  <p className="truncate text-xs sm:text-sm font-semibold">
                    Full-Stack · {profile.company}
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute top-2 right-2 sm:-top-3 sm:-right-3 rounded-2xl border border-border bg-surface/90 p-3 backdrop-blur shadow-card animate-float">
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 text-gold" />
                <span className="text-xs font-semibold">3+ yrs</span>
              </div>
            </div>

            <div className="hidden sm:flex absolute bottom-8 -right-6 items-center gap-2 rounded-2xl border border-border bg-surface/90 px-3.5 py-2.5 backdrop-blur shadow-card animate-float-slow">
              <Cpu className="h-4 w-4 text-brand-2" />
              <span className="text-xs font-semibold">GenAI · RAG</span>
            </div>
          </div>
        </div>

        {/* Marquee */}
        <div className="relative border-y border-border bg-surface/30 py-4 backdrop-blur">
          <div className="marquee">
            <div className="marquee-track">
              {[...marquee, ...marquee].map((t, i) => (
                <span key={i} className="marquee-item">
                  <Zap className="h-3.5 w-3.5 text-brand-2" /> {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTION DOMAINS & INTERACTIVE STACK */}
      <section className="section">
        <div className="container-page">
          <Reveal className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-brand">
                Engineering Scope
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
                Domains &amp; Core Tech Stack
              </h2>
            </div>
            <Link
              to="/skills"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-2 story-link"
            >
              View full skills matrix <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* Production Domains */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
              {domains.map((d, i) => {
                const Icon = d.Icon;
                return (
                  <Reveal
                    key={d.title}
                    delay={i * 70}
                    className="card-elevated card-beam flex flex-col justify-between p-5"
                  >
                    <div>
                      <div className="inline-flex rounded-xl border border-border bg-background/50 p-2.5">
                        <Icon className={`h-5 w-5 ${d.accent}`} />
                      </div>
                      <h3 className="mt-3.5 font-display text-base font-bold">{d.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                        {d.detail}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            {/* Interactive Stack Switcher */}
            <Reveal
              delay={120}
              className="card-elevated flex flex-col justify-between p-6 lg:col-span-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-2">
                      Interactive Stack
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold">
                      Tools I ship production code with
                    </h3>
                  </div>
                  <div
                    className="flex flex-wrap gap-1.5"
                    role="tablist"
                    aria-label="Tech stack categories"
                  >
                    {stackTabs.map((tab) => (
                      <button
                        key={tab.key}
                        role="tab"
                        aria-selected={activeTab === tab.key}
                        onClick={() => setActiveTab(tab.key)}
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                          activeTab === tab.key
                            ? "bg-gradient-brand text-brand-foreground shadow-md"
                            : "border border-border bg-background/50 text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div
                  key={activeTab}
                  className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 animate-fade-up"
                >
                  {currentStack.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between gap-2 rounded-xl border border-border bg-background/40 px-3 py-2.5 text-xs transition-colors hover:border-brand/40"
                    >
                      <span className="truncate font-semibold text-foreground">{skill.name}</span>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                          skill.level === "Advanced"
                            ? "bg-brand/20 text-brand-2"
                            : "bg-secondary text-muted-foreground"
                        }`}
                      >
                        {skill.level === "Advanced" ? "Adv" : "Int"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
                <span>
                  From REST &amp; RBAC backends to vector search &amp; cPanel/Docker deploys
                </span>
                <Link to="/skills" className="font-semibold text-brand-2 story-link">
                  All 50+ skills →
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="container-page">
        <div className="section-divider" />
      </div>

      {/* FEATURED WORK SHOWCASE */}
      <section className="section">
        <div className="container-page">
          <Reveal className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-brand">
                Featured Work
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
                Selected builds that ship &amp; scale
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                Live production deployments, full-stack enterprise systems, and AI/LLM applications
                with verified codebases.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-2 story-link"
            >
              View all {projects.length} projects <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((p, i) => {
              const imgSrc = p.image ? featuredPreviewImages[p.image] : undefined;
              return (
                <Reveal
                  key={p.title}
                  delay={i * 70}
                  as="article"
                  className="card-elevated card-beam group flex h-full flex-col overflow-hidden"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-gradient-brand">
                    {imgSrc ? (
                      <img
                        src={imgSrc}
                        alt={`${p.title} preview`}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <>
                        <div
                          className="absolute inset-0 opacity-30 transition-opacity duration-500 group-hover:opacity-45"
                          style={{
                            backgroundImage:
                              "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.45), transparent 45%), radial-gradient(circle at 80% 80%, rgba(0,0,0,0.45), transparent 45%)",
                          }}
                        />
                        <Folder className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 text-brand-foreground/85 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6" />
                      </>
                    )}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-background/50 to-transparent" />
                    <span className="absolute left-3 top-3 rounded-full bg-background/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-foreground backdrop-blur">
                      {p.category}
                    </span>
                    {p.liveUrl && (
                      <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-background/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-400 backdrop-blur">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />{" "}
                        Live
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-lg font-bold leading-snug transition-colors group-hover:text-brand-2">
                      {p.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                      {p.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {p.tags.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-secondary px-2 py-0.5 text-[11px] text-muted-foreground"
                        >
                          #{t}
                        </span>
                      ))}
                      {p.tags.length > 4 && (
                        <span className="rounded-md bg-secondary/70 px-2 py-0.5 text-[11px] text-muted-foreground">
                          +{p.tags.length - 4}
                        </span>
                      )}
                    </div>
                    <div className="mt-auto flex items-center gap-4 pt-4">
                      {p.url && (
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-2 story-link"
                        >
                          <Github className="h-3.5 w-3.5" /> Code{" "}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      {p.liveUrl && (
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground/90 hover:text-brand-2 story-link"
                        >
                          Live Demo <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CAREER & CREDENTIALS SNAPSHOT */}
      <section className="section bg-surface/40">
        <div className="container-page">
          <Reveal className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-brand">
                Experience &amp; Credentials
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
                Career journey &amp; certifications
              </h2>
            </div>
            <Link
              to="/qualification"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-2 story-link"
            >
              Full timeline &amp; certificates <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Compact Experience Timeline */}
            <div className="space-y-4 lg:col-span-7">
              {work.map((item, i) => (
                <Reveal
                  key={`${item.place}-${item.period}`}
                  delay={i * 75}
                  className="card-elevated card-beam p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-brand text-brand-foreground">
                        <Briefcase className="h-4 w-4" />
                      </span>
                      <div>
                        <h3 className="font-display text-base font-bold">{item.title}</h3>
                        <p className="text-xs font-medium text-muted-foreground">{item.place}</p>
                      </div>
                    </div>
                    <span className="rounded-full border border-border bg-background/60 px-3 py-1 text-[11px] font-semibold text-brand-2">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                    {item.detail}
                  </p>
                </Reveal>
              ))}
            </div>

            {/* Education & Certifications Bento */}
            <div className="flex flex-col gap-5 lg:col-span-5">
              <Reveal delay={100} className="card-elevated card-beam p-6">
                <div className="flex items-center gap-2.5">
                  <div className="rounded-xl bg-gradient-brand p-2">
                    <GraduationCap className="h-4 w-4 text-brand-foreground" />
                  </div>
                  <h3 className="font-display text-lg font-bold">Education</h3>
                </div>
                <div className="mt-4 space-y-3">
                  {education.slice(0, 2).map((edu) => (
                    <div
                      key={edu.title}
                      className="rounded-xl border border-border bg-background/40 p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-brand-2">
                        <span>{edu.period}</span>
                        <span>{edu.detail}</span>
                      </div>
                      <p className="mt-1 text-sm font-semibold">{edu.title}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{edu.place}</p>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={180} className="card-elevated card-beam flex-1 p-6">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="rounded-xl bg-gradient-brand p-2">
                      <Award className="h-4 w-4 text-brand-foreground" />
                    </div>
                    <h3 className="font-display text-lg font-bold">Verified Certifications</h3>
                  </div>
                  <span className="rounded-full bg-brand/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-2">
                    {certifications.length} Awards
                  </span>
                </div>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                  {certifications.map((cert) => {
                    const meta = `${cert.issuer}${cert.year ? ` · ${cert.year}` : ""}`;
                    if (cert.url) {
                      return (
                        <li key={cert.title}>
                          <a
                            href={cert.url}
                            target="_blank"
                            rel="noreferrer"
                            className="group flex items-center gap-2 rounded-lg border border-border/60 bg-background/35 px-3 py-2 text-xs text-muted-foreground transition-colors hover:border-brand/50 hover:bg-background/65"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-brand-2" />
                            <span className="truncate font-medium text-foreground group-hover:text-brand-2 transition-colors">
                              {cert.title}
                            </span>
                            <span className="ml-auto flex shrink-0 items-center gap-1.5 text-[10px] font-medium text-muted-foreground">
                              {meta}
                              <ExternalLink className="h-3 w-3 text-brand-2 opacity-75 group-hover:opacity-100" />
                            </span>
                          </a>
                        </li>
                      );
                    }
                    return (
                      <li
                        key={cert.title}
                        className="flex items-center gap-2 rounded-lg border border-border/60 bg-background/35 px-3 py-2 text-xs text-muted-foreground"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-brand-2" />
                        <span className="truncate font-medium text-foreground">{cert.title}</span>
                        <span className="ml-auto shrink-0 text-[10px] font-medium text-muted-foreground">
                          {meta}
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-4 border-t border-border pt-3 text-right">
                  <Link
                    to="/qualification"
                    hash="certifications"
                    className="text-xs font-semibold text-brand-2 story-link"
                  >
                    View all certificates →
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* BIOGRAPHY */}
      <section className="section">
        <div className="container-page grid gap-10 md:grid-cols-3">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">About Me</p>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
              Crafted with purpose
            </h2>
            <div className="mt-6 space-y-2.5 text-sm text-muted-foreground">
              <div className="flex items-center gap-2.5">
                <Layers className="h-4 w-4 text-brand-2 shrink-0" />
                <span>Backend-first clean architecture</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Cpu className="h-4 w-4 text-brand shrink-0" />
                <span>Generative AI, RAG &amp; Agents</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-gold shrink-0" />
                <span>JWT/OAuth RBAC &amp; technical SEO</span>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120} className="md:col-span-2">
            <blockquote className="rounded-2xl border border-brand/25 bg-surface/60 p-5 text-sm sm:text-base font-medium italic text-foreground">
              &ldquo;{profile.tagline}&rdquo;
            </blockquote>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">{profile.bio}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <a
                href={profile.phoneHref}
                className="card-elevated card-beam flex items-center gap-3 p-4 min-w-0"
              >
                <div className="rounded-xl bg-secondary p-2.5 shrink-0">
                  <Phone className="h-5 w-5 text-brand-2" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Phone</p>
                  <p className="truncate text-sm font-semibold">{profile.phoneDisplay}</p>
                </div>
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="card-elevated card-beam flex items-center gap-3 p-4 min-w-0"
              >
                <div className="rounded-xl bg-secondary p-2.5 shrink-0">
                  <Mail className="h-5 w-5 text-brand" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="truncate text-sm font-semibold">{profile.email}</p>
                </div>
              </a>
              <div className="card-elevated card-beam flex items-center gap-3 p-4 min-w-0">
                <div className="rounded-xl bg-secondary p-2.5 shrink-0">
                  <MapPin className="h-5 w-5 text-gold" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Location</p>
                  <p className="truncate text-sm font-semibold">{profile.shortLocation}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHAT I DO PREVIEW */}
      <section className="section bg-surface/40">
        <div className="container-page">
          <Reveal className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-brand">Services</p>
              <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
                How I can help your team
              </h2>
            </div>
            <Link to="/services" className="text-sm font-semibold text-brand-2 story-link">
              View all services →
            </Link>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <Reveal
              delay={80}
              className="card-elevated card-beam p-6 group relative overflow-hidden"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand/20 blur-2xl transition-transform duration-500 group-hover:scale-125" />
              <div className="inline-flex rounded-xl bg-gradient-brand p-3 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                <Code2 className="h-6 w-6 text-brand-foreground" />
              </div>
              <h3 className="mt-4 text-xl font-semibold">Frontend Development</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Responsive, SEO-friendly interfaces with React, Next.js, TypeScript, and Tailwind
                CSS — built for speed and clarity.
              </p>
            </Reveal>
            <Reveal
              delay={160}
              className="card-elevated card-beam p-6 group relative overflow-hidden"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-2/20 blur-2xl transition-transform duration-500 group-hover:scale-125" />
              <div className="inline-flex rounded-xl bg-gradient-brand p-3 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                <Server className="h-6 w-6 text-brand-foreground" />
              </div>
              <h3 className="mt-4 text-xl font-semibold">Backend Development</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Scalable APIs and clean architectures with Laravel, PHP, FastAPI, and Node.js —
                PostgreSQL, MySQL, Redis, and RBAC.
              </p>
            </Reveal>
            <Reveal
              delay={240}
              className="card-elevated card-beam p-6 group relative overflow-hidden"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand/20 blur-2xl transition-transform duration-500 group-hover:scale-125" />
              <div className="inline-flex rounded-xl bg-gradient-brand p-3 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                <Cpu className="h-6 w-6 text-brand-foreground" />
              </div>
              <h3 className="mt-4 text-xl font-semibold">GenAI &amp; Full-Stack Systems</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Integrating OpenAI, RAG, pgvector, LangChain, and AI agents with real-time
                WebSockets/SSE and production deployment.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container-page">
          <Reveal className="relative overflow-hidden rounded-3xl border border-border bg-gradient-brand p-8 text-center sm:p-10 md:p-16 glow">
            <div className="pointer-events-none absolute -top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-white/20 blur-3xl animate-pulse-slow" />
            <div className="pointer-events-none absolute -bottom-16 -right-12 h-56 w-56 rounded-full bg-white/15 blur-3xl animate-blob" />
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-20" />
            <h2 className="relative font-display text-2xl sm:text-3xl md:text-4xl font-bold text-brand-foreground">
              Have a project or role in mind?
            </h2>
            <p className="relative mx-auto mt-3 max-w-xl text-sm sm:text-base text-brand-foreground/85">
              Let&apos;s build something fast, secure, and intelligent together.
            </p>
            <div className="relative mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/contact"
                className="btn-shine inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-transform hover:scale-105 active:scale-95"
              >
                Start a conversation <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={profile.cvUrl}
                download={profile.cvFilename}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-brand-foreground backdrop-blur transition-colors hover:bg-white/20"
              >
                <Download className="h-4 w-4" /> Download CV
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
