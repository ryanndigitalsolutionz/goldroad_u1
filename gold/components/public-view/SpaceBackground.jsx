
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
    let ratio = 1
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
      ratio = window.innerHeight < 400 ? 0.6 : 1
      width = canvas.clientWidth
      height = canvas.clientHeight

      canvas.width = width * window.devicePixelRatio
      canvas.height = height * window.devicePixelRatio

      context.setTransform(
        ratio * window.devicePixelRatio,
        0,
        0,
        -ratio * window.devicePixelRatio,
        canvas.width / 2,
        canvas.height / 2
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
      const replacement = createParticle()
      Object.assign(particle, replacement)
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
      context.clearRect(
        -canvas.width,
        -canvas.height,
        canvas.width * 2,
        canvas.height * 2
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
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        display: 'block',
        width: '100%',
        height: '100%',
        background: backgroundColor,
        pointerEvents: 'none',
      }}
    />
  )
}
