import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

type Point = [number, number, number];

export function schoolBus(detail: "high" | "standard" | "low" = "standard") {
  const group = new T.Group();
  const wheels: T.Group[] = [];
  const enamel = new T.MeshStandardMaterial({ color: 0xefb731, roughness: .32, metalness: .28 });
  const ink = new T.MeshStandardMaterial({ color: 0x172a3c, roughness: .82 });
  const tire = new T.MeshStandardMaterial({ color: 0x202126, roughness: .95 });
  const glass = new T.MeshStandardMaterial({ color: 0x264e65, roughness: .24, metalness: .48 });
  const chrome = new T.MeshStandardMaterial({ color: 0xa9c0cd, metalness: .66, roughness: .32 });
  const light = new T.MeshStandardMaterial({ color: 0xffedd0, emissive: 0xffc27a, emissiveIntensity: .85 });
  const tail = new T.MeshStandardMaterial({ color: 0x9c281a, emissive: 0xf43c24, emissiveIntensity: .37 });
  const add = (geometry: T.BufferGeometry, material: T.Material, point: Point, root: T.Group = group) => {
    const object = new T.Mesh(geometry, material);
    object.position.set(...point);
    object.castShadow = material === enamel || material === tire;
    object.receiveShadow = true;
    root.add(object);
    return object;
  };
  const box = (size: Point, point: Point, material: T.Material) => add(new T.BoxGeometry(...size), material, point);
  add(new RoundedBoxGeometry(2.22, 1.96, 6.25, 2, .17), enamel, [0, 1.62, 0]);
  add(new RoundedBoxGeometry(2.14, .35, 6.04, 2, .12), enamel, [0, 2.58, -.03]);
  add(new RoundedBoxGeometry(2.19, .26, .25, 1, .07), ink, [0, .67, 3.105]);
  add(new RoundedBoxGeometry(2.19, .28, .24, 1, .07), ink, [0, .68, -3.10]);
  add(new RoundedBoxGeometry(1.94, .76, .10, 2, .037), glass, [0, 2.06, 3.107]);
  add(new RoundedBoxGeometry(1.78, .69, .08, 2, .038), glass, [0, 2.08, -3.12]);
  box([.026, .71, .10], [0, 2.05, 3.15], ink);
  box([1.34, .31, .06], [0, 1.02, 3.17], ink);
  for (let i = 0; i < 4; i++) box([1.23, .023, .065], [0, .92 + i * .06, 3.19], chrome);
  box([.46, .13, .08], [0, .75, 3.25], chrome);
  for (const side of [-1, 1]) {
    box([.39, .18, .10], [side * .8, 1.06, 3.15], light);
    box([.20, .5, .06], [side * .86, 1.05, -3.16], tail);
    box([.035, .83, 5.77], [side * 1.118, 2.04, 0], ink);
    box([.027, .105, 5.87], [side * 1.112, 1.29, 0], ink);
    box([.032, .047, 5.68], [side * 1.117, 1.11, 0], chrome);
    for (let i = 0; i < 7; i++) box([.032, .61, .73], [side * 1.14, 2.05, -2.45 + i * .82], glass);
    box([.036, .8, .58], [side * 1.146, 1.21, 2.52], glass);
    box([.045, .035, .52], [side * 1.164, 1.39, 2.52], chrome);
    box([.24, .14, .08], [side * 1.20, 2.14, 2.93], ink);
    add(new RoundedBoxGeometry(.19, .35, .14, 1, .05), chrome, [side * 1.33, 2.06, 2.98]);
    for (const z of [-1.86, 1.88]) {
      const axle = new T.Group();
      axle.position.set(side * 1.04, .50, z);
      group.add(axle);
      const circle = new T.CylinderGeometry(.49, .49, .32, detail === "low" ? 16 : 26);
      add(circle, tire, [0, 0, 0], axle).rotation.z = Math.PI / 2;
      add(new T.CylinderGeometry(.268, .268, .049, 18), chrome, [side * .172, 0, 0], axle).rotation.z = Math.PI / 2;
      for (let bolt = 0; bolt < 5; bolt++) {
        const angle = bolt * Math.PI * .4;
        add(new T.SphereGeometry(.035, 6, 4), ink, [.198 * side, .175 * Math.cos(angle), .175 * Math.sin(angle)], axle);
      }
      wheels.push(axle);
    }
  }
  return { group, wheels };
}