/**
 * Central content and configuration for Tolvex Digital.
 * Edit values here to update copy, links, projects and contact details site-wide.
 */

export const site = {
  name: "Tolvex Digital",
  domain: "tolvexdigital.online",
  url: "https://tolvexdigital.online",
  email: "tolvexdigital@gmail.com",
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") || "923258899892",
  whatsappDisplay: "+92 325 8899892",
  socials: {
    instagram: "https://www.instagram.com/tolvexdigital",
    facebook: "https://www.facebook.com/tolvexdigital",
    linkedin: "https://www.linkedin.com/company/tolvexdigital",
    handle: "@tolvexdigital",
  },
} as const;

/** WhatsApp chat link with a prefilled message. */
export function whatsappLink(
  message = "Hi Tolvex Digital, I'd like to discuss a website or digital marketing project."
): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Gmail web compose link (works in the browser without a desktop mail app). */
export function gmailLink(
  subject = "Website enquiry — Tolvex Digital",
  body = ""
): string {
  const base = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}&su=${encodeURIComponent(subject)}`;
  return body ? `${base}&body=${encodeURIComponent(body)}` : base;
}

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const trustBadges = [
  "Fast Turnaround",
  "Mobile-First",
  "SEO-Ready",
] as const;

export type Service = {
  title: string;
  short: string;
  description: string;
  icon: "code" | "search" | "shield";
  bullets: string[];
};

export const services: Service[] = [
  {
    title: "Web Design & Development",
    short: "Web Development",
    description:
      "Fast, mobile-first websites and landing pages built to turn UK visitors into enquiries — without the bloat.",
    icon: "code",
    bullets: [
      "Bespoke static and Next.js websites tuned for speed and Core Web Vitals",
      "Conversion-focused layouts with clear calls to action on every screen",
      "Accessible, responsive design tested across mobile, tablet and desktop",
      "Clean handover so your team can update content with confidence",
    ],
  },
  {
    title: "Digital Marketing & SEO",
    short: "SEO & Marketing",
    description:
      "Get found by local customers actively searching for what your business offers.",
    icon: "search",
    bullets: [
      "Local UK SEO, including Google Business Profile and citation setup",
      "Keyword research, on-page optimisation and technical SEO foundations",
      "Analytics and conversion tracking so you can see what actually works",
      "Practical social media growth and content direction for SMBs",
    ],
  },
  {
    title: "Ongoing Support & Maintenance",
    short: "Maintenance",
    description:
      "Reliable care after launch, so your website stays quick, secure and up to date.",
    icon: "shield",
    bullets: [
      "Speed optimisation, uptime checks and routine performance reviews",
      "Content updates, new pages and seasonal campaign tweaks",
      "DNS, SSL, domain and Vercel deployment management",
      "Responsive support aligned with UK business hours",
    ],
  },
];

export type Project = {
  title: string;
  category: string;
  outcome: string;
  tags: string[];
  mockup: "school" | "trades" | "retail";
  /** Set a real live URL when available; otherwise an in-page preview is shown. */
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    title: "The Professionals' School & Academy",
    category: "School Website & Online Admissions",
    outcome:
      "A mobile-first school website featuring online admissions for 2026–27, Matric & Intermediate results, curriculum details and campus life across both campuses.",
    tags: ["Web Design", "Online Admissions", "Mobile-First"],
    mockup: "school",
    liveUrl: "https://www.theprofessionalschool.online/",
  },
  {
    title: "Local Trades Lead Generation",
    category: "Landing Page & Local SEO",
    outcome:
      "A focused service landing page with prominent call buttons, trust signals and local search foundations for UK trade enquiries.",
    tags: ["Landing Page", "Local SEO", "Conversion"],
    mockup: "trades",
  },
  {
    title: "Boutique Retail & Bookings",
    category: "Small Business Website",
    outcome:
      "A clean, spacious storefront-style site that puts services, opening hours and booking enquiries a tap away on mobile.",
    tags: ["Static Site", "Accessibility", "Fast Load"],
    mockup: "retail",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Discovery & Strategy",
    duration: "Week 1",
    description:
      "We learn about your goals, customers and competitors, then agree a clear scope, timeline and fixed GBP quote before any work begins.",
    items: ["Goal-setting call", "Site structure & content plan", "Transparent proposal"],
  },
  {
    step: "02",
    title: "Design & Build",
    duration: "Weeks 2–3",
    description:
      "You see a clean, mobile-first design first, then we build it as a lightweight, SEO-ready site with accessible, well-structured code.",
    items: ["Mobile-first design review", "Fast, modern development", "Revisions & QA checks"],
  },
  {
    step: "03",
    title: "Launch & Grow",
    duration: "Week 4 onwards",
    description:
      "We handle DNS, SSL and deployment, submit your site to search engines, and stay on hand for updates and ongoing optimisation.",
    items: ["Deployment & domain setup", "Analytics & SEO basics", "Optional ongoing support"],
  },
] as const;

export const whyChooseUs = [
  {
    title: "Clear communication, UK hours",
    description:
      "Straightforward updates and replies aligned with UK business hours (GMT/BST), with no jargon or disappearing acts.",
  },
  {
    title: "Transparent GBP quotes",
    description:
      "Clear, fixed quotes agreed in writing before any work begins. No hidden fees, surprise retainers or lock-in contracts.",
  },
  {
    title: "Modern, dependable tech",
    description:
      "Built with Next.js and hosted on Vercel for fast load times, strong security and effortless scaling as your business grows.",
  },
  {
    title: "Built to convert and be found",
    description:
      "Speed, mobile usability and technical SEO are baked in from day one — not bolted on as an expensive afterthought.",
  },
] as const;

export const faqs = [
  {
    question: "How long does a typical website take to build?",
    answer:
      "Most small business websites are designed, built and launched in 2–4 weeks, depending on how quickly content and feedback come together. Larger custom projects are scheduled with a clear milestone plan agreed before we start.",
  },
  {
    question: "Do you arrange hosting, domains and email setup?",
    answer:
      "Yes. We can help you register or connect your UK domain, configure DNS and SSL, and deploy on Vercel. You retain full ownership of your domain and accounts — we never lock clients in. You can also use your existing hosting if you prefer.",
  },
  {
    question: "Will my website work properly on mobile devices?",
    answer:
      "Every site we build is mobile-first, meaning it is designed for phones from the outset and then scaled up to tablets and desktops. We check layouts, tap targets and load speed on real mobile viewports before launch.",
  },
  {
    question: "What SEO is included as standard?",
    answer:
      "Every website includes clean page structure, SEO-friendly titles and meta descriptions, image optimisation, fast loading speeds, mobile usability and search engine submission. For local UK visibility, our Business Growth package adds keyword research, Google Business Profile optimisation and local citation guidance.",
  },
  {
    question: "How do payments work?",
    answer:
      "We agree a fixed GBP price in writing before work starts. Projects are typically split into a deposit to reserve your slot and a balance on launch, with clear invoices and no hidden extras. Ongoing support, if you choose it, is billed monthly with no long-term tie-in.",
  },
] as const;
