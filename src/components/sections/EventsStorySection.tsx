"use client";

import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Link from "next/link";

const upcomingEvents = [
  {
    day: "28",
    month: "FEB",
    year: "2026",
    title: "National Science Day & Robotics Expo",
    category: "STEM & Discovery",
    timeLocation: "9:30 AM • School Main Courtyard",
    description: "Students demonstrate functional robotics prototypes, biology models, and interactive physics experiments before parents and visitors.",
    image: "/images/campus/laboratories.jpg",
    icon: "science",
  },
  {
    day: "14",
    month: "APR",
    year: "2026",
    title: "Annual Sports Meet & Athletic Championship",
    category: "Athletics & Character",
    timeLocation: "8:00 AM • Sri Chanukya Grounds",
    description: "House competitions in sprinting, relay, kho-kho, volleyball, and yoga displays celebrating teamwork and physical resilience.",
    image: "/images/campus/sports.jpg",
    icon: "sports_soccer",
  },
  {
    day: "05",
    month: "MAY",
    year: "2026",
    title: "New Academic Session Orientation & Book Fair",
    category: "Admissions & Parents",
    timeLocation: "10:00 AM • Assembly Hall",
    description: "Welcoming newly enrolled families from Playschool to Class 10 with syllabus walkthroughs, teacher meetups, and library showcases.",
    image: "/images/campus/library.jpg",
    icon: "event",
  },
];

export default function EventsStorySection() {
  return (
    <section className="py-14 sm:py-28 bg-white border-b border-[#eeeef0] overflow-hidden w-full">
      <Container size="default">
        <SectionHeading
          eyebrow="COMMUNITY & CELEBRATION"
          title="Moments That Gather Us"
          subtitle="From patriotic assemblies to vibrant science symposiums, school life at Sri Chanukya is punctuated by events that foster fellowship and pride."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
          {upcomingEvents.map((evt) => (
            <div key={evt.title} className="bg-[#f9f9fc] rounded-xl overflow-hidden border border-[#eeeef0] hover:border-[#c4c6d4] hover:shadow-[0_4px_20px_-4px_rgba(30,32,34,0.10)] transition-all duration-200 flex flex-col group">
              <div className="relative aspect-[16/10] w-full bg-[#eeeef0] overflow-hidden">
                <Image src={evt.image} alt={evt.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-3 left-3 bg-[#003994] text-white px-2.5 py-1.5 rounded-lg text-center shadow-lg">
                  <span className="text-lg font-serif font-bold leading-none block text-[#b2c5ff]">{evt.day}</span>
                  <span className="font-label-md text-[10px] uppercase tracking-wider block">{evt.month}</span>
                </div>
                <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded-lg shadow-sm">
                  <span className="font-label-md text-[10px] text-[#1a1c1e]">{evt.category}</span>
                </div>
              </div>

              <div className="p-4 sm:p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 font-code-sm text-[11px] text-[#747684]">
                    <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                    <span>{evt.month} {evt.day}, {evt.year}</span>
                  </div>
                  <h3 className="font-serif text-lg sm:text-2xl text-[#1a1c1e] leading-snug group-hover:text-[#003994] transition-colors">
                    {evt.title}
                  </h3>
                  <p className="font-body-md text-[13px] text-[#434652] leading-relaxed">{evt.description}</p>
                </div>
                <div className="pt-3 border-t border-[#eeeef0] flex items-center gap-1.5 font-label-md text-[11px] text-[#747684]">
                  <span className="material-symbols-outlined text-[14px] text-[#003994]">location_on</span>
                  <span>{evt.timeLocation}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/events" className="inline-flex items-center gap-1.5 font-label-lg text-[13px] text-[#003994] hover:underline">
            <span>Explore The Full School Calendar</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
