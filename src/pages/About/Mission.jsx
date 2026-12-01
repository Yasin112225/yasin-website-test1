import PageHeader from '../../components/common/PageHeader'
import Button from '../../components/common/Button'
import Reveal from '../../animations/Reveal'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { missionPage } from '../../data/company'

export default function Mission() {
  const { t, p, loc, isFa } = useLang()
  useDocumentMeta({ title: isFa ? 'مأموریت — یاسین' : 'Mission — YASIN', description: loc(missionPage.lede) })

  return (
    <>
      <PageHeader
        eyebrow={loc(missionPage.eyebrow)}
        title={loc(missionPage.title)}
        lede={loc(missionPage.lede)}
        breadcrumbs={[{ label: t('nav.home'), to: p('/') }, { label: t('nav.about'), to: p('/about') }, { label: t('nav.mission') }]}
        index={isFa ? 'مأموریت' : 'MISSION'}
      />

      <section className="shell py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <Reveal y={24}>
              <div className="relative overflow-hidden">
                <img
                  src={missionPage.image}
                  alt=""
                  width="1392"
                  height="752"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="eyebrow text-mist">{loc({ en: 'Operating commitments', fa: 'تعهدات عملیاتی' })}</p>
            <div className="mt-7 border-t border-line">
              {missionPage.commitments.map((commitment, index) => (
                <Reveal key={commitment.title.en} delay={index * 0.04} y={16}>
                  <div className="border-b border-line py-5">
                    <div className="flex items-baseline justify-between gap-4">
                      <h2 className="font-display text-lg font-medium text-paper">{loc(commitment.title)}</h2>
                      <span className="font-body text-[0.58rem] tabular-nums text-[#7f7f7f]">{String(index + 1).padStart(2, '0')}</span>
                    </div>
                    <p className="mt-2 font-body text-[0.84rem] leading-relaxed text-muted">{loc(commitment.text)}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Button to={p('/services')} variant="outline" className="mt-8">
              {t('nav.services')}
            </Button>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell py-16 text-center lg:py-24">
          <Reveal>
            <p className="mx-auto max-w-3xl font-display text-[clamp(1.5rem,3vw,2.5rem)] font-medium leading-[1.35] tracking-[-0.02em] text-paper">
              {loc({
                en: 'We measure our work by what still runs two years later — and by whether the team that owns it can explain why.',
                fa: 'کارمان را با آنچه دو سال بعد هنوز اجرا می‌شود می‌سنجیم — و با اینکه تیم مالک آن بتواند توضیح دهد چرا.',
              })}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button to={p('/contact')} variant="primary">
                {t('action.startConversation')}
              </Button>
              <Button to={p('/team')} variant="ghost">
                {t('nav.team')}
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
