"use client";

import { useState } from "react";
import Image from "next/image";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/data/site";
import { Calendar, Clock, MapPin } from "lucide-react";

export default function EventsPage() {
  const [filter, setFilter] = useState<"all" | "upcoming" | "past">("all");

  const events = siteConfig.events;
  const filtered =
    filter === "all"
      ? events
      : filter === "upcoming"
      ? events.filter((e) => e.upcoming)
      : events.filter((e) => !e.upcoming);

  // Map each event to a real campus photo
  const eventPhotos: Record<string, string> = {
    "Independence Day & Flag Hoisting": "/images/campus/campus-front.jpg",
    "National Science Day & Robotics Expo": "/images/campus/laboratories.jpg",
    "Annual Sports Meet & Athletic Championship": "/images/campus/sports.jpg",
    "Annual Day Celebrations": "/images/campus/technology.jpg",
    "Teachers' Day & Student Gratitude Assembly": "/images/campus/classrooms.jpg",
    "Children's Day Cultural Fest": "/images/campus/library.jpg",
  };

  return (
    <>
      <PageHero
        eyebrow="SCHOOL CALENDAR & CELEBRATIONS"
        title="Moments That Gather Our Community"
        italicWord="Community"
        subtitle="Bringing students, mentors, and families together in Pinnintipeta to mark academic milestones, national pride, and athletic grit."
        breadcrumbs={[{ label: "Events" }]}
      />

      <section className="py-14 sm:py-28 bg-[#FAF8F5] border-b border-[#EAE3D6]">
        <Container size="default">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
            <div>
              <h2 className="text-2xl sm:text-3xl font-serif text-[#0A1628]">
                School Event Schedule
              </h2>
              <p className="text-[#525B6A] text-xs sm:text-sm mt-1 font-light">
                Annual fixtures, inter-house championships, and cultural festivals.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="w-full sm:w-auto overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 flex items-center gap-1.5 sm:gap-2 bg-white p-1.5 rounded-lg border border-[#EAE3D6]">
              <button
                onClick={() => setFilter("all")}
                className={`shrink-0 px-3.5 sm:px-4 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer rounded ${
                  filter === "all"
                    ? "bg-[#0A1628] text-[#C99A3E]"
                    : "text-[#525B6A] hover:text-[#0A1628]"
                }`}
              >
                All Events
              </button>
              <button
                onClick={() => setFilter("upcoming")}
                className={`shrink-0 px-3.5 sm:px-4 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer rounded ${
                  filter === "upcoming"
                    ? "bg-[#0A1628] text-[#C99A3E]"
                    : "text-[#525B6A] hover:text-[#0A1628]"
                }`}
              >
                Upcoming
              </button>
              <button
                onClick={() => setFilter("past")}
                className={`shrink-0 px-3.5 sm:px-4 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer rounded ${
                  filter === "past"
                    ? "bg-[#0A1628] text-[#C99A3E]"
                    : "text-[#525B6A] hover:text-[#0A1628]"
                }`}
              >
                Annual Traditions
              </button>
            </div>
          </div>

          {/* Events Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filtered.map((evt) => {
              const photo = eventPhotos[evt.title] || "/images/campus/campus-front.jpg";
              return (
                <div
                  key={evt.title}
                  className="bg-white rounded-2xl border border-[#EAE3D6] overflow-hidden shadow-sm hover:border-[#C99A3E] transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full bg-slate-100 overflow-hidden">
                      <Image
                        src={photo}
                        alt={evt.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute top-3 left-3 bg-[#0A1628] text-white px-2.5 py-1 rounded-sm text-[11px] font-mono">
                        {evt.upcoming ? "Upcoming" : "Annual Tradition"}
                      </div>
                    </div>

                    <div className="p-5 sm:p-7 space-y-3 sm:space-y-4">
                      <div className="flex items-center gap-2 text-xs font-mono text-[#8C7A5E]">
                        <Calendar className="w-3.5 h-3.5 text-[#C99A3E] shrink-0" />
                        <span>{evt.date || "Scheduled Annually"}</span>
                      </div>

                      <h3 className="font-serif text-xl sm:text-2xl text-[#0A1628] group-hover:text-[#C99A3E] transition-colors leading-snug">
                        {evt.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#525B6A] leading-relaxed font-light">
                        {evt.description}
                      </p>

                      <div className="space-y-1.5 text-xs text-[#7C8797] pt-3 sm:pt-4 border-t border-[#EAE3D6]">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-3.5 h-3.5 text-[#C99A3E] shrink-0" />
                          <span>Sri Chanukya Campus, Pinnintipeta</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-3.5 h-3.5 text-[#C99A3E] shrink-0" />
                          <span>School Assembly / Session Hours</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-2">
                    <Button href="/contact" variant="outline" size="sm" className="w-full text-center justify-center">
                      INQUIRE ABOUT DATES
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Suggestion Banner */}
      <section className="py-14 sm:py-24 bg-[#0A1628] text-white text-center">
        <Container size="default" className="max-w-2xl space-y-5 sm:space-y-6">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C99A3E] block">
            STAY INFORMED
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-normal text-[#FDFBF7]">
            Questions About the Academic Calendar?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
            Detailed circulars and parent notifications are communicated directly through official school notices.
          </p>
          <div className="pt-2 sm:pt-4 flex justify-center">
            <Button
              href="/contact"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto bg-[#C99A3E] text-[#0A1628] hover:bg-[#D4A74E] justify-center text-center"
            >
              CONTACT ADMINISTRATIVE OFFICE
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
