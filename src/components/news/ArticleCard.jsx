import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useLang } from '../../i18n/LanguageContext'
import { articleCategories } from '../../data/articles'
import { formatDate } from '../../lib/utils'

const categoryMap = Object.fromEntries(articleCategories.map((category) => [category.id, category.label]))

export default function ArticleCard({ article, variant = 'default' }) {
  const { t, p, loc, lang } = useLang()
  const categoryLabel = loc(categoryMap[article.category] ?? article.category)
  const imageAspect = variant === 'featured' ? 'aspect-[16/10] lg:aspect-[16/9]' : 'aspect-[4/3]'

  return (
    <article className="group flex h-full flex-col">
      <Link to={p(`/insights/${article.slug}`)} className={`block overflow-hidden bg-ink-surface ${imageAspect}`} tabIndex={-1} aria-hidden="true">
        <img
          src={article.cover}
          alt=""
          width="1200"
          height="800"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover grayscale-[0.4] transition-[transform,filter] duration-[1.1s] ease-cinemax group-hover:scale-[1.04] group-hover:grayscale-0"
        />
      </Link>

      <div className="flex flex-1 flex-col pt-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-body text-[0.62rem] uppercase tracking-[0.13em] text-muted rtl:normal-case rtl:tracking-normal">
          <span className="text-accent">{categoryLabel}</span>
          <span className="h-2.5 w-px bg-line" aria-hidden="true" />
          <time dateTime={article.date}>{formatDate(article.date, lang)}</time>
          <span className="h-2.5 w-px bg-line" aria-hidden="true" />
          <span>
            {new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US').format(article.readTime)} {t('label.minRead')}
          </span>
        </div>

        <h3 className={`mt-4 font-display font-medium leading-[1.12] tracking-[-0.025em] ${variant === 'featured' ? 'text-[clamp(1.7rem,3vw,2.6rem)]' : 'text-[1.35rem] sm:text-[1.5rem]'}`}>
          <Link to={p(`/insights/${article.slug}`)} className="text-paper transition-colors duration-300 group-hover:text-accent">
            {loc(article.title)}
          </Link>
        </h3>

        {variant === 'featured' ? (
          <p className="mt-4 max-w-2xl font-body text-[0.95rem] leading-relaxed text-muted">{loc(article.excerpt)}</p>
        ) : null}

        <div className="mt-5 flex items-center gap-3 font-body text-[0.7rem] text-[#828282]">
          <span>{loc(article.author)}</span>
          <ArrowUpRight size={12} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" />
        </div>
      </div>
    </article>
  )
}
