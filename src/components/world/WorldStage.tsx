"use client";

import { createContext, useContext, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { Box, CirclePause, Play, RotateCw } from "lucide-react";
import ChapterArt from "./ChapterArt";
import { chapterImage, chapters } from "./chapters";

const Scene = dynamic(() => import("./WorldScene"), { ssr: false });
const motionPreference = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(update: () => void) {
  const query = matchMedia(motionPreference);
  query.addEventListener("change", update);
  return () => query.removeEventListener("change", update);
}

type Controls = {
  status: "loading" | "live" | "still";
  selected: typeof chapters[number];
  paused: boolean;
  canRetry: boolean;
  alternateView: boolean;
  rotateCampus: () => void;
  toggleMotion: () => void;
  retry: () => void;
};

const ControlsContext = createContext<Controls | null>(null);

export default function WorldStage({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<"loading" | "live" | "still">("loading");
  const prefersStill = useSyncExternalStore(
    subscribeToMotionPreference,
    () => matchMedia(motionPreference).matches,
    () => false,
  );
  const [motionOverride, setMotionOverride] = useState<boolean | null>(null);
  const paused = motionOverride ?? prefersStill;
  const [alternateView, setAlternateView] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [current, setCurrent] = useState(0);
  const [poster, setPoster] = useState(0);
  const [previousPoster, setPreviousPoster] = useState(0);
  const lastPoster = useRef(0);

  useEffect(() => {
    if (status === "live") return;
    const panels = Array.from(document.querySelectorAll<HTMLElement>(".world-panel[data-chapter]"));
    let frame = 0;
    const track = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const anchor = innerHeight * .35;
        const index = panels.findIndex(panel => {
          const box = panel.getBoundingClientRect();
          return box.top <= anchor && box.bottom > anchor;
        });
        if (index >= 0) setCurrent(index);
      });
    };
    track();
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track, { passive: true });
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
      cancelAnimationFrame(frame);
    };
  }, [status]);

  useEffect(() => {
    if (status === "live" || !chapters[current]) return;
    let cancelled = false;
    const portrait = () => window.matchMedia("(max-width: 680px) and (orientation: portrait)").matches;
    const load = () => {
      const image = new Image();
      image.src = chapterImage(chapters[current].art, portrait());
      void image.decode().then(() => {
        if (cancelled) return;
        if (lastPoster.current !== current) {
          setPreviousPoster(lastPoster.current);
          lastPoster.current = current;
          setPoster(current);
        }
        if (status === "still" && chapters[current + 1] && !((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData)) {
          const next = new Image();
          next.fetchPriority = "low";
          next.src = chapterImage(chapters[current + 1].art, portrait());
        }
      }).catch(() => {});
    };
    load();
    return () => { cancelled = true; };
  }, [current, status]);

  const selected = chapters[current] ?? chapters[0];
  const posterArt = poster === 0 && alternateView ? "arrival-rotated" : chapters[poster].art;

  const controls = {
    status, selected, paused, alternateView,
    rotateCampus: () => {
      if (current === 0) {
        setAlternateView(value => !value);
        return;
      }
      setAlternateView(true);
      const opening = document.getElementById(chapters[0].id);
      if (opening) window.scrollTo({ top: opening.getBoundingClientRect().top + window.scrollY, behavior: "instant" });
    },
    canRetry: status === "still" && attempt === 0,
    toggleMotion: () => setMotionOverride(!paused),
    retry: () => { setStatus("loading"); setAttempt(1); },
  };

  return <ControlsContext.Provider value={controls}>
    <div className="world-stage" data-world-status={status} data-chapter-index={current} data-alignment={selected.align}>
      <div className="world-poster" data-poster-art={posterArt}>
        {previousPoster !== poster && <ChapterArt key={chapters[previousPoster].art} art={chapters[previousPoster].art} />}
        <ChapterArt key={posterArt} art={posterArt} className={previousPoster !== poster ? "world-poster-active world-poster-arriving" : "world-poster-active"} priority />
      </div>
      {status !== "still" && <Scene key={attempt} paused={paused} alternateView={alternateView} force={attempt > 0} onChapter={setCurrent} onReady={() => setStatus("live")} onFail={() => setStatus("still")} />}
      <div className="world-scrim" aria-hidden="true" />
      <WorldControls />
    </div>
    {children}
  </ControlsContext.Provider>;
}

export function WorldControls({ mobile = false }: { mobile?: boolean }) {
  const controls = useContext(ControlsContext);
  if (!controls) return null;
  const { status, selected, paused, canRetry, alternateView, rotateCampus, toggleMotion, retry } = controls;

  const live = status === "live";
  const motionPaused = live && paused;
  const motion = (mobile || live) && <button className="world-motion" type="button" disabled={!live} aria-pressed={motionPaused} onClick={toggleMotion}>
    {motionPaused ? <Play size={14} aria-hidden /> : <CirclePause size={14} aria-hidden />}
    {motionPaused ? "Resume motion" : "Pause motion"}
  </button>;

  return <div className={mobile ? "world-stage-controls world-stage-controls--mobile" : "world-stage-controls world-stage-controls--desktop"}>
      {mobile && <>
        {motion}
        <button className="world-motion world-orbit" type="button" onClick={rotateCampus} aria-pressed={alternateView}>
          <RotateCw size={14} aria-hidden /> Rotate campus
        </button>
      </>}
      <select className="world-chapters" aria-label="Jump to a chapter" value={selected.id} onChange={event => {
        const el = document.getElementById(event.target.value);
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: paused ? "instant" : "smooth" });
      }}>
        {chapters.map(chapter => <option key={chapter.id} value={chapter.id}>{chapter.title}</option>)}
      </select>
      {!mobile && motion}
      {canRetry && <button className="world-motion world-retry" type="button" onClick={retry}><Box size={14} aria-hidden /> Try real-time 3D</button>}
      {mobile && !live && <p className="world-control-status" role="status">
        {status === "loading" ? "Preparing live 3D. You can change the campus view now." : "Still preview. Rotate campus switches views. There is no motion to pause."}
      </p>}
  </div>;
}