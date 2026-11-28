import Link from "next/link";
import Logo from "@/components/Logo";

export const LEGAL = {
  operator: "Acelya Ilik",
  email: "sitesbyacelya@gmail.com",
  updated: "18 November 2026",
};

export function LegalLayout({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <header className="px-3 pt-3">
        <div className="mx-auto max-w-2xl flex items-center justify-between h-14 pl-4 pr-5 rounded-full border border-line bg-white/85 backdrop-blur shadow-soft">
          <Link href="/"><Logo /></Link>
          <Link href="/sign-in" className="text-sm text-ink-soft hover:text-ink transition-colors duration-150">
            Sign in
          </Link>
        </div>
      </header>
      <main className="px-6 py-16">
        <article className="max-w-2xl mx-auto [&_a]:text-coral-deep">
          <h1 className="text-4xl font-medium tracking-[-0.025em] text-ink mb-2">{title}</h1>
          <p className="text-sm text-ink-mute mb-10">Last updated {LEGAL.updated}</p>
          <div className="space-y-9">{children}</div>
        </article>
      </main>
      <footer className="border-t border-line px-6 py-8">
        <div className="max-w-2xl mx-auto flex items-center justify-between text-xs text-ink-mute">
          <span>© 2026 Cards to Study</span>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-ink transition-colors duration-150">Privacy</Link>
            <Link href="/terms" className="hover:text-ink transition-colors duration-150">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-lg font-medium text-ink mb-2">{title}</h2>
      <div className="space-y-3 text-sm text-ink-soft leading-relaxed">{children}</div>
    </section>
  );
}

export function List({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="list-disc pl-5 space-y-1.5 marker:text-coral">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}