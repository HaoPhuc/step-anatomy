# STEP anatomy

An interactive 3D study anatomy of **STEP** (Spherical Tokamak for Energy Production), the UKAEA / UKIFS prototype spherical tokamak powerplant planned for West Burton, UK. Geometry, counts, materials and operating point follow the 2024 conceptual design compendium published in *Philosophical Transactions of the Royal Society A* (Vol. 382, Issue 2280).

A study reference, not a fabrication drawing or a simulation. Every value on the page shows its source or an honest tag.

Run `npm ci` and `npm run build` with Node 22 or later. Then open `dist/index.html` in a browser, or `dist/STEP.html` for the self-contained offline copy in one file.

## What is where

| File | Holds |
| --- | --- |
| `data.js` | 13 parts, values with evidence tags (S1–S9, `derived`, `assumed`, `awaiting`), joins, take-apart orders, centre-column assembly, run guide and Lawson comparison |
| `machine.js` | procedural geometry from one table of dimensions `D` (centimetres, +z up) |
| `config.js` | scale, opening view, tones, overview SVG drawing and symmetric double-null plasma glow shader |
| `machine.css` | styles only this machine needs |
| `checks/machine.js` | STEP-specific invariants (counts, aspect ratio, containment, PF clearances, sheets, port fasteners) |
| `page/` | title, icon and name |

The viewer comes from [Fusion Anatomy frame](https://github.com/HaoPhuc/fusion-anatomy-frame) 2.0.0, pinned with its hash in `package-lock.json`.

## Controls

- **Select** a part by clicking the model or searching (`/`) in the list.
- **Cutaway** (`C`) opens the front quadrant to show the double-null plasma and in-vessel systems.
- **Outer vessel** (`H`) hides or restores the 16 vacuum-vessel sectors.
- **Explode** (`E`) separates components with the **Spread** slider (`[` / `]`).
- **Inspect** (`I` or double-click) isolates a part; **Take apart** (`T`) separates sub-parts step by step.
- **Whole column** separates the nested centre column (`ifw`, `cs`, `scoils`, `rod`).
- **Themes**: Colour, Greyscale, Blueprint and Hologram in the top bar.

## Checks

| Command | Runs |
| --- | --- |
| `npm run check` | data, shared features, offline copy and smoke tests |
| `npm run release` | the same with no draft value allowed, plus the full layout gate |
| `npm run check -- parity` | one suite: `data`, `parity`, `offline`, `smoke` or `gate` |
| `npx fusion-frame pictures step` | the hub pictures; needs Python with Pillow |

Checks need Node 22 or later and Chrome or Edge. Results go to `out/`. On Windows, `$env:CHECK_FLAGS = '--use-angle=d3d11'` makes them use the graphics card.

## How true it is

- **Published (S1–S8):** major radius 3.6 m, aspect ratio 1.8, elongation 2.93, triangularity 0.5, 3.2 T on axis, 20–25 MA, 1.6–1.8 GW fusion power, 100–200 MWe net (149 MWe reference), TBR 1.17, 16 picture-frame remountable REBCO TF coils (~24 × 11 m, 3 joints each, ~18 GJ), 5 outer PF pairs + 2 S-coil pairs + resistive CS, PF-led 316 LN ICS in 5 modules, outboard-only He-cooled liquid-Li / V-4Cr-4Ti blanket, D₂O-cooled CuCrZr inboard wall, 4 midplane discrete limiters, dynamic double-null divertor and hybrid vertical/port maintenance.
- **Schematic / assumed:** exact PF and S-coil coordinates, ICS ring cross-sections, vessel wall thickness and 16-sector split, 16 blanket sectors, 32 divertor cassettes, bolted port hardware, take-apart travel distances and plasma glow intensity.
- **Omitted (`NOT_DRAWN`):** cryostat, hot cell and buildings, EC/EBW gyrotrons and waveguides, tritium extraction and sCO₂ plant, fast resistive control coils, upper/lower limiter belts, coolant manifolds and cryopumps.
- **Lawson chart:** no measured plasma shot exists for STEP; experimental reference points come from Table I of arXiv:2505.03834 (S9).
