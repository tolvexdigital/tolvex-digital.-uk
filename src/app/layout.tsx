import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const description =
  "Tolvex Digital is a UK-focused digital agency building fast, mobile-first websites, local SEO and ongoing website support for small and medium-sized businesses. Transparent GBP quotes and reliable UK-hours communication.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Tolvex Digital | Web Design & Digital Marketing for UK Businesses",
    template: "%s | Tolvex Digital",
  },
  description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  keywords: [
    "UK web design",
    "web design for small businesses UK",
    "Next.js agency UK",
    "local SEO UK",
    "digital marketing UK",
    "website maintenance UK",
    "affordable website design UK",
    "mobile-first websites UK",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: site.url,
    siteName: site.name,
    title: "Tolvex Digital | Modern Websites & Digital Growth for UK Businesses",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Tolvex Digital | Web Design & Digital Growth for UK Businesses",
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#0B192C",
  width: "device-width",
  initialScale: 1,
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  email: site.email,
  telephone: site.whatsappDisplay,
  description,
  areaServed: { "@type": "Country", name: "United Kingdom" },
  serviceType: [
    "Web Design & Development",
    "Digital Marketing & SEO",
    "Website Support & Maintenance",
  ],
  sameAs: [site.socials.instagram, site.socials.facebook, site.socials.linkedin],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-GB"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen bg-offwhite antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-navy-900 focus:shadow-lg"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
