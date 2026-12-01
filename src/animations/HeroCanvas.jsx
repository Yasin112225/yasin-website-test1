import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/utils'

/**
 * Lightweight pseudo-3D particle field drawn on canvas.
 * No WebGL dependency: points are projected with perspective maths, which keeps
 * the hero under a few kilobytes and performs well on integrated graphics.
 */
export default function HeroCanvas({ className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const reduce = prefersReducedMotion()
    let width = 0
    let height = 0
    let raf = 0
    let visible = true
    let start = performance.now()
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
    let dust = []
    let ring = []

    const rand = (min, max) => min + Math.random() * (max - min)

    function build() {
      const isMobile = width < 720
      const count = isMobile ? 90 : 190
      dust = Array.from({ length: count }, () => ({
        radius: rand(90, 640),
        angle: rand(0, Math.PI * 2),
        y: rand(-260, 260),
        speed: rand(0.012, 0.05),
        size: rand(0.5, 1.9),
        red: Math.random() > 0.86,
      }))
      ring = Array.from({ length: isMobile ? 54 : 96 }, (_, i) => ({
        angle: (i / (isMobile ? 54 : 96)) * Math.PI * 2,
        offset: rand(-14, 14),
        red: i % 17 === 0,
      }))
    }

    function resize() {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      build()
    }

    function project(x, y, z) {
      const fov = 720
      const scale = fov / (fov + z)
      return {
        x: width / 2 + x * scale + pointer.x * 26 * scale,
        y: height * 0.52 + y * scale + pointer.y * 18 * scale,
        scale,
      }
    }

    function draw(time) {
      const elapsed = (time - start) / 1000
      ctx.clearRect(0, 0, width, height)

      // Atmospheric core
      const halo = ctx.createRadialGradient(width * 0.5, height * 0.56, 0, width * 0.5, height * 0.56, Math.min(width, height) * 0.62)
      halo.addColorStop(0, 'rgba(158, 3, 0, 0.24)')
      halo.addColorStop(0.42, 'rgba(120, 4, 4, 0.07)')
      halo.addColorStop(1, 'rgba(8, 8, 8, 0)')
      ctx.fillStyle = halo
      ctx.fillRect(0, 0, width, height)

      pointer.x += (pointer.tx - pointer.x) * 0.045
      pointer.y += (pointer.ty - pointer.y) * 0.045

      const tilt = Math.sin(elapsed * 0.16) * 0.06

      for (const point of dust) {
        const angle = point.angle + elapsed * point.speed
        const x = Math.cos(angle) * point.radius
        const z = Math.sin(angle) * point.radius
        const y = point.y + Math.sin(angle * 2) * 12
        const rotated = project(x, y * Math.cos(tilt) - z * Math.sin(tilt) * 0.12, z)
        if (rotated.x < -40 || rotated.x > width + 40) continue
        const alpha = Math.max(0.03, Math.min(0.55, 0.5 * rotated.scale - 0.18))
        ctx.beginPath()
        ctx.fillStyle = point.red
          ? `rgba(227, 39, 54, ${alpha * 1.5})`
          : `rgba(242, 240, 237, ${alpha * 0.55})`
        ctx.arc(rotated.x, rotated.y, point.size * rotated.scale * 0.9, 0, Math.PI * 2)
        ctx.fill()
      }

      // Orbital ring — gives the field a readable three-dimensional structure.
      const ringRadius = Math.min(width, height) * 0.31
      ctx.save()
      ctx.translate(0, Math.sin(elapsed * 0.22) * 6)
      for (const node of ring) {
        const angle = node.angle + elapsed * 0.055
        const x = Math.cos(angle) * ringRadius
        const z = Math.sin(angle) * ringRadius * 0.44
        const p = project(x, z + node.offset, z * 1.4)
        const isNear = Math.sin(angle) > 0
        ctx.beginPath()
        ctx.fillStyle = node.red
          ? `rgba(227, 39, 54, ${isNear ? 0.9 : 0.25})`
          : `rgba(242, 240, 237, ${isNear ? 0.34 : 0.1})`
        ctx.arc(p.x, p.y, (node.red ? 1.9 : 1.1) * p.scale, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.restore()

      if (visible && !reduce) raf = requestAnimationFrame(draw)
    }

    resize()
    raf = requestAnimationFrame(draw)

    const onResize = () => {
      cancelAnimationFrame(raf)
      resize()
      start = performance.now()
      raf = requestAnimationFrame(draw)
    }

    const onPointer = (event) => {
      pointer.tx = (event.clientX / window.innerWidth - 0.5) * 2
      pointer.ty = (event.clientY / window.innerHeight - 0.5) * 2
    }

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf)
      } else if (!reduce) {
        raf = requestAnimationFrame(draw)
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible && !document.hidden && !reduce) {
          cancelAnimationFrame(raf)
          raf = requestAnimationFrame(draw)
        } else {
          cancelAnimationFrame(raf)
        }
      },
      { threshold: 0.01 },
    )
    observer.observe(canvas)

    window.addEventListener('resize', onResize)
    window.addEventListener('pointermove', onPointer, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointer)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <canvas ref={ref} className={className} aria-hidden="true" />
}
