import ObjectStudy from "@/components/world/ObjectStudy";
import Link from "next/link";
import { EditorialList, EditorialPage } from "@/components/layout/EditorialPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/activities", "Activities", "Explore cultural, creative, sporting and science activities described by Sri Chanukya School.");

const activities = [
  { title: "Sports & movement", description: "Encourage participation, practice and teamwork through physical activity and school sports." },
  { title: "Visual arts & expression", description: "Make room for drawing, craft and opportunities to share creative work." },
  { title: "Science & technology", description: "Apply concepts through observation, practical work and introductory coding and robotics." },
  { title: "Language & speaking", description: "Practice expressing ideas clearly through reading, conversation and public speaking." },
  { title: "Culture & celebrations", description: "Take part in school programmes that celebrate community, festivals and cultural traditions." },
];

export default function ActivitiesPage() {
  return <>
    <EditorialPage label="Activities" visual={<ObjectStudy type="life" />} title="Try something" accent="new." intro="Co-curricular activities let children make, move, explore and work together." theme="sage" />
    <section className="site-width section-pad"><h2>Ways to <em>take part.</em></h2><EditorialList items={activities} /><Link className="text-link" href="/events">See school events</Link></section>
  </>;
}
