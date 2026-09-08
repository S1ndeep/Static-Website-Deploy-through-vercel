"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { motion, AnimatePresence } from "framer-motion";

const thrivePillars = [
  {
    key: "curious",
    word: "CURIOUS",
    quote: "Questions are where learning begins.",
    description:
      "When children feel encouraged to ask 'why' and explore beyond textbooks, education becomes an adventure rather than a chore.",
    image: "/images/campus/classrooms.jpg",
    number: "01",
    icon: "psychology",
  },
  {
    key: "creative",
    word: "CREATIVE",
    quote: "Imagination turns ideas into possibilities.",
    description:
      "From fine arts and stage expression to coding algorithms and robotics, we nurture the confidence to conceive original ideas.",
    image: "/images/campus/technology.jpg",
    number: "02",
    icon: "draw",
  },
  {
    key: "confident",
    word: "CONFIDENT",
    quote: "Confidence grows when children are trusted to try.",
    description:
      "Through individual mentorship, Olympiads, and public speaking assemblies, every child discovers their inner voice.",
    image: "/images/campus/laboratories.jpg",
    number: "03",
    icon: "emoji_people",
  },
  {
    key: "kind",
    word: "KIND",
    quote: "Empathy turns knowledge into human connection.",
    description:
      "Intellect without compassion is hollow. We cultivate respect, peer teamwork, and social sensitivity in daily school life.",
    image: "/images/campus/library.jpg",
    number: "04",
    icon: "favorite",
  },
  {
    key: "courageous",
    word: "COURAGEOUS",
    quote: "Character is built when challenges are met with heart.",
    description:
      "On athletic tracks and in competitive board exams, students learn to persevere, celebrate teamwork, and rise with resilience.",
    image: "/images/campus/sports.jpg",
    number: "05",
    icon: "military_tech",
  },
];

export default function ChildThriveSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = thrivePillars[activeIndex];

  return (
    <section className="py-14 sm:py-28 bg-[#f9f9fc] border-b border-[#eeeef0] overflow-hidden w-full">
      <Container size="default">
        <SectionHeading
          eyebrow="FOUNDATIONS OF CHILDHOOD"
          title="What Makes a Child Thrive?"
          subtitle="True education is not merely what is written in notebooks — it is the disposition, curiosity, and moral courage children carry into the world."
        />

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 border-b border-[#eeeef0] pb-0 mb-8 sm:mb-10 overflow-x-auto max-w-full">
          {thrivePillars.map((item, idx) => (
            <button
              key={item.key}
              onClick={() => setActiveIndex(idx)}
              className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 font-label-lg text-[12px] sm:text-[13px] transition-all duration-200 border-b-2 -mb-px whitespace-nowrap cursor-pointer shrink-0 ${
                activeIndex === idx
                  ? "border-[#003994] text-[#003994] font-semibold"
                  : "border-transparent text-[#434652] hover:text-[#1a1c1e] hover:border-[#c4c6d4]"
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">{item.icon}</span>
              {item.word}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.key}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center"
          >
            {/* Story Panel */}
            <div className="lg:col-span-5 space-y-4 sm:space-y-5">
              <div className="inline-flex items-center justify-center w-10 sm:w-12 h-10 sm:h-12 rounded-xl bg-[#dae2ff]/60 text-[#003994]">
                <span className="material-symbols-outlined text-[20px] sm:text-[24px]">{active.icon}</span>
              </div>

              <div>
                <span className="font-code-sm text-[11px] text-[#747684] block mb-1">{active.number} / 05</span>
                <h3 className="font-serif text-2xl sm:text-4xl text-[#1a1c1e] leading-snug sm:leading-tight">
                  &ldquo;{active.quote}&rdquo;
                </h3>
              </div>

              <p className="font-body-lg text-[14px] sm:text-[15px] text-[#434652] leading-relaxed">
                {active.description}
              </p>

              <div className="pt-3 sm:pt-4 border-t border-[#eeeef0] flex items-center justify-between">
                <span className="font-label-md text-[10px] sm:text-[11px] uppercase tracking-wider text-[#747684]">
                  Sri Chanukya School Culture
                </span>
                <span className="font-label-md text-[10px] sm:text-[11px] font-semibold text-[#003994] uppercase tracking-wider">
                  25+ Years
                </span>
              </div>
            </div>

            {/* Image */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full rounded-xl overflow-hidden shadow-[0_4px_24px_-4px_rgba(30,32,34,0.12)] border border-[#eeeef0] bg-[#eeeef0]">
                <Image
                  src={active.image}
                  alt={active.word}
                  fill
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg shadow-sm">
                  <span className="font-code-sm text-[11px] text-[#1a1c1e] font-medium">{active.word}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
}
