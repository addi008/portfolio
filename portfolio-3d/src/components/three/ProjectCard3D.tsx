import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ProjectCard3DProps {
  color: string;
  reducedMotion?: boolean;
}

/**
 * Small ambient 3D preview shown inside each project card's canvas slot
 * (see ProjectsSection). A rotating faceted gem shape colored per-project,
 * with a gentle hover "lift" driven by pointer state.
 */
export function ProjectCard3D({ color, reducedMotion = false }: ProjectCard3DProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    if (!reducedMotion) {
      meshRef.current.rotation.y += delta * (hovered ? 0.9 : 0.35);
      meshRef.current.rotation.x += delta * 0.15;
    }
    const targetScale = hovered ? 1.12 : 1;
    meshRef.current.scale.setScalar(
      THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale, 0.15)
    );
  });

  return (
    <group>
      <ambientLight intensity={0.6} />
      <directionalLight position={[2, 2, 3]} intensity={1} />
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color={color} roughness={0.25} metalness={0.55} />
      </mesh>
    </group>
  );
}
