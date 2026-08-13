import { useEffect, useState } from 'react'

/**
 * True on small viewports or when the user prefers reduced motion —
 * the signal we use to swap the WebGL AI Core for a CSS fallback so
 * mobile devices never pay for a 3D scene they don't need.
 */
export function useIsCompactViewport(breakpoint = 720): boolean {
  const [isCompact, setIsCompact] = useState(
    () =>
      typeof window !== 'undefined' &&
      (window.innerWidth < breakpoint ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  )

  useEffect(() => {
    const widthQuery = window.matchMedia(`(max-width: ${breakpoint}px)`)
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setIsCompact(widthQuery.matches || motionQuery.matches)
    update()
    widthQuery.addEventListener('change', update)
    motionQuery.addEventListener('change', update)
    return () => {
      widthQuery.removeEventListener('change', update)
      motionQuery.removeEventListener('change', update)
    }
  }, [breakpoint])

  return isCompact
}
