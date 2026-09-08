import Link from "next/link";
import Image from "next/image";

interface SchoolLogoProps {
  variant?: "compact" | "full" | "mark" | "header";
  size?: "sm" | "md" | "lg" | "xl";
  light?: boolean;
  className?: string;
  href?: string;
}

export default function SchoolLogo({
  variant = "compact",
  size = "md",
  light = false,
  className = "",
  href = "/",
}: SchoolLogoProps) {
  // Dimension mappings for crest icon
  const iconDimensions = {
    sm: { w: 32, h: 32, class: "w-8 h-8" },
    md: { w: 40, h: 40, class: "w-10 h-10" },
    lg: { w: 48, h: 48, class: "w-12 h-12" },
    xl: { w: 60, h: 60, class: "w-15 h-15" },
  }[size];

  // Mark-only variant (standalone crest badge)
  if (variant === "mark") {
    const markContent = (
      <div
        className={`relative flex items-center justify-center shrink-0 rounded-xl overflow-hidden transition-transform duration-200 hover:scale-105 ${iconDimensions.class} ${className}`}
      >
        <Image
          src="/logo-mark.svg"
          alt="Sri Chanukya School Emblem"
          width={iconDimensions.w}
          height={iconDimensions.h}
          className="w-full h-full object-contain drop-shadow-sm"
          priority
        />
      </div>
    );

    return href ? (
      <Link href={href} aria-label="Sri Chanukya School Home" className="inline-flex">
        {markContent}
      </Link>
    ) : (
      markContent
    );
  }

  // Full / Editorial variant (large display for Footer, Admissions, Hero)
  if (variant === "full") {
    const fullContent = (
      <div className={`flex items-center gap-3.5 group ${className}`}>
        <div
          className={`relative rounded-xl overflow-hidden bg-[#002766] p-1.5 shadow-[0_4px_14px_rgba(0,57,148,0.22)] border border-[#f59e0b]/40 shrink-0 transition-transform duration-200 group-hover:scale-105 ${
            size === "xl" ? "w-16 h-16" : "w-12 h-12"
          }`}
        >
          <Image
            src="/logo-mark.svg"
            alt="Sri Chanukya School Crest"
            width={64}
            height={64}
            className="w-full h-full object-contain"
            priority
          />
        </div>

        <div className="flex flex-col min-w-0">
          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span
              className={`font-serif font-semibold tracking-tight leading-tight ${
                size === "xl" ? "text-2xl" : "text-xl"
              } ${light ? "text-white" : "text-[#1a1c1e]"}`}
            >
              Sri Chanukya
            </span>
            <span
              className={`font-serif italic font-normal ${
                size === "xl" ? "text-2xl" : "text-xl"
              } ${light ? "text-[#bcccff]" : "text-[#003994]"}`}
            >
              School
            </span>
          </div>

          <p
            className={`font-label-md text-[10px] uppercase font-bold tracking-[0.14em] mt-0.5 ${
              light ? "text-[#ffdcc3]" : "text-[#904d00]"
            }`}
          >
            Pinnintipeta, Andhra Pradesh
          </p>

          <p
            className={`font-code-sm text-[10px] ${
              light ? "text-white/60" : "text-[#747684]"
            }`}
          >
            Estd. 2000 · 25+ Years of Excellence
          </p>
        </div>
      </div>
    );

    return href ? (
      <Link href={href} aria-label="Sri Chanukya School Home">
        {fullContent}
      </Link>
    ) : (
      fullContent
    );
  }

  // Header variant (compact horizontal for top header)
  if (variant === "header") {
    const headerContent = (
      <div className={`flex items-center gap-2.5 group ${className}`}>
        <div className="w-7 h-7 rounded-lg overflow-hidden bg-[#002766] p-0.5 shadow-sm border border-[#f59e0b]/30 shrink-0">
          <Image
            src="/logo-mark.svg"
            alt="Sri Chanukya School Emblem"
            width={28}
            height={28}
            className="w-full h-full object-contain"
          />
        </div>
        <div className="flex items-center gap-1.5 font-label-lg text-[13px] font-semibold text-[#1a1c1e] group-hover:text-[#003994] transition-colors">
          <span>Sri Chanukya School</span>
        </div>
      </div>
    );

    return href ? (
      <Link href={href} aria-label="Sri Chanukya School Home">
        {headerContent}
      </Link>
    ) : (
      headerContent
    );
  }

  // Default "compact" variant (perfect for Sidebar navigation)
  const compactContent = (
    <div className={`flex items-center gap-2.5 py-1 px-1 group ${className}`}>
      {/* Official Emblem Mark */}
      <div className="relative w-9 h-9 rounded-xl overflow-hidden bg-[#002766] p-1 shadow-[0_2px_8px_rgba(0,57,148,0.2)] border border-[#f59e0b]/40 shrink-0 transition-transform duration-200 group-hover:scale-105">
        <Image
          src="/logo-mark.svg"
          alt="Sri Chanukya School Emblem"
          width={36}
          height={36}
          className="w-full h-full object-contain"
          priority
        />
      </div>

      {/* Brand Title + Metadata */}
      <div className="flex flex-col min-w-0">
        <div className="flex items-baseline gap-1">
          <span className="font-headline-sm text-[15px] font-bold text-[#1a1c1e] group-hover:text-[#003994] transition-colors leading-none truncate">
            Sri Chanukya
          </span>
          <span className="font-serif italic text-[14px] text-[#003994] leading-none">
            School
          </span>
        </div>
        <span className="font-code-sm text-[10px] text-[#747684] leading-tight mt-1 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]" />
          <span>Pinnintipeta · Estd. 2000</span>
        </span>
      </div>
    </div>
  );

  return href ? (
    <Link href={href} aria-label="Sri Chanukya School - Home" className="block focus:outline-none">
      {compactContent}
    </Link>
  ) : (
    compactContent
  );
}
