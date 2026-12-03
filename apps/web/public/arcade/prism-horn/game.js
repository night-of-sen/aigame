// src/math.ts
var { hypot, cos, sin, max, min, abs, sqrt, PI } = Math;
var v2 = (x, y) => ({ x, y });
var vAdd = (a, b) => ({ x: a.x + b.x, y: a.y + b.y });
var vSub = (a, b) => ({ x: a.x - b.x, y: a.y - b.y });
var vScale = (v, s) => ({ x: v.x * s, y: v.y * s });
var vDot = (a, b) => a.x * b.x + a.y * b.y;
var vNorm = (v) => {
  const l = hypot(v.x, v.y) || 1;
  return { x: v.x / l, y: v.y / l };
};
function raySegmentIntersection(ro, rd, p1, p2) {
  const v1x = ro.x - p1.x;
  const v1y = ro.y - p1.y;
  const v2x = p2.x - p1.x;
  const v2y = p2.y - p1.y;
  const dot = v2x * -rd.y + v2y * rd.x;
  if (abs(dot) < 1e-7) return null;
  const t1 = (v2x * v1y - v2y * v1x) / dot;
  const t2 = (v1x * -rd.y + v1y * rd.x) / dot;
  return t1 > 1e-4 && t2 >= 0 && t2 <= 1 ? { t: t1, u: t2 } : null;
}
function rayCircleIntersection(ro, rd, center, radius, isInside) {
  const ocX = ro.x - center.x;
  const ocY = ro.y - center.y;
  const b = 2 * (rd.x * ocX + rd.y * ocY);
  const c = ocX * ocX + ocY * ocY - radius * radius;
  const disc = b * b - 4 * c;
  if (disc < 0) return null;
  const sqrtDisc = sqrt(disc);
  const t1 = (-b - sqrtDisc) * 0.5;
  const t2 = (-b + sqrtDisc) * 0.5;
  const t = isInside ? t2 > 1e-4 ? t2 : t1 > 1e-4 ? t1 : -1 : t1 > 1e-4 ? t1 : t2 > 1e-4 ? t2 : -1;
  if (t <= 1e-4) return null;
  const hx = ro.x + rd.x * t;
  const hy = ro.y + rd.y * t;
  return {
    t,
    hitPoint: v2(hx, hy),
    normal: v2((hx - center.x) / radius, (hy - center.y) / radius)
  };
}
var getOutwardNormal = (p1, p2, centroid) => {
  const n = vNorm(v2(p1.y - p2.y, p2.x - p1.x));
  return vDot(n, vSub(centroid, vScale(vAdd(p1, p2), 0.5))) > 0 ? vScale(n, -1) : n;
};
function refractRay(rayDir, nOut, n1, n2, isEntering) {
  const v = vNorm(rayDir);
  const n = isEntering ? nOut : vScale(nOut, -1);
  const c1 = -vDot(v, n);
  if (c1 <= 0) return { dir: v, isTIR: false };
  const eta = n1 / n2;
  const sin2_theta2 = eta * eta * (1 - c1 * c1);
  if (sin2_theta2 > 1) {
    return { dir: vNorm(vAdd(v, vScale(n, 2 * c1))), isTIR: true };
  }
  const c2 = sqrt(max(0, 1 - sin2_theta2));
  return { dir: vNorm(vAdd(vScale(v, eta), vScale(n, eta * c1 - c2))), isTIR: false };
}
function getPrismVertices(prism) {
  const s = prism.scale || 1, sh = prism.shape;
  const raw = sh === "mirror" ? [[-36, -6], [36, -6], [36, 6], [-36, 6]] : sh === "dove" ? [[-30, -16], [30, -16], [62, 16], [-62, 16]] : [[0, -38], [22, 22], [-22, 22]];
  const c = cos(prism.rot) * s, sn = sin(prism.rot) * s, px = prism.pos.x, py = prism.pos.y;
  return raw.map(([x, y]) => ({ x: x * c - y * sn + px, y: x * sn + y * c + py }));
}
function distToSegment(center, a, b) {
  const abX = b.x - a.x, abY = b.y - a.y;
  const acX = center.x - a.x, acY = center.y - a.y;
  const lenSq = abX * abX + abY * abY;
  if (lenSq < 1e-7) return hypot(acX, acY);
  const t = max(0, min(1, (acX * abX + acY * abY) / lenSq));
  return hypot(center.x - (a.x + abX * t), center.y - (a.y + abY * t));
}

// src/levels.ts
var { PI: PI2 } = Math;
var UNIFIED_RAYS = 128;
var makeEmitter = (a) => {
  const isL = a[4] > 200;
  return {
    pos: v2(a[0], a[1]),
    angle: a[2] || 0,
    width: a[3] || 7,
    rayCount: isL ? UNIFIED_RAYS : a[4] || UNIFIED_RAYS,
    minLambda: isL ? a[4] : a[5] || 400,
    maxLambda: isL ? a[5] : a[6] || 700
  };
};
var makePrism = (a, i) => {
  const isStr = typeof a[2] === "string";
  const shape = isStr ? a[2] : typeof a[6] === "string" ? a[6] : "horn";
  const isM = shape === "mirror";
  const isO = shape === "orb";
  const isD = shape === "dove";
  const r = isStr || a[2] > 100 ? 0 : a[2] || 0;
  const p = v2(a[0], a[1]);
  return {
    id: i + 1,
    pos: p,
    rot: r,
    scale: a[3] || 1,
    baseIndex: isStr ? a[4] || (isM ? 1 : isO ? 1.58 : isD ? 1.53 : 1.52) : a[4] || 1.52,
    dispersionB: isStr ? a[5] ?? (isM ? 0 : isO ? 18e3 : isD ? 8e3 : 22e3) : a[2] > 100 ? a[2] : a[5] ?? 22e3,
    shape,
    basePos: p,
    baseRot: r,
    swayPhase: typeof a[6] === "number" ? a[6] : a[7] || 0
  };
};
var TITLE_SCENE = {
  emitters: [[80, 260, 0.15], [920, 260, 3]].map(makeEmitter),
  prisms: [
    [200, 300, 0, 1, 1.52, 28e3, 0.1],
    [800, 300, 0, 1, 1.52, 28e3, PI2]
  ].map(makePrism)
};
var SENSORS = "Red~Green~Blue~Violet~Amber~Cyan~White~Blue (Top)~Green (Mid)~Red (Bot)~Magenta (Top)~Cyan (Bot)~Yellow".split("~");
var [MIRROR, DOVE, ORB] = ["mirror", "dove", "orb"];
var W_RGB = [255, 255, 255];
var META_STR = "First Horn~Let Snell's law steer green into the sensor.~Prismatic Party~Red is lazy, blue is sharp. Hit all three targets.~Obsidian Shield~Sensor is hidden. Flip horn upside down to bend light up.~Periscope Trick~90\xB0 turn? Exceed critical angle for total internal reflection.~Celestial Mirror~Bank off the mirror straight into the amber sensor.~Upside-Down Rainbow~A mirror bounce flips the entire color stack.~Cosmic Trickshot~Floor bounce into a horn split. Two targets, one beam.~Hall of Mirrors~The rainbow always finds its way.~Enter the Dove~Dove prism: flips color order, zero beam deflection.~Prismatic Inversion~Disperse the rainbow, flip the stack with the Dove.~Crystal Orb~If you want to focus, use the Orb.~Squeeze & Scatter~Focus on what you already have.~Additive Alchemy: Yellow~Subtractive makes mud, additive makes light.~Dual Synthesis~Fatten Blue with the Orb to bridge Red and Green.~Great Recombination~Target wants white. Use horn #2 to undo the rainbow.~Prismatic Ensemble~Horn bends, mirror banks, Orb focuses. Run the combo.~Grand Optical Symphony~All gear on deck. Light every target!";
var META = META_STR.split("~");
var RAW_LEVELS = [
  [
    [90, 420],
    [[400, 600, -0.2, 1, 1.5]],
    [[870, 644, 520, 565, 1]]
  ],
  [
    [90, 300, 0, 6],
    [[240, 520, 45e3]],
    [
      [880, 636, 620, 700, 0],
      [880, 679, 520, 565, 1],
      [880, 777, 400, 460, 3]
    ]
  ],
  [
    [90, 820],
    [[340, 820]],
    [[880, 528, 520, 565, 1]],
    [[600, 50, 640, 660]]
  ],
  [
    [90, 240],
    [[240, 240, 0, 1, 1.56, 15e3], [240, 750, 0, 1, 1.56, 15e3]],
    [[880, 856, 400, 480, 2]],
    [[480, 50, 520, 650]]
  ],
  [
    [90, 550, -1.1],
    [[240, 750, MIRROR, 1.4], [240, 850]],
    [[880, 521, 500, 600, 4]],
    [[540, 50, 580, 600]]
  ],
  [
    [90, 200, 0, 6],
    [[220, 450, 45e3], [580, 850, MIRROR, 1.8]],
    [
      [880, 630, 400, 480, 7],
      [880, 668, 520, 565, 8],
      [880, 705, 620, 700, 9]
    ],
    [[320, 50, 360, 260]]
  ],
  [
    [90, 220, 1.05],
    [[300, 450, 45e3]],
    [
      [880, 230, 620, 700, 0],
      [880, 88, 400, 490, 5, 25, [0, 240, 255]]
    ],
    [[350, 50, 400, 480], [260, 840, 580, 860, 1], [680, 580, 730, 950]]
  ],
  [
    [90, 200, -0.2],
    [[240, 500, 0.5, 1, 1.52, 35e3]],
    [
      [340, 700, 620, 700, 0],
      [750, 180, 520, 565, 1]
    ],
    [
      [30, 50, 50, 760, 1],
      [100, 840, 800, 860, 1],
      [930, 50, 950, 760, 1],
      [490, 50, 510, 520, 1]
    ]
  ],
  [
    [[90, 485, 0, 4, 650, 680], [90, 515, 0, 4, 440, 470]],
    [[300, 750, 2, 1.6, 1.53, 12e3, DOVE]],
    [
      [880, 485, 440, 470, 7, 20],
      [880, 515, 650, 680, 9, 20]
    ],
    [[480, 50, 880, 465], [480, 535, 880, 950]]
  ],
  [
    [90, 480],
    [[240, 750, 35e3], [560, 750, DOVE, 1.6]],
    [
      [880, 530, 400, 480, 2],
      [880, 480, 520, 565, 1],
      [880, 430, 620, 700, 0]
    ],
    [[650, 50, 880, 390], [650, 570, 880, 950]]
  ],
  [
    [90, 300, 0, 28],
    [[240, 750, ORB, 1.25], [580, 750, 35e3]],
    [[880, 473, 620, 700, 0]],
    [[420, 50, 460, 292], [420, 308, 460, 950], [700, 250, 740, 350]]
  ],
  [
    [90, 500, 0, 24],
    [[240, 240, ORB, 1.15, 1.56, 2e4], [750, 750, 45e3]],
    [
      [880, 750, 520, 565, 1],
      [880, 435, 480, 520, 5]
    ],
    [[370, 50, 390, 492], [370, 508, 390, 950]]
  ],
  [
    [[90, 240, 0, 7, 650, 680], [90, 760, 0, 7, 525, 545]],
    [[240, 240, 0.35, 1, 1.52, 12e3], [240, 760, -0.35, 1, 1.52, 12e3]],
    [[870, 500, 520, 680, 12, 45, [255, 235, 0]]],
    [[520, 50, 560, 260], [520, 740, 560, 950]]
  ],
  [
    [
      [90, 180, 0, 6, 650, 680],
      [90, 500, 0, 36, 440, 470],
      [90, 820, 0, 6, 525, 545]
    ],
    [
      [240, 160, 0, 1, 1.5, 8e3],
      [240, 840, 0, 1, 1.5, 8e3],
      [320, 200, ORB, 1.35]
    ],
    [
      [880, 296, 400, 700, 10, 30, [255, 40, 120]],
      [880, 690, 400, 700, 11, 30, [0, 255, 140]]
    ]
  ],
  [
    [90, 500, 0, 6],
    [[240, 300, 26e3], [580, 850, 26e3]],
    [[880, 670, 400, 700, 6, 40, W_RGB]],
    [[420, 50, 460, 560]]
  ],
  [
    [90, 750],
    [
      [240, 550, 35e3],
      [450, 250, MIRROR, 1.5],
      [740, 850, ORB, 1.25]
    ],
    [
      [880, 405, 580, 700, 0],
      [880, 770, 400, 480, 2]
    ],
    [[400, 680, 440, 950]]
  ],
  [
    [[90, 240, 0, 6], [90, 440, 0.12, 8, 520, 565], [90, 760, 0, 6]],
    [
      [240, 160, 35e3],
      [380, 360, ORB, 1.25],
      [240, 860, 35e3],
      [560, 860, MIRROR, 1.4],
      [380, 640, DOVE, 1.4],
      [560, 160, MIRROR, 1.4]
    ],
    [
      [880, 310, 400, 450, 2, 22],
      [880, 435, 630, 700, 0, 20],
      [880, 500, 520, 565, 1, 24],
      [880, 560, 630, 700, 0, 20],
      [880, 655, 400, 450, 2, 22],
      [500, 500, 400, 700, 6, 35, W_RGB]
    ],
    [[450, 50, 490, 220], [450, 780, 490, 950]]
  ]
];
var makeTarget = (a, i) => ({
  id: i + 1,
  pos: v2(a[0], a[1]),
  minLambda: a[2],
  maxLambda: a[3],
  name: typeof a[4] === "number" ? SENSORS[a[4]] + " Sensor" : a[4] || "",
  radius: a[5] || 25,
  targetRgb: a[6],
  charge: 0,
  isSatisfied: false
});
var makeObstacle = (a, i) => ({
  id: i + 1,
  points: [v2(a[0], a[1]), v2(a[2], a[1]), v2(a[2], a[3]), v2(a[0], a[3])],
  isMirror: !!a[4]
});
var LEVELS = RAW_LEVELS.map(([ems, prs, tgs, obs], idx) => {
  const emList = typeof ems[0] === "number" ? [ems] : ems;
  return {
    id: idx + 1,
    title: `${idx + 1}. ${META[idx * 2]}`,
    hint: META[idx * 2 + 1],
    emitter: emList.map(makeEmitter),
    prisms: prs.map(makePrism),
    targets: tgs.map(makeTarget),
    obstacles: (obs || []).map(makeObstacle)
  };
});

