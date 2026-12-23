# Performance, mobile and lifecycle

## Contents
- Budgets
- Reduce draw calls
- Reduce fill-rate and shader cost
- Assets
- Adaptive quality
- Lifecycle and disposal
- Debugging

## Budgets (rule of thumb for 60 fps on mid-range mobile)
- Draw calls < 100, triangles < 300k (hero models 50-150k), textures <= 2k, total GPU memory modest.
- Shadow-casting lights: 1. Transmission/glass meshes: 1-3. Post passes: 2-4.
- Pixel ratio cap: 2 desktop, 1.5 mobile.

## Reduce draw calls
- Repeated objects -> `InstancedMesh` (update with `setMatrixAt` + `instanceMatrix.needsUpdate = true`; per-instance color via `setColorAt`).
- Static scenes -> `BufferGeometryUtils.mergeGeometries` or `BatchedMesh`.
- Share materials and geometries between meshes; never clone per object unless needed.
- Reuse temp objects in loops (`const dummy = new THREE.Object3D()`, module-level `Vector3`s). No `new` inside `update`.

## Reduce fill-rate and shader cost
- Large transparent overlapping quads and full-screen effects are the usual bottleneck, not triangle count.
- Cheaper alternatives: baked/fake shadows (blurred plane), `Fog` instead of volumetrics, lower-res bloom, fewer lights (use environment).
- `renderer.shadowMap.autoUpdate = false` + `needsUpdate = true` when the shadow-casting scene is static.
- `object.matrixAutoUpdate = false` for static objects (call `updateMatrix()` once).
- Frustum culling is on by default; for instanced/shader-displaced meshes, enlarge bounding sphere if things vanish.

## Assets
- glTF/GLB with Draco or Meshopt compression (`gltf-transform optimize in.glb out.glb --compress draco --texture-compress webp`).
- Textures as KTX2 (UASTC/ETC1S) or compressed WebP/JPG, resized to what is visible.
- Lazy-load heavy assets after first paint; show a lightweight placeholder/gradient first; use `LoadingManager` for progress UI.

## Adaptive quality
```js
let quality = 1; const samples = [];
function adapt(dt) { samples.push(dt); if (samples.length < 90) return;
  const avg = samples.reduce((a, b) => a + b) / samples.length; samples.length = 0;
  if (avg > 1 / 45 && quality > 0.5) { quality -= 0.25; renderer.setPixelRatio(Math.min(devicePixelRatio, 2) * quality); resize(); }
}
```
Also lower particle counts via `geometry.setDrawRange(0, count * quality)` and drop bloom when quality < 0.75.

## Lifecycle and disposal
```js
function destroy() {
  renderer.setAnimationLoop(null);
  removeEventListener('resize', onResize); /* remove other listeners */
  scene.traverse(o => { if (o.isMesh || o.isPoints || o.isLine) { o.geometry?.dispose();
    [].concat(o.material).forEach(m => { Object.values(m).forEach(v => v?.isTexture && v.dispose()); m.dispose(); }); } });
  composer?.dispose?.(); controls?.dispose(); renderer.dispose(); renderer.domElement.remove();
}
```
Pause when hidden:
```js
new IntersectionObserver(([e]) => renderer.setAnimationLoop(e.isIntersecting ? loop : null)).observe(canvas);
document.addEventListener('visibilitychange', () => document.hidden ? renderer.setAnimationLoop(null) : renderer.setAnimationLoop(loop));
```

## Debugging
- `renderer.info.render.calls/triangles` and `renderer.info.memory.geometries/textures` (should not grow over time).
- Add `stats.js` or `lil-gui` (both in addons: `three/addons/libs/stats.module.js`, `.../lil-gui.module.min.js`) during development, remove for delivery.
- Black objects: missing environment/lights, wrong normals, or material side. White-washed: exposure/tone mapping or double sRGB conversion.
- Blank canvas: canvas has zero size (CSS), camera inside object, or exception in shader (check console for GLSL error).
