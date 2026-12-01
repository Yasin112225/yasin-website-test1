import { Link } from 'react-router-dom'
import { useLang } from '../../i18n/LanguageContext'

export default function Logo({ className = '', onClick }) {
  const { p } = useLang()
  return (
    <Link
      to={p('/')}
      onClick={onClick}
      aria-label="YASIN — home"
      className={`group inline-flex items-baseline gap-2 ${className}`}
    >
      <span className="font-display text-[1.075rem] font-extrabold tracking-[0.32em] text-paper transition-colors duration-500 group-hover:text-paper">
        YASIN
      </span>
      <span className="mb-[3px] block h-1.5 w-1.5 bg-accent transition-transform duration-500 group-hover:scale-125" aria-hidden="true" />
    </Link>
  )
}
