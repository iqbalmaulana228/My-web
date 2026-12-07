import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const COLORS = {
  ink: 0x0e0f11,
  slate: 0x181a1e,
  bone: 0xf4f4f6,
  lime: 0xd4ff00,
  orange: 0xff5500,
  skin: 0xf0c7a0,
  pedestal: 0x2a2d33,
};

function createToonGradient() {
  const data = new Uint8Array([70, 150, 255]);
  const texture = new THREE.DataTexture(data, 3, 1, THREE.RedFormat);
  texture.minFilter = THREE.NearestFilter;
  texture.magFilter = THREE.NearestFilter;
  texture.needsUpdate = true;
  return texture;
}

export default function DarkSideCharacter({ active = true }) {
  const host = useRef(null);

  useEffect(() => {
    const root = host.current;
    if (!root || !active) return undefined;

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    } catch {
      root.dataset.webgl = 'unavailable';
      return undefined;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    root.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
    camera.position.set(0, 0.1, 6.8);
    camera.lookAt(0, -0.15, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.75));
    const key = new THREE.DirectionalLight(0xffffff, 1.7);
    key.position.set(2.5, 3, 4);
    scene.add(key);
    const rim = new THREE.DirectionalLight(COLORS.lime, 1.1);
    rim.position.set(-3, 2, -2.5);
    scene.add(rim);

    const gradientMap = createToonGradient();
    const outlineMaterial = new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.BackSide });
    const toon = (color) => new THREE.MeshToonMaterial({ color, gradientMap });
    const flat = (color) => new THREE.MeshBasicMaterial({ color });

    const figure = new THREE.Group();
    scene.add(figure);

    // Each solid gets an inverted-hull outline: a slightly larger, back-facing black copy.
    const part = (geometry, material, parent, position = [0, 0, 0], rotation = [0, 0, 0]) => {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(...position);
      mesh.rotation.set(...rotation);
      const outline = new THREE.Mesh(geometry, outlineMaterial);
      outline.scale.setScalar(1.05);
      mesh.add(outline);
      parent.add(mesh);
      return mesh;
    };

    // Body
    part(new RoundedBoxGeometry(0.78, 0.8, 0.46, 4, 0.1), toon(COLORS.slate), figure, [0, 0.15, 0]);
    part(new THREE.BoxGeometry(0.42, 0.22, 0.04), toon(COLORS.orange), figure, [0, 0.2, 0.245]);
    part(new THREE.BoxGeometry(0.8, 0.07, 0.48), toon(COLORS.ink), figure, [0, -0.28, 0]);
    part(new THREE.BoxGeometry(0.1, 0.1, 0.04), flat(COLORS.lime), figure, [0.22, -0.28, 0.245]);

    // Legs and boots
    [-0.2, 0.2].forEach(x => {
      part(new RoundedBoxGeometry(0.27, 0.78, 0.3, 3, 0.08), toon(COLORS.ink), figure, [x, -0.82, 0]);
      part(new RoundedBoxGeometry(0.29, 0.2, 0.36, 3, 0.07), toon(COLORS.bone), figure, [x, -1.3, 0.03]);
    });

    // Arms with hands
    const arms = [];
    [-1, 1].forEach(side => {
      const arm = new THREE.Group();
      arm.position.set(side * 0.56, 0.45, 0);
      arm.rotation.z = side * 0.14;
      figure.add(arm);
      part(new THREE.CapsuleGeometry(0.1, 0.5, 4, 10), toon(COLORS.slate), arm, [0, -0.35, 0]);
      part(new THREE.SphereGeometry(0.1, 12, 10), toon(COLORS.skin), arm, [0, -0.72, 0]);
      part(new THREE.BoxGeometry(0.2, 0.06, 0.2), flat(COLORS.lime), arm, [0, -0.5, 0]);
      arms.push(arm);
    });

    // Head pivots at the neck so it can follow the pointer
    const head = new THREE.Group();
    head.position.set(0, 0.6, 0);
    figure.add(head);
    part(new RoundedBoxGeometry(0.62, 0.62, 0.58, 4, 0.16), toon(COLORS.skin), head, [0, 0.31, 0]);
    part(new RoundedBoxGeometry(0.66, 0.26, 0.6, 3, 0.1), toon(COLORS.ink), head, [0, 0.58, 0]);
    part(new THREE.ConeGeometry(0.1, 0.34, 4), toon(COLORS.ink), head, [0.14, 0.8, -0.04], [0, 0, -0.35]);
    part(new THREE.ConeGeometry(0.1, 0.3, 4), toon(COLORS.ink), head, [-0.12, 0.78, -0.04], [0, 0, 0.3]);
    part(new THREE.BoxGeometry(0.06, 0.2, 0.2), toon(COLORS.orange), head, [-0.34, 0.32, 0]);
    part(new THREE.BoxGeometry(0.06, 0.2, 0.2), toon(COLORS.orange), head, [0.34, 0.32, 0]);
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.14, 0.04), flat(COLORS.lime));
    visor.position.set(0, 0.36, 0.3);
    head.add(visor);

    // Pedestal, lime ring and a hard offset shadow
    const pedestal = part(new THREE.CylinderGeometry(1.15, 1.15, 0.1, 6), toon(COLORS.pedestal), scene, [0, -1.45, 0]);
    const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.62, 6), flat(0x000000));
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(0.16, -1.395, -0.12);
    scene.add(shadow);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.16, 0.024, 6, 6), flat(COLORS.lime));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -1.4;
    scene.add(ring);

    // Floating street-style shapes
    const shapeA = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), flat(COLORS.orange));
    shapeA.position.set(1.25, 1.05, -0.4);
    const shapeB = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.025, 4, 4), flat(COLORS.lime));
    shapeB.position.set(-1.2, 0.55, -0.3);
    const shapeC = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), flat(COLORS.lime));
    shapeC.position.set(-0.95, -0.2, 0.6);
    scene.add(shapeA, shapeB, shapeC);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointer = e => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    let onScreen = true;
    let raf = 0;

    const resize = () => {
      const width = root.clientWidth || 1;
      const height = root.clientHeight || 1;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(root);

    let nextGlitch = 2.5;
    let glitchUntil = 0;
    const start = performance.now();

    const frame = now => {
      raf = 0;
      if (!onScreen) return;
      const t = (now - start) / 1000;

      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;

      figure.position.y = Math.sin(t * 1.6) * 0.04;
      head.rotation.y = pointer.x * 0.55;
      head.rotation.x = pointer.y * 0.25;
      arms.forEach((arm, i) => { arm.rotation.x = Math.sin(t * 1.6 + i * Math.PI) * 0.04; });

      if (t > nextGlitch) {
        glitchUntil = t + 0.12;
        nextGlitch = t + 3 + Math.random() * 2.5;
      }
      const glitching = t < glitchUntil;
      visor.position.x = glitching ? (Math.random() - 0.5) * 0.08 : 0;
      visor.scale.y = glitching ? 0.4 : 1;

      pedestal.rotation.y = t * 0.25;
      ring.rotation.z = t * 0.4;
      shapeA.rotation.set(t * 0.9, t * 0.6, 0);
      shapeA.position.y = 1.05 + Math.sin(t * 1.3) * 0.12;
      shapeB.rotation.z = t * 0.7;
      shapeC.rotation.y = -t * 1.1;
      shapeC.position.y = -0.2 + Math.sin(t * 1.7 + 1) * 0.1;

      renderer.render(scene, camera);
      raf = requestAnimationFrame(frame);
    };

    const scheduleFrame = () => {
      if (!reduceMotion && onScreen && raf === 0) {
        raf = requestAnimationFrame(frame);
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) scheduleFrame();
      else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    }, { threshold: 0 });
    io.observe(root);

    if (reduceMotion) {
      renderer.render(scene, camera);
    } else {
      scheduleFrame();
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointer);
      io.disconnect();
      ro.disconnect();
      scene.traverse(obj => {
        obj.geometry?.dispose();
        if (obj.material) (Array.isArray(obj.material) ? obj.material : [obj.material]).forEach(m => m.dispose());
      });
      outlineMaterial.dispose();
      gradientMap.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [active]);

  return <div ref={host} className="ds-character-canvas" aria-hidden="true" />;
}