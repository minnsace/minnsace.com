# Implementation status — 10 December 2026

The convention is **not released**. Stage 0 design and protected-route checks
deployed successfully in commit 94a2f90900f01272dd03119f389e3dd85ca1f2ce.
This source increment adds the client implementation while retaining the current
public homepage. Do not describe the engineering preview as a finished convention.

## Implemented

- Eleven attributed exhibitor data records; links verified from source/Steam or
  protected pages. Unknown gameplay stays “In development.”
- Data-driven booth and signature GLB loading; generated fascia, poster, motion
  screens and directory texture. Missing assets cause an explicit failure.
- Six-light hall, fog and shared planar reflection using three/webgpu + TSL;
  three.js pinned 0.181.2. Quality tiers and on-demand renderer import.
- WASD/arrow movement, pointer lock, drag look, touch tap routing, bounds,
  obstacle-aware route finding, and persistent Explore / Exhibitors / Studio.
- Directory booth visits, next/previous controls, return to plaza, accessible
  links, portrait blocking overlay and a portrait directory alternative.
- Three eight-node JSON dialogue trees; pitches resolved from booth records;
  exact silent Mia line; talking pauses and resumes NPC route state.
- Swappable GLB/Mixamo representation; local no-op presence adapter.
- Protected-route local/package/live verification; asset release gate;
  gltf-transform optimization script preserving named material surfaces.

## Verified

Node 20.20.1 on Windows. `npm ci` / `npm run test:convention` /
`npm run build:convention` are the clean-checkout commands. A separate clean
checkout result is recorded in the handoff report. Eight tests cover all booth
return paths, collision tunneling, NPC route validity, Mia approach, dialogue
reachability/exits, pitch single-source resolution and pause/resume.

Local browser engineering preview: actual renderer initialized using WebGPU and
forced WebGL2; no console errors or warnings observed. Walking moved Z from 29
toward 25.5; directory navigation reached Daily Verse approach (13.5,20).
The unpopulated hall used 20–36 draws, 219–411 triangles and 6 textures in sampled
views, with 6 lights. These are **engineering-floor correctness observations**,
not full convention budgets or performance results. GPU adapter classification
and FPS were not measured; no hardware-performance claim is made.

Portrait 390×844 showed the rotate overlay and directory alternative. At 844×390,
the world could start. Desktop directory inspected at 1920×1080. These were
viewport tests, not physical iOS/Android touch tests. Browser reset to original
viewport afterwards. Live https://minnsace.com was opened and still showed the
existing studio homepage, as intended until art completion.

## Blocking completion

No callable Blender MCP tool is exposed. Plugin search found no Blender entry.
This is not evidence that Claude owns the socket. No shared Blender, process,
port or apartment working file was changed. All nineteen manifest assets remain
queued; no Blender render, GLB export, compressed size or model approval is claimed.
Mixamo Walk/Idle exports and provenance are missing for three humanoids. Mia's
actual appearance needs a reference. No game trailers exist in the target repo;
screens use designed motion graphics. No ready splat demo was verified.

Unfinished: Blender Python generation/render review/export, model and animation
integration, full visual polish and owner look review, touch-device testing,
full live walk and all requested live screenshots, final scene draw/texture
budgets and real-GPU performance run. The model-free preview does not establish
those criteria. Unknown Plain Hunt/Still Blocks gameplay and palettes need owner
confirmation; their labels are conservative and palettes are explicitly proposed.

## Resume

Expose the Blender 5.3 MCP connection without interrupting Claude's bench. Follow
BLENDER-QUEUE.md and ASSET-MANIFEST.json. Supply/obtain the Mixamo clips and Mia
reference. Per asset, render-check before export; run
`node scripts/optimize-convention-asset.mjs <id>`, inspect the compressed GLB,
record counts/provenance and only then mark ready. Confirm named kit surfaces
remain intact after compression.

Use `npm run dev:convention` at port 4322. `?engineering=1` is development-only
and omits models; `?backend=webgl2` selects fallback QA. Production never permits
the engineering bypass. `npm run build:release` must remain blocked until all
models pass. When ready, change Pages packaging to dist-convention, deploy main,
run protected checks immediately and complete the live screenshot/walk checklist.
Do not switch deployment before the asset and visual gates pass.
