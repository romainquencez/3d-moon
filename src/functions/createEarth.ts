import {
  TextureLoader,
  SRGBColorSpace,
  SphereGeometry,
  MeshPhongMaterial,
  Mesh,
  Vector3,
  Scene,
  type Object3DEventMap
} from "three";
import {SCENE_UNITS_PER_KM} from "@/constants.ts";

export default function createEarth(scene: Scene<Object3DEventMap>) {
  const radius = 6371 * SCENE_UNITS_PER_KM;
  const distance = 384_400 * SCENE_UNITS_PER_KM;

  // texture
  const textureLoader = new TextureLoader();
  const texture = textureLoader.load(`${import.meta.env.BASE_URL}earthday.jpg`);
  texture.colorSpace = SRGBColorSpace;

  const geometry = new SphereGeometry(radius, 64, 54);
  const material = new MeshPhongMaterial({
    specular: 0x333333,
    shininess: 10,
    map: texture,
  });

  const earth = new Mesh(geometry, material);

  const direction = new Vector3(1, 0.2, -0.4).normalize();
  earth.position.copy(direction).multiplyScalar(distance);

  scene.add(earth);

  return earth;
}