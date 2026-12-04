import Link from "next/link";
import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="relative min-h-screen bg-cream flex items-center justify-center p-4 overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="float-a absolute -top-28 right-[8%] w-[420px] h-[420px] rounded-[58%_42%_55%_45%/50%_55%_45%_50%] bg-coral opacity-30 blur-3xl" />
        <div className="float-b absolute -bottom-24 left-[4%] w-[380px] h-[380px] rounded-[45%_55%_40%_60%/55%_45%_55%_45%] bg-sage blur-3xl" />
      </div>
      <div className="relative w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-medium tracking-tight text-ink">Create your account</h1>
          <p className="text-sm text-ink-soft mt-1">Start studying smarter today — it&apos;s free</p>
        </div>
        <SignUp
          appearance={{
            variables: {
              colorPrimary: "#2b2926",
              colorText: "#2b2926",
              borderRadius: "1rem",
              fontFamily: "var(--font-outfit), system-ui, sans-serif",
            },
            elements: {
              card: "shadow-none border border-[#ede9e1] rounded-[28px]",
              headerTitle: "hidden",
              headerSubtitle: "hidden",
              socialButtonsBlockButton: "border border-[#ede9e1] hover:bg-[#fdfcf8] rounded-full",
              formButtonPrimary: "bg-[#2b2926] hover:bg-[#45413c] rounded-full normal-case",
              footerActionLink: "text-[#6b4fb8] hover:text-[#57409a]",
              formFieldInput: "rounded-2xl border-[#ede9e1] focus:ring-[#6e6291]",
            },
          }}
        />
        <p className="text-xs text-ink-mute text-center mt-5 leading-relaxed">
          By creating an account you agree to our{" "}
          <Link href="/terms" className="underline hover:text-ink-soft">Terms</Link> and{" "}
          <Link href="/privacy" className="underline hover:text-ink-soft">Privacy Policy</Link>.
        </p>
      </div>
    </div>
  );
}