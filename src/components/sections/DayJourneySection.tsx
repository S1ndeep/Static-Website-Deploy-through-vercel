"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { motion, AnimatePresence } from "framer-motion";

const dayIcons: Record<string, string> = {
  "ARRIVE": "wb_sunny",
  "DISCOVER": "explore",
  "LEARN": "menu_book",
  "EXPERIMENT": "science",
  "CREATE": "draw",
  "PLAY": "sports_soccer",
  "GROW": "trending_up",
};

const dayStages = [
  {
    time: "08:00 AM",
    title: "ARRIVE",
    sentence: "Greeting the morning sun as buses pull into the welcoming gates of Pinnintipeta.",
    detail: "Assembly with morning prayer, national anthem, thought for the day, and community announcements.",
    image: "/images/campus/campus-front.jpg",
  },
  {
    time: "09:00 AM",
    title: "DISCOVER",
    sentence: "Curiosity takes flight with morning literature, library reading, and conceptual inquiry.",
    detail: "Students delve into rich Telugu and English literature, global history, and thoughtful debate.",
    image: "/images/campus/library.jpg",
  },
  {
    time: "10:30 AM",
    title: "LEARN",
    sentence: "Engaging conceptual mastery in interactive smart classrooms with dedicated teachers.",
    detail: "Deep dive into core mathematical formulas and foundational science with teachers who clarify every doubt.",
    image: "/images/campus/classrooms.jpg",
  },
  {
    time: "12:30 PM",
    title: "EXPERIMENT",
    sentence: "Hypotheses tested, beakers measured, and scientific principles proven hands-on.",
    detail: "Physics optics, chemistry solutions, and biology microscope examinations turn abstract theory into vivid memory.",
    image: "/images/campus/laboratories.jpg",
  },
  {
    time: "02:00 PM",
    title: "CREATE",
    sentence: "Writing code, assembling robotics modules, and expressing artistic flair.",
    detail: "Digital computing labs foster algorithmic thinking and hands-on robotics kits allow children to build.",
    image: "/images/campus/technology.jpg",
  },
  {
    time: "03:15 PM",
    title: "PLAY",
    sentence: "Laughter, athletic grit, teamwork, and healthy sports competition on the grounds.",
    detail: "Volleyball, kho-kho, cricket nets, and running tracks build physical stamina and lifelong sportsmanship.",
    image: "/images/campus/sports.jpg",
  },
  {
    time: "04:15 PM",
    title: "GROW",
    sentence: "Reflecting on daily achievements, IIT-JEE mentorship, and returning home inspired.",
    detail: "Personalized evening study plans, doubt clearing with faculty, and joyful departures on safe 20km transport routes.",
    image: "/images/campus/campus-front.jpg",
  },
];

export default function DayJourneySection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = dayStages[activeIdx];

  return (
    <section className="py-14 sm:py-28 bg-[#f9f9fc] border-b border-[#eeeef0] overflow-hidden w-full">
      <Container size="default">
        <SectionHeading
          eyebrow="A LIVING CHRONICLE"
          title="A Day at Sri Chanukya"
          subtitle="Education is not a static schedule — it is an unfolding rhythm of wonder, discipline, experiments, and friendship from sunrise to sunset."
        />

        {/* Stage Timeline Navigation */}
        <div className="relative mb-6 sm:mb-8">
          <div className="flex items-center gap-1 overflow-x-auto pb-3 border-b border-[#eeeef0] max-w-full">
            {dayStages.map((stage, idx) => {
              const isSelected = activeIdx === idx;
              return (
                <button
                  key={stage.title}
                  onClick={() => setActiveIdx(idx)}
                  className={`flex flex-col items-start min-w-[105px] sm:min-w-[110px] p-2.5 sm:p-3 rounded-xl text-left transition-all duration-200 cursor-pointer border shrink-0 ${
                    isSelected
                      ? "bg-white border-[#eeeef0] shadow-[0_1px_4px_rgba(30,32,34,0.06)] border-b-2 border-b-[#003994]"
                      : "border-transparent opacity-60 hover:opacity-100 hover:bg-[#f3f3f6]"
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className={`material-symbols-outlined text-[14px] ${isSelected ? "text-[#003994]" : "text-[#747684]"}`}>
                      {dayIcons[stage.title]}
                    </span>
                    <span className="font-code-sm text-[10px] text-[#747684] uppercase tracking-wider">
                      {stage.time}
                    </span>
                  </div>
                  <span className={`font-label-lg text-[12px] sm:text-[13px] ${isSelected ? "text-[#003994] font-semibold" : "text-[#434652]"}`}>
                    {stage.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center bg-white rounded-xl p-5 sm:p-10 border border-[#eeeef0] shadow-[0_2px_12px_-2px_rgba(30,32,34,0.06)]"
          >
            {/* Left Panel */}
            <div className="lg:col-span-5 space-y-4 sm:space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#dae2ff]/60 text-[#003994] flex items-center justify-center shadow-sm">
                  <span className="material-symbols-outlined text-[20px]">{dayIcons[current.title]}</span>
                </div>
                <div>
                  <span className="font-code-sm text-[10px] text-[#747684] uppercase tracking-wider block">
                    Stage {String(activeIdx + 1).padStart(2, "0")} / 07
                  </span>
                  <span className="font-label-lg text-[13px] font-semibold text-[#003994]">
                    {current.time}
                  </span>
                </div>
              </div>

              <div>
                <h3 className="font-serif text-2xl sm:text-4xl text-[#1a1c1e] tracking-tight">
                  {current.title}
                </h3>
                <p className="font-serif text-base sm:text-lg text-[#434652] leading-snug italic mt-1">
                  &ldquo;{current.sentence}&rdquo;
                </p>
              </div>

              <p className="font-body-md text-[13px] sm:text-[14px] text-[#434652] leading-relaxed">
                {current.detail}
              </p>

              {/* Nav Controls */}
              <div className="flex items-center gap-3 pt-4 border-t border-[#eeeef0]">
                <button
                  disabled={activeIdx === 0}
                  onClick={() => setActiveIdx((p) => Math.max(0, p - 1))}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg font-label-lg text-[12px] text-[#434652] hover:text-[#1a1c1e] hover:bg-[#f3f3f6] disabled:opacity-30 disabled:pointer-events-none transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]">chevron_left</span>
                  <span>Previous</span>
                </button>
                <span className="text-[#c4c6d4]">|</span>
                <button
                  disabled={activeIdx === dayStages.length - 1}
                  onClick={() => setActiveIdx((p) => Math.min(dayStages.length - 1, p + 1))}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg font-label-lg text-[12px] text-[#434652] hover:text-[#1a1c1e] hover:bg-[#f3f3f6] disabled:opacity-30 disabled:pointer-events-none transition-colors"
                >
                  <span>Next Stage</span>
                  <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                </button>
              </div>
            </div>

            {/* Right Photo */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden shadow-[0_4px_24px_-4px_rgba(30,32,34,0.12)] border border-[#eeeef0] bg-[#eeeef0]">
                <Image
                  src={current.image}
                  alt={current.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 55vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg shadow-sm">
                  <span className="font-code-sm text-[11px] text-[#1a1c1e]">{current.time} · Pinnintipeta</span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
}
