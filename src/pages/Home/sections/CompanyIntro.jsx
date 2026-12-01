import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Reveal from '../../../animations/Reveal'
import { useLang } from '../../../i18n/LanguageContext'
import { intro } from '../../../data/home'

export default function CompanyIntro() {
  const { t, loc, p } = useLang()

  return (
    <section id="company" className="relative border-b border-line">
      <div className="shell py-24 md:py-32 lg:py-40">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-3">
            <Reveal>
              <p className="eyebrow text-mist">{loc(intro.eyebrow)}</p>
            </Reveal>
            <div className="mt-10 hidden lg:block">
              <dl className="space-y-6">
                {intro.facts.map((fact, index) => (
                  <Reveal key={fact.k.en} delay={0.06 * index} y={14}>
                    <div className="border-t border-line pt-3">
                      <dt className="text-[0.6rem] uppercase tracking-[0.14em] text-[#858585] rtl:normal-case rtl:tracking-normal">{loc(fact.k)}</dt>
                      <dd className="mt-1.5 font-body text-[0.82rem] text-mist">{loc(fact.v)}</dd>
                    </div>
                  </Reveal>
                ))}
              </dl>
            </div>
          </div>

          <div className="lg:col-span-8 lg:col-start-5">
            <Reveal y={34}>
              <h2 className="display-2 max-w-[22ch] text-paper">{loc(intro.heading)}</h2>
            </Reveal>

            <div className="mt-12 grid gap-8 sm:grid-cols-2 sm:gap-12 lg:mt-16">
              {intro.body.map((paragraph, index) => (
                <Reveal key={index} delay={0.1 + index * 0.08} y={20}>
                  <p className="font-body text-[0.95rem] leading-[1.85] text-muted">
                    {loc(paragraph)}
                  </p>
                </Reveal>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-7 lg:mt-16">
              <Link to={p(intro.cta.to)} className="group inline-flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.14em] text-paper rtl:normal-case rtl:tracking-normal rtl:text-[0.85rem]">
                <span className="border-b border-paper/30 pb-1 transition-colors group-hover:border-accent">{loc(intro.cta.label)}</span>
                <ArrowUpRight size={15} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" />
              </Link>

              <div className="flex flex-wrap gap-x-7 gap-y-2 lg:hidden">
                {intro.facts.slice(0, 2).map((fact) => (
                  <p key={fact.k.en} className="font-body text-[0.7rem] text-muted">
                    <span className="text-[#858585]">{loc(fact.k)}: </span>
                    {loc(fact.v)}
                  </p>
                ))}
              </div>
              <p className="hidden font-body text-[0.6rem] uppercase tracking-[0.16em] text-[#7f7f7f] sm:block" aria-hidden="true">
                {t('footer.built')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
