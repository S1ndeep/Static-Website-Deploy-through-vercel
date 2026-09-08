"use client";

import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Link from "next/link";

const milestones = [
  {
    year: "2026",
    category: "STATE BOARD RECORD",
    title: "593 / 600 in AP SSC — Hanumanthu Gnana Manideep",
    score: "593/600",
    description: "A historic milestone — student Hanumanthu Gnana Manideep secured 593 out of 600 in AP SSC Board Examinations 2026, celebrated as the highest score from Pinnintipeta.",
    image: "/images/achievements/ssc-topper-banner.jpg",
    featured: true,
  },
  {
    year: "2024–25",
    category: "ACADEMIC EXCELLENCE",
    title: "100% Pass Consistency with High First-Class Distinctions",
    score: "100% Pass",
    description: "Decade-long streak of flawless 10th board results with students achieving top grades in Mathematics, Physical Sciences, and Telugu literature.",
    image: "/images/campus/classrooms.jpg",
  },
  {
    year: "2023",
    category: "STEM & INNOVATION",
    title: "District Science Expo & Robotics Project Awards",
    description: "Middle and high school student models in water conservation and automated solar tracking recognized at regional inter-school science symposiums.",
    image: "/images/campus/technology.jpg",
  },
  {
    year: "2000",
    category: "FOUNDATION MILESTONE",
    title: "Inception of Sri Chanukya School in Pinnintipeta",
    description: "Founded by Metta Vaikuntarao and Metta Suguna Kumari with a mission: providing quality, value-centric English education to children in Pinnintipeta.",
    image: "/images/campus/campus-front.jpg",
  },
];

export default function EditorialAchievementsSection() {
  return (
    <section className="py-14 sm:py-28 bg-white border-b border-[#eeeef0] overflow-hidden w-full">
      <Container size="default">
        <SectionHeading
          eyebrow="AN EDITORIAL ARCHIVE"
          title="Milestones of Character & Excellence"
          subtitle="True achievement is not an abstract marketing number — it is decades of disciplined classroom focus, patient mentorship, and verified student triumph."
        />

        {/* Featured State Topper Banner */}
        <div className="mb-8 sm:mb-12 bg-[#003994] text-white rounded-xl p-5 sm:p-10 border border-[#2451b2] shadow-[0_4px_24px_-4px_rgba(0,57,148,0.3)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#dae2ff]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center relative z-10">
            <div className="lg:col-span-6 space-y-4 sm:space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#dae2ff]/20 text-[#dae2ff] font-label-md text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold">
                <span className="material-symbols-outlined text-[14px]">military_tech</span>
                <span>AP SSC 2026 State Benchmark</span>
              </div>
              <div className="space-y-1">
                <span className="text-5xl sm:text-7xl font-serif font-bold text-white tracking-tight block">
                  593<span className="text-[#b2c5ff] text-2xl sm:text-3xl font-sans font-light"> / 600</span>
                </span>
                <p className="font-code-sm text-[12px] sm:text-[13px] tracking-wider text-[#b2c5ff] uppercase">Hanumanthu Gnana Manideep</p>
                <p className="font-serif italic text-[13px] sm:text-[14px] text-white/70">హనుమంతు జ్ఞాన మణిదీప్ • 10వ తరగతి</p>
              </div>
              <p className="font-body-md text-[13px] sm:text-[14px] text-white/80 leading-relaxed">
                Securing 593 marks out of 600 in the AP SSC Board Examinations stands as a shining testament to rigorous coaching, dedicated teachers, and relentless perseverance at Sri Chanukya School.
              </p>
              <div className="flex items-center gap-2 sm:gap-3 font-code-sm text-[10px] sm:text-[11px] text-white/60 uppercase tracking-wider flex-wrap">
                <span>Pinnintipeta</span><span>•</span><span>Andhra Pradesh</span>
                <span>•</span><span className="text-[#b2c5ff]">Verified Record</span>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden shadow-xl border-2 border-white/20 bg-[#1a2e5c]">
                <Image src="/images/achievements/ssc-topper-banner.jpg" alt="AP SSC 593 Marks Felicitation Banner" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover object-top hover:scale-105 transition-transform duration-700" />
              </div>
            </div>
          </div>
        </div>

        {/* Timeline Archive */}
        <div className="space-y-4">
          {milestones.slice(1).map((m) => (
            <div key={m.year} className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 p-4 sm:p-7 rounded-xl bg-[#f9f9fc] border border-[#eeeef0] hover:border-[#c4c6d4] hover:shadow-[0_2px_12px_-2px_rgba(30,32,34,0.06)] transition-all items-center">
              <div className="md:col-span-2">
                <span className="font-serif text-3xl font-light text-[#003994] block">{m.year}</span>
                <span className="font-label-md text-[10px] uppercase tracking-wider text-[#747684]">{m.category}</span>
              </div>
              <div className="md:col-span-7 space-y-1.5">
                <h3 className="font-serif text-xl sm:text-2xl text-[#1a1c1e]">{m.title}</h3>
                <p className="font-body-md text-[14px] text-[#434652] leading-relaxed">{m.description}</p>
              </div>
              <div className="md:col-span-3">
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-[#eeeef0] bg-[#eeeef0]">
                  <Image src={m.image} alt={m.title} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/achievements" className="inline-flex items-center gap-1.5 font-label-lg text-[13px] text-[#003994] hover:underline">
            <span>View Complete Achievement Archive</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
