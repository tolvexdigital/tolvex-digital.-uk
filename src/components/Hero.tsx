import type { CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  BoltIcon,
  SmartphoneIcon,
  TargetIcon,
} from "@/components/Icons";
import { HeroVisual } from "@/components/HeroVisual";
import { trustBadges } from "@/lib/site";
import { arrowMotion, buttonOutlineLight, buttonWhite } from "@/lib/ui";

const badgeIcons = [BoltIcon, SmartphoneIcon, TargetIcon];
const enterDelay = (ms: number) => ({ "--enter-delay": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-navy-900 text-white"
      aria-labelledby="hero-heading"
    >
      <div className="bg-grid grid-fade pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="animate-glow pointer-events-none absolute -right-32 -top-40 h-[36rem] w-[36rem] rounded-full opacity-35 blur-3xl"
        style={{ background: "radial-gradient(circle, #2563EB 0%, transparent 68%)" }}
        aria-hidden="true"
      />
      <div
        className="animate-glow pointer-events-none absolute -bottom-56 -left-32 h-[30rem] w-[30rem] rounded-full opacity-25 blur-3xl"
        style={{
          background: "radial-gradient(circle, #0D9488 0%, transparent 68%)",
          animationDelay: "-7s",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/40 to-transparent"
        aria-hidden="true"
      />

      <div className="container-page relative grid items-center gap-20 pb-24 pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pb-28 lg:pt-24">
        <div>
          <p
            className="animate-enter inline-flex items-center gap-2.5 rounded-full border border-sky-400/20 bg-sky-400/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-sky-200"
            style={enterDelay(0)}
          >
            <span className="pulse-dot h-2 w-2 rounded-full bg-teal" aria-hidden="true" />
            UK Web Design &amp; Digital Growth Agency
          </p>

          <h1
            id="hero-heading"
            className="animate-enter mt-6 text-[2.6rem] font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-[3.75rem]"
            style={enterDelay(90)}
          >
            Modern Websites &amp; <span className="text-gradient-light">Digital Growth</span> for UK
            Businesses
          </h1>

          <p
            className="animate-enter mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
            style={enterDelay(180)}
          >
            Fast, mobile-first websites and practical local SEO that turn visitors into
            enquiries. Built on reliable tech, with clear UK-hours communication and
            transparent GBP quotes.
          </p>

          <div
            className="animate-enter mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            style={enterDelay(270)}
          >
            <Link href="/#work" className={buttonWhite}>
              View Our Work
              <ArrowRightIcon className={`h-4 w-4 ${arrowMotion}`} />
            </Link>
            <Link href="/#contact" className={buttonOutlineLight}>
              Get a Free Audit
              <ArrowRightIcon className={`h-4 w-4 text-sky-300 ${arrowMotion}`} />
            </Link>
          </div>

          <ul
            className="animate-enter mt-10 flex flex-wrap items-center gap-3"
            style={enterDelay(360)}
            aria-label="Key benefits"
          >
            {trustBadges.map((badge, index) => {
              const Icon = badgeIcons[index];
              return (
                <li
                  key={badge}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-100 backdrop-blur-sm"
                >
                  <Icon className="h-3.5 w-3.5 text-sky-300" />
                  {badge}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="animate-enter lg:pl-4" style={enterDelay(200)}>
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
