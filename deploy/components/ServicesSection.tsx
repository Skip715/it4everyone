import { services } from '@/lib/data'
import Btn from './site/Btn'
import { LogoMark } from './Logo'

const visuals: Record<number, string | null> = {
  1: '/products/monitor-ultrasharp-u3225qe-gy-gallery-2.webp',
  2: '/products/dock-station-sd25-black-gallery-1.webp',
  3: '/products/monitor-p2725qe-pro-plus-c-black-gallery-2.webp',
  4: null,
}

/** Services as stacking cards on the blue band. */
export default function ServicesSection() {
  return (
    <section className="band svc" id="services" data-hd="dark">
      <div className="wrap">
        <div className="s-hd">
          <div>
            <p className="eb">What we do</p>
            <h2 className="rv"><span className="ln"><span>Our solutions</span></span><span className="ln"><span>&amp; services.</span></span></h2>
          </div>
          <Btn href="/services" variant="wh">View all services</Btn>
        </div>
        <div className="stack" id="stack">
          {services.map((s, i) => (
            <article className="sc" key={s.id}>
              <div>
                <span className="k">Service {i + 1} of {services.length}</span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
                <ul>{s.features.map(f => <li key={f}>{f}</li>)}</ul>
              </div>
              <div className="vis">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {visuals[s.id] ? <img src={visuals[s.id]!} alt="" loading="lazy" /> : <LogoMark size={200} />}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
