# Minnsace: The Digital Convention

## 2026-12-11 Blender-free amendment

The authoritative SPEC.md, BUILD-PROMPT.md and WORK-PACKAGE-NOBLENDER.md now
live beside this file. The work package overrides the earlier model-only
preview sequence below. `/convention/` publishes a labeled, code-built preview
on main; `/` stays the studio homepage. `build:release` and the nineteen-asset
render-review gate are unchanged. No Blender tools or processes are involved.

Booths, signature stand-ins, landmarks and characters use code geometry. Static
components are merged by material and interaction identity to retain low draw
counts. The physical board, Exhibitors and dialogue share explicit **teleport
offers**; walking and touch tap-to-walk retain collision routing. Six area
destinations live in areas.json, ten repeatable QA views in viewpoints.json.
The Sacristan now staffs a fixed booth position; the Paladin and usher patrol.

The network adapter is now an explicit opt-in WebSocket client seam, documented
in PRESENCE.md, default off. No relay or multiplayer UI is deployed. DIALOGUE.md
describes content editing. BLENDER-QUEUE.md owns the nineteen modeled replacements,
six Mixamo clips and five reference records; those remain future work.

Budget diagnostics count draw calls and triangles across **both** main and
reflection passes. Comparing combined triangles to the original main-pass cap
is conservative. Texture MiB is an estimate: generated RGBA canvas allocations
including mipmaps plus RGBA16F reflection and depth; browser swapchain/MSAA and
driver overhead are excluded. It is not a GPU memory measurement. A single
reflection remains enabled on every tier. Phone/coarse-pointer default is Low.
The main world chunk is dynamically imported only on entry in landscape; the
directory does not initialize a renderer. Use `?qa=1` for viewpoint controls and
diagnostics, and `&backend=webgl2` to exercise fallback. Neither bypasses the
homepage asset gate. Timings without an identified hardware adapter are
correctness-only; viewport emulation is not physical phone certification.

Historical design and baseline decisions follow; where they conflict, this
amendment and the current work package control.

Stage 0, 10 December 2026. Specification for the root experience, not a claim
that the world or its assets have shipped. Owner retains visual approval.

## Preservation and release sequence

The four original live response bodies were captured before source edits in
`protected/`, with route, final response URL, UTC time, length and SHA-256 in
`protected/manifest.json`. These files are immutable baselines. `/dailyverse`
currently redirects to `/dailyverse/`; compare the final body. `/privacy` serves
`privacy.html` directly. Git attributes disable newline conversion for originals
and snapshots. Windows checkout conversion is not an acceptable byte change.

Keep the original stylesheet, favicon, touch icon and studio logo at their
existing paths: compliance pages reference them. The future application uses a
separate CSS bundle. Preserve privacy.html as well as the extensionless route.
Keep an About destination because the protected pages link to it.

Commit this design to main before implementation. Every Pages deployment runs
the live protected-route checker; a mismatch fails verification. Local package
checks compare output bytes before upload. No teardown is published while the
required Blender assets or browser verification are missing. Development source
can land on main without replacing the current public homepage. This is an
explicit release blocker, not a completed Stage 1.

## Plan: one hall, readable from the plaza

Metres, Y up, X east, Z south. Interior 60 wide × 72 long × 12 high; bounds
X [-30,30], Z [-36,36]. Spawn (0,1.7,29), looking north. Main promenade is
18 m wide (X [-9,9]), with a 24 × 24 m grand plaza centered at (0,8).
Forge pavilion anchors the north axis at (0,-28), 16 × 10 m. The entrance
occupies the south edge. No stairs or jumps; all visitor movement stays on Y=1.7.

Standard booths: 8 m frontage × 6 m depth × 4.4 m high, facing the central
promenade. West centers X=-18, east X=18. At least 6 m between rows and a
continuous perimeter passage behind them. Open sides and an offset counter
leave a clear 2.2 m entry. Aisles form loops; no blind enclosed rooms.

| Position (X,Z) | Exhibitor | Aisle |
|---|---|---|
| (-18,-22) | ABSOLUTION | West / Forge titles |
| (-18,-10) | The Lethecary | West / Forge titles |
| (-18,2) | NARROWGATE | West / Forge titles |
| (-18,14) | After Vespers | West / Forge titles |
| (-18,26) | Deadlight Tavern | West / Forge titles |
| (18,-16) | Still Blocks | East / Mobile |
| (18,-4) | Sudoku | East / Mobile |
| (18,8) | Plain Hunt | East / Mobile |
| (18,20) | Daily Verse | East / Mobile |
| (20,-29) | Open-source utilities | Northeast corner |
| (0,-28) | The Forge | North pavilion |

