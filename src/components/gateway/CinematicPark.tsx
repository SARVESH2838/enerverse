"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import styles from "./CinematicPark.module.css";

function createCurvedBladeGeometry(): THREE.ExtrudeGeometry {
  /*
   * A true concave C-profile traced around the reference blade:
   * broad outer bow, inward upper/lower tips, and a deep inner curve.
   */
  const shape = new THREE.Shape();

  shape.moveTo(-0.18, 0.96);
  shape.bezierCurveTo(0.34, 0.9, 0.68, 0.5, 0.7, 0);
  shape.bezierCurveTo(0.68, -0.5, 0.34, -0.9, -0.18, -0.96);

  shape.lineTo(-0.43, -0.73);
  shape.bezierCurveTo(-0.03, -0.59, 0.18, -0.31, 0.2, 0);
  shape.bezierCurveTo(0.18, 0.31, -0.03, 0.59, -0.43, 0.73);
  shape.closePath();

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.18,
    steps: 1,
    curveSegments: 32,
    bevelEnabled: true,
    bevelSegments: 5,
    bevelSize: 0.045,
    bevelThickness: 0.045,
  });

  geometry.center();
  geometry.computeVertexNormals();

  return geometry;
}

function createRadialArm(
  length: number,
  radius: number,
  material: THREE.Material,
): THREE.Mesh {
  const geometry = new THREE.CylinderGeometry(radius, radius, length, 18);
  const arm = new THREE.Mesh(geometry, material);

  // CylinderGeometry is vertical by default. Rotate it into the X direction.
  arm.rotation.z = Math.PI / 2;
  arm.position.x = length / 2;

  return arm;
}

function createWindmillModel(): {
  model: THREE.Group;
  rotor: THREE.Group;
  animatedMaterials: THREE.MeshStandardMaterial[];
} {
  const model = new THREE.Group();
  model.rotation.y = -0.22;
  model.position.y = -0.16;

  const whiteMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#f7faf8"),
    roughness: 0.3,
    metalness: 0.08,
  });

  const shadedWhiteMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#dce5df"),
    roughness: 0.37,
    metalness: 0.1,
  });

  const edgeMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#b9c6be"),
    roughness: 0.4,
    metalness: 0.14,
  });

  const glowMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color("#f4f6f4"),
    emissive: new THREE.Color("#ffffff"),
    emissiveIntensity: 0,
    roughness: 0.35,
    metalness: 0.03,
  });

  /* ---------------- Rotor ---------------- */

  const rotor = new THREE.Group();
  rotor.position.y = 1.45;
  model.add(rotor);

  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.105, 0.105, 2.15, 28),
    shadedWhiteMaterial,
  );
  shaft.position.y = 0;
  rotor.add(shaft);

  const hub = new THREE.Mesh(
    new THREE.SphereGeometry(0.17, 28, 20),
    whiteMaterial,
  );
  hub.position.y = 0;
  rotor.add(hub);

  const bladeGeometry = createCurvedBladeGeometry();
  const bladeRadius = 0.69;
  const armLength = 0.68;

  for (let index = 0; index < 6; index += 1) {
    const angle = (index / 6) * Math.PI * 2;
    const bladeHolder = new THREE.Group();

    bladeHolder.rotation.y = angle;

    const blade = new THREE.Mesh(bladeGeometry, [
      whiteMaterial,
      shadedWhiteMaterial,
    ]);

    blade.scale.set(0.69, 1.06, 0.92);
    blade.position.set(bladeRadius, 0, 0);
    blade.rotation.y = Math.PI / 2;
    blade.castShadow = false;
    blade.receiveShadow = false;

    /*
     * Two rigid arms make the rotor read as a genuine six-blade assembly
     * from every rotation angle, matching the physical prototype.
     */
    const upperArm = createRadialArm(armLength, 0.035, edgeMaterial);
    upperArm.position.y = 0.46;

    const lowerArm = createRadialArm(armLength, 0.035, edgeMaterial);
    lowerArm.position.y = -0.46;

    bladeHolder.add(upperArm, lowerArm, blade);
    rotor.add(bladeHolder);
  }

  const upperCollar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.17, 0.17, 0.11, 28),
    whiteMaterial,
  );
  upperCollar.position.y = 1.07;
  rotor.add(upperCollar);

  const lowerCollar = upperCollar.clone();
  lowerCollar.position.y = -1.07;
  rotor.add(lowerCollar);

  /* ---------------- Bearing and tower ---------------- */

  const bearing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.22, 0.22, 28),
    edgeMaterial,
  );
  bearing.position.y = 0.27;
  model.add(bearing);

  const tower = new THREE.Mesh(
    new THREE.CylinderGeometry(0.115, 0.145, 1.8, 30),
    whiteMaterial,
  );
  tower.position.y = -0.73;
  model.add(tower);

  const energyCore = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.018, 1.55, 16),
    glowMaterial,
  );
  energyCore.position.set(0.01, -0.7, 0.126);
  model.add(energyCore);

  const platform = new THREE.Mesh(
    new THREE.CylinderGeometry(0.34, 0.36, 0.14, 32),
    shadedWhiteMaterial,
  );
  platform.position.y = -1.68;
  model.add(platform);

  const lowerTower = new THREE.Mesh(
    new THREE.CylinderGeometry(0.17, 0.21, 0.5, 28),
    whiteMaterial,
  );
  lowerTower.position.y = -1.98;
  model.add(lowerTower);

  const baseTop = new THREE.Mesh(
    new THREE.CylinderGeometry(0.48, 0.55, 0.14, 36),
    shadedWhiteMaterial,
  );
  baseTop.position.y = -2.24;
  model.add(baseTop);

  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.68, 0.76, 0.12, 40),
    whiteMaterial,
  );
  base.position.y = -2.38;
  model.add(base);

  const groundCollar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.82, 0.82, 0.05, 40),
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#eef2ee"),
      roughness: 0.95,
      metalness: 0.02,
    }),
  );
  groundCollar.position.y = -2.46;
  model.add(groundCollar);

  const groundShadow = new THREE.Mesh(
    new THREE.CylinderGeometry(0.92, 0.98, 0.02, 40),
    new THREE.MeshStandardMaterial({
      color: new THREE.Color("#cfd8d1"),
      transparent: true,
      opacity: 0.22,
      roughness: 1,
      metalness: 0,
    }),
  );
  groundShadow.position.y = -2.5;
  model.add(groundShadow);

  model.scale.setScalar(0.93);

  return {
    model,
    rotor,
    animatedMaterials: [glowMaterial],
  };
}

