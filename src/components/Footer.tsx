import Link from "next/link";
import { Logo } from "@/components/Logo";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { navLinks, services, site, whatsappLink } from "@/lib/site";

const socialLinks = [
  { label: "Instagram", href: site.socials.instagram, Icon: InstagramIcon },
  { label: "Facebook", href: site.socials.facebook, Icon: FacebookIcon },
  { label: "LinkedIn", href: site.socials.linkedin, Icon: LinkedInIcon },
];

export function Footer() {
  const whatsappHref = whatsappLink();

  return (
    <footer className="border-t border-white/10 bg-navy-950 text-slate-300">
      <div className="container-page py-14 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo inverted />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-400">
              Fast, mobile-first websites, local UK SEO and reliable ongoing support for
              small and medium-sized businesses across the United Kingdom.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${site.name} on ${label} (${site.socials.handle})`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/10 hover:text-white motion-reduce:hover:translate-y-0"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Tolvex Digital on WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/10 hover:text-white motion-reduce:hover:translate-y-0"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-3 text-xs text-slate-500">{site.socials.handle}</p>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">Quick Links</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">Services</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((service) => (
                <li key={service.title}>
                  <Link href="/#services" className="transition-colors hover:text-white">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">Get In Touch</h2>
            <div className="mt-5 space-y-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-emerald-300"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                WhatsApp: {site.whatsappDisplay}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-blue-300"
              >
                <MailIcon className="h-4 w-4 text-blue-300" />
                Gmail: {site.email}
              </a>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Serving businesses across the United Kingdom.
            </p>
            <Link
              href="/#contact"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
            >
              Get a Quote
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-7 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <li>
              <Link href="/privacy-policy" className="transition-colors hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-of-service" className="transition-colors hover:text-white">
                Terms of Service
              </Link>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-white">
                {site.domain}
              </a>
            </li>
          </ul>
        </div>

        <p
          aria-hidden="true"
          className="pointer-events-none mt-10 select-none bg-gradient-to-b from-white/[0.06] to-transparent bg-clip-text text-center font-display text-[13vw] font-black leading-none tracking-tighter text-transparent lg:text-[9rem]"
        >
          TOLVEX DIGITAL
        </p>
      </div>
    </footer>
  );
}
