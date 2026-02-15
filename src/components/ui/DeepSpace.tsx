import { useEffect, useRef } from "react"
import * as THREE from "three"

export function DeepSpace() {
  const mountRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const scene = new THREE.Scene()

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    )
    camera.position.z = 5

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
    })

    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mount.appendChild(renderer.domElement)

    // 🌌 ESTRELAS PROFUNDAS
    const starGeometry = new THREE.BufferGeometry()
    const starCount = 10000

    const positions = new Float32Array(starCount * 3)

    for (let i = 0; i < starCount * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 300
    }

    starGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    )

    const starMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.4,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
    })

    const stars = new THREE.Points(starGeometry, starMaterial)
    scene.add(stars)

    // 🌌 NEBULOSA (shader-like using gradient texture)
    const nebulaGeometry = new THREE.PlaneGeometry(50, 50)

    const canvas = document.createElement("canvas")
    canvas.width = 1024
    canvas.height = 1024

    const ctx = canvas.getContext("2d")
    if (ctx) {
      const gradient = ctx.createRadialGradient(
        512,
        512,
        0,
        512,
        512,
        512
      )

      gradient.addColorStop(0, "rgba(255, 0, 150, 0.4)")
      gradient.addColorStop(0.3, "rgba(120, 0, 255, 0.25)")
      gradient.addColorStop(0.6, "rgba(0, 50, 255, 0.15)")
      gradient.addColorStop(1, "rgba(0,0,0,0)")

      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, 1024, 1024)
    }

    const nebulaTexture = new THREE.CanvasTexture(canvas)

    const nebulaMaterial = new THREE.MeshBasicMaterial({
      map: nebulaTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })

    const nebula = new THREE.Mesh(nebulaGeometry, nebulaMaterial)
    nebula.position.z = -20
    scene.add(nebula)

    // 🎬 ANIMAÇÃO CINEMATOGRÁFICA
    const animate = () => {
      requestAnimationFrame(animate)

      stars.rotation.y += 0.0002
      stars.rotation.x += 0.00005

      nebula.rotation.z += 0.0003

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
      mount.removeChild(renderer.domElement)
      renderer.dispose()
    }
  }, [])

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 -z-10"
    />
  )
}