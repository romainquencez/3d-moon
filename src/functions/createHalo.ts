import {AdditiveBlending, Sprite, SpriteMaterial} from "three";
import createGlowTexture from "@/functions/createGlowTexture.ts";
import {FLAG_POLE_HEIGHT} from "@/functions/createFlag.ts";

export const HALO_SIZE: number = FLAG_POLE_HEIGHT * 2.5;

export default function createHalo(): Sprite {
  const material = new SpriteMaterial({
    map: createGlowTexture(),
    blending: AdditiveBlending,
    transparent: true,
    depthWrite: false, // ne masque pas le drapeau ni la surface
  });

  const halo = new Sprite(material);
  halo.position.y = FLAG_POLE_HEIGHT * 0.6; // centré sur le drapeau (repère local du groupe)
  halo.scale.setScalar(HALO_SIZE);
  halo.raycast = () => {}; // ne capte pas les clics destinés aux drapeaux voisins

  return halo;
}
