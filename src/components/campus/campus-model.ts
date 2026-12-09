import * as T from "three";

export type Detail = "high" | "standard" | "low";
type Box = [number, number, number, number, number, number];
const boxGeometry = new T.BoxGeometry(1, 1, 1);
const palette = {
  sky: 0x81a9d6, shadedBlue: 0x6388b1, blueGrey: 0x566784, coral: 0xe59987,
  lime: 0xb2c967, roof: 0xa9aea3, glass: 0x243b4a, recess: 0x3d5773,
  white: 0xe9e6de, gate: 0x29416c, gold: 0xc9a35d, soil: 0xc7a876,
  grass: 0x939e63, road: 0x868578, yellow: 0xeeb942, rubber: 0x313739,
};
const matrix = new T.Matrix4();

function finish(color: number) { return new T.MeshStandardMaterial({ color, roughness: .92 }); }
function boxes(group: T.Group, material: T.Material, specs: Box[], casts = true) {
  const parts = new T.InstancedMesh(boxGeometry, material, specs.length);
  specs.forEach(([x, y, z, w, h, d], index) => {
    matrix.makeScale(w, h, d);
    matrix.setPosition(x, y, z);
    parts.setMatrixAt(index, matrix);
  });
  parts.castShadow = casts;
  parts.receiveShadow = true;
  group.add(parts);
}

function academicBlock(parent: T.Group, night: boolean) {
  const group = new T.Group();
  group.position.set(-8.2, 0, -9.2);
  parent.add(group);
  const concrete: Box[] = [[0, .3, 0, 38.4, .6, 10.5]];
  const walls: Box[] = [[0, 5.1, -3.96, 38, 9.8, 1.4], [0, 9.55, 0, 38, .7, 10]];
  const sideWalls: Box[] = [];
  const balconyBands: Box[] = [];
  const lime: Box[] = [];
  const doors: Box[] = [];
  const rails: Box[] = [];
  const openings: Box[] = [];
  const litWindows: Box[] = [];
  const sills: Box[] = [];
  const lintels: Box[] = [];
  const seams: Box[] = [];
  for (let floor = 0; floor < 3; floor++) {
    const base = .43 + floor * 3.05;
    concrete.push([0, base, 0, 38.8, .3, 10.1]);
    sideWalls.push([-18.83, base + 1.47, -1.1, .39, 3.0, 7.8], [18.83, base + 1.47, -1.1, .39, 3.0, 7.8]);
    walls.push([0, base + 1.49, -.8, 38.1, 2.95, .35], [0, base + 2.77, 3.55, 38.9, .45, .46]);
    lime.push([0, base + 2.58, 4.12, 38.65, .10, .48]);
    if (floor > 0) balconyBands.push([0, base + .36, 4.93, 39.5, .97, .45], [-19.53, base + .36, 2.9, .36, .97, 4.3], [19.53, base + .36, 2.9, .36, .97, 4.3]);
    for (let bay = 0; bay < 14; bay++) {
      const x = -17.55 + bay * 2.7;
      walls.push([x - 1.22, base + 1.43, 3.94, .29, 2.78, .38]);
      openings.push([x, base + 1.52, -.593, 1.93, 2.28, .07]);
      doors.push([x - .61, base + 1.25, -.53, .73, 2.33, .07], [x + .32, base + 1.68, -.52, .92, 1.43, .09]);
      sills.push([x + .32, base + .985, -.46, 1.15, .11, .23]);
      lintels.push([x + .32, base + 2.38, -.45, 1.13, .095, .21]);
      seams.push([x - 1.07, base + .34, 4.905, .025, .83, .035]);
      if (night && (bay + 2 * floor) % 5 !== 1) {
        const litWidth = (bay + floor) % 3 === 0 ? .74 : .92;
        litWindows.push([x + .32, base + 1.68, -.488, litWidth, 1.31, .042]);
      }
      for (let bar = 0; bar < 5; bar++) rails.push([x + .32, base + 1.12 + bar * .25, -.46, .88, .035, .035]);
      if (bay >= 10 && floor > 0) {
        for (let bar = 0; bar < 5; bar++) rails.push([x, base + .8 + bar * .33, 4.81, 2.36, .055, .06]);
        rails.push([x, base + 1.63, 4.82, .07, 1.65, .07]);
      }
    }
    walls.push([18.69, base + 1.43, 3.94, .29, 2.78, .38]);
  }
  balconyBands.push([0, 9.67, 4.96, 39.56, .92, .48], [0, 9.67, -4.96, 39.56, .92, .48], [-19.57, 9.67, 0, .42, .92, 10.1], [19.57, 9.67, 0, .42, .92, 10.1]);
  concrete.push([0, 9.94, -.06, 39.35, .22, 10.3], [-4, 11.42, -2.32, 4.8, .19, 3.35]);
  walls.push([-4, 10.64, -2.4, 4.3, 1.4, 2.95], [11, 10.36, -2.86, 2.45, .8, 2]);
  doors.push([-4.5, 10.62, -.90, 1.14, 1.03, .05]);
  boxes(group, finish(palette.roof), concrete);
  boxes(group, finish(palette.sky), sills);
  boxes(group, finish(palette.shadedBlue), lintels);
  if (night) {
    const cap = [0, 10.08, 0, 38.92, .128, 9.89] as Box;
    boxes(group, finish(0x939ca7), [cap, [0,9.9,5.21,39.27,.105,.18], [0,9.9,-5.12,39.27,.105,.18]]);
    boxes(group, finish(0x955853), seams, false);
    const roofPanels: Box[] = Array.from({ length: 8 }, (_, index) => [-16.45 + 4.65 * index, 10.153, 0, .055, .014, 9.55]);
    boxes(group, finish(0x6a7684), roofPanels, false);
  }
  boxes(group, finish(palette.sky), walls);
  boxes(group, finish(palette.shadedBlue), sideWalls);
  boxes(group, finish(palette.coral), balconyBands);
  boxes(group, finish(palette.lime), lime);
  boxes(group, finish(palette.recess), openings, false);
  boxes(group, finish(palette.glass), doors, false);
  if (litWindows.length) {
    boxes(group, new T.MeshStandardMaterial({ color: 0xeab47b, emissive: 0xe68537, emissiveIntensity: 1.25, roughness: .68 }), litWindows, false);
  }
  boxes(group, finish(palette.blueGrey), rails, false);
  boxes(group, finish(palette.blueGrey), [[-5, .56, 4.34, 26, .55, .36], [12, .56, 4.34, 9, .55, .36]]);
}