// src/color.ts
var { max: max2, min: min2, round, abs: abs2, pow } = Math;
var getRefractiveIndex = (baseIndex, dispersionB, wl) => baseIndex + dispersionB / (wl * wl);
function wavelengthToRGB(wl) {
  let r = 0, g = 0, b = 0;
  if (wl >= 380 && wl < 440) {
    r = (440 - wl) / 60;
    b = 1;
  } else if (wl < 490) {
    g = (wl - 440) / 50;
    b = 1;
  } else if (wl < 515) {
    g = 1;
    b = (515 - wl) / 25;
  } else if (wl < 550) {
    g = 1;
  } else if (wl < 585) {
    r = (wl - 550) / 35;
    g = 1;
  } else if (wl < 640) {
    r = 1;
    g = (640 - wl) / 55;
  } else if (wl <= 750) {
    r = 1;
  }
  let f = 1;
  if (wl < 420) f = 0.3 + 0.7 * (wl - 380) / 40;
  else if (wl > 680) f = 0.3 + 0.7 * (750 - wl) / 70;
  const adj = (c) => c <= 0 ? 0 : round(255 * pow(c * f, 0.8));
  return [adj(r), adj(g), adj(b)];
}
var rgbToHex = (r, g = 0, b = 0) => "#" + ((1 << 24) + (round(r[0] ?? r) << 16) + (round(r[1] ?? g) << 8) + round(r[2] ?? b)).toString(16).slice(1);
var wavelengthToHex = (wl) => rgbToHex(wavelengthToRGB(wl));
function rgbToHsv(r, g, b) {
  const rn = r / 255, gn = g / 255, bn = b / 255;
  const mx = max2(rn, gn, bn), mn = min2(rn, gn, bn), d = mx - mn;
  let h = 0;
  if (d) {
    h = (mx === rn ? (gn - bn) / d + (gn < bn ? 6 : 0) : mx === gn ? (bn - rn) / d + 2 : (rn - gn) / d + 4) * 60;
  }
  return [h, mx ? d / mx : 0, mx];
}
function checkColorMatch(sRgb, tRgb) {
  const [r, g, b] = sRgb;
  const maxChannel = max2(r, g, b);
  const hasLight = maxChannel >= 14 || (r + g + b) / 3 >= 8;
  const [sH, sS, sV] = rgbToHsv(r, g, b);
  const [tH, tS] = rgbToHsv(tRgb[0], tRgb[1], tRgb[2]);
  const diff = abs2(sH - tH) % 360;
  const hueDiff = diff > 180 ? 360 - diff : diff;
  const isMatch = hasLight && (tS > 0.4 ? sS >= 0.28 && hueDiff <= 32 : sS < 0.4 && sV >= 0.2);
  return { isMatch, hasLight, intensity: maxChannel };
}

// src/raytracer.ts
var { sin: sin2, cos: cos2, min: min3, max: max3, hypot: hypot2, abs: abs3, round: round2 } = Math;
var MAX_BOUNCES = 24;
var EPS = 0.04;
function traceScene(emitterInput, prisms, obstacles, targets) {
  const rays = [];
  const segments = [];
  const tStats = targets.map((t) => ({ t, total: 0, r: 0, g: 0, b: 0 }));
  const emitters = Array.isArray(emitterInput) ? emitterInput : [emitterInput];
  const orbs = [];
  const sceneEdges = [];
  const pushEdges = (pts, centroid, prism, obstacle) => {
    for (let i = 0, len = pts.length; i < len; i++) {
      sceneEdges.push({ p1: pts[i], p2: pts[(i + 1) % len], nOut: getOutwardNormal(pts[i], pts[(i + 1) % len], centroid), prism, obstacle });
    }
  };
  for (const p of prisms) {
    p.shape === "orb" ? orbs.push({ prism: p, r: 30 * (p.scale || 1) }) : pushEdges(getPrismVertices(p), p.pos, p);
  }
  for (const obs of obstacles) {
    const pts = obs.points;
    pushEdges(pts, v2((pts[0].x + pts[2].x) / 2, (pts[0].y + pts[2].y) / 2), void 0, obs);
  }
  for (const emitter of emitters) {
    const count = emitter.rayCount || 128;
    const minL = emitter.minLambda || 400;
    const maxL = emitter.maxLambda || 700;
    const width = emitter.width || 6;
    const baseDir = v2(cos2(emitter.angle), sin2(emitter.angle));
    const perpDir = v2(-baseDir.y, baseDir.x);
    for (let i = 0; i < count; i++) {
      const tParam = count > 1 ? i / (count - 1) : 0.5;
      const wavelength = minL + tParam * (maxL - minL);
      let rOrigin = vAdd(emitter.pos, vScale(perpDir, (tParam - 0.5) * width));
      let rDir = baseDir;
      let insideId = null;
      let bounces = 0;
      const rayPoints = [rOrigin];
      const [cr, cg, cb] = wavelengthToRGB(wavelength);
      while (bounces < MAX_BOUNCES) {
        let minDist = Infinity;
        let hitPos = null;
        let hitPrism = null;
        let hitNormal = null;
        let hitObs = null;
        for (const o of orbs) {
          const hit = rayCircleIntersection(rOrigin, rDir, o.prism.pos, o.r, insideId === o.prism.id);
          if (hit && hit.t < minDist) {
            minDist = hit.t;
            hitPos = hit.hitPoint;
            hitPrism = o.prism;
            hitNormal = hit.normal;
            hitObs = null;
          }
        }
        for (const edge of sceneEdges) {
          const hit = raySegmentIntersection(rOrigin, rDir, edge.p1, edge.p2);
          if (hit && hit.t < minDist) {
            minDist = hit.t;
            hitPos = v2(rOrigin.x + rDir.x * hit.t, rOrigin.y + rDir.y * hit.t);
            hitPrism = edge.prism || null;
            hitNormal = edge.nOut;
            hitObs = edge.obstacle || null;
          }
        }
        const segEnd = hitPos || vAdd(rOrigin, vScale(rDir, 3e3));
        segments.push({ p1: rOrigin, p2: segEnd, wavelength, intensity: 1 });
        rayPoints.push(segEnd);
        for (let ti = 0; ti < tStats.length; ti++) {
          const st = tStats[ti];
          if (distToSegment(st.t.pos, rOrigin, segEnd) <= st.t.radius * 0.374) {
            st.total++;
            st.r += cr;
            st.g += cg;
            st.b += cb;
          }
        }
        if (!hitPos) break;
        const isMirrorHit = hitObs && hitObs.isMirror || hitPrism && hitPrism.shape === "mirror";
        if (isMirrorHit && hitNormal) {
          rDir = vNorm(vSub(rDir, vScale(hitNormal, 2 * vDot(rDir, hitNormal))));
        } else if (hitPrism && hitNormal) {
          const prismN = getRefractiveIndex(hitPrism.baseIndex, hitPrism.dispersionB, wavelength);
          const inside = insideId === hitPrism.id;
          const res = refractRay(rDir, hitNormal, inside ? prismN : 1, inside ? 1 : prismN, !inside);
          rDir = res.dir;
          if (!res.isTIR) insideId = inside ? null : hitPrism.id;
        } else {
          break;
        }
        rOrigin = vAdd(hitPos, vScale(rDir, EPS));
        bounces++;
      }
      rays.push({ wavelength, intensity: 1, points: rayPoints });
    }
  }
  const finalHits = /* @__PURE__ */ new Map();
  for (let ti = 0; ti < tStats.length; ti++) {
    const st = tStats[ti];
    const targetRgb = st.t.targetRgb || wavelengthToRGB((st.t.minLambda + st.t.maxLambda) / 2);
    const maxVal = max3(st.r, st.g, st.b, 1);
    const sampledRgb = st.total ? [min3(255, round2(st.r / maxVal * 255)), min3(255, round2(st.g / maxVal * 255)), min3(255, round2(st.b / maxVal * 255))] : [0, 0, 0];
    const m = st.total ? checkColorMatch(sampledRgb, targetRgb) : { isMatch: false, hasLight: false };
    finalHits.set(st.t.id, {
      sampledRgb,
      isMatch: m.isMatch,
      hasLight: m.hasLight
    });
  }
  return { rays, segments, targetHits: finalHits };
}

