import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, Stars, Float, MeshDistortMaterial, MeshWobbleMaterial } from '@react-three/drei';

function AbstractSneaker() {
  return (
    <Float rotationIntensity={2} floatIntensity={2} speed={1.5}>
      <group>
        {/* Main Body */}
        <mesh position={[0, -0.2, 0]} castShadow>
          <boxGeometry args={[3.2, 0.5, 1.2]} />
          <meshStandardMaterial color="#111" roughness={0.1} metalness={0.9} />
        </mesh>
        
        {/* Upper structure */}
        <mesh position={[0.4, 0.4, 0]} castShadow>
          <boxGeometry args={[2.2, 1, 1.1]} />
          <MeshDistortMaterial 
            color="#00F0FF" 
            speed={2} 
            distort={0.2} 
            radius={0.7}
            emissive="#00F0FF"
            emissiveIntensity={0.5}
          />
        </mesh>

        {/* Highlight components */}
        <mesh position={[-0.8, 0.2, 0]} castShadow>
          <sphereGeometry args={[0.6, 32, 32]} />
          <MeshWobbleMaterial color="#fff" speed={1} factor={0.6} />
        </mesh>

        {/* Details - "Heel" */}
        <mesh position={[-1.2, 0.3, 0]} rotation={[0, 0, Math.PI / 6]}>
          <boxGeometry args={[0.5, 1.2, 0.8]} />
          <meshStandardMaterial color="#222" />
        </mesh>

        {/* Floating Rings for aesthetic */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
          <torusGeometry args={[2.5, 0.01, 16, 100]} />
          <meshBasicMaterial color="#00F0FF" transparent opacity={0.2} />
        </mesh>
        <mesh rotation={[Math.PI / 2, Math.PI / 4, 0]} position={[0, 0, 0]}>
          <torusGeometry args={[2.8, 0.005, 16, 100]} />
          <meshBasicMaterial color="#fff" transparent opacity={0.1} />
        </mesh>
      </group>
    </Float>
  );
}

export function ThreeViewer() {
  return (
    <div className="w-full h-full bg-[#0A0A0A] relative flex items-center justify-center cursor-move">
      <Canvas 
        shadows 
        camera={{ position: [5, 5, 5], fov: 35 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <Stage environment="night" intensity={0.5} shadows={{ type: 'contact', opacity: 0.4, blur: 2 }}>
            <AbstractSneaker />
          </Stage>
        </Suspense>
        
        <OrbitControls 
          enableZoom={true} 
          enablePan={false}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.5}
          autoRotate
          autoRotateSpeed={0.5}
          makeDefault 
        />
        
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
      </Canvas>
      
      {/* HUD overlays */}
      <div className="absolute top-8 right-8 flex flex-col items-end gap-1 pointer-events-none">
        <div className="w-16 h-0.5 bg-brand-accent animate-pulse" />
        <span className="text-[8px] font-black text-white/40 uppercase tracking-tighter">DATA_SYNC_ACTIVE</span>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-6 pointer-events-none opacity-40">
        <div className="flex flex-col items-center">
          <div className="text-[8px] font-black text-white uppercase tracking-widest mb-1">X-RADIUS</div>
          <div className="w-12 h-0.5 bg-white/20 relative overflow-hidden">
             <div className="absolute inset-0 bg-brand-accent w-1/2 animate-shimmer" style={{ animationDuration: '2s' }} />
          </div>
        </div>
        <div className="w-px h-6 bg-white/10" />
        <div className="flex flex-col items-center">
          <div className="text-[8px] font-black text-white uppercase tracking-widest mb-1">Y-RADIUS</div>
          <div className="w-12 h-0.5 bg-white/20 relative overflow-hidden">
             <div className="absolute inset-0 bg-brand-accent w-3/4 animate-shimmer" style={{ animationDuration: '1.5s' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
