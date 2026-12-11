# minnsace.com — The Digital Convention

Austin's direction, 2026-12-10. Written by Pilate the same day.

## The idea

austinmcgaugh.com is Austin's digital apartment — personal, a home.
**minnsace.com is Minnsace's convention center** — public, a place you *go*.

Visiting minnsace.com should feel like walking into a convention in cyberspace:
a neon digital hall, exhibitor booths for every game and area Minnsace works in,
characters from the games walking the floor that you can stop and talk to, and —
eventually — other real visitors walking it with you.

Reference: Samsy's Gen-02 portfolio world (featured at
https://webgpu.com/showcase/gen-02-portfolio-an-immersive-world/, live at
samsy.ninja) — a walkable 3D world where each space reveals work, built on
Three.js + custom WebGPU. Same family of tech as the apartment (three.js
WebGPU renderer with automatic WebGL2 fallback), bigger ambition.

This is also the metaverse thesis made concrete: the Forge builds the digital
world, and this is the world's front door.

## Hard constraints

- **Store-referenced URLs must never break.** `/privacy`, `/app-ads.txt`,
  `/sudoku/`, `/dailyverse` are referenced by live App Store / AdMob /
  Play listings. Any rebuild preserves those routes byte-for-byte or redirects
  them properly. Non-negotiable, checked at every deploy.
- ~~The convention lives at the root (`/`) as an overlay world; the existing
  plain pages keep working underneath it.~~ **Superseded 2026-12-10 evening
  (Austin): full teardown instead** — the world replaces the site at the
  root; ONLY the four protected routes above survive, byte-for-byte. Nobody
  visits the site yet, so updates land on `main` and are tested live at
  minnsace.com. Phones get the landscape gate (portrait = rotate message),
  same as the apartment v4.
- Static hosting (GitHub Pages) for the world itself, same as today.
  Multiplayer (Phase 3) is the one piece that needs a server — see below.
- Performance law from the apartment carries over: WebGPU preferred, WebGL2
  fallback, honest mobile budgets, no page that only works on a gaming PC.

## The world (design sketch)

- **Grand plaza** — spawn point. MINNSACE sign, the splat horse-head mark,
  a directory board, sight lines down every hall. Night/digital look: dark
  hall, neon accents, reflective floor.
- **Booths, not rooms.** Each game/area gets an exhibitor booth in the
  convention sense: branded fascia with the title, a screen playing its
  trailer/clips, a playable demo or store link, a small display of its
  signature object or character. Replication-booth feel — the same booth kit
  re-skinned per game, so adding a game later is cheap.
  - The five Forge titles: After Vespers, The Lethecary, NARROWGATE,
    Deadlight Tavern, ABSOLUTION.
  - Mobile row: Daily Verse, Plain Hunt, Sudoku, Still Blocks.
  - The Forge itself: an engine pavilion — splat demos, the "built with our
    own engine" story.
  - Open-source / crypto corner: the utility-layer projects as they ship.
- **Characters on the floor.** NPCs from the games wander the plaza and staff
  their booths. Walk up, press talk, get a dialogue tree in the Forge Cinema
  style — in character, pointing you at their game. (Evil stays evil:
  ABSOLUTION's cast doesn't get cute.)
- **Reflections are the look.** Glossy dark floor with real reflections
  (planar reflection or screen-space), neon signage, emissive trim — the
  "cool neon digital convention" read Austin asked for. The apartment's
  clustered-lighting lesson applies: many small lights are the cost driver;
  budget them from the start.

## Phases

**Phase 0 — Design pass.** Floor plan, booth kit design, art direction
(neon palette, signage, floor), area list, asset inventory (which trailers,
posters, characters exist today). Output: a design doc a builder can execute
without guessing — same pattern as the apartment's DESIGN-RESEARCH stage.

**Phase 1 — Walkable floor (single-player).** Plaza + booths for everything
above, first-person walk (the apartment's controls), screens, signage,
hotspot panels with store/demo links. Static, ships on Pages. This alone
delivers "going to minnsace.com feels like arriving at a convention."

**Phase 2 — Characters.** NPCs walking the floor + staffing booths, scripted
dialogue trees (data-driven, editable without code). Stylized stand-in
models first; splat-based characters swap in as Forge assets allow — the
booth/NPC system shouldn't care which representation a character uses.

**Phase 3 — Multiplayer presence.** Visitors see each other: simple avatars,
name tags, proximity text chat. Pages is static, so this needs one small
owned WebSocket relay (a tiny server we run ourselves — consistent with the
ownership doctrine; no platform dependency). Client gets its network layer
in Phase 1's architecture so this is an addition, not a rewrite. Trust &
safety basics ship with it: no voice by default, block/mute, profanity
filter, no DMs.

**Phase 4 — Live convention life (later, optional).** Scheduled event days,
booth talks / dev Q&A sessions in-world, LLM-driven character chat behind
cost controls and guardrails, seasonal re-skins. Only once the floor has
real traffic.

## Open decisions (Austin's, when we get there)

- Avatar style for visitors in Phase 3 (simple robed figures? splat people?
  robot ushers on brand?).
- Whether the Forge pavilion runs live splat demos in-browser (it should,
  eventually — it's the best Forge advertisement that exists).
- Name for the place, if it wants one beyond "minnsace.com".

## Status

- 2026-12-10: Vision set by Austin; this spec written by Pilate. Held at
  spec that morning at Austin's call.
- 2026-12-10 evening: **Austin un-held it.** ChatGPT builds it (Codex +
  GitHub connector + Blender MCP). Teardown scope and direct-to-main live
  testing authorized (see Hard constraints). Build prompt:
  `CONVENTION-PROMPT-CHATGPT.md` in this folder (supersedes the generic
  `CONVENTION-BUILD-PROMPT.md` written earlier the same day).
