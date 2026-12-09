import Link from "next/link";
import Image from "next/image";
import { callSchool, emailSchool, school } from "@/data/horizons";

const links = [
  ["/about", "Our school"], ["/academics", "Academics"], ["/campus", "Campus tour"],
  ["/student-life", "Student life"], ["/activities", "Activities"], ["/events", "Events"],
  ["/achievements", "Achievements"], ["/admissions", "Admissions"], ["/contact", "Contact"],
];

export default function Footer() {
  return <footer className="public-footer">
    <div className="site-width">
      <div className="footer-main">
        <div>
          <Link href="/" className="public-brand"><Image src="/logo-mark.svg" alt="" width={52} height={52} /><span>{school.name}<small>Established {school.establishedYear}</small></span></Link>
          <p>{school.contact.address}</p>
        </div>
        <nav aria-label="Footer" className="footer-nav">{links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}</nav>
        <div className="footer-contact">
          <a href={callSchool}>{school.contact.phone}</a>
          <a href={`tel:${school.contact.officePhone.replace(/\s/g, "")}`}>{school.contact.officePhone}</a>
          <a href={emailSchool}>{school.contact.email}</a>
          <a href={school.social.whatsapp}>WhatsApp enquiries</a>
          <p>{school.contact.workingHours}</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} {school.name}</p>
        <div><Link href="/privacy-policy">Privacy Policy</Link><Link href="/delete-account">Delete Account</Link><Link href="/community-guidelines">Community Guidelines</Link></div>
      </div>
    </div>
  </footer>;
}
