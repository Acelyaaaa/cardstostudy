import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="relative min-h-screen bg-cream flex items-center justify-center p-4 overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="float-a absolute -top-28 left-[8%] w-[420px] h-[420px] rounded-[58%_42%_55%_45%/50%_55%_45%_50%] bg-coral opacity-30 blur-3xl" />
        <div className="float-b absolute -bottom-24 right-[4%] w-[380px] h-[380px] rounded-[45%_55%_40%_60%/55%_45%_55%_45%] bg-lavender blur-3xl" />
      </div>
      <div className="relative w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-medium tracking-tight text-ink">Welcome back</h1>
          <p className="text-sm text-ink-soft mt-1">Sign in to continue studying</p>
        </div>
        <SignIn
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
      </div>
    </div>
  );
}