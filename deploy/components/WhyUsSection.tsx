import Icon from './site/Icons'

const reasons = [
  { icon: 'award', title: 'Independent & impartial', body: 'Not tied to any single manufacturer — we recommend exactly what fits your business goals.' },
  { icon: 'user', title: 'Dedicated account management', body: 'Direct communication and a personal account manager as standard for every client.' },
  { icon: 'cycle', title: 'Flexible procurement', body: 'Outright purchase, leasing or subscription — we build a model that works for your cash flow.' },
  { icon: 'truck', title: 'End-to-end delivery', body: "From sourcing to installation — we manage the entire supply chain so you don't have to." },
]

export default function WhyUsSection() {
  return (
    <section className="band why" id="why" data-hd="light">
      <div className="wrap">
        <div className="l">
          <p className="eb">Why choose us</p>
          <h2 className="rv"><span className="ln"><span>Why</span></span><span className="ln"><span>IT4Everyone?</span></span></h2>
          <p className="up">Direct communication, honest advice and a partner who manages the whole journey — from sourcing to installation.</p>
        </div>
        <div className="wl" id="wl">
          {reasons.map(r => (
            <div key={r.title}>
              <span className="ic" style={{ color: '#fff' }}><Icon name={r.icon} size={30} /></span>
              <div><h3>{r.title}</h3><p>{r.body}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
