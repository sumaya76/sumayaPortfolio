import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { profile, projects, type Project } from "@/lib/portfolio-data";
import { ExternalLink, Folder, Github, Sparkles } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import shomitiImage from "@/assets/shomiti-management-system.png";
import DocumentImage from "@/assets/document_management.png";
import LabishImage from "@/assets/Hotel management.jpg";
import EcommerceFrontendImage from "@/assets/ecommerce-frontend.png";
import EcommerceFurnitureImage from "@/assets/ecommerce_furniture.jpg";
import EcommerceFoodImage from "@/assets/ecommerce_food.png";
import LearnHubImage from "@/assets/learnHub.png";
import PersonalPortfolioImage from "@/assets/Personal Portfolio.png";
import ThreeDPortfolioImage from "@/assets/3D Portfolio.png";
import GitHubProfilesImage from "@/assets/GitHub Profiles.jpg";
import EnglishDictionaryImage from "@/assets/English Dictionary.png";
import FoodSearchAppImage from "@/assets/Food Search App.jpg";
import CurrencyConverterImage from "@/assets/Currency Converter.png";
import CountdownTimerImage from "@/assets/Countdown Timer.png";
import SmartMealImage from "@/assets/SmartMeal.png";
import ResumeBuilderImage from "@/assets/Resumebuilder.png";
import NovazenImage from "@/assets/novazen.jpg";
import BuildDeskErpImage from "@/assets/builddesk-erp.jpg";
import InterviewVerseImage from "@/assets/interviewverse.jpg";
import NexoraCrmImage from "@/assets/nexora-crm.jpg";
import WayfarerImage from "@/assets/wayfarer.jpg";

const projectImageMap: Record<string, string> = {
  "novazen.jpg": NovazenImage,
  "builddesk-erp.jpg": BuildDeskErpImage,
  "interviewverse.jpg": InterviewVerseImage,
  "nexora-crm.jpg": NexoraCrmImage,
  "wayfarer.jpg": WayfarerImage,
  "shomiti-management-system.png": shomitiImage,
  "document_management.png": DocumentImage,
  "Hotel management.jpg": LabishImage,
  "ecommerce-frontend.png": EcommerceFrontendImage,
  "ecommerce_furniture.jpg": EcommerceFurnitureImage,
  "ecommerce_food.png": EcommerceFoodImage,
  "learnHub.png": LearnHubImage,
  "personal-portfolio.png": PersonalPortfolioImage,
  "3d-portfolio.png": ThreeDPortfolioImage,
  "GitHub Profiles.jpg": GitHubProfilesImage,
  "English Dictionary.png": EnglishDictionaryImage,
  "Food Search App.jpg": FoodSearchAppImage,
  "Currency Converter.png": CurrencyConverterImage,
  "Countdown Timer.png": CountdownTimerImage,
  "SmartMeal.png": SmartMealImage,
  "Resumebuilder.png": ResumeBuilderImage,
};

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Sumaya Akter" },
      {
        name: "description",
        content:
          "Selected work by Sumaya Akter: AI & LLM apps, ERP & management systems, e-commerce platforms, and full-stack web apps built with Laravel, FastAPI, Next.js, and React.",
      },
      { property: "og:title", content: "Projects — Sumaya Akter" },
      {
        property: "og:description",
        content:
          "Full-stack, backend, and AI engineering projects across recruitment, healthcare, microfinance, ERP, education, and e-commerce.",
      },
    ],
  }),
  component: ProjectsPage,
});

const filters = [
  "All",
  "AI & LLM",
  "Management",
  "E-commerce",
  "Educations",
  "Career & Productivity",
  "Portfolio",
  "Apps",
] as const;
type Filter = (typeof filters)[number];

function ProjectsPage() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <section className="section">
      <div className="container-page">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand">Projects</p>
            <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Most recent work</h1>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-muted-foreground">
              Production-focused full-stack systems, AI/LLM platforms, and web apps from my CV and
              GitHub.
            </p>
          </div>
          <a
            href={`${profile.github}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-brand sm:self-auto"
          >
            <Github className="h-4 w-4" /> All 80+ GitHub Repos
          </a>
        </Reveal>

        <Reveal delay={80} className="mt-8 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-all hover:-translate-y-0.5 active:scale-95 ${
                filter === f
                  ? "bg-gradient-brand text-brand-foreground shadow-lg"
                  : "border border-border bg-surface text-muted-foreground hover:text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p: Project, i) => {
            const imageSrc = p.image ? projectImageMap[p.image] : undefined;

            return (
              <article
                key={p.title}
                className="card-elevated group flex h-full flex-col overflow-hidden animate-fade-up"
                style={{ animationDelay: `${Math.min(i, 8) * 60}ms` }}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-gradient-brand">
                  {imageSrc ? (
                    <img
                      src={imageSrc}
                      alt={`${p.title} screenshot`}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <>
                      <div
                        className="absolute inset-0 opacity-30"
                        style={{
                          backgroundImage:
                            "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.4), transparent 40%), radial-gradient(circle at 80% 80%, rgba(0,0,0,0.4), transparent 40%)",
                        }}
                      />
                      <Folder className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 text-brand-foreground/80 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6" />
                    </>
                  )}
                  <span className="absolute left-3 top-3 rounded-full bg-background/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-foreground backdrop-blur">
                    {p.category}
                  </span>
                  {p.featured && (
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-brand/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-foreground backdrop-blur">
                      <Sparkles className="h-3 w-3" /> Featured
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {p.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-secondary px-2 py-0.5 text-[11px] text-muted-foreground"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto flex flex-wrap items-center gap-4 pt-5">
                    {p.url && (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-2 transition-all hover:gap-2.5 story-link"
                      >
                        <Github className="h-3.5 w-3.5" /> View repo{" "}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground/90 transition-all hover:text-brand-2 story-link"
                      >
                        Live demo <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
