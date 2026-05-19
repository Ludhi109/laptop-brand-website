import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

// Procedural 3D Laptop Model
function LaptopModel({ foldAngle = 110, rgbColor = '#00f2fe', autoRotate = true, rotationSpeed = 0.5 }) {
  const laptopGroupRef = useRef();
  const screenHingeRef = useRef();

  // Convert fold angle from degrees to radians
  // 0 degrees = closed flat, 90 degrees = vertical, 115 degrees = premium tilt
  const targetRotationX = (foldAngle * Math.PI) / 180;

  useFrame((state, delta) => {
    // 1. Handle auto rotation
    if (autoRotate && laptopGroupRef.current) {
      laptopGroupRef.current.rotation.y += delta * rotationSpeed * 0.5;
    }

    // 2. Smoothly interpolate screen fold hinge rotation
    if (screenHingeRef.current) {
      screenHingeRef.current.rotation.x = THREE.MathUtils.lerp(
        screenHingeRef.current.rotation.x,
        -targetRotationX,
        0.1 // Lerp factor for cinematic smoothness
      );
    }
  });

  // Procedural keys grid data for realistic backlit mechanical keys
  const rows = 5;
  const cols = 12;
  const keys = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // Small randomized key height offset for premium micro-texture
      keys.push({
        id: `${r}-${c}`,
        x: (c - (cols - 1) / 2) * 0.18,
        z: (r - (rows - 1) / 2) * 0.18 - 0.05,
        w: 0.14 + (r === 4 && c === 5 ? 0.6 : 0), // Space bar wider
        h: 0.04,
        d: 0.14,
        visible: !(r === 4 && (c === 4 || c === 6)) // remove keys next to spacebar
      });
    }
  }

  return (
    <group ref={laptopGroupRef} position={[0, -0.4, 0]}>
      {/* 1. LOWER DECK CHASSIS (Keyboard, trackpad, ports) */}
      <group>
        {/* Main Base plate */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[3.2, 0.08, 2.2]} />
          <meshStandardMaterial 
            color="#14161f" 
            metalness={0.9} 
            roughness={0.25} 
            envMapIntensity={1}
          />
        </mesh>

        {/* Outer Chamfered Trim */}
        <mesh position={[0, -0.01, 0]}>
          <boxGeometry args={[3.22, 0.06, 2.22]} />
          <meshStandardMaterial color="#0c0d12" metalness={0.9} roughness={0.3} />
        </mesh>

        {/* Touchpad */}
        <mesh position={[0, 0.041, 0.65]}>
          <planeGeometry args={[0.8, 0.5]} />
          <meshStandardMaterial color="#212431" metalness={0.5} roughness={0.6} />
        </mesh>

        {/* Glowing Keyboard Plate (RGB Backdrop) */}
        <mesh position={[0, 0.041, -0.15]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.5, 1.1]} />
          <meshStandardMaterial 
            color={rgbColor} 
            emissive={rgbColor} 
            emissiveIntensity={1.8} 
            roughness={1}
          />
        </mesh>

        {/* Keyboard Deck keys */}
        {keys.map((key) => key.visible && (
          <mesh key={key.id} position={[key.x, 0.06, key.z]}>
            <boxGeometry args={[key.w, key.h, key.d]} />
            <meshStandardMaterial color="#0b0c10" roughness={0.3} metalness={0.8} />
          </mesh>
        ))}
      </group>

      {/* 2. LAPTOP HINGE & SCREEN ASSEMBLY */}
      {/* Hinge point aligned to the back edge of lower deck: z = -1.1, y = 0.04 */}
      <group ref={screenHingeRef} position={[0, 0.04, -1.1]}>
        
        {/* Screen Hinge Cylinder */}
        <mesh rotation={[0, 0, Math.PI / 2]} position={[0, 0, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 2.8, 16]} />
          <meshStandardMaterial color="#0c0d12" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Screen assembly (Rotates around Hinge) */}
        {/* Aligned so bottom of screen matches hinge axis */}
        <group position={[0, 1.1, 0]}>
          
          {/* Metal Lid Outer Back */}
          <mesh castShadow position={[0, 0, -0.02]}>
            <boxGeometry args={[3.2, 2.2, 0.04]} />
            <meshStandardMaterial 
              color="#111218" 
              metalness={0.95} 
              roughness={0.2}
            />
          </mesh>

          {/* Glowing Brand Crest on Outside of Lid */}
          <mesh position={[0, 0, -0.042]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[0.4, 0.4]} />
            <meshStandardMaterial 
              color={rgbColor} 
              emissive={rgbColor} 
              emissiveIntensity={2.5} 
              transparent
              opacity={0.9}
            />
          </mesh>

          {/* Screen Inner Bezel */}
          <mesh position={[0, 0, 0.005]}>
            <boxGeometry args={[3.1, 2.1, 0.01]} />
            <meshStandardMaterial color="#050608" roughness={0.6} />
          </mesh>

          {/* Glowing Premium Screen Panel */}
          <mesh position={[0, 0, 0.011]}>
            <planeGeometry args={[2.98, 1.98]} />
            <meshStandardMaterial 
              color="#020813"
              emissive={rgbColor}
              emissiveIntensity={0.35}
              roughness={0.1}
              metalness={0.1}
            />
          </mesh>

          {/* High-tech Screen Wallpaper Visualizer */}
          <mesh position={[0, 0, 0.012]}>
            <planeGeometry args={[2.8, 1.8]} />
            <meshBasicMaterial 
              transparent
              opacity={0.8}
              color="#ffffff"
            />
            {/* Embedded high-tech digital grid graphic on the screen */}
            <ambientLight intensity={0.2} />
          </mesh>

          {/* Procedural Screen Graphics (Dynamic holographic ring overlay) */}
          <group position={[0, 0, 0.013]}>
            <mesh>
              <ringGeometry args={[0.3, 0.35, 32]} />
              <meshBasicMaterial color={rgbColor} transparent opacity={0.65} />
            </mesh>
            <mesh rotation={[0, 0, Math.PI / 4]}>
              <ringGeometry args={[0.4, 0.42, 4]} />
              <meshBasicMaterial color={rgbColor} transparent opacity={0.4} />
            </mesh>
            <mesh rotation={[0, 0, -Math.PI / 6]}>
              <ringGeometry args={[0.15, 0.17, 32]} />
              <meshBasicMaterial color="#ffffff" transparent opacity={0.5} />
            </mesh>
          </group>

        </group>
      </group>
    </group>
  );
}

