import { useLanguage } from '../i18n/LanguageContext'
import { timeline } from '../data/timeline'
import Section from './Section'

export default function Journey() {
  const { t, pick } = useLanguage()

  return (
    <Section id="journey" title={t.journey.title}>
      <ol className="border-t border-line">
        {timeline.map((item) => {
          const state =
            item.state === 'current' ? t.journey.current : item.state === 'upcoming' ? t.journey.upcoming : null
          return (
            <li key={pick(item.title)} className="grid gap-x-12 gap-y-2 border-b border-line py-8 md:grid-cols-12">
              <p className="type-label pt-1.5 text-muted md:col-span-3">
                <span className="sr-only">{item.type === 'work' ? t.journey.work : t.journey.education}: </span>
                {pick(item.period)}
                {state && (
                  <span className={`ml-3 ${item.state === 'current' ? 'text-detect' : 'text-ink'}`}>{state}</span>
                )}
              </p>
              <div className="md:col-span-9">
                <h3 className="type-sub text-[1.5rem]">{pick(item.title)}</h3>
                <p className="mt-1 font-medium">{item.org}</p>
                <p className="mt-2 max-w-[60ch] leading-relaxed text-muted">{pick(item.description)}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
