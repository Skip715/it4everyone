import Icon from './site/Icons'

const items = [
  { icon: 'truck', label: 'Fast UK-wide delivery' },
  { icon: 'shield', label: '100% genuine hardware' },
  { icon: 'user', label: 'Dedicated account manager' },
  { icon: 'cycle', label: 'Flexible leasing & subscriptions' },
  { icon: 'wipe', label: 'Certified data wiping' },
]

export function TrustBar() {
  return (
    <section className="trust" data-hd="dark">
      <ul id="trust">{items.map(i => <li key={i.label}><Icon name={i.icon} size={30} />{i.label}</li>)}</ul>
    </section>
  )
}

export const brands = ['DELL', 'HP', 'LENOVO', 'MICROSOFT', 'CISCO', 'SAMSUNG', 'APPLE']

/** Kept for older page files that still import it — the homepage now shows brands inside the About section. */
export function BrandsBar() {
  return (
    <div className="rd"><div className="band about" style={{ paddingBlock: 28 }}><div className="wrap brands" style={{ marginTop: 0, borderTop: 0 }}><small>Brands we supply</small><div>{brands.map(b => <span key={b}>{b}</span>)}</div></div></div></div>
  )
}
