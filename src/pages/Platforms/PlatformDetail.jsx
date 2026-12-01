import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight, Check, ExternalLink } from 'lucide-react'
import Breadcrumbs from '../../components/common/Breadcrumbs'
import Badge from '../../components/common/Badge'
import Button from '../../components/common/Button'
import PlatformScreens from '../../components/platforms/PlatformScreens'
import Reveal from '../../animations/Reveal'
import Parallax from '../../animations/Parallax'
import { EmptyState, ErrorState } from '../../components/common/States'
import useApiResource from '../../hooks/useApiResource'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { platformApi } from '../../services/api'
import { platforms } from '../../data/platforms'

export default function PlatformDetail() {
  const { slug } = useParams()
  const { t, p, loc, isFa } = useLang()
  const { data: platform, loading, error } = useApiResource((signal) => platformApi.getPlatform(slug, { signal }), [slug])

  useDocumentMeta({
    title: platform ? `${platform.name} — YASIN` : isFa ? 'پلتفرم — یاسین' : 'Platform — YASIN',
    description: platform ? loc(platform.intro) : undefined,
    image: platform?.image,
  })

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

  if (!platform) {
    return (
      <div className="shell py-32">
        <EmptyState title={t('state.notFoundTitle')} action={<Button to={p('/platforms')}>{t('nav.platforms')}</Button>} />
      </div>
    )
  }

  const others = platforms.filter((item) => item.slug !== platform.slug)

  return (
    <>
      <section className="relative flex min-h-[76vh] flex-col justify-end overflow-hidden pt-28">
        <div className="absolute inset-0 -z-10">
          <Parallax className="h-full w-full" intensity={7} scale={1.12}>
            <img src={platform.image} alt="" width="1568" height="900" className="h-full w-full object-cover" />
          </Parallax>
          <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/60 to-ink" />
          <div
            className="absolute inset-0"
            style={{ background: `radial-gradient(60% 55% at 50% 70%, ${platform.accent}26, transparent 70%)` }}
          />
          <div className="absolute inset-0 grid-guides opacity-[0.18]" />
        </div>

        <div className="shell relative pb-14">
          <Breadcrumbs
            items={[
              { label: t('nav.home'), to: p('/') },
              { label: t('nav.platforms'), to: p('/platforms') },
              { label: platform.name },
            ]}
            className="mb-12"
          />

          <div className="flex flex-wrap items-center gap-4">
            <p className="eyebrow text-accent">{loc(platform.kicker)}</p>
            <Badge tone="outline" dot className="border-paper/20 bg-ink/40 backdrop-blur">
              {loc(platform.status)}
            </Badge>
          </div>

          <h1 className="mt-6 font-display text-[clamp(3.6rem,10vw,9rem)] font-medium leading-[0.86] tracking-[-0.055em] text-paper rtl:tracking-normal">
            {platform.name}
          </h1>

          <div className="mt-8 grid gap-8 border-t border-paper/10 pt-7 lg:grid-cols-12">
            <p className="font-display text-[1.5rem] leading-snug tracking-[-0.02em] text-paper lg:col-span-6 sm:text-[1.9rem]">
              {loc(platform.headline)}
            </p>
            <p className="max-w-lg font-body text-[0.9rem] leading-[1.85] text-mist/85 lg:col-span-5 lg:col-start-8">
              {loc(platform.intro)}
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-ink-raised">
        <div className="shell py-20 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="eyebrow text-mist">{loc({ en: 'Purpose', fa: 'هدف' })}</p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <Reveal y={26}>
                <p className="font-display text-[clamp(1.35rem,2.3vw,1.9rem)] leading-[1.45] tracking-[-0.02em] text-paper">
                  {loc(platform.purpose)}
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="shell py-20 lg:py-28">
        <div className="flex items-center gap-5">
          <p className="eyebrow shrink-0 text-mist">{loc({ en: 'Capabilities', fa: 'قابلیت‌ها' })}</p>
          <span className="h-px flex-1 bg-line" />
          <span className="font-body text-[0.6rem] uppercase tracking-[0.14em] text-[#7f7f7f]">{platform.name}</span>
        </div>

        <div className="mt-12 grid gap-x-12 gap-y-12 sm:grid-cols-2">
          {platform.features.map((feature, index) => (
            <Reveal key={feature.title.en} delay={index * 0.05} y={22}>
              <div className="grid grid-cols-[auto_1fr] gap-5 border-t border-line pt-6">
                <span className="font-body text-[0.62rem] tabular-nums text-accent">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="font-display text-xl font-medium leading-snug text-paper">{loc(feature.title)}</h3>
                  <p className="mt-2.5 max-w-md font-body text-[0.88rem] leading-relaxed text-muted">{loc(feature.text)}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-[#0a0a0a]">
        <div className="shell py-20 lg:py-28">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-mist">{loc({ en: 'Product views', fa: 'نمای محصول' })}</p>
              <h2 className="display-2 mt-5 max-w-[16ch] text-[clamp(2rem,4vw,3.6rem)]">
                {loc({ en: 'What it looks like in use.', fa: 'در استفاده واقعی چه می‌بینید.' })}
              </h2>
            </div>
            <p className="max-w-xs font-body text-[0.7rem] leading-relaxed text-[#828282]">
              {loc({
                en: 'Mockups built for this demonstration. Real interfaces may differ.',
                fa: 'نمایه‌هایی که برای این نمایش ساخته شده‌اند. رابط واقعی ممکن است متفاوت باشد.',
              })}
            </p>
          </div>

          <div className="mt-12">
            <PlatformScreens platform={platform} />
          </div>
        </div>
      </section>

      <section className="shell py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="eyebrow text-mist">{loc({ en: 'Why it matters', fa: 'چرا اهمیت دارد' })}</p>
            <h2 className="display-3 mt-5 max-w-[14ch]">
              {loc({ en: 'The difference is in the failure case.', fa: 'تفاوت در حالت شکست آشکار می‌شود.' })}
            </h2>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="border-t border-line">
              {platform.benefits.map((benefit, index) => (
                <Reveal key={benefit.title.en} delay={index * 0.04} y={18}>
                  <div className="grid gap-3 border-b border-line py-7 sm:grid-cols-[3rem_1fr]">
                    <span className="font-body text-[0.62rem] tabular-nums text-[#858585]">{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <h3 className="font-display text-lg font-medium text-paper">{loc(benefit.title)}</h3>
                      <p className="mt-2 max-w-xl font-body text-[0.87rem] leading-relaxed text-muted">{loc(benefit.text)}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-ink-raised">
        <div className="shell grid gap-12 py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">
          <div className="lg:col-span-5">
            <p className="eyebrow text-mist">{loc({ en: 'Under the hood', fa: 'معماری فنی' })}</p>
            <h2 className="display-3 mt-5 max-w-[13ch]">{loc({ en: 'Decisions we can defend.', fa: 'تصمیم‌هایی که می‌توانیم از آن‌ها دفاع کنیم.' })}</h2>
            <p className="mt-5 max-w-sm font-body text-[0.82rem] leading-relaxed text-muted">
              {loc({
                en: 'Architecture notes are a summary, not a specification. Full technical documentation is shared under NDA with design partners.',
                fa: 'یادداشت‌های معماری خلاصه‌اند، نه مشخصات کامل. مستندات فنی کامل تحت NDA با شرکای طراحی به اشتراک گذاشته می‌شود.',
              })}
            </p>
          </div>

          <ul className="lg:col-span-6 lg:col-start-7">
            {platform.architecture.map((item, index) => (
              <li key={item.en} className="flex gap-4 border-t border-line py-5 last:border-b">
                <Check size={14} className="mt-1 shrink-0 text-accent" />
                <div className="flex flex-1 items-baseline justify-between gap-4">
                  <span className="font-body text-[0.88rem] leading-relaxed text-mist">{loc(item)}</span>
                  <span className="font-body text-[0.55rem] tabular-nums text-[#7f7f7f]">{String(index + 1).padStart(2, '0')}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell py-20 lg:py-28">
        <div className="grid gap-10 border border-line bg-ink-raised p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="eyebrow text-accent">{platform.name}</p>
            <p className="mt-5 max-w-2xl font-display text-[1.5rem] leading-snug tracking-[-0.02em] text-paper sm:text-[1.9rem]">
              {loc(platform.cta)}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Button to={p('/contact')} variant="primary">
              {t('action.contactSales')}
            </Button>
            <a
              href={platform.externalUrl}
              className="btn btn-outline"
              onClick={(event) => event.preventDefault()}
              aria-disabled="true"
              title={loc({ en: 'External platform link is a placeholder in this build', fa: 'پیوند بیرونی پلتفرم در این نسخه جایگزین است' })}
            >
              {loc({ en: 'Open platform', fa: 'باز کردن پلتفرم' })}
              <ExternalLink size={13} />
            </a>
          </div>
          <p className="font-body text-[0.6rem] leading-relaxed text-[#828282] lg:col-span-12">
            {loc({
              en: 'External platform URL is a placeholder. No live platform is available from this demonstration.',
              fa: 'نشانی بیرونی پلتفرم جایگزین است. هیچ پلتفرم زنده‌ای از این نسخه نمایشی در دسترس نیست.',
            })}
          </p>
        </div>

        <div className="mt-16">
          <p className="eyebrow text-muted">{t('nav.platforms')}</p>
          <div className="mt-5 grid gap-x-8 sm:grid-cols-3">
            {others.map((item) => (
              <Link
                key={item.slug}
                to={p(`/platforms/${item.slug}`)}
                className="group flex items-center justify-between gap-4 border-t border-line py-5 transition-colors hover:border-paper/40"
              >
                <span>
                  <span className="block font-display text-xl text-paper transition-colors group-hover:text-accent">{item.name}</span>
                  <span className="mt-1 block font-body text-[0.68rem] uppercase tracking-[0.1em] text-muted rtl:normal-case rtl:tracking-normal">
                    {loc(item.kicker)}
                  </span>
                </span>
                <ArrowUpRight size={15} className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
