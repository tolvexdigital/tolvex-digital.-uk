"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  MailIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";
import { arrowMotion, buttonPrimary } from "@/lib/ui";

type Status = "idle" | "submitting" | "success" | "error" | "mailto";

const serviceOptions = [
  "Web Design & Development",
  "Digital Marketing & SEO",
  "Ongoing Support & Maintenance",
  "Combo: Website + SEO",
  "Not sure yet — give me advice",
] as const;

const inputClass =
  "mt-2 block w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 transition-all focus:border-accent focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/10";

const labelClass = "block text-sm font-semibold text-navy-900";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", service: "", details: "" });
  const [status, setStatus] = useState<Status>("idle");

  const mailtoHref = (name = form.name, service = form.service, details = form.details) => {
    const subject = encodeURIComponent(
      `Website enquiry${service ? ` — ${service}` : ""}${name ? ` — ${name}` : ""}`
    );
    const body = encodeURIComponent(
      `Name: ${name || "Not provided"}\nBusiness email: ${form.email || "Not provided"}\nService needed: ${service || "Not specified"}\n\nProject details:\n${details || "Not provided"}`
    );
    return `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    // Static form: Web3Forms when configured, otherwise a prefilled mailto fallback.
    if (!site.web3FormsKey) {
      window.location.href = mailtoHref();
      setStatus("mailto");
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: site.web3FormsKey,
          subject: `New Tolvex Digital enquiry — ${form.service}`,
          from_name: form.name,
          name: form.name,
          email: form.email,
          service: form.service,
          message: form.details,
        }),
      });

      const result = (await response.json()) as { success?: boolean };
      if (response.ok && result.success) {
        setForm({ name: "", email: "", service: "", details: "" });
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const whatsappHref = site.whatsappNumber
    ? `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
        "Hi Tolvex Digital, I'd like to discuss a website or digital marketing project."
      )}`
    : null;

  return (
    <section id="contact" className="bg-offwhite py-20 sm:py-24" aria-labelledby="contact-heading">
      <div className="container-page grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
        <Reveal direction="left">
          <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-navy-900 p-8 text-white shadow-xl shadow-navy-900/15 sm:p-10">
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-35 blur-3xl"
              style={{ background: "radial-gradient(circle, #2563EB 0%, transparent 70%)" }}
              aria-hidden="true"
            />
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

            <div className="relative">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-sky-300 ring-1 ring-white/15">
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />
                Get In Touch
              </p>
              <h2 id="contact-heading" className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
                Let&apos;s build something that <span className="text-gradient-light">grows</span> your business
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                Tell us a little about what you need. We will reply with clear next steps and
                a transparent GBP quote — no obligation, no hard sell.
              </p>

              <ul className="mt-8 space-y-3">
                {[
                  "Free 20-minute discovery call",
                  "Free basic website & SEO audit",
                  "Replies aligned with UK business hours",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-slate-100">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal/15 text-teal">
                      <CheckIcon className="h-3 w-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mt-10 space-y-4 border-t border-white/15 pt-8">
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10 motion-reduce:hover:translate-y-0"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/20 text-blue-300">
                  <MailIcon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-medium text-slate-300">Email us directly</span>
                  <span className="block truncate text-sm font-semibold text-white">
                    {site.email}
                  </span>
                </span>
              </a>

              {whatsappHref ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10 motion-reduce:hover:translate-y-0"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal/20 text-teal">
                    <WhatsAppIcon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-medium text-slate-300">Prefer a quick chat?</span>
                    <span className="block text-sm font-semibold text-white">
                      Message us on WhatsApp
                    </span>
                  </span>
                </a>
              ) : null}

              <p className="flex items-center gap-2 text-xs text-slate-400">
                <ClockIcon className="h-4 w-4 shrink-0" />
                Typically reply within one working day (GMT/BST)
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} direction="right">
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-9"
            noValidate={false}
          >
            <h3 className="text-xl font-bold text-navy-900">Send an enquiry</h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Fill in the details below and we will get back to you promptly.
            </p>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className={labelClass}>
                  Name <span className="text-accent-dark">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="contact-email" className={labelClass}>
                  Business Email <span className="text-accent-dark">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@yourbusiness.co.uk"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="contact-service" className={labelClass}>
                Service Needed <span className="text-accent-dark">*</span>
              </label>
              <select
                id="contact-service"
                name="service"
                required
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                className={inputClass}
              >
                <option value="">Please select a service</option>
                {serviceOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-5">
              <label htmlFor="contact-details" className={labelClass}>
                Project Details <span className="text-accent-dark">*</span>
              </label>
              <textarea
                id="contact-details"
                name="details"
                rows={5}
                required
                placeholder="Tell us about your business, your website (if you have one), and what you would like to achieve..."
                value={form.details}
                onChange={(e) => setForm({ ...form, details: e.target.value })}
                className={`${inputClass} resize-y`}
              />
            </div>

            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              By submitting this form you agree to our{" "}
              <Link href="/privacy-policy" className="font-semibold text-accent-dark underline underline-offset-2">
                Privacy Policy
              </Link>
              . We only use your details to respond to your enquiry.
            </p>

            <button
              type="submit"
              disabled={status === "submitting"}
              className={`${buttonPrimary} mt-6 w-full disabled:cursor-not-allowed disabled:opacity-70`}
            >
              {status === "submitting" ? "Sending..." : "Send Enquiry"}
              <ArrowRightIcon className={`h-4 w-4 ${arrowMotion}`} />
            </button>

            <div aria-live="polite" className="mt-4 text-sm">
              {status === "success" ? (
                <p className="rounded-lg bg-emerald-50 px-4 py-3 font-medium text-emerald-900">
                  Thank you — your enquiry is on its way. We will be in touch shortly.
                </p>
              ) : null}
              {status === "mailto" ? (
                <p className="rounded-lg bg-blue-50 px-4 py-3 text-navy-900">
                  Your email app should open with your enquiry ready to send. If it does not,
                  please email{" "}
                  <a href={mailtoHref()} className="font-semibold text-accent-dark underline">
                    {site.email}
                  </a>
                  .
                </p>
              ) : null}
              {status === "error" ? (
                <p className="rounded-lg bg-red-50 px-4 py-3 text-red-900">
                  We could not send your message just now. Please email us directly at{" "}
                  <a href={mailtoHref()} className="font-semibold underline">
                    {site.email}
                  </a>
                  .
                </p>
              ) : null}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
