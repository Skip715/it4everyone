'use client'

import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * All homepage motion:
 *  - opener (logo draws, dot pulses, name rises, curtain lifts) — once per visit, replayed by the header logo
 *  - hero intro + image drift
 *  - each section's own entrance (trust bar slides, collage flies in, cards wave, services stack,
 *    stats wipe + count, why-us from alternate sides, B2B opens from a circle, form slides up, footer word rises)
 * Nothing runs for visitors who prefer reduced motion.
 */
export default function HomeMotion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.registerPlugin(ScrollTrigger)
    const $ = (s: string) => document.querySelector(s) as HTMLElement | null
    const $$ = (s: string) => Array.from(document.querySelectorAll<HTMLElement>(s))
    const lenis = () => (window as any).lenis

    const ctx = gsap.context(() => {
      /* ---------- opener + hero ---------- */
      gsap.set('#oDot', { svgOrigin: '15 12' })
      const st = $$('.op .st')
      st.forEach(r => { const l = (r as unknown as SVGGeometryElement).getTotalLength?.() || 60; r.style.strokeDasharray = `${l}`; r.style.strokeDashoffset = `${l}` })

      const heroIn = () => gsap.timeline()
        .fromTo('#heroImg', { scale: 1.25, filter: 'brightness(.3)' }, { scale: 1.05, filter: 'brightness(1)', duration: 2.6, ease: 'expo.out' })
        .fromTo('#top h1 .ln>span', { yPercent: 110, y: 0 }, { yPercent: 0, stagger: 0.1, duration: 1.4, ease: 'expo.out' }, 0.25)
        .fromTo('.hin', { opacity: 0, y: 24 }, { opacity: 1, y: 0, stagger: 0.1, duration: 1.1, ease: 'expo.out' }, 0.6)

      const op = gsap.timeline({ paused: true, onComplete: () => { gsap.set('#op', { display: 'none' }); lenis()?.start() } })
      op.fromTo('#oSq', { strokeDashoffset: 180, fillOpacity: 0, strokeOpacity: 1 }, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut' })
        .fromTo(st, { strokeDashoffset: (i: number, el: any) => el.style.strokeDasharray, fillOpacity: 0, strokeOpacity: 1 }, { strokeDashoffset: 0, duration: 0.6, stagger: 0.12, ease: 'power2.inOut' }, '-=.35')
        .to('#oSq', { fillOpacity: 1, strokeOpacity: 0, duration: 0.6, ease: 'power2.out' }, '-=.2')
        .to(st, { fillOpacity: 0.85, strokeOpacity: 0, duration: 0.5 }, '<')
        .fromTo('#oDot', { opacity: 0, y: -18, scale: 0.4 }, { opacity: 0.9, y: 0, scale: 1, duration: 0.55, ease: 'back.out(3)' }, '-=.2')
        .to('#oDot', { scale: 1.45, duration: 0.32, ease: 'power2.out', yoyo: true, repeat: 5 }, '+=.05')
        .fromTo('.op .word text', { opacity: 0, y: 8 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.6, ease: 'expo.out' }, '-=1.6')
        .to('.op .in', { scale: 0.92, opacity: 0, duration: 0.5, ease: 'power2.in' }, '+=.25')
        .to('#op', { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut' }, '-=.05')
        .add(heroIn(), '-=.55')

      const playOpener = () => {
        lenis()?.stop()
        lenis()?.scrollTo(0, { immediate: true, force: true })
        window.scrollTo(0, 0)
        document.documentElement.classList.remove('no-op')
        gsap.set('#op', { display: 'grid', clipPath: 'inset(0 0 0% 0)' })
        gsap.set('.op .in', { scale: 1, opacity: 1 })
        op.restart()
      }
      let replay = false, seen = false
      try { replay = sessionStorage.getItem('it4-replay') === '1'; seen = sessionStorage.getItem('it4-opener') === '1'; sessionStorage.removeItem('it4-replay'); sessionStorage.setItem('it4-opener', '1') } catch {}
      if (!seen || replay) playOpener()
      else { gsap.set('#op', { display: 'none' }); heroIn() }

      const skip = $('#skip')
      const onSkip = () => op.progress(0.83)
      skip?.addEventListener('click', onSkip)
      window.addEventListener('it4:replay', playOpener)

      gsap.to('#heroImg', { yPercent: 10, scale: 1.12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })

      /* shared headline reveals (.rv / .up) live in components/site/Reveals.tsx */

      /* 1 trust bar slides in from the left */
      gsap.from('#trust li', { x: -80, opacity: 0, stagger: 0.09, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.trust', start: 'top 92%' } })
      /* 2 collage tiles fly in from different directions, then layer at different speeds */
      const dirs = [[-140, 60, -8], [140, -80, 10], [120, 140, -6], [-100, 120, 12]]
      $$('#col .t').forEach((t, i) => {
        const [x, y, r] = dirs[i]
        gsap.from(t, { x, y, rotation: r, opacity: 0, duration: 1.4, ease: 'expo.out', delay: i * 0.1, scrollTrigger: { trigger: '#col', start: 'top 80%' } })
        gsap.to(t, { yPercent: parseFloat(t.dataset.d || '0') * 40, ease: 'none', scrollTrigger: { trigger: '#col', start: 'top bottom', end: 'bottom top', scrub: true } })
      })
      gsap.from('#col .tag', { scale: 0, duration: 0.9, ease: 'back.out(2)', delay: 0.6, scrollTrigger: { trigger: '#col', start: 'top 80%' } })
      /* 3 product cards rise in a wave */
      gsap.from('#grid > *', { y: 90, scale: 0.94, opacity: 0, stagger: 0.07, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '#grid', start: 'top 85%' } })
      /* software: layered panels slide in from different sides, chart bars grow, phone floats */
      gsap.from('#crmVis .bgt', { x: 120, rotation: 6, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '#crmVis', start: 'top 80%' } })
      gsap.from('#crmVis .dash', { x: -120, y: 40, opacity: 0, duration: 1.4, ease: 'expo.out', delay: 0.1, scrollTrigger: { trigger: '#crmVis', start: 'top 80%' } })
      gsap.from('#crmVis .chart span', { scaleY: 0, stagger: 0.05, duration: 0.9, ease: 'expo.out', delay: 0.5, scrollTrigger: { trigger: '#crmVis', start: 'top 80%' } })
      gsap.from('#crmVis .phone', { y: 160, rotation: 6, opacity: 0, duration: 1.5, ease: 'expo.out', delay: 0.25, scrollTrigger: { trigger: '#crmVis', start: 'top 80%' } })
      gsap.from(['#crmVis .mark-card', '#crmVis .chip-card'], { scale: 0, stagger: 0.15, duration: 0.9, ease: 'back.out(2)', delay: 0.7, scrollTrigger: { trigger: '#crmVis', start: 'top 80%' } })
      gsap.to('#crmVis .phone', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '#crmVis', start: 'top bottom', end: 'bottom top', scrub: true } })
      /* 4 services stack: the card underneath eases back as the next lands */
      const mm = gsap.matchMedia()
      mm.add('(min-width:861px)', () => {
        const cs = $$('.sc')
        cs.forEach((c, i) => { if (i === cs.length - 1) return; gsap.to(c, { scale: 0.95, ease: 'none', scrollTrigger: { trigger: cs[i + 1], start: 'top bottom', end: `top ${130 + 20 * i}px`, scrub: true } }) })
      })
      mm.add('(max-width:860px)', () => { gsap.from('.sc', { y: 80, opacity: 0, stagger: 0.1, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '#stack', start: 'top 85%' } }) })
      /* 5 stats band wipes up and counts */
      gsap.from('.stats', { clipPath: 'inset(100% 0 0 0)', duration: 1.3, ease: 'expo.inOut', scrollTrigger: { trigger: '.stats', start: 'top 85%' } })
      $$('[data-to]').forEach(el => {
        const to = +(el.dataset.to || 0), o = { v: to > 100 ? 1990 : 0 }
        gsap.to(o, { v: to, duration: 1.8, ease: 'power2.out', delay: 0.4, onUpdate: () => { el.textContent = String(Math.round(o.v)) }, scrollTrigger: { trigger: '.stats', start: 'top 85%' } })
      })
      /* 6 why-us cards from alternate sides */
      $$('#wl > div').forEach((d, i) => gsap.from(d, { x: i % 2 ? 120 : -120, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: d, start: 'top 88%' } }))
      /* 7 B2B opens out of a circle; layered images slide apart */
      gsap.fromTo('.b2b', { clipPath: 'circle(12% at 50% 30%)' }, { clipPath: 'circle(140% at 50% 30%)', ease: 'none', scrollTrigger: { trigger: '.b2b', start: 'top 95%', end: 'top 25%', scrub: true } })
      gsap.from('#lay .a', { x: -60, rotation: -4, scrollTrigger: { trigger: '#lay', start: 'top bottom', end: 'center center', scrub: true } })
      gsap.from('#lay .b', { x: 80, y: 60, rotation: 5, scrollTrigger: { trigger: '#lay', start: 'top bottom', end: 'center center', scrub: true } })
      gsap.from('#six > div', { opacity: 0, y: 50, stagger: 0.08, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '#six', start: 'top 85%' } })
      /* 8 enquiry form slides up like a sheet */
      gsap.from('.ct .sheet', { yPercent: 30, opacity: 0, rotation: 2, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.ct', start: 'top 75%' } })
      gsap.from('#det > div', { x: -40, opacity: 0, stagger: 0.1, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '#det', start: 'top 88%' } })
      /* 9 footer word rises */
      gsap.from('.fw', { yPercent: 60, opacity: 0, ease: 'none', scrollTrigger: { trigger: 'footer', start: 'top bottom', end: 'bottom bottom', scrub: true } })

      return () => { skip?.removeEventListener('click', onSkip); window.removeEventListener('it4:replay', playOpener); mm.revert() }
    })

    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    const t = setTimeout(refresh, 600)
    return () => { window.removeEventListener('load', refresh); clearTimeout(t); ctx.revert() }
  }, [])

  return null
}
