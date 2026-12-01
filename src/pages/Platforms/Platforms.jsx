import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Reveal from '../../animations/Reveal'
import Button from '../../components/common/Button'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { platforms } from '../../data/platforms'

export default function Platforms() {
  const { t, p, loc, isFa } = useLang()
  useDocumentMeta({
    title: isFa ? 'پلتفرم‌ها — یاسین' : 'Platforms — YASIN',
    description: isFa
      ? 'اطلس، لجر، اوربیت و سیگنال: چهار پلتفرم دیجیتال یاسین برای داده، پول، شبکه‌های عمومی و دستگاه‌های متصل.'
      : 'Atlas, Ledger, Orbit and Signal — four digital platforms for data, money, public networks and connected devices.',
  })

  return (
    <>
      <PageHeader
        eyebrow={isFa ? 'زیست‌بوم دیجیتال' : 'Digital ecosystem'}
        title={isFa ? 'چهار سیستم. یک منطق عملیاتی.' : 'Four systems. One operating logic.'}
        lede={
          isFa
            ? 'پلتفرم‌های ما محصولاتی مستقل‌اند: داده، پول، شبکه‌های عمومی و دستگاه‌های متصل. آن‌ها استانداردهای معماری را به اشتراک می‌گذارند، نه قابلیت‌ها را.'
            : 'Our platforms are products in their own right: data, money, public networks and connected devices. They share architecture standards, not features.'
        }
        breadcrumbs={[{ label: t('nav.home'), to: p('/') }, { label: t('nav.platforms') }]}
        index={isFa ? 'پلتفرم‌ها' : 'PLATFORM'}
      />

      <section className="shell py-16 lg:py-24">
        <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2">
          {platforms.map((platform, index) => (
            <Reveal key={platform.slug} delay={index * 0.05} y={28} className={index % 2 === 1 ? 'sm:mt-20' : ''}>
              <article className="group">
                <Link to={p(`/platforms/${platform.slug}`)} className="block overflow-hidden bg-ink-surface">
                  <div className="relative aspect-[16/11] overflow-hidden">
                    <img
                      src={platform.image}
                      alt=""
                      width="1200"
                      height="820"
                      loading={index > 1 ? 'lazy' : 'eager'}
                      decoding="async"
                      className="h-full w-full object-cover opacity-80 grayscale-[0.3] transition-[transform,filter,opacity] duration-[1.2s] ease-cinemax group-hover:scale-[1.04] group-hover:opacity-100 group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent opacity-80" />

                    <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
                      <span className="font-body text-[0.62rem] tabular-nums text-paper/60">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="flex items-center gap-2 font-body text-[0.58rem] uppercase tracking-[0.12em] text-paper/70 rtl:normal-case rtl:tracking-normal">
                        <span className="h-1 w-1 rounded-full bg-accent" />
                        {loc(platform.status)}
                      </span>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                      <div>
                        <p className="font-body text-[0.62rem] uppercase tracking-[0.14em] text-mist/70 rtl:normal-case rtl:tracking-normal">
                          {loc(platform.kicker)}
                        </p>
                        <h2 className="mt-1 font-display text-[2.4rem] font-medium leading-none tracking-[-0.04em] text-paper sm:text-[3rem]">
                          {platform.name}
                        </h2>
                      </div>
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-paper/25 text-paper transition-all duration-500 group-hover:border-accent group-hover:bg-accent">
                        <ArrowUpRight size={16} className="rtl:-scale-x-100" />
                      </span>
                    </div>
                  </div>
                </Link>

                <div className="mt-5">
                  <h3 className="font-display text-xl font-medium leading-tight text-paper sm:text-2xl">
                    <Link to={p(`/platforms/${platform.slug}`)} className="transition-colors hover:text-accent">
                      {loc(platform.headline)}
                    </Link>
                  </h3>
                  <p className="mt-3 max-w-md font-body text-[0.85rem] leading-relaxed text-muted">{loc(platform.intro)}</p>
                  <Link
                    to={p(`/platforms/${platform.slug}`)}
                    className="link-arrow mt-5 inline-flex text-[0.62rem] text-paper"
                  >
                    {t('action.visitPlatform')}
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-24 flex flex-col justify-between gap-8 border-t border-line pt-10 lg:flex-row lg:items-center">
          <p className="max-w-lg font-body text-sm leading-relaxed text-muted">
            {loc({
              en: 'Each platform has its own availability, documentation and commercial terms. Talk to the team if you need a technical walkthrough rather than a marketing one.',
              fa: 'هر پلتفرم دسترس‌پذیری، مستندات و شرایط تجاری خود را دارد. اگر به معرفی فنی نیاز دارید و نه معرفی تبلیغاتی، با تیم گفت‌وگو کنید.',
            })}
          </p>
          <Button to={p('/contact')} variant="outline">
            {t('action.contactSales')}
          </Button>
        </div>
      </section>
    </>
  )
}
