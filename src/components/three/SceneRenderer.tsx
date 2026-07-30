import { Suspense, ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { useInView } from "react-intersection-observer";

interface SceneRendererProps {
  children: ReactNode;
  cameraPosition?: [number, number, number];
  fov?: number;
  eager?: boolean;
  className?: string;
}

/**
 * Every 3D canvas on the site goes through this wrapper. `eager` scenes
 * (the hero) mount immediately; everything else waits until it scrolls
 * into view, so we never run more than one or two WebGL contexts at once.
 */
export function SceneRenderer({
  children,
  cameraPosition = [0, 0, 5],
  fov = 45,
  eager = false,
  className = "scene-container",
}: SceneRendererProps) {
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: "150px" });
  const shouldRender = eager || inView;

  return (
    <div ref={ref} className={className} aria-hidden="true">
      {shouldRender && (
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: cameraPosition, fov }}
          gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}
        >
          <Suspense fallback={null}>{children}</Suspense>
        </Canvas>
      )}
    </div>
  );
}
