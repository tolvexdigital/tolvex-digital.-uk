"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, CloseIcon } from "@/components/Icons";
import { ProjectMockup } from "@/components/ProjectMockup";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { projects, type Project } from "@/lib/site";
import { arrowMotion, buttonPrimary } from "@/lib/ui";

const canvasBg = {
  school: "from-blue-50 via-slate-50 to-indigo-50",
  trades: "from-teal/10 via-slate-50 to-blue-50",
  retail: "from-stone-100 via-stone-50 to-blue-50/60",
} as const;

export function Work() {
  const [preview, setPreview] = useState<Project | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!preview) return;
    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPreview(null);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [preview]);

  const openPreview = (project: Project, trigger: HTMLElement) => {
    lastTriggerRef.current = trigger;
    setPreview(project);
  };

  return (
    <section id="work" className="bg-white py-20 sm:py-28" aria-labelledby="work-heading">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              id="work-heading"
              eyebrow="Selected Work"
              title={
                <>
                  Clean websites built for{" "}
                  <span className="text-gradient-dark">real results</span>
                </>
              }
              description="A look at the kind of fast, trustworthy online experiences we create for UK organisations."
            />
          </Reveal>
          <Reveal delay={100}>
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-navy-900 shadow-sm transition-colors hover:border-accent/40 hover:text-accent-dark"
            >
              Discuss your project
              <ArrowRightIcon className={`h-4 w-4 ${arrowMotion}`} />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 110}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-accent/30 hover:shadow-2xl hover:shadow-accent/10 motion-reduce:hover:translate-y-0">
                {/* Preview canvas */}
                <div
                  className={`relative overflow-hidden bg-gradient-to-br p-5 ${canvasBg[project.mockup]}`}
                >
                  <div className="dot-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

                  <span className="absolute right-3.5 top-3.5 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-navy-800 shadow-sm backdrop-blur-sm">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        project.liveUrl ? "pulse-dot bg-emerald-500" : "bg-accent"
                      }`}
                    />
                    {project.liveUrl ? "Live site" : "Concept preview"}
                  </span>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${project.title} live website (opens in a new tab)`}
                      className="relative z-[1] block transition-transform duration-500 ease-out group-hover:scale-[1.04] group-hover:-rotate-1 motion-reduce:transition-none"
                    >
                      <ProjectMockup variant={project.mockup} />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={(event) => openPreview(project, event.currentTarget)}
                      aria-label={`Open preview for ${project.title}`}
                      className="relative z-[1] block w-full text-left transition-transform duration-500 ease-out group-hover:scale-[1.04] group-hover:-rotate-1 motion-reduce:transition-none"
                    >
                      <ProjectMockup variant={project.mockup} />
                    </button>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent-dark">
                    {project.category}
                  </p>
                  <h3 className="mt-2.5 text-xl font-bold text-navy-900 transition-colors group-hover:text-accent-dark">
                    {project.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                    {project.outcome}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies and focus">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold text-navy-800"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-2 text-sm font-semibold text-accent-dark transition-colors hover:text-navy-900"
                      >
                        Visit Live Site
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-50 transition-all duration-300 group-hover/link:bg-accent group-hover/link:text-white">
                          <ArrowUpRightIcon className="h-4 w-4" />
                        </span>
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={(event) => openPreview(project, event.currentTarget)}
                        className="group/link inline-flex items-center gap-2 text-sm font-semibold text-accent-dark transition-colors hover:text-navy-900"
                      >
                        View Preview
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-50 transition-all duration-300 group-hover/link:bg-accent group-hover/link:text-white">
                          <ArrowUpRightIcon className="h-4 w-4" />
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {preview ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-navy-950/75 p-4 backdrop-blur-sm"
          onClick={() => setPreview(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="preview-title"
            className="modal-panel max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl sm:p-7"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent-dark">
                  {preview.category}
                </p>
                <h3 id="preview-title" className="mt-1.5 text-2xl font-bold text-navy-900">
                  {preview.title}
                </h3>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setPreview(null)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-navy-900 transition-colors hover:bg-slate-100"
                aria-label="Close preview"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className={`mt-6 rounded-2xl bg-gradient-to-br p-4 ${canvasBg[preview.mockup]}`}>
              <ProjectMockup variant={preview.mockup} large />
            </div>

            <p className="mt-6 text-sm leading-relaxed text-slate-600 sm:text-base">
              {preview.outcome}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
              <ul className="flex flex-wrap gap-2">
                {preview.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-navy-800"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              {preview.liveUrl ? (
                <a
                  href={preview.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonPrimary}
                >
                  Visit Live Site
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              ) : (
                <Link
                  href="/#contact"
                  onClick={() => setPreview(null)}
                  className={buttonPrimary}
                >
                  Request a Similar Site
                  <ArrowRightIcon className={`h-4 w-4 ${arrowMotion}`} />
                </Link>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
