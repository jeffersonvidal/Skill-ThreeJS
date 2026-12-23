# Shaders, particles and post-processing

## Contents
- ShaderMaterial skeleton
- Useful GLSL snippets
- GPU particles
- Extending built-in materials
- Post-processing pipeline
- Custom full-screen pass

## ShaderMaterial skeleton
```js
const material = new THREE.ShaderMaterial({
  uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color('#5ac8fa') } },
  vertexShader: /* glsl */`
    varying vec2 vUv; varying vec3 vNormal;
    void main() { vUv = uv; vNormal = normalMatrix * normal;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */`
    uniform float uTime; uniform vec3 uColor; varying vec2 vUv; varying vec3 vNormal;
    void main() {
      float fres = pow(1.0 - abs(dot(normalize(vNormal), vec3(0.,0.,1.))), 2.5);
      gl_FragColor = vec4(uColor * (0.2 + fres), 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
});
// update: material.uniforms.uTime.value = t;
```
Without the two includes, colors look different from the rest of the scene. Update uniforms, never recreate the material.

## Useful GLSL snippets
```glsl
// cheap hash + value noise
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
// fresnel rim
float fresnel(vec3 n, vec3 v, float p){ return pow(1.0 - clamp(dot(normalize(n), normalize(v)), 0., 1.), p); }
// remap
float remap(float v, float a, float b, float c, float d){ return c + (v - a) * (d - c) / (b - a); }
```
For production-grade noise (simplex/curl) paste a known implementation (e.g. Ashima/Stefan Gustavson simplex noise) rather than inventing one.

## GPU particles
- One `THREE.Points` with `BufferGeometry`; attributes for start position, target position, random seed. All motion lives in the vertex shader, so 100k+ particles cost almost nothing on the CPU.
- `gl_PointSize = size * pixelRatio * (1.0 / -mvPosition.z)` for perspective-correct size. Pass `renderer.getPixelRatio()` as a uniform, update on resize.
- Soft round sprite in fragment: `d = length(gl_PointCoord - .5); if (d > .5) discard; alpha = pow(smoothstep(.5, 0., d), 2.)`.
- `transparent: true, depthWrite: false, blending: THREE.AdditiveBlending` gives glow without bloom.
- Interaction: raycast the pointer onto a plane facing the camera, convert to the points' local space (`points.worldToLocal`), send as uniform, repel/attract in shader.
- Morphing: two position attributes + `uMorph` uniform damped between 0 and 1. Sample shapes with `MeshSurfaceSampler` (addons) to morph into any mesh/logo.
- Need simulation (flocking, fluids, trails)? Use GPGPU: `GPUComputationRenderer` from addons, positions stored in a float texture.

## Extending built-in materials (keep PBR, add effects)
```js
material.onBeforeCompile = (shader) => {
  shader.uniforms.uTime = { value: 0 }; material.userData.shader = shader;
  shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>',
    `#include <begin_vertex>
     transformed += normal * sin(position.y * 6.0 + uTime) * 0.05;`)
    .replace('void main() {', 'uniform float uTime;\nvoid main() {');
};
// update: if (material.userData.shader) material.userData.shader.uniforms.uTime.value = t;
```
This keeps lighting, shadows and environment working. Use it for wobble, dissolve, wind, holographic scanlines. If the object casts shadows and is deformed, also give it a matching `customDepthMaterial`.

## Post-processing pipeline
```js
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.6 /*strength*/, 0.8 /*radius*/, 0.85 /*threshold*/));
composer.addPass(new OutputPass()); // tone mapping + sRGB. Always last.
```
- Resize: `composer.setSize(w, h)` and `composer.setPixelRatio(dpr)`.
- Bloom: threshold 0.8-0.95 so only emissive/highlight areas glow. Materials with emissive > 1 (and `toneMapped:false`) bloom strongest.
- Other useful passes: `BokehPass` (depth of field, heavy), `FilmPass`/grain, `SMAAPass` (antialiasing when using composer: set `antialias:false` and add SMAA, or render target `samples = 4`), `ShaderPass` for custom effects (vignette, chromatic aberration, RGB shift).
- Budget: 2-4 passes. Disable bloom on low-end/mobile detection (`renderer.capabilities`, `navigator.hardwareConcurrency`, or measured fps).

## Custom full-screen pass
```js
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
const Vignette = { uniforms: { tDiffuse: { value: null }, uAmount: { value: 0.35 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uAmount; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv); float d = distance(vUv, vec2(.5));
      c.rgb *= smoothstep(.85, .25, d * (1. + uAmount)); gl_FragColor = c; }` };
composer.insertPass(new ShaderPass(Vignette), composer.passes.length - 1); // before OutputPass
