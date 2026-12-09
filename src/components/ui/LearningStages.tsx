"use client";

import { useId, useState } from "react";
import { learningStages } from "@/data/horizons";

export default function LearningStages() {
  const [active, setActive] = useState(0);
  const id = useId();
  const stage = learningStages[active];

  return <div className="learning-stages">
    <div className="stage-tabs" role="group" aria-label="Learning stages">
      {learningStages.map((item, index) => <button key={item.title} type="button" aria-pressed={index === active} aria-controls={id} onClick={() => setActive(index)}>{item.title}</button>)}
    </div>
    <div className="stage-panel" id={id} aria-live="polite">
      <div><p className="eyebrow">{stage.grades}</p><h3>{stage.title}</h3></div><p>{stage.description}</p>
    </div>
  </div>;
}
