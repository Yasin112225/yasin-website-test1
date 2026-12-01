import { Mail, MapPin, MessageSquare } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import ContactForm from '../../components/forms/ContactForm'
import Reveal from '../../animations/Reveal'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { contactPage } from '../../data/company'
import { offices, socials, brand } from '../../data/site'

export default function Contact() {
  const { t, p, loc, isFa } = useLang()
  useDocumentMeta({ title: isFa ? 'تماس — یاسین' : 'Contact — YASIN', description: loc(contactPage.lede) })

  return (
    <>
      <PageHeader
        eyebrow={loc(contactPage.eyebrow)}
        title={loc(contactPage.title)}
        lede={loc(contactPage.lede)}
        breadcrumbs={[{ label: t('nav.home'), to: p('/') }, { label: t('nav.contact') }]}
        index={isFa ? 'تماس' : 'CONTACT'}
      />

      <section className="shell py-16 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4">
              <MessageSquare size={15} className="text-accent" />
              <p className="eyebrow text-mist">{loc({ en: 'Send a message', fa: 'ارسال پیام' })}</p>
            </div>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <p className="eyebrow text-mist">{t('label.contactDetails')}</p>

            <ul className="mt-6 border-t border-line">
              {contactPage.direct.map((item) => (
                <li key={item.value} className="border-b border-line py-4">
                  <p className="font-body text-[0.6rem] uppercase tracking-[0.12em] text-[#858585] rtl:normal-case rtl:tracking-normal">
                    {loc(item.label)}
                  </p>
                  <a
                    href={item.href}
                    className="mt-1.5 inline-flex items-center gap-2 font-body text-[0.9rem] text-paper transition-colors hover:text-accent"
                    dir={item.href.startsWith('mailto') || item.href.startsWith('tel') ? 'ltr' : undefined}
                  >
                    {item.value}
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-5 flex items-start gap-2.5 font-body text-[0.74rem] leading-relaxed text-muted">
              <Mail size={13} className="mt-0.5 shrink-0 text-accent" />
              {loc(contactPage.responseNote)}
            </p>

            <div className="mt-10 border border-line bg-ink-raised p-5">
              <p className="flex items-start gap-2.5 font-body text-[0.78rem] leading-relaxed text-mist">
                <MapPin size={14} className="mt-0.5 shrink-0 text-accent" />
                {loc(contactPage.mapNote)}
              </p>
              <ul className="mt-5 space-y-2">
                {offices.map((office) => (
                  <li key={office.timezone} className="flex items-baseline justify-between gap-3 font-body text-[0.75rem]">
                    <span className="text-mist">
                      {loc(office.city)}, {loc(office.country)}
                    </span>
                    <span className="text-[0.58rem] uppercase tracking-[0.1em] text-[#7f7f7f]" dir="ltr">
                      {office.timezone}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="font-body text-[0.68rem] text-muted transition-colors hover:text-paper"
                >
                  {social.label}
                </a>
              ))}
            </div>

            <p className="mt-8 border-t border-line pt-5 font-body text-[0.62rem] leading-relaxed text-[#828282]">
              {loc({
                en: 'YASIN is a fictional company in this build. Email addresses and phone numbers are placeholders.',
                fa: 'یاسین در این نسخه شرکتی خیالی است. نشانی‌های ایمیل و شماره تلفن جایگزین هستند.',
              })}
            </p>
          </aside>
        </div>

        <Reveal className="mt-20 grid gap-6 border-t border-line pt-10 sm:grid-cols-3" y={18}>
          {[
            {
              title: { en: 'New business', fa: 'همکاری تازه' },
              text: { en: 'A new system, a rebuild, or a platform licence.', fa: 'یک سیستم تازه، بازسازی یا لایسنس پلتفرم.' },
            },
            {
              title: { en: 'Careers', fa: 'فرصت‌های شغلی' },
              text: { en: 'Write to us about the work, not just the role.', fa: 'درباره کار بنویسید، نه فقط موقعیت شغلی.' },
            },
            {
              title: { en: 'Press', fa: 'رسانه' },
              text: { en: 'Interviews, briefings and image requests.', fa: 'مصاحبه، نشست خبری و درخواست تصویر.' },
            },
          ].map((item) => (
            <div key={item.title.en} className="border-s border-line ps-5">
              <p className="font-display text-[1.05rem] text-paper">{loc(item.title)}</p>
              <p className="mt-1.5 font-body text-[0.8rem] leading-relaxed text-muted">{loc(item.text)}</p>
            </div>
          ))}
        </Reveal>

        <p className="mt-10 font-body text-[0.62rem] text-[#7f7f7f]" dir="ltr">
          {brand.email} · {brand.phone}
        </p>
      </section>
    </>
  )
}
