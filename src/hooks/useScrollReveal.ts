import { useEffect, useRef, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface Options {
  /** CSS selector, scoped to the container, of the elements to reveal. Defaults to '.reveal'. */
  selector?: string
  /** Stagger between each matched element, in seconds. */
  stagger?: number
  /** y-offset the elements travel from, in pixels. */
  y?: number
}

/**
 * Fades + slides matched elements into view as the container scrolls
 * into the viewport. Respects prefers-reduced-motion by skipping the
 * animation and simply revealing content in place.
 */
export function useScrollReveal<T extends HTMLElement>(
  options: Options = {}
): RefObject<T> {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const targets = el.querySelectorAll(options.selector ?? '.reveal')
    if (!targets.length) return

    if (prefersReduced) {
      gsap.set(targets, { opacity: 1, y: 0 })
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { opacity: 0, y: options.y ?? 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: options.stagger ?? 0.1,
          scrollTrigger: {
            trigger: el,
            start: 'top 78%',
            once: true
          }
        }
      )
    }, el)

    return () => ctx.revert()
  }, [options.selector, options.stagger, options.y])

  return ref as RefObject<T>
}
