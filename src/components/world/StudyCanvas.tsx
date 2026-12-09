"use client";

import { useEffect, useRef } from "react";
import * as T from "three";
import { disposeModel } from "@/components/campus/campus-model";
import { objectModels, lettering, studentLifeObjects, trophy } from "./world-objects";
import type { StudyType } from "./ObjectStudy";
import { marksEarned, marksPossible, school } from "@/data/horizons";

export default function StudyCanvas({ type, active, onReady }: { type: StudyType; active: number; onReady: (value: boolean) => void }) {
  const host = useRef<HTMLDivElement>(null);
  const control = useRef<(index: number) => void>(null);
  const callback = useRef(onReady);
  useEffect(() => { callback.current = onReady; }, [onReady]);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("webgl2", { antialias: true, failIfMajorPerformanceCaveat: true, powerPreference: "low-power", alpha: true });
    if (!ctx) return;
    let renderer: T.WebGLRenderer;
    try { renderer = new T.WebGLRenderer({ canvas, context: ctx, alpha: true }); } catch { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
    renderer.setClearColor(0x0b1018, 0);
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    element.append(canvas);
    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(39, 1, .1, 80);
    const group = new T.Group();
    scene.add(group, new T.HemisphereLight(0xaacaff, 0x423a59, 2.0));
    const light = new T.DirectionalLight(0xc5dcff, 3.6);
    light.position.set(7, 7, 9);
    const back = new T.DirectionalLight(0xffbb76, 3);
    back.position.set(-4, 5, -5);
    scene.add(light, back);

    const models = type === "achievement" ? [lettering(`${marksEarned}/${marksPossible}`, "gold")] : type === "legacy" ? [lettering(String(school.establishedYear), "gold")] : type === "life" ? [studentLifeObjects()] : objectModels();
    if (type === "achievement") {
      models[0].scale.setScalar(.54);
      const award = trophy();
      award.position.set(5, -3, .2);
      models[0].add(award);
    }
    if (type === "legacy") models[0].scale.setScalar(.69);
    if (type === "life") models[0].scale.setScalar(.73);
    models.forEach(model => group.add(model));
    let current = 0;
    let angle = .23;
    let frame = 0;
    let disposed = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const distance = type === "achievement" || type === "legacy" ? 25 : type === "life" ? 16 : 12;
    function draw() {
      if (disposed) return;
      models.forEach((model, index) => { model.visible = current === index; });
      group.rotation.y = angle;
      renderer.render(scene, camera);
    }
    function update(index: number) {
      current = index;
      if (reduced.matches) { draw(); return; }
      cancelAnimationFrame(frame);
      const from = angle - .64;
      const start = performance.now();
      function step(now: number) {
        const fraction = Math.min((now - start) / 580, 1);
        angle = T.MathUtils.lerp(from, .23, 1 - (1 - fraction) ** 3);
        draw();
        if (fraction < 1) frame = requestAnimationFrame(step);
      }
      frame = requestAnimationFrame(step);
    }
    const size = new ResizeObserver(() => {
      if (!element) return;
      const { clientWidth, clientHeight } = element;
      if (!clientHeight || !clientWidth) return;
      camera.aspect = clientWidth / clientHeight;
      camera.position.set(0, 2.8, distance * Math.max(1, 1.12 / camera.aspect));
      camera.lookAt(0, .45, 0);
      camera.updateProjectionMatrix();
      renderer.setSize(clientWidth, clientHeight, false);
      draw();
      callback.current(true);
    });
    control.current = update;
    size.observe(element);
    function lost(event: Event) { event.preventDefault(); disposed = true; callback.current(false); }
    canvas.addEventListener("webglcontextlost", lost);
    return () => {
      control.current = null;
      disposed = true;
      cancelAnimationFrame(frame);
      size.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
      disposeModel(scene);
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, [type]);
  useEffect(() => { control.current?.(active); }, [active]);
  return <div className="object-study-canvas" ref={host} aria-hidden="true" />;
}