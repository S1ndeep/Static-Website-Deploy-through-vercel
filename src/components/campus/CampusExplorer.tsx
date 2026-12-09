"use client";

import dynamic from "next/dynamic";
import { Box, Camera, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import CampusPhoto from "@/components/ui/CampusPhoto";
import { landmarks, photos } from "@/data/horizons";

const Scene = dynamic(() => import("./CampusScene"), { ssr: false });

export default function CampusExplorer({ auto = false }: { auto?: boolean }) {
  const [active, setActive] = useState(0);
  const [mode, setMode] = useState<"photos" | "3d">("photos");
  const [status, setStatus] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [command, setCommand] = useState({ action: "reset", revision: 0 });
  const stage = useRef<HTMLDivElement>(null);
  const modeButton = useRef<HTMLButtonElement>(null);
  const visited = useRef(false);
  const selected = landmarks[active];

  useEffect(() => {
    if (!auto || !stage.current || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (connection?.saveData || /2g/.test(connection?.effectiveType ?? "") || navigator.hardwareConcurrency < 4) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (!visited.current) setMode("3d");
    }, { rootMargin: "0px 0px -10% 0px" });
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, [auto]);

  function changeMode(next: "photos" | "3d") {
    visited.current = true;
    setStatus("");
    setLoaded(false);
    setMode(next);
  }

  function choose(index: number) {
    setActive(index);
    setCommand(previous => ({ action: "focus", revision: previous.revision + 1 }));
  }

  function move(action: string) {
    setCommand(previous => ({ action, revision: previous.revision + 1 }));
  }

  return <div className="campus-explorer">
    <div ref={stage} className="campus-stage">
      <CampusPhoto photo={mode === "photos" ? (active === 0 ? photos.courtyard : selected.photo) : photos.courtyard} sizes="(max-width: 900px) 100vw, 66vw" />
      {mode === "3d" && <Scene active={active} command={command} onChoose={choose}
        onReady={() => setLoaded(true)}
        onError={() => { changeMode("photos"); setStatus("3D is unavailable on this device. You can still explore every landmark in campus photos."); modeButton.current?.focus(); }} />}
      <div className="campus-mode">
        <button ref={modeButton} type="button" className="sc-button sc-button--ink" onClick={() => changeMode(mode === "photos" ? "3d" : "photos")}>
          {mode === "photos" ? <><Box size={17} aria-hidden /> Launch 3D tour</> : <><X size={17} aria-hidden /> Exit 3D tour</>}
        </button>
        {mode === "3d" && !loaded && <span className="campus-loading" role="status">Loading campus model…</span>}
      </div>
      {loaded && mode === "3d" && <div className="campus-controls" aria-label="Camera controls">
        <button onClick={() => move("left")} aria-label="Rotate left"><ChevronLeft size={18} /></button>
        <button onClick={() => move("right")} aria-label="Rotate right"><ChevronRight size={18} /></button>
        <button onClick={() => move("in")} aria-label="Zoom in">+</button>
        <button onClick={() => move("out")} aria-label="Zoom out">−</button>
        <button onClick={() => move("reset")}>Reset view</button>
      </div>}
    </div>
    <div className="campus-details">
      <p className="eyebrow">{mode === "3d" ? "Campus landmarks" : "Photo tour"}</p>
      <div className="landmark-list" role="group" aria-label="Campus landmarks">
        {landmarks.map((item, index) => <button type="button" key={item.title} aria-pressed={active === index} onClick={() => choose(index)}>
          <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{item.title}
        </button>)}
      </div>
      <div className="landmark-info" aria-live="polite">
        <h3>{selected.title}</h3><p>{selected.description}</p>
        {mode === "3d" && <a href={`/images/chanukya/${selected.photo.id}-1680.webp`} target="_blank" rel="noreferrer"><Camera size={17} aria-hidden /> Open campus photograph <span>(new tab)</span></a>}
      </div>
    </div>
    <p className="campus-note">Approximate 3D reconstruction based on campus photographs. Select a landmark to explore it.</p>
    {status && <p className="campus-note" role="status">{status}</p>}
  </div>;
}
