import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function GuaibaOrlaThree({ scrollProgress = 0 }) {
  const containerRef = useRef(null);
  const scrollRef = useRef(scrollProgress);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. CENA LIMPA E TRANSPARENTE (SEM CAIXA DE FOG RECORTADA)
    const scene = new THREE.Scene();

    const width = container.clientWidth || 900;
    const height = container.clientHeight || 440;

    const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 150);
    camera.position.set(17, 13.5, 23);
    camera.lookAt(0, 1.4, 0.4);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'low-power',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    // 2. ILUMINAÇÃO QUENTE DE ENTARDECER
    const hemiLight = new THREE.HemisphereLight(0xfff0db, 0x36526b, 1.15);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xffb469, 2.4);
    sunLight.position.set(-16, 11, -12);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 50;
    const shadowBound = 14;
    sunLight.shadow.camera.left = -shadowBound;
    sunLight.shadow.camera.right = shadowBound;
    sunLight.shadow.camera.top = shadowBound;
    sunLight.shadow.camera.bottom = -shadowBound;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    // Luz de preenchimento suave pelo lado da Orla para os detalhes nunca ficarem pretos
    const fillLight = new THREE.DirectionalLight(0xf7d5b5, 0.65);
    fillLight.position.set(14, 10, 16);
    scene.add(fillLight);

    // 3. SOL DO GUAÍBA COM HALO ATMOSFÉRICO (SEM CORTE DE HORIZONTE)
    const sunGroup = new THREE.Group();
    const sunCore = new THREE.Mesh(
      new THREE.SphereGeometry(1.65, 28, 28),
      new THREE.MeshBasicMaterial({ color: 0xfff5dc })
    );
    const sunHaloInner = new THREE.Mesh(
      new THREE.SphereGeometry(2.5, 24, 24),
      new THREE.MeshBasicMaterial({ color: 0xffc478, transparent: true, opacity: 0.34, depthWrite: false })
    );
    const sunHaloOuter = new THREE.Mesh(
      new THREE.SphereGeometry(3.8, 24, 24),
      new THREE.MeshBasicMaterial({ color: 0xf28b5e, transparent: true, opacity: 0.14, depthWrite: false })
    );
    sunGroup.add(sunCore, sunHaloInner, sunHaloOuter);
    sunGroup.position.set(-13.5, 7.6, -11.5);
    scene.add(sunGroup);

    // 4. DIORAMA FLUTUANTE DA ORLA + FATIA DO GUAÍBA
    const diorama = new THREE.Group();
    scene.add(diorama);

    // Base de terra/rocha da maquete
    const earthCutout = new THREE.Mesh(
      new THREE.BoxGeometry(19.6, 0.65, 16.4),
      new THREE.MeshStandardMaterial({ color: 0x4f4640, roughness: 0.92 })
    );
    earthCutout.position.set(0, -0.45, 0);
    earthCutout.receiveShadow = true;
    diorama.add(earthCutout);

    // Fatia de água do Guaíba com ondulação animada
    const waterGeo = new THREE.PlaneGeometry(19.5, 16.3, 44, 36);
    waterGeo.rotateX(-Math.PI / 2);
    const waterPosAttr = waterGeo.attributes.position;
    const waterBaseY = new Float32Array(waterPosAttr.count);
    for (let i = 0; i < waterPosAttr.count; i++) {
      waterBaseY[i] = waterPosAttr.getY(i);
    }

    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x2b5876,
      roughness: 0.22,
      metalness: 0.45,
      flatShading: true,
    });
    const waterMesh = new THREE.Mesh(waterGeo, waterMat);
    waterMesh.position.set(0, -0.05, 0);
    waterMesh.receiveShadow = true;
    diorama.add(waterMesh);

    // Pontos de reflexo dourado na água
    const sparklesGroup = new THREE.Group();
    const sparkleMat = new THREE.MeshBasicMaterial({
      color: 0xffe0a8,
      transparent: true,
      opacity: 0.55,
    });
    const sparkles = [];
    for (let i = 0; i < 24; i++) {
      const sp = new THREE.Mesh(
        new THREE.PlaneGeometry(0.45 + (i % 4) * 0.25, 0.08),
        sparkleMat
      );
      sp.rotation.x = -Math.PI / 2;
      sp.rotation.z = 0.55;
      const sx = -8.2 + (i % 6) * 1.15 + Math.sin(i) * 0.4;
      const sz = -6.8 + Math.floor(i / 6) * 3.1 + (i % 3) * 0.6;
      sp.position.set(sx, 0.03, sz);
      sparklesGroup.add(sp);
      sparkles.push({ mesh: sp, baseX: sx, phase: i * 0.7 });
    }
    diorama.add(sparklesGroup);

    // 5. CAIS DE PEDRA, DEFENSAS DE PNEU E DECK DE MADEIRA
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x66615b, roughness: 0.88 });
    const deckMat = new THREE.MeshStandardMaterial({ color: 0xa67453, roughness: 0.82 });
    const deckPlankDark = new THREE.MeshStandardMaterial({ color: 0x8c5e40, roughness: 0.86 });
    const grassMat = new THREE.MeshStandardMaterial({ color: 0x6c8a66, roughness: 0.9 });

    // Plataforma do cais
    const pierWall = new THREE.Mesh(new THREE.BoxGeometry(14.8, 0.85, 11.4), stoneMat);
    pierWall.position.set(2.1, 0.25, -1.6);
    pierWall.receiveShadow = true;
    diorama.add(pierWall);

    // Pneus de defesa na borda do cais (detalhe real da foto 1!)
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x26282b, roughness: 0.85 });
    [-3.6, -1.8, 0.2, 2.2, 4.2].forEach((tx) => {
      const tire = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.07, 8, 14), tireMat);
      tire.position.set(tx, 0.35, 4.14);
      diorama.add(tire);
    });

    // Deck de madeira da Orla com tábuas marcadas
    const mainDeck = new THREE.Mesh(new THREE.BoxGeometry(15.4, 0.16, 4.3), deckMat);
    mainDeck.position.set(1.9, 0.72, 2.1);
    mainDeck.receiveShadow = true;
    diorama.add(mainDeck);

    for (let z = 0.2; z <= 3.9; z += 0.55) {
      const plankLine = new THREE.Mesh(new THREE.BoxGeometry(15.42, 0.02, 0.04), deckPlankDark);
      plankLine.position.set(1.9, 0.8, z);
      diorama.add(plankLine);
    }

    // Guarda-corpo metálico elegante à beira do Guaíba
    const railMat = new THREE.MeshStandardMaterial({ color: 0x354047, metalness: 0.55, roughness: 0.45 });
    const topRail = new THREE.Mesh(new THREE.BoxGeometry(15.1, 0.05, 0.05), railMat);
    topRail.position.set(1.9, 1.32, 4.12);
    const midRail = new THREE.Mesh(new THREE.BoxGeometry(15.1, 0.03, 0.03), railMat);
    midRail.position.set(1.9, 1.05, 4.12);
    diorama.add(topRail, midRail);

    for (let x = -5.4; x <= 9.2; x += 1.45) {
      const baluster = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.56, 6), railMat);
      baluster.position.set(x, 1.04, 4.12);
      diorama.add(baluster);
    }

    // Gramado elevado ao lado da Usina
    const lawn = new THREE.Mesh(new THREE.BoxGeometry(13.6, 0.32, 6.8), grassMat);
    lawn.position.set(2.4, 0.78, -3.5);
    lawn.receiveShadow = true;
    diorama.add(lawn);

    // 6. USINA DO GASÔMETRO DETALHADA
    const brickMat = new THREE.MeshStandardMaterial({ color: 0xbd5d40, roughness: 0.78 });
    const brickDarkMat = new THREE.MeshStandardMaterial({ color: 0x8f412b, roughness: 0.82 });
    const trimCreamMat = new THREE.MeshStandardMaterial({ color: 0xf2dec4, roughness: 0.65 });
    const roofMat = new THREE.MeshStandardMaterial({ color: 0x6b3020, roughness: 0.75 });
    const windowGlowMat = new THREE.MeshStandardMaterial({
      color: 0xfff0cc,
      emissive: 0xffb154,
      emissiveIntensity: 1.5,
      roughness: 0.25,
    });

    const usina = new THREE.Group();
    usina.position.set(3.2, 0.92, -3.6);
    diorama.add(usina);

    // Corpo principal
    const hall = new THREE.Mesh(new THREE.BoxGeometry(6.2, 3.0, 4.1), brickMat);
    hall.position.set(0, 1.5, 0);
    hall.castShadow = true;
    hall.receiveShadow = true;
    usina.add(hall);

    // Cornija clara contornando o topo da nave (como na iluminação da foto 1!)
    const cornice = new THREE.Mesh(new THREE.BoxGeometry(6.36, 0.14, 4.26), trimCreamMat);
    cornice.position.set(0, 3.0, 0);
    usina.add(cornice);

    // Frontão central destacado na fachada
    const pedimentBody = new THREE.Mesh(new THREE.BoxGeometry(1.7, 3.3, 0.28), brickDarkMat);
    pedimentBody.position.set(0, 1.65, 2.08);
    usina.add(pedimentBody);

    const pedimentCap = new THREE.Mesh(new THREE.ConeGeometry(1.22, 0.75, 4), trimCreamMat);
    pedimentCap.rotation.y = Math.PI / 4;
    pedimentCap.scale.set(1.05, 1, 0.25);
    pedimentCap.position.set(0, 3.65, 2.08);
    usina.add(pedimentCap);

    // Claraboia superior e telhado
    const clerestory = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.75, 2.1), brickDarkMat);
    clerestory.position.set(0, 3.38, 0);
    usina.add(clerestory);

    const roof = new THREE.Mesh(new THREE.ConeGeometry(3.45, 0.95, 4), roofMat);
    roof.rotation.y = Math.PI / 4;
    roof.scale.set(1.32, 1, 0.72);
    roof.position.set(0, 4.1, 0);
    usina.add(roof);

    // Janelas com moldura arquitetônica (sem parecer blocos colados)
    [-2.2, -1.25, 1.25, 2.2].forEach((wx) => {
      [1.05, 2.15].forEach((wy) => {
        const frame = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.76, 0.08), trimCreamMat);
        frame.position.set(wx, wy, 2.05);
        const glass = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.62), windowGlowMat);
        glass.position.set(wx, wy, 2.1);
        usina.add(frame, glass);
      });
    });

    // Anexo baixo à frente da Usina (como na foto 1)
    const frontAnnex = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.25, 1.35), brickDarkMat);
    frontAnnex.position.set(-1.3, 0.62, 2.65);
    frontAnnex.castShadow = true;
    usina.add(frontAnnex);

    // Base quadrada da chaminé + passarela elevada
    const chimneyBase = new THREE.Mesh(new THREE.BoxGeometry(1.35, 2.2, 1.35), brickDarkMat);
    chimneyBase.position.set(-4.1, 1.1, 0.2);
    chimneyBase.castShadow = true;
    usina.add(chimneyBase);

    const skyBridge = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.48, 0.58), brickMat);
    skyBridge.position.set(-3.5, 1.85, 0.2);
    usina.add(skyBridge);

    // Chaminé cilíndrica com anéis
    const chimney = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.54, 7.2, 20),
      brickMat
    );
    chimney.position.set(-4.1, 5.7, 0.2);
    chimney.castShadow = true;
    usina.add(chimney);

    [2.3, 9.2].forEach((ringY, idx) => {
      const ring = new THREE.Mesh(
        new THREE.CylinderGeometry(idx === 0 ? 0.58 : 0.42, idx === 0 ? 0.58 : 0.36, 0.24, 20),
        brickDarkMat
      );
      ring.position.set(-4.1, ringY, 0.2);
      usina.add(ring);
    });

    // Luz quente iluminando a base da chaminé e fachada
    const uplight = new THREE.PointLight(0xffa047, 3.6, 10);
    uplight.position.set(-3.3, 1.6, 1.6);
    usina.add(uplight);

    // 7. BANCOS DO DECK, POSTES E ÁRVORES
    const benchPositions = [
      [-3.4, 1.2],
      [1.4, 1.2],
      [6.1, 1.2],
    ];
    benchPositions.forEach(([bx, bz]) => {
      const bench = new THREE.Group();
      const seat = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.08, 0.44), deckMat);
      seat.position.y = 0.42;
      const back = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.38, 0.07), deckMat);
      back.position.set(0, 0.62, -0.18);
      back.rotation.x = -0.15;
      bench.add(seat, back);
      bench.position.set(bx, 0.8, bz);
      bench.rotation.y = Math.PI;
      diorama.add(bench);
    });

    // Postes finos da Orla
    [-4.6, 0.2, 5.0, 8.4].forEach((lx) => {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 2.35, 8), railMat);
      pole.position.set(lx, 1.95, 3.65);
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 12), windowGlowMat);
      lamp.position.set(lx, 3.15, 3.65);
      diorama.add(pole, lamp);
    });

    // Árvores orgânicas no gramado
    const foliageMat = new THREE.MeshStandardMaterial({ color: 0x4f704c, roughness: 0.86 });
    const foliageLightMat = new THREE.MeshStandardMaterial({ color: 0x688c63, roughness: 0.84 });
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x593f30, roughness: 0.9 });

    [
      [7.4, -2.2, 1.05],
      [8.1, -4.5, 1.25],
      [-2.2, -5.2, 0.92],
      [6.8, -0.8, 0.82],
    ].forEach(([tx, tz, scale], i) => {
      const tree = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 1.0, 7), trunkMat);
      trunk.position.y = 0.5;
      const crown = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.85, 2),
        i % 2 === 0 ? foliageMat : foliageLightMat
      );
      crown.position.y = 1.42;
      crown.castShadow = true;
      tree.add(trunk, crown);
      tree.scale.setScalar(scale);
      tree.position.set(tx, 0.92, tz);
      diorama.add(tree);
    });

    // 8. BARCO DE PASSEIO ILUMINADO (CISNE BRANCO / NOIVA DO CAIS)
    const boatGroup = new THREE.Group();
    const hull = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.44, 1.1),
      new THREE.MeshStandardMaterial({ color: 0xfaf5ee, roughness: 0.38 })
    );
    hull.position.y = 0.2;
    const lowerDeck = new THREE.Mesh(
      new THREE.BoxGeometry(2.5, 0.42, 0.92),
      new THREE.MeshStandardMaterial({ color: 0x2f4b63, roughness: 0.45 })
    );
    lowerDeck.position.set(-0.08, 0.6, 0);
    const lightString = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.08, 0.98), windowGlowMat);
    lightString.position.set(-0.08, 0.85, 0);
    boatGroup.add(hull, lowerDeck, lightString);
    boatGroup.position.set(-6.8, 0.02, 5.6);
    boatGroup.rotation.y = 0.12;
    diorama.add(boatGroup);

    // 9. PESSOAS COM PROPORÇÃO HUMANA E CAMINHADA NATURAL
    const clothesColors = [0xd97552, 0x3b6482, 0xe8b882, 0x6f8f6b, 0xa84c3d, 0xf2e7d8];

    function createHuman(colorHex, seated = false) {
      const person = new THREE.Group();
      const clothMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.72 });
      const skinMat = new THREE.MeshStandardMaterial({ color: 0x8a5841, roughness: 0.68 });
      const pantsMat = new THREE.MeshStandardMaterial({ color: 0x333c45, roughness: 0.8 });

      const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.34, 4, 10), clothMat);
      torso.position.y = seated ? 0.62 : 0.84;
      torso.castShadow = true;

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 12), skinMat);
      head.position.y = seated ? 0.98 : 1.2;
      head.castShadow = true;

      const leftLeg = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.26, 4, 8), pantsMat);
      const rightLeg = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.26, 4, 8), pantsMat);

      if (seated) {
        leftLeg.rotation.x = Math.PI / 2;
        rightLeg.rotation.x = Math.PI / 2;
        leftLeg.position.set(-0.06, 0.44, 0.14);
        rightLeg.position.set(0.06, 0.44, 0.14);
      } else {
        leftLeg.position.set(-0.06, 0.44, 0);
        rightLeg.position.set(0.06, 0.44, 0);
      }

      person.add(torso, head, leftLeg, rightLeg);
      person.userData = { leftLeg, rightLeg };
      return person;
    }

    // Pessoas sentadas nos bancos apreciando o Guaíba
    [
      [-3.65, 1.24, 0],
      [-3.15, 1.24, 1],
      [1.18, 1.24, 2],
      [1.62, 1.24, 3],
    ].forEach(([px, pz, cIdx]) => {
      const p = createHuman(clothesColors[cIdx], true);
      p.position.set(px, 0.78, pz);
      diorama.add(p);
    });

    // Caminhantes passeando pelo deck
    const walkers = [
      { mesh: createHuman(clothesColors[0]), minX: -4.8, maxX: 8.4, z: 2.35, speed: 0.0085, dir: 1, phase: 0 },
      { mesh: createHuman(clothesColors[1]), minX: -4.8, maxX: 8.4, z: 2.75, speed: 0.0085, dir: 1, phase: 0.35 },
      { mesh: createHuman(clothesColors[2]), minX: -4.5, maxX: 8.6, z: 3.25, speed: 0.007, dir: -1, phase: 1.4 },
      { mesh: createHuman(clothesColors[4]), minX: -4.0, maxX: 7.8, z: 1.85, speed: 0.0075, dir: 1, phase: 2.2 },
      { mesh: createHuman(clothesColors[5]), minX: -3.5, maxX: 8.2, z: 3.65, speed: 0.006, dir: -1, phase: 3.1 },
    ];

    walkers.forEach((w, idx) => {
      w.mesh.position.set(w.minX + idx * 2.4, 0.56, w.z);
      w.mesh.rotation.y = w.dir === 1 ? Math.PI / 2 : -Math.PI / 2;
      diorama.add(w.mesh);
    });

    // 10. ARRASTE SUAVE DA CÂMERA
    let isDragging = false;
    let prevX = 0;
    let targetYaw = 0;
    let currentYaw = 0;

    const onPointerDown = (e) => {
      isDragging = true;
      prevX = e.clientX || (e.touches && e.touches[0]?.clientX) || 0;
    };
    const onPointerMove = (e) => {
      if (!isDragging) return;
      const clientX = e.clientX || (e.touches && e.touches[0]?.clientX) || 0;
      const delta = clientX - prevX;
      prevX = clientX;
      targetYaw = Math.max(-0.5, Math.min(0.5, targetYaw + delta * 0.0045));
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const domElem = renderer.domElement;
    domElem.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    // 11. LOOP DE ANIMAÇÃO SERENO
    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const sProgress = Math.min(1, scrollRef.current * 2.2);

      // Sol descendo suavemente conforme o scroll da página
      const targetSunY = 7.6 - sProgress * 4.4;
      sunGroup.position.y += (targetSunY - sunGroup.position.y) * 0.08;
      sunLight.position.y = sunGroup.position.y + 3.0;

      // Câmera respirando bem devagar
      currentYaw += (targetYaw - currentYaw) * 0.06;
      const baseAngle = 0.56 + currentYaw + (prefersReducedMotion ? 0 : Math.sin(t * 0.14) * 0.025);
      const radius = 27.5;
      camera.position.x = Math.sin(baseAngle) * radius;
      camera.position.z = Math.cos(baseAngle) * radius;
      camera.lookAt(0.4, 1.5, -0.2);

      if (!prefersReducedMotion) {
        // Ondas suaves na fatia do Guaíba
        for (let i = 0; i < waterPosAttr.count; i++) {
          const vx = waterPosAttr.getX(i);
          const vz = waterPosAttr.getZ(i);
          const wave = Math.sin(vx * 0.55 + t * 1.3) * 0.035 + Math.cos(vz * 0.65 + t * 1.1) * 0.03;
          waterPosAttr.setY(i, waterBaseY[i] + wave);
        }
        waterPosAttr.needsUpdate = true;

        // Cintilação dos reflexos dourados na água
        sparkles.forEach((sp) => {
          sp.mesh.position.x = sp.baseX + Math.sin(t * 1.2 + sp.phase) * 0.22;
        });

        // Barco deslizando devagar
        boatGroup.position.x = -6.8 + Math.sin(t * 0.12) * 1.8;
        boatGroup.position.y = 0.02 + Math.sin(t * 1.5) * 0.025;

        // Caminhada articulada (pernas alternando e corpo girando na ponta do deck)
        walkers.forEach((w) => {
          w.mesh.position.x += w.speed * w.dir;
          if (w.mesh.position.x > w.maxX) {
            w.dir = -1;
            w.mesh.rotation.y = -Math.PI / 2;
          }
          if (w.mesh.position.x < w.minX) {
            w.dir = 1;
            w.mesh.rotation.y = Math.PI / 2;
          }
          const stride = Math.sin(t * 4.5 + w.phase);
          w.mesh.position.y = 0.56 + Math.abs(stride) * 0.025;
          w.mesh.userData.leftLeg.rotation.x = stride * 0.35;
          w.mesh.userData.rightLeg.rotation.x = -stride * 0.35;
        });
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      domElem.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (domElem.parentNode === container) {
        container.removeChild(domElem);
      }
    };
  }, []);

  return (
    <div className="relative w-full max-w-5xl mx-auto mt-1 sm:mt-2 pb-2">
      <div
        ref={containerRef}
        className="w-full h-[300px] sm:h-[390px] md:h-[440px] cursor-grab active:cursor-grabbing touch-pan-y"
        aria-label="Maquete interativa em 3D da Usina do Gasômetro e Orla do Guaíba ao pôr do sol, com pessoas passeando tranquilamente"
      />
      <p className="text-center text-[11px] sm:text-xs text-[#FAF4EC]/85 mt-1 select-none drop-shadow-xs">
        Arrasta para girar o olhar pela Orla do Gasômetro • O sol acompanha a tua leitura
      </p>
    </div>
  );
}