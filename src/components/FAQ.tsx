import { MailIcon, WhatsAppIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { faqs, gmailLink, site, whatsappLink } from "@/lib/site";

export function FAQ() {
  return (
    <section id="faq" className="bg-white py-20 sm:py-28" aria-labelledby="faq-heading">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal direction="left">
          <SectionHeading
            id="faq-heading"
            eyebrow="Common Questions"
            title={
              <>
                Straight answers <span className="text-gradient-dark">before we start</span>
              </>
            }
            description="Here is what UK business owners most often ask about working with us. Still unsure? Send us a message and we will be happy to help."
          />

          <div className="mt-8 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Another question? Message us:
            </p>
            <div className="flex flex-col items-start gap-2.5">
              <a
                href={whatsappLink("Hi Tolvex Digital, I have a quick question before starting.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md motion-reduce:hover:translate-y-0"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-[#06291a]">
                  <WhatsAppIcon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-medium text-slate-500">1. WhatsApp</span>
                  <span className="block text-sm font-bold text-navy-900">{site.whatsappDisplay}</span>
                </span>
              </a>
              <a
                href={gmailLink("Question for Tolvex Digital")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-2xl border border-slate-200 bg-offwhite px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-md motion-reduce:hover:translate-y-0"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-accent-dark">
                  <MailIcon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-medium text-slate-500">2. Gmail</span>
                  <span className="block break-all text-sm font-semibold text-navy-900 sm:break-normal">
                    {site.email}
                  </span>
                </span>
              </a>
            </div>
          </div>
        </Reveal>

        <div className="space-y-3.5">
          {faqs.map((faq, index) => (
            <Reveal key={faq.question} delay={index * 65} direction="right">
              <details className="group rounded-2xl border border-slate-200 bg-offwhite transition-all duration-300 open:border-accent/30 open:bg-white open:shadow-lg open:shadow-accent/5 hover:border-accent/25">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-sm font-semibold text-navy-900 sm:text-base [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <span
                    className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-accent-dark ring-1 ring-slate-200 transition-all duration-300 group-open:rotate-45 group-open:bg-accent group-open:text-white group-open:ring-accent"
                    aria-hidden="true"
                  >
                    <span className="absolute h-0.5 w-3 rounded bg-current" />
                    <span className="absolute h-3 w-0.5 rounded bg-current" />
                  </span>
                </summary>
                <p className="faq-answer px-6 pb-6 pr-16 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                  {faq.answer}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
