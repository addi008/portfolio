import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { SceneRenderer } from "./SceneRenderer";
import { HeroObject } from "./HeroObject";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Hero3D() {
  const reducedMotion = useReducedMotion();

  return (
    <SceneRenderer eager cameraPosition={[0, 0, 6]} fov={42}>
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 3, 4]} intensity={0.9} color="#6ea8ff" />
      <pointLight position={[-3, -2, -2]} intensity={0.6} color="#8b7bff" />

      <HeroObject coreColor="#2a3040" wireColor="#6ea8ff" ringColor="#8b7bff" reducedMotion={reducedMotion} />

      {!reducedMotion && (
        <EffectComposer>
          <Bloom intensity={0.3} luminanceThreshold={0.4} luminanceSmoothing={0.9} mipmapBlur />
        </EffectComposer>
      )}
    </SceneRenderer>
  );
}
