import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown } from 'lucide-react'
import HeroCanvas from '../../../animations/HeroCanvas'
import Marquee from '../../../components/common/Marquee'
import { useLang } from '../../../i18n/LanguageContext'
import { hero } from '../../../data/home'
import { brand } from '../../../data/site'
import { prefersReducedMotion } from '../../../lib/utils'
import { gsap } from '../../../animations/gsap'

export default function Hero() {
  const { t, loc, p } = useLang()
  const root = useRef(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.from('[data-hero-line-inner]', { yPercent: 118, duration: 1.5, stagger: 0.1 }, 0.2)
        .from('[data-hero-eyebrow]', { opacity: 0, y: 12, duration: 0.8 }, 0.05)
        .from('[data-hero-fade]', { opacity: 0, y: 22, duration: 1, stagger: 0.09 }, 0.75)
        .from('[data-hero-rule]', { scaleX: 0, transformOrigin: 'left center', duration: 1.4, ease: 'power3.inOut' }, 0.5)

      gsap.to('[data-hero-bg]', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-[var(--header-h)]">
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div data-hero-bg className="absolute inset-0 scale-105">
          <img
            src="/images/hero-atmos.jpg"
            alt=""
            width="1568"
            height="672"
            fetchpriority="high"
            className="h-full w-full object-cover opacity-70"
            style={{ maskImage: 'linear-gradient(to bottom, black 25%, rgba(0,0,0,0.35) 70%, transparent 100%)' }}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/35 to-ink" />
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(70% 55% at 50% 62%, rgba(158,3,0,0.22), transparent 72%)' }}
        />
        <HeroCanvas className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 grid-guides opacity-[0.22]" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="shell relative flex flex-1 flex-col justify-end pb-10 pt-24 sm:pb-14">
        <div className="flex items-start justify-between gap-6">
          <p data-hero-eyebrow className="eyebrow max-w-[16rem] text-mist sm:max-w-none">
            {loc(hero.eyebrow)}
          </p>
          <div className="hidden items-center gap-3 text-[0.6rem] uppercase tracking-[0.16em] text-muted md:flex rtl:normal-case rtl:tracking-normal">
            <span className="block h-1.5 w-1.5 animate-pulse rounded-full bg-accent" aria-hidden="true" />
            {loc({ en: 'Tehran · Berlin · Dubai', fa: 'تهران · برلین · دبی' })}
            <span className="ms-1 text-[#7f7f7f]" aria-hidden="true">
              /
            </span>
            <span>2026</span>
          </div>
        </div>

        <h1
          className="mt-8 font-display font-medium text-paper sm:mt-10"
          aria-label={`${loc(hero.lines[0])} ${loc(hero.lines[1])}${hero.accent}`}
        >
          <span aria-hidden="true" className="block">
            {hero.lines.map((line, index) => (
              <span key={line.en} className="block overflow-hidden pb-[0.06em]">
                <span
                  data-hero-line-inner
                  className={`block will-change-transform ${index === 1 ? 'ps-[6vw]' : ''} ${
                    index === 0 ? 'display-1' : 'display-1 text-paper/95'
                  }`}
                  dir={loc(hero.lines[0]) === 'فراتر' ? 'rtl' : 'ltr'}
                >
                  {loc(line)}
                  {index === 1 ? <span className="text-accent">.</span> : null}
                </span>
              </span>
            ))}
          </span>
        </h1>

        <div data-hero-rule className="mt-10 h-px w-full bg-line sm:mt-14" aria-hidden="true" />

        <div className="mt-8 grid gap-10 sm:mt-10 lg:grid-cols-12 lg:gap-8">
          <div data-hero-fade className="lg:col-span-5">
            <p className="font-display text-[1.35rem] leading-snug tracking-[-0.015em] text-paper sm:text-[1.6rem]">
              {loc(hero.statement)}
            </p>
            <p className="mt-4 max-w-md font-body text-[0.9rem] leading-relaxed text-mist/85">{loc(hero.support)}</p>
          </div>

          <div data-hero-fade className="flex flex-wrap items-start gap-3 lg:col-span-4 lg:col-start-7">
            <Link
              to={p(hero.primaryCta.to)}
              className="group inline-flex items-center gap-3 bg-accent px-6 py-4 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors duration-500 hover:bg-paper hover:text-ink rtl:normal-case rtl:tracking-normal rtl:text-[0.82rem]"
            >
              {loc(hero.primaryCta.label)}
              <span className="inline-flex rtl:-scale-x-100" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="transition-transform duration-500 group-hover:translate-x-1">
                  <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
                </svg>
              </span>
            </Link>
            <Link
              to={p(hero.secondaryCta.to)}
              className="inline-flex items-center gap-3 border border-line px-6 py-4 text-[0.68rem] uppercase tracking-[0.14em] text-paper transition-colors duration-500 hover:border-paper rtl:normal-case rtl:tracking-normal rtl:text-[0.82rem]"
            >
              {loc(hero.secondaryCta.label)}
            </Link>
          </div>

          <div data-hero-fade className="hidden flex-col items-end justify-between gap-6 lg:col-span-2 lg:flex">
            <a
              href="#company"
              className="group flex flex-col items-center gap-3 text-[0.58rem] uppercase tracking-[0.18em] text-muted transition-colors hover:text-paper rtl:normal-case rtl:tracking-normal"
              aria-label={t('misc.scroll')}
            >
              <span className="[writing-mode:vertical-rl]">{t('misc.scroll')}</span>
              <ArrowDown size={13} className="animate-bounce" />
            </a>
          </div>
        </div>

        <div data-hero-fade className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
          {hero.meta.map((item) => (
            <p key={item.v.en} className="flex items-baseline gap-3 font-body text-[0.65rem] text-muted">
              <span className="uppercase tracking-[0.14em] text-[#828282] rtl:normal-case rtl:tracking-normal">{loc(item.k)}</span>
              <span className="text-mist">{loc(item.v)}</span>
            </p>
          ))}
          <p className="hidden font-body text-[0.6rem] uppercase tracking-[0.18em] text-[#7f7f7f] md:block" dir="ltr">
            {brand.name} · 35.6892° N / 51.3890° E
          </p>
        </div>
      </div>

      <div className="relative border-y border-line/80 bg-ink/40 py-3.5 backdrop-blur-sm">
        <Marquee
          items={hero.marquee.map((item) => (
            <span key={item.en} className="text-[0.62rem] uppercase tracking-[0.2em] rtl:normal-case rtl:tracking-normal rtl:text-[0.72rem]">
              {loc(item)}
            </span>
          ))}
        />
      </div>
    </section>
  )
}
