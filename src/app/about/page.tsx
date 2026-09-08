import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/data/site";
import {
  Compass,
  Sparkles,
  Award,
  Heart,
  Shield,
  CheckCircle2,
  BookOpen,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us — Sri Chanukya School, Pinnintipeta",
  description:
    "Discover the story, vision, 25-year heritage, and foundational values of Sri Chanukya School in Pinnintipeta, Andhra Pradesh.",
};

const valueIcons = [Award, Compass, Shield, Sparkles, Heart, CheckCircle2];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="HERITAGE & PURPOSE"
        title="Rooted in Values. Inspiring Tomorrow."
        italicWord="Tomorrow."
        subtitle="Founded in 2000 by Metta Vaikuntarao and Metta Suguna Kumari, Sri Chanukya School in Pinnintipeta provides a transformative educational sanctuary where intellect, character, and curiosity flourish."
        breadcrumbs={[{ label: "About Us" }]}
      />

      {/* Story & Foundation Section */}
      <section className="py-24 sm:py-32 bg-[#FAF8F5] border-b border-[#EAE3D6]">
        <Container size="default">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#C99A3E]">
                  OUR STORY SINCE 2000
                </span>
                <span className="h-px w-8 bg-[#C99A3E]/40" />
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-[#0A1628] leading-[1.15]">
                A Quarter Century of{" "}
                <span className="editorial-italic text-[#C99A3E]">
                  Unwavering Dedication.
                </span>
              </h2>

              <p className="text-base sm:text-lg text-[#525B6A] leading-relaxed font-light">
                {siteConfig.about.story}
              </p>

              <p className="text-base text-[#525B6A] leading-relaxed font-light">
                We believe learning must not merely prepare students to pass examinations, but inspire them to question thoughtfully, adapt courageously, and lead with empathy in an ever-evolving world.
              </p>

              <div className="pt-4 flex flex-wrap gap-4">
                <Button href="/admissions" variant="primary" size="md">
                  ENROLMENT ENQUIRY
                </Button>
                <Button href="/academics" variant="outline" size="md">
                  EXPLORE ACADEMICS
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100">
                <Image
                  src="/images/campus/campus-front.jpg"
                  alt="Sri Chanukya Campus in Pinnintipeta"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Vision & Mission Editorial Panels */}
      <section className="py-24 sm:py-32 bg-[#FDFBF7] border-b border-[#EAE3D6]">
        <Container size="default">
          <SectionHeading
            eyebrow="GUIDING PRINCIPLES"
            title="Vision & Mission"
            subtitle="The fundamental purpose that steers our teaching, faculty mentorship, and child development."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-8 sm:p-12 rounded-2xl border border-[#EAE3D6] space-y-4 shadow-sm hover:border-[#C99A3E] transition-all">
              <div className="w-12 h-12 rounded-full bg-[#FAF8F5] border border-[#EAE3D6] text-[#0A1628] flex items-center justify-center mb-6">
                <Compass className="w-6 h-6 text-[#C99A3E]" />
              </div>
              <span className="text-[10px] font-mono tracking-widest uppercase text-[#8C7A5E] block">
                01 • THE ASPIRATION
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#0A1628]">Our Vision</h3>
              <p className="text-base text-[#525B6A] leading-relaxed font-light">
                {siteConfig.about.vision}
              </p>
            </div>

            <div className="bg-white p-8 sm:p-12 rounded-2xl border border-[#EAE3D6] space-y-4 shadow-sm hover:border-[#C99A3E] transition-all">
              <div className="w-12 h-12 rounded-full bg-[#FAF8F5] border border-[#EAE3D6] text-[#0A1628] flex items-center justify-center mb-6">
                <BookOpen className="w-6 h-6 text-[#C99A3E]" />
              </div>
              <span className="text-[10px] font-mono tracking-widest uppercase text-[#8C7A5E] block">
                02 • THE COMMITMENT
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#0A1628]">Our Mission</h3>
              <p className="text-base text-[#525B6A] leading-relaxed font-light">
                {siteConfig.about.mission}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Core Values Grid */}
      <section className="py-24 sm:py-32 bg-[#FAF8F5] border-b border-[#EAE3D6]">
        <Container size="default">
          <SectionHeading
            eyebrow="PILLARS OF CHARACTER"
            title="Core Values That Shape Us"
            subtitle="Six timeless principles instilled in every student from their first steps in playschool to Class 10 board examinations."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {siteConfig.about.values.map((val, idx) => {
              const Icon = valueIcons[idx] || Award;
              return (
                <div
                  key={val.title}
                  className="bg-white p-8 rounded-2xl border border-[#EAE3D6] hover:border-[#C99A3E] transition-all duration-300 space-y-3 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#EAE3D6] text-[#0A1628] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-[#C99A3E]" />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#8C7A5E] block">
                    Principle 0{idx + 1}
                  </span>
                  <h4 className="font-serif text-xl text-[#0A1628]">{val.title}</h4>
                  <p className="text-sm text-[#525B6A] leading-relaxed font-light">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Leadership Spotlight */}
      <section className="py-24 sm:py-32 bg-[#0A1628] text-white">
        <Container size="default" className="text-center max-w-3xl">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C99A3E] block mb-4">
            FOUNDED IN 2000 • PINNINTIPETA
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-normal text-[#FDFBF7] mb-6">
            Dedicated Educators. Caring Stewards.
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8 font-light">
            Led by Metta Vaikuntarao (Founder & Correspondent) and Metta Suguna Kumari (Principal), Sri Chanukya School has nurtured thousands of young minds with patience, personal warmth, and uncompromised academic discipline.
          </p>
          <Button
            href="/contact"
            variant="primary"
            size="lg"
            className="bg-[#C99A3E] text-[#0A1628] hover:bg-[#D4A74E]"
          >
            CONNECT WITH OUR LEADERSHIP
          </Button>
        </Container>
      </section>
    </>
  );
}
