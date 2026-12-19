# PROJECT GENESIS — V2.0 expansion preview
Original survival/building sandbox. Derived from V0.2; no external assets or libraries.

## Run
Open `index.html` in a desktop browser for solo play. Use Play without mouse capture if needed. For local shared worlds, install Node.js 20+ and run `node server.js`, then open http://localhost:8080 and click LAN. For trusted devices on the same network, start with `HOST=0.0.0.0 node server.js` (PowerShell: `$env:HOST='0.0.0.0'; node server.js`), open the host's LAN address on port 8080, and allow the port on the private network only. Do not expose this server publicly: it has no authentication and trusts client snapshots. GitHub Pages can host solo mode only. Shared world is stored in world.json; individual inventories and survival are local. Concurrent modifications can conflict; the newer server revision wins. Peer position polling is not competitive real-time multiplayer.

## Controls
WASD move, mouse or right drag/arrow keys look, Space jump, Shift sprint. 1 gather, 2 foundation, 3 pillar, 4 wall, 5 floor, 6 roof, 7 excavate, 8 fill, 9 fictional energy blaster, 0 solar, P lamp, O workshop, V buggy. F rotate, Q/E height, C dismantle, H eat, T enter/exit buggy, B craft, R rescue, K save, L load, Esc pause. Use creative toggle for free construction. Export/import JSON to transfer worlds between browser origins and versions.

## Scope and limitations
400 × 400 m chunked heightmap; no enclosed caves. Procedural low-poly WebGL visuals, day/night, decorative water and rain; no photorealistic assets. Modular parts, basic collision, no load-bearing collapse or detailed engineering. Simple bots and survival, fictional combat, abstract crafting, buggy movement and solar/lamp proximity. LAN sharing is a revisioned snapshot demo (up to 16 peers, not load-tested), not an authoritative action server. No online PvP, matchmaking, anti-cheat, scalable persistent world or Unreal Engine port. These remain production work. V1.0 denotes the integrated prototype milestone, not a production release.

## V2.0 expansion preview
The playable world has grown to 400 × 400 m, with 100 terrain chunks, expanded resources, a minimap, low/balanced/high graphics presets, and five new construction pieces: G concrete wall, J glass panel, U steel beam, N fence, M stone floor. Existing V1.0 save keys and central resource IDs are retained; export your save before upgrading. Run `node test.js` for mocked WebGL logic tests. LAN remains a trusted-network snapshot demo, not a public authoritative multiplayer server. Both LAN clients and host must use the current build. Real WebGL rendering, performance and large-scale multiplayer remain unverified.

## V3.0 Frontier (integrated preview)
Third-person camera (Alt+K or View), animated low-poly avatar, touch controls, doors/window walls/stairs, farming, powered processing, battery, cargo truck. Alt+L or Use/inspect interacts with aimed structures. New construction keys X Z Y I [ ] ; or toolbar. Farm/processor/battery time progression is solo-only; LAN shares snapshots, not authoritative game actions. Terrain remains a heightmap; no enclosed caves, structural collapse, production accounts or anti-cheat. Visual/mobile testing and live server load tests remain outstanding. Existing local save key retained; export first. Run node test.js for mock tests.
