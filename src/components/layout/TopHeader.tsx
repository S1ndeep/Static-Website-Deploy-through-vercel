"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const breadcrumbMap: Record<string, string> = {
  "/": "Home",
  "/about": "About Us",
  "/academics": "Academics",
  "/campus": "Campus",
  "/activities": "Activities",
  "/student-life": "Student Life",
  "/achievements": "Achievements",
  "/events": "Events",
  "/admissions": "Admissions",
  "/contact": "Contact",
};

export default function TopHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const currentPage = breadcrumbMap[pathname] ?? "Page";

  return (
    <header
      className={`fixed top-0 left-0 lg:left-64 right-0 h-16 z-40 flex items-center justify-between pl-16 pr-4 lg:px-6 transition-all duration-300 ${
        scrolled
          ? "bg-[#f9f9fc]/95 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.06)] border-b border-[#eeeef0]"
          : "bg-[#f9f9fc]/85 backdrop-blur-md border-b border-[#eeeef0]"
      }`}
    >
      {/* Left: Breadcrumb + Status */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex items-center gap-2 text-[#434652] truncate">
          <Link
            href="/"
            className="flex items-center gap-1.5 font-label-lg text-[13px] hover:text-[#003994] cursor-pointer transition-colors group shrink-0"
          >
            <div className="w-5 h-5 rounded overflow-hidden bg-[#002766] p-0.5 border border-[#f59e0b]/40 shrink-0 group-hover:scale-105 transition-transform">
              <Image
                src="/logo-mark.svg"
                alt="Emblem"
                width={20}
                height={20}
                className="w-full h-full object-contain"
              />
            </div>
            <span className="font-semibold text-[#1a1c1e] group-hover:text-[#003994]">Sri Chanukya</span>
          </Link>
          <span className="material-symbols-outlined text-[14px] text-[#747684]">chevron_right</span>
          <span className="font-label-lg text-[13px] text-[#1a1c1e] font-semibold truncate">{currentPage}</span>
        </div>
        <span className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-full bg-[#e8e8ea] font-label-md text-[11px] text-[#434652] shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2451b2]"></span>
          AP Board
        </span>
      </div>

      {/* Right: Controls */}
      <div className="flex items-center gap-2">
        {/* Page Stats */}
        <div className="hidden sm:flex items-center gap-1.5 text-[#434652]">
          <span className="material-symbols-outlined text-[16px]">menu_book</span>
          <span className="font-code-sm text-[11px]">25+ Yrs</span>
          <div className="w-14 h-1 rounded-full bg-[#e8e8ea] overflow-hidden">
            <div className="w-4/5 h-full bg-[#003994]"></div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-1">
          <button
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-[#434652] hover:text-[#1a1c1e] hover:bg-[#eeeef0] transition-colors font-label-lg text-[13px]"
            type="button"
          >
            <span className="material-symbols-outlined text-[16px]">share</span>
            <span>Share</span>
          </button>
          <Link
            href="/contact"
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#f9f9fc] shadow-[0_1px_3px_rgba(30,32,34,0.06)] border border-[#eeeef0] text-[#1a1c1e] hover:bg-[#eeeef0] transition-colors font-label-lg text-[13px]"
          >
            <span className="material-symbols-outlined text-[16px]">contact_page</span>
            <span>Contact Us</span>
          </Link>
          <Link
            href="/admissions"
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#2451b2] text-[#bcccff] hover:bg-[#003994] hover:text-white transition-all shadow-[0_2px_6px_-1px_rgba(30,32,34,0.08)] font-label-lg text-[13px]"
          >
            <span className="material-symbols-outlined text-[16px]">assignment_ind</span>
            <span>Admissions</span>
          </Link>
        </div>

        {/* School Crest Badge Link */}
        <Link
          href="/about"
          title="Sri Chanukya School — Estd. 2000"
          className="w-8 h-8 rounded-full bg-[#002766] border border-[#f59e0b]/50 p-1 flex items-center justify-center ml-1 shadow-sm hover:scale-110 transition-transform shrink-0"
        >
          <Image
            src="/logo-mark.svg"
            alt="Sri Chanukya School Crest"
            width={26}
            height={26}
            className="w-full h-full object-contain"
          />
        </Link>
      </div>
    </header>
  );
}
