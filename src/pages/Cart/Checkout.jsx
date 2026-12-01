import { Link } from 'react-router-dom'
import { ArrowLeft, Lock } from 'lucide-react'
import Breadcrumbs from '../../components/common/Breadcrumbs'
import Button from '../../components/common/Button'
import { EmptyState } from '../../components/common/States'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { useCart } from '../../contexts/CartContext'
import { formatPrice } from '../../lib/utils'

export default function Checkout() {
  const { t, p, lang, isFa } = useLang()
  const { items, subtotal, shipping, total, isEmpty, count } = useCart()
  useDocumentMeta({ title: isFa ? 'تسویه حساب — یاسین' : 'Checkout — YASIN', description: t('checkout.prototypeTitle') })

  if (isEmpty) {
    return (
      <div className="shell pt-32 pb-24">
        <Breadcrumbs items={[{ label: t('nav.home'), to: p('/') }, { label: t('action.checkout') }]} className="mb-12" />
        <h1 className="display-2 mb-12 text-[clamp(2.4rem,5vw,4.4rem)]">{t('checkout.title')}</h1>
        <EmptyState
          title={t('cart.emptyTitle')}
          text={t('cart.emptyText')}
          action={<Button to={p('/products')}>{t('action.browseStore')}</Button>}
        />
      </div>
    )
  }

  const fields = [
    { id: 'co-name', label: t('form.name'), autoComplete: 'name', type: 'text', span: true },
    { id: 'co-email', label: t('form.email'), autoComplete: 'email', type: 'email', ltr: true },
    { id: 'co-company', label: t('form.company'), autoComplete: 'organization', type: 'text', optional: true },
    { id: 'co-country', label: isFa ? 'کشور' : 'Country', autoComplete: 'country-name', type: 'text' },
    { id: 'co-city', label: isFa ? 'شهر' : 'City', autoComplete: 'address-level2', type: 'text' },
    { id: 'co-address', label: isFa ? 'نشانی' : 'Address', autoComplete: 'street-address', type: 'text', span: true },
    { id: 'co-postal', label: isFa ? 'کد پستی' : 'Postal code', autoComplete: 'postal-code', type: 'text', ltr: true },
  ]

  return (
    <div className="pt-28 sm:pt-32">
      <div className="shell pb-24">
        <Breadcrumbs
          items={[{ label: t('nav.home'), to: p('/') }, { label: t('nav.cart'), to: p('/cart') }, { label: t('action.checkout') }]}
          className="mb-10"
        />

        <div className="flex flex-wrap items-end justify-between gap-5 border-b border-line pb-8">
          <div>
            <p className="eyebrow text-accent">{t('action.checkout')}</p>
            <h1 className="display-2 mt-4 text-[clamp(2.4rem,5vw,4.4rem)]">{t('checkout.title')}</h1>
          </div>
          <p className="pb-2 font-body text-[0.72rem] text-muted">
            {new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US').format(count)} {t('label.items')}
          </p>
        </div>

        <div className="mt-8 border border-accent/40 bg-accent/[0.06] p-5 sm:p-6" role="note">
          <div className="flex items-start gap-3">
            <Lock size={16} className="mt-0.5 shrink-0 text-accent" />
            <div>
              <p className="font-display text-[0.95rem] font-medium text-paper">{t('checkout.prototypeTitle')}</p>
              <p className="mt-1.5 max-w-2xl font-body text-[0.8rem] leading-relaxed text-mist/80">{t('checkout.notAvailable')}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <form className="lg:col-span-7" onSubmit={(event) => event.preventDefault()} aria-describedby="checkout-disabled-note">
            <fieldset>
              <legend className="w-full border-b border-line pb-3 font-display text-sm uppercase tracking-[0.14em] text-paper rtl:normal-case rtl:tracking-normal">
                {t('checkout.details')}
              </legend>

              <div className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {fields.map((field) => (
                  <div key={field.id} className={field.span ? 'sm:col-span-2' : ''}>
                    <label htmlFor={field.id} className="field-label flex items-baseline justify-between gap-2">
                      <span>{field.label}</span>
                      {field.optional ? <span className="text-[0.6rem] text-[#828282]">{t('form.optional')}</span> : null}
                    </label>
                    <input
                      id={field.id}
                      type={field.type}
                      autoComplete={field.autoComplete}
                      dir={field.ltr ? 'ltr' : undefined}
                      className="field text-sm"
                    />
                  </div>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-12">
              <legend className="w-full border-b border-line pb-3 font-display text-sm uppercase tracking-[0.14em] text-paper rtl:normal-case rtl:tracking-normal">
                {isFa ? 'پرداخت' : 'Payment'}
              </legend>
              <div className="mt-6 border border-dashed border-line p-6 text-center">
                <span className="mx-auto grid h-11 w-11 place-items-center rounded-full border border-line text-muted">
                  <Lock size={17} strokeWidth={1.4} />
                </span>
                <p className="mt-4 font-body text-[0.85rem] text-mist">
                  {isFa ? 'درگاه پرداختی متصل نیست' : 'No payment provider is connected'}
                </p>
                <p className="mx-auto mt-2 max-w-sm font-body text-[0.72rem] leading-relaxed text-[#858585]">
                  {isFa
                    ? 'برای فعال‌سازی این مرحله به درگاه پرداخت، API سفارش و سرویس مالیات نیاز است. تا آن زمان هیچ تراکنشی ممکن نیست.'
                    : 'Activating this step requires a payment gateway, an order API and a tax service. Until then no transaction can occur.'}
                </p>
              </div>
            </fieldset>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <button
                type="button"
                disabled
                aria-describedby="checkout-disabled-note"
                className="btn btn-disabled cursor-not-allowed"
                title={t('checkout.notAvailable')}
              >
                {t('checkout.placeOrder')}
              </button>
              <Link to={p('/cart')} className="group inline-flex items-center gap-2 font-body text-[0.72rem] text-mist hover:text-paper">
                <ArrowLeft size={13} className="transition-transform group-hover:-translate-x-1 rtl:rotate-180 rtl:group-hover:translate-x-1" />
                {t('checkout.backToCart')}
              </Link>
            </div>
            <p id="checkout-disabled-note" className="mt-4 max-w-xl font-body text-[0.66rem] leading-relaxed text-[#858585]">
              {t('cart.prototypeNote')}
            </p>
          </form>

          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="border border-line bg-ink-raised p-6 lg:sticky lg:top-24">
              <h2 className="eyebrow text-mist">{t('checkout.summary')}</h2>

              <ul className="mt-5 space-y-4 border-b border-line pb-5">
                {items.map((item) => (
                  <li key={item.id} className="flex gap-3">
                    <div className="h-16 w-13 shrink-0 overflow-hidden bg-ink-surface" style={{ width: '3.25rem' }}>
                      <img src={item.product.image} alt="" width="52" height="64" loading="lazy" className="h-full w-full object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-body text-[0.8rem] text-paper">{item.product.name}</p>
                      <p className="mt-0.5 font-body text-[0.62rem] text-[#858585]">
                        {t(`type.${item.product.type}.short`)}
                        {item.quantity > 1
                          ? ` × ${new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US').format(item.quantity)}`
                          : ''}
                      </p>
                    </div>
                    <p className="shrink-0 font-body text-[0.72rem] tabular-nums text-mist">
                      {formatPrice(item.lineTotal, lang, item.product.period)}
                    </p>
                  </li>
                ))}
              </ul>

              <dl className="mt-5 space-y-2.5 font-body text-[0.78rem]">
                <div className="flex justify-between text-muted">
                  <dt>{t('label.subtotal')}</dt>
                  <dd className="tabular-nums text-paper">{formatPrice(subtotal, lang)}</dd>
                </div>
                <div className="flex justify-between text-muted">
                  <dt>{t('label.shipping')}</dt>
                  <dd className="tabular-nums text-paper">{shipping === 0 ? t('label.free') : formatPrice(shipping, lang)}</dd>
                </div>
                <div className="flex items-baseline justify-between border-t border-line pt-3 text-paper">
                  <dt className="text-[0.64rem] uppercase tracking-[0.14em] rtl:normal-case rtl:tracking-normal">{t('label.total')}</dt>
                  <dd className="font-display text-xl tabular-nums">{formatPrice(total, lang)}</dd>
                </div>
              </dl>

              <p className="mt-5 border-t border-line pt-4 font-body text-[0.62rem] leading-relaxed text-[#7f7f7f]">
                {isFa
                  ? 'این صفحه یک نمونه رابط کاربری است. هیچ سفارشی ثبت نمی‌شود و مبلغی دریافت نمی‌گردد.'
                  : 'This page is an interface prototype. No order is created and no payment is taken.'}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
