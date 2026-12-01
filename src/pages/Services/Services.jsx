import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Reveal from '../../animations/Reveal'
import Button from '../../components/common/Button'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { services } from '../../data/services'

export default function Services() {
  const { t, p, loc, isFa } = useLang()
  useDocumentMeta({
    title: isFa ? 'خدمات — یاسین' : 'Services — YASIN',
    description: isFa
      ? 'طراحی محصول، مهندسی نرم‌افزار، سیستم‌های مالی، زیرساخت وب۳ و پلتفرم‌های داده.'
      : 'Product design, software engineering, financial systems, Web3 infrastructure and applied data platforms.',
  })

  return (
    <>
      <PageHeader
        eyebrow={isFa ? 'خدمات' : 'Services'}
        title={isFa ? 'سیستم‌هایی می‌سازیم که سال‌ها می‌مانند.' : 'We build systems that stay.'}
        lede={
          isFa
            ? 'هر سال با تعداد محدودی سازمان کار می‌کنیم. دامنه همکاری حول سیستمی تعریف می‌شود که ارزش مالکیت داشته باشد — نه حول تعداد صفحه‌ها.'
            : 'We work with a small number of organisations each year. Engagements are scoped around a system worth owning, not a number of screens.'
        }
        breadcrumbs={[{ label: t('nav.home'), to: p('/') }, { label: t('nav.services') }]}
        index={isFa ? 'خدمات' : 'SERVICES'}
        meta={
          isFa ? (
            <>
              <div>
                <dt className="eyebrow text-[0.625rem]">تخصص</dt>
                <dd className="mt-2 font-body text-sm text-paper">۰۵ حوزه</dd>
              </div>
              <div>
                <dt className="eyebrow text-[0.625rem]">شروع همکاری</dt>
                <dd className="mt-2 font-body text-sm text-paper">پس از مرحله کشف</dd>
              </div>
            </>
          ) : (
            <>
              <div>
                <dt className="eyebrow text-[0.625rem]">Disciplines</dt>
                <dd className="mt-2 font-body text-sm text-paper">Five practices</dd>
              </div>
              <div>
                <dt className="eyebrow text-[0.625rem]">Engagement</dt>
                <dd className="mt-2 font-body text-sm text-paper">After a discovery sprint</dd>
              </div>
            </>
          )
        }
      />

      <div className="shell py-14 lg:py-20">
        <div className="space-y-16 lg:space-y-24">
          {services.map((service, index) => (
            <Reveal key={service.slug} y={26} amount={0.15}>
              <article className="group grid gap-8 border-t border-line pt-10 lg:grid-cols-12 lg:gap-10">
                <div className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:col-start-8' : 'lg:col-start-1'}`}>
                  <Link
                    to={p(`/services/${service.slug}`)}
                    className="block overflow-hidden bg-ink-surface"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <div className="aspect-[16/11] overflow-hidden">
                      <img
                        src={service.image}
                        alt=""
                        width="1200"
                        height="820"
                        loading={index > 1 ? 'lazy' : 'eager'}
                        decoding="async"
                        className="h-full w-full object-cover opacity-85 grayscale-[0.35] transition-[transform,filter] duration-[1.2s] ease-cinemax group-hover:scale-[1.035] group-hover:opacity-100 group-hover:grayscale-0"
                      />
                    </div>
                  </Link>
                </div>

                <div
                  className={`flex flex-col justify-center lg:col-span-6 ${
                    index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : 'lg:col-start-7'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="font-body text-[0.65rem] tabular-nums text-accent">{service.index}</span>
                    <span className="h-px w-10 bg-line" />
                    <span className="font-body text-[0.6rem] uppercase tracking-[0.12em] text-[#858585] rtl:normal-case rtl:tracking-normal">
                      {loc({ en: 'Practice', fa: 'تخصص' })}
                    </span>
                  </div>

                  <h2 className="mt-5 font-display text-[clamp(1.7rem,3vw,2.6rem)] font-medium leading-[1.05] tracking-[-0.03em]">
                    <Link to={p(`/services/${service.slug}`)} className="text-paper transition-colors hover:text-accent">
                      {loc(service.title)}
                    </Link>
                  </h2>

                  <p className="mt-4 max-w-lg font-body text-[0.92rem] leading-[1.8] text-muted">{loc(service.short)}</p>

                  <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                    {service.capabilities.slice(0, 3).map((capability) => (
                      <li key={capability.en} className="font-body text-[0.68rem] text-[#7d7d7d]">
                        {loc(capability)}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={p(`/services/${service.slug}`)}
                    className="group/link mt-7 inline-flex items-center gap-2 text-[0.66rem] uppercase tracking-[0.14em] text-paper rtl:normal-case rtl:tracking-normal rtl:text-[0.8rem]"
                  >
                    {t('action.learnMore')}
                    <ArrowUpRight size={14} className="transition-transform duration-500 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 rtl:-scale-x-100" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-8 border border-line bg-ink-raised p-8 sm:flex-row sm:items-center sm:p-12">
          <div>
            <p className="eyebrow text-accent">{loc({ en: 'Next step', fa: 'گام بعدی' })}</p>
            <p className="mt-4 max-w-xl font-display text-[1.4rem] leading-snug text-paper sm:text-[1.7rem]">
              {loc({
                en: 'Tell us what keeps not working. We will tell you whether we are the right studio for it.',
                fa: 'بگویید چه چیزی پیوسته درست کار نمی‌کند. می‌گوییم آیا استودیوی مناسبی برای آن هستیم یا نه.',
              })}
            </p>
          </div>
          <Button to={p('/contact')} variant="primary" magnetic>
            {t('action.requestProposal')}
          </Button>
        </div>
      </div>
    </>
  )
}
