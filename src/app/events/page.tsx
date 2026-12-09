import Link from "next/link";
import { EditorialList, EditorialPage } from "@/components/layout/EditorialPage";
import { school } from "@/data/horizons";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/events", "School events", "Learn about recurring celebrations, exhibitions and sporting events at Sri Chanukya School and contact the office for dates.");

const descriptions = [
  "A school gathering for performances and student achievements.",
  "An opportunity to share science projects, ideas and models.",
  "A day for participation and teamwork through school sports.",
  "School programmes marking cultural festivals and national occasions.",
];

export default function EventsPage() {
  return <>
    <EditorialPage art="life" label="Events" title="Days we share" accent="together." intro="Find out about recurring school events. Contact the school for current dates and arrangements." />
    <section className="site-width section-pad"><h2>School <em>occasions.</em></h2>
      <EditorialList items={school.events.map((event, index) => ({ title: event.title, description: descriptions[index] }))} />
      <Link className="text-link" href="/contact">Ask the office about dates</Link>
    </section>
  </>;
}
