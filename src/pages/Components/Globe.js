"use client";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars, useTexture } from "@react-three/drei";

function Earth() {
  const colorMap = useTexture("/earth_atmos_2048.jpg");

  return (
    <mesh>
      <sphereGeometry args={[1.5, 64, 64]} />
      <meshStandardMaterial map={colorMap} />
    </mesh>
  );
}

export default function Globe() {
  return (
    <div className="w-full h-screen bg-black">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[2, 2, 2]} />
        <Stars radius={300} depth={60} count={15000} factor={7} />
        <Earth />
        <OrbitControls enableZoom={true} />
      </Canvas>
    </div>
  );
}
