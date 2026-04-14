import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

function TorusKnot() {
  const knotRef = useRef();
  const lightRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (knotRef.current) {
      knotRef.current.rotation.x = t * 0.4;
      knotRef.current.rotation.y = t * 0.6;
    }
    if (lightRef.current) {
      lightRef.current.position.x = Math.cos(t) * 3;
      lightRef.current.position.y = Math.sin(t) * 3;
    }
  });

  return (
    <>
      <ambientLight color="#223366" intensity={1} />
      <pointLight ref={lightRef} color="#4f9eff" intensity={4} distance={10} position={[3, 3, 3]} />
      <pointLight color="#a78bfa" intensity={3} distance={8} position={[-3, -2, 2]} />
      <pointLight color="#34d399" intensity={2} distance={6} position={[0, 3, -2]} />

      <group ref={knotRef}>
        <mesh>
          <torusKnotGeometry args={[1.2, 0.35, 128, 16, 2, 3]} />
          <meshPhongMaterial
            color="#0a1f44"
            emissive="#0a1f44"
            specular="#4f9eff"
            shininess={80}
          />
        </mesh>
        <mesh>
          <torusKnotGeometry args={[1.22, 0.36, 128, 16, 2, 3]} />
          <meshBasicMaterial color="#4f9eff" wireframe transparent opacity={0.25} />
        </mesh>
      </group>
    </>
  );
}

export default function AboutScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 50 }}
      style={{ width: "100%", height: "100%" }}
      gl={{ alpha: true, antialias: true }}
    >
      <TorusKnot />
    </Canvas>
  );
}