Directory at (-4,25), Mia's cushion at (-6,26). Elevated MINNSACE fascia and
horse mark above the north pavilion remain visible down the central axis.
Sight lines come from low counters, high fascia and restrained haze, not walls.
The directory lists all eleven exhibitors and aisle positions; its accessible
HTML counterpart supplies actual links without requiring 3D navigation.

## Parametric booth contract

One Blender-authored kit with named meshes: `frame`, `fascia`, `screen`,
`counter`, `plinth`, `poster`, `accent`. Unit scale, floor origin, front +Z.
Clone the kit per exhibitor; orient it by data. Named surfaces receive generated
title, poster and motion-display textures. Each booth data entry holds title,
pitch, evidence, status, verified link or null, color, floor position, yaw,
signature asset and screen mode. Adding an exhibitor changes data, not geometry.
Collision rectangles are generated from the same placement data and kit contract.

Each booth has one distinct signature exhibit. These are conceptual exhibit
objects until owner confirmation, never claimed to be canonical in-game assets.
No unverified trailers are embedded. All eleven screens use original designed
motion graphics unless a verified shipped trailer is supplied later.

## Art direction

Near-black architecture #070A10, graphite #151C28, warm white #F4F1E8.
Studio accent: vermilion #E94A35, restrained cyan navigation #74DFE8.
Thin luminous inlays trace the promenade. Pillars and overhead portals frame
depth; dark backgrounds keep screen content legible. No full-screen bloom.
Large uppercase sans-serif fascia; wide tracking for location labels, ordinary
sentence case for information. Body text >=16 CSS px, labels >=14 CSS px.
The dialogue panel uses a dark cinematic plate, vermilion rule, formal nameplate,
generous text and clearly separated choice buttons. It does not claim to be an
exact Forge Cinema reproduction; no canonical Cinema UI asset was found.

Game accents from apartment poster treatments: After Vespers violet, Lethecary
muted teal, NARROWGATE green, ABSOLUTION cold ivory, Deadlight amber/vermilion.
Daily Verse blue; Sudoku turquoise. Plain Hunt amber and Still Blocks lavender
are proposed exhibit palettes: actual game palettes remain unverified.

## Reflections, lighting and quality budgets

Choose one planar reflection for the shared horizontal floor. It gives stable
reflections of signage and geometry beyond the viewport; SSR would need extra
buffers and loses off-screen objects. Use three.js TSL reflector with the
WebGPU renderer's WebGL2 fallback. No legacy WebGL Reflector class. Resolution
scale 0.5 high, 0.35 standard, 0.25 low; floor uses dark tint and subtle roughness.
Reflection adds one scene pass; budget draw calls including both passes.
Exclude haze cards, transparent ornament and the reflecting plane from recursion.
Verify clipping, camera height and reflected NPCs on both actual backends.

Hard cap: six lights total: hemisphere fill, one directional key, four shared
zone lights (two rows, plaza, pavilion). No booth-local light multiplication,
no per-booth shadows. Emissive materials provide trim and screens; contact
darkening is baked into the Blender materials. Haze uses scene fog.

| Budget | High | Standard | Low |
|---|---:|---:|---:|
| Device pixel ratio cap | 1.75 | 1.25 | 1 |
| Draw calls, including reflection | 260 | 220 | 180 |
| Visible triangles, main pass | 450k | 320k | 220k |
| Texture allocation (including mipmaps) | 96 MiB | 64 MiB | 40 MiB |
| Reflection scale | .5 | .35 | .25 |
| Screen texture updates / second | 12 | 8 | 4 |
| Initial compressed asset transfer | 14 MiB | 10 MiB | 8 MiB |

These are limits, not measurements. Report actual renderer.info totals and GPU
adapter/backend. Target 60 Hz desktop / 30 Hz phone, never report a target as a
measured frame rate. Reduced-motion mode stops decorative motion; walking remains
user-directed. Quiet directory mode starts no renderer. Phone portrait blocks
world import and pauses an existing world; landscape resumes. No orientation-lock
claim on iOS. WebGPU init must fall back to WebGL2, then to a readable directory
if neither graphics backend is supported.

## Inventory and evidence

