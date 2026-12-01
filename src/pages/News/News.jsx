import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Search, X } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import ArticleCard from '../../components/news/ArticleCard'
import Reveal from '../../animations/Reveal'
import Button from '../../components/common/Button'
import { ArticleGridSkeleton, EmptyState, ErrorState, Skeleton } from '../../components/common/States'
import useApiResource from '../../hooks/useApiResource'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { editorialApi } from '../../services/api'
import { articleCategories } from '../../data/articles'
import { cn, formatDate } from '../../lib/utils'

export default function News() {
  const { t, p, loc, lang, isFa } = useLang()
  const [search, setSearch] = useState('')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [attempt, setAttempt] = useState(0)

  useDocumentMeta({
    title: isFa ? 'بینش‌ها — یاسین' : 'Insights — YASIN',
    description: isFa
      ? 'یادداشت‌های مهندسی، طراحی، فین‌تک و وب۳ از استودیوی یاسین.'
      : 'Essays and notes on engineering, design, fintech and Web3 from the YASIN studio.',
  })

  useEffect(() => {
    const timer = setTimeout(() => setQuery(search), 240)
    return () => clearTimeout(timer)
  }, [search])

  const { data, loading, error } = useApiResource(
    (signal) => editorialApi.listArticles({ search: query, category, signal }),
    [query, category, attempt],
  )

  const results = data ?? []
  const showFeatured = category === 'all' && !query
  const featured = showFeatured ? results.find((article) => article.featured) : null
  const rest = featured ? results.filter((article) => article.slug !== featured.slug) : results

  const reset = () => {
    setSearch('')
    setQuery('')
    setCategory('all')
  }

  return (
    <>
      <PageHeader
        eyebrow={isFa ? 'بینش‌ها' : 'Insights'}
        title={isFa ? 'یادداشت‌هایی از دل کار.' : 'Notes from inside the work.'}
        lede={
          isFa
            ? 'درباره مهندسی، طراحی، پول و زیرساخت می‌نویسیم — آن‌گونه که در عمل با آن‌ها روبه‌رو می‌شویم، نه آن‌گونه که در ارائه‌ها توصیف می‌شوند.'
            : 'We write about engineering, design, money and infrastructure as we meet them in practice — not as they are described in a pitch.'
        }
        breadcrumbs={[{ label: t('nav.home'), to: p('/') }, { label: t('nav.insights') }]}
        index={isFa ? 'بینش' : 'JOURNAL'}
      />

      <div className="shell py-12 lg:py-16">
        <div className="flex flex-col gap-6 border-b border-line pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
            <button
              type="button"
              onClick={() => setCategory('all')}
              className={cn('chip shrink-0', category === 'all' && 'chip-active')}
              aria-pressed={category === 'all'}
            >
              {t('action.all')}
            </button>
            {articleCategories.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCategory(item.id)}
                aria-pressed={category === item.id}
                className={cn('chip shrink-0', category === item.id && 'chip-active')}
              >
                {loc(item.label)}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <label htmlFor="insight-search" className="sr-only">
              {t('search.insights')}
            </label>
            <Search size={14} className="pointer-events-none absolute start-0 top-1/2 -translate-y-1/2 text-muted" />
            <input
              id="insight-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t('search.insightsPlaceholder')}
              className="field ps-6 text-sm"
            />
            {search ? (
              <button
                type="button"
                onClick={() => {
                  setSearch('')
                  setQuery('')
                }}
                aria-label={t('action.clearAll')}
                className="absolute end-0 top-1/2 -translate-y-1/2 text-muted hover:text-paper"
              >
                <X size={15} />
              </button>
            ) : null}
          </div>
        </div>

        {loading ? (
          <div className="mt-12">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <Skeleton className="aspect-[16/9] w-full" />
                <Skeleton className="mt-6 h-3 w-24" />
                <Skeleton className="mt-4 h-10 w-5/6" />
              </div>
              <div className="lg:col-span-4 lg:col-start-9">
                <ArticleGridSkeleton count={2} />
              </div>
            </div>
          </div>
        ) : null}

        {!loading && error ? (
          <div className="mt-12">
            <ErrorState title={t('state.error')} text={error.message} onRetry={() => setAttempt((n) => n + 1)} retryLabel={t('action.retry')} />
          </div>
        ) : null}

        {!loading && !error && results.length === 0 ? (
          <div className="mt-12">
            <EmptyState title={t('state.emptyTitle')} text={t('state.emptyArticles')} action={<Button variant="outline" icon={false} onClick={reset}>{t('action.reset')}</Button>} />
          </div>
        ) : null}

        {!loading && !error && results.length > 0 ? (
          <>
            {featured ? (
              <section className="mt-12 border-b border-line pb-14 lg:mt-16 lg:pb-20">
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
                  <Reveal className="lg:col-span-7" y={26}>
                    <Link to={p(`/insights/${featured.slug}`)} className="group block overflow-hidden bg-ink-surface">
                      <div className="aspect-[16/10] overflow-hidden">
                        <img
                          src={featured.cover}
                          alt=""
                          width="1200"
                          height="750"
                          loading="eager"
                          className="h-full w-full object-cover grayscale-[0.35] transition-[transform,filter] duration-[1.2s] ease-cinemax group-hover:scale-[1.035] group-hover:grayscale-0"
                        />
                      </div>
                    </Link>
                  </Reveal>

                  <div className="flex flex-col justify-center lg:col-span-5">
                    <Reveal delay={0.08}>
                      <p className="flex flex-wrap items-center gap-3 font-body text-[0.62rem] uppercase tracking-[0.13em] text-muted rtl:normal-case rtl:tracking-normal">
                        <span className="text-accent">{loc(articleCategories.find((c) => c.id === featured.category)?.label)}</span>
                        <span className="h-2.5 w-px bg-line" aria-hidden="true" />
                        <time dateTime={featured.date}>{formatDate(featured.date, lang)}</time>
                        <span className="h-2.5 w-px bg-line" aria-hidden="true" />
                        <span>
                          {new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US').format(featured.readTime)} {t('label.minRead')}
                        </span>
                      </p>
                      <h2 className="mt-6 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-medium leading-[1.05] tracking-[-0.035em]">
                        <Link to={p(`/insights/${featured.slug}`)} className="transition-colors hover:text-accent">
                          {loc(featured.title)}
                        </Link>
                      </h2>
                      <p className="mt-5 max-w-lg font-body text-[0.95rem] leading-[1.8] text-muted">{loc(featured.excerpt)}</p>
                      <Link
                        to={p(`/insights/${featured.slug}`)}
                        className="group mt-8 inline-flex items-center gap-3 text-[0.68rem] uppercase tracking-[0.14em] text-paper rtl:normal-case rtl:tracking-normal rtl:text-[0.82rem]"
                      >
                        {t('action.readMore')}
                        <ArrowUpRight size={15} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" />
                      </Link>
                    </Reveal>
                  </div>
                </div>
              </section>
            ) : null}

            <section className="mt-12">
              <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
                <p className="eyebrow text-mist">
                  {featured ? (isFa ? 'مقالات دیگر' : 'More from the journal') : t('nav.insights')}
                </p>
                <p className="font-body text-[0.65rem] text-muted" aria-live="polite">
                  {new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US').format(rest.length)} {t('label.results')}
                </p>
              </div>

              <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((article, index) => (
                  <Reveal key={article.slug} delay={(index % 3) * 0.05} y={22}>
                    <ArticleCard article={article} />
                  </Reveal>
                ))}
              </div>
            </section>
          </>
        ) : null}
      </div>
    </>
  )
}
