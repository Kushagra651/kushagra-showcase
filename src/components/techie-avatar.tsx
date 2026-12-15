import { useEffect, useRef, useState } from "react";

/**
 * Interactive Three.js 3D Satoru Gojo character bust with Limitless / Six Eyes toggle.
 * Dynamically imports `three` inside `useEffect` so SSR/Nitro builds never touch WebGL/window.
 */
export function TechieAvatar() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [ready, setReady] = useState(false);
  const [sixEyes, setSixEyes] = useState(false);
  const sixEyesRef = useRef(false);

  useEffect(() => {
    sixEyesRef.current = sixEyes;
  }, [sixEyes]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let rafId = 0;
    let isVisible = true;
    let resizeObserver: ResizeObserver | null = null;
    let intersectionObserver: IntersectionObserver | null = null;
    const cleanupFns: Array<() => void> = [];

    void (async () => {
      const THREE = await import("three");
      if (disposed || !containerRef.current) return;

      const width = container.clientWidth || 340;
      const height = container.clientHeight || 360;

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
      renderer.toneMappingExposure = 1.15;
      renderer.domElement.style.display = "block";
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();

      const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
      camera.position.set(0, 1.28, 4.35);
      camera.lookAt(0, 1.02, 0);

      // Lighting: cool Limitless cyan + warm portfolio ember rim + Hollow Purple core
      const ambient = new THREE.AmbientLight(0xdbeafe, 0.88);
      scene.add(ambient);

      const keyLight = new THREE.DirectionalLight(0xffffff, 1.65);
      keyLight.position.set(2.5, 4.2, 3.8);
      scene.add(keyLight);

      const cyanRim = new THREE.PointLight(0x38bdf8, 4.2, 10);
      cyanRim.position.set(-2.3, 2.5, -1.6);
      scene.add(cyanRim);

      const emberRim = new THREE.PointLight(0xe87338, 2.4, 9);
      emberRim.position.set(2.4, 1.4, -1.8);
      scene.add(emberRim);

      const eyeGlowLight = new THREE.PointLight(0x38bdf8, 0, 2.2);
      eyeGlowLight.position.set(0, 1.62, 0.75);
      scene.add(eyeGlowLight);

      const purpleLight = new THREE.PointLight(0xa855f7, 2.6, 4.5);
      purpleLight.position.set(0.62, 1.15, 0.9);
      scene.add(purpleLight);

      // Root character group
      const root = new THREE.Group();
      root.position.y = -0.18;
      scene.add(root);

      // Materials
      const skinMat = new THREE.MeshStandardMaterial({
        color: 0xf3d2c1,
        roughness: 0.56,
        metalness: 0.03,
      });
      const hairMat = new THREE.MeshStandardMaterial({
        color: 0xf1f5f9,
        roughness: 0.48,
        metalness: 0.08,
        emissive: 0xbae6fd,
        emissiveIntensity: 0.08,
      });
      const uniformMat = new THREE.MeshStandardMaterial({
        color: 0x111524,
        roughness: 0.72,
        metalness: 0.14,
      });
      const blindfoldMat = new THREE.MeshStandardMaterial({
        color: 0x090b10,
        roughness: 0.82,
        metalness: 0.08,
        transparent: true,
        opacity: 1,
      });
      const goldMat = new THREE.MeshStandardMaterial({
        color: 0xfbbf24,
        roughness: 0.25,
        metalness: 0.85,
      });
      const eyeIrisMat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x7dd3fc,
        emissiveIntensity: 1.5,
        roughness: 0.15,
      });
      const whiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const darkLineMat = new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        roughness: 0.4,
      });

      // --- TORSO & JUJUTSU HIGH UNIFORM ---
      const torsoGroup = new THREE.Group();
      torsoGroup.position.set(0, 0.72, 0);
      root.add(torsoGroup);

      const torso = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.48, 0.96, 28),
        uniformMat,
      );
      torso.scale.set(1.12, 1, 0.72);
      torsoGroup.add(torso);

      // Shoulders
      const shoulderGeo = new THREE.SphereGeometry(0.18, 18, 16);
      const leftShoulder = new THREE.Mesh(shoulderGeo, uniformMat);
      leftShoulder.position.set(-0.48, 0.36, 0);
      const rightShoulder = new THREE.Mesh(shoulderGeo, uniformMat);
      rightShoulder.position.set(0.48, 0.36, 0);
      torsoGroup.add(leftShoulder, rightShoulder);

      // High-necked standing collar (signature Gojo uniform)
      const highCollar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.25, 0.28, 28, 1, true),
        uniformMat,
      );
      highCollar.material = uniformMat.clone();
      highCollar.material.side = THREE.DoubleSide;
      highCollar.position.set(0, 0.56, 0.01);
      torsoGroup.add(highCollar);

      // Collar rim + gold button
      const collarRim = new THREE.Mesh(
        new THREE.TorusGeometry(0.24, 0.025, 12, 28),
        uniformMat,
      );
      collarRim.rotation.x = Math.PI / 2;
      collarRim.position.set(0, 0.7, 0.01);
      torsoGroup.add(collarRim);

      const button = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.02, 16), goldMat);
      button.rotation.x = Math.PI / 2;
      button.position.set(0.08, 0.46, 0.25);
      torsoGroup.add(button);

      // Left arm (relaxed at side)
      const leftArm = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.11, 0.46, 8, 16),
        uniformMat,
      );
      leftArm.position.set(-0.54, 0.08, 0.04);
      leftArm.rotation.z = 0.14;
      torsoGroup.add(leftArm);

      // Right arm (raised toward Limitless / Hollow Purple orb)
      const rightUpperArm = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.105, 0.34, 8, 16),
        uniformMat,
      );
      rightUpperArm.position.set(0.54, 0.2, 0.16);
      rightUpperArm.rotation.z = -0.35;
      rightUpperArm.rotation.x = -0.55;
      torsoGroup.add(rightUpperArm);

      const rightForearm = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.095, 0.32, 8, 16),
        uniformMat,
      );
      rightForearm.position.set(0.6, 0.36, 0.45);
      rightForearm.rotation.z = 0.18;
      rightForearm.rotation.x = -0.75;
      torsoGroup.add(rightForearm);

      const rightHand = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 14), skinMat);
      rightHand.position.set(0.56, 0.48, 0.68);
      torsoGroup.add(rightHand);

      // --- NECK & HEAD ---
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.145, 0.22, 18), skinMat);
      neck.position.set(0, 0.56, 0);
      torsoGroup.add(neck);

      const headGroup = new THREE.Group();
      headGroup.position.set(0, 0.94, 0.02);
      torsoGroup.add(headGroup);

      // Sculpted anime jawline/head
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.39, 32, 28), skinMat);
      head.scale.set(0.92, 1.05, 0.9);
      headGroup.add(head);

      const chin = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.24, 24), skinMat);
      chin.rotation.x = Math.PI;
      chin.position.set(0, -0.27, 0.06);
      chin.scale.set(0.95, 0.85, 0.82);
      headGroup.add(chin);

      // Ears
      const earGeo = new THREE.SphereGeometry(0.075, 14, 14);
      const leftEar = new THREE.Mesh(earGeo, skinMat);
      leftEar.scale.set(0.6, 1.1, 0.8);
      leftEar.position.set(-0.36, -0.02, -0.01);
      const rightEar = new THREE.Mesh(earGeo, skinMat);
      rightEar.scale.set(0.6, 1.1, 0.8);
      rightEar.position.set(0.36, -0.02, -0.01);
      headGroup.add(leftEar, rightEar);

      // Six Eyes (revealed when blindfold lifts)
      const eyeScleraGeo = new THREE.SphereGeometry(0.062, 16, 16);
      const leftSclera = new THREE.Mesh(eyeScleraGeo, whiteMat);
      leftSclera.scale.set(1.15, 0.72, 0.5);
      leftSclera.position.set(-0.13, 0.03, 0.315);

      const rightSclera = new THREE.Mesh(eyeScleraGeo, whiteMat);
      rightSclera.scale.set(1.15, 0.72, 0.5);
      rightSclera.position.set(0.13, 0.03, 0.315);

      const irisGeo = new THREE.SphereGeometry(0.038, 16, 16);
      const leftIris = new THREE.Mesh(irisGeo, eyeIrisMat);
      leftIris.scale.set(1, 1, 0.5);
      leftIris.position.set(-0.13, 0.03, 0.338);

      const rightIris = new THREE.Mesh(irisGeo, eyeIrisMat);
      rightIris.scale.set(1, 1, 0.5);
      rightIris.position.set(0.13, 0.03, 0.338);

      const catchGeo = new THREE.SphereGeometry(0.013, 10, 10);
      const leftCatch = new THREE.Mesh(catchGeo, whiteMat);
      leftCatch.position.set(-0.118, 0.044, 0.355);
      const rightCatch = new THREE.Mesh(catchGeo, whiteMat);
      rightCatch.position.set(0.142, 0.044, 0.355);

      headGroup.add(leftSclera, rightSclera, leftIris, rightIris, leftCatch, rightCatch);

      // Signature smirk
      const smirk = new THREE.Mesh(
        new THREE.TorusGeometry(0.075, 0.012, 10, 20, Math.PI * 0.65),
        darkLineMat,
      );
      smirk.position.set(0.01, -0.15, 0.33);
      smirk.rotation.z = Math.PI * 1.15;
      headGroup.add(smirk);

      // Signature Black Blindfold
      const blindfoldGroup = new THREE.Group();
      const blindfoldBand = new THREE.Mesh(
        new THREE.CylinderGeometry(0.388, 0.388, 0.21, 32, 1, false),
        blindfoldMat,
      );
      blindfoldBand.scale.set(0.95, 1, 0.94);
      blindfoldBand.position.set(0, 0.055, 0.005);
      blindfoldGroup.add(blindfoldBand);
      headGroup.add(blindfoldGroup);

      // --- GOJO SPIKY SNOW-WHITE HAIR ---
      const hairGroup = new THREE.Group();
      headGroup.add(hairGroup);

      const hairBase = new THREE.Mesh(
        new THREE.SphereGeometry(0.41, 28, 22, 0, Math.PI * 2, 0, Math.PI * 0.56),
        hairMat,
      );
      hairBase.position.set(0, 0.06, -0.02);
      hairBase.rotation.x = -0.18;
      hairGroup.add(hairBase);

      // [x, y, z, radius, height, rotX, rotZ]
      const spikes: Array<[number, number, number, number, number, number, number]> = [
        [0, 0.48, 0.06, 0.14, 0.44, 0.15, 0],
        [-0.14, 0.45, 0.1, 0.12, 0.4, 0.22, 0.34],
        [0.14, 0.46, 0.1, 0.12, 0.42, 0.2, -0.32],
        [-0.26, 0.38, 0.04, 0.11, 0.36, 0.08, 0.62],
        [0.26, 0.38, 0.04, 0.11, 0.36, 0.08, -0.62],
        [0, 0.44, -0.14, 0.14, 0.42, -0.35, 0.05],
        [-0.18, 0.4, -0.15, 0.12, 0.38, -0.38, 0.42],
        [0.18, 0.4, -0.15, 0.12, 0.38, -0.38, -0.42],
        [-0.32, 0.25, -0.08, 0.1, 0.32, -0.12, 0.88],
        [0.32, 0.25, -0.08, 0.1, 0.32, -0.12, -0.88],
        [-0.08, 0.35, 0.24, 0.09, 0.28, 0.48, 0.22],
        [0.09, 0.36, 0.24, 0.09, 0.3, 0.46, -0.2],
        [0, 0.3, -0.32, 0.13, 0.34, -0.78, 0],
        [-0.2, 0.24, -0.3, 0.11, 0.3, -0.72, 0.4],
        [0.2, 0.24, -0.3, 0.11, 0.3, -0.72, -0.4],
      ];

      spikes.forEach(([x, y, z, r, h, rx, rz]) => {
        const spike = new THREE.Mesh(new THREE.ConeGeometry(r, h, 10), hairMat);
        spike.position.set(x, y, z);
        spike.rotation.set(rx, 0, rz);
        hairGroup.add(spike);
      });

      // --- LIMITLESS: HOLLOW PURPLE + BLUE & RED ORBS ---
      const limitlessGroup = new THREE.Group();
      limitlessGroup.position.set(0.62, 1.32, 0.72);
      root.add(limitlessGroup);

      const purpleCore = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 24, 24),
        new THREE.MeshBasicMaterial({ color: 0xe9d5ff }),
      );
      const purpleAura = new THREE.Mesh(
        new THREE.SphereGeometry(0.17, 24, 24),
        new THREE.MeshBasicMaterial({
          color: 0xa855f7,
          transparent: true,
          opacity: 0.45,
        }),
      );
      limitlessGroup.add(purpleCore, purpleAura);

      const blueOrb = new THREE.Mesh(
        new THREE.SphereGeometry(0.055, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8 }),
      );
      const redOrb = new THREE.Mesh(
        new THREE.SphereGeometry(0.055, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0xf43f5e }),
      );
      limitlessGroup.add(blueOrb, redOrb);

      // --- INFINITY DOMAIN RINGS ---
      const ringMat1 = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.38,
      });
      const ringMat2 = new THREE.MeshBasicMaterial({
        color: 0xa855f7,
        transparent: true,
        opacity: 0.32,
      });
      const infinityRing1 = new THREE.Mesh(
        new THREE.TorusGeometry(1.18, 0.01, 10, 64),
        ringMat1,
      );
      infinityRing1.position.set(0, 1.25, -0.45);

      const infinityRing2 = new THREE.Mesh(
        new THREE.TorusGeometry(1.36, 0.008, 10, 64),
        ringMat2,
      );
      infinityRing2.position.set(0, 1.25, -0.5);

      root.add(infinityRing1, infinityRing2);

      // --- CURSED ENERGY PARTICLES ---
      const particleCount = 46;
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        const angle = (i / particleCount) * Math.PI * 2;
        const radius = 0.8 + Math.random() * 0.9;
        positions[i * 3] = Math.cos(angle) * radius;
        positions[i * 3 + 1] = 0.2 + Math.random() * 2.2;
        positions[i * 3 + 2] = Math.sin(angle) * radius * 0.6 - 0.1;
      }
      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const particleMat = new THREE.PointsMaterial({
        color: 0x7dd3fc,
        size: 0.032,
        transparent: true,
        opacity: 0.72,
      });
      const particles = new THREE.Points(particleGeo, particleMat);
      root.add(particles);

      // Pointer tracking for responsive parallax
      let targetX = 0;
      let targetY = 0;
      let currentX = 0;
      let currentY = 0;

      const onPointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        targetX = Math.max(-1, Math.min(1, nx));
        targetY = Math.max(-1, Math.min(1, ny));
      };

      const onPointerLeave = () => {
        targetX = 0;
        targetY = 0;
      };

      container.addEventListener("pointermove", onPointerMove, { passive: true });
      container.addEventListener("pointerleave", onPointerLeave, { passive: true });
      cleanupFns.push(() => {
        container.removeEventListener("pointermove", onPointerMove);
        container.removeEventListener("pointerleave", onPointerLeave);
      });

      const handleResize = () => {
        if (!containerRef.current || disposed) return;
        const w = containerRef.current.clientWidth || 340;
        const h = containerRef.current.clientHeight || 360;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      if (typeof ResizeObserver !== "undefined") {
        resizeObserver = new ResizeObserver(handleResize);
        resizeObserver.observe(container);
      } else {
        window.addEventListener("resize", handleResize);
        cleanupFns.push(() => window.removeEventListener("resize", handleResize));
      }

      if (typeof IntersectionObserver !== "undefined") {
        intersectionObserver = new IntersectionObserver(
          (entries) => {
            isVisible = entries[0]?.isIntersecting ?? true;
          },
          { threshold: 0.05 },
        );
        intersectionObserver.observe(container);
      }

      const clock = new THREE.Clock();
      let blindfoldProgress = 0;

      const animate = () => {
        if (disposed) return;
        rafId = requestAnimationFrame(animate);
        if (!isVisible || document.hidden) return;

        const t = clock.getElapsedTime();

        // Smooth pointer damping
        currentX += (targetX - currentX) * 0.08;
        currentY += (targetY - currentY) * 0.08;

        // Idle breathing + parallax
        root.position.y = -0.18 + Math.sin(t * 1.8) * 0.025;
        torsoGroup.rotation.y = currentX * 0.24 + Math.sin(t * 0.8) * 0.04;
        torsoGroup.rotation.x = currentY * 0.08;
        headGroup.rotation.y = currentX * 0.3;
        headGroup.rotation.x = currentY * 0.16;

        // Smooth Six Eyes / Blindfold transition
        const goal = sixEyesRef.current ? 1 : 0;
        blindfoldProgress += (goal - blindfoldProgress) * 0.12;
        blindfoldGroup.position.y = blindfoldProgress * 0.34;
        blindfoldMat.opacity = Math.max(0, 1 - blindfoldProgress * 1.15);
        blindfoldGroup.visible = blindfoldMat.opacity > 0.02;
        eyeGlowLight.intensity = blindfoldProgress * 2.6;
        eyeIrisMat.emissiveIntensity = 1.2 + blindfoldProgress * 1.6;

        // Hollow Purple + orbiting Blue/Red orbs
        const orbitAngle = t * 2.4;
        blueOrb.position.set(
          Math.cos(orbitAngle) * 0.23,
          Math.sin(orbitAngle * 1.3) * 0.1,
          Math.sin(orbitAngle) * 0.23,
        );
        redOrb.position.set(
          Math.cos(orbitAngle + Math.PI) * 0.23,
          Math.sin(orbitAngle * 1.3 + Math.PI) * 0.1,
          Math.sin(orbitAngle + Math.PI) * 0.23,
        );
        const pulse = 1 + Math.sin(t * 3.8) * 0.1;
        purpleAura.scale.setScalar(pulse);
        limitlessGroup.position.y = 1.32 + Math.sin(t * 2.1) * 0.035;

        // Infinity rings rotation
        infinityRing1.rotation.z = t * 0.35;
        infinityRing1.rotation.x = Math.sin(t * 0.6) * 0.22 + currentY * 0.2;
        infinityRing1.rotation.y = currentX * 0.25;

        infinityRing2.rotation.z = -t * 0.28;
        infinityRing2.rotation.y = Math.cos(t * 0.5) * 0.26 + currentX * 0.2;

        particles.rotation.y = t * 0.16;

        renderer.render(scene, camera);
      };

      setReady(true);
      animate();

      cleanupFns.push(() => {
        cancelAnimationFrame(rafId);
        resizeObserver?.disconnect();
        intersectionObserver?.disconnect();
        scene.traverse((obj) => {
          if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
            obj.geometry?.dispose();
            const mat = obj.material;
            if (Array.isArray(mat)) {
              mat.forEach((m) => m.dispose());
            } else {
              mat?.dispose();
            }
          }
        });
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      });
    })();

    return () => {
      disposed = true;
      cleanupFns.forEach((fn) => fn());
    };
  }, []);

  return (
    <div className="relative flex flex-col items-center">
      <div
        ref={containerRef}
        onClick={() => setSixEyes((prev) => !prev)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setSixEyes((prev) => !prev);
          }
        }}
        aria-label="Interactive 3D Satoru Gojo model. Click to toggle Six Eyes."
        className={`relative h-[300px] w-full cursor-pointer overflow-hidden rounded-2xl transition-opacity duration-500 sm:h-[340px] ${
          ready ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(56, 189, 248, 0.14), rgba(168, 85, 247, 0.08) 45%, transparent 72%)",
        }}
      />
      <div className="mt-2 flex w-full items-center justify-between px-2 pb-1">
        <span className="font-mono text-[11px] tracking-[0.06em] text-muted-foreground uppercase">
          {sixEyes ? "Six Eyes: Active" : "Limitless: Blindfold"}
        </span>
        <button
          type="button"
          onClick={() => setSixEyes((prev) => !prev)}
          className="rounded-full border border-hairline bg-background/80 px-3 py-1 font-mono text-[11px] text-foreground transition-colors hover:border-primary hover:text-primary"
        >
          {sixEyes ? "Blindfold On" : "Unleash Six Eyes"}
        </button>
      </div>
    </div>
  );
}
