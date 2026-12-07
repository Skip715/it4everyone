'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/** Site-wide smooth scrolling (Lenis) wired into GSAP ScrollTrigger. Off for reduced-motion users. */
export default function SmoothScroll() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.registerPlugin(ScrollTrigger)
    const lenis = new Lenis({ lerp: 0.09 })
    ;(window as any).lenis = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (t: number) => lenis.raf(t * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    // smooth-scroll same-page anchor links (#b2b, /#contact …)
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a') as HTMLAnchorElement | null
      if (!a || !a.hash || a.target === '_blank') return
      const url = new URL(a.href)
      if (url.pathname !== window.location.pathname) return
      const el = document.querySelector(a.hash)
      if (!el) return
      e.preventDefault()
      lenis.scrollTo(el as HTMLElement, { duration: 1.5 })
    }
    document.addEventListener('click', onClick)
    return () => { document.removeEventListener('click', onClick); gsap.ticker.remove(raf); lenis.destroy(); (window as any).lenis = null }
  }, [])

  // new page: start at the top (or at the #section asked for)
  useEffect(() => {
    const lenis = (window as any).lenis
    const hash = window.location.hash
    const target = hash ? document.querySelector(hash) : null
    if (lenis) lenis.scrollTo(target ?? 0, { immediate: true, force: true })
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [pathname])

  return null
}
