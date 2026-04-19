"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Float } from "@react-three/drei";
import { useState, useRef, Suspense } from "react";
import * as THREE from "three";
import { usePathname } from "next/navigation";

// A glowing particles background
function ParticleField() {
  const ref = useRef<THREE.Points>(null);
  const [sphere] = useState(() => {
    // create random points in a sphere
    const points = new Float32Array(3000 * 3);
    for (let i = 0; i < 3000; i++) {
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(Math.random() * 2 - 1);
      const r = 10 + Math.random() * 20; // radius between 10 and 30
      points[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      points[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      points[i * 3 + 2] = r * Math.cos(phi);
    }
    return points;
  });

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y -= delta / 10;
      ref.current.rotation.x -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#00ffcc"
          size={0.06}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

// Floating mathematical shapes for aesthetic
function AbstractShapes() {
  const icoRef = useRef<THREE.Mesh>(null);
  const torusRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (icoRef.current) {
      icoRef.current.rotation.x += delta * 0.2;
      icoRef.current.rotation.y += delta * 0.3;
    }
    if (torusRef.current) {
      torusRef.current.rotation.x -= delta * 0.15;
      torusRef.current.rotation.y += delta * 0.25;
    }
  });

  return (
    <>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5} floatingRange={[-0.5, 0.5]}>
        <mesh ref={icoRef} position={[-4, 2, -3]}>
          <icosahedronGeometry args={[1.5, 0]} />
          <meshStandardMaterial 
            color="#00ffcc" 
            wireframe 
            transparent 
            opacity={0.4} 
          />
        </mesh>
      </Float>

      <Float speed={1.5} rotationIntensity={1} floatIntensity={2} floatingRange={[-0.5, 0.5]}>
        <mesh ref={torusRef} position={[4, -1, -5]}>
          <torusKnotGeometry args={[1.2, 0.4, 128, 16]} />
          <meshStandardMaterial 
            color="#ffffff" 
            emissive="#00ffcc"
            emissiveIntensity={0.2}
            metalness={0.9}
            roughness={0.3}
            wireframe={true}
            transparent
            opacity={0.15}
          />
        </mesh>
      </Float>
    </>
  );
}

// Camera Controller that interpolates position based on current route & mouse
function CameraRig() {
  const pathname = usePathname();
  const targetVec = new THREE.Vector3();

  useFrame((state) => {
    // Set target position based on route
    switch (pathname) {
      case "/":
        targetVec.set(0, 0, 8); // default view
        break;
      case "/about":
        targetVec.set(-3, 1, 6); // move left and up
        break;
      case "/work":
        targetVec.set(3, -1, 6); // move right and down
        break;
      case "/contact":
        targetVec.set(0, 3, 5); // move up, close
        break;
      default:
        targetVec.set(0, 0, 8);
    }
    
    // Add mouse parallax (pointer values are -1 to 1)
    const mouseX = state.pointer.x * 1.5; 
    const mouseY = state.pointer.y * 1.5;
    
    targetVec.x += mouseX;
    targetVec.y += mouseY;

    // smooth interpolation
    state.camera.position.lerp(targetVec, 0.05);
    state.camera.lookAt(0, 0, 0); // always look at center
  });

  return null;
}

export default function SceneCanvas() {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
      {/* Black space color matching CSS background */}
      <color attach="background" args={["#050508"]} />
      
      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 10, 5]} intensity={1} color="#00ffcc" />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#ffffff" />

      <Suspense fallback={null}>
        <ParticleField />
        <AbstractShapes />
        <CameraRig />
      </Suspense>
    </Canvas>
  );
}
