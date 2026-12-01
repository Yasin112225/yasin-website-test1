import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useLang } from '../../i18n/LanguageContext'
import { brand, nav, offices, socials, footerNote } from '../../data/site'
import { localePath } from '../../lib/utils'
import Logo from '../common/Logo'
import NewsletterForm from '../forms/NewsletterForm'

const legalLinks = [
  { key: 'nav.privacy', to: '/privacy', fallback: { en: 'Privacy Policy', fa: 'حریم خصوصی' } },
  { key: 'nav.terms', to: '/terms', fallback: { en: 'Terms & Conditions', fa: 'شرایط استفاده' } },
]

const companyLinks = [
  { key: 'nav.about', to: '/about' },
  { key: 'nav.vision', to: '/vision' },
  { key: 'nav.team', to: '/team' },
  { key: 'nav.careers', to: '/careers' },
  { key: 'nav.faq', to: '/faq' },
]

const navigateLinks = [
  { key: 'nav.products', to: '/products' },
  { key: 'nav.platforms', to: '/platforms' },
  { key: 'nav.services', to: '/services' },
  { key: 'nav.insights', to: '/insights' },
  { key: 'nav.contact', to: '/contact' },
]

export default function Footer() {
  const { t, p, loc, lang } = useLang()
  const year = new Date().getFullYear()

  return (
    <footer className="relative mt-auto border-t border-line bg-ink">
      <div className="shell">
        <div className="grid gap-14 py-16 lg:grid-cols-12 lg:gap-8 lg:py-24">
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-6 max-w-sm font-body text-sm leading-relaxed text-muted">{t('footer.tagline')}</p>

            <div className="mt-10 max-w-sm">
              <p className="eyebrow text-mist">{t('footer.newsletter')}</p>
              <NewsletterForm className="mt-4" />
            </div>
          </div>

          <nav aria-label={t('footer.navigate')} className="lg:col-span-2">
            <p className="eyebrow text-[0.625rem] text-[#858585]">{t('footer.navigate')}</p>
            <ul className="mt-5 space-y-3">
              {navigateLinks.map((link) => (
                <li key={link.to}>
                  <Link to={p(link.to)} className="group inline-flex items-center gap-1.5 font-body text-sm text-mist transition-colors hover:text-paper">
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t('footer.company')} className="lg:col-span-2">
            <p className="eyebrow text-[0.625rem] text-[#858585]">{t('footer.company')}</p>
            <ul className="mt-5 space-y-3">
              {companyLinks.map((link) => (
                <li key={link.to}>
                  <Link to={p(link.to)} className="font-body text-sm text-mist transition-colors hover:text-paper">
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="eyebrow text-[0.625rem] text-[#858585]">{t('footer.contact')}</p>
            <ul className="mt-5 space-y-3 font-body text-sm">
              <li>
                <a href={`mailto:${brand.email}`} className="text-paper transition-colors hover:text-accent">
                  {brand.email}
                </a>
              </li>
              <li>
                <a href={brand.phoneHref} className="text-mist transition-colors hover:text-paper" dir="ltr">
                  {brand.phone}
                </a>
              </li>
            </ul>

            <ul className="mt-7 space-y-2">
              {offices.map((office) => (
                <li key={office.timezone} className="flex items-baseline justify-between gap-3 border-b border-line/60 pb-2 font-body text-[0.8rem]">
                  <span className="text-mist">
                    {loc(office.city)}, {loc(office.country)}
                  </span>
                  <span className="shrink-0 text-[0.6rem] uppercase tracking-[0.1em] text-[#858585]" dir="ltr">
                    {office.timezone}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-1 text-[0.68rem] uppercase tracking-[0.1em] text-muted transition-colors hover:text-paper rtl:normal-case rtl:tracking-normal"
                >
                  {social.label}
                  <ArrowUpRight size={10} className="opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="relative select-none overflow-hidden border-t border-line pt-6" aria-hidden="true">
          <p
            className="translate-y-[12%] text-center font-display text-[19.5vw] font-extrabold leading-[0.72] tracking-[-0.045em] text-transparent"
            style={{ WebkitTextStroke: '1px #2a2a2a' }}
            dir="ltr"
          >
            YASIN
          </p>
        </div>

        <div className="border-t border-line py-7">
          <p className="max-w-3xl font-body text-[0.68rem] leading-relaxed text-[#858585]">{loc(footerNote)}</p>

          <div className="mt-6 flex flex-col gap-5 text-[0.68rem] text-muted lg:flex-row lg:items-center lg:justify-between">
            <p>
              © {year} {brand.name}. {t('footer.rights')}
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {legalLinks.map((link) => (
                <Link key={link.to} to={p(link.to)} className="transition-colors hover:text-paper">
                  {loc(link.fallback)}
                </Link>
              ))}
              <span className="hidden h-3 w-px bg-line sm:block" aria-hidden="true" />
              <div className="flex items-center gap-3" aria-label={t('nav.language')}>
                <Link
                  to={localePath('en', '/')}
                  hrefLang="en"
                  className={lang === 'en' ? 'text-paper' : 'transition-colors hover:text-paper'}
                >
                  English
                </Link>
                <span className="text-[#3f3f3f]" aria-hidden="true">
                  /
                </span>
                <Link
                  to={localePath('fa', '/')}
                  hrefLang="fa"
                  className={lang === 'fa' ? 'text-paper' : 'transition-colors hover:text-paper'}
                >
                  فارسی
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
