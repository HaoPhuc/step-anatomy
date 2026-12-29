// STEP-specific invariants: published counts, aspect ratio, containment, coil clearances, sheets and assembly view.
await settle();
const D = MachineGeometry.D, of = (id) => A.piecesOf.get(id);
ok(A.docs.PARTS.every((p) => of(p.id)?.length === p.count), 'all component counts match data.js');
ok([...A.piecesOf.values()].flat().length === 123, '123 named pieces across the STEP 2024 concept');
ok(of('tf').length === 16, '16 picture-frame remountable TF coils');
ok(of('pf').length === 10 && of('scoils').length === 4, '5 outer PF pairs and 2 inboard S-coil pairs');
ok(of('ics').length === 5, '5 vertically removable inter-coil structure modules');
ok(of('limiters').length === 4, '4 discrete outboard midplane limiters');
ok(of('divertor').length === 32, '32 double-null divertor cassettes (16 upper, 16 lower)');
ok(of('blanket').length === 16 && of('vessel').length === 16 && of('ports').length === 16, '16 blanket sectors, vessel sectors and equatorial ports');
ok(D.plasma.R === 360 && D.plasma.a === 200 && Math.abs(D.plasma.R / D.plasma.a - 1.8) < 1e-6, '3.6 m major radius and 1.8 aspect ratio');
ok(D.plasma.k === 2.93 && D.plasma.delta === 0.5, 'elongation 2.93 and triangularity 0.5');

const insideContour = ([r, z], line) => line.reduce((yes, [a, b], i) => {
  const [x, y] = line[(i + 1) % line.length];
  return (b > z) !== (y > z) && r < a + (x - a) * (z - b) / (y - b) ? !yes : yes;
}, false);
ok([...D.shape.line, ...D.plasma.legs.flat()].every((p) => insideContour(p, D.vv.line)), 'plasma boundary and all four divertor legs sit inside the vacuum vessel');
ok(D.shape.line.every(([r]) => r > D.ifw.rTile1), 'plasma stays clear of the inboard first wall');

const pfBoxes = D.pf.flatMap(([, r, z, w, h]) => [1, -1].map((s) => [r - w / 2, r + w / 2, s * z - h / 2, s * z + h / 2]));
const hitsPf = (r, z) => pfBoxes.some(([a, b, c, d]) => r > a && r < b && z > c && z < d);
ok(['tf', 'ports', 'ics'].every((id) => of(id).every((pc) => pc.children.every((m) => {
  if (m.isInstancedMesh) return true;
  const v = m.geometry.attributes.position;
  for (let i = 0; i < v.count; i++) if (hitsPf(Math.hypot(v.getX(i), v.getY(i)), v.getZ(i))) return false;
  return true;
}))), 'TF coils, ports and ICS modules clear every PF winding pack');

ok([...A.piecesOf.entries()].every(([id, list]) => list.every((pc) => pc.children.every((m) => A.sheetKey(id, m.userData.sub)))), 'every drawn sub-part resolves to a sheet');
ok(A.docs.ASSEMBLY && A.docs.ASSEMBLY.parts.join(',') === 'ifw,cs,scoils,rod', 'centre column assembly groups ifw, cs, scoils and rod');
ok(of('ports').every((pc) => pc.children.some((m) => m.isInstancedMesh && m.count === 12)), 'each equatorial port carries 12 instanced bolt-and-nut pairs');
return out;
