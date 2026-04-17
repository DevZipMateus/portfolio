import * as THREE from 'three';

const container = document.getElementById('hero-bg');
if (!container) throw new Error('hero-bg não encontrado');

let w = container.offsetWidth;
let h = container.offsetHeight;

// --- CENA ---
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);
scene.fog = new THREE.Fog(0x000000, 1, 15);

const camera = new THREE.PerspectiveCamera(75, w / h, 0.1, 1000);
camera.position.set(0, 1.5, 5);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(w, h);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
container.appendChild(renderer.domElement);

// --- GRID ---
const gridHelper = new THREE.GridHelper(20, 20, 0x00ff88, 0x002211);
scene.add(gridHelper);

// --- NÚCLEO ---
const geometry = new THREE.OctahedronGeometry(1, 0);
const material = new THREE.MeshStandardMaterial({
  color: 0x00ff88,
  emissive: 0x00ff88,
  emissiveIntensity: 0.5,
  wireframe: true
});
const core = new THREE.Mesh(geometry, material);
core.position.y = 1.5;
scene.add(core);

// --- ANEL EXTERNO ---
const ringGeo = new THREE.TorusGeometry(1.6, 0.02, 8, 60);
const ringMat = new THREE.MeshStandardMaterial({
  color: 0x8800ff,
  emissive: 0x8800ff,
  emissiveIntensity: 0.6
});
const ring = new THREE.Mesh(ringGeo, ringMat);
ring.position.y = 1.5;
ring.rotation.x = Math.PI / 2;
scene.add(ring);

// --- ILUMINAÇÃO ---
const purpleLight = new THREE.PointLight(0x8800ff, 2, 10);
purpleLight.position.set(-2, 2, 2);
scene.add(purpleLight);

const greenLight = new THREE.PointLight(0x00ff88, 2, 10);
greenLight.position.set(2, 2, 2);
scene.add(greenLight);

scene.add(new THREE.AmbientLight(0x001100, 0.5));

// --- MOUSE ---
let mouseX = 0, mouseY = 0;
window.addEventListener('mousemove', e => {
  mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
  mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
}, { passive: true });

// --- ANIMAÇÃO ---
function animate() {
  requestAnimationFrame(animate);
  core.rotation.y += 0.01;
  core.rotation.z += 0.005;
  ring.rotation.z += 0.008;
  camera.position.x += (mouseX - camera.position.x) * 0.05;
  camera.position.y += (-mouseY + 1.5 - camera.position.y) * 0.05;
  camera.lookAt(core.position);
  renderer.render(scene, camera);
}
animate();

// --- RESIZE ---
window.addEventListener('resize', () => {
  w = container.offsetWidth;
  h = container.offsetHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
}, { passive: true });
