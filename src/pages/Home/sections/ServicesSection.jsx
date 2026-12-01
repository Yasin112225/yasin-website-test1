import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Reveal from '../../../animations/Reveal'
import Button from '../../../components/common/Button'
import { useLang } from '../../../i18n/LanguageContext'
import { servicesSection } from '../../../data/home'
import { services } from '../../../data/services'

export default function ServicesSection() {
  const { loc, p } = useLang()

  return (
    <section className="relative border-b border-line bg-ink-raised">
      <div className="shell py-24 md:py-32 lg:py-36">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-mist">{loc(servicesSection.eyebrow)}</p>
              <Reveal y={26}>
                <h2 className="display-2 mt-6 max-w-[12ch] text-paper">{loc(servicesSection.heading)}</h2>
              </Reveal>
              <Reveal delay={0.1} y={20}>
                <p className="lede mt-6 max-w-sm">{loc(servicesSection.lede)}</p>
              </Reveal>
              <Reveal delay={0.16}>
                <Button to={p(servicesSection.cta.to)} variant="outline" className="mt-9">
                  {loc(servicesSection.cta.label)}
                </Button>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-8 lg:col-start-5">
            <div className="border-t border-line">
              {services.map((service, index) => (
                <Reveal key={service.slug} delay={index * 0.03} y={16}>
                  <Link
                    to={p(`/services/${service.slug}`)}
                    className="group relative flex items-start gap-5 border-b border-line py-7 transition-colors duration-500 sm:gap-8 sm:py-9"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 start-0 h-px w-0 bg-accent transition-[width] duration-700 ease-cinemax group-hover:w-full"
                    />
                    <span className="mt-2 font-body text-[0.62rem] tabular-nums text-[#858585] transition-colors group-hover:text-accent">
                      {service.index}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-baseline justify-between gap-3">
                        <span className="font-display text-[1.45rem] font-medium leading-tight tracking-[-0.025em] text-paper transition-transform duration-500 ease-cinemax group-hover:translate-x-1 sm:text-[1.85rem] rtl:group-hover:-translate-x-1">
                          {loc(service.title)}
                        </span>
                        <ArrowUpRight
                          size={16}
                          strokeWidth={1.4}
                          aria-hidden="true"
                          className="mt-1 shrink-0 text-muted transition-all duration-500 group-hover:-translate-y-0.5 group-hover:text-paper rtl:-scale-x-100"
                        />
                      </span>
                      <span className="mt-2.5 block max-w-xl font-body text-[0.85rem] leading-relaxed text-muted">
                        {loc(service.short)}
                      </span>
                      <span className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-body text-[0.6rem] uppercase tracking-[0.1em] text-[#828282] rtl:normal-case rtl:tracking-normal">
                        {service.stack.slice(0, 3).map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </span>
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
