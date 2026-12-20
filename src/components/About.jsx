import { useLanguage } from '../i18n/LanguageContext'
import { profile } from '../data/profile'
import Section from './Section'

export default function About() {
  const { t, pick } = useLanguage()
  const facts = [
    { key: 'location', value: pick(profile.location) },
    { key: 'education', value: pick(profile.education) },
    { key: 'languages', value: pick(profile.languages) },
    { key: 'focus', value: pick(profile.focus) },
  ]

  return (
    <Section id="about" title={t.about.title}>
      <div className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="max-w-[64ch] space-y-5 text-[1.1875rem] leading-relaxed lg:col-span-7">
          {pick(profile.about).map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>
        <dl className="border-t border-line lg:col-span-5">
          {facts.map((fact) => (
            <div key={fact.key} className="border-b border-line py-4">
              <dt className="type-label text-muted">{t.about.facts[fact.key]}</dt>
              <dd className="mt-1">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
