import ObjectStudy from "@/components/world/ObjectStudy";
import { EditorialPage, VisitLink } from "@/components/layout/EditorialPage";
import { leaders, school } from "@/data/horizons";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/about", "Our school", "The story and leadership of Sri Chanukya School, educating children in Pinnintipeta since 2000.");

export default function AboutPage() {
  return <>
    <EditorialPage label="Our school" visual={<ObjectStudy type="legacy" />} title="Rooted in Pinnintipeta." accent="Since 2000." intro="Sri Chanukya School serves children from playschool through Class 10, with English-medium teaching under the Andhra Pradesh State Board." />
    <section className="site-width section-pad feature-split heritage-layout">
      <ol className="history-rail"><li><time dateTime={String(school.establishedYear)}>{school.establishedYear}</time><p>Founded in Pinnintipeta</p></li><li><time dateTime="2026">2026</time><p>School-reported AP SSC result of 593/600</p></li></ol>
      <div className="feature-copy"><p className="eyebrow">Our beginnings</p><h2>Built around <em>learning.</em></h2><p>Founded in Pinnintipeta in {school.establishedYear} by {leaders[0].name} and {leaders[1].name}, the school brings together early-years education, core academic subjects and preparation for the Andhra Pradesh SSC examinations. Its academic offering also describes introductions to coding, robotics and competitive-exam foundations.</p></div>
    </section>
    <section id="leadership" className="heritage-band"><div className="site-width section-pad feature-split">
      <div className="feature-copy"><p className="eyebrow">Leadership</p><h2>Guided by <em>educators.</em></h2><p>Meet the leaders responsible for the school’s direction and day-to-day academic life.</p><VisitLink /></div>
      <div className="person-list">{leaders.map(person => <div key={person.name}><h3>{person.name}</h3><p>{person.role} · {school.principal.qualifications}</p></div>)}</div>
    </div></section>
  </>;
}
