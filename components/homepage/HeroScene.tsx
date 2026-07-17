"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import type { Group } from "three";
import { Model as StudioMicrophone } from "@/components/models/Microphone_studio";

function getSignalY(x: number, time: number) {
  const amplitude = x < -0.35 ? 0.34 : x < 0.45 ? Math.abs(x) * 0.13 : 0.1;
  return 0.92 + Math.sin(x * 4.4 - time * 3.1) * amplitude;
}

function SignalWave({ opacity = 1, z = 0.3 }: { opacity?: number; z?: number }) {
  const pointCount = 180;
  const positions = useMemo(() => new Float32Array(pointCount * 3), []);
  const geometry = useMemo(() => {
    const nextGeometry = new THREE.BufferGeometry();
    nextGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return nextGeometry;
  }, [positions]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame(({ clock }) => {
    const attribute = geometry.getAttribute("position") as THREE.BufferAttribute;
    const time = clock.getElapsedTime();

    for (let index = 0; index < pointCount; index += 1) {
      const x = -4.5 + (index / (pointCount - 1)) * 9;
      attribute.setXYZ(index, x, getSignalY(x, time), z);
    }

    attribute.needsUpdate = true;
  });

  return (
    <line geometry={geometry}>
      <lineBasicMaterial color="#e31e2b" transparent opacity={opacity} />
    </line>
  );
}

function SignalParticles() {
  const group = useRef<Group>(null);

  useFrame(({ clock }) => {
    if (!group.current) return;
    const time = clock.getElapsedTime();

    group.current.children.forEach((particle, index) => {
      const x = -4.5 + ((time * 0.8 + index * 1.35) % 9);
      particle.position.set(x, getSignalY(x, time), 0.34);
    });
  });

  return (
    <group ref={group}>
      {Array.from({ length: 7 }).map((_, index) => (
        <mesh key={index}>
          <sphereGeometry args={[index % 3 === 0 ? 0.035 : 0.022, 10, 10]} />
          <meshBasicMaterial color={index % 3 === 0 ? "#ffffff" : "#e31e2b"} />
        </mesh>
      ))}
    </group>
  );
}

function Microphone() {
  const group = useRef<Group>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useFrame((state, delta) => {
    if (!group.current) return;
    const targetY = reducedMotion ? -0.3 : -0.3 + Math.sin(state.clock.elapsedTime * 0.34) * 0.035;
    group.current.rotation.x += (-0.06 - group.current.rotation.x) * Math.min(1, delta * 3);
    group.current.rotation.y += (targetY - group.current.rotation.y) * Math.min(1, delta * 3);
  });

  return (
    <group ref={group} position={[0, -1.62, 0]} scale={1.62}>
      <StudioMicrophone />
    </group>
  );
}

export function HeroScene() {
  return (
    <div className="hero-scene" aria-label="Animovaná zvuková stopa prechádzajúca štúdiovým mikrofónom">
      <Canvas camera={{ position: [0, 0.85, 5.35], fov: 34 }} dpr={[1, 1.6]} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={1.4} />
        <directionalLight position={[4, 6, 5]} intensity={3.2} color="#ffffff" />
        <directionalLight position={[-4, 2, 1]} intensity={2.1} color="#e31e2b" />
        <pointLight position={[0, 1, -3]} intensity={7} color="#e31e2b" />
        <Suspense fallback={null}>
          <SignalWave opacity={0.2} z={0.24} />
          <SignalWave opacity={0.95} z={0.34} />
          <SignalParticles />
          <Microphone />
          <ContactShadows position={[0, -1.64, 0]} opacity={0.32} scale={5} blur={2.4} far={4} />
        </Suspense>
      </Canvas>
      <div className="scene-signal-label" aria-hidden="true"><span>živý signál</span><i /></div>
    </div>
  );
}
