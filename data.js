// STEP Prototype Powerplant • 2024 conceptual design baseline (Philos. Trans. R. Soc. A 382, Issue 2280).
// Every value carries a source id (S1–S9) or an honest tag: derived, assumed, awaiting. No verify tags remain.
(function(root) {
  const K = MachineData(), { part, sheet } = K;
  const A = 'assumed', U = 'awaiting', D = 'derived';

  const SOURCES = K.sources([
    ['Concept overview', 'Concept design overview: a question of choices and compromise', 'C. Waldon, S. I. Muldrew, J. Keep, R. Verhoeven, T. Thompson, M. Kisbey-Ascott · Philos. Trans. R. Soc. A 382, 20230414', 'https://doi.org/10.1098/rsta.2023.0414', '2024', 'Tables 1–2: major radius 3.6 m, inboard radius 1.6 m, aspect ratio 1.8, elongation 2.93, triangularity 0.5 (positive), Bt 3.2 T, Ip 20–25 MA, Pfus 1,600–1,800 MW, Pnet 100–200 MWe (149 MWe predicted), TBR 1.17, 16 remountable REBCO TF coils (3 joints each), dynamic double-null divertor, EC+EBW HCD, He-cooled liquid Li blanket at 600 °C, water-cooled centre column and divertor, vertical maintenance, West Burton site, 2040s target.'],
    ['Magnetic cage', 'The magnetic cage', 'E. Nasr, S. C. Wimbush, P. Noonan, P. Harris, R. Gowland, A. Petrov · Philos. Trans. R. Soc. A 382, 20230407', 'https://doi.org/10.1098/rsta.2023.0407', '2024', '16 picture-frame HTS (REBCO) TF coils (~24 m high × 11 m wide, ~18 GJ stored energy, ~17 T inboard peak, 90 kA at 20 K, Tcs 40 K, 40 turns in 4 radial pancakes, 230 tapes/cable, ~45 km total cable); >20 m centre rod (>200 A/mm²) with inboard TF limbs, S1/S2 coils and resistive CS (~9 Vs unipolar, 1–2 MA in 3–10 s); 7 mirrored PF pairs (P3, P4, P5, P6, P9, S1, S2); PF-led 316 LN ICS in 5 modules (≤1,500 t each, 74 mm max displacement).'],
    ['In-vessel components', 'Managing the heat: In-Vessel Components', 'J. Cane, A. Barth, J. Farrington, E. Flynn, S. Kirk, J. Lilburne, Z. Vizvary · Philos. Trans. R. Soc. A 382, 20230408', 'https://doi.org/10.1098/rsta.2023.0408', '2024', 'VIVS architecture; integrated OFW/blanket (He 80 bar, 600 °C, tile-on-heat-sink); full-height D2O-cooled CuCrZr IFW on low-swelling steel (~1.3 MW/m² steady state) plus water-cooled inboard shield; 4 outboard midplane discrete limiters plus upper/lower limiter belts (He jet impingement, W heavy alloy, horizontal port-removable); separated divertor PFC modules and cassettes (D2O, zoned tile-on-heat-sink <10 MW/m², W monoblocks 10–20 MW/m², CPS liquid Sn >20 MW/m²).'],
    ['Maintenance and joints', 'Unlocking maintenance—architecting STEP for maintenance and realizing remountable magnet joints', 'A. van Arkel, C. Lamb, H. Robinson, Y. Dieudonné · Philos. Trans. R. Soc. A 382, 20230415', 'https://doi.org/10.1098/rsta.2023.0415', '2024', 'Hybrid maintenance (vertical primary via upper TF limbs and vessel lid, ~1,300 t crane + adaptors; horizontal ports for limiters and inspection); 48 remountable magnet joints (~2,000 connections) plus 1 fixed corner per coil; praying-hands pressed Cu–Cu edge-to-edge interleaving fingers, 10–25 MPa clamp pressure, flared transition and compliance region; Table 1 resistance (1 nΩ target: ~16 kW ohmic / ~1 MW cryo; 5 nΩ limit: ~78 kW / ~5 MW); gasket-sealed port service connections.'],
    ['Plasma burn', 'Plasma burn—mind the gap', 'H. Meyer · Philos. Trans. R. Soc. A 382, 20230406', 'https://doi.org/10.1098/rsta.2023.0406', '2024', 'Positive-triangularity H-mode dynamic double-null flat-top (EC-HD reference Ip 21 MA, PHCD 50–150 MW, Q ≲ 10, fBS 0.8–0.9, frad ~70% Xe core + Ar edge/SOL, SOL width 1–2 mm); microwave-only ECCD+EBCD; symmetric detached divertors with ITER-like dome passage to 24 outboard cryopumps (~30 m³/s).'],
    ['Tritium and blanket', 'Fusing together an outline design for sustained fuelling and tritium self-sufficiency', 'M. Lord, I. Bennett, C. Harrington, A. Cooper, D. Lee-Lane, A. Cureton, C. Olde, M. Thompson, D. Jayasundara, T. Meatyard · Philos. Trans. R. Soc. A 382, 20230410', 'https://doi.org/10.1098/rsta.2023.0410', '2024', 'He-cooled liquid Li outboard blanket (35–45% 6Li, no multiplier, V-4Cr-4Ti structure, ~8 mm U-shaped He tubes, stiffening grids, He 400→444 °C in OFW then 600 °C in breeding zone); TBR ≥ 1.10 threshold, 1.17 achieved; 24 cryopumps (50 K Ar / 15 K charcoal DT panels); inboard cryogenic D-T pellet fuelling.'],
    ['Net power', 'Staying positive: producing net power', 'J. Acres, I. Antoniou, F. Christie, D. Blackburn, S. Knight · Philos. Trans. R. Soc. A 382, 20230404', 'https://doi.org/10.1098/rsta.2023.0404', '2024', 'Power balance: Pfus 1,750 MWth reference, Pbreeding + Paux 417 MWth → Ptherm 2,167 MWth (2,122 MWth integrated); indirect sCO2 Brayton cycle (~40–41% efficiency → 925 MWe gross, ~776 MWe parasitic incl. ~362 MWe HCD, ~166 MWe pumping, ~20–30 MWe cryoplant → 149 MWe net).'],
    ['Theme introduction', 'The Spherical Tokamak for Energy Production: theme issue introduction', 'I. T. Chapman, S. C. Cowley, H. R. Wilson · Philos. Trans. R. Soc. A 382, 20230416', 'https://doi.org/10.1098/rsta.2023.0416', '2024', 'UK government funded the first design stages of STEP in 2019; 5-year, >1,000 person-year conceptual design phase summarised in the 2024 theme issue.'],
    ['Lawson data', 'Continuing progress toward fusion energy breakeven and gain as measured against the Lawson criteria', 'S. E. Wurzel and S. C. Hsu · arXiv:2505.03834', 'https://arxiv.org/pdf/2505.03834#page=6', '2025', 'Table I experimental reference points (JET 1991, TFTR, EAST) for comparison in the Lawson chart.'],
  ], '2026-12-28');
  SOURCES[7].background = true;
  SOURCES[8].background = true;

  const IDENTITY = {
    name: 'STEP',
    model: 'SPP Concept 2024',
    kind: 'Prototype spherical tokamak',
    place: 'UKIFS / UKAEA · West Burton, UK',
    intro: 'The UK prototype spherical tokamak powerplant. Open a remountable TF coil, separate the compact centre column, or switch off the double-null plasma to inspect the liquid-lithium blanket.',
    tags: ['S1', 'S2', 'S3'],
    drawing: '-1350 -1380 2700 2760',
    line: 'STEP Prototype Powerplant · 2024 conceptual design baseline. All performance figures are design projections.',
    schematic: 'Global geometry, coil counts, materials and operating point follow the 2024 concept papers. Coil coordinates, vessel wall thickness, port hardware and separation distances are schematic.',
  };

  const VESSEL_VIEW = { label: 'Vacuum vessel', parts: ['vessel'] };
  const GROUPS = [
    { id: 'core', name: 'Plasma and in-vessel' },
    { id: 'column', name: 'Centre column' },
    { id: 'magnets', name: 'Magnets and structure' },
    { id: 'boundary', name: 'Vessel and access' },
  ];

  // ---------- 1. Plasma and in-vessel ----------
  part('plasma', 'Plasma', 'core', 1, '#f6509e', 'Magnetic fields confine a highly elongated deuterium-tritium plasma in a compact spherical torus. Two X-points route exhaust to upper and lower divertors.', [
    ['Major radius', '3.6 m', 'S1'],
    ['Aspect ratio', '1.8', 'S1'],
    ['Minor radius', '2.0 m (3.6 ÷ 1.8)', D],
    ['Elongation', '2.93', 'S1'],
    ['Triangularity', '0.5 (positive)', 'S1'],
    ['Plasma current', '20–25 MA', 'S1'],
    ['Fusion power', '1,600–1,800 MW', 'S1'],
    ['Net electricity', '100–200 MWe', 'S1'],
    ['Reference net power', '149 MWe', 'S7'],
    ['Heating and current drive', 'EC and EBW microwaves (50–150 MW)', ['S1', 'S5']],
  ], 'All values are 2024 design projections (EC-HD reference uses 21 MA, Q ≲ 10, bootstrap fraction 0.8–0.9, ~70% core radiation via Xe seeding). No discharge has been built or observed.', 'spec');
  sheet('plasma', 'Plasma boundary', [
    ['Configuration', 'Positive-triangularity H-mode, dynamic double-null', ['S1', 'S5']],
    ['Scrape-off layer width', '1–2 mm (design range)', 'S5'],
    ['Core radiation fraction', '≈ 70% (Xe-doped pellets)', 'S5'],
    ['Edge glow', 'Illustrative boundary and four exhaust legs', A],
  ], 'Both upper and lower X-points sit on the same nominal contour so power splits between top and bottom divertors.');

  part('blanket', 'Outboard blanket', 'core', 16, '#cf9542', 'Surrounds the outboard plasma to capture 14 MeV neutron heat at 600 °C and breed tritium in enriched liquid lithium. There is no inboard breeding blanket.', [
    ['Location', 'Outboard only (liquid Li, 35–45% ⁶Li)', ['S1', 'S6']],
    ['Tritium breeding ratio', '1.17 (threshold ≥ 1.10)', ['S1', 'S6']],
    ['Coolant', 'Helium, 80 bar, 600 °C outlet', ['S1', 'S3', 'S6']],
    ['Structural alloy', 'Vanadium (V-4Cr-4Ti)', 'S6'],
    ['Sectors drawn', '16 (matches TF pitch)', A],
    ['Final module count', null, U],
  ], 'No lead or beryllium neutron multiplier is required with liquid lithium. The first wall forms the front skin of the breeding module box to boost TBR by about 5%.');
  sheet('blanket', 'First wall', [
    ['Integration', 'Series-cooled with breeding zone (He 400→444 °C)', ['S3', 'S6']],
    ['Concept', 'Tile-on-heat-sink, steady-state < 1.3 MW/m²', 'S3'],
    ['Drawn thickness', '8 cm', A],
  ], 'Integrated directly into the pressure boundary of the blanket module box to minimise neutron-absorbing steel between the plasma and lithium.');
  sheet('blanket', 'Lithium breeder', [
    ['Breeder', 'Slow-flowing pure liquid lithium (no multiplier)', 'S6'],
    ['⁶Li enrichment', '35–45%', 'S6'],
    ['Cooling tubes', '≈ 8 mm U-shaped He tubes to 600 °C', 'S6'],
    ['Drawn thickness', '68 cm', A],
  ], 'Solid band represents the liquid lithium chambers, stiffening grids and immersed U-tube helium coils.');
  sheet('blanket', 'Back structure', [
    ['Material', 'Vanadium alloy (V-4Cr-4Ti)', 'S6'],
    ['Attachment details', null, U],
  ], 'Structural backing and manifold envelope facing the vacuum vessel.');

  part('limiters', 'Discrete limiters', 'core', 4, '#c57c4b', 'Four outboard midplane limiters protect the blanket during ramp-down and unplanned radial excursions. Upper and lower limiter belts are omitted for clarity.', [
    ['Midplane discrete limiters', '4', 'S3'],
    ['Coolant', 'Helium jet impingement', 'S3'],
    ['Heat sink material', 'Tungsten heavy alloy', 'S3'],
    ['Maintenance route', 'Horizontal port (no lid removal)', ['S3', 'S4']],
    ['Fasteners and seals', null, U],
  ], 'Designed as sacrificial protection against vertical displacement events and runaway electrons so damaged units can be swapped through horizontal ports in months rather than opening the vessel lid.');
  sheet('limiters', 'Armour tiles', [
    ['Material', 'Solid tungsten armour', 'S3'],
    ['Drawn thickness', '5 cm', A],
  ], 'Sacrificial plasma-facing surface biased proud of the outboard first wall.');
  sheet('limiters', 'Jet-impingement heat sink', [
    ['Technology', 'Pipe-in-pipe helium jet impingement', 'S3'],
    ['Material', 'Tungsten heavy alloy (400–600 °C)', 'S3'],
  ], 'Gas cooling avoids water-steam hazards during an off-normal loss-of-coolant event.');
  sheet('limiters', 'Support stalk', [
    ['Access', 'Through horizontal equatorial port bay', ['S3', 'S4']],
    ['Structural mounting', null, U],
  ], 'Schematic carrier retracting radially into the equatorial port.');

  part('divertor', 'Divertor', 'core', 32, '#60758b', 'Upper and lower divertor rings absorb plasma exhaust in a detached dynamic double-null geometry. Each cassette pairs an inboard X-type leg with an extended outboard leg.', [
    ['Configuration', 'Dynamic double-null', ['S1', 'S5']],
    ['Inboard / outboard geometry', 'X-type / extended leg', 'S1'],
    ['Cassettes drawn', '32 (16 upper, 16 lower)', A],
    ['Coolant', 'Heavy water (D₂O)', 'S3'],
    ['Peak steady-state heat flux', '< 20 MW/m² (10–20 at strike points)', ['S1', 'S3']],
    ['Cassette mass and fixings', null, U],
  ], 'Heavy water scatters neutrons back into the outboard blanket to raise TBR while handling high heat flux. An ITER-like dome channels recycled neutrals toward 24 outboard cryopumps.');
  sheet('divertor', 'Strike-point armour', [
    ['Zone load', '10–20 MW/m²; > 20 MW/m² transients', 'S3'],
    ['Technologies', 'W monoblocks (swirl tape) & CPS liquid tin', 'S3'],
    ['Armour thickness', null, U],
  ], 'Zoned strike-point targets protect the high-flux inner and outer footprints; liquid tin in a ~100 µm tungsten capillary porous structure buffers ELM transients.');
  sheet('divertor', 'Baffle tiles', [
    ['Zone load', '< 5 MW/m² flat-top (10 MW/m² margin)', 'S3'],
    ['Concept', 'Tile-on-heat-sink PFC modules', 'S3'],
  ], 'Larger, lower-part-count tile modules flank the strike-point zones and baffle neutral gas.');
  sheet('divertor', 'Dome', [
    ['Role', 'Neutral-pumping passage to outboard cryopumps', 'S5'],
    ['Pumping speed', '≈ 30 m³/s via 24 cryopumps', ['S5', 'S6']],
  ], 'Prevents direct line-of-sight from recycled neutrals back into the plasma core.');
  sheet('divertor', 'Support cassette', [
    ['Architecture', 'Separated from shorter-life PFC modules', 'S3'],
    ['Locking and coolant joints', null, U],
  ], 'Separate cassette cooling loop lets worn plasma-facing modules be exchanged independently of the support body.');

  // ---------- 2. Centre column ----------
  part('ifw', 'Inboard first wall', 'column', 1, '#7d90a6', 'Full-height plasma-facing wall and water-cooled neutron shield wrapping the compact centre column. Takes ramp-up heat loads in place of a discrete inboard limiter.', [
    ['Role', 'Full-height wall limiter and shield (no breeding)', ['S1', 'S3']],
    ['Steady-state heat load', '≈ 1.3 MW/m²', 'S3'],
    ['Coolant', 'Heavy water (D₂O)', 'S3'],
    ['Heat sink', 'CuCrZr (200–350 °C window)', 'S3'],
    ['Support structure', 'Low-irradiation-swelling steel', 'S3'],
    ['Inboard build budget', '1.6 m total radius', 'S1'],
    ['Exact layer thicknesses', null, U],
  ], 'Switching the inboard coolant from helium to heavy water improves magnet shielding by 5–10% and lifts TBR by 0.015 compared with light water.');
  sheet('ifw', 'First-wall tiles', [
    ['Armour', 'Solid tungsten tiles', 'S3'],
    ['Drawn thickness', '5 cm', A],
  ], 'Faces the inboard plasma gap across the full height of the column.');
  sheet('ifw', 'CuCrZr heat sink', [
    ['Material', 'Copper-chromium-zirconium alloy', 'S3'],
    ['Drawn thickness', '7 cm', A],
  ], 'High thermal conductivity allows full-height coolant runs with fewer in-vessel pipe joints.');
  sheet('ifw', 'Inboard shield', [
    ['Coolant', 'Water / heavy water (D₂O)', ['S1', 'S3']],
    ['Drawn thickness', '21 cm', A],
  ], 'Protects the inner HTS TF limbs and solenoid from 14 MeV neutron heating.');

  part('cs', 'Central solenoid', 'column', 1, '#ce8047', 'A compact resistive solenoid wrapped around the inboard TF limbs. Drives plasma breakdown and initial current ramp-up before microwave current drive takes over.', [
    ['Type', 'Resistive (non-superconducting)', 'S2'],
    ['Flux swing', '≈ 9 Vs (unipolar)', 'S2'],
    ['Inductive ramp-up', '1–2 MA over 3–10 s', 'S2'],
    ['Winding dimensions and turns', null, U],
  ], 'A resistive coil tolerates higher neutron flux than HTS near the core, extending the lifetime of the line-removable centre rod. After 3–10 s it is fully de-energised.');
  sheet('cs', 'Solenoid winding', [
    ['Drawn radii', '0.80–1.02 m, ±5.4 m height', A],
    ['Conductor cooling', null, U],
  ], 'Wrapped around the 16 inboard TF limbs inside the S1/S2 shaping coils.');

  part('scoils', 'Divertor shaping coils', 'column', 4, '#3c8e99', 'Two mirrored pairs of HTS shaping coils (S1 and S2) mounted on the centre rod to flare magnetic field lines into the inboard X-type divertor legs.', [
    ['Coils', '4 (S1 and S2 mirrored pairs)', 'S2'],
    ['Function', 'Shape inner divertor legs', 'S2'],
    ['Mounting', 'Wrapped on centre rod', 'S2'],
    ['Conductor', 'HTS (REBCO)', 'S2'],
    ['Exact R, Z coordinates', null, U],
  ], 'Space constraints keep shielding thin and force high engineering current densities in these coils, limiting centre-rod lifetime.');
  sheet('scoils', 'Shaping coil', [
    ['Labelled pairs', 'S1 (inner) and S2 (outer), above & below', 'S2'],
    ['Drawn coordinates', 'Schematic on centre rod (R 0.80–1.04 m)', A],
  ], 'Removed vertically as part of the single centre-rod unit.');

  part('rod', 'Centre rod', 'column', 1, '#b86b3d', 'The slender central spine carrying all 16 inboard REBCO TF limbs together with the CS and S coils. Replaced vertically as a single line-removable unit.', [
    ['Contents', '16 inboard TF limbs (unit with CS & S coils)', 'S2'],
    ['Length', '> 20 m', 'S2'],
    ['Peak inboard field', '≈ 17 T', 'S2'],
    ['Engineering current density', '> 200 A/mm²', 'S2'],
    ['Replacement', 'Single vertical line-removable unit', 'S2'],
    ['Mass and alignment pins', null, U],
  ], 'Flared upper and lower transition zones widen the radius so remountable joints, cooling inlets and alignment guides fit inside the lifting bore.');
  sheet('rod', 'TF inner limbs', [
    ['Limbs', '16 wedged inboard legs', 'S2'],
    ['Cable margin', '90 kA at 20 K (Tcs 40 K, ~50% Ic)', 'S2'],
  ], 'High axial and hoop loads are partly diverted through the PF-led inter-coil structure to limit tension in the slender rod.');
  sheet('rod', 'Joint transition flares', [
    ['Purpose', 'Accommodation for clamps, cooling & alignment', 'S4'],
    ['Compliance zone', 'Controlled flex for sub-mm mating', 'S4'],
  ], 'Flared conductor transitions sit at both ends of the centre rod inside the vacuum vessel bore.');

  // ---------- 3. Magnets and structure ----------
  part('tf', 'Toroidal field coils', 'magnets', 16, '#c57244', 'Sixteen picture-frame REBCO high-temperature superconducting magnets produce the 3.2 T toroidal field. Three remountable joints per coil let the upper limbs lift off for vertical maintenance.', [
    ['Coils', '16 (picture-frame)', ['S1', 'S2']],
    ['Approximate envelope', '≈ 24 m high × 11 m wide', 'S2'],
    ['Field on axis', '3.2 T', ['S1', 'S2']],
    ['Conductor', 'HTS (REBCO), 90 kA at 20 K', 'S2'],
    ['Winding pack', '40 turns in 4 pancakes (230 tapes/cable)', 'S2'],
    ['Stored energy', '≈ 18 GJ (≈ 45 km total cable)', 'S2'],
    ['Remountable joints', '3 per coil (48 total; 1 nΩ target)', ['S1', 'S4']],
    ['Clamping mechanism', null, U],
  ], 'Table 1 of S4 budgets ~16 kW ohmic / ~1 MW cryoplant power at 1 nΩ per connection, rising to ~78 kW / ~5 MW at the 5 nΩ cooling limit. Terminal voltage is held below ~150 V against Paschen breakdown.');
  sheet('tf', 'Upper limb', [
    ['Role', 'Removable top bar opening the vertical bore', ['S2', 'S4']],
    ['Drawn section', 'R 1.45–11.40 m, Z 11.10–12.00 m', A],
  ], 'Lifted vertically once the upper inboard and upper outboard remountable joints are unclamped.');
  sheet('tf', 'Remountable joints', [
    ['Count', '3 remountable + 1 fixed corner per coil (48 total)', 'S4'],
    ['Architecture', 'Praying-hands pressed Cu–Cu, edge-to-edge fingers', 'S4'],
    ['Target resistance', '1 nΩ/conn. (5 nΩ cooling limit)', 'S4'],
    ['Contact pressure', '10–25 MPa', 'S4'],
    ['Actuation hardware', null, U],
  ], 'Interleaving fingers mate all ~40 turns simultaneously; roughly 2,000 individual terminal connections span the 16-coil set.');
  sheet('tf', 'Winding pack', [
    ['Turns / layout', '40 turns in 4 radial pancakes', 'S2'],
    ['Conductor stack', '230 REBCO tapes in Cu channel + He pipe', 'S2'],
    ['Insulation', 'Cyanate-ester/epoxy + partial turn insulation', 'S2'],
  ], 'Passive quench protection uses tuned partial insulation paired with embedded heaters powered from the magnet stored energy.');
  sheet('tf', 'Outer and lower case', [
    ['Fixed joint', 'Lower-outboard corner (permanent)', 'S4'],
    ['Drawn section', 'Schematic steel/copper rail frame', A],
  ], 'Outer vertical leg and lower horizontal limb stay in place during centre-rod exchange.');

  part('pf', 'Poloidal field coils', 'magnets', 10, '#34818e', 'Five mirrored pairs of outer HTS ring coils (P3, P4, P5, P6, P9) sit inside the TF cage to shape the elongated plasma and extended double-null divertor legs.', [
    ['Outer pairs', '5 mirrored pairs (P3, P4, P5, P6, P9)', 'S2'],
    ['Conductor', 'HTS (REBCO)', 'S2'],
    ['Placement', 'Inside the TF cage', 'S2'],
    ['Engineering current density', '< 100 A/mm²', 'S2'],
    ['Exact R, Z coordinates', null, U],
  ], 'Placing PF coils inside the remountable TF cage brings them closer to the plasma for tighter shaping control. Separate fast resistive control coils are not drawn.');
  sheet('pf', 'PF winding pack', [
    ['Coil labels', 'P3, P4, P5, P6, P9 (upper & lower)', 'S2'],
    ['Drawn positions', 'Schematic inside TF envelope', A],
  ], 'Together with S1 and S2 on the centre rod, these form the 7 mirrored PF coil pairs.');

  part('ics', 'Inter-coil structure', 'magnets', 5, '#6e85a0', 'A PF-led 316 LN stainless steel superstructure in five vertically removable modules that braces the TF and PF coils against hundreds of meganewtons of electromagnetic load.', [
    ['Approach', 'PF-led superstructure', 'S2'],
    ['Modules', '5 vertically removable modules', 'S2'],
    ['Material', '316 LN stainless steel', 'S2'],
    ['Sub-assembly mass limit', '≤ 1,500 t per module', 'S2'],
    ['Max flat-top displacement', '74 mm (20 K thermal + EM load)', 'S2'],
    ['Bolting and shear keys', null, U],
  ], 'Drawn as five open-framed horizontal ring bands so equatorial ports remain clear. Flat-top stresses stay below the 550 MPa ITER-based limit in S2 global modelling.');
  sheet('ics', 'Structure ring', [
    ['Modules', 'Upper crown, upper outboard, equatorial, lower outboard, lower base', 'S2'],
    ['Geometry', 'Schematic open ring bands', A],
  ], 'Designed to transfer bursting loads outboard and limit tension on the slender centre rod.');

  // ---------- 4. Vessel and access ----------
  part('vessel', 'Vacuum vessel', 'boundary', 16, '#a8b7c9', 'Sealed plasma chamber enclosing the blanket, divertors and inboard shield. A removable upper lid opens the full bore for vertical crane maintenance.', [
    ['Primary access', 'Removable upper lid (vertical maintenance)', ['S1', 'S4']],
    ['Lifting capacity', '≈ 1,300 t plus lifting adaptors', 'S4'],
    ['Sectors drawn', '16 (matches TF pitch)', A],
    ['Wall thickness and alloy', null, U],
  ], 'Two weeks after D-T shutdown, in-chamber gamma dose rates are projected at 1–10 kGy/h, requiring zero-human-entry robotic maintenance inside a hot cell above the tokamak.');
  sheet('vessel', 'Upper lid', [
    ['Role', 'Lifted vertically for major in-vessel refits', 'S4'],
    ['Seal type', null, U],
  ], 'Unlocks annular removal of the blanket, divertors and centre rod once the upper TF limbs are opened.');
  sheet('vessel', 'Vessel shell', [
    ['Openings', '16 schematic equatorial port apertures', A],
    ['Double-wall build', null, U],
  ], 'Lower head, outer equatorial wall and inner column cylinder enclose the plasma chamber.');

  part('ports', 'Equatorial ports', 'boundary', 16, '#889cb3', 'Sixteen horizontal ducts between the TF coils carry microwave launchers, cryopump connections, diagnostics, coolant services and port-based limiter handling.', [
    ['Access role', 'Limiters, microwaves, cryopumps, services', ['S3', 'S4', 'S5']],
    ['Cryopumps served', '24 (≈ 30 m³/s pumping speed)', ['S5', 'S6']],
    ['Service sealing', 'Gasket seals (not welded)', 'S4'],
    ['Ducts drawn', '16 (one per inter-coil bay)', A],
    ['Flange and bolt schedule', null, U],
  ], 'Services connect outside the cryostat where radiation doses are orders of magnitude lower. Bolted port hardware shown here is illustrative.');
  sheet('ports', 'Port duct', [
    ['Bore drawn', '1.04 × 1.36 m (wall 8 cm)', A],
    ['Seal interface', 'Remote gasketed flange', 'S4'],
  ], 'Passes cleanly between adjacent TF coils and below the equatorial ICS tie rings.');
  sheet('ports', 'Gasket', [
    ['Strategy', 'Replaceable gasket seal (not thick weld)', 'S4'],
    ['Material and leak limit', null, U],
  ], 'Illustrative flat metallic seal placed between the duct flange and closure plate.');
  sheet('ports', 'Cover plate', [
    ['Material and mass', null, U],
    ['Shape', 'Illustrative bolted closure plate', A],
  ], 'Withdraws radially along the port axis during maintenance.');
  sheet('ports', 'Bolts and nuts', [
    ['Fasteners drawn', '12 bolt-and-nut pairs per port', A],
    ['Thread, grade and torque', null, U],
  ], 'Illustrative fasteners showing through-bolting with bored hex nuts.');

  // ---------- Joins (bidirectional) ----------
  const JOINS = K.joins([
    ['plasma', 'divertor', 'Field lines beyond the upper and lower X-points land on the inner and outer targets.', ['S1', 'S5']],
    ['plasma', 'blanket', '14 MeV neutrons enter the outboard blanket across the vacuum gap.', ['S1', 'S6']],
    ['plasma', 'ifw', 'The inboard plasma gap separates the plasma from the full-height tungsten wall.', 'S3'],
    ['plasma', 'limiters', 'Four midplane limiters intercept ramp-down and radial excursions.', 'S3'],
    ['plasma', 'tf', 'The 16 TF coils generate the 3.2 T toroidal field threading the plasma.', ['S1', 'S2']],
    ['plasma', 'pf', 'Outer PF coils shape the elongation and extended double-null legs.', 'S2'],
    ['plasma', 'cs', 'The resistive solenoid induces the initial 1–2 MA plasma current.', 'S2'],
    ['rod', 'cs', 'The resistive CS is wrapped around the 16 inboard TF limbs.', 'S2'],
    ['rod', 'scoils', 'S1 and S2 shaping coils sit around the ends of the centre rod.', 'S2'],
    ['rod', 'tf', 'Remountable praying-hands joints join the centre rod to the upper and lower TF limbs.', ['S2', 'S4']],
    ['rod', 'ifw', 'The water-cooled inboard shield and first wall wrap the centre rod magnets.', 'S3'],
    ['tf', 'pf', 'Outer PF coils sit inside the remountable TF coil cage.', 'S2'],
    ['tf', 'ics', 'The PF-led 316 LN structure braces the TF coils against bursting loads.', 'S2'],
    ['tf', 'vessel', 'The vacuum vessel and upper lid sit inside the TF picture-frame opening.', 'S4'],
    ['vessel', 'blanket', 'Outboard blanket sectors mount inside the vacuum vessel shell.', 'S1'],
    ['vessel', 'divertor', 'Upper and lower divertor cassettes seat inside the vessel heads.', 'S3'],
    ['vessel', 'ifw', 'The inboard wall closes the inner cylinder of the plasma chamber.', 'S3'],
    ['vessel', 'ports', 'Sixteen equatorial ducts penetrate the outer vacuum vessel wall.', A],
    ['ports', 'limiters', 'Four horizontal ports extract the discrete midplane limiters.', ['S3', 'S4']],
  ]);

  // ---------- Take-apart orders (all assumed) ----------
  const ORDER = {
    tf: {
      tag: A,
      steps: [
        { subs: ['Upper limb'], say: 'Lift the upper limb for vertical access' },
        { subs: ['Remountable joints'], say: 'Open the three remountable praying-hands joints' },
        { subs: ['Winding pack'], say: 'Slide out the four-pancake HTS winding pack' },
      ],
    },
    divertor: {
      tag: A,
      steps: [
        { subs: ['Strike-point armour'], say: 'Lift the strike-point armour bands' },
        { subs: ['Baffle tiles'], say: 'Separate the baffle PFC modules from the cassette' },
        { subs: ['Dome'], say: 'Lift the neutral-pumping dome' },
      ],
    },
    blanket: {
      tag: A,
      steps: [
        { subs: ['First wall'], say: 'Separate the integrated helium-cooled first wall' },
        { subs: ['Lithium breeder'], say: 'Expose the liquid-lithium breeding zone' },
      ],
    },
    limiters: {
      tag: A,
      steps: [
        { subs: ['Armour tiles'], say: 'Lift the tungsten armour tiles' },
        { subs: ['Jet-impingement heat sink'], say: 'Separate the helium jet-impingement heat sink' },
      ],
    },
    vessel: {
      tag: A,
      steps: [
        { subs: ['Upper lid'], say: 'Lift the upper vacuum-vessel lid vertically' },
      ],
    },
    ports: {
      tag: A,
      steps: [
        { subs: ['Bolts and nuts'], say: 'Draw the bolts and nuts clear of the flange' },
        { subs: ['Cover plate'], say: 'Pull the closure cover plate back' },
        { subs: ['Gasket'], say: 'Remove the metallic gasket seal' },
      ],
    },
    ifw: {
      tag: A,
      steps: [
        { subs: ['First-wall tiles'], say: 'Separate the tungsten first-wall tiles' },
        { subs: ['CuCrZr heat sink'], say: 'Expose the CuCrZr heat sink and water-cooled shield' },
      ],
    },
  };

  const ASSEMBLY = {
    id: 'column',
    name: 'Centre column',
    button: 'Whole column',
    tag: A,
    parts: ['ifw', 'cs', 'scoils', 'rod'],
    note: 'The inboard shield, resistive solenoid, divertor shaping coils and 16-limb REBCO centre rod are packed inside a 1.6 m radius. They are laid side by side here for study.',
    steps: [
      { parts: ['ifw'], say: 'Lift the inboard first wall and shield clear' },
      { parts: ['cs'], say: 'Remove the resistive central solenoid' },
      { parts: ['scoils'], say: 'Separate the S1 and S2 shaping coils' },
      { parts: ['rod'], say: 'The 16-limb REBCO centre rod remains' },
    ],
  };

  const EXAMPLE = { part: 'tf', button: 'Open a remountable TF coil' };
  const HEADLINE = K.headline([
    ['plasma', 'Major radius'],
    ['plasma', 'Aspect ratio'],
    ['tf', 'Field on axis'],
    ['plasma', 'Net electricity', 'Net target'],
  ]);

  const RUN_LEAD = 'Follow a conceptual STEP pulse from magnet energisation through tritium breeding and vertical maintenance.';
  const RUN = [
    { title: 'Energise the 3.2 T cage', text: 'Sixteen REBCO picture-frame coils establish 3.2 T on the 3.6 m plasma axis (~18 GJ stored).', tags: ['S1', 'S2'], go: 'part', part: 'tf' },
    { title: 'Inductive start-up', text: 'The resistive central solenoid delivers ~9 Vs to drive plasma breakdown and 1–2 MA in 3–10 s.', tags: ['S2'], go: 'part', part: 'cs' },
    { title: 'Non-inductive ramp-up', text: 'EC and EBW microwave systems ramp the current to 20–25 MA with no neutral beams.', tags: ['S1', 'S5'], go: 'part', part: 'pf' },
    { title: 'Dynamic double-null burn', text: 'The plasma generates 1.6–1.8 GW of fusion power in positive-triangularity H-mode with upper and lower detached divertors.', tags: ['S1', 'S5'], go: 'home', mode: 'cut' },
    { title: 'Breed tritium and export power', text: 'Liquid lithium captures neutrons to reach TBR 1.17; 600 °C helium drives an indirect sCO₂ cycle (~149 MWe net reference).', tags: ['S1', 'S6', 'S7'], go: 'part', part: 'blanket' },
    { title: 'Vertical maintenance', text: 'Opening 48 remountable TF joints lets the upper limbs and vessel lid lift off so the centre rod and in-vessel rings come straight up.', tags: ['S2', 'S4'], go: 'example' },
  ];

  const HISTORY = [
    ['2019', 'UK government funds the first design stages of STEP.', ['S8']],
    ['2024', 'Five-year conceptual design (>1,000 person-years) published in Philos. Trans. R. Soc. A 382; West Burton selected as site.', ['S1', 'S8']],
    ['2040s', 'Targeted timeframe for first prototype powerplant operations.', ['S1']],
  ];

  const GLOSSARY = K.glossary(
    ['Divertor', 'Limiter', 'Toroidal', 'Poloidal', 'X-point', 'Strike point', 'Flange', 'D-T'],
    [
      ['Spherical tokamak', 'A compact tokamak with a tight aspect ratio (1.3–2.0) shaped like a cored apple.'],
      ['HTS (REBCO)', 'High-temperature superconductor using rare-earth barium copper oxide coated tape, run here near 20 K.', /\bHTS(?:\s*\(REBCO\))?\b|\bREBCO\b/i],
      ['Remountable joint', 'A breakable magnet interface designed to be repeatedly opened and re-clamped over plant life.'],
      ['Double-null', 'A plasma shape with both an upper and a lower X-point, splitting exhaust power between two divertors.'],
      ['TBR', 'Tritium breeding ratio: tritium atoms produced in the blanket per tritium atom burned in the plasma.'],
      ['EBW', 'Electron Bernstein waves: microwave heating and current drive able to penetrate high-density ST plasmas.'],
    ]
  );

  const NOT_DRAWN = [
    ['Cryostat and buildings', 'The outer cryostat, hot cell and Tokamak Logistics Centre are omitted so the magnet cage stays visible.', A],
    ['Microwave launchers and gyrotrons', 'EC/EBW sources and waveguide routes lie outside the drawn envelope.', A],
    ['Tritium extraction and sCO₂ plant', 'Liquid-lithium loops, detritiation systems, heat exchangers and power conversion are external plant systems.', A],
    ['Control coils and limiter belts', 'Fast resistive vertical-stabilisation / RWM coils and upper/lower limiter belts are omitted at this scale.', A],
    ['Coolant manifolds and cryoplant', 'He, D₂O and 20 K cryogenic service lines and cryopump bodies are not drawn.', A],
  ];

  const LAWSON = K.lawson({
    source: 'S9',
    own: [],
    refs: ['JET 1991', 'TFTR', 'EAST'],
    none: 'STEP is a prototype powerplant in conceptual design. It has no measured plasma shot to plot.',
    notes: [['Comparison shots are experimental values from Table I of arXiv:2505.03834.', ['S9']]],
  });

  const INSTALL = {
    machine: IDENTITY.name,
    status: 'Reference only',
    rev: 'Concept R1',
    date: '2026-12-28',
    config: IDENTITY.model,
    note: 'Counts refer to the 2024 conceptual drawing. Remountable joint clamping, port bolting and separation steps are illustrative; no approved assembly procedure exists.',
    gaps: {
      any: [
        ['Interface', 'Released CAD, tolerances and alignment datum'],
        ['Handling', 'Mass, lifting points and hot-cell clearances'],
        ['Procedure', 'Approved remote sequence and acceptance criteria'],
      ],
      tf: [
        ['Remountable joints', 'Final clamping mechanism, contact finish and thermal cycle life'],
        ['Quench protection', 'Final partial-insulation material and heater layout'],
      ],
      ports: [
        ['Seal', 'Remote gasket material, seating load and leak-test limit'],
        ['Fasteners', 'Thread, grade, count and torque'],
      ],
    },
  };

  const HELP = [
    ['Open a remountable TF coil', 'Choose Open a remountable TF coil beside the machine name, or inspect Toroidal field coils and press Take apart.'],
    ['Separate the centre column', 'Inspect Centre rod, Central solenoid, Divertor shaping coils or Inboard first wall, then press Whole column.'],
  ];

  root.MACHINE_DOCS = {
    IDENTITY, VESSEL_VIEW, EXAMPLE, HEADLINE, RUN_LEAD, RUN, HISTORY, RUN_NOTES: [],
    SOURCES, GROUPS, PARTS: K.PARTS, JOINS, ORDER, ASSEMBLY,
    SUBMAP: K.SUBMAP, SUBDOCS: K.SUBDOCS, GLOSSARY, NOT_DRAWN, LAWSON, INSTALL, HELP,
  };
})(globalThis);
