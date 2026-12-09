"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { school } from "@/data/horizons";

const groups = [
  { label: "Our School", items: [{ label: "About us", href: "/about" }, { label: "Contact", href: "/contact" }] },
  { label: "Academics", items: [{ label: "Academics", href: "/academics" }] },
  { label: "Campus Life", items: [{ label: "Campus tour", href: "/campus" }, { label: "Student life", href: "/student-life" }, { label: "Activities", href: "/activities" }, { label: "Events", href: "/events" }] },
  { label: "Achievements", items: [{ label: "Achievements", href: "/achievements" }] },
];

export default function PublicHeader() {
  const path = usePathname();
  const [menuAt, setMenuAt] = useState<string | null>(null);
  const menu = menuAt === path;
  const [group, setGroup] = useState("");
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) {
        setGroup("");
        setMenuAt(null);
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);

  const close = () => { setGroup(""); setMenuAt(null); };

  return <header className="public-header" ref={header} onKeyDown={event => {
    if (event.key !== "Escape") return;
    if (group) { setGroup(""); lastTrigger.current?.focus(); }
    else if (menu) { setMenuAt(null); menuButton.current?.focus(); }
  }}>
    <div className="site-width header-inner">
      <Link href="/" className="public-brand" onClick={close}>
        <Image src="/logo-mark.svg" alt="" width={46} height={46} />
        <span>{school.name}<small>Pinnintipeta · Est. {school.establishedYear}</small></span>
      </Link>
      <nav aria-label="Primary" id="primary-nav" className={menu ? "primary-nav is-open" : "primary-nav"}>
        {groups.map(({ label, items }, index) => items.length === 1
          ? <Link key={label} onClick={close} aria-current={path === items[0].href ? "page" : undefined} href={items[0].href}>{label}</Link>
          : <div className="nav-group" key={label} data-section-current={items.some(item => item.href === path) || undefined}>
              <button type="button" aria-expanded={group === label} aria-controls={`nav-group-${index}`} onClick={event => { lastTrigger.current = event.currentTarget; setGroup(group === label ? "" : label); }}>{label}<ChevronDown size={14} aria-hidden /></button>
              <div className="nav-dropdown" id={`nav-group-${index}`} hidden={group !== label}>
                {items.map(item => <Link key={item.href} href={item.href} onClick={close} aria-current={path === item.href ? "page" : undefined}>{item.label}</Link>)}
              </div>
            </div>)}
      </nav>
      <Link href="/admissions" className="sc-button sc-button--gold header-admissions" aria-current={path === "/admissions" ? "page" : undefined} onClick={close}>Admissions</Link>
      <button ref={menuButton} className="menu-button" type="button" aria-controls="primary-nav" aria-expanded={menu} aria-label={menu ? "Close menu" : "Open menu"} onClick={() => menu ? close() : setMenuAt(path)}>{menu ? <X /> : <Menu />}</button>
    </div>
  </header>;
}
