import Reveal from '../../../animations/Reveal'
import Parallax from '../../../animations/Parallax'
import SectionHeader from '../../../components/common/SectionHeader'
import { useLang } from '../../../i18n/LanguageContext'
import { philosophy } from '../../../data/home'

/**
 * Sticky-image storytelling: the media column pins while the three principles
 * scroll past it. Uses position: sticky instead of scroll-jacking so native
 * scrolling, keyboard access and reduced motion all keep working.
 */
export default function Philosophy() {
  const { loc } = useLang()

  return (
    <section className="relative border-b border-line bg-ink-raised">
      <div className="shell py-24 md:py-32 lg:py-36">
        <SectionHeader eyebrow={loc(philosophy.eyebrow)} title={loc(philosophy.heading)} lede={loc(philosophy.lede)} />

        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-24">
              <Reveal y={30}>
                <div className="relative h-[54vh] min-h-[320px] w-full lg:h-[68vh]">
                  <Parallax className="h-full w-full" intensity={9} scale={1.16}>
                    <img
                      src="/images/philosophy.jpg"
                      alt={loc({ en: 'Layered black glass planes crossed by a thin red beam', fa: 'صفحات شیشه‌ای سیاه لایه‌لایه با پرتوی باریک قرمز' })}
                      width="1184"
                      height="880"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </Parallax>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/10" />

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
                    <p className="max-w-[16rem] font-body text-[0.7rem] leading-relaxed text-mist/80">
                      {loc({ en: 'Material study 04 — glass, light, restraint.', fa: 'مطالعه متریال ۰۴ — شیشه، نور، خویشتن‌داری.' })}
                    </p>
                    <span className="font-body text-[0.6rem] uppercase tracking-[0.16em] text-muted" dir="ltr">
                      YASIN / STUDIO
                    </span>
                  </div>

                  <span className="pointer-events-none absolute start-5 top-5 h-8 w-8 border-s border-t border-paper/25" aria-hidden="true" />
                  <span className="pointer-events-none absolute bottom-5 end-5 h-8 w-8 border-b border-e border-paper/25" aria-hidden="true" />
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <div className="border-t border-line">
              {philosophy.steps.map((step, index) => (
                <Reveal key={step.n} delay={index * 0.04} y={30}>
                  <article className="group border-b border-line py-9 lg:py-14">
                    <div className="flex items-baseline justify-between gap-6">
                      <span className="font-body text-[0.66rem] tabular-nums text-accent">{step.n}</span>
                      <span className="font-body text-[0.6rem] uppercase tracking-[0.13em] text-[#828282] rtl:normal-case rtl:tracking-normal">
                        {loc(step.meta)}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-[1.7rem] font-medium leading-tight tracking-[-0.03em] text-paper sm:text-[2.1rem]">
                      {loc(step.title)}
                    </h3>
                    <p className="mt-4 max-w-xl font-body text-[0.92rem] leading-[1.85] text-muted">{loc(step.text)}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
