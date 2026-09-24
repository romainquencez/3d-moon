import {
  TextureLoader, NoColorSpace, SRGBColorSpace, SphereGeometry, MeshPhongMaterial, Mesh, Scene,
  type Object3DEventMap
} from "three";

export const MOON_RADIUS: number = 1.7;

export default function createMoon(scene: Scene<Object3DEventMap>) {
  // Displacement map
  const displacementTextureLoader = new TextureLoader();
  const displacementTex = displacementTextureLoader.load(`${import.meta.env.BASE_URL}ldem_3_8bit.jpg`);
  displacementTex.colorSpace = NoColorSpace; // Non-color data

  // texture
  const textureLoader = new TextureLoader();
  const texture = textureLoader.load(`${import.meta.env.BASE_URL}moon.jpg`);
  texture.colorSpace = SRGBColorSpace;
  const geometry = new SphereGeometry(MOON_RADIUS, 256, 256);
  const material = new MeshPhongMaterial({
    shininess: 10,
    map: texture,
    displacementMap: displacementTex,
    displacementScale: MOON_RADIUS * 0.04, // Intensity of the displacement
    displacementBias: 0,     // Shift offset
    bumpMap: displacementTex,
    bumpScale: MOON_RADIUS * 0.01,
  });
  const moon = new Mesh(geometry, material);

  // Allow the moon to cast and receive shadows
  moon.castShadow = true;
  moon.receiveShadow = true;

  scene.add(moon);

  return moon;
}