// src/renderer.ts
var { sin: sin3, cos: cos3, min: min4, max: max4, random, round: round3, PI: PI3 } = Math;
var TAU = PI3 * 2;
var COLOR_TABLE = [];
for (let wl = 380; wl <= 750; wl++) COLOR_TABLE[wl] = wavelengthToRGB(wl).join(",");
var fillStroke = (ctx, fill, stroke, lw = 1) => {
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
};
var beginPath = (ctx) => {
  ctx.beginPath();
};
var circ = (ctx, x, y, r, fill, stroke, lw = 1) => {
  beginPath(ctx);
  ctx.arc(x, y, r, 0, TAU);
  fillStroke(ctx, fill, stroke, lw);
};
var rRect = (ctx, x, y, w, h, r, fill, stroke, lw = 1) => {
  beginPath(ctx);
  ctx.roundRect(x, y, w, h, r);
  fillStroke(ctx, fill, stroke, lw);
};
var line = (ctx, x1, y1, x2, y2, stroke, lw = 1, cap) => {
  beginPath(ctx);
  if (cap) ctx.lineCap = cap;
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  fillStroke(ctx, void 0, stroke, lw);
};
var addStops = (g, stops) => {
  stops.forEach(([o, c]) => g.addColorStop(o, c));
  return g;
};
var radGrad = (ctx, x, y, r1, r2, stops) => addStops(ctx.createRadialGradient(x, y, r1, x, y, r2), stops);
var linGrad = (ctx, x1, y1, x2, y2, stops) => addStops(ctx.createLinearGradient(x1, y1, x2, y2), stops);
var arc = (ctx, x, y, r, sa, ea, stroke, lw = 1, cap, fill) => {
  beginPath(ctx);
  if (cap) ctx.lineCap = cap;
  ctx.arc(x, y, r, sa, ea);
  fillStroke(ctx, fill, stroke, lw);
};
var C_GOLD = "#ffd700";
var C_CYAN = "#38bdf8";
var C_WHITE = "#ffffff";
var C_GREEN = "#4ade80";
var ROUND = "round";
var LIGHTER = "lighter";
var H_CCW = "step-ccw";
var H_CW = "step-cw";
var H_BODY = "body";
var H_ROT = "rot";
var M_MOVE = "move";
var M_ROTATE = "rotate";
var SH_HORN = "horn";
var SH_MIRROR = "mirror";
var SH_DOVE = "dove";
var SH_ORB = "orb";
var rgba = (r, g, b, a) => `rgba(${r},${g},${b},${a})`;
var rgbaG = (a) => rgba(255, 215, 0, a);
var rgbaC = (a) => rgba(56, 189, 248, a);
var rgbaP = (a) => rgba(192, 132, 252, a);
var rgbaW = (a) => rgba(255, 255, 255, a);
var rgbaB = (a) => rgba(15, 23, 42, a);
var rgbaPnk = (a) => rgba(244, 114, 182, a);
var rgbaAmber = (a) => rgba(251, 191, 36, a);
var poly = (ctx, pts, fill, stroke, lw = 1, close = true) => {
  beginPath(ctx);
  pts.forEach((p, i) => (i ? ctx.lineTo : ctx.moveTo).call(ctx, p.x ?? p[0], p.y ?? p[1]));
  if (close) ctx.closePath();
  fillStroke(ctx, fill, stroke, lw);
};
var drawCurve = (ctx, pts, fill, stroke, lw = 1.4) => {
  beginPath(ctx);
  ctx.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 6) {
    ctx.bezierCurveTo(pts[i], pts[i + 1], pts[i + 2], pts[i + 3], pts[i + 4], pts[i + 5]);
  }
  ctx.closePath();
  fillStroke(ctx, fill, stroke, lw);
};
function createRenderer(ctx) {
  let currentCtx = ctx;
  const particles = [];
  const dust = [];
  const rayCanvas = document.createElement("canvas");
  rayCanvas.width = 1e3;
  rayCanvas.height = 1e3;
  const rayCtx = rayCanvas.getContext("2d");
  let noisePattern = null;
  try {
    const nc = document.createElement("canvas");
    nc.width = nc.height = 128;
    const nctx = nc.getContext("2d");
    if (nctx) {
      const img = nctx.createImageData(128, 128);
      const b = img.data;
      for (let i = 0; i < b.length; i += 4) {
        b[i] = b[i + 1] = b[i + 2] = random() * 255 | 0;
        b[i + 3] = random() * 16 + 6 | 0;
      }
      nctx.putImageData(img, 0, 0);
      noisePattern = ctx.createPattern(nc, "repeat");
    }
  } catch {
  }
  for (let i = 0; i < 45; i++) {
    dust.push({
      x: random() * 1e3,
      y: random() * 1e3,
      vx: (random() - 0.5) * 0.18,
      vy: (random() - 0.5) * 0.18 - 0.02,
      size: 0.8 + random() * 1.2,
      glintWl: 550,
      glintAlpha: 0,
      nextFlashTime: random() * 1500
    });
  }
  const addSpark = (x, y, color, count = 3) => {
    for (let i = 0; i < count; i++) {
      const angle = random() * TAU;
      const speed = 0.5 + random() * 2;
      particles.push({
        x: x + (random() - 0.5) * 8,
        y: y + (random() - 0.5) * 8,
        vx: cos3(angle) * speed,
        vy: sin3(angle) * speed,
        life: 0,
        maxLife: 20 + random() * 25,
        color,
        size: 1.2 + random() * 1.8
      });
    }
  };
  const clear = (width = currentCtx.canvas.width, height = currentCtx.canvas.height) => {
    const c = currentCtx;
    const cx = width / 2, cy = height / 2;
    const bgGrad = radGrad(c, cx, cy, 40, max4(cx, cy, 500), [
      [0, "#0e1635"],
      [0.55, "#070a1a"],
      [1, "#020309"]
    ]);
    c.fillStyle = bgGrad;
    c.fillRect(0, 0, width, height);
    if (noisePattern) {
      c.fillStyle = noisePattern;
      c.fillRect(0, 0, width, height);
    }
  };
  const renderPonyHead = (c, s, isHovered, isDragged, time, rot = 0) => {
    c.save();
    c.scale(s, s);
    const floatY = sin3(time * 22e-4) * 2;
    const floatRot = sin3(time * 18e-4) * 0.02;
    c.translate(0, floatY);
    c.rotate(floatRot);
    const strokeColor = isDragged ? rgbaG(0.95) : isHovered ? rgbaC(0.9) : rgbaC(0.55);
    const tailSway = sin3(time * 3e-3 + 2.2) * 6;
    drawCurve(
      c,
      [38, 82, 55 + tailSway, 72, 68 + tailSway, 92, 54 + tailSway, 112, 46, 106, 40, 94, 36, 90],
      rgbaP(0.4),
      isDragged ? rgbaG(0.7) : rgbaP(0.6),
      1.4
    );
    const upsideDownRaw = max4(0, -cos3(rot));
    const upsideDown = upsideDownRaw * upsideDownRaw * (3 - 2 * upsideDownRaw);
    const [swingFL, swingFR, swingBL, swingBR] = [0, PI3, 1.2, PI3 + 1.2].map((ph, idx) => {
      const baseOffset = idx === 0 ? 0.95 : idx === 1 ? 0.75 : idx === 2 ? -0.95 : -0.75;
      return (1 - upsideDown) * sin3(time * 35e-4 + ph) * 0.35 + baseOffset * upsideDown + upsideDown * sin3(time * 7e-3 + ph) * 0.15;
    });
    const drawLeg = (px, py, swing, isFar) => {
      c.save();
      c.translate(px, py);
      c.rotate(swing);
      const l = isFar ? 14 : 17;
      rRect(c, -3.5, 0, 7, l, 3.5, isFar ? rgbaB(0.55) : isDragged ? rgbaB(0.7) : rgbaB(0.52), strokeColor, isFar ? 1 : 1.4);
      rRect(c, -3.5, l - 5, 7, 5, 3.5, isDragged ? C_GOLD : C_CYAN);
      c.restore();
    };
    drawLeg(16 - 3 * upsideDown, 102 - 3 * upsideDown, swingFR, true);
    drawLeg(36 + 5 * upsideDown, 98 - 3 * upsideDown, swingBR, true);
    const s1 = sin3(time * 3e-3 + 0.4) * 4.5;
    const s2 = sin3(time * 36e-4 + 1.2) * 5.5;
    const s3 = sin3(time * 28e-4 + 2) * 4;
    drawCurve(c, [10, 22, 34 + s1, 26, 42 + s1, 56, 34 + s1, 84, 24, 70, 20, 48, 14, 32], isDragged ? rgbaG(0.35) : rgbaP(0.38), isDragged ? rgbaG(0.75) : rgbaP(0.65));
    drawCurve(c, [14, 36, 44 + s2, 48, 48 + s2, 82, 28 + s2, 104, 22, 86, 18, 64, 10, 48], isDragged ? rgbaG(0.25) : rgbaC(0.35), isDragged ? rgbaG(0.65) : rgbaC(0.6));
    drawCurve(c, [16, 54, 38 + s3, 68, 40 + s3, 98, 22 + s3, 118, 16, 102, 14, 80, 8, 66], rgbaAmber(0.3), rgbaAmber(0.55), 1.2);
    drawCurve(
      c,
      [-20, 21, -25, 28, -35, 38, -36, 48, -37, 56, -30, 62, -21, 60, -14, 59, -10, 54, -6, 50, -4, 64, -6, 82, -2, 96, 2, 112, 18, 118, 34, 114, 46, 110, 48, 92, 42, 80, 36, 68, 26, 44, 20, 21],
      isDragged ? rgbaB(0.65) : rgbaB(0.48),
      strokeColor,
      isDragged ? 2 : 1.5
    );
    drawLeg(4 - 4 * upsideDown, 106 - 3 * upsideDown, swingFL, false);
    drawLeg(26 + 4 * upsideDown, 104 - 3 * upsideDown, swingBL, false);
    circ(c, -18, 50, 6, rgbaPnk(0.35));
    const earDroop = sin3(time * 3e-3) * 1.5;
    c.save();
    c.translate(14, 24);
    c.rotate(0.6 + earDroop * 0.04);
    beginPath(c);
    c.moveTo(-6, 0);
    c.quadraticCurveTo(-4, 16, 2, 26);
    c.quadraticCurveTo(8, 18, 8, 0);
    c.closePath();
    fillStroke(c, isDragged ? rgbaB(0.65) : rgbaB(0.52), strokeColor, 1.5);
    beginPath(c);
    c.moveTo(-3, 2);
    c.quadraticCurveTo(-1, 12, 2, 19);
    c.quadraticCurveTo(5, 12, 5, 2);
    c.closePath();
    fillStroke(c, isDragged ? rgbaG(0.45) : rgbaPnk(0.35));
    c.restore();
    const forelockSway = sin3(time * 32e-4) * 2;
    drawCurve(
      c,
      [-16, 20, -26 + forelockSway, 24, -28 + forelockSway, 32, -22 + forelockSway, 36, -18, 32, -14, 26, -12, 20],
      isDragged ? rgbaP(0.4) : rgbaP(0.38),
      isDragged ? rgbaG(0.7) : rgbaP(0.6),
      1.2
    );
    c.save();
    rRect(c, -21, 18, 42, 5, 2.5, "#f59e0b", C_WHITE, 0.9);
    poly(c, [[0, 17], [3.5, 20.5], [0, 24], [-3.5, 20.5]], isDragged ? "#fef08a" : C_CYAN, C_WHITE, 1);
    circ(c, 0, 20.5, 7, rgbaC(0.4 * (0.8 + sin3(time * 5e-3) * 0.2)));
    c.restore();
    const blinkCycle = time * 1e-3 % 3.6;
    const isBlinking = blinkCycle > 3.42;
    const blinkProgress = isBlinking ? sin3((blinkCycle - 3.42) / 0.18 * PI3) : 0;
    const eyeStroke = isDragged ? C_GOLD : "#e0f2fe";
    if (blinkProgress > 0.75) {
      c.strokeStyle = eyeStroke;
      c.lineWidth = 2.4;
      c.lineCap = ROUND;
      beginPath(c);
      c.arc(-16, 39, 4.5, PI3 * 1.15, PI3 * 1.85);
      c.moveTo(-20, 40);
      c.lineTo(-22.5, 38.5);
      c.moveTo(-12, 40);
      c.lineTo(-9.5, 38.5);
      c.stroke();
    } else {
      c.save();
      c.translate(-16, 38);
      c.scale(1, max4(0.2, 1 - blinkProgress));
      beginPath(c);
      c.ellipse(0, 0, 5.5, 7.5, 0.05, 0, TAU);
      fillStroke(c, rgbaW(0.95), strokeColor, 1);
      beginPath(c);
      c.ellipse(0, 0, 4.2, 6, 0.05, 0, TAU);
      fillStroke(c, isDragged ? "#f59e0b" : C_CYAN);
      beginPath(c);
      c.ellipse(0, 0.5, 2.5, 3.8, 0.05, 0, TAU);
      fillStroke(c, rgbaB(1));
      circ(c, -1.5, -2.5, 1.8, C_WHITE);
      circ(c, 1.8, 2.2, 1, C_WHITE);
      c.restore();
      c.strokeStyle = eyeStroke;
      c.lineWidth = 2;
      c.lineCap = ROUND;
      beginPath(c);
      c.arc(-16, 36, 5.8, PI3 * 1.15, PI3 * 1.88);
      c.moveTo(-20.5, 33.5);
      c.lineTo(-23.2, 31.5);
      c.stroke();
    }
    c.restore();
  };
  const renderPrism = (prism, isHovered, isDragged, hoverHandle, time, isSelected = false, dragMode = null, targetCtx = currentCtx) => {
    const c = targetCtx;
    const s = prism.scale || 1;
    const showControls = !prism.locked && (isSelected || isDragged || isHovered);
    c.save();
    c.translate(prism.pos.x, prism.pos.y);
    c.rotate(prism.rot);
    if (prism.shape === SH_HORN) {
      renderPonyHead(c, s, isHovered || isSelected, isDragged, time, prism.rot);
    }
    c.scale(s, s);
    const rimStroke = isDragged ? C_GOLD : isHovered || isSelected ? C_CYAN : rgbaC(0.85);
    const rimWidth = isDragged ? 2.5 : isHovered || isSelected ? 2 : 1.5;
    if (prism.shape === SH_MIRROR) {
      const w = 36, h = 6;
      rRect(c, -w - 2, -h - 2, (w + 2) * 2, (h + 2) * 2, 0, rgbaB(1));
      const grad = linGrad(c, -w, 0, w, 0, [[0, "#7dd3fc"], [0.5, C_WHITE], [1, C_CYAN]]);
      rRect(c, -w, -h, w * 2, h * 2, 0, grad, rimStroke, rimWidth);
      circ(c, 0, 0, 3, isDragged ? C_GOLD : C_CYAN);
    } else {
      const grad = linGrad(c, 0, -38, 0, 38, [
        [0, isDragged ? rgbaG(0.48) : rgbaC(0.35)],
        [1, isDragged ? rgbaG(0.24) : rgbaC(0.16)]
      ]);
      prism.shape === SH_ORB ? circ(c, 0, 0, 30, grad, rimStroke, rimWidth) : poly(c, prism.shape === SH_DOVE ? [[-30, -16], [30, -16], [62, 16], [-62, 16]] : [[0, -38], [22, 22], [-22, 22]], grad, rimStroke, rimWidth);
      c.save();
      const facetStroke = isDragged ? rgbaG(0.45) : rgbaW(0.38);
      if (prism.shape === SH_HORN) {
        for (let f = 1; f <= 3; f++) {
          const t = f / 4, y = -38 + 60 * t;
          beginPath(c);
          c.moveTo(-22 * t, y);
          c.quadraticCurveTo(0, y - 3, 22 * t, y);
          fillStroke(c, void 0, facetStroke, 1.2);
        }
      } else if (prism.shape === SH_DOVE) {
        poly(c, [[-30, -16], [0, 16], [30, -16]], void 0, facetStroke, 1.2);
      } else if (prism.shape === SH_ORB) {
        const starPulse = 3.5 + sin3(time * 5e-3) * 1.5;
        circ(c, -8, -8, 4, isDragged ? C_GOLD : C_WHITE);
        poly(c, [[0, -starPulse], [starPulse * 0.3, 0], [0, starPulse], [-starPulse * 0.3, 0]], isDragged ? C_GOLD : C_WHITE);
      }
      c.restore();
    }
    c.restore();
    c.save();
    c.translate(prism.pos.x, prism.pos.y);
    c.scale(s, s);
    if (showControls) {
      const pulse = 0.8 + sin3(time * 5e-3) * 0.2;
      const aura = radGrad(c, 0, 20, 10, 85, [
        [0, isDragged ? rgbaG(0.28 * pulse) : rgbaC(0.18 * pulse)],
        [1, "#0000"]
      ]);
      circ(c, 0, 20, 85, aura);
      const ringRadius = 78;
      const isRotActive = isDragged && dragMode === M_ROTATE || hoverHandle === H_ROT;
      c.save();
      c.setLineDash([8, 6]);
      circ(c, 0, 0, ringRadius, void 0, isRotActive ? C_GOLD : rgbaC(0.45), isRotActive ? 2.2 : 1.4);
      c.setLineDash([]);
      const topBeadR = isRotActive ? 6.5 : 5.2;
      circ(c, 0, -ringRadius, topBeadR, isRotActive ? C_GOLD : C_CYAN, C_WHITE, 1.2);
      for (const isCCW of [true, false]) {
        const bx = isCCW ? -ringRadius : ringRadius;
        const handle = isCCW ? H_CCW : H_CW;
        const isBtnHovered = hoverHandle === handle;
        const isBtnActive = isDragged && dragMode === handle;
        const isHot = isBtnHovered || isBtnActive;
        const btnR = isHot ? 15 : 13.5;
        const btnFill = isBtnActive ? rgbaG(0.35) : isBtnHovered ? rgbaC(0.32) : rgbaB(0.9);
        const btnStroke = isBtnActive ? C_GOLD : isBtnHovered ? C_WHITE : rgbaC(0.85);
        circ(c, bx, 0, btnR, btnFill, btnStroke, isBtnActive ? 2.2 : 1.5);
        if (isHot) {
          circ(c, bx, 0, btnR + 2.5, void 0, isBtnActive ? rgbaG(0.6) : rgbaC(0.5), 2.4);
        }
        const iconColor = isBtnActive ? C_GOLD : isBtnHovered ? C_WHITE : C_CYAN;
        c.save();
        c.translate(bx, 0);
        if (isCCW) c.scale(-1, 1);
        arc(c, 0, 0, 6, PI3 * 0.08, PI3 * 1.5, iconColor, 1.8, ROUND);
        poly(c, [[2.4, -6], [-2.2, -9.2], [-2.2, -2.8]], iconColor);
        c.restore();
      }
      c.restore();
      const moveY = 82;
      const isMoveActive = isDragged && dragMode === M_MOVE || hoverHandle === H_BODY;
      const badgeR = 19;
      const moveFill = isMoveActive ? rgbaB(0.96) : rgbaB(0.9);
      const moveStroke = isMoveActive ? C_GOLD : rgbaC(0.85);
      circ(c, 0, moveY, badgeR, moveFill, moveStroke, isMoveActive ? 2.4 : 1.6);
      circ(c, 0, moveY, badgeR + 3, void 0, isMoveActive ? rgbaG(0.6) : rgbaC(0.25), isMoveActive ? 3.5 : 1.8);
      const arrowColor = isMoveActive ? C_GOLD : C_CYAN;
      c.save();
      c.translate(0, moveY);
      for (let i = 0; i < 4; i++) {
        c.rotate(PI3 / 2);
        line(c, 0, 0, 0, -11.5, arrowColor, 2);
        poly(c, [[0, -13], [-3.6, -9], [3.6, -9]], arrowColor);
      }
      c.restore();
    }
    circ(c, 0, 0, 2.5, rgbaW(0.4));
    c.restore();
  };
  const renderTarget = (target, time, targetCtx = currentCtx) => {
    const c = targetCtx;
    const midWl = (target.minLambda + target.maxLambda) / 2;
    const targetRgb = target.targetRgb || wavelengthToRGB(midWl);
    const targetHex = rgbToHex(targetRgb);
    const isMatch = !!target.isColorMatching;
    const hasLight = !!target.hasLight;
    const sampledRgb = target.sampledRgb || [0, 0, 0];
    const sampledHex = rgbToHex(sampledRgb);
    c.save();
    c.translate(target.pos.x, target.pos.y);
    const r = target.radius * 0.85;
    const centerRadius = r * 0.44;
    const basePulse = sin3(time * 5e-3) * 0.08;
    const glowRad = r * (1.25 + target.charge * 0.85 + (isMatch ? 0.2 : 0) + basePulse);
    const glow = radGrad(c, 0, 0, centerRadius, glowRad, [
      [0, targetHex + (isMatch ? "cc" : "66")],
      [0.5, targetHex + (isMatch ? "55" : "22")],
      [1, "#0000"]
    ]);
    circ(c, 0, 0, glowRad, glow);
    if (target.id !== 99 && isMatch && random() < 0.35) {
      addSpark(target.pos.x, target.pos.y, targetHex, 1);
    }
    circ(c, 0, 0, r, rgbaB(0.42), rgbaW(0.18), 1.5);
    circ(c, 0, 0, r - 2, void 0, targetHex, 3.2);
    if (target.charge > 0) {
      arc(c, 0, 0, r - 2, -PI3 / 2, -PI3 / 2 + TAU * target.charge, isMatch ? C_WHITE : "#fef08a", 4, ROUND);
    }
    circ(c, 0, 0, r * 0.68, rgbaB(0.55));
    if (hasLight) {
      const [sr, sg, sb] = sampledRgb;
      const lensGrad = radGrad(c, 0, 0, 0, centerRadius, [
        [0, rgba(min4(255, sr + 50), min4(255, sg + 50), min4(255, sb + 50), 1)],
        [0.7, rgba(sr, sg, sb, 0.85)],
        [1, rgba(max4(0, sr - 30), max4(0, sg - 30), max4(0, sb - 30), 0.4)]
      ]);
      circ(c, 0, 0, centerRadius, lensGrad);
      circ(c, 0, 0, isMatch ? 3 : 1.8, isMatch ? C_WHITE : rgbaW(0.7));
    } else {
      circ(c, 0, 0, centerRadius, rgbaB(0.65));
      circ(c, 0, 0, 1.5, rgbaW(0.2));
    }
    circ(c, 0, 0, centerRadius, void 0, isMatch ? C_WHITE : hasLight ? sampledHex : "rgba(148,163,184,0.5)", isMatch ? 2.2 : 1.5);
    const ti = centerRadius - 2, to = centerRadius + 3;
    const reticleCol = isMatch ? C_WHITE : rgbaW(0.55);
    const r1 = 0.71 * (r - 2), r2 = 0.71 * (r + 6);
    for (let i = 0; i < 4; i++) {
      c.rotate(PI3 / 2);
      line(c, r1, r1, r2, r2, "rgba(100,116,139,0.45)", 2);
      line(c, 0, -ti, 0, -to, reticleCol);
    }
    c.font = "bold 10px sans-serif";
    c.textAlign = "center";
    c.fillStyle = targetHex;
    c.fillText(target.name || "", 0, r + 14);
    if (target.isSatisfied || target.charge > 0) {
      c.fillStyle = target.isSatisfied ? C_GREEN : C_WHITE;
      c.font = "bold 9px sans-serif";
      c.fillText(target.isSatisfied ? "\u2713 LOCKED" : round3(target.charge * 100) + "%", 0, r + 25);
    }
    c.restore();
  };
  const renderCardPreview = (time) => {
    const drawLeader = (c, x1, y1, y2, color) => {
      c.save();
      c.strokeStyle = color;
      c.lineWidth = 1.3;
      c.setLineDash([3, 3]);
      const dx = 158 - x1, dy = y2 - y1;
      beginPath(c);
      c.moveTo(x1, y1);
      c.bezierCurveTo(x1 + dx * 0.45, y1 + dy * 0.45, 158 - dx * 0.35, y2, 158, y2);
      c.stroke();
      circ(c, x1, y1, 2.2, color);
      circ(c, 158, y2, 2.2, color);
      c.restore();
    };
    const renderCard = (id, draw, leaders) => {
      document.querySelectorAll(id).forEach((c) => {
        const cctx = c.getContext("2d");
        if (cctx) {
          currentCtx = cctx;
          clear(160, 175);
          draw(cctx);
          leaders.forEach(([x, y, y2, col]) => drawLeader(cctx, x, y, y2, col));
        }
      });
    };
    renderCard(
      "#ch",
      (cctx) => renderPrism({ id: 99, pos: v2(66, 88), rot: 0, scale: 0.62, baseIndex: 1.52, dispersionB: 22e3, shape: SH_HORN, basePos: v2(66, 88), baseRot: 0 }, true, false, H_ROT, time, true, null, cctx),
      [[72, 40, 28, C_CYAN], [124, 88, 88, C_GOLD], [78, 139, 146, C_GREEN]]
    );
    renderCard(
      "#cs",
      (cctx) => renderTarget({ id: 99, pos: v2(66, 80), radius: 26, minLambda: 520, maxLambda: 565, charge: 0.75, isSatisfied: false, isColorMatching: true, hasLight: true, sampledRgb: [50, 240, 90], name: "Green Sensor" }, time, cctx),
      [[84, 56, 28, C_GREEN], [78, 80, 88, C_CYAN], [90, 122, 146, C_GOLD]]
    );
    currentCtx = ctx;
  };
  const renderSquareBounds = () => {
    const c = currentCtx;
    c.save();
    rRect(c, 12, 12, 976, 976, 24, void 0, rgbaC(0.06), 6);
    rRect(c, 12, 12, 976, 976, 24, void 0, rgbaW(0.09), 1.4);
    for (const px of [44, 956]) {
      for (const py of [44, 956]) {
        line(c, px - 7.5, py, px + 7.5, py, rgbaG(0.6), 1.2, ROUND);
        line(c, px, py - 7.5, px, py + 7.5, rgbaG(0.6), 1.2, ROUND);
        circ(c, px, py, 1.4, rgbaW(0.9));
      }
    }
    c.restore();
  };
  const renderDust = (segments, time = performance.now()) => {
    const c = currentCtx;
    const segCount = segments.length;
    if (dust.length === 0) return;
    for (let i = 0; i < dust.length; i++) {
      const d = dust[i];
      d.x = (d.x + d.vx + 1e3) % 1e3;
      d.y = (d.y + d.vy + 1e3) % 1e3;
      d.glintAlpha *= 0.88;
      if (segCount > 0 && time >= d.nextFlashTime) {
        for (let s = 0; s < segCount; s++) {
          const seg = segments[s];
          const minX = min4(seg.p1.x, seg.p2.x) - 12;
          const maxX = max4(seg.p1.x, seg.p2.x) + 12;
          const minY = min4(seg.p1.y, seg.p2.y) - 12;
          const maxY = max4(seg.p1.y, seg.p2.y) + 12;
          if (d.x >= minX && d.x <= maxX && d.y >= minY && d.y <= maxY && distToSegment(d, seg.p1, seg.p2) <= 12) {
            d.glintWl = seg.wavelength;
            d.glintAlpha = 1;
            d.nextFlashTime = time + 1200 + random() * 2800;
            break;
          }
        }
      }
    }
    if (!dust.some((d) => d.glintAlpha > 0.05)) return;
    c.save();
    c.globalCompositeOperation = LIGHTER;
    for (let i = 0; i < dust.length; i++) {
      const d = dust[i];
      if (d.glintAlpha <= 0.05) continue;
      const wl = max4(380, min4(750, round3(d.glintWl)));
      const alpha = d.glintAlpha;
      const flareLen = (2.2 + d.size * 1.8) * alpha;
      const color = COLOR_TABLE[wl] ? `rgba(${COLOR_TABLE[wl]},0.95)` : C_WHITE;
      line(c, d.x - flareLen, d.y, d.x + flareLen, d.y, color, 1.2);
      line(c, d.x, d.y - flareLen, d.x, d.y + flareLen, color, 1.2);
      circ(c, d.x, d.y, 0.9 * alpha, C_WHITE);
    }
    c.restore();
  };
  const renderRays = (rays, bounds) => {
    const rayCount = rays.length;
    if (rayCount === 0) return;
    if (rayCanvas.width !== currentCtx.canvas.width || rayCanvas.height !== currentCtx.canvas.height) {
      rayCanvas.width = currentCtx.canvas.width;
      rayCanvas.height = currentCtx.canvas.height;
    }
    rayCtx.setTransform(1, 0, 0, 1, 0, 0);
    rayCtx.clearRect(0, 0, rayCanvas.width, rayCanvas.height);
    const sd = bounds.scale * bounds.dpr;
    rayCtx.setTransform(sd, 0, 0, sd, bounds.offsetX * bounds.dpr, bounds.offsetY * bounds.dpr);
    rayCtx.globalCompositeOperation = LIGHTER;
    rayCtx.lineCap = ROUND;
    rayCtx.lineWidth = 2.4;
    for (let i = 0; i < rayCount; i++) {
      const r = rays[i];
      if (r.points.length >= 2) {
        const wl = max4(380, min4(750, round3(r.wavelength)));
        poly(rayCtx, r.points, void 0, `rgba(${COLOR_TABLE[wl] || "255,255,255"},0.12)`, 2.4, false);
      }
    }
    const c = currentCtx;
    c.save();
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.globalCompositeOperation = LIGHTER;
    c.drawImage(rayCanvas, 0, 0);
    c.restore();
  };
  const renderEmitter = (emitter, time) => {
    const c = currentCtx;
    c.save();
    c.translate(emitter.pos.x, emitter.pos.y);
    c.rotate(emitter.angle);
    const isFiltered = emitter.maxLambda - emitter.minLambda < 150;
    const midWl = (emitter.minLambda + emitter.maxLambda) / 2;
    const emHex = isFiltered ? wavelengthToHex(midWl) : "#f1c40f";
    const [er, eg, eb] = isFiltered ? wavelengthToRGB(midWl) : [255, 255, 255];
    const pulse = 0.8 + sin3(time * 5e-3) * 0.2;
    const glow = radGrad(c, 0, 0, 2, 28, [
      [0, rgba(er, eg, eb, 0.5 * pulse)],
      [0.5, rgba(er, eg, eb, 0.2 * pulse)],
      [1, "#0000"]
    ]);
    circ(c, 0, 0, 28, glow);
    rRect(c, -20, -11, 22, 22, 4, "#1c2237", emHex, 1.8);
    poly(c, [[2, -8], [6, -5], [6, 5], [2, 8]], isFiltered ? emHex : "#f39c12");
    c.fillStyle = isFiltered ? emHex : C_WHITE;
    c.fillRect(6, -emitter.width / 2, 2.5, emitter.width);
    c.restore();
  };
  const renderEmitters = (emitters, time) => (Array.isArray(emitters) ? emitters : [emitters]).forEach((em) => renderEmitter(em, time));
  const renderObstacle = (obs) => poly(currentCtx, obs.points, obs.isMirror ? "#3a4a68" : "#141724", obs.isMirror ? "#a5f3fc" : "#2d3748", obs.isMirror ? 2 : 1.8);
  const renderParticles = () => {
    const c = currentCtx;
    c.save();
    c.globalCompositeOperation = LIGHTER;
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.96;
      p.vy *= 0.96;
      if (++p.life >= p.maxLife) {
        particles.splice(i, 1);
      } else {
        c.globalAlpha = 1 - p.life / p.maxLife;
        circ(c, p.x, p.y, p.size, p.color);
      }
    }
    c.restore();
  };
  return {
    clear,
    renderCardPreview,
    renderSquareBounds,
    renderDust,
    renderRays,
    renderEmitters,
    renderPrism,
    renderTarget,
    renderObstacle,
    renderParticles
  };
}

