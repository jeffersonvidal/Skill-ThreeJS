import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import './style.css';

const stage = document.querySelector('#stage');
const status = document.querySelector('#status');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
} catch {
  status.textContent = 'A visualização 3D não está disponível neste dispositivo.';
  stage.classList.add('fallback');
  throw new Error('WebGL indisponível');
}
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
stage.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x080e20);
const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
camera.position.set(0, 1.2, 6);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.enablePan = false;
controls.minDistance = 3;
controls.maxDistance = 12;
scene.add(new THREE.HemisphereLight(0xbfdfff, 0x251343, 2));
for (const [color, x, y, z, intensity] of [
  [0x69dbff, 3, 4, 3, 5], [0xff55aa, -4, 1, 1, 4], [0x736aff, 0, -2, -3, 3]
]) {
  const light = new THREE.PointLight(color, intensity, 25);
  light.position.set(x, y, z);
  scene.add(light);
}
const material = new THREE.MeshPhysicalMaterial({
  color: 0x65c8f5, metalness: 0.72, roughness: 0.22,
  clearcoat: 1, clearcoatRoughness: 0.15, iridescence: 0.7
});
const sculpture = new THREE.Mesh(new THREE.TorusKnotGeometry(0.9, 0.29, 256, 32), material);
scene.add(sculpture);
const waveGeometry = new THREE.PlaneGeometry(5, 5, 100, 100);
waveGeometry.rotateX(-Math.PI / 2);
const wave = new THREE.Mesh(waveGeometry, new THREE.MeshStandardMaterial({
  color: 0x32daca, metalness: 0.35, roughness: 0.3, side: THREE.DoubleSide
}));
wave.visible = false;
scene.add(wave);
const count = 3500;
const positions = new Float32Array(count * 3);
for (let i = 0; i < count; i++) {
  const a = Math.random() * Math.PI * 2;
  const r = 0.7 + Math.random() * 1.6;
  positions.set([Math.cos(a) * r, (Math.random() - 0.5) * 1.8, Math.sin(a) * r], i * 3);
}
const particlesGeometry = new THREE.BufferGeometry();
particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
const particles = new THREE.Points(particlesGeometry, new THREE.PointsMaterial({
  color: 0x70dfff, size: 0.035, transparent: true, opacity: 0.85,
  blending: THREE.AdditiveBlending, depthWrite: false
}));
particles.visible = false;
scene.add(particles);
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
composer.addPass(new UnrealBloomPass(new THREE.Vector2(1, 1), 0.45, 0.4, 0.85));
composer.addPass(new OutputPass());

let mode = 'material';
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let paused = reduced.matches;
let time = 0, last = null;
const pause = document.querySelector('#pause');
function updatePause() { pause.textContent = paused ? 'Animar' : 'Pausar'; }
updatePause();
pause.addEventListener('click', () => { paused = !paused; updatePause(); });
reduced.addEventListener('change', e => { paused = e.matches; updatePause(); });
document.querySelectorAll('[data-mode]').forEach(button => {
  button.addEventListener('click', () => {
    mode = button.dataset.mode;
    sculpture.visible = mode === 'material';
    wave.visible = mode === 'ondas';
    particles.visible = mode === 'particulas';
    document.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    status.textContent = 'Efeito selecionado: ' + button.textContent;
  });
});
function resize() {
  const w = Math.max(stage.clientWidth, 1), h = Math.max(stage.clientHeight, 1);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  composer.setSize(w, h);
}
new ResizeObserver(resize).observe(stage);
resize();
const vertices = waveGeometry.attributes.position;
renderer.setAnimationLoop(ms => {
  const dt = last === null ? 0 : Math.min((ms - last) / 1000, 0.05);
  last = ms;
  if (document.hidden) return;
  if (!paused) time += dt;
  sculpture.rotation.set(0.2 * Math.sin(time * 0.5), time * 0.3, 0.12);
  particles.rotation.y = time * 0.22;
  if (mode === 'ondas' && !paused) {
    for (let i = 0; i < vertices.count; i++) {
      const x = vertices.getX(i), z = vertices.getZ(i);
      vertices.setY(i, 0.23 * Math.sin(2.5 * x + time) * Math.cos(2.5 * z - time));
    }
    vertices.needsUpdate = true;
    waveGeometry.computeVertexNormals();
  }
  controls.update();
  composer.render();
});
