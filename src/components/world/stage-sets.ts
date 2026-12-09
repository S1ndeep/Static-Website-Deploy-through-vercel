import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { schoolBus } from "@/components/campus/school-bus";
import type { Detail } from "@/components/campus/campus-model";
import { learningObjects, lettering, studentLifeObjects, trophy } from "./world-objects";
import { marksEarned, marksPossible, school } from "@/data/horizons";
import type { ChapterArt } from "./chapters";

type XYZ = [number, number, number];
export type Exhibit = { group: T.Group; animate?: (time: number, progress: number, focus: number) => void };
const metal = (color: number, roughness = .35, metalness = .55) => new T.MeshStandardMaterial({ color, roughness, metalness });
const luminous = (color: number) => new T.MeshBasicMaterial({ color });
const solid = (parent: T.Group, geometry: T.BufferGeometry, material: T.Material, point: XYZ = [0, 0, 0]) => {
  const object = new T.Mesh(geometry, material);
  object.position.set(...point);
  parent.add(object);
  return object;
};

function backdrop(parent: T.Group, tone: number) {
  const surface = solid(parent, new T.CircleGeometry(42, 60), metal(tone, .88, .06), [0, -3.13, 0]);
  surface.rotation.x = -Math.PI / 2;
  surface.receiveShadow = true;
}

function pedestal(parent: T.Group, color: number, radius = 6.5) {
  solid(parent, new T.CylinderGeometry(radius, radius * 1.04, .44, 64), metal(color, .32, .48), [0, -2.94, 0]);
  const trim = solid(parent, new T.TorusGeometry(radius, .038, 6, 112), luminous(0xaa956e), [0, -2.79, 0]);
  trim.rotation.x = Math.PI / 2;
}

function archaeology(parent: T.Group) {
  const brass = metal(0xbba174, .37, .72);
  for (let row = 0; row < 4; row++) {
    const panel = solid(parent, new RoundedBoxGeometry(8, .19, 5.3, 2, .065), metal([0x63554b, 0x8b6c50, 0x6b5748, 0xc8a57b][row], .72, .24), [row * .25 - .4, -2.69 + row * .20, -.1]);
    panel.rotation.y = .04 + row * -.095;
  }
  for (const location of [-5.1, 5.1]) {
    solid(parent, new T.CylinderGeometry(.07, .10, 4.4, 9), brass, [location, -.85, -1.2]);
    solid(parent, new T.IcosahedronGeometry(.19, 1), luminous(0xefd2a0), [location, 1.45, -1.2]);
  }
}

function atoms(parent: T.Group, low: boolean) {
  const orbits = new T.Group();
  orbits.position.set(3.72, 2.5, -1.45);
  parent.add(orbits);
  const n = low ? 3 : 5;
  for (let i = 0; i < n; i++) {
    const ring = solid(orbits, new T.TorusGeometry(1.25 + i * .36, .018, 6, 72), metal(0x8bd0f2, .31, .52));
    ring.rotation.set(.62, .25 + .13 * i, .22);
    const globe = solid(orbits, new T.SphereGeometry(.17 + i * .055, 16, 12), metal([0x6cabd7, 0xcba56f, 0xabb3cc][i % 3]), [1.27 + i * .31, i * .14, -.10]);
    globe.rotateZ(i);
  }
  solid(orbits, new T.SphereGeometry(.43, 20, 16), new T.MeshStandardMaterial({ color: 0xf5bd69, emissive: 0xdb8c31, emissiveIntensity: .38 }), [0, 0, 0]);
  const molecule = new T.Group();
  parent.add(molecule);
  molecule.position.set(-2.9, 3, -1.15);
  const joints = [[0,0,0],[.76,.56,.36],[-.58,-.56,.43],[.17,-.44,-.85],[-.72,.67,-.44]];
  const xAxis = new T.Vector3(0, 1, 0);
  for(const [i, coordinates] of joints.entries()){
    const end = new T.Vector3().fromArray(coordinates);
    solid(molecule, new T.IcosahedronGeometry(i === 0 ? .34 : .23, 2), metal(i === 0 ? 0xb0d7e9 : 0xcb9955, .30, .45), [end.x,end.y,end.z]);
    if(i > 0) {
      const post = solid(molecule, new T.CylinderGeometry(.047, .047, end.length(), 8), metal(0xb8c8dc), [end.x*.5,end.y*.5,end.z*.5]);
      post.quaternion.setFromUnitVectors(xAxis,end.normalize());
    }
  }
  return { orbits, molecule };
}

