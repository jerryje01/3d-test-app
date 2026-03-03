import { Canvas } from '@react-three/fiber'
import Scene from './Scene'
import './App.css'

function App() {
  return (
    <div className="app">
      <Canvas
        shadows
        camera={{ position: [6, 4, 6], fov: 55 }}
        gl={{ antialias: true }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}

export default App
