import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { Trophy, Palette, Music, Cpu, Atom, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Co-Curricular Activities & Clubs — Sri Chanukya School, Pinnintipeta",
  description:
    "Discover athletics, fine arts, robotics, science circles, and leadership activities at Sri Chanukya School.",
};

const activityPillars = [
  {
    title: "Athletics & Physical Conditioning",
    category: "Physical Fitness",
    icon: Trophy,
    desc: "Volleyball, kho-kho, cricket drills, and daily morning physical fitness training that build endurance and team camaraderie.",
    image: "/images/campus/sports.jpg",
  },
  {
    title: "Visual Arts & Creative Expression",
    category: "Creative Voice",
    icon: Palette,
    desc: "Drawing, classical painting, craft exhibitions, and stage storytelling that give form to young imaginations.",
    image: "/images/campus/library.jpg",
  },
  {
    title: "Robotics & Computational Coding",
    category: "Digital Literacy",
    icon: Cpu,
    desc: "Hands-on projects with sensors, micro-controllers, and introductory Python logic in our modern computer lab.",
    image: "/images/campus/technology.jpg",
  },
  {
    title: "Science & Environmental Circles",
    category: "Empirical STEM",
    icon: Atom,
    desc: "Working models in botany, solar energy, water filtration, and optics exhibited during National Science Day.",
    image: "/images/campus/laboratories.jpg",
  },
  {
    title: "Literary, Debate & Rhetoric Club",
    category: "Communication",
    icon: Users,
    desc: "Public speaking, Telugu and English recitation, essay writing, and inter-house debates building poise.",
    image: "/images/campus/classrooms.jpg",
  },
  {
    title: "Cultural Heritage & Celebrations",
    category: "Tradition & Community",
    icon: Music,
    desc: "Vibrant festivities honoring national celebrations, patriotic assemblies, and traditional cultural festivals.",
    image: "/images/campus/campus-front.jpg",
  },
];

export default function ActivitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="HOLISTIC DEVELOPMENT"
        title="Where Passions Come Alive"
        italicWord="Alive"
        subtitle="Education is incomplete without play, artistic creation, athletic sweat, and stage confidence. Discover our vibrant student co-curricular ecosystem."
        breadcrumbs={[{ label: "Activities" }]}
      />

      <section className="py-14 sm:py-28 bg-[#FAF8F5] border-b border-[#EAE3D6]">
        <Container size="default">
          <SectionHeading
            eyebrow="BEYOND TEXTBOOKS"
            title="Co-Curricular Clubs & Athletics"
            subtitle="Encouraging students to test boundaries, master practical skills, and form lifelong friendships."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {activityPillars.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl border border-[#EAE3D6] overflow-hidden hover:border-[#C99A3E] transition-all duration-300 shadow-sm flex flex-col justify-between group"
                >
                  <div className="relative aspect-[16/10] w-full bg-slate-100 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-3 left-3 bg-[#0A1628]/85 text-white px-2.5 py-1 text-[10px] font-mono tracking-wider uppercase rounded-sm">
                      {item.category}
                    </div>
                  </div>

                  <div className="p-5 sm:p-7 space-y-3 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#EAE3D6] flex items-center justify-center text-[#0A1628] mb-3">
                        <Icon className="w-5 h-5 text-[#C99A3E]" />
                      </div>
                      <h3 className="font-serif text-lg sm:text-2xl text-[#0A1628] group-hover:text-[#C99A3E] transition-colors mb-2">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#525B6A] leading-relaxed font-light">
                        {item.desc}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#EAE3D6] text-xs font-mono uppercase tracking-widest text-[#7C8797]">
                      Active Club • Pinnintipeta
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-14 sm:py-24 bg-[#0A1628] text-white text-center">
        <Container size="default" className="max-w-2xl space-y-5 sm:space-y-6">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C99A3E] block">
            JOIN OUR COMMUNITY
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-normal text-[#FDFBF7]">
            Encouraging Every Child to Shine
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
            Learn more about our school routine and admissions process for the 2026–27 academic term.
          </p>
          <div className="pt-2 sm:pt-4 flex justify-center">
            <Button
              href="/admissions"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto bg-[#C99A3E] text-[#0A1628] hover:bg-[#D4A74E] justify-center text-center"
            >
              ADMISSIONS ENQUIRY
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
