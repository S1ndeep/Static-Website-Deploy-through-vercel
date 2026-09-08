"use client";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Link from "next/link";

const steps = [
  {
    step: "01",
    title: "Initial Enquiry & Conversation",
    description: "Reach out via telephone, WhatsApp, or through our online form to discuss your child's age, grade eligibility, and interests.",
    icon: "chat",
    color: "text-[#003994]",
    bg: "bg-[#dae2ff]/50",
  },
  {
    step: "02",
    title: "Visit Our Pinnintipeta Campus",
    description: "Tour our digital classrooms, science laboratories, computer labs, library, and sports grounds. Meet our teaching faculty and leadership.",
    icon: "apartment",
    color: "text-[#904d00]",
    bg: "bg-[#ffdcc3]/50",
  },
  {
    step: "03",
    title: "Friendly Child Interaction",
    description: "A warm, supportive assessment designed to understand your child's natural curiosity, reading readiness, and foundational aptitude.",
    icon: "child_care",
    color: "text-[#003994]",
    bg: "bg-[#dae2ff]/50",
  },
  {
    step: "04",
    title: "Enrolment & Transport Allocation",
    description: "Complete straightforward documentation, align safe bus pickup on our 20km route, and receive your welcome academic kit.",
    icon: "directions_bus",
    color: "text-[#6c2d00]",
    bg: "bg-[#ffdbca]/50",
  },
];

export default function AdmissionsJourneySection() {
  return (
    <section className="py-14 sm:py-28 bg-[#f9f9fc] border-b border-[#eeeef0] overflow-hidden w-full">
      <Container size="default">
        <SectionHeading
          eyebrow="ACADEMIC YEAR 2026–27"
          title="Where Should Their Journey Begin?"
          subtitle="Choosing a school is choosing who will shape your child's daily thoughts, habits, and self-belief. We invite you to experience Sri Chanukya firsthand."
        />

        {/* 4-Step Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-10">
          {steps.map((s) => (
            <div key={s.step} className="bg-white p-4 sm:p-6 rounded-xl border border-[#eeeef0] hover:border-[#c4c6d4] hover:shadow-[0_2px_12px_-2px_rgba(30,32,34,0.08)] transition-all duration-200 space-y-3 group">
              <div className="flex items-center justify-between">
                <div className={`w-9 h-9 rounded-xl ${s.bg} ${s.color} flex items-center justify-center group-hover:scale-105 transition-transform`}>
                  <span className="material-symbols-outlined text-[18px]">{s.icon}</span>
                </div>
                <span className="font-serif text-2xl sm:text-3xl font-light text-[#003994] opacity-30 group-hover:opacity-60 transition-opacity">{s.step}</span>
              </div>
              <h3 className="font-serif text-base sm:text-lg text-[#1a1c1e] leading-snug">{s.title}</h3>
              <p className="font-body-sm text-[12px] sm:text-[13px] text-[#434652] leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>

        {/* CTA Card */}
        <div className="bg-white border border-[#eeeef0] rounded-xl p-5 sm:p-10 shadow-[0_2px_12px_-2px_rgba(30,32,34,0.06)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7 items-center">
            <div className="lg:col-span-7 space-y-3 sm:space-y-4">
              <span className="font-label-md text-[10px] sm:text-[11px] uppercase tracking-wider text-[#003994] font-semibold">
                Enrolment Open · Nursery to Class 10 & Playschool
              </span>
              <h3 className="font-serif text-2xl sm:text-4xl text-[#1a1c1e]">
                Admissions for Academic Session 2026–27
              </h3>
              <p className="font-body-md text-[13px] sm:text-[14px] text-[#434652] leading-relaxed">
                We maintain balanced teacher-student ratios in every grade to ensure personalized mentorship. Secure your child&apos;s seat early for the upcoming term.
              </p>
              <div className="flex flex-wrap gap-2.5 sm:gap-3 pt-2">
                <Link href="/admissions" className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#003994] text-white font-label-lg text-[13px] hover:bg-[#2451b2] transition-all shadow-sm">
                  <span className="material-symbols-outlined text-[16px]">assignment_ind</span>
                  <span>Start an Enquiry</span>
                </Link>
                <a href="https://maps.app.goo.gl/rKRKNNk1jkxw651K6" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#f3f3f6] text-[#1a1c1e] font-label-lg text-[13px] hover:bg-[#eeeef0] transition-colors border border-[#eeeef0]">
                  <span className="material-symbols-outlined text-[16px]">map</span>
                  <span>Visit the School</span>
                </a>
              </div>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-5 bg-[#f3f3f6] p-4 sm:p-6 rounded-xl border border-[#eeeef0] space-y-3">
              <span className="font-code-sm text-[10px] uppercase tracking-wider text-[#747684] block">Direct Admission Desk</span>
              <div className="space-y-2.5">
                <a href="tel:+918919596497" className="flex items-center gap-2.5 font-label-lg text-[13px] text-[#1a1c1e] hover:text-[#003994] transition-colors">
                  <span className="material-symbols-outlined text-[16px] text-[#003994]">call</span>
                  <span className="font-semibold">+91 8919596497 (Admissions)</span>
                </a>
                <a href="https://wa.me/918790417789" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 font-label-lg text-[13px] text-[#1a1c1e] hover:text-[#003994] transition-colors">
                  <span className="material-symbols-outlined text-[16px] text-[#25D366]">chat</span>
                  <span>WhatsApp: +91 8790417789</span>
                </a>
                <div className="flex items-start gap-2.5 font-body-sm text-[12px] text-[#434652]">
                  <span className="material-symbols-outlined text-[16px] text-[#003994] shrink-0 mt-0.5">location_on</span>
                  <span>Near APGVB Bank, Pinnintipeta, Andhra Pradesh — 532430</span>
                </div>
              </div>
              <div className="pt-2.5 border-t border-[#eeeef0] flex items-center gap-2 font-body-sm text-[12px] text-[#747684]">
                <span className="material-symbols-outlined text-[14px] text-[#003994]">check_circle</span>
                <span>Office hours: Monday – Saturday (8:30 AM – 4:30 PM)</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
