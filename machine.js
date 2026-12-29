// STEP Prototype Powerplant (2024 concept baseline). Centimetres, +z up, angles anticlockwise from +x.
// Published dimensions cite S1–S6 from data.js; remaining profiles, gaps and travel vectors are schematic.
(function(root) {
  // S1 Tables 1–2: R = 3.6 m, A = 1.8 (a = 2.0 m), k = 2.93, delta = 0.50 (positive, dynamic double-null).
  const R = 360, a = 200, k = 2.93, delta = 0.50, z0 = 0.62, zx = 1.035;
  const XR = R - a * zx * Math.sin(Math.asin(delta) * zx);
  const XZ = a * k * zx;

  function doubleNullShape(P) {
    const { R, a, k, delta, z0, zx, legs, w } = P;
    const g0 = Math.sqrt(1 - z0 * z0), s0 = -z0 / g0, U0 = zx - z0;
    const c = (-g0 - s0 * U0) / (U0 * U0);
    const half = (t) => (t < z0 ? Math.sqrt(Math.max(0, 1 - t * t)) : g0 + s0 * (t - z0) + c * (t - z0) ** 2);
    const at = (t, up, side) => {
      const A = Math.asin(delta) * t, g = half(t);
      return [R + a * (side * g * Math.cos(A) - t * Math.sin(A)), (up ? 1 : -1) * a * k * t];
    };
    const ts = Array.from({ length: 31 }, (_, i) => zx * i / 30);
    const line = [
      ...[...ts].reverse().map((t) => at(t, true, 1)),
      ...ts.slice(1).map((t) => at(t, false, 1)),
      ...[...ts].reverse().slice(1).map((t) => at(t, false, -1)),
      ...ts.slice(1, -1).map((t) => at(t, true, -1)),
    ];
    return {
      line, legs, g0, s0, c,
      solid(THREE, { geometry, merge, arc, offset }) {
        const ring = [...line].reverse(), n = ring.length, steps = 144, pos = [], idx = [];
        for (let q = 0; q <= steps; q++) {
          const ang = 2 * Math.PI * q / steps;
          for (const [r, z] of ring) pos.push(r * Math.cos(ang), r * Math.sin(ang), z);
        }
        for (let q = 0; q < steps; q++) {
          for (let j = 0; j < n; j++) {
            const p = q * n + j, r = q * n + (j + 1) % n;
            idx.push(p, p + n, r, r, p + n, r + n);
          }
        }
        return merge([
          geometry(pos, idx),
          ...legs.map((l) => arc([...offset(l, w, false), ...offset(l, -w, false).reverse()], 0, 360, 144)),
        ]);
      },
    };
  }

  const D = {
    plasma: {
      R, a, k, delta, z0, zx, w: 6,
      // Symmetric upper and lower inner (X-type) and outer (extended) exhaust legs (S1, S5).
      legs: [
        [[XR, XZ], [210, 650], [184, 686]],
        [[XR, XZ], [338, 658], [455, 694], [512, 704]],
        [[XR, -XZ], [210, -650], [184, -686]],
        [[XR, -XZ], [338, -658], [455, -694], [512, -704]],
      ],
    },
    cut: [157.5, 292.5],
    // S1, S2: 16 picture-frame REBCO TF coils, ~24 m high × ~11 m outer radius.
    tf: { n: 16, rIn: 145, rOut: 1140, zTop: 1200, barH: 90, legW: 85, halfY: 34 },
    // S2: 5 outer mirrored HTS PF coil pairs inside the TF cage (schematic R, Z, width, height, pancakes).
    pf: [
      ['P3', 260, 905, 64, 56, 4],
      ['P4', 540, 915, 72, 62, 4],
      ['P5', 845, 780, 78, 70, 6],
      ['P6', 940, 490, 84, 74, 6],
      ['P9', 960, 215, 78, 68, 4],
    ],
    // S2: 5 vertically removable 316 LN inter-coil structure ring modules.
    ics: [
      ['Upper crown module', 760, 830, 995, 1055, 920],
      ['Upper outboard module', 960, 1020, 610, 675, 620],
      ['Equatorial belt module', 970, 1020, 135, 160, 0],
      ['Lower outboard module', 960, 1020, -675, -610, -620],
      ['Lower base module', 760, 830, -1055, -995, -920],
    ],
    // S1, S2, S3: centre column inside R = 1.6 m inboard build budget.
    rod: { rCore: 18, rLimbs: 76, hLimb: 1060, flareZ0: 890, flareZ1: 1165, flareR: 128 },
    cs: { r0: 80, r1: 102, h: 540 },
    scoils: [
      ['S1', 615, 80, 104, 64],
      ['S2', 735, 80, 104, 64],
    ],
    ifw: { h: 600, rShield0: 118, rShield1: 139, rSink1: 146, rTile1: 151 },
    // S1, S3, S6: outboard liquid-lithium breeder blanket, 16 sectors.
    blanket: {
      line: [[455, -515], [538, -365], [576, -180], [582, 0], [576, 180], [538, 365], [455, 515]],
      layers: [0, 8, 76, 96],
    },
    // S3: 4 discrete midplane limiters at bays aligned with equatorial ports.
    limiters: { sectors: [1, 5, 9, 13], rTile0: 564, rTile1: 569, rSink1: 578, rStalk1: 755, hy: 34, hz: 58 },
    // S1, S3, S5: upper and lower divertor cassettes (16 per ring).
    div: {
      body: [[164, -718], [186, -750], [295, -756], [465, -752], [568, -736], [568, -708], [465, -716], [300, -720], [190, -710]],
      strikeIn: [[170, -702], [202, -708], [206, -692], [174, -686]],
      strikeOut: [[470, -712], [556, -706], [556, -690], [470, -696]],
      baffles: [
        [[208, -712], [268, -712], [268, -698], [210, -698]],
        [[406, -714], [468, -712], [468, -696], [406, -698]],
      ],
      dome: [[286, -716], [386, -716], [368, -666], [304, -666]],
    },
    // Vacuum vessel closed reference contour for containment checks (R, Z).
    vv: {
      rIn: 114, rOut: 755, wall: 36, innerWall: 6, zBody: 765, zBot: 805, zLid: 815,
      line: [[114, 765], [114, -765], [180, -805], [560, -805], [685, -720], [755, -490], [755, 490], [685, 720], [645, 765]],
    },
    // 16 horizontal equatorial ports with bolted gasketed closure plates.
    port: { x0: 755, len: 245, hy: 52, hz: 68, wall: 8, flangeT: 14, flangeHy: 80, flangeHz: 96, gasketT: 6, holeR: 5.5, openAngle: 4.0 },
  };
  D.shape = doubleNullShape(D.plasma);

  function build(THREE, paint) {
    const K = MachineSolids(THREE, paint, { cut: D.cut });
    const { seq, zone, piece, add, inst, arc, plate, rect, box, drum, flange, merge, smooth, offset, shift, parted, D2R } = K;
    const pitch = 360 / D.tf.n, half = pitch / 2;
    const mirrorZ = (poly) => [...poly].reverse().map(([r, z]) => [r, -z]);
    const boredHexNut = (rOut, rIn, len) => {
      const sh = new THREE.Shape();
      for (let i = 0; i < 6; i++) {
        const ang = i * Math.PI / 3;
        const x = rOut * Math.cos(ang), y = rOut * Math.sin(ang);
        if (i === 0) sh.moveTo(x, y); else sh.lineTo(x, y);
      }
      sh.closePath();
      const hole = new THREE.Path();
      hole.absarc(0, 0, rIn, 0, Math.PI * 2, true);
      sh.holes.push(hole);
      const g = new THREE.ExtrudeGeometry(sh, { depth: len, bevelEnabled: false, curveSegments: 12 });
      g.deleteAttribute('uv');
      return g.applyMatrix4(new THREE.Matrix4().makeBasis(K.V(0, 1, 0), K.V(0, 0, 1), K.V(1, 0, 0)));
    };

    // ---------- Plasma ----------
    K.plasma(D.shape, 'Double-null D-T burn envelope', { lift: 100 });

    // ---------- Centre column (rod, cs, scoils, ifw) ----------
    const R0 = D.rod;
    const innerCore = drum(R0.rLimbs - 14, 2 * R0.hLimb, 32).rotateX(Math.PI / 2);
    const limbWedge = box(R0.rLimbs - 16, R0.rLimbs, -10.5, 10.5, -R0.hLimb, R0.hLimb);
    const limbsGeo = merge([
      innerCore,
      ...seq(16, (i) => limbWedge.clone().rotateZ(i * pitch * D2R)),
    ]);
    const upperFlare = arc([[R0.rCore, R0.flareZ0], [R0.rLimbs, R0.flareZ0], [R0.flareR, R0.flareZ1], [R0.rCore, R0.flareZ1]], 0, 360, 48);
    const lowerFlare = arc([[R0.rCore, -R0.flareZ1], [R0.flareR, -R0.flareZ1], [R0.rLimbs, -R0.flareZ0], [R0.rCore, -R0.flareZ0]], 0, 360, 48);
    const pcRod = piece('rod', 'Centre rod', 0, { dz: -460, lift: 140 });
    add(pcRod, limbsGeo, 'bronze', 'TF inner limbs');
    add(pcRod, merge([upperFlare, lowerFlare]), 'gold', 'Joint transition flares');

    const pcCs = piece('cs', 'Resistive CS', 0, { dz: 0, lift: 120 });
    add(pcCs, arc(rect(D.cs.r0, D.cs.r1, -D.cs.h, D.cs.h, 3), 0, 360, 64), 'copper', 'Solenoid winding');

    for (const [name, zc, r0, r1, h] of D.scoils) {
      for (const s of [1, -1]) {
        const pc = piece('scoils', `${name} · ${s > 0 ? 'above' : 'below'}`, 0, { dz: s * 420, lift: 100 });
        add(pc, arc(rect(r0, r1, s * zc - h / 2, s * zc + h / 2, 3), 0, 360, 64), 'teal', 'Shaping coil');
      }
    }

    const W = D.ifw;
    const pcIfw = piece('ifw', 'Inboard wall and shield', 0, { dz: 520, lift: 120 });
    parted(pcIfw, rect(W.rShield0, W.rShield1, -W.h, W.h, 2), 'steel2', 'Inboard shield');
    parted(pcIfw, rect(W.rShield1, W.rSink1, -W.h, W.h, 1), 'copper', 'CuCrZr heat sink', { ex: [0, 0, 120] });
    parted(pcIfw, rect(W.rSink1, W.rTile1, -W.h, W.h, 1), 'tungsten', 'First-wall tiles', { ex: [0, 0, 240] });

    // ---------- 16 Picture-frame remountable TF coils ----------
    const T = D.tf;
    const outerLegCase = merge([
      // Outer vertical rail (split around winding pack channel)
      box(T.rOut - T.legW, T.rOut, -T.halfY, -22, -T.zTop, T.zTop - T.barH),
      box(T.rOut - T.legW, T.rOut, 22, T.halfY, -T.zTop, T.zTop - T.barH),
      box(T.rOut - 18, T.rOut, -22, 22, -T.zTop, T.zTop - T.barH),
      // Lower horizontal rail
      box(T.rIn, T.rOut - T.legW, -T.halfY, -22, -T.zTop, -T.zTop + T.barH),
      box(T.rIn, T.rOut - T.legW, 22, T.halfY, -T.zTop, -T.zTop + T.barH),
      box(T.rIn, T.rOut - T.legW, -22, 22, -T.zTop, -T.zTop + 20),
      // Fixed lower-outboard corner gusset (S4)
      box(T.rOut - T.legW - 55, T.rOut, -T.halfY - 4, T.halfY + 4, -T.zTop, -T.zTop + T.barH + 55),
    ]);
    const upperLimbGeo = merge([
      box(T.rIn, T.rOut, -T.halfY, T.halfY, T.zTop - T.barH, T.zTop),
      box(T.rIn + 20, T.rOut - 20, -T.halfY - 6, T.halfY + 6, T.zTop - 22, T.zTop),
    ]);
    // 4 distinct radial pancake strips inside the outer/lower winding channel (S2)
    const packGeo = merge(seq(4, (j) => {
      const y0 = -19 + j * 10, y1 = y0 + 7.5;
      return merge([
        box(T.rOut - T.legW + 4, T.rOut - 22, y0, y1, -T.zTop + 24, T.zTop - T.barH - 4),
        box(T.rIn + 4, T.rOut - T.legW + 4, y0, y1, -T.zTop + 24, -T.zTop + T.barH - 4),
      ]);
    }));
    // 3 remountable praying-hands joint clamp housings (upper-inboard, upper-outboard, lower-inboard) (S4)
    const jointHousing = (x, z, w, h) => merge([
      box(x - w / 2, x + w / 2, -T.halfY - 12, T.halfY + 12, z - h / 2, z + h / 2),
      box(x - w / 2 - 10, x + w / 2 + 10, -T.halfY - 17, -T.halfY - 12, z - h / 3, z + h / 3),
      box(x - w / 2 - 10, x + w / 2 + 10, T.halfY + 12, T.halfY + 17, z - h / 3, z + h / 3),
    ]);
    const jointsGeo = merge([
      jointHousing(T.rIn - 6, T.zTop - T.barH / 2, 54, 114),
      jointHousing(T.rOut - T.legW / 2, T.zTop - T.barH, 116, 56),
      jointHousing(T.rIn - 6, -T.zTop + T.barH / 2, 54, 114),
    ]);
    for (let i = 0; i < T.n; i++) {
      const q = pitch * i;
      const pc = piece('tf', `TF coil at ${q}°`, q, { dx: 920, out: 240, front: zone(q) || q === D.cut[1], best: i === 8 });
      add(pc, outerLegCase, 'caseSteel', 'Outer and lower case');
      add(pc, packGeo, 'bronze', 'Winding pack', { ex: [0, -210, 0] });
      add(pc, jointsGeo, 'gold', 'Remountable joints', { ex: [0, 180, 90] });
      add(pc, upperLimbGeo, 'copper', 'Upper limb', { ex: [0, 0, 280] });
    }

    // ---------- 10 Outer PF coils (5 mirrored pairs) ----------
    for (const [name, r, z, w, h, pancakes] of D.pf) {
      for (const s of [1, -1]) {
        const pc = piece('pf', `${name} · ${s > 0 ? 'above' : 'below'}`, 0, { dz: s * 560, lift: 100 });
        const z0p = s * z - h / 2, dh = h / pancakes;
        const prof = merge(seq(pancakes, (j) => arc(rect(r - w / 2, r + w / 2, z0p + j * dh + 1, z0p + (j + 1) * dh - 1, 1.5), D.cut[1] - 360, 360 - (D.cut[1] - D.cut[0]))));
        const profF = merge(seq(pancakes, (j) => arc(rect(r - w / 2, r + w / 2, z0p + j * dh + 1, z0p + (j + 1) * dh - 1, 1.5), D.cut[0], D.cut[1] - D.cut[0])));
        add(pc, prof, 'teal', 'PF winding pack', { mode: 'back' });
        add(pc, profF, 'teal', 'PF winding pack', { mode: 'front' });
      }
    }

    // ---------- 5 Inter-coil structure modules ----------
    for (const [label, r0, r1, z0m, z1m, dz] of D.ics) {
      const pc = piece('ics', label, 0, { dz, lift: 120 });
      if (dz === 0) {
        // Equatorial belt split above and below port bays so all 16 ports stay clear
        for (const s of [1, -1]) parted(pc, rect(r0, r1, s * z0m, s * z1m, 2), 'blue', 'Structure ring');
      } else {
        parted(pc, rect(r0, r1, z0m, z1m, 3), 'blue', 'Structure ring');
      }
    }

    // ---------- 16 Outboard liquid-lithium blanket sectors ----------
    const blLine = smooth(D.blanket.line, 40, false);
    // For CCW-from-bottom-to-top outboard curve, positive offset points rightward (+R, away from plasma).
    const blLayers = D.blanket.layers.map((t) => offset(blLine, t, false));
    const blSpan = pitch - 1.2;
    const makeBlanketSub = (f, b, skipMid) => {
      const parts = [];
      for (let j = 0; j < 10; j++) {
        if (skipMid && (j === 4 || j === 5)) continue;
        parts.push(plate(f.slice(4 * j, 4 * j + 5), b.slice(4 * j, 4 * j + 5), -blSpan / 2, blSpan));
      }
      return merge(parts);
    };
    const blFwFull = makeBlanketSub(blLayers[0], blLayers[1], false);
    const blBrFull = makeBlanketSub(blLayers[1], blLayers[2], false);
    const blBkFull = makeBlanketSub(blLayers[2], blLayers[3], false);
    const blFwSlot = makeBlanketSub(blLayers[0], blLayers[1], true);
    const blBrSlot = makeBlanketSub(blLayers[1], blLayers[2], true);
    const blBkSlot = makeBlanketSub(blLayers[2], blLayers[3], true);
    const limSet = new Set(D.limiters.sectors);
    for (let i = 0; i < T.n; i++) {
      const q = pitch * i + half, slot = limSet.has(i);
      const pc = piece('blanket', `Sector at ${q.toFixed(2)}°`, q, { dx: 420, out: 140, front: zone(q), best: i === 7 });
      add(pc, slot ? blFwSlot : blFwFull, 'wall', 'First wall', { ex: [-260, 0, 0] });
      add(pc, slot ? blBrSlot : blBrFull, 'breeder', 'Lithium breeder', { ex: [-130, 0, 0] });
      add(pc, slot ? blBkSlot : blBkFull, 'coated', 'Back structure');
    }

    // ---------- 4 Discrete midplane limiters ----------
    const L = D.limiters;
    const limTiles = merge(seq(3, (k) => box(L.rTile0, L.rTile1, -L.hy, L.hy, -L.hz + k * 39, -L.hz + k * 39 + 37)));
    const limSink = box(L.rTile1, L.rSink1, -L.hy, L.hy, -L.hz, L.hz);
    const limStalk = box(L.rSink1, L.rStalk1, -18, 18, -26, 26);
    for (let idx = 0; idx < L.sectors.length; idx++) {
      const i = L.sectors[idx], q = pitch * i + half;
      const pc = piece('limiters', `Limiter at ${q.toFixed(2)}°`, q, { dx: 340, out: 140, front: zone(q), best: idx === 2 });
      add(pc, limTiles, 'tungsten', 'Armour tiles', { ex: [-140, 0, 0] });
      add(pc, limSink, 'copper', 'Jet-impingement heat sink', { ex: [-60, 0, 0] });
      add(pc, limStalk, 'steel2', 'Support stalk');
    }

    // ---------- 32 Double-null divertor cassettes (16 lower + 16 upper) ----------
    const dvSpan = pitch - 0.8;
    const makeDivGeos = (flip) => {
      const f = (p) => (flip ? mirrorZ(p) : p);
      return [
        [arc(f(D.div.body), -dvSpan / 2, dvSpan, 4), 'steel2', 'Support cassette', [0, 0, 0]],
        [arc(f(D.div.dome), -dvSpan / 2, dvSpan, 4), 'teal', 'Dome', [0, 0, flip ? -95 : 95]],
        [merge(D.div.baffles.map((p) => arc(f(p), -dvSpan / 2, dvSpan, 4))), 'wrap', 'Baffle tiles', [0, 0, flip ? -165 : 165]],
        [merge([
          ...seq(4, (j) => arc(f(D.div.strikeIn), -dvSpan / 2 + j * dvSpan / 4, dvSpan / 4 - 0.25, 1)),
          ...seq(4, (j) => arc(f(D.div.strikeOut), -dvSpan / 2 + j * dvSpan / 4, dvSpan / 4 - 0.25, 1)),
        ]), 'tungsten', 'Strike-point armour', [0, 0, flip ? -240 : 240]],
      ];
    };
    const divLow = makeDivGeos(false), divUp = makeDivGeos(true);
    for (let i = 0; i < T.n; i++) {
      const q = pitch * i + half;
      const pcL = piece('divertor', `Lower cassette at ${q.toFixed(2)}°`, q, { dz: -620, dx: 220, out: 140, front: zone(q), best: i === 7 });
      for (const [g, tone, sub, ex] of divLow) add(pcL, g, tone, sub, { ex });
      const pcU = piece('divertor', `Upper cassette at ${q.toFixed(2)}°`, q, { dz: 620, dx: 220, out: 140, front: zone(q) });
      for (const [g, tone, sub, ex] of divUp) add(pcU, g, tone, sub, { ex });
    }

    // ---------- 16 Vacuum vessel sectors with removable upper lid & real port openings ----------
    const V = D.vv, openA = D.port.openAngle, sideSpan = half - openA;
    // Inner straight cylinder + lower head + outer wall up to bottom of port opening
    const lowerRun = [[114, 765], [114, 0], [114, -765], [180, -805], [560, -805], [685, -720], [755, -490], [755, -76]];
    const lowerOut = offset(lowerRun, V.wall, false);
    // Clamp inner vertical cylinder wall to 6 cm (R = 108..114) so it clears S coils & CS (R <= 104)
    lowerOut[0] = [108, 765]; lowerOut[1] = [108, 0]; lowerOut[2] = [108, -765];
    // Flat horizontal port sill at Z = -76
    lowerOut[lowerOut.length - 1] = [755 + V.wall, -76];

    // Upper outer wall above port opening to the removable lid flange
    const upperRun = [[755, 76], [755, 490], [685, 720], [645, 765]];
    const upperOut = offset(upperRun, V.wall, false);
    upperOut[0] = [755 + V.wall, 76];
    upperOut[upperOut.length - 1] = [645 + V.wall, 765];

    // Side cheeks flanking the equatorial port opening (Z = -76..+76)
    const beltIn = [[755, -76], [755, 76]], beltOut = [[755 + V.wall, -76], [755 + V.wall, 76]];
    const vvShellGeo = merge([
      plate(lowerRun, lowerOut, -half, pitch),
      plate(upperRun, upperOut, -half, pitch),
      plate(beltIn, beltOut, -half, sideSpan),
      plate(beltIn, beltOut, openA, sideSpan),
    ]);
    // Removable upper lid ring (STEP vertical maintenance opening, S1, S4)
    const vvLidGeo = arc([[114, 765], [681, 765], [645, 815], [140, 815]], -half, pitch, 8);
    for (let i = 0; i < T.n; i++) {
      const q = pitch * i + half;
      const pc = piece('vessel', `Sector at ${q.toFixed(2)}°`, q, { dx: 640, out: 140, front: zone(q), best: i === 7 });
      add(pc, vvShellGeo, 'vesselSkin', 'Vessel shell');
      add(pc, vvLidGeo, 'vesselSkin', 'Upper lid', { ex: [0, 0, 260] });
    }

    // ---------- 16 Equatorial ports with true bolted flange hardware ----------
    const P = D.port, fx = P.x0 + P.len;
    const holes = [
      [-70, -86], [-24, -86], [24, -86], [70, -86],
      [-70, 86], [-24, 86], [24, 86], [70, 86],
      [-70, -28], [-70, 28], [70, -28], [70, 28],
    ];
    const holeSpecs = holes.map(([y, z]) => [y, z, P.holeR]);
    const ductGeo = merge([
      K.duct([[P.x0, P.hy, P.hz], [fx - P.flangeT, P.hy, P.hz]], P.wall),
      flange(fx - P.flangeT, P.flangeT, P.flangeHy, P.flangeHz, [P.hy, P.hz], holeSpecs),
    ]);
    const gasketGeo = flange(fx, P.gasketT, P.hy + P.wall, P.hz + P.wall, [P.hy, P.hz]);
    const coverGeo = flange(fx + P.gasketT, P.flangeT, P.flangeHy, P.flangeHz, null, holeSpecs);
    const shankStart = fx - P.flangeT - 11, shankEnd = fx + P.gasketT + P.flangeT;
    const boltLen = shankEnd - shankStart;
    const boltUnit = merge([
      drum(4.5, boltLen, 12).rotateZ(-Math.PI / 2).translate((shankStart + shankEnd) / 2, 0, 0),
      drum(8.2, 7.5, 6).rotateZ(-Math.PI / 2).translate(shankEnd + 3.75, 0, 0),
      boredHexNut(8.2, 4.6, 7.5).translate(fx - P.flangeT - 7.5, 0, 0),
    ]);
    for (let i = 0; i < T.n; i++) {
      const q = pitch * i + half;
      const pc = piece('ports', `Port at ${q.toFixed(2)}°`, q, { dx: 880, out: 140, front: zone(q), best: i === 7 });
      add(pc, ductGeo, 'steel', 'Port duct');
      add(pc, gasketGeo, 'teal', 'Gasket', { ex: [75, 0, 0] });
      add(pc, coverGeo, 'steel2', 'Cover plate', { ex: [155, 0, 0] });
      inst(pc, boltUnit, 'bolt', holes.map(([y, z]) => shift(0, y, z)), 'Bolts and nuts', { ex: [240, 0, 0] });
    }

    return K.done({ ifw: [0, -340, 0], cs: [0, -110, 0], scoils: [0, 110, 0], rod: [0, 340, 0] });
  }

  root.MachineGeometry = { build, D };
})(globalThis);
