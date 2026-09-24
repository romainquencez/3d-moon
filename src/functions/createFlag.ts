import {
  CylinderGeometry, MeshPhongMaterial, Mesh, SRGBColorSpace, DoubleSide, PlaneGeometry, Group, Vector3,
  TextureLoader, MeshBasicMaterial, type Object3DEventMap
} from 'three';
import {MOON_RADIUS} from "@/functions/createMoon.ts";
import latLongToVector3 from "@/functions/latLongToVector3.ts";
import type {LandingSite} from "@/interfaces.ts";

export const FLAG_POLE_HEIGHT: number = MOON_RADIUS * 0.08; // exagéré volontairement (voir note plus bas)

export default function createFlag(landingSite: LandingSite): Group<Object3DEventMap> {
  const flagPosition = latLongToVector3(landingSite.lat, landingSite.lon, MOON_RADIUS);
  const flagUp = flagPosition.clone().normalize(); // = la normale de la surface à cet endroit précis

  // --- Hampe + tissu ---
  const poleHeight = FLAG_POLE_HEIGHT;
  const poleRadius = poleHeight * 0.015;

  const poleGeometry = new CylinderGeometry(poleRadius, poleRadius, poleHeight, 8);
  const poleMaterial = new MeshPhongMaterial({ color: 0xcccccc, specular: 0x222222, shininess: 30 });
  const pole = new Mesh(poleGeometry, poleMaterial);
  pole.position.y = poleHeight / 2; // base de la hampe à l'origine du groupe

  const flagWidth = poleHeight * 0.6;
  const flagHeight = poleHeight * 0.4;

  const textureLoader = new TextureLoader();
  const flagTexture = textureLoader.load(`${import.meta.env.BASE_URL}${landingSite.flag}.png`);
  flagTexture.colorSpace = SRGBColorSpace;

  const flagMaterial = new MeshBasicMaterial({
    map: flagTexture,
    transparent: true,
    side: DoubleSide, // sinon invisible vu de dos
  });
  const flagMesh = new Mesh(new PlaneGeometry(flagWidth, flagHeight), flagMaterial);
  flagMesh.position.set(flagWidth / 2, poleHeight - flagHeight / 2, 0); // accroché par son bord gauche, près du sommet
  flagMesh.userData = landingSite;

  const flagGroup = new Group();
  flagGroup.userData = landingSite; // permet de retrouver le site en cliquant sur la hampe
  flagGroup.add(pole, flagMesh);

  // oriente le groupe pour que la hampe (axe local Y) pointe le long de la normale à la surface à cet endroit
  flagGroup.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), flagUp);
  flagGroup.position.copy(flagPosition);

  return flagGroup;
}