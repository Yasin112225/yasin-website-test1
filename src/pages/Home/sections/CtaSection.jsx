import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Magnetic from '../../../animations/Magnetic'
import Parallax from '../../../animations/Parallax'
import Reveal from '../../../animations/Reveal'
import { useLang } from '../../../i18n/LanguageContext'
import { ctaSection } from '../../../data/home'
import { brand } from '../../../data/site'

export default function CtaSection() {
  const { loc, p } = useLang()

  return (
    <section className="relative overflow-hidden bg-ink">
      <div className="absolute inset-0" aria-hidden="true">
        <Parallax className="h-full w-full" intensity={8} scale={1.14}>
          <img
            src="/images/about-studio.jpg"
            alt=""
            width="1248"
            height="832"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover opacity-30"
          />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/75 to-ink" />
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(50% 60% at 50% 55%, rgba(158,3,0,0.22), transparent 70%)' }}
        />
      </div>

      <div className="shell relative py-28 md:py-36 lg:py-44">
        <p className="eyebrow text-accent">{loc(ctaSection.eyebrow)}</p>

        <Reveal y={30}>
          <h2 className="display-1 mt-7 max-w-[17ch] text-[clamp(2.5rem,6.4vw,6.2rem)] text-paper">
            {loc(ctaSection.heading)}
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 border-t border-paper/10 pt-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5" delay={0.08}>
            <p className="max-w-md font-body text-[0.95rem] leading-[1.85] text-mist/85">{loc(ctaSection.body)}</p>
          </Reveal>

          <Reveal className="flex flex-wrap items-start gap-4 lg:col-span-4 lg:col-start-7" delay={0.14}>
            <Magnetic>
              <Link
                to={p(ctaSection.primary.to)}
                className="group inline-flex items-center gap-3 bg-paper px-7 py-4 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink transition-colors duration-500 hover:bg-accent hover:text-paper rtl:normal-case rtl:tracking-normal rtl:text-[0.82rem]"
              >
                {loc(ctaSection.primary.label)}
                <ArrowUpRight size={15} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" />
              </Link>
            </Magnetic>
            <Link
              to={p(ctaSection.secondary.to)}
              className="inline-flex items-center gap-3 border border-line px-7 py-4 text-[0.68rem] uppercase tracking-[0.14em] text-paper transition-colors duration-500 hover:border-paper rtl:normal-case rtl:tracking-normal rtl:text-[0.82rem]"
            >
              {loc(ctaSection.secondary.label)}
            </Link>
          </Reveal>

          <Reveal className="lg:col-span-2 lg:col-start-11 lg:text-end" delay={0.2}>
            <a href={`mailto:${brand.email}`} className="group inline-block">
              <span className="block font-body text-[0.6rem] uppercase tracking-[0.16em] text-[#828282]">
                {loc({ en: 'Write to us', fa: 'برای ما بنویسید' })}
              </span>
              <span className="mt-2 block border-b border-paper/20 pb-1 font-body text-[0.82rem] text-paper transition-colors group-hover:border-accent group-hover:text-accent">
                {brand.email}
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
