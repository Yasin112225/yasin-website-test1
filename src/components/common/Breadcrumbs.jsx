import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export default function Breadcrumbs({ items = [], className = '' }) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.7rem] uppercase tracking-[0.12em] text-muted rtl:tracking-normal">
        {items.map((item, index) => {
          const last = index === items.length - 1
          return (
            <Fragment key={`${item.label}-${index}`}>
              <li>
                {last || !item.to ? (
                  <span aria-current={last ? 'page' : undefined} className={last ? 'text-mist' : undefined}>
                    {item.label}
                  </span>
                ) : (
                  <Link to={item.to} className="transition-colors hover:text-paper">
                    {item.label}
                  </Link>
                )}
              </li>
              {!last ? (
                <li aria-hidden="true" className="text-[#7f7f7f]">
                  <ChevronRight size={11} className="rtl:-scale-x-100" />
                </li>
              ) : null}
            </Fragment>
          )
        })}
      </ol>
    </nav>
  )
}
