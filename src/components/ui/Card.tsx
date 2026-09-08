import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface CardProps {
  children: ReactNode;
  className?: string;
  variant?: "surface" | "glass" | "glass-dark" | "outline" | "elevated";
  hover?: boolean;
  glow?: "none" | "gold" | "cyan";
  onClick?: () => void;
}

export default function Card({
  children,
  className,
  variant = "surface",
  hover = true,
  glow = "none",
  onClick,
}: CardProps) {
  const variants = {
    surface: "bg-white text-slate-800 border border-slate-100 shadow-sm",
    elevated: "bg-white text-slate-800 border border-slate-100/80 shadow-lg shadow-slate-900/5",
    glass: "bg-white/70 backdrop-blur-md text-slate-800 border border-white/60 shadow-lg",
    "glass-dark": "bg-slate-900/70 backdrop-blur-md text-white border border-white/10 shadow-2xl",
    outline: "bg-transparent border border-slate-200 text-slate-800",
  };

  const glows = {
    none: "",
    gold: "hover:shadow-[0_0_30px_rgba(201,168,76,0.25)] hover:border-amber-400/40",
    cyan: "hover:shadow-[0_0_30px_rgba(56,189,248,0.25)] hover:border-sky-400/40",
  };

  return (
    <div
      onClick={onClick}
      className={cn(
        "rounded-2xl p-6 sm:p-8 transition-all duration-300",
        variants[variant],
        hover && "hover:-translate-y-1.5 hover:shadow-xl",
        glows[glow],
        onClick && "cursor-pointer",
        className
      )}
    >
      {children}
    </div>
  );
}
