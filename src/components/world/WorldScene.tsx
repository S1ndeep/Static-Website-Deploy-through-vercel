"use client";

import { useEffect, useRef } from "react";
import * as T from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { disposeModel, makeCampus, type Detail } from "@/components/campus/campus-model";
import { islandBase, makeAtmosphere, makeParticles } from "./world-environment";
import { chapters, objectInteraction, type SceneArt } from "./chapters";
import { makeExhibit, type Exhibit } from "./stage-sets";
import { scenePalettes } from "./atmosphere-shaders";

type Point = [number, number, number];
type Pose = { eye: Point; target: Point; side: number; lower: number };
const shot = (eye: Point, target: Point, side = 0, lower = .08): Pose => ({ eye, target, side, lower });
const views: Record<SceneArt, [Pose, Pose]> = {
  arrival: [shot([53, 24, 89], [-2, 3.4, 1], -.171), shot([44, 25, 104], [0, 3.1, 0], 0, .208)],
  campus: [shot([-41, 20, 63], [-4, 3.8, -1], .166), shot([-29, 20, 88], [-2, 3.8, -1], 0, .31)],
  gate: [shot([3.25, 4.3, 35], [-2, 4.1, -8], .112), shot([3.1, 6.4, 46], [-1.4, 4.7, -7], 0, .29)],
  legacy: [shot([4, 3.3, 25], [0, .6, 0], -.215), shot([1, 3.6, 30], [0, .4, 0], 0, .30)],
  academics: [shot([7, 4.5, 24], [0, .7, 0], -.225), shot([3.7, 4.6, 27], [.1, .7, 0], 0, .30)],
  technology: [shot([-9.5, 6.3, 22], [0, 1.0, 0], .245), shot([-6.4, 6.8, 26], [0, .8, 0], 0, .30)],
  stages: [shot([-7, 5.1, 24], [0, 1.15, 0], .245), shot([-4, 4.8, 29], [0, .8, 0], 0, .32)],
  achievement: [shot([-3.6, 1.6, 29], [0, .7, 0], -.21), shot([.6, 3.5, 46], [0, .4, 0], 0, .28)],
  life: [shot([6.5, 8, 19.5], [0, 0, .0], .23), shot([5.1, 7.8, 24], [0, 0, .0], 0, .28)],
  leadership: [shot([4.2, 3, 19], [0, .25, 0], .23), shot([-.5, 4, 24], [0, .3, 0], 0, .30)],
  transport: [shot([6.8, 1.65, 19.4], [.1, -1.25, 0], -.124), shot([6.4, 3.0, 21.5], [0, -1.5, 0], 0, .30)],
  visit: [shot([25, 18, 84], [0, 4, -3], -.185), shot([28, 22, 111], [0, 3, -1], 0, .32)],
};
const courtyard = shot([2.9, 4.9, 12.6], [-8, 4.4, -12], .095);
const courtyardPortrait = shot([3.1, 5.8, 15], [-4, 4, -11], 0, .25);
const ease = (value: number) => value * value * (3 - 2 * value);
const { clamp, lerp } = T.MathUtils;
const tones = Object.fromEntries(Object.entries(scenePalettes).map(([key, colors]) => [key, colors.map(color => new T.Color(color))])) as Record<SceneArt, T.Color[]>;

type Props = { paused: boolean; alternateView: boolean; force: boolean; onReady: () => void; onFail: () => void; onChapter: (index: number) => void };

