import * as T from "three";
import { FontLoader, type FontData } from "three/addons/loaders/FontLoader.js";
import { TextGeometry } from "three/addons/geometries/TextGeometry.js";
import figureType from "./figure-type.json";

const alloy = (color: number, metalness = .56, roughness = .35) => new T.MeshStandardMaterial({ color, metalness, roughness });
const glow = (color: number, strength = 1) => new T.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: strength });
const font = new FontLoader().parse(figureType as FontData);

function mesh(parent: T.Object3D, geometry: T.BufferGeometry, material: T.Material, point: [number, number, number]) {
  const part = new T.Mesh(geometry, material);
  part.position.set(...point);
  parent.add(part);
  return part;
}

export function lettering(text: string, metal: "gold" | "silver") {
  const group = new T.Group();
  const geometry = new TextGeometry(text, {
    font, size: 5, depth: .48, curveSegments: 9, bevelEnabled: true, bevelThickness: .12, bevelSize: .105, bevelSegments: 2,
  });
  geometry.center();
  mesh(group, geometry, alloy(metal === "gold" ? 0xe6bb77 : 0xa7c6ec, .75, .29), [0, 1, 0]);
  const orbit = mesh(group, new T.TorusGeometry(8.85, .032, 6, 100), glow(metal === "gold" ? 0x775124 : 0x315981, .45), [0, 1, -.75]);
  orbit.scale.y = .46;
  orbit.rotation.z = -.29;
  return group;
}

function book() {
  const group = new T.Group();
  const cover = alloy(0x193b69, .35, .48);
  const pages = alloy(0xe2d1af, .12, .71);
  const seam = alloy(0xb68947);
  for (const direction of [-1, 1]) {
    const leaf = new T.Group();
    leaf.position.x = 1.75 * direction;
    leaf.rotation.z = .16 * direction;
    group.add(leaf);
    mesh(leaf, new T.BoxGeometry(3.5, .15, 4.85), cover, [0, 0, 0]);
    mesh(leaf, new T.BoxGeometry(3.28, .38, 4.55), pages, [0, .255, 0]);
    for (let row = 0; row < 7; row++) {
      mesh(leaf, new T.BoxGeometry(1.7 + (row % 3) * .4, .011, .026), seam, [-.17, .45, -1.48 + row * .42]);
    }
  }
  const spine = mesh(group, new T.CylinderGeometry(.22, .22, 4.95, 12), seam, [0, .04, 0]);
  spine.rotation.x = Math.PI / 2;
  return group;
}

function atom() {
  const group = new T.Group();
  const stem = alloy(0x95b6df, .67, .25);
  const electron = glow(0x5cacf7, .66);
  const core = alloy(0xdeaa59, .62, .24);
  for (let i = 0; i < 3; i++) {
    const ring = new T.Group();
    ring.rotation.set(.57 + i * .49, .17 + i * .51, i * Math.PI / 3);
    group.add(ring);
    const oval = mesh(ring, new T.TorusGeometry(2.85, .038, 6, 60), stem, [0, 0, 0]);
    oval.scale.y = .52;
    const theta = i * 2.2;
    mesh(ring, new T.SphereGeometry(.19, 13, 10), electron, [2.85 * Math.cos(theta), 1.48 * Math.sin(theta), 0]);
  }
  mesh(group, new T.IcosahedronGeometry(.52, 2), core, [0, 0, 0]);
  return group;
}

function robot() {
  const group = new T.Group();
  const carbon = alloy(0x2c4765, .72);
  const metal = alloy(0xc2c9cf, .68);
  const accent = alloy(0xd6a85b, .68);
  mesh(group, new T.CylinderGeometry(.91, 1.15, .4, 24), carbon, [0, -.5, 0]);
  mesh(group, new T.CylinderGeometry(.63, .72, .5, 18), metal, [0, -.12, 0]);
  const upper = new T.Group();
  upper.rotation.z = -.38;
  group.add(upper);
  mesh(upper, new T.BoxGeometry(.49, 2.2, .52), carbon, [0, 1.1, 0]);
  mesh(upper, new T.BoxGeometry(.07, 1.65, .56), accent, [-.22, 1.1, 0]);
  const elbow = mesh(upper, new T.CylinderGeometry(.43, .43, .74, 18), metal, [0, 2.22, 0]);
  elbow.rotation.x = Math.PI / 2;
  const forearm = mesh(upper, new T.BoxGeometry(1.73, .31, .42), carbon, [-.85, 2.2, 0]);
  forearm.rotation.z = .12;
  for (const x of [-1.84, -1.54]) {
    mesh(upper, new T.BoxGeometry(.11, .49, .18), accent, [x, 1.94, 0]);
  }
  return group;
}

