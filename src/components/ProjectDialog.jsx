import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import ProjectLinks from './ProjectLinks'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function ProjectDialog({ project, onClose }) {
  const { t, pick } = useLanguage()
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return undefined
    if (project && !dialog.open) {
      dialog.showModal()
      document.body.style.overflow = 'hidden'
    }
    if (!project && dialog.open) dialog.close()
    return () => {
      document.body.style.overflow = ''
    }
  }, [project])

  // Clique no fundo escurecido fecha (o alvo é o próprio <dialog>, não o conteúdo).
  const onBackdropClick = (event) => {
    if (event.target === dialogRef.current) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={onBackdropClick}
      aria-labelledby="dialog-title"
      className="project-dialog"
    >
      {project && (
        <div>
          <div className="pointer-events-none sticky top-0 z-10 -mb-[3.75rem] flex justify-end p-2">
            <button
              type="button"
              onClick={onClose}
              className="pointer-events-auto inline-flex h-11 w-11 items-center justify-center border-2 border-ink bg-surface text-ink transition-colors hover:bg-ink hover:text-surface"
              aria-label={t.projects.close}
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <div className="border-b border-line bg-[#0b0c0d]">
            {project.video ? (
              <video
                src={`/${project.video.src}`}
                poster={`/${project.video.poster}`}
                aria-label={pick(project.video.label)}
                width="1280"
                height="720"
                controls
                muted
                loop
                playsInline
                preload="metadata"
                autoPlay={!reducedMotion()}
                className="block aspect-video w-full object-contain"
              />
            ) : (
              <img
                src={`/${project.image}`}
                srcSet={`/${project.imageSmall} 640w, /${project.imageMedium} 960w, /${project.image} 1280w`}
                sizes="min(calc(100vw - 1.5rem), 54rem)"
                alt={pick(project.imageAlt)}
                width="1280"
                height="800"
                className="block aspect-[16/9] w-full object-cover object-top sm:aspect-[16/8]"
              />
            )}
          </div>

          <div className="p-6 sm:p-10">
            <h2 id="dialog-title" className="type-display text-[clamp(2.25rem,5vw,3.25rem)]">
              {project.title}
            </h2>
            <ul className="type-label mt-4 flex flex-wrap gap-x-5 gap-y-1 text-muted">
              <li>{pick(project.kind)}</li>
              <li>{project.team > 1 ? t.projects.team(project.team) : t.projects.solo}</li>
              {project.status && <li className="text-detect">{pick(project.status)}</li>}
            </ul>

            <p className="mt-6 max-w-[62ch] text-[1.1875rem] leading-relaxed">{pick(project.summary)}</p>

            <h3 className="type-sub mt-10 text-[1.3125rem]">{t.projects.highlights}</h3>
            <ul className="mt-4 max-w-[66ch] space-y-3">
              {pick(project.highlights).map((item) => (
                <li key={item.slice(0, 40)} className="flex gap-3 leading-relaxed">
                  <span className="bullet-box" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {project.role && (
              <>
                <h3 className="type-sub mt-10 text-[1.3125rem]">{t.projects.myRole}</h3>
                <p className="mt-3 max-w-[66ch] leading-relaxed text-muted">{pick(project.role)}</p>
              </>
            )}

            <h3 className="type-sub mt-10 text-[1.3125rem]">{t.projects.stack}</h3>
            <p className="mt-3">{project.stack.join(', ')}</p>

            <div className="mt-10 border-t border-line pt-6">
              <ProjectLinks links={project.links} projectName={project.title} />
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
