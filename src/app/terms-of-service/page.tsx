import type { Metadata } from "next";
import { LegalSection, LegalShell } from "@/components/LegalShell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of service for web design, SEO and maintenance projects delivered by Tolvex Digital for UK businesses.",
  alternates: { canonical: "/terms-of-service" },
};

export default function TermsOfServicePage() {
  return (
    <LegalShell
      title="Terms of Service"
      updated="December 2026"
      intro={`These terms set out how ${site.name} ("we", "us") works with clients who enquire about or purchase our web design, digital marketing and website support services. Individual projects are also covered by a written proposal or quotation agreed before work begins.`}
    >
      <LegalSection title="1. Quotes and scope">
        <p>
          Published prices are indicative starting points in GBP. A fixed written quote,
          scope and timeline are provided before any work starts. Any work outside the
          agreed scope is quoted and approved in writing first.
        </p>
      </LegalSection>

      <LegalSection title="2. Payment terms">
        <p>
          Unless otherwise stated in your proposal, projects are paid in two stages: a
          deposit to book the work and the remaining balance before or on launch.
          Invoices are payable within 14 days. Monthly support, if selected, is billed in
          advance and can be cancelled with reasonable written notice as set out in your
          agreement. VAT is added where applicable.
        </p>
      </LegalSection>

      <LegalSection title="3. Client responsibilities">
        <p>
          You agree to provide timely access to relevant content, branding, domain and
          hosting credentials, and to give consolidated feedback within the agreed
          review windows. Delays in supplying materials may affect the launch timetable.
          You confirm that you have the right to use any content or images you provide.
        </p>
      </LegalSection>

      <LegalSection title="4. Ownership and intellectual property">
        <p>
          On receipt of full payment, you own the final website design and custom code
          delivered for your project, along with your content and domain. We retain the
          right to display basic portfolio references unless you ask us not to. Third-party
          tools, fonts and platforms remain subject to their own licences.
        </p>
      </LegalSection>

      <LegalSection title="5. Support and maintenance">
        <p>
          Ongoing support covers the tasks listed in your agreed maintenance plan. It does
          not automatically include major new features or third-party subscription costs.
          We aim to respond to support requests within one UK working day, without
          guaranteeing uninterrupted third-party service availability.
        </p>
      </LegalSection>

      <LegalSection title="6. Liability and governing law">
        <p>
          We take reasonable care in delivering our services, but to the extent permitted
          by UK law we are not liable for indirect or consequential losses, lost profits
          or downtime caused by third-party providers. Nothing in these terms limits
          liability for fraud or death or personal injury caused by negligence. These
          terms are governed by the laws of England and Wales.
        </p>
      </LegalSection>

      <LegalSection title="7. Contact">
        <p>
          Questions about these terms? Email{" "}
          <a href={`mailto:${site.email}`} className="font-semibold text-accent-dark underline">
            {site.email}
          </a>
          .
        </p>
      </LegalSection>
    </LegalShell>
  );
}