// src/audio.ts
var audioCtx = null;
var masterGain = null;
var musicGain = null;
var sfxGain = null;
var filterNode = null;
var musicMuted = false;
var sfxMuted = false;
var musicPlaying = false;
var musicSchedulerTimer = null;
var nextChordTime = 0;
var currentChordIdx = 0;
var lastRotateSound = 0;
var rotateNoteIdx = 0;
var lastMoveSound = 0;
var lastChargeSound = 0;
var { sin: sin4, max: max5, min: min5, floor, abs: abs4, random: random2, pow: pow2 } = Math;
var note = (base, semi) => base * pow2(2, semi / 12);
var CHORDS = [146.8, 98, 123.5, 110].map(
  (r, i) => [[0, 7, 11, 14, 16, 19], [0, 7, 12, 16, 19, 23], [0, 7, 10, 15, 17, 19], [0, 7, 12, 14, 19, 23]][i].map((s) => note(r, s))
);
var BELL_SCALE = [0, 2, 4, 7, 9, 12, 14, 16].map((s) => note(587.3, s));
var osc = (type, freq, t, stopT, out) => {
  const o = audioCtx.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (out) o.connect(out);
  o.start(t);
  o.stop(stopT);
  return o;
};
var gain = (val, t, out) => {
  const g = audioCtx.createGain();
  g.gain.setValueAtTime(val, t);
  if (out) g.connect(out);
  return g;
};
function initAudio() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && !masterGain) {
    const t = audioCtx.currentTime;
    masterGain = gain(0.85, t, audioCtx.destination);
    filterNode = audioCtx.createBiquadFilter();
    filterNode.type = "lowpass";
    filterNode.frequency.setValueAtTime(650, t);
    filterNode.Q.setValueAtTime(2.5, t);
    musicGain = gain(musicMuted ? 0 : 0.38, t, masterGain);
    filterNode.connect(musicGain);
    sfxGain = gain(sfxMuted ? 0 : 0.7, t, masterGain);
  }
  if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
  if (!musicPlaying) startAmbientMusic();
}
var setGain = (g, val) => {
  if (g && audioCtx) {
    g.gain.cancelScheduledValues(audioCtx.currentTime);
    g.gain.setTargetAtTime(val, audioCtx.currentTime, 0.05);
  }
};
function toggleMusic() {
  musicMuted = !musicMuted;
  setGain(musicGain, musicMuted ? 0 : 0.38);
  return musicMuted;
}
function toggleSfx() {
  sfxMuted = !sfxMuted;
  setGain(sfxGain, sfxMuted ? 0 : 0.7);
  return sfxMuted;
}
var S_SINE = "sine";
var S_TRI = "triangle";
function playChordCluster(frequencies, startTime, durationSec) {
  if (!audioCtx || !filterNode) return;
  const t = max5(audioCtx.currentTime, startTime);
  const fade = min5(3.5, durationSec * 0.4);
  filterNode.frequency.cancelScheduledValues(t);
  filterNode.frequency.setTargetAtTime(420 + random2() * 400, t, 2.2);
  frequencies.forEach((freq, i) => {
    const ng = gain(1e-4, t, filterNode);
    const detune = (i % 2 === 0 ? 1 : -1) * (3 + i * 1.5);
    const vol = 0.07 / frequencies.length * (i === 0 ? 1.4 : 1);
    ng.gain.linearRampToValueAtTime(vol, t + fade);
    ng.gain.setValueAtTime(vol, t + durationSec - fade);
    ng.gain.linearRampToValueAtTime(1e-4, t + durationSec);
    osc(i === 0 ? S_SINE : S_TRI, freq, t, t + durationSec + 0.15, ng);
    osc(S_SINE, freq * pow2(2, detune / 1200), t, t + durationSec + 0.15, ng);
  });
}
function scheduleMusic() {
  if (!musicPlaying || !audioCtx) return;
  const dur = 9;
  const now = audioCtx.currentTime;
  if (nextChordTime < now) nextChordTime = now;
  while (nextChordTime < now + 15) {
    playChordCluster(CHORDS[currentChordIdx], nextChordTime, dur + 2.5);
    currentChordIdx = (currentChordIdx + 1) % CHORDS.length;
    nextChordTime += dur;
  }
}
function startAmbientMusic() {
  if (musicPlaying) return;
  musicPlaying = true;
  nextChordTime = audioCtx ? audioCtx.currentTime : 0;
  scheduleMusic();
  if (musicSchedulerTimer !== null) clearInterval(musicSchedulerTimer);
  musicSchedulerTimer = window.setInterval(scheduleMusic, 2e3);
}
function playTone(f, dur = 0.15, gVal = 0.04, type = S_SINE, rampF, delay = 0, outNode) {
  if (sfxMuted || !audioCtx || !sfxGain) return;
  try {
    const t = audioCtx.currentTime + delay;
    const g = gain(gVal, t, outNode || sfxGain);
    g.gain.exponentialRampToValueAtTime(4e-4, t + dur);
    const o = osc(type, f, t, t + dur + 0.02, g);
    if (rampF) o.frequency.exponentialRampToValueAtTime(rampF, t + dur * 0.9);
  } catch {
  }
}
function playPrismRotate(rotSpeed = 1) {
  const now = performance.now();
  if (now - lastRotateSound < 70) return;
  lastRotateSound = now;
  rotateNoteIdx = (rotateNoteIdx + max5(1, floor(abs4(rotSpeed) * 2))) % BELL_SCALE.length;
  const f = BELL_SCALE[rotateNoteIdx];
  for (const m of [1, 2.76]) playTone(f * m, 0.16, 0.024);
}
var playPrismMove = (_speed = 1) => {
  const now = performance.now();
  if (now - lastMoveSound < 65) return;
  lastMoveSound = now;
  const base = 260 + sin4(now * 5e-3) * 60;
  playTone(base, 0.18, 0.06, S_TRI, base * 1.2);
  playTone(base * 1.5, 0.18, 0.06, S_SINE, base * 1.8);
};
var playSensorPulse = (progress) => {
  const now = performance.now();
  if (now - lastChargeSound < 110) return;
  lastChargeSound = now;
  const f = 440 + progress * 440;
  playTone(f, 0.14, 0.04 + progress * 0.03, S_SINE, f * 1.05);
  playTone(f / 2, 0.14, 0.03, S_TRI);
};
var playVictory = () => {
  [0, 4, 7, 11, 12, 16].forEach((s, idx) => {
    const f = note(587.3, s);
    for (const m of [1, 2]) playTone(f * m, 0.65, 0.08, S_SINE, void 0, idx * 0.09);
  });
};
var playClick = () => {
  playTone(1046.5, 0.05, 0.04, S_SINE, 523.25);
};

