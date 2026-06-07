import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Loader } from '@react-three/drei';
import Scene from './components/Scene';
import Overlay from './components/Overlay';

function App() {
  return (
    <>
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <Suspense fallback={null}>
          <Scene />
          {/* Subtle environment lighting to give depth to materials */}
          <Environment preset="city" />
        </Suspense>
      </Canvas>
      
      <Loader 
        containerStyles={{ background: '#050505' }} 
        innerStyles={{ width: '300px' }}
        barStyles={{ background: '#c5a3ff' }}
        dataInterpolation={(p) => `Loading Magic... ${p.toFixed(0)}%`}
      />
      <Overlay />
    </>
  );
}

export default App;
