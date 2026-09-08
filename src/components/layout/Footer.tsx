import Link from "next/link";
import { siteConfig } from "@/data/site";
import SchoolLogo from "@/components/ui/SchoolLogo";

export default function Footer() {
  return (
    <footer className="bg-[#f3f3f6] text-[#1a1c1e] pt-14 pb-8 border-t border-[#eeeef0]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Top Editorial Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#eeeef0]">
          {/* Brand & Mission */}
          <div className="md:col-span-5 space-y-5">
            <SchoolLogo variant="full" size="lg" />

            <p className="font-serif italic text-[15px] text-[#434652] leading-relaxed max-w-sm">
              &ldquo;Educating minds with artificial intelligence, nurturing hearts with timeless character.&rdquo;
            </p>

            <p className="font-body-sm text-[13px] text-[#747684] leading-relaxed max-w-sm">
              Founded in 2000 by Metta Vaikuntarao & Metta Suguna Kumari, Sri Chanukya School has completed 25+ years of dedicated educational service from Playschool to Class 10.
            </p>

            <a
              href={siteConfig.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-[#1a1c1e] font-label-lg text-[13px] border border-[#eeeef0] hover:border-[#c4c6d4] hover:shadow-sm transition-all max-w-full"
            >
              <span className="material-symbols-outlined text-[16px] text-[#25D366] shrink-0">chat</span>
              <span className="truncate">WhatsApp Enquiry: +91 8790417789</span>
            </a>
          </div>

          {/* Explore */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-label-md text-[11px] font-semibold uppercase tracking-[0.08em] text-[#003994]">Explore</h4>
            <ul className="space-y-2 font-label-lg text-[13px]">
              {[
                { href: "/about", label: "Our Story & Values" },
                { href: "/academics", label: "Academic Stages" },
                { href: "/campus", label: "Campus Facilities" },
                { href: "/activities", label: "Clubs & Sports" },
                { href: "/student-life", label: "Student Life" },
                { href: "/achievements", label: "593/600 SSC Honors" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-[#434652] hover:text-[#003994] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Admissions */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-label-md text-[11px] font-semibold uppercase tracking-[0.08em] text-[#003994]">Admissions</h4>
            <ul className="space-y-2 font-label-lg text-[13px]">
              {[
                { href: "/admissions", label: "Enrolment Process" },
                { href: "/admissions#eligibility", label: "Required Documents" },
                { href: "/admissions#faq", label: "Admission FAQ" },
                { href: "/events", label: "School Events" },
                { href: "/contact", label: "Campus Location" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-[#434652] hover:text-[#003994] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-label-md text-[11px] font-semibold uppercase tracking-[0.08em] text-[#003994]">Pinnintipeta Campus</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-[16px] text-[#003994] shrink-0 mt-0.5">location_on</span>
                <span className="font-body-sm text-[13px] text-[#434652]">{siteConfig.contact.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[16px] text-[#003994] shrink-0">call</span>
                <span className="font-body-sm text-[13px] text-[#434652]">
                  Admissions:{" "}
                  <a href={`tel:${siteConfig.contact.phone}`} className="text-[#1a1c1e] hover:text-[#003994] transition-colors font-medium">
                    {siteConfig.contact.phone}
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[16px] text-[#003994] shrink-0">call</span>
                <span className="font-body-sm text-[13px] text-[#434652]">
                  Office:{" "}
                  <a href={`tel:${siteConfig.contact.officePhone}`} className="text-[#1a1c1e] hover:text-[#003994] transition-colors font-medium">
                    {siteConfig.contact.officePhone}
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[16px] text-[#003994] shrink-0">mail</span>
                <span className="font-body-sm text-[13px] text-[#434652] break-all">{siteConfig.contact.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-[16px] text-[#003994] shrink-0 mt-0.5">schedule</span>
                <span className="font-body-sm text-[13px] text-[#434652]">{siteConfig.contact.workingHours} (Sun Closed)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-body-sm text-[12px] text-[#747684] text-center sm:text-left">
          <p>© {new Date().getFullYear()} Sri Chanukya School, Pinnintipeta. 25+ Years of Cultivating Potential.</p>
          <div className="flex flex-wrap justify-center sm:justify-end items-center gap-2 sm:gap-4 font-label-md text-[10px] uppercase tracking-wider">
            <span>Andhra Pradesh State Board</span>
            <span>•</span>
            <span>Estd. 2000</span>
            <span>•</span>
            <Link href="/contact" className="hover:text-[#003994] transition-colors">Pinnintipeta Campus</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
