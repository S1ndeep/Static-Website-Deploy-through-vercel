"use client";

import { useState } from "react";
import { objectInteraction } from "./chapters";

const groups = {
  academics: ["Open book", "Orbital model", "Molecular model"],
  technology: ["Processor", "Robotic arm", "Neural network"],
} as const;

const descriptions = {
  academics: ["An open book is the starting point for the exhibit.", "The armillary and orbits illustrate how objects move around a common centre.", "Bonds connect the atoms in this conceptual molecular model."],
  technology: ["A processor carries out instructions in an electronic system.", "A robotic arm uses joints and a gripper to move objects.", "The network visualizes links between connected nodes."],
} as const;

export default function StudyControls({ station }: { station: keyof typeof groups }) {
  const [selected, setSelected] = useState(0);
  return <><div className="scene-study-controls" role="group" aria-label="Focus a 3D object">
    {groups[station].map((name, index) => <button key={name} type="button" aria-pressed={index === selected} onClick={() => {
      setSelected(index);
      window.dispatchEvent(new CustomEvent(objectInteraction, { detail: { station, index } }));
    }}>{name}</button>)}
  </div><p className="scene-study-note" aria-live="polite">{descriptions[station][selected]}</p></>;
}