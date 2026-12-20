import { useCallback, useState } from 'react'

const THEME_COLORS = { light: '#F5F6F7', dark: '#131416' }

// O tema inicial é aplicado por um script no index.html (antes da pintura),
// a partir do localStorage ou da preferência do sistema.
export function useTheme() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  )

  const toggle = useCallback(() => {
    setTheme((current) => {
      const next = current === 'dark' ? 'light' : 'dark'
      document.documentElement.classList.toggle('dark', next === 'dark')
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[next])
      try {
        localStorage.setItem('theme', next)
      } catch {
        // sem persistência, tudo bem
      }
      return next
    })
  }, [])

  return { theme, toggle }
}
