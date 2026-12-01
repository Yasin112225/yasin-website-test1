import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import PageHeader from '../../components/common/PageHeader'
import Button from '../../components/common/Button'
import Reveal from '../../animations/Reveal'
import Parallax from '../../animations/Parallax'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import { useLang } from '../../i18n/LanguageContext'
import { aboutPage, cooperationPage } from '../../data/company'
import { offices, brand, socials } from '../../data/site'

export default function About() {
  const { t, p, loc, isFa } = useLang()
  useDocumentMeta({
    title: isFa ? 'درباره یاسین' : 'About YASIN',
    description: loc(aboutPage.lede),
    image: aboutPage.image,
  })

  return (
    <>
      <PageHeader
        eyebrow={isFa ? 'شرکت' : 'The company'}
        title={loc(aboutPage.title)}
        lede={loc(aboutPage.lede)}
        breadcrumbs={[{ label: t('nav.home'), to: p('/') }, { label: t('nav.about') }]}
        index={isFa ? 'درباره' : 'ABOUT'}
        meta={
          <>
            <div>
              <dt className="eyebrow text-[0.625rem]">{loc({ en: 'Model', fa: 'مدل' })}</dt>
              <dd className="mt-2 font-body text-sm text-paper">{loc({ en: 'Independent', fa: 'مستقل' })}</dd>
            </div>
            <div>
              <dt className="eyebrow text-[0.625rem]">{loc({ en: 'Studios', fa: 'دفاتر' })}</dt>
              <dd className="mt-2 font-body text-sm text-paper">Tehran · Berlin · Dubai</dd>
            </div>
          </>
        }
      />

      <section className="shell py-14 lg:py-20">
        <Reveal y={26}>
          <figure>
            <div className="relative h-[46vh] min-h-[300px] w-full sm:h-[62vh]">
              <Parallax className="h-full w-full" intensity={8} scale={1.12}>
                <img
                  src={aboutPage.image}
                  alt={loc({ en: 'The YASIN studio at night', fa: 'استودیوی یاسین در شب' })}
                  width="1248"
                  height="832"
                  className="h-full w-full object-cover"
                />
              </Parallax>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
            </div>
            <figcaption className="mt-4 flex flex-wrap justify-between gap-3 font-body text-[0.68rem] text-muted">
              <span>{loc(aboutPage.imageCaption)}</span>
              <span className="text-[#7f7f7f]" dir="ltr">
                YASIN / STUDIO
              </span>
            </figcaption>
          </figure>
        </Reveal>
      </section>

      <section className="border-y border-line bg-ink-raised">
        <div className="shell grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-3">
            <p className="eyebrow text-mist">{loc({ en: 'Why we exist', fa: 'چرا هستیم' })}</p>
          </div>
          <div className="space-y-6 lg:col-span-7 lg:col-start-5">
            {aboutPage.story.map((block, index) => (
              <Reveal key={index} delay={index * 0.05} y={18}>
                <p className={`font-body leading-[1.9] ${index === 0 ? 'text-[1.15rem] text-paper' : 'text-[1rem] text-muted'}`}>
                  {loc(block.text)}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-20 lg:py-28">
        <div className="flex items-center gap-5">
          <p className="eyebrow shrink-0 text-mist">{loc({ en: 'Principles', fa: 'اصول' })}</p>
          <span className="h-px flex-1 bg-line" />
        </div>

        <div className="mt-12 grid gap-x-12 gap-y-12 sm:grid-cols-2">
          {aboutPage.principles.map((principle, index) => (
            <Reveal key={principle.n} delay={index * 0.04} y={20}>
              <div className="border-t border-line pt-6">
                <span className="font-body text-[0.62rem] tabular-nums text-accent">{principle.n}</span>
                <h2 className="mt-4 font-display text-xl font-medium leading-snug text-paper sm:text-2xl">{loc(principle.title)}</h2>
                <p className="mt-3 max-w-md font-body text-[0.9rem] leading-relaxed text-muted">{loc(principle.text)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-line">
        <div className="shell py-16 lg:py-20">
          <div className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
            {aboutPage.numbers.map((item, index) => (
              <Reveal key={item.label.en} delay={index * 0.05} className={index < 3 ? 'lg:border-e lg:border-line lg:pe-8' : ''} y={16}>
                <p className="font-display text-[clamp(2.6rem,4.5vw,4rem)] font-medium leading-none tracking-[-0.04em] text-paper" dir="ltr">
                  {item.value}
                </p>
                <p className="mt-3 max-w-[14ch] font-body text-[0.72rem] leading-relaxed text-muted">{loc(item.label)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-20 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-mist">{t('label.offices')}</p>
            <p className="mt-5 max-w-xs font-body text-[0.9rem] leading-relaxed text-muted">
              {loc({ en: 'Three studios, one practice. Visits by appointment only.', fa: 'سه دفتر، یک تخصص. بازدید تنها با هماهنگی قبلی.' })}
            </p>
            <a href={`mailto:${brand.email}`} className="link-arrow mt-6 inline-flex text-[0.68rem] text-paper">
              {brand.email}
            </a>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="border-t border-line">
              {offices.map((office) => (
                <div key={office.timezone} className="flex flex-wrap items-baseline justify-between gap-3 border-b border-line py-5">
                  <div>
                    <p className="font-display text-lg text-paper">
                      {loc(office.city)}, <span className="text-muted">{loc(office.country)}</span>
                    </p>
                    <p className="mt-1 font-body text-[0.75rem] text-[#828282]">{loc(office.note)}</p>
                  </div>
                  <p className="font-body text-[0.6rem] uppercase tracking-[0.12em] text-[#7f7f7f]" dir="ltr">
                    {office.timezone}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-2 font-body text-[0.7rem] text-muted transition-colors hover:text-paper"
                >
                  {social.label}
                  <ArrowUpRight size={11} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-8 border border-line bg-ink-raised p-8 sm:flex-row sm:items-center sm:p-10">
          <p className="max-w-xl font-display text-[1.4rem] leading-snug text-paper sm:text-[1.7rem]">
            {loc({ en: 'The studio is small on purpose. Come and see how it thinks.', fa: 'استودیو عمداً کوچک است. بیایید ببینید چگونه فکر می‌کند.' })}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button to={p('/team')} variant="outline">
              {t('nav.team')}
            </Button>
            <Button to={p('/careers')} variant="primary">
              {t('nav.careers')}
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