function muralWing(parent: T.Group) {
  const group = new T.Group();
  group.position.set(20, 0, -5);
  parent.add(group);
  boxes(group, finish(palette.blueGrey), [[0, .29, 0, 16.5, .57, 7.2]]);
  boxes(group, finish(palette.white), [[0, 1.64, -2.1, 16.4, 3.15, 2.5]]);
  boxes(group, finish(0xa59b92), [[0, 3.56, -.25, 16.8, .64, 7.05]]);
  const colours = [0xd9bd7f, 0xc8d5a0, 0xaac4dc, 0xe2b5b9, 0xb8d0af];
  const glass: Box[] = [];
  colours.forEach((color, index) => {
    const x = -6.55 + index * 3.28;
    boxes(group, finish(color), [[x, 1.85, 2.3, 3.25, 2.56, .35]]);
    glass.push([x - .67, 1.52, 2.5, .81, 2.22, .1]);
    for (let mark = 0; mark < 6; mark++) {
      const tile = new T.Mesh(new T.CircleGeometry(.14 + .07 * (mark % 3), 10), finish(colours[(index + mark + 1) % 5]));
      tile.position.set(x + .3 + (mark % 3) * .29, 1.22 + Math.floor(mark / 3) * .52 + (mark % 2) * .1, 2.49);
      group.add(tile);
    }
  });
  boxes(group, finish(palette.glass), glass);
}

