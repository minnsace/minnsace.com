# BUILD PROMPT FOR CHATGPT — minnsace.com: The Digital Convention (teardown build)

*For ChatGPT / Codex. You are rebuilding minnsace.com from the ground up as a
walkable 3D convention in cyberspace — the public face of Minnsace Inc. This is
a showcase build: it exists to demonstrate the upper limit of what this studio
produces. Pilate (the owner's AI agent) wrote this prompt, will verify your
output against the live site, and will review your screenshots frame by frame.
The owner gates the look. Read the whole prompt before you change anything.*

*Environment assumed: Codex with the GitHub connector on the `minnsace` account,
your built-in browser for visual checks, web search on, and Blender available
through MCP for Codex (`codex mcp add blender -- uvx mcp-for-blender`). If any
of those is missing, say so before you start rather than working around it.*

*Concurrency — you are not the only builder on this machine. A Claude session
is simultaneously building the owner's apartment site (austinmcgaugh.com) on
the same PC. §4.5 below is written for that reality; it outranks any
assumption in this prompt that you have the machine to yourself.*

---

## 1. What you are building

Visiting minnsace.com should feel like walking into a convention in cyberspace:
a dark neon hall, a grand plaza, exhibitor booths for every Minnsace game and
area, game characters walking the floor that visitors can stop and talk to, and
a glossy reflective floor under all of it.

Reference for the feel (study it, do not copy assets): Samsy's Gen-02 portfolio
world, featured at https://webgpu.com/showcase/gen-02-portfolio-an-immersive-world/
(live at samsy.ninja). The sibling project — the owner's digital apartment at
austinmcgaugh.com (public repo `minnsace/austinmcgaugh.com`) — is the same tech
family: its first-person controls, quality tiers, and hotspot system are proven.
Reuse its patterns.

## 2. Teardown scope — read carefully, this changed

The old minnsace.com is being torn down. Nobody visits it yet, and the owner
has authorized a full rebuild rather than a careful overlay. The rules:

1. **Snapshot before you touch anything.** Fetch and save byte-for-byte copies
   of the four protected routes from the LIVE site:
   `/privacy`, `/app-ads.txt`, `/sudoku/`, `/dailyverse`. These are referenced
   by live App Store, AdMob, and Play listings. They are compliance pages, and
   they are the only survivors.
2. **Everything else may go.** The old homepage and any other legacy pages are
   replaced by the convention. The world lives at the root (`/`).
3. **The protected four must serve byte-for-byte after every deploy.** Your
   build includes an automated check that fetches all four from the deployed
   site and diffs them against your snapshots. A deploy that changes any of
   them is a failed deploy — fix it before anything else.
4. **Work lands on `main` and is tested live.** The owner has directed: commit
   to `main`, let GitHub Pages deploy, and verify against https://minnsace.com
   itself. No staging branch, no PR gate for this build. That makes the
   protected-URL check and your own live verification the safety net — run
   them after every deploy, and if the world is broken on the live site, the
   next commit fixes it before any new feature work.
5. Static hosting (GitHub Pages) for the world. No server code in this build.

## 3. Stack

- Repo: `minnsace/minnsace.com`. You are adding a build system to a plain
  static site; an npm-workspaces layout like the apartment's is welcome.
- three.js pinned (the apartment uses ^0.181.2), imported from `three/webgpu`,
  `WebGPURenderer` with automatic WebGL2 fallback. The page must never
  hard-fail on a browser without WebGPU. Report the backend you tested on.
- First-person controls inherited from the apartment: pointer-lock + WASD on
  desktop; drag-look + tap-to-walk on touch.
- **Mobile landscape gate:** on phones, the world loads in landscape only. In
  portrait, the visitor gets a clear, well-designed rotate-your-phone message
  and the world waits. (Know the platform truth: iOS Safari does not let a web
  page truly lock orientation — the honest implementation is a blocking
  portrait overlay, not a lock. Build that, and don't claim otherwise.)

## 4. Modeling — Blender is your bench

- The booth kit and the characters are modeled in Blender through your MCP
  connection (Blender 5.3 on this machine; there is also a 5.1 install —
  ignore it; Blender is not on PATH and that proves nothing). One Blender MCP
  server runs at a time: if a Claude session holds it, wait or say so.
- **MANIFEST method:** write the asset manifest first (every piece, its
  dimensions, materials, triangle and texture budgets), then generate each
  part as Blender Python, render-check it inside Blender, and only then
  export. If you have not seen a render of a piece, it does not ship.
- Every model leaves Blender as GLB and passes through `gltf-transform`
  (compression + texture discipline) before it enters the site. Record
  before/after sizes in the manifest.
- NPC walk/idle animation comes from Mixamo exports wired onto your models —
  do not hand-keyframe locomotion.
- No placeholder art in anything presented as finished: no grey boxes with
  text labels, no watermarked stock, no lorem ipsum signage. Procedural
  canvas textures you generate are fine for posters and screens — make them
  look designed.

## 4.5 Concurrency rules (the Claude session is running too)

1. **Blender is a shared bench with one seat.** Only one MCP server can hold
   the Blender socket. Test your Blender connection once, at the start. If
   it answers, model in your own `.blend` work files for this project only.
   If it does not answer, the Claude session is holding it: do NOT kill
   Blender, its server, or any process you did not start. Instead, proceed
   with everything that does not need Blender (design doc, floor code, booth
   data, dialogue, integration), and keep a running list of the modeling
   tasks you owe in `docs/convention/BLENDER-QUEUE.md` — piece, dimensions,
   materials, budget — ready to execute the moment the bench frees. Check
   for the bench again at each stage boundary, not in a loop.
2. **The apartment repo is read-only reference.** Never commit, branch,
   push, or open its `.blend` files. Read its code and shipped assets via
   GitHub or the web; if you reuse a brand asset, copy the shipped file
   into this repo and credit the source in the manifest — the two projects'
   working files never mix.
3. **Ports and processes.** Use port **4322** or higher for any local dev
   server (the apartment build uses the defaults). Never kill a process
   listening on a port you did not open, and never force-close a browser,
   a build, or a render you did not start — slow is acceptable, sabotage
   is not. Expect CPU/GPU contention from the parallel build; if a build
   or render is unusually slow, note it in your report and continue.
4. **Austin's attention is shared too.** Batch your questions; where this
   prompt states a default, take it and note that you did, rather than
   stopping to ask. Anything that truly needs him goes in one list at the
   end of a stage report, not as interruptions.

## 5. Stage 0 — Design pass (commit it, then build)

Write `docs/convention/DESIGN.md`:

- **Floor plan.** Grand plaza (spawn) with sight lines down every hall; booth
  rows; the Forge pavilion anchoring the plaza opposite the entrance; a
  mobile row; a small open-source corner. Dimensions stated. Convention
  logic: wide aisles, booths readable from the aisle, no dead ends.
- **The booth kit.** One parametric booth (fascia with title, screen,
  counter, display plinth, accent light) re-skinned per exhibitor from one
  data file — adding a future game is a data entry, not new geometry code.
- **Art direction.** Night/digital: near-black hall, one neon accent per
  booth from that game's palette, emissive trim, glossy dark floor with real
  reflections (planar or screen-space — pick one, justify the cost, budget
  it). State the palette and the signage type treatment.
- **Lighting budget.** Many small lights are the known cost driver in this
  stack. State the budget and how booths share lights before eleven booths
  each demand six.
- **Asset inventory.** Per exhibitor: what exists today (trailer, poster,
  logo, signature object/character) vs what you will model or generate.

## 6. Stage 1 — The walkable floor, live on main

- **Exhibitors** (from the booth data file):
  - The five Forge titles: After Vespers, The Lethecary, NARROWGATE,
    Deadlight Tavern (shipped — its booth links its Steam page), ABSOLUTION.
  - Mobile row: Daily Verse, Plain Hunt, Sudoku (links `/sudoku/`), Still
    Blocks.
  - The Forge pavilion: the engine's own space — "built with our own
    engine" — with a live splat demo if one can be included from existing
    assets without new tooling; otherwise a designed motion display, and
    say so in your report.
  - Open-source corner: one modest booth — "open-source utilities, first
    project in the works." Do not invent a shipped product for it.
- Each booth: fascia title; a screen (trailer if one exists in repo assets,
  otherwise generated motion graphics); poster; a signature object on the
  plinth, modeled per §4 in the game's palette; and an interaction panel
  with the game's one-line pitch and its real link (store page, site page,
  or plainly "in development" with no link).
- The MINNSACE sign and the splat horse-head mark over the plaza — the mark
  modeled in Blender as a clean horse-head; if you work from the apartment
  repo's brand assets, say which; otherwise flag it as a stand-in in your
  report.
- A directory board at spawn listing every exhibitor and its position.
- Ambient life: light haze, animated signage, the reflective floor working.

## 7. Stage 2 — Characters on the floor

- **System first:** NPCs defined in data (name, booth, wander route,
  dialogue file). Dialogue trees are JSON, editable without code, shown in a
  dialogue UI in the Forge Cinema style (name plate, text, choices). Walk
  up, interact, talk; the conversation ends cleanly and the NPC resumes.
- **Cast** (modeled per §4, Mixamo-animated, representation swappable later
  behind one module interface):
  - The Sacristan at the ABSOLUTION booth — that game's handler; dry,
    formal, courteous, clipped. (Tone law for ABSOLUTION's fiction: evil
    stays evil there; the Sacristan is staff, not a villain.)
  - A Paladin in vermilion-trimmed plate wandering the plaza — the studio's
    heraldic knight; talks about the Forge and NARROWGATE.
  - Mia, the owner's cat, asleep on a cushion by the directory board. She
    does not talk. Interacting shows one line: "Mia is asleep. The
    convention is hers; she allows it." (She is the owner's actual cat.
    Non-negotiable.)
  - One mobile-row usher who can pitch each mobile game in one line and
    point at its booth.
