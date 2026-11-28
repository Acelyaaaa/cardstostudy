"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton, useUser } from "@clerk/nextjs";
import {
  Menu,
  X,
  LayoutDashboard,
  FileUp,
  BookOpen,
  Brain,
  MessageCircle,
  TrendingUp,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Logo from "@/components/Logo";

const nav = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Upload", href: "/dashboard/upload", icon: FileUp },
  { label: "My Decks", href: "/dashboard/decks", icon: BookOpen },
  { label: "Study", href: "/dashboard/study", icon: Brain },
  { label: "AI Tutor", href: "/dashboard/tutor", icon: MessageCircle },
  { label: "Progress", href: "/dashboard/progress", icon: TrendingUp },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const { user } = useUser();

  const name = user?.firstName || "Student";
  const email = user?.primaryEmailAddress?.emailAddress || "";

  return (
    <>
      <header className="md:hidden sticky top-3 z-40 mx-3 mt-3 flex items-center justify-between h-12 pl-4 pr-2 rounded-full border border-line bg-white/85 backdrop-blur shadow-soft">
        <Link href="/dashboard">
          <Logo />
        </Link>
        <button
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="p-2 text-ink-soft hover:text-ink transition-colors duration-150"
        >
          <Menu className="w-5 h-5" />
        </button>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-[#2b2926]/25" onClick={() => setOpen(false)} />
          <nav className="absolute right-3 top-3 bottom-3 w-64 rounded-[28px] bg-white border border-line shadow-soft flex flex-col">
            <div className="flex items-center justify-between px-5 h-14">
              <span className="font-medium text-sm text-ink">Menu</span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="text-ink-mute hover:text-ink transition-colors duration-150"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 py-2 px-3 flex flex-col gap-1">
              {nav.map(({ label, href, icon: Icon }) => {
                const active = href === "/dashboard" ? path === "/dashboard" : path.startsWith(href);
                return (
                  <Link key={href} href={href} onClick={() => setOpen(false)}>
                    <span
                      className={cn(
                        "flex items-center gap-3 px-4 py-2.5 rounded-full text-sm",
                        active ? "bg-cream border border-line text-ink font-medium" : "text-ink-soft hover:text-ink hover:bg-cream"
                      )}
                    >
                      <Icon className={cn("w-4 h-4", active && "text-coral-deep")} />
                      {label}
                    </span>
                  </Link>
                );
              })}
            </div>
            <div className="border-t border-line p-4">
              <div className="flex items-center gap-3">
                <UserButton afterSignOutUrl="/" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-ink truncate">{name}</p>
                  <p className="text-xs text-ink-mute truncate">{email}</p>
                </div>
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}