import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Button from '../components/common/Button'
import useDocumentMeta from '../hooks/useDocumentMeta'
import { useLang } from '../i18n/LanguageContext'
import { notFoundCopy } from '../data/company'

export default function NotFound() {
  const { t, p, loc, isFa } = useLang()
  useDocumentMeta({ title: isFa ? 'صفحه پیدا نشد — یاسین' : 'Not found — YASIN' })

  const suggestions = [
    { label: t('nav.products'), to: '/products', note: { en: 'Hardware, software and services', fa: 'سخت‌افزار، نرم‌افزار و خدمات' } },
    { label: t('nav.platforms'), to: '/platforms', note: { en: 'Atlas, Ledger, Orbit, Signal', fa: 'اطلس، لجر، اوربیت، سیگنال' } },
    { label: t('nav.insights'), to: '/insights', note: { en: 'Essays and studio notes', fa: 'مقالات و یادداشت‌های استودیو' } },
    { label: t('nav.contact'), to: '/contact', note: { en: 'Start a conversation', fa: 'شروع گفت‌وگو' } },
  ]

  return (
    <div className="relative overflow-hidden pt-32 sm:pt-40">
      <div className="pointer-events-none absolute inset-0 grid-guides opacity-20" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[36rem]"
        style={{ background: 'radial-gradient(60% 60% at 50% 0%, rgba(158,3,0,0.18), transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="shell relative pb-24">
        <p className="eyebrow text-accent">{loc(notFoundCopy.eyebrow)}</p>
        <p className="mt-6 font-display text-[clamp(6rem,20vw,15rem)] font-extrabold leading-[0.78] tracking-[-0.05em] text-transparent" style={{ WebkitTextStroke: '1px #333' }} dir="ltr">
          404
        </p>

        <div className="mt-10 grid gap-10 border-t border-line pt-10 lg:grid-cols-12">
          <h1 className="display-2 max-w-[16ch] lg:col-span-7 text-[clamp(2rem,4vw,3.6rem)]">{loc(notFoundCopy.title)}</h1>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="lede">{loc(notFoundCopy.text)}</p>
            <Button to={p('/')} variant="primary" className="mt-7">
              {t('action.backHome')}
            </Button>
          </div>
        </div>

        <div className="mt-16 grid gap-x-8 border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {suggestions.map((item) => (
            <Link key={item.to} to={p(item.to)} className="group flex items-start justify-between gap-4 border-b border-line py-5">
              <span>
                <span className="block font-display text-lg text-paper transition-colors group-hover:text-accent">{item.label}</span>
                <span className="mt-1 block font-body text-[0.72rem] text-muted">{loc(item.note)}</span>
              </span>
              <ArrowUpRight size={14} className="mt-1 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
