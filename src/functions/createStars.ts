import {type Object3DEventMap, Scene, BufferGeometry, PointsMaterial, Float32BufferAttribute, Points} from "three";

export default function createStars(scene: Scene<Object3DEventMap>) {
  const starsGeometry = new BufferGeometry();
  const starsMaterial = new PointsMaterial({ color: 0xFFFFFF, size: 1 });

  const starsVertices = [];
  for (let i = 0; i < 5000; i++) {
    const x = (Math.random() - 0.5) * 2000;
    const y = (Math.random() - 0.5) * 2000;
    const z = (Math.random() - 0.5) * 2000;
    starsVertices.push(x, y, z);
  }

  starsGeometry.setAttribute('position', new Float32BufferAttribute(starsVertices, 3));
  const stars = new Points(starsGeometry, starsMaterial);
  scene.add(stars);
}