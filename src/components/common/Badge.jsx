import { cn } from '../../lib/utils'

const tones = {
  accent: 'bg-accent text-paper',
  outline: 'border border-line text-mist',
  muted: 'bg-ink-surface text-muted',
  paper: 'bg-paper text-ink',
}

export default function Badge({ children, tone = 'outline', dot = false, className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 px-2.5 py-1 text-[0.625rem] font-medium uppercase tracking-[0.14em]',
        'rtl:tracking-normal rtl:text-[0.7rem] rtl:normal-case',
        tones[tone],
        className,
      )}
    >
      {dot ? <span className={cn('h-1 w-1 rounded-full', tone === 'paper' ? 'bg-ink' : 'bg-accent')} aria-hidden="true" /> : null}
      {children}
    </span>
  )
}