function archHeight(x: number) { return 2.91 + .92 * Math.cos(x * Math.PI / 9); }
function entrance(parent: T.Group, cinematic: boolean) {
  const group = new T.Group();
  group.position.set(3, 0, 20);
  parent.add(group);
  const pillars: Box[] = [[-19, .96, 0, 26, 1.92, .38], [18, .96, 0, 25, 1.92, .38]];
  for (const x of [-6.6, -4.63, 4.63]) {
    pillars.push([x, 1.52, 0, .83, 3.03, .84], [x, 3.13, 0, 1.06, .2, 1.04], [x, .16, 0, .99, .33, 1.00]);
  }
  boxes(group, finish(palette.white), pillars);
  const gates: T.Group[] = [];
  const metal = finish(palette.gate);
  const finials = new T.ConeGeometry(.093, .26, 6);
  const brass = finish(palette.gold);
  for (const side of [-1, 1]) {
    const leaf = new T.Group();
    const hinge = side * 4.45;
    leaf.position.x = hinge;
    group.add(leaf);
    gates.push(leaf);
    const bars: Box[] = [[-hinge / 2, .30, 0, 4.43, .115, .14], [-hinge / 2, 1.03, 0, 4.43, .09, .11], [-hinge / 2, 1.74, 0, 4.43, .13, .14]];
    const curve = [];
    for (let i = 0; i <= 20; i++) {
      const x = hinge * i / 20;
      const h = archHeight(x);
      curve.push(new T.Vector3(x - hinge, h, 0));
      if (cinematic || i % 2 === 0 || i === 19) bars.push([x - hinge, (h + .27) / 2, 0, .09, h - .27, .09]);
      if (i % (cinematic ? 2 : 4) === 0) {
        const tip = new T.Mesh(finials, brass);
        tip.position.set(x - hinge, h + .135, 0);
        leaf.add(tip);
      }
    }
    boxes(leaf, metal, bars);
    const arch = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(curve), 24, .077, 6, false), metal);
    arch.castShadow = true;
    leaf.add(arch);
  }
  boxes(group, metal, Array.from({ length: 8 }, (_, index) => [-6.19 + index * .154, 1.38, 0, .055, 2.38, .07]));
  boxes(group, metal, [[-5.65, 2.57, 0, 1.25, .1, .09], [-5.65, .23, 0, 1.25, .1, .09]]);
  return gates;
}

function bus(parent: T.Group, x: number, z: number, angle: number, scale: number) {
  const group = new T.Group();
  group.position.set(x, .04, z);
  group.rotation.y = angle;
  group.scale.setScalar(scale);
  parent.add(group);
  const yellow = finish(palette.yellow);
  const black = finish(palette.rubber);
  const glass = finish(0x50646d);
  boxes(group, yellow, [[0, 1.22, 0, 2.23, 1.57, 6.1], [0, 2.45, -.04, 2.23, .34, 6.02], [0, .65, 0, 2.12, .37, 6.06]]);
  const bumperAndTrim: Box[] = [[0, .65, 3.1, 2.24, .18, .17], [0, .65, -3.1, 2.24, .19, .16], [0, 1.29, 3.07, 1.08, .33, .05], [0, 2.39, 3.07, 1.84, .22, .05]];
  const windows: Box[] = [[0, 1.88, 3.08, 1.96, .77, .045], [0, 1.96, -3.07, 1.86, .69, .045]];
  const trim: Box[] = [[0,.83,3.186,1.54,.048,.06],[0,1.28,3.121,1.38,.048,.05]];
  const lights: Box[] = [];
  const wheels = new T.InstancedMesh(new T.CylinderGeometry(.48, .48, .27, 14), black, 4);
  const hubs = new T.InstancedMesh(new T.CylinderGeometry(.21, .21, .03, 10), finish(0x90948d), 4);
  const axleMatrix = new T.Matrix4().makeRotationZ(Math.PI / 2);
  wheels.castShadow = true;
  let wheel = 0;
  for (const side of [-1, 1]) {
    bumperAndTrim.push([side * 1.115, 1.91, 0, .08, .91, 5.82], [side * 1.12, 1.18, 0, .035, .09, 5.97]);
    for (let window = 0; window < 7; window++) {
      windows.push([side * 1.16, 1.91, -2.54 + window * .83, .022, .69, .72]);
    }
    for (const axle of [-1.86, 1.88]) {
      wheels.setMatrixAt(wheel, axleMatrix.setPosition(side * 1.02, .49, axle));
      hubs.setMatrixAt(wheel, axleMatrix.setPosition(side * 1.167, .49, axle));
      wheel++;
    }
    trim.push([side*1.16,1.19,0,.046,.036,5.73],[side*1.172,2.36,2.89,.10,.14,.15]);
    lights.push([side*.86,1.03,-3.115,.22,.28,.05]);
  }
  group.add(wheels, hubs);
  boxes(group, black, bumperAndTrim);
  boxes(group, glass, windows);
  boxes(group, finish(0xc34934), lights, false);
  boxes(group, finish(0x9daeb7), trim);
  boxes(group, finish(0xffeed0), [[-.82, 1.11, 3.1, .4, .19, .05], [.82, 1.11, 3.1, .4, .19, .05]]);
}

