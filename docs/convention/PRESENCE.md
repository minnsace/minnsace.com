# Client presence seam — disabled

`convention/src/network.mjs` exports the same interface for a local no-op and a
future owned WebSocket relay. The default opens **zero sockets**. The deployed
preview sets no presence variables and includes no multiplayer UI or server.

An operator must deliberately rebuild with BOTH `VITE_PRESENCE_ENABLED=true` and
`VITE_PRESENCE_RELAY_URL=wss://<owned relay>/...` before it can connect. There is
no query-string or local-storage enable switch, default hostname, third-party
service, credential, or secret. Do not enable these until the relay and its
security, moderation, and UI have been implemented and reviewed.

## Interface and wire contract

`connect`, `disconnect`, `publishPose({position:{x,z},yaw})`, `setDisplayName`,
`sendChat`, `onAvatars`, `onChat`, `onStatus`, `block(id, bool)`, `mute(id, bool)`,
`tick`, `connected`, `enabled`. Subscriptions return unsubscribe functions.
The world publishes the local pose through this interface; no remote scene
objects are created yet. A later avatar/name-tag representation subscribes to
onAvatars independently of NPCs. Render name/chat strings with textContent.

Every message is JSON with `v:1` and `type`. Client messages:

- `hello {name}` on socket open; names capped at 32 characters.
- `pose {seq,pose:{x,z,yaw}}`, at most 10 Hz, only after handshake.
- `name {name}` after a local display-name change.
- `chat {text}`, capped at 280 characters and one message/second; no recipient
  field, DMs, attachments, or voice channel.

Relay messages (contract only; no relay exists):

- `welcome {id}` assigns the connection's session ID (1–64 ASCII letters,
  digits, underscore or hyphen). Never trust a client-supplied identity.
- `avatars {peers:[{id,name,seq,pose:{x,z,yaw}}]}` is a complete snapshot,
  maximum 64 peers. Sequence increases per peer. Coordinates must be finite
  within hall bounds; stale updates cannot rewind avatars. Missing peers leave.
- `chat {from,text}` references an established peer, not a caller-supplied name.

Frames over 16,384 characters, invalid JSON, versions, IDs and poses are ignored.
No unbounded send queue: bufferedAmount above 16 KiB suppresses sends. Pose Y is
local floor height, not transmitted. Snapshots carry local receipt times for a
future interpolation view; peers expire after 15 seconds when tick/publishPose
runs. Reconnect backs off 1,2,4,8,16 seconds, then stops. Explicit disconnect
cancels pending retry, closes the socket, clears peers, and rejects late events.

## Phase 3 obligations

Block removes avatars and chat; mute removes chat; both are session-local sets.
Incoming proximity chat is accepted only from a known peer within 8 metres of
the last local pose. A small case-insensitive word filter and control-character
stripping provide a client hook, **not a complete moderation system**. These
are unit-tested APIs, not shipped user controls or a claim of safe live chat.

The future relay must enforce origin allowlisting, TLS, server-assigned identity,
schema/byte limits, snapshot size, monotonic sequences, rate and connection
limits, room membership, authoritative proximity, moderation/report handling,
block semantics and session expiry. Client validation is never a trust boundary.
Before enabling: add accessible block/mute/report UI, moderation policy and
filter tests, interpolation/remote avatar budgets, reconnection UX, relay
integration tests and abuse testing. No voice by default; no DMs.

Tests use an in-memory fake socket and clock; they send nothing over a network.

