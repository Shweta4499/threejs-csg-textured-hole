import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { CSG } from "three-csg-ts";

// === Scene Setup ===
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x111111);

const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(25, 25, 40);

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  canvas: document.querySelector("#app") as HTMLCanvasElement,
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;

// === Controls ===
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

// === Lights ===
scene.add(new THREE.AmbientLight(0xffffff, 0.6));
const dirLight = new THREE.DirectionalLight(0xffffff, 1);
dirLight.position.set(10, 20, 10);
dirLight.castShadow = true;
scene.add(dirLight);

// === Texture Loader (for cube only) ===
const textureLoader = new THREE.TextureLoader();
const cubeTexture = textureLoader.load("/wall.png"); // 👈 your cube texture path

// Optional texture setup
cubeTexture.wrapS = cubeTexture.wrapT = THREE.RepeatWrapping;
cubeTexture.repeat.set(1, 1);

// === Parameters ===
const width = 20;
const height = 20;
const depthRect = 20;
const holeRadius = 8;
const holeDepth = 15;

// === 1️⃣ Create Rectangle Block (cube) ===
const rectShape = new THREE.Shape();
rectShape.moveTo(-width / 2, -height / 2);
rectShape.lineTo(width / 2, -height / 2);
rectShape.lineTo(width / 2, height / 2);
rectShape.lineTo(-width / 2, height / 2);
rectShape.closePath();

const rectGeometry = new THREE.ExtrudeGeometry(rectShape, { depth: depthRect, bevelEnabled: false });

// 🧱 Apply texture on cube material
const rectMaterial = new THREE.MeshStandardMaterial({
  map: cubeTexture, // 👈 texture applied here
  metalness: 0.2,
  roughness: 0.8,
});
const rectMesh = new THREE.Mesh(rectGeometry, rectMaterial);
rectMesh.castShadow = true;
rectMesh.receiveShadow = true;

// === 2️⃣ Create Circle Hole ===
const circleShape = new THREE.Shape();
circleShape.absarc(0, 0, holeRadius, 0, Math.PI * 2, false);
const circleGeometry = new THREE.ExtrudeGeometry(circleShape, { depth: holeDepth, bevelEnabled: false });
const circleMesh = new THREE.Mesh(circleGeometry, new THREE.MeshStandardMaterial());
circleMesh.position.z = 0;

// === 3️⃣ Subtract the hole from cube ===
const rectCSG = CSG.fromMesh(rectMesh);
const circleCSG = CSG.fromMesh(circleMesh);
const holedCubeCSG = rectCSG.union(circleCSG);

const holedCube = CSG.toMesh(
  holedCubeCSG,
  new THREE.Matrix4(),
  new THREE.MeshStandardMaterial({
    map: cubeTexture, // ✅ Texture still applies after CSG
    metalness: 0.2,
    roughness: 0.8,
  })
);
holedCube.castShadow = true;
holedCube.receiveShadow = true;
scene.add(holedCube);

// === 4️⃣ Cylinder with Simple Color ===
const cylinderHeight = holeDepth - 4;
const cylinderGeometry = new THREE.CylinderGeometry(holeRadius, holeRadius, cylinderHeight, 64);
const cylinderMaterial = new THREE.MeshStandardMaterial({
  color: 0xff4081, // simple pink color
  metalness: 0.7,
  roughness: 0.3,
});
const cylinder = new THREE.Mesh(cylinderGeometry, cylinderMaterial);
cylinder.castShadow = true;
cylinder.receiveShadow = true;

cylinder.position.z = 8;
cylinder.rotation.x = Math.PI / 2;

scene.add(cylinder);

// === Resize Handling ===
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// === Animation Loop ===
function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();
