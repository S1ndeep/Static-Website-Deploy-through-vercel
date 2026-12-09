"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const Canvas = dynamic(() => import("./StudyCanvas"), { ssr: false });
const models = ["Open book", "Atomic model", "Robotic arm", "Neural network"] as const;

export type StudyType = "learning" | "achievement" | "legacy" | "life";

export default function ObjectStudy({ type }: { type: StudyType }) {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [live, setLive] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!frame.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
    }, { rootMargin: "100px" });
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);
  return <div className="object-study" ref={frame} data-study={type} data-object-live={live ? "true" : "false"}>
    <div className="object-study-visual">
      <div className="object-study-fallback" aria-hidden="true">{type === "achievement" ? "593/600" : type === "legacy" ? "2000" : type === "life" ? "◉" : ["▤", "◎", "⌑", "⌘"][active]}</div>
      {visible && <Canvas type={type} active={active} onReady={setLive} />}
    </div>
    {type === "learning" && <div className="object-study-options" role="group" aria-label="Educational models">
      {models.map((name, index) => <button type="button" key={name} aria-pressed={index === active} onClick={() => setActive(index)}>{name}</button>)}
    </div>}
  </div>;
}