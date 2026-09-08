"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { motion, AnimatePresence } from "framer-motion";

interface Hotspot {
  id: string;
  name: string;
  category: string;
  quote: string;
  details: string;
  top: string;
  left: string;
  photo: string;
  icon: string;
}

const hotspots: Hotspot[] = [
  {
    id: "science",
    name: "SCIENCE",
    category: "Hands-on Enquiry",
    quote: "Testing hypotheses with curious eyes and steady hands.",
    details: "Equipped chemistry, physics, and biology stations where students move beyond formulas to understand the natural universe.",
    top: "22%",
    left: "18%",
    photo: "/images/campus/laboratories.jpg",
    icon: "science",
  },
  {
    id: "technology",
    name: "TECHNOLOGY",
    category: "Computational Thinking",
    quote: "Demystifying algorithms, coding, and artificial intelligence.",
    details: "Modern computing labs where students learn programming logic and robotics kits to build real-world problem-solving skills.",
    top: "35%",
    left: "78%",
    photo: "/images/campus/technology.jpg",
    icon: "computer",
  },
  {
    id: "art",
    name: "ART & CULTURE",
    category: "Creative Voice",
    quote: "Color, rhythm, and expression that touch the human spirit.",
    details: "Fine arts, classical drawing, stage performance, and public rhetoric giving children confidence to express original perspectives.",
    top: "68%",
    left: "24%",
    photo: "/images/campus/library.jpg",
    icon: "palette",
  },
  {
    id: "sport",
    name: "SPORT",
    category: "Physical Grit",
    quote: "Building strength, stamina, and gracious sportsmanship.",
    details: "Spacious outdoor playgrounds for volleyball, cricket, athletics, and traditional games that teach students how to win humbly.",
    top: "75%",
    left: "72%",
    photo: "/images/campus/sports.jpg",
    icon: "sports_soccer",
  },
  {
    id: "discovery",
    name: "DISCOVERY",
    category: "Independent Study",
    quote: "The silent power of a quiet room filled with great books.",
    details: "A curated library stocked with academic treatises, encyclopedias, and inspiring literature that fosters lifelong reading habits.",
    top: "15%",
    left: "52%",
    photo: "/images/campus/library.jpg",
    icon: "search",
  },
  {
    id: "collaboration",
    name: "COLLABORATION",
    category: "Empathetic Leadership",
    quote: "Learning to listen deeply, debate fairly, and build together.",
    details: "Classroom pods designed for peer study, group science projects, and ethical discussions where every child contributes.",
    top: "54%",
    left: "48%",
    photo: "/images/campus/classrooms.jpg",
    icon: "groups",
  },
];

export default function ClassroomWorldSection() {
  const [activeSpot, setActiveSpot] = useState<Hotspot>(hotspots[0]);

  return (
    <section className="py-14 sm:py-28 bg-white border-b border-[#eeeef0] overflow-hidden w-full">
      <Container size="default">
        <SectionHeading
          eyebrow="AN INTEGRATED ECOSYSTEM"
          title="Learning Happens Everywhere"
          subtitle="Education transcends four walls. Every corridor, laboratory, courtyard, and library corner at Sri Chanukya is intentionally designed to spark revelation."
        />

        {/* Zone Pills */}
        <div className="flex items-center justify-start sm:justify-center gap-1.5 overflow-x-auto sm:flex-wrap mb-6 sm:mb-10 pb-2 sm:pb-0 max-w-full">
          {hotspots.map((spot) => {
            const isSelected = activeSpot.id === spot.id;
            return (
              <button
                key={spot.id}
                onClick={() => setActiveSpot(spot)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-label-lg text-[12px] transition-all duration-200 border cursor-pointer shrink-0 ${
                  isSelected
                    ? "bg-[#2451b2] text-white border-[#2451b2] shadow-sm"
                    : "bg-[#f3f3f6] text-[#434652] border-[#eeeef0] hover:border-[#c4c6d4] hover:text-[#1a1c1e]"
                }`}
              >
                <span className={`material-symbols-outlined text-[14px]`}>{spot.icon}</span>
                {spot.name}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          {/* Visual Stage */}
          <div className="lg:col-span-7 relative aspect-[4/3] sm:aspect-[16/11] rounded-xl overflow-hidden shadow-[0_4px_24px_-4px_rgba(30,32,34,0.12)] border border-[#eeeef0] bg-[#eeeef0]">
            <Image
              src={activeSpot.photo}
              alt={activeSpot.name}
              fill
              sizes="(max-width: 768px) 100vw, 60vw"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1a1c1e]/50 via-transparent to-transparent pointer-events-none" />

            {/* Floating Hotspot Pins */}
            <div className="hidden sm:block">
              {hotspots.map((spot) => {
                const isSelected = activeSpot.id === spot.id;
                return (
                  <button
                    key={spot.id}
                    onClick={() => setActiveSpot(spot)}
                    style={{ top: spot.top, left: spot.left }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full font-label-lg text-[11px] transition-all duration-200 cursor-pointer shadow-md backdrop-blur-md ${
                      isSelected
                        ? "bg-[#2451b2] text-white font-semibold scale-110 ring-2 ring-white/60"
                        : "bg-white/85 text-[#1a1c1e] hover:bg-white hover:scale-105"
                    }`}
                  >
                    ✦ {spot.name}
                  </button>
                );
              })}
            </div>

            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white/90 font-code-sm text-[11px]">
              <span>Pinnintipeta Campus</span>
              <span className="text-[#dae2ff] font-medium">{activeSpot.category}</span>
            </div>
          </div>

          {/* Story Panel */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSpot.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.3 }}
                className="space-y-4 sm:space-y-5 bg-[#f9f9fc] p-5 sm:p-7 rounded-xl border border-[#eeeef0] shadow-[0_1px_4px_rgba(30,32,34,0.04)]"
              >
                <div className="flex items-center justify-between border-b border-[#eeeef0] pb-3">
                  <span className="font-label-md text-[11px] font-semibold uppercase tracking-wider text-[#003994]">
                    {activeSpot.category}
                  </span>
                  <span className="font-code-sm text-[10px] text-[#747684]">
                    ZONE 0{hotspots.findIndex((h) => h.id === activeSpot.id) + 1}
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#dae2ff]/60 text-[#003994] flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">{activeSpot.icon}</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#1a1c1e]">{activeSpot.name}</h3>
                </div>

                <p className="font-serif text-lg text-[#434652] leading-snug italic">
                  &ldquo;{activeSpot.quote}&rdquo;
                </p>

                <p className="font-body-md text-[14px] text-[#434652] leading-relaxed">
                  {activeSpot.details}
                </p>

                <div className="pt-2 font-label-md text-[11px] uppercase tracking-wider text-[#747684]">
                  Holistic Development · Estd. 2000
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
