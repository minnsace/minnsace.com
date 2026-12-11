# Blender-free convention verification — 2026-12-11

The Blender-free package is live at https://minnsace.com/convention/ . The root
https://minnsace.com/ still serves the studio homepage. The nineteen-model root
release gate remains enforced. No Blender tool, MCP, process or work file was used.

## Landed work

| Item | Result |
|---|---|
| 1 — Hall and booths | Code geometry for all eleven exhibitors, pavilion, directory, horse-head stand-in, brand/aisle signs, signature stand-ins and NPCs. Designed fascia/posters/motion screens, six shared lights, one real planar floor reflection. Existing verified store/project/app links in panels; unknown links remain absent. Open source says first project in the works. |
| 2 — Dialogue and NPCs | Editable JSON: 8 Sacristan, 10 Paladin, 8 usher nodes. Paladin covers all five Forge titles; usher covers all four mobile games. Mia has exactly the requested fixed observation. Fixed booth staff, wandering patrols, walk-up prompts, pause/resume and a common stand-in/GLB view contract. |
| 3 — Wayfinding | Explicit teleport offers to eleven booths and six areas. Physical board opens the same directory as Exhibitors/HUD; Studio routes to the Forge. Free walking and collision-aware touch routing remain. |
| 4 — Network | Default-off owned-WebSocket client seam with documented versioned messages, validation, throttling, subscriptions, bounded retry, expiry and block/mute/filter hooks. No server, live multiplayer, voice, DMs or third-party service. |
| 5 — Verification | 14 tests; clean builds; live walking circuit, all eleven directory teleports, all four character interactions, Studio route, both renderer backends, portrait/landscape and 48 passing budget samples. |

