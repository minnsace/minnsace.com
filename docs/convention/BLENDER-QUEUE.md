# Blender handoff queue

Updated 2026-12-11 for WORK-PACKAGE-NOBLENDER.md. No Blender process, MCP, socket, or working file was used. This queue does not block the code-built preview at `/convention/`. The root homepage release gate is unchanged.

**19 model deliverables, 6 animation clips (3 pairs), 5 reference records: 1 available, 4 outstanding.** All models and clips remain queued. No asset is marked rendered, reviewed, exported, or ready.

## Common delivery contract

Metres, Y up, front +Z, applied unit scale. Dimensions below are W × D × H. Project-owned sources: `art/convention/<id>.blend` and generation script `<id>.py`; raw GLB: `art/convention/raw/<id>.glb`; optimized glTF 2.0 binary: `public/models/<id>.glb`. gltf-transform compression must preserve named surfaces and animations. Record render evidence, review, triangles, texture allocation, before/after bytes and provenance in ASSET-MANIFEST.json before status=ready. Nothing in this work package requires opening Blender.

All signature props below are proposed convention exhibits, not claims about canonical shipped game props. Use their described dimensions and palettes; visual approval remains an owner gate. Brand reference R01 is the existing studio icon; do not use apartment working assets.

## Models

| ID | W × D × H (m) | Style / materials | Triangle cap | Texture edge caps | Scene placement |
|---|---|---|---:|---|---|
| booth-kit | 8 × 6 × 4.4 | graphite, brushed metal, emissive accent | 12,000 | 1024, 1024 | Clone for every non-Forge booth using booths.json x/z/yaw. Floor pivot (0,0,0); front +Z. |
| forge-pavilion | 16 × 10 × 7 | graphite, vermilion, glass | 25,000 | 1024, 1024 | World (0,0,-28), yaw 0; floor pivot; front +Z. |
| horse-mark | 4 × 1.4 × 4 | silver, vermilion | 12,000 | 1024 | World (0,6.8,-29), yaw 0; bottom-center pivot. Clear horse silhouette facing the entrance. |
| minnsace-sign | 10 × 0.25 × 1.4 | warm white emission | 8,000 | none | World (0,5,-24), yaw 0; bottom-center pivot. Warm white MINNSACE lettering. |
| directory | 3.6 × 0.4 × 2.6 | graphite, cyan | 2,500 | 1024 | World (-4,0,25), yaw 0. Floor pivot; screen faces +Z. Mia sits southwest. |
| after-vespers | 0.6 × 0.6 × 1.1 | violet glass, warm metal | 3,000 | 512 | Booth after-vespers, local (2,1.05,-0.8), yaw 0; booth world (-18,0,14), yaw 1.5707963267948966. Bottom-center prop pivot. |
| the-lethecary | 0.7 × 0.7 × 1.1 | teal glass, silver | 4,000 | 512 | Booth the-lethecary, local (2,1.05,-0.8), yaw 0; booth world (-18,0,-10), yaw 1.5707963267948966. Bottom-center prop pivot. |
| narrowgate | 1.2 × 0.35 × 1.4 | verdigris, green | 4,000 | 512 | Booth narrowgate, local (2,1.05,-0.8), yaw 0; booth world (-18,0,2), yaw 1.5707963267948966. Bottom-center prop pivot. |
| deadlight-tavern | 1 × 0.6 × 1 | amber glass, brass, wood | 5,000 | 512 | Booth deadlight-tavern, local (2,1.05,-0.8), yaw 0; booth world (-18,0,26), yaw 1.5707963267948966. Bottom-center prop pivot. |
| absolution | 0.7 × 0.45 × 1 | ivory, silver, black | 4,000 | 512 | Booth absolution, local (2,1.05,-0.8), yaw 0; booth world (-18,0,-22), yaw 1.5707963267948966. Bottom-center prop pivot. |
| daily-verse | 0.8 × 0.6 × 0.2 | blue cloth, ivory | 3,000 | 512 | Booth daily-verse, local (2,1.05,-0.8), yaw 0; booth world (18,0,20), yaw -1.5707963267948966. Bottom-center prop pivot. |
| plain-hunt | 0.8 × 0.5 × 0.9 | amber glass, graphite | 3,000 | 512 | Booth plain-hunt, local (2,1.05,-0.8), yaw 0; booth world (18,0,8), yaw -1.5707963267948966. Bottom-center prop pivot. |
| sudoku | 0.9 × 0.15 × 0.9 | turquoise, ivory | 3,000 | 512 | Booth sudoku, local (2,1.05,-0.8), yaw 0; booth world (18,0,-4), yaw -1.5707963267948966. Bottom-center prop pivot. |
| still-blocks | 0.9 × 0.9 × 1.1 | lavender, graphite | 3,000 | 512 | Booth still-blocks, local (2,1.05,-0.8), yaw 0; booth world (18,0,-16), yaw -1.5707963267948966. Bottom-center prop pivot. |
| open-source | 0.9 × 0.4 × 0.8 | cyan alloy | 2,000 | 512 | Booth open-source, local (2,1.05,-0.8), yaw 0; booth world (20,0,-29), yaw 0. Bottom-center prop pivot. |
| sacristan | 0.6 × 0.4 × 1.8 | dark cloth, ivory | 20,000 | 1024, 1024 | World (-14,0,-23), yaw pi/2. Stationary ABSOLUTION staff; actual controller data in npcs.json. |
| paladin | 0.9 × 0.6 × 2 | steel, vermilion | 28,000 | 1024, 1024 | Spawn (-5,0,12), route (-5,12) → (5,12) → (5,0) → (-5,0), 1 m/s. |
| usher | 0.6 × 0.4 × 1.75 | graphite cloth, cyan | 18,000 | 1024, 1024 | Spawn (11,0,20); patrol Z 20,8,-4,-16 at X=11, .9 m/s. |
| mia | 0.8 × 0.65 × 0.35 | coat unverified, plum cushion | 12,000 | 1024 | World (-6,0,26), yaw 0. Static curled sleeping pose on cushion; no speech or locomotion. |

