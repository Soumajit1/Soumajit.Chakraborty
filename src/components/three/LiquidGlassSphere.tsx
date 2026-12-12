"use client";

import React, { Component, ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function MorphingLiquidCore() {
  const meshRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const dropletOneRef = useRef<THREE.Mesh>(null);
  const dropletTwoRef = useRef<THREE.Mesh>(null);
  const dropletThreeRef = useRef<THREE.Mesh>(null);
  const scrollPhaseRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      scrollPhaseRef.current = window.scrollY * 0.004;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const geometry = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(1.38, 28);
    const pos = geo.attributes.position;
    const basePositions = new Float32Array(pos.array.length);
    basePositions.set(pos.array);
    geo.userData.basePositions = basePositions;
    return geo;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime() + scrollPhaseRef.current;
    const pointerX = state.pointer.x;
    const pointerY = state.pointer.y;

    if (meshRef.current) {
      const pos = geometry.attributes.position;
      const base = geometry.userData.basePositions as Float32Array;

      for (let i = 0; i < pos.count; i++) {
        const ix = i * 3;
        const bx = base[ix];
        const by = base[ix + 1];
        const bz = base[ix + 2];

        const wave1 = Math.sin(bx * 2.1 + t * 1.1) * Math.cos(by * 1.9 + t * 0.85);
        const wave2 = Math.sin(bz * 2.5 - t * 1.3) * 0.55;
        const ripple = Math.sin((bx * pointerX + by * pointerY) * 2.4 + t * 1.5) * 0.3;
        const displacement = 1 + (wave1 * 0.085 + wave2 * 0.055 + ripple * 0.035);

        pos.array[ix] = bx * displacement;
        pos.array[ix + 1] = by * displacement;
        pos.array[ix + 2] = bz * displacement;
      }

      pos.needsUpdate = true;
      geometry.computeVertexNormals();

      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        t * 0.16 + pointerX * 0.45,
        0.05
      );
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        Math.sin(t * 0.25) * 0.15 - pointerY * 0.35,
        0.05
      );
    }

    if (innerRef.current) {
      innerRef.current.rotation.y = -t * 0.24;
      innerRef.current.rotation.z = t * 0.16;
      const pulse = 1 + Math.sin(t * 1.3) * 0.04;
      innerRef.current.scale.setScalar(pulse);
    }

    if (dropletOneRef.current) {
      dropletOneRef.current.position.x = Math.cos(t * 0.65) * 2.05;
      dropletOneRef.current.position.y = Math.sin(t * 0.85) * 0.72 + 0.35;
      dropletOneRef.current.position.z = Math.sin(t * 0.65) * 1.15;
    }

    if (dropletTwoRef.current) {
      dropletTwoRef.current.position.x = Math.cos(t * 0.52 + 2.4) * 1.9;
      dropletTwoRef.current.position.y = Math.cos(t * 0.78) * 0.85 - 0.5;
      dropletTwoRef.current.position.z = Math.sin(t * 0.52 + 2.4) * 1.3;
    }

    if (dropletThreeRef.current) {
      dropletThreeRef.current.position.x = Math.sin(t * 0.6 + 1.1) * 1.65;
      dropletThreeRef.current.position.y = Math.sin(t * 1.0 + 0.5) * 1.2;
      dropletThreeRef.current.position.z = Math.cos(t * 0.6 + 1.1) * 1.25;
    }
  });

  return (
    <group>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.4}>
        <mesh ref={meshRef} geometry={geometry}>
          <meshPhysicalMaterial
            color="#eef3f0"
            transmission={0.88}
            opacity={1}
            transparent
            roughness={0.08}
            metalness={0.04}
            ior={1.45}
            thickness={1.75}
            reflectivity={0.9}
            clearcoat={1}
            clearcoatRoughness={0.05}
            iridescence={0.45}
            iridescenceIOR={1.34}
            iridescenceThicknessRange={[140, 380]}
            attenuationColor="#3A6656"
            attenuationDistance={2.2}
          />
        </mesh>

        <mesh ref={innerRef}>
          <icosahedronGeometry args={[0.65, 4]} />
          <meshStandardMaterial
            color="#3A6656"
            emissive="#4B6B8A"
            emissiveIntensity={0.65}
            roughness={0.3}
            metalness={0.25}
          />
        </mesh>
      </Float>

      <mesh ref={dropletOneRef}>
        <sphereGeometry args={[0.2, 32, 32]} />
        <meshPhysicalMaterial
          color="#d2e2da"
          transmission={0.86}
          roughness={0.06}
          ior={1.38}
          thickness={0.7}
          clearcoat={1}
          attenuationColor="#3A6656"
          attenuationDistance={1.4}
        />
      </mesh>

      <mesh ref={dropletTwoRef}>
        <sphereGeometry args={[0.15, 32, 32]} />
        <meshPhysicalMaterial
          color="#d5e0eb"
          transmission={0.86}
          roughness={0.06}
          ior={1.42}
          thickness={0.6}
          clearcoat={1}
          attenuationColor="#4B6B8A"
          attenuationDistance={1.2}
        />
      </mesh>

      <mesh ref={dropletThreeRef}>
        <sphereGeometry args={[0.11, 24, 24]} />
        <meshPhysicalMaterial
          color="#e8ddd0"
          transmission={0.85}
          roughness={0.07}
          ior={1.4}
          thickness={0.4}
          clearcoat={1}
          attenuationColor="#8A6D4F"
          attenuationDistance={1.1}
        />
      </mesh>
    </group>
  );
}

function GlassFallbackVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="animate-liquid-morph relative h-64 w-64 sm:h-80 sm:w-80 rounded-full border border-ink-primary/15 bg-[radial-gradient(circle_at_30%_28%,rgba(255,255,255,0.9)_0%,rgba(58,102,86,0.22)_45%,rgba(75,107,138,0.18)_78%,rgba(245,243,238,0.8)_100%)] shadow-[inset_0_10px_35px_rgba(255,255,255,0.85),0_24px_60px_-24px_rgba(22,25,29,0.25)] backdrop-blur-2xl">
        <div className="absolute left-8 top-8 h-16 w-28 -rotate-12 rounded-full bg-white/60 blur-md" />
      </div>
    </div>
  );
}

export function LiquidGlassSphere() {
  const [canRenderWebGL, setCanRenderWebGL] = useState<boolean>(true);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      if (!gl) setCanRenderWebGL(false);
    } catch {
      setCanRenderWebGL(false);
    }
  }, []);

  return (
    <div
      className="relative h-[340px] w-full sm:h-[420px] lg:h-[480px]"
      aria-label="Interactive 3D Liquid Glass Sphere"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(58,102,86,0.16)_0%,rgba(75,107,138,0.1)_48%,rgba(201,184,163,0.1)_72%,transparent_84%)] blur-3xl"
      />

      {!canRenderWebGL ? (
        <GlassFallbackVisual />
      ) : (
        <WebGLErrorBoundary fallback={<GlassFallbackVisual />}>
          <Canvas
            dpr={[1, 1.8]}
            camera={{ position: [0, 0, 5.2], fov: 42 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          >
            <ambientLight intensity={0.95} />
            <directionalLight position={[5, 6, 4]} intensity={2.4} color="#ffffff" />
            <pointLight position={[-4, -3, 3]} intensity={2.0} color="#3A6656" />
            <pointLight position={[3, -4, -2]} intensity={1.8} color="#4B6B8A" />
            <pointLight position={[0, 4, -3]} intensity={1.6} color="#C9B8A3" />

            <Environment resolution={256} frames={1}>
              <Lightformer
                form="circle"
                intensity={3.5}
                color="#ffffff"
                scale={[6, 6, 1]}
                position={[-4, 5, 4]}
                target={[0, 0, 0]}
              />
              <Lightformer
                form="rect"
                intensity={2.6}
                color="#7C9A8B"
                scale={[8, 3, 1]}
                position={[5, 1, 2]}
                target={[0, 0, 0]}
              />
              <Lightformer
                form="ring"
                intensity={2.4}
                color="#6F8FAF"
                scale={[5, 5, 1]}
                position={[-4, -3, 3]}
                target={[0, 0, 0]}
              />
              <Lightformer
                form="rect"
                intensity={2.2}
                color="#EFEAE2"
                scale={[6, 4, 1]}
                position={[0, 5, -4]}
                target={[0, 0, 0]}
              />
            </Environment>

            <MorphingLiquidCore />
          </Canvas>
        </WebGLErrorBoundary>
      )}
    </div>
  );
}
