'use client'

import { useState } from 'react'
import { products } from '@/lib/data'
import ProductCard from './ProductCard'
import Btn, { SHOP_URL } from './site/Btn'
import Link from 'next/link'
import { LogoMark } from './Logo'

const filters = [
  { id: 'all', label: 'All products' },
  { id: 'laptop', label: 'Laptops' },
  { id: 'desktop', label: 'Desktops' },
  { id: 'server', label: 'Servers' },
  { id: 'peripheral', label: 'Peripherals' },
  { id: 'software', label: 'Software' },
]

export default function ProductGrid({ initialFilter = 'all' }: { initialFilter?: string }) {
  const [active, setActive] = useState(initialFilter)
  const filtered = active === 'all' ? products : products.filter(p => p.category === active)
  const showSoftware = active === 'all' || active === 'software'
  const label = filters.find(f => f.id === active)?.label

  return (
    <div className="rd">
      <section className="band cat" id="catalogue" data-hd="dark">
        <div className="wrap">
          <div className="c-hd">
            <div>
              <p className="eb">Our catalogue</p>
              <h2 className="rv"><span className="ln"><span>Hardware for</span></span><span className="ln"><span>every business.</span></span></h2>
            </div>
            <Btn href={SHOP_URL} external variant="bl">All products</Btn>
          </div>
          <div className="tabs" role="group" aria-label="Filter products" style={{ marginBottom: 26 }}>
            {filters.map(f => (
              <button key={f.id} aria-pressed={active === f.id} onClick={() => setActive(f.id)}>{f.label}</button>
            ))}
          </div>
          <div className="grid" id="grid">
            {showSoftware && (
              <div className="pc sw">
                <span className="new">SOFTWARE</span>
                <Link className="imlink" href="/#software" aria-label="Business CRM software"><div className="im"><LogoMark size={80} /></div></Link>
                <small>IT4EVERYONE</small>
                <Link href="/#software"><h3>Business CRM software</h3></Link>
                <div className="sp">Sales, marketing, project management and support in one tool · iPhone, Android &amp; Windows</div>
                <div className="ft">
                  <span className="enq">Price on request</span>
                  <Link className="add" href="/contact">Enquire</Link>
                </div>
              </div>
            )}
            {filtered.length ? filtered.map(p => <ProductCard key={p.id} product={p} />) : showSoftware ? null : (
              <div className="empty">
                <div><h3>{label} — sourced to order</h3><p>Tell us what you need and we&apos;ll quote across Dell, HP, Lenovo and more.</p></div>
                <Btn href="/contact" variant="bl">Request a proposal</Btn>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
