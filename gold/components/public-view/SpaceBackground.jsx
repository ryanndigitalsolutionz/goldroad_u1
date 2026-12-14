import { useEffect, useRef } from 'react'

const BRAND_PARTICLES = ['#D4A017', '#0D7377']

export default function SpaceBackground({
  particleCount = 450,
  particleColors = BRAND_PARTICLES,
  backgroundColor = 'transparent',
  className = '',
  orbitRadius = 120,
  speed = 1,
  opacity = 0.85,
}) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')

    if (!canvas || !context) return

    const motionPreference = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    let animationFrame = null
    let width = 0
    let height = 0
    let counter = 0
    let particles = []

    const state = {
      radius: orbitRadius,
    }

    const createParticle = () => {
      const angle = Math.random() * 7 + Math.PI

      return {
        color: particleColors[
          Math.floor(Math.random() * particleColors.length)
        ],
        radius: Math.random() * 5,
        x: Math.cos(angle) * state.radius,
        y: Math.sin(angle) * state.radius,
        ring: Math.random() * state.radius * 3,
        move: ((Math.random() * 4 + 1) / 500) * speed,
        random: Math.random() * 7,
      }
    }

    const resizeCanvas = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)

      width = window.innerWidth
      height = window.innerHeight

      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)

      context.setTransform(
        pixelRatio,
        0,
        0,
        -pixelRatio,
        width * pixelRatio / 2,
        height * pixelRatio / 2
      )
    }

    const initialize = () => {
      particles = Array.from(
        { length: particleCount },
        createParticle
      )

      counter = 0
    }

    const moveParticle = (particle) => {
      particle.ring = Math.max(
        particle.ring - speed,
        state.radius
      )

      particle.random += particle.move

      particle.x =
        Math.cos(particle.random + Math.PI) * particle.ring

      particle.y =
        Math.sin(particle.random + Math.PI) * particle.ring
    }

    const resetParticle = (particle) => {
      Object.assign(particle, createParticle())
    }

    const disappear = (particle) => {
      if (particle.radius < 0.8) {
        resetParticle(particle)
      }

      particle.radius *= 0.994
    }

    const drawParticle = (particle) => {
      context.beginPath()
      context.fillStyle = particle.color
      context.globalAlpha = opacity

      context.arc(
        particle.x,
        particle.y,
        particle.radius,
        0,
        Math.PI * 2
      )

      context.fill()
    }

    const drawFrame = () => {
      context.setTransform(1, 0, 0, 1, 0, 0)
      context.clearRect(0, 0, canvas.width, canvas.height)

      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)

      context.setTransform(
        pixelRatio,
        0,
        0,
        -pixelRatio,
        width * pixelRatio / 2,
        height * pixelRatio / 2
      )

      if (counter < particles.length) {
        counter++
      }

      for (let index = 0; index < counter; index++) {
        const particle = particles[index]

        disappear(particle)
        moveParticle(particle)
        drawParticle(particle)
      }

      context.globalAlpha = 1

      if (!motionPreference.matches) {
        animationFrame = requestAnimationFrame(drawFrame)
      }
    }

    const handleMotionChange = () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame)
        animationFrame = null
      }

      if (!motionPreference.matches) {
        animationFrame = requestAnimationFrame(drawFrame)
      }
    }

    resizeCanvas()
    initialize()
    drawFrame()

    window.addEventListener('resize', resizeCanvas)
    motionPreference.addEventListener('change', handleMotionChange)

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      motionPreference.removeEventListener('change', handleMotionChange)

      if (animationFrame) {
        cancelAnimationFrame(animationFrame)
      }
    }
  }, [
    particleCount,
    particleColors,
    orbitRadius,
    speed,
    opacity,
  ])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        display: 'block',
        background: backgroundColor,
        pointerEvents: 'none',
      }}
    />
  )
}
