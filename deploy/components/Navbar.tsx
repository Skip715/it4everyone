'use client'

import { useEffect, useState, useCallback } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import Logo from './Logo'
import Btn, { SHOP_URL } from './site/Btn'

const links = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/#software', label: 'Software' },
  { href: '/services', label: 'Services' },
  { href: '/#b2b', label: 'B2B' },
  { href: '/leasing', label: 'Leasing' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

/**
 * Floating header: logo · phone · Shop now · Get a quote · Menu (full-screen menu, no tab bar).
 * On the homepage it floats over the hero and swaps between light/dark depending on the
 * section underneath (sections carry data-hd="light" | "dark"). On inner pages it is solid white.
 * Clicking the logo replays the opener on the homepage.
 */
export default function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const isHome = pathname === '/'
  const [open, setOpen] = useState(false)
  const [mode, setMode] = useState<'top' | 'light' | 'dark'>(isHome ? 'top' : 'light')

  const tick = useCallback(() => {
    if (!isHome) { setMode('light'); return }
    if (window.scrollY <= 40) { setMode('top'); return }
    const hd = document.getElementById('hd')
    const y = (hd?.offsetHeight || 70) / 2
    let m: 'light' | 'dark' = 'dark'
    for (const s of Array.from(document.querySelectorAll<HTMLElement>('[data-hd]'))) {
      const r = s.getBoundingClientRect()
      if (r.top <= y && r.bottom > y) { m = s.dataset.hd as 'light' | 'dark'; break }
    }
    setMode(m)
  }, [isHome])

  useEffect(() => {
    tick()
    window.addEventListener('scroll', tick, { passive: true })
    window.addEventListener('resize', tick)
    return () => { window.removeEventListener('scroll', tick); window.removeEventListener('resize', tick) }
  }, [tick])

  useEffect(() => {
    const lenis = (window as any).lenis
    if (open) lenis?.stop(); else lenis?.start()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => { setOpen(false) }, [pathname])

  function onLogo(e: React.MouseEvent) {
    e.preventDefault()
    setOpen(false)
    if (isHome) window.dispatchEvent(new Event('it4:replay'))
    else { try { sessionStorage.setItem('it4-replay', '1') } catch {} router.push('/') }
  }

  const cls = `hd ${mode === 'light' ? 'light' : ''} ${mode === 'dark' ? 'dark' : ''}`
  return (
    <div className="rd">
      <header className={cls} id="hd">
        <a className="logo" href="/" onClick={onLogo} aria-label="IT4Everyone home"><Logo width={210} /></a>
        <nav aria-label="Quick links">
          <a className="ph" href="tel:+442080404448">020 8040 4448</a>
          <Btn href={SHOP_URL} external variant="ow" className="shop">Shop now</Btn>
          <Btn href="/contact" variant="bl" className="quote">Get a quote</Btn>
          <button className="mb" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(true)}><i><b /><b /></i>Menu</button>
        </nav>
      </header>
      {!isHome && <div className="page-spacer" aria-hidden="true" />}

      <div className={`menu ${open ? 'open' : ''}`} id="menu" role="dialog" aria-modal="true" aria-label="Site menu" aria-hidden={!open}>
        <button className="close" onClick={() => setOpen(false)}>Close ✕</button>
        <nav>
          {links.map(({ href, label }, i) => (
            <Link key={label} href={href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
              <span style={{ transitionDelay: `${0.1 + i * 0.05}s` }}>{label}</span>
            </Link>
          ))}
        </nav>
        <aside>
          <div><strong>Phone</strong><a href="tel:+442080404448">020 8040 4448</a></div>
          <div><strong>Email</strong><a href="mailto:sraper@it4eo.co.uk">sraper@it4eo.co.uk</a></div>
          <div><strong>Location</strong>Kingston Upon Thames, Surrey</div>
          <Btn href={SHOP_URL} external variant="bk" className="self-start">Shop now</Btn>
        </aside>
      </div>
    </div>
  )
}
