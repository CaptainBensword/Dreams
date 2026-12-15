// Dreams exterior expansion — separate from the interior systems.
// Coordinates follow the current house: front is +Z, backyard is -Z.
export function addExteriorLandscaping(THREE, scene) {
  const mat = (color, roughness = 0.9, metalness = 0) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness });
  const basalt = mat(0x292d30, 0.96);
  const basaltLight = mat(0x414447, 0.94);
  const basaltEdge = mat(0x555653, 0.92);
  const gravel = mat(0x373a3b, 1);
  const cedar = mat(0x795037, 0.82);
  const cedarLight = mat(0x9a6745, 0.8);
  const cedarDark = mat(0x4b3428, 0.88);
  const concrete = mat(0x999b96, 0.92);
  const metal = mat(0x20262a, 0.48, 0.72);
  const pineBark = mat(0x59402e, 1);
  const pineDeep = mat(0x263b30, 1);
  const pineMid = mat(0x354d3b, 1);
  const moss = mat(0x59634a, 1);
  const snow = mat(0xe2e7e7, 0.92);
  const water = new THREE.MeshPhysicalMaterial({
    color: 0x355a62, roughness: 0.17, metalness: 0.12,
    transparent: true, opacity: 0.92, clearcoat: 0.8
  });
  const led = new THREE.MeshStandardMaterial({
    color: 0xffc783, emissive: 0xff9d4a, emissiveIntensity: 1.8,
    roughness: 0.35
  });
  const bollardGlow = new THREE.MeshStandardMaterial({
    color: 0xffd9a3, emissive: 0xffaa5c, emissiveIntensity: 2.1
  });
  const makeBox = (w, h, d, material, x, y, z, parent = scene) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };
  const makeCylinder = (rt, rb, h, segments, material, x, y, z, parent = scene) => {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, segments), material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };
  const makePlane = (w, d, material, x, y, z, parent = scene) => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d), material);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, y, z);
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };
  const seeded = (() => {
    let seed = 41729;
    return () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  })();

  // FRONT APPROACH — individual basalt slabs with warm, recessed light joints.
  const paverGroup = new THREE.Group();
  paverGroup.name = 'Dreams basalt driveway';
  scene.add(paverGroup);
  const paverPalette = [0x34383a, 0x3a3e40, 0x303436, 0x424648].map(c => mat(c, 0.96));
  const drivewayStart = 2.8;
  const rowCount = 12;
  const colCount = 4;
  const paverW = 3.48;
  const paverD = 2.72;
  const gap = 0.12;
  for (let row = 0; row < rowCount; row++) {
    for (let col = 0; col < colCount; col++) {
      const x = -7.2 + col * (paverW + gap) + paverW / 2;
      const z = drivewayStart + row * (paverD + gap) + paverD / 2;
      const block = makeBox(paverW, 0.13, paverD, paverPalette[(row * 3 + col) % paverPalette.length], x, 0.045, z, paverGroup);
      block.rotation.y = (seeded() - 0.5) * 0.012;
    }
    // Cross-joint LED: warm and low, not a glowing runway.
    for (let col = 0; col < colCount; col++) {
      const x = -7.2 + col * (paverW + gap) + paverW / 2;
      makeBox(paverW - 0.12, 0.018, 0.035, led, x, 0.12, drivewayStart + row * (paverD + gap) - gap / 2, paverGroup);
    }
  }
  for (let row = 0; row < rowCount; row++) {
    const z = drivewayStart + row * (paverD + gap) + paverD / 2;
    for (let col = 0; col < colCount - 1; col++) {
      const x = -7.2 + (col + 1) * paverW + col * gap + gap / 2;
      makeBox(0.028, 0.018, paverD - 0.08, led, x, 0.12, z, paverGroup);
    }
  }
  const gravelEntry = mat(0x282b2d, 1);
  makePlane(5.2, 13.5, gravelEntry, -1.8, 0.028, 14.1);
  // A fine scatter of volcanic chips softens the edge of the stepping route.
  for (let i = 0; i < 105; i++) {
    const x = -4.25 + seeded() * 4.9;
    const z = 8 + seeded() * 12.2;
    const chip = new THREE.Mesh(new THREE.IcosahedronGeometry(0.09 + seeded() * 0.14, 0), basaltLight);
    chip.position.set(x, 0.08, z);
    chip.scale.set(1.4, 0.48, 0.9);
    chip.rotation.set(seeded(), seeded() * Math.PI, seeded());
    paverGroup.add(chip);
  }
  for (let i = 0; i < 7; i++) {
    const z = 9.1 + i * 1.85;
    const pad = makeBox(1.9, 0.18, 1.42, concrete, -1.8, 0.16, z, paverGroup);
    pad.rotation.y = (seeded() - 0.5) * 0.035;
    makeBox(1.68, 0.025, 0.025, led, -1.8, 0.255, z - 0.68, paverGroup);
  }

  // UPPER DECK HOT TUB — cedar slats, dark rim, and a calm water surface.
  const tub = new THREE.Group();
  tub.name = 'Cedar hot tub';
  tub.position.set(5.5, 4.2, 8.65);
  scene.add(tub);
  makeCylinder(1.42, 1.48, 0.92, 32, cedarDark, 0, 0.52, 0, tub);
  for (let i = 0; i < 28; i++) {
    const a = i / 28 * Math.PI * 2;
    const slat = makeBox(0.18, 0.83, 0.075, cedarLight,
      Math.cos(a) * 1.39, 0.55, Math.sin(a) * 1.39, tub);
    slat.rotation.y = -a;
  }
  makeCylinder(1.47, 1.47, 0.13, 32, cedar, 0, 1.02, 0, tub);
  const waterTop = new THREE.Mesh(new THREE.CircleGeometry(1.31, 40), water);
  waterTop.rotation.x = -Math.PI / 2;
  waterTop.position.y = 1.095;
  tub.add(waterTop);
  makeCylinder(1.29, 1.29, 0.045, 32, metal, 0, 1.12, 0, tub);
  // Small warm step light on the deck beside the tub.
  const tubLight = new THREE.PointLight(0xffb978, 0.8, 4);
  tubLight.position.set(-1.85, 0.5, 0.9);
  tub.add(tubLight);

  // BACKYARD — circular basalt lounge, subtly recessed with a clear entry.
  const lounge = new THREE.Group();
  lounge.name = 'Sunken basalt firepit lounge';
  lounge.position.set(0, 0, -27);
  scene.add(lounge);
  const floorDisc = new THREE.Mesh(new THREE.CircleGeometry(7.05, 64), basalt);
  floorDisc.rotation.x = -Math.PI / 2;
  floorDisc.position.y = 0.025;
  floorDisc.receiveShadow = true;
  lounge.add(floorDisc);
  const ring = new THREE.Mesh(
    new THREE.CylinderGeometry(7.55, 7.72, 0.68, 64, 1, true),
    basaltEdge
  );
  ring.position.y = 0.19;
  ring.castShadow = true;
  ring.receiveShadow = true;
  lounge.add(ring);
  // Individual capstones make the retaining wall read as laid basalt.
  for (let i = 0; i < 52; i++) {
    const a = i / 52 * Math.PI * 2;
    if (a > Math.PI * 0.35 && a < Math.PI * 0.65) continue; // open path-facing entrance
    const cap = makeBox(0.78, 0.18, 0.54, basaltLight,
      Math.cos(a) * 7.52, 0.57, Math.sin(a) * 7.52, lounge);
    cap.rotation.y = -a;
  }
  // A short, broad approach step at the trail-facing end.
  for (let i = 0; i < 3; i++) {
    makeBox(2.5, 0.18, 0.65, i === 0 ? concrete : basaltLight,
      0, 0.1 + i * 0.14, -7.5 - i * 0.55, lounge);
  }
  // Central fire basin with a low ember bed.
  makeCylinder(1.42, 1.58, 0.5, 16, metal, 0, 0.32, 0, lounge);
  makeCylinder(1.16, 1.28, 0.14, 16, basaltLight, 0, 0.62, 0, lounge);
  const emberBed = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.58, 1),
    new THREE.MeshStandardMaterial({ color: 0xe47c45, emissive: 0xa93e19, emissiveIntensity: 0.85 })
  );
  emberBed.position.set(0, 0.83, 0);
  lounge.add(emberBed);
  const fireGlow = new THREE.PointLight(0xff9455, 2.4, 10);
  fireGlow.position.set(0, 1.25, 0);
  lounge.add(fireGlow);
  // Cedar bench sections follow the circular edge, leaving the entry open.
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * 0.12 + i * (Math.PI * 1.76 / 7);
    const x = Math.cos(a) * 5.15;
    const z = Math.sin(a) * 5.15;
    const bench = makeBox(2.45, 0.24, 0.82, cedar, x, 0.68, z, lounge);
    bench.rotation.y = -a;
    const back = makeBox(2.45, 0.72, 0.14, cedarDark, x, 1.08, z - Math.sin(a) * 0.38, lounge);
    back.rotation.y = -a;
    makeBox(2.2, 0.08, 0.67, cedarLight, x, 0.84, z, lounge).rotation.y = -a;
  }
  // Four cedar posts and gently sagging string-light runs.
  const postPoints = [
    [-6.1, 0, -6.1], [6.1, 0, -6.1], [6.1, 0, 6.1], [-6.1, 0, 6.1]
  ];
  const lightPoints = [];
  for (const [x, , z] of postPoints) {
    makeCylinder(0.11, 0.14, 5.2, 8, cedarDark, x, 2.6, z, lounge);
    const cap = makeCylinder(0.17, 0.17, 0.08, 8, metal, x, 5.22, z, lounge);
    cap.rotation.y = 0.2;
    lightPoints.push(new THREE.Vector3(x, 5.1, z));
  }
  const cableMat = new THREE.MeshStandardMaterial({ color: 0x25282a, roughness: 0.65, metalness: 0.4 });
  for (let edge = 0; edge < 4; edge++) {
    const a = lightPoints[edge], b = lightPoints[(edge + 1) % 4];
    const curve = new THREE.QuadraticBezierCurve3(
      a, new THREE.Vector3((a.x + b.x) / 2, 4.15, (a.z + b.z) / 2), b
    );
    lounge.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 18, 0.025, 5, false), cableMat));
    for (let j = 1; j <= 4; j++) {
      const p = curve.getPoint(j / 5);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 8), led);
      bulb.position.copy(p);
      lounge.add(bulb);
      if (j === 2 || j === 4) {
        const glow = new THREE.PointLight(0xffbb79, 0.38, 4);
        glow.position.copy(p);
        lounge.add(glow);
      }
    }
  }

  // WINDING TRAIL — flat ribbon mesh follows a smooth curve behind the house.
  const trailPoints = [
    new THREE.Vector3(4.2, 0.035, -35.1),
    new THREE.Vector3(10.0, 0.035, -42.0),
    new THREE.Vector3(8.2, 0.035, -51.0),
    new THREE.Vector3(1.4, 0.035, -59.0),
    new THREE.Vector3(-6.4, 0.035, -68.0),
    new THREE.Vector3(-5.0, 0.035, -77.0),
    new THREE.Vector3(2.6, 0.035, -85.0),
    new THREE.Vector3(9.5, 0.035, -94.0)
  ];
  const trailCurve = new THREE.CatmullRomCurve3(trailPoints);
  const trailVertices = [], trailIndices = [], trailUvs = [];
  const trailSamples = 180;
  for (let i = 0; i <= trailSamples; i++) {
    const t = i / trailSamples;
    const p = trailCurve.getPoint(t);
    const tangent = trailCurve.getTangent(t).normalize();
    const side = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
    const width = 1.55 + Math.sin(t * Math.PI * 9) * 0.08;
    const left = p.clone().addScaledVector(side, width);
    const right = p.clone().addScaledVector(side, -width);
    trailVertices.push(left.x, left.y, left.z, right.x, right.y, right.z);
    trailUvs.push(0, t * 18, 1, t * 18);
    if (i < trailSamples) {
      const k = i * 2;
      trailIndices.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    }
  }
  const trailGeo = new THREE.BufferGeometry();
  trailGeo.setAttribute('position', new THREE.Float32BufferAttribute(trailVertices, 3));
  trailGeo.setAttribute('uv', new THREE.Float32BufferAttribute(trailUvs, 2));
  trailGeo.setIndex(trailIndices);
  trailGeo.computeVertexNormals();
  const trailMat = new THREE.MeshStandardMaterial({ color: 0x514d43, roughness: 1, side: THREE.DoubleSide });
  const trailMesh = new THREE.Mesh(trailGeo, trailMat);
  trailMesh.receiveShadow = true;
  scene.add(trailMesh);

  // Trail-edge gravel fragments, varied in scale and tone.
  for (let i = 0; i < 230; i++) {
    const t = seeded();
    const p = trailCurve.getPoint(t);
    const tangent = trailCurve.getTangent(t);
    const side = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
    const offset = (seeded() > 0.5 ? 1 : -1) * (1.45 + seeded() * 1.25);
    const chip = new THREE.Mesh(new THREE.IcosahedronGeometry(0.13 + seeded() * 0.25, 0), i % 4 ? basaltLight : basalt);
    chip.position.copy(p).addScaledVector(side, offset);
    chip.position.y = 0.11 + seeded() * 0.04;
    chip.scale.set(1.25, 0.5, 0.85);
    chip.rotation.set(seeded(), seeded() * 3, seeded());
    scene.add(chip);
  }

  // Ponderosa pine silhouettes and mossed volcanic boulders.
  function addPonderosa(x, z, scale = 1) {
    const tree = new THREE.Group();
    tree.position.set(x, 0, z);
    tree.scale.setScalar(scale);
    scene.add(tree);
    const height = 5.3 + seeded() * 1.5;
    makeCylinder(0.24, 0.36, height, 7, pineBark, 0, height / 2, 0, tree);
    // Open, irregular tiers give the trees a ponderosa profile rather than a dense hedge.
    const tiers = [
      { y: height * 0.56, r: 2.35, h: 3.1 },
      { y: height * 0.77, r: 1.9, h: 2.9 },
      { y: height * 0.96, r: 1.35, h: 2.45 }
    ];
    tiers.forEach((tier, index) => {
      const foliage = new THREE.Mesh(
        new THREE.ConeGeometry(tier.r, tier.h, 7, 1),
        index === 1 ? pineDeep : pineMid
      );
      foliage.position.set((seeded() - 0.5) * 0.25, tier.y, (seeded() - 0.5) * 0.25);
      foliage.rotation.y = seeded() * Math.PI;
      foliage.castShadow = true;
      tree.add(foliage);
    });
    return tree;
  }
  function addBoulder(x, z, scale = 1) {
    const rock = new THREE.Mesh(new THREE.IcosahedronGeometry(1.25, 1), basaltLight);
    rock.position.set(x, 0.65 * scale, z);
    rock.scale.set(1.45 * scale, 0.9 * scale, 1.2 * scale);
    rock.rotation.set(seeded() * 0.3, seeded() * Math.PI, seeded() * 0.2);
    rock.castShadow = true;
    rock.receiveShadow = true;
    scene.add(rock);
    const mossPatch = new THREE.Mesh(new THREE.IcosahedronGeometry(0.62, 1), moss);
    mossPatch.position.set(x - 0.16 * scale, 1.17 * scale, z + 0.1 * scale);
    mossPatch.scale.set(1.35 * scale, 0.34 * scale, 0.92 * scale);
    mossPatch.rotation.y = seeded() * Math.PI;
    scene.add(mossPatch);
  }
  // Trees flank the bends without blocking the route or the overlook sightline.
  for (let i = 0; i < 19; i++) {
    const t = 0.08 + i / 19 * 0.83;
    const p = trailCurve.getPoint(t);
    const tangent = trailCurve.getTangent(t);
    const side = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
    for (const sign of [-1, 1]) {
      const offset = 6.0 + seeded() * 3.4;
      const pos = p.clone().addScaledVector(side, offset * sign);
      if (pos.z < -91 && Math.abs(pos.x - 9.5) < 6.5) continue;
      addPonderosa(pos.x, pos.z, 0.82 + seeded() * 0.46);
    }
  }
  // A small property-edge grove and scattered lava rock make the flat site feel situated.
  for (const [x, z, s] of [
    [-25, -20, 1.15], [24, -22, 1.2], [-27, -42, 1.1], [28, -48, 1.25],
    [-25, -67, 1.1], [27, -70, 1.25], [-19, -91, 1.1], [33, -103, 1.15],
    [-31, -105, 1.25], [19, -115, 0.9]
  ]) addPonderosa(x, z, s);
  for (const [x, z, s] of [
    [15, -40, 1.1], [4, -47, 0.8], [-12, -57, 1.2], [-12, -73, 1.1],
    [12, -79, 1.05], [20, -88, 1.3], [-13, -94, 0.9], [30, -98, 1.5],
    [-23, -32, 1.2], [19, -28, 0.95]
  ]) addBoulder(x, z, s);

  // LOW DARK-METAL SOLAR BOLLARDS, alternating sides of the path.
  for (let i = 0; i < 17; i++) {
    const t = 0.045 + i * 0.055;
    const p = trailCurve.getPoint(t);
    const tangent = trailCurve.getTangent(t);
    const side = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
    const sign = i % 2 ? 1 : -1;
    const pos = p.clone().addScaledVector(side, 2.05 * sign);
    makeCylinder(0.075, 0.095, 0.72, 8, metal, pos.x, 0.37, pos.z);
    makeCylinder(0.15, 0.15, 0.09, 8, metal, pos.x, 0.76, pos.z);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.105, 10, 8), bollardGlow);
    cap.position.set(pos.x, 0.83, pos.z);
    scene.add(cap);
    const glow = new THREE.PointLight(0xffb66f, 0.38, 5.3);
    glow.position.set(pos.x, 0.93, pos.z);
    scene.add(glow);
  }

  // SUMMIT OVERLOOK — cedar platform, two chairs, and an open view north.
  const overlook = new THREE.Group();
  overlook.name = 'Summit Overlook';
  overlook.position.set(9.5, 0, -100.5);
  scene.add(overlook);
  makeBox(13.5, 0.32, 8.2, cedarDark, 0, 0.18, 0, overlook);
  for (let i = 0; i < 18; i++) {
    makeBox(0.055, 0.03, 7.85, cedarLight, -6.25 + i * 0.735, 0.36, 0, overlook);
  }
  // Low railings at the sides and rear; the north-facing edge stays open.
  for (const x of [-6.25, 6.25]) {
    makeBox(0.14, 1.05, 7.65, cedar, x, 0.92, 0, overlook);
    makeBox(0.18, 0.12, 7.8, cedarLight, x, 1.48, 0, overlook);
  }
  makeBox(12.6, 1.05, 0.14, cedar, 0, 0.92, 3.82, overlook);
  makeBox(12.7, 0.12, 0.18, cedarLight, 0, 1.48, 3.82, overlook);
  // Two simple cedar-and-canvas chairs facing the volcanoes (toward -Z).
  function addChair(x, z) {
    const chair = new THREE.Group();
    chair.position.set(x, 0.38, z);
    overlook.add(chair);
    makeBox(1.18, 0.14, 1.02, cedar, 0, 0.48, 0.18, chair);
    makeBox(1.18, 0.12, 0.18, cedarLight, 0, 0.82, -0.35, chair);
    const back = makeBox(1.18, 1.25, 0.13, cedar, 0, 1.27, -0.48, chair);
    back.rotation.x = -0.16;
    for (const lx of [-0.48, 0.48]) {
      makeBox(0.11, 0.56, 0.11, cedarDark, lx, 0.25, 0.2, chair);
      makeBox(0.11, 0.56, 0.11, cedarDark, lx, 0.25, -0.52, chair);
    }
  }
  addChair(-2.5, 0.35);
  addChair(2.5, 0.35);

  // Carved-look signboard, using a canvas texture so the words remain crisp.
  const signCanvas = document.createElement('canvas');
  signCanvas.width = 512;
  signCanvas.height = 192;
  const ctx = signCanvas.getContext('2d');
  ctx.fillStyle = '#30251e';
  ctx.fillRect(0, 0, 512, 192);
  ctx.strokeStyle = '#b58a60';
  ctx.lineWidth = 5;
  ctx.strokeRect(12, 12, 488, 168);
  ctx.fillStyle = '#e9d8c3';
  ctx.textAlign = 'center';
  ctx.font = '700 34px Georgia, serif';
  ctx.fillText('SUMMIT OVERLOOK', 256, 82);
  ctx.font = '20px Georgia, serif';
  ctx.fillStyle = '#c6a987';
  ctx.fillText('THREE SISTERS VIEW', 256, 124);
  const signTexture = new THREE.CanvasTexture(signCanvas);
  signTexture.colorSpace = THREE.SRGBColorSpace;
  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(3.4, 1.28),
    new THREE.MeshStandardMaterial({ map: signTexture, roughness: 0.85 })
  );
  sign.position.set(-5.0, 1.75, 2.6);
  sign.rotation.y = 0.25;
  overlook.add(sign);
  makeBox(3.8, 0.16, 0.22, cedarDark, -5.0, 1.05, 2.65, overlook);

  // Small dark lava-tube arch nearby, built from broken basalt chunks around a void.
  const arch = new THREE.Group();
  arch.position.set(25.5, 0, -99.0);
  scene.add(arch);
  const archCurve = new THREE.TorusGeometry(3.25, 0.9, 8, 15, Math.PI);
  const archMesh = new THREE.Mesh(archCurve, basalt);
  archMesh.position.y = 2.95;
  archMesh.castShadow = true;
  archMesh.receiveShadow = true;
  arch.add(archMesh);
  for (let i = 0; i < 9; i++) {
    const a = Math.PI + i / 8 * Math.PI;
    const rock = new THREE.Mesh(new THREE.IcosahedronGeometry(0.92, 1), i % 2 ? basalt : basaltLight);
    rock.position.set(Math.cos(a) * 3.15, 1.0 + Math.sin(a) * 2.7, (seeded() - 0.5) * 0.8);
    rock.scale.set(1.2, 1.05, 1.15);
    rock.castShadow = true;
    arch.add(rock);
  }
  for (const [x, z, s] of [[-3.5, 0.5, 1.1], [3.6, 0.3, 1.25]]) addBoulder(25.5 + x, -99 + z, s);

  // THREE SISTERS-INSPIRED CASCADES — distant low-poly volcanic silhouettes.
  function addVolcano(x, z, radius, height, shade, summitShade) {
    const mountain = new THREE.Group();
    mountain.position.set(x, 0, z);
    scene.add(mountain);
    const body = new THREE.Mesh(
      new THREE.ConeGeometry(radius, height, 9, 1),
      mat(shade, 1)
    );
    body.position.y = height / 2 - 0.4;
    body.castShadow = true;
    mountain.add(body);
    const capHeight = height * 0.28;
    const capRadius = radius * 0.31;
    const cap = new THREE.Mesh(
      new THREE.ConeGeometry(capRadius, capHeight, 8, 1),
      mat(summitShade, 0.98)
    );
    cap.position.y = height - capHeight * 0.47 - 0.15;
    cap.castShadow = true;
    mountain.add(cap);
    return mountain;
  }
  addVolcano(-31, -157, 29, 48, 0x777d7d, 0xdde1df);
  addVolcano(1, -164, 34, 59, 0x697274, 0xe8ebea);
  addVolcano(36, -158, 30, 51, 0x7c8180, 0xdfe4e2);
  // A few darker foothill ridges keep the horizon from looking like floating cones.
  for (const [x, z, w, h, d] of [
    [-49, -150, 28, 15, 15], [-14, -146, 27, 12, 13],
    [21, -148, 25, 14, 14], [53, -151, 24, 13, 15]
  ]) {
    const ridge = makeBox(w, h, d, mat(0x626b6b, 1), x, h / 2 - 0.8, z);
    ridge.rotation.y = (seeded() - 0.5) * 0.18;
  }

  // Simple ambient reflections and understated path lighting.
  const overlookGlow = new THREE.PointLight(0xffc58b, 0.65, 13);
  overlookGlow.position.set(9.5, 2.2, -100.5);
  scene.add(overlookGlow);

  function mountWaypoint({ camera, controls, menu }) {
    const hud = document.getElementById('hud');
    const topbar = document.getElementById('topbar');
    const actions = document.querySelector('#menu .menu-actions');
    const toast = document.getElementById('toast');
    const style = document.createElement('style');
    style.textContent = `
      #dreamsOverlookTeleport {
        pointer-events:auto; border:1px solid #ffffff2b; background:#111b;
        color:#e8e0d6; padding:9px 12px; cursor:pointer;
        font:600 10px/1.2 Inter,ui-sans-serif,system-ui,sans-serif;
        letter-spacing:.12em; text-transform:uppercase;
        transition:background .18s,border-color .18s;
      }
      #dreamsOverlookTeleport:hover { background:#c94b4229; border-color:#cf675d; }
      #dreamsOverlookTeleport:focus-visible { outline:2px solid #cf675d; outline-offset:3px; }
    `;
    document.head.appendChild(style);

    const button = document.createElement('button');
    button.id = 'dreamsOverlookTeleport';
    button.type = 'button';
    button.textContent = 'VOLCANO OVERLOOK';
    button.title = 'Teleport to the Summit Overlook (V)';
    topbar.appendChild(button);

    const menuButton = document.createElement('button');
    menuButton.type = 'button';
    menuButton.textContent = 'Teleport to Volcano Trail Overlook';
    actions.appendChild(menuButton);

    function teleport(lockAfter = false) {
      camera.position.set(9.5, 1.72, -97.4);
      camera.lookAt(9.5, 2.1, -145);
      camera.updateMatrixWorld(true);
      if (toast) {
        toast.textContent = 'SUMMIT OVERLOOK  /  THREE SISTERS VIEW';
        toast.style.display = 'block';
        window.clearTimeout(teleport.toastTimer);
        teleport.toastTimer = window.setTimeout(() => { toast.style.display = 'none'; }, 2600);
      }
      if (menu) menu.style.display = 'none';
      if (lockAfter && controls && !controls.isLocked) controls.lock();
    }
    button.addEventListener('click', () => teleport(false));
    menuButton.addEventListener('click', () => teleport(true));
    window.addEventListener('keydown', event => {
      if (event.code === 'KeyV' && !event.repeat && hud && hud.style.display === 'block') {
        teleport(false);
      }
    });
  }

  return { mountWaypoint };
}
