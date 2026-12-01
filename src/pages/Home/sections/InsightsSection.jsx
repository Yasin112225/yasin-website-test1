import ArticleCard from '../../../components/news/ArticleCard'
import SectionHeader from '../../../components/common/SectionHeader'
import Button from '../../../components/common/Button'
import Reveal from '../../../animations/Reveal'
import { useLang } from '../../../i18n/LanguageContext'
import { insightsSection } from '../../../data/home'
import { articles } from '../../../data/articles'

export default function InsightsSection() {
  const { loc, p } = useLang()
  const [lead, ...rest] = articles
  const secondary = rest.slice(0, 2)

  return (
    <section className="relative border-b border-line">
      <div className="shell py-24 md:py-32 lg:py-36">
        <SectionHeader
          eyebrow={loc(insightsSection.eyebrow)}
          title={loc(insightsSection.heading)}
          action={
            <Button to={p(insightsSection.cta.to)} variant="ghost" className="self-start">
              {loc(insightsSection.cta.label)}
            </Button>
          }
        />

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7" y={30}>
            <ArticleCard article={lead} variant="featured" />
          </Reveal>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-4 lg:col-start-9 lg:grid-cols-1 lg:gap-12">
            {secondary.map((article, index) => (
              <Reveal key={article.slug} delay={0.08 + index * 0.06} y={24} className="border-t border-line pt-6 lg:border-t-0 lg:pt-0">
                <ArticleCard article={article} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
