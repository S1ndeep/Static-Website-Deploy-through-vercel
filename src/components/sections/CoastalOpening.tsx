"use client";

import { Film } from "lucide-react";
import { useEffect, useState } from "react";

export default function CoastalOpening() {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setPlaying(false), 5200);
    return () => window.clearTimeout(timer);
  }, [playing]);

  return <>
    {playing && <div className="coastal-opening-image" aria-hidden="true" />}
    <div className="coastal-opening-control">
      <button type="button" onClick={() => setPlaying(!playing)} aria-pressed={playing}>
        <Film size={16} aria-hidden /> {playing ? "Return to campus" : "View coastal opening"}
      </button>
      {playing && <span>Coastal illustration</span>}
    </div>
  </>;
}
