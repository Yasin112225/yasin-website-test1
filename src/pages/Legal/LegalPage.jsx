import Breadcrumbs from '../../components/common/Breadcrumbs'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { formatDate, slugify } from '../../lib/utils'

/** Shared legal document renderer used by Privacy and Terms. */
export default function LegalPage({ document }) {
  const { t, p, loc, lang } = useLang()
  useDocumentMeta({ title: `${loc(document.title)} — YASIN`, description: loc(document.intro) })

  return (
    <div className="pt-28 sm:pt-32">
      <div className="shell pb-10">
        <Breadcrumbs
          items={[
            { label: t('nav.home'), to: p('/') },
            { label: loc(document.title) },
          ]}
          className="mb-12"
        />

        <div className="grid gap-8 border-b border-line pb-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="eyebrow text-accent">{loc(document.eyebrow)}</p>
            <h1 className="display-2 mt-5 max-w-[16ch] text-[clamp(2.4rem,5vw,4.6rem)]">{loc(document.title)}</h1>
          </div>
          <div className="lg:col-span-3 lg:col-start-10 lg:self-end">
            <p className="font-body text-[0.6rem] uppercase tracking-[0.14em] text-[#858585] rtl:normal-case rtl:tracking-normal">
              {t('misc.updated')}
            </p>
            <p className="mt-2 font-body text-sm text-mist">{formatDate(document.updated, lang)}</p>
          </div>
        </div>
      </div>

      <div className="shell grid gap-12 pb-24 lg:grid-cols-12 lg:gap-10">
        <aside className="lg:col-span-3">
          <nav aria-label={loc(document.title)} className="lg:sticky lg:top-28">
            <p className="eyebrow text-[0.6rem] text-[#858585]">{loc({ en: 'Contents', fa: 'فهرست' })}</p>
            <ol className="mt-4 space-y-2.5">
              {document.sections.map((section, index) => (
                <li key={section.h.en}>
                  <a
                    href={`#${slugify(section.h.en)}`}
                    className="flex gap-3 font-body text-[0.78rem] leading-snug text-muted transition-colors hover:text-paper"
                  >
                    <span className="tabular-nums text-[#7f7f7f]">{String(index + 1).padStart(2, '0')}</span>
                    {loc(section.h)}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="legal-prose lg:col-span-7 lg:col-start-5">
          <p className="border-s-2 border-accent ps-5 font-body text-[1rem] leading-[1.85] text-mist">
            {loc(document.intro)}
          </p>

          {document.sections.map((section) => (
            <section key={section.h.en} id={slugify(section.h.en)} className="scroll-mt-28">
              <h2>{loc(section.h)}</h2>
              <p>{loc(section.p)}</p>
            </section>
          ))}

          <div className="mt-14 border-t border-line pt-6">
            <p className="font-body text-[0.8rem] text-muted">
              {loc({ en: 'Questions about this document?', fa: 'پرسشی درباره این سند دارید؟' })}{' '}
              <a href="mailto:hello@yasin.example" className="text-paper underline decoration-accent/60 underline-offset-4">
                hello@yasin.example
              </a>
            </p>
          </div>
        </article>
      </div>
    </div>
  )
}
