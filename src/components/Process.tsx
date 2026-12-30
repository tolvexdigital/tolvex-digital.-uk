import { CheckIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { processSteps } from "@/lib/site";

export function Process() {
  return (
    <section
      id="process"
      className="relative overflow-hidden bg-offwhite py-20 sm:py-28"
      aria-labelledby="process-heading"
    >
      <div
        className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(circle, #DBEAFE 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="container-page relative">
        <Reveal>
          <SectionHeading
            id="process-heading"
            eyebrow="How We Work"
            title={
              <>
                A simple, transparent{" "}
                <span className="text-gradient-dark">three-step process</span>
              </>
            }
            description="No confusing jargon or open-ended timelines. You always know what is happening, what comes next and what you are paying for."
            align="centre"
          />
        </Reveal>

        {/* Desktop connecting timeline */}
        <div className="relative">
          <div
            className="pointer-events-none absolute left-[16%] right-[16%] top-9 hidden h-px bg-gradient-to-r from-accent/15 via-accent/45 to-accent/15 lg:block"
            aria-hidden="true"
          />
          <ol className="relative mt-14 grid gap-6 md:grid-cols-3 lg:gap-8">
            {processSteps.map((item, index) => (
              <Reveal key={item.step} delay={index * 120} direction="scale">
                <li className="group relative flex h-full flex-col rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/30 hover:shadow-xl hover:shadow-accent/10 motion-reduce:hover:translate-y-0">
                  <div className="flex items-center justify-between">
                    <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-900 to-accent font-display text-base font-bold text-white shadow-md shadow-accent/20 ring-4 ring-offwhite transition-transform duration-300 group-hover:scale-110">
                      {item.step}
                    </span>
                    <span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold text-accent-dark">
                      {item.duration}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-bold text-navy-900">{item.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5">
                    {item.items.map((line) => (
                      <li key={line} className="flex items-center gap-2.5 text-sm font-medium text-navy-800">
                        <CheckIcon className="h-4 w-4 shrink-0 text-teal" />
                        {line}
                      </li>
                    ))}
                  </ul>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
