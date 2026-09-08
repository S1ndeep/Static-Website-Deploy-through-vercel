"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";
import { Menu, X, ArrowRight } from "lucide-react";
import SchoolLogo from "@/components/ui/SchoolLogo";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#EAE3D6] py-3.5 shadow-[0_2px_15px_-3px_rgba(24,28,34,0.05)]"
            : "bg-transparent py-5 border-b border-transparent"
        )}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between">
          {/* School Brand Mark */}
          <SchoolLogo variant="compact" />

          {/* Desktop Editorial Navigation Links */}
          <nav className="hidden xl:flex items-center gap-7">
            {siteConfig.navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "text-xs uppercase tracking-[0.18em] font-medium transition-colors relative py-1",
                    isActive
                      ? "text-[#0A1628] font-bold"
                      : "text-[#5A6372] hover:text-[#0A1628]"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C99A3E]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] bg-[#0A1628] text-[#FAF8F5] hover:bg-[#C99A3E] hover:text-[#0A1628] px-5 py-2.5 transition-all duration-300 border border-[#0A1628] hover:border-[#C99A3E]"
            >
              <span>Admissions</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
            className="xl:hidden p-2 text-[#0A1628] hover:text-[#C99A3E] transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Fullscreen Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-[#FAF8F5] pt-24 px-6 pb-8 flex flex-col justify-between overflow-y-auto animate-in fade-in duration-300 xl:hidden">
          <div className="flex flex-col gap-3">
            <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#AD7E28] mb-2">
              Navigation
            </span>
            {siteConfig.navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "font-serif text-2xl font-normal py-2 border-b border-[#EAE3D6] flex items-center justify-between transition-colors",
                    isActive
                      ? "text-[#C99A3E] italic font-semibold"
                      : "text-[#0A1628] hover:text-[#C99A3E]"
                  )}
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-4 h-4 opacity-40" />
                </Link>
              );
            })}
          </div>

          <div className="pt-8 border-t border-[#D8CEBE] mt-8 space-y-4">
            <Link
              href="/admissions"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 bg-[#0A1628] text-[#FAF8F5] uppercase text-xs tracking-widest font-bold"
            >
              <span>Begin Admissions Enquiry</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <div className="text-center text-xs text-[#6A7382]">
              Near APGVB Bank, Pinnintipeta, Andhra Pradesh
              <br />
              Ph: +91 8919596497 • 25+ Years Legacy
            </div>
          </div>
        </div>
      )}
    </>
  );
}
