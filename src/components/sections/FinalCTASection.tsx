"use client";

import Container from "@/components/ui/Container";
import Link from "next/link";
import Image from "next/image";

export default function FinalCTASection() {
  return (
    <section className="py-14 sm:py-28 bg-[#003994] text-white relative overflow-hidden w-full">
      {/* Ambient glow layers */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[700px] h-[300px] sm:h-[500px] bg-[#2451b2]/40 rounded-full blur-[80px] sm:blur-[100px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-48 sm:w-72 h-48 sm:h-72 bg-[#dae2ff]/15 rounded-full blur-[60px] sm:blur-[80px] pointer-events-none" />

      {/* Subtle grid */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />

      <Container size="default" className="relative z-10 text-center px-4 sm:px-6">
        <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8">
          {/* School Crest Badge */}
          <div className="w-14 sm:w-16 h-14 sm:h-16 rounded-2xl bg-[#002766] border border-[#f59e0b]/50 shadow-[0_8px_24px_rgba(0,0,0,0.3)] p-2 mx-auto flex items-center justify-center">
            <Image
              src="/logo-mark.svg"
              alt="Sri Chanukya School Emblem"
              width={56}
              height={56}
              className="w-full h-full object-contain"
            />
          </div>

          <div className="inline-flex items-center gap-2.5 sm:gap-3 justify-center">
            <span className="h-px w-6 sm:w-8 bg-[#b2c5ff]/60" />
            <span className="font-label-md text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.08em] text-[#b2c5ff]">
              25+ Years of Purpose · Estd. 2000
            </span>
            <span className="h-px w-6 sm:w-8 bg-[#b2c5ff]/60" />
          </div>

          <h2 className="font-serif text-3xl sm:text-6xl lg:text-7xl text-white leading-[1.15] tracking-tight">
            Small steps today. <br />
            <span className="italic text-[#dae2ff]">A brighter future tomorrow.</span>
          </h2>

          <p className="font-body-lg text-[14px] sm:text-[16px] text-[#b2c5ff]/90 max-w-2xl mx-auto leading-relaxed">
            Give your child the lifelong advantage of strong foundational literacy, scientific curiosity, moral character, and joyful discovery at Sri Chanukya School, Pinnintipeta.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3 sm:pt-4 w-full sm:w-auto">
            <Link
              href="/about"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/15 text-white hover:bg-white/25 transition-all font-label-lg text-[13px] backdrop-blur-sm border border-white/20"
            >
              <span className="material-symbols-outlined text-[16px]">explore</span>
              <span>Explore Sri Chanukya</span>
            </Link>
            <Link
              href="/admissions"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-[#003994] hover:bg-[#dae2ff] transition-all font-label-lg text-[13px] shadow-[0_4px_12px_rgba(0,0,0,0.15)]"
            >
              <span className="material-symbols-outlined text-[16px]">assignment_ind</span>
              <span>Admissions Enquiry</span>
            </Link>
          </div>

          {/* Stats Footer */}
          <div className="pt-10 border-t border-[#2451b2] flex flex-wrap items-center justify-center gap-8 sm:gap-12">
            {[
              { val: "Pinnintipeta", label: "Andhra Pradesh" },
              { val: "Playschool → Class 10", label: "All Grades" },
              { val: "593/600", label: "AP SSC State Record" },
              { val: "25+", label: "Years of Excellence" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <span className="font-serif text-xl font-light text-white block">{stat.val}</span>
                <span className="font-label-md text-[10px] uppercase tracking-wider text-[#b2c5ff]">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
