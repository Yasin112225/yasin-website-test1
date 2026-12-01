import { ArrowUpRight, Check } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Reveal from '../../animations/Reveal'
import Button from '../../components/common/Button'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { careersPage } from '../../data/company'
import { formatDate } from '../../lib/utils'

export default function Careers() {
  const { t, p, loc, lang, isFa } = useLang()
  useDocumentMeta({ title: isFa ? 'فرصت‌های شغلی — یاسین' : 'Careers — YASIN', description: loc(careersPage.lede) })

  return (
    <>
      <PageHeader
        eyebrow={loc(careersPage.eyebrow)}
        title={loc(careersPage.title)}
        lede={loc(careersPage.lede)}
        breadcrumbs={[{ label: t('nav.home'), to: p('/') }, { label: t('nav.about'), to: p('/about') }, { label: t('nav.careers') }]}
        index={isFa ? 'فرصت‌ها' : 'CAREERS'}
        meta={
          <>
            <div>
              <dt className="eyebrow text-[0.625rem]">{loc({ en: 'Open roles', fa: 'موقعیت باز' })}</dt>
              <dd className="mt-2 font-display text-2xl tabular-nums text-paper">
                {new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US', { minimumIntegerDigits: 2 }).format(careersPage.roles.length)}
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-[0.625rem]">{loc({ en: 'Working', fa: 'شیوه کار' })}</dt>
              <dd className="mt-2 font-body text-sm text-paper">{loc({ en: 'Remote-first', fa: 'دورکاری‌محور' })}</dd>
            </div>
          </>
        }
      />

      <section className="shell py-16 lg:py-20">
        <div className="relative overflow-hidden">
          <img
            src={careersPage.image}
            alt=""
            width="1248"
            height="832"
            loading="lazy"
            className="h-[38vh] min-h-[240px] w-full object-cover opacity-85 grayscale-[0.3] sm:h-[50vh]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
        </div>
      </section>

      <section className="shell pb-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="eyebrow text-mist">{loc({ en: 'Working here', fa: 'کار در یاسین' })}</p>
          </div>
          <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:col-span-8 lg:col-start-5">
            {careersPage.culture.map((item, index) => (
              <Reveal key={item.title.en} delay={index * 0.04} y={18}>
                <div className="border-t border-line pt-5">
                  <h2 className="font-display text-lg font-medium text-paper">{loc(item.title)}</h2>
                  <p className="mt-2.5 font-body text-[0.86rem] leading-[1.8] text-muted">{loc(item.text)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-6 border-y border-line py-7 sm:grid-cols-2 lg:grid-cols-4">
          {careersPage.benefits.map((benefit) => (
            <p key={benefit.en} className="flex items-start gap-2.5 font-body text-[0.8rem] text-mist">
              <Check size={13} className="mt-1 shrink-0 text-accent" />
              {loc(benefit)}
            </p>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-ink-raised">
        <div className="shell py-16 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="display-3">{loc({ en: 'Open positions', fa: 'موقعیت‌های باز' })}</h2>
            <p className="max-w-sm font-body text-[0.7rem] leading-relaxed text-[#828282]">{loc(careersPage.rolesNote)}</p>
          </div>

          <div className="mt-10 border-t border-line">
            {careersPage.roles.map((role) => (
              <div key={role.id} className="group grid gap-4 border-b border-line py-7 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5">
                  <h3 className="font-display text-[1.2rem] font-medium text-paper sm:text-[1.35rem]">{loc(role.title)}</h3>
                  <p className="mt-1.5 font-body text-[0.72rem] text-accent">{loc(role.team)}</p>
                </div>
                <div className="flex flex-wrap gap-x-8 gap-y-2 font-body text-[0.74rem] text-muted lg:col-span-4">
                  <span>{loc(role.location)}</span>
                  <span className="hidden h-3 w-px self-center bg-line sm:block" aria-hidden="true" />
                  <span>{loc(role.type)}</span>
                </div>
                <div className="font-body text-[0.66rem] text-[#828282] lg:col-span-2">
                  {formatDate(role.posted, lang)}
                </div>
                <div className="lg:col-span-1 lg:text-end">
                  <a
                    href={`mailto:hello@yasin.example?subject=${encodeURIComponent(`${role.title.en} — application`)}`}
                    className="inline-flex items-center gap-2 font-body text-[0.68rem] text-paper transition-colors hover:text-accent"
                    aria-label={`${t('action.inquire')} — ${loc(role.title)}`}
                  >
                    {t('action.inquire')}
                    <ArrowUpRight size={13} className="rtl:-scale-x-100" />
                  </a>
                </div>
                <p className="max-w-2xl font-body text-[0.8rem] leading-relaxed text-[#828282] lg:col-span-11">{loc(role.summary)}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <p className="max-w-lg font-body text-sm leading-relaxed text-mist">{loc(careersPage.cultureCta)}</p>
            <Button href="mailto:hello@yasin.example" variant="outline">
              hello@yasin.example
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
