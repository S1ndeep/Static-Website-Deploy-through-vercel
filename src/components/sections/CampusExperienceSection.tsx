"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";

interface CampusItem {
  id: string;
  category: "CLASSROOMS" | "LABORATORIES" | "LIBRARY" | "SPORTS" | "TECHNOLOGY" | "CAMPUS LIFE";
  title: string;
  caption: string;
  image: string;
  size: "large" | "standard";
  icon: string;
}

const campusItems: CampusItem[] = [
  { id: "camp-1", category: "CAMPUS LIFE", title: "The Main Campus & Courtyard", caption: "A welcoming, secure campus in Pinnintipeta serving students from early childhood through high school.", image: "/images/campus/campus-front.jpg", size: "large", icon: "apartment" },
  { id: "camp-2", category: "CLASSROOMS", title: "Smart Digital Classrooms", caption: "Equipped with interactive audio-visual displays for engaging conceptual learning.", image: "/images/campus/classrooms.jpg", size: "standard", icon: "cast_for_education" },
  { id: "camp-3", category: "LABORATORIES", title: "Science & Physics Laboratory", caption: "Practical experiment stations for physics optics, chemical solutions, and biological specimens.", image: "/images/campus/laboratories.jpg", size: "standard", icon: "science" },
  { id: "camp-4", category: "LIBRARY", title: "The Knowledge Library", caption: "Quiet reading niches, reference encyclopedias, and regional literature fostering deep focus.", image: "/images/campus/library.jpg", size: "standard", icon: "local_library" },
  { id: "camp-5", category: "SPORTS", title: "Outdoor Athletic Grounds", caption: "Volleyball, kho-kho, cricket nets, and running tracks for daily physical stamina.", image: "/images/campus/sports.jpg", size: "standard", icon: "sports_soccer" },
  { id: "camp-6", category: "TECHNOLOGY", title: "Computer & Robotics Centre", caption: "Individual workstations where students practice coding logic, algorithms, and micro-controllers.", image: "/images/campus/technology.jpg", size: "large", icon: "computer" },
];

const categories = ["ALL", "CLASSROOMS", "LABORATORIES", "LIBRARY", "SPORTS", "CAMPUS LIFE"] as const;

export default function CampusExperienceSection() {
  const [selectedFilter, setSelectedFilter] = useState<string>("ALL");
  const [lightboxItem, setLightboxItem] = useState<CampusItem | null>(null);

  const filteredItems = selectedFilter === "ALL"
    ? campusItems
    : campusItems.filter(item => item.category === selectedFilter);

  return (
    <section className="py-14 sm:py-28 bg-white border-b border-[#eeeef0] overflow-hidden w-full">
      <Container size="default">
        <SectionHeading
          eyebrow="CAMPUS FACILITIES & GROUNDS"
          title="Explore Their World"
          subtitle="Take a visual walk through our classrooms, science & robotics laboratories, library, and sporting arenas in Pinnintipeta."
        />

        {/* Filter Pills */}
        <div className="flex items-center justify-start sm:justify-center gap-1.5 overflow-x-auto sm:flex-wrap mb-6 sm:mb-10 pb-2 sm:pb-0 max-w-full">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedFilter(cat)}
              className={cn(
                "px-3 py-1.5 rounded-xl font-label-lg text-[12px] transition-all duration-200 border cursor-pointer shrink-0",
                selectedFilter === cat
                  ? "bg-[#2451b2] text-white border-[#2451b2] shadow-sm"
                  : "bg-white text-[#434652] border-[#eeeef0] hover:border-[#c4c6d4] hover:text-[#1a1c1e]"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {filteredItems.map((item) => {
            const isLarge = item.size === "large";
            return (
              <div
                key={item.id}
                onClick={() => setLightboxItem(item)}
                className={cn(
                  "group relative rounded-xl overflow-hidden shadow-[0_2px_12px_-2px_rgba(30,32,34,0.10)] border border-[#eeeef0] bg-[#eeeef0] cursor-pointer hover:shadow-[0_8px_24px_-4px_rgba(30,32,34,0.16)] transition-all duration-300",
                  isLarge ? "md:col-span-8 aspect-[4/3] sm:aspect-[16/10]" : "md:col-span-4 aspect-[4/3]"
                )}
              >
                <Image src={item.image} alt={item.title} fill sizes={isLarge ? "(max-width: 768px) 100vw, 65vw" : "(max-width: 768px) 100vw, 35vw"} className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1c1e]/80 via-[#1a1c1e]/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="material-symbols-outlined text-[16px]">open_in_full</span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 space-y-1 sm:space-y-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[#b2c5ff] text-[14px]">{item.icon}</span>
                    <span className="font-label-md text-[10px] uppercase tracking-wider text-[#b2c5ff]">{item.category}</span>
                  </div>
                  <h3 className="font-serif text-lg sm:text-2xl text-white leading-tight">{item.title}</h3>
                  <p className="font-body-sm text-[11px] sm:text-[12px] text-white/70 line-clamp-2">{item.caption}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 text-center font-code-sm text-[11px] text-[#747684]">
          Click any facility to view in detail · Pinnintipeta, Andhra Pradesh
        </div>
      </Container>

      {/* Lightbox */}
      {lightboxItem && (
        <div className="fixed inset-0 z-50 bg-[#1a1c1e]/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-8" onClick={() => setLightboxItem(null)}>
          <div className="relative max-w-4xl w-full bg-white rounded-xl overflow-hidden shadow-2xl border border-[#eeeef0] max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setLightboxItem(null)} className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#1a1c1e] text-white flex items-center justify-center hover:bg-[#003994] transition-colors cursor-pointer">
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
            <div className="relative aspect-[16/10] w-full bg-[#eeeef0]">
              <Image src={lightboxItem.image} alt={lightboxItem.title} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 80vw" />
            </div>
            <div className="p-4 sm:p-6 space-y-2 sm:space-y-2.5">
              <span className="font-label-md text-[10px] sm:text-[11px] uppercase tracking-wider text-[#003994] font-semibold">{lightboxItem.category} · SRI CHANUKYA CAMPUS</span>
              <h3 className="font-serif text-xl sm:text-3xl text-[#1a1c1e]">{lightboxItem.title}</h3>
              <p className="font-body-md text-[13px] sm:text-[14px] text-[#434652] leading-relaxed">{lightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
