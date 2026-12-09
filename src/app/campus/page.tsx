import CampusExplorer from "@/components/campus/CampusExplorer";
import { EditorialPage, VisitLink } from "@/components/layout/EditorialPage";
import CampusPhoto from "@/components/ui/CampusPhoto";
import { photos, transportCoverage } from "@/data/horizons";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/campus", "Campus & virtual tour", "Walk through the blue gates at Sri Chanukya School and explore the Pinnintipeta campus in photographs and an interactive 3D model.");

export default function CampusPage() {
  return <>
    <EditorialPage label="Our campus" title="Through the" accent="blue gates." intro="Explore the courtyard and familiar landmarks of Sri Chanukya School, from the three-level academic block to the open grounds." photo={photos.entrance} theme="ocean" />
    <section className="site-width section-pad" id="campus-model"><p className="eyebrow">Virtual campus tour</p><h2>Find your <em>way around.</em></h2><CampusExplorer auto /></section>
    <section className="heritage-band"><div className="site-width section-pad feature-split">
      <figure className="feature-photo"><CampusPhoto photo={photos.building} /><figcaption>Academic block and mural wing</figcaption></figure>
      <div className="feature-copy"><p className="eyebrow">Visit Pinnintipeta</p><h2>See the school <em>in person.</em></h2><p>Walk the grounds, meet the school team and ask about the right learning stage for your child.</p><p>{transportCoverage}</p><VisitLink /></div>
    </div></section>
  </>;
}
