import { useEffect, useRef } from 'react'

export default function ParticleRing() {
  const ref = useRef(null)

  useEffect(() => {
    const c = ref.current
    if (!c) return
    const x = c.getContext('2d')
    const W = c.width
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const css = getComputedStyle(document.documentElement)
    const gold = css.getPropertyValue('--gold').trim() || '#D4A017'
    const teal = css.getPropertyValue('--teal').trim() || '#0D7377'
    const P = Array.from({ length: 130 }, () => ({
      a: Math.random() * 6.283, j: (Math.random() - 0.5) * 2, z: Math.random(),
      s: (0.15 + Math.random() * 0.35) * (Math.random() < 0.5 ? 1 : 0.6), g: Math.random() < 0.55,
    }))
    const t0 = performance.now()
    let raf

    const frame = (now) => {
      const t = (now - t0) / 1000
      x.clearRect(0, 0, W, W)
      x.setLineDash([2, 8]); x.strokeStyle = gold; x.globalAlpha = 0.3
      x.beginPath(); x.arc(W / 2, W / 2, W * 0.3, 0, 6.283); x.stroke(); x.setLineDash([])
      P.forEach((p) => {
        const a = p.a + t * p.s * 0.6
        const R = W * 0.3 + p.j * W * 0.06 * (1 + Math.sin(t * 0.8 + p.a * 3) * 0.4)
        x.beginPath()
        x.arc(W / 2 + Math.cos(a) * R, W / 2 + Math.sin(a) * R, 1.5 + p.z * p.z * 7, 0, 6.283)
        x.fillStyle = p.g ? gold : teal
        x.globalAlpha = 0.35 + p.z * 0.6
        x.fill()
      })
      x.globalAlpha = 1
      if (!still) raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [])

  return <canvas ref={ref} className="ring" width={760} height={760} aria-hidden="true" />
}