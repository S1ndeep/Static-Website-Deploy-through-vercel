import { atmosphereFragment, oceanFragment } from "./atmosphere-shaders";
import { Reflector } from "three/addons/objects/Reflector.js";
import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export function worldLighting(scene: T.Scene, renderer: T.WebGLRenderer, high: boolean) {
  scene.add(new T.HemisphereLight(0xbfd7ff, 0x1b2b52, .82));
  const moon = new T.DirectionalLight(0x84b3f5, 1.67);
  moon.position.set(-28, 23, 11);
  if (renderer.shadowMap.enabled && high) {
    moon.castShadow = true;
    moon.shadow.mapSize.setScalar(1024);
    moon.shadow.camera.left = moon.shadow.camera.bottom = -38;
    moon.shadow.camera.right = moon.shadow.camera.top = 38;
    moon.shadow.camera.far = 110;
    moon.shadow.normalBias = .085;
    moon.shadow.bias = -.00015;
  }
  scene.add(moon);
  const warm = new T.DirectionalLight(0xffc485, 1.54);
  warm.position.set(12, 13, -24);
  scene.add(warm);
  const front = new T.DirectionalLight(0xadceff, .56);
  front.position.set(19, 10, 24);
  scene.add(front);
  if (!high) return () => {};
  const generator = new T.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const target = generator.fromScene(room, .08);
  scene.environment = target.texture;
  scene.environmentIntensity = .44;
  room.dispose();
  generator.dispose();
  return () => { target.dispose(); moon.shadow.dispose(); };
}

export function islandBase() {
  const group = new T.Group();
  const basalt = new T.MeshStandardMaterial({ color: 0x172231, metalness: .42, roughness: .61 });
  const edge = new T.MeshStandardMaterial({ color: 0x315d85, emissive: 0x143759, emissiveIntensity: .63, metalness: .52, roughness: .47 });
  const size = [67.75, 53.65] as const;
  for (const [height, depth, inset, material] of [[-1.55, .82, 0, basalt], [-2.04, .12, .5, edge], [-2.63, .95, 1.8, basalt]] as const) {
    const layer = new T.Mesh(new RoundedBoxGeometry(size[0] - inset, depth, size[1] - inset, 2, .11), material);
    layer.position.set(0, height, 1);
    group.add(layer);
  }
  const edgeLights = new T.InstancedMesh(new T.BoxGeometry(.34, .026, .12),
    new T.MeshBasicMaterial({ color: 0xc79a57 }), 30);
  const transform = new T.Matrix4();
  for (let index = 0; index < 30; index++) {
    transform.makeTranslation(-29 + index * 2, -1.12, 27.77);
    edgeLights.setMatrixAt(index, transform);
  }
  group.add(edgeLights);
  return group;
}

export function makeAtmosphere(reflections: boolean) {
  const sky = new T.Mesh(new T.SphereGeometry(475, 24, 16), new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false,
    uniforms: { zenith: { value: new T.Color(0x081521) }, horizonColor: { value: new T.Color(0x375a7b) }, spill: { value: new T.Color(0xf1b784) }, drift: { value: 0 }, coast: { value: 1 }, sunset: { value: 0 } },
    vertexShader: `
      varying vec3 vWorld;
      void main() {
        vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
      }`,
    fragmentShader: atmosphereFragment,
  }));
  sky.renderOrder = -5;
  sky.frustumCulled = false;

  const shader = {
    uniforms: { time: { value: 0 }, intensity: { value: 1 }, detail: { value: 1 }, sunset: { value: 0 }, spill: { value: new T.Color(0xf1b784) }, reflection: { value: reflections ? 1 : 0 }, color: { value: new T.Color() }, tDiffuse: { value: null }, textureMatrix: { value: new T.Matrix4() } },
    vertexShader: `
      uniform mat4 textureMatrix;
      varying vec3 vWorld;
      varying vec4 mirrorUv;
      void main() {
        vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
        mirrorUv = textureMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
      }`,
    fragmentShader: oceanFragment,
  };
  const plane = new T.PlaneGeometry(900, 900);
  const mirror = reflections ? new Reflector(plane, { textureWidth: 560, textureHeight: 315, multisample: 0, clipBias: .002, shader }) : null;
  const material = mirror ? mirror.material as T.ShaderMaterial : new T.ShaderMaterial(shader);
  const water = mirror ?? new T.Mesh(plane, material);
  const mirrorDraw = mirror?.onBeforeRender;
  let lastReflection = 0;
  const sampledPosition = new T.Vector3();
  const sampledDirection = new T.Quaternion();
  if (mirror && mirrorDraw) mirror.onBeforeRender = (...args) => {
    if (!material.uniforms.reflection.value) return;
    const now = performance.now();
    const view = args[2];
    if (lastReflection && (now - lastReflection < 120 ||
      (view.position.distanceToSquared(sampledPosition) < .024 && view.quaternion.angleTo(sampledDirection) < .008))) return;
    sampledPosition.copy(view.position);
    sampledDirection.copy(view.quaternion);
    lastReflection = now;
    mirrorDraw.apply(mirror, args);
  };
  water.position.y = -3.66;
  water.rotation.x = -Math.PI / 2;
  water.renderOrder = -2;
  return { sky, skyMaterial: sky.material, water, waterMaterial: material, disposeReflection: () => mirror?.dispose() };
}

export function makeParticles(count: number) {
  const positions = new Float32Array(count * 3);
  let seed = 6217;
  const random = () => { seed = seed * 16807 % 2147483647; return seed / 2147483647; };
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (random() - .5) * 150;
    positions[i * 3 + 1] = random() * 75 - 2;
    positions[i * 3 + 2] = (random() - .5) * 185;
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.BufferAttribute(positions, 3));
  return new T.Points(geometry, new T.PointsMaterial({ color: 0xa7c3db, size: .095, transparent: true, opacity: .48, depthWrite: false }));
}

export function environmentFloor() {
  const floor = new T.GridHelper(110, 55, 0x253b51, 0x142231);
  floor.material.transparent = true;
  floor.material.opacity = .38;
  floor.position.y = -3.3;
  return floor;
}