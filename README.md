# PROJECT GENESIS — V4.0 volumetric preview

Main game: https://nimbalkaraditya300-coder.github.io/MYWORLD/ . Classic V3.0: /MYWORLD/legacy.html (old saves and LAN). Laboratory: /MYWORLD/terrain-lab/ . V4 uses a separate save key; no automatic V3 migration. Use classic game to access previous saves. Node LAN server: open http://localhost:8080/legacy.html .

V4 integrates the laboratory Surface Nets density kernel (64 × 64 × 24 m, 0.5 m lattice, 192 potential chunks), selective remeshing, procedural geology, material-linked excavation rewards, basic sampled body and cave-floor collision, smooth gradient normals, rock grain, day/night fog, decorative animated river, terrain grass, compact hotbar and collapsible options. The smaller world is intentional for testing. All 25 original catalogue tools remain available, but LAN is disabled in V4; classic retains it. Approximate collision, simplified material accounting and vehicle physics, no real flowing water, terrain collapse, LOD streaming, or actual browser/GPU performance validation. Test with node test.js; classic tests with node test-legacy.js.

---

# PROJECT GENESIS — V2.0 expansion preview
Original survival/building sandbox. Derived from V0.2; no external assets or libraries.

## Run
Open `index.html` in a desktop browser for solo play. Use Play without mouse capture if needed. For local shared worlds, install Node.js 20+ and run `node server.js`, then open http://localhost:8080 and click LAN. For trusted devices on the same network, start with `HOST=0.0.0.0 ROOM_KEY=your-long-room-key node server.js` (PowerShell: `$env:HOST='0.0.0.0'; $env:ROOM_KEY='your-long-room-key'; node server.js`), open the host's LAN address on port 8080, and allow the port on the private network only. Do not expose this server publicly: it has only a shared room key and trusts client snapshots. GitHub Pages can host solo mode only. Shared world is stored in world.json; individual inventories and survival are local. Concurrent modifications can conflict; the newer server revision wins. Peer position polling is not competitive real-time multiplayer.

## Controls
WASD move, mouse or right drag/arrow keys look, Space jump, Shift sprint. 1 gather, 2 foundation, 3 pillar, 4 wall, 5 floor, 6 roof, 7 excavate, 8 fill, 9 fictional energy blaster, 0 solar, P lamp, O workshop, V buggy. F rotate, Q/E height, C dismantle, H eat, T enter/exit buggy, B craft, R rescue, K save, L load, Esc pause. Use creative toggle for free construction. Export/import JSON to transfer worlds between browser origins and versions.

## Scope and limitations
400 × 400 m chunked heightmap; no enclosed caves. Procedural low-poly WebGL visuals, day/night, decorative water and rain; no photorealistic assets. Modular parts, basic collision, no load-bearing collapse or detailed engineering. Simple bots and survival, fictional combat, abstract crafting, buggy movement and solar/lamp proximity. LAN sharing is a revisioned snapshot demo (up to 16 peers, not load-tested), not an authoritative action server. No online PvP, matchmaking, anti-cheat, scalable persistent world or Unreal Engine port. These remain production work. V1.0 denotes the integrated prototype milestone, not a production release.

## V2.0 expansion preview
The playable world has grown to 400 × 400 m, with 100 terrain chunks, expanded resources, a minimap, low/balanced/high graphics presets, and five new construction pieces: G concrete wall, J glass panel, U steel beam, N fence, M stone floor. Existing V1.0 save keys and central resource IDs are retained; export your save before upgrading. Run `node test.js` for mocked WebGL logic tests. LAN remains a trusted-network snapshot demo, not a public authoritative multiplayer server. Both LAN clients and host must use the current build. Real WebGL rendering, performance and large-scale multiplayer remain unverified.

## V3.0 Frontier (integrated preview)
Third-person camera (Alt+K or View), animated low-poly avatar, touch controls, doors/window walls/stairs, farming, powered processing, battery, cargo truck. Alt+L or Use/inspect interacts with aimed structures. New construction keys X Z Y I [ ] ; or toolbar. Farm/processor/battery time progression is solo-only; LAN shares snapshots, not authoritative game actions. Terrain remains a heightmap; no enclosed caves, structural collapse, production accounts or anti-cheat. Visual/mobile testing and live server load tests remain outstanding. Existing local save key retained; export first. Run node test.js for mock tests.

Support check reports unsupported building pieces using approximate contact/ground tests (no automatic collapse). Grass is generated locally. LAN binding now requires ROOM_KEY of 12+ characters; enter it when prompted. This is shared-room access control, not individual accounts, encryption or an anti-cheat system. Do not expose the server publicly. Construction placement limit: 3000 parts.
