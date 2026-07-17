import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ReactLenis } from 'lenis/react'
import 'lenis/dist/lenis.css'
import './index.css'
import App from './App.jsx'

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ReactLenis
      root
      options={{
        autoRaf: true,
        lerp: reducedMotion ? 1 : 0.085,
        smoothWheel: !reducedMotion,
        wheelMultiplier: 0.9,
        touchMultiplier: 1,
        anchors: reducedMotion ? true : { lerp: 0.075, offset: -72 },
      }}
    >
      <App />
    </ReactLenis>
  </StrictMode>,
)
