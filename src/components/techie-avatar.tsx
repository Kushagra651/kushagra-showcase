import { useEffect, useRef, useState } from "react";

/**
 * Interactive Three.js 3D techie avatar waving his hand.
 * Dynamically imports `three` inside `useEffect` so SSR/Nitro builds never touch WebGL/window.
 */
export function TechieAvatar() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [ready, setReady] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [waveBoostUntil, setWaveBoostUntil] = useState(0);
  const hoveredRef = useRef(false);
  const waveBoostRef = useRef(0);

  useEffect(() => {
    hoveredRef.current = hovered;
  }, [hovered]);

  useEffect(() => {
    waveBoostRef.current = waveBoostUntil;
  }, [waveBoostUntil]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let rafId = 0;
    let resizeObserver: ResizeObserver | null = null;
    const cleanupFns: Array<() => void> = [];

    void (async () => {
      const THREE = await import("three");
      if (disposed || !containerRef.current) return;

      const width = container.clientWidth || 340;
      const height = container.clientHeight || 340;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        });
      } catch {
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();

      const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
      camera.position.set(0, 1.35, 4.4);
      camera.lookAt(0, 1.05, 0);

      // Studio lighting matching the "Signal" charcoal + warm ember palette
      const ambient = new THREE.AmbientLight(0xd8d8e8, 0.85);
      scene.add(ambient);

      const keyLight = new THREE.DirectionalLight(0xfff1e6, 1.7);
      keyLight.position.set(2.8, 4.2, 3.6);
      scene.add(keyLight);

      const rimLight = new THREE.PointLight(0xe87338, 3.8, 10);
      rimLight.position.set(-2.2, 2.4, -1.6);
      scene.add(rimLight);

      const screenGlow = new THREE.PointLight(0x5eead4, 1.4, 3.5);
      screenGlow.position.set(-0.45, 0.82, 0.9);
      scene.add(screenGlow);

      // Root character group
      const avatar = new THREE.Group();
      avatar.position.y = -0.15;
      scene.add(avatar);

      // Materials
      const skinMat = new THREE.MeshStandardMaterial({
        color: 0xe6b596,
        roughness: 0.62,
        metalness: 0.04,
      });
      const hairMat = new THREE.MeshStandardMaterial({
        color: 0x18181f,
        roughness: 0.78,
        metalness: 0.08,
      });
      const hoodieMat = new THREE.MeshStandardMaterial({
        color: 0x262630,
        roughness: 0.72,
        metalness: 0.1,
      });
      const accentMat = new THREE.MeshStandardMaterial({
        color: 0xe87338,
        roughness: 0.35,
        metalness: 0.25,
        emissive: 0xe87338,
        emissiveIntensity: 0.28,
      });
      const darkMetalMat = new THREE.MeshStandardMaterial({
        color: 0x141418,
        roughness: 0.3,
        metalness: 0.75,
      });
      const lensMat = new THREE.MeshStandardMaterial({
        color: 0x88d4ff,
        roughness: 0.1,
        metalness: 0.2,
        transparent: true,
        opacity: 0.28,
      });
      const eyeMat = new THREE.MeshStandardMaterial({
        color: 0x111116,
        roughness: 0.2,
      });
      const laptopBodyMat = new THREE.MeshStandardMaterial({
        color: 0x3b3b48,
        roughness: 0.28,
        metalness: 0.8,
      });
      const laptopScreenMat = new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.65,
        roughness: 0.2,
      });

      // --- TORSO ---
      const torsoGroup = new THREE.Group();
      torsoGroup.position.set(0, 0.75, 0);
      avatar.add(torsoGroup);

      const torso = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.48, 0.92, 24),
        hoodieMat,
      );
      torso.scale.set(1.08, 1, 0.76);
      torsoGroup.add(torso);

      // Hoodie collar ring
      const collar = new THREE.Mesh(
        new THREE.TorusGeometry(0.3, 0.075, 14, 28),
        hoodieMat,
      );
      collar.rotation.x = Math.PI / 2 - 0.12;
      collar.position.set(0, 0.44, 0.02);
      torsoGroup.add(collar);

      // Ember chest badge
      const badge = new THREE.Mesh(new THREE.OctahedronGeometry(0.065, 0), accentMat);
      badge.position.set(0.18, 0.16, 0.34);
      torsoGroup.add(badge);

      // Hoodie strings
      const stringGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.24, 8);
      const leftString = new THREE.Mesh(stringGeo, accentMat);
      leftString.position.set(-0.08, 0.24, 0.34);
      leftString.rotation.z = 0.06;
      const rightString = new THREE.Mesh(stringGeo, accentMat);
      rightString.position.set(0.08, 0.24, 0.34);
      rightString.rotation.z = -0.06;
      torsoGroup.add(leftString, rightString);

      // --- NECK & HEAD ---
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.2, 16), skinMat);
      neck.position.set(0, 0.52, 0);
      torsoGroup.add(neck);

      const headGroup = new THREE.Group();
      headGroup.position.set(0, 0.9, 0.02);
      torsoGroup.add(headGroup);

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 32, 28), skinMat);
      head.scale.set(0.96, 1.04, 0.94);
      headGroup.add(head);

      // Ears
      const earGeo = new THREE.SphereGeometry(0.085, 14, 14);
      const leftEar = new THREE.Mesh(earGeo, skinMat);
      leftEar.position.set(-0.4, -0.02, 0);
      const rightEar = new THREE.Mesh(earGeo, skinMat);
      rightEar.position.set(0.4, -0.02, 0);
      headGroup.add(leftEar, rightEar);

      // Stylized hair
      const hairCap = new THREE.Mesh(
        new THREE.SphereGeometry(0.435, 28, 22, 0, Math.PI * 2, 0, Math.PI * 0.56),
        hairMat,
      );
      hairCap.position.set(0, 0.04, -0.02);
      hairCap.rotation.x = -0.22;
      headGroup.add(hairCap);

      const hairTufts: Array<[number, number, number, number, number]> = [
        [0, 0.38, 0.18, 0.17, 0.2],
        [-0.18, 0.34, 0.16, 0.15, 0.4],
        [0.18, 0.35, 0.15, 0.14, -0.35],
        [-0.28, 0.22, 0.05, 0.13, 0.2],
        [0.28, 0.22, 0.05, 0.13, -0.2],
      ];
      hairTufts.forEach(([x, y, z, r, rz]) => {
        const tuft = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 14), hairMat);
        tuft.scale.set(1.2, 0.85, 1.1);
        tuft.position.set(x, y, z);
        tuft.rotation.z = rz;
        headGroup.add(tuft);
      });

      // Eyes (with blink support)
      const eyeGeo = new THREE.SphereGeometry(0.042, 14, 14);
      const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
      leftEye.position.set(-0.14, 0.03, 0.37);
      const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
      rightEye.position.set(0.14, 0.03, 0.37);
      headGroup.add(leftEye, rightEye);

      // Subtle eye catchlights
      const glintMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const glintGeo = new THREE.SphereGeometry(0.013, 8, 8);
      const leftGlint = new THREE.Mesh(glintGeo, glintMat);
      leftGlint.position.set(-0.128, 0.045, 0.405);
      const rightGlint = new THREE.Mesh(glintGeo, glintMat);
      rightGlint.position.set(0.152, 0.045, 0.405);
      headGroup.add(leftGlint, rightGlint);

      // Eyebrows
      const browGeo = new THREE.BoxGeometry(0.11, 0.025, 0.03);
      const leftBrow = new THREE.Mesh(browGeo, hairMat);
      leftBrow.position.set(-0.14, 0.13, 0.37);
      leftBrow.rotation.z = 0.08;
      const rightBrow = new THREE.Mesh(browGeo, hairMat);
      rightBrow.position.set(0.14, 0.13, 0.37);
      rightBrow.rotation.z = -0.08;
      headGroup.add(leftBrow, rightBrow);

      // Smile
      const smile = new THREE.Mesh(
        new THREE.TorusGeometry(0.09, 0.016, 10, 20, Math.PI * 0.78),
        darkMetalMat,
      );
      smile.position.set(0, -0.1, 0.365);
      smile.rotation.z = Math.PI * 1.11;
      headGroup.add(smile);

      // Techie Glasses
      const glassesGroup = new THREE.Group();
      glassesGroup.position.set(0, 0.03, 0.39);
      headGroup.add(glassesGroup);

      const frameGeo = new THREE.TorusGeometry(0.105, 0.016, 12, 28);
      const leftFrame = new THREE.Mesh(frameGeo, darkMetalMat);
      leftFrame.position.x = -0.14;
      const rightFrame = new THREE.Mesh(frameGeo, darkMetalMat);
      rightFrame.position.x = 0.14;
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.018, 0.02), darkMetalMat);
      const lensGeo = new THREE.CircleGeometry(0.098, 24);
      const leftLens = new THREE.Mesh(lensGeo, lensMat);
      leftLens.position.set(-0.14, 0, -0.002);
      const rightLens = new THREE.Mesh(lensGeo, lensMat);
      rightLens.position.set(0.14, 0, -0.002);
      glassesGroup.add(leftFrame, rightFrame, bridge, leftLens, rightLens);

      // Over-ear Headphones
      const headband = new THREE.Mesh(
        new THREE.TorusGeometry(0.45, 0.032, 12, 36, Math.PI * 1.06),
        darkMetalMat,
      );
      headband.position.set(0, 0.03, 0);
      headband.rotation.z = -0.09;
      headGroup.add(headband);

      const cupGeo = new THREE.CylinderGeometry(0.125, 0.125, 0.08, 22);
      const ringGeo = new THREE.TorusGeometry(0.09, 0.012, 10, 24);
      const leftCup = new THREE.Mesh(cupGeo, darkMetalMat);
      leftCup.rotation.z = Math.PI / 2;
      leftCup.position.set(-0.44, -0.01, 0);
      const leftCupRing = new THREE.Mesh(ringGeo, accentMat);
      leftCupRing.rotation.y = Math.PI / 2;
      leftCupRing.position.set(-0.482, -0.01, 0);

      const rightCup = new THREE.Mesh(cupGeo, darkMetalMat);
      rightCup.rotation.z = Math.PI / 2;
      rightCup.position.set(0.44, -0.01, 0);
      const rightCupRing = new THREE.Mesh(ringGeo, accentMat);
      rightCupRing.rotation.y = Math.PI / 2;
      rightCupRing.position.set(0.482, -0.01, 0);

      headGroup.add(leftCup, leftCupRing, rightCup, rightCupRing);

      // --- LEFT ARM + MINI LAPTOP ---
      const leftShoulder = new THREE.Group();
      leftShoulder.position.set(-0.48, 0.34, 0.04);
      torsoGroup.add(leftShoulder);

      const leftUpperArm = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.095, 0.34, 8, 14),
        hoodieMat,
      );
      leftUpperArm.position.set(-0.04, -0.2, 0.14);
      leftUpperArm.rotation.set(-0.65, 0, -0.25);
      leftShoulder.add(leftUpperArm);

      const leftHand = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 14), skinMat);
      leftHand.position.set(-0.06, -0.34, 0.38);
      leftShoulder.add(leftHand);

      // Laptop resting on left hand / front
      const laptopGroup = new THREE.Group();
      laptopGroup.position.set(-0.34, 0.02, 0.52);
      laptopGroup.rotation.set(0.18, 0.38, -0.05);
      torsoGroup.add(laptopGroup);

      const laptopBase = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.024, 0.32), laptopBodyMat);
      laptopGroup.add(laptopBase);

      const laptopLid = new THREE.Group();
      laptopLid.position.set(0, 0.012, -0.15);
      laptopLid.rotation.x = -0.32;
      laptopGroup.add(laptopLid);

      const lidBack = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.3, 0.018), laptopBodyMat);
      lidBack.position.set(0, 0.15, 0);
      const lidScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.43, 0.25), laptopScreenMat);
      lidScreen.position.set(0, 0.15, 0.011);
      laptopLid.add(lidBack, lidScreen);

      // --- RIGHT ARM (WAVING!) ---
      const rightShoulder = new THREE.Group();
      rightShoulder.position.set(0.48, 0.34, 0.04);
      torsoGroup.add(rightShoulder);

      const rightUpperArm = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.095, 0.3, 8, 14),
        hoodieMat,
      );
      rightUpperArm.position.set(0.18, 0.08, 0.04);
      rightUpperArm.rotation.z = -1.1;
      rightShoulder.add(rightUpperArm);

      const rightElbow = new THREE.Group();
      rightElbow.position.set(0.36, 0.18, 0.08);
      rightShoulder.add(rightElbow);

      const rightForearm = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.082, 0.28, 8, 14),
        hoodieMat,
      );
      rightForearm.position.set(0.05, 0.2, 0.05);
      rightForearm.rotation.set(-0.18, 0, -0.2);
      rightElbow.add(rightForearm);

      const rightWrist = new THREE.Group();
      rightWrist.position.set(0.1, 0.39, 0.09);
      rightElbow.add(rightWrist);

      const palm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.055), skinMat);
      rightWrist.add(palm);

      // Fingers & thumb
      const fingerGeo = new THREE.CapsuleGeometry(0.016, 0.065, 6, 8);
      [-0.048, -0.016, 0.016, 0.048].forEach((fx, idx) => {
        const finger = new THREE.Mesh(fingerGeo, skinMat);
        const hOffset = idx === 0 || idx === 3 ? 0.095 : 0.11;
        finger.position.set(fx, hOffset, 0);
        rightWrist.add(finger);
      });
      const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.017, 0.05, 6, 8), skinMat);
      thumb.position.set(-0.082, 0.02, 0.015);
      thumb.rotation.z = 0.65;
      rightWrist.add(thumb);

      // Floating tech nodes (subtle AI/MLOps ambiance)
      const floaters: Array<{
        mesh: InstanceType<typeof THREE.Mesh>;
        baseY: number;
        speed: number;
        phase: number;
      }> = [];
      const floaterSpecs: Array<[number, number, number, number]> = [
        [-1.32, 1.95, -0.5, 0.08],
        [1.38, 2.05, -0.4, 0.09],
        [1.24, 0.55, 0.25, 0.065],
        [-1.25, 0.45, 0.2, 0.06],
      ];
      floaterSpecs.forEach(([x, y, z, r], i) => {
        const m = new THREE.Mesh(
          new THREE.OctahedronGeometry(r, 0),
          new THREE.MeshStandardMaterial({
            color: i % 2 === 0 ? 0xe87338 : 0x5eead4,
            wireframe: true,
            emissive: i % 2 === 0 ? 0xe87338 : 0x5eead4,
            emissiveIntensity: 0.45,
          }),
        );
        m.position.set(x, y, z);
        scene.add(m);
        floaters.push({ mesh: m, baseY: y, speed: 1.1 + i * 0.25, phase: i * 1.4 });
      });

      // Subtle glowing base ring
      const baseRing = new THREE.Mesh(
        new THREE.RingGeometry(0.75, 0.82, 48),
        new THREE.MeshBasicMaterial({
          color: 0xe87338,
          transparent: true,
          opacity: 0.3,
          side: THREE.DoubleSide,
        }),
      );
      baseRing.rotation.x = -Math.PI / 2;
      baseRing.position.set(0, 0.15, 0);
      scene.add(baseRing);

      // Pointer tracking
      let targetMouseX = 0;
      let targetMouseY = 0;
      let currentMouseX = 0;
      let currentMouseY = 0;

      const onPointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        targetMouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        targetMouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      };
      const onPointerLeave = () => {
        targetMouseX = 0;
        targetMouseY = 0;
      };

      container.addEventListener("pointermove", onPointerMove, { passive: true });
      container.addEventListener("pointerleave", onPointerLeave, { passive: true });
      cleanupFns.push(() => {
        container.removeEventListener("pointermove", onPointerMove);
        container.removeEventListener("pointerleave", onPointerLeave);
      });

      // Resize handling
      resizeObserver = new ResizeObserver((entries) => {
        const entry = entries[0];
        if (!entry) return;
        const w = Math.max(1, entry.contentRect.width);
        const h = Math.max(1, entry.contentRect.height);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      });
      resizeObserver.observe(container);

      const clock = new THREE.Clock();
      setReady(true);

      const animate = () => {
        if (disposed) return;
        rafId = requestAnimationFrame(animate);

        const t = clock.getElapsedTime();
        const boostActive = hoveredRef.current || performance.now() < waveBoostRef.current;

        currentMouseX += (targetMouseX - currentMouseX) * 0.08;
        currentMouseY += (targetMouseY - currentMouseY) * 0.08;

        // Gentle breathing & idle sway
        avatar.position.y = -0.15 + Math.sin(t * 2.0) * 0.025;
        torsoGroup.rotation.y = currentMouseX * 0.22 + Math.sin(t * 1.1) * 0.04;
        torsoGroup.rotation.x = currentMouseY * 0.06;

        // Head follows cursor + slight friendly tilt
        headGroup.rotation.y = currentMouseX * 0.34;
        headGroup.rotation.x = currentMouseY * 0.18 + Math.sin(t * 1.6) * 0.03;
        headGroup.rotation.z = -0.05 + Math.sin(t * 2.2) * 0.03;

        // Periodic natural blink
        const blinkCycle = t % 4.2;
        const blinkScale = blinkCycle > 4.02 ? 0.1 : 1;
        leftEye.scale.y = blinkScale;
        rightEye.scale.y = blinkScale;

        // Waving right arm!
        const waveSpeed = boostActive ? 6.8 : 4.2;
        const waveAmp = boostActive ? 0.42 : 0.32;
        rightShoulder.rotation.z = 0.08 + Math.sin(t * waveSpeed) * 0.08;
        rightElbow.rotation.z = Math.sin(t * waveSpeed) * waveAmp;
        rightWrist.rotation.z = Math.sin(t * waveSpeed - 0.5) * 0.28;

        // Floating geometric nodes
        floaters.forEach((f) => {
          f.mesh.position.y = f.baseY + Math.sin(t * f.speed + f.phase) * 0.09;
          f.mesh.rotation.x += 0.01;
          f.mesh.rotation.y += 0.014;
        });

        renderer.render(scene, camera);
      };

      animate();

      cleanupFns.push(() => {
        cancelAnimationFrame(rafId);
        resizeObserver?.disconnect();
        scene.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry?.dispose();
            if (Array.isArray(obj.material)) {
              obj.material.forEach((m) => m.dispose());
            } else {
              obj.material?.dispose();
            }
          }
        });
        renderer.dispose();
        renderer.domElement.remove();
      });
    })();

    return () => {
      disposed = true;
      cleanupFns.forEach((fn) => fn());
    };
  }, []);

  return (
    <div
      className="relative aspect-square w-full overflow-hidden rounded-[1.25rem] bg-[radial-gradient(circle_at_50%_38%,oklch(0.25_0.025_47_/_55%),oklch(0.14_0.006_285)_78%)] select-none"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => setWaveBoostUntil(performance.now() + 2400)}
      role="img"
      aria-label="Interactive 3D techie avatar of Kushagra Bhargava waving hello"
    >
      <div ref={containerRef} className="h-full w-full cursor-pointer" />

      {!ready && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center font-mono text-xs text-muted-foreground">
          Loading 3D avatar…
        </div>
      )}

      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-background/75 px-3 py-1 font-mono text-[10px] tracking-[0.08em] text-foreground uppercase backdrop-blur-md">
          <span className="size-1.5 rounded-full bg-primary" />
          Shipping @ 3am
        </span>
        <span className="rounded-full border border-hairline bg-background/75 px-2.5 py-1 font-mono text-[10px] text-muted-foreground backdrop-blur-md">
          {hovered ? "Hey! 👋" : "Wave back 👋"}
        </span>
      </div>
    </div>
  );
}
