'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/** Site-wide headline line reveals (.rv) and fade-ups (.up) — works on every page that uses the new sections. */
export default function Reveals() {
  const pathname = usePathname()
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      document.querySelectorAll<HTMLElement>('.rd .rv').forEach(h => {
        if (h.closest('#top')) return // hero headline is animated by the opener
        gsap.fromTo(h.querySelectorAll('.ln>span'), { yPercent: 110, y: 0 }, { yPercent: 0, stagger: 0.1, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 86%' } })
      })
      document.querySelectorAll<HTMLElement>('.rd .up').forEach(el => gsap.fromTo(el, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } }))
    })
    const t = setTimeout(() => ScrollTrigger.refresh(), 400)
    return () => { clearTimeout(t); ctx.revert() }
  }, [pathname])
  return null
}
