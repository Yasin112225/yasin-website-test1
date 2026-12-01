import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ShoppingBag, Trash2, X } from 'lucide-react'
import { useCart } from '../../contexts/CartContext'
import { useLang } from '../../i18n/LanguageContext'
import { formatPrice } from '../../lib/utils'
import useBodyScrollLock from '../../hooks/useBodyScrollLock'
import QuantityStepper from '../common/QuantityStepper'
import Button from '../common/Button'

export default function CartDrawer() {
  const { items, isOpen, closeCart, setQuantity, removeItem, subtotal, shipping, total, isEmpty, count } = useCart()
  const { t, p, loc, isRTL, lang } = useLang()
  const closeRef = useRef(null)
  const reduce = useReducedMotion()
  useBodyScrollLock(isOpen)

  useEffect(() => {
    if (!isOpen) return undefined
    const previous = document.activeElement
    const timer = setTimeout(() => closeRef.current?.focus(), 60)
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeCart()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('keydown', onKeyDown)
      if (previous instanceof HTMLElement) previous.focus?.()
    }
  }, [isOpen, closeCart])

  const offset = isRTL ? '-100%' : '100%'

  return (
    <AnimatePresence>
      {isOpen ? (
        <div className="fixed inset-0 z-[78]" role="presentation">
          <motion.button
            type="button"
            aria-label={t('nav.close')}
            onClick={closeCart}
            className="absolute inset-0 h-full w-full cursor-default bg-black/70 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={t('cart.title')}
            className="absolute inset-y-0 end-0 flex w-full max-w-[27rem] flex-col border-s border-line bg-ink"
            initial={reduce ? { opacity: 0 } : { x: offset }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: offset }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-5 sm:px-6">
              <div className="flex items-baseline gap-3">
                <h2 className="font-display text-sm font-semibold uppercase tracking-[0.16em] rtl:tracking-normal rtl:normal-case">
                  {t('cart.title')}
                </h2>
                <span className="font-body text-xs text-muted">
                  {new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US').format(count)}
                </span>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={closeCart}
                aria-label={t('nav.close')}
                className="grid h-9 w-9 place-items-center border border-line text-mist transition-colors hover:border-accent hover:text-accent"
              >
                <X size={16} strokeWidth={1.6} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto">
              {isEmpty ? (
                <div className="flex h-full flex-col items-center justify-center px-8 text-center">
                  <span className="mb-6 grid h-14 w-14 place-items-center rounded-full border border-line text-muted">
                    <ShoppingBag size={20} strokeWidth={1.3} />
                  </span>
                  <p className="font-display text-xl text-paper">{t('cart.emptyTitle')}</p>
                  <p className="mt-3 max-w-[24ch] font-body text-sm leading-relaxed text-muted">{t('cart.emptyText')}</p>
                  <Button to={p('/products')} variant="outline" className="mt-8" onClick={closeCart}>
                    {t('action.browseStore')}
                  </Button>
                </div>
              ) : (
                <ul className="divide-y divide-line">
                  {items.map((item) => (
                    <li key={item.id} className="flex gap-4 px-5 py-5 sm:px-6">
                      <Link
                        to={p(`/products/${item.product.slug}`)}
                        onClick={closeCart}
                        className="block h-24 w-20 shrink-0 overflow-hidden bg-ink-surface"
                      >
                        <img
                          src={item.product.image}
                          alt=""
                          width="80"
                          height="96"
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <Link
                              to={p(`/products/${item.product.slug}`)}
                              onClick={closeCart}
                              className="block truncate font-display text-[0.95rem] font-medium text-paper hover:text-accent"
                            >
                              {item.product.name}
                            </Link>
                            <p className="mt-1 text-[0.7rem] text-muted">
                              {t(`type.${item.product.type}.short`)}
                              {item.product.type === 'subscription'
                                ? ` · ${t('label.quantity')} ${new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US').format(item.quantity)}`
                                : ''}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            aria-label={`${t('action.remove')} — ${item.product.name}`}
                            className="mt-0.5 text-muted transition-colors hover:text-accent"
                          >
                            <Trash2 size={14} strokeWidth={1.5} />
                          </button>
                        </div>
                        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
                          {item.product.type === 'subscription' ? (
                            <span className="text-[0.65rem] uppercase tracking-[0.1em] text-muted rtl:normal-case rtl:tracking-normal">
                              {formatPrice(item.product.price, lang, 'mo')}
                            </span>
                          ) : (
                            <QuantityStepper
                              value={item.quantity}
                              onChange={(next) => setQuantity(item.id, next)}
                              size="sm"
                              max={item.product.type === 'digital' || item.product.type === 'service' ? 10 : 99}
                            />
                          )}
                          <span className="font-body text-sm tabular-nums text-paper">
                            {formatPrice(item.lineTotal, lang, item.product.type === 'subscription' ? 'mo' : undefined)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {!isEmpty ? (
              <div className="border-t border-line px-5 pb-6 pt-5 sm:px-6">
                <dl className="space-y-2.5 font-body text-[0.82rem]">
                  <div className="flex justify-between text-muted">
                    <dt>{t('label.subtotal')}</dt>
                    <dd className="tabular-nums text-paper">{formatPrice(subtotal, lang)}</dd>
                  </div>
                  <div className="flex justify-between text-muted">
                    <dt>{t('label.shipping')}</dt>
                    <dd className="tabular-nums text-paper">
                      {shipping === 0 ? t('label.free') : formatPrice(shipping, lang)}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-line pt-3 text-paper">
                    <dt className="text-[0.7rem] uppercase tracking-[0.16em] rtl:tracking-normal rtl:normal-case">{t('label.total')}</dt>
                    <dd className="font-display text-lg tabular-nums">{formatPrice(total, lang)}</dd>
                  </div>
                </dl>

                <p className="mt-4 font-body text-[0.68rem] leading-relaxed text-[#828282]">{t('cart.shippingNote')}</p>

                <div className="mt-5 flex flex-col gap-2">
                  <Button to={p('/checkout')} variant="primary" onClick={closeCart} className="w-full">
                    {t('action.checkout')}
                  </Button>
                  <Button to={p('/products')} variant="ghost" onClick={closeCart} icon={false} className="w-full justify-center py-2.5 text-muted hover:text-paper">
                    {t('action.continueShopping')}
                  </Button>
                </div>

                <p className="mt-4 border-t border-line pt-4 font-body text-[0.62rem] leading-relaxed text-[#858585]">
                  {t('cart.prototypeNote')}
                </p>
              </div>
            ) : null}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  )
}
