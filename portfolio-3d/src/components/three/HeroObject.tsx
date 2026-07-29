import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface HeroObjectProps {
  coreColor?: string;
  wireColor?: string;
  ringColor?: string;
  reducedMotion?: boolean;
}

/**
 * The hero shape: a flat-shaded low-poly icosahedron core, a faint
 * wireframe shell, and a single thin orbiting ring. No jitter or distort —
 * motion is slow and deliberate (subtle mouse-follow tilt + idle spin),
 * reading as engineered rather than decorative.
 */
export function HeroObject({
  coreColor = "#2a3040",
  wireColor = "#6ea8ff",
  ringColor = "#8b7bff",
  reducedMotion = false,
}: HeroObjectProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();

  useFrame((state) => {
    if (!groupRef.current) return;

    if (!reducedMotion) {
      const { mouse } = state;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        (mouse.x * viewport.width) / 14,
        0.03
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        (mouse.y * viewport.height) / 14,
        0.03
      );
      if (coreRef.current) coreRef.current.rotation.y += 0.0012;
      if (ringRef.current) ringRef.current.rotation.z += 0.0018;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshStandardMaterial color={coreColor} roughness={0.35} metalness={0.55} flatShading />
      </mesh>

      <mesh scale={1.22}>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshBasicMaterial color={wireColor} wireframe transparent opacity={0.35} />
      </mesh>

      <mesh ref={ringRef} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[2.3, 0.008, 8, 100]} />
        <meshBasicMaterial color={ringColor} transparent opacity={0.4} />
      </mesh>
    </group>
  );
}