// Main Export Component incorporating Canvas configuration
export default function Laptop3D({ 
  foldAngle = 110, 
  rgbColor = '#00f2fe', 
  autoRotate = true, 
  rotationSpeed = 0.5, 
  interactive = true 
}) {
  return (
    <div className="w-full h-full min-h-[300px] flex items-center justify-center relative select-none">
      
      {/* Cinematic Studio Lighting Highlights */}
      <Canvas shadows gl={{ antialias: true, alpha: true }}>
        <PerspectiveCamera makeDefault position={[0, 1.2, 3.8]} fov={45} />
        
        <ambientLight intensity={0.4} />
        
        {/* Volumetric Key Spotlights */}
        <spotLight 
          position={[5, 10, 5]} 
          angle={0.25} 
          penumbra={1} 
          intensity={2.5} 
          castShadow 
          shadow-bias={-0.0001}
        />
        <spotLight 
          position={[-5, 5, -5]} 
          angle={0.3} 
          penumbra={1} 
          intensity={1.2} 
        />
        
        {/* Ambient neon rim lights */}
        <pointLight position={[0, 2, -2]} intensity={2.5} color={rgbColor} distance={8} />
        <pointLight position={[0, -2, 2]} intensity={0.5} color="#7928ca" distance={6} />
        
        {/* Procedural 3D model */}
        <LaptopModel 
          foldAngle={foldAngle} 
          rgbColor={rgbColor} 
          autoRotate={autoRotate} 
          rotationSpeed={rotationSpeed} 
        />

        {/* Orbit control layer */}
        {interactive && (
          <OrbitControls 
            enableZoom={false} 
            maxPolarAngle={Math.PI / 1.8} 
            minPolarAngle={Math.PI / 4}
            enablePan={false}
            dampingFactor={0.05}
            enableDamping
          />
        )}
      </Canvas>
    </div>
  );
}
