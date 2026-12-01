/**
 * Seamless marquee. Content is duplicated once and translated by 50% in CSS,
 * so there is no layout thrash and it works in both directions.
 */
export default function Marquee({ items, className = '', separator = '·', reverse = false, tone = 'muted' }) {
  const row = (
    <div className="flex shrink-0 items-center">
      {items.map((item, index) => (
        <span key={`${index}-${typeof item === 'string' ? item : index}`} className="flex items-center">
          <span className="whitespace-nowrap px-6 sm:px-8">{item}</span>
          <span aria-hidden="true" className="text-accent/70">
            {separator}
          </span>
        </span>
      ))}
    </div>
  )

  return (
    <div className={`overflow-hidden ${className}`} aria-hidden="true">
      <div className={`marquee-track ${reverse ? 'reverse' : ''} ${tone === 'muted' ? 'text-muted' : 'text-paper'}`}>
        {row}
        {row}
      </div>
    </div>
  )
}
