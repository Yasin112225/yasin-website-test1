import PageHeader from '../../components/common/PageHeader'
import Button from '../../components/common/Button'
import Reveal from '../../animations/Reveal'
import Parallax from '../../animations/Parallax'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { visionPage } from '../../data/company'

export default function Vision() {
  const { t, p, loc, isFa } = useLang()
  useDocumentMeta({ title: isFa ? 'چشم‌انداز — یاسین' : 'Vision — YASIN', description: loc(visionPage.lede) })

  return (
    <>
      <PageHeader
        eyebrow={loc(visionPage.eyebrow)}
        title={loc(visionPage.title)}
        lede={loc(visionPage.lede)}
        breadcrumbs={[{ label: t('nav.home'), to: p('/') }, { label: t('nav.about'), to: p('/about') }, { label: t('nav.vision') }]}
        index={isFa ? 'چشم‌انداز' : 'VISION'}
      />

      <section className="shell py-14 lg:py-20">
        <Reveal y={24}>
          <div className="relative h-[40vh] min-h-[260px] overflow-hidden sm:h-[58vh]">
            <Parallax className="h-full w-full" intensity={8} scale={1.14}>
              <img src={visionPage.image} alt="" width="1184" height="880" className="h-full w-full object-cover" />
            </Parallax>
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
            <p className="absolute inset-x-0 bottom-0 max-w-xl p-6 font-body text-sm leading-relaxed text-mist sm:p-9">
              {loc({
                en: 'Legibility is not a dashboard. It is the property of a system whose behaviour can be explained after the fact.',
                fa: 'قابل فهم بودن یک داشبورد نیست؛ ویژگی سیستمی است که رفتارش پس از واقعه قابل توضیح باشد.',
              })}
            </p>
          </div>
        </Reveal>
      </section>

      <section className="shell pb-20 lg:pb-28">
        <div className="grid gap-12 border-t border-line pt-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="eyebrow text-mist">{loc({ en: 'Four commitments', fa: 'چهار تعهد' })}</p>
          </div>
          <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:col-span-8 lg:col-start-5">
            {visionPage.pillars.map((pillar, index) => (
              <Reveal key={pillar.n} delay={index * 0.05} y={20}>
                <div className="border-t border-line pt-5">
                  <span className="font-display text-sm text-accent">{pillar.n}</span>
                  <h2 className="mt-3 font-display text-xl font-medium text-paper">{loc(pillar.title)}</h2>
                  <p className="mt-3 font-body text-[0.88rem] leading-[1.8] text-muted">{loc(pillar.text)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-7 border border-line bg-ink-raised p-8 sm:flex-row sm:items-center sm:p-10">
          <p className="max-w-lg font-display text-[1.4rem] leading-snug text-paper">
            {loc({ en: 'The mission is how the vision becomes a system.', fa: 'مأموریت، راه تبدیل چشم‌انداز به سیستم است.' })}
          </p>
          <Button to={p('/mission')} variant="outline">
            {t('nav.mission')}
          </Button>
        </div>
      </section>
    </>
  )
}
