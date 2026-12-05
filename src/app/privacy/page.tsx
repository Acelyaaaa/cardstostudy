import type { Metadata } from "next";
import { LegalLayout, Section, List, LEGAL } from "@/components/legal/LegalLayout";

export const metadata: Metadata = { title: "Privacy Policy — Cards to Study" };

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy">
      <Section title="Who we are">
        <p>
          Cards to Study is operated by {LEGAL.operator} in the United Kingdom, and is the controller of
          your personal data. Questions about this policy: <a className="text-violet-700 underline" href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>.
        </p>
      </Section>

      <Section title="What we collect">
        <List
          items={[
            "Account details: your name and email address, provided when you sign up.",
            "Your decks: the flashcards generated from your PDFs, and the deck names (taken from your file names).",
            "Study activity: how you rate cards, review dates, accuracy and streaks.",
            "AI tutor conversations: the messages you send and the replies you receive.",
            "Usage counts: how many PDFs and tutor sessions you have used, so we can apply plan limits.",
            "Technical data: IP address and request details held in standard hosting logs.",
          ]}
        />
        <p>
          <strong>Your PDFs are not stored.</strong> A PDF is sent to our AI provider to generate flashcards
          and is discarded by us once processing finishes. Only the generated flashcards are saved. Please do
          not upload documents containing sensitive personal information about other people.
        </p>
      </Section>

      <Section title="How we use it">
        <List
          items={[
            "To provide the service: generating flashcards, scheduling reviews, showing your progress and running the tutor (legal basis: performing our contract with you).",
            "To keep the service secure and prevent abuse, including enforcing usage limits (legitimate interests).",
          ]}
        />
        <p>We do not sell your data and we do not use it for advertising.</p>
      </Section>

      <Section title="Who we share it with">
        <p>We use these providers to run the service. They process data on our behalf:</p>
        <List
          items={[
            "Clerk: sign-in and account management.",
            "Neon: database hosting for your decks, progress and tutor conversations.",
            "Vercel: website hosting.",
            "Anthropic: AI processing of uploaded PDFs and tutor messages. Under its API terms it does not use this content to train its models, and it may retain inputs for a limited period for safety purposes. See its privacy policy for details.",
          ]}
        />
      </Section>

      <Section title="International transfers">
        <p>
          Some providers process data outside the UK, including in the United States. Where this happens we
          rely on appropriate safeguards such as UK adequacy arrangements or approved standard contractual
          clauses.
        </p>
      </Section>

      <Section title="How long we keep it">
        <p>
          We keep your data until you delete your account. In Settings you can delete your account, which
          permanently removes your decks, flashcards, progress and tutor conversations. Short-lived copies may
          remain in provider backups and logs for a limited time.
        </p>
      </Section>

      <Section title="Your rights">
        <p>
          Under UK data protection law you can ask to access, correct, delete, restrict or receive a copy of
          your data, and to object to certain processing. You can export any deck as a PDF from the
          deck page, delete decks individually, or delete your whole account in Settings. For anything else,
          email us. You can also complain to the Information Commissioner&apos;s Office at ico.org.uk.
        </p>
      </Section>

      <Section title="Cookies">
        <p>
          We only use cookies that are strictly necessary to keep you signed in (set by our sign-in provider).
          We do not use advertising or tracking cookies.
        </p>
      </Section>

      <Section title="Children">
        <p>The service is not intended for children under 13, and we do not knowingly collect their data.</p>
      </Section>

      <Section title="Changes">
        <p>We may update this policy and will change the date above when we do.</p>
      </Section>
    </LegalLayout>
  );
}