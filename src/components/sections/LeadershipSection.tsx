"use client";

import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function LeadershipSection() {
  return (
    <section className="py-14 sm:py-28 bg-[#f9f9fc] border-b border-[#eeeef0] overflow-hidden w-full">
      <Container size="default">
        <SectionHeading
          eyebrow="GUIDING VISION"
          title="Leadership With Heart & Purpose"
          subtitle="Founded in 2000 with a steadfast commitment to bringing top-tier foundational education, moral character, and modern opportunity to the children of Pinnintipeta."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left: Campus photo with founder overlay */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] rounded-xl overflow-hidden shadow-[0_4px_24px_-4px_rgba(30,32,34,0.14)] border border-[#eeeef0] bg-[#eeeef0]">
              <Image src="/images/campus/campus-front.jpg" alt="Sri Chanukya School Campus & Leadership" fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1c1e]/85 via-[#1a1c1e]/30 to-transparent" />
              <div className="absolute bottom-4 sm:bottom-5 left-4 sm:left-5 right-4 sm:right-5 text-white space-y-1">
                <span className="font-label-md text-[10px] uppercase tracking-wider text-[#b2c5ff] block">Founders & Stewards</span>
                <p className="font-serif text-lg sm:text-xl text-white">Metta Vaikuntarao & Metta Suguna Kumari</p>
                <p className="font-body-sm text-[11px] sm:text-[12px] text-white/70">M.Sc., B.Ed. · Guiding Sri Chanukya since 2000</p>
              </div>
            </div>
            {/* Estd badge */}
            <div className="absolute -bottom-3 -right-2 sm:-bottom-5 sm:-right-5 flex flex-col items-center justify-center w-16 sm:w-20 h-16 sm:h-20 rounded-full bg-[#003994] text-white border-2 sm:border-4 border-[#f9f9fc] shadow-xl">
              <span className="font-label-md text-[8px] sm:text-[9px] text-[#b2c5ff] uppercase">ESTD</span>
              <span className="font-serif text-base sm:text-lg font-bold">2000</span>
            </div>
          </div>

          {/* Right: Quote + philosophy */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-7">
            <div className="space-y-2 sm:space-y-3">
              <span className="font-code-sm text-[10px] uppercase tracking-wider text-[#747684] block">
                Correspondent & Principal&apos;s Reflection
              </span>
              <blockquote className="font-serif text-xl sm:text-3xl text-[#1a1c1e] leading-[1.25] italic border-l-4 border-[#003994] pl-4 sm:pl-5">
                &ldquo;Every child who steps through our school gates possesses an unwritten future. It is our sacred duty not simply to prepare them for an exam, but to instill a moral compass, resilience, and an insatiable desire to understand the world.&rdquo;
              </blockquote>
            </div>

            <div className="space-y-4 font-body-md text-[14px] text-[#434652] leading-relaxed">
              <p>
                When we laid the foundations of Sri Chanukya School in the year 2000, our conviction was simple: children growing up in and around Pinnintipeta deserve the exact same high-caliber English education, laboratory facilities, and conceptual mentoring found in premier metropolitan institutions.
              </p>
              <p>
                Over the past 25 years, that commitment has borne fruit in state board ranks — including our historic 593/600 in AP SSC — but even more importantly, in thousands of alumni who walk with integrity, compassion, and the quiet dignity of educated citizens.
              </p>
            </div>

            {/* Leadership Cards */}
            <div className="pt-5 border-t border-[#eeeef0] grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { name: "Metta Vaikuntarao", role: "Founder & Correspondent (M.Sc., B.Ed.)", note: "Advocate for accessible quality education", icon: "person" },
                { name: "Metta Suguna Kumari", role: "Principal (M.Sc., B.Ed.)", note: "Academic director & child mentor", icon: "supervisor_account" },
              ].map((leader) => (
                <div key={leader.name} className="flex items-start gap-3 p-4 rounded-xl bg-white border border-[#eeeef0]">
                  <div className="w-10 h-10 rounded-full bg-[#003994] flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-white text-[18px]">{leader.icon}</span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="font-serif text-[15px] font-medium text-[#1a1c1e] block">{leader.name}</span>
                    <span className="font-label-md text-[11px] text-[#003994] block">{leader.role}</span>
                    <span className="font-body-sm text-[11px] text-[#747684]">{leader.note}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
