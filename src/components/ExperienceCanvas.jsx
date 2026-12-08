import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, Stars } from "@react-three/drei";
import { useRef } from "react";

function Core() {
  const mesh = useRef();
  const wire = useRef();

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y += 0.003;
      mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.12;
    }
    if (wire.current) {
      wire.current.rotation.y -= 0.002;
      wire.current.rotation.z += 0.0015;
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.22} floatIntensity={0.65}>
      <group>
        <mesh ref={mesh}>
          <icosahedronGeometry args={[1.85, 3]} />
          <meshStandardMaterial
            color="#260800"
            emissive="#ff4500"
            emissiveIntensity={1.5}
            roughness={0.35}
            metalness={0.68}
          />
        </mesh>

        <mesh ref={wire} scale={1.16}>
          <icosahedronGeometry args={[1.85, 1]} />
          <meshBasicMaterial color="#ff823a" wireframe transparent opacity={0.28} />
        </mesh>
      </group>
    </Float>
  );
}

function Rings() {
  const ring1 = useRef();
  const ring2 = useRef();

  useFrame(() => {
    if (ring1.current) ring1.current.rotation.z += 0.0014;
    if (ring2.current) ring2.current.rotation.y -= 0.0011;
  });

  return (
    <>
      <mesh ref={ring1} rotation={[1.2, 0.25, 0]}>
        <torusGeometry args={[2.85, 0.018, 16, 160]} />
        <meshBasicMaterial color="#ff5a1f" />
      </mesh>

      <mesh ref={ring2} rotation={[1.45, -0.45, 0]}>
        <torusGeometry args={[3.25, 0.01, 16, 160]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.55} />
      </mesh>
    </>
  );
}

export default function ExperienceCanvas() {
  return (
    <Canvas camera={{ position: [0, 0, 8.2], fov: 44 }} dpr={[1, 1.5]}>
      <ambientLight intensity={0.3} />
      <pointLight position={[3, 2, 5]} color="#ff6a33" intensity={16} />
      <pointLight position={[-4, -5, -3]} color="#38bdf8" intensity={6} />
      <Stars radius={32} depth={35} count={1100} factor={2} saturation={0} fade speed={0.35} />
      <Core />
      <Rings />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.55} />
    </Canvas>
  );
}
