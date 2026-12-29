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

The viewer comes from [Fusion Anatomy frame](https://github.com/HaoPhuc/fusion-anatomy-frame) 2.1.0, pinned with its hash in `package-lock.json`.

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

<!-- fusion-anatomy-machines:start -->
## All Fusion Anatomy machines

This repository is one machine in the [Fusion Anatomy Hub](https://github.com/HaoPhuc/fusion-anatomy-hub). Shared viewer code lives in [fusion-anatomy-frame](https://github.com/HaoPhuc/fusion-anatomy-frame), and the build skill is [fusion-machine-anatomy](https://github.com/HaoPhuc/fusion-machine-anatomy).

- [C-2W](https://github.com/HaoPhuc/c-2w-anatomy)
- [DIII-D](https://github.com/HaoPhuc/diii-d-anatomy)
- [EU-DEMO](https://github.com/HaoPhuc/eu-demo-anatomy)
- [FuZE](https://github.com/HaoPhuc/fuze-anatomy)
- [GDT](https://github.com/HaoPhuc/gdt-anatomy)
- [ITER](https://github.com/HaoPhuc/iter-anatomy)
- [JET](https://github.com/HaoPhuc/jet-anatomy)
- [JT-60SA](https://github.com/HaoPhuc/jt-60sa-anatomy)
- [LHD](https://github.com/HaoPhuc/lhd-anatomy)
- [Magnum-PSI](https://github.com/HaoPhuc/magnum-psi-anatomy)
- [MAST Upgrade](https://github.com/HaoPhuc/mast-u-anatomy)
- [MinimaK SPM1](https://github.com/HaoPhuc/minimak-spm1-anatomy)
- [NIF](https://github.com/HaoPhuc/nif-anatomy)
- [OMEGA](https://github.com/HaoPhuc/omega-anatomy)
- [Polaris](https://github.com/HaoPhuc/polaris-anatomy)
- [RFX-mod](https://github.com/HaoPhuc/rfx-mod-anatomy)
- [SPARC](https://github.com/HaoPhuc/sparc-anatomy)
- [SSPX](https://github.com/HaoPhuc/sspx-anatomy)
- **[STEP](https://github.com/HaoPhuc/step-anatomy) (this repository)**
- [Wendelstein 7-X](https://github.com/HaoPhuc/wendelstein-7x-anatomy)
- [WEST](https://github.com/HaoPhuc/west-tokamak-anatomy)
- [Z Machine](https://github.com/HaoPhuc/z-machine-anatomy)
- [ZETA](https://github.com/HaoPhuc/zeta-anatomy)

<!-- fusion-anatomy-machines:end -->
