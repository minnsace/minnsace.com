# Editing dialogue and wayfinding

Edit `convention/data/dialogue/*.json`. No JavaScript changes are needed to
rewrite lines, add choices, or route to an existing exhibitor/area.

Each tree has `start` and keyed `nodes`. A node has `text` and/or `pitchRef`
(an ID from booths.json) and `choices`. Pitch copy is resolved from booths.json
at display time so game claims stay in one place. Choices have `label` and
`next`: another node ID, or null to leave. Optional `visit` offers a teleport
to an ID in booths.json or areas.json, closes the conversation and travels.
There is no executable script or arbitrary URL in dialogue data.

The Sacristan has eight nodes: courteous, clipped booth staff; evil remains evil.
The Paladin has ten nodes, including all five Forge titles, pavilion and directions.
The usher has eight nodes covering all four mobile games. Mia has **no dialogue
tree**: her sole fixed observation line lives in npcs.json. It is narration, not
speech. Do not add greeting, farewell, choices, or alternate Mia lines.

NPC data owns IDs, names, booth, route, speed, optional facing yaw and dialogue
ID. Speed zero staffs a booth; the Paladin and usher patrol. Interacting pauses
that NPC's controller, and closing resumes its previous route. Both static code
figures and GLB/Mixamo views implement `{root,setState,update,dispose}`; the
controller and dialogue never inspect mesh shape or skeleton.

The directory uses **explicit teleport offers**, including each booth and six
areas. Teleports validate collision-free landing points. Free walking and
touch tap-to-walk still use collision-aware navigation. The physical board opens
the same Exhibitors drawer as the menu/HUD. Studio links to the Forge pavilion.
Portrait phone mode keeps the directory readable but does not start the world.

Run `npm run test:convention` after edits: checks cover reachability/exits,
pitch references, all destinations, all five Paladin titles and Mia's exact line.
