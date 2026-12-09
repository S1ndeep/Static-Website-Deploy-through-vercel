import ChapterArt from "@/components/world/ChapterArt";
import ObjectStudy from "@/components/world/ObjectStudy";
import { EditorialList, EditorialPage } from "@/components/layout/EditorialPage";
import { AdmissionsBand, ProgrammeList } from "@/components/sections/HorizonsSections";
import LearningStages from "@/components/ui/LearningStages";
import { learningStages, school } from "@/data/horizons";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/academics", "Academics", "Explore the learning stages and academic programmes at Sri Chanukya School, from early learning through AP SSC Class 10.");

export default function AcademicsPage() {
  return <>
    <EditorialPage label="Academics" visual={<ObjectStudy type="learning" />} title="From curiosity" accent="to confidence." intro={`${school.medium} education from playschool to Class 10, with a progression from playful discovery to Andhra Pradesh SSC examination preparation.`} theme="sage" />
    <section className="site-width section-pad"><p className="eyebrow">Explore by stage</p><h2>Find the right <em>starting point.</em></h2><LearningStages /></section>
    <section id="future-programmes" className="heritage-band"><div className="site-width section-pad feature-split"><div className="feature-copy"><p className="eyebrow">Academic programmes</p><h2>Learn through <em>questions.</em></h2><p>See how the school introduces future skills alongside the state board curriculum.</p><ProgrammeList /></div><div className="academic-exhibit"><ChapterArt art="academics" /></div></div></section>
    <section className="site-width section-pad"><p className="eyebrow">Curriculum at a glance</p><h2>The school <em>years.</em></h2><EditorialList items={learningStages.map(stage => ({ title: stage.grades, description: stage.description }))} /></section>
    <AdmissionsBand />
  </>;
}
