// Dreams exterior integration for the Claude interior build.
// Keeps Claude's existing trees, Three Sisters backdrop, lighting, and UI intact.
export function addDreamsExterior(THREE, scene) {
  const mat = (color, roughness = 0.9, metalness = 0) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness });
  const basalt = mat(0x292d30, 0.96);
  const basaltLight = mat(0x414649, 0.94);
  const basaltCap = mat(0x505456, 0.9);
  const gravel = mat(0x282b2d, 1);
  const cedar = mat(0x795037, 0.82);
  const cedarLight = mat(0x9a6745, 0.8);
  const cedarDark = mat(0x4b3428, 0.88);
  const concrete = mat(0x999b96, 0.92);
  const metal = mat(0x20262a, 0.48, 0.72);
  const led = new THREE.MeshStandardMaterial({
    color: 0xffc783, emissive: 0xff9d4a, emissiveIntensity: 1.35,
    roughness: 0.38
  });
  const bulbMat = new THREE.MeshStandardMaterial({
    color: 0xffd9a3, emissive: 0xffaa5c, emissiveIntensity: 1.8
  });
  const water = new THREE.MeshPhysicalMaterial({
    color: 0x355a62, roughness: 0.17, metalness: 0.12,
    transparent: true, opacity: 0.92, clearcoat: 0.8
  });

  const seeded = (() => {
    let seed = 73921;
    return () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  })();

  const box = (w, h, d, material, x, y, z, parent = scene) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };
  const cylinder = (rt, rb, h, segments, material, x, y, z, parent = scene) => {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, segments), material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };
  const plane = (w, d, material, x, y, z, parent = scene) => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d), material);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, y, z);
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  // DRIVEWAY — individual basalt pavers are aligned with the east-side garage.
  const driveway = new THREE.Group();
  driveway.name = 'Basalt paver driveway';
  scene.add(driveway);
  const paverMaterials = [
    0x34383a, 0x3a3e40, 0x303436, 0x424648, 0x383c3e
  ].map(c => mat(c, 0.96));
  const paverW = 3.0, paverD = 2.72, gap = 0.12;
  const left = 4.55, front = 8.05, cols = 3, rows = 13;
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = left + col * (paverW + gap) + paverW / 2;
      const z = front + row * (paverD + gap) + paverD / 2;
      const p = box(paverW, 0.14, paverD, paverMaterials[(row * 2 + col) % paverMaterials.length], x, 0.0, z, driveway);
      p.rotation.y = (seeded() - 0.5) * 0.012;
    }
    const zJoint = front + row * (paverD + gap) - gap / 2;
    if (row > 0) {
      for (let col = 0; col < cols; col++) {
        const x = left + col * (paverW + gap) + paverW / 2;
        box(paverW - 0.12, 0.018, 0.035, led, x, 0.083, zJoint, driveway);
      }
    }
  }
  for (let row = 0; row < rows; row++) {
    const z = front + row * (paverD + gap) + paverD / 2;
    for (let col = 0; col < cols - 1; col++) {
      const x = left + (col + 1) * paverW + col * gap + gap / 2;
      box(0.028, 0.018, paverD - 0.08, led, x, 0.083, z, driveway);
    }
  }
  // Dark volcanic gravel border and scattered small lava chips.
  plane(11.6, 37.5, gravel, 9.25, -0.055, 25.8, driveway);
  for (let i = 0; i < 95; i++) {
    const x = 3.9 + seeded() * 10.8;
    const z = 8.5 + seeded() * 37;
    const chip = new THREE.Mesh(new THREE.IcosahedronGeometry(0.08 + seeded() * 0.12, 0), basaltLight);
    chip.position.set(x, 0.035, z);
    chip.scale.set(1.4, 0.45, 0.9);
    chip.rotation.set(seeded(), seeded() * Math.PI, seeded());
    driveway.add(chip);
  }

  // FLOATING FRONT WALK — dark gravel bed with generous concrete pads.
  plane(4.9, 18.2, gravel, 2.55, -0.045, 17.8);
  for (let i = 0; i < 8; i++) {
    const z = 9.0 + i * 1.9;
    const pad = box(1.95, 0.18, 1.42, concrete, 2.55 + (i % 2 ? 0.08 : -0.08), 0.13, z);
    pad.rotation.y = (seeded() - 0.5) * 0.035;
    box(1.72, 0.018, 0.025, led, pad.position.x, 0.225, z - 0.68);
  }
  for (let i = 0; i < 46; i++) {
    const chip = new THREE.Mesh(new THREE.IcosahedronGeometry(0.07 + seeded() * 0.09, 0), basaltLight);
    chip.position.set(0.15 + seeded() * 4.8, 0.025, 9 + seeded() * 17);
    chip.scale.set(1.2, 0.4, 0.9);
    driveway.add(chip);
  }

  // REAR UPPER DECK — visible wraparound-style cedar platform and glass rail.
  const rearDeck = new THREE.Group();
  rearDeck.name = 'Rear upper cedar deck';
  scene.add(rearDeck);
  box(17.2, 0.24, 4.25, cedarDark, 0, 4.05, -9.75, rearDeck);
  for (let i = 0; i < 25; i++) {
    box(0.055, 0.035, 4.0, cedarLight, -8.2 + i * 0.68, 4.19, -9.75, rearDeck);
  }
  box(17.0, 0.1, 0.12, metal, 0, 4.75, -11.82, rearDeck);
  box(0.12, 0.75, 4.0, metal, -8.42, 4.58, -9.75, rearDeck);
  box(0.12, 0.75, 4.0, metal, 8.42, 4.58, -9.75, rearDeck);
  box(17.0, 0.72, 0.055, new THREE.MeshPhysicalMaterial({
    color: 0xa8c4c6, transparent: true, opacity: 0.23, roughness: 0.12
  }), 0, 4.55, -11.82, rearDeck);
  for (let x = -7.7; x <= 7.7; x += 2.2) {
    box(0.045, 0.76, 0.06, metal, x, 4.55, -11.82, rearDeck);
  }

  // CEDAR HOT TUB — on the upper deck, with slatted shell and water surface.
  const tub = new THREE.Group();
  tub.name = 'Cedar hot tub';
  tub.position.set(5.25, 4.2, -9.7);
  scene.add(tub);
  cylinder(1.42, 1.48, 0.88, 32, cedarDark, 0, 0.48, 0, tub);
  for (let i = 0; i < 28; i++) {
    const a = i / 28 * Math.PI * 2;
    const slat = box(0.18, 0.78, 0.075, cedarLight,
      Math.cos(a) * 1.39, 0.5, Math.sin(a) * 1.39, tub);
    slat.rotation.y = -a;
  }
  cylinder(1.47, 1.47, 0.13, 32, cedar, 0, 0.94, 0, tub);
  const waterTop = new THREE.Mesh(new THREE.CircleGeometry(1.31, 40), water);
  waterTop.rotation.x = -Math.PI / 2;
  waterTop.position.y = 1.015;
  tub.add(waterTop);
  cylinder(1.29, 1.29, 0.045, 32, metal, 0, 1.04, 0, tub);
  const tubLight = new THREE.PointLight(0xffb978, 0.65, 4);
  tubLight.position.set(-1.8, 0.5, 0.8);
  tub.add(tubLight);

  // SUNKEN-STYLE CIRCULAR BASALT FIRE LOUNGE behind the lower-level walkout.
  const lounge = new THREE.Group();
  lounge.name = 'Sunken basalt fire lounge';
  lounge.position.set(0, 0, -26);
  scene.add(lounge);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(7.15, 64), basalt);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0.015;
  floor.receiveShadow = true;
  lounge.add(floor);
  const retaining = new THREE.Mesh(
    new THREE.CylinderGeometry(7.55, 7.78, 0.82, 64, 1, true),
    basaltCap
  );
  retaining.position.y = 0.28;
  retaining.castShadow = true;
  retaining.receiveShadow = true;
  lounge.add(retaining);
  // Capstone ring, interrupted by a broad trail-side entry.
  for (let i = 0; i < 52; i++) {
    const a = i / 52 * Math.PI * 2;
    if (a > Math.PI * 1.38 && a < Math.PI * 1.62) continue;
    const cap = box(0.78, 0.18, 0.52, basaltLight,
      Math.cos(a) * 7.52, 0.76, Math.sin(a) * 7.52, lounge);
    cap.rotation.y = -a;
  }
  // Broad entry steps descend toward the fire.
  for (let i = 0; i < 3; i++) {
    box(2.65, 0.16, 0.72, i === 0 ? concrete : basaltLight,
      0, 0.24 - i * 0.07, -7.45 - i * 0.52, lounge);
  }
  cylinder(1.42, 1.58, 0.5, 16, metal, 0, 0.32, 0, lounge);
  cylinder(1.16, 1.28, 0.14, 16, basaltLight, 0, 0.62, 0, lounge);
  const ember = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.58, 1),
    new THREE.MeshStandardMaterial({ color: 0xe47c45, emissive: 0xa93e19, emissiveIntensity: 0.9 })
  );
  ember.position.set(0, 0.83, 0);
  lounge.add(ember);
  const fireLight = new THREE.PointLight(0xff9455, 2.1, 10);
  fireLight.position.set(0, 1.25, 0);
  lounge.add(fireLight);

  // Curved cedar bench sections face the low fire bowl.
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * 0.12 + i * (Math.PI * 1.76 / 7);
    const x = Math.cos(a) * 5.05;
    const z = Math.sin(a) * 5.05;
    const seat = box(2.25, 0.22, 0.78, cedar, x, 0.62, z, lounge);
    seat.rotation.y = -a;
    const back = box(2.25, 0.68, 0.13, cedarDark,
      x, 1.03, z - Math.sin(a) * 0.34, lounge);
    back.rotation.y = -a;
    const cap = box(2.08, 0.07, 0.64, cedarLight, x, 0.75, z, lounge);
    cap.rotation.y = -a;
  }

  // Warm cedar posts and overhead string lights.
  const postPoints = [[-6.1, -6.1], [6.1, -6.1], [6.1, 6.1], [-6.1, 6.1]];
  const lightPoints = [];
  for (const [x, z] of postPoints) {
    cylinder(0.11, 0.14, 4.8, 8, cedarDark, x, 2.4, z, lounge);
    lightPoints.push(new THREE.Vector3(x, 4.78, z));
  }
  const cableMat = mat(0x25282a, 0.65, 0.4);
  for (let edge = 0; edge < 4; edge++) {
    const a = lightPoints[edge], b = lightPoints[(edge + 1) % 4];
    const curve = new THREE.QuadraticBezierCurve3(
      a, new THREE.Vector3((a.x + b.x) / 2, 4.0, (a.z + b.z) / 2), b
    );
    lounge.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 18, 0.022, 5, false), cableMat));
    for (let j = 1; j <= 4; j++) {
      const p = curve.getPoint(j / 5);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), bulbMat);
      bulb.position.copy(p);
      lounge.add(bulb);
      if (j === 2) {
        const glow = new THREE.PointLight(0xffbb79, 0.28, 3.8);
        glow.position.copy(p);
        lounge.add(glow);
      }
    }
  }

  // WINDING VOLCANO TRAIL — gravel ribbon through the existing Ponderosa grove.
  const trailPoints = [
    new THREE.Vector3(5.0, 0.025, -32.0),
    new THREE.Vector3(11.0, 0.025, -40.0),
    new THREE.Vector3(9.0, 0.025, -49.0),
    new THREE.Vector3(1.0, 0.025, -58.0),
    new THREE.Vector3(-9.0, 0.025, -68.0),
    new THREE.Vector3(-16.0, 0.025, -78.0),
    new THREE.Vector3(-13.0, 0.025, -88.0),
    new THREE.Vector3(-19.0, 0.025, -99.0),
    new THREE.Vector3(-26.0, 0.025, -108.0)
  ];
  const trailCurve = new THREE.CatmullRomCurve3(trailPoints);
  const vertices = [], indices = [], uvs = [];
  const samples = 190;
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const p = trailCurve.getPoint(t);
    const tangent = trailCurve.getTangent(t).normalize();
    const side = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
    const width = 1.55 + Math.sin(t * Math.PI * 8) * 0.06;
    const l = p.clone().addScaledVector(side, width);
    const r = p.clone().addScaledVector(side, -width);
    vertices.push(l.x, l.y, l.z, r.x, r.y, r.z);
    uvs.push(0, t * 18, 1, t * 18);
    if (i < samples) {
      const k = i * 2;
      indices.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    }
  }
  const trailGeo = new THREE.BufferGeometry();
  trailGeo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  trailGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  trailGeo.setIndex(indices);
  trailGeo.computeVertexNormals();
  const trail = new THREE.Mesh(
    trailGeo,
    new THREE.MeshStandardMaterial({ color: 0x514d43, roughness: 1, side: THREE.DoubleSide })
  );
  trail.receiveShadow = true;
  scene.add(trail);

  // Scattered basalt fragments and larger mossy rocks mark the trail's bends.
  const rockMat = basaltLight;
  const mossMat = mat(0x59634a, 1);
  for (let i = 0; i < 120; i++) {
    const t = seeded();
    const p = trailCurve.getPoint(t);
    const tangent = trailCurve.getTangent(t);
    const side = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
    const sign = seeded() > 0.5 ? 1 : -1;
    const pos = p.addScaledVector(side, sign * (1.7 + seeded() * 1.45));
    const chip = new THREE.Mesh(new THREE.IcosahedronGeometry(0.12 + seeded() * 0.18, 0), i % 3 ? rockMat : basalt);
    chip.position.set(pos.x, 0.045, pos.z);
    chip.scale.set(1.35, 0.48, 0.92);
    chip.rotation.set(seeded(), seeded() * Math.PI, seeded());
    scene.add(chip);
  }
  for (const [x, z, s] of [
    [16, -43, 1.1], [4, -51, 0.8], [-14, -62, 1.15],
    [-22, -78, 1.05], [-5, -91, 0.95], [-34, -94, 1.2],
    [-13, -105, 0.9], [-35, -111, 1.15]
  ]) {
    const rock = new THREE.Mesh(new THREE.IcosahedronGeometry(1.2, 1), rockMat);
    rock.position.set(x, 0.62 * s, z);
    rock.scale.set(1.5 * s, 0.88 * s, 1.18 * s);
    rock.rotation.set(seeded() * 0.3, seeded() * Math.PI, seeded() * 0.2);
    rock.castShadow = true;
    rock.receiveShadow = true;
    scene.add(rock);
    const moss = new THREE.Mesh(new THREE.IcosahedronGeometry(0.58, 1), mossMat);
    moss.position.set(x - 0.14 * s, 1.05 * s, z + 0.1 * s);
    moss.scale.set(1.4 * s, 0.32 * s, 0.9 * s);
    moss.rotation.y = seeded() * Math.PI;
    scene.add(moss);
  }

  // Dark-metal solar bollards alternate sides along the path.
  for (let i = 0; i < 17; i++) {
    const t = 0.045 + i * 0.055;
    const p = trailCurve.getPoint(t);
    const tangent = trailCurve.getTangent(t);
    const side = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
    const sign = i % 2 ? 1 : -1;
    const pos = p.addScaledVector(side, sign * 2.05);
    cylinder(0.075, 0.095, 0.72, 8, metal, pos.x, 0.36, pos.z);
    cylinder(0.15, 0.15, 0.09, 8, metal, pos.x, 0.75, pos.z);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), bulbMat);
    cap.position.set(pos.x, 0.82, pos.z);
    scene.add(cap);
    // Only every fourth bollard casts a real light; all bollard caps stay emissive.
    if (i % 4 === 0) {
      const glow = new THREE.PointLight(0xffb66f, 0.32, 4.8);
      glow.position.set(pos.x, 0.92, pos.z);
      scene.add(glow);
    }
  }

  // SUMMIT OVERLOOK — a small cedar platform with two chairs facing the peaks.
  const overlook = new THREE.Group();
  overlook.name = 'Summit Overlook';
  overlook.position.set(-26, 0, -109);
  scene.add(overlook);
  box(13.5, 0.32, 8.2, cedarDark, 0, 0.18, 0, overlook);
  for (let i = 0; i < 18; i++) {
    box(0.055, 0.03, 7.85, cedarLight, -6.25 + i * 0.735, 0.36, 0, overlook);
  }
  // Side and rear railings; the north-facing edge stays open to the mountain view.
  for (const x of [-6.25, 6.25]) {
    box(0.14, 1.05, 7.65, cedar, x, 0.92, 0, overlook);
    box(0.18, 0.12, 7.8, cedarLight, x, 1.48, 0, overlook);
  }
  box(12.6, 1.05, 0.14, cedar, 0, 0.92, 3.82, overlook);
  box(12.7, 0.12, 0.18, cedarLight, 0, 1.48, 3.82, overlook);

  function chair(x) {
    const g = new THREE.Group();
    g.position.set(x, 0.38, 0.15);
    overlook.add(g);
    box(1.18, 0.14, 1.02, cedar, 0, 0.48, 0, g);
    box(1.18, 1.25, 0.13, cedar, 0, 1.27, 0.48, g).rotation.x = 0.16;
    box(1.18, 0.12, 0.18, cedarLight, 0, 0.82, -0.35, g);
    for (const lx of [-0.48, 0.48]) {
      box(0.11, 0.56, 0.11, cedarDark, lx, 0.25, -0.48, g);
      box(0.11, 0.56, 0.11, cedarDark, lx, 0.25, 0.58, g);
    }
  }
  chair(-2.45);
  chair(2.45);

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
  box(3.8, 0.16, 0.22, cedarDark, -5.0, 1.05, 2.65, overlook);

  // A small dark lava-tube arch beside the platform, built around a real opening.
  const arch = new THREE.Group();
  arch.name = 'Lava tube arch';
  arch.position.set(-7.5, 0, -111);
  scene.add(arch);
  const archTop = new THREE.Mesh(
    new THREE.TorusGeometry(3.15, 0.68, 9, 18, Math.PI),
    basalt
  );
  archTop.position.y = 2.35;
  archTop.castShadow = true;
  archTop.receiveShadow = true;
  arch.add(archTop);
  for (const side of [-1, 1]) {
    const support = new THREE.Mesh(new THREE.IcosahedronGeometry(1.0, 1), basaltLight);
    support.position.set(side * 3.0, 0.9, 0);
    support.scale.set(1.2, 1.1, 1.25);
    support.castShadow = true;
    support.receiveShadow = true;
    arch.add(support);
  }
  const overlookGlow = new THREE.PointLight(0xffc58b, 0.55, 12);
  overlookGlow.position.set(-26, 2.2, -109);
  scene.add(overlookGlow);


  // FRONT-OF-DRIVE MAILBOX — dark metal housing on a warm cedar post.
  const mailbox = new THREE.Group();
  mailbox.name = 'Talon property mailbox';
  mailbox.position.set(15.5, 0, 12.3);
  scene.add(mailbox);
  const postMat = mat(0x49372b, 0.86);
  const mailboxMetal = mat(0x20262b, 0.38, 0.72);
  const flagMat = mat(0x9f4138, 0.48, 0.35);
  box(0.16, 1.62, 0.16, postMat, 0, 0.81, 0, mailbox);
  box(0.7, 0.12, 0.72, cedarDark, 0, 0.17, 0, mailbox);
  box(1.02, 0.56, 0.66, mailboxMetal, 0, 1.78, 0, mailbox);
  box(1.04, 0.08, 0.68, metal, 0, 2.08, 0, mailbox);
  box(0.94, 0.06, 0.6, basaltLight, 0, 1.47, 0, mailbox);
  // Front-facing inset and small property number plate.
  box(0.78, 0.28, 0.025, cedarDark, 0, 1.77, 0.345, mailbox);
  const plateCanvas = document.createElement('canvas');
  plateCanvas.width = 256;
  plateCanvas.height = 96;
  const plateCtx = plateCanvas.getContext('2d');
  plateCtx.fillStyle = '#252a2d';
  plateCtx.fillRect(0, 0, 256, 96);
  plateCtx.fillStyle = '#e8dfd2';
  plateCtx.textAlign = 'center';
  plateCtx.font = '700 54px Georgia, serif';
  plateCtx.fillText('001', 128, 66);
  const plateTexture = new THREE.CanvasTexture(plateCanvas);
  plateTexture.colorSpace = THREE.SRGBColorSpace;
  const plate = new THREE.Mesh(
    new THREE.PlaneGeometry(0.72, 0.27),
    new THREE.MeshBasicMaterial({ map: plateTexture, toneMapped: false })
  );
  plate.position.set(0, 1.77, 0.362);
  mailbox.add(plate);
  // Raised side flag, visible from the front approach.
  const flagRod = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.72, 8), metal);
  flagRod.rotation.z = Math.PI / 2;
  flagRod.position.set(-0.52, 1.88, 0.02);
  mailbox.add(flagRod);
  box(0.34, 0.14, 0.04, flagMat, -0.72, 2.19, 0.03, mailbox);
  // Warm low marker light makes the post legible at night.
  const mailboxLight = new THREE.PointLight(0xffbd82, 0.38, 3.5);
  mailboxLight.position.set(0.75, 1.3, 0.2);
  mailbox.add(mailboxLight);

  return { ember, fireLight };
}
