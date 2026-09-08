import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { ShieldCheck, Trees, Sun, Compass, Bus, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Campus & Infrastructure — Sri Chanukya School, Pinnintipeta",
  description:
    "Explore our classrooms, laboratories, library, computer suites, and athletic grounds at Sri Chanukya School, Pinnintipeta.",
};

const campusHighlights = [
  {
    title: "Safe & Supervised Grounds",
    desc: "Thoughtfully enclosed campus perimeter with structured student supervision throughout the school day.",
    icon: ShieldCheck,
  },
  {
    title: "Airy, Naturally Lit Classrooms",
    desc: "Bright, well-ventilated learning environments equipped with interactive audio-visual teaching displays.",
    icon: Sun,
  },
  {
    title: "Spacious Sports & Playfields",
    desc: "Dedicated ground areas for morning assembly, volleyball, kho-kho, cricket nets, and athletic drills.",
    icon: Trees,
  },
  {
    title: "Dedicated Science & Coding Labs",
    desc: "Hands-on stations for physics optics, chemical experiments, micro-controllers, and digital computing.",
    icon: Compass,
  },
];

const facilities = [
  {
    category: "FOUNDATIONAL LEARNING",
    title: "Smart Digital Classrooms",
    description:
      "Interactive audio-visual displays help teachers unpack complex scientific and mathematical concepts with clarity and engagement.",
    image: "/images/campus/classrooms.jpg",
  },
  {
    category: "PRACTICAL INQUIRY",
    title: "Science & Discovery Laboratories",
    description:
      "Hands-on biology specimens, optics apparatus, and chemical test stations enabling students to experiment safely.",
    image: "/images/campus/laboratories.jpg",
  },
  {
    category: "LITERATURE & STUDY",
    title: "The Knowledge Library",
    description:
      "A quiet reading sanctuary stocked with Telugu and English classics, encyclopedias, and reference volumes.",
    image: "/images/campus/library.jpg",
  },
  {
    category: "COMPUTING & LOGIC",
    title: "Computer & Robotics Centre",
    description:
      "Individual computer terminals where students learn typing, coding logic, and robotics hardware modules.",
    image: "/images/campus/technology.jpg",
  },
  {
    category: "PHYSICAL WELLNESS",
    title: "Sports Grounds & Athletic Tracks",
    description:
      "Spacious courts for volleyball, kho-kho, running tracks, and morning physical drills building stamina.",
    image: "/images/campus/sports.jpg",
  },
  {
    category: "CAMPUS GROUNDS",
    title: "Main School Building & Courtyard",
    description:
      "A welcoming, orderly campus in Pinnintipeta serving local families for over 25 years with dedication.",
    image: "/images/campus/campus-front.jpg",
  },
];

export default function CampusPage() {
  return (
    <>
      <PageHero
        eyebrow="CAMPUS & ENVIRONMENT"
        title="Spaces Built for Wonder & Discipline"
        italicWord="Wonder"
        subtitle="Our campus at Pinnintipeta offers a secure, inspiring setting where academic focus and joyful play exist in natural harmony."
        breadcrumbs={[{ label: "Campus" }]}
      />

      {/* Facilities Showcase */}
      <section className="py-14 sm:py-28 bg-[#FAF8F5] border-b border-[#EAE3D6]">
        <Container size="default">
          <SectionHeading
            eyebrow="PHYSICAL SPACES"
            title="Explore Our Campus Facilities"
            subtitle="Every room, court, and corridor is designed to serve a distinct purpose in your child's daily growth."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {facilities.map((fac) => (
              <div
                key={fac.title}
                className="bg-white rounded-2xl border border-[#EAE3D6] overflow-hidden shadow-sm hover:border-[#C99A3E] transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <Image
                      src={fac.image}
                      alt={fac.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-3 left-3 bg-[#0A1628]/85 text-white px-2.5 py-1 text-[10px] font-mono tracking-widest uppercase rounded-sm">
                      {fac.category}
                    </div>
                  </div>

                  <div className="p-5 sm:p-7 space-y-2.5 sm:space-y-3">
                    <h3 className="font-serif text-xl sm:text-2xl text-[#0A1628] group-hover:text-[#C99A3E] transition-colors">
                      {fac.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#525B6A] leading-relaxed font-light">
                      {fac.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-2 border-t border-[#EAE3D6] flex items-center justify-between text-xs text-[#7C8797]">
                  <span className="font-mono uppercase tracking-wider">Pinnintipeta Campus</span>
                  <span className="text-[#C99A3E] font-medium">Verified Facility</span>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Campus Standards & Safety */}
      <section className="py-14 sm:py-28 bg-[#FDFBF7] border-b border-[#EAE3D6]">
        <Container size="default">
          <SectionHeading
            eyebrow="SAFETY & CARE"
            title="A Secure, Supportive Environment"
            subtitle="Parents entrust us with what is most precious to them. We treat that trust as our utmost responsibility."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {campusHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white p-5 sm:p-7 rounded-2xl border border-[#EAE3D6] space-y-3 sm:space-y-4 shadow-sm hover:border-[#C99A3E] transition-all"
                >
                  <div className="w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#EAE3D6] flex items-center justify-center text-[#0A1628]">
                    <Icon className="w-5 h-5 text-[#C99A3E]" />
                  </div>
                  <h4 className="font-serif text-lg sm:text-xl text-[#0A1628] leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#525B6A] leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Transport Info Banner */}
          <div className="mt-10 sm:mt-16 bg-[#FAF8F5] border border-[#D8CEBE] rounded-2xl p-5 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8">
            <div className="space-y-2.5 sm:space-y-3 max-w-2xl w-full">
              <div className="flex items-center gap-2 text-[#C99A3E]">
                <Bus className="w-5 h-5" />
                <span className="text-xs font-mono uppercase tracking-widest font-bold">
                  20 KM Transportation Coverage
                </span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl text-[#0A1628]">
                Safe School Bus Transport Across the Region
              </h3>
              <p className="text-xs sm:text-sm lg:text-base text-[#525B6A] leading-relaxed font-light">
                Our fleet of well-maintained school buses and vans connects students safely to Pinnintipeta from surrounding villages within a 20 km radius, complete with responsible attendants and punctual schedules.
              </p>
            </div>

            <div className="w-full lg:w-auto shrink-0 flex flex-col gap-3">
              <Button href="/contact" variant="primary" size="md" className="w-full lg:w-auto text-center justify-center">
                CHECK TRANSPORT ROUTES
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-14 sm:py-24 bg-[#0A1628] text-white text-center">
        <Container size="default" className="max-w-3xl space-y-5 sm:space-y-6">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C99A3E] block">
            VISIT OUR CAMPUS IN PINNINTIPETA
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-normal text-[#FDFBF7]">
            Experience Sri Chanukya in Person
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
            We warmly invite parents and prospective students to tour our classrooms, meet teachers, and observe our daily morning assembly.
          </p>
          <div className="pt-2 sm:pt-4 flex justify-center">
            <Button
              href="https://maps.app.goo.gl/rKRKNNk1jkxw651K6"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto bg-[#C99A3E] text-[#0A1628] hover:bg-[#D4A74E] justify-center text-center"
            >
              GET DIRECTIONS ON GOOGLE MAPS
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
