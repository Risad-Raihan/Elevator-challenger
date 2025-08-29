'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, PerspectiveCamera, Box, Plane } from '@react-three/drei';
import { Suspense, useRef, useState } from 'react';
import { useConfiguratorStore } from '@/lib/configurator/store';
import { useTexturedMaterial, TextureLoadingIndicator } from './TextureLoader';
import { SimpleTextureLoader } from './TexturePreloader';
import { TextureDebugger } from './TextureDebugger';
import { TextureDebugConsole, TextureStatusDisplay } from './TextureDebugConsole';
import { CategoryDebugger } from './CategoryDebugger';
import * as THREE from 'three';

// Component for floor with texture
function FloorSurface() {
  const { currentConfig } = useConfiguratorStore();
  const component = currentConfig.components.floor;
  
  const { material, isLoading, hasError } = useTexturedMaterial({
    imagePath: component.image,
    fallbackColor: component.material?.color || '#8B7355',
    metalness: component.material?.metalness || 0.1,
    roughness: component.material?.roughness || 0.8,
    repeatX: 2, // Floor tiles repeat
    repeatY: 2,
  });

  return (
    <>
      <Plane 
        args={[2, 2]} 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, -1, 0]}
      >
        <meshStandardMaterial {...material} />
      </Plane>
    </>
  );
}

// Component for ceiling with texture
function CeilingSurface() {
  const { currentConfig } = useConfiguratorStore();
  const component = currentConfig.components.ceiling;
  
  const { material, isLoading, hasError } = useTexturedMaterial({
    imagePath: component.image,
    fallbackColor: component.material?.color || '#F5F5F5',
    metalness: component.material?.metalness || 0.0,
    roughness: component.material?.roughness || 0.9,
    repeatX: 1, // Ceiling panels usually single or minimal repeat
    repeatY: 1,
  });

  return (
    <Plane 
      args={[2, 2]} 
      rotation={[Math.PI / 2, 0, 0]} 
      position={[0, 1, 0]}
    >
      <meshStandardMaterial {...material} />
    </Plane>
  );
}

// Component for COP panel with texture
function COPPanel() {
  const { currentConfig } = useConfiguratorStore();
  const component = currentConfig.components.cop;
  
  const { material, isLoading, hasError } = useTexturedMaterial({
    imagePath: component.image,
    fallbackColor: component.material?.color || '#2C3E50',
    metalness: component.material?.metalness || 0.8,
    roughness: component.material?.roughness || 0.2,
    repeatX: 1, // COP panels are single units
    repeatY: 1,
  });

  return (
    <Box 
      args={[0.1, 0.8, 0.3]} 
      position={[0.9, 0, 0.3]}
    >
      <meshStandardMaterial {...material} />
    </Box>
  );
}

// Component for handrail with texture
function Handrail() {
  const { currentConfig } = useConfiguratorStore();
  const component = currentConfig.components.handrail;
  
  const { material, isLoading, hasError } = useTexturedMaterial({
    imagePath: component.image,
    fallbackColor: component.material?.color || '#BDC3C7',
    metalness: component.material?.metalness || 0.9,
    roughness: component.material?.roughness || 0.1,
    repeatX: 6, // Handrails stretch along length
    repeatY: 1,
  });

  return (
    <Box 
      args={[1.8, 0.05, 0.05]} 
      position={[0, 0.3, -0.95]}
    >
      <meshStandardMaterial {...material} />
    </Box>
  );
}

// Component for LOP (Landing Operating Panel) - outside the elevator
function LOPPanel() {
  const { currentConfig } = useConfiguratorStore();
  const component = currentConfig.components.lop;
  
  const { material, isLoading, hasError } = useTexturedMaterial({
    imagePath: component.image,
    fallbackColor: component.material?.color || '#34495E',
    metalness: component.material?.metalness || 0.7,
    roughness: component.material?.roughness || 0.3,
    repeatX: 1, // LOP panels are single units
    repeatY: 1,
  });

  return (
    <Box 
      args={[0.05, 0.4, 0.2]} 
      position={[-1.1, 0, 0]}
    >
      <meshStandardMaterial {...material} />
    </Box>
  );
}

