import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ScrollControls, Scroll } from '@react-three/drei';
import { EffectComposer, Bloom, Noise, Vignette } from '@react-three/postprocessing';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import { Scene } from './components/Scene';
import CustomCursor from './components/CustomCursor';

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', overflow: 'hidden', background: '#01030d' }}>
      <CustomCursor />
      
      {/* Fixed Navbar rendered on top of everything */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', zIndex: 9999 }}>
        <Navbar />
      </div>

      {/* Main 3D Canvas */}
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }} gl={{ antialias: false, alpha: false }}>
        <Suspense fallback={null}>
          
          <ScrollControls pages={10} damping={0.2} distance={1}>
            <Scroll>
              <Scene />
            </Scroll>
            
            <Scroll html style={{ width: '100%' }}>
              <div className="app-container" style={{ background: 'transparent' }}>
                <Hero />
                <About />
                <Experience />
                <Projects />
                <Skills />
                <Contact />
              </div>
            </Scroll>
          </ScrollControls>
          
          {/* Post-Processing Effects for that cinematic AAA feel */}
          <EffectComposer disableNormalPass multisampling={4}>
            <Bloom luminanceThreshold={0.2} mipmapBlur intensity={1.5} />
            <Noise opacity={0.03} />
            <Vignette eskil={false} offset={0.1} darkness={1.1} />
          </EffectComposer>

        </Suspense>
      </Canvas>
    </div>
  );
}

export default App;
