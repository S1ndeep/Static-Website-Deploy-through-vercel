import Link from "next/link";
import { EditorialPage } from "@/components/layout/EditorialPage";

export default function NotFound() {
  return <>
    <EditorialPage label="Page unavailable" title="Let’s get you" accent="back on track." intro="Try the homepage, explore the campus or get in touch with the school office." />
    <div className="site-width section-pad action-row"><Link className="sc-button sc-button--ink" href="/">Return home</Link><Link className="sc-button sc-button--outline" href="/contact">Contact the school</Link></div>
  </>;
}
