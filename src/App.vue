<script setup lang="ts">
import {
  Scene, Color, PerspectiveCamera, WebGLRenderer, PCFShadowMap, Mesh, Raycaster, Vector2, Group, Clock,
  type Object3DEventMap
} from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import {LANDING_SITES} from "@/constants.ts";
import type {LandingSite} from "@/interfaces.ts";
import {type Ref, ref} from "vue";
import createEarth from "@/functions/createEarth.ts";
import createMoon from "@/functions/createMoon.ts";
import createSun, {SUN_DISTANCE} from "@/functions/createSun.ts";
import createStars from "@/functions/createStars.ts";
import createFlag from "@/functions/createFlag.ts";
import createHalo, {HALO_SIZE} from "@/functions/createHalo.ts";

const selectedLandingSite: Ref<LandingSite|null> = ref(null);

// Set up scene
let scene = new Scene();
scene.background = new Color(0x000000);

// Set up camera
let camera = new PerspectiveCamera(60, innerWidth / innerHeight, 1, 1000);
camera.position.setScalar(3);
camera.far = SUN_DISTANCE * 1.05;
camera.updateProjectionMatrix();

// Set up renderer
let renderer = new WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = PCFShadowMap; // Optional for softer edges
document.body.appendChild(renderer.domElement);

// Handle window resize
window.addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

// Set up controls
let controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

// Slowly orbit around the moon until the user interacts
controls.autoRotate = true;
controls.autoRotateSpeed = 0.5;
const stopAutoRotate = () => {
  controls.autoRotate = false;
  controls.removeEventListener('start', stopAutoRotate);
};
controls.addEventListener('start', stopAutoRotate);

// Add planets and stars
const moon = createMoon(scene);
createSun(scene);
createEarth(scene);
createStars(scene);

// Add landing sites markers
const flags: Group<Object3DEventMap>[] = []
LANDING_SITES.forEach(landingSite => {
  const flag = createFlag(landingSite);
  moon.add(flag);
  flags.push(flag);
})

// Halo highlighting the selected flag
const halo = createHalo();

function selectFlag(flag: Group<Object3DEventMap> | null) {
  halo.removeFromParent();
  selectedLandingSite.value = flag ? flag.userData as LandingSite : null;
  if (flag) {
    flag.add(halo);
  }
}

// Mouse click
// find intersections
var raycaster = new Raycaster();
var mouse = new Vector2();

// mouse listener
document.addEventListener( 'mousedown', function( event ) {

  // Ignore clicks inside the panel (links, scrollbar…)
  if (event.target !== renderer.domElement) return;

  var rect = renderer.domElement.getBoundingClientRect();
  mouse.x = ( ( event.clientX - rect.left ) / ( rect.width - rect.left ) ) * 2 - 1;
  mouse.y = - ( ( event.clientY - rect.top ) / ( rect.bottom - rect.top) ) * 2 + 1;

  raycaster.setFromCamera( mouse, camera );

  const intersects = raycaster.intersectObjects( flags );

  // The hit object is the pole or the flag mesh: its parent is the flag group
  const flag = intersects[0]?.object.parent as Group<Object3DEventMap> | undefined;
  selectFlag(flag ?? null);

}, false );

// Panel formatting helpers
const formatDate = (isoDate: string) =>
  new Date(isoDate).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const formatCoordinates = (lat: number, lon: number) =>
  `${Math.abs(lat).toFixed(2)}° ${lat >= 0 ? 'N' : 'S'}, ${Math.abs(lon).toFixed(2)}° ${lon >= 0 ? 'E' : 'O'}`;

// Animation loop
renderer.setAnimationLoop((time) => {
  halo.scale.setScalar(HALO_SIZE * (1 + 0.15 * Math.sin(time / 300))); // pulsation
  controls.update();
  renderer.render(scene, camera);
});
</script>

<template>
  <div v-if="selectedLandingSite" class="landing-site">
    <h2>{{selectedLandingSite.name}}</h2>
    <small>{{selectedLandingSite.type}}</small>

    <dl>
      <dt>Date</dt>
      <dd>{{formatDate(selectedLandingSite.date)}}</dd>
      <dt>Agence</dt>
      <dd>{{selectedLandingSite.agency}}</dd>
      <dt>Lieu</dt>
      <dd>{{selectedLandingSite.region}}</dd>
      <dt>Coord.</dt>
      <dd>{{formatCoordinates(selectedLandingSite.lat, selectedLandingSite.lon)}}</dd>
    </dl>

    <template v-if="selectedLandingSite.crew">
      <h3>Équipage</h3>
      <ul>
        <li v-for="member in selectedLandingSite.crew" :key="member">{{member}}</li>
      </ul>
    </template>

    <h3>Mission</h3>
    <p>{{selectedLandingSite.description}}</p>

    <hr>
    <p>
      <a :href="selectedLandingSite.wikipedia" target="_blank" rel="noopener">{{selectedLandingSite.name}} - Wikipédia</a>
    </p>
  </div>
</template>
