import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

const ParticleSwarm = ({ count, color, radiusMultiplier, speed, mouse }) => {
  const ref = useRef();
  
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);
      
      const r = Math.pow(Math.random(), 2) * radiusMultiplier; 
      
      let x = r * Math.sin(phi) * Math.cos(theta);
      let y = r * Math.sin(phi) * Math.sin(theta);
      let z = r * Math.cos(phi);

      y = y * 0.2; 

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
    }
    return pos;
  }, [count, radiusMultiplier]);

  useFrame((state, delta) => {
    ref.current.rotation.y -= delta * speed;
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    
    // Interactive mouse parallax effect
    const targetX = (mouse.current.x * 0.5);
    const targetY = (mouse.current.y * 0.5);
    
    ref.current.rotation.x += (targetY - ref.current.rotation.x) * 0.02;
    ref.current.rotation.z += (targetX - ref.current.rotation.z) * 0.02;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color={color}
        size={0.03}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        opacity={0.8}
      />
    </Points>
  );
};

const Scene = () => {
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <fog attach="fog" args={['#020617', 5, 15]} />
      <ambientLight intensity={0.5} />
      <group rotation={[0.2, 0, 0]}>
        {/* Arctic Frost Cyan Core */}
        <ParticleSwarm count={6000} color="#06b6d4" radiusMultiplier={8} speed={0.05} mouse={mouse} />
        {/* White Outer Arms */}
        <ParticleSwarm count={3000} color="#ffffff" radiusMultiplier={10} speed={0.03} mouse={mouse} />
        {/* Navy/Blue Sparse Stars */}
        <ParticleSwarm count={1000} color="#3b82f6" radiusMultiplier={15} speed={0.01} mouse={mouse} />
      </group>
    </>
  );
};

const ParticleBackground = () => {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1, background: '#020617' }}>
      <Canvas camera={{ position: [0, 3, 8], fov: 60 }}>
        <Scene />
      </Canvas>
    </div>
  );
};

export default ParticleBackground;