// src/input.ts
var { hypot: hypot3, min: min6, max: max6, atan2, abs: abs5, PI: PI4 } = Math;
var H_BODY2 = "body";
var H_ROT2 = "rot";
var H_CCW2 = "step-ccw";
var H_CW2 = "step-cw";
var M_MOVE2 = "move";
var M_ROTATE2 = "rotate";
var C_POINTER = "pointer";
var C_DEFAULT = "default";
function createInput(canvas, onStateChange) {
  const V0 = v2(0, 0);
  let mousePos = V0;
  let selectedPrismIndex = null;
  let dragState = {
    prismIndex: null,
    mode: null,
    dragOffset: V0,
    lastAngle: 0
  };
  let hoverPrismIndex = null;
  let hoverHandle = null;
  let repeatTimer = null;
  let repeatDelayTimer = null;
  let getPrisms = () => [];
  const getCanvasPos = (e) => {
    const r = canvas.getBoundingClientRect();
    const s = min6(r.width, r.height) || 1e3;
    return v2(
      (e.clientX - r.left - (r.width - s) / 2) * (1e3 / s),
      (e.clientY - r.top - (r.height - s) / 2) * (1e3 / s)
    );
  };
  const stopStepAutoRepeat = () => {
    if (repeatDelayTimer !== null) {
      clearTimeout(repeatDelayTimer);
      repeatDelayTimer = null;
    }
    if (repeatTimer !== null) {
      clearInterval(repeatTimer);
      repeatTimer = null;
    }
  };
  const startStepAutoRepeat = (deltaRad, prism) => {
    stopStepAutoRepeat();
    repeatDelayTimer = window.setTimeout(() => {
      repeatTimer = window.setInterval(() => {
        if (prism && !prism.locked) {
          prism.rot += deltaRad;
          if (prism.baseRot !== void 0) prism.baseRot = prism.rot;
          playPrismRotate(0.25);
          onStateChange?.();
        }
      }, 70);
    }, 280);
  };
  const hitTest = (pos, prisms) => {
    if (selectedPrismIndex !== null && prisms[selectedPrismIndex]) {
      const p = prisms[selectedPrismIndex];
      if (!p.locked) {
        const s = p.scale || 1, px = p.pos.x, py = p.pos.y;
        if (hypot3(pos.x - (px - 78 * s), pos.y - py) <= 18 * s) return { idx: selectedPrismIndex, handle: H_CCW2 };
        if (hypot3(pos.x - (px + 78 * s), pos.y - py) <= 18 * s) return { idx: selectedPrismIndex, handle: H_CW2 };
        const dCenter = hypot3(pos.x - px, pos.y - py);
        if (hypot3(pos.x - px, pos.y - (py + 82 * s)) <= 34 * s || dCenter <= 40 * s) {
          return { idx: selectedPrismIndex, handle: H_BODY2 };
        }
        if (dCenter >= 45 * s && dCenter <= 110 * s) return { idx: selectedPrismIndex, handle: H_ROT2 };
      }
    }
    for (let i = prisms.length - 1; i >= 0; i--) {
      const p = prisms[i];
      if (p.locked || i === selectedPrismIndex) continue;
      if (hypot3(pos.x - p.pos.x, pos.y - p.pos.y) <= 75 * (p.scale || 1)) return { idx: i, handle: H_BODY2 };
    }
    return null;
  };
  const updateHover = (prisms) => {
    const hit = hitTest(mousePos, prisms);
    hoverPrismIndex = hit ? hit.idx : null;
    hoverHandle = hit ? hit.handle : null;
    canvas.style.cursor = !hit ? C_DEFAULT : hit.handle === H_BODY2 ? M_MOVE2 : hit.handle === H_ROT2 ? "grab" : C_POINTER;
  };
  const handlePointerDown = (pos, isRightClick) => {
    initAudio();
    mousePos = pos;
    const prisms = getPrisms();
    const hit = hitTest(pos, prisms);
    if (hit) {
      selectedPrismIndex = hit.idx;
      const p = prisms[hit.idx];
      const mode = isRightClick || hit.handle === H_ROT2 ? M_ROTATE2 : hit.handle === H_BODY2 ? M_MOVE2 : hit.handle;
      if (mode === H_CCW2 || mode === H_CW2) {
        const delta = (mode === H_CCW2 ? -0.5 : 0.5) * (PI4 / 180);
        p.rot += delta;
        if (p.baseRot !== void 0) p.baseRot = p.rot;
        playPrismRotate(0.5);
        startStepAutoRepeat(delta, p);
      }
      dragState = {
        prismIndex: hit.idx,
        mode,
        dragOffset: mode === M_MOVE2 ? v2(p.pos.x - pos.x, p.pos.y - pos.y) : V0,
        lastAngle: mode === M_ROTATE2 ? atan2(pos.y - p.pos.y, pos.x - p.pos.x) : 0
      };
      canvas.style.cursor = mode === M_ROTATE2 ? "grabbing" : mode === M_MOVE2 ? M_MOVE2 : C_POINTER;
    } else {
      if (!prisms.some((p) => hypot3(pos.x - p.pos.x, pos.y - p.pos.y) <= 115 * (p.scale || 1))) selectedPrismIndex = null;
    }
    updateHover(prisms);
    onStateChange?.();
  };
  const handlePointerMove = (pos) => {
    mousePos = pos;
    const prisms = getPrisms();
    if (dragState.prismIndex !== null) {
      const p = prisms[dragState.prismIndex];
      if (p && !p.locked) {
        if (dragState.mode === M_MOVE2) {
          p.pos.x = max6(60, min6(940, pos.x + dragState.dragOffset.x));
          p.pos.y = max6(60, min6(940, pos.y + dragState.dragOffset.y));
          if (p.basePos) {
            p.basePos.x = p.pos.x;
            p.basePos.y = p.pos.y;
          }
          playPrismMove(0.2);
        } else if (dragState.mode === M_ROTATE2) {
          let d = (atan2(pos.y - p.pos.y, pos.x - p.pos.x) - dragState.lastAngle + 3 * PI4) % (2 * PI4) - PI4;
          p.rot += d;
          dragState.lastAngle += d;
          if (p.baseRot !== void 0) p.baseRot = p.rot;
          playPrismRotate(abs5(d) * 8);
        }
        onStateChange?.();
      }
    } else {
      updateHover(prisms);
    }
  };
  const handlePointerUp = () => {
    stopStepAutoRepeat();
    if (dragState.prismIndex !== null) {
      dragState = { prismIndex: null, mode: null, dragOffset: V0, lastAngle: 0 };
      canvas.style.cursor = C_DEFAULT;
      updateHover(getPrisms());
      onStateChange?.();
    }
  };
  const on = (t, ev, fn, opts) => t.addEventListener(ev, fn, opts);
  on(canvas, "mousedown", (e) => handlePointerDown(getCanvasPos(e), e.button === 2));
  on(window, "mousemove", (e) => handlePointerMove(getCanvasPos(e)));
  on(window, "mouseup", handlePointerUp);
  on(canvas, "contextmenu", (e) => e.preventDefault());
  const onTouch = (e, isMove) => {
    if (e.touches[0]) (isMove ? handlePointerMove : handlePointerDown)(getCanvasPos(e.touches[0]));
  };
  on(canvas, "touchstart", (e) => {
    e.preventDefault();
    onTouch(e);
  }, { passive: false });
  on(window, "touchmove", (e) => onTouch(e, true), { passive: false });
  on(window, "touchend", handlePointerUp);
  on(window, "touchcancel", handlePointerUp);
  return {
    getSelected: () => selectedPrismIndex,
    setSelected: (v) => {
      selectedPrismIndex = v;
    },
    getDragState: () => dragState,
    getHoverIndex: () => hoverPrismIndex,
    getHoverHandle: () => hoverHandle,
    setGetPrisms: (fn) => {
      getPrisms = fn;
    },
    updateHover
  };
}

