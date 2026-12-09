import { EditorialList, EditorialPage } from "@/components/layout/EditorialPage";
import EnquiryForm from "@/components/ui/EnquiryForm";
import { confirmedAdmissionYear, school, transportCoverage, whatsapp } from "@/data/horizons";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/admissions", "Admissions", "Learn how to apply for admission to Sri Chanukya School, schedule a visit, and confirm grades, documents and availability.");

const steps = [
  { title: "Speak with the school", description: "Ask the office about the grade you are considering and the current application window." },
  { title: "Visit the campus", description: "Arrange a walkthrough and discuss the learning stage that fits your child." },
  { title: "Confirm the documents", description: "Ask the office which documents apply to your child’s grade and when to bring them." },
  { title: "Complete enrolment", description: "The office will confirm your next steps, enrolment arrangements and any transport requirements." },
];

const questions = [
  ["Which grades are offered?", "The school offers playschool, nursery, LKG and UKG, followed by Classes 1 to 10."],
  ["What is the medium of instruction?", "Sri Chanukya School is an English-medium school following the Andhra Pradesh State Board curriculum."],
  ["Can we visit before enrolling?", `Yes. Request a campus visit with the school office. Office hours are ${school.contact.workingHours}.`],
  ["Can we ask about the school bus?", transportCoverage],
];

export default function AdmissionsPage() {
  return <>
    <EditorialPage art="admissions" label="Admissions" title="Begin your child’s" accent="journey." intro="From playschool to Class 10, we’ll help you understand the entry process, visit the campus and find the right starting point." theme="ocean" />
    <section id="enquire" className="site-width section-pad detail-columns">
      <div className="feature-copy"><p className="eyebrow">Apply or arrange a visit</p><h2>Talk to <em>admissions.</em></h2><p>{confirmedAdmissionYear ? `Enquiries for the ${confirmedAdmissionYear} academic year are welcome. Contact the office for seat availability.` : "Confirm the current admission year and seat availability directly with the school office."}</p><a className="text-link" href={whatsapp("Hello, I would like to ask about admissions.")}>WhatsApp enquiry</a></div>
      <EnquiryForm />
    </section>
    <section className="heritage-band"><div className="site-width section-pad"><h2>How <em>admissions work.</em></h2><EditorialList items={steps} /></div></section>
    <section className="site-width section-pad detail-columns" id="questions">
      <div><p className="eyebrow">Document checklist</p><h2>What to <em>bring.</em></h2><p className="section-copy">Confirm the documents for your child’s year with the school office before your visit.</p><ul>{school.admissions.documents.map(document => <li key={document}>{document}</li>)}</ul></div>
      <div className="faqs"><p className="eyebrow">Frequently asked questions</p><h2>Before you <em>visit.</em></h2>{questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
    </section>
  </>;
}
