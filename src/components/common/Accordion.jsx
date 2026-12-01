import { useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { cn } from '../../lib/utils'

/**
 * Accessible disclosure list. One panel open at a time by default.
 * Animates height with a transform-free transition that does not clip focus.
 */
export default function Accordion({ items, defaultOpen = 0, allowMultiple = false, className }) {
  const [open, setOpen] = useState(defaultOpen == null ? [] : [defaultOpen])
  const baseId = useId()
  const reduce = useReducedMotion()

  const toggle = (index) => {
    setOpen((current) => {
      if (current.includes(index)) return current.filter((value) => value !== index)
      return allowMultiple ? [...current, index] : [index]
    })
  }

  return (
    <div className={cn('border-t border-line', className)}>
      {items.map((item, index) => {
        const isOpen = open.includes(index)
        const buttonId = `${baseId}-trigger-${index}`
        const panelId = `${baseId}-panel-${index}`

        return (
          <div key={item.id ?? item.question ?? index} className="border-b border-line">
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className="group flex w-full items-start justify-between gap-6 py-6 text-start transition-colors duration-300 hover:text-paper sm:py-7"
              >
                <span className="flex gap-5 sm:gap-8">
                  <span className="mt-1 shrink-0 font-body text-[0.7rem] tabular-nums text-muted">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[1.05rem] font-medium leading-snug text-paper sm:text-xl">{item.question}</span>
                </span>
                <span
                  className={cn(
                    'mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line transition-all duration-500',
                    isOpen ? 'rotate-45 border-accent bg-accent text-paper' : 'text-mist group-hover:border-[#7f7f7f]',
                  )}
                  aria-hidden="true"
                >
                  <Plus size={15} strokeWidth={1.7} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-7 ps-0 sm:ps-[4.1rem]">
                    <p className="max-w-2xl font-body leading-relaxed text-muted">{item.answer}</p>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
