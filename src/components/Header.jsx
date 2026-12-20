import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { useTheme } from '../hooks/useTheme'

const SECTIONS = ['projects', 'about', 'skills', 'journey', 'contact']

const toolButton =
  'inline-flex h-11 min-w-11 items-center justify-center border-2 border-transparent px-2 text-ink transition-colors hover:border-line'

export default function Header() {
  const { lang, t, toggle: toggleLang } = useLanguage()
  const { theme, toggle: toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-bg/92 backdrop-blur-sm transition-colors ${
        scrolled || menuOpen ? 'border-line' : 'border-transparent'
      }`}
    >
      <div className="page flex h-16 items-center justify-between gap-4">
        <a href="#top" aria-label={t.nav.home} className="type-sub -mx-1 px-1 text-[1.0625rem] no-underline">
          Arthur Cintra
        </a>

        <nav aria-label={t.nav.primary} className="hidden md:block">
          <ul className="flex items-center">
            {SECTIONS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="inline-flex min-h-11 items-center px-3 text-[0.9375rem] font-medium text-muted no-underline transition-colors hover:text-ink"
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={toggleLang}
            className={`${toolButton} type-label text-[0.875rem]`}
            aria-label={`${t.toggles.langShort}, ${t.toggles.lang}`}
            lang={lang === 'pt' ? 'en' : 'pt-BR'}
          >
            {t.toggles.langShort}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className={toolButton}
            aria-label={theme === 'dark' ? t.toggles.themeToLight : t.toggles.themeToDark}
          >
            {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <button
            type="button"
            className={`${toolButton} md:hidden`}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.menu}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" aria-label={t.nav.primary} className="border-t border-line md:hidden">
          <ul className="page flex flex-col py-3">
            {SECTIONS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setMenuOpen(false)}
                  className="type-sub flex min-h-12 items-center text-[1.375rem] no-underline"
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
