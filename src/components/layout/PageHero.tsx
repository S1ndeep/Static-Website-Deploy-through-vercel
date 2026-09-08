import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Container from "@/components/ui/Container";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  italicWord?: string;
}

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbs = [],
  italicWord,
}: PageHeroProps) {
  let renderedTitle = <>{title}</>;
  if (italicWord && title.includes(italicWord)) {
    const parts = title.split(italicWord);
    renderedTitle = (
      <>
        {parts[0]}
        <span className="editorial-italic font-serif">{italicWord}</span>
        {parts[1]}
      </>
    );
  }

  return (
    <section className="relative pt-24 pb-12 sm:pt-36 sm:pb-20 bg-[#FAF8F5] text-[#0A1628] border-b border-[#E8E0D2] overflow-hidden">
      {/* Subtle architectural background grid */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#0A1628 1px, transparent 1px), linear-gradient(to right, #0A1628 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <Container size="default" className="relative z-10">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-4 sm:mb-6 flex flex-wrap items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] font-semibold tracking-[0.15em] sm:tracking-[0.2em] uppercase text-[#768090]">
          <Link href="/" className="hover:text-[#0A1628] transition-colors">
            Home
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <span key={idx} className="flex items-center gap-1.5 sm:gap-2">
              <ChevronRight className="w-3 h-3 text-[#A8B2C0] shrink-0" />
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-[#0A1628] transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-[#0A1628] font-bold">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        {/* Eyebrow */}
        {eyebrow && (
          <div className="flex items-center gap-3 mb-3 sm:mb-4">
            <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#AD7E28]">
              {eyebrow}
            </span>
            <span className="h-px w-6 sm:w-8 bg-[#AD7E28]/40" />
          </div>
        )}

        {/* Title */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#0A1628] max-w-4xl leading-[1.15] sm:leading-[1.12] tracking-tight break-words">
          {renderedTitle}
        </h1>

        {/* Subtitle */}
        {subtitle && (
          <p className="mt-6 text-base sm:text-lg text-[#555E6D] max-w-2xl leading-relaxed font-light">
            {subtitle}
          </p>
        )}
      </Container>
    </section>
  );
}
