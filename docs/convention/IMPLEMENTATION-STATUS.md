# Convention implementation status — 2026-12-11

The Blender-free client package is implemented. The preview is live at /convention/.
Live deployment and verification evidence are recorded in VERIFICATION.md.

- Code-built hall and eleven booth/pavilion exhibits with generated fascia,
  posters, motion screens, signature stand-ins, six shared lights and one planar
  reflection. No model loads in preview mode.
- Three editable dialogue trees (8 Sacristan / 10 Paladin / 8 usher nodes), all
  five Forge titles, all four mobile games, and Mia's one exact fixed observation.
- Stationary booth staff, wandering NPCs, walk-up prompts, pausing/resuming
  conversation and a common code/GLB representation interface.
- Physical directory plus matching Exhibitors/Studio actions: teleport offers
  to eleven exhibitors and six areas. Free movement and collision routing remain.
- Default-off client WebSocket seam: schema/rate/size checks, callbacks, local
  block/mute/filter hooks, stale-peer expiry and bounded reconnect. No server,
  live multiplayer, third-party service, or public chat UI.
- Separate `/convention/` preview packaging on main. Root homepage and protected
  pages are unchanged. The modeled release check still blocks all nineteen models.
- CI snapshots protected live responses before deploy, checks packaged bytes,
  deploys, then byte-compares all four routes and retains evidence.

Local checks: 14 tests pass; legacy checks and protected source checks pass;
production and preview builds pass. Local browser initialized WebGPU and forced
WebGL2 with no error/warning logs observed. Portrait 390x844 blocks entry and
exposes the directory; landscape 844x390 renders on Low. These are viewport
checks, not physical touch-device tests. Vite reports one large Three.js world
chunk (~271 kB gzip); it is loaded on entry, not while browsing the directory.

Outstanding external inputs: Mia reference, three Mixamo provenance/export sets,
unverified Plain Hunt/Still Blocks gameplay and palettes (copy stays conservative).
No live splat demo or verified trailer asset is available; screens use designed
motion graphics. Owner visual approval and actual-device performance remain open.
The nineteen Blender models and six clips are in BLENDER-QUEUE.md; no Blender
session, process, MCP, apartment checkout or modeled asset was touched.
