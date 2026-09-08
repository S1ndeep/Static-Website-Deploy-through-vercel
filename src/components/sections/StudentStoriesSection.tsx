"use client";

import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

interface StudentStory {
  name: string;
  grade: string;
  focus: string;
  achievement: string;
  quote: string;
  image: string;
  highlight?: boolean;
}

const stories: StudentStory[] = [
  {
    name: "H. Gnana Manideep",
    grade: "Class 10 (AP SSC State Record)",
    focus: "Science & Mathematics Excellence",
    achievement: "Secured 593 / 600 in AP SSC 2026 — highest state board score from Pinnintipeta",
    quote: "Consistent practice, daily doubt clearance with our teachers, and believing in disciplined routines made all the difference.",
    image: "/images/achievements/ssc-topper-banner.jpg",
    highlight: true,
  },
  {
    name: "S. Tanmayi",
    grade: "Class 9",
    focus: "Robotics & Algorithm Design",
    achievement: "Developed autonomous obstacle-avoiding bot prototype during the annual science expo",
    quote: "Our computer lab gave me the space to write code, make mistakes, and test until the sensors worked perfectly.",
    image: "/images/campus/technology.jpg",
  },
  {
    name: "P. Rithvik",
    grade: "Class 8",
    focus: "Athletics & Kho-Kho",
    achievement: "District-level sports meet finalist representing Sri Chanukya School",
    quote: "Playing on the school grounds every afternoon taught me how to stay focused under pressure.",
    image: "/images/campus/sports.jpg",
  },
];

export default function StudentStoriesSection() {
  return (
    <section className="py-14 sm:py-28 bg-[#f9f9fc] border-b border-[#eeeef0] overflow-hidden w-full">
      <Container size="default">
        <SectionHeading
          eyebrow="VOICES OF DISCOVERY"
          title="Every Child Has a Story"
          subtitle="Behind every grade card and trophy is a young human finding their voice, persevering through doubts, and stepping into their future with quiet confidence."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {stories.map((story) => {
            const isFeatured = story.highlight;
            return (
              <div
                key={story.name}
                className={cn(
                  "rounded-xl overflow-hidden border transition-all duration-200 flex flex-col bg-white shadow-[0_1px_4px_rgba(30,32,34,0.05)] hover:shadow-[0_4px_20px_-4px_rgba(30,32,34,0.10)]",
                  isFeatured
                    ? "lg:col-span-6 border-[#2451b2] ring-1 ring-[#2451b2]/30"
                    : "lg:col-span-3 border-[#eeeef0] hover:border-[#c4c6d4]"
                )}
              >
                <div className={cn("relative w-full overflow-hidden bg-[#eeeef0]", isFeatured ? "aspect-[16/10]" : "aspect-[4/3]")}>
                  <Image src={story.image} alt={story.name} fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover object-top hover:scale-105 transition-transform duration-700" />
                  {isFeatured && (
                    <div className="absolute top-3 left-3 bg-[#2451b2] text-white font-label-md text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-lg shadow-md flex items-center gap-1">
                      <span className="material-symbols-outlined text-[13px]">verified</span>
                      Verified Board Topper
                    </div>
                  )}
                  <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-lg shadow-sm">
                    <span className="font-code-sm text-[10px] text-[#1a1c1e]">{story.grade}</span>
                  </div>
                </div>

                <div className="p-4 sm:p-7 space-y-3 sm:space-y-3.5 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <span className="font-label-md text-[10px] uppercase tracking-wider text-[#747684] block">{story.focus}</span>
                    <h3 className="font-serif text-xl sm:text-2xl text-[#1a1c1e]">{story.name}</h3>
                    <div className="flex items-start gap-1.5">
                      <span className="material-symbols-outlined text-[#003994] text-[14px] mt-0.5">star</span>
                      <p className="font-label-lg text-[12px] text-[#003994] leading-snug">{story.achievement}</p>
                    </div>
                  </div>
                  <blockquote className="pt-3 border-t border-[#eeeef0] font-serif italic text-[14px] sm:text-[15px] text-[#434652] leading-relaxed">
                    &ldquo;{story.quote}&rdquo;
                  </blockquote>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 text-center font-code-sm text-[11px] text-[#747684]">
          Student journey records · Pinnintipeta Campus
        </div>
      </Container>
    </section>
  );
}
