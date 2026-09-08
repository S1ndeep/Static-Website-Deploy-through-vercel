import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { CheckCircle2, BookOpen, FlaskConical, Cpu, Award } from "lucide-react";

export const metadata: Metadata = {
  title: "Academics & Curriculum — Sri Chanukya School, Pinnintipeta",
  description:
    "Explore the AP State Board curriculum, IIT-JEE & NEET foundation, robotics labs, and academic mentoring at Sri Chanukya School.",
};

const academicStages = [
  {
    stage: "Stage 01",
    title: "Playschool & Primary Foundations",
    grades: "Playschool, Nursery to Class 5",
    description:
      "Nurturing early literacy, numeracy, observation, and joyful social expression through tactile and experiential learning.",
    highlights: [
      "Telugu & English phonics and storytelling",
      "Conceptual math through everyday objects",
      "Nature exploration and environmental awareness",
      "Fine motor skills, drawing, and classical rhythms",
    ],
    image: "/images/campus/classrooms.jpg",
  },
  {
    stage: "Stage 02",
    stageNum: "Stage 02",
    title: "Middle School Exploration",
    grades: "Class 6 to Class 8",
    description:
      "Transitioning from concrete observations to systematic scientific thinking, mathematical proof, and computational logic.",
    highlights: [
      "Integrated sciences & laboratory experiments",
      "Coding logic & micro-controller awareness",
      "Public rhetoric, essay writing & debate",
      "Early foundation modules for competitive exams",
    ],
    image: "/images/campus/technology.jpg",
  },
  {
    stage: "Stage 03",
    title: "Secondary & Board Mastery",
    grades: "Class 9 and Class 10 (AP SSC)",
    description:
      "Rigorous concept clarity, intensive doubt solving, and structured practice resulting in historic state records like 593/600 in AP SSC.",
    highlights: [
      "Deep conceptual mastery in Maths, Physics & Chemistry",
      "Intensive mock exam drills & personalized feedback",
      "Integrated IIT-JEE & NEET foundation coaching",
      "Individual teacher mentorship for every candidate",
    ],
    image: "/images/campus/laboratories.jpg",
  },
];

const academicFeatures = [
  {
    icon: BookOpen,
    title: "AP SSC State Board Excellence",
    description: "Structured syllabus coverage aligned with Andhra Pradesh State Board requirements with decade-long 100% pass consistency.",
  },
  {
    icon: FlaskConical,
    title: "IIT-JEE & NEET Foundation",
    description: "Middle and high school analytical coaching that deconstructs advanced physical and mathematical problems.",
  },
  {
    icon: Cpu,
    title: "Robotics & Coding Literacy",
    description: "Workshops teaching computer algorithms, hardware sensors, and creative problem solving for the digital era.",
  },
  {
    icon: Award,
    title: "Proven Board Benchmark",
    description: "Demonstrated by Hanumanthu Gnana Manideep securing 593 out of 600 in the AP SSC 2026 board examinations.",
  },
];

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        eyebrow="SCHOLASTIC EXCELLENCE"
        title="Curriculum Designed for Insight & Mastery"
        italicWord="Mastery"
        subtitle="Combining Andhra Pradesh State Board rigor with hands-on laboratory practice, digital literacy, and intensive IIT-JEE foundation coaching."
        breadcrumbs={[{ label: "Academics" }]}
      />

      {/* Overview Pillars */}
      <section className="py-14 sm:py-28 bg-[#FAF8F5] border-b border-[#EAE3D6]">
        <Container size="default">
          <SectionHeading
            eyebrow="CORE PILLARS"
            title="A Balanced Academic Ecosystem"
            subtitle="We reject rote memorization. Education at Sri Chanukya builds conceptual clarity and independent reasoning."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {academicFeatures.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="bg-white p-5 sm:p-7 rounded-2xl border border-[#EAE3D6] space-y-3 sm:space-y-4 shadow-sm hover:border-[#C99A3E] transition-all"
                >
                  <div className="w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#EAE3D6] flex items-center justify-center text-[#0A1628]">
                    <Icon className="w-5 h-5 text-[#C99A3E]" />
                  </div>
                  <h3 className="font-serif text-lg sm:text-xl text-[#0A1628] leading-snug">
                    {feat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#525B6A] leading-relaxed font-light">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Academic Stages */}
      <section className="py-14 sm:py-28 bg-[#FDFBF7] border-b border-[#EAE3D6]">
        <Container size="default">
          <SectionHeading
            eyebrow="PEDAGOGICAL PROGRESSION"
            title="Educational Stages"
            subtitle="Thoughtfully staged to accompany a child from joyful first words in playschool to state-topping triumph in Class 10."
          />

          <div className="space-y-6 sm:space-y-10 max-w-5xl mx-auto">
            {academicStages.map((stage) => (
              <div
                key={stage.title}
                className="bg-white rounded-2xl border border-[#EAE3D6] p-5 sm:p-8 lg:p-12 hover:border-[#C99A3E] transition-all duration-300 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center shadow-sm"
              >
                <div className="md:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#C99A3E] font-bold">
                      {stage.stage}
                    </span>
                    <span className="text-xs font-mono text-[#7C8797]">
                      • {stage.grades}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl text-[#0A1628]">
                    {stage.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#525B6A] leading-relaxed font-light">
                    {stage.description}
                  </p>

                  <div className="pt-2">
                    <h4 className="text-xs uppercase font-mono tracking-wider text-[#0A1628] font-bold mb-3">
                      Key Focus Areas:
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-[#525B6A]">
                      {stage.highlights.map((item, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#C99A3E] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="md:col-span-5">
                  <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden shadow-md border-2 border-white bg-slate-100">
                    <Image
                      src={stage.image}
                      alt={stage.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Call to action */}
      <section className="py-14 sm:py-24 bg-[#0A1628] text-white text-center">
        <Container size="default" className="max-w-3xl space-y-5 sm:space-y-6">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C99A3E] block">
            ADMISSIONS OPEN • 2026–27
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-normal text-[#FDFBF7]">
            Empower Your Child&apos;s Academic Journey
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
            Enquire today about class admissions, scholarship assessments, and our dedicated bus transportation network.
          </p>
          <div className="pt-2 sm:pt-4 flex justify-center">
            <Button
              href="/admissions"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto bg-[#C99A3E] text-[#0A1628] hover:bg-[#D4A74E] justify-center text-center"
            >
              ENQUIRE FOR ADMISSION
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
