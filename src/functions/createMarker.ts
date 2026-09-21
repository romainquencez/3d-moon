import {SphereGeometry, MeshBasicMaterial, Mesh} from "three";
import type {LandingSite} from "@/interfaces.ts";
import {MOON_RADIUS} from "@/functions/createMoon.ts";
import latLongToVector3 from "@/functions/latLongToVector3.ts";

export default function createMarker(landingSite: LandingSite) {
  const geometry = new SphereGeometry(0.025, 16, 16);
  const material = new MeshBasicMaterial({ color: 0xFFFFFF });
  const marker = new Mesh(geometry, material);

  marker.userData = landingSite

  marker.position.copy(latLongToVector3(landingSite.lat, landingSite.lon, MOON_RADIUS * 1.01)); // Position the marker using Moon's radius (e.g., radius 2, at lat 20, lon 40)
  return marker;
}