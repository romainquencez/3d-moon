import {AmbientLight, SphereGeometry, MeshBasicMaterial, Mesh, DirectionalLight, Scene, type Object3DEventMap} from "three";
import {SCENE_UNITS_PER_KM} from "@/constants.ts";
import {Lensflare, LensflareElement} from "three/examples/jsm/objects/Lensflare.js";
import createGlowTexture from "@/functions/createGlowTexture.ts";
import {MOON_RADIUS} from "@/functions/createMoon.ts";

export const SUN_RADIUS: number = 696_000 * SCENE_UNITS_PER_KM;
export const SUN_DISTANCE: number = 149_600_000 * SCENE_UNITS_PER_KM;

export default function createSun(scene: Scene<Object3DEventMap>) {
  // Sun light source
  const sunLight = new DirectionalLight(0xffffff, 1.5);
  sunLight.position.set(MOON_RADIUS * 10, MOON_RADIUS * 4, MOON_RADIUS * 6); // direction du "Soleil"
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.left = -MOON_RADIUS * 1.2;
  sunLight.shadow.camera.right = MOON_RADIUS * 1.2;
  sunLight.shadow.camera.top = MOON_RADIUS * 1.2;
  sunLight.shadow.camera.bottom = -MOON_RADIUS * 1.2;
  sunLight.shadow.camera.near = MOON_RADIUS * 10; // encadre la distance réelle lumière→Lune (~12,3×MOON_RADIUS ici)
  sunLight.shadow.camera.far = MOON_RADIUS * 15;
  sunLight.shadow.camera.updateProjectionMatrix(); // indispensable après avoir touché left/right/top/bottom/near/far
  sunLight.shadow.bias = -0.0005;
  sunLight.shadow.normalBias = 0.02;

  scene.add(sunLight);

  // Ambient light
  const ambient = new AmbientLight(0x404060, sunLight.intensity * 0.5); // teinte bleu-gris, ~6 % du Soleil
  scene.add(ambient);

  // Lumière de la Terre
  const earthshine = new DirectionalLight(0x6a7fa8, sunLight.intensity * 0.05);
  earthshine.position.set(-sunLight.position.x, -sunLight.position.y, -sunLight.position.z);
  scene.add(earthshine);

  // --- Modèle du Soleil ---
  // MeshBasicMaterial : le Soleil EST la source de lumière, pas un objet éclairé par elle.
  // Avec un matériau sensible aux lumières, il aurait une "face cachée" comme la Lune — absurde pour une étoile.
  const geometry = new SphereGeometry(SUN_RADIUS, 32, 16);
  const material = new MeshBasicMaterial({
    color: 0xfff4e6,
    toneMapped: false, // garde un blanc franc, insensible au tone mapping/exposition de la scène
    depthWrite: false, // Empêche sun d'occulter son propre lensflare
  });

  // create Sun mesh
  const sun = new Mesh(geometry, material);
  sun.castShadow = false;
  sun.receiveShadow = false;

  // positionné exactement dans la direction d'où vient déjà sunLight, mais à la vraie distance
  const sunDirection = sunLight.position.clone().normalize();
  sun.position.copy(sunDirection).multiplyScalar(SUN_DISTANCE);

  // Lens flare
  const lensflare = new Lensflare();
  // distance 0 = à la position du Soleil ; réutilise createGlowTexture() du tour précédent
  lensflare.addElement(new LensflareElement(createGlowTexture(), 250, 0, material.color));
  sun.add(lensflare);

  scene.add(sun);

  return sun;
}