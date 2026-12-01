import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from './gsap'
import { prefersReducedMotion } from '../lib/utils'

/**
 * Subtle scrubbed vertical drift for media inside an overflow-hidden frame.
 * The inner element is over-scaled so movement never exposes an edge.
 */
export default function Parallax({ children, className = '', innerClassName = '', intensity = 12, scale = 1.08 }) {
  const frame = useRef(null)
  const target = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion() || !frame.current || !target.current) return undefined

    const ctx = gsap.context(() => {
      gsap.fromTo(
        target.current,
        { yPercent: -intensity },
        {
          yPercent: intensity,
          ease: 'none',
          scrollTrigger: {
            trigger: frame.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      )
    }, frame)

    const refresh = setTimeout(() => ScrollTrigger.refresh(), 300)
    return () => {
      clearTimeout(refresh)
      ctx.revert()
    }
  }, [intensity])

  return (
    <div ref={frame} className={`overflow-hidden ${className}`}>
      <div ref={target} className={innerClassName} style={{ transform: `scale(${scale})`, willChange: 'transform' }}>
        {children}
      </div>
    </div>
  )
}
