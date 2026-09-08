"use client";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const parentVoices = [
  {
    parent: "K. Satyanarayana",
    relation: "Parent of Class 10 Student",
    locality: "Pinnintipeta",
    theme: "Academic Rigour & Individual Attention",
    reflection: "What stands out about Sri Chanukya is how approachable the teachers are. Whenever my son struggled with complex physical science topics, the faculty spent extra hours after school to clarify every doubt until he understood the concept thoroughly.",
    initials: "KS",
  },
  {
    parent: "M. Anuradha",
    relation: "Parent of Class 6 & Class 3 Students",
    locality: "Srikakulam Rural Region",
    theme: "Safe Transport & Caring Environment",
    reflection: "The school bus service covers our village safely every morning. We never have to worry because the drivers and attendants are extremely punctual and responsible. My daughters return home excited about what they learned.",
    initials: "MA",
  },
  {
    parent: "V. Ramana Murthy",
    relation: "Alumni Parent (2020 Batch)",
    locality: "Near APGVB Bank Junction",
    theme: "Values & Long-term Discipline",
    reflection: "Sri Chanukya built the foundation that allowed my daughter to excel later in higher education. The moral grounding, respect for elders, and study habits she developed here remain with her today.",
    initials: "VR",
  },
];

export default function ParentCommunitySection() {
  return (
    <section className="py-14 sm:py-28 bg-white border-b border-[#eeeef0] overflow-hidden w-full">
      <Container size="default">
        <SectionHeading
          eyebrow="COMMUNITY TRUST"
          title="Why Parents Choose Sri Chanukya"
          subtitle="For 25 years, families across Pinnintipeta and surrounding villages have entrusted their children's formative years to our care."
        />

        {/* Parent Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 mb-8 sm:mb-10">
          {parentVoices.map((voice) => (
            <div key={voice.parent} className="bg-[#f9f9fc] p-5 sm:p-7 rounded-xl border border-[#eeeef0] hover:border-[#c4c6d4] hover:shadow-[0_2px_12px_-2px_rgba(30,32,34,0.07)] transition-all duration-200 flex flex-col justify-between border-l-4 border-l-[#003994]">
              <div className="space-y-2.5 sm:space-y-3">
                <span className="font-label-md text-[10px] uppercase tracking-wider text-[#747684] block">{voice.theme}</span>
                <blockquote className="font-serif italic text-[13px] sm:text-[15px] text-[#434652] leading-relaxed">
                  &ldquo;{voice.reflection}&rdquo;
                </blockquote>
              </div>
              <div className="pt-3 sm:pt-4 mt-3 sm:mt-4 border-t border-[#eeeef0] flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#003994] flex items-center justify-center shrink-0">
                  <span className="font-label-lg text-[12px] text-white font-semibold">{voice.initials}</span>
                </div>
                <div>
                  <span className="font-serif text-[14px] font-medium text-[#1a1c1e] block">{voice.parent}</span>
                  <span className="font-label-md text-[10px] text-[#003994] block">{voice.relation}</span>
                  <span className="font-code-sm text-[10px] text-[#747684]">{voice.locality}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Transport Panel */}
        <div className="bg-[#f3f3f6] border border-[#eeeef0] rounded-xl p-5 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex items-center gap-2 text-[#003994]">
              <span className="material-symbols-outlined text-[20px]">directions_bus</span>
              <span className="font-label-md text-[11px] uppercase tracking-wider font-semibold">20 KM Safe Transport Network</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#1a1c1e]">Connecting Villages Across the Region</h3>
            <p className="font-body-md text-[14px] text-[#434652] leading-relaxed">
              Sri Chanukya operates dedicated, safe bus routes reaching up to a 20 km radius around Pinnintipeta. Managed by experienced drivers and caring attendants, every child arrives refreshed and returns home safely.
            </p>
          </div>
          <div className="lg:col-span-4 space-y-2.5">
            {[
              "Dedicated bus attendants on all routes",
              "Strict safety and punctuality protocols",
              "Serving rural and semi-urban communities",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[16px] text-[#003994] shrink-0">check_circle</span>
                <span className="font-body-sm text-[13px] text-[#434652]">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