function Windmill3D() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;

    if (!mount) {
      return;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const scene = new THREE.Scene();

    const camera = new THREE.OrthographicCamera(
      -1.42,
      1.42,
      2.95,
      -2.95,
      0.1,
      100,
    );

    camera.position.set(4.2, 1.15, 6.6);
    camera.lookAt(0, -0.05, 0);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
      premultipliedAlpha: true,
    });

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.className = styles.windmillCanvas;

    mount.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xffffff, 0xa9b8ae, 2.35));

    const keyLight = new THREE.DirectionalLight(0xffffff, 3.4);
    keyLight.position.set(-4, 6, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe8efe9, 0);
    rimLight.position.set(5, 2, -4);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xe3ebe5, 1.25);
    fillLight.position.set(3, -1, 5);
    scene.add(fillLight);

    const { model, rotor, animatedMaterials } = createWindmillModel();
    scene.add(model);

    const clock = new THREE.Clock();
    let animationFrame = 0;
    let disposed = false;

    const resize = () => {
      const width = Math.max(mount.clientWidth, 1);
      const height = Math.max(mount.clientHeight, 1);

      renderer.setSize(width, height, false);

      const targetAspect = width / height;
      const viewHeight = 5.9;
      const viewWidth = viewHeight * targetAspect;

      camera.left = -viewWidth / 2;
      camera.right = viewWidth / 2;
      camera.top = viewHeight / 2;
      camera.bottom = -viewHeight / 2;
      camera.updateProjectionMatrix();

      renderer.render(scene, camera);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(mount);
    resize();

    const render = () => {
      if (disposed) {
        return;
      }

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      if (!reduceMotion && document.visibilityState === "visible") {
        // Same calm, continuous speed as the approved animation.
        rotor.rotation.y += delta * 0.9;
      }

      animatedMaterials.forEach((material) => {
        material.emissiveIntensity = 0;
      });

      renderer.render(scene, camera);
      animationFrame = requestAnimationFrame(render);
    };

    render();

    return () => {
      disposed = true;
      cancelAnimationFrame(animationFrame);
      observer.disconnect();

      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();

          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];

          materials.forEach((material) => material.dispose());
        }
      });

      renderer.dispose();
      renderer.forceContextLoss();

      if (renderer.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className={styles.windmill3d} />;
}

export default function CinematicPark() {
  return (
    <div className={styles.scene} aria-hidden="true">
      <img
        src="/images/enerverse-park-no-windmill-fixed.png"
        alt=""
        className={styles.parkImage}
        draggable={false}
      />

      <div className={styles.leftReadabilityFade} />
      <div className={styles.cardReadabilityFade} />
      <div className={styles.bottomBlend} />

      <div className={styles.windmillPosition}>
        <Windmill3D />
      </div>
    </div>
  );
}