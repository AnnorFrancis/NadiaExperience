import React, { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Environment, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

export default function Scene() {
  const { viewport, mouse } = useThree();
  const groupRef = useRef();

  // Gentle floating and mouse parallax
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t / 2) * 0.2;
      groupRef.current.rotation.y = Math.sin(t / 4) * 0.1;
      
      const targetX = (mouse.x * viewport.width) / 20;
      const targetY = (mouse.y * viewport.height) / 20;
      
      groupRef.current.rotation.x += (targetY - groupRef.current.rotation.x) * 0.05;
      groupRef.current.rotation.y += (targetX - groupRef.current.rotation.y) * 0.05;
    }
  });

  return (
    <>
      {/* Very bright and colorful lighting */}
      <ambientLight intensity={1.5} color="#ffffff" />
      <directionalLight position={[10, 10, 5]} intensity={2.5} color="#ffb199" />
      <directionalLight position={[-10, -10, -5]} intensity={2} color="#fecfef" />
      
      {/* Colorful background environment (adds lovely reflections) */}
      <Environment preset="sunset" />
      
      {/* Floating magical sparkles */}
      <Sparkles count={300} scale={15} size={6} speed={0.5} opacity={0.8} color="#ff0844" />
      <Sparkles count={200} scale={15} size={4} speed={0.8} opacity={0.6} color="#fda085" />

      <group ref={groupRef}>
        {/* Large colorful abstract fluid shapes */}
        <Float speed={2} rotationIntensity={1.5} floatIntensity={2} position={[-3, 2, -5]}>
          <mesh>
            <sphereGeometry args={[2, 64, 64]} />
            <MeshDistortMaterial color="#ff9a9e" envMapIntensity={2} clearcoat={1} clearcoatRoughness={0.1} metalness={0.1} roughness={0.2} distort={0.6} speed={2} />
          </mesh>
        </Float>

        <Float speed={3} rotationIntensity={2} floatIntensity={2} position={[4, -3, -4]}>
          <mesh>
            <sphereGeometry args={[2.5, 64, 64]} />
            <MeshDistortMaterial color="#fecfef" envMapIntensity={2} clearcoat={1} clearcoatRoughness={0.1} metalness={0.2} roughness={0.1} distort={0.5} speed={3} />
          </mesh>
        </Float>

        <Float speed={2.5} rotationIntensity={1} floatIntensity={3} position={[0, 0, -8]}>
          <mesh>
            <sphereGeometry args={[3, 64, 64]} />
            <MeshDistortMaterial color="#f6d365" envMapIntensity={1.5} clearcoat={1} clearcoatRoughness={0} metalness={0.1} roughness={0.2} distort={0.4} speed={1.5} />
          </mesh>
        </Float>
        
        {/* Decorative floating rings/donuts */}
        <Float speed={4} rotationIntensity={3} floatIntensity={2} position={[-5, -2, -2]}>
          <mesh>
            <torusGeometry args={[1, 0.3, 16, 100]} />
            <meshStandardMaterial color="#fda085" roughness={0.1} metalness={0.3} />
          </mesh>
        </Float>

        <Float speed={3} rotationIntensity={4} floatIntensity={3} position={[5, 3, -3]}>
          <mesh>
            <torusGeometry args={[0.8, 0.2, 16, 100]} />
            <meshStandardMaterial color="#ff0844" roughness={0.2} metalness={0.2} />
          </mesh>
        </Float>
      </group>
    </>
  );
}
