import ObjectStudy from "@/components/world/ObjectStudy";
import Link from "next/link";
import { EditorialPage } from "@/components/layout/EditorialPage";
import { marksEarned, marksPossible, result } from "@/data/horizons";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/achievements", "Achievements", "Browse school-reported academic results, including Hanumanthu Gnana Manideep’s 593 out of 600 in the 2026 AP SSC examinations.");

export default function AchievementsPage() {
  return <>
    <EditorialPage label="Achievements" visual={<ObjectStudy type="achievement" />} title="Achievement through" accent="dedication." intro="A record of results shared by Sri Chanukya School and the students whose work made them possible." theme="ocean" />
    <section className="result-band"><div className="site-width section-pad feature-split">
      <div className="result-score">{marksEarned}<span>/{marksPossible}</span></div>
      <div className="feature-copy"><p className="eyebrow">{result.exam}</p><h2>{result.studentName}</h2><p>The school reported a score of {marksEarned} out of {marksPossible} in the 2026 Andhra Pradesh Secondary School Certificate examinations.</p></div>
    </div></section>
    <section className="site-width section-pad">
      <h2>Achievement <em>archive.</em></h2>
      <div className="editorial-list"><article><span className="eyebrow">2026</span><h3>Andhra Pradesh SSC</h3><p>{result.studentName} · {marksEarned} out of {marksPossible}</p></article></div>
      <Link href="/academics" className="text-link">Explore the Class 10 curriculum</Link>
    </section>
  </>;
}
