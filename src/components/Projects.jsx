import { useCallback, useEffect, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { featuredProjects, otherProjects } from '../data/projects'
import Section from './Section'
import ProjectDialog from './ProjectDialog'
import ProjectLinks from './ProjectLinks'

// Link direto para um projeto: /#projeto/<slug> abre o diálogo dele.
const HASH = '#projeto/'
const slugFromHash = () =>
  window.location.hash.startsWith(HASH) ? window.location.hash.slice(HASH.length) : null

function ProjectRow({ project, flip, onOpen }) {
  const { t, pick } = useLanguage()
  const titleId = `project-${project.slug}`

  return (
    <article aria-labelledby={titleId} className="grid items-center gap-x-12 gap-y-8 lg:grid-cols-12">
      <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
        {/* Atalho de mouse: clicar na imagem abre os detalhes. No teclado, o botão "Ver detalhes" faz o mesmo. */}
        <div className="frame cursor-zoom-in" onClick={() => onOpen(project.slug)}>
          <span className="frame-tab type-label">{pick(project.kind)}</span>
          <img
            src={`/${project.image}`}
            srcSet={`/${project.imageSmall} 640w, /${project.imageMedium} 960w, /${project.image} 1280w`}
            sizes="(min-width: 1200px) 630px, (min-width: 1024px) 55vw, (min-width: 640px) calc(100vw - 5rem), calc(100vw - 3.5rem)"
            alt={pick(project.imageAlt)}
            width="1280"
            height="800"
            loading="lazy"
            decoding="async"
            className="block aspect-[16/10] w-full border border-line bg-surface object-cover object-top"
          />
        </div>
      </div>

      <div className="lg:col-span-5">
        <h3 id={titleId} className="type-display text-[clamp(2.25rem,4vw,3.25rem)]">
          {project.title}
        </h3>
        <ul className="type-label mt-4 flex flex-wrap gap-x-5 gap-y-1 text-muted">
          <li>{project.team > 1 ? t.projects.team(project.team) : t.projects.solo}</li>
          {project.status && <li className="text-detect">{pick(project.status)}</li>}
          {project.video && <li>{t.projects.hasVideo}</li>}
        </ul>
        <p className="mt-5 text-[1.125rem] leading-relaxed">{pick(project.summary)}</p>
        <p className="mt-4 text-[0.9375rem] text-muted">
          <span className="sr-only">{t.projects.stack}: </span>
          {project.stack.join(', ')}
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
          <button
            type="button"
            onClick={() => onOpen(project.slug)}
            aria-haspopup="dialog"
            className="btn btn-primary"
          >
            {t.projects.details}
            <span className="sr-only">: {project.title}</span>
          </button>
          <ProjectLinks links={project.links} projectName={project.title} />
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const { t, pick } = useLanguage()
  const [openSlug, setOpenSlug] = useState(slugFromHash)
  const openProject = featuredProjects.find((p) => p.slug === openSlug) ?? null

  useEffect(() => {
    const onHashChange = () => setOpenSlug(slugFromHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    if (slugFromHash()) document.getElementById('projects')?.scrollIntoView()
  }, [])

  const open = useCallback((slug) => {
    history.pushState(null, '', HASH + slug)
    setOpenSlug(slug)
  }, [])

  const close = useCallback(() => {
    if (slugFromHash()) history.replaceState(null, '', '#projects')
    setOpenSlug(null)
  }, [])

  return (
    <Section id="projects" title={t.projects.title} lead={t.projects.lead}>
      <ul className="space-y-24 sm:space-y-32">
        {featuredProjects.map((project, index) => (
          <li key={project.slug}>
            <ProjectRow project={project} flip={index % 2 === 1} onOpen={open} />
          </li>
        ))}
      </ul>

      <div className="mt-28 sm:mt-36">
        <h3 className="type-display text-[clamp(1.875rem,3.2vw,2.5rem)]">{t.projects.otherTitle}</h3>
        <p className="mt-4 max-w-[60ch] text-muted">{t.projects.otherLead}</p>
        <ul className="mt-10 border-t border-line">
          {otherProjects.map((project) => (
            <li
              key={project.links[0].url}
              className="grid gap-x-12 gap-y-3 border-b border-line py-8 md:grid-cols-12"
            >
              <h4 className="type-sub text-[1.375rem] md:col-span-4">{pick(project.title)}</h4>
              <div className="md:col-span-8">
                <p className="max-w-[62ch] leading-relaxed">{pick(project.description)}</p>
                <p className="mt-2 text-[0.9375rem] text-muted">
                  <span className="sr-only">{t.projects.stack}: </span>
                  {project.stack.join(', ')}
                </p>
                <div className="mt-5">
                  <ProjectLinks links={project.links} projectName={pick(project.title)} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <ProjectDialog project={openProject} onClose={close} />
    </Section>
  )
}
