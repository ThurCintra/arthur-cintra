import { useEffect, useState } from 'react'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Sobe um número de 0 até `target` uma única vez (a "confiança" das caixas do topo).
// Com movimento reduzido, mostra o valor final direto.
export function useCountUp(target, { delay = 0, duration = 700 } = {}) {
  const [value, setValue] = useState(() => (prefersReducedMotion() ? target : 0))

  useEffect(() => {
    if (prefersReducedMotion()) return undefined
    let frame
    let start
    const timer = setTimeout(() => {
      const step = (now) => {
        start ??= now
        const p = Math.min((now - start) / duration, 1)
        const eased = 1 - (1 - p) ** 3
        setValue(target * eased)
        if (p < 1) frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    }, delay)
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(frame)
    }
  }, [target, delay, duration])

  return value
}
