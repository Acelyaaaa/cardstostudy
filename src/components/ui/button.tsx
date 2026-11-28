import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-[background-color,border-color,color,transform] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6e6291]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#fdfcf8] disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97]",
  {
    variants: {
      variant: {
        default: "bg-coral text-ink hover:bg-[#b9a3ea]",
        dark: "bg-ink text-white hover:bg-[#45413c]",
        outline: "border border-line bg-white text-ink hover:bg-cream hover:border-[#ddd7cc]",
        ghost: "text-ink-soft hover:bg-black/5 hover:text-ink",
        danger: "bg-[#d9645b] text-white hover:bg-[#c8554c]",
        success: "bg-sage text-sage-deep hover:bg-[#dce7dc]",
        secondary: "bg-lavender text-ink hover:bg-[#e5e2ee]",
      },
      size: {
        sm: "h-9 px-4 text-[13px]",
        default: "h-11 px-6",
        lg: "h-12 px-7 text-base",
        icon: "h-10 w-10 shrink-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  )
);
Button.displayName = "Button";

export { Button, buttonVariants };