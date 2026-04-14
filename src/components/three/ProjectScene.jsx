import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function ProjectMesh({ color1, color2, geoType }) {
  const meshRef = useRef();

  const geometry = useMemo(() => {
    if (geoType === 0) return new THREE.IcosahedronGeometry(1, 1);
    if (geoType === 1) return new THREE.OctahedronGeometry(1.1, 0);
    return new THREE.TorusGeometry(0.9, 0.35, 16, 40);
  }, [geoType]);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.007;
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <group ref={meshRef}>
      <mesh geometry={geometry}>
        <meshPhongMaterial color="#060f24" specular={color1} shininess={60} />
      </mesh>
      <mesh geometry={geometry}>
        <meshBasicMaterial color={color1} wireframe transparent opacity={0.2} />
      </mesh>
    </group>
  );
}

function MiniParticles({ color, count = 300 }) {
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) arr[i] = (Math.random() - 0.5) * 6;
    return arr;
  }, [count]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial color={color} size={0.04} transparent opacity={0.5} />
    </points>
  );
}

export default function ProjectScene({ color1 = "#4f9eff", color2 = "#a78bfa", geoType = 0 }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 3.5], fov: 60 }}
      style={{ width: "100%", height: "100%" }}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight color="#112244" intensity={0.5} />
      <pointLight color={color1} intensity={4} distance={10} position={[2, 2, 2]} />
      <pointLight color={color2} intensity={3} distance={8} position={[-2, -2, 1]} />
      <ProjectMesh color1={color1} color2={color2} geoType={geoType} />
      <MiniParticles color={color1} />
    </Canvas>
  );
}
