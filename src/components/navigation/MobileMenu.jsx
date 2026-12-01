import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { useLang } from '../../i18n/LanguageContext'
import { nav, offices, socials } from '../../data/site'
import Logo from '../common/Logo'
import LanguageSwitcher from './LanguageSwitcher'
import useBodyScrollLock from '../../hooks/useBodyScrollLock'

const secondaryLinks = [
  { key: 'nav.team', to: '/team' },
  { key: 'nav.careers', to: '/careers' },
  { key: 'nav.faq', to: '/faq' },
  { key: 'nav.cooperation', to: '/cooperation' },
  { key: 'nav.contact', to: '/contact' },
]

export default function MobileMenu({ open, onClose }) {
  const { t, p, loc } = useLang()
  const closeRef = useRef(null)
  const reduce = useReducedMotion()
  useBodyScrollLock(open)

  useEffect(() => {
    if (!open) return undefined
    const previous = document.activeElement
    const focusTimer = setTimeout(() => closeRef.current?.focus(), 80)
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      clearTimeout(focusTimer)
      document.removeEventListener('keydown', onKeyDown)
      if (previous instanceof HTMLElement) previous.focus?.()
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={t('nav.menu')}
          className="fixed inset-0 z-[72] flex flex-col overflow-y-auto bg-ink lg:hidden"
          initial={reduce ? { opacity: 0 } : { opacity: 1, clipPath: 'inset(0 0 100% 0)' }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.14]"
            style={{
              backgroundImage: 'url(/images/hero-atmos.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/90 to-ink" aria-hidden="true" />

          <div className="relative flex h-[var(--header-h)] shrink-0 items-center justify-between border-b border-line px-5 sm:px-8">
            <Logo onClick={onClose} />
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={t('nav.close')}
              className="grid h-10 w-10 place-items-center border border-line text-paper transition-colors hover:border-accent hover:text-accent"
            >
              <X size={17} strokeWidth={1.6} />
            </button>
          </div>

          <nav aria-label={t('nav.menu')} className="relative flex-1 px-5 pt-6 sm:px-8">
            <ul>
              {nav.primary.map((link, index) => (
                <motion.li
                  key={link.to}
                  initial={reduce ? false : { opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.18 + index * 0.055, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-line"
                >
                  <Link
                    to={p(link.to)}
                    onClick={onClose}
                    className="group flex items-baseline justify-between gap-4 py-5"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-body text-[0.62rem] tabular-nums text-muted">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-[clamp(1.75rem,7vw,2.6rem)] font-medium leading-tight text-paper transition-colors group-hover:text-accent">
                        {t(link.key)}
                      </span>
                    </span>
                    <ArrowUpRight size={18} strokeWidth={1.4} className="shrink-0 text-muted transition-colors group-hover:text-accent rtl:-scale-x-100" />
                  </Link>
                </motion.li>
              ))}
            </ul>

            <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3">
              {secondaryLinks.map((link) => (
                <Link
                  key={link.to}
                  to={p(link.to)}
                  onClick={onClose}
                  className="py-1 text-sm text-muted transition-colors hover:text-paper"
                >
                  {t(link.key)}
                </Link>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-6 pb-10">
              <LanguageSwitcher />
              <a href="mailto:hello@yasin.example" className="text-sm text-paper hover:text-accent">
                hello@yasin.example
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pb-10 text-[0.7rem] uppercase tracking-[0.12em] text-muted">
              <div className="flex gap-5">
                {socials.map((social) => (
                  <a key={social.label} href={social.href} target="_blank" rel="noreferrer noopener" className="hover:text-paper">
                    {social.label}
                  </a>
                ))}
              </div>
              <span className="rtl:tracking-normal">{loc(offices[0].city)} · {offices[0].timezone}</span>
            </div>
          </nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
