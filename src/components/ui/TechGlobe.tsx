import { useEffect, useRef } from "react"
import * as THREE from "three"

export function TechGlobe() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const scene = new THREE.Scene()

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    )
    camera.position.z = 8

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
    })

    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(window.devicePixelRatio)
    container.appendChild(renderer.domElement)

    // 🌍 Globo sutil
    const geometry = new THREE.SphereGeometry(1.4, 64, 64)
    const material = new THREE.MeshBasicMaterial({
      color: 0x00ffff,
      wireframe: true,
      transparent: true,
      opacity: 0.15,
    })

    const globe = new THREE.Mesh(geometry, material)
    globe.position.y = -0.6
    scene.add(globe)

    // ✨ Glow leve
    const glowGeometry = new THREE.SphereGeometry(1.6, 64, 64)
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: 0x7c3aed,
      transparent: true,
      opacity: 0.05,
    })

    const glow = new THREE.Mesh(glowGeometry, glowMaterial)
    glow.position.y = -0.6
    scene.add(glow)

    // 🌠 Estrelas animadas
    const starCount = 3000
    const starsGeometry = new THREE.BufferGeometry()
    const positions = new Float32Array(starCount * 3)
    const speeds: number[] = []

    for (let i = 0; i < starCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 200
      positions[i * 3 + 1] = (Math.random() - 0.5) * 200
      positions[i * 3 + 2] = (Math.random() - 0.5) * 200

      speeds.push(0.02 + Math.random() * 0.05)
    }

    starsGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    )

    const starsMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.6,
      transparent: true,
      opacity: 0.5,
    })

    const stars = new THREE.Points(starsGeometry, starsMaterial)
    scene.add(stars)

    function animate() {
      requestAnimationFrame(animate)

      globe.rotation.y += 0.0007
      glow.rotation.y += 0.0005

      const positions = stars.geometry.attributes.position.array as Float32Array

      for (let i = 0; i < starCount; i++) {
        positions[i * 3 + 2] += speeds[i]

        if (positions[i * 3 + 2] > 100) {
          positions[i * 3 + 2] = -100
        }
      }

      stars.geometry.attributes.position.needsUpdate = true

      renderer.render(scene, camera)
    }

    animate()

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
      container.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={mountRef} className="absolute inset-0 -z-10" />
}