function ground(parent: T.Group, detail: Detail) {
  boxes(parent, finish(0x8f9d70), [[0, -.66, 1.0, 67.45, 1.18, 53.2]], false);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = detail === "high" ? 768 : detail === "low" ? 192 : 384;
  const context = canvas.getContext("2d");
  const material = finish(palette.grass);
  if (context) {
    let seed = 27;
    const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    context.fillStyle = "#a2a16d";
    context.fillRect(0, 0, canvas.width, canvas.height);
    for (let index = 0; index < (detail === "high" ? 21100 : detail === "standard" ? 6700 : 2800); index++) {
      context.fillStyle = ["#c5aa7b33", "#d8ba8a55", "#73884955", "#525d3f44"][index % 4];
      context.fillRect(random() * canvas.width, random() * canvas.height, 1 + random() * 6, 1 + random() * 5);
    }
    const texture = new T.CanvasTexture(canvas);
    texture.colorSpace = T.SRGBColorSpace;
    texture.wrapS = texture.wrapT = T.RepeatWrapping;
    texture.anisotropy = detail === "high" ? 8 : 4;
    texture.repeat.set(3, 3);
    material.color.set(0xffffff);
    material.map = texture;
  }
  boxes(parent, material, [[0, -.04, 1.0, 66.8, .18, 52.5]], false);
  const path = (points: [number, number][], color: number) => {
    const vertices = points.map(([x, z]) => new T.Vector2(x, -z));
    const surface = new T.Mesh(new T.ShapeGeometry(new T.Shape(vertices)), finish(color));
    surface.rotation.x = -Math.PI / 2;
    surface.position.y = .064;
    surface.receiveShadow = true;
    parent.add(surface);
  };
  path([[-32, 22], [33, 22], [33, 26.6], [-32, 26.6]], palette.road);
  path([[-.8, 22], [8, 22], [6, 15], [-1, 8], [-5, 4], [-13, .5], [-26, -2], [-28, -4.5], [19, -4.1], [27, 1], [12, 1.9], [1, 4.8], [3, 9], [12, 17], [13, 22]], palette.soil);
  boxes(parent, finish(palette.white), [[-32.1, .7, 1.3, .45, 1.4, 37], [32.1, .7, 1.3, .45, 1.4, 37]]);
}

