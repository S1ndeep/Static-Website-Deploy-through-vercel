import Link from "next/link";
import CampusPhoto from "@/components/ui/CampusPhoto";
import { callSchool, photos, programmes, whatsapp } from "@/data/horizons";

export function ProgrammeList() {
  return <div className="programme-list">
    {programmes.map(item => <article key={item.name}><span aria-hidden="true">{item.symbol}</span><div><h3>{item.name}</h3><p>{item.description}</p></div></article>)}
  </div>;
}

export function AdmissionsBand() {
  return <section className="admissions-band">
    <CampusPhoto photo={photos.entrance} sizes="100vw" />
    <div className="site-width section-pad">
      <p className="eyebrow">Admissions</p>
      <h2>Begin your child’s <em>journey.</em></h2>
      <p>Meet us in Pinnintipeta, walk the campus and talk through the next step for your family.</p>
      <div className="action-row"><Link className="sc-button sc-button--gold" href="/admissions#enquire">Apply for Admission</Link><Link className="sc-button sc-button--light" href="/admissions?intent=visit#enquire">Schedule a Campus Visit</Link></div>
      <div className="admissions-secondary"><a href={whatsapp("Hello, I would like to ask about admissions.")}>WhatsApp enquiry</a><a href={callSchool}>Call school</a><Link href="/admissions#questions">Admissions FAQs</Link></div>
    </div>
  </section>;
}
