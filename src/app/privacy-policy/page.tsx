import type { Metadata } from "next";
import { LegalSection, LegalShell } from "@/components/LegalShell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Tolvex Digital collects, uses and protects personal data for UK clients in line with UK GDPR.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalShell
      title="Privacy Policy"
      updated="December 2026"
      intro={`${site.name} ("we", "us") respects your privacy. This policy explains what personal data we collect when you contact us or use ${site.domain}, and how we handle it in line with the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018.`}
    >
      <LegalSection title="1. Information we collect">
        <p>
          When you submit our enquiry form or email us, we collect the details you choose to
          provide, such as your name, business email address, the service you are interested
          in and your project details. We may also keep a record of our correspondence.
        </p>
        <p>
          If analytics are enabled on the site, basic, non-identifying usage data (such as
          pages visited and approximate region) may be processed to help us improve the
          website. We do not sell your personal data.
        </p>
      </LegalSection>

      <LegalSection title="2. How we use your information">
        <p>
          We use your details solely to respond to enquiries, prepare quotes, deliver
          agreed services, provide customer support and meet our legal or accounting
          obligations. Our lawful basis is usually legitimate interests in responding to
          business enquiries, or performance of a contract once you engage us.
        </p>
      </LegalSection>

      <LegalSection title="3. Form processing and third parties">
        <p>
          Enquiries sent through the website may be routed through our form-processing
          provider and delivered to our email inbox. We only use reputable service
          providers necessary to run our website, hosting and communications, and we do
          not pass your details to third parties for marketing.
        </p>
      </LegalSection>

      <LegalSection title="4. How long we keep your data">
        <p>
          We keep enquiry correspondence for as long as needed to deal with your request
          and maintain a reasonable business record, after which it is deleted or
          anonymised. Invoice and accounting records are retained for the period required
          by UK tax law.
        </p>
      </LegalSection>

      <LegalSection title="5. Your rights">
        <p>
          Under UK GDPR you have the right to access, rectify or erase your personal data,
          to restrict or object to its processing, and to complain to the Information
          Commissioner&apos;s Office (ICO) if you are unhappy with how we handle it. To
          exercise any of these rights, email{" "}
          <a href={`mailto:${site.email}`} className="font-semibold text-accent-dark underline">
            {site.email}
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="6. Contact">
        <p>
          {site.name}, {site.domain}. Email:{" "}
          <a href={`mailto:${site.email}`} className="font-semibold text-accent-dark underline">
            {site.email}
          </a>
          .
        </p>
      </LegalSection>
    </LegalShell>
  );
}