function circuit() {
  const group = new T.Group();
  const board = metal(0x1a3543, .50, .48);
  const chip = metal(0x40506b, .24, .70);
  const copper = metal(0xd4ab77, .24, .65);
  solid(group, new RoundedBoxGeometry(6.15,.23,4.95,2,.10), board);
  solid(group, new RoundedBoxGeometry(2.81,.40,2.20,2,.11), chip, [0,.25,0]);
  solid(group, new RoundedBoxGeometry(2.35,.045,1.78,2,.021), metal(0x85aabc,.29,.70), [0,.465,0]);
  const outer = new T.InstancedMesh(new T.BoxGeometry(.055,.013,1), copper, 68);
  const contact = new T.InstancedMesh(new T.SphereGeometry(.045,8,5), luminous(0x97d5f3), 68);
  const matrix = new T.Matrix4();
  const rotation = new T.Quaternion();
  let i=0;
  for (let side=0;side<4;side++) {
    rotation.setFromAxisAngle(new T.Vector3(0,1,0),side*Math.PI*.5);
    for(let rail=0;rail<17;rail++){
      const pos = new T.Vector3((rail-8)*.14,.123,1.66 + Math.abs(rail-8)*.027).applyQuaternion(rotation);
      matrix.compose(pos,rotation,new T.Vector3(1,1,1.04+Math.abs(rail-8)*.035));
      outer.setMatrixAt(i,matrix);
      matrix.makeTranslation(pos.x*1.27,.126,pos.z*1.27);
      contact.setMatrixAt(i,matrix);
      i++;
    }
  }
  group.add(outer,contact);
  return group;
}