Implementation: [5e207f22a97b63ef57cd50b97cc4f83f825c091e](https://github.com/minnsace/minnsace.com/commit/5e207f22a97b63ef57cd50b97cc4f83f825c091e).
Live-QA corrections: [68eee7a09d6c3a0e835aad8689e5a22d0295cd39](https://github.com/minnsace/minnsace.com/commit/68eee7a09d6c3a0e835aad8689e5a22d0295cd39).
The corrections prioritize the pointed-at board/exhibit over nearby NPCs and cap
High poster textures at 512 px. Screens retain High resolution. High's texture
estimate fell from 102.92 MiB to 75.42 MiB at the desktop test size.

Both implementation deployment [run 41](https://github.com/minnsace/minnsace.com/actions/runs/48808061830)
and correction deployment [run 42](https://github.com/minnsace/minnsace.com/actions/runs/48809348789)
completed successfully, including live protected-route verification.

## Protected routes

Fresh response bodies were saved before editing/deploying, and matched the
immutable pre-teardown snapshots. Source, packaged output and post-deploy live
responses matched byte-for-byte. CI now retains pre-deploy snapshots and the
post-deploy report on every deployment. The source diff also confirms unchanged
homepage, protected files, legacy stylesheet and original assets.

| Route | Bytes | SHA-256 |
|---|---:|---|
| /privacy | 5802 | d67885f96e8c256483840085af5f2ff0a53b525b3ea309004f2edd0b4f55cdce |
| /app-ads.txt | 59 | 3b217947b383738cfb5990ecace4de88708629a8ca5bede69a3bc4b4037e9c73 |
| /sudoku/ | 4089 | 197a9ec6834908f7dc6ae7e8d268ebb61881c1d751b6e3059d07540e573a4629 |
| /dailyverse | 4013 | f0b46e88b63ae7e4b06de353898c773ea606aeca3d5c3b17cc6678f26fd4840f |

/dailyverse retains its redirect to /dailyverse/; the final body is compared.

## Renderer and frame budgets

Real desktop GPU: WebGPU adapter reports **nvidia lovelace**. WebGL2 reports
**ANGLE / NVIDIA GeForce RTX 4060 / Direct3D11**. No software renderer was used.
Each row summarizes eight sampled viewpoints: entrance, reverse plaza, three
booth interiors, mobile row, Sacristan and Mia. Standard evidence is from
5e207f2; corrected High and Low evidence is from 68eee7a. Normal GitHub Pages
cache briefly retained the earlier HTML; a build query parameter pinned the
fresh check and telemetry verified the loaded commit.

| Tier | Backend | CSS viewport | Max draws / cap | Max triangles | Max textures | Est. texture MiB / cap | Sampled frame means (ms) |
|---|---|---|---:|---:|---:|---:|---:|
| standard | WebGPU | 1920 × 1080 | 132 / 220 | 6,341 | 44 | 33.22 / 64 | 16.66–16.94 |
| standard | WebGL2 | 1920 × 1080 | 132 / 220 | 6,341 | 44 | 33.22 / 64 | 16.66–18.88 |
| high | WebGPU | 1920 × 1080 | 132 / 260 | 6,341 | 44 | 75.42 / 96 | 16.66–16.67 |
| high | WebGL2 | 1920 × 1080 | 132 / 260 | 6,341 | 44 | 75.42 / 96 | 16.66–17.17 |
| low | WebGPU | 844 × 390 | 134 / 180 | 6,341 | 44 | 16.20 / 40 | 3.70–17.13 |
| low | WebGL2 | 844 × 390 | 134 / 180 | 6,341 | 44 | 16.20 / 40 | 16.66–18.32 |

Draws and triangles include main plus reflection passes. All 48 samples pass
the draw, triangle and estimated-texture limits. Texture allocation is an
estimate including mipmaps and reflection attachments, excluding browser
swapchain/MSAA and driver overhead; it is not a measured GPU-memory figure.
Times are rolling requestAnimationFrame wall-time means, including startup and
view transitions, not GPU timer queries or a sustained benchmark. Standard
desktop samples mostly settle near 16.67 ms (~60 Hz). Low was measured on this
desktop GPU at phone viewport dimensions: **no physical-phone FPS claim**.

No warning/error logs were observed during the live backend checks. The
Three.js world chunk is ~271 kB gzip and dynamically loaded on landscape entry.
Vite's >500 kB raw-chunk warning remains; it is not a build failure.

## Interaction evidence

Walked from entrance along the west aisle past Deadlight Tavern, After Vespers,
NARROWGATE, The Lethecary and ABSOLUTION; crossed to the Forge and open-source
corner; walked all four east-row booths and returned to the entrance. Logged
positions are once-per-second telemetry samples taken during movement, not exact
arrival assertions. Navigation unit tests cover collision-free routes for every
booth and return, wall tunneling and hall bounds. No stuck route or fall observed.
All eleven directory teleport destinations were separately verified live.

Verified the physical board opens the directory with Mia nearby; Sacristan's
tone branch; Paladin's five-title menu and Lethecary teleport; usher's four-title
menu and Daily Verse pitch; Mia's exact sole line; Studio → Forge; open-source
panel with no invented link. Portrait 390×844 blocks renderer entry and provides
a usable directory. Landscape 844×390 renders on Low on both backends.

Desktop screenshots are 1920×1080; phone screenshots are 390×844 and 844×390.
Evidence files in the accompanying output package: live-qa.json (48 final
samples), live-qa-trace.json (includes superseded failures), protected-before.json,
protected-after-5e207f2.json, protected-after-68eee7a.json and the live JPG gallery.

## Clean build and tests

A fresh clone of 5e207f2 on Windows / Node 20.20.1 passed these exact commands:

```powershell
npm ci --no-audit --no-fund
npm run test:convention
npm run build:convention
npm run build:preview
npm run check
node scripts/check-protected.mjs
```

Fourteen tests cover data/dialogue consistency, Mia, all wayfinding destinations,
NPC pause/resume, navigation/collision, disabled networking, secure opt-in,
handshake, pose throttle/backpressure, malformed/stale messages, proximity,
block/mute/expiry, bounded retry and cleanup. The correction commit passed the
same CI checks from a clean GitHub Actions checkout (Node 22). The modeled asset
check intentionally fails for nineteen queued models; the homepage gate is intact.

## Blender handoff and remaining inputs

**19 models, 6 Mixamo clips (three Idle/Walk pairs), 5 reference records.** One
reference is available (the studio horse icon); four are outstanding (Mia's
appearance set and three humanoid Mixamo provenance/export sets). All models and
clips remain queued. BLENDER-QUEUE.md and ASSET-MANIFEST.json give dimensions,
materials, triangle/texture budgets, pivots, coordinates, names and GLB paths.

Outstanding beyond Blender: actual Mia reference; Mixamo exports/provenance;
physical iOS/Android touch and performance tests; owner visual approval; confirmed
Plain Hunt/Still Blocks gameplay/palettes if richer copy is wanted. No suitable
ready splat demo or verified game trailers were supplied, so screens are original
motion graphics. The future owned relay, server-enforced moderation, accessible
block/mute UI and integration testing remain Phase 3 work by design. Current
client hooks are not a claim of complete live-chat safety. None blocks this
Blender-free preview. They do block their respective final/model/multiplayer claims.
