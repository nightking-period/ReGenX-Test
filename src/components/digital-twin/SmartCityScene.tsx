import React, { useState } from 'react';
import Building3D, { Entity3D } from './Building3D';
import ResourceFlowLine from './ResourceFlowLine';
import { useResourceStore } from '../../store/resourceStore';

const DEMO_ENTITIES: Entity3D[] = [
  { id: 'SOLAR_FARM_A', type: 'solar', position: {x: -8, y: 0, z: -5}, status: 'ACTIVE' },
  { id: 'RESIDENTIAL_B', type: 'building', position: {x: 0, y: 0, z: 0}, status: 'ACTIVE' },
  { id: 'EV_STATION_C', type: 'ev_station', position: {x: 5, y: 0, z: 3}, status: 'ACTIVE' },
  { id: 'BATTERY_D', type: 'battery', position: {x: -3, y: 0, z: 4}, status: 'IDLE' },
  { id: 'WATER_TANK_E', type: 'water_tank', position: {x: 8, y: 0, z: -3}, status: 'ACTIVE' },
  { id: 'COMMERCIAL_F', type: 'building', position: {x: 3, y: 0, z: -6}, status: 'ACTIVE' },
  { id: 'HUB_G', type: 'hub', position: {x: 0, y: 0, z: -8}, status: 'ACTIVE' },
  { id: 'GRID_H', type: 'grid', position: {x: -6, y: 0, z: 3}, status: 'ACTIVE' },
];

const DEMO_FLOWS = [
  { id: 'f1', fromId: 'SOLAR_FARM_A', toId: 'BATTERY_D', resourceType: 'ELECTRICITY', quantity: 3, active: true },
  { id: 'f2', fromId: 'BATTERY_D', toId: 'RESIDENTIAL_B', resourceType: 'ELECTRICITY', quantity: 2, active: true },
  { id: 'f3', fromId: 'WATER_TANK_E', toId: 'COMMERCIAL_F', resourceType: 'WATER', quantity: 4, active: true },
  { id: 'f4', fromId: 'GRID_H', toId: 'EV_STATION_C', resourceType: 'ELECTRICITY', quantity: 5, active: true },
];

export default function SmartCityScene() {
  let entities: Entity3D[] = [];
  let flows: any[] = [];

  try {
    const store = useResourceStore();
    entities = store.resourceState?.digitalTwin?.entities || [];
    flows = store.resourceState?.digitalTwin?.flows || [];
  } catch (e) {
    // Store might not be available or structured correctly yet
    console.warn("Digital Twin Store access failed, using demo data", e);
  }

  if (!entities || entities.length === 0) {
    entities = DEMO_ENTITIES;
  }
  
  if (!flows || flows.length === 0) {
    flows = DEMO_FLOWS;
  }

  const [activeEntityId, setActiveEntityId] = useState<string | null>(null);

  return (
    <group>
      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#064e3b" roughness={0.8} metalness={0.2} />
      </mesh>

      {/* Grid helper for tech look */}
      <gridHelper args={[40, 40, '#047857', '#022c22']} position={[0, 0.01, 0]} />

      {/* Entities */}
      {entities.map((entity) => (
        <Building3D 
          key={entity.id} 
          entity={entity} 
          onClick={setActiveEntityId} 
        />
      ))}

      {/* Resource Flows */}
      {flows.map((flow) => {
        const fromEntity = entities.find(e => e.id === flow.fromId);
        const toEntity = entities.find(e => e.id === flow.toId);
        
        if (fromEntity && toEntity) {
          const fromPos: [number, number, number] = [fromEntity.position.x, 2, fromEntity.position.z];
          const toPos: [number, number, number] = [toEntity.position.x, 2, toEntity.position.z];
          
          return (
            <ResourceFlowLine
              key={flow.id}
              from={fromPos}
              to={toPos}
              resourceType={flow.resourceType}
              quantity={flow.quantity}
              active={flow.active}
            />
          );
        }
        return null;
      })}
    </group>
  );
}
