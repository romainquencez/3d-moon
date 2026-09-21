import { Vector3 } from "three";

export default function latLongToVector3(lat: number, lon: number, radius: number, heightOffset = 0) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const r = radius + heightOffset;

  const x = -(r * Math.sin(phi) * Math.cos(theta));
  const z = (r * Math.sin(phi) * Math.sin(theta));
  const y = (r * Math.cos(phi));

  return new Vector3(x, y, z);
}