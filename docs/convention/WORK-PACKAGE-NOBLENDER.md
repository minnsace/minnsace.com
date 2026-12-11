# minnsace.com convention — Blender-free work package (for ChatGPT/Codex)

Blender is being repaired separately. This package is everything in the
convention build that does NOT need Blender. Do not invoke Blender or
its MCP, do not wait on it, and do not let the queued models block any
of this. The standing build prompt (`CONVENTION-PROMPT-CHATGPT.md`) and
`SPEC.md` still govern; this package sequences the Blender-free work
first.

## Ground rules (unchanged)

- The four protected routes — `/privacy`, `/app-ads.txt`, `/sudoku/`,
  `/dailyverse` — survive byte-for-byte. Snapshot before, byte-diff
  after every deploy.
- Work lands on `main` and is tested live at minnsace.com. The
  homepage release gate stays as it is until the modeled floor passes.
- Portrait phones get the landscape gate, same as the apartment.
- WebGPU preferred, WebGL2 fallback, honest mobile budgets.
- Keep `docs/convention/BLENDER-QUEUE.md` current: every model the
  Blender session owes gets an entry precise enough to execute without
  questions later (dimensions, style notes, export format, triangle
  budget, where it lands in the scene).

## The work, in order

### 1. The hall and booth kit from code geometry

Build the grand plaza and the booth kit from code (extrusions,
primitives, emissive materials, the planar-reflection floor) — no
modeled assets. Booths for the five Forge titles (After Vespers, The
Lethecary, NARROWGATE, Deadlight Tavern, ABSOLUTION), the mobile row
(Daily Verse, Plain Hunt, Sudoku, Still Blocks), the Forge pavilion,
and the open-source corner (presented as a first project in the works —
do not invent a shipped product). Fascia signage, screens, and hotspot
panels wired to their store/demo links. Where a modeled signature
object belongs later, place a clean stand-in and add the real one to
the Blender queue.

### 2. The dialogue system and all of its content

The data-driven dialogue engine (Forge Cinema style trees, editable
without code) and the full written content for every character:

- The Sacristan at ABSOLUTION's booth — in character, and ABSOLUTION's
  cast does not get cute: evil stays evil in Minnsace fiction.
- A wandering Paladin who points visitors at the Forge titles.
- The mobile-row usher covering the four mobile games.
- Mia asleep on a cushion by the directory board, with exactly one
  fixed line: "Mia is asleep. The convention is hers; she allows it."

Characters are code-built stand-in figures for now (the spec's Phase 2
explicitly starts with stylized stand-ins); their models and Mixamo
animations go in the Blender queue. The NPC system — wandering,
booth-staffing, walk-up talk prompt — must not care which
representation a character uses, so the modeled versions swap in
without a rewrite.

### 3. Directory board and wayfinding

The plaza directory board lists every booth and area and can route a
visitor (highlight path or teleport offer — pick one and say which).
Explore / Exhibitors / Studio navigation stays consistent with it.

### 4. The Phase 3 network layer, client side only

Design and land the client network layer the spec asks Phase 1's
architecture to anticipate: a presence module behind a flag that
defaults off, speaking to a WebSocket relay that does not exist yet.
No server work, no live multiplayer — just the seam, documented.

### 5. Verification pass

- Protected-route byte checks after deploy.
- WebGPU and WebGL2 passes, portrait-gate check, frame budgets on the
  plaza at the standard viewpoints.
- Tests green; anything you cannot run, say so plainly.

## Report

What landed per item, commit hashes, what the live site shows now,
the state of the Blender queue (how many models, animations, and
references it holds), and anything blocked on something other than
Blender.
