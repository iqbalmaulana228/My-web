import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const makeMaterial = (color, roughness = 0.62, metalness = 0.08) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness });

function addMesh(parent, geometry, material, position, rotation = [0, 0, 0]) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(position[0], position[1], position[2]);
  mesh.rotation.set(rotation[0], rotation[1], rotation[2]);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function addBox(parent, size, material, position, rotation = [0, 0, 0]) {
  return addMesh(
    parent,
    new THREE.BoxGeometry(size[0], size[1], size[2]),
    material,
    position,
    rotation
  );
}

function addCapsule(parent, radius, length, material, position, rotation = [0, 0, 0]) {
  return addMesh(
    parent,
    new THREE.CapsuleGeometry(radius, length, 5, 12),
    material,
    position,
    rotation
  );
}

function buildCourier(scene) {
  const rig = new THREE.Group();
  scene.add(rig);

  const black = makeMaterial('#111316', 0.48, 0.22);
  const charcoal = makeMaterial('#25292d', 0.72, 0.04);
  const slate = makeMaterial('#41474c', 0.66, 0.12);
  const lime = makeMaterial('#d4ff00', 0.34, 0.08);
  const orange = makeMaterial('#ff5500', 0.42, 0.08);
  const fabric = makeMaterial('#747b7f', 0.88, 0);
  const rubber = makeMaterial('#08090a', 0.94, 0);
  const visor = new THREE.MeshPhysicalMaterial({
    color: '#080c0d',
    roughness: 0.12,
    metalness: 0.48,
    clearcoat: 1,
    clearcoatRoughness: 0.1
  });
  const glow = new THREE.MeshBasicMaterial({ color: '#d4ff00' });
  const orangeGlow = new THREE.MeshBasicMaterial({ color: '#ff5500' });

  const backpack = new THREE.Group();
  backpack.position.set(0.31, 1.72, -0.3);
  backpack.rotation.z = -0.08;
  rig.add(backpack);
  addBox(backpack, [0.58, 0.78, 0.28], black, [0, 0, 0]);
  addBox(backpack, [0.48, 0.16, 0.31], orange, [0, 0.22, 0.02]);
  addBox(backpack, [0.42, 0.12, 0.31], lime, [0, -0.22, 0.02]);
  addBox(backpack, [0.18, 0.43, 0.03], slate, [0, 0, 0.16]);

  const legs = new THREE.Group();
  rig.add(legs);
  [-0.2, 0.2].forEach((x, index) => {
    const leg = new THREE.Group();
    leg.position.set(x, 0.86, 0);
    legs.add(leg);
    addCapsule(leg, 0.145, 0.54, black, [0, -0.23, 0], [0, 0, index ? -0.035 : 0.035]);
    addBox(leg, [0.24, 0.34, 0.27], charcoal, [0, -0.27, 0.04], [0, 0, index ? -0.04 : 0.04]);
    addBox(leg, [0.28, 0.14, 0.42], rubber, [0, -0.59, 0.1]);
    addBox(leg, [0.2, 0.045, 0.025], lime, [0, -0.52, 0.32]);
    addBox(leg, [0.06, 0.24, 0.28], slate, [index ? -0.11 : 0.11, -0.23, 0.16]);
  });

  const torso = new THREE.Group();
  torso.position.set(0, 1.56, 0);
  rig.add(torso);
  addCapsule(torso, 0.42, 0.58, charcoal, [0, 0, 0]);
  addBox(torso, [0.7, 0.62, 0.16], black, [0, 0.01, 0.32]);
  addBox(torso, [0.38, 0.58, 0.08], slate, [0, -0.005, 0.42]);
  addBox(torso, [0.39, 0.12, 0.1], lime, [0, 0.22, 0.48]);
  addBox(torso, [0.13, 0.4, 0.06], orange, [-0.22, -0.02, 0.49], [0, 0, -0.24]);
  addBox(torso, [0.16, 0.12, 0.08], rubber, [0.2, -0.29, 0.45]);
  addBox(torso, [0.29, 0.1, 0.09], orange, [0.2, -0.3, 0.5]);
  addBox(torso, [0.13, 0.11, 0.05], lime, [0.2, -0.3, 0.56]);

  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.045, 8, 36), black);
  belt.position.set(0, -0.35, 0.01);
  belt.rotation.x = Math.PI / 2;
  torso.add(belt);

  const arms = [];
  [-1, 1].forEach((side, index) => {
    const arm = new THREE.Group();
    arm.position.set(side * 0.43, 0.22, 0);
    torso.add(arm);
    arm.rotation.z = side * -0.24;
    addCapsule(arm, 0.145, 0.35, charcoal, [side * 0.035, -0.22, 0]);
    addBox(arm, [0.27, 0.2, 0.28], slate, [side * 0.045, -0.03, 0.02], [0, 0, side * 0.13]);
    addBox(arm, [0.29, 0.12, 0.29], black, [side * 0.04, -0.38, 0.02]);
    addCapsule(arm, 0.12, 0.29, black, [side * 0.08, -0.58, 0.015], [0, 0, side * 0.06]);
    addBox(arm, [0.13, 0.19, 0.16], lime, [side * 0.09, -0.82, 0.08]);
    addBox(arm, [0.12, 0.09, 0.07], orange, [side * 0.1, -0.85, 0.16]);
    arms.push(arm);
  });

  const neck = addCapsule(torso, 0.13, 0.1, black, [0, 0.48, 0]);
  neck.rotation.x = 0.03;

  const head = new THREE.Group();
  head.position.set(0, 2.38, 0.025);
  rig.add(head);
  addMesh(head, new THREE.SphereGeometry(0.36, 24, 18), fabric, [0, 0, 0]);
  addMesh(head, new THREE.SphereGeometry(0.39, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.64), black, [0, 0.11, -0.01]);
  addBox(head, [0.62, 0.13, 0.16], rubber, [0, 0.025, 0.31], [-0.02, 0, 0]);
  addBox(head, [0.48, 0.045, 0.04], lime, [0, 0.03, 0.401]);
  addBox(head, [0.12, 0.12, 0.045], orange, [-0.24, -0.18, 0.31], [0, 0, -0.15]);
  addBox(head, [0.12, 0.12, 0.045], orange, [0.24, -0.18, 0.31], [0, 0, 0.15]);
  addBox(head, [0.2, 0.04, 0.035], lime, [-0.12, 0.31, 0.23], [0, 0, -0.25]);

  const visorMesh = addBox(head, [0.58, 0.2, 0.08], visor, [0, -0.07, 0.355], [-0.08, 0, 0]);
  visorMesh.material = visor;
  addBox(head, [0.12, 0.025, 0.018], glow, [-0.13, -0.065, 0.405]);
  addBox(head, [0.12, 0.025, 0.018], glow, [0.13, -0.065, 0.405]);
  addBox(head, [0.18, 0.04, 0.04], orange, [0, -0.24, 0.35]);

  [-1, 1].forEach((side) => {
    const ear = new THREE.Group();
    ear.position.set(side * 0.38, 0.03, 0);
    head.add(ear);
    addMesh(ear, new THREE.CylinderGeometry(0.12, 0.12, 0.08, 16), slate, [0, 0, 0], [Math.PI / 2, 0, 0]);
    addMesh(ear, new THREE.CylinderGeometry(0.075, 0.075, 0.09, 16), orange, [0, 0, 0.045], [Math.PI / 2, 0, 0]);
    addMesh(ear, new THREE.CircleGeometry(0.038, 16), glow, [0, 0, 0.096]);
  });

  const collar = addBox(torso, [0.32, 0.12, 0.28], black, [0, 0.43, 0.13], [0.12, 0, 0]);
  collar.material = black;

  const chestPatch = new THREE.Group();
  chestPatch.position.set(-0.2, 0.08, 0.51);
  torso.add(chestPatch);
  addBox(chestPatch, [0.16, 0.18, 0.025], orange, [0, 0, 0]);
  addBox(chestPatch, [0.09, 0.08, 0.03], lime, [0, 0.01, 0.02]);

  const platform = new THREE.Group();
  scene.add(platform);
  addMesh(platform, new THREE.CylinderGeometry(1.02, 1.16, 0.16, 8), black, [0, -0.04, 0]);
  addMesh(platform, new THREE.TorusGeometry(1.08, 0.025, 8, 64), lime, [0, 0.055, 0], [Math.PI / 2, 0, 0]);
  addMesh(platform, new THREE.TorusGeometry(0.82, 0.012, 6, 64), orange, [0, 0.065, 0], [Math.PI / 2, 0, 0]);
  addBox(platform, [0.48, 0.018, 0.025], lime, [0, 0.066, 0.89]);
  addBox(platform, [0.15, 0.018, 0.025], orange, [0.25, 0.066, -0.83]);

  const accents = new THREE.Group();
  scene.add(accents);
  const orbitA = addMesh(accents, new THREE.TorusGeometry(1.35, 0.008, 5, 90), lime, [0, 1.35, -0.02], [0.32, 0.14, 0]);
  const orbitB = addMesh(accents, new THREE.TorusGeometry(1.5, 0.006, 5, 90), orange, [0, 1.35, -0.03], [1.15, 0.52, 0.1]);
  const marker = addMesh(accents, new THREE.OctahedronGeometry(0.09, 0), orangeGlow, [0.98, 2.74, 0.02]);
  marker.rotation.set(0.3, 0.5, 0.2);

  return { rig, head, arms, platform, orbitA, orbitB, marker };
}

