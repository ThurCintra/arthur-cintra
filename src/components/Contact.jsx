import { useEffect, useState } from 'react'
import { Check, Copy, Mail } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { profile } from '../data/profile'
import { brandIcons } from './socialIcons'
import Section from './Section'

export default function Contact() {
  const { t } = useLanguage()
  const [copyState, setCopyState] = useState('idle') // idle | copied | failed

  useEffect(() => {
    if (copyState === 'idle') return undefined
    const timer = setTimeout(() => setCopyState('idle'), copyState === 'failed' ? 6000 : 2500)
    return () => clearTimeout(timer)
  }, [copyState])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyState('copied')
    } catch {
      setCopyState('failed')
    }
  }

  return (
    <Section id="contact" title={t.contact.title} lead={t.contact.lead}>
      {/* Texto selecionável com um clique, para quem prefere copiar à mão. */}
      <p className="type-display max-w-full text-[clamp(1.5rem,5.4vw,4.25rem)] select-all [overflow-wrap:anywhere]">
        {profile.email}
      </p>

      <div className="mt-9 flex flex-wrap gap-3">
        <a href={`mailto:${profile.email}`} className="btn btn-primary">
          <Mail size={18} aria-hidden="true" />
          {t.contact.email}
        </a>
        <button type="button" onClick={copyEmail} className="btn btn-secondary">
          {copyState === 'copied' ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
          {copyState === 'copied' ? t.contact.copied : t.contact.copy}
        </button>
      </div>
      <p role="status" className="type-label mt-3 min-h-5 text-muted">
        {copyState === 'failed' ? t.contact.copyFailed : copyState === 'copied' ? t.contact.copied : ''}
      </p>

      <div className="mt-14">
        <p className="type-label text-muted">{t.contact.elsewhere}</p>
        <ul className="mt-3 flex flex-wrap gap-x-10 gap-y-2">
          {profile.socials.map((social) => {
            const Icon = brandIcons[social.id]
            return (
              <li key={social.id}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2.5 no-underline transition-colors hover:text-detect"
                >
                  <Icon width={20} height={20} />
                  <span className="font-semibold">{social.label}</span>
                  <span className="text-muted">{social.user}</span>
                  <span className="sr-only"> {t.links.newTab}</span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </Section>
  )
}
