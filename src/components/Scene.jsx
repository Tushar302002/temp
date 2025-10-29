import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, ContactShadows } from '@react-three/drei'
import { Environment } from "@react-three/drei"
import { useEffect, useMemo } from 'react'
import { getModel } from '../utils/modelCache'
import { getTexture } from '../utils/textureCache'
import gsap from 'gsap'
import * as THREE from 'three'
// import Zoom_AntiAliasing from './Zoom_AntiAliasing'
import UI_AntiAliasing from './UI_AntiAliasing'
// import CameraMove_AntiAliasing from './CameraMove_AntiAliasing'
import Lights from './Lights'
import React, { forwardRef, useRef } from "react"

const SofaModel = forwardRef(({ textures, layout, hoveredGroup }, ref) => {
  const cachedModel = getModel('/models/sofa.glb')

  const sceneClone = useMemo(() => {
    if (!cachedModel?.scene) return null
    return cachedModel.scene.clone(true)
  }, [cachedModel])

  // Clone materials once
  useEffect(() => {
    if (!sceneClone) return
    sceneClone.traverse((child) => {
      if (child.isMesh) {
        child.material = child.material.clone()
      }
    })
  }, [sceneClone])

  // Apply textures dynamically but smotthly
  useEffect(() => {
    if (!sceneClone) return

    const applyTextureSmoothly = (mesh, newTexture) => {
      if (!newTexture) return

      const mat = mesh.material

      // If no texture yet → apply instantly
      if (!mat.map) {
        mat.map = newTexture
        mat.needsUpdate = true
        return
      }

      // Keep reference to old texture
      const oldTexture = mat.map
      const newMap = newTexture

      // Create a blend uniform using mix of both
      const oldOpacity = { value: 1 }

      // Fade out old texture
      gsap.to(oldOpacity, {
        value: 0,
        duration: 0.6,
        ease: 'power2.inOut',
        onUpdate: () => {
          const mixCanvas = document.createElement('canvas')
          const ctx = mixCanvas.getContext('2d')
          const size = 512
          mixCanvas.width = size
          mixCanvas.height = size

          // Draw both textures blended based on opacity
          const oldImg = oldTexture.image
          const newImg = newMap.image

          if (oldImg && newImg) {
            ctx.globalAlpha = oldOpacity.value
            ctx.drawImage(oldImg, 0, 0, size, size)
            ctx.globalAlpha = 1 - oldOpacity.value
            ctx.drawImage(newImg, 0, 0, size, size)

            const blendedTex = new THREE.CanvasTexture(mixCanvas)
            mat.map = blendedTex
            mat.needsUpdate = true
          }
        },
        onComplete: () => {
          mat.map = newMap
          mat.needsUpdate = true
        },
      })
    }

    sceneClone.traverse((child) => {
      if (!child.isMesh) return
      const name = child.name.toLowerCase()

      // 🟩 Cushion Group
      if (['cushion1', 'cushion2', 'cushion3', 'cushion4'].includes(name) && textures.cushions)
        applyTextureSmoothly(child, getTexture(textures.cushions));

      // 🟨 Back Cushions
      else if (['back_cushion1', 'back_cushion2', 'back_cushion3'].includes(name) && textures.backCushions)
        applyTextureSmoothly(child, getTexture(textures.backCushions));

      // 🟧 Decorative Cushions
      else if (['cushiondecor1', 'cushiondecor2'].includes(name) && textures.decorativeCushions)
        applyTextureSmoothly(child, getTexture(textures.decorativeCushions));

      // 🟦 Armrests
      else if (['left_armrest', 'right_armrest'].includes(name) && textures.armrest)
        applyTextureSmoothly(child, getTexture(textures.armrest));

      // 🟥 Back Sofa
      else if (['back_sofa'].includes(name) && textures.backSofa)
        applyTextureSmoothly(child, getTexture(textures.backSofa));

    })
  }, [textures, sceneClone])

  // Mesh Outline When hovering over material
  // useEffect(() => {
  //   if (!sceneClone) return

  //   const highlightMap = {
  //     cushions: ['cushion1', 'cushion2', 'cushion3', 'cushion4'],
  //     backCushions: ['back_cushion1', 'back_cushion2', 'back_cushion3'],
  //     decorativeCushions: ['cushiondecor1', 'cushiondecor2'],
  //     armrest: ['left_armrest', 'right_armrest'],
  //     backSofa: ['back_sofa'],
  //   }

  //   sceneClone.traverse((child) => {
  //     if (!child.isMesh) return
  //     const groupKeys = Object.entries(highlightMap)
  //     const belongsTo = groupKeys.find(([_, names]) => names.includes(child.name))
  //     if (!belongsTo) return

  //     // Reset first
  //     child.material.emissive?.set(0x000000)

  //     // Apply glow if hovered
  //     if (belongsTo[0] === hoveredGroup) {
  //       child.material.emissive?.set(0x002288)
  //       child.material.emissiveIntensity = 0.6
  //     }
  //   })
  // }, [hoveredGroup, sceneClone])


  //1. Animate position change smoothly when layout changes
  useEffect(() => {
    if (!sceneClone) return

    const cushion4 = sceneClone.getObjectByName('cushion4')
    const base3 = sceneClone.getObjectByName('sofa_base3')
    if (!cushion4 || !base3) return

    const leftPositions = {
      cushion4: { z: -1.425 },
      base3: { z: -0.925 },
    }

    const rightPositions = {
      cushion4: { z: 0.5 },
      base3: { z: 1 },
    }

    const target = layout === 'left' ? leftPositions : rightPositions

    gsap.to(cushion4.position, {
      z: target.cushion4.z,
      duration: 1,
      ease: 'power2.inOut',
    })

    gsap.to(base3.position, {
      z: target.base3.z,
      duration: 1,
      ease: 'power2.inOut',
    })
  }, [layout, sceneClone])

  // 2. Animate layout transition smoothly (with bounce & rotation)
  // useEffect(() => {
  //   if (!sceneClone) return

  //   const cushion4 = sceneClone.getObjectByName('cushion4')
  //   const base3 = sceneClone.getObjectByName('sofa_base3')
  //   if (!cushion4 || !base3) return

  //   const left = {
  //     cushion4: { z: -1.425, rotationY: 0.03 },
  //     base3: { z: -0.925, rotationY: 0.03 },
  //   }

  //   const right = {
  //     cushion4: { z: 0.5, rotationY: -0.03 },
  //     base3: { z: 1, rotationY: -0.03 },
  //   }

  //   const target = layout === 'left' ? left : right

  //   // Animate both position + rotation with bounce effect
  //   gsap.to(cushion4.position, {
  //     z: target.cushion4.z,
  //     duration: 1.2,
  //     ease: 'elastic.out(1, 0.6)',
  //   })
  //   gsap.to(cushion4.rotation, {
  //     y: target.cushion4.rotationY,
  //     duration: 1.2,
  //     ease: 'power2.inOut',
  //   })

  //   gsap.to(base3.position, {
  //     z: target.base3.z,
  //     duration: 1.2,
  //     ease: 'elastic.out(1, 0.6)',
  //   })
  //   gsap.to(base3.rotation, {
  //     y: target.base3.rotationY,
  //     duration: 1.2,
  //     ease: 'power2.inOut',
  //   })
  // }, [layout, sceneClone])

  return sceneClone ? (
    <primitive ref={ref} object={sceneClone} scale={1.2} position={[0, -0.9, 0]} />
  ) : null
})

export default function Scene({ textures, layout, hoveredGroup, aaMode }) {
  const modelRef = useRef()
  const controlsRef = useRef()
  return (
    <Canvas
      shadows
      gl={{
        antialias: false,
        outputColorSpace: THREE.SRGBColorSpace,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.0,
      }}
      style={{ background: 'linear-gradient(to bottom, #dcdcdc, #f5f5f5)' }}
    >
      <PerspectiveCamera makeDefault position={[2, 1.5, 3]} />
      <OrbitControls
        ref={controlsRef}
        enableDamping
        // minDistance={1.5}
        maxDistance={6}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2}
      />

      {/* <Environment
        files="/hdr/balancedHall.hdr" 
        background={false} 
      /> */}

      <Lights />
      <SofaModel textures={textures} layout={layout} hoveredGroup={hoveredGroup} ref={modelRef} />
      <ContactShadows position={[0, -0.5, 0]} opacity={0.5} scale={10} blur={2.5} />
      {/* <Zoom_AntiAliasing modelRef={modelRef}/> */}
      <UI_AntiAliasing mode={aaMode}/>
      {/* <CameraMove_AntiAliasing modelRef={modelRef} controlsRef={controlsRef} /> */}
    </Canvas>
  )
}