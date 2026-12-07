import Btn from './site/Btn'

const points = [
  { title: 'Tailored procurement', body: 'We source exactly what your business needs — from a single laptop to a full enterprise rollout.' },
  { title: 'Dedicated account management', body: 'A single point of contact who knows your infrastructure and goals inside out.' },
  { title: 'Flexible financing', body: 'Outright purchase, leasing or subscription — structured around your cash flow.' },
  { title: 'Secure & compliant', body: 'Data wiping, asset recertification and full audit trails as standard.' },
  { title: 'Fast turnaround', body: 'Quick quotes and swift delivery so your projects stay on schedule.' },
  { title: 'Sustainable IT', body: 'Recertified assets and responsible disposal to meet your ESG commitments.' },
]

export default function B2BSection() {
  return (
    <section className="band b2b" id="b2b" data-hd="dark">
      <div className="wrap">
        <div className="top">
          <div>
            <p className="eb">IT4Everyone B2B</p>
            <h2 className="rv"><span className="ln"><span>Hardware</span></span><span className="ln"><span>for business.</span></span></h2>
            <p className="up">Personalised hardware procurement, dedicated account management and flexible financing — designed around your business, not a generic catalogue.</p>
            <div className="cta up"><Btn href="/contact" variant="wh">Get started</Btn><Btn href="/services" variant="ow">Learn more</Btn></div>
          </div>
          {/* eslint-disable @next/next/no-img-element */}
          <div className="lay" id="lay">
            <div className="a"><img src="/products/monitor-ultrasharp-u4025qw-gray-gallery-2.webp" alt="Dell UltraSharp 40 Curved monitor" loading="lazy" /></div>
            <div className="b"><img src="/products/dock-station-wd25-black-gallery-1.webp" alt="Dell Pro Dock WD25" loading="lazy" /></div>
          </div>
        </div>
        <div className="six" id="six">
          {points.map(p => <div key={p.title}><i /><h3>{p.title}</h3><p>{p.body}</p></div>)}
        </div>
      </div>
    </section>
  )
}
