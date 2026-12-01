import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Magnetic from '../../animations/Magnetic'
import { cn } from '../../lib/utils'

const variants = {
  primary: 'btn-primary',
  solid: 'btn-solid',
  outline: 'btn-outline',
  ghost: 'text-paper hover:text-accent px-0 py-2',
}

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  icon = true,
  className,
  disabled = false,
  magnetic = false,
  type = 'button',
  onClick,
  ...rest
}) {
  const classes = cn('btn group', variants[variant], disabled && 'btn-disabled', className)

  const inner = (
    <>
      <span>{children}</span>
      {icon ? (
        <span className="inline-flex rtl:-scale-x-100" aria-hidden="true">
          <ArrowRight size={15} strokeWidth={1.7} />
        </span>
      ) : null}
    </>
  )

  let element

  if (to && !disabled) {
    element = (
      <Link to={to} className={classes} onClick={onClick} {...rest}>
        {inner}
      </Link>
    )
  } else if (href && !disabled) {
    const external = href.startsWith('http')
    element = (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
        {...rest}
      >
        {inner}
      </a>
    )
  } else {
    element = (
      <button type={type} className={classes} disabled={disabled} onClick={onClick} {...rest}>
        {inner}
      </button>
    )
  }

  return magnetic ? <Magnetic>{element}</Magnetic> : element
}