export default function DarkSideCharacter({ active = true }) {
  const hostRef = useRef(null);
  const activeRef = useRef(active);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    let renderer;
    let animationFrame = 0;
    let observer;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
      camera.position.set(0, 1.65, 7.8);
      camera.lookAt(0, 1.38, 0);

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'low-power'
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.25;
      host.appendChild(renderer.domElement);

      scene.add(new THREE.HemisphereLight(0xdce7d0, 0x151719, 2.1));
      const keyLight = new THREE.DirectionalLight(0xf4f8d9, 3.2);
      keyLight.position.set(4, 6, 6);
      scene.add(keyLight);
      const limeLight = new THREE.PointLight(0xd4ff00, 26, 9, 2);
      limeLight.position.set(-2.2, 2.4, 3);
      scene.add(limeLight);
      const orangeLight = new THREE.PointLight(0xff5500, 18, 7, 2);
      orangeLight.position.set(2.6, 1.25, -2);
      scene.add(orangeLight);

      const model = buildCourier(scene);
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const resize = () => {
        const width = Math.max(1, host.clientWidth);
        const height = Math.max(1, host.clientHeight);
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      };

      observer = new ResizeObserver(resize);
      observer.observe(host);
      resize();

      const onPointerMove = (event) => {
        const bounds = host.getBoundingClientRect();
        targetY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.48;
        targetX = ((event.clientY - bounds.top) / bounds.height - 0.5) * -0.18;
      };
      const onPointerLeave = () => {
        targetX = 0;
        targetY = 0;
      };
      host.addEventListener('pointermove', onPointerMove, { passive: true });
      host.addEventListener('pointerleave', onPointerLeave);

      const clock = new THREE.Clock();
      const render = () => {
        animationFrame = window.requestAnimationFrame(render);
        const time = clock.getElapsedTime();
        const running = activeRef.current && !reducedMotion;

        if (running) {
          pointerX = THREE.MathUtils.lerp(pointerX, targetX, 0.045);
          pointerY = THREE.MathUtils.lerp(pointerY, targetY, 0.045);
          model.rig.rotation.y = Math.sin(time * 0.36) * 0.08 + pointerY;
          model.rig.rotation.x = pointerX;
          model.rig.position.y = Math.sin(time * 1.45) * 0.055;
          model.head.rotation.y = Math.sin(time * 0.62) * 0.07;
          model.arms[0].rotation.z = -0.24 + Math.sin(time * 1.1) * 0.025;
          model.arms[1].rotation.z = 0.24 + Math.sin(time * 1.1 + 1.1) * 0.025;
          model.orbitA.rotation.z = time * 0.16;
          model.orbitB.rotation.x = 1.15 + Math.sin(time * 0.22) * 0.08;
          model.marker.rotation.y = time * 0.9;
        }
        renderer.render(scene, camera);
      };
      render();

      return () => {
        window.cancelAnimationFrame(animationFrame);
        observer?.disconnect();
        host.removeEventListener('pointermove', onPointerMove);
        host.removeEventListener('pointerleave', onPointerLeave);
        scene.traverse((object) => {
          if (!object.isMesh) return;
          object.geometry?.dispose();
          if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose());
          else object.material?.dispose();
        });
        renderer.dispose();
        if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
      };
    } catch (error) {
      if (renderer) renderer.dispose();
      host.dataset.webgl = 'unavailable';
      return undefined;
    }
  }, []);

  return (
    <div
      ref={hostRef}
      className="ds-character-canvas"
      role="img"
      aria-label="Original 3D urban tech courier character in a black and acid-lime streetwear outfit"
      data-active={active ? 'true' : 'false'}
    />
  );
}
