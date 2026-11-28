import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "easy" | "medium" | "hard" | "success" | "warning";
}

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        {
          "bg-lavender text-ink-soft": variant === "default",
          "bg-sage text-sage-deep": variant === "easy" || variant === "success",
          "bg-[#fff1dc] text-[#8a5a1f]": variant === "medium" || variant === "warning",
          "bg-coral-soft text-coral-deep": variant === "hard",
        },
        className
      )}
      {...props}
    />
  );
}