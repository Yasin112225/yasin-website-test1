import PageHeader from '../../components/common/PageHeader'
import Button from '../../components/common/Button'
import Reveal from '../../animations/Reveal'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { teamPage } from '../../data/company'

export default function Team() {
  const { t, p, loc, isFa } = useLang()
  useDocumentMeta({ title: isFa ? 'تیم — یاسین' : 'Team — YASIN', description: loc(teamPage.lede) })

  return (
    <>
      <PageHeader
        eyebrow={loc(teamPage.eyebrow)}
        title={loc(teamPage.title)}
        lede={loc(teamPage.lede)}
        breadcrumbs={[{ label: t('nav.home'), to: p('/') }, { label: t('nav.about'), to: p('/about') }, { label: t('nav.team') }]}
        index={isFa ? 'تیم' : 'TEAM'}
      />

      <section className="shell py-16 lg:py-24">
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {teamPage.practices.map((practice, index) => (
            <Reveal key={practice.id} delay={(index % 3) * 0.05} y={22}>
              <article className="group h-full border-t border-line pt-6 transition-colors duration-500 hover:border-accent/70">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-body text-[0.6rem] tabular-nums text-accent">{String(index + 1).padStart(2, '0')}</span>
                  <span className="text-end font-body text-[0.58rem] uppercase tracking-[0.1em] text-[#7f7f7f] rtl:normal-case rtl:tracking-normal">
                    {loc({ en: 'Practice', fa: 'تخصص' })}
                  </span>
                </div>
                <h2 className="mt-6 font-display text-[1.4rem] font-medium leading-tight text-paper">{loc(practice.name)}</h2>
                <p className="mt-2 font-body text-[0.68rem] uppercase tracking-[0.1em] text-muted rtl:normal-case rtl:tracking-normal">
                  {loc(practice.focus)}
                </p>
                <p className="mt-4 font-body text-[0.86rem] leading-[1.8] text-muted">{loc(practice.text)}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-14 max-w-xl border-s border-accent/50 ps-5 font-body text-[0.72rem] leading-relaxed text-[#858585]">
          {loc(teamPage.note)}
        </p>

        <div className="mt-16 flex flex-col items-start justify-between gap-7 border border-line bg-ink-raised p-8 sm:flex-row sm:items-center sm:p-10">
          <p className="max-w-lg font-display text-[1.35rem] leading-snug text-paper">
            {loc({ en: 'We hire for judgement, not for a stack.', fa: 'ما برای قضاوت استخدام می‌کنیم، نه برای فهرست فناوری.' })}
          </p>
          <Button to={p('/careers')} variant="primary">
            {t('nav.careers')}
          </Button>
        </div>
      </section>
    </>
  )
}