function network() {
  const group = new T.Group();
  const poly = new T.IcosahedronGeometry(1.55, 0);

  group.add(new T.LineSegments(new T.WireframeGeometry(poly), new T.LineBasicMaterial({ color: 0x538fce, transparent: true, opacity: .66 })));
  const positions = poly.getAttribute("position");
  const nodes = new Set<string>();
  const material = glow(0xa0c7ff, .82);
  const geometry = new T.IcosahedronGeometry(.085, 1);
  for (let index = 0; index < positions.count; index++) {
    const point: [number, number, number] = [positions.getX(index), positions.getY(index), positions.getZ(index)];
    const key = point.map(value => value.toFixed(3)).join("/");
    if (nodes.has(key)) continue;
    nodes.add(key);
    mesh(group, geometry, material, point);
  }
  poly.dispose();
  return group;
}

export function learningObjects() {
  const group = new T.Group();
  const openBook = book();
  openBook.position.set(-.6, -.45, .7);
  openBook.rotation.set(.39, -.22, -.15);
  group.add(openBook);
  const science = atom();
  science.position.set(3.85, 2.38, -1.12);
  group.add(science);
  const machine = robot();
  machine.position.set(-4.75, -.32, -1.04);
  machine.rotation.y = -.26;
  group.add(machine);
  const ai = network();
  ai.position.set(-2.5, 3.34, -1.9);
  group.add(ai);
  return { group, science, ai, openBook, robot: machine };
}

export function trophy() {
  const group = new T.Group();
  const gold = alloy(0xefc578, .78, .27);
  const points = [[.66, 0], [1.12, .12], [1.12, .25], [.63, .42], [.33, .58], [.29, 1.25], [.65, 1.49], [.94, 1.8], [1.18, 2.44], [1.27, 2.83], [1.16, 2.89], [1.04, 2.45], [.78, 1.94], [.5, 1.69], [.08, 1.58]].map(([x, y]) => new T.Vector2(x, y));
  mesh(group, new T.LatheGeometry(points, 42), gold, [0, 0, 0]);
  const foot = alloy(0x273249, .5);
  mesh(group, new T.CylinderGeometry(1.21, 1.31, .32, 36), foot, [0, -.17, 0]);
  for (const side of [-1, 1]) {
    const handle = mesh(group, new T.TorusGeometry(.66, .082, 9, 33, Math.PI * 1.42), gold, [side * 1.09, 2.22, 0]);
    handle.rotation.z = side === 1 ? -2.32 : .82;
    handle.scale.y = .79;
  }
  return group;
}

export function objectModels() {
  const openBook = book();
  openBook.rotation.x = .38;
  const science = atom();
  const machine = robot();
  machine.position.y = -.85;
  machine.scale.setScalar(1.35);
  const nodes = network();
  nodes.scale.setScalar(1.55);
  return [openBook, science, machine, nodes];
}

export function studentLifeObjects() {
  const group = new T.Group();
  const paper = book();
  paper.rotation.set(.2, -.28, .1);
  paper.scale.setScalar(.82);
  paper.position.set(-.75, -.65, .1);
  group.add(paper);
  const leather = alloy(0xbf784b, .05, .77);
  const ball = mesh(group, new T.SphereGeometry(1.13, 35, 24), leather, [3.52, 2.16, .2]);
  const seamMaterial = alloy(0x48302a, .15, .75);
  for (const turn of [0, 1.12, -1.0]) {
    const seam = mesh(group, new T.TorusGeometry(1.135, .024, 6, 65), seamMaterial, [3.52, 2.16, .2]);
    seam.rotation.set(.3, turn, -.38);
  }
  ball.rotation.z = -.26;
  const palette = mesh(group, new T.CylinderGeometry(1.1, 1.1, .16, 30), alloy(0xa4bdd6, .25, .5), [-3.7, 2.5, -.8]);
  palette.rotation.set(.69, .38, .36);
  palette.scale.set(1.22, 1, .87);
  for (let index = 0; index < 5; index++) {
    const a = index * Math.PI * .33 + .15;
    mesh(palette, new T.SphereGeometry(.13, 11, 8), alloy([0xa55549, 0x315c8a, 0xc99d53, 0x77864c, 0x925d9a][index], .15),
      [Math.cos(a) * .72, .12, Math.sin(a) * .72]);
  }
  return group;
}
