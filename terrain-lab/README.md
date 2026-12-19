# GENESIS Terrain Laboratory — R1 / R2 / R3 experimental kernel

Open https://nimbalkaraditya300-coder.github.io/MYWORLD/terrain-lab/ after Pages deployment. The main V3.0 game and its saves are independent.

## Run and experiment

- Use **Demo enclosed cave** to excavate a sphere underground, leaving solid terrain above it. Use the cross-section Z slider to inspect its extent.
- Select sphere, box, or X-axis rounded tunnel (capsule) and click the cross-section to excavate or add material. Enable 3D surface editing to edit a raycast hit. Drag the 3D view to orbit; scroll to zoom.
- Cutaway clips the 3D mesh, not the terrain data; the 2D slice is a sampled geological cross-section.
- Save/load locally or export/import JSON. Fill can be supplied without inventory limits; the material ledger measures net extracted/supplied mass, not a conserved closed economy.

## Architecture

32 x 32 x 24 metre bounded region, 0.5 metre lattice, 48 chunks of 16 x 16 x 16 cells. The procedural density field is negative in solid material and positive in air. Sparse chunk maps store edited lattice samples and material overrides; original terrain can be regenerated from the seed. CSG min/max operations implement addition/removal. The renderer uses marching tetrahedra, not Surface Nets, for a simple consistent first implementation. It samples shared lattice boundaries and only remeshes chunks affected by changed samples. Materials are assigned procedurally by depth and illustrative ore veins. Material accounting classifies cell centres and multiplies changed cell count by cell volume and approximate bulk density. This is an estimate, not precise fractional volume integration or real geology.

`terrain.js` = engine; `index.html` = interface, WebGL renderer, cross-section, save/load; `tests.js` = regression tests (run `node terrain-lab/tests.js` from repository root with Node installed).

## Limitations / next steps

Bounded laboratory, no LOD, dynamic streaming, Web Workers, mesh indexing, physically accurate shading or real GPU performance benchmark yet. No integrated player collision, terrain stability, flowing water, machines, foundations or multiplayer. Raycast and geometry use sampled fields; exact geometry/collision agreement is future work. True browser WebGL rendering has not been verified by the automated logic tests. The UI fallback was tested with mocked DOM and Canvas. Geometry boundary comparisons use 0.00003 m tolerance for floating-point/near-zero cases. Geological values are illustrative gameplay parameters.

Next: smooth gradient normals, general oriented swept brush API, material-volume convergence tests, worker remeshing and walking collision against terrain including cave ceilings. Integrate into GENESIS only after those checks.

## R2: natural geology and rendering comparison
New worlds use a seeded river valley, ridge, sedimentary basin, coal seam, layered iron-rich rock, copper-bearing intrusive body, quartz vein, river gravel, limestone, sandstone and clay. Deposits are synthetic, compressed to the lab scale; these are not actual surveyed mine coordinates or ore grades. Old saves retain model 1 geology. R2 uses Surface Nets by default with optional Marching Tetrahedra and block mesh comparison; all use the same edited density field. The block renderer is not greedy-meshed; the Surface Nets preview omits quads at the bounded world's exterior and is not yet manifold-validated for every topology. Do not use the comparison as a universal engine benchmark. In three runs on the same seed 4207 world with a 2 m cavity, medians: tetra 655 ms / 40,064 triangles, blocks 3,366 ms / 12,070 triangles, nets 745 ms / 11,844 triangles (JavaScript test runtime, not player hardware; no GPU measurement). 
The viewport-first interface has a compact hotbar, collapsible settings and section; survey locates a remaining sample of the selected material. Natural shader uses procedural world-space noise, derivative normals, adjustable sun direction and fog; no actual texture assets, shadow maps, flowing water, or physically based rendering yet. No prebuilt mines, preserving the untouched-world design. Players create mines using brushes; demo excavation remains available. WebGL visual verification and live FPS benchmarking remain outstanding.

## R3 — Living landscape
Default Surface Nets; Blocks and Marching Tetrahedra remain selectable as reference modes. On the same seed 4207 and radius-2 m cave, three full mesh-generation runs per algorithm in the development JavaScript isolate yielded: blocks 12,070 triangles / median 3,696 ms; tetra 40,064 / 802 ms; nets 11,844 / 829 ms. These measurements exclude renderer buffer construction, vegetation, real browser GPU and device benchmarking; they are not universal performance claims.

R3 adds scalar-field gradient normals, approximate sky exposure for darker caves, procedural rock striations and grain, sun lighting, clear/overcast/mist presets, decorative animated river tiles with view-dependent highlights, and seeded grass geometry grounded by terrain raycasts. Select Settings for visual quality and environment. Natural mode shows the effects; Performance mode hides grass/water and simplifies surface shading; geological survey mode suppresses those decorations. Water is visual only, no flow or physical reflections. Vegetation and river buffers are rebuilt after edits; this is not a large-world optimized foliage system. Ore materials are stylized procedural analogues of geological settings, not real deposit maps or assayed concentrations. The R2 compact UI remains in place.

Mocked renderer checks passed: buffer values finite, gradient normals normalized, water and grass present, cave editing and weather/quality switches. Actual GPU shader compilation, graphical appearance and FPS on real hardware remain unverified. Main game stays unchanged.
