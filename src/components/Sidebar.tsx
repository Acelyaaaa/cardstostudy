"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton, useUser } from "@clerk/nextjs";
import { motion } from "framer-motion";
import {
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

export default function Sidebar() {
  const path = usePathname();
  const { user } = useUser();

  const name = user?.firstName || user?.username || "Student";
  const email = user?.primaryEmailAddress?.emailAddress || "";

  return (
    <aside className="hidden md:flex flex-col w-60 shrink-0 m-3 mr-0 rounded-[28px] border border-line bg-white/70 backdrop-blur-sm h-[calc(100vh-1.5rem)] sticky top-3 z-30">
      <Link href="/dashboard" className="flex items-center px-6 h-16">
        <Logo />
      </Link>

      <nav className="flex-1 py-2 px-3 flex flex-col gap-1 overflow-y-auto">
        {nav.map(({ label, href, icon: Icon }) => {
          const active = href === "/dashboard" ? path === "/dashboard" : path.startsWith(href);
          return (
            <Link key={href} href={href} className="relative block">
              {active && (
                <motion.span
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-full bg-white shadow-soft border border-line"
                  transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                />
              )}
              <span
                className={cn(
                  "relative flex items-center gap-3 px-4 py-2.5 rounded-full text-sm transition-colors duration-150",
                  active ? "text-ink font-medium" : "text-ink-soft hover:text-ink hover:bg-white/60"
                )}
              >
                <Icon className={cn("w-4 h-4 shrink-0", active && "text-coral-deep")} />
                {label}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-line p-3">
        <div className="flex items-center gap-3 px-2 py-2">
          <UserButton afterSignOutUrl="/" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-ink truncate">{name}</p>
            <p className="text-xs text-ink-mute truncate">{email}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}