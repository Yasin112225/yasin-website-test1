import PlatformRow from '../../../components/platforms/PlatformRow'
import SectionHeader from '../../../components/common/SectionHeader'
import Button from '../../../components/common/Button'
import Reveal from '../../../animations/Reveal'
import { useLang } from '../../../i18n/LanguageContext'
import { platformsSection } from '../../../data/home'
import { platforms } from '../../../data/platforms'

export default function PlatformsSection() {
  const { loc, p } = useLang()

  return (
    <section className="relative border-b border-line bg-ink">
      <div className="shell py-24 md:py-32 lg:py-36">
        <SectionHeader
          eyebrow={loc(platformsSection.eyebrow)}
          title={loc(platformsSection.heading)}
          lede={loc(platformsSection.lede)}
          action={
            <Button to={p(platformsSection.cta.to)} variant="ghost" className="self-start">
              {loc(platformsSection.cta.label)}
            </Button>
          }
        />

        <div className="mt-14 sm:mt-20">
          {platforms.map((platform, index) => (
            <Reveal key={platform.slug} delay={index * 0.03} y={18}>
              <PlatformRow platform={platform} index={index} />
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-between gap-6">
          <p className="max-w-md font-body text-[0.72rem] leading-relaxed text-[#828282]">
            {loc({
              en: 'Platform documentation and API references are demonstration content in this build.',
              fa: 'مستندات پلتفرم و مراجع API در این نسخه محتوای نمایشی هستند.',
            })}
          </p>
          <span className="hidden font-body text-[0.6rem] uppercase tracking-[0.18em] text-[#7f7f7f] sm:block" aria-hidden="true">
            ATLAS · LEDGER · ORBIT · SIGNAL
          </span>
        </div>
      </div>
    </section>
  )
}
