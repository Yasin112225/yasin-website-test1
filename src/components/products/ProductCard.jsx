import { Link } from 'react-router-dom'
import { ArrowUpRight, Plus } from 'lucide-react'
import { useLang } from '../../i18n/LanguageContext'
import { useCart } from '../../contexts/CartContext'
import { cn, formatPrice } from '../../lib/utils'
import Badge from '../common/Badge'

const aspects = {
  grid: 'aspect-[4/5]',
  feature: 'aspect-[5/4]',
  wide: 'aspect-[16/10]',
  compact: 'aspect-square',
}

export default function ProductCard({ product, variant = 'grid', index, className = '' }) {
  const { t, p, loc, lang } = useLang()
  const { addItem } = useCart()
  const aspect = aspects[variant] ?? aspects.grid

  const onAdd = (event) => {
    event.preventDefault()
    event.stopPropagation()
    addItem(product, 1)
  }

  return (
    <article className={cn('group relative', className)}>
      <div className="relative overflow-hidden bg-ink-surface">
        <Link
          to={p(`/products/${product.slug}`)}
          aria-label={product.name}
          className={cn('block w-full', aspect)}
        >
          <img
            src={product.image}
            alt={loc(product.tagline)}
            width="1024"
            height="1024"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover grayscale-[0.25] transition-[transform,filter] duration-[1.1s] ease-cinemax will-change-transform group-hover:scale-[1.035] group-hover:grayscale-0"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-70 transition-opacity duration-700 group-hover:opacity-40"
          />
        </Link>

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-4 sm:p-5">
          {product.badge ? <Badge tone="paper">{loc(product.badge)}</Badge> : <span />}
          <span className="font-body text-[0.6rem] uppercase tracking-[0.16em] text-paper/65 rtl:normal-case rtl:tracking-normal">
            {loc(product.family)}
          </span>
        </div>

        <button
          type="button"
          onClick={onAdd}
          className="absolute bottom-4 end-4 z-10 flex h-11 items-center gap-2 bg-paper px-4 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-ink transition-all duration-500 ease-cinemax hover:bg-accent hover:text-paper focus-visible:bg-accent focus-visible:text-paper sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus-within:translate-y-0 sm:group-focus-within:opacity-100 rtl:tracking-normal rtl:normal-case rtl:text-[0.75rem]"
          aria-label={`${t('action.addToCart')} — ${product.name}`}
        >
          <Plus size={14} strokeWidth={1.8} aria-hidden="true" />
          <span className="hidden sm:inline">{t('action.addToCart')}</span>
        </button>
      </div>

      <div className="mt-5 flex items-start justify-between gap-5">
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-body text-[0.62rem] uppercase tracking-[0.13em] text-muted rtl:normal-case rtl:tracking-normal">
            <span>{t(`type.${product.type}.short`)}</span>
            <span className="h-2.5 w-px bg-line" aria-hidden="true" />
            <span className={product.availability === 'in-stock' ? 'text-paper/80' : 'text-muted'}>
              {t(`availability.${product.availability}`)}
            </span>
          </p>

          <h3 className="mt-2.5">
            <Link
              to={p(`/products/${product.slug}`)}
              className="inline-flex items-baseline gap-2 font-display text-[1.2rem] font-medium leading-tight tracking-[-0.01em] text-paper transition-colors duration-300 hover:text-accent sm:text-[1.35rem]"
            >
              {product.name}
              <ArrowUpRight
                size={13}
                strokeWidth={1.5}
                aria-hidden="true"
                className="translate-y-[-1px] opacity-0 transition-all duration-500 group-hover:translate-x-0.5 group-hover:opacity-100 rtl:-scale-x-100"
              />
            </Link>
          </h3>
          <p className="mt-1.5 max-w-[34ch] font-body text-[0.82rem] leading-snug text-muted">{loc(product.tagline)}</p>
        </div>

        <p className="shrink-0 pt-0.5 font-body text-[0.85rem] tabular-nums text-paper">
          {formatPrice(product.price, lang, product.period)}
        </p>
      </div>
    </article>
  )
}
