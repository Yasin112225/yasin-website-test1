import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, ShoppingBag, Trash2 } from 'lucide-react'
import Breadcrumbs from '../../components/common/Breadcrumbs'
import Button from '../../components/common/Button'
import QuantityStepper from '../../components/common/QuantityStepper'
import { EmptyState } from '../../components/common/States'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { useCart } from '../../contexts/CartContext'
import { formatPrice } from '../../lib/utils'

export default function Cart() {
  const { t, p, loc, lang, isFa } = useLang()
  const { items, count, subtotal, shipping, total, setQuantity, removeItem, clearCart, isEmpty } = useCart()
  const numberFormat = new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US')

  useDocumentMeta({ title: isFa ? 'سبد خرید — یاسین' : 'Cart — YASIN', description: t('cart.title') })

  return (
    <div className="pt-28 sm:pt-32">
      <div className="shell pb-24">
        <Breadcrumbs items={[{ label: t('nav.home'), to: p('/') }, { label: t('nav.cart') }]} className="mb-12" />

        <div className="flex flex-wrap items-end justify-between gap-5 border-b border-line pb-8">
          <div>
            <p className="eyebrow text-accent">{isFa ? 'سبد خرید' : 'Cart'}</p>
            <h1 className="display-2 mt-4 text-[clamp(2.4rem,5vw,4.4rem)]">{t('cart.title')}</h1>
          </div>
          <p className="pb-2 font-body text-[0.72rem] text-muted">
            {new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US').format(count)} {t('label.items')}
          </p>
        </div>

        {isEmpty ? (
          <div className="mt-14">
            <EmptyState
              title={t('cart.emptyTitle')}
              text={t('cart.emptyText')}
              action={
                <div className="flex flex-wrap justify-center gap-3">
                  <Button to={p('/products')} variant="primary">
                    {t('action.browseStore')}
                  </Button>
                  <Button to={p('/platforms')} variant="ghost">
                    {t('nav.platforms')}
                  </Button>
                </div>
              }
            />
          </div>
        ) : (
          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <div className="hidden grid-cols-[1fr_9rem_7rem] gap-6 border-b border-line pb-3 font-body text-[0.58rem] uppercase tracking-[0.12em] text-[#858585] sm:grid rtl:normal-case rtl:tracking-normal">
                <span>{isFa ? 'محصول' : 'Item'}</span>
                <span className="text-center">{t('label.quantity')}</span>
                <span className="text-end">{t('label.total')}</span>
              </div>

              <ul className="divide-y divide-line">
                {items.map((item) => (
                  <li key={item.id} className="grid gap-5 py-6 sm:grid-cols-[1fr_9rem_7rem] sm:items-center">
                    <div className="flex gap-4">
                      <Link to={p(`/products/${item.product.slug}`)} className="block h-24 w-20 shrink-0 overflow-hidden bg-ink-surface">
                        <img
                          src={item.product.image}
                          alt=""
                          width="80"
                          height="96"
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                      </Link>
                      <div className="min-w-0">
                        <Link
                          to={p(`/products/${item.product.slug}`)}
                          className="group inline-flex items-center gap-2 font-display text-[1.05rem] font-medium text-paper hover:text-accent"
                        >
                          {item.product.name}
                          <ArrowUpRight size={12} className="opacity-0 transition-opacity group-hover:opacity-100 rtl:-scale-x-100" />
                        </Link>
                        <p className="mt-1 font-body text-[0.7rem] text-muted">
                          {t(`type.${item.product.type}.short`)} · {loc(item.product.family)}
                        </p>
                        <p className="mt-1 font-body text-[0.7rem] text-[#858585]">
                          {formatPrice(item.product.price, lang, item.product.period)}
                        </p>
                        <p className="mt-2 text-[0.72rem] text-accent sm:hidden">
                          {formatPrice(item.lineTotal, lang, item.product.period)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:justify-center">
                      {item.product.type === 'subscription' ? (
                        <span className="font-body text-[0.68rem] text-muted">
                          {t('misc.selected')}: {numberFormat.format(item.quantity)}
                        </span>
                      ) : (
                        <QuantityStepper value={item.quantity} onChange={(next) => setQuantity(item.id, next)} size="sm" max={99} />
                      )}
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="text-muted transition-colors hover:text-accent sm:hidden"
                        aria-label={`${t('action.remove')} — ${item.product.name}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>

                    <div className="hidden items-center justify-end gap-3 sm:flex">
                      <span className="font-body text-[0.85rem] tabular-nums text-paper">
                        {formatPrice(item.lineTotal, lang, item.product.period)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="text-[#858585] transition-colors hover:text-accent"
                        aria-label={`${t('action.remove')} — ${item.product.name}`}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                <Link to={p('/products')} className="group inline-flex items-center gap-2 font-body text-[0.72rem] text-mist hover:text-paper">
                  <ArrowLeft size={13} className="transition-transform group-hover:-translate-x-1 rtl:rotate-180 rtl:group-hover:translate-x-1" />
                  {t('action.continueShopping')}
                </Link>
                <button type="button" onClick={clearCart} className="font-body text-[0.7rem] text-[#858585] transition-colors hover:text-accent">
                  {t('action.clearAll')}
                </button>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="border border-line bg-ink-raised p-6 lg:sticky lg:top-24">
                <div className="flex items-center justify-between">
                  <h2 className="eyebrow text-mist">{t('checkout.summary')}</h2>
                  <ShoppingBag size={15} className="text-muted" />
                </div>

                <dl className="mt-6 space-y-3 border-b border-line pb-5 font-body text-[0.82rem]">
                  <div className="flex justify-between text-muted">
                    <dt>{t('label.subtotal')}</dt>
                    <dd className="tabular-nums text-paper">{formatPrice(subtotal, lang)}</dd>
                  </div>
                  <div className="flex justify-between text-muted">
                    <dt>{t('label.shipping')}</dt>
                    <dd className="tabular-nums text-paper">{shipping === 0 ? t('label.free') : formatPrice(shipping, lang)}</dd>
                  </div>
                </dl>

                <div className="flex items-baseline justify-between py-5">
                  <span className="text-[0.66rem] uppercase tracking-[0.16em] text-mist rtl:normal-case rtl:tracking-normal">{t('label.total')}</span>
                  <span className="font-display text-2xl font-medium tabular-nums text-paper">{formatPrice(total, lang)}</span>
                </div>

                <Button to={p('/checkout')} variant="primary" className="w-full" magnetic>
                  {t('action.checkout')}
                </Button>

                <p className="mt-4 font-body text-[0.65rem] leading-relaxed text-[#858585]">{t('cart.shippingNote')}</p>
                <p className="mt-3 border-t border-line pt-3 font-body text-[0.6rem] leading-relaxed text-[#7f7f7f]">
                  {t('cart.prototypeNote')}
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  )
}