function branch(group: T.Group, start: T.Vector3, end: T.Vector3, foot: number, tip: number, material: T.Material) {
  const direction = new T.Vector3().subVectors(end, start);
  const mesh = new T.Mesh(new T.CylinderGeometry(tip, foot, direction.length(), 7), material);
  mesh.position.copy(start).addScaledVector(direction, .5);
  mesh.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), direction.normalize());
  mesh.castShadow = true;
  group.add(mesh);
}
function vegetation(parent: T.Group, detail: Detail, night: boolean) {
  const wood = finish(0x75634b);
  const greens = [0x687e49, 0x526c43, 0x7d8c50, 0x9a9a58].map(finish);
  const foliage = new T.IcosahedronGeometry(1, detail === "high" ? 2 : 1);
  if (night) {
    const vertices = foliage.getAttribute("position");
    for (let i = 0; i < vertices.count; i++) {
      const x = vertices.getX(i), y = vertices.getY(i), z = vertices.getZ(i);
      const radius = 1 + .16 * Math.sin(17 * x + 8 * y + 11 * z) + .08 * Math.sin(18 * y - 9 * z);
      vertices.setXYZ(i, x * radius, y * radius, z * radius);
    }
    foliage.computeVertexNormals();
  }
  const tree = new T.Group();
  tree.position.set(-10.5, 0, 1.55);
  parent.add(tree);
  branch(tree, new T.Vector3(0, 0, 0), new T.Vector3(.15, 6.2, 0), .53, .24, wood);
  const crowns = greens.map(material => {
    const batch = new T.InstancedMesh(foliage, material, 9);
    batch.castShadow = batch.receiveShadow = true;
    tree.add(batch);
    return batch;
  });
  const crownPose = new T.Object3D();
  for (let i = 0; i < 9; i++) {
    const a = i * 2.39996;
    const reach = 1.6 + (i % 3) * .65;
    const end = new T.Vector3(Math.cos(a) * reach, 5.8 + (i % 4) * .65, Math.sin(a) * reach);
    branch(tree, new T.Vector3(.1, 3.4 + (i % 4) * .58, 0), end, .19, .055, wood);
    for (let j = 0; j < 4; j++) {
      crownPose.position.set(end.x + Math.cos(j * 2.1 + a) * .95, end.y + j * .22, end.z + Math.sin(j * 2.1 + a) * .8);
      crownPose.scale.set(1.4, (night ? .56 : .78) + (j % 3) * .16, 1.24);
      if (night) crownPose.rotation.y = 2.2 * j + i * .43;
      crownPose.updateMatrix();
      crowns[(i + j) % crowns.length].setMatrixAt(i, crownPose.matrix);
    }
  }
  const palms = [[26, 13, 9], [29, -7, 7.1], [26, -18, 8.3], [-25, 10, 7.9], [-24, -17, 6.2], [4, 9, 3.2], [-16, 13, 3.0], [14, -1, 3.8], [18, -17, 6.8], [-30, 15, 4.7]];
  palms.slice(0, detail === "low" ? 6 : palms.length).forEach(([x, z, h], index) => {
    const palm = new T.Group();
    palm.position.set(x, 0, z);
    palm.rotation.y = index * 1.78;
    parent.add(palm);
    const top = new T.Vector3(h * .11, h, 0);
    const middle = new T.Vector3(h * .025, h * .53, 0);
    branch(palm, new T.Vector3(), middle, .31 * h / 8, .235 * h / 8, wood);
    branch(palm, middle, top, .235 * h / 8, .14 * h / 8, wood);
    const leafMaterial = new T.MeshStandardMaterial({ color: greens[index % 4].color, side: T.DoubleSide, roughness: 1 });
    const positions: number[] = [];
    const push = (...vertices: T.Vector3[]) => vertices.forEach(v => positions.push(v.x, v.y, v.z));
    for (let leaf = 0; leaf < (detail === "low" ? 7 : 10); leaf++) {
      const a = leaf * 2.39996;
      const length = h * (.29 + (leaf % 3) * .057);
      const axis = new T.Vector3(Math.cos(a), 0, Math.sin(a));
      const sideways = new T.Vector3(-axis.z, 0, axis.x);
      function along(t: number) {
        return top.clone().addScaledVector(axis, t * length).add(new T.Vector3(0, length * (.97 * t - 1.56 * t * t), 0));
      }
      for (let rib = 0; rib < 14; rib++) {
        const t = (rib + 1) / 15;
        const root = along(t);
        const next = along(Math.min(t + .10, 1));
        const width = Math.sin(t * Math.PI) * length * .215;
        for (const side of [-1, 1]) {
          const tip = next.clone().addScaledVector(sideways, side * width);
          tip.y -= width * .4;
          push(root, along(Math.min(t + .065, 1)), tip);
        }
      }
    }
    const geometry = new T.BufferGeometry();
    geometry.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
    geometry.computeVertexNormals();
    const leaves = new T.Mesh(geometry, leafMaterial);
    leaves.castShadow = true;
    palm.add(leaves);
  });
}

