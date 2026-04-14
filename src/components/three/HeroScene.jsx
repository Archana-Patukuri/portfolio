import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

function FloatingShape({ geometry, color, position, wireframe = true, opacity = 0.6 }) {
  const meshRef = useRef();
  const speed = useMemo(
    () => ({
      rotX: Math.random() * 0.015 - 0.0075,
      rotY: Math.random() * 0.012 - 0.006,
    }),
    []
  );

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += speed.rotX;
      meshRef.current.rotation.y += speed.rotY;
      meshRef.current.position.y +=
        Math.sin(state.clock.elapsedTime * 0.8 + position[0]) * 0.002;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <primitive object={geometry} attach="geometry" />
      <meshPhongMaterial
        color={color}
        wireframe={wireframe}
        transparent
        opacity={opacity}
      />
    </mesh>
  );
}

function Particles({ count = 1500 }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) {
      arr[i] = (Math.random() - 0.5) * 20;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.03;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial color="#4f9eff" size={0.03} transparent opacity={0.5} />
    </points>
  );
}

function Scene() {
  const shapes = useMemo(() => {
    const geos = [
      new THREE.IcosahedronGeometry(0.6, 0),
      new THREE.OctahedronGeometry(0.7, 0),
      new THREE.TetrahedronGeometry(0.65, 0),
      new THREE.IcosahedronGeometry(0.45, 1),
      new THREE.OctahedronGeometry(0.5, 0),
      new THREE.TetrahedronGeometry(0.4, 0),
    ];
    const colors = ["#4f9eff", "#4f9eff", "#a78bfa", "#a78bfa", "#34d399", "#34d399"];
    const opacities = [0.6, 0.6, 0.5, 0.5, 0.4, 0.4];

    return geos.map((geo, i) => ({
      geometry: geo,
      color: colors[i],
      opacity: opacities[i],
      position: [
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 5,
        (Math.random() - 0.5) * 3 - 1,
      ],
    }));
  }, []);

  return (
    <>
      <ambientLight color="#112244" intensity={0.8} />
      <directionalLight color="#4f9eff" intensity={2} position={[5, 5, 5]} />
      <pointLight color="#a78bfa" intensity={3} distance={10} position={[-3, 2, 2]} />
      <pointLight color="#34d399" intensity={2} distance={8} position={[3, -2, 1]} />

      {shapes.map((s, i) => (
        <Float key={i} speed={1.5} floatIntensity={0.5}>
          <FloatingShape
            geometry={s.geometry}
            color={s.color}
            position={s.position}
            opacity={s.opacity}
          />
        </Float>
      ))}

      <Particles />
    </>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 60 }}
      style={{ position: "absolute", inset: 0 }}
      gl={{ alpha: true, antialias: true }}
    >
      <Scene />
    </Canvas>
  );
}
