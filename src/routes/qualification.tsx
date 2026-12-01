import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { certifications, education, work, type Certification } from "@/lib/portfolio-data";
import { GraduationCap, Briefcase, Award, ExternalLink, Eye, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import certSoftwareEngineer from "@/assets/certs/cert-software-engineer.png";
import certSqlAdvanced from "@/assets/certs/cert-sql-advanced.png";
import certProblemSolvingIntermediate from "@/assets/certs/cert-problem-solving-intermediate.png";
import certJsIntermediate from "@/assets/certs/cert-js-intermediate.png";
import certJsBasic from "@/assets/certs/cert-js-basic.png";
import certPythonBasic from "@/assets/certs/cert-python-basic.jpg";
import certSqlBasic from "@/assets/certs/cert-sql-basic.jpg";

const certImages: Record<string, string> = {
  "cert-software-engineer.png": certSoftwareEngineer,
  "cert-sql-advanced.png": certSqlAdvanced,
  "cert-problem-solving-intermediate.png": certProblemSolvingIntermediate,
  "cert-js-intermediate.png": certJsIntermediate,
  "cert-js-basic.png": certJsBasic,
  "cert-python-basic.jpg": certPythonBasic,
  "cert-sql-basic.jpg": certSqlBasic,
};

export const Route = createFileRoute("/qualification")({
  head: () => ({
    meta: [
      { title: "Qualification — Sumaya Akter" },
      {
        name: "description",
        content:
          "Education, work experience, and certifications: Full-Stack Software Engineer at NovaZen, Time Research & Innovation, B.Sc. in CSE from IUBAT, and HackerRank certifications.",
      },
      { property: "og:title", content: "Qualification — Sumaya Akter" },
      {
        property: "og:description",
        content: "Education, professional experience, and certifications.",
      },
    ],
  }),
  component: QualificationPage,
});

function Timeline({
  items,
}: {
  items: { title: string; place: string; period: string; detail: string }[];
}) {
  return (
    <ol className="relative space-y-6 border-l border-border pl-6">
      {items.map((it, i) => (
        <Reveal key={i} as="li" delay={i * 90} className="relative">
          <span className="absolute -left-[33px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-gradient-brand ring-4 ring-background animate-pop" />
          <div className="card-elevated p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-2">
              {it.period}
            </p>
            <h3 className="mt-1 font-display text-lg font-bold">{it.title}</h3>
            <p className="text-sm text-muted-foreground">{it.place}</p>
            <p className="mt-2 text-sm leading-relaxed">{it.detail}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

function QualificationPage() {
  const [previewCert, setPreviewCert] = useState<Certification | null>(null);
  const previewSrc = previewCert?.image ? certImages[previewCert.image] : undefined;

  return (
    <section className="section">
      <div className="container-page">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">
            Qualification
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
            Experience & education
          </h1>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <Reveal delay={80}>
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-gradient-brand p-2.5">
                <Briefcase className="h-5 w-5 text-brand-foreground" />
              </div>
              <h2 className="font-display text-2xl font-bold">Work Experience</h2>
            </div>
            <Timeline items={work} />
          </Reveal>
          <Reveal delay={160}>
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-gradient-brand p-2.5">
                <GraduationCap className="h-5 w-5 text-brand-foreground" />
              </div>
              <h2 className="font-display text-2xl font-bold">Education</h2>
            </div>
            <Timeline items={education} />
          </Reveal>
        </div>

        <Reveal delay={200} className="mt-16">
          <div id="certifications" className="scroll-mt-24">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-gradient-brand p-2.5">
                  <Award className="h-5 w-5 text-brand-foreground" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold">Certifications &amp; Awards</h2>
                  <p className="text-xs text-muted-foreground">
                    Click any certificate preview to inspect or verify directly on HackerRank.
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/70 px-3 py-1 text-xs font-semibold text-brand-2">
                <ShieldCheck className="h-3.5 w-3.5" /> {certifications.length} Credentials
              </span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {certifications.map((c, i) => {
                const imgSrc = c.image ? certImages[c.image] : undefined;
                return (
                  <Reveal
                    key={c.title}
                    delay={i * 50}
                    className="card-elevated card-beam group flex flex-col overflow-hidden"
                  >
                    {imgSrc ? (
                      <button
                        type="button"
                        onClick={() => setPreviewCert(c)}
                        aria-label={`Preview ${c.title}`}
                        className="relative aspect-[4/3] w-full overflow-hidden border-b border-border bg-white p-2 text-left cursor-pointer"
                      >
                        <img
                          src={imgSrc}
                          alt={`${c.title} certificate issued by ${c.issuer}`}
                          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-background/85 px-2.5 py-1 text-[10px] font-semibold text-foreground opacity-90 backdrop-blur transition-opacity group-hover:opacity-100">
                          <Eye className="h-3 w-3 text-brand-2" /> Preview
                        </span>
                      </button>
                    ) : (
                      <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center border-b border-border bg-gradient-brand/20 p-4 text-center">
                        <div className="rounded-2xl bg-gradient-brand p-3 shadow-md">
                          <Award className="h-7 w-7 text-brand-foreground" />
                        </div>
                        <p className="mt-2.5 text-xs font-semibold uppercase tracking-wider text-brand-2">
                          {c.issuer}
                        </p>
                      </div>
                    )}

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-brand-2">
                          {c.issuer}
                          {c.earnedDate ? ` · ${c.earnedDate}` : c.year ? ` · ${c.year}` : ""}
                        </p>
                        <h3 className="mt-1.5 font-display text-sm font-bold leading-snug">
                          {c.title}
                        </h3>
                        {c.credentialId && (
                          <p className="mt-1.5 font-mono text-[11px] text-muted-foreground">
                            ID: {c.credentialId}
                          </p>
                        )}
                      </div>

                      {(c.url || imgSrc) && (
                        <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-border/60 pt-3">
                          {c.url && (
                            <a
                              href={c.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-2 story-link"
                            >
                              Verify credential <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                          {imgSrc && (
                            <button
                              type="button"
                              onClick={() => setPreviewCert(c)}
                              className="ml-auto text-xs font-medium text-muted-foreground hover:text-foreground cursor-pointer"
                            >
                              Zoom
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>

      <Dialog open={Boolean(previewCert)} onOpenChange={(open) => !open && setPreviewCert(null)}>
        <DialogContent className="max-w-3xl border-border bg-surface p-5 sm:p-6">
          {previewCert && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-lg sm:text-xl">
                  {previewCert.title}
                </DialogTitle>
                <DialogDescription>
                  Issued by {previewCert.issuer}
                  {previewCert.earnedDate
                    ? ` · Earned on ${previewCert.earnedDate}`
                    : previewCert.year
                      ? ` · ${previewCert.year}`
                      : ""}
                  {previewCert.credentialId ? ` · Credential ID: ${previewCert.credentialId}` : ""}
                </DialogDescription>
              </DialogHeader>
              {previewSrc && (
                <div className="overflow-hidden rounded-xl border border-border bg-white p-2">
                  <img
                    src={previewSrc}
                    alt={`${previewCert.title} certificate`}
                    className="max-h-[70vh] w-full object-contain"
                  />
                </div>
              )}
              {previewCert.url && (
                <div className="flex justify-end">
                  <a
                    href={previewCert.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-4 py-2 text-xs font-semibold text-brand-foreground shadow transition-transform hover:scale-105"
                  >
                    Verify on {previewCert.issuer} <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
