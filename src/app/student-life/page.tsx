import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { Sun, Users, Heart, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "Student Life — Sri Chanukya School, Pinnintipeta",
  description:
    "Experience vibrant student life, daily morning assemblies, peer friendships, and holistic growth at Sri Chanukya School.",
};

const dimensions = [
  {
    title: "Morning Assembly & Mindfulness",
    desc: "Starting each day with prayer, thoughts of the day, news sharing, and communal harmony under the morning sky.",
    icon: Sun,
  },
  {
    title: "Peer Collaboration & Teamwork",
    desc: "Encouraging children to work in study circles, science pairs, and house squads where every child belongs.",
    icon: Users,
  },
  {
    title: "Mentorship & Teacher Guidance",
    desc: "Approachable educators offering academic tutoring, personal advice, and continuous moral encouragement.",
    icon: Heart,
  },
  {
    title: "House System & Belonging",
    desc: "Friendly inter-house competitions fostering camaraderie, sportsmanship, and shared celebration.",
    icon: Shield,
  },
];

const campusSnapshots = [
  {
    title: "Library Reading Hour",
    category: "LITERATURE",
    image: "/images/campus/library.jpg",
  },
  {
    title: "Science Practical Investigations",
    category: "EXPERIMENTATION",
    image: "/images/campus/laboratories.jpg",
  },
  {
    title: "Athletic Ground Drills",
    category: "SPORTS",
    image: "/images/campus/sports.jpg",
  },
  {
    title: "Computing & Coding Workstations",
    category: "TECHNOLOGY",
    image: "/images/campus/technology.jpg",
  },
  {
    title: "Interactive Classroom Discussions",
    category: "DISCOVERY",
    image: "/images/campus/classrooms.jpg",
  },
  {
    title: "Morning Assembly & Campus Grounds",
    category: "COMMUNITY",
    image: "/images/campus/campus-front.jpg",
  },
];

export default function StudentLifePage() {
  return (
    <>
      <PageHero
        eyebrow="CAMPUS CULTURE"
        title="Life at Sri Chanukya"
        italicWord="Chanukya"
        subtitle="A vibrant, warm, and supportive community where every school day builds character, confidence, and lasting friendships in Pinnintipeta."
        breadcrumbs={[{ label: "Student Life" }]}
      />

      {/* The Daily Experience */}
      <section className="py-24 sm:py-32 bg-[#FAF8F5] border-b border-[#EAE3D6]">
        <Container size="default">
          <SectionHeading
            eyebrow="DAILY FELLOWSHIP"
            title="Growing Together Every Day"
            subtitle="At Sri Chanukya School, students discover that education is as much about character and companionship as it is about books."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {dimensions.map((dim) => {
              const Icon = dim.icon;
              return (
                <div
                  key={dim.title}
                  className="bg-white rounded-2xl border border-[#EAE3D6] p-8 sm:p-10 space-y-4 shadow-sm hover:border-[#C99A3E] transition-all"
                >
                  <div className="w-12 h-12 rounded-full bg-[#FAF8F5] border border-[#EAE3D6] flex items-center justify-center text-[#0A1628]">
                    <Icon className="w-6 h-6 text-[#C99A3E]" />
                  </div>
                  <h3 className="font-serif text-2xl text-[#0A1628]">{dim.title}</h3>
                  <p className="text-sm sm:text-base text-[#525B6A] leading-relaxed font-light">
                    {dim.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Visual Snapshots of Campus Life */}
      <section className="py-24 sm:py-32 bg-[#FDFBF7] border-b border-[#EAE3D6]">
        <Container size="default">
          <SectionHeading
            eyebrow="PHOTOGRAPHIC ARCHIVE"
            title="Snapshots of Campus Life"
            subtitle="Genuine moments captured across our sports grounds, laboratories, library corners, and classrooms in Pinnintipeta."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {campusSnapshots.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl overflow-hidden border border-[#EAE3D6] shadow-sm hover:border-[#C99A3E] transition-all group"
              >
                <div className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-3 left-3 bg-[#0A1628]/85 text-white px-2.5 py-1 text-[10px] font-mono tracking-widest uppercase rounded-sm">
                    {item.category}
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="font-serif text-lg text-[#0A1628] group-hover:text-[#C99A3E] transition-colors">
                    {item.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#0A1628] text-white text-center">
        <Container size="default" className="max-w-2xl space-y-6">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C99A3E] block">
            JOIN OUR FAMILY
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-normal text-[#FDFBF7]">
            Become Part of Sri Chanukya
          </h2>
          <p className="text-slate-300 text-base leading-relaxed font-light">
            Admissions enquiries are open for Nursery to Class 10 for the upcoming session.
          </p>
          <div className="pt-4 flex justify-center gap-4">
            <Button
              href="/admissions"
              variant="primary"
              size="lg"
              className="bg-[#C99A3E] text-[#0A1628] hover:bg-[#D4A74E]"
            >
              START AN ADMISSION ENQUIRY
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
