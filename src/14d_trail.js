// ---------------------------------------------------------------- trail beacons, crystals and a snow arch
const TrailFX = (() => {
  const T = { count: 0, points: 0, pipes: [], stats: { beacons: 0, crystals: 0, ice: 0, arch: 0 } };
  const BEACON_STEP = 64, CRYSTAL_STEP = 48, CRYSTAL_POINTS = 100, ARCH_S = 650, ICE_FIRST = 120, ICE_STEP = 188, ICE_LENGTH = 8.5, ICE_WIDTH = 4.2, ICE_SLICES = 20, VERT_CAP = 16384, INDEX_CAP = 16384;
  const collected = new Set();
  const iceCenters = new Map();
  let gfx, pipe, vb, ib, indexCount = 0, courseRef = null, iceSeed = null, iceCourse = null;

  const boxFaces = [0, 1, 2, 0, 2, 3, 4, 7, 6, 4, 6, 5, 0, 3, 7, 0, 7, 4, 1, 5, 6, 1, 6, 2, 3, 2, 6, 3, 6, 7, 0, 4, 5, 0, 5, 1];
  function addTriangle(a, b, c, color, origin, vertices, indices) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, len = Math.hypot(nx, ny, nz) || 1;
    const base = vertices.length / 9;
    for (const p of [a, b, c]) vertices.push(p[0] - origin[0], p[1] - origin[1], p[2] - origin[2], nx / len, ny / len, nz / len, color[0], color[1], color[2]);
    indices.push(base, base + 1, base + 2);
  }
  function appendBox(points, color, origin, vertices, indices) {
    for (let i = 0; i < boxFaces.length; i += 3) addTriangle(points[boxFaces[i]], points[boxFaces[i + 1]], points[boxFaces[i + 2]], color, origin, vertices, indices);
  }
  function addBox(x, y, z, w, h, d, color, yaw, origin, vertices, indices) {
    const c = Math.cos(yaw), s = Math.sin(yaw), points = [];
    for (const [lx, ly, lz] of [
      [-w / 2, -h / 2, -d / 2], [w / 2, -h / 2, -d / 2], [w / 2, h / 2, -d / 2], [-w / 2, h / 2, -d / 2],
      [-w / 2, -h / 2, d / 2], [-w / 2, h / 2, d / 2], [w / 2, h / 2, d / 2], [w / 2, -h / 2, d / 2],
    ]) points.push([x + lx * c + lz * s, y + ly, z - lx * s + lz * c]);
    appendBox(points, color, origin, vertices, indices);
  }
  function addLocalBox(cx, baseY, cz, yaw, lx, cy, lz, w, h, d, color, origin, vertices, indices) {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    addBox(cx + lx * c + lz * s, baseY + cy, cz - lx * s + lz * c, w, h, d, color, yaw, origin, vertices, indices);
  }
  function addBeam(cx, baseY, cz, yaw, x1, y1, x2, y2, thick, depth, color, origin, vertices, indices) {
    const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy) || 1, px = -dy / l * thick * 0.5, py = dx / l * thick * 0.5;
    const c = Math.cos(yaw), s = Math.sin(yaw), points = [];
    for (const [x, y, z] of [
      [x1 + px, y1 + py, depth / 2], [x1 - px, y1 - py, depth / 2], [x2 - px, y2 - py, depth / 2], [x2 + px, y2 + py, depth / 2],
      [x1 + px, y1 + py, -depth / 2], [x2 + px, y2 + py, -depth / 2], [x2 - px, y2 - py, -depth / 2], [x1 - px, y1 - py, -depth / 2],
    ]) points.push([cx + x * c + z * s, baseY + y, cz - x * s + z * c]);
    appendBox(points, color, origin, vertices, indices);
  }
  function addShard(x, ground, z, radius, height, yaw, leanX, leanZ, ice, seed, origin, vertices, indices) {
    const sides = 6, bands = [[0, 0.58], [0.13, 1], [0.66, 0.78], [0.9, 0.44]], rings = [];
    for (let band = 0; band < bands.length; band++) {
      const [h, r] = bands[band], ring = [];
      for (let i = 0; i < sides; i++) {
        const wobble = 1 + 0.055 * Math.sin(seed * 1.7 + i * 7.1 + band * 2.4), angle = yaw + i * Math.PI * 2 / sides;
        ring.push([x + leanX * h + Math.cos(angle) * radius * r * wobble, ground + h * height, z + leanZ * h + Math.sin(angle) * radius * r * wobble]);
      }
      rings.push(ring);
    }
    const base = ice ? [0.44, 0.73, 1.02] : [0.46, 0.68, 0.99], accent = ice ? [0.64, 0.83, 1.12] : [0.69, 0.52, 1.08];
    const facet = (side, band) => {
      const k = [0.68, 1.08, 0.84, 1.16, 0.76, 0.96][(side + seed + band) % sides];
      return band === 2 && side % 3 === 0 ? accent : [base[0] * k, base[1] * k, base[2] * k];
    };
    for (let band = 0; band < rings.length - 1; band++) for (let i = 0; i < sides; i++) {
      const next = (i + 1) % sides, a = rings[band][i], b = rings[band][next], c = rings[band + 1][next], d = rings[band + 1][i], col = facet(i, band);
      addTriangle(a, b, c, col, origin, vertices, indices);
      addTriangle(a, c, d, col, origin, vertices, indices);
    }
    const tip = [x + leanX, ground + height, z + leanZ];
    for (let i = 0; i < sides; i++) addTriangle(rings[rings.length - 1][i], rings[rings.length - 1][(i + 1) % sides], tip, ice ? [0.88, 0.99, 1.28] : [0.92, 0.87, 1.3], origin, vertices, indices);
  }
  function addCrystalCluster(x, ground, z, scale, spin, ice, origin, vertices, indices) {
    const c = Math.cos(spin), s = Math.sin(spin), place = (dx, dz) => [x + dx * c + dz * s, z - dx * s + dz * c];
    const a = place(-0.2 * scale, 0.02 * scale), b = place(0.24 * scale, 0.04 * scale);
    addShard(x, ground, z, 0.31 * scale, 1.45 * scale, spin, -0.09 * scale, 0.03 * scale, ice, 0, origin, vertices, indices);
    addShard(a[0], ground, a[1], 0.22 * scale, 1.08 * scale, spin + 0.72, 0.13 * scale, -0.02 * scale, ice, 1, origin, vertices, indices);
    addShard(b[0], ground, b[1], 0.19 * scale, 0.91 * scale, spin - 0.48, -0.08 * scale, 0.04 * scale, ice, 2, origin, vertices, indices);
  }
  function at(s, offset) {
    const c = Course.at(s, {}), yaw = Course.yawAt(s), nx = Math.cos(yaw), nz = Math.sin(yaw);
    const x = c.cx + nx * offset, z = -s + nz * offset;
    return { x, z, y: Course.height(x, z, 0.5), yaw, hw: c.hw || 12 };
  }
  function icePatch(i) {
    if (iceSeed !== Course.seed || iceCourse !== Course.segs) { iceCenters.clear(); iceSeed = Course.seed; iceCourse = Course.segs; }
    if (iceCenters.has(i)) return iceCenters.get(i);
    const seed = (Course.seed || 1) + i * 8191, s = ICE_FIRST + i * ICE_STEP + (hash1(seed) - 0.5) * 42, road = Course.at(s, {}), yaw = Course.yawAt(s);
    const lane = (hash1(seed + 101) - 0.5) * (road.hw || 12) * 0.62, nx = Math.cos(yaw), nz = Math.sin(yaw);
    const x = road.cx + nx * lane, z = -s + nz * lane, y = Course.height(x, z, 0.5) + 0.055;
    const center = [x, y, z], edge = [], mid = [];
    for (let k = 0; k < ICE_SLICES; k++) {
      const a = k / ICE_SLICES * Math.PI * 2, along = Math.cos(a) * ICE_LENGTH, across = Math.sin(a) * ICE_WIDTH;
      const ex = x + along * Math.sin(yaw) + across * nx, ez = z - along * Math.cos(yaw) + across * nz, ey = Course.height(ex, ez, 0.5) + 0.055;
      edge.push([ex, ey, ez]); mid.push([x + (ex - x) * 0.66, y + (ey - y) * 0.66, z + (ez - z) * 0.66]);
    }
    const patch = { s, x, z, yaw, center, edge, mid, seed };
    iceCenters.set(i, patch);
    return patch;
  }
  function addIcePatch(p, origin, vertices, indices, snowfall) {
    const core = [0.56 + 0.23 * snowfall, 0.78 + 0.12 * snowfall, 1.04 + 0.02 * snowfall];
    const rim = [0.34 + 0.28 * snowfall, 0.58 + 0.19 * snowfall, 0.91 + 0.05 * snowfall];
    for (let i = 0; i < ICE_SLICES; i++) {
      const j = (i + 1) % ICE_SLICES, shade = 0.92 + 0.08 * hash1(p.seed + i * 37);
      const col = [core[0] * shade, core[1] * shade, core[2] * shade], edgeCol = [rim[0] * shade, rim[1] * shade, rim[2] * shade];
      addTriangle(p.center, p.mid[i], p.mid[j], col, origin, vertices, indices);
      addTriangle(p.mid[i], p.edge[i], p.edge[j], edgeCol, origin, vertices, indices);
      addTriangle(p.mid[i], p.edge[j], p.mid[j], edgeCol, origin, vertices, indices);
    }
  }
  T.iceAt = function (x, z) {
    const s = -z, near = Math.floor((s - ICE_FIRST) / ICE_STEP), snowfall = Math.max(0, Math.min(1, typeof Weather !== 'undefined' ? Weather.ks || 0 : 0));
    let amount = 0;
    for (let i = Math.max(0, near - 1); i <= near + 1; i++) {
      const p = icePatch(i), dx = x - p.x, dz = z - p.z, along = dx * Math.sin(p.yaw) - dz * Math.cos(p.yaw), across = dx * Math.cos(p.yaw) + dz * Math.sin(p.yaw);
      amount = Math.max(amount, 1 - smooth(0.72, 1, Math.hypot(along / ICE_LENGTH, across / ICE_WIDTH)));
    }
    return amount * (1 - 0.45 * snowfall);
  };
  function reset() {
    collected.clear(); T.count = T.points = 0;
    iceCenters.clear(); iceSeed = Course.seed; iceCourse = Course.segs;
    if (typeof UI !== 'undefined' && UI.setCrystalCount) UI.setCrystalCount(0, 0);
  }
  T.awardPoints = function (award, kind) {
    const points = Math.max(0, Math.floor(+award || 0));
    if (!points) return 0;
    T.points += points;
    if (typeof UI !== 'undefined' && UI.bonusPoints) UI.bonusPoints(T.count, T.points, points, kind || 'BONUS');
    return points;
  };

  T.init = function (g) {
    gfx = g;
    pipe = gfx.pipeline({
      name: 'bytoTrailFeatures', lib: [SL.common, SL.fog], cull: 'none',
      buffers: [{ attrs: [['pos', 'vec3f'], ['nrm', 'vec3f'], ['col', 'vec3f']] }],
      varyings: { wp: 'vec3f', nrm: 'vec3f', col: 'vec3f' }, uniforms: {}, textures: { tSky: '2d' },
      vs: `fn vert(a: VIn) -> VOut { var v: VOut; v.wp = a.pos; v.nrm = a.nrm; v.col = a.col; v.clip = U.viewProj * vec4f(a.pos, 1.0); return v; }`,
      fs: `fn frag(v: VOut) -> FOut {
        var o: FOut;
        let N: vec3f = normalize(v.nrm); let V: vec3f = normalize(U.camPos.xyz - v.wp); let L: vec3f = normalize(U.sunDir.xyz);
        let diffuse: f32 = 0.52 + 0.48 * abs(dot(N, L));
        let fresnel: f32 = pow(1.0 - abs(dot(N, V)), 3.0);
        let specular: f32 = pow(max(dot(N, normalize(L + V)), 0.0), 48.0);
        let col: vec3f = v.col * diffuse + vec3f(0.48, 0.68, 1.0) * fresnel * 0.34 + vec3f(0.82, 0.9, 1.0) * specular * 0.58;
        o.color = vec4f(applyFog(col, v.wp), 1.0); return o;
      }`,
    });
    vb = gfx.buffer(new Float32Array(VERT_CAP * 9), 'vertex', true);
    ib = gfx.buffer(new Uint32Array(INDEX_CAP), 'index', true);
    T.pipes = [pipe];
  };
  T.reset = reset;
  T.update = function (cam, origin, player, dt, time) {
    if (!gfx || !vb || !ib) return;
    if (Course.segs !== courseRef) { courseRef = Course.segs; reset(); }
    const centerS = -cam.pos[2], low = Math.max(14, centerS - 45), high = centerS + 320;
    const vertices = [], indices = [], stats = { beacons: 0, crystals: 0, ice: 0, arch: 0 };
    const beaconStart = Math.max(BEACON_STEP, Math.floor(low / BEACON_STEP) * BEACON_STEP);
    for (let s = beaconStart; s <= high; s += BEACON_STEP) {
      for (const side of [-1, 1]) {
        const p = at(s, side * (at(s, 0).hw + 1.7));
        addBox(p.x, p.y + 0.94, p.z, 0.18, 1.88, 0.18, [0.55, 0.27, 1.25], p.yaw, origin, vertices, indices);
        addBox(p.x, p.y + 1.78, p.z, 0.32, 0.14, 0.32, [1.05, 0.88, 1.5], p.yaw, origin, vertices, indices);
        addBox(p.x, p.y + 1.18, p.z, 0.23, 0.10, 0.23, [0.9, 0.69, 1.35], p.yaw, origin, vertices, indices);
        stats.beacons++;
      }
    }
    const crystalStart = Math.max(0, Math.floor((low - 34) / CRYSTAL_STEP));
    const crystalEnd = Math.floor((high - 34) / CRYSTAL_STEP);
    for (let i = crystalStart; i <= crystalEnd; i++) {
      const s = 34 + i * CRYSTAL_STEP, side = i % 3 === 0 ? 0 : (i % 2 ? 3.2 : -3.2), p = at(s, side);
      if (Game.mode === 'run' && player && !collected.has(i)) {
        const dx = player[0] - p.x, dy = player[1] - (p.y + 0.74), dz = player[2] - p.z;
        if (dx * dx + dy * dy + dz * dz < 2.6 * 2.6) {
          collected.add(i); T.count++; T.points += CRYSTAL_POINTS;
          if (typeof UI !== 'undefined' && UI.crystalCollected) UI.crystalCollected(T.count, T.points, CRYSTAL_POINTS);
        }
      }
      if (!collected.has(i)) {
        addCrystalCluster(p.x, p.y + 0.08, p.z, 1, time * 0.08 + i * 0.17, false, origin, vertices, indices);
        stats.crystals++;
      }
    }
    const iceStart = Math.max(0, Math.floor(low / 72) * 72);
    for (let s = iceStart; s <= high; s += 72) {
      if (Course.segAt(s).type !== 'ridge') continue;
      const road = at(s, 0);
      for (const side of [-1, 1]) {
        const p = at(s, side * (road.hw + 1.5));
        addCrystalCluster(p.x, p.y + 0.05, p.z, 2.15, side * 0.18, true, origin, vertices, indices);
        stats.ice++;
      }
    }
    const snowfall = Math.max(0, Math.min(1, typeof Weather !== 'undefined' ? Weather.ks || 0 : 0));
    const patchStart = Math.max(0, Math.floor((low - ICE_FIRST) / ICE_STEP) - 1), patchEnd = Math.floor((high - ICE_FIRST) / ICE_STEP) + 1;
    for (let i = patchStart; i <= patchEnd; i++) {
      const p = icePatch(i);
      if (p.s >= low - ICE_LENGTH && p.s <= high + ICE_LENGTH) addIcePatch(p, origin, vertices, indices, snowfall);
    }
    if (ARCH_S >= low && ARCH_S <= high) {
      const p = at(ARCH_S, 0), radius = 4.8, color = [0.82, 0.82, 1.1], trim = [0.61, 0.39, 1.25];
      for (const side of [-1, 1]) {
        addLocalBox(p.x, p.y, p.z, p.yaw, side * radius, 1.55, 0, 0.42, 3.1, 0.5, color, origin, vertices, indices);
        addLocalBox(p.x, p.y, p.z, p.yaw, side * radius, 2.35, 0, 0.52, 0.12, 0.58, trim, origin, vertices, indices);
      }
      for (let i = 0; i < 12; i++) {
        const x1 = -radius + radius * 2 * i / 12, x2 = -radius + radius * 2 * (i + 1) / 12;
        const y1 = 3.05 + 1.35 * (1 - (x1 * x1) / (radius * radius));
        const y2 = 3.05 + 1.35 * (1 - (x2 * x2) / (radius * radius));
        addBeam(p.x, p.y, p.z, p.yaw, x1, y1, x2, y2, 0.42, 0.52, color, origin, vertices, indices);
      }
      stats.arch = 1;
    }
    if (vertices.length > VERT_CAP * 6 || indices.length > INDEX_CAP) throw new Error('Trail feature buffer capacity exceeded');
    const vData = new Float32Array(vertices), iData = new Uint32Array(indices);
    if (vData.length) gfx.updateBuffer(vb, 0, vData);
    if (iData.length) gfx.updateBuffer(ib, 0, iData);
    indexCount = iData.length; T.stats = stats;
  };
  T.draw = function () {
    if (!indexCount || !gfx) return;
    gfx.draw(pipe, { u: {}, tex: { tSky: Sky.lut }, vb: [vb], ib, count: indexCount });
  };
  return T;
})();