export function makeCampus(detail: Detail, night = false) {
  const model = new T.Group();
  ground(model, detail);
  if (night) {
    const shade = new T.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { strength: { value: .39 } },
      vertexShader: `varying vec2 coord; void main() { coord=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
      fragmentShader: `varying vec2 coord; uniform float strength; void main() {
        float alpha = 1.0 - smoothstep(.08,.52,length((coord-.5)*vec2(1.0,1.12)));
        gl_FragColor=vec4(.024,.041,.058,alpha*strength);
      }`,
    });
    const shadow = new T.PlaneGeometry(1,1);
    for (const [x,z,width,length] of [[-9,-6.4,43,10],[-10.5,1.55,7.5,5.2],[20,-3,18,5],[12,9.8,4.8,7.5],[17,10.6,4.8,7.5],[21.7,11.1,3.8,5.9]]) {
      const patch=new T.Mesh(shadow,shade);
      patch.position.set(x,.077,z);
      patch.scale.set(width,length,1);
      patch.rotation.x=-Math.PI/2;
      patch.renderOrder=1;
      model.add(patch);
    }
  }
  academicBlock(model, night);
  muralWing(model);
  const gates = entrance(model, night);
  vegetation(model, detail, night);
  bus(model, 12.1, 9.8, -.37, 1);
  bus(model, 17, 10.6, -.37, 1.07);
  bus(model, 21.7, 11.1, -.37, .74);
  if (night) {
    const tuned = new Set<T.MeshStandardMaterial>();
    model.traverse(object => {
      if (!(object instanceof T.Mesh) || !(object.material instanceof T.MeshStandardMaterial) || tuned.has(object.material)) return;
      const material = object.material;
      tuned.add(material);
      if (material.emissiveIntensity > 1) return;
      if (material.map) { material.color.set(0x74795f); return; }
      switch (material.color.getHex()) {
        case palette.sky: material.color.set(0x6599c2); break;
        case palette.coral: material.color.set(0xd78270); break;
        case palette.lime: material.color.set(0x75854a); break;
        case palette.roof: material.color.set(0x65717f); break;
        case palette.soil: material.color.set(0xa18463); break;
        case palette.road: material.color.set(0x3e4652); break;
        case palette.white: material.color.set(0xabb4b6); break;
        case palette.grass: material.color.set(0x626741); break;
        case palette.glass: material.color.set(0x182b3d); material.metalness = .34; material.roughness = .42; break;
        case palette.gate: material.color.set(0x294c73); material.metalness = .44; material.roughness = .40; break;
        default: material.color.multiplyScalar(.68);
      }
    });
  }
  return { model, gates };
}

export function disposeModel(model: T.Object3D) {
  const geometry = new Set<T.BufferGeometry>();
  const materials = new Set<T.Material>();
  model.traverse(object => {
    if (!(object instanceof T.Mesh || object instanceof T.Line || object instanceof T.Points)) return;
    if (object.geometry !== boxGeometry) geometry.add(object.geometry);
    const list = Array.isArray(object.material) ? object.material : [object.material];
    list.forEach(material => materials.add(material));
    if (object instanceof T.InstancedMesh) object.dispose();
  });
  geometry.forEach(item => item.dispose());
  materials.forEach(material => {
    if (material instanceof T.MeshStandardMaterial) material.map?.dispose();
    material.dispose();
  });
}