// Add wall panels with basic texture support
function WallPanel({ position, rotation, args = [2, 2] }: {
  position: [number, number, number];
  rotation?: [number, number, number];
  args?: [number, number];
}) {
  return (
    <Plane 
      args={args} 
      position={position}
      rotation={rotation}
    >
      <meshStandardMaterial 
        color="#E8E8E8" 
        roughness={0.7}
        metalness={0.0}
      />
    </Plane>
  );
}

function LiftCabin() {
  const { currentConfig } = useConfiguratorStore();
  const groupRef = useRef<THREE.Group>(null);

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Floor with texture */}
      <FloorSurface />

      {/* Ceiling with texture */}
      <CeilingSurface />

      {/* Walls - Basic materials for now */}
      <WallPanel position={[0, 0, -1]} />
      <WallPanel position={[-1, 0, 0]} rotation={[0, Math.PI / 2, 0]} />
      <WallPanel position={[1, 0, 0]} rotation={[0, -Math.PI / 2, 0]} />

      {/* COP Panel with texture */}
      <COPPanel />

      {/* Handrail with texture */}
      <Handrail />

      {/* LOP Panel outside elevator */}
      <LOPPanel />

      {/* Lighting */}
      <pointLight 
        position={[0, 0.9, 0]} 
        intensity={1} 
        color={'#F39C12'}
      />
      
      {/* Additional ceiling light for better illumination */}
      <spotLight
        position={[0, 0.95, 0]}
        angle={Math.PI / 4}
        penumbra={0.1}
        intensity={0.5}
        color={'#F39C12'}
        target-position={[0, -1, 0]}
      />
    </group>
  );
}

function LoadingOverlay() {
  const { currentConfig } = useConfiguratorStore();
  const [loadingStates, setLoadingStates] = useState({
    floor: true,
    ceiling: true,
    cop: true,
    handrail: true,
  });

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* You can add individual loading indicators here if needed */}
    </div>
  );
}

// 3D Loading fallback that can be used inside Canvas
function Loading3D() {
  return (
    <mesh position={[0, 0, 0]}>
      <boxGeometry args={[0.2, 0.2, 0.2]} />
      <meshStandardMaterial color="#1f6886" />
    </mesh>
  );
}

// HTML Loading fallback for outside Canvas
function LoadingFallback() {
  return (
    <div className="flex items-center justify-center h-full bg-gray-100">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1f6886] mx-auto mb-4"></div>
        <p className="text-gray-600">Loading 3D Viewer...</p>
      </div>
    </div>
  );
}

export default function LiftViewer() {
  return (
    <div className="w-full h-full bg-gradient-to-b from-gray-100 to-gray-200 relative">
      <Suspense fallback={<LoadingFallback />}>
        <Canvas>
          <Suspense fallback={<Loading3D />}>
            <PerspectiveCamera makeDefault position={[3, 2, 3]} />
            <OrbitControls 
              enablePan={true}
              enableZoom={true}
              enableRotate={true}
              minDistance={2}
              maxDistance={8}
              maxPolarAngle={Math.PI / 2}
              dampingFactor={0.05}
              enableDamping={true}
            />
            
                      <Environment preset="studio" />
          <ambientLight intensity={0.6} />
          <directionalLight 
            position={[5, 5, 5]} 
            intensity={1.2}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          {/* Additional lights for better texture visibility */}
          <directionalLight 
            position={[-3, 3, 3]} 
            intensity={0.8}
          />
          <directionalLight 
            position={[3, -2, 4]} 
            intensity={0.6}
          />
            
            <LiftCabin />
          </Suspense>
        </Canvas>
      </Suspense>
      
      <LoadingOverlay />
      <SimpleTextureLoader />
      <TextureStatusDisplay />
      <TextureDebugConsole />
      <CategoryDebugger />
      
      {/* Control hints */}
      <div className="absolute bottom-4 left-4 bg-black/50 text-white px-3 py-2 rounded text-sm">
        <div className="flex flex-col space-y-1">
          <span>🖱️ Drag to rotate</span>
          <span>🖱️ Scroll to zoom</span>
          <span>⌨️ Right-click + drag to pan</span>
        </div>
      </div>
    </div>
  );
}