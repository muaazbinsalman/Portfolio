import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float, Grid, Html, Stars } from '@react-three/drei';
import { useScroll } from '@react-three/drei';
import * as THREE from 'three';

import Hero from './Hero';
import About from './About';
import Experience from './Experience';
import Projects from './Projects';
import Skills from './Skills';
import Contact from './Contact';

export const Scene = () => {
  const scroll = useScroll();
  const shardRef = useRef();
  const shardCount = 300;

  useEffect(() => {
    const dummy = new THREE.Object3D();
    for (let i = 0; i < shardCount; i++) {
      dummy.position.set(
        (Math.random() - 0.5) * 50,
        (Math.random() - 0.5) * 50,
        Math.random() * 10 - Math.random() * 100
      );
      dummy.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );
      dummy.scale.setScalar(Math.random() * 0.8 + 0.2);
      dummy.updateMatrix();
      if(shardRef.current) shardRef.current.setMatrixAt(i, dummy.matrix);
    }
    if(shardRef.current) shardRef.current.instanceMatrix.needsUpdate = true;
  }, []);

  useFrame((state, delta) => {
    const offset = scroll.offset; // 0 to 1
    
    // Camera flies forward from z=5 to z=-90
    state.camera.position.z = 5 - offset * 95;
    
    // Add a slight cinematic wobble to camera
    state.camera.position.x = Math.sin(offset * Math.PI * 4) * 0.5;
    state.camera.position.y = Math.cos(offset * Math.PI * 4) * 0.5;
    
    // Rotate shards
    if(shardRef.current) {
        shardRef.current.rotation.z += delta * 0.05;
        shardRef.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <>
      <color attach="background" args={['#01030d']} />
      <fog attach="fog" args={['#01030d', 5, 35]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 20, 10]} intensity={2} />
      <pointLight position={[0, 0, -20]} intensity={5} color="#06b6d4" distance={50} />
      <pointLight position={[0, 0, -60]} intensity={5} color="#ec4899" distance={50} />
      
      {/* Stars Background */}
      <Stars radius={50} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

      {/* Cyber Grid */}
      <Grid 
        position={[0, -6, -40]} 
        args={[200, 200]} 
        cellSize={1} 
        cellThickness={1} 
        cellColor="#06b6d4" 
        sectionSize={5} 
        sectionThickness={1.5} 
        sectionColor="#ffffff" 
        fadeDistance={60} 
        fadeStrength={1} 
      />
      <Grid 
        position={[0, 6, -40]} 
        rotation={[Math.PI, 0, 0]}
        args={[200, 200]} 
        cellSize={1} 
        cellThickness={1} 
        cellColor="#06b6d4" 
        sectionSize={5} 
        sectionThickness={1.5} 
        sectionColor="#ffffff" 
        fadeDistance={60} 
        fadeStrength={1} 
      />

      {/* Floating Shards InstancedMesh */}
      <instancedMesh ref={shardRef} args={[null, null, shardCount]}>
        <octahedronGeometry args={[0.5, 0]} />
        <meshStandardMaterial color="#06b6d4" transparent opacity={0.3} wireframe />
      </instancedMesh>

      {/* Big Typographies along the tunnel */}
      <Float speed={2} rotationIntensity={0.2} floatIntensity={1}>
        <Text position={[8, 0, -10]} fontSize={5} color="#0f172a" anchorX="center" anchorY="middle" rotation={[0, -0.2, 0]}>
          CYBERSECURITY
        </Text>
      </Float>
      <Float speed={2} rotationIntensity={0.2} floatIntensity={1}>
        <Text position={[-8, 0, -40]} fontSize={12} color="#0f172a" anchorX="center" anchorY="middle" rotation={[0, 0.2, 0]}>
          AI
        </Text>
      </Float>
    </>
  );
};
