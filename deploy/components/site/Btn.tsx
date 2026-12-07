import Link from 'next/link'

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
)

/** Pill button with the round arrow chip. variant: bl (blue) · wh (white) · ow (outline on dark) · on (outline navy) · bk (charcoal) */
export default function Btn({ href, variant = 'bl', children, className = '', external }: { href: string; variant?: 'bl' | 'wh' | 'ow' | 'on' | 'bk'; children: React.ReactNode; className?: string; external?: boolean }) {
  const inner = (<>{children}<span className="ar" aria-hidden="true"><Arrow /><Arrow /></span></>)
  const cls = `btn ${variant} ${className}`.trim()
  if (external) return <a className={cls} href={href} target="_blank" rel="noopener noreferrer">{inner}</a>
  return <Link className={cls} href={href}>{inner}</Link>
}

export function BtnChip() {
  return <span className="ar" aria-hidden="true"><Arrow /><Arrow /></span>
}

export const SHOP_URL = 'https://competitve-components.myshopify.com/collections/all'
