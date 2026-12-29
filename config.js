// STEP Prototype Powerplant (2024 concept baseline): scale, view, tones, overview drawing and double-null plasma glow.
(function(root) {
  function drawing(D) {
    const t = 0.24, T = D.tf;
    const frame = [
      [T.rIn, -T.zTop], [T.rOut, -T.zTop], [T.rOut, T.zTop], [T.rIn, T.zTop],
    ];
    const coils = Array.from({ length: T.n }, (_, i) => {
      const q = i * 2 * Math.PI / T.n;
      const pts = frame.map(([r, z]) => [Math.round(r * Math.sin(q)), Math.round(-z + r * t * Math.cos(q))].join(',')).join(' ');
      return `<polygon points="${pts}" opacity="${Math.cos(q) < 0 ? 0.35 : 1}"/>`;
    });
    const bands = D.pf.flatMap(([, r, z]) => [1, -1].map((s) => `<ellipse cy="${Math.round(-s * z)}" rx="${r}" ry="${Math.round(r * t)}"/>`));
    const col = `<rect x="${-D.rod.rLimbs}" y="${-D.rod.hLimb}" width="${2 * D.rod.rLimbs}" height="${2 * D.rod.hLimb}"/>`;
    return `<g class="bands">${bands.join('')}</g><g class="stack">${coils.join('')}${col}</g>`;
  }

  // Symmetric double-null plasma glow matching D.shape in machine.js (both X-points and all four legs).
  function plasmaGlow(THREE, D) {
    const P = D.plasma, S = D.shape;
    const seg = P.legs.flatMap((l) => l.slice(1).map((q, i) => [...l[i], ...q]));
    const n = seg.length;
    return {
      edge: [0.90, 0.085, 0.54],
      core: [1.0, 0.34, 0.56],
      gain: 0.92,
      reach: P.R + 1.05 * P.a,
      top: 720,
      bottom: -720,
      step: P.a / 24,
      uniforms: {
        uShape: { value: new THREE.Vector4(P.R, P.a, P.k, P.z0) },
        uClose: { value: new THREE.Vector4(S.g0, S.s0, S.c, P.zx) },
        uDelta: { value: Math.asin(P.delta) },
        uLegs: { value: seg.map((q) => new THREE.Vector4(...q)) },
        uLegW: { value: Math.max(P.w, 12) },
      },
      glsl: `
  uniform vec4 uShape, uClose;
  uniform float uDelta, uLegW;
  uniform vec4 uLegs[${n}];
  float interior(float r, float h) {
    float z = abs(h) / (uShape.y * uShape.z), ang = uDelta * z, g2;
    if (z < uShape.w) g2 = 1.0 - z * z;
    else { float u = z - uShape.w, g = uClose.x + uClose.y * u + uClose.z * u * u; g2 = z > uClose.w ? -1.0 : g * g; }
    float x = ((r - uShape.x) / uShape.y + z * sin(ang)) / max(0.01, cos(ang));
    return g2 - x * x;
  }
  float leg(vec2 q) {
    float d = 1e6;
    for (int i = 0; i < ${n}; ++i) {
      vec2 a = uLegs[i].xy, b = uLegs[i].zw - a, c = q - a;
      d = min(d, length(c - b * clamp(dot(c, b) / dot(b, b), 0.0, 1.0)));
    }
    return max(0.0, 1.0 - d / uLegW);
  }
  vec2 glow(vec3 p) {
    float r = length(p.xy), d = interior(r, p.z), weight = 0.0;
    float xzone = smoothstep(0.50, 1.03, abs(p.z) / (uShape.y * uShape.z));
    if (d > 0.0) weight = smoothstep(0.0, 0.11, d) * (1.0 - smoothstep(0.11, 0.48, d)) * (0.34 + 0.90 * xzone) + 0.008;
    if (abs(p.z) > uShape.y * uShape.z * 0.96) {
      float lramp = smoothstep(0.96, 1.02, abs(p.z) / (uShape.y * uShape.z));
      float l = leg(vec2(r, p.z));
      weight += 1.45 * lramp * l * l * (3.0 - 2.0 * l);
    }
    return vec2(weight, xzone);
  }`,
    };
  }

  root.MACHINE = {
    scale: { unit: 'm', cmPerUnit: 1, line: 4.5, floorZ: -1290, floorR: 1550, dist: 11800, zMax: 140 },
    home: { az: -126, el: 22 },
    start: { cut: true },
    tones: { vesselSkin: '#a8b7c9', caseSteel: '#b98862', breeder: '#d9a14c', wall: '#53677b' },
    matte: ['wall', 'graphite'],
    fine: ['bolt'],
    legend: [
      ['copper', 'HTS TF coils'],
      ['teal', 'PF and shaping coils'],
      ['breeder', 'Lithium blanket'],
      ['tungsten', 'Divertor and tiles'],
      ['plasma', 'Plasma'],
    ],
    ghost: {},
    draft: 'STEP · SPP CONCEPT 2024',
    say: 'Inspect divertor',
    drawing,
    plasma: plasmaGlow,
  };
})(globalThis);
