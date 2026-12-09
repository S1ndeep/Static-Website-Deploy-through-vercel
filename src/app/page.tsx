import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import ChapterArt from "@/components/world/ChapterArt";
import StudyControls from "@/components/world/StudyControls";
import { chapterImage, chapters, openingChapter } from "@/components/world/chapters";
import WorldStage, { WorldControls } from "@/components/world/WorldStage";
import LearningStages from "@/components/ui/LearningStages";
import { callSchool, leaders, marksEarned, marksPossible, result, school, whatsapp } from "@/data/horizons";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/", "The Future Begins Here", "An immersive journey into Sri Chanukya School, established in 2000 in Pinnintipeta, with learning from playschool through Class 10.");

export default function HomePage() {
  return <>
    <link rel="preload" as="image" href={chapterImage(openingChapter.art, true)} media="(max-width: 680px) and (orientation: portrait)" fetchPriority="high" />
    <link rel="preload" as="image" href={chapterImage(openingChapter.art)} media="(min-width: 681px), (orientation: landscape)" fetchPriority="high" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context": "https://schema.org", "@type": "School", name: school.name, foundingDate: String(school.establishedYear),
      url: school.domain, logo: new URL("/logo-mark.svg", school.domain).href, telephone: school.contact.phone, email: school.contact.email,
      address: { "@type": "PostalAddress", streetAddress: "Near APGVB Bank", addressLocality: school.location, addressRegion: "Andhra Pradesh", postalCode: "532430", addressCountry: "IN" },
    }).replace(/</g, "\\u003c") }} />

    <div className="world-story">
      <WorldStage>
      <div className="world-panels">
        <section data-chapter id="horizon" className="world-panel world-hero" aria-labelledby="home-title">
          <noscript><ChapterArt className="world-noscript-art" art={openingChapter.art} /></noscript>
          <div className="world-frame site-width">
            <div className="world-copy">
              <p className="world-kicker">PINNINTIPETA, ANDHRA PRADESH <span /> EST. {school.establishedYear}</p>
              <h1 id="home-title">THE FUTURE<br /><span>BEGINS HERE.</span></h1>
              <p className="world-intro">From first questions to bold ambitions. Discover Sri Chanukya School, from playschool to Class 10.</p>
              <div className="action-row">
                <Link className="sc-button sc-button--gold" href="/admissions">Admissions <ArrowUpRight size={16} aria-hidden /></Link>
                <a className="world-inline" href="#explore">Discover the campus <ArrowDown size={15} aria-hidden /></a>
              </div>
              <WorldControls mobile />
            </div>
            <div className="world-hero-foot">
              <a className="world-scroll" href="#explore"><span><ArrowDown size={17} aria-hidden /></span> Scroll to explore</a>
              <p>Conceptual campus <span /> Coastal Andhra Pradesh</p>
            </div>
          </div>
        </section>
        <section data-chapter id="explore" className="world-panel world-panel--right campus-discovery">
          <noscript><ChapterArt className="world-noscript-art" art={chapters.find(chapter => chapter.id === "explore")!.art} /></noscript>
          <div className="world-frame site-width"><div className="world-copy">
            <p className="world-kicker">THE CAMPUS</p><h2>Familiar roots.<br />New perspectives.</h2>
            <p className="world-intro">Blue corridors, coral bands, palms and a wide courtyard. The world you see takes its shape from our real campus in Pinnintipeta.</p>
            <Link className="text-link" href="/campus">Explore campus landmarks</Link>
          </div></div>
        </section>
        <section data-chapter id="blue-gates" className="world-panel world-panel--right gate-passage">
          <noscript><ChapterArt className="world-noscript-art" art={chapters.find(chapter => chapter.id === "blue-gates")!.art} /></noscript>
          <div className="world-frame site-width"><div className="world-copy">
            <p className="world-kicker">AT THE ENTRANCE</p><h2>Through the<br />blue gates.</h2>
            <p className="world-intro">The curved blue gate and white pillars mark a familiar arrival. Continue into the courtyard where the school day begins.</p>
            <Link className="text-link" href="/admissions?intent=visit#enquire">Arrange a visit</Link>
          </div></div>
        </section>
        <section data-chapter id="legacy" className="world-panel legacy-chapter">
          <noscript><ChapterArt className="world-noscript-art" art={chapters.find(chapter => chapter.id === "legacy")!.art} /></noscript>
          <div className="world-frame site-width"><div className="world-copy">
            <p className="world-kicker">SINCE {school.establishedYear}</p><h2>A legacy<br />of learning.</h2>
            <p className="world-intro">Founded by {leaders[0].name} and {leaders[1].name}, Sri Chanukya School has served families in Pinnintipeta since {school.establishedYear}.</p>
            <div className="world-dates"><span><strong>2000</strong> School founded</span><span><strong>2026</strong> AP SSC result</span></div><Link className="text-link" href="/about">Our history and leadership</Link>
          </div></div>
        </section>
        <section data-chapter id="learning" className="world-panel learning-chapter">
          <noscript><ChapterArt className="world-noscript-art" art={chapters.find(chapter => chapter.id === "learning")!.art} /></noscript>
          <div className="world-frame site-width"><div className="world-copy">
            <p className="world-kicker">FUTURE-READY LEARNING</p><h2>Follow the<br />next question.</h2>
            <p className="world-intro">Mathematics and science build the foundations for exploring coding, robotics, AI and the concepts behind IIT-JEE and NEET preparation.</p>
            <StudyControls station="academics" /><Link className="text-link" href="/academics#future-programmes">Explore academic programmes</Link>
          </div></div>
        </section>
        <section data-chapter id="technology" className="world-panel world-panel--right technology-chapter">
          <noscript><ChapterArt className="world-noscript-art" art={chapters.find(chapter => chapter.id === "technology")!.art} /></noscript>
          <div className="world-frame site-width"><div className="world-copy">
            <p className="world-kicker">AI, CODING AND ROBOTICS</p><h2>Ideas take<br />shape.</h2>
            <p className="world-intro">Explore the ideas behind processors, networks and robotics through a conceptual 3D exhibit.</p>
            <StudyControls station="technology" />
            <Link className="text-link" href="/academics#future-programmes">See the school’s programmes</Link>
          </div></div>
        </section>
        <section data-chapter id="school-years" className="world-panel world-panel--right world-stages">
          <noscript><ChapterArt className="world-noscript-art" art={chapters.find(chapter => chapter.id === "school-years")!.art} /></noscript>
          <div className="world-frame site-width"><div className="world-copy">
            <p className="world-kicker">THE LEARNING JOURNEY</p><h2>From curiosity<br />to confidence.</h2>
            <LearningStages />
            <Link className="text-link" href="/academics">Explore the curriculum</Link>
          </div></div>
        </section>
        <section data-chapter id="achievement" className="world-panel honours-chapter">
          <noscript><ChapterArt className="world-noscript-art" art={chapters.find(chapter => chapter.id === "achievement")!.art} /></noscript>
          <div className="world-frame site-width"><div className="world-copy">
            <p className="world-kicker">2026 AP SSC EXAMINATIONS</p><h2>Every mark<br />earned.</h2>
            <p className="world-intro"><strong>{marksEarned}/{marksPossible}</strong> · {result.studentName}, as reported by the school.</p>
            <Link className="text-link" href="/achievements">View the achievement archive</Link>
          </div></div>
        </section>
        <section data-chapter id="student-life" className="world-panel world-panel--right life-chapter">
          <noscript><ChapterArt className="world-noscript-art" art={chapters.find(chapter => chapter.id === "student-life")!.art} /></noscript>
          <div className="world-frame site-width"><div className="world-copy">
            <p className="world-kicker">LIFE AT SRI CHANUKYA</p><h2>Room to<br />grow together.</h2>
            <p className="world-intro">Through sport, art and school events, students can try something new, work together and find what they enjoy.</p>
            <div className="action-row"><Link className="text-link" href="/student-life">Student life</Link><Link className="text-link" href="/events">School events</Link></div>
          </div></div>
        </section>
        <section data-chapter id="school-leadership" className="world-panel world-panel--right leadership-chapter">
          <noscript><ChapterArt className="world-noscript-art" art={chapters.find(chapter => chapter.id === "school-leadership")!.art} /></noscript>
          <div className="world-frame site-width"><div className="world-copy">
            <p className="world-kicker">SCHOOL LEADERSHIP</p><h2>The people<br />behind the school.</h2>
            <div className="world-leaders">{leaders.map(person => <div key={person.name}><p>{person.name}</p><span>{person.role}</span></div>)}</div>
            <Link className="text-link" href="/about#leadership">Meet our leadership</Link>
          </div></div>
        </section>
        <section data-chapter id="transport-journey" className="world-panel transport-chapter">
          <noscript><ChapterArt className="world-noscript-art" art={chapters.find(chapter => chapter.id === "transport-journey")!.art} /></noscript>
          <div className="world-frame site-width"><div className="world-copy">
            <p className="world-kicker">SCHOOL TRANSPORT</p><h2>The road<br />to school.</h2>
            <p className="world-intro">Speak to the school office about bus and van availability for your locality and the nearest pickup point.</p>
            <Link className="text-link" href="/contact#transport">Ask about transport</Link>
          </div></div>
        </section>
        <section data-chapter id="next-horizon" className="world-panel closing-chapter">
          <noscript><ChapterArt className="world-noscript-art" art={chapters.find(chapter => chapter.id === "next-horizon")!.art} /></noscript>
          <div className="world-frame site-width"><div className="world-copy">
            <p className="world-kicker">THE NEXT HORIZON</p><h2>Begin your<br />child’s journey.</h2>
            <p className="world-intro">Visit the campus, talk to the school and find the right starting point for your family.</p>
            <div className="action-row"><Link className="sc-button sc-button--gold" href="/admissions#enquire">Apply for admission <ArrowUpRight size={16} aria-hidden /></Link><Link className="sc-button sc-button--light" href="/admissions?intent=visit#enquire">Schedule a visit</Link></div>
            <div className="action-row world-contact"><a className="text-link" href={whatsapp("Hello, I would like to ask about admissions.")}>WhatsApp enquiry</a><a className="text-link" href={callSchool}>Call school</a><Link className="text-link" href="/contact#transport">Transport</Link></div>
          </div></div>
        </section>
      </div>
      </WorldStage>
    </div>
  </>;
}