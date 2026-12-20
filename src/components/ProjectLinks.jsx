import { Download, ExternalLink } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { GitHubIcon, GitLabIcon } from './BrandIcons'

const ICONS = { github: GitHubIcon, gitlab: GitLabIcon, demo: ExternalLink, releases: Download }

// Links secundários do projeto: texto com ícone (o botão cheio fica só para "Ver detalhes").
export default function ProjectLinks({ links, projectName }) {
  const { t } = useLanguage()

  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-1">
      {links.map((link) => {
        const Icon = ICONS[link.type] ?? ExternalLink
        const text = link.label ? `${t.links[link.type]} (${link.label})` : t.links[link.type]
        return (
          <li key={link.url}>
            <a
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-ink underline decoration-line decoration-2 underline-offset-[0.3em] transition-colors hover:decoration-detect"
            >
              <Icon width={17} height={17} size={17} aria-hidden="true" className="shrink-0" />
              {text}
              <span className="sr-only">
                {projectName ? ` (${projectName})` : ''} {t.links.newTab}
              </span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
