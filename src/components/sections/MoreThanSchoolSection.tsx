"use client";

import Image from "next/image";
import Container from "@/components/ui/Container";
import Link from "next/link";

const features = [
  {
    icon: "auto_awesome",
    title: "AI-Powered Learning",
    desc: "Smart classrooms integrating AI tools and personalized learning pathways.",
    color: "text-[#003994]",
    bg: "bg-[#dae2ff]/50",
  },
  {
    icon: "precision_manufacturing",
    title: "Robotics & Coding",
    desc: "State-of-the-art computer lab with robotics kits and algorithm training.",
    color: "text-[#904d00]",
    bg: "bg-[#ffdcc3]/50",
  },
  {
    icon: "science",
    title: "Science Labs",
    desc: "Physics, chemistry, and biology practicals with dedicated lab stations.",
    color: "text-[#003994]",
    bg: "bg-[#dae2ff]/50",
  },
  {
    icon: "sports_soccer",
    title: "Sports & Athletics",
    desc: "Volleyball, cricket, kho-kho, and athletics on our spacious campus grounds.",
    color: "text-[#6c2d00]",
    bg: "bg-[#ffdbca]/50",
  },
];

export default function MoreThanSchoolSection() {
  return (
    <section className="py-14 sm:py-28 bg-white border-b border-[#eeeef0] overflow-hidden w-full">
      <Container size="default">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          {/* Left: Text */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-7">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="font-label-md text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.08em] text-[#003994]">
                An Editorial Perspective
              </span>
              <span className="h-px w-8 bg-[#003994]/25" />
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl text-[#1a1c1e] leading-[1.1] tracking-tight">
              More Than a{" "}
              <span className="italic text-[#003994]">School.</span>
            </h2>

            <p className="font-serif text-lg sm:text-xl text-[#434652] leading-snug">
              A place to discover who you can become.
            </p>

            <p className="font-body-lg text-[14px] sm:text-[15px] text-[#434652] leading-relaxed">
              Education at Sri Chanukya School is built upon relationships, not
              transactions. Across our vibrant grounds in Pinnintipeta, students find
              mentors who believe in them before they have even learned to believe in
              themselves.
            </p>

            {/* Feature pills */}
            <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2.5 sm:gap-3 pt-2">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-[#f3f3f6] border border-[#eeeef0]"
                >
                  <div className={`w-8 h-8 rounded-lg ${f.bg} ${f.color} flex items-center justify-center shrink-0`}>
                    <span className="material-symbols-outlined text-[16px]">{f.icon}</span>
                  </div>
                  <div>
                    <span className="font-label-lg text-[12px] font-semibold text-[#1a1c1e] block">{f.title}</span>
                    <span className="font-body-sm text-[11px] text-[#434652] leading-snug">{f.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 font-label-lg text-[13px] text-[#003994] hover:underline"
              >
                <span>Read Our School Story</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>
          </div>

          {/* Right: Collage */}
          <div className="lg:col-span-7 relative">
            <div className="grid grid-cols-12 gap-3 sm:gap-4 items-center">
              <div className="col-span-7 sm:col-span-8 relative aspect-[4/5] rounded-xl overflow-hidden shadow-[0_4px_24px_-4px_rgba(30,32,34,0.14)] border border-[#eeeef0] bg-[#eeeef0] z-10">
                <Image
                  src="/images/campus/library.jpg"
                  alt="Students reading in library"
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="col-span-5 sm:col-span-4 space-y-3 sm:space-y-4 -ml-2 sm:-ml-5 z-20">
                <div className="relative aspect-square rounded-xl overflow-hidden shadow-[0_2px_12px_-2px_rgba(30,32,34,0.12)] border-2 border-white bg-[#eeeef0]">
                  <Image
                    src="/images/campus/laboratories.jpg"
                    alt="Science practicals"
                    fill
                    sizes="(max-width: 768px) 50vw, 20vw"
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-[0_2px_12px_-2px_rgba(30,32,34,0.12)] border-2 border-white bg-[#eeeef0]">
                  <Image
                    src="/images/campus/sports.jpg"
                    alt="Sports activities"
                    fill
                    sizes="(max-width: 768px) 50vw, 20vw"
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
            <div className="mt-3 text-right font-code-sm text-[10px] sm:text-[11px] text-[#747684]">
              Campus life • Pinnintipeta, Andhra Pradesh
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
