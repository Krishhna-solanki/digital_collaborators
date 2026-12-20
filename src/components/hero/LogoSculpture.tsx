"use client";

import { useFrame, useLoader, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { heroState } from "@/lib/heroState";
import { LOGO_ICON, LOGO_ICON_ASPECT } from "@/lib/site";

/*
 * The logo's DC mark as a physical 3D object: the same PNG is stacked in thin
 * layers. The front face keeps the artwork's own colours (with soft reflections),
 * a narrow lighter "bevel" rim sits just behind it, and the body layers shade
 * from mid to deep violet so the sides read as solid. No halo / neon glow.
 */
const ASPECT = LOGO_ICON_ASPECT;
const DEPTH = 0.12; // in icon widths
const BEVEL_LAYERS = 5; // rim just behind the face, growing from 98.4% to 100% size
const BODY_LAYERS = 22;

const BEVEL = Array.from({ length: BEVEL_LAYERS }, (_, i) => {
  const k = (i + 1) / BEVEL_LAYERS;
  return { z: -k * DEPTH * 0.18, scale: 0.984 + 0.016 * k };
});
const BODY = Array.from({ length: BODY_LAYERS }, (_, i) => {
  const k = (i + 1) / BODY_LAYERS;
  return {
    z: -DEPTH * (0.18 + 0.82 * k),
    color: new THREE.Color("#1d4ed8").lerp(new THREE.Color("#000c3e"), k),
  };
});

const easeOutBack = (x: number) => {
  const c1 = 1.4;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};

export function LogoSculpture({ reduced }: { reduced: boolean }) {
  const loaded = useLoader(THREE.TextureLoader, LOGO_ICON);
  const root = useRef<THREE.Group>(null!);
  const spin = useRef<THREE.Group>(null!);
  const frontMat = useRef<THREE.MeshPhysicalMaterial>(null!);
  const kick = useRef(0);
  const lastPulse = useRef(0);
  const vel = useRef(0);
  const { size, gl } = useThree();

  // our own configured copy of the loaded texture
  const map = useMemo(() => {
    const t = loaded.clone();
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
    t.needsUpdate = true;
    return t;
  }, [loaded, gl]);
  const plane = useMemo(() => new THREE.PlaneGeometry(1, ASPECT), []);

  // Layout is based on the visible area at the camera's RESTING distance (10),
  // not the live camera (which starts far away during the intro fly-in).
  const viewH = 2 * 10 * Math.tan(THREE.MathUtils.degToRad(20));
  const vw = viewH * (size.width / Math.max(1, size.height));
  const narrow = size.width < 768;
  // sits 2 units in front of the cube field (closer to the camera), so sizes are scaled to match
  const Z = 2;
  const near = (10 - Z) / 10;
  const width = (narrow ? vw * 0.5 : Math.min(vw * 0.28, 3.6)) * near;
  const baseX = (narrow ? 0 : vw * 0.26) * near;
  const baseY = (narrow ? viewH * 0.27 : 0.1) * near;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const m = reduced ? 0 : 1;
    const p = heroState.progress;
    const px = reduced ? 0 : heroState.pointer.x;
    const py = reduced ? 0 : heroState.pointer.y;

    // intro: rises and scales up with a slight overshoot while unwinding a turn
    const ik = THREE.MathUtils.clamp((heroState.intro - 0.12) / 0.88, 0, 1);
    const ie = ik === 0 ? 0 : easeOutBack(ik);
    root.current.scale.setScalar(Math.max(0.0001, width * ie));

    // tap → wobble impulse
    const pulses = heroState.pulses;
    const latest = pulses.length ? pulses[pulses.length - 1].t : 0;
    if (!reduced && latest > lastPulse.current) {
      lastPulse.current = latest;
      kick.current += 0.6 * (px >= 0 ? 1 : -1);
    }
    kick.current = THREE.MathUtils.damp(kick.current, 0, 2.4, dt);
    vel.current = THREE.MathUtils.damp(vel.current, reduced ? 0 : heroState.velocity, 5, dt);
    const v = THREE.MathUtils.clamp(vel.current, -60, 60);

    root.current.position.set(baseX, baseY + Math.sin(t * 0.8) * 0.08 * m + p * 1.6 - (1 - ik) * 1.5, Z - p * 2);

    // keep the turn within ±~50° so the logo always reads from the front
    const s = spin.current;
    const yaw = -0.28 + Math.sin(t * 0.35) * 0.14 * m + px * 0.35 + p * 0.5 + kick.current + v * 0.008 - (1 - ik) * 1.1;
    s.rotation.y = THREE.MathUtils.damp(s.rotation.y, THREE.MathUtils.clamp(yaw, -0.9, 0.9), 3, dt);
    s.rotation.x = THREE.MathUtils.damp(s.rotation.x, 0.08 - py * 0.22 + p * 0.25 + v * 0.005, 3, dt);
    s.rotation.z = THREE.MathUtils.damp(s.rotation.z, -px * 0.05 + kick.current * 0.15, 3, dt);

    // a subtle lift on taps / fast scrolls (no flash)
    if (frontMat.current)
      frontMat.current.emissiveIntensity = 0.42 + Math.min(0.12, Math.abs(kick.current) * 0.12 + Math.abs(v) * 0.0015);
  });

  return (
    <group ref={root} scale={0.0001}>
      <group ref={spin}>
        {/* The logo is always drawn on top of the cube field (depthTest off), painted
            back to front, so floating cubes never cover it. */}

        {/* soft contact shadow, offset down-right (gives weight, not glow) */}
        <mesh geometry={plane} position={[0.035, -0.05, -DEPTH - 0.02]} scale={1.04} renderOrder={10}>
          <meshBasicMaterial map={map} color="#000000" transparent opacity={0.45} depthWrite={false} depthTest={false} />
        </mesh>

        {/* body: shades from mid to deep violet towards the back */}
        {BODY.map((l, i) => (
          <mesh key={`b${i}`} geometry={plane} position={[0, 0, l.z]} renderOrder={11 + (BODY_LAYERS - i)}>
            <meshStandardMaterial
              map={map}
              alphaTest={0.5}
              color={l.color}
              metalness={0.55}
              roughness={0.3}
              envMapIntensity={0.9}
              depthTest={false}
            />
          </mesh>
        ))}

        {/* bevel: a slightly smaller, lighter rim just behind the face catches the light */}
        {BEVEL.map((l, i) => (
          <mesh
            key={`v${i}`}
            geometry={plane}
            position={[0, 0, l.z]}
            scale={[l.scale, l.scale, 1]}
            renderOrder={12 + BODY_LAYERS + (BEVEL_LAYERS - i)}
          >
            <meshPhysicalMaterial
              map={map}
              alphaTest={0.5}
              color="#7dd3fc"
              metalness={0.6}
              roughness={0.2}
              clearcoat={1}
              clearcoatRoughness={0.15}
              envMapIntensity={1.1}
              depthTest={false}
            />
          </mesh>
        ))}

        {/* front face: the artwork's own colours, polished (soft reflections, no neon) */}
        <mesh geometry={plane} position={[0, 0, 0.001]} scale={[0.984, 0.984, 1]} renderOrder={13 + BODY_LAYERS + BEVEL_LAYERS}>
          <meshPhysicalMaterial
            ref={frontMat}
            map={map}
            emissiveMap={map}
            emissive="#ffffff"
            emissiveIntensity={0.42}
            alphaTest={0.5}
            metalness={0.25}
            roughness={0.28}
            clearcoat={1}
            clearcoatRoughness={0.12}
            envMapIntensity={0.7}
            depthTest={false}
          />
        </mesh>
      </group>
    </group>
  );
}