- Dialogue: 6–10 nodes each, in character, every factual claim about a game
  true — pitch lines come from the booth data file, single source.

## 8. Designed for, not built

Multiplayer presence is a later phase (it needs a small owned WebSocket
relay; no third-party multiplayer service, ever). Structure the client so
avatar state, name tags, and a chat channel can be added without
restructuring — a network module with a local no-op implementation is
enough. Do not build a server.

## 9. Verification — after every deploy, and in your final report

1. Protected-URL check output: all four routes byte-identical to the
   pre-teardown snapshots.
2. Live-site check at https://minnsace.com in your browser: the world loads,
   WebGPU backend named, a full walk spawn → every booth → back, collision
   sane, no dead ends, no falls through the floor.
3. Screenshots from the live site, 1920×1080: spawn facing the MINNSACE
   sign; the plaza from the Forge pavilion looking back; inside three
   booths; the mobile row; the Sacristan mid-dialogue with the UI open;
   Mia. Plus one phone-landscape frame and the portrait rotate message.
4. Frame rates only from a real GPU run, labelled; software-renderer
   numbers are correctness-only and must be labelled as such. Draw-call and
   texture totals against the design doc's budgets.
5. The build from a clean checkout passes, with the exact commands.

## 10. Rules of the house

- Brand law: Minnsace is a normal game studio founded by a Christian — never
  brand the studio itself as a "Christian game studio" in any copy, signage,
  or dialogue. Individual games carry their own themes plainly (Daily Verse
  is a Bible puzzle game; ABSOLUTION is a priest-exorcist story).
- Copy law: never use the word "steal" in the sense of taking an idea — the
  house phrasing is "learned from". Positive register throughout.
- Do not invent facts: no fake release dates, prices, player counts, or
  shipped products. Unknown status is stated as "in development", and your
  report lists what you could not verify.
- If a requirement conflicts with what the stack makes possible, stop that
  item, say why in your report, and continue with the rest. Silent
  substitution is the one unforgivable move.

*End of prompt. Pilate verifies against the live site. The owner gates the
look.*
