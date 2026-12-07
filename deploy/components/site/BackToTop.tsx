'use client'

import { useEffect, useRef, useState } from 'react'
import Icon from './Icons'

/** Sticky "Back to top" — a progress line that fills as you scroll, plus an arrow button. */
export default function BackToTop() {
  const [on, setOn] = useState(false)
  const bar = useRef<HTMLElement>(null)
  useEffect(() => {
    const tick = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? window.scrollY / max : 0
      setOn(window.scrollY > window.innerHeight * 0.8)
      if (bar.current) bar.current.style.transform = `scaleY(${p})`
    }
    tick()
    window.addEventListener('scroll', tick, { passive: true })
    return () => window.removeEventListener('scroll', tick)
  }, [])
  const up = () => {
    const lenis = (window as any).lenis
    lenis ? lenis.scrollTo(0, { duration: 1.8 }) : window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  return (
    <div className="rd">
      <div className={`totop ${on ? 'on' : ''}`}>
        <small>Back to top</small>
        <div className="rail"><i ref={bar} /></div>
        <button aria-label="Back to top" onClick={up} tabIndex={on ? 0 : -1}><Icon name="up" size={20} /></button>
      </div>
    </div>
  )
}
