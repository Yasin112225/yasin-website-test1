import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { prefersReducedMotion } from '../lib/utils'

/**
 * Desktop-only accent cursor: a lagging ring around the native pointer.
 * The system cursor is never hidden, so usability is unaffected.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [visible, setVisible] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const springX = useSpring(x, { stiffness: 420, damping: 34, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 420, damping: 34, mass: 0.4 })

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    if (!fine || prefersReducedMotion()) return undefined
    setEnabled(true)

    const move = (event) => {
      x.set(event.clientX)
      y.set(event.clientY)
      setVisible(true)
    }
    const over = (event) => {
      const target = event.target
      const interactive = target instanceof Element && target.closest('a, button, [role="button"], [data-cursor="grow"]')
      setHovering(Boolean(interactive))
    }
    const leave = () => setVisible(false)

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerover', over, { passive: true })
    document.addEventListener('pointerleave', leave)

    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      document.removeEventListener('pointerleave', leave)
    }
  }, [x, y])

  if (!enabled) return null

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[66] hidden lg:block"
      style={{ x: springX, y: springY, opacity: visible ? 1 : 0 }}
    >
      <motion.div
        className="-translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/70"
        animate={{
          width: hovering ? 46 : 20,
          height: hovering ? 46 : 20,
          opacity: hovering ? 1 : 0.55,
          backgroundColor: hovering ? 'rgba(227,39,54,0.10)' : 'rgba(227,39,54,0)',
        }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.div>
  )
}
