/**
 * Manjunadha Varma - Premium 3D Lanyard Interactive Physics Simulation
 * Overhauled to deliver flat-ribbon strap and metallic attachment ring visuals.
 */

(function () {
  function initLanyard() {
    const container = document.getElementById('lanyard-container');
    if (!container) return;

    // Wait for container to have dimensions (in case it's hidden or not laid out yet)
    if (container.clientWidth === 0 || container.clientHeight === 0) {
      setTimeout(initLanyard, 100);
      return;
    }

    // --- WebGL Support Check ---
    try {
      const testCanvas = document.createElement('canvas');
      const testCtx = testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl');
      if (!testCtx) throw new Error('No WebGL');
    } catch (e) {
      container.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#a1a1aa;font-family:Inter,sans-serif;font-size:14px;">WebGL not supported in this browser.</div>';
      return;
    }

    try {

      // --- 1. SETUP THREE.JS SCENE ---
      const scene = new THREE.Scene();

      // Perspective Camera
      const camera = new THREE.PerspectiveCamera(22, container.clientWidth / container.clientHeight, 0.1, 100);
      camera.position.set(0, 0, 16);

      // WebGL Renderer with transparency
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(container.clientWidth, container.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.shadowMap.enabled = true;
      container.appendChild(renderer.domElement);

      // --- 2. LIGHTING (STUDIO STYLE) ---
      const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
      scene.add(ambientLight);

      const mainLight = new THREE.DirectionalLight(0xffffff, 2.5);
      mainLight.position.set(5, 5, 5);
      scene.add(mainLight);

      const fillLight = new THREE.DirectionalLight(0xffffff, 1.8);
      fillLight.position.set(-5, -2, 2);
      scene.add(fillLight);

      const topLight = new THREE.DirectionalLight(0xffffff, 2.2);
      topLight.position.set(0, 8, 0);
      scene.add(topLight);

      // --- 3. CREATE DYNAMIC ID CARD TEXTURE CANVAS ---
      const pfpImage = new Image();
      pfpImage.src = 'portfolio%20pfp.png';

      let frontCanvas, frontCtx, frontTextureRef;

      pfpImage.onload = () => {
        if (frontCanvas && frontCtx && frontTextureRef) {
          drawFrontCard(frontCtx, frontCanvas);
          frontTextureRef.needsUpdate = true;
        }
      };

      function drawFrontCard(ctx, canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // 1. Draw full-height background photo (aspect fill / cover)
        if (pfpImage.complete && pfpImage.naturalWidth !== 0) {
          const scale = Math.max(canvas.width / pfpImage.width, canvas.height / pfpImage.height);
          const dw = pfpImage.width * scale;
          const dh = pfpImage.height * scale;
          const dx = (canvas.width - dw) / 2;
          const dy = (canvas.height - dh) / 2;
          ctx.drawImage(pfpImage, dx, dy, dw, dh);

          // Dark gradient overlay for text readability
          const overlay = ctx.createLinearGradient(0, 0, 0, canvas.height);
          overlay.addColorStop(0, 'rgba(15, 15, 18, 0.55)');
          overlay.addColorStop(0.35, 'rgba(15, 15, 18, 0.45)');
          overlay.addColorStop(0.75, 'rgba(10, 10, 12, 0.88)');
          overlay.addColorStop(1, '#09090b');
          ctx.fillStyle = overlay;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        } else {
          // Fallback: Background Gradient (Charcoal Stealth theme)
          const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
          grad.addColorStop(0, '#1c1c1f');
          grad.addColorStop(1, '#0e0e10');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          // Watermark Monogram
          ctx.fillStyle = 'rgba(255, 255, 255, 0.02)';
          ctx.font = 'bold 200px "Outfit", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('MV', canvas.width / 2, canvas.height / 2);
        }

        // 2. Borders and Grid Overlay
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.015)';
        ctx.lineWidth = 1;
        for (let i = 0; i < canvas.width; i += 32) {
          ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, canvas.height); ctx.stroke();
        }
        for (let i = 0; i < canvas.height; i += 32) {
          ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(canvas.width, i); ctx.stroke();
        }

        ctx.strokeStyle = '#3f3f46';
        ctx.lineWidth = 16;
        ctx.strokeRect(8, 8, canvas.width - 16, canvas.height - 16);

        ctx.strokeStyle = '#a1a1aa';
        ctx.lineWidth = 2;
        ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

        // 3. Header Text
        ctx.fillStyle = '#fafafa';
        ctx.font = 'bold 24px "Outfit", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('NRI INSTITUTE OF TECHNOLOGY', canvas.width / 2, 70);

        ctx.fillStyle = '#a1a1aa';
        ctx.font = '500 16px "Inter", sans-serif';
        ctx.fillText('COMPUTER SCIENCE ENGINEERING', canvas.width / 2, 95);

        // 4. Card Slot
        ctx.fillStyle = '#18181b';
        ctx.strokeStyle = '#3f3f46';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(canvas.width / 2 - 40, 115, 80, 12, 6);
        ctx.fill();
        ctx.stroke();

        // 5. Chip
        const chipX = 50, chipY = 160, chipW = 70, chipH = 55;
        const chipGrad = ctx.createLinearGradient(chipX, chipY, chipX + chipW, chipY + chipH);
        chipGrad.addColorStop(0, '#e4e4e7');
        chipGrad.addColorStop(0.5, '#71717a');
        chipGrad.addColorStop(1, '#27272a');
        ctx.fillStyle = chipGrad;
        ctx.beginPath();
        ctx.roundRect(chipX, chipY, chipW, chipH, 8);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.1)';
        ctx.stroke();
        ctx.strokeStyle = 'rgba(0,0,0,0.3)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(chipX + chipW / 2, chipY); ctx.lineTo(chipX + chipW / 2, chipY + chipH);
        ctx.moveTo(chipX, chipY + chipH / 2); ctx.lineTo(chipX + chipW, chipY + chipH / 2);
        ctx.stroke();

        // 6. Text Labels (Preserving Name and Details on top of full-height photo)
        ctx.fillStyle = '#fafafa';
        ctx.font = 'bold 40px "Outfit", sans-serif';
        ctx.textAlign = 'center';
        ctx.shadowColor = 'rgba(0, 0, 0, 0.6)';
        ctx.shadowBlur = 6;
        ctx.fillText('Manjunadha Varma', canvas.width / 2, 510);
        ctx.shadowBlur = 0; // Reset shadow

        // Divider Line
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(60, 560);
        ctx.lineTo(canvas.width - 60, 560);
        ctx.stroke();

        // Details Grid
        ctx.textAlign = 'left';
        ctx.font = '600 15px "Outfit", sans-serif';
        ctx.fillStyle = '#a1a1aa';

        ctx.fillText('STUDENT ID', 70, 595);
        ctx.fillText('ROLE', 280, 595);
        ctx.fillText('VALID THRU', 70, 655);
        ctx.fillText('CGPA', 280, 655);

        ctx.fillStyle = '#fafafa';
        ctx.font = 'bold 18px "Inter", sans-serif';
        ctx.fillText('24KN1A05FQ', 70, 620);
        ctx.fillText('B.TECH STUDENT', 280, 620);
        ctx.fillText('AUGUST 2028', 70, 680);
        ctx.fillText('8.39 / 10', 280, 680);
      }

      function createCardTexture(isBack = false) {
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 768;
        const ctx = canvas.getContext('2d');

        if (!isBack) {
          frontCanvas = canvas;
          frontCtx = ctx;
          drawFrontCard(ctx, canvas);
        } else {
          // --- BACK OF THE CARD ---
          const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
          grad.addColorStop(0, '#1c1c1f');
          grad.addColorStop(1, '#0e0e10');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, canvas.width, canvas.height);

          ctx.strokeStyle = 'rgba(255, 255, 255, 0.025)';
          ctx.lineWidth = 1;
          for (let i = 0; i < canvas.width; i += 32) {
            ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, canvas.height); ctx.stroke();
          }
          for (let i = 0; i < canvas.height; i += 32) {
            ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(canvas.width, i); ctx.stroke();
          }

          ctx.strokeStyle = '#3f3f46';
          ctx.lineWidth = 16;
          ctx.strokeRect(8, 8, canvas.width - 16, canvas.height - 16);

          ctx.strokeStyle = '#a1a1aa';
          ctx.lineWidth = 2;
          ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

          ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
          ctx.font = 'bold 240px "Outfit", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('MV', canvas.width / 2, canvas.height / 2 + 70);

          ctx.fillStyle = '#a1a1aa';
          ctx.font = 'bold 20px "Outfit", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('NRI INSTITUTE OF TECHNOLOGY', canvas.width / 2, 200);

          ctx.fillStyle = '#71717a';
          ctx.font = '14px "Inter", sans-serif';
          ctx.fillText('If found, please return to NRIIT Computer Science Dept.', canvas.width / 2, 230);
          ctx.fillText('Vijayawada, Andhra Pradesh - 521108', canvas.width / 2, 255);

          ctx.fillStyle = '#18181b';
          ctx.fillRect(20, 320, canvas.width - 40, 70);

          ctx.strokeStyle = '#e4e4e7';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(canvas.width / 2, 500, 50, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = '#fafafa';
          ctx.font = 'bold 12px "Outfit", sans-serif';
          ctx.fillText('SECURITY SEAL', canvas.width / 2, 505);

          ctx.fillStyle = '#52525b';
          ctx.font = '12px "Inter", sans-serif';
          ctx.fillText('© 2026 Manjunadha Varma. All rights reserved.', canvas.width / 2, 700);
        }

        const tex = new THREE.CanvasTexture(canvas);
        tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      const frontTexture = createCardTexture(false);
      frontTextureRef = frontTexture;
      const backTexture = createCardTexture(true);

      // --- 4. ASSEMBLE 3D LANYARD CARD MESH ---
      const cardW = 2.6;
      const cardH = 3.9;
      const cardD = 0.04;
      const cardGeo = new THREE.BoxGeometry(cardW, cardH, cardD);

      const sideMat = new THREE.MeshPhysicalMaterial({ color: 0x27272a, roughness: 0.8, metalness: 0.1 });
      const frontMat = new THREE.MeshPhysicalMaterial({
        map: frontTexture,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        roughness: 0.15,
        metalness: 0.3,
      });
      const backMat = new THREE.MeshPhysicalMaterial({
        map: backTexture,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        roughness: 0.15,
        metalness: 0.3,
      });

      const cardMaterials = [sideMat, sideMat, sideMat, sideMat, frontMat, backMat];
      const cardMesh = new THREE.Mesh(cardGeo, cardMaterials);
      cardMesh.castShadow = true;
      cardMesh.receiveShadow = true;
      scene.add(cardMesh);

      // --- 5. ATTACHMENT CLIP (CLAMP & TORUS RING) ---
      // Torus Ring representing the circular metal ring looping through the card slot
      const ringGeo = new THREE.TorusGeometry(0.12, 0.022, 10, 32);
      const clipMat = new THREE.MeshStandardMaterial({ color: 0xdb933b, metalness: 0.95, roughness: 0.1 });
      const ringMesh = new THREE.Mesh(ringGeo, clipMat);
      ringMesh.castShadow = true;
      scene.add(ringMesh);

      // Clamp representing the block connecting the ring to the strap
      const clampGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.14, 12);
      const clampMesh = new THREE.Mesh(clampGeo, clipMat);
      clampMesh.castShadow = true;
      scene.add(clampMesh);

      // --- 6. DYNAMIC FLAT RIBBON STRAP GEOMETRY & TEXTURE ---
      // Generate ribbon strap texture — warm cream & gold portfolio theme
      const ribbonCanvas = document.createElement('canvas');
      ribbonCanvas.width = 128;
      ribbonCanvas.height = 256;
      const rCtx = ribbonCanvas.getContext('2d');

      // Warm amber-orange gradient matching the user's reference image
      const baseGrad = rCtx.createLinearGradient(0, 0, 128, 0);
      baseGrad.addColorStop(0,    '#cc7d23');
      baseGrad.addColorStop(0.5,  '#e29d38');
      baseGrad.addColorStop(1,    '#cc7d23');
      rCtx.fillStyle = baseGrad;
      rCtx.fillRect(0, 0, 128, 256);

      // Subtle sheen overlay
      const sheenGrad = rCtx.createLinearGradient(0, 0, 128, 256);
      sheenGrad.addColorStop(0,   'rgba(255, 240, 200, 0.12)');
      sheenGrad.addColorStop(0.5, 'rgba(255, 215, 140, 0.05)');
      sheenGrad.addColorStop(1,   'rgba(140, 70, 0, 0.08)');
      rCtx.fillStyle = sheenGrad;
      rCtx.fillRect(0, 0, 128, 256);

      // Center spine line
      rCtx.strokeStyle = 'rgba(80, 45, 0, 0.25)';
      rCtx.lineWidth = 1;
      rCtx.beginPath(); rCtx.moveTo(64, 0); rCtx.lineTo(64, 256); rCtx.stroke();

      // Vertical repeated name text — two tracks
      const label = 'MANJUNADHA VARMA  ✦  ';

      rCtx.save();
      rCtx.translate(36, 256);
      rCtx.rotate(-Math.PI / 2);
      rCtx.font = '700 11px "Outfit", sans-serif';
      rCtx.fillStyle = 'rgba(60, 32, 4, 0.85)'; // Deep dark brown text
      rCtx.textBaseline = 'middle';
      const labelW = rCtx.measureText(label).width;
      for (let x = 0; x < 256 + labelW; x += labelW) {
        rCtx.fillText(label, x, 0);
      }
      rCtx.restore();

      rCtx.save();
      rCtx.translate(90, 256);
      rCtx.rotate(-Math.PI / 2);
      rCtx.font = '700 11px "Outfit", sans-serif';
      rCtx.fillStyle = 'rgba(60, 32, 4, 0.52)'; // Deep dark brown text (lower opacity track)
      rCtx.textBaseline = 'middle';
      for (let x = labelW * 0.5; x < 256 + labelW; x += labelW) {
        rCtx.fillText(label, x, 0);
      }
      rCtx.restore();

      // Dark edge pinstripes
      rCtx.strokeStyle = 'rgba(70, 38, 4, 0.55)';
      rCtx.lineWidth = 2;
      rCtx.beginPath(); rCtx.moveTo(7, 0);   rCtx.lineTo(7, 256);   rCtx.stroke();
      rCtx.beginPath(); rCtx.moveTo(121, 0); rCtx.lineTo(121, 256); rCtx.stroke();

      // Thin inner border
      rCtx.strokeStyle = 'rgba(70, 38, 4, 0.22)';
      rCtx.lineWidth = 1;
      rCtx.strokeRect(3, 0, 122, 256);

      const ribbonTexture = new THREE.CanvasTexture(ribbonCanvas);
      ribbonTexture.wrapS = THREE.RepeatWrapping;
      ribbonTexture.wrapT = THREE.RepeatWrapping;

      // BufferGeometry representing the ribbon mesh
      const ribbonSegments = 32;
      const ribbonWidth = 0.22; // width of the strap
      const ribbonGeo = new THREE.BufferGeometry();
      const ribbonVertices = new Float32Array((ribbonSegments + 1) * 2 * 3);
      const ribbonUVs = new Float32Array((ribbonSegments + 1) * 2 * 2);
      const ribbonIndices = [];

      for (let i = 0; i < ribbonSegments; i++) {
        const a = i * 2;
        const b = i * 2 + 1;
        const c = (i + 1) * 2;
        const d = (i + 1) * 2 + 1;
        ribbonIndices.push(a, b, c);
        ribbonIndices.push(b, d, c);
      }

      ribbonGeo.setAttribute('position', new THREE.BufferAttribute(ribbonVertices, 3));
      ribbonGeo.setAttribute('uv', new THREE.BufferAttribute(ribbonUVs, 2));
      ribbonGeo.setIndex(ribbonIndices);

      const ribbonMat = new THREE.MeshStandardMaterial({
        map: ribbonTexture,
        side: THREE.DoubleSide,
        roughness: 0.75,
        metalness: 0.05,
        alphaTest: 0.1
      });

      const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
      ribbonMesh.castShadow = true;
      ribbonMesh.receiveShadow = true;
      scene.add(ribbonMesh);

      // --- 7. VERLET PHYSICS SYSTEM ---
      const particles = [];
      const constraints = [];

      const ropeLength = 12;
      const segmentLength = 0.3;
      const totalRopeLen = ropeLength * segmentLength;
      const topAnchorY = 5.4;

      // Initialize particles
      // Particles 0 to 12 (Ribbon joints)
      for (let i = 0; i <= ropeLength; i++) {
        const x = Math.sin(i * 0.15) * 0.05;
        const y = topAnchorY - i * segmentLength;
        const z = i * 0.03;
        particles.push({
          pos: new THREE.Vector3(x, y, z),
          oldPos: new THREE.Vector3(x, y, z),
          acc: new THREE.Vector3(0, 0, 0),
          mass: 0.08,
          fixed: i === 0,
          isDragged: false
        });
      }

      // Clamp particle (13)
      const clipIdx = ropeLength + 1;
      const clipY = topAnchorY - totalRopeLen - 0.12;
      particles.push({
        pos: new THREE.Vector3(0, clipY, 0),
        oldPos: new THREE.Vector3(0, clipY, 0),
        acc: new THREE.Vector3(0, 0, 0),
        mass: 0.12,
        fixed: false,
        isDragged: false
      });

      // Card Top Anchor particle (14)
      const cardTopIdx = ropeLength + 2;
      const cardTopY = clipY - 0.08;
      particles.push({
        pos: new THREE.Vector3(0, cardTopY, 0),
        oldPos: new THREE.Vector3(0, cardTopY, 0),
        acc: new THREE.Vector3(0, 0, 0),
        mass: 0.85,
        fixed: false,
        isDragged: false
      });

      // Card Bottom particle (15)
      const cardBottomIdx = ropeLength + 3;
      const cardBottomY = cardTopY - cardH;
      particles.push({
        pos: new THREE.Vector3(0, cardBottomY, 0),
        oldPos: new THREE.Vector3(0, cardBottomY, 0),
        acc: new THREE.Vector3(0, 0, 0),
        mass: 0.85,
        fixed: false,
        isDragged: false
      });

      // Setup constraints
      for (let i = 0; i < ropeLength; i++) {
        constraints.push({ p1: i, p2: i + 1, len: segmentLength });
      }
      constraints.push({ p1: ropeLength, p2: clipIdx, len: 0.12 });
      constraints.push({ p1: clipIdx, p2: cardTopIdx, len: 0.08 });
      constraints.push({ p1: cardTopIdx, p2: cardBottomIdx, len: cardH });

      // Update Ribbon mesh buffer positions to align with Verlet segments
      function updateRibbonGeometry() {
        const ropePoints = [];
        for (let i = 0; i <= clipIdx; i++) {
          ropePoints.push(particles[i].pos);
        }

        const curve = new THREE.CatmullRomCurve3(ropePoints);
        const curvePoints = curve.getPoints(ribbonSegments);

        const positions = ribbonGeo.attributes.position.array;
        const uvs = ribbonGeo.attributes.uv.array;

        const lookNormal = new THREE.Vector3(0, 0, 1);
        const tempTangent = new THREE.Vector3();
        const tempSide = new THREE.Vector3();

        for (let i = 0; i <= ribbonSegments; i++) {
          const p = curvePoints[i];

          if (i < ribbonSegments) {
            tempTangent.subVectors(curvePoints[i + 1], p).normalize();
          } else {
            tempTangent.subVectors(p, curvePoints[i - 1]).normalize();
          }

          tempSide.crossVectors(tempTangent, lookNormal).normalize().multiplyScalar(ribbonWidth);

          // left vertex
          positions[i * 6] = p.x - tempSide.x;
          positions[i * 6 + 1] = p.y - tempSide.y;
          positions[i * 6 + 2] = p.z - tempSide.z;

          // right vertex
          positions[i * 6 + 3] = p.x + tempSide.x;
          positions[i * 6 + 4] = p.y + tempSide.y;
          positions[i * 6 + 5] = p.z + tempSide.z;

          // UV coordinates mapping with texture repetition along the length
          const t = i / ribbonSegments;
          const repeatV = 6;
          uvs[i * 4] = 0;
          uvs[i * 4 + 1] = t * repeatV;

          uvs[i * 4 + 2] = 1;
          uvs[i * 4 + 3] = t * repeatV;
        }

        ribbonGeo.attributes.position.needsUpdate = true;
        ribbonGeo.attributes.uv.needsUpdate = true;
        ribbonGeo.computeVertexNormals();
      }

      // --- 8. PHYSICS SOLVER STEP ---
      const gravity = new THREE.Vector3(0, -9.8, 0);
      const damping = 0.975;
      const dt = 0.016;
      const stiffnessIterations = 8;

      function physicsStep() {
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (p.fixed || p.isDragged) continue;

          const time = Date.now() * 0.001;
          const windForce = new THREE.Vector3(
            Math.sin(time + i) * 0.12,
            0,
            Math.cos(time * 0.8 + i) * 0.12
          );

          const vel = p.pos.clone().sub(p.oldPos).multiplyScalar(damping);
          p.oldPos.copy(p.pos);

          const totalAcc = gravity.clone().addScaledVector(windForce, 1 / p.mass);
          p.pos.add(vel).addScaledVector(totalAcc, dt * dt);
        }

        for (let iter = 0; iter < stiffnessIterations; iter++) {
          particles[0].pos.set(0, topAnchorY, 0);

          for (let i = 0; i < constraints.length; i++) {
            const c = constraints[i];
            const p1 = particles[c.p1];
            const p2 = particles[c.p2];

            const delta = p2.pos.clone().sub(p1.pos);
            const dist = delta.length();
            if (dist === 0) continue;

            const diff = dist - c.len;
            const correction = delta.normalize().multiplyScalar(diff * 0.5);

            if (!p1.fixed && !p1.isDragged) p1.pos.add(correction);
            if (!p2.fixed && !p2.isDragged) p2.pos.sub(correction);
          }
        }

        const cardTop = particles[cardTopIdx].pos;
        const cardBottom = particles[cardBottomIdx].pos;

        if (!particles[cardBottomIdx].isDragged) {
          const zOffset = cardBottom.z - cardTop.z;
          cardBottom.z -= zOffset * 0.08;
        }
      }

      // --- 9. SYNC VISUALS WITH PHYSICS ---
      function syncVisuals() {
        const ropeLast = particles[clipIdx].pos;
        const cardTop = particles[cardTopIdx].pos;
        const cardBottom = particles[cardBottomIdx].pos;

        // Position clamp at rope end
        clampMesh.position.copy(ropeLast);
        const clampDir = cardTop.clone().sub(ropeLast).normalize();
        clampMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), clampDir);

        // Position torus ring linking clamp and card slot
        ringMesh.position.copy(ropeLast).add(cardTop).multiplyScalar(0.5);
        ringMesh.quaternion.copy(cardMesh.quaternion);
        ringMesh.rotateX(Math.PI / 2); // Stand ring vertically relative to card plane

        // Position card mid-way
        const cardCenter = cardTop.clone().add(cardBottom).multiplyScalar(0.5);
        cardMesh.position.copy(cardCenter);

        // Rotate card mesh
        const upVector = cardTop.clone().sub(cardBottom).normalize();
        const camDir = new THREE.Vector3(0, 0, 1);
        const rightVector = new THREE.Vector3().crossVectors(upVector, camDir).normalize();
        const frontVector = new THREE.Vector3().crossVectors(rightVector, upVector).normalize();

        const rotationMatrix = new THREE.Matrix4().makeBasis(rightVector, upVector, frontVector);
        cardMesh.quaternion.setFromRotationMatrix(rotationMatrix);

        // Shift card slightly forward to prevent clipping with Torus Ring
        const zOffset = frontVector.clone().multiplyScalar(0.02);
        cardMesh.position.add(zOffset);

        // Regenerate flat ribbon geometry
        updateRibbonGeometry();
      }

      // --- 10. MOUSE INTERACTION (DRAGGING) ---
      const raycaster = new THREE.Raycaster();
      const mouse = new THREE.Vector2();

      let isDragging = false;
      let dragPlane = new THREE.Plane();
      let dragIntersection = new THREE.Vector3();
      let draggedParticleIdx = -1;
      let dragOffset = new THREE.Vector3();

      function onPointerMove(event) {
        const rect = container.getBoundingClientRect();
        mouse.x = ((event.clientX - rect.left) / container.clientWidth) * 2 - 1;
        mouse.y = -((event.clientY - rect.top) / container.clientHeight) * 2 + 1;

        if (!isDragging) {
          raycaster.setFromCamera(mouse, camera);
          const intersects = raycaster.intersectObject(cardMesh);
          if (intersects.length > 0) {
            container.style.cursor = 'grab';
          } else {
            container.style.cursor = 'auto';
          }
        }

        if (isDragging && draggedParticleIdx !== -1) {
          raycaster.setFromCamera(mouse, camera);
          raycaster.ray.intersectPlane(dragPlane, dragIntersection);

          const newPos = dragIntersection.clone().sub(dragOffset);

          if (draggedParticleIdx === cardTopIdx || draggedParticleIdx === cardBottomIdx) {
            const topParticle = particles[cardTopIdx];
            const bottomParticle = particles[cardBottomIdx];

            const delta = newPos.clone().sub(particles[draggedParticleIdx].pos);

            topParticle.pos.add(delta);
            bottomParticle.pos.add(delta);

            for (let i = clipIdx; i >= 0; i--) {
              particles[i].pos.addScaledVector(delta, 0.4);
            }
          } else {
            particles[draggedParticleIdx].pos.copy(newPos);
          }
        }
      }

      function onPointerDown(event) {
        const rect = container.getBoundingClientRect();
        mouse.x = ((event.clientX - rect.left) / container.clientWidth) * 2 - 1;
        mouse.y = -((event.clientY - rect.top) / container.clientHeight) * 2 + 1;

        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObject(cardMesh);

        if (intersects.length > 0) {
          isDragging = true;
          container.style.cursor = 'grabbing';

          const hitPoint = intersects[0].point;
          const distToTop = hitPoint.distanceTo(particles[cardTopIdx].pos);
          const distToBottom = hitPoint.distanceTo(particles[cardBottomIdx].pos);

          draggedParticleIdx = distToTop < distToBottom ? cardTopIdx : cardBottomIdx;

          particles[cardTopIdx].isDragged = true;
          particles[cardBottomIdx].isDragged = true;

          const planeNormal = new THREE.Vector3(0, 0, 1).applyQuaternion(camera.quaternion);
          dragPlane.setFromNormalAndCoplanarPoint(planeNormal, hitPoint);

          raycaster.ray.intersectPlane(dragPlane, dragIntersection);
          dragOffset.copy(dragIntersection).sub(particles[draggedParticleIdx].pos);
        }
      }

      function onPointerUp() {
        if (isDragging) {
          isDragging = false;
          container.style.cursor = 'grab';

          particles[cardTopIdx].isDragged = false;
          particles[cardBottomIdx].isDragged = false;
          draggedParticleIdx = -1;
        }
      }

      container.addEventListener('pointermove', onPointerMove);
      container.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('pointerup', onPointerUp);

      // --- 11. RESIZE HANDLER ---
      function onWindowResize() {
        const width = container.clientWidth;
        const height = container.clientHeight;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      }
      window.addEventListener('resize', onWindowResize);

      // --- 12. RENDER & ANIMATION LOOP ---
      function animate() {
        requestAnimationFrame(animate);

        physicsStep();
        syncVisuals();

        renderer.render(scene, camera);
      }

      // Initialize
      updateRibbonGeometry();
      animate();

    } catch (err) {
      console.error('Lanyard init error:', err);
      container.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#a1a1aa;font-family:Inter,sans-serif;font-size:14px;">3D animation unavailable: ' + err.message + '</div>';
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLanyard);
  } else {
    initLanyard();
  }
})();
