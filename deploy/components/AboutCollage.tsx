import Btn from './site/Btn'
import { LogoMark } from './Logo'
import { brands } from './TrustBar'

/** "Independent. Impartial. On your side." + brands, with the layered product collage. */
export default function AboutCollage() {
  return (
    <section className="band about" id="about" data-hd="light">
      <div className="wrap">
        <div>
          <p className="eb">Why IT4Everyone</p>
          <h2 className="rv"><span className="ln"><span>Independent.</span></span><span className="ln"><span>Impartial.</span></span><span className="ln"><span style={{ color: 'var(--blue)' }}>On your side.</span></span></h2>
          <p className="lead up">Not tied to any single manufacturer — we recommend exactly what fits your business goals, with a dedicated account manager and flexible procurement from a single laptop to a full enterprise rollout.</p>
          <div className="up"><Btn href="#why" variant="on">Why choose us</Btn></div>
          <div className="brands up"><small>Brands we supply</small><div>{brands.map(b => <span key={b}>{b}</span>)}</div></div>
        </div>
        <div className="col" id="col">
          {/* eslint-disable @next/next/no-img-element */}
          <div className="t t1" data-d="-.25"><img src="/products/monitor-ultrasharp-u2725qe-gy-gallery-2.webp" alt="Dell UltraSharp 27 4K monitor" loading="lazy" /></div>
          <div className="t t2" data-d=".35"><img src="/products/monitor-p3225qe-pro-plus-c-black-gallery-2.webp" alt="Dell P3225QE 32 inch monitor" loading="lazy" /></div>
          <div className="t t3" data-d=".15"><img src="/products/dock-station-sd25tb4-black-gallery-1.webp" alt="Dell Thunderbolt 4 Smart Dock" loading="lazy" /></div>
          <div className="t t4" data-d="-.5"><LogoMark size={80} /></div>
          <div className="tag"><i />Dell+ certified partner</div>
        </div>
      </div>
    </section>
  )
}