// src/game.ts
var { sin: sin5, min: min7, max: max7, round: round4, PI: PI5 } = Math;
var STORAGE_KEY = "sh";
var getCleared = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
};
var markCleared = (idx) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([.../* @__PURE__ */ new Set([...getCleared(), idx])]));
  } catch {
  }
};
var $ = (id) => document.getElementById(id);
var updateViewport = () => {
  const m = $("m");
  if (m && window.screen) {
    m.content = screen.width >= 700 ? "width=device-width,initial-scale=1" : "width=700";
  }
};
function initGame() {
  updateViewport();
  const canvas = $("c");
  const ctx = canvas.getContext("2d");
  const renderer = createRenderer(ctx);
  let isTitleScreen = true;
  let currentLevelIdx = 0;
  let level;
  let prisms = [];
  let targets = [];
  let isLevelComplete = false;
  let winDelay = 0;
  const headerChildren = document.querySelector("header").children;
  const elLevelSelect = headerChildren[1];
  const btnMenu = headerChildren[2];
  const btnReset = headerChildren[3];
  const btnHelp = headerChildren[4];
  const btnMusic = headerChildren[5];
  const btnSfx = headerChildren[6];
  const footerChildren = document.querySelector("footer").children;
  const elLevelTitle = footerChildren[0];
  const elLevelHint = footerChildren[1];
  const elTitleScreen = $("ts");
  const btnPlay = elTitleScreen.querySelector("button");
  const elHelpModal = $("hm");
  const btnHelpClose = elHelpModal.querySelector("button");
  const elWinModal = $("wm");
  const winBoxChildren = elWinModal.firstElementChild.children;
  const elWinTitle = winBoxChildren[0];
  const elWinDesc = winBoxChildren[1];
  const elNextBtn = winBoxChildren[2];
  let cachedBounds = {
    scale: 1,
    offsetX: 0,
    offsetY: 0,
    dpr: 1
  };
  const input = createInput(canvas);
  input.setGetPrisms(() => prisms);
  const resizeCanvas = () => {
    const dpr = min7(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const targetW = round4(rect.width * dpr);
    const targetH = round4(rect.height * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    const side = min7(rect.width, rect.height) || 1e3;
    const offsetX = (rect.width - side) / 2;
    const offsetY = (rect.height - side) / 2;
    const scale = side / 1e3;
    cachedBounds = { scale, offsetX, offsetY, dpr };
  };
  const populateLevelSelect = () => {
    const cleared = new Set(getCleared());
    elLevelSelect.innerHTML = LEVELS.map(
      (lvl, idx) => `<option value="${idx}" style="color:${cleared.has(idx) ? "#4ade80" : "#cbd5e1"}">${cleared.has(idx) ? "\u2713" : "\u25CB"} ${lvl.title}</option>`
    ).join("");
    elLevelSelect.value = `${currentLevelIdx}`;
  };
  const clonePrisms = (list) => list.map((p) => ({ ...p, pos: { ...p.pos }, basePos: p.basePos ? { ...p.basePos } : void 0 }));
  const setHidden = (el, hide = true) => el.classList.toggle("h", hide);
  const showTitleScreen = () => {
    isTitleScreen = true;
    document.body.classList.add("t");
    prisms = clonePrisms(TITLE_SCENE.prisms);
    targets = [];
    isLevelComplete = false;
    winDelay = 0;
    input.setSelected(0);
    setHidden(elTitleScreen, false);
    setHidden(elWinModal);
    setHidden(elHelpModal);
    elLevelTitle.textContent = "\u2728 Cosmic Sandbox";
    elLevelHint.textContent = "Where photons collide and unicorns test optics. Drag and twist freely!";
    populateLevelSelect();
  };
  const loadLevel = (idx) => {
    isTitleScreen = false;
    document.body.classList.remove("t");
    setHidden(elTitleScreen);
    setHidden(elHelpModal);
    currentLevelIdx = max7(0, min7(LEVELS.length - 1, idx));
    level = LEVELS[currentLevelIdx];
    prisms = clonePrisms(level.prisms);
    targets = level.targets.map((t) => ({ ...t, pos: { ...t.pos } }));
    const firstMovable = prisms.findIndex((p) => !p.locked);
    input.setSelected(firstMovable !== -1 ? firstMovable : null);
    isLevelComplete = false;
    winDelay = 0;
    setHidden(elWinModal);
    elLevelTitle.textContent = level.title;
    elLevelHint.textContent = level.hint;
    populateLevelSelect();
  };
  const on = (t, ev, fn, opts) => t.addEventListener(ev, fn, opts);
  const setupUI = () => {
    populateLevelSelect();
    const triggerAudio = () => initAudio();
    on(window, "pointerdown", triggerAudio, { once: true });
    on(window, "keydown", triggerAudio, { once: true });
    const bindClick = (btn, action) => {
      on(btn, "click", () => {
        initAudio();
        playClick();
        action();
      });
    };
    on(elLevelSelect, "change", () => {
      initAudio();
      playClick();
      loadLevel(parseInt(elLevelSelect.value, 10));
    });
    bindClick(btnReset, () => isTitleScreen ? showTitleScreen() : loadLevel(currentLevelIdx));
    bindClick(btnMenu, () => showTitleScreen());
    bindClick(btnPlay, () => loadLevel(currentLevelIdx));
    const toggleBtn = (btn, fn, iconOn, label) => {
      bindClick(btn, () => {
        btn.innerHTML = `${fn() ? "\u{1F507}" : iconOn}<b> ${label}</b>`;
      });
    };
    toggleBtn(btnMusic, toggleMusic, "\u{1F3B5}", "Music");
    toggleBtn(btnSfx, toggleSfx, "\u{1F50A}", "SFX");
    bindClick(btnHelp, () => {
      $("htc").innerHTML = $("ts").querySelector(".tc").innerHTML;
      setHidden(elHelpModal, false);
    });
    bindClick(btnHelpClose, () => setHidden(elHelpModal));
    bindClick(elNextBtn, () => {
      setHidden(elWinModal);
      loadLevel((currentLevelIdx + 1) % LEVELS.length);
    });
  };
  setupUI();
  showTitleScreen();
  const onResize = () => {
    updateViewport();
    resizeCanvas();
  };
  onResize();
  on(window, "resize", onResize);
  on(window, "orientationchange", onResize);
  const update = (time) => {
    if (isTitleScreen) {
      for (let i = 0; i < prisms.length; i++) {
        const prism = prisms[i];
        if (input.getDragState().prismIndex !== i) {
          const phase = prism.swayPhase ?? i * PI5;
          const baseRot = prism.baseRot ?? prism.rot;
          const baseY = prism.basePos ? prism.basePos.y : prism.pos.y;
          prism.rot = baseRot + sin5(time * 18e-4 + phase) * 0.05;
          prism.pos.y = baseY + sin5(time * 22e-4 + phase) * 3.5;
        }
      }
    }
  };
  const render = (dt, time) => {
    const bounds = cachedBounds;
    const dpr = bounds.dpr;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    renderer.clear();
    ctx.save();
    ctx.translate(bounds.offsetX * dpr, bounds.offsetY * dpr);
    ctx.scale(bounds.scale * dpr, bounds.scale * dpr);
    renderer.renderSquareBounds();
    const hoverIdx = input.getHoverIndex();
    const hoverHandle = input.getHoverHandle();
    const dragState = input.getDragState();
    const selIdx = input.getSelected();
    const drawPrisms = () => {
      for (let i = 0; i < prisms.length; i++) {
        renderer.renderPrism(
          prisms[i],
          hoverIdx === i,
          dragState.prismIndex === i,
          hoverIdx === i ? hoverHandle : null,
          time,
          selIdx === i,
          dragState.prismIndex === i ? dragState.mode : null
        );
      }
    };
    const curEmitters = isTitleScreen ? TITLE_SCENE.emitters : level.emitter;
    const curObstacles = isTitleScreen ? [] : level.obstacles;
    curObstacles.forEach(renderer.renderObstacle);
    renderer.renderEmitters(curEmitters, time);
    drawPrisms();
    const traceResult = traceScene(curEmitters, prisms, curObstacles, targets);
    renderer.renderRays(traceResult.rays, bounds);
    renderer.renderDust(traceResult.segments, time);
    if (isTitleScreen || !elHelpModal.classList.contains("h")) {
      renderer.renderCardPreview(time);
    }
    if (isTitleScreen) {
      renderer.renderParticles();
      ctx.restore();
      return;
    }
    let allSatisfied = true;
    for (const target of targets) {
      const hitStats = traceResult.targetHits.get(target.id);
      const isMatch = target.isColorMatching = !!hitStats?.isMatch;
      const hasLight = target.hasLight = !!hitStats?.hasLight;
      target.sampledRgb = hitStats?.sampledRgb || [0, 0, 0];
      target.charge = isMatch ? min7(1, target.charge + dt * 1.5) : max7(0, target.charge - dt * (hasLight ? 1.2 : 0.7));
      if (!(target.isSatisfied = isMatch && target.charge >= 0.95)) allSatisfied = false;
      if (isMatch) playSensorPulse(target.charge);
    }
    targets.forEach((t) => renderer.renderTarget(t, time));
    if (allSatisfied && !isLevelComplete) {
      winDelay += dt;
      if (winDelay > 0.4) {
        isLevelComplete = true;
        markCleared(currentLevelIdx);
        populateLevelSelect();
        playVictory();
        const isLast = currentLevelIdx === LEVELS.length - 1;
        elWinTitle.textContent = isLast ? "\u2728 MASTER OF PHOTONS! \u2728" : "\u2728 LEVEL COMPLETE! \u2728";
        elWinDesc.textContent = isLast ? "You synthesized every wavelength in the cosmos!" : "All spectral sensors charged. Photons tamed... for now.";
        elNextBtn.textContent = isLast ? "Play Again \u21BA" : "Next Experiment \u2794";
        setHidden(elWinModal, false);
      }
    } else if (!allSatisfied) {
      winDelay = 0;
    }
    renderer.renderParticles();
    ctx.restore();
  };
  let lastTime = performance.now();
  const loop = (time) => {
    const dt = min7((time - lastTime) / 1e3, 0.1);
    lastTime = time;
    update(time);
    render(dt, time);
    requestAnimationFrame(loop);
  };
  loop(lastTime);
}
initGame();
self.Wavedash?.init();
export {
  initGame
};
