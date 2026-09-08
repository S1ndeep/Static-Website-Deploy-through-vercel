import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface BadgeProps {
  children: ReactNode;
  variant?: "navy" | "gold" | "cyan" | "outline" | "white";
  size?: "sm" | "md";
  className?: string;
}

export default function Badge({
  children,
  variant = "navy",
  size = "md",
  className,
}: BadgeProps) {
  const variants = {
    navy: "bg-blue-950/5 text-blue-950 border border-blue-900/10",
    gold: "bg-amber-400/10 text-amber-700 border border-amber-500/20",
    cyan: "bg-sky-400/10 text-sky-700 border border-sky-500/20",
    outline: "bg-transparent text-slate-700 border border-slate-300",
    white: "bg-white/10 backdrop-blur-md text-white border border-white/20",
  };

  const sizes = {
    sm: "px-2.5 py-0.5 text-xs font-medium tracking-wide",
    md: "px-3.5 py-1 text-xs sm:text-sm font-semibold tracking-wide",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full uppercase",
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </span>
  );
}
