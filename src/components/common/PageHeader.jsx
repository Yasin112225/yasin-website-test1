import Breadcrumbs from './Breadcrumbs'
import Reveal from '../../animations/Reveal'

/**
 * Interior page masthead. Kept architectural rather than decorative: a ghosted
 * index number, hairline grid and an oversized title.
 */
export default function PageHeader({ eyebrow, title, lede, breadcrumbs, meta, children, index = 'YASIN' }) {
  return (
    <header className="relative overflow-hidden border-b border-line pt-32 sm:pt-40 lg:pt-44">
      <div className="pointer-events-none absolute inset-0 grid-guides opacity-[0.28]" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[38rem]"
        style={{ background: 'radial-gradient(80% 60% at 50% 0%, rgba(158,3,0,0.16), transparent 70%)' }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute end-6 top-24 hidden select-none font-display text-[clamp(7rem,10vw,12rem)] font-semibold leading-none tracking-tight text-[#131313] lg:block rtl:text-[clamp(5rem,8vw,9rem)] rtl:tracking-normal">
        {index}
      </div>

      <div className="shell relative">
        {breadcrumbs ? <Breadcrumbs items={breadcrumbs} className="mb-12" /> : null}

        <div className="grid gap-10 pb-14 lg:grid-cols-12 lg:gap-8 lg:pb-20">
          <div className="lg:col-span-8">
            {eyebrow ? (
              <Reveal y={14}>
                <p className="eyebrow text-accent">{eyebrow}</p>
              </Reveal>
            ) : null}
            <Reveal delay={0.05} y={34}>
              <h1 className="display-1 mt-5 max-w-[15ch] text-[clamp(2.6rem,6vw,6rem)] rtl:max-w-[18ch] rtl:text-[clamp(2.25rem,4.4vw,4.4rem)]">
                {title}
              </h1>
            </Reveal>
          </div>

          <div className="flex flex-col justify-end gap-8 lg:col-span-4">
            {lede ? (
              <Reveal delay={0.18} y={22}>
                <p className="lede max-w-md">{lede}</p>
              </Reveal>
            ) : null}
            {meta ? (
              <Reveal delay={0.24} y={18}>
                <dl className="flex flex-wrap gap-x-10 gap-y-5 border-t border-line pt-6">{meta}</dl>
              </Reveal>
            ) : null}
          </div>
        </div>

        {children}
      </div>
    </header>
  )
}

export function MetaItem({ label, value }) {
  return (
    <div>
      <dt className="eyebrow text-[0.625rem] text-muted">{label}</dt>
      <dd className="mt-2 text-sm text-paper">{value}</dd>
    </div>
  )
}
