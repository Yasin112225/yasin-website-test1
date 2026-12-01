import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import SectionHeader from '../../../components/common/SectionHeader'
import Button from '../../../components/common/Button'
import ProductCard from '../../../components/products/ProductCard'
import Reveal from '../../../animations/Reveal'
import { useLang } from '../../../i18n/LanguageContext'
import { featuredSection } from '../../../data/home'
import { featuredProducts, products } from '../../../data/products'

export default function FeaturedProducts() {
  const { t, loc, p, lang } = useLang()
  const [first, second, third] = featuredProducts
  const catalogSize = new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US', { minimumIntegerDigits: 2 }).format(products.length)

  return (
    <section className="relative border-b border-line">
      <div className="shell py-24 md:py-32 lg:py-36">
        <SectionHeader
          eyebrow={loc(featuredSection.eyebrow)}
          title={loc(featuredSection.heading)}
          lede={loc(featuredSection.lede)}
          action={
            <Button to={p(featuredSection.cta.to)} variant="ghost" icon className="self-start">
              {loc(featuredSection.cta.label)}
            </Button>
          }
        />

        <div className="mt-16 grid gap-x-6 gap-y-14 sm:mt-20 sm:grid-cols-2 lg:grid-cols-12 lg:gap-y-8">
          {first ? (
            <Reveal className="sm:col-span-2 lg:col-span-7" y={34}>
              <ProductCard product={first} variant="feature" />
            </Reveal>
          ) : null}

          {second ? (
            <Reveal className="lg:col-span-4 lg:col-start-9 lg:pt-24" delay={0.1} y={30}>
              <ProductCard product={second} />
            </Reveal>
          ) : null}

          {third ? (
            <Reveal className="sm:col-span-2 lg:col-span-6 lg:col-start-2 lg:-mt-6" delay={0.05} y={30}>
              <ProductCard product={third} variant="wide" />
            </Reveal>
          ) : null}

          <Reveal className="hidden flex-col justify-end border-t border-line pb-2 lg:col-span-3 lg:col-start-10 lg:flex" delay={0.12}>
            <p className="font-display text-[4rem] font-medium leading-none tracking-[-0.05em] text-[#2b2b2b]">
              {catalogSize}
            </p>
            <p className="mt-3 max-w-[16ch] font-body text-[0.72rem] leading-relaxed text-muted">
              {loc({
                en: 'objects and systems in the current catalog, each sold directly.',
                fa: 'شیء و سیستم در کاتالوگ فعلی، هر یک با فروش مستقیم.',
              })}
            </p>
            <Link
              to={p('/products')}
              className="group mt-6 inline-flex items-center gap-2 border-t border-line pt-4 text-[0.65rem] uppercase tracking-[0.14em] text-paper rtl:normal-case rtl:tracking-normal"
            >
              {t('action.viewAllProducts')}
              <ArrowUpRight size={13} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
