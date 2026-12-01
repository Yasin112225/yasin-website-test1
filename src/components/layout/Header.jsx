import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, ShoppingBag } from 'lucide-react'
import { useLang } from '../../i18n/LanguageContext'
import { useCart } from '../../contexts/CartContext'
import { nav } from '../../data/site'
import { cn } from '../../lib/utils'
import Logo from '../common/Logo'
import LanguageSwitcher from '../navigation/LanguageSwitcher'
import MobileMenu from '../navigation/MobileMenu'

export default function Header() {
  const { t, p } = useLang()
  const { count, openCart } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const lastY = useRef(0)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      if (y > 320 && y > lastY.current + 8) setHidden(true)
      else if (y < lastY.current - 4 || y < 120) setHidden(false)
      lastY.current = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setHidden(false)
  }, [location.pathname])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-[60] border-b transition-[transform,background-color,border-color] duration-500',
          scrolled ? 'border-line/80 bg-ink/85 backdrop-blur-xl' : 'border-transparent bg-transparent',
          hidden && !menuOpen ? '-translate-y-full' : 'translate-y-0',
        )}
      >
        <div className="shell flex h-[var(--header-h)] items-center justify-between gap-6">
          <div className="flex items-center gap-8 xl:gap-12">
            <Logo />
            <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-9">
              {nav.primary.map((link) => (
                <NavLink
                  key={link.to}
                  to={p(link.to)}
                  className={({ isActive }) =>
                    cn(
                      'group relative py-2 text-[0.76rem] font-medium tracking-[0.02em] text-mist transition-colors duration-300 hover:text-paper rtl:text-[0.82rem]',
                      isActive && 'text-paper',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{t(link.key)}</span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute inset-x-0 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-500 rtl:origin-right',
                          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                        )}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <LanguageSwitcher className="hidden sm:inline-flex" />

            <button
              type="button"
              onClick={openCart}
              className="group relative grid h-10 w-10 place-items-center border border-transparent text-paper transition-colors duration-300 hover:border-line"
              aria-label={`${t('nav.cart')}${count ? ` (${count})` : ''}`}
            >
              <ShoppingBag size={17} strokeWidth={1.5} />
              {count > 0 ? (
                <span className="absolute -end-1 -top-1 grid h-4 min-w-4 place-items-center bg-accent px-1 font-body text-[0.55rem] font-semibold tabular-nums text-paper">
                  {count > 9 ? '9+' : count}
                </span>
              ) : null}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t('misc.openMenu')}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid h-10 w-10 place-items-center text-paper transition-colors hover:text-accent lg:hidden"
            >
              <Menu size={20} strokeWidth={1.5} />
            </button>

            <Link
              to={p('/contact')}
              className="hidden border border-line px-5 py-2.5 text-[0.66rem] font-medium uppercase tracking-[0.14em] text-paper transition-colors duration-300 hover:border-paper hover:bg-paper hover:text-ink xl:inline-flex rtl:tracking-normal rtl:text-[0.78rem] rtl:normal-case"
            >
              {t('action.startConversation')}
            </Link>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
