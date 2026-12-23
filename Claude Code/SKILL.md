---
name: threejs-pro
description: Build professional, high-end 3D web experiences and animations with Three.js (WebGL) - product showcases, hero sections, scroll-driven storytelling, particle systems, custom GLSL shaders, PBR materials, post-processing (bloom, DOF), glTF model loading, and interactive 3D scenes. Use this skill whenever the user mentions Three.js, three.js, WebGL, 3D on the web, 3D scenes, 3D animation, 3D hero/landing page, product configurator, particles, shaders, GLSL, glTF/GLB, orbit controls, or wants any 3D element or "wow effect" inside a website, even if they never say "Three.js" explicitly.
---

# Three.js Pro

Create 3D web experiences that look art-directed, run at 60 fps and clean up after themselves. Most amateur Three.js output fails for the same few reasons: wrong color management, flat lighting, linear/abrupt motion, no resize/DPR handling and heavy scenes. This skill exists to avoid those.

## Workflow

1. **Clarify the art direction in one line** before coding: subject, mood (dark/luxury, playful, techy, organic), palette (max 3 colors + neutrals), and motion style (calm/slow vs. energetic). If the user gave none, choose one and state it.
2. **Pick the delivery mode** (see below).
3. **Start from `assets/templates/base.html`** and adapt. It already has the correct renderer setup, resize, damping loop, reduced-motion and WebGL-failure fallback.
4. **Layer in quality**: environment lighting -> materials -> shadows -> motion -> post-processing (last, sparingly).
5. **Check the checklist** at the bottom before delivering.

Read the relevant reference only when needed:

| Need | Read |
|---|---|
| Renderer, color, lights, PBR materials, HDR/environment, models | `references/scene-and-materials.md` |
| Intro animations, easing, damping, scroll-driven, GSAP, AnimationMixer | `references/animation.md` |
| GLSL shaders, particles, post-processing, bloom, custom effects | `references/shaders-and-postprocessing.md` |
| Performance, mobile, disposal, instancing, loading models | `references/performance.md` |

Working examples to copy patterns from (all single-file, runnable by opening in a browser):
- `assets/examples/01-product-showcase.html` - PBR hero object, environment lighting, soft shadows, bloom, color configurator, intro dolly.
- `assets/examples/02-particles-shader.html` - 60k GPU particles, custom GLSL, mouse interaction, morph between shapes.
- `assets/examples/03-scroll-journey.html` - scroll-driven camera along a spline, glass material, instanced field, text reveals.

## Delivery modes

