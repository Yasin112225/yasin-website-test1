import PageHeader from '../../components/common/PageHeader'
import ContactForm from '../../components/forms/ContactForm'
import Reveal from '../../animations/Reveal'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { cooperationPage } from '../../data/company'

export default function Cooperation() {
  const { t, p, loc, isFa } = useLang()
  useDocumentMeta({ title: isFa ? 'همکاری تجاری — یاسین' : 'Business Cooperation — YASIN', description: loc(cooperationPage.lede) })

  return (
    <>
      <PageHeader
        eyebrow={loc(cooperationPage.eyebrow)}
        title={loc(cooperationPage.title)}
        lede={loc(cooperationPage.lede)}
        breadcrumbs={[{ label: t('nav.home'), to: p('/') }, { label: t('nav.cooperation') }]}
        index={isFa ? 'همکاری' : 'PARTNER'}
      />

      <section className="shell py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="eyebrow text-mist">{t('label.engagement')}</p>
          </div>
          <div className="lg:col-span-8 lg:col-start-5">
            <div className="border-t border-line">
              {cooperationPage.models.map((model, index) => (
                <Reveal key={model.n} delay={index * 0.04} y={18}>
                  <div className="grid gap-4 border-b border-line py-7 sm:grid-cols-[3rem_1fr_auto] sm:items-baseline sm:gap-6">
                    <span className="font-body text-[0.62rem] tabular-nums text-accent">{model.n}</span>
                    <div>
                      <h2 className="font-display text-xl font-medium text-paper sm:text-2xl">{loc(model.title)}</h2>
                      <p className="mt-2 max-w-xl font-body text-[0.86rem] leading-[1.8] text-muted">{loc(model.text)}</p>
                    </div>
                    <p className="font-body text-[0.62rem] uppercase tracking-[0.1em] text-[#858585] rtl:normal-case rtl:tracking-normal sm:text-end">
                      {loc(model.meta)}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-ink-raised">
        <div className="shell py-16 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <h2 className="display-3">{loc({ en: 'From first note to first release', fa: 'از نخستین یادداشت تا نخستین انتشار' })}</h2>
            <p className="font-body text-[0.6rem] uppercase tracking-[0.12em] text-[#7f7f7f]">PROCESS</p>
          </div>
          <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {cooperationPage.steps.map((step, index) => (
              <Reveal key={step.n} delay={index * 0.05} y={18}>
                <div className="border-t border-line pt-5">
                  <span className="font-body text-[0.6rem] tabular-nums text-accent">{step.n}</span>
                  <h3 className="mt-3 font-display text-lg font-medium text-paper">{loc(step.title)}</h3>
                  <p className="mt-2 font-body text-[0.82rem] leading-relaxed text-muted">{loc(step.text)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-16 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="eyebrow text-accent">{loc({ en: 'Inquiry', fa: 'درخواست' })}</p>
            <h2 className="display-2 mt-5 text-[clamp(2rem,4vw,3.4rem)]">{loc({ en: 'Tell us about the system.', fa: 'از سیستم بگویید.' })}</h2>
            <p className="mt-5 max-w-md font-body text-[0.92rem] leading-[1.85] text-muted">
              {loc({
                en: 'Which platform or service is relevant, who the system is for, and the constraint that worries you most. A few sentences are enough to start.',
                fa: 'کدام پلتفرم یا خدمت مرتبط است، سیستم برای چه کسی است و کدام محدودیت بیشتر نگران‌تان می‌کند. چند جمله برای شروع کافی است.',
              })}
            </p>
            <p className="mt-7 border-s border-accent/50 ps-4 font-body text-[0.7rem] leading-relaxed text-[#858585]">
              {loc(cooperationPage.note)}
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <ContactForm defaultInquiry="partnership" compact />
          </div>
        </div>
      </section>
    </>
  )
}
