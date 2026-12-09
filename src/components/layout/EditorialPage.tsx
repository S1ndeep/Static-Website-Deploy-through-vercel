import ChapterArt from "@/components/world/ChapterArt";
import type { ChapterArt as Art } from "@/components/world/chapters";
import Link from "next/link";
import CampusPhoto from "@/components/ui/CampusPhoto";
import type { CampusPhoto as Photo } from "@/data/horizons";

export function EditorialPage({ label, title, accent, intro, photo, visual, art, graphic = "orbit", theme = "ivory" }: {
  label: string; title: string; accent?: string; intro: string; photo?: Photo; art?: Art; visual?: React.ReactNode; graphic?: "orbit" | "gate" | "location" | "events"; theme?: "ivory" | "ocean" | "sage";
}) {
  return <section className={`page-intro page-intro--${theme}`}>
    <div className="site-width page-intro-grid">
      <div className="page-intro-copy"><p className="eyebrow">{label}</p><h1>{title}{accent && <> <em>{accent}</em></>}</h1><p>{intro}</p></div>
      {photo ? <figure><CampusPhoto photo={photo} priority /></figure> : visual || art ? <div className="route-visual">{visual ?? <ChapterArt art={art!} priority className="route-illustration" />}</div> : <div className={`route-orbit route-orbit--${graphic}`} aria-hidden="true"><i /><i /><i /><i /></div>}
    </div>
  </section>;
}

export function EditorialList({ items }: { items: readonly { title: string; description: string }[] }) {
  return <div className="editorial-list">{items.map((item, index) => <article key={item.title}>
    <span className="eyebrow" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.description}</p>
  </article>)}</div>;
}

export function VisitLink() {
  return <Link className="sc-button sc-button--gold" href="/admissions?intent=visit#enquire">Schedule a campus visit</Link>;
}
