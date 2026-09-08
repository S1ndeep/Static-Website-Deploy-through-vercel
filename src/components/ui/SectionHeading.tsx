"use client";

import { cn } from "@/lib/cn";
import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
  serifItalicWord?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  light = false,
  className,
  serifItalicWord,
}: SectionHeadingProps) {
  let renderedTitle = <>{title}</>;
  if (serifItalicWord && title.includes(serifItalicWord)) {
    const parts = title.split(serifItalicWord);
    renderedTitle = (
      <>
        {parts[0]}
        <span className="font-serif italic">{serifItalicWord}</span>
        {parts[1]}
      </>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className={cn(
        "mb-10 sm:mb-14",
        align === "center" ? "text-center max-w-3xl mx-auto" : "max-w-3xl",
        className
      )}
    >
      {eyebrow && (
        <div className="flex items-center gap-2.5 mb-3">
          <span
            className={cn(
              "font-label-md text-[11px] uppercase tracking-[0.08em] font-semibold",
              light ? "text-[#b2c5ff]" : "text-[#003994]"
            )}
          >
            {eyebrow}
          </span>
          <span
            className={cn(
              "h-px w-8",
              light ? "bg-[#b2c5ff]/40" : "bg-[#003994]/25"
            )}
          />
        </div>
      )}

      <h2
        className={cn(
          "font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.15] tracking-tight",
          light ? "text-white" : "text-[#1a1c1e]"
        )}
      >
        {renderedTitle}
      </h2>

      {subtitle && (
        <p
          className={cn(
            "mt-4 text-base sm:text-lg leading-relaxed font-normal",
            light ? "text-[#b2c5ff]/80" : "text-[#434652]"
          )}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
