import Link from "next/link";
import { Fragment } from "react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  italicWord?: string;
}

export default function PageHero({ eyebrow, title, subtitle, breadcrumbs = [], italicWord }: PageHeroProps) {
  const index = italicWord ? title.indexOf(italicWord) : -1;
  const styledTitle = italicWord && index >= 0
    ? <>{title.slice(0, index)}<em>{italicWord}</em>{title.slice(index + italicWord.length)}</>
    : title;

  return <section className="page-intro">
    <div className="site-width page-intro-copy">
      <nav aria-label="Breadcrumb" className="policy-breadcrumb">
        <Link href="/">Home</Link>
        {breadcrumbs.map(crumb => <Fragment key={crumb.label}><span aria-hidden="true"> / </span>{crumb.href ? <Link href={crumb.href}>{crumb.label}</Link> : <span aria-current="page">{crumb.label}</span>}</Fragment>)}
      </nav>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1>{styledTitle}</h1>
      {subtitle && <p>{subtitle}</p>}
    </div>
  </section>;
}
