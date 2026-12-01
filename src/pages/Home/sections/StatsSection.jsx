import Counter from '../../../animations/Counter'
import Reveal from '../../../animations/Reveal'
import Badge from '../../../components/common/Badge'
import { useLang } from '../../../i18n/LanguageContext'
import { statsSection } from '../../../data/home'
import { stats } from '../../../data/site'

export default function StatsSection() {
  const { loc } = useLang()

  return (
    <section className="relative overflow-hidden border-b border-line bg-[#0a0a0a]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(60% 80% at 80% 20%, rgba(158,3,0,0.14), transparent 65%)' }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 grid-guides opacity-[0.18]" aria-hidden="true" />

      <div className="shell relative py-20 md:py-28">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-4">
              <p className="eyebrow text-mist">{loc(statsSection.eyebrow)}</p>
              <Badge tone="outline">{loc({ en: 'Demo data', fa: 'داده نمایشی' })}</Badge>
            </div>
            <h2 className="display-2 mt-6 max-w-[20ch] text-paper">{loc(statsSection.heading)}</h2>
          </div>
          <p className="max-w-xs font-body text-[0.72rem] leading-relaxed text-[#828282]">{loc(statsSection.note)}</p>
        </div>

        <div className="mt-14 grid grid-cols-2 border-t border-line lg:mt-20 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal
              key={stat.label.en}
              delay={index * 0.07}
              y={18}
              className={`border-b border-line py-8 lg:border-b-0 lg:py-10 ${
                index !== stats.length - 1 ? 'lg:border-e lg:border-line' : ''
              } ${index % 2 === 0 ? 'pe-4 lg:pe-8' : 'ps-4 lg:ps-8'} lg:px-8`}
            >
              <p className="font-display text-[clamp(2.6rem,5vw,4.4rem)] font-medium leading-none tracking-[-0.05em] text-paper">
                <Counter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-4 max-w-[14ch] font-body text-[0.72rem] uppercase leading-relaxed tracking-[0.1em] text-muted rtl:normal-case rtl:tracking-normal">
                {loc(stat.label)}
              </p>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 font-body text-[0.62rem] uppercase tracking-[0.14em] text-[#7f7f7f] rtl:normal-case rtl:tracking-normal">
          {loc({
            en: 'Placeholder figures for layout demonstration — not audited company results.',
            fa: 'اعداد جایگزین برای نمایش چیدمان — نتایج حسابرسی‌شده شرکت نیست.',
          })}
        </p>
      </div>
    </section>
  )
}
