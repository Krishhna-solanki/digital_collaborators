"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { heroState, seeded } from "@/lib/heroState";
import { LOGO_ICON } from "@/lib/site";

/*
 * The logo's DC mark, rebuilt from its own pixels: logo-icon.png is sampled into a
 * grid and every opaque sample becomes a small cube in that pixel's colour.
 * Cubes fly in and assemble the logo on scroll, pop toward the cursor, and
 * burst apart on click.
 */
const COLS = 64; // samples across the D mark
const STEP = 0.06; // world units per sample (mark ≈ 3.8 wide before scaling)

/** written by the DOM section: scroll progress and a click counter */
export type CtaShared = { assemble: number; bursts: number };

type Voxel = { home: THREE.Vector3; from: THREE.Vector3; rot: THREE.Euler; delay: number; color: THREE.Color };

const _d = new THREE.Object3D();
const _v = new THREE.Vector3();

/** sample the logo image into voxels (runs once in the browser) */
function voxelize(img: HTMLImageElement): Voxel[] {
  const rows = Math.round((COLS * img.height) / img.width);
  const c = document.createElement("canvas");
  c.width = COLS;
  c.height = rows;
  const g = c.getContext("2d", { willReadFrequently: true });
  if (!g) return [];
  g.drawImage(img, 0, 0, COLS, rows);
  const data = g.getImageData(0, 0, COLS, rows).data;
  const r = seeded(31);
  const out: Voxel[] = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < COLS; x++) {
      const k = (y * COLS + x) * 4;
      if (data[k + 3] < 150) continue;
      const home = new THREE.Vector3((x - COLS / 2) * STEP, (rows / 2 - y) * STEP, 0);
      const dir = new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize();
      out.push({
        home,
        from: dir.multiplyScalar(4 + r() * 5).add(new THREE.Vector3(0, -1.5, -2.5)),
        rot: new THREE.Euler(r() * 6, r() * 6, r() * 6),
        delay: (x / COLS) * 0.45 + r() * 0.2, // assembles left → right
        color: new THREE.Color().setRGB(data[k] / 255, data[k + 1] / 255, data[k + 2] / 255, THREE.SRGBColorSpace),
      });
    }
  }
  return out;
}

function LogoVoxels({
  voxels,
  shared,
  reduced,
  narrow,
}: {
  voxels: Voxel[];
  shared: RefObject<CtaShared>;
  reduced: boolean;
  narrow: boolean;
}) {
  const mesh = useRef<THREE.InstancedMesh>(null!);
  const group = useRef<THREE.Group>(null!);
  const pops = useRef<Float32Array | null>(null);
  const burstRef = useRef(0);
  const seenBursts = useRef(0);
  const geometry = useMemo(() => new THREE.BoxGeometry(STEP * 0.9, STEP * 0.9, STEP * 0.9), []);

  useLayoutEffect(() => {
    voxels.forEach((v, i) => mesh.current.setColorAt(i, v.color));
    if (mesh.current.instanceColor) mesh.current.instanceColor.needsUpdate = true;
  }, [voxels]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const s = shared.current;
    if (!s) return;
    const n = voxels.length;
    if (!pops.current || pops.current.length !== n) pops.current = new Float32Array(n);
    const P = pops.current;
    const px = reduced ? 0 : heroState.pointer.x;
    const py = reduced ? 0 : heroState.pointer.y;
    const assemble = reduced ? 1 : s.assemble;
    if (s.bursts !== seenBursts.current) {
      seenBursts.current = s.bursts;
      if (!reduced) burstRef.current = 1;
    }
    burstRef.current = THREE.MathUtils.damp(burstRef.current, 0, 2.2, dt);
    const burstNow = burstRef.current;
    const m = reduced ? 0 : 1;

    const g = group.current;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, -0.32 + px * 0.4 + Math.sin(t * 0.3) * 0.1 * m, 3, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0.08 - py * 0.25, 3, dt);
    g.position.y = (narrow ? 2.1 : 0) + Math.sin(t * 0.7) * 0.06 * m;
    g.updateMatrixWorld();

    for (let i = 0; i < n; i++) {
      const v = voxels[i];
      const k = THREE.MathUtils.clamp((assemble * 1.5 - v.delay) / 0.9, 0, 1);
      const e = 1 - Math.pow(1 - k, 3);

      // pointer: cubes near the cursor (in screen space) pop out towards the viewer
      _v.copy(v.home).applyMatrix4(g.matrixWorld).project(state.camera);
      const dist = Math.hypot(_v.x - px, (_v.y - py) * 0.8);
      const target = reduced ? 0 : Math.max(0, 1 - dist / 0.18) * 0.7 * e;
      P[i] = THREE.MathUtils.damp(P[i], target, 8, dt);

      const burst = burstNow * (0.7 + (i % 7) * 0.08);
      _d.position.set(
        THREE.MathUtils.lerp(v.from.x, v.home.x, e) + v.home.x * burst * 0.8,
        THREE.MathUtils.lerp(v.from.y, v.home.y, e) + v.home.y * burst * 1.6,
        THREE.MathUtils.lerp(v.from.z, v.home.z, e) + P[i] + burst * (1.2 + (i % 5) * 0.4),
      );
      _d.rotation.set(v.rot.x * (1 - e) + burst * 2, v.rot.y * (1 - e) + burst * 1.4, v.rot.z * (1 - e));
      _d.scale.setScalar(0.3 + 0.7 * e);
      _d.updateMatrix();
      mesh.current.setMatrixAt(i, _d.matrix);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group ref={group} position={narrow ? [0, 2.1, 0] : [4, 0, 0]} scale={narrow ? 0.55 : 0.78}>
      <instancedMesh ref={mesh} args={[geometry, undefined, voxels.length]} frustumCulled={false}>
        {/* no tone mapping so the cubes keep the logo's own bright colours */}
        <meshStandardMaterial metalness={0.1} roughness={0.6} toneMapped={false} />
      </instancedMesh>
    </group>
  );
}

