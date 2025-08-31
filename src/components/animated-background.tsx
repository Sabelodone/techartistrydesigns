"use client"

import { useEffect, useState } from "react"

interface DotPatternProps {
  className?: string
  dotSize?: number
  dotCount?: number
  color?: string
  animationDelay?: number
}

export function DotPattern({
  className = "",
  dotSize = 4,
  dotCount = 64,
  color = "bg-yellow-500",
  animationDelay = 0.1,
}: DotPatternProps) {
  const gridSize = Math.sqrt(dotCount)

  return (
    <div
      className={`grid gap-1 ${className}`}
      style={{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }}
    >
      {Array.from({ length: dotCount }).map((_, i) => (
        <div
          key={i}
          className={`${color} rounded-full animate-pulse`}
          style={{
            width: `${dotSize}px`,
            height: `${dotSize}px`,
            animationDelay: `${i * animationDelay}s`,
          }}
        />
      ))}
    </div>
  )
}

export function AnimatedBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    
    if (typeof window === 'undefined') return

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  if (!isClient) return null

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Static Dot Patterns */}
      <div className="absolute top-20 left-10 w-32 h-32 opacity-10">
        <DotPattern dotCount={64} color="bg-yellow-500" animationDelay={0.1} dotSize={4} />
      </div>
      <div className="absolute top-40 right-20 w-24 h-24 opacity-10">
        <DotPattern dotCount={36} color="bg-purple-500" animationDelay={0.15} dotSize={4} />
      </div>
      <div className="absolute bottom-40 left-20 w-20 h-20 opacity-10">
        <DotPattern dotCount={25} color="bg-yellow-500" animationDelay={0.2} dotSize={4} />
      </div>

      {/* Interactive Mouse Follower */}
      <div
        className="absolute w-96 h-96 bg-gradient-to-r from-yellow-500/5 to-purple-500/5 rounded-full blur-3xl transition-all duration-1000 ease-out"
        style={{
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
        }}
      />

      {/* Floating Geometric Shapes */}
      <div
        className="absolute top-1/4 right-1/4 w-4 h-4 bg-yellow-500/20 rotate-45 animate-spin"
        style={{ animationDuration: "20s" }}
      />
      <div
        className="absolute bottom-1/3 left-1/3 w-6 h-6 bg-purple-500/20 rounded-full animate-bounce"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="absolute top-2/3 right-1/3 w-3 h-3 bg-yellow-500/30 animate-pulse"
        style={{ animationDelay: "4s" }}
      />
    </div>
  )
}