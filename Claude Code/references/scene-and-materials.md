# Scene, lighting and materials

## Contents
- Camera choices
- Environment lighting
- Light rig recipes
- Material recipes
- Textures
- Loading glTF models
- Ground, shadows, fog

## Camera choices
- `PerspectiveCamera(fov 35-50)` for product/hero looks (lower fov = more "lens", less distortion). 60+ feels game-like.
- Keep `near` as large and `far` as small as possible (0.1 / 100) to avoid z-fighting.
- Frame by distance: `dist = (objectHeight / 2) / Math.tan(THREE.MathUtils.degToRad(fov / 2))`, then multiply by ~1.4 for breathing room.

## Environment lighting
```js
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; // neutral studio, no files needed
// scene.background stays a flat color/gradient so the environment only lights, not shows
```
HDRI for brand-specific mood:
```js
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
new RGBELoader().load('studio.hdr', (tex) => {
  tex.mapping = THREE.EquirectangularReflectionMapping;
  scene.environment = tex; // optional: scene.background = tex; scene.backgroundBlurriness = 0.6;
});
```
Rotate environment per object with `material.envMap` + `scene.backgroundRotation` (newer versions) to control where highlights land. Use `material.envMapIntensity` to tune reflection strength (newer versions also have `scene.environmentIntensity`).

## Light rig recipes
- **Studio**: environment + `DirectionalLight` key (intensity 2-3, castShadow) at 45 deg up/side + `DirectionalLight` rim (colored, intensity 1.5) from behind.
- **Neon/cyber**: very dark environment (low `envMapIntensity` 0.2), 2-3 colored `PointLight`s near the object, bloom on emissive materials.
- **Soft daylight**: `HemisphereLight(sky, ground, 0.6)` + warm directional sun with long soft shadows + fog.

Shadow setup that stays sharp and cheap:
```js
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
Object.assign(key.shadow.camera, { left:-4, right:4, top:4, bottom:-4, near:0.5, far:20 }); // tight frustum
key.shadow.bias = -0.0005; key.shadow.normalBias = 0.02; key.shadow.radius = 4;
```

## Material recipes
| Look | Setup |
|---|---|
| Brushed metal | `MeshStandardMaterial({ metalness:1, roughness:0.35, color:0xcfd3d8 })` + roughness texture or anisotropy via `MeshPhysicalMaterial({ anisotropy:0.8 })` |
| Car paint / glossy plastic | `MeshPhysicalMaterial({ metalness:0.9, roughness:0.25, clearcoat:1, clearcoatRoughness:0.05 })` |
| Glass | `MeshPhysicalMaterial({ transmission:1, thickness:1.2, roughness:0.05, ior:1.5, attenuationColor, attenuationDistance })`. Needs objects behind it to refract. Costly: use on few meshes |
| Iridescent / soap | `MeshPhysicalMaterial({ iridescence:1, iridescenceIOR:1.3, roughness:0.1, metalness:0 })` |
| Fabric / velvet | `MeshPhysicalMaterial({ sheen:1, sheenRoughness:0.5, sheenColor, roughness:0.8 })` |
| Glow | `MeshStandardMaterial({ emissive:color, emissiveIntensity:3, toneMapped:false })` + bloom |
| Matte clay | `MeshStandardMaterial({ roughness:0.9, metalness:0 })` |
| Stylized toon | `MeshToonMaterial` + `gradientMap` (3-4 tones, `NearestFilter`) |

## Textures
```js
const loader = new THREE.TextureLoader();
const albedo = loader.load('albedo.jpg'); albedo.colorSpace = THREE.SRGBColorSpace;
const normal = loader.load('normal.jpg');           // linear
[albedo, normal].forEach(t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); });
```
- Power-of-two sizes, 1k-2k for most things. Prefer KTX2 (Basis) for large sets.
- Procedural alternatives (no files): `DataTexture`, `CanvasTexture` (draw gradients/noise on a 2D canvas), or shader-generated patterns.

## Loading glTF
```js
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
const draco = new DRACOLoader().setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/libs/draco/');
const gltf = new GLTFLoader().setDRACOLoader(draco).setMeshoptDecoder(MeshoptDecoder);
gltf.load('model.glb', ({ scene: model, animations }) => {
  model.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; o.material.envMapIntensity = 1; } });
  // center + normalize scale
  const box = new THREE.Box3().setFromObject(model);
  model.position.sub(box.getCenter(new THREE.Vector3()));
  model.scale.setScalar(2 / box.getSize(new THREE.Vector3()).length());
  scene.add(model);
});
```
Show a loading state with `THREE.LoadingManager` (`onProgress(url, loaded, total)`) and fade the canvas in when ready. Never assume a model file exists: if the user has none, build the hero from primitives/procedural geometry or point them to free sources (Poly Haven, Sketchfab CC, Khronos sample models).

## Ground, shadows, fog
- Shadow catcher: `new THREE.Mesh(new THREE.PlaneGeometry(20,20), new THREE.ShadowMaterial({ opacity:0.35 }))` rotated -90 deg on X, `receiveShadow = true`. Lets the page background show through.
- Dark infinite-floor look: large circle with radial-gradient `CanvasTexture` fading to background color, or `scene.fog = new THREE.Fog(bg, 6, 22)`.
