import { useLanguage } from '../i18n/LanguageContext'
import { skillGroups } from '../data/skills'
import Section from './Section'

export default function Skills() {
  const { t, pick } = useLanguage()

  return (
    <Section id="skills" title={t.skills.title} lead={t.skills.lead}>
      <dl className="border-t border-line">
        {skillGroups.map((group) => (
          <div key={group.id} className="grid gap-x-12 gap-y-1 border-b border-line py-5 md:grid-cols-12 md:items-baseline">
            <dt className="type-sub text-[1.0625rem] md:col-span-4">{pick(group.title)}</dt>
            <dd className="text-[1.0625rem] md:col-span-8">{group.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
