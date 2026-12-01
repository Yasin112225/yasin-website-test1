import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useLang } from '../../i18n/LanguageContext'

/** Editorial list row with a hover-revealed visual — deliberately not a card grid. */
export default function PlatformRow({ platform, index }) {
  const { t, p, loc } = useLang()

  return (
    <Link
      to={p(`/platforms/${platform.slug}`)}
      className="group relative grid grid-cols-12 items-center gap-x-4 border-t border-line py-7 transition-colors duration-500 last:border-b sm:py-9"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        style={{ background: 'linear-gradient(90deg, rgba(227,39,54,0.07), transparent 55%)' }}
      />

      <div className="relative z-10 col-span-2 md:col-span-1">
        <span className="font-body text-[0.66rem] tabular-nums text-muted transition-colors group-hover:text-accent">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="relative z-10 col-span-10 md:col-span-4">
        <h3 className="font-display text-[1.7rem] font-medium leading-none tracking-[-0.03em] text-paper transition-transform duration-500 ease-cinemax group-hover:translate-x-1.5 sm:text-[2.2rem] rtl:group-hover:-translate-x-1.5">
          {platform.name}
        </h3>
        <p className="mt-2 font-body text-[0.68rem] uppercase tracking-[0.12em] text-muted rtl:normal-case rtl:tracking-normal">
          {loc(platform.kicker)}
        </p>
      </div>

      <p className="relative z-10 col-span-12 mt-4 max-w-sm font-body text-[0.8rem] leading-relaxed text-[#7d7d7d] md:col-span-3 md:col-start-7 md:mt-0 lg:col-span-3 lg:col-start-7">
        {loc(platform.headline)}
      </p>

      <div className="relative z-10 col-span-8 mt-4 flex items-center gap-4 md:col-span-2 md:col-start-11 md:mt-0 md:justify-end">
        <span className="inline-flex items-center gap-2 font-body text-[0.62rem] uppercase tracking-[0.12em] text-mist rtl:normal-case rtl:tracking-normal">
          <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
          {loc(platform.status)}
        </span>
      </div>

      <div className="relative z-10 col-span-4 mt-4 flex justify-end md:col-span-1 md:mt-0">
        <span className="grid h-10 w-10 place-items-center rounded-full border border-line text-mist transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-paper">
          <ArrowUpRight size={15} strokeWidth={1.6} className="rtl:-scale-x-100" aria-hidden="true" />
        </span>
      </div>

      <img
        src={platform.image}
        alt=""
        loading="lazy"
        aria-hidden="true"
        className="pointer-events-none absolute end-[12%] top-1/2 z-20 hidden h-32 w-48 -translate-y-1/2 translate-x-4 rotate-[-3deg] object-cover opacity-0 shadow-2xl transition-all duration-700 ease-cinemax group-hover:translate-x-0 group-hover:opacity-100 xl:block"
      />
    </Link>
  )
}
