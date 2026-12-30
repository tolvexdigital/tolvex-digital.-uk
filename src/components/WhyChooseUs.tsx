import Link from "next/link";
import {
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  LayersIcon,
  PoundIcon,
  TargetIcon,
} from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { whyChooseUs } from "@/lib/site";
import { arrowMotion, buttonWhite } from "@/lib/ui";

const icons = [ClockIcon, PoundIcon, LayersIcon, TargetIcon];
const iconStyles = [
  "from-blue-500/25 to-sky-500/10 text-sky-300 ring-sky-400/20",
  "from-teal/25 to-emerald-500/10 text-teal ring-teal/20",
  "from-indigo-500/25 to-blue-500/10 text-indigo-300 ring-indigo-400/20",
  "from-sky-500/25 to-blue-600/10 text-sky-300 ring-sky-400/20",
];

export function WhyChooseUs() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-28"
      aria-labelledby="about-heading"
    >
      <div className="bg-grid grid-fade pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="animate-glow pointer-events-none absolute -left-40 top-1/4 h-[30rem] w-[30rem] rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, #2563EB 0%, transparent 68%)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/30 to-transparent"
        aria-hidden="true"
      />

      <div className="container-page relative">
        <div className="grid gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:items-center lg:gap-16">
          <Reveal direction="left">
            <SectionHeading
              id="about-heading"
              eyebrow="Why Tolvex Digital"
              title={
                <>
                  A UK digital partner you can{" "}
                  <span className="text-gradient-light">actually rely on</span>
                </>
              }
              description="We keep things simple: well-built websites, honest advice and dependable support that helps small and medium-sized businesses compete online."
              light
            />
            <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
              Whether you are launching your first business website or refreshing an ageing
              one, you work directly with a dedicated team that cares about speed, clarity
              and measurable enquiries.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-semibold text-slate-200">
              {["No lock-in contracts", "Clear GBP quotes", "UK market focus"].map((label) => (
                <span key={label} className="inline-flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-teal/15 text-teal">
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  {label}
                </span>
              ))}
            </div>

            <Link href="/#contact" className={`${buttonWhite} mt-9`}>
              Book a Free Call
              <ArrowRightIcon className={`h-4 w-4 ${arrowMotion}`} />
            </Link>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2">
            {whyChooseUs.map((item, index) => {
              const Icon = icons[index];
              return (
                <Reveal key={item.title} delay={index * 90} direction="right">
                  <div className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.03] p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-sky-400/35 hover:shadow-xl hover:shadow-blue-950/40 motion-reduce:hover:translate-y-0">
                    <span
                      className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-sky-400/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ring-1 ${iconStyles[index]} transition-transform duration-300 group-hover:scale-110`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-base font-bold text-white">{item.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
