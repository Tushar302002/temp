// Card is coming and going instantly

// import { useThree, useFrame } from '@react-three/fiber'
// import { useState, useRef, useEffect } from 'react'
// import * as THREE from 'three'
// import { Html } from '@react-three/drei'

// export default function MeshFocusInfo({
//   modelRef,
//   targetMeshes = [],
//   delay = 200,
//   maxDistance = 3, // 👈 configurable distance threshold
// }) {
//   const { camera } = useThree()
//   const [focusedMesh, setFocusedMesh] = useState(null)
//   const [isVisible, setIsVisible] = useState(false)
//   const focusStart = useRef(null)

//   useFrame(() => {
//     if (!modelRef.current) return

//     const raycaster = new THREE.Raycaster()
//     const center = new THREE.Vector2(0, 0)
//     raycaster.setFromCamera(center, camera)

//     const intersects = raycaster.intersectObjects(modelRef.current.children, true)
//     if (intersects.length === 0) {
//       focusStart.current = null
//       setFocusedMesh(null)
//       setIsVisible(false)
//       return
//     }

//     // Detect if any of the target meshes is hit and within distance
//     const hit = intersects.find(
//       i =>
//         targetMeshes.includes(i.object.name) &&
//         camera.position.distanceTo(i.point) <= maxDistance // 👈 distance check
//     )

//     if (hit) {
//       if (focusStart.current === null) {
//         focusStart.current = Date.now()
//       } else {
//         const elapsed = Date.now() - focusStart.current
//         if (elapsed >= delay && focusedMesh?.name !== hit.object.name) {
//           setFocusedMesh(hit.object)
//           setIsVisible(true)
//         }
//       }
//     } else {
//       focusStart.current = null
//       setFocusedMesh(null)
//       setIsVisible(false)
//     }
//   })

//   useEffect(() => {
//     return () => {
//       focusStart.current = null
//     }
//   }, [])

//   return (
//     <>
//       {focusedMesh && (
//         <Html center>
//           <div
//             className={`absolute bottom-10 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-lg rounded-xl shadow-lg p-4 w-40 text-center transform transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
//               }`}
//           >
//             <img
//               src={`/images/${focusedMesh.name}.png`}
//               alt={focusedMesh.name}
//               className="w-24 h-24 object-cover rounded-md mx-auto mb-2"
//             />
//             <p className="text-gray-800 font-semibold text-sm">
//               {focusedMesh.name}
//             </p>
//           </div>
//         </Html>
//       )}
//     </>
//   )
// }



// Card is coming and going in transition way

import { useThree, useFrame } from '@react-three/fiber'
import { useState, useRef, useEffect } from 'react'
import * as THREE from 'three'
import { Html } from '@react-three/drei'

export default function MeshFocusInfo({
  modelRef,
  targetMeshes = [],
  delay = 500,
  maxDistance = 3,
}) {
  const { camera } = useThree()
  const [focusedMesh, setFocusedMesh] = useState(null)
  const [visibleMesh, setVisibleMesh] = useState(null)
  const [transitionState, setTransitionState] = useState('hidden') // 'showing' | 'hiding' | 'visible' | 'hidden'
  const focusStart = useRef(null)
  const hideTimeout = useRef(null)

  useFrame(() => {
    if (!modelRef.current) return

    const raycaster = new THREE.Raycaster()
    const center = new THREE.Vector2(0, 0)
    raycaster.setFromCamera(center, camera)

    const intersects = raycaster.intersectObjects(modelRef.current.children, true)
    if (intersects.length === 0) {
      focusStart.current = null
      setFocusedMesh(null)
      return
    }

    const hit = intersects.find(
      i =>
        targetMeshes.includes(i.object.name) &&
        camera.position.distanceTo(i.point) <= maxDistance
    )

    if (hit) {
      if (focusStart.current === null) {
        focusStart.current = Date.now()
      } else {
        const elapsed = Date.now() - focusStart.current
        if (elapsed >= delay && focusedMesh?.name !== hit.object.name) {
          setFocusedMesh(hit.object)
        }
      }
    } else {
      focusStart.current = null
      setFocusedMesh(null)
    }
  })

  useEffect(() => {
    if (focusedMesh) {
      // Start hidden, then animate to visible
      setVisibleMesh(focusedMesh)
      setTransitionState('hidden')
      clearTimeout(hideTimeout.current)

      requestAnimationFrame(() => {
        setTransitionState('showing')
        requestAnimationFrame(() => setTransitionState('visible'))
      })
    } else if (visibleMesh) {
      // Hide smoothly
      setTransitionState('hiding')
      hideTimeout.current = setTimeout(() => {
        setVisibleMesh(null)
        setTransitionState('hidden')
      }, 400)
    }

    return () => clearTimeout(hideTimeout.current)
  }, [focusedMesh])

  return (
    <>
      {visibleMesh && (
        <Html center>
          <div
            className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-lg rounded-xl shadow-lg p-4 w-40 text-center transition-all duration-500 ease-out"
            style={{
              opacity:
                transitionState === 'visible' || transitionState === 'showing'
                  ? 1
                  : 0,
              transform: `translate(-50%, ${
                transitionState === 'visible' || transitionState === 'showing'
                  ? '0'
                  : '20px'
              }) scale(${
                transitionState === 'visible' || transitionState === 'showing'
                  ? 1
                  : 0.9
              })`,
            }}
          >
            <img
              src={`/images/${visibleMesh.name}.png`}
              alt={visibleMesh.name}
              className="w-24 h-24 object-cover rounded-md mx-auto mb-2"
            />
            <p className="text-gray-800 font-semibold text-sm">
              {visibleMesh.name}
            </p>
          </div>
        </Html>
      )}
    </>
  )
}






