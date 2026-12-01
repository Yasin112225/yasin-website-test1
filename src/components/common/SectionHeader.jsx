import Reveal from '../../animations/Reveal'
import { cn } from '../../lib/utils'

/** Consistent editorial section masthead; composition around it stays varied. */
export default function SectionHeader({ eyebrow, title, lede, action, className, titleClassName, align = 'split' }) {
  return (
    <div className={cn('relative', className)}>
      <div className="flex items-center gap-5">
        {eyebrow ? <span className="eyebrow shrink-0 text-mist">{eyebrow}</span> : null}
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
      </div>

      <div
        className={cn(
          'mt-8 grid gap-x-10 gap-y-6 lg:grid-cols-12',
          align === 'center' && 'text-center',
        )}
      >
        <Reveal className={cn('lg:col-span-8', align === 'center' && 'lg:col-span-12')} y={30}>
          <h2 className={cn('display-2 max-w-[18ch]', align === 'center' && 'mx-auto', titleClassName)}>{title}</h2>
        </Reveal>

        {lede || action ? (
          <Reveal
            className={cn('flex flex-col justify-end gap-6 lg:col-span-4', align === 'center' && 'mx-auto items-center lg:col-span-12')}
            delay={0.12}
            y={24}
          >
            {lede ? <p className="lede max-w-md">{lede}</p> : null}
            {action}
          </Reveal>
        ) : null}
      </div>
    </div>
  )
}
