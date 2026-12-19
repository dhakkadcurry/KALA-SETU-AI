"use client";

import React, {
  Component,
  ErrorInfo,
  ReactNode,
  useEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
} from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { useLowDataMode, useThemeMode } from "@/lib/preferences";

// Filter upstream @react-three/fiber internal THREE.Clock deprecation warning on three r183+
if (typeof window !== "undefined") {
  const win = window as unknown as { __kalasetuClockWarnFiltered?: boolean };
  if (!win.__kalasetuClockWarnFiltered) {
    win.__kalasetuClockWarnFiltered = true;
    const origWarn = console.warn.bind(console);
    console.warn = (...args: unknown[]) => {
      if (
        typeof args[0] === "string" &&
        args[0].includes("THREE.Clock: This module has been deprecated")
      ) {
        return;
      }
      origWarn(...args);
    };
  }
}

interface SceneProps {
  compact?: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn("3D scene fallback engaged:", error.message, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function FallbackBackdrop({ isLight = false }: { isLight?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 -z-10 pointer-events-none overflow-hidden ${
        isLight ? "bg-[#f8f3ea]" : "bg-[#141312]"
      }`}
    >
      <div
        className={`absolute -top-32 -left-24 h-[520px] w-[520px] rounded-full blur-3xl ${
          isLight ? "opacity-35" : "opacity-25"
        }`}
        style={{
          background: isLight
            ? "radial-gradient(circle, rgba(240,128,70,0.28) 0%, rgba(248,243,234,0) 70%)"
            : "radial-gradient(circle, rgba(240,128,70,0.45) 0%, rgba(20,19,18,0) 70%)",
        }}
      />
      <div
        className={`absolute top-1/3 -right-28 h-[560px] w-[560px] rounded-full blur-3xl ${
          isLight ? "opacity-30" : "opacity-20"
        }`}
        style={{
          background: isLight
            ? "radial-gradient(circle, rgba(226,196,141,0.38) 0%, rgba(248,243,234,0) 70%)"
            : "radial-gradient(circle, rgba(226,196,141,0.4) 0%, rgba(20,19,18,0) 70%)",
        }}
      />
      <div
        className={`absolute -bottom-36 left-1/3 h-[460px] w-[460px] rounded-full blur-3xl ${
          isLight ? "opacity-28" : "opacity-20"
        }`}
        style={{
          background: isLight
            ? "radial-gradient(circle, rgba(200,90,50,0.18) 0%, rgba(248,243,234,0) 70%)"
            : "radial-gradient(circle, rgba(200,90,50,0.35) 0%, rgba(20,19,18,0) 70%)",
        }}
      />
    </div>
  );
}

/**
 * 1. Terracotta Clay Vase / Matka
 * LatheGeometry with matte terracotta clay and painted champagne gold rim bands.
 */
function TerracottaMatka() {
  const matkaGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, -0.95),
      new THREE.Vector2(0.28, -0.95),
      new THREE.Vector2(0.36, -0.82),
      new THREE.Vector2(0.62, -0.52),
      new THREE.Vector2(0.79, -0.15),
      new THREE.Vector2(0.76, 0.18),
      new THREE.Vector2(0.54, 0.44),
      new THREE.Vector2(0.32, 0.58),
      new THREE.Vector2(0.3, 0.7),
      new THREE.Vector2(0.45, 0.85),
      new THREE.Vector2(0.41, 0.89),
      new THREE.Vector2(0.27, 0.74),
      new THREE.Vector2(0.25, 0.55),
    ];
    return new THREE.LatheGeometry(pts, 44);
  }, []);

  const dotPositions = useMemo(() => {
    const coords: [number, number, number][] = [];
    const count = 14;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      coords.push([Math.cos(a) * 0.795, -0.12, Math.sin(a) * 0.795]);
    }
    return coords;
  }, []);

  return (
    <group>
      <mesh geometry={matkaGeo} castShadow receiveShadow>
        <meshStandardMaterial
          color="#c85a32"
          roughness={0.86}
          metalness={0.05}
        />
      </mesh>
      {/* Painted champagne gold neck & rim rings */}
      <mesh position={[0, 0.84, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.41, 0.022, 16, 48]} />
        <meshStandardMaterial color="#e2c48d" roughness={0.35} metalness={0.65} />
      </mesh>
      <mesh position={[0, 0.61, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.325, 0.018, 16, 48]} />
        <meshStandardMaterial color="#e2c48d" roughness={0.35} metalness={0.65} />
      </mesh>
      <mesh position={[0, 0.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.775, 0.014, 14, 56]} />
        <meshStandardMaterial color="#f08046" roughness={0.5} metalness={0.25} />
      </mesh>
      {dotPositions.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <sphereGeometry args={[0.028, 10, 10]} />
          <meshStandardMaterial color="#e2c48d" roughness={0.4} metalness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * 2. Glowing Clay Diya
 * Sculpted clay bowl with pinched spout, oil pool, and flickering emissive flame.
 */
function GlowingDiya() {
  const flameRef = useRef<THREE.Mesh>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  const bowlGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, -0.22),
      new THREE.Vector2(0.24, -0.22),
      new THREE.Vector2(0.45, -0.14),
      new THREE.Vector2(0.62, 0.02),
      new THREE.Vector2(0.68, 0.14),
      new THREE.Vector2(0.62, 0.17),
      new THREE.Vector2(0.46, 0.04),
      new THREE.Vector2(0.22, -0.07),
      new THREE.Vector2(0.0, -0.09),
    ];
    return new THREE.LatheGeometry(pts, 40);
  }, []);

  const flameGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.065, 0.07),
      new THREE.Vector2(0.085, 0.16),
      new THREE.Vector2(0.055, 0.28),
      new THREE.Vector2(0.015, 0.39),
      new THREE.Vector2(0.0, 0.44),
    ];
    return new THREE.LatheGeometry(pts, 24);
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const flicker = 1 + Math.sin(t * 9.5) * 0.07 + Math.cos(t * 15.2) * 0.04;
    if (flameRef.current) {
      flameRef.current.scale.set(1, flicker, 1);
      flameRef.current.rotation.z = Math.sin(t * 5.2) * 0.06;
    }
    if (lightRef.current) {
      lightRef.current.intensity = 2.8 + Math.sin(t * 11.0) * 0.45;
    }
  });

  return (
    <group>
      <mesh geometry={bowlGeo} castShadow>
        <meshStandardMaterial color="#b8502b" roughness={0.84} metalness={0.05} />
      </mesh>
      {/* Decorative scalloped gold rim */}
      <mesh position={[0, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.645, 0.02, 12, 42]} />
        <meshStandardMaterial color="#e2c48d" roughness={0.4} metalness={0.55} />
      </mesh>
      {/* Pinched oil spout */}
      <mesh position={[0.64, 0.12, 0]} rotation={[0, 0, -Math.PI / 2.25]}>
        <coneGeometry args={[0.14, 0.34, 18]} />
        <meshStandardMaterial color="#c85a32" roughness={0.82} metalness={0.05} />
      </mesh>
      {/* Warm ghee/oil surface */}
      <mesh position={[0, 0.015, 0]}>
        <cylinderGeometry args={[0.45, 0.36, 0.03, 32]} />
        <meshStandardMaterial color="#592e0b" roughness={0.18} metalness={0.12} />
      </mesh>
      {/* Cotton wick & glowing flame */}
      <mesh position={[0.52, 0.16, 0]} rotation={[0, 0, -0.35]}>
        <cylinderGeometry args={[0.018, 0.024, 0.14, 10]} />
        <meshStandardMaterial color="#f5e6c8" roughness={0.9} />
      </mesh>
      <mesh ref={flameRef} geometry={flameGeo} position={[0.56, 0.2, 0]}>
        <meshStandardMaterial
          color="#ffe394"
          emissive="#ff8c28"
          emissiveIntensity={2.6}
          roughness={0.2}
          toneMapped={false}
        />
      </mesh>
      <pointLight
        ref={lightRef}
        position={[0.56, 0.45, 0.15]}
        color="#ff8f3a"
        intensity={3}
        distance={6.5}
        decay={2}
      />
    </group>
  );
}

/**
 * 3. Handcrafted Brass Kalash / Dhokra Sculpture
 * Brushed gold/brass vessel with sacred coconut finial and radial mango leaves.
 */
function BrassKalash() {
  const vesselGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, -0.82),
      new THREE.Vector2(0.36, -0.82),
      new THREE.Vector2(0.38, -0.74),
      new THREE.Vector2(0.25, -0.66),
      new THREE.Vector2(0.56, -0.34),
      new THREE.Vector2(0.68, 0.0),
      new THREE.Vector2(0.54, 0.3),
      new THREE.Vector2(0.28, 0.46),
      new THREE.Vector2(0.26, 0.56),
      new THREE.Vector2(0.42, 0.7),
      new THREE.Vector2(0.37, 0.73),
      new THREE.Vector2(0.23, 0.58),
    ];
    return new THREE.LatheGeometry(pts, 44);
  }, []);

  const leaves = useMemo(() => [0, 1, 2, 3, 4, 5], []);
  const dhokraBeads = useMemo(() => {
    const arr: [number, number, number][] = [];
    const n = 16;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      arr.push([Math.cos(a) * 0.685, 0.0, Math.sin(a) * 0.685]);
    }
    return arr;
  }, []);

  return (
    <group>
      <mesh geometry={vesselGeo} castShadow>
        <meshPhysicalMaterial
          color="#d4af37"
          metalness={0.9}
          roughness={0.22}
          clearcoat={0.28}
          clearcoatRoughness={0.2}
        />
      </mesh>
      {/* Dhokra beaded collar */}
      <mesh position={[0, 0.0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.68, 0.018, 12, 48]} />
        <meshStandardMaterial color="#b38c28" metalness={0.9} roughness={0.28} />
      </mesh>
      {dhokraBeads.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <sphereGeometry args={[0.024, 10, 10]} />
          <meshStandardMaterial color="#f2d67a" metalness={0.92} roughness={0.18} />
        </mesh>
      ))}
      {/* Sculpted Brass Leaves */}
      {leaves.map((idx) => {
        const angle = (idx / leaves.length) * Math.PI * 2;
        return (
          <group key={idx} rotation={[0, angle, 0]}>
            <mesh position={[0.3, 0.72, 0]} rotation={[0, 0, -0.68]} scale={[0.45, 1.35, 0.14]}>
              <octahedronGeometry args={[0.24, 0]} />
              <meshStandardMaterial
                color="#b89330"
                metalness={0.85}
                roughness={0.28}
              />
            </mesh>
          </group>
        );
      })}
      {/* Coconut Finial Dome + Spire */}
      <mesh position={[0, 0.8, 0]} scale={[1, 1.15, 1]}>
        <sphereGeometry args={[0.24, 24, 24]} />
        <meshPhysicalMaterial
          color="#d4af37"
          metalness={0.92}
          roughness={0.2}
          clearcoat={0.35}
        />
      </mesh>
      <mesh position={[0, 1.12, 0]}>
        <coneGeometry args={[0.06, 0.22, 16]} />
        <meshStandardMaterial color="#e2c48d" metalness={0.95} roughness={0.18} />
      </mesh>
    </group>
  );
}

/**
 * 4. Woven Handloom Silk Ribbon / Swatch
 * Gently undulating crimson-terracotta silk cloth with shimmering gold zari borders.
 */
function HandloomSilkRibbon() {
  const meshRef = useRef<THREE.Mesh>(null);
  const topBorderRef = useRef<THREE.Mesh>(null);
  const bottomBorderRef = useRef<THREE.Mesh>(null);

  const ribbonGeo = useMemo(() => new THREE.PlaneGeometry(3.1, 1.05, 36, 8), []);
  const borderGeoTop = useMemo(() => new THREE.PlaneGeometry(3.1, 0.11, 36, 2), []);
  const borderGeoBottom = useMemo(() => new THREE.PlaneGeometry(3.1, 0.11, 36, 2), []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const animatePlane = (mesh: THREE.Mesh | null, yOffset: number) => {
      if (!mesh) return;
      const pos = mesh.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i) + yOffset;
        const wave =
          Math.sin(x * 1.45 + t * 0.95) * 0.24 +
          Math.cos(y * 1.6 + t * 0.7) * 0.08;
        pos.setZ(i, wave);
      }
      pos.needsUpdate = true;
      mesh.geometry.computeVertexNormals();
    };

    animatePlane(meshRef.current, 0);
    animatePlane(topBorderRef.current, 0.56);
    animatePlane(bottomBorderRef.current, -0.56);
  });

  return (
    <group rotation={[0.22, -0.25, -0.18]}>
      <mesh ref={meshRef} geometry={ribbonGeo}>
        <meshPhysicalMaterial
          color="#a33428"
          roughness={0.42}
          metalness={0.12}
          sheen={1.0}
          sheenRoughness={0.32}
          sheenColor="#e2c48d"
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh ref={topBorderRef} geometry={borderGeoTop} position={[0, 0.56, 0]}>
        <meshStandardMaterial
          color="#e2c48d"
          metalness={0.8}
          roughness={0.26}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh ref={bottomBorderRef} geometry={borderGeoBottom} position={[0, -0.56, 0]}>
        <meshStandardMaterial
          color="#e2c48d"
          metalness={0.8}
          roughness={0.26}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

/**
 * 5. Mandala / Madhubani Medallion
 * Concentric sacred geometry in terracotta and champagne gold.
 */
function MandalaMedallion() {
  const petals = useMemo(() => Array.from({ length: 12 }, (_, i) => i), []);
  const outerBeads = useMemo(() => Array.from({ length: 18 }, (_, i) => i), []);

  return (
    <group>
      {/* Center hammered gold medallion boss */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.28, 0.3, 0.08, 32]} />
        <meshPhysicalMaterial
          color="#e2c48d"
          metalness={0.88}
          roughness={0.22}
          clearcoat={0.25}
        />
      </mesh>
      <mesh position={[0, 0, 0.03]} scale={[1, 1, 0.45]}>
        <sphereGeometry args={[0.2, 24, 24]} />
        <meshStandardMaterial color="#f08046" roughness={0.5} metalness={0.35} />
      </mesh>

      {/* Inner lotus petals */}
      {petals.map((i) => {
        const angle = (i / petals.length) * Math.PI * 2;
        return (
          <group key={i} rotation={[0, 0, angle]}>
            <mesh position={[0, 0.48, 0]} scale={[0.42, 0.9, 0.18]}>
              <octahedronGeometry args={[0.24, 0]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? "#f08046" : "#e2c48d"}
                roughness={0.45}
                metalness={i % 2 === 0 ? 0.25 : 0.78}
              />
            </mesh>
          </group>
        );
      })}

      {/* Concentric rings */}
      <mesh>
        <torusGeometry args={[0.7, 0.032, 16, 64]} />
        <meshStandardMaterial color="#e2c48d" metalness={0.85} roughness={0.24} />
      </mesh>
      <mesh>
        <torusGeometry args={[0.92, 0.026, 16, 64]} />
        <meshStandardMaterial color="#f08046" metalness={0.3} roughness={0.55} />
      </mesh>
      <mesh>
        <torusGeometry args={[1.08, 0.02, 14, 64]} />
        <meshStandardMaterial color="#e2c48d" metalness={0.85} roughness={0.24} />
      </mesh>

      {/* Outer beaded mandala pearls */}
      {outerBeads.map((i) => {
        const a = (i / outerBeads.length) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 1.0, Math.sin(a) * 1.0, 0]}>
            <sphereGeometry args={[0.042, 12, 12]} />
            <meshStandardMaterial color="#e2c48d" metalness={0.9} roughness={0.2} />
          </mesh>
        );
      })}
    </group>
  );
}

function ScrollChoreography({ compact = false }: { compact?: boolean }) {
  const rootRef = useRef<THREE.Group>(null);
  const matkaRef = useRef<THREE.Group>(null);
  const diyaRef = useRef<THREE.Group>(null);
  const kalashRef = useRef<THREE.Group>(null);
  const silkRef = useRef<THREE.Group>(null);
  const mandalaRef = useRef<THREE.Group>(null);

  const scrollTargetRef = useRef(0);
  const scrollSmoothRef = useRef(0);
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const pointerSmoothRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollTargetRef.current = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerTargetRef.current = { x: nx, y: ny };
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);
    const lerpFactor = 1 - Math.exp(-dt * 4.2);

    scrollSmoothRef.current = THREE.MathUtils.lerp(
      scrollSmoothRef.current,
      scrollTargetRef.current,
      lerpFactor
    );
    pointerSmoothRef.current.x = THREE.MathUtils.lerp(
      pointerSmoothRef.current.x,
      pointerTargetRef.current.x,
      lerpFactor
    );
    pointerSmoothRef.current.y = THREE.MathUtils.lerp(
      pointerSmoothRef.current.y,
      pointerTargetRef.current.y,
      lerpFactor
    );

    const s = scrollSmoothRef.current;
    const px = pointerSmoothRef.current.x;
    const py = pointerSmoothRef.current.y;
    const spread = compact ? 1.05 : 1.0;

    if (rootRef.current) {
      rootRef.current.rotation.y = px * 0.08;
      rootRef.current.rotation.x = py * -0.05;
    }

    // 1. Terracotta Matka: top-left hero -> sweeps across bottom-right
    if (matkaRef.current) {
      matkaRef.current.position.x = THREE.MathUtils.lerp(
        -4.1 * spread,
        3.9 * spread,
        s
      );
      matkaRef.current.position.y =
        THREE.MathUtils.lerp(1.45, -1.8, s) + Math.sin(t * 0.85) * 0.14;
      matkaRef.current.position.z = THREE.MathUtils.lerp(-0.5, 1.4, Math.sin(s * Math.PI));
      matkaRef.current.rotation.y = t * 0.3 + s * Math.PI * 1.3;
      matkaRef.current.rotation.z = -0.14 + Math.sin(t * 0.5) * 0.06;
    }

    // 2. Glowing Diya: bottom-left -> rises toward center-left studio
    if (diyaRef.current) {
      diyaRef.current.position.x = THREE.MathUtils.lerp(
        -3.6 * spread,
        -4.2 * spread,
        s
      );
      diyaRef.current.position.y =
        THREE.MathUtils.lerp(-1.95, 1.65, s) + Math.cos(t * 0.95) * 0.12;
      diyaRef.current.position.z = THREE.MathUtils.lerp(1.1, -0.4, s);
      diyaRef.current.rotation.y = -0.4 + t * 0.25 + s * 1.8;
      diyaRef.current.rotation.x = 0.24 + Math.sin(t * 0.65) * 0.05;
    }

    // 3. Brass Kalash: top-right hero -> drifts mid-left lower
    if (kalashRef.current) {
      kalashRef.current.position.x = THREE.MathUtils.lerp(
        4.2 * spread,
        -3.8 * spread,
        s
      );
      kalashRef.current.position.y =
        THREE.MathUtils.lerp(1.35, -1.45, s) + Math.sin(t * 0.78 + 1.2) * 0.15;
      kalashRef.current.position.z = THREE.MathUtils.lerp(0.2, 1.6, Math.sin(s * Math.PI));
      kalashRef.current.rotation.y = -t * 0.35 + s * 2.2;
      kalashRef.current.rotation.z = 0.12 + Math.cos(t * 0.45) * 0.05;
    }

    // 4. Woven Handloom Silk Ribbon: glides softly across upper/mid background
    if (silkRef.current) {
      silkRef.current.position.x = THREE.MathUtils.lerp(
        3.5 * spread,
        3.2 * spread,
        s
      );
      silkRef.current.position.y =
        THREE.MathUtils.lerp(-1.75, 1.9, s) + Math.sin(t * 0.65 + 2.4) * 0.16;
      silkRef.current.position.z = THREE.MathUtils.lerp(-1.8, -0.6, s);
      silkRef.current.rotation.y = -0.35 + Math.sin(t * 0.35) * 0.18 + s * 0.9;
    }

    // 5. Mandala Medallion: deep center-right anchor rotating steadily
    if (mandalaRef.current) {
      mandalaRef.current.position.x = THREE.MathUtils.lerp(0.2, 4.4 * spread, s);
      mandalaRef.current.position.y =
        THREE.MathUtils.lerp(-2.5, 0.3, s) + Math.cos(t * 0.6 + 0.7) * 0.13;
      mandalaRef.current.position.z = THREE.MathUtils.lerp(-3.4, -1.2, s);
      mandalaRef.current.rotation.z = t * 0.22 + s * Math.PI;
      mandalaRef.current.rotation.y = Math.sin(t * 0.4) * 0.25;
    }
  });

  return (
    <group ref={rootRef}>
      {/* Warm workshop atmospheric dust motes */}
      <Sparkles
        count={42}
        scale={[14, 9, 8]}
        size={1.7}
        speed={0.22}
        opacity={0.35}
        color="#e2c48d"
      />

      <group ref={matkaRef} scale={compact ? 0.85 : 0.98}>
        <Float speed={1.4} rotationIntensity={0.22} floatIntensity={0.35}>
          <TerracottaMatka />
        </Float>
      </group>

      <group ref={diyaRef} scale={compact ? 0.9 : 1.08}>
        <Float speed={1.7} rotationIntensity={0.2} floatIntensity={0.3}>
          <GlowingDiya />
        </Float>
      </group>

      <group ref={kalashRef} scale={compact ? 0.82 : 0.95}>
        <Float speed={1.3} rotationIntensity={0.24} floatIntensity={0.38}>
          <BrassKalash />
        </Float>
      </group>

      <group ref={silkRef} scale={compact ? 0.78 : 0.92}>
        <Float speed={1.1} rotationIntensity={0.14} floatIntensity={0.28}>
          <HandloomSilkRibbon />
        </Float>
      </group>

      <group ref={mandalaRef} scale={compact ? 0.88 : 1.05}>
        <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.25}>
          <MandalaMedallion />
        </Float>
      </group>
    </group>
  );
}

const emptySubscribe = () => () => {};

export default function Handicrafts3DScene({ compact = false }: SceneProps) {
  const [lowDataMode] = useLowDataMode();
  const [themeMode] = useThemeMode();
  const isLight = themeMode === "light";
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const webglReady = useMemo(() => {
    if (!isClient || lowDataMode) return false;
    try {
      const canvas = document.createElement("canvas");
      return Boolean(
        canvas.getContext("webgl2") ||
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl")
      );
    } catch {
      return false;
    }
  }, [isClient, lowDataMode]);

  if (!webglReady) {
    return <FallbackBackdrop isLight={isLight} />;
  }

  return (
    <WebGLErrorBoundary fallback={<FallbackBackdrop isLight={isLight} />}>
      <div
        aria-hidden="true"
        className={`fixed inset-0 -z-10 pointer-events-none ${
          isLight ? "bg-[#f8f3ea]" : "bg-[#141312]"
        }`}
      >
        {/* Subtle studio radial ambient glow behind 3D canvas */}
        <div
          className={`absolute inset-0 ${isLight ? "opacity-90" : "opacity-60"}`}
          style={{
            background: isLight
              ? "radial-gradient(ellipse 75% 55% at 50% 30%, rgba(240, 128, 70, 0.12) 0%, rgba(226, 196, 141, 0.14) 45%, rgba(248, 243, 234, 0.96) 100%)"
              : "radial-gradient(ellipse 75% 55% at 50% 30%, rgba(240, 128, 70, 0.14) 0%, rgba(226, 196, 141, 0.06) 45%, rgba(20, 19, 18, 0.95) 100%)",
          }}
        />
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 10], fov: 42, near: 0.1, far: 50 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          {/* Warm Studio Lighting (brighter ambient for light mode) */}
          <ambientLight
            intensity={isLight ? 0.95 : 0.5}
            color={isLight ? "#fffbf4" : "#fff2e2"}
          />
          <directionalLight position={[6, 8, 6]} intensity={1.9} color="#e2c48d" />
          <pointLight
            position={[-6, -2, 5]}
            intensity={20}
            distance={24}
            color="#f08046"
          />
          <pointLight
            position={[5, -4, 4]}
            intensity={14}
            distance={20}
            color="#d4af37"
          />

          {/* Procedural Studio Environment Reflections (no external HDR requests) */}
          <Environment resolution={256} frames={1}>
            <Lightformer
              form="circle"
              intensity={3}
              color="#e2c48d"
              scale={5}
              position={[4, 5, 4]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#f08046"
              scale={[6, 3, 1]}
              position={[-6, -1, 3]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="ring"
              intensity={1.6}
              color="#fff5e6"
              scale={4}
              position={[0, 6, -4]}
              target={[0, 0, 0]}
            />
          </Environment>

          <ScrollChoreography compact={compact} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
