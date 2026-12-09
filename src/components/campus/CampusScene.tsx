"use client";

import { useEffect, useRef } from "react";
import * as T from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { worldLighting } from "@/components/world/world-environment";
import { landmarks } from "@/data/horizons";
import { disposeModel, makeCampus } from "./campus-model";

const overview = new T.Vector3(-41, 30, 47);
const center = new T.Vector3(0, 2, 1);

type Props = {
  active: number;
  command: { action: string; revision: number };
  onChoose: (index: number) => void;
  onReady: () => void;
  onError: () => void;
};

export default function CampusScene(props: Props) {
  const host = useRef<HTMLDivElement>(null);
  const markers = useRef<(HTMLButtonElement | null)[]>([]);
  const callbacks = useRef({ ready: props.onReady, error: props.onError });
  const controller = useRef<(action: string, active: number) => void>(null);
  useEffect(() => { callbacks.current = { ready: props.onReady, error: props.onError }; }, [props.onReady, props.onError]);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const canvas = document.createElement("canvas");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(pointer: fine)");
    let renderer: T.WebGLRenderer;
    let detail: "high" | "standard" | "low";
    try {
      const context = canvas.getContext("webgl2", { powerPreference: "low-power", antialias: true, failIfMajorPerformanceCaveat: true });
      if (!context) throw new Error("WebGL2 unavailable");
      const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
      const maxTexture = context.getParameter(context.MAX_TEXTURE_SIZE) as number;
      detail = fine.matches && navigator.hardwareConcurrency >= 6 && maxTexture >= 8192 && memory >= 4 ? "high"
        : maxTexture >= 4096 && memory >= 3 ? "standard" : "low";
      renderer = new T.WebGLRenderer({ canvas, context });
    } catch {
      callbacks.current.error();
      return;
    }
    const scene = new T.Scene();
    scene.background = new T.Color(0x0a111b);
    scene.fog = new T.Fog(0x0a111b, 102, 200);
    const camera = new T.PerspectiveCamera(41, 1, .18, 230);
    let ratio = Math.min(window.devicePixelRatio || 1, detail === "high" ? 1.65 : detail === "standard" ? 1.15 : .85);
    renderer.setPixelRatio(ratio);
    renderer.shadowMap.enabled = detail !== "low";
    renderer.shadowMap.type = T.PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.17;
    canvas.setAttribute("aria-hidden", "true");
    element.prepend(canvas);

    const releaseLighting = worldLighting(scene, renderer, detail === "high");
    const sun = new T.DirectionalLight(0xf2c69c, .6);
    sun.position.set(-38, 50, 34);
    sun.castShadow = renderer.shadowMap.enabled;
    sun.shadow.camera.left = sun.shadow.camera.bottom = -42;
    sun.shadow.camera.right = sun.shadow.camera.top = 42;
    sun.shadow.camera.far = 140;
    sun.shadow.mapSize.setScalar(detail === "high" ? 2048 : 1024);
    sun.shadow.bias = -.00022;
    sun.shadow.normalBias = .065;
    scene.add(sun);
    const { model, gates } = makeCampus(detail, true);
    scene.add(model);
    const backdrop = new T.Mesh(new T.PlaneGeometry(300, 300), new T.MeshStandardMaterial({ color: 0x1b2431, roughness: .78, metalness: .24 }));
    backdrop.rotation.x = -Math.PI / 2;
    backdrop.position.y = -1.28;
    backdrop.receiveShadow = true;
    scene.add(backdrop);

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = false;
    controls.enablePan = false;
    controls.minDistance = 5;
    controls.maxDistance = 115;
    controls.maxPolarAngle = Math.PI / 2;
    controls.zoomSpeed = .75;
    controls.rotateSpeed = .72;
    // Browser scrolling remains native. Touch rotation is available horizontally, and buttons also work on touch.
    canvas.style.touchAction = "pan-y";
    const target = center.clone();
    const position = overview.clone();
    camera.position.copy(position);
    controls.target.copy(target);
    const delta = new T.Vector3();
    const point = new T.Vector3();
    const spherical = new T.Spherical();
    let frame = 0;
    let visible = true;
    let transitioning = false;
    let gateGoal = 0;
    let slowFrames = 0;
    let previousFrame = 0;
    let entered = false;
    let focusedLandmark: number | null = null;
    let ready = false;

    function paint(now: number) {
      frame = 0;
      if (!visible || document.hidden) return;
      const elapsed = previousFrame ? Math.min(now - previousFrame, 110) : 16.7;
      const progress = reduced.matches ? 1 : 1 - Math.exp(-elapsed / 140);
      if (transitioning) {
        camera.position.lerp(position, progress);
        controls.target.lerp(target, progress);
        transitioning = camera.position.distanceToSquared(position) + controls.target.distanceToSquared(target) > .025;
        if (!transitioning) {
          camera.position.copy(position);
          controls.target.copy(target);
          if (entered) {
            entered = false;
            position.set(2, 4.9, 13.8);
            target.set(-6, 4.4, -6);
            transitioning = true;
          }
        }
      }
      const gateMoving = Math.abs(gates[0].rotation.y - gateGoal) > .008;
      if (gateMoving) {
        gates[0].rotation.y = T.MathUtils.lerp(gates[0].rotation.y, gateGoal, progress);
        gates[1].rotation.y = -gates[0].rotation.y;
        renderer.shadowMap.needsUpdate = renderer.shadowMap.enabled;
      }
      controls.update();
      camera.updateMatrixWorld();
      landmarks.forEach((item, index) => {
        const marker = markers.current[index];
        if (!marker) return;
        point.fromArray(item.point).project(camera);
        const visiblePoint = (focusedLandmark === null || index === focusedLandmark) && point.z < 1 && point.z > -1 && Math.abs(point.x) < .96 && Math.abs(point.y) < .9;
        marker.hidden = !visiblePoint;
        if (visiblePoint) {
          marker.style.left = `${(point.x / 2 + .5) * 100}%`;
          marker.style.top = `${(.5 - point.y / 2) * 100}%`;
        }
      });
      renderer.render(scene, camera);
      if (!ready) { ready = true; callbacks.current.ready(); }
      if (previousFrame && now - previousFrame > 33 && now - previousFrame < 125) slowFrames++;
      if (slowFrames > 10 && ratio > .8) {
        ratio = Math.max(.8, ratio - .22);
        renderer.setPixelRatio(ratio);
        slowFrames = 0;
      }
      if (transitioning || gateMoving) {
        previousFrame = now;
        requestPaint();
      } else previousFrame = 0;
    }

    function requestPaint() {
      if (!frame && visible && !document.hidden) frame = requestAnimationFrame(paint);
    }

    function resize() {
      if (!element) return;
      const { clientWidth: width, clientHeight: height } = element;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.fov = camera.aspect < 1.14 ? 54 : 41;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      requestPaint();
    }

    function stopTravel() { transitioning = false; entered = false; }
    controls.addEventListener("change", requestPaint);
    controls.addEventListener("start", stopTravel);
    const sizing = new ResizeObserver(resize);
    sizing.observe(element);
    const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; requestPaint(); });
    visibility.observe(element);
    document.addEventListener("visibilitychange", requestPaint);
    function lost(event: Event) { event.preventDefault(); callbacks.current.error(); }
    canvas.addEventListener("webglcontextlost", lost);
    renderer.shadowMap.needsUpdate = renderer.shadowMap.enabled;
    resize();
    controller.current = (action, active) => {
      entered = false;
      if (action === "focus") {
        focusedLandmark = active;
        const item = landmarks[active];
        position.fromArray(item.view);
        target.fromArray(item.point);
        gateGoal = active === 1 ? 1.19 : 0;
        entered = active === 1 && !reduced.matches;
      } else if (action === "reset") {
        focusedLandmark = null;
        position.copy(overview);
        target.copy(center);
        gateGoal = 0;
      } else {
        target.copy(controls.target);
        delta.subVectors(camera.position, controls.target);
        spherical.setFromVector3(delta);
        if (action === "left" || action === "right") spherical.theta += action === "left" ? -.34 : .34;
        else spherical.radius = T.MathUtils.clamp(spherical.radius * (action === "in" ? .79 : 1.26), controls.minDistance, controls.maxDistance);
        position.setFromSpherical(spherical).add(target);
      }
      transitioning = true;
      requestPaint();
    };

    return () => {
      controller.current = null;
      cancelAnimationFrame(frame);
      sizing.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", requestPaint);
      canvas.removeEventListener("webglcontextlost", lost);
      controls.dispose();
      disposeModel(model);
      releaseLighting();
      backdrop.geometry.dispose();
      backdrop.material.dispose();
      sun.shadow.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, []);

  useEffect(() => {
    if (props.command.revision) controller.current?.(props.command.action, props.active);
  }, [props.active, props.command]);

  return <div className="campus-canvas" ref={host}>
    {landmarks.map((item, index) => <button className="campus-marker" key={item.title} ref={node => { markers.current[index] = node; }}
      hidden aria-label={item.title} aria-pressed={props.active === index} onClick={() => props.onChoose(index)}>{index + 1}</button>)}
  </div>;
}
