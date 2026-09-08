"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/site";
import SchoolLogo from "@/components/ui/SchoolLogo";

const navItems = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/about", label: "About Us", icon: "info" },
  { href: "/academics", label: "Academics", icon: "school" },
  { href: "/campus", label: "Campus", icon: "apartment" },
  { href: "/activities", label: "Activities", icon: "sports_soccer" },
  { href: "/student-life", label: "Student Life", icon: "emoji_people" },
  { href: "/achievements", label: "Achievements", icon: "military_tech" },
  { href: "/events", label: "Events", icon: "event" },
  { href: "/admissions", label: "Admissions", icon: "assignment_ind" },
  { href: "/contact", label: "Contact", icon: "contact_page" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile Hamburger Toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed top-4 left-4 z-[60] w-10 h-10 rounded-xl bg-white shadow-md border border-[#eeeef0] flex items-center justify-center text-[#1a1c1e] hover:bg-[#f3f3f6] transition-colors lg:hidden"
        aria-label="Toggle navigation"
      >
        <span className="material-symbols-outlined text-[20px]">
          {mobileOpen ? "close" : "menu"}
        </span>
      </button>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[55] bg-[#1a1c1e]/40 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full w-64 bg-[#f3f3f6] z-[56] flex flex-col justify-between py-4 shadow-[1px_0_8px_rgba(0,0,0,0.04)] border-r border-[#eeeef0] transition-transform duration-300 ease-in-out overflow-y-auto max-h-screen ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Top: Brand + Search + Nav */}
        <div className="flex flex-col gap-3 px-4 pt-10 lg:pt-0">
          {/* Brand */}
          <div className="py-1">
            <SchoolLogo variant="compact" />
          </div>

          {/* Search Bar */}
          <div className="mt-1">
            <button className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-white text-[#434652] hover:bg-[#e8e8ea] hover:text-[#1a1c1e] transition-colors shadow-[0_1px_3px_rgba(30,32,34,0.04)] border border-[#eeeef0]">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px]">search</span>
                <span className="font-label-lg text-[12px]">Search pages...</span>
              </div>
              <kbd className="font-code-sm text-[10px] bg-[#eeeef0] px-1.5 py-0.5 rounded text-[#434652]">
                ⌘K
              </kbd>
            </button>
          </div>

          {/* Nav Links */}
          <nav className="flex flex-col gap-0.5 mt-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-xl font-label-lg text-[13px] transition-all ${
                    isActive
                      ? "bg-[#2451b2] text-[#bcccff] shadow-[0_2px_6px_-1px_rgba(30,32,34,0.06)]"
                      : "text-[#434652] hover:bg-[#eeeef0] hover:text-[#1a1c1e]"
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom: User / Admissions */}
        <div className="px-4 pt-3 flex flex-col gap-2 border-t border-[#eeeef0] mt-2">
          {/* Quick Admissions CTA */}
          <Link
            href="/admissions"
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#003994] text-white hover:bg-[#2451b2] transition-colors shadow-sm"
          >
            <span className="material-symbols-outlined text-[18px]">assignment_ind</span>
            <span className="font-label-lg text-[13px]">Apply Now</span>
          </Link>

          {/* Contact pill */}
          <a
            href={siteConfig.social.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-[#eeeef0] transition-all"
          >
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#003994] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-white text-[16px]">school</span>
              </div>
              <div className="flex flex-col text-left">
                <span className="font-label-lg text-[12px] text-[#1a1c1e] leading-none">
                  {siteConfig.shortName}
                </span>
                <span className="font-label-md text-[10px] text-[#747684] leading-tight mt-0.5">
                  WhatsApp Enquiry
                </span>
              </div>
            </div>
            <span className="material-symbols-outlined text-[16px] text-[#434652]">chat</span>
          </a>
        </div>
      </aside>
    </>
  );
}
