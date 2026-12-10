# Jean Jules Irakoze — Between Systems

An interactive portfolio built with React, Three.js, React Three Fiber, Drei and GSAP.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve the production build
```

## Add your own content

| What | Where |
| --- | --- |
| Email, LinkedIn, GitHub | `src/data/site.js` → `contact` (empty values show a labelled placeholder; profile links display a short label, not the URL) |
| Portrait | replace `src/assets/portrait/jean-jules-irakoze.jpg` (used in the hero's sliced frame and in About) |
| Project images | drop files into `src/assets/projects/<project-id>/` — they appear automatically (sorted by name; the first is the cover) |
| Project links | `links: [{ label, href }]` in `src/data/projects.js` |
| Experience / education / skills | `src/data/experience.js`, `education.js`, `skills.js` |

## Structure

```
src/
  App.jsx, main.jsx
  components/   Navigation, Loader, Footer, SectionTitle, Reveal, Placeholder,
                HeroPortrait (sliced hero photo), ImpactBlock, JourneyBlock,
                ProjectPreview (SVG), ProjectDetail (dialog), ProjectVideo, ErrorBoundary
  sections/     Hero, About, Projects, Experience, Education, Skills, Contact
  scenes/       MainScene, CameraController, GeometricSculpture, InteractiveObjects,
                ParticleField, SpatialLabel, StudioEnvironment,
                ImpactField (Experience), JourneyGlobe (Education)
    assets/       procedural 3D assets (lathe-turned drum + basket, canvas textures)
    projects/     ProjectVisual (procedural scene for projects without photos yet)
  data/         all site content
  lib/          shared scene/DOM store, scroll helper, easing
  hooks/        reduced motion, media queries, in-view, active section
  styles/       global.css (design system), animations.css
```

## Course concepts → where they live

The Three.js work from class is spread through the portfolio rather than kept in a separate lab:

| Week | Concept | Where it shows up |
| --- | --- | --- |
| 2 — Scene | scene, perspective camera, geometry, PBR materials, lights, shadows, fog | Hero (`scenes/MainScene.jsx`, `GeometricSculpture.jsx`); fog depth in the globe and the data field |
| 3 — Motion / Assets | `useFrame` animation, buffer geometry, custom shaders, procedural assets | Hero particles (`ParticleField.jsx`); the globe's Fibonacci dot shell and shader-drawn arc (`JourneyGlobe.jsx`); 500 instanced dots (`ImpactField.jsx`); procedural drum and basket (`scenes/assets/`) |
| 4 — React | components, props, state, lazy loading, Suspense | Every 3D piece is a lazily loaded component; canvases pause when off-screen |
| 5 — Components in space | groups, DOM labels anchored to 3D points | Hero node labels, globe city labels, the hovered dot's label (`SpatialLabel.jsx`) |
| 6 — Interaction | pointer events, raycasting (incl. instanced meshes), scroll-driven camera, orbit controls, GSAP | Hero objects and scroll camera (`InteractiveObjects.jsx`, `CameraController.jsx`); drag-to-turn globe with clickable cities; hover-picked dots in Experience |

## Notes

- Every canvas stops rendering while it is off-screen, and its Three.js code loads only as it approaches.
- `prefers-reduced-motion` is respected throughout (scene, GSAP, CSS).
- If WebGL is unavailable, the page falls back to static visuals.
