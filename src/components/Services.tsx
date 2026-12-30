import Link from "next/link";
import {
  ArrowRightIcon,
  CheckIcon,
  CodeIcon,
  SearchIcon,
  ShieldIcon,
} from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { services, type Service } from "@/lib/site";
import { arrowMotion } from "@/lib/ui";

const iconMap = {
  code: CodeIcon,
  search: SearchIcon,
  shield: ShieldIcon,
} satisfies Record<Service["icon"], typeof CodeIcon>;

export function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-offwhite py-20 sm:py-28"
      aria-labelledby="services-heading"
    >
      <div
        className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, #DBEAFE 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="container-page relative">
        <Reveal>
          <SectionHeading
            id="services-heading"
            eyebrow="What We Do"
            title={
              <>
                Everything your business needs to{" "}
                <span className="text-gradient-dark">grow online</span>
              </>
            }
            description="Practical, no-nonsense digital services for small and medium-sized UK businesses — from a fast new website to lasting search visibility."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <Reveal key={service.title} delay={index * 110}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm shadow-slate-900/[0.03] transition-all duration-500 hover:-translate-y-2 hover:border-accent/30 hover:shadow-2xl hover:shadow-accent/10 motion-reduce:hover:translate-y-0">
                  <span
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-accent via-sky-400 to-teal transition-transform duration-500 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <span
                    className="pointer-events-none absolute right-6 top-5 font-display text-5xl font-black leading-none text-slate-100 transition-colors duration-500 group-hover:text-blue-50"
                    aria-hidden="true"
                  >
                    0{index + 1}
                  </span>

                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-900 to-accent text-white shadow-lg shadow-accent/20 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transition-none">
                    <Icon className="h-6 w-6" />
                  </span>

                  <h3 className="mt-7 text-xl font-bold text-navy-900 sm:text-[1.35rem]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>

                  <ul className="mt-6 flex-1 space-y-3.5 border-t border-slate-100 pt-6">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-sm text-slate-700">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal/10 text-teal">
                          <CheckIcon className="h-3 w-3" />
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/#contact"
                    className="group/link mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent-dark transition-colors hover:text-navy-900"
                  >
                    Discuss this service
                    <ArrowRightIcon className={`h-4 w-4 ${arrowMotion}`} />
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
