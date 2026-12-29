import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ResourceFlowLineProps {
  from: [number, number, number];
  to: [number, number, number];
  resourceType: string;
  quantity?: number;
  active?: boolean;
}

const RESOURCE_COLORS: Record<string, string> = {
  ELECTRICITY: '#eab308', // yellow
  WATER: '#3b82f6', // blue
  THERMAL: '#f97316', // orange
  WASTE: '#78350f', // brown
};

export default function ResourceFlowLine({ from, to, resourceType, quantity = 1, active = true }: ResourceFlowLineProps) {
  const lineRef = useRef<THREE.Line>(null);
  const particleRef = useRef<THREE.Mesh>(null);
  
  const color = RESOURCE_COLORS[resourceType] || '#ffffff';
  
  // Create line geometry
  const points = [new THREE.Vector3(...from), new THREE.Vector3(...to)];
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  
  // Animation for particle
  useFrame((state) => {
    if (active && particleRef.current) {
      const time = state.clock.getElapsedTime();
      const speed = 1.5;
      const progress = (time * speed) % 1;
      
      const start = new THREE.Vector3(...from);
      const end = new THREE.Vector3(...to);
      const currentPos = new THREE.Vector3().lerpVectors(start, end, progress);
      
      particleRef.current.position.copy(currentPos);
      
      if (lineRef.current) {
        (lineRef.current.material as THREE.LineBasicMaterial).opacity = 0.5 + Math.sin(time * 3) * 0.3;
      }
    }
  });

  return (
    <group>
      <line ref={lineRef}>
        <bufferGeometry attach="geometry" {...geometry} />
        <lineBasicMaterial attach="material" color={color} transparent opacity={0.8} />
      </line>
      
      {active && (
        <mesh ref={particleRef}>
          <sphereGeometry args={[0.2 * Math.min(quantity, 5), 8, 8]} />
          <meshBasicMaterial color={color} />
        </mesh>
      )}
    </group>
  );
}
