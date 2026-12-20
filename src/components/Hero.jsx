import { useLanguage } from '../i18n/LanguageContext'
import { profile } from '../data/profile'
import { brandIcons } from './socialIcons'
import DetectionPhoto from './DetectionPhoto'

// Três blocos na grade: nome, foto e o resto. No celular a foto vem logo
// depois do nome (é o momento forte da página); no desktop ela ocupa a
// coluna da direita, alinhada ao topo do nome.
export default function Hero() {
  const { t } = useLanguage()

  return (
    <section id="top" aria-labelledby="hero-title" className="pt-10 pb-24 sm:pt-16 lg:pb-32">
      <div className="page grid gap-y-10 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-8">
        <h1 id="hero-title" className="type-display text-[clamp(4rem,11.5vw,9.25rem)] lg:col-span-7">
          <span className="block">Arthur</span>
          <span className="block">Cintra</span>
        </h1>

        <div className="lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:justify-self-end lg:pt-3">
          <DetectionPhoto />
        </div>

        <div className="lg:col-span-7">
          <p className="type-sub max-w-[24ch] text-[clamp(1.375rem,2.4vw,1.75rem)]">{t.hero.title}</p>
          <p className="mt-5 max-w-[58ch] text-[1.125rem] leading-relaxed text-muted">{t.hero.lead}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">
              {t.hero.ctaProjects}
            </a>
            <a href={`mailto:${profile.email}`} className="btn btn-secondary">
              {t.hero.ctaEmail}
            </a>
          </div>

          <ul className="mt-7 flex flex-wrap gap-x-6">
            {profile.socials.map((social) => {
              const Icon = brandIcons[social.id]
              return (
                <li key={social.id}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 font-medium text-ink no-underline transition-colors hover:text-detect"
                  >
                    <Icon width={18} height={18} />
                    {social.label}
                    <span className="sr-only"> {t.links.newTab}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
