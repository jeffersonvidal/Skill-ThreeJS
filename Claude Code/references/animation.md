# Animation

## Contents
- Loop and time
- Easing and damping
- Intro / timeline animations
- Pointer parallax
- Scroll-driven animation
- GSAP integration
- Skeletal animation (AnimationMixer)
- Procedural idle motion

## Loop and time
```js
const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {            // preferred over manual rAF: handles XR and pause
  const dt = Math.min(clock.getDelta(), 0.05); // clamp so a tab switch does not cause a huge jump
  const t = clock.elapsedTime;
  update(dt, t);
  composer ? composer.render() : renderer.render(scene, camera);
});
```
Stop with `renderer.setAnimationLoop(null)`.

## Easing and damping
Frame-rate independent smoothing (use for anything that follows a target: camera, colors, hover, scroll):
```js
const damp = (current, target, lambda, dt) => THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * dt));
// or built in: THREE.MathUtils.damp(current, target, lambda, dt)
```
lambda 3-5 = lazy and cinematic, 8-12 = responsive.

Easing functions for timed animations:
```js
const easeOutCubic = x => 1 - Math.pow(1 - x, 3);
const easeInOutCubic = x => x < .5 ? 4*x*x*x : 1 - Math.pow(-2*x + 2, 3) / 2;
const easeOutExpo = x => x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
const easeOutBack = x => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
```
Rule of thumb: entrances use ease-out, exits ease-in, repositioning ease-in-out. Linear only for continuous rotation.

## Intro / timeline animations
Without a library:
```js
function tween(duration, onUpdate, ease = easeOutCubic, delay = 0) {
  return new Promise(res => { const start = performance.now() + delay * 1000;
    (function step(now) { const k = Math.min(Math.max((now - start) / (duration * 1000), 0), 1);
      onUpdate(ease(k)); k < 1 ? requestAnimationFrame(step) : res(); })(performance.now()); });
}
await tween(2.2, k => camera.position.z = THREE.MathUtils.lerp(9, 5, k), easeOutExpo);
```
Stagger: loop children with `delay = i * 0.08`.

## Pointer parallax
```js
const pointer = new THREE.Vector2(), smooth = new THREE.Vector2();
addEventListener('pointermove', e => pointer.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1));
// in update:
smooth.x = damp(smooth.x, pointer.x, 4, dt); smooth.y = damp(smooth.y, pointer.y, 4, dt);
camera.position.x = smooth.x * 0.4; camera.position.y = baseY + smooth.y * 0.25; camera.lookAt(target);
```
Disable on touch-only devices or map device orientation instead.

## Scroll-driven animation
1. Make the page tall (`height: 500vh` or real sections); canvas is `position: fixed; inset: 0`.
2. `progress = scrollY / (scrollHeight - innerHeight)` in 0..1.
3. Smooth it: `smoothP = damp(smoothP, progress, 4, dt)`. This is what gives the "buttery" feel.
4. Map progress to a camera path: `CatmullRomCurve3(points).getPointAt(smoothP)`; look at a second curve or slightly ahead on the same one.
5. Reveal HTML text with `IntersectionObserver` toggling a CSS class (opacity + translate transition).
For pinned timelines with many scenes, use GSAP ScrollTrigger (below).

## GSAP integration
Load pinned from cdnjs: `gsap@3.12.5` and `ScrollTrigger`. Animate plain objects or Three properties directly:
```js
gsap.registerPlugin(ScrollTrigger);
const tl = gsap.timeline({ scrollTrigger: { trigger: '#story', start: 'top top', end: '+=3000', scrub: 1, pin: true } });
tl.to(camera.position, { z: 3, ease: 'power2.inOut' })
  .to(mesh.rotation, { y: Math.PI * 2, ease: 'none' }, '<')
  .to(material, { roughness: 0.1 }, '<');
```
For colors use `gsap.to(material.color, { r, g, b })` with a `THREE.Color` target values. Call `ScrollTrigger.refresh()` after resize/layout changes.

## Skeletal animation
```js
const mixer = new THREE.AnimationMixer(model);
const action = mixer.clipAction(THREE.AnimationClip.findByName(animations, 'Idle'));
action.play();
// update: mixer.update(dt);
// crossfade: next.reset().play(); action.crossFadeTo(next, 0.4, false);
```
Dispose with `mixer.stopAllAction(); mixer.uncacheRoot(model);`.

## Procedural idle motion
- Float: `y = base + Math.sin(t * 0.8) * 0.08`; tilt: `rotation.z = Math.sin(t * 0.5) * 0.05`.
- Use different phases per object (`phase = i * 1.7`) to avoid robotic sync.
- Breathing scale: `1 + Math.sin(t * 1.2) * 0.01`.
- Keep amplitudes small: idle motion should be felt, not noticed.