Kit meshes: `frame`, `fascia`, `screen`, `counter`, `plinth`, `poster`, `accent`. Local back wall Z=-3; posts X=±3.85, Z=2.85; counter (-2,.5,1.2), footprint 2.4×1; plinth (2,.525,-.8), footprint 1.3×1.3. Keep clear center entry ≥2.2 m. Pavilion back wall Z=-5; counters at X=±5,Z=1, footprint 2×1. Generated collision uses these exact footprints. Fascia/screen/poster UVs upright, front +Z; independently addressable materials. Directory must have a mesh named `screen`; 1024-square generated display lists all booths and areas.

Signature shapes: After Vespers upright votive; Lethecary memory vessel with silver rings; NARROWGATE small framed gate; Deadlight tap with mug; ABSOLUTION closed sober reliquary; Daily Verse open book; Plain Hunt abstract lens (proposed); Sudoku upright grid; Still Blocks stacked sculpture (proposed); open-source bracket exhibit. Avoid extra floor footprint outside the plinth.

Sacristan: formal dark staff silhouette, clipped restraint, ivory trim; not a comic villain. Paladin: plate steel and vermilion trim, heraldic silhouette. Usher: graphite uniform with cyan detail. Feet at Y=0, local forward +Z. Mia’s current neutral code silhouette is a stand-in, not a likeness; use R02 before claiming fidelity. Do not fabricate her markings.

## Animations — six queued clips

| Clip ID | Model | Source | Delivery / behavior |
|---|---|---|---|
| sacristan-idle | sacristan | Mixamo, reference R03 | Embed named `Idle` clip in sacristan.glb; same skeleton and bind pose; looping, in-place, no root translation; 0.2 s crossfade. |
| sacristan-walk | sacristan | Mixamo, reference R03 | Embed named `Walk` clip in sacristan.glb; same skeleton and bind pose; looping, in-place, no root translation; 0.2 s crossfade. |
| paladin-idle | paladin | Mixamo, reference R04 | Embed named `Idle` clip in paladin.glb; same skeleton and bind pose; looping, in-place, no root translation; 0.2 s crossfade. |
| paladin-walk | paladin | Mixamo, reference R04 | Embed named `Walk` clip in paladin.glb; same skeleton and bind pose; looping, in-place, no root translation; 0.2 s crossfade. |
| usher-idle | usher | Mixamo, reference R05 | Embed named `Idle` clip in usher.glb; same skeleton and bind pose; looping, in-place, no root translation; 0.2 s crossfade. |
| usher-walk | usher | Mixamo, reference R05 | Embed named `Walk` clip in usher.glb; same skeleton and bind pose; looping, in-place, no root translation; 0.2 s crossfade. |

No hand-keyed locomotion substitute. The Sacristan is booth staff: Idle is active; Walk is delivered for future route changes. Mia is static asleep and requires zero clips. The controller API is `{root, setState(idle|walking|talking), update(dt), dispose()}`. Keep controller IDs, routes, dialogue, interactions, and world coordinates unchanged when selecting the modeled adapter.

## References — five records

| ID | Reference | State | Required evidence |
|---|---|---|---|
| R01 | `assets/minnsace-icon.png` | Available in this repo | Horse-head shape and brand silhouette; model and render review still owed. |
| R02 | Mia appearance reference set | Outstanding | Owner’s actual cat: coat color/markings and face/body views sufficient for a faithful sleeping likeness. |
| R03 | Sacristan Mixamo provenance | Outstanding | Export source/name/date, rig mapping, Idle and Walk files and usage provenance. |
| R04 | Paladin Mixamo provenance | Outstanding | Export source/name/date, rig mapping, Idle and Walk files and usage provenance. |
| R05 | Usher Mixamo provenance | Outstanding | Export source/name/date, rig mapping, Idle and Walk files and usage provenance. |

Brand references and animation provenance are inputs, not extra models. Plain Hunt/Still Blocks have no verified gameplay/palette details; keep the written copy conservative and the proposed exhibit palettes until confirmed.
