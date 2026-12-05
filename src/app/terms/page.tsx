import type { Metadata } from "next";
import { LegalLayout, Section, List, LEGAL } from "@/components/legal/LegalLayout";

export const metadata: Metadata = { title: "Terms of Service — Cards to Study" };

export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Service">
      <Section title="Agreement">
        <p>
          These terms apply when you use Cards to Study, operated by {LEGAL.operator} (&quot;we&quot;, &quot;us&quot;).
          By creating an account or using the service you agree to them and to our Privacy Policy.
        </p>
      </Section>

      <Section title="The service">
        <p>
          Cards to Study turns PDFs you upload into flashcards, schedules reviews, and provides an AI study
          tutor. The service is in an early stage. We may change, limit or discontinue features at any time.
        </p>
      </Section>

      <Section title="Your account and usage limits">
        <p>
          Keep your sign-in details secure and give accurate information. The free plan includes a limited
          number of PDFs and tutor sessions each month, and we may apply additional fair-use limits to protect
          the service. Paid plans are not currently available; we will update these terms before introducing them.
        </p>
      </Section>

      <Section title="Your content">
        <p>
          You keep ownership of what you upload. You give us permission to process it solely to provide the
          service to you, including sending it to our AI provider. You confirm that you have the right to use
          what you upload, and you must not upload:
        </p>
        <List
          items={[
            "material you do not have the right to copy or use,",
            "unlawful content, or sensitive personal information about other people,",
            "anything intended to harm, overload or abuse the service.",
          ]}
        />
      </Section>

      <Section title="AI-generated content">
        <p>
          Flashcards and tutor replies are produced by AI and may be incomplete or wrong. They are a study aid,
          not a replacement for your course materials. Check anything important against your own sources. We do
          not guarantee exam results.
        </p>
      </Section>

      <Section title="Acceptable use">
        <p>
          Do not misuse the service, attempt to access other users&apos; data, bypass limits, or use automated
          tools to send bulk requests. We may suspend accounts that do.
        </p>
      </Section>

      <Section title="Availability and liability">
                <p>
          The service is provided &quot;as is&quot;, without promises that it will be uninterrupted or error-free. Nothing in
          these terms limits liability that cannot lawfully be limited, including for death or personal injury
          caused by negligence or for fraud, or affects your statutory consumer rights. Otherwise, to the extent
          the law allows, we are not liable for indirect or consequential loss, and our total liability to you is
          limited to £50.
        </p>
      </Section>

      <Section title="Ending your account">
        <p>
          You can stop using the service and delete your account in Settings at any time. We may suspend or
          close accounts that break these terms.
        </p>
      </Section>

      <Section title="General">
        <p>
          We may update these terms and will change the date above when we do. These terms are governed by the
          laws of England and Wales. Contact: <a className="text-violet-700 underline" href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>.
        </p>
      </Section>
    </LegalLayout>
  );
}