- **A. Single HTML file (default for demos, landing sections, artifacts).** Use an `importmap` pointing to a pinned jsDelivr build: `three@0.160.0` and `three/addons/`. Zero build step. If the host environment only allows cdnjs globals (e.g. Claude's artifact preview with `three r128`), use the global build instead and note that `OrbitControls`, `CapsuleGeometry`, `EffectComposer` etc. are not available there; either write minimal controls by hand or publish as a hosted page where the importmap works.
- **B. Vite + npm (real projects).** `npm create vite@latest`, `npm i three`, import from `three` and `three/addons/...`. Put models in `public/`, compress with Draco/Meshopt/KTX2 (see performance reference).
- **C. React Three Fiber.** Only if the user's project is already React. Same principles apply (color management, DPR cap, damping), expressed through `@react-three/fiber` and `drei`.

Always pin an exact version. Never use `@latest`.

## Non-negotiable setup (and why)

```js
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // 3x DPR phones melt GPUs for no visible gain
renderer.outputColorSpace = THREE.SRGBColorSpace;             // default in recent versions; keep explicit
renderer.toneMapping = THREE.ACESFilmicToneMapping;           // filmic roll-off is what makes highlights look expensive
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
```

- **Color management**: color textures (albedo/emissive) get `texture.colorSpace = THREE.SRGBColorSpace`; data textures (normal, roughness, metalness, AO) stay linear. Hex colors in `THREE.Color` are already treated as sRGB. Wrong here = washed-out or muddy image.
- **Environment lighting first**: PBR materials need something to reflect. Use `RoomEnvironment` through `PMREMGenerator` for a no-asset studio look, or an `.hdr`/`.exr` via `RGBELoader`/`EXRLoader` for brand-specific looks. Direct lights then only add shape (a key light with shadow, a rim light).
- **Resize**: update camera aspect + `updateProjectionMatrix()`, renderer size, and composer size. Prefer sizing to the canvas container, not always `window`.
- **Frame-rate independent motion**: use `clock.getDelta()` and exponential damping `1 - Math.exp(-k * dt)` instead of fixed per-frame lerp factors, so motion feels identical at 60 and 144 Hz.
- **Cleanup**: on teardown call `geometry.dispose()`, `material.dispose()`, `texture.dispose()`, `renderer.dispose()`, stop the loop and remove listeners (matters in SPAs).

## What makes it look professional

- **Restraint in palette and objects.** One hero object with excellent material beats fifty mediocre ones. Dark, desaturated backgrounds make emissive/bloom accents pop.
- **Material realism**: use `MeshPhysicalMaterial` for hero objects (`clearcoat`, `transmission`, `iridescence`, `sheen`) and `MeshStandardMaterial` elsewhere. Roughness between 0.15 and 0.6 reads as "real"; perfect 0 or 1 looks CG. Add subtle roughness/normal variation with a texture when the surface should feel physical.
- **Three-point depth**: environment + one shadow-casting key light + a colored rim/back light. Add a ground/contact shadow so objects sit in the world.
- **Atmosphere**: `scene.fog` matching the background, slight vignette in CSS, subtle grain or bloom threshold > 0.8 so only highlights glow.
- **Motion principles**: ease in/out always (never linear), overshoot sparingly, stagger multiple elements, idle micro-motion (slow float/rotation) so the scene feels alive, intro animation 1.5-2.5 s, pointer parallax with damping.
- **Typography and layout in HTML/CSS** over the canvas. Do not render UI text in WebGL unless required.

## Accessibility and robustness

- Respect `prefers-reduced-motion`: disable autoplay rotation/parallax, shorten intros.
- Detect WebGL failure and show a static fallback (image or message); wrap renderer creation in try/catch.
- Pause the loop when the tab is hidden or the canvas is off-screen (`IntersectionObserver`, `document.visibilityState`).
- Give the canvas `aria-hidden="true"` when decorative, or an `aria-label` when it conveys content.

## Common pitfalls

- `scene.environment` not set -> metals render black.
- Forgetting `texture.colorSpace` -> colors off.
- Using `MeshBasicMaterial` for everything -> flat look (use it only for unlit emissive elements).
- Creating geometries/materials inside the render loop -> memory leak and stutter.
- Thousands of separate meshes -> use `InstancedMesh` or merge geometry.
- Real-time shadows from many lights -> cap at 1-2 shadow-casting lights, tight shadow camera frustum, `shadow.mapSize` 1024-2048.
- Post-processing everything -> keep a pass budget (RenderPass, Bloom, OutputPass is plenty). Always end with `OutputPass` when using `EffectComposer` so tone mapping/color space are applied.
- `ShaderMaterial` skips tone mapping/color space unless you add `#include <tonemapping_fragment>` and `#include <colorspace_fragment>` at the end of the fragment shader.

## Delivery checklist

- [ ] Art direction stated (palette, mood, motion)
- [ ] Pinned library version, importmap or npm
- [ ] DPR capped, resize handled, loop uses delta time
- [ ] Environment lighting + at least one shaped light, tone mapping on
- [ ] Easing on every animation, idle motion present
- [ ] Reduced-motion and WebGL fallback handled
- [ ] No per-frame allocations; instancing where repeated
- [ ] Disposal/cleanup path exists
- [ ] Mobile: tested layout at ~390 px width, touch interaction works
- [ ] Tell the user which parts they can tweak (colors, speeds, counts) and where in the code
