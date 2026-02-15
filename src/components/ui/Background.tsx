import { useMemo, useEffect, useState } from "react"

export function Background() {
  const [position, setPosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 40
      const y = (e.clientY / window.innerHeight - 0.5) * 40
      setPosition({ x, y })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  const particles = useMemo(() => {
    return Array.from({ length: 25 }).map(() => ({
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: 2 + Math.random() * 4,
      duration: 4 + Math.random() * 6,
    }))
  }, [])

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">

      {/* Neon Blur com Parallax */}
      <div
        className="absolute top-[-150px] left-[-150px] w-[600px] h-[600px] bg-purple-600 opacity-40 rounded-full blur-[180px]"
        style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
      />
      <div
        className="absolute bottom-[-150px] right-[-150px] w-[600px] h-[600px] bg-cyan-500 opacity-40 rounded-full blur-[180px]"
        style={{ transform: `translate(${-position.x}px, ${-position.y}px)` }}
      />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Glow Central */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.25),transparent_70%)]" />

      {/* Partículas */}
      <div className="absolute inset-0">
        {particles.map((p, i) => (
          <div
            key={i}
            className="absolute bg-white/40 rounded-full"
            style={{
              top: `${p.top}%`,
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animation: `float ${p.duration}s ease-in-out infinite`,
            }}
          />
        ))}
      </div>

    </div>
  )
}