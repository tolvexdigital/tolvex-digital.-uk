"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  MailIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { gmailLink, site, whatsappLink } from "@/lib/site";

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

type SentChannel = "whatsapp" | "gmail" | null;

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState({ name: "", email: "", service: "", details: "" });
  const [sentVia, setSentVia] = useState<SentChannel>(null);
  const [lastHref, setLastHref] = useState("");

  const subjectText = `Website enquiry${form.service ? ` — ${form.service}` : ""}${form.name ? ` — ${form.name}` : ""}`;
  const messageBody = `Name: ${form.name}\nEmail: ${form.email || "Not provided"}\nService needed: ${form.service}\n\nProject details:\n${form.details}`;
  const whatsappMessage = `Hi Tolvex Digital! I'd like to discuss a project.\n\n${messageBody}`;

  const mailtoFallback = () =>
    `mailto:${site.email}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(messageBody)}`;

  function validateForm(): boolean {
    return formRef.current ? formRef.current.reportValidity() : false;
  }

  function sendViaWhatsApp() {
    if (!validateForm()) return;
    const url = whatsappLink(whatsappMessage);
    setLastHref(url);
    setSentVia("whatsapp");
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function sendViaGmail() {
    if (!validateForm()) return;
    const url = gmailLink(subjectText, messageBody);
    setLastHref(url);
    setSentVia("gmail");
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="contact" className="bg-offwhite py-20 sm:py-24" aria-labelledby="contact-heading">
      <div className="container-page grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-10">
        <Reveal direction="left">
          <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-navy-900 p-7 text-white shadow-xl shadow-navy-900/15 sm:p-9">
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-35 blur-3xl"
              style={{ background: "radial-gradient(circle, #25D366 0%, transparent 70%)" }}
              aria-hidden="true"
            />
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

            <div className="relative">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-300 ring-1 ring-white/15">
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#25D366]" aria-hidden="true" />
                Get In Touch
              </p>
              <h2 id="contact-heading" className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
                Let&apos;s build something that <span className="text-gradient-light">grows</span> your business
              </h2>
              <p className="mt-3.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                Want to send a message? Choose whichever suits you best — chat with us directly on{" "}
                <strong className="text-white">WhatsApp</strong> or email us on{" "}
                <strong className="text-white">Gmail</strong>. No obligation, no hard sell.
              </p>

              {/* Direct messaging options: 1. WhatsApp, 2. Gmail */}
              <div className="mt-7 space-y-3.5">
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-2xl border border-[#25D366]/40 bg-[#25D366]/10 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#25D366]/70 hover:bg-[#25D366]/15 motion-reduce:hover:translate-y-0 sm:p-5"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-[#06291a] shadow-lg shadow-[#25D366]/20">
                      <WhatsAppIcon className="h-7 w-7" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                          1. WhatsApp
                        </span>
                        <span className="rounded-full bg-[#25D366]/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-200">
                          Fastest reply
                        </span>
                      </div>
                      <span className="mt-1 block text-lg font-bold tracking-tight text-white sm:text-xl">
                        {site.whatsappDisplay}
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-bold text-[#06291a] transition-colors group-hover:bg-[#2ee673]">
                    <span>Chat on WhatsApp</span>
                    <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" />
                  </div>
                </a>

                <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-4 transition-all duration-300 hover:border-white/30 hover:bg-white/10 sm:p-5">
                  <a
                    href={gmailLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-500/20 text-red-300 ring-1 ring-red-400/20">
                        <MailIcon className="h-6 w-6" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <span className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                          2. Gmail
                        </span>
                        <span className="mt-1 block break-all text-base font-bold text-white sm:text-lg">
                          {site.email}
                        </span>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-navy-900 transition-colors group-hover:bg-slate-100">
                      <span>Send via Gmail</span>
                      <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" />
                    </div>
                  </a>
                  <p className="mt-2.5 text-center text-[11px] text-slate-400">
                    Using another email app?{" "}
                    <a
                      href={`mailto:${site.email}`}
                      className="font-semibold text-slate-200 underline underline-offset-2 hover:text-white"
                    >
                      Open in default mail app
                    </a>
                  </p>
                </div>
              </div>

              <ul className="mt-6 space-y-2.5">
                {[
                  "Free 20-minute discovery call",
                  "Free basic website & SEO audit",
                  "Replies aligned with UK business hours",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-slate-100">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                      <CheckIcon className="h-3 w-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mt-7 flex items-center gap-2 border-t border-white/15 pt-5 text-xs text-slate-400">
              <ClockIcon className="h-4 w-4 shrink-0" />
              Typically reply within one working day (GMT/BST)
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} direction="right">
          <form
            ref={formRef}
            onSubmit={(e) => {
              e.preventDefault();
              sendViaWhatsApp();
            }}
            className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-9"
          >
            <h3 className="text-xl font-bold text-navy-900">Send an enquiry</h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Fill in your details once, then choose how you want to send them — via{" "}
              <strong className="text-navy-900">WhatsApp</strong> or{" "}
              <strong className="text-navy-900">Gmail</strong>.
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
                  Email <span className="font-normal text-slate-400">(optional)</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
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

            <p className="mt-6 text-sm font-semibold text-navy-900">Choose how to send your message:</p>

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={sendViaWhatsApp}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3.5 text-sm font-bold text-[#06291a] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#20bd5a] hover:shadow-md focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40 motion-reduce:hover:translate-y-0"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Send via WhatsApp
              </button>

              <button
                type="button"
                onClick={sendViaGmail}
                className="flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-navy-800 hover:shadow-md focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/30 motion-reduce:hover:translate-y-0"
              >
                <MailIcon className="h-5 w-5" />
                Send via Gmail
              </button>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              By submitting this form you agree to our{" "}
              <Link href="/privacy-policy" className="font-semibold text-accent-dark underline underline-offset-2">
                Privacy Policy
              </Link>
              . We only use your details to respond to your enquiry.
            </p>

            <div aria-live="polite" className="mt-4 text-sm">
              {sentVia === "whatsapp" ? (
                <p className="rounded-xl bg-emerald-50 px-4 py-3 text-emerald-950 ring-1 ring-emerald-200">
                  Opening WhatsApp with your message ready to send. If it did not open,{" "}
                  <a
                    href={lastHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-emerald-700 underline"
                  >
                    click here to open WhatsApp
                  </a>
                  .
                </p>
              ) : null}
              {sentVia === "gmail" ? (
                <p className="rounded-xl bg-blue-50 px-4 py-3 text-navy-900 ring-1 ring-blue-200">
                  Opening Gmail with your message ready to send. If Gmail did not open, you can{" "}
                  <a href={mailtoFallback()} className="font-semibold text-accent-dark underline">
                    open it in your email app
                  </a>{" "}
                  or email{" "}
                  <a href={`mailto:${site.email}`} className="font-semibold text-accent-dark underline">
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
