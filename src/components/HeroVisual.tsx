"use client";

import { useRef, type MouseEvent } from "react";
import { BoltIcon, CheckIcon, MailIcon } from "@/components/Icons";

/**
 * Interactive browser showcase with a subtle pointer-tracked tilt.
 * Updates transform directly on the DOM via rAF so there are no re-renders per frame.
 */
export function HeroVisual() {
  const cardRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef(0);
  const pendingRef = useRef<{ x: number; y: number } | null>(null);

  const canTilt = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!canTilt()) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    pendingRef.current = { x, y };

    if (!frameRef.current) {
      frameRef.current = window.requestAnimationFrame(() => {
        frameRef.current = 0;
        const card = cardRef.current;
        const coords = pendingRef.current;
        if (!card || !coords) return;
        card.style.transform = `rotateY(${coords.x * 7}deg) rotateX(${-coords.y * 7}deg) translate3d(0, -4px, 0)`;
      });
    }
  };

  const handleLeave = () => {
    const card = cardRef.current;
    if (card) card.style.transform = "";
  };

  const bars = [34, 48, 42, 64, 58, 82, 96];

  return (
    <div
      className="relative mx-auto w-full max-w-lg lg:max-w-none"
      style={{ perspective: "1200px" }}
      aria-hidden="true"
    >
      {/* Ambient halo */}
      <div
        className="pointer-events-none absolute -inset-6 rounded-[2.5rem] opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, rgba(37,99,235,0.45), transparent 60%), radial-gradient(circle at 80% 80%, rgba(20,184,166,0.3), transparent 60%)",
        }}
      />

      <div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="relative transition-transform duration-300 ease-out will-change-transform"
      >
        <div className="overflow-hidden rounded-2xl border border-white/15 bg-white text-navy-900 shadow-2xl shadow-blue-950/40">
          {/* Browser chrome */}
          <div className="flex items-center gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <div className="flex flex-1 items-center justify-center">
              <span className="flex items-center gap-1.5 rounded-md bg-white px-4 py-1 font-sans text-[11px] font-medium text-slate-600 ring-1 ring-slate-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                yourbusiness.co.uk
              </span>
            </div>
            <span className="hidden w-10 sm:block" />
          </div>

          {/* Mini site preview */}
          <div className="bg-gradient-to-b from-white via-blue-50/40 to-slate-50 px-5 pb-5 pt-4 sm:px-7 sm:pb-6 sm:pt-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-navy-900 text-[9px] font-black text-white">
                  B
                </span>
                <span className="text-xs font-extrabold tracking-tight text-navy-900">BrandCo</span>
              </div>
              <div className="hidden items-center gap-4 text-[10px] font-semibold text-slate-500 sm:flex">
                <span>Services</span>
                <span>Work</span>
                <span>About</span>
              </div>
              <span className="rounded-md bg-navy-900 px-2.5 py-1 text-[10px] font-semibold text-white">
                Get a Quote
              </span>
            </div>

            <div className="mt-7 grid grid-cols-[1.2fr_0.8fr] items-center gap-4">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2 py-0.5 text-[9px] font-bold text-accent-dark">
                  <span className="h-1 w-1 rounded-full bg-accent" />
                  Trusted UK Local Business
                </span>
                <p className="mt-2.5 font-display text-lg font-bold leading-tight tracking-tight text-navy-900 sm:text-2xl">
                  Built to turn clicks into customers.
                </p>
                <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
                  Fast, mobile-first and ready to rank on Google.
                </p>
                <div className="mt-4 flex items-center gap-2">
                  <span className="rounded-lg bg-accent px-3 py-1.5 text-[10px] font-bold text-white shadow-sm shadow-accent/30">
                    Book a Call
                  </span>
                  <span className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[10px] font-semibold text-navy-800">
                    Our Work
                  </span>
                </div>
              </div>

              {/* Mini analytics card */}
              <div className="rounded-xl border border-slate-100 bg-white p-3 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                    Enquiries
                  </span>
                  <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 text-[9px] font-bold text-emerald-600">
                    +42%
                  </span>
                </div>
                <div className="mt-3 flex h-14 items-end gap-1.5">
                  {bars.map((height, i) => (
                    <div key={i} className="flex flex-1 items-end self-stretch">
                      <span
                        className={`w-full rounded-t-sm ${
                          i === bars.length - 1
                            ? "bg-gradient-to-t from-accent to-sky-400"
                            : "bg-blue-100"
                        }`}
                        style={{ height: `${height}%` }}
                      />
                    </div>
                  ))}
                </div>
                <p className="mt-2 text-[9px] font-medium text-slate-400">Last 7 months</p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2.5 border-t border-slate-100 pt-4">
              {["Fast loading", "Mobile-first", "SEO-ready"].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-2 py-2 ring-1 ring-slate-100"
                >
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckIcon className="h-2.5 w-2.5" />
                  </span>
                  <span className="text-[10px] font-semibold text-navy-800">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating glass badge — Core Web Vitals */}
        <div className="animate-float absolute -right-3 -top-7 hidden w-52 rounded-2xl border border-white/60 bg-white/90 p-3.5 shadow-xl shadow-blue-950/15 backdrop-blur-md sm:block">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100">
              <BoltIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-bold text-navy-900">Core Web Vitals</p>
              <p className="text-[10px] font-semibold text-emerald-600">Optimised for speed</p>
            </div>
          </div>
          <div className="mt-3 flex gap-1">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span
                key={i}
                className={`h-1.5 flex-1 rounded-full ${i < 5 ? "bg-emerald-400" : "bg-sky-400"}`}
              />
            ))}
          </div>
        </div>

        {/* Floating dark card — new enquiry */}
        <div
          className="animate-float absolute -bottom-8 -left-3 hidden items-center gap-3 rounded-2xl border border-white/15 bg-navy-800/95 px-4 py-3.5 text-white shadow-xl shadow-black/30 backdrop-blur-md sm:flex"
          style={{ animationDelay: "-2.5s" }}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/25 text-sky-300 ring-1 ring-sky-400/20">
            <MailIcon className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs font-semibold text-white">New project enquiry</p>
            <p className="mt-0.5 text-[11px] text-slate-300">Just now · UK business</p>
          </div>
          <span className="pulse-dot ml-1 h-2 w-2 rounded-full bg-teal" />
        </div>
      </div>
    </div>
  );
}