export default function WorldScene(props: Props) {
  const host = useRef<HTMLDivElement>(null);
  const state = useRef(props);
  const wake = useRef<() => void>(null);
  useEffect(() => { state.current = props; wake.current?.(); }, [props]);

  useEffect(() => {
    const element = host.current;
    const story = element?.closest<HTMLElement>(".world-story");
    if (!element || !story) return;
    const panels = Array.from(story.querySelectorAll<HTMLElement>("[data-chapter]"));
    if (panels.length !== chapters.length) { state.current.onFail(); return; }
    const canvas = document.createElement("canvas");
    const pointer = matchMedia("(pointer: fine)");
    const portable = matchMedia("(any-pointer: coarse), (max-width: 680px)").matches;
    const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    let renderer: T.WebGLRenderer;
    let detail: Detail;
    let software = false;
    let relaxedContext = false;
    try {
      if (!state.current.force && device.connection?.saveData) throw new Error("Data saver");
      const options: WebGLContextAttributes = {
        antialias: true,
        powerPreference: portable ? "default" : "low-power",
        failIfMajorPerformanceCaveat: !state.current.force,
      };
      let context = canvas.getContext("webgl2", options);
      if (!context && portable && options.failIfMajorPerformanceCaveat) {
        context = canvas.getContext("webgl2", { ...options, antialias: false, failIfMajorPerformanceCaveat: false });
        relaxedContext = !!context;
      }
      if (!context) throw new Error("WebGL2 unavailable");
      const textureLimit = Number(context.getParameter(context.MAX_TEXTURE_SIZE));
      const memory = device.deviceMemory ?? 4;
      const debug = context.getExtension("WEBGL_debug_renderer_info");
      software = !!debug && /swiftshader|llvmpipe|software|basic render/i.test(String(context.getParameter(debug.UNMASKED_RENDERER_WEBGL)));
      detail = !portable && !software && pointer.matches && textureLimit >= 8192 && device.hardwareConcurrency >= 6 && memory >= 4
        ? "high" : !relaxedContext && textureLimit >= 4096 && memory >= 3 ? "standard" : "low";
      renderer = new T.WebGLRenderer({ canvas, context });
    } catch {
      state.current.onFail();
      return;
    }

    renderer.outputColorSpace = T.SRGBColorSpace;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.shadowMap.enabled = detail === "high";
    renderer.shadowMap.type = T.PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;
    canvas.setAttribute("aria-hidden", "true");
    canvas.dataset.liveScene = "true";
    element.prepend(canvas);

    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(40, 1, .15, 640);
    const { sky, skyMaterial, water, waterMaterial, disposeReflection } = makeAtmosphere(detail === "high");
    if (software || portable) waterMaterial.uniforms.detail.value = 0;
    scene.add(sky, water);
    const airborne = makeParticles(detail === "high" ? 180 : detail === "standard" ? 80 : 32);
    scene.add(airborne);
    const ambient = new T.HemisphereLight(0xcbdefb, 0x918381, 1.91);
    const key = new T.DirectionalLight(0xc7e0ff, 2.62);
    key.position.set(-19, 23, 19);
    const rim = new T.DirectionalLight(0xffcd98, 2);
    rim.position.set(16, 15, -21);
    const fill = new T.DirectionalLight(0xd1e7ff, .78);
    fill.position.set(25, 15, 15);
    key.castShadow = renderer.shadowMap.enabled;
    key.shadow.mapSize.setScalar(1024);
    key.shadow.camera.left = key.shadow.camera.bottom = -41;
    key.shadow.camera.right = key.shadow.camera.top = 41;
    key.shadow.camera.far = 130;
    key.shadow.normalBias = .042;
    key.shadow.bias = -.00009;
    scene.add(ambient, key, rim, fill);
    let environmentMap: T.WebGLRenderTarget | undefined;
    const bake = detail === "high" ? window.setTimeout(() => {
      if (failed) return;
      const room = new RoomEnvironment();
      const pmrem = new T.PMREMGenerator(renderer);
      environmentMap = pmrem.fromScene(room, .13);
      scene.environment = environmentMap.texture;
      scene.environmentIntensity = .34;
      room.dispose();
      pmrem.dispose();
      requestFrame();
    }, 950) : 0;

    let campus: ReturnType<typeof makeCampus> | undefined;
    let campusRoom: T.Group | undefined;
    function prepareCampus() {
      if (campusRoom) return campusRoom;
      campus = makeCampus(detail, true);
      campusRoom = new T.Group();
      campusRoom.add(islandBase(), campus.model);
      scene.add(campusRoom);
      return campusRoom;
    }

    let exhibit: Exhibit | undefined;
    let activeArt: SceneArt | undefined;
    const curtain = element.querySelector<HTMLElement>(".world-cut");
    const stage = element.parentElement;
    const left = new T.Vector3(), up = new T.Vector3(), shifted = new T.Vector3();
    const eye = new T.Vector3(), eyeEnd = new T.Vector3(), aim = new T.Vector3(), aimEnd = new T.Vector3();
    const orbitAxis = new T.Vector3(0, 1, 0);
    const orbitArm = new T.Vector3();
    const accent = new T.Color();
    const keyColor = new T.Color(0xc7e0ff);
    const warmColor = new T.Color(0xffe1ba);
    const focus = { academics: 0, technology: 0 };
    let stops: number[] = [], start = 0, desired = 0, position = 0;
    let frame = 0, last = 0, paintedAt = 0, slow = 0;
    let shown = -1, shadowAngle = -2;
    let ready = false, visible = true, failed = false, portrait = false, narrow = false;
    let ratio = 1, budget = 1;
    let frameInterval = software || detail === "low" ? 29 : 0;
    let motionTime = 0;
    let wasStill = true;
    let mouseX = 0, mouseY = 0, selection = 0;

    function trackScroll() {
      if (!stops.length) return;
      const offset = Math.max(0, scrollY - start);
      let index = stops.findIndex(y => y > offset) - 1;
      if (index < 0) index = offset >= stops[stops.length - 1] ? stops.length - 1 : 0;
      const span = stops[index + 1] - stops[index];
      desired = index + (span > 0 ? clamp((offset - stops[index]) / span, 0, 1) : 0);
      requestFrame();
    }

    function render(now: number) {
      frame = 0;
      if (!visible || failed || document.hidden) return;
      const still = state.current.paused;
      const targetPosition = desired;
      if (!still && paintedAt && now - paintedAt < frameInterval && Math.abs(targetPosition - position) < .003) { requestFrame(); return; }
      const delta = last ? Math.min(110, now - last) : 16.7;
      if (!still && paintedAt && now - paintedAt > Math.max(frameInterval * 1.45, software ? 66 : 40) && now - paintedAt < 900) slow++;
      if (!still && !wasStill && last) motionTime += delta / 1000;
      wasStill = still;
      last = now;
      paintedAt = now;
      position = ready && !still && Math.abs(targetPosition - position) < 1.2 ? lerp(position, targetPosition, 1 - Math.exp(-delta / 96)) : targetPosition;
      if (Math.abs(position - targetPosition) < .002) position = targetPosition;
      const index = Math.min(Math.floor(position), chapters.length - 1);
      const nextIndex = Math.min(index + 1, chapters.length - 1);
      const fraction = position - index;
      const from = chapters[index].art, to = chapters[nextIndex].art;
      const throughCampus = (from === "arrival" && to === "campus") || (from === "campus" && to === "gate");
      const artIndex = fraction >= .5 ? nextIndex : index;
      const art = chapters[artIndex].art;
      const enter = from === "gate" && fraction < .5;
      const viewIndex = narrow ? 1 : 0;
      const pose = views[throughCampus ? from : art][viewIndex];
      const destination = throughCampus ? views[to][viewIndex] : enter ? (narrow ? courtyardPortrait : courtyard) : pose;
      const movement = throughCampus ? ease(fraction) : enter ? ease(clamp(fraction / .45, 0, 1)) : 0;
      const staticFade = throughCampus || still ? 0 : Math.sin(Math.PI * fraction) ** 7 * .78;
      eye.fromArray(pose.eye).lerp(eyeEnd.fromArray(destination.eye), movement);
      aim.fromArray(pose.target).lerp(aimEnd.fromArray(destination.target), movement);
      const opening = art === "arrival";
      const automaticOrbit = portable && opening ? Math.sin(motionTime * .72) * .105 : 0;
      const viewAngle = state.current.alternateView ? -.38 : 0;
      if (opening) eye.copy(orbitArm.copy(eye).sub(aim).applyAxisAngle(orbitAxis, viewAngle + automaticOrbit).add(aim));
      const focusPosition = art === "technology" ? [0, -1.4, -1.05][focus.technology] : art === "academics" ? [0, 1.32, -.92][focus.academics] : 0;
      selection = still ? (focusPosition ?? 0) : lerp(selection, focusPosition ?? 0, .16);
      eye.x += selection;
      aim.x += selection;
      const distance = eye.distanceTo(aim);
      camera.position.copy(eye);
      camera.lookAt(aim);
      camera.updateMatrixWorld();
      left.setFromMatrixColumn(camera.matrixWorld, 0);
      up.setFromMatrixColumn(camera.matrixWorld, 1);
      const halfHeight = distance * Math.tan(T.MathUtils.degToRad(camera.fov / 2));
      const horizontal = narrow ? 0 : lerp(pose.side, destination.side, movement);
      const vertical = portrait ? lerp(pose.lower, destination.lower, movement) : .018;
      shifted.copy(left).multiplyScalar(horizontal * camera.aspect * halfHeight * 2).addScaledVector(up, vertical * halfHeight * 2);
      if (!still && pointer.matches && art !== "gate") shifted.addScaledVector(left, mouseX * .46).addScaledVector(up, -mouseY * .26);
      camera.position.add(shifted);
      camera.lookAt(aim.add(shifted));

      const campusView = art === "arrival" || art === "campus" || art === "gate" || art === "visit";
      const arrival = art === "arrival" || art === "visit";
      if (activeArt !== art) {
        if (exhibit) {
          scene.remove(exhibit.group);
          disposeModel(exhibit.group);
          exhibit = undefined;
        }
        if (campusView) {
          prepareCampus().visible = true;
          renderer.shadowMap.needsUpdate = renderer.shadowMap.enabled;
        } else {
          exhibit = makeExhibit(art, detail);
          scene.add(exhibit.group);
        }
        if (!campusView && campusRoom) {
          scene.remove(campusRoom);
          disposeModel(campusRoom);
          campusRoom = undefined;
          campus = undefined;
        }
        activeArt = art;
      }
      if (campusView && campus) {
        const angle = art === "visit" ? .68 : ease(clamp((position - 1.67) / .46, 0, 1)) * 1.26;
        campus.gates[0].rotation.y = angle;
        campus.gates[1].rotation.y = -angle;
        if (renderer.shadowMap.enabled && Math.abs(angle - shadowAngle) > .135) {
          shadowAngle = angle;
          renderer.shadowMap.needsUpdate = true;
        }
      }

      const time = motionTime;
      const [zenith, horizon, spill] = tones[from];
      const blend = ease(fraction);
      skyMaterial.uniforms.zenith.value.copy(zenith).lerp(tones[to][0], blend);
      skyMaterial.uniforms.horizonColor.value.copy(horizon).lerp(tones[to][1], blend);
      skyMaterial.uniforms.spill.value.copy(spill).lerp(tones[to][2], blend);
      skyMaterial.uniforms.drift.value = time;
      skyMaterial.uniforms.coast.value = arrival ? .18 : campusView ? .52 : .14;
      water.visible = campusView && !arrival;
      waterMaterial.uniforms.spill.value.copy(skyMaterial.uniforms.spill.value).multiplyScalar(.60);
      waterMaterial.uniforms.intensity.value = .66;
      waterMaterial.uniforms.time.value = time;
      airborne.visible = art !== "gate";
      airborne.rotation.y = time * .003;
      rim.color.copy(accent.copy(skyMaterial.uniforms.spill.value).lerp(warmColor, .22));
      key.color.copy(keyColor).lerp(warmColor, arrival ? .55 : art === "gate" || art === "legacy" ? .33 : .09);
      key.intensity = arrival ? 3.55 : art === "campus" ? 3.18 : art === "gate" ? 2.75 : 2.39;
      ambient.intensity = campusView ? 1.92 : 1.69;
      exhibit?.animate?.(time, fraction, art === "technology" ? focus.technology : focus.academics);
      if (curtain) curtain.style.opacity = String(staticFade);
      if (shown !== artIndex) {
        shown = artIndex;
        state.current.onChapter(artIndex);
        canvas.dataset.scene = art;
      }
      renderer.render(scene, camera);
      canvas.dataset.drawCalls = String(renderer.info.render.calls);
      canvas.dataset.renderFrames = String(renderer.info.render.frame);
      if (!ready) { ready = true; state.current.onReady(); }

      if (slow >= 5 && !still) {
        slow = 0;
        const minimumRatio = portable ? .56 : .66;
        if (ratio > minimumRatio) {
          ratio = Math.max(minimumRatio, ratio - .16);
          renderer.setPixelRatio(ratio);
          waterMaterial.uniforms.detail.value = 0;
          waterMaterial.uniforms.reflection.value = 0;
          if (stage) stage.dataset.renderQuality = "reduced";
        } else frameInterval = Math.max(frameInterval, 90);
      }
      if (!still) requestFrame();
    }

    function requestFrame() {
      if (!frame && visible && !failed && !document.hidden) frame = requestAnimationFrame(render);
    }

    function resize() {
      const width = element!.clientWidth, height = element!.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      portrait = camera.aspect < 1.05;
      narrow = camera.aspect < 1.35;
      camera.fov = portrait ? 47 : 42;
      camera.updateProjectionMatrix();
      const resolutionCap = portable ? (detail === "low" ? .74 : 1) : detail === "high" ? 1.48 : detail === "standard" ? (software && !portrait ? .92 : 1.21) : .82;
      const cap = Math.min(devicePixelRatio || 1, resolutionCap);
      if (!ready || cap < budget) { ratio = cap; budget = cap; renderer.setPixelRatio(ratio); }
      renderer.setSize(width, height, false);
      start = story!.getBoundingClientRect().top + scrollY;
      stops = panels.map(panel => panel.getBoundingClientRect().top + scrollY - start);
      if (stage && !stage.dataset.renderQuality) stage.dataset.renderQuality = detail;
      trackScroll();
    }

    function point(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      mouseX = event.clientX / innerWidth * 2 - 1;
      mouseY = event.clientY / innerHeight * 2 - 1;
      requestFrame();
    }

    function select(event: Event) {
      const { station, index } = (event as CustomEvent<{ station: keyof typeof focus; index: number }>).detail;
      if (Object.hasOwn(focus, station)) focus[station] = index;
      requestFrame();
    }

    function lost(event: Event) { event.preventDefault(); failed = true; state.current.onFail(); }
    const sizing = new ResizeObserver(resize);
    sizing.observe(story);
    sizing.observe(element);
    const viewport = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; last = 0; paintedAt = 0; requestFrame(); });
    viewport.observe(story);
    window.addEventListener("scroll", trackScroll, { passive: true });
    window.addEventListener("pointermove", point, { passive: true });
    window.addEventListener(objectInteraction, select);
    document.addEventListener("visibilitychange", requestFrame);
    canvas.addEventListener("webglcontextlost", lost);
    wake.current = requestFrame;
    resize();

    return () => {
      wake.current = null;
      cancelAnimationFrame(frame);
      clearTimeout(bake);
      environmentMap?.dispose();
      sizing.disconnect();
      viewport.disconnect();
      window.removeEventListener("scroll", trackScroll);
      window.removeEventListener("pointermove", point);
      window.removeEventListener(objectInteraction, select);
      document.removeEventListener("visibilitychange", requestFrame);
      canvas.removeEventListener("webglcontextlost", lost);
      key.shadow.dispose();
      disposeReflection();
      disposeModel(scene);
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, []);

  return <div className="world-render" ref={host} aria-hidden="true"><div className="world-cut" /></div>;
}