export function makeExhibit(name: ChapterArt, detail: Detail): Exhibit {
  const group = new T.Group();
  if (name === "legacy" || name === "leadership") {
    backdrop(group, 0x302c32);
    archaeology(group);
    if (name === "legacy") {
      const figures = lettering(String(school.establishedYear), "gold");
      figures.scale.setScalar(.84);
      group.add(figures);
      return { group, animate: time => { figures.rotation.y = .11 * Math.sin(time * .56); } };
    }
    for (const side of [-1, 1]) {
      const band = solid(group, new T.TorusGeometry(2.23,.20,12,64,Math.PI*1.66), metal(side > 0 ? 0xdadcef : 0xe2a762), [side * 1.65,.7,0]);
      band.rotation.set(.30,.52*side,.42*side);
    }
    return { group };
  }

  if (name === "academics" || name === "stages" || name === "technology") {
    backdrop(group, name === "technology" ? 0x132e45 : 0x233442);
    pedestal(group, name === "technology" ? 0x214a60 : 0x203a51);
    const study = learningObjects();
    if (name === "technology") {
      const chip = circuit();
      chip.rotation.set(.39,-.31,-.14);
      chip.position.set(.65,-.25,.65);
      study.openBook.visible = study.science.visible = false;
      group.add(study.group,chip);
      return { group, animate: (time, _, focus) => {
        chip.rotation.y = -.31 + .18*Math.sin(time*.53) + (focus === 0 ? .21 : 0);
        study.ai.rotation.y = time*.31;
        study.ai.scale.setScalar(focus === 2 ? 1.25 : 1);
        study.robot.scale.setScalar(focus === 1 ? 1.16 : 1);
      } };
    }
    group.add(study.group);
    study.ai.visible = study.robot.visible = study.science.visible = false;
    const science = atoms(group, detail === "low");
    if (name === "stages") {
      study.openBook.scale.setScalar(1.21);
      study.group.rotation.y = .25;
      science.molecule.position.set(3.74,2.12,-1.3);
      science.orbits.position.set(-3.23,2.34,-1.64);
    }
    return { group, animate: (time, _, focus) => {
      science.orbits.rotation.y = Math.sin(time * .38) * .58;
      science.molecule.rotation.y = time*.34;
      study.openBook.position.y = -.32 + .16*Math.sin(time*.75);
      study.openBook.scale.setScalar(focus === 0 || name === "stages" ? 1.13 : 1);
      science.orbits.scale.setScalar(focus === 1 ? 1.22 : 1);
      science.molecule.scale.setScalar(focus === 2 ? 1.3 : 1);
    } };
  }

  if (name === "achievement") {
    backdrop(group, 0x362b31);
    pedestal(group, 0x402b32);
    const figures = lettering(`${marksEarned}/${marksPossible}`, "gold");
    figures.scale.setScalar(.68);
    figures.position.y = 1.35;
    group.add(figures);
    const cup = trophy();
    cup.scale.setScalar(1.18);
    cup.position.set(0,-2.63,.85);
    group.add(cup);
    for(const size of [4.5,5.35,6.25]){
      const arch = solid(group,new T.TorusGeometry(size,.033,8,100,Math.PI),metal(0xdbac6c),[0,-2.7,-3.5]);
      arch.scale.y=1.24;
    }
    return { group, animate: time => { cup.rotation.y = .19*Math.sin(time*.52); figures.rotation.y = .09*Math.sin(time*.45); } };
  }

  if (name === "life") {
    const objects = studentLifeObjects();
    group.add(objects);
    const court = solid(group, new RoundedBoxGeometry(14,.17,12,2,.08),metal(0x2c607b,.67,.14),[0,-2.83,0]);
    court.rotation.y = -.11;
    const ring = solid(group,new T.TorusGeometry(2.9,.035,7,95),luminous(0xd1be91),[0,-2.72,0]);
    ring.rotation.x = Math.PI / 2;
    solid(group,new T.BoxGeometry(11.5,.017,.055),luminous(0xd1be91),[0,-2.70,0]);
    return { group, animate: time => { objects.rotation.y = .36 + .11*Math.sin(time*.46); } };
  }

  if (name === "transport") {
    backdrop(group,0x3f4843);
    const road = solid(group,new RoundedBoxGeometry(62,.17,7.5,2,.06),metal(0x414e5c,.72,.19),[0,-2.69,.8]);
    road.rotation.y = -.17;
    const roadLines = new T.InstancedMesh(new T.BoxGeometry(1.12,.02,.09),luminous(0xd8cba5),31);
    const transform = new T.Matrix4();
    for(let index=0;index<31;index++) {
      const x=(index-15)*1.92;
      transform.makeTranslation(x,-2.58,1.8+x*.168);
      roadLines.setMatrixAt(index,transform);
    }
    group.add(roadLines);
    const vehicle = schoolBus(detail);
    vehicle.group.rotation.y=1.38;
    vehicle.group.position.set(.12,-2.52,-.32);
    group.add(vehicle.group);
    const silhouette = metal(0x38514d,.85,.04);
    const leaves = metal(0x4a6253,.85,.04);
    for(let i=0;i<8;i++){
      const x=i*3.6-13;
      const height=3.3+i%3*.66;
      solid(group,new T.CylinderGeometry(.07,.16,height,7),silhouette,[x,-2.58+height*.5,-4.3-i%2*1.2]);
      for(let leaf=0;leaf<5;leaf++){
        const point=leaf*Math.PI*.4+i*.7;
        const frond=solid(group,new T.IcosahedronGeometry(.94,1),leaves,[x+Math.cos(point)*.62,-2.54+height,-4.3-i%2*1.2+Math.sin(point)*.62]);
        frond.scale.set(1.2,.21,.48);
        frond.rotation.y=-point;
      }
    }
    return { group, animate: (time, progress) => {
      const travel=.38*Math.sin(time*1.06)+progress*3.2;
      vehicle.group.position.x=travel;
      vehicle.group.position.z=travel*.17-.38;
      vehicle.wheels.forEach(wheel=>{wheel.rotation.x=-travel/.49;});
    } };
  }
  return { group };
}