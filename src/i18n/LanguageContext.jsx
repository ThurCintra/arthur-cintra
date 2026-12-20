import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { ui } from './ui'

const LanguageContext = createContext(null)

function initialLang() {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'pt' || saved === 'en') return saved
  } catch {
    // localStorage indisponível (modo privado): segue com o padrão
  }
  return 'pt'
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
    document.title = ui[lang].meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', ui[lang].meta.description)
    try {
      localStorage.setItem('lang', lang)
    } catch {
      // sem persistência, tudo bem
    }
  }, [lang])

  const toggle = useCallback(() => setLang((l) => (l === 'pt' ? 'en' : 'pt')), [])

  const value = useMemo(
    () => ({
      lang,
      toggle,
      t: ui[lang],
      // Escolhe o idioma certo de um campo { pt, en }; outros valores passam direto.
      pick: (v) => (v && typeof v === 'object' && 'pt' in v ? v[lang] : v),
    }),
    [lang, toggle],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage precisa estar dentro de <LanguageProvider>')
  return ctx
}
