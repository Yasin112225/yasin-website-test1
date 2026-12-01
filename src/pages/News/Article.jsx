import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check, Link2, Linkedin, Twitter } from 'lucide-react'
import Breadcrumbs from '../../components/common/Breadcrumbs'
import ArticleCard from '../../components/news/ArticleCard'
import Parallax from '../../animations/Parallax'
import Reveal from '../../animations/Reveal'
import Button from '../../components/common/Button'
import { EmptyState, ErrorState } from '../../components/common/States'
import useApiResource from '../../hooks/useApiResource'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { editorialApi } from '../../services/api'
import { articleCategories } from '../../data/articles'
import { formatDate } from '../../lib/utils'

export default function Article() {
  const { slug } = useParams()
  const { t, p, loc, lang, isFa } = useLang()
  const [copied, setCopied] = useState(false)

  const { data: article, loading, error } = useApiResource((signal) => editorialApi.getArticle(slug, { signal }), [slug])
  const { data: related } = useApiResource(
    (signal) => (slug ? editorialApi.getRelatedArticles(slug, 3, { signal }) : Promise.resolve([])),
    [slug],
  )

  useDocumentMeta({
    title: article ? `${loc(article.title)} — YASIN` : isFa ? 'بینش — یاسین' : 'Insight — YASIN',
    description: article ? loc(article.excerpt) : undefined,
    type: 'article',
    image: article?.cover,
  })

  const pageUrl = typeof window !== 'undefined' ? window.location.href : ''

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  if (loading) {
    return (
      <div className="grid min-h-[70vh] place-items-center">
        <span className="h-7 w-7 animate-spin rounded-full border border-line border-t-accent" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="shell py-32">
        <ErrorState title={t('state.error')} text={error.message} />
      </div>
    )
  }

  if (!article) {
    return (
      <div className="shell py-32">
        <EmptyState
          title={t('state.notFoundTitle')}
          text={t('state.emptyArticles')}
          action={<Button to={p('/insights')}>{t('nav.insights')}</Button>}
        />
      </div>
    )
  }

  const category = articleCategories.find((item) => item.id === article.category)
  const shareOnX = `https://x.com/intent/tweet?text=${encodeURIComponent(loc(article.title))}&url=${encodeURIComponent(pageUrl)}`
  const shareOnLinkedIn = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`

  return (
    <article>
      <div className="border-b border-line pt-28 sm:pt-32">
        <div className="shell">
          <Breadcrumbs
            items={[
              { label: t('nav.home'), to: p('/') },
              { label: t('nav.insights'), to: p('/insights') },
              { label: loc(category?.label) },
            ]}
            className="mb-10"
          />

          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-3 font-body text-[0.64rem] uppercase tracking-[0.13em] text-muted rtl:normal-case rtl:tracking-normal">
              <span className="text-accent">{loc(category?.label)}</span>
              <span className="h-2.5 w-px bg-line" aria-hidden="true" />
              <time dateTime={article.date}>{formatDate(article.date, lang)}</time>
              <span className="h-2.5 w-px bg-line" aria-hidden="true" />
              <span>
                {new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US').format(article.readTime)} {t('label.minRead')}
              </span>
            </div>

            <h1 className="mt-6 font-display text-[clamp(2.1rem,5vw,4.4rem)] font-medium leading-[1.02] tracking-[-0.04em] text-paper rtl:leading-[1.25] rtl:tracking-normal">
              {loc(article.title)}
            </h1>

            <p className="mt-7 max-w-2xl font-body text-[1.05rem] leading-[1.8] text-mist/85">{loc(article.excerpt)}</p>

            <div className="mt-9 flex flex-wrap items-center justify-between gap-5 border-t border-line py-5">
              <p className="font-body text-[0.72rem] text-muted">
                <span className="text-[#828282]">{t('label.author')} </span>
                <span className="text-paper">{loc(article.author)}</span>
              </p>

              <div className="flex items-center gap-2">
                <span className="me-2 hidden font-body text-[0.6rem] uppercase tracking-[0.12em] text-[#858585] sm:inline rtl:normal-case rtl:tracking-normal">
                  {t('action.share')}
                </span>
                <a
                  href={shareOnX}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Share on X"
                  className="grid h-9 w-9 place-items-center border border-line text-mist transition-colors hover:border-paper hover:text-paper"
                >
                  <Twitter size={14} />
                </a>
                <a
                  href={shareOnLinkedIn}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Share on LinkedIn"
                  className="grid h-9 w-9 place-items-center border border-line text-mist transition-colors hover:border-paper hover:text-paper"
                >
                  <Linkedin size={14} />
                </a>
                <button
                  type="button"
                  onClick={copyLink}
                  className="inline-flex h-9 items-center gap-2 border border-line px-3 font-body text-[0.68rem] text-mist transition-colors hover:border-paper hover:text-paper"
                >
                  {copied ? <Check size={13} className="text-accent" /> : <Link2 size={13} />}
                  {copied ? t('action.copied') : t('action.copyLink')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="shell mt-10">
        <div className="h-[42vh] min-h-[280px] overflow-hidden bg-ink-surface sm:h-[56vh]">
          <Parallax className="h-full w-full" intensity={8} scale={1.12}>
            <img
              src={article.cover}
              alt=""
              width="1600"
              height="900"
              className="h-full w-full object-cover"
            />
          </Parallax>
        </div>
      </div>

      <div className="shell py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <aside className="hidden lg:col-span-2 lg:block">
            <div className="sticky top-28 space-y-8">
              <div>
                <p className="eyebrow text-[0.58rem] text-[#858585]">{t('label.minRead')}</p>
                <p className="mt-3 font-display text-3xl font-medium tabular-nums text-paper">
                  {new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US').format(article.readTime)}
                  <span className="ms-1 font-body text-[0.6rem] uppercase tracking-[0.1em] text-muted">{lang === 'fa' ? 'دقیقه' : 'min'}</span>
                </p>
              </div>
              <div className="border-t border-line pt-5">
                <p className="eyebrow text-[0.58rem] text-[#858585]">{loc({ en: 'Published', fa: 'انتشار' })}</p>
                <p className="mt-2 font-body text-[0.75rem] text-mist">{formatDate(article.date, lang)}</p>
              </div>
              <div className="border-t border-line pt-5">
                <p className="eyebrow text-[0.58rem] text-[#858585]">{t('action.share')}</p>
                <button
                  type="button"
                  onClick={copyLink}
                  className="mt-3 inline-flex items-center gap-2 font-body text-[0.72rem] text-mist transition-colors hover:text-paper"
                >
                  {copied ? <Check size={12} className="text-accent" /> : <Link2 size={12} />}
                  {copied ? t('action.copied') : t('action.copyLink')}
                </button>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8 lg:col-start-4">
            {article.body.map((block, index) => {
              if (block.type === 'h2') {
                return (
                  <Reveal key={index} y={18}>
                    <h2 className="mt-12 mb-4 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-medium leading-snug tracking-[-0.02em] text-paper first:mt-0">
                      {loc(block.text)}
                    </h2>
                  </Reveal>
                )
              }
              if (block.type === 'quote') {
                return (
                  <Reveal key={index} y={18}>
                    <blockquote className="my-10 border-s-2 border-accent ps-6 font-display text-[1.35rem] leading-[1.5] text-paper sm:text-[1.6rem]">
                      {loc(block.text)}
                    </blockquote>
                  </Reveal>
                )
              }
              return (
                <Reveal key={index} y={14}>
                  <p className="mb-6 font-body text-[1.02rem] leading-[1.9] text-mist/90 sm:text-[1.06rem]">{loc(block.text)}</p>
                </Reveal>
              )
            })}

            <div className="mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-7">
              <Link to={p('/insights')} className="group inline-flex items-center gap-3 text-[0.68rem] uppercase tracking-[0.12em] text-mist hover:text-paper rtl:normal-case rtl:tracking-normal">
                <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1 rtl:rotate-180 rtl:group-hover:translate-x-1" />
                {t('nav.insights')}
              </Link>
              <p className="font-body text-[0.7rem] text-[#858585]">
                {loc(article.author)} · YASIN
              </p>
            </div>

            <p className="mt-10 border border-line bg-ink-raised p-4 font-body text-[0.65rem] leading-relaxed text-[#858585]">
              {loc({
                en: 'This article is demonstration content written for the YASIN frontend build. It does not describe real clients, systems or results.',
                fa: 'این مقاله محتوای نمایشی است که برای نسخه فرانت‌اند یاسین نوشته شده است. مشتریان، سیستم‌ها یا نتایج واقعی را توصیف نمی‌کند.',
              })}
            </p>
          </div>
        </div>
      </div>

      {related?.length ? (
        <section className="border-t border-line">
          <div className="shell py-16 lg:py-20">
            <div className="flex items-end justify-between gap-4 border-b border-line pb-5">
              <h2 className="display-3 text-[1.8rem]">{t('label.relatedArticles')}</h2>
              <Link to={p('/insights')} className="link-arrow shrink-0 text-[0.62rem]">
                {t('action.viewAll')}
              </Link>
            </div>
            <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ArticleCard key={item.slug} article={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </article>
  )
}
