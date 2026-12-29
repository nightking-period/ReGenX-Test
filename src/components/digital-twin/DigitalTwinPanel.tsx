import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import SmartCityScene from './SmartCityScene';

export default function DigitalTwinPanel() {
  const [hasError, setHasError] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Simple Error Boundary for WebGL issues
  useEffect(() => {
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setHasError(true);
    };
    
    document.addEventListener('webglcontextlost', handleContextLost, false);
    return () => {
      document.removeEventListener('webglcontextlost', handleContextLost);
    };
  }, []);

  const FallbackUI = () => (
    <div className="w-full h-full flex items-center justify-center bg-gray-900 border border-gray-700 rounded-lg p-6">
      <div className="text-center">
        <div className="text-red-400 mb-2">
          <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-200">3D Visualization Unavailable</h3>
        <p className="text-sm text-gray-400 mt-1">Your browser might not support WebGL or the context was lost.</p>
        
        {/* 2D Fallback visualization */}
        <div className="mt-8 grid grid-cols-4 gap-4 p-4 border border-gray-800 rounded bg-gray-950">
          {[1,2,3,4,5,6,7,8].map(i => (
            <div key={i} className="h-12 w-12 bg-emerald-900/50 border border-emerald-500/30 rounded flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-gray-900/80 backdrop-blur border border-gray-800 rounded-xl flex flex-col w-full overflow-hidden" style={{ minHeight: '400px', height: '100%' }}>
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-800 flex justify-between items-center bg-gray-900/50">
        <div className="flex items-center space-x-3">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <h2 className="text-lg font-bold text-gray-100 tracking-wider">DIGITAL TWIN — SMART CITY</h2>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-xs font-mono text-gray-400">
            ENTITIES: <span className="text-emerald-400">8</span>
          </div>
          <div className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-900/40 text-emerald-400 border border-emerald-800/50">
            HYBRID MODE
          </div>
        </div>
      </div>

      {/* Canvas Container */}
      <div className="flex-1 relative w-full h-full min-h-[400px]">
        {!mounted || hasError ? (
          <FallbackUI />
        ) : (
          <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-emerald-500 font-mono">INITIALIZING NEURAL TWIN...</div>}>
            <Canvas 
              camera={{ position: [0, 15, 20], fov: 60 }}
              shadows
            >
              <color attach="background" args={['#030712']} />
              
              <ambientLight intensity={0.4} />
              <directionalLight 
                position={[10, 10, 5]} 
                intensity={1} 
                castShadow 
                shadow-mapSize-width={1024} 
                shadow-mapSize-height={1024} 
              />
              <hemisphereLight intensity={0.2} color="#ffffff" groundColor="#0f172a" />
              
              <OrbitControls 
                enablePan={true} 
                enableZoom={true} 
                maxPolarAngle={Math.PI / 2 - 0.05} // Prevent going below ground
                minDistance={5}
                maxDistance={50}
              />
              
              <SmartCityScene />
            </Canvas>
          </Suspense>
        )}
      </div>
    </div>
  );
}
