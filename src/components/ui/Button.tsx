"use client";

import { cn } from "@/lib/cn";
import { type ReactNode, type ButtonHTMLAttributes } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "dark" | "outline" | "text";
  size?: "sm" | "md" | "lg";
  href?: string;
  children: ReactNode;
  className?: string;
  showArrow?: boolean;
}

export default function Button({
  variant = "primary",
  size = "md",
  href,
  children,
  className,
  showArrow = true,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-medium transition-all duration-300 group cursor-pointer select-none tracking-wider uppercase text-xs";

  const variants = {
    primary:
      "bg-[#0A1628] text-[#FAF8F5] hover:bg-[#1E3456] px-6 py-3.5 border border-[#0A1628] shadow-sm",
    secondary:
      "bg-[#FAF8F5] text-[#0A1628] hover:bg-[#FFFFFF] px-6 py-3.5 border border-[#D8CEBE] hover:border-[#0A1628] shadow-sm",
    dark:
      "bg-[#C99A3E] text-[#0A1628] hover:bg-[#E0BA68] px-6 py-3.5 font-bold border border-[#C99A3E]",
    outline:
      "bg-transparent text-[#0A1628] hover:bg-[#0A1628] hover:text-[#FAF8F5] px-6 py-3.5 border border-[#181C22]",
    text:
      "bg-transparent text-[#0A1628] hover:text-[#C99A3E] p-0 border-b border-current pb-0.5 tracking-widest font-semibold",
  };

  const sizes = {
    sm: "text-[11px] px-4 py-2.5",
    md: "text-xs px-6 py-3.5",
    lg: "text-xs px-8 py-4",
  };

  const classes = cn(
    baseStyles,
    variants[variant],
    variant !== "text" && sizes[size],
    className
  );

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1 shrink-0" />
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {content}
    </button>
  );
}