/** A few small cubes drifting around for depth. */
function Drift({ reduced }: { reduced: boolean }) {
  const mesh = useRef<THREE.InstancedMesh>(null!);
  const geometry = useMemo(() => new RoundedBoxGeometry(1, 1, 1, 2, 0.12), []);
  const items = useMemo(() => {
    const r = seeded(77);
    return Array.from({ length: 26 }, () => ({
      x: -9 + r() * 18,
      y: -5 + r() * 10,
      z: -8 + r() * 5,
      s: 0.08 + r() * 0.25,
      sp: 0.1 + r() * 0.25,
      ph: r() * 6,
    }));
  }, []);
  useFrame((state) => {
    const t = state.clock.elapsedTime * (reduced ? 0 : 1);
    items.forEach((it, i) => {
      const y = ((it.y + 5 + t * it.sp) % 10) - 5;
      _d.position.set(it.x, y, it.z);
      _d.rotation.set(t * 0.3 + it.ph, t * 0.2 + it.ph, 0);
      _d.scale.setScalar(it.s);
      _d.updateMatrix();
      mesh.current.setMatrixAt(i, _d.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={mesh} args={[geometry, undefined, items.length]} frustumCulled={false}>
      <meshPhysicalMaterial color="#7c3aed" metalness={0.5} roughness={0.2} clearcoat={1} envMapIntensity={1.6} />
    </instancedMesh>
  );
}

export default function CtaScene({ shared, active }: { shared: RefObject<CtaShared>; active: boolean }) {
  const reduced = useReducedMotion() ?? false;
  const [narrow] = useState(() => window.matchMedia("(max-width: 767px)").matches);
  const [voxels, setVoxels] = useState<Voxel[] | null>(null);

  useEffect(() => {
    const img = new Image();
    img.src = LOGO_ICON;
    img.onload = () => setVoxels(voxelize(img));
  }, []);

  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      resize={{ offsetSize: true }}
      dpr={narrow ? [1, 1.5] : [1, 1.75]}
      camera={{ position: [0, 0, 12], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-hidden
    >
      {/* bright, even light so the cubes keep the logo's own colours */}
      <ambientLight intensity={1.6} />
      <directionalLight position={[3, 4, 8]} intensity={1.4} color="#ffffff" />
      <pointLight position={[-4, 2, 5]} intensity={14} color="#22d3ee" distance={20} />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={3} color="#7c3aed" position={[-6, 2, 3]} rotation-y={Math.PI / 2} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={2} color="#06b6d4" position={[6, -1, 3]} rotation-y={-Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer form="rect" intensity={2.5} color="#ffffff" position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[12, 1.2, 1]} />
      </Environment>
      {voxels && voxels.length > 0 && (
        <LogoVoxels key={voxels.length} voxels={voxels} shared={shared} reduced={reduced} narrow={narrow} />
      )}
      <Drift reduced={reduced} />
    </Canvas>
  );
}
