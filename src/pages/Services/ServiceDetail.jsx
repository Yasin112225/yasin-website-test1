import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight, Check } from 'lucide-react'
import Breadcrumbs from '../../components/common/Breadcrumbs'
import Button from '../../components/common/Button'
import Reveal from '../../animations/Reveal'
import { EmptyState, ErrorState } from '../../components/common/States'
import useApiResource from '../../hooks/useApiResource'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { serviceApi } from '../../services/api'
import { services } from '../../data/services'

export default function ServiceDetail() {
  const { slug } = useParams()
  const { t, p, loc, isFa } = useLang()
  const { data: service, loading, error } = useApiResource((signal) => serviceApi.getService(slug, { signal }), [slug])

  useDocumentMeta({
    title: service ? `${loc(service.title)} — YASIN` : isFa ? 'خدمت — یاسین' : 'Service — YASIN',
    description: service ? loc(service.short) : undefined,
    image: service?.image,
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

  if (!service) {
    return (
      <div className="shell py-32">
        <EmptyState title={t('state.notFoundTitle')} action={<Button to={p('/services')}>{t('nav.services')}</Button>} />
      </div>
    )
  }

  const others = services.filter((item) => item.slug !== service.slug)
  const index = services.findIndex((item) => item.slug === service.slug) + 1

  return (
    <>
      <div className="border-b border-line pt-28 sm:pt-32">
        <div className="shell pb-12">
          <Breadcrumbs
            items={[
              { label: t('nav.home'), to: p('/') },
              { label: t('nav.services'), to: p('/services') },
              { label: loc(service.title) },
            ]}
            className="mb-12"
          />

          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="eyebrow text-accent">
                {loc({ en: 'Service', fa: 'خدمت' })} {String(index).padStart(2, '0')}
              </p>
              <h1 className="display-2 mt-5 max-w-[16ch] text-[clamp(2.4rem,5.4vw,5rem)]">{loc(service.title)}</h1>
              <p className="mt-6 max-w-xl font-body text-[1.05rem] leading-[1.8] text-mist/85">{loc(service.short)}</p>
            </div>

            <div className="flex items-end lg:col-span-4">
              <div className="w-full border-s border-line ps-6">
                <p className="font-body text-[0.65rem] uppercase tracking-[0.14em] text-[#858585] rtl:normal-case rtl:tracking-normal">
                  {loc({ en: 'Engagement', fa: 'نحوه همکاری' })}
                </p>
                <p className="mt-3 font-body text-[0.85rem] leading-relaxed text-mist">
                  {loc({ en: 'Scoped after a paid discovery sprint. Fixed proposal, paired team, your repository.', fa: 'پس از یک اسپرینت کشف هزینه‌بردار تعیین دامنه می‌شود. پیشنهاد ثابت، تیم زوجی، مخزن خودتان.' })}
                </p>
                <Button to={p('/contact')} variant="outline" className="mt-6 w-full sm:w-auto">
                  {t('action.startConversation')}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="shell py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden bg-ink-surface">
              <img
                src={service.image}
                alt=""
                width="1248"
                height="832"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
              <span className="absolute bottom-5 start-5 font-body text-[0.55rem] uppercase tracking-[0.16em] text-paper/60" dir="ltr">
                YASIN / {service.slug.toUpperCase()}
              </span>
            </div>

            <div className="mt-10 border-t border-line pt-6">
              <p className="eyebrow text-mist">{t('label.stack')}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.stack.map((item) => (
                  <span key={item} className="border border-line px-3 py-1.5 font-body text-[0.68rem] text-mist">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <p className="font-display text-[clamp(1.3rem,2vw,1.7rem)] leading-[1.5] tracking-[-0.015em] text-paper">
              {loc(service.intro)}
            </p>

            <div className="mt-10">
              <p className="eyebrow text-mist">{t('label.capabilities')}</p>
              <ul className="mt-5 border-t border-line">
                {service.capabilities.map((capability) => (
                  <li key={capability.en} className="flex items-start gap-3 border-b border-line py-3.5">
                    <Check size={13} className="mt-1 shrink-0 text-accent" />
                    <span className="font-body text-[0.85rem] leading-relaxed text-mist">{loc(capability)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <section className="border-y border-line bg-ink-raised">
        <div className="shell py-16 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <p className="eyebrow text-mist">{t('label.process')}</p>
            </div>
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-4">
              {service.process.map((step, stepIndex) => (
                <Reveal key={step.title.en} delay={stepIndex * 0.05} y={18}>
                  <div className="border-t border-line pt-5">
                    <span className="font-body text-[0.6rem] tabular-nums text-accent">{String(stepIndex + 1).padStart(2, '0')}</span>
                    <h3 className="mt-3 font-display text-lg font-medium text-paper">{loc(step.title)}</h3>
                    <p className="mt-2 font-body text-[0.8rem] leading-relaxed text-muted">{loc(step.text)}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="shell py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-mist">{t('label.deliverables')}</p>
            <h2 className="display-3 mt-5 max-w-[12ch]">{loc({ en: 'What leaves the studio.', fa: 'آنچه از استودیو بیرون می‌آید.' })}</h2>
          </div>
          <ul className="lg:col-span-7 lg:col-start-6">
            {service.deliverables.map((deliverable, deliverableIndex) => (
              <li key={deliverable.en} className="flex items-baseline justify-between gap-6 border-t border-line py-5 last:border-b">
                <span className="font-display text-lg font-medium text-paper sm:text-xl">{loc(deliverable)}</span>
                <span className="shrink-0 font-body text-[0.6rem] tabular-nums text-[#7f7f7f]">{String(deliverableIndex + 1).padStart(2, '0')}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-8 border border-line bg-ink-raised p-8 sm:flex-row sm:items-center sm:p-10">
          <p className="max-w-xl font-display text-[1.4rem] leading-snug text-paper">{loc({ en: 'Have a system in mind? Start with the constraint.', fa: 'سیستمی در ذهن دارید؟ با محدودیت شروع کنید.' })}</p>
          <Button to={p('/contact')} variant="primary">
            {t('action.startConversation')}
          </Button>
        </div>

        <div className="mt-16">
          <p className="eyebrow text-muted">{t('nav.services')}</p>
          <div className="mt-5 grid gap-x-8 sm:grid-cols-2">
            {others.map((item) => (
              <Link
                key={item.slug}
                to={p(`/services/${item.slug}`)}
                className="group flex items-center justify-between gap-4 border-t border-line py-5"
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-body text-[0.58rem] tabular-nums text-[#7f7f7f]">{item.index}</span>
                  <span className="font-display text-lg text-paper transition-colors group-hover:text-accent">{loc(item.title)}</span>
                </span>
                <ArrowUpRight size={15} className="shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
