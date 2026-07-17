"use client";

import { Suspense, useMemo, useRef } from "react";
import type { MutableRefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Line, useGLTF } from "@react-three/drei";
import * as THREE from "three";

function Microphone({ progress }: { progress: MutableRefObject<number> }) {
  const group = useRef<THREE.Group>(null);
  const smoothProgress = useRef(0);
  const capsuleAnchor = useMemo(() => new THREE.Vector3(0, 1.615, 0), []);
  const anchorOffset = useMemo(() => new THREE.Vector3(), []);
  const { scene } = useGLTF("/models/microphone_studio-transformed.glb");

  useFrame((state, delta) => {
    if (!group.current) return;

    smoothProgress.current = THREE.MathUtils.damp(
      smoothProgress.current,
      progress.current,
      4.2,
      delta,
    );

    const p = smoothProgress.current;
    const turn = THREE.MathUtils.smoothstep(p, 0.18, 0.82);
    const scale = 1.64 + THREE.MathUtils.smoothstep(p, 0.35, 1) * 0.68;
    const capsuleX = 0.15 + p * 0.27;
    const capsuleY = 1.02;
    group.current.rotation.set(-0.07 + p * 0.05, -0.38 + turn * 1.18, 0.015 - p * 0.04);
    group.current.scale.setScalar(scale);

    // Rotate and scale around the physical microphone capsule, not the stand.
    // This keeps the capsule locked in the camera target throughout the scroll.
    anchorOffset.copy(capsuleAnchor).multiplyScalar(scale).applyEuler(group.current.rotation);
    group.current.position.set(
      capsuleX - anchorOffset.x,
      capsuleY - anchorOffset.y,
      p * 0.12 - anchorOffset.z,
    );

    state.camera.position.z = THREE.MathUtils.lerp(5.7, 3.75, THREE.MathUtils.smoothstep(p, 0.2, 1));
    state.camera.position.x = THREE.MathUtils.lerp(0, 0.38, p);
    state.camera.lookAt(capsuleX, capsuleY, p * 0.12);
  });

  return <primitive ref={group} object={scene} />;
}

function LivingSignal({ progress }: { progress: MutableRefObject<number> }) {
  const signal = useRef<THREE.Group>(null);
  const points = useMemo(
    () => Array.from({ length: 120 }, (_, index) => {
      const x = -5.2 + (index / 119) * 10.4;
      const envelope = x < 0 ? 0.2 + Math.abs(x) * 0.025 : 0.08;
      return new THREE.Vector3(x, 0.93 + Math.sin(x * 4.8) * envelope, 0.34);
    }),
    [],
  );

  useFrame((state) => {
    if (!signal.current) return;
    signal.current.position.x = -((state.clock.elapsedTime * 0.36) % 1.3);
    signal.current.scale.y = 0.72 + Math.sin(state.clock.elapsedTime * 1.6) * 0.12;
    signal.current.rotation.z = progress.current * -0.035;
  });

  return (
    <group ref={signal}>
      <Line points={points} color="#e31e2b" lineWidth={1.8} transparent opacity={0.95} />
      <Line points={points} color="#ffffff" lineWidth={0.55} transparent opacity={0.28} position={[0.08, 0.025, -0.01]} />
    </group>
  );
}

function Scene({ progress }: { progress: MutableRefObject<number> }) {
  return (
    <>
      <ambientLight intensity={1.35} />
      <directionalLight position={[4, 6, 5]} intensity={3.2} color="#ffffff" />
      <directionalLight position={[-3, 2, 2]} intensity={2.4} color="#e31e2b" />
      <pointLight position={[0, 1, -2]} intensity={6} color="#e31e2b" />
      <LivingSignal progress={progress} />
      <Microphone progress={progress} />
      <ContactShadows position={[0.3, -1.62, 0]} opacity={0.32} scale={5} blur={2.4} far={4} />
    </>
  );
}

export function HeroMicScene({ progress }: { progress: MutableRefObject<number> }) {
  return (
    <div className="hero-mic-scene" aria-label="3D mikrofón reagujúci na priebeh stránky">
      <Canvas camera={{ position: [0, 0.8, 5.7], fov: 33 }} dpr={[1, 1.6]} gl={{ antialias: true, alpha: true }}>
        <Suspense fallback={null}><Scene progress={progress} /></Suspense>
      </Canvas>
    </div>
  );
}

useGLTF.preload("/models/microphone_studio-transformed.glb");
