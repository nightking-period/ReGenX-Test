import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';

export interface Entity3D {
  id: string;
  type: string;
  position: { x: number; y: number; z: number };
  status: string;
  state?: any;
}

interface Building3DProps {
  entity: Entity3D;
  onClick?: (id: string) => void;
}

const STATUS_COLORS: Record<string, string> = {
  ACTIVE: '#10b981', // emerald
  IDLE: '#6b7280', // gray
  ALERT: '#f59e0b', // amber
  OFFLINE: '#991b1b', // dark red
};

export default function Building3D({ entity, onClick }: Building3DProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const lightRef = useRef<THREE.PointLight>(null);
  const [hovered, setHovered] = useState(false);
  
  const color = STATUS_COLORS[entity.status] || STATUS_COLORS.IDLE;
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Animation based on status or hover
    if (meshRef.current) {
      if (hovered) {
        meshRef.current.scale.setScalar(1.1);
      } else {
        meshRef.current.scale.setScalar(1.0);
      }
      
      // Pulse if alert
      if (entity.status === 'ALERT' && lightRef.current) {
        lightRef.current.intensity = 1 + Math.sin(time * 5) * 0.5;
      }
    }
    
    // Rotate hub and grid types
    if (meshRef.current && (entity.type === 'hub' || entity.type === 'grid')) {
      meshRef.current.rotation.y += 0.01;
      if (entity.type === 'hub') meshRef.current.rotation.x += 0.01;
    }
  });

  const getGeometryAndMaterial = () => {
    switch (entity.type) {
      case 'solar':
        return {
          geometry: <boxGeometry args={[2, 0.1, 2]} />,
          position: [entity.position.x, 1, entity.position.z] as [number, number, number],
          rotation: [Math.PI / 6, 0, 0] as [number, number, number],
        };
      case 'battery':
        return {
          geometry: <cylinderGeometry args={[0.8, 0.8, 1.5, 16]} />,
          position: [entity.position.x, 0.75, entity.position.z] as [number, number, number],
          rotation: [0, 0, 0] as [number, number, number],
        };
      case 'ev_station':
        return {
          geometry: <boxGeometry args={[0.5, 1.2, 0.5]} />,
          position: [entity.position.x, 0.6, entity.position.z] as [number, number, number],
          rotation: [0, 0, 0] as [number, number, number],
        };
      case 'water_tank':
        return {
          geometry: <cylinderGeometry args={[1.5, 1.5, 1, 16]} />,
          position: [entity.position.x, 0.5, entity.position.z] as [number, number, number],
          rotation: [0, 0, 0] as [number, number, number],
        };
      case 'hub':
        return {
          geometry: <octahedronGeometry args={[1]} />,
          position: [entity.position.x, 2, entity.position.z] as [number, number, number],
          rotation: [0, 0, 0] as [number, number, number],
        };
      case 'grid':
        return {
          geometry: <torusGeometry args={[1, 0.2, 16, 100]} />,
          position: [entity.position.x, 2, entity.position.z] as [number, number, number],
          rotation: [Math.PI / 2, 0, 0] as [number, number, number],
        };
      case 'building':
      case 'commercial':
      case 'industrial':
      default:
        return {
          geometry: <boxGeometry args={[1.5, 3, 1.5]} />,
          position: [entity.position.x, 1.5, entity.position.z] as [number, number, number],
          rotation: [0, 0, 0] as [number, number, number],
        };
    }
  };

  const shapeInfo = getGeometryAndMaterial();

  return (
    <group 
      position={shapeInfo.position} 
      rotation={shapeInfo.rotation}
      onClick={(e) => {
        e.stopPropagation();
        if (onClick) onClick(entity.id);
      }}
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
      onPointerOut={(e) => { e.stopPropagation(); setHovered(false); }}
    >
      <mesh ref={meshRef} castShadow receiveShadow>
        {shapeInfo.geometry}
        <meshStandardMaterial 
          color={color} 
          emissive={color} 
          emissiveIntensity={entity.type === 'hub' ? 0.8 : 0.2}
          roughness={0.7}
          metalness={0.3}
        />
      </mesh>
      
      {/* Status indicator light */}
      <pointLight 
        ref={lightRef}
        position={[0, 2, 0]} 
        color={color} 
        intensity={entity.status === 'OFFLINE' ? 0.1 : 1.5} 
        distance={4}
      />
      
      {/* Floating label */}
      {hovered && (
        <Text
          position={[0, 2.5, 0]}
          fontSize={0.4}
          color="white"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.05}
          outlineColor="black"
        >
          {entity.id}
        </Text>
      )}
    </group>
  );
}