Existing target repo at `95685715982aeed25f18909535a1fd1177e47cf3`:
studio PNG marks, favicon, legacy HTML/CSS and scene.js. No game GLBs,
animations, trailers or game posters. Studio branding is retained from this
repo; no apartment brand asset has been copied. Horse must be modeled in Blender
with the existing studio icon as reference; a stand-in cannot pass release.

| Exhibitor | Verified content today | New art / content needed |
|---|---|---|
| After Vespers | Apartment poster: quiet game after evening prayer; in development | Original poster/motion, votive exhibit |
| The Lethecary | Apartment project page: psychological horror, memory rewriting, Forge | Original poster/motion, memory vessel |
| NARROWGATE | Brief and apartment poster: in-development Forge title | Original poster/motion, gate exhibit; fuller pitch unknown |
| Deadlight Tavern | Live Steam app 2071710: released survival bar game | Original poster/motion, tap and mug exhibit |
| ABSOLUTION | Brief: priest-exorcist story; Sacristan is courteous staff | Original poster/motion, reliquary exhibit, Sacristan |
| Daily Verse | Protected page: daily Bible verse puzzles, iOS link | Original poster/motion, book exhibit |
| Plain Hunt | Brief confirms title only | Pitch/palette unverified; original abstract exhibit design |
| Sudoku | Protected page: calm daily Sudoku; links /sudoku/ | Original poster/motion, number-grid exhibit |
| Still Blocks | Brief confirms title only | Pitch/palette unverified; original abstract exhibit design |
| Forge | Brief and apartment: studio's engine | Designed motion display; no suitable ready splat demo verified |
| Open source | Brief: first project in the works | Original poster/motion, bracket exhibit; no invented product |

Unknown titles use “In development” without a fabricated gameplay claim or link.
Dialogue pitch nodes resolve from booth data at runtime; no duplicated factual
copy. Three talking NPC trees have 6–10 nodes; Mia uses exactly the supplied line.
Mixamo walk/idle exports are required for humanoids, with provenance. Mia remains
asleep and never talks; no invented coat or markings presented as authentic.

## Architecture and future presence

Static npm build, three.js exactly 0.181.2, imports from three/webgpu. Modules:
data, navigation, controls, world, booth surfaces, asset loader, NPC state machine,
dialogue UI, quality, diagnostics and local network adapter. NPC representation
interface: root, update(dt,state), dispose(); swap model without changing dialogue.
NPC states: idle / walking / talking; conversation freezes locomotion and closing
resumes the previous route. No hand-keyed walk cycles.

Local no-op presence adapter accepts pose, name and chat events, exposes callbacks
and disconnect; no network connection, server or third-party multiplayer service.
Controls learn from the apartment's sampled clear-line collision, visibility-graph
routing, axis sliding, 1.7m eye height, pointer capture, drag threshold, pitch limits,
blur cleanup and pointer-lock release for panels. Attribute the pinned reference
commit `2f6b4f122fcb4917a6ca0f24c7a7a4a498b8cb69`; apartment stays read-only.

## Verification and open gates

1. Check snapshots locally and live after every deployment; archive JSON output.
2. Test routes spawn → all booths → spawn, collision sweeps and unreachable taps.
3. Clean checkout npm ci and build, dialogue/data validation, release-asset gate.
4. On live root, actual WebGPU and forced WebGL2 browser runs, console and budgets.
5. 1920×1080 frames: spawn, reverse plaza, three booth interiors, mobile row,
   Sacristan dialogue, Mia; phone landscape and portrait overlay. No local frame
   is represented as a live frame. No measured FPS without a real GPU run.

At authoring time Blender MCP is not exposed, plugin search returned no match,
and browser initialization failed. Blender assets, Mixamo exports, visual checks
and owner look review remain open. Queue is in BLENDER-QUEUE.md. Do not launch,
kill or take over the other builder's Blender or server. Recheck available tools
at stage boundaries. Use local port 4322 or higher only.

Reference studied in text: https://webgpu.com/showcase/gen-02-portfolio-an-immersive-world/
and https://samsy.ninja/. Browser recovered after initialization failure. Walked
forward and across the plaza; inspected Works focus transition, next/previous
project controls, About and return to Explore. User specifically requested
movement and persistent navigation. Convention uses Explore / Exhibitors / Studio,
collision-routed booth visits, next/previous booths and return to plaza. Learn from the spatial
presentation and discovery; do not copy assets. Game evidence: protected pages,
the pinned apartment files above, and
https://store.steampowered.com/app/2071710/Deadlight_Tavern/.