// Card opacity is increasing when we are going towards the mesh

// import { useThree, useFrame } from '@react-three/fiber'
// import { useState, useRef, useEffect } from 'react'
// import * as THREE from 'three'
// import { Html } from '@react-three/drei'

// export default function MeshFocusInfo({
//   modelRef,
//   targetMeshes = [],
//   delay = 200,
//   maxDistance = 4, // 👈 max fade distance
//   minDistance = 2, // 👈 full opacity when closer than this
// }) {
//   const { camera } = useThree()
//   const [focusedMesh, setFocusedMesh] = useState(null)
//   const [opacity, setOpacity] = useState(0)
//   const focusStart = useRef(null)

//   useFrame(() => {
//     if (!modelRef.current) return

//     const raycaster = new THREE.Raycaster()
//     const center = new THREE.Vector2(0, 0)
//     raycaster.setFromCamera(center, camera)

//     const intersects = raycaster.intersectObjects(modelRef.current.children, true)
//     if (intersects.length === 0) {
//       focusStart.current = null
//       setFocusedMesh(null)
//       setOpacity(0)
//       return
//     }

//     // Find a target mesh that's hit
//     const hit = intersects.find(i => targetMeshes.includes(i.object.name))
//     if (hit) {
//       const distance = camera.position.distanceTo(hit.point)

//       if (distance <= maxDistance) {
//         if (focusStart.current === null) {
//           focusStart.current = Date.now()
//         } else {
//           const elapsed = Date.now() - focusStart.current
//           if (elapsed >= delay && focusedMesh?.name !== hit.object.name) {
//             setFocusedMesh(hit.object)
//           }
//         }

//         // Calculate opacity smoothly between minDistance and maxDistance
//         const fade = THREE.MathUtils.clamp(
//           1 - (distance - minDistance) / (maxDistance - minDistance),
//           0,
//           1
//         )
//         setOpacity(fade)
//       } else {
//         setOpacity(0)
//       }
//     } else {
//       focusStart.current = null
//       setFocusedMesh(null)
//       setOpacity(0)
//     }
//   })

//   useEffect(() => {
//     return () => {
//       focusStart.current = null
//     }
//   }, [])

//   return (
//     <>
//       {focusedMesh && opacity > 0 && (
//         <Html center>
//           <div
//             className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-lg rounded-xl shadow-lg p-4 w-40 text-center transform transition-all duration-300"
//             style={{
//               opacity,
//               transform: `translate(-50%, ${THREE.MathUtils.mapLinear(
//                 opacity,
//                 0,
//                 1,
//                 20,
//                 0
//               )}px)`, // slide up slightly as opacity increases
//               transition: 'opacity 0.3s ease, transform 0.3s ease',
//             }}
//           >
//             <img
//               src={`/images/${focusedMesh.name}.png`}
//               alt={focusedMesh.name}
//               className="w-24 h-24 object-cover rounded-md mx-auto mb-2"
//             />
//             <p className="text-gray-800 font-semibold text-sm">
//               {focusedMesh.name}
//             </p>
//           </div>
//         </Html>
//       )}
//     </>
//   )
// }
