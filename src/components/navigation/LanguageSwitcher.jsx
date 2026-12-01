import { Link } from 'react-router-dom'
import { Globe } from 'lucide-react'
import { useLang } from '../../i18n/LanguageContext'

/**
 * Navigation rather than a toggle: the target language lives in the URL, so
 * every page has a shareable, indexable address in both languages.
 */
export default function LanguageSwitcher({ className = '', compact = false }) {
  const { lang, switcherHref, t } = useLang()
  const nextLabel = lang === 'en' ? 'فارسی' : 'EN'

  return (
    <Link
      to={switcherHref}
      hrefLang={lang === 'en' ? 'fa' : 'en'}
      aria-label={t('misc.languageSwitch')}
      className={`group inline-flex items-center gap-2 border border-line px-3 py-2 text-[0.7rem] text-mist transition-colors duration-300 hover:border-[#7f7f7f] hover:text-paper ${className}`}
    >
      <Globe size={12} strokeWidth={1.6} aria-hidden="true" />
      {!compact ? <span className="text-[0.6rem] uppercase tracking-[0.18em] text-muted group-hover:text-muted">{lang === 'en' ? 'EN' : 'FA'}</span> : null}
      <span className="h-3 w-px bg-line" aria-hidden="true" />
      <span className={lang === 'en' ? 'font-fa' : ''}>{nextLabel}</span>
    </Link>
  )
}
