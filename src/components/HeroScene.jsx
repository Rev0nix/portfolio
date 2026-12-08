import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useRef } from "react";

function Planet() {
  const planet = useRef();

  useFrame((state, delta) => {
    if (!planet.current) return;

    const time = state.clock.getElapsedTime();
    planet.current.rotation.y += delta * 0.18;
    planet.current.rotation.x = Math.sin(time * 0.28) * 0.1;

    planet.current.position.x +=
      (state.pointer.x * 0.35 - planet.current.position.x) * 0.02;
    planet.current.position.y +=
      (state.pointer.y * 0.25 - planet.current.position.y) * 0.02;
  });

  return (
    <Float speed={0.9} rotationIntensity={0.14} floatIntensity={0.28}>
      <group ref={planet} scale={0.68} position={[0.15, 0, 0]}>
        <mesh>
          <sphereGeometry args={[2.35, 96, 96]} />
          <meshStandardMaterial
            color="#1c0905"
            roughness={0.42}
            metalness={0.45}
            emissive="#6a1600"
            emissiveIntensity={1.2}
          />
        </mesh>

        <mesh scale={1.06}>
          <sphereGeometry args={[2.35, 64, 64]} />
          <meshBasicMaterial color="#ff5a1f" transparent opacity={0.08} />
        </mesh>

        <mesh rotation={[Math.PI / 2.7, 0.2, 0]}>
          <torusGeometry args={[2.9, 0.015, 16, 200]} />
          <meshBasicMaterial color="#ff5a1f" transparent opacity={0.85} />
        </mesh>

        <mesh rotation={[Math.PI / 2.55, -0.18, 0.14]}>
          <torusGeometry args={[3.22, 0.008, 12, 200]} />
          <meshBasicMaterial color="#ff904d" transparent opacity={0.48} />
        </mesh>

        <mesh rotation={[Math.PI / 3.1, 0.42, -0.22]}>
          <torusGeometry args={[3.5, 0.005, 12, 180]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.28} />
        </mesh>
      </group>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.25} />
      <pointLight position={[4, 3, 5]} intensity={24} distance={14} color="#ff4500" />
      <pointLight position={[-4, -2, 3]} intensity={10} distance={11} color="#ff8c42" />
      <pointLight position={[0, -4, -3]} intensity={6} distance={10} color="#38bdf8" />
      <Planet />
    </>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.4], fov: 40 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <Scene />
    </Canvas>
  );
}
