import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/data/site";
import { Award, Trophy, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Achievements & Honors — Sri Chanukya School, Pinnintipeta",
  description:
    "Celebrating scholastic honors, AP SSC 593/600 state record by Hanumanthu Gnana Manideep, athletics awards, and 25+ years of excellence.",
};

export default function AchievementsPage() {
  const topper = siteConfig.achievements.stateTopper;
  const highlights = siteConfig.achievements.highlights;

  return (
    <>
      <PageHero
        eyebrow="AN EDITORIAL ARCHIVE • 25+ YEARS"
        title="Celebrating Real Student Achievements"
        italicWord="Achievements"
        subtitle="Recognizing the effort, dedication, and scholastic excellence demonstrated by our students across board exams, competitive foundations, and athletics."
        breadcrumbs={[{ label: "Achievements" }]}
      />

      {/* Featured State Record Topper Section */}
      <section className="py-14 sm:py-28 bg-[#0A1628] text-white">
        <Container size="default">
          <div className="rounded-2xl bg-gradient-to-br from-[#0F1E36] to-[#0A1628] border border-[#C99A3E]/50 p-5 sm:p-8 lg:p-12 shadow-2xl relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
              <div className="lg:col-span-7 space-y-4 sm:space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm text-xs font-mono font-bold uppercase tracking-widest bg-[#C99A3E] text-[#0A1628]">
                  <Trophy className="w-4 h-4 shrink-0" />
                  <span>State Benchmark Record</span>
                </div>

                <h2 className="text-xl sm:text-3xl lg:text-4xl font-serif text-white tracking-tight leading-tight">
                  10వ తరగతి ఫలితాల్లో శ్రీ చాణక్య స్కూల్ ప్రభంజనం
                </h2>

                <div className="p-4 sm:p-6 rounded-xl bg-white/5 border border-white/10 space-y-2">
                  <div className="flex flex-wrap items-baseline gap-2 sm:gap-3">
                    <span className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold text-[#C99A3E]">
                      593
                    </span>
                    <span className="text-xl sm:text-2xl text-slate-300 font-light font-sans">
                      / 600 Marks
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-2xl font-serif text-white">
                    {topper.studentName} ({topper.studentNameTelugu})
                  </h3>
                  <p className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-[#C99A3E]">
                    AP SSC Board Examinations 2026 • Pinnintipeta
                  </p>
                </div>

                <p className="text-slate-300 text-xs sm:text-sm lg:text-base leading-relaxed font-light">
                  {topper.details}
                </p>

                <div className="pt-2 flex flex-wrap gap-2 text-[11px] sm:text-xs font-mono">
                  <span className="px-2.5 py-1 bg-white/10 text-slate-200 border border-white/15">
                    IIT-JEE & NEET Foundation
                  </span>
                  <span className="px-2.5 py-1 bg-white/10 text-slate-200 border border-white/15">
                    Individual Mentorship
                  </span>
                  <span className="px-2.5 py-1 bg-white/10 text-slate-200 border border-white/15">
                    25+ Years Legacy
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden shadow-2xl border-2 sm:border-4 border-white/20 bg-slate-800">
                  <Image
                    src={topper.bannerImage}
                    alt="Sri Chanukya School AP SSC 593/600 Topper Celebration Banner"
                    fill
                    sizes="(max-width: 768px) 100vw, 45vw"
                    className="object-cover object-top hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Historical Milestones Archive */}
      <section className="py-14 sm:py-28 bg-[#FAF8F5] border-b border-[#EAE3D6]">
        <Container size="default">
          <SectionHeading
            eyebrow="MILESTONES OF EXCELLENCE"
            title="A Tradition of Consistent Success"
            subtitle="Explore our track record across academic distinctions, competitive Olympiads, and community athletic championships."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl border border-[#EAE3D6] p-5 sm:p-8 hover:border-[#C99A3E] transition-all duration-300 space-y-3 sm:space-y-4 shadow-sm"
              >
                <div className="flex items-center justify-between border-b border-[#EAE3D6] pb-3">
                  <span className="text-[10px] font-mono tracking-widest uppercase text-[#8C7A5E]">
                    ACADEMIC BENCHMARK
                  </span>
                  <span className="text-xs font-mono font-bold text-[#C99A3E]">
                    {item.year}
                  </span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl text-[#0A1628] leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#525B6A] leading-relaxed font-light">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-14 sm:py-24 bg-[#0A1628] text-white text-center">
        <Container size="default" className="max-w-2xl space-y-5 sm:space-y-6">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C99A3E] block">
            BUILD YOUR CHILD&apos;S FUTURE
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-normal text-[#FDFBF7]">
            Empower Your Child with Lifelong Confidence
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
            Enquire today about admissions from Playschool, Nursery to Class 10 at Sri Chanukya School, Pinnintipeta.
          </p>
          <div className="pt-2 sm:pt-4 flex justify-center">
            <Button
              href="/admissions"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto bg-[#C99A3E] text-[#0A1628] hover:bg-[#D4A74E] justify-center text-center"
            >
              ENQUIRE FOR ADMISSIONS
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
