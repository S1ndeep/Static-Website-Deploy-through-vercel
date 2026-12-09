import Link from "next/link";
import { EditorialPage } from "@/components/layout/EditorialPage";
import EnquiryForm from "@/components/ui/EnquiryForm";
import CampusPhoto from "@/components/ui/CampusPhoto";
import { callSchool, emailSchool, photos, school, transportCoverage, whatsapp } from "@/data/horizons";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/contact", "Contact", "Call, email or message Sri Chanukya School, find directions to the campus, or ask about school transport in Pinnintipeta.");

export default function ContactPage() {
  return <>
    <EditorialPage art="transport" label="Contact" title="Find us in" accent="Pinnintipeta." intro={school.contact.address} />
    <section className="site-width section-pad detail-columns">
      <div className="feature-copy"><p className="eyebrow">School office</p><h2>We’re here <em>to help.</em></h2><p>{school.contact.workingHours}</p>
        <div className="contact-lines">
          <a href={callSchool}>Admissions · {school.contact.phone}</a>
          <a href={`tel:${school.contact.officePhone.replace(/\s/g, "")}`}>Office · {school.contact.officePhone}</a>
          <a href={whatsapp("Hello, I have a question for the school office.")}>WhatsApp · {school.contact.whatsapp}</a>
          <a href={emailSchool}>{school.contact.email}</a>
          <a href={school.contact.mapEmbedUrl}>Get directions on Google Maps</a>
        </div>
      </div>
      <EnquiryForm defaultTopic="general" />
    </section>
    <section className="heritage-band" id="transport"><div className="site-width section-pad feature-split">
      <figure className="feature-photo"><CampusPhoto photo={photos.transport} /><figcaption>Sri Chanukya School transport</figcaption></figure>
      <div className="feature-copy"><p className="eyebrow">Transport & parent resources</p><h2>Plan your <em>school day.</em></h2><p>{transportCoverage} Families can also ask about school app access.</p><a className="text-link" href={whatsapp("Hello, I would like to ask about school transport for my locality.")}>Ask about transport</a><br /><Link className="text-link" href="/admissions#questions">Admissions FAQs</Link></div>
    </div></section>
  </>;
}
