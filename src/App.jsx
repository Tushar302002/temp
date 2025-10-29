import { useState, useEffect } from 'react'
import Scene from './components/Scene'
import UI from './components/UI'
import { preloadTextures } from './utils/textureCache'
import { preloadModel } from './utils/modelCache'

export default function App() {
  const [textures, setTextures] = useState({
    cushions: null,
    backCushions: null,
    decorativeCushions: null,
    armrest: null,
    backSofa:null,
  })

  const [sofaLayout, setSofaLayout] = useState('left')
  const [hoveredGroup, setHoveredGroup] = useState(null); 
  const [loading, setLoading] = useState(true)
  const [fadeOut, setFadeOut] = useState(false)
  const [showScene, setShowScene] = useState(false)
  const [aaMode, setAaMode] = useState("None")

  useEffect(() => {
    async function loadAll() {
      try {
        // Preload all assets
        await Promise.all([
          preloadTextures(),
          preloadModel('/models/sofa.glb'),
        ])

        // Trigger fade out
        setFadeOut(true)

        // Delay showing scene slightly (sync with fade)
        setTimeout(() => {
          setShowScene(true)
          setLoading(false)
        }, 800)
      } catch (err) {
        console.error('Preloading failed:', err)
        setLoading(false)
        setShowScene(true)
      }
    }

    loadAll()
  }, [])

  return (
    <div className="relative h-screen w-screen overflow-hidden">
      {/* Loader Overlay */}
      {loading && (
        <div
          className={`h-screen flex items-center justify-center bg-black text-white text-[40px] transition-opacity duration-700 z-20 ${
            fadeOut ? 'opacity-0' : 'opacity-100'
          }`}
        >
          Loading...
        </div>
      )}

      {/* 3D Scene + UI with fade-in */}
      <div
        className={`flex h-screen w-screen transition-opacity duration-700 ${
          showScene ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="w-[75%] h-full">
          <Scene textures={textures} layout={sofaLayout} hoveredGroup={hoveredGroup} aaMode={aaMode}/>
        </div>

        <div className="w-[25%] h-full">
          <UI textures={textures} setTextures={setTextures} layout={sofaLayout} setLayout={setSofaLayout}  setHoveredGroup={setHoveredGroup} aaMode={aaMode} setAaMode={setAaMode}/>
        </div>
      </div>
    </div>
  )
}
