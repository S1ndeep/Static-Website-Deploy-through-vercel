import Link from "next/link";
import { EditorialList, EditorialPage } from "@/components/layout/EditorialPage";
import CampusPhoto from "@/components/ui/CampusPhoto";
import { photos } from "@/data/horizons";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/student-life", "Student life", "Get to know student life, school activities and the open campus at Sri Chanukya School in Pinnintipeta.");

const moments = [
  { title: "Learning together", description: "Classroom discussions and shared tasks give children a chance to listen, explain their thinking and learn from their peers." },
  { title: "Finding your interests", description: "Activities in art, sport and science give students different ways to build confidence and take part in school life." },
  { title: "Celebrating as a school", description: "Cultural programmes and school events bring students together to share what they have learned and created." },
];

export default function StudentLifePage() {
  return <>
    <EditorialPage label="Student life" title="Room to" accent="grow together." intro="A child’s school day holds more than lessons. It is a chance to make friends, try new things and contribute to a community." art="life" theme="sage" />
    <section className="site-width section-pad"><h2>Beyond the <em>lesson.</em></h2><EditorialList items={moments} /><Link className="text-link" href="/activities">Browse student activities</Link></section>
    <section className="heritage-band"><div className="site-width section-pad feature-split">
      <figure className="feature-photo"><CampusPhoto photo={photos.grounds} /><figcaption>Open grounds and pathways</figcaption></figure>
      <div className="feature-copy"><p className="eyebrow">The school grounds</p><h2>A place to <em>belong.</em></h2><p>The school’s open grounds connect the learning spaces, arrival area and transport zone.</p><Link className="text-link" href="/campus">Explore the campus</Link></div>
    </div></section>
  </>;
}
