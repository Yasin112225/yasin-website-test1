import PageHeader from '../../components/common/PageHeader'
import Accordion from '../../components/common/Accordion'
import Button from '../../components/common/Button'
import Reveal from '../../animations/Reveal'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { faqPage } from '../../data/company'

export default function FAQ() {
  const { t, p, loc, isFa } = useLang()
  useDocumentMeta({ title: isFa ? 'پرسش‌های متداول — یاسین' : 'FAQ — YASIN', description: loc(faqPage.lede) })

  const items = faqPage.items.map((item, index) => ({
    id: `faq-${index}`,
    question: loc(item.q),
    answer: loc(item.a),
  }))

  return (
    <>
      <PageHeader
        eyebrow={loc(faqPage.eyebrow)}
        title={loc(faqPage.title)}
        lede={loc(faqPage.lede)}
        breadcrumbs={[{ label: t('nav.home'), to: p('/') }, { label: t('nav.faq') }]}
        index={isFa ? 'پرسش‌ها' : 'FAQ'}
      />

      <section className="shell py-16 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <Accordion items={items} defaultOpen={0} />
          </div>

          <aside className="lg:col-span-3 lg:col-start-10">
            <div className="border-t border-line pt-6 lg:sticky lg:top-28">
              <p className="eyebrow text-mist">{loc({ en: 'Still unresolved', fa: 'هنوز بی‌پاسخ' })}</p>
              <p className="mt-3 font-body text-[0.85rem] leading-relaxed text-muted">
                {loc({
                  en: 'Write to us directly. A specific question gets a specific answer faster than a general deck.',
                  fa: 'مستقیم بنویسید. یک پرسش مشخص سریع‌تر از یک ارائه کلی پاسخ می‌گیرد.',
                })}
              </p>
              <Button to={p('/contact')} variant="outline" className="mt-6 w-full">
                {t('action.getInTouch')}
              </Button>
              <p className="mt-5 font-body text-[0.7rem] text-[#858585]">hello@yasin.example</p>
            </div>
          </aside>
        </div>

        <Reveal className="mt-20 grid gap-6 border-t border-line pt-10 sm:grid-cols-3" y={18}>
          {[
            { key: 'nav.services', to: '/services', text: { en: 'How we work with clients.', fa: 'شیوه کار ما با مشتریان.' } },
            { key: 'nav.cooperation', to: '/cooperation', text: { en: 'Licensing and partnerships.', fa: 'لایسنس و شراکت.' } },
            { key: 'nav.about', to: '/about', text: { en: 'The company and its principles.', fa: 'شرکت و اصول آن.' } },
          ].map((link) => (
            <div key={link.to} className="border-s border-line ps-5">
              <Button to={p(link.to)} variant="ghost" className="!p-0" icon>
                {t(link.key)}
              </Button>
              <p className="mt-2 font-body text-[0.78rem] text-muted">{loc(link.text)}</p>
            </div>
          ))}
        </Reveal>
      </section>
    </>
  )
}
