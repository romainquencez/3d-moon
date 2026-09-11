<script setup lang="ts">
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import addMarker from "@/addMarker.ts";
import {LANDING_SITES, MOON_RADIUS} from "@/constants.ts";
import type {LandingSite} from "@/interfaces.ts";
import {type Ref, ref} from "vue";

const selectedLandingSite: Ref<LandingSite|null> = ref(null);

// Set up scene
let scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);

// Set up camera
const width = 600;
const height = window.innerHeight
let camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 1, 1000);
camera.position.setScalar(30);

// Set up renderer
let renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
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

// Add lights
let light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(5, 5, 5);
scene.add(light, new THREE.AmbientLight(0xffffff, 0.5));

// Texture loader
const textureLoader = new THREE.TextureLoader();

// Moon
const moonGeometry = new THREE.SphereGeometry(MOON_RADIUS, 54, 54);
const moonMaterial = new THREE.MeshPhongMaterial({
  shininess: 10,
  map: textureLoader.load('/moon.jpg')
});
moonMaterial.map.encoding = THREE.sRGBEncoding;
const moon = new THREE.Mesh(moonGeometry, moonMaterial);

// Allow the moon to cast and receive shadows
moon.castShadow = true;
moon.receiveShadow = true;

scene.add(moon);

// Shadows
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap; // Optional for softer edges

// Sun light source
const sunLight = new THREE.DirectionalLight(0xffffff, 1.0);
sunLight.position.set(50, 50, 50);
sunLight.castShadow = true;

// Optimize shadow resolution and camera bounds
sunLight.shadow.mapSize.width = 2048;
sunLight.shadow.mapSize.height = 2048;
sunLight.shadow.camera.near = 0.5;
sunLight.shadow.camera.far = 500;
scene.add(sunLight);

// Add landing sites markers
const markers: THREE.Mesh[] = []
LANDING_SITES.forEach(landingSite => {
  const marker = addMarker(landingSite);
  moon.add(marker); // Add the marker as a CHILD of the moon object
  markers.push(marker);
})

// Stars
const starsGeometry = new THREE.BufferGeometry();
const starsMaterial = new THREE.PointsMaterial({ color: 0xFFFFFF, size: 1 });

const starsVertices = [];
for (let i = 0; i < 5000; i++) {
  const x = (Math.random() - 0.5) * 2000;
  const y = (Math.random() - 0.5) * 2000;
  const z = (Math.random() - 0.5) * 2000;
  starsVertices.push(x, y, z);
}

starsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starsVertices, 3));
const stars = new THREE.Points(starsGeometry, starsMaterial);
scene.add(stars);

// Mouse click
// find intersections
var raycaster = new THREE.Raycaster();
var mouse = new THREE.Vector2();

// mouse listener
document.addEventListener( 'mousedown', function( event ) {

  var rect = renderer.domElement.getBoundingClientRect();
  mouse.x = ( ( event.clientX - rect.left ) / ( rect.width - rect.left ) ) * 2 - 1;
  mouse.y = - ( ( event.clientY - rect.top ) / ( rect.bottom - rect.top) ) * 2 + 1;

  raycaster.setFromCamera( mouse, camera );

  const intersects = raycaster.intersectObjects( markers );

  if ( intersects.length > 0 ) {

    const mesh = intersects[0]?.object;
    selectedLandingSite.value = mesh?.userData;

  } else {
    selectedLandingSite.value = null;
  }

}, false );

// Animation loop
renderer.setAnimationLoop(() => {
  controls.update();

  // Rotate Moon on its axis
  //moon.rotation.y += 0.001;

  renderer.render(scene, camera);
});

// Modal
const modal = ref();

</script>

<template>
  <div v-if="selectedLandingSite" class="landing-site" @click="event => event?.preventDefault()">
    <h2>{{selectedLandingSite.name}}</h2>
    <p>Année : {{selectedLandingSite.year}}</p>
    <p>
      <a :href="selectedLandingSite.wikipedia">{{selectedLandingSite.name}} - Wikipédia</a>
    </p>
  </div>
</template>
