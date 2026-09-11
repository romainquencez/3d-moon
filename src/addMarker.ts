import * as THREE from "three";
import latLongToVector3 from "@/latLongToVector3.ts";
import { MOON_RADIUS } from "@/constants.ts";
import type {LandingSite} from "@/interfaces.ts";

export default function addMarker(landingSite: LandingSite) {
  const markerGeometry = new THREE.SphereGeometry(0.05, 16, 16);
  const markerMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 });
  const marker = new THREE.Mesh(markerGeometry, markerMaterial);

  marker.userData = landingSite

  marker.position.copy(latLongToVector3(landingSite.lat, landingSite.lon, MOON_RADIUS)); // Position the marker using Moon's radius (e.g., radius 2, at lat 20, lon 40)
  return marker;
}