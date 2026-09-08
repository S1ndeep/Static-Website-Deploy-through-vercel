import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Accordion from "@/components/ui/Accordion";
import EnquiryForm from "@/components/ui/EnquiryForm";
import { siteConfig } from "@/data/site";
import {
  FileText,
  UserCheck,
  CheckCircle2,
  Calendar,
  Phone,
  MessageCircle,
  MapPin,
  Clock,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Admissions & Enrolment — Sri Chanukya School, Pinnintipeta",
  description:
    "Begin your child's educational journey at Sri Chanukya School, Pinnintipeta. Learn about the admission process, eligibility, documents, and submit an enquiry.",
};

const admissionSteps = [
  {
    step: "01",
    title: "Enquiry & Initial Dialogue",
    desc: "Submit an online enquiry or visit our admissions office in Pinnintipeta to discuss your child's grade readiness and interests.",
    icon: FileText,
  },
  {
    step: "02",
    title: "Campus Tour & Interaction",
    desc: "Tour our smart classrooms, science labs, and sports grounds. Meet our teaching coordinators to understand our mentorship approach.",
    icon: UserCheck,
  },
  {
    step: "03",
    title: "Document Verification",
    desc: "Submit student birth certificate, passport photographs, and previous school transfer / marks sheet (for Class 1 and above).",
    icon: Calendar,
  },
  {
    step: "04",
    title: "Enrolment & Welcome",
    desc: "Complete registration, align safe bus pickup on our 20km route, and receive your welcome orientation kit.",
    icon: CheckCircle2,
  },
];

const documents = [
  "Original / Copy of Student Birth Certificate",
  "Recent passport-sized photographs of student and parents",
  "Previous school Transfer Certificate (TC) for Class 1 and above",
  "Academic progress report card from previous school (if applicable)",
  "Aadhaar card copy of student and parents / guardians",
  "Address proof (Electricity bill, Ration card, or equivalent)",
];

const faqs = [
  {
    question: "What is the primary medium of instruction at Sri Chanukya School?",
    answer:
      "English is the primary medium of instruction, accompanied by rich instruction in Telugu literature and Hindi to foster balanced communicative competence.",
  },
  {
    question: "What grades are offered at Sri Chanukya School?",
    answer:
      "We offer comprehensive schooling from Playschool and Nursery through Class 10 (Andhra Pradesh State Board - AP SSC), integrated with IIT-JEE and NEET foundational coaching.",
  },
  {
    question: "Are campus visits permitted prior to enrolling?",
    answer:
      "Yes, warmly! We encourage parents and children to visit our campus during office hours (Monday to Saturday, 8:30 AM – 4:30 PM) to explore our classrooms and meet teachers.",
  },
  {
    question: "Does the school provide transportation?",
    answer:
      "Yes. We operate a fleet of safe school buses and vans covering a 20 km radius around Pinnintipeta, staffed with responsible drivers and caring attendants.",
  },
  {
    question: "How are student doubt clearing and individual attention handled?",
    answer:
      "With balanced student-teacher ratios and dedicated post-class study sessions, teachers offer one-on-one mentorship to ensure no child is left behind in any concept.",
  },
];

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        eyebrow="ADMISSIONS 2026–27"
        title="Where Should Their Journey Begin?"
        italicWord="Begin?"
        subtitle="We welcome parents who seek an education rich in character, rigorous in mathematics and science, and devoted to every child's potential."
        breadcrumbs={[{ label: "Admissions" }]}
      />

      {/* Main Grid: Form + Process */}
      <section className="py-24 sm:py-32 bg-[#FAF8F5] border-b border-[#EAE3D6]">
        <Container size="default">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Col: Process & Documents (7 Cols) */}
            <div className="lg:col-span-7 space-y-12">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#C99A3E] block mb-3">
                  CLEAR & TRANSPARENT
                </span>
                <h2 className="text-3xl sm:text-4xl font-serif text-[#0A1628] leading-tight mb-4">
                  4-Step Admission Pathway
                </h2>
                <p className="text-[#525B6A] text-sm sm:text-base leading-relaxed font-light">
                  We have structured our admission process to be straightforward, respectful, and supportive for prospective families.
                </p>
              </div>

              {/* Steps List */}
              <div className="space-y-6">
                {admissionSteps.map((s) => (
                  <div
                    key={s.step}
                    className="flex gap-6 p-6 sm:p-8 rounded-2xl bg-white border border-[#EAE3D6] hover:border-[#C99A3E] transition-all shadow-sm"
                  >
                    <div className="shrink-0 w-12 h-12 rounded-full bg-[#FAF8F5] border border-[#EAE3D6] text-[#0A1628] flex items-center justify-center font-serif font-bold text-lg text-[#C99A3E]">
                      {s.step}
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-serif text-xl text-[#0A1628]">
                        {s.title}
                      </h3>
                      <p className="text-sm text-[#525B6A] leading-relaxed font-light">
                        {s.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Required Documents */}
              <div className="p-8 sm:p-10 rounded-2xl bg-white border border-[#EAE3D6] space-y-6 shadow-sm">
                <span className="text-[11px] font-mono tracking-widest uppercase text-[#C99A3E] font-bold block">
                  CHECKLIST
                </span>
                <h3 className="font-serif text-2xl text-[#0A1628]">
                  Required Documents for Registration
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[#525B6A]">
                  {documents.map((doc, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#C99A3E] shrink-0 mt-0.5" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Col: Admissions Enquiry Form (5 Cols) */}
            <div className="lg:col-span-5">
              <div className="bg-white p-8 sm:p-10 rounded-2xl border-2 border-[#E4D9C8] shadow-lg space-y-6 sticky top-28">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#C99A3E] font-bold block mb-1">
                    START AN ENQUIRY
                  </span>
                  <h3 className="font-serif text-2xl text-[#0A1628]">
                    Online Admission Desk
                  </h3>
                  <p className="text-xs sm:text-sm text-[#525B6A] mt-2 font-light">
                    Submit your details below and our admissions counsellor will connect with you promptly.
                  </p>
                </div>

                <EnquiryForm type="admission" />

                <div className="pt-6 border-t border-[#EAE3D6] space-y-3 text-xs text-[#525B6A]">
                  <a
                    href="tel:+918919596497"
                    className="flex items-center gap-2 hover:text-[#C99A3E] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#C99A3E]" />
                    <span className="font-semibold">+91 8919596497 (Admissions Desk)</span>
                  </a>
                  <a
                    href="https://wa.me/918790417789"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-[#C99A3E] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>WhatsApp: +91 8790417789</span>
                  </a>
                  <div className="flex items-center gap-2 text-[#7C8797]">
                    <Clock className="w-3.5 h-3.5 text-[#C99A3E]" />
                    <span>Monday – Saturday: 8:30 AM – 4:30 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 sm:py-32 bg-[#FDFBF7] border-b border-[#EAE3D6]">
        <Container size="narrow">
          <SectionHeading
            eyebrow="CLARITY FOR PARENTS"
            title="Frequently Asked Questions"
            subtitle="Answers to common queries parents have when choosing Sri Chanukya School for their children."
          />

          <Accordion items={faqs} />

          <div className="mt-12 text-center text-xs text-[#7C8797]">
            Have a specific question not addressed above?{" "}
            <a href="/contact" className="font-semibold text-[#0A1628] underline hover:text-[#C99A3E]">
              Contact our office directly
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}
