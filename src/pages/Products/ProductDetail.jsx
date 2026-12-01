import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Check, ShieldCheck, Truck } from 'lucide-react'
import Breadcrumbs from '../../components/common/Breadcrumbs'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import QuantityStepper from '../../components/common/QuantityStepper'
import ProductCard from '../../components/products/ProductCard'
import Reveal from '../../animations/Reveal'
import { DetailSkeleton, EmptyState, ErrorState } from '../../components/common/States'
import useApiResource from '../../hooks/useApiResource'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { useCart } from '../../contexts/CartContext'
import { catalogApi } from '../../services/api'
import { formatPrice } from '../../lib/utils'

export default function ProductDetail() {
  const { slug } = useParams()
  const { t, p, loc, lang, isFa } = useLang()
  const { addItem } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [activeImage, setActiveImage] = useState(0)

  const { data: product, loading, error } = useApiResource((signal) => catalogApi.getProduct(slug, { signal }), [slug])
  const { data: related } = useApiResource(
    (signal) => (slug ? catalogApi.getRelatedProducts(slug, 3, { signal }) : Promise.resolve([])),
    [slug],
  )

  useEffect(() => {
    setActiveImage(0)
    setQuantity(1)
  }, [slug])

  useDocumentMeta({
    title: product ? `${product.name} — YASIN` : isFa ? 'محصول — یاسین' : 'Product — YASIN',
    description: product ? loc(product.description) : undefined,
    type: 'product',
    image: product?.image,
  })

  if (loading) return <DetailSkeleton />

  if (error) {
    return (
      <div className="shell py-32">
        <ErrorState title={t('state.error')} text={error.message} />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="shell py-32">
        <EmptyState
          title={t('state.notFoundTitle')}
          text={t('state.emptyProducts')}
          action={<Button to={p('/products')}>{t('action.browseStore')}</Button>}
        />
      </div>
    )
  }

  const gallery = product.gallery?.length ? product.gallery : [product.image]
  const isDigital = product.type === 'digital' || product.type === 'subscription' || product.type === 'service'

  return (
    <>
      <div className="border-b border-line pt-24 sm:pt-28">
        <div className="shell pb-10">
          <Breadcrumbs
            items={[
              { label: t('nav.home'), to: p('/') },
              { label: t('nav.products'), to: p('/products') },
              { label: product.name },
            ]}
            className="mb-10"
          />

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="flex flex-col-reverse gap-4 sm:flex-row">
                {gallery.length > 1 ? (
                  <div className="flex gap-3 sm:flex-col">
                    {gallery.map((image, index) => (
                      <button
                        key={image}
                        type="button"
                        onClick={() => setActiveImage(index)}
                        aria-label={`${product.name} — ${index + 1}`}
                        aria-pressed={activeImage === index}
                        className={`relative h-20 w-16 shrink-0 overflow-hidden border transition-colors duration-300 ${
                          activeImage === index ? 'border-paper' : 'border-transparent hover:border-line'
                        }`}
                      >
                        <img src={image} alt="" width="64" height="80" loading="lazy" className="h-full w-full object-cover" />
                      </button>
                    ))}
                  </div>
                ) : null}

                <div className="relative flex-1 overflow-hidden bg-ink-surface">
                  <img
                    key={gallery[activeImage]}
                    src={gallery[activeImage]}
                    alt={loc(product.tagline)}
                    width="1024"
                    height="1024"
                    className="aspect-square h-full w-full animate-fade-up object-cover"
                  />
                  <div className="absolute start-5 top-5 flex flex-col items-start gap-2">
                    {product.badge ? <Badge tone="paper">{loc(product.badge)}</Badge> : null}
                    <Badge tone="outline" className="border-paper/20 bg-ink/60 backdrop-blur">
                      {t(`type.${product.type}`)}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-24">
                <p className="flex flex-wrap items-center gap-3 font-body text-[0.65rem] uppercase tracking-[0.14em] text-muted rtl:normal-case rtl:tracking-normal">
                  <span>{loc(product.family)}</span>
                  <span className="h-2.5 w-px bg-line" aria-hidden="true" />
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className={`h-1 w-1 rounded-full ${product.availability === 'in-stock' ? 'bg-accent' : 'bg-muted'}`}
                      aria-hidden="true"
                    />
                    {t(`availability.${product.availability}`)}
                  </span>
                </p>

                <h1 className="display-2 mt-5 text-[clamp(2.4rem,4.4vw,3.6rem)]">{product.name}</h1>
                <p className="mt-4 font-display text-lg leading-snug text-mist">{loc(product.tagline)}</p>

                <p className="mt-7 font-body text-[0.95rem] leading-[1.85] text-muted">{loc(product.description)}</p>

                <div className="mt-8 flex items-end justify-between gap-4 border-y border-line py-5">
                  <div>
                    <p className="text-[0.6rem] uppercase tracking-[0.14em] text-[#858585] rtl:normal-case rtl:tracking-normal">{t('label.price')}</p>
                    <p className="mt-1.5 font-display text-3xl font-medium tabular-nums text-paper">
                      {formatPrice(product.price, lang, product.period)}
                    </p>
                  </div>
                  <p className="max-w-[15ch] text-end font-body text-[0.66rem] leading-relaxed text-[#858585]">
                    {loc(
                      isDigital
                        ? { en: 'Digital delivery to your inbox', fa: 'تحویل دیجیتال به ایمیل شما' }
                        : { en: 'Ships worldwide from the studio', fa: 'ارسال به سراسر جهان از استودیو' },
                    )}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {product.type !== 'subscription' ? (
                    <QuantityStepper value={quantity} onChange={setQuantity} max={10} />
                  ) : null}
                  <Button
                    variant="primary"
                    onClick={() => addItem(product, product.type === 'subscription' ? 1 : quantity)}
                    magnetic
                    className="flex-1"
                  >
                    {t('action.addToCart')}
                  </Button>
                </div>

                <ul className="mt-7 space-y-3 font-body text-[0.78rem] text-muted">
                  <li className="flex items-start gap-3">
                    <Check size={14} className="mt-0.5 shrink-0 text-accent" />
                    {loc(
                      isDigital
                        ? { en: 'Immediate access after a future payment integration', fa: 'دسترسی فوری پس از اتصال درگاه پرداخت در آینده' }
                        : { en: 'Two-year warranty and repairable parts', fa: 'دو سال گارانتی و قطعات قابل تعمیر' },
                    )}
                  </li>
                  {isDigital ? (
                    <li className="flex items-start gap-3">
                      <ShieldCheck size={14} className="mt-0.5 shrink-0 text-accent" />
                      {loc({ en: 'Licence and invoice issued per team', fa: 'لایسنس و صورتحساب به‌ازای هر تیم صادر می‌شود' })}
                    </li>
                  ) : (
                    <li className="flex items-start gap-3">
                      <Truck size={14} className="mt-0.5 shrink-0 text-accent" />
                      {loc({ en: 'Carbon-neutral shipping, tracked', fa: 'ارسال قابل ردیابی با انتشار کربن جبران‌شده' })}
                    </li>
                  )}
                </ul>

                <p className="mt-7 border-t border-line pt-5 font-body text-[0.62rem] leading-relaxed text-[#828282]">
                  {t('cart.prototypeNote')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="shell py-20 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h2 className="eyebrow text-mist">{t('label.features')}</h2>
          </div>
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-7">
            {product.features.map((feature, index) => (
              <Reveal key={feature.title.en} delay={index * 0.04} y={20}>
                <div className="flex gap-4">
                  <span className="mt-1 font-body text-[0.6rem] tabular-nums text-accent">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="font-display text-[1.05rem] font-medium text-paper">{loc(feature.title)}</h3>
                    <p className="mt-2 font-body text-[0.82rem] leading-relaxed text-muted">{loc(feature.text)}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-20 grid gap-14 border-t border-line pt-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h2 className="eyebrow text-mist">{t('label.specs')}</h2>
          </div>
          <div className="lg:col-span-7">
            <dl className="divide-y divide-line border-t border-line">
              {product.specs.map((spec) => (
                <div key={spec.label.en} className="grid grid-cols-2 gap-6 py-4">
                  <dt className="font-body text-[0.8rem] text-muted">{loc(spec.label)}</dt>
                  <dd className="font-body text-[0.8rem] text-paper">{loc(spec.value)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {related?.length ? (
        <section className="border-t border-line">
          <div className="shell py-20 lg:py-24">
            <div className="flex items-end justify-between gap-6">
              <h2 className="display-3">{t('label.relatedProducts')}</h2>
              <Link to={p('/products')} className="link-arrow shrink-0 text-[0.65rem]">
                {t('action.viewAllProducts')}
              </Link>
            </div>
            <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}
