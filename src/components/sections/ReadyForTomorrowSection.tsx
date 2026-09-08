"use client";

import Image from "next/image";
import Container from "@/components/ui/Container";
import Link from "next/link";

const pillars = [
  {
    icon: "menu_book",
    title: "Foundational Literacy & Character",
    quote: "Rooted in timeless values",
    description: "Deep reading, mathematical logic, moral discipline, and ethical discernment form the bedrock that technology cannot replace.",
    color: "text-[#003994]",
    bg: "bg-[#dae2ff]/50",
  },
  {
    icon: "science",
    title: "Scientific Enquiry & Discovery",
    quote: "The habit of rigorous observation",
    description: "Physics, chemistry, and biological labs where students observe empirical evidence and formulate sound hypotheses.",
    color: "text-[#904d00]",
    bg: "bg-[#ffdcc3]/50",
  },
  {
    icon: "computer",
    title: "Robotics, Coding & AI Thinking",
    quote: "Demystifying future systems",
    description: "Algorithmic problem-solving, micro-controllers, and AI awareness taught as tools for human agency.",
    color: "text-[#003994]",
    bg: "bg-[#dae2ff]/50",
  },
  {
    icon: "favorite",
    title: "Empathy, Arts & Human Connection",
    quote: "What makes us distinctly human",
    description: "Public rhetoric, stage performance, visual arts, and community service ensuring students grow into sensitive, grounded leaders.",
    color: "text-[#6c2d00]",
    bg: "bg-[#ffdbca]/50",
  },
];

export default function ReadyForTomorrowSection() {
  return (
    <section className="py-14 sm:py-28 bg-[#f9f9fc] border-b border-[#eeeef0] overflow-hidden w-full">
      <Container size="default">
        <div className="max-w-3xl mb-8 sm:mb-12">
          <div className="flex items-center gap-2.5 mb-2 sm:mb-3">
            <span className="font-label-md text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.08em] text-[#003994]">
              Holistic Future Vision
            </span>
            <span className="h-px w-8 bg-[#003994]/25" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#1a1c1e] leading-[1.1] mb-4 sm:mb-5">
            Ready for{" "}
            <span className="italic text-[#003994]">Tomorrow.</span>
          </h2>
          <p className="font-serif text-lg sm:text-xl text-[#434652] leading-snug italic mb-3 sm:mb-4">
            &ldquo;Technology changes. Curiosity, character, and the ability to learn never go out of date.&rdquo;
          </p>
          <p className="font-body-lg text-[14px] sm:text-[15px] text-[#434652] leading-relaxed">
            At Sri Chanukya School, we teach children to think deeply, experiment courageously, write with poise, and harness computational tools to solve real problems for their communities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center mb-8 sm:mb-12">
          {/* Photo duo */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-4">
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-[0_4px_20px_-4px_rgba(30,32,34,0.12)] border border-[#eeeef0] bg-[#eeeef0] mt-3 sm:mt-6">
              <Image src="/images/campus/technology.jpg" alt="Robotics lab" fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover hover:scale-105 transition-transform duration-700" />
              <div className="absolute bottom-2 sm:bottom-3 left-2 sm:left-3 bg-white/90 backdrop-blur-sm px-2 sm:px-2.5 py-1 rounded-lg shadow-sm">
                <span className="font-code-sm text-[9px] sm:text-[10px] text-[#1a1c1e]">Coding & Robotics</span>
              </div>
            </div>
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-[0_4px_20px_-4px_rgba(30,32,34,0.12)] border border-[#eeeef0] bg-[#eeeef0] -mt-3 sm:-mt-6">
              <Image src="/images/campus/library.jpg" alt="Library" fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover hover:scale-105 transition-transform duration-700" />
              <div className="absolute bottom-2 sm:bottom-3 left-2 sm:left-3 bg-white/90 backdrop-blur-sm px-2 sm:px-2.5 py-1 rounded-lg shadow-sm">
                <span className="font-code-sm text-[9px] sm:text-[10px] text-[#1a1c1e]">Literature & Books</span>
              </div>
            </div>
          </div>

          {/* Philosophy card */}
          <div className="lg:col-span-6">
            <div className="bg-white p-5 sm:p-9 rounded-xl border border-[#eeeef0] shadow-[0_1px_4px_rgba(30,32,34,0.05)] space-y-3 sm:space-y-4 border-l-4 border-l-[#003994]">
              <span className="font-code-sm text-[10px] uppercase tracking-wider text-[#747684] block">
                The Chanukya Balanced Paradigm
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#1a1c1e]">
                Technology as an Enabler, Not the Purpose
              </h3>
              <p className="font-body-md text-[14px] text-[#434652] leading-relaxed">
                While our digital classrooms and robotics labs equip students with 21st-century technological literacy, our greatest pride remains the student who reads classic literature with empathy, questions a physics formula with insight, and leads their peers with kindness.
              </p>
              <div className="pt-3 border-t border-[#eeeef0]">
                <Link href="/academics" className="inline-flex items-center gap-1.5 font-label-lg text-[13px] text-[#003994] hover:underline">
                  <span>Explore Our Academic Ecosystem</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pillars.map((p, idx) => (
            <div key={p.title} className="bg-white p-5 rounded-xl border border-[#eeeef0] hover:border-[#c4c6d4] hover:shadow-[0_2px_12px_-2px_rgba(30,32,34,0.08)] transition-all duration-200 space-y-3 group">
              <div className={`w-9 h-9 rounded-lg ${p.bg} ${p.color} flex items-center justify-center group-hover:scale-105 transition-transform`}>
                <span className="material-symbols-outlined text-[18px]">{p.icon}</span>
              </div>
              <span className="font-code-sm text-[10px] text-[#747684] uppercase tracking-wider block">Pillar 0{idx + 1}</span>
              <h4 className="font-serif text-lg text-[#1a1c1e] leading-snug">{p.title}</h4>
              <p className="font-label-md text-[11px] text-[#003994] italic">{p.quote}</p>
              <p className="font-body-sm text-[12px] text-[#434652] leading-relaxed">{